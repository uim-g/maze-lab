"""Build a self-contained 3D interactive maze simulator (maze_demo_3d.html)
combining the real 3MF robot model with 2D differential-drive PID + Flood Fill physics."""
from __future__ import annotations

import base64
import json
import zlib
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

import numpy as np

CORE = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"
MATERIAL = "http://schemas.microsoft.com/3dmanufacturing/material/2015/02"

PROJECT_ROOT = Path(__file__).resolve().parent.parent
ASM_PATH = PROJECT_ROOT / "robot_3mf_cad" / "output" / "maze_robot_assembly.3mf"
OUT_HTML = Path(__file__).resolve().parent / "maze_demo_3d.html"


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


def extract_robot_payload(path: Path) -> tuple[dict, bytes]:
    with ZipFile(path, "r") as zf:
        root = ET.fromstring(zf.read("3D/3dmodel.model"))

    resources = root.find(tag("resources"))
    build = root.find(tag("build"))

    pbr_list = []
    pbr_el = resources.find(tag("pbmetallicdisplayproperties", MATERIAL))
    if pbr_el is not None:
        for item in pbr_el.findall(tag("pbmetallic", MATERIAL)):
            pbr_list.append((
                float(item.attrib.get("metallicness", "0.0")),
                float(item.attrib.get("roughness", "0.62")),
            ))

    materials = []
    bm = resources.find(tag("basematerials"))
    for idx, base in enumerate(bm.findall(tag("base"))):
        color = base.attrib["displaycolor"]
        metal, rough = pbr_list[idx] if idx < len(pbr_list) else (0.0, 0.62)
        materials.append({
            "color": color[:7],
            "metal": round(metal, 3),
            "rough": round(rough, 3),
        })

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

    root_item = build.find(tag("item"))
    root_oid = root_item.attrib["objectid"]
    root_mat = parse_matrix(root_item.attrib.get("transform"))

    # Group into 3 logical sub-assemblies: body, leftWheel, rightWheel (so wheels spin!)
    # Pivot for wheels in Three.js coords: Y = 32.5 mm, Z = 0 mm
    sub_buckets: dict[str, dict[int, list[tuple[np.ndarray, np.ndarray]]]] = {
        "body": {},
        "leftWheel": {},
        "rightWheel": {},
    }

    def collect_meshes(oid: str, mat: np.ndarray, target_bucket: dict):
        node = objects[oid]
        if node["verts"] is not None:
            tv = apply_matrix(node["verts"], mat)
            # CAD (X right, Y front, Z up) -> Three.js (X, Z, -Y)
            three_v = np.column_stack([tv[:, 0], tv[:, 2], -tv[:, 1]]).astype(np.float32)
            for mi, tris in node["by_mat"].items():
                target_bucket.setdefault(mi, []).append((three_v, np.array(tris, dtype=np.uint32)))
            return
        for cid, cmat in node["components"]:
            collect_meshes(cid, cmat @ mat, target_bucket)

    for cid, cmat in objects[root_oid]["components"]:
        cname = objects[cid]["name"]
        if cname == "Left 65 mm wheel":
            bkey = "leftWheel"
        elif cname == "Right 65 mm wheel":
            bkey = "rightWheel"
        else:
            bkey = cname
            sub_buckets.setdefault(cname,{})
        collect_meshes(cid, cmat @ root_mat, sub_buckets[bkey])

    bin_chunks = bytearray()
    parts_meta = {}
    total_tris = 0

    for bkey, buckets in sub_buckets.items():
        if not buckets: continue
        groups = []
        for mi, mesh_list in sorted(buckets.items()):
            v_list, f_list = [], []
            off = 0
            for v, f in mesh_list:
                # Shift wheel vertices to spin around local (0, 0, 0) at axle Y=32.5
                if bkey in ("leftWheel", "rightWheel"):
                    v = v.copy()
                    v[:, 1] -= 32.5
                v_list.append(v)
                f_list.append(f + off)
                off += len(v)
            verts_all = np.vstack(v_list).astype(np.float32)
            faces_all = np.vstack(f_list).astype(np.uint32)
            total_tris += len(faces_all)

            vo = len(bin_chunks)
            bin_chunks.extend(verts_all.tobytes())
            fo = len(bin_chunks)
            bin_chunks.extend(faces_all.tobytes())
            groups.append({"m": mi, "vo": vo, "vc": int(len(verts_all)), "fo": fo, "fc": int(len(faces_all))})
        parts_meta[bkey] = groups

    meta = {"totalTris": total_tris, "materials": materials, "parts": parts_meta}
    compressed = zlib.compress(bytes(bin_chunks), level=9)
    return meta, compressed


if __name__=='__main__':
    import sys
    meta,data=extract_robot_payload(Path(sys.argv[1]))
    out=Path(__file__).parent
    (out/'parts.json').write_text(json.dumps(meta))
    (out/'mesh.bin').write_bytes(data)
    print(meta['totalTris'],list(meta['parts']))
