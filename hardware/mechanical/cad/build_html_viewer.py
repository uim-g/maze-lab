"""Build a self-contained interactive WebGL HTML viewer (with exploded view) from maze_robot_assembly.3mf."""
from __future__ import annotations

import base64
import json
import struct
import zlib
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

import numpy as np

CORE = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"
MATERIAL = "http://schemas.microsoft.com/3dmanufacturing/material/2015/02"

ROOT = Path(__file__).resolve().parent
ASM_PATH = ROOT / "output" / "maze_robot_assembly.3mf"
HTML_PATH = ROOT / "robot_3mf_viewer.html"

# Realistic disassembly explode vectors in CAD coordinates (X right, Y front, Z up), mm at 100%
EXPLODE_VECTORS = {
    "Bottom plate": (0.0, 0.0, -28.0),
    "CY-12A caster": (0.0, 22.0, -52.0),
    "YB-MUX04-2.0 infrared sensor": (0.0, 12.0, -4.0),
    "U-bracket": (0.0, -14.0, 4.0),
    "Left MC310 motor": (-26.0, 0.0, 8.0),
    "Right MC310 motor": (26.0, 0.0, 8.0),
    "Left 65 mm wheel": (-64.0, 0.0, 8.0),
    "Right 65 mm wheel": (64.0, 0.0, 8.0),
    "2S 18650 battery holder": (0.0, 0.0, 24.0),
    "Standoffs and fasteners": (0.0, 0.0, 16.0),
    "Top plate": (0.0, 0.0, 46.0),
    "AT8236 driver": (0.0, -16.0, 76.0),
    "Custom carrier PCB": (0.0, 14.0, 76.0),
    "YD-ESP32-S3": (0.0, 14.0, 108.0),
    "GY-521 MPU6050": (0.0, 22.0, 108.0),
}

CN_LABELS = {
    "Bottom plate": "底层板 (黑色 PETG)",
    "Top plate": "顶层板 (黑色 PETG)",
    "Left MC310 motor": "左 MC310 编码电机",
    "Right MC310 motor": "右 MC310 编码电机",
    "U-bracket": "U 型钢制电机支架",
    "Left 65 mm wheel": "左 65mm 轮 (黑轮毂)",
    "Right 65 mm wheel": "右 65mm 轮 (黑轮毂)",
    "CY-12A caster": "CY-12A 牛眼轮",
    "YB-MUX04-2.0 infrared sensor": "八路红外循迹模块",
    "AT8236 driver": "AT8236 双路驱动板",
    "Custom carrier PCB": "定制双层 PCB 载板",
    "YD-ESP32-S3": "YD-ESP32-S3 开发板",
    "GY-521 MPU6050": "GY-521 陀螺仪",
    "2S 18650 battery holder": "2S 18650 电池组",
    "Standoffs and fasteners": "M3 铜柱与紧固件",
}


def tag(name: str, ns: str = CORE) -> str:
    return f"{{{ns}}}{name}"


def parse_matrix(text: str | None) -> np.ndarray:
    if not text:
        return np.eye(4, dtype=np.float64)
    vals = [float(x) for x in text.split()]
    m = np.eye(4, dtype=np.float64)
    m[:4, :3] = np.array(vals, dtype=np.float64).reshape(4, 3)
    return m


def apply_matrix(verts: np.ndarray, mat: np.ndarray) -> np.ndarray:
    ones = np.ones((len(verts), 1), dtype=np.float64)
    return (np.hstack([verts, ones]) @ mat)[:, :3]


def extract_assembly_payload(path: Path) -> tuple[dict, bytes]:
    with ZipFile(path, "r") as zf:
        root = ET.fromstring(zf.read("3D/3dmodel.model"))

    resources = root.find(tag("resources"))
    build = root.find(tag("build"))

    # Parse PBR metallic display properties
    pbr_list = []
    pbr_el = resources.find(tag("pbmetallicdisplayproperties", MATERIAL))
    if pbr_el is not None:
        for item in pbr_el.findall(tag("pbmetallic", MATERIAL)):
            pbr_list.append((
                float(item.attrib.get("metallicness", "0.0")),
                float(item.attrib.get("roughness", "0.62")),
            ))

    # Parse base materials
    materials = []
    bm = resources.find(tag("basematerials"))
    for idx, base in enumerate(bm.findall(tag("base"))):
        color = base.attrib["displaycolor"]
        metal, rough = pbr_list[idx] if idx < len(pbr_list) else (0.0, 0.62)
        materials.append({
            "name": base.attrib.get("name", f"mat_{idx}"),
            "color": color[:7],
            "metal": round(metal, 3),
            "rough": round(rough, 3),
        })

    # Parse all objects
    objects = {}
    for obj in resources.findall(tag("object")):
        oid = obj.attrib["id"]
        name = obj.attrib.get("name", f"obj_{oid}")
        mesh_el = obj.find(tag("mesh"))
        comp_el = obj.find(tag("components"))
        if mesh_el is not None:
            v_els = mesh_el.find(tag("vertices")).findall(tag("vertex"))
            t_els = mesh_el.find(tag("triangles")).findall(tag("triangle"))
            verts = np.array(
                [[float(v.attrib["x"]), float(v.attrib["y"]), float(v.attrib["z"])] for v in v_els],
                dtype=np.float64,
            )
            obj_pindex = int(obj.attrib.get("pindex", "0"))
            by_mat: dict[int, list[tuple[int, int, int]]] = {}
            for t in t_els:
                mi = int(t.attrib.get("p1", obj_pindex))
                by_mat.setdefault(mi, []).append((int(t.attrib["v1"]), int(t.attrib["v2"]), int(t.attrib["v3"])))
            objects[oid] = {"name": name, "verts": verts, "by_mat": by_mat, "components": None}
        else:
            comps = [(c.attrib["objectid"], parse_matrix(c.attrib.get("transform"))) for c in comp_el.findall(tag("component"))]
            objects[oid] = {"name": name, "verts": None, "by_mat": None, "components": comps}

    # Expand each top-level component, merging geometries by material index
    root_item = build.find(tag("item"))
    root_oid = root_item.attrib["objectid"]
    root_mat = parse_matrix(root_item.attrib.get("transform"))

    def collect_meshes(oid: str, mat: np.ndarray, buckets: dict[int, list[tuple[np.ndarray, np.ndarray]]]):
        node = objects[oid]
        if node["verts"] is not None:
            tv = apply_matrix(node["verts"], mat)
            # Convert CAD (X right, Y front, Z up) -> Three.js (X, Z, -Y)
            three_v = np.column_stack([tv[:, 0], tv[:, 2], -tv[:, 1]]).astype(np.float32)
            for mi, tris in node["by_mat"].items():
                f = np.array(tris, dtype=np.uint32)
                buckets.setdefault(mi, []).append((three_v, f))
            return
        for cid, cmat in node["components"]:
            collect_meshes(cid, cmat @ mat, buckets)

    parts_meta = []
    bin_chunks = bytearray()
    total_tris = 0

    for cid, cmat in objects[root_oid]["components"]:
        cname = objects[cid]["name"]
        buckets: dict[int, list[tuple[np.ndarray, np.ndarray]]] = {}
        collect_meshes(cid, cmat @ root_mat, buckets)

        groups_meta = []
        part_tris = 0
        for mi, mesh_list in sorted(buckets.items()):
            v_list = []
            f_list = []
            offset = 0
            for v, f in mesh_list:
                v_list.append(v)
                f_list.append(f + offset)
                offset += len(v)
            verts_all = np.vstack(v_list).astype(np.float32)
            faces_all = np.vstack(f_list).astype(np.uint32)
            part_tris += len(faces_all)

            v_bytes = verts_all.tobytes()
            f_bytes = faces_all.tobytes()
            v_off = len(bin_chunks)
            bin_chunks.extend(v_bytes)
            f_off = len(bin_chunks)
            bin_chunks.extend(f_bytes)

            groups_meta.append({
                "m": mi,
                "vo": v_off,
                "vc": int(len(verts_all)),
                "fo": f_off,
                "fc": int(len(faces_all)),
            })

        ex, ey, ez = EXPLODE_VECTORS.get(cname, (0.0, 0.0, 20.0))
        # CAD explode (ex, ey, ez) -> Three.js (ex, ez, -ey)
        parts_meta.append({
            "id": cname,
            "label": CN_LABELS.get(cname, cname),
            "explode": [ex, ez, -ey],
            "tris": part_tris,
            "groups": groups_meta,
        })
        total_tris += part_tris

    meta = {
        "totalTris": total_tris,
        "materials": materials,
        "parts": parts_meta,
    }
    compressed = zlib.compress(bytes(bin_chunks), level=9)
    return meta, compressed


HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link rel="icon" href="data:,">
<title>Maze Lab — 写实 3MF 整车装配与爆炸图预览</title>
<style>
  :root {
    --bg: #0d121b;
    --panel: rgba(16, 22, 34, 0.90);
    --border: rgba(255, 255, 255, 0.12);
    --text: #eaf0fa;
    --muted: #93a3bc;
    --accent: #3b82f6;
    --accent2: #10b981;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow: hidden;
    user-select: none;
  }
  #canvas-wrap { position: fixed; inset: 0; }
  canvas { display: block; width: 100%; height: 100%; }

  #loader {
    position: fixed; inset: 0; z-index: 50;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: #0d121b; color: #dbe7ff; gap: 10px; font-size: 14px;
    transition: opacity 0.35s ease;
  }
  #loader.hide { opacity: 0; pointer-events: none; }

  .hud-top {
    position: fixed; top: 14px; left: 14px; z-index: 10;
    background: var(--panel); backdrop-filter: blur(12px);
    border: 1px solid var(--border); border-radius: 12px;
    padding: 12px 16px; max-width: 420px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.35);
  }
  .hud-top h1 { font-size: 15px; font-weight: 700; }
  .hud-top .sub { font-size: 12px; color: var(--muted); margin-top: 3px; }
  .badges { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .badge {
    font-size: 11px; padding: 3px 8px; border-radius: 999px;
    background: rgba(59,130,246,0.16); color: #93c5fd;
    border: 1px solid rgba(59,130,246,0.3); font-weight: 600;
  }
  .badge.ok { background: rgba(16,185,129,0.16); color: #6ee7b7; border-color: rgba(16,185,129,0.3); }

  .panel-toggle-btn {
    position: fixed; top: 14px; right: 14px; z-index: 20;
    background: var(--panel); backdrop-filter: blur(12px);
    border: 1px solid var(--border); border-radius: 10px;
    color: var(--text); font-size: 12px; font-weight: 600;
    padding: 8px 12px; cursor: pointer;
    box-shadow: 0 8px 24px rgba(0,0,0,0.35);
    display: flex; align-items: center; gap: 6px;
  }
  .panel-toggle-btn:hover { background: rgba(59,130,246,0.28); border-color: var(--accent); }

  .controls {
    position: fixed; top: 56px; right: 14px; z-index: 15;
    width: 286px; max-height: calc(100vh - 72px); overflow-y: auto;
    background: var(--panel); backdrop-filter: blur(12px);
    border: 1px solid var(--border); border-radius: 12px;
    padding: 13px 14px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.38);
    transition: transform 0.22s ease, opacity 0.22s ease;
  }
  .controls.collapsed { transform: translateX(320px); opacity: 0; pointer-events: none; }
  .section { margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--border); }
  .section:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
  .section-title {
    font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px;
    color: var(--muted); margin-bottom: 8px;
  }
  .btn-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .btn-row { display: flex; gap: 6px; margin-top: 6px; }
  button.ctrl {
    flex: 1; background: rgba(255,255,255,0.06); color: var(--text);
    border: 1px solid var(--border); border-radius: 7px;
    padding: 6px 8px; font-size: 12px; cursor: pointer; transition: 0.15s;
  }
  button.ctrl:hover { background: rgba(59,130,246,0.24); border-color: rgba(59,130,246,0.55); }
  button.ctrl.active { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600; }
  button.ctrl.primary { background: rgba(16,185,129,0.22); border-color: rgba(16,185,129,0.5); color: #a7f3d0; font-weight: 600; }
  button.ctrl.primary:hover { background: rgba(16,185,129,0.38); }

  .slider-row { display: flex; align-items: center; gap: 8px; font-size: 12px; }
  input[type="range"] { flex: 1; accent-color: var(--accent); cursor: pointer; }
  .val { min-width: 36px; text-align: right; color: #93c5fd; font-variant-numeric: tabular-nums; font-weight: 600; }

  .toggle-list { display: flex; flex-direction: column; gap: 5px; max-height: 220px; overflow-y: auto; padding-right: 2px; }
  .toggle-item {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 12px; cursor: pointer; padding: 3px 4px; border-radius: 5px;
  }
  .toggle-item:hover { background: rgba(255,255,255,0.05); }
  .toggle-item label { display: flex; align-items: center; gap: 6px; cursor: pointer; flex: 1; }
  .toggle-item input { accent-color: var(--accent); cursor: pointer; }

  .hud-bottom {
    position: fixed; bottom: 14px; left: 14px; z-index: 10;
    background: var(--panel); backdrop-filter: blur(10px);
    border: 1px solid var(--border); border-radius: 10px;
    padding: 8px 12px; font-size: 11.5px; color: var(--muted);
  }
  .hud-bottom strong { color: var(--text); }

  body.light {
    --bg: #f6f8fb;
    --panel: rgba(255,255,255,0.92);
    --border: rgba(15,23,42,0.12);
    --text: #0f172a;
    --muted: #475569;
  }
  body.light button.ctrl { background: rgba(15,23,42,0.05); color: #0f172a; }
  body.light button.ctrl.primary { background: rgba(16,185,129,0.16); color: #065f46; }
  body.light .val { color: #2563eb; }

  @media (max-width: 768px) {
    .hud-top { max-width: calc(100vw - 110px); padding: 9px 11px; }
    .hud-top h1 { font-size: 13px; }
    .hud-bottom { display: none; }
    .controls { width: min(286px, calc(100vw - 28px)); }
  }
</style>
</head>
<body>
<div id="loader">正在解压 3MF 实模几何数据（__TRIANGLES__ 面）…</div>
<div id="canvas-wrap"></div>

<div class="hud-top">
  <h1>Maze Lab · 写实 3MF 整车装配图</h1>
  <div class="sub">源模型：maze_robot_assembly.3mf（__PARTS__ 部件 · 定制双层 PCB · 无线缆）</div>
  <div class="badges">
    <span class="badge ok">155.0 × 175.0 × 69.3 mm</span>
    <span class="badge">__TRIANGLES__ 三角面</span>
    <span class="badge">__MATERIALS__ PBR 材质</span>
  </div>
</div>

<button id="panelToggle" class="panel-toggle-btn">☰ 控制面板</button>

<div id="controlsPanel" class="controls">
  <div class="section">
    <div class="section-title">爆炸图控制（Exploded View）</div>
    <div class="slider-row">
      <span>展开程度</span>
      <input id="explodeSlider" type="range" min="0" max="100" value="0" />
      <span id="explodeVal" class="val">0%</span>
    </div>
    <div class="btn-row">
      <button id="btnExplodeAnim" class="ctrl primary">▶ 展开爆炸图</button>
      <button id="btnResetExplode" class="ctrl">合拢</button>
    </div>
  </div>

  <div class="section">
    <div class="section-title">预设视角</div>
    <div class="btn-grid">
      <button class="ctrl" data-view="iso">等轴测</button>
      <button class="ctrl" data-view="front">正视</button>
      <button class="ctrl" data-view="rear">后视</button>
      <button class="ctrl" data-view="side">侧视</button>
      <button class="ctrl" data-view="top">俯视</button>
      <button class="ctrl" data-view="bottom">仰视</button>
    </div>
  </div>

  <div class="section">
    <div class="section-title">工程辅助与渲染</div>
    <div class="btn-row">
      <button id="btnXray" class="ctrl">顶板透视</button>
      <button id="btnRuleBox" class="ctrl">23×23×10 框</button>
    </div>
    <div class="btn-row">
      <button id="btnTheme" class="ctrl">白底论文风</button>
      <button id="btnShot" class="ctrl">导出高清 PNG</button>
    </div>
  </div>

  <div class="section">
    <div class="section-title">独立零件显隐（__PARTS__ 部件）</div>
    <div class="btn-row" style="margin-bottom:6px;margin-top:0">
      <button id="btnShowAll" class="ctrl">全部显示</button>
      <button id="btnHideTop" class="ctrl">隐藏顶层</button>
    </div>
    <div id="partList" class="toggle-list"></div>
  </div>
</div>

<div class="hud-bottom">
  <strong>左键</strong> 旋转 · <strong>右键</strong> 平移 · <strong>滚轮</strong> 缩放 · 拖动<strong>爆炸图滑块</strong>查看分层拆装结构
</div>

<!-- __THREE_LICENSE__ -->
<script type="importmap">__MODULES__</script>

<script id="model-meta" type="application/json">__META_JSON__</script>
<script id="model-bin" type="text/plain">__BIN_B64__</script>

<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const wrap = document.getElementById('canvas-wrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d121b);

const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 1, 2500);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
wrap.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 34, -52);
camera.position.set(195, 165, 160);

// Studio lighting
const hemi = new THREE.HemisphereLight(0xf3f7ff, 0x263042, 1.0);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
keyLight.position.set(200, 290, 160);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 50;
keyLight.shadow.camera.far = 800;
const sd = 200;
keyLight.shadow.camera.left = -sd; keyLight.shadow.camera.right = sd;
keyLight.shadow.camera.top = sd; keyLight.shadow.camera.bottom = -sd;
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x9ec5fe, 0.72);
fillLight.position.set(-200, 140, -160);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xffe8cc, 0.55);
rimLight.position.set(0, 140, -260);
scene.add(rimLight);

// Ground grid (200 mm maze cell reference)
const floorGroup = new THREE.Group();
const floorGeo = new THREE.PlaneGeometry(520, 520);
const floorMat = new THREE.MeshStandardMaterial({ color: 0x161d2b, roughness: 0.92, metalness: 0.0 });
const floorMesh = new THREE.Mesh(floorGeo, floorMat);
floorMesh.rotation.x = -Math.PI / 2;
floorMesh.position.set(0, -0.05, -52.5);
floorMesh.receiveShadow = true;
floorGroup.add(floorMesh);

const grid = new THREE.GridHelper(400, 20, 0x3b82f6, 0x263248);
grid.position.set(0, 0.0, -52.5);
floorGroup.add(grid);

// Black maze track line (20mm wide) under robot centerline
const lineMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 360),
  new THREE.MeshBasicMaterial({ color: 0x05070b, transparent: true, opacity: 0.65 })
);
lineMesh.rotation.x = -Math.PI / 2;
lineMesh.position.set(0, 0.03, -52.5);
floorGroup.add(lineMesh);
scene.add(floorGroup);

// 230 x 230 x 100 mm rule limit wireframe box
const ruleGeo = new THREE.BoxGeometry(230, 100, 230);
const ruleEdges = new THREE.EdgesGeometry(ruleGeo);
const ruleBox = new THREE.LineSegments(
  ruleEdges,
  new THREE.LineBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.75 })
);
ruleBox.position.set(0, 50, -52.5);
ruleBox.visible = false;
scene.add(ruleBox);

// Decompress embedded 3MF binary geometry
async function inflateBase64(b64) {
  const binStr = atob(b64.trim());
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  const ds = new DecompressionStream('deflate');
  const writer = ds.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const ab = await new Response(ds.readable).arrayBuffer();
  return ab;
}

const meta = JSON.parse(document.getElementById('model-meta').textContent);
const b64 = document.getElementById('model-bin').textContent;

const partGroups = new Map();
const partExplodeVec = new Map();
let topPlateMeshes = [];

(async () => {
  const buffer = await inflateBase64(b64);

  const threeMats = meta.materials.map(m => new THREE.MeshStandardMaterial({
    color: new THREE.Color(m.color),
    metalness: m.metal,
    roughness: m.rough,
    side: THREE.DoubleSide,
  }));

  const partListEl = document.getElementById('partList');

  for (const p of meta.parts) {
    const grp = new THREE.Group();
    grp.name = p.id;
    for (const g of p.groups) {
      const verts = new Float32Array(buffer, g.vo, g.vc * 3);
      const faces = new Uint32Array(buffer, g.fo, g.fc * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
      geo.setIndex(new THREE.BufferAttribute(faces, 1));
      geo.computeVertexNormals();
      const mat = (p.id === 'Top plate') ? threeMats[g.m].clone() : threeMats[g.m];
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      if (p.id === 'Top plate') topPlateMeshes.push(mesh);
      grp.add(mesh);
    }
    scene.add(grp);
    partGroups.set(p.id, grp);
    partExplodeVec.set(p.id, new THREE.Vector3(...p.explode));

    // UI toggle row
    const row = document.createElement('div');
    row.className = 'toggle-item';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = true;
    cb.dataset.partId = p.id;
    cb.addEventListener('change', () => { grp.visible = cb.checked; });
    const lbl = document.createElement('label');
    lbl.appendChild(cb);
    lbl.appendChild(document.createTextNode(p.label));
    row.appendChild(lbl);
    partListEl.appendChild(row);
  }

  document.getElementById('loader').classList.add('hide');
})();

// Exploded view state & smooth animation
const explodeSlider = document.getElementById('explodeSlider');
const explodeVal = document.getElementById('explodeVal');
const btnExplodeAnim = document.getElementById('btnExplodeAnim');

let currentExplode = 0;
let targetExplode = 0;

function applyExplode(t) {
  for (const [id, grp] of partGroups.entries()) {
    const v = partExplodeVec.get(id);
    grp.position.set(v.x * t, v.y * t, v.z * t);
  }
}

explodeSlider.addEventListener('input', () => {
  targetExplode = Number(explodeSlider.value) / 100;
  currentExplode = targetExplode;
  explodeVal.textContent = `${explodeSlider.value}%`;
  applyExplode(currentExplode);
  btnExplodeAnim.textContent = targetExplode > 0.5 ? '◀ 合拢装配' : '▶ 展开爆炸图';
});

btnExplodeAnim.addEventListener('click', () => {
  if (targetExplode < 0.5) {
    targetExplode = 1.0;
    btnExplodeAnim.textContent = '◀ 合拢装配';
  } else {
    targetExplode = 0.0;
    btnExplodeAnim.textContent = '▶ 展开爆炸图';
  }
});

document.getElementById('btnResetExplode').addEventListener('click', () => {
  targetExplode = 0.0;
  btnExplodeAnim.textContent = '▶ 展开爆炸图';
});

// Preset camera views
const VIEWS = {
  iso:    { pos: [195, 165, 160],  target: [0, 34, -52] },
  front:  { pos: [0, 62, -260],    target: [0, 36, -52] },
  rear:   { pos: [0, 68, 195],     target: [0, 36, -52] },
  side:   { pos: [260, 62, -52],   target: [0, 36, -52] },
  top:    { pos: [0, 320, -52.1],  target: [0, 34, -52] },
  bottom: { pos: [0, -240, -52.1], target: [0, 20, -52] },
};
document.querySelectorAll('[data-view]').forEach(btn => {
  btn.addEventListener('click', () => {
    const v = VIEWS[btn.dataset.view];
    camera.position.set(...v.pos);
    controls.target.set(...v.target);
    controls.update();
  });
});

// X-ray top plate
let xrayOn = false;
document.getElementById('btnXray').addEventListener('click', (e) => {
  xrayOn = !xrayOn;
  e.target.classList.toggle('active', xrayOn);
  for (const m of topPlateMeshes) {
    m.material.transparent = xrayOn;
    m.material.opacity = xrayOn ? 0.25 : 1.0;
    m.material.depthWrite = !xrayOn;
    m.material.needsUpdate = true;
  }
});

// Rule box toggle
document.getElementById('btnRuleBox').addEventListener('click', (e) => {
  ruleBox.visible = !ruleBox.visible;
  e.target.classList.toggle('active', ruleBox.visible);
});

// Light / dark paper theme
let isLight = false;
document.getElementById('btnTheme').addEventListener('click', (e) => {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);
  e.target.classList.toggle('active', isLight);
  scene.background = new THREE.Color(isLight ? 0xf6f8fb : 0x0d121b);
  floorMat.color.set(isLight ? 0xe8eef5 : 0x161d2b);
});

// High-res PNG export
document.getElementById('btnShot').addEventListener('click', () => {
  const prevW = renderer.domElement.width, prevH = renderer.domElement.height;
  renderer.setSize(2000, 1333, false);
  camera.aspect = 2000 / 1333;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  const a = document.createElement('a');
  a.download = `maze_robot_3mf_${Math.round(currentExplode * 100)}pct.png`;
  a.href = renderer.domElement.toDataURL('image/png');
  a.click();
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

// Show all / Hide top deck helpers
document.getElementById('btnShowAll').addEventListener('click', () => {
  document.querySelectorAll('#partList input').forEach(cb => {
    cb.checked = true;
    partGroups.get(cb.dataset.partId).visible = true;
  });
});
document.getElementById('btnHideTop').addEventListener('click', () => {
  const topIds = new Set(['Top plate', 'AT8236 driver', 'Custom carrier PCB', 'YD-ESP32-S3', 'GY-521 MPU6050']);
  document.querySelectorAll('#partList input').forEach(cb => {
    const show = !topIds.has(cb.dataset.partId);
    cb.checked = show;
    partGroups.get(cb.dataset.partId).visible = show;
  });
});

// Collapsible control panel (auto-collapse on mobile <= 768px)
const panel = document.getElementById('controlsPanel');
const panelToggle = document.getElementById('panelToggle');
let collapsed = window.innerWidth <= 768;
function syncPanel() {
  panel.classList.toggle('collapsed', collapsed);
  panelToggle.textContent = collapsed ? '☰ 控制面板' : '✕ 收起面板';
}
panelToggle.addEventListener('click', () => { collapsed = !collapsed; syncPanel(); });
syncPanel();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  if (Math.abs(targetExplode - currentExplode) > 0.001) {
    currentExplode += (targetExplode - currentExplode) * 0.1;
    if (Math.abs(targetExplode - currentExplode) <= 0.001) currentExplode = targetExplode;
    const pct = Math.round(currentExplode * 100);
    explodeSlider.value = String(pct);
    explodeVal.textContent = `${pct}%`;
    applyExplode(currentExplode);
  }
  controls.update();
  renderer.render(scene, camera);
}
animate();
</script>
</body>
</html>
"""


def main() -> None:
    meta, compressed = extract_assembly_payload(ASM_PATH)
    b64 = base64.b64encode(compressed).decode("ascii")
    render = ROOT.parents[2] / "simulator" / "render"
    modules = {
        "three": "build/three.module.min.js",
        "three/addons/controls/OrbitControls.js": "examples/jsm/controls/OrbitControls.js",
    }
    imports = {
        name: "data:text/javascript;base64," + base64.b64encode((render / path).read_bytes()).decode("ascii")
        for name, path in modules.items()
    }
    html = (
        HTML_TEMPLATE
        .replace("__THREE_LICENSE__", (render / "LICENSE").read_text(encoding="utf-8"))
        .replace("__MODULES__", json.dumps({"imports": imports}))
        .replace("__TRIANGLES__", format(meta["totalTris"], ","))
        .replace("__PARTS__", str(len(meta["parts"])))
        .replace("__MATERIALS__", str(len(meta["materials"])))
        .replace("__META_JSON__", json.dumps(meta, ensure_ascii=False, separators=(",", ":")))
        .replace("__BIN_B64__", b64)
    )
    HTML_PATH.write_text(html, encoding="utf-8")
    print(
        f"Generated {HTML_PATH.name}: {HTML_PATH.stat().st_size / 1024 / 1024:.2f} MB "
        f"({len(meta['parts'])} parts, {meta['totalTris']:,} triangles, {len(meta['materials'])} PBR materials)"
    )


if __name__ == "__main__":
    main()
