"""Independent verification suite for all generated 3MF part and assembly files."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import BadZipFile, ZipFile

import numpy as np

CORE = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"
MATERIAL = "http://schemas.microsoft.com/3dmanufacturing/material/2015/02"
CONTENT = "http://schemas.openxmlformats.org/package/2006/content-types"
REL = "http://schemas.openxmlformats.org/package/2006/relationships"
MODEL_TYPE = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml"
MODEL_REL = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"
PACKAGE_ERRORS = (AssertionError, BadZipFile, ET.ParseError, KeyError, TypeError, ValueError, OSError)

OUTPUT = Path(__file__).resolve().parent / "output"
EXPECTED_PARTS = [
    "01_bottom_plate.3mf",
    "02_top_plate.3mf",
    "03_motor_mc310.3mf",
    "04_u_bracket.3mf",
    "05_wheel_65mm.3mf",
    "06_caster_cy12a.3mf",
    "07_ir_sensor_8ch.3mf",
    "08_motor_driver_at8236.3mf",
    "09_custom_carrier_pcb.3mf",
    "10_esp32_s3_devkit.3mf",
    "11_mpu6050_gy521.3mf",
    "12_battery_2s_18650.3mf",
    "13_standoffs_fasteners.3mf",
]


def tag(name: str, ns: str = CORE) -> str:
    return f"{{{ns}}}{name}"


def parse_matrix(text: str) -> np.ndarray:
    """Parse 3MF 12-number row-vector affine matrix into 4x4 homogeneous matrix."""
    fields = text.split()
    if len(fields) != 12 or any(not re.fullmatch(r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)", x) for x in fields):
        raise ValueError("Expected 12 decimal numbers in the transform")
    vals = [float(x) for x in fields]
    m = np.eye(4, dtype=np.float64)
    m[:4, :3] = np.array(vals, dtype=np.float64).reshape(4, 3)
    if not np.isfinite(m).all() or np.linalg.det(m[:3, :3]) <= 1e-10:
        raise ValueError("Transform must be finite, nonsingular, and orientation-preserving")
    return m


def apply_matrix(verts: np.ndarray, mat: np.ndarray) -> np.ndarray:
    ones = np.ones((len(verts), 1), dtype=np.float64)
    hom = np.hstack([verts, ones])
    return (hom @ mat)[:, :3]


def load_3mf(path: Path) -> dict:
    with ZipFile(path, "r") as zf:
        names = set(zf.namelist())
        if len(names) != len(zf.namelist()) or zf.testzip() is not None:
            raise AssertionError(f"{path.name}: invalid ZIP member or CRC")
        for req in ("[Content_Types].xml", "_rels/.rels", "3D/3dmodel.model"):
            if req not in names:
                raise AssertionError(f"{path.name}: missing {req}")
        content = ET.fromstring(zf.read("[Content_Types].xml"))
        rel = ET.fromstring(zf.read("_rels/.rels"))
        root = ET.fromstring(zf.read("3D/3dmodel.model"))

    unit = root.attrib.get("unit")
    if root.tag != tag("model") or unit != "millimeter":
        raise AssertionError(f"{path.name}: expected unit='millimeter', got {unit!r}")
    registered = [(x.get("PartName"), x.get("ContentType")) for x in content.findall(tag("Override", CONTENT))]
    targets = [x.get("Target") for x in rel.findall(tag("Relationship", REL)) if x.get("Type") == MODEL_REL]
    if (content.tag != tag("Types", CONTENT) or rel.tag != tag("Relationships", REL)
            or ("/3D/3dmodel.model", MODEL_TYPE) not in registered or targets != ["/3D/3dmodel.model"]):
        raise AssertionError(f"{path.name}: invalid OPC model registration")

    resources = root.find(tag("resources"))
    build = root.find(tag("build"))
    if resources is None or build is None:
        raise AssertionError(f"{path.name}: missing <resources> or <build>")
    ids = [int(element.attrib["id"]) for element in resources]
    if len(set(ids)) != len(ids) or any(not 0 < resource_id < 2**31 for resource_id in ids):
        raise AssertionError(f"{path.name}: invalid or duplicate resource ID")

    base_mats = {}
    for bm in resources.findall(tag("basematerials")):
        bm_id = bm.attrib["id"]
        bases = bm.findall(tag("base"))
        colors = [b.attrib.get("displaycolor", "") for b in bases]
        if not colors:
            raise AssertionError(f"{path.name}: empty <basematerials id={bm_id}>")
        for c in colors:
            if not re.fullmatch(r"#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?", c):
                raise AssertionError(f"{path.name}: invalid displaycolor {c!r}")
        display_id = bm.attrib[tag("displaypropertiesid", MATERIAL)]
        display = [x for x in resources.findall(tag("pbmetallicdisplayproperties", MATERIAL))
                   if x.attrib["id"] == display_id]
        if len(display) != 1 or len(display[0]) != len(colors):
            raise AssertionError(f"{path.name}: inconsistent metallic display properties")
        for finish in display[0]:
            if finish.tag != tag("pbmetallic", MATERIAL) or not all(
                    0 <= float(finish.attrib[key]) <= 1 for key in ("metallicness", "roughness")):
                raise AssertionError(f"{path.name}: invalid metallic display properties")
        base_mats[bm_id] = colors

    if not base_mats:
        raise AssertionError(f"{path.name}: no <basematerials> defined")

    objects = {}
    total_mesh_objects = 0
    for obj in resources.findall(tag("object")):
        oid = obj.attrib["id"]
        name = obj.attrib.get("name", f"object_{oid}")
        mesh_el = obj.find(tag("mesh"))
        comp_el = obj.find(tag("components"))
        if len(obj) != 1 or obj.get("type") != "model":
            raise AssertionError(f"{path.name}/{name}: expected one model mesh or components element")
        if mesh_el is not None:
            total_mesh_objects += 1
            v_els = mesh_el.find(tag("vertices")).findall(tag("vertex"))
            t_els = mesh_el.find(tag("triangles")).findall(tag("triangle"))
            verts = np.array(
                [[float(v.attrib["x"]), float(v.attrib["y"]), float(v.attrib["z"])] for v in v_els],
                dtype=np.float64,
            )
            if len(verts) == 0 or not np.isfinite(verts).all():
                raise AssertionError(f"{path.name}/{name}: empty or non-finite vertices")
            faces = []
            obj_pid = obj.attrib.get("pid")
            obj_pindex = obj.attrib.get("pindex")
            for t in t_els:
                i1, i2, i3 = int(t.attrib["v1"]), int(t.attrib["v2"]), int(t.attrib["v3"])
                if not (0 <= i1 < len(verts) and 0 <= i2 < len(verts) and 0 <= i3 < len(verts)):
                    raise AssertionError(f"{path.name}/{name}: triangle index out of bounds")
                if i1 == i2 or i2 == i3 or i3 == i1:
                    raise AssertionError(f"{path.name}/{name}: duplicate vertex index in triangle")
                pid = t.attrib.get("pid", obj_pid)
                p1 = t.attrib.get("p1", obj_pindex)
                if pid not in base_mats or p1 is None or not (0 <= int(p1) < len(base_mats[pid])):
                    raise AssertionError(f"{path.name}/{name}: invalid material binding pid={pid} p1={p1}")
                if int(t.attrib.get("p2", p1)) != int(p1) or int(t.attrib.get("p3", p1)) != int(p1):
                    raise AssertionError(f"{path.name}/{name}: base material gradient")
                faces.append((i1, i2, i3))
            faces_arr = np.array(faces, dtype=np.int64)
            if len(faces_arr) == 0:
                raise AssertionError(f"{path.name}/{name}: zero triangles")
            p0 = verts[faces_arr[:, 0]]
            p1 = verts[faces_arr[:, 1]]
            p2 = verts[faces_arr[:, 2]]
            normals = np.cross(p1 - p0, p2 - p0)
            areas = 0.5 * np.linalg.norm(normals, axis=1)
            if np.any(areas <= 1e-12):
                bad = int(np.sum(areas <= 1e-12))
                raise AssertionError(f"{path.name}/{name}: {bad} zero-area degenerate triangles")
            edges = np.concatenate([faces_arr[:, [0, 1]], faces_arr[:, [1, 2]], faces_arr[:, [2, 0]]])
            directed = np.sort(edges[:, 0] * len(verts) + edges[:, 1])
            reverse = np.sort(edges[:, 1] * len(verts) + edges[:, 0])
            volume = np.einsum("ij,ij->", p0 - verts[0], normals) / 6
            if (not np.array_equal(directed, reverse) or np.any(np.diff(directed) == 0) or volume <= 0):
                raise AssertionError(f"{path.name}/{name}: open mesh, inconsistent winding, or inward normals")
            objects[oid] = {"name": name, "verts": verts, "faces": faces_arr, "components": None}
        elif comp_el is not None:
            comps = []
            for c in comp_el.findall(tag("component")):
                if c.attrib["objectid"] not in objects:
                    raise AssertionError(f"{path.name}/{name}: missing, forward or cyclic component reference")
                comps.append((c.attrib["objectid"], parse_matrix(c.attrib["transform"])))
            if not comps:
                raise AssertionError(f"{path.name}/{name}: empty <components>")
            objects[oid] = {"name": name, "verts": None, "faces": None, "components": comps}
        else:
            raise AssertionError(f"{path.name}/{name}: neither <mesh> nor <components>")

    items = build.findall(tag("item"))
    if len(items) != 1:
        raise AssertionError(f"{path.name}: expected exactly one build item")

    def expand(oid: str, mat: np.ndarray) -> tuple[list[np.ndarray], int]:
        node = objects[oid]
        if node["verts"] is not None:
            return [apply_matrix(node["verts"], mat)], len(node["faces"])
        all_v = []
        tri_count = 0
        for cid, cmat in node["components"]:
            vs, tc = expand(cid, cmat @ mat)
            all_v.extend(vs)
            tri_count += tc
        return all_v, tri_count

    top_children = {}
    all_verts = []
    total_tris = 0
    for item in items:
        oid = item.attrib["objectid"]
        imat = parse_matrix(item.attrib["transform"])
        vs, tc = expand(oid, imat)
        all_verts.extend(vs)
        total_tris += tc
        root_obj = objects[oid]
        if root_obj["components"]:
            for cid, cmat in root_obj["components"]:
                cname = objects[cid]["name"]
                cvs, ctc = expand(cid, cmat @ imat)
                stacked = np.vstack(cvs)
                if path.name == "maze_robot_assembly.3mf" and cname in top_children:
                    raise AssertionError(f"{path.name}: duplicate instance name {cname}")
                top_children[cname] = {
                    "min": stacked.min(axis=0),
                    "max": stacked.max(axis=0),
                    "triangles": ctc,
                }
                part = objects[cid]
                if cname in ("Bottom plate", "Top plate") and part["components"] and len(cvs) == 1:
                    deck_id = part["components"][0][0]
                    top_children[cname]["mesh"] = (stacked, objects[deck_id]["faces"])

    stacked_all = np.vstack(all_verts)
    return {
        "name": path.name,
        "min": stacked_all.min(axis=0),
        "max": stacked_all.max(axis=0),
        "size": stacked_all.max(axis=0) - stacked_all.min(axis=0),
        "triangles": total_tris,
        "colors": sum(len(v) for v in base_mats.values()),
        "mesh_objects": total_mesh_objects,
        "unique_triangles": sum(len(obj["faces"]) for obj in objects.values() if obj["faces"] is not None),
        "top_children": top_children,
    }


def bbox_gap(a: dict, b: dict) -> tuple[float, float, float]:
    """Axis-aligned gap (>0 separated, <=0 overlapping on that axis)."""
    gaps = []
    for axis in range(3):
        g = max(a["min"][axis] - b["max"][axis], b["min"][axis] - a["max"][axis])
        gaps.append(float(g))
    return tuple(gaps)


def bbox_intersects(a: dict, b: dict, eps: float = -1e-4) -> bool:
    return all(g < eps for g in bbox_gap(a, b))


def z_intersections(deck, x, y):
    vertices, faces = deck["mesh"]
    a, b, c = vertices[faces].transpose(1, 0, 2)
    u, v = b - a, c - a
    p = np.array([x, y]) - a[:, :2]
    det = u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]
    nonvertical = np.abs(det) > 1e-10
    denominator = np.where(nonvertical, det, 1)
    s = (p[:, 0] * v[:, 1] - p[:, 1] * v[:, 0]) / denominator
    t = (u[:, 0] * p[:, 1] - u[:, 1] * p[:, 0]) / denominator
    hit = nonvertical & (s >= -1e-8) & (t >= -1e-8) & (s + t <= 1 + 1e-8)
    return np.unique(np.round((a[:, 2] + s * u[:, 2] + t * v[:, 2])[hit], 6))


def check_datums(children):
    required = {
        "Bottom plate", "Top plate", "Left MC310 motor", "Right MC310 motor", "U-bracket",
        "Left 65 mm wheel", "Right 65 mm wheel", "CY-12A caster", "YB-MUX04-2.0 infrared sensor",
        "AT8236 driver", "Custom carrier PCB", "YD-ESP32-S3", "GY-521 MPU6050",
        "2S 18650 battery holder", "Standoffs and fasteners",
    }
    if children.keys() != required:
        raise AssertionError("Assembly must contain all 15 named part instances")
    for name, size in {
            "U-bracket": [102, 25, 30], "Left 65 mm wheel": [26, 65, 65],
            "Right 65 mm wheel": [26, 65, 65], "YB-MUX04-2.0 infrared sensor": [91.11, 36.5, 13.5],
            "Left MC310 motor": [58.4, 24.8, 24.8], "Right MC310 motor": [58.4, 24.8, 24.8],
    }.items():
        part = children[name]
        if not np.allclose(part["max"] - part["min"], size, atol=1e-6, rtol=0):
            raise AssertionError(f"{name}: unexpected exported dimensions")
    if not np.isclose(children["U-bracket"]["min"][2], 14.5, atol=1e-6):
        raise AssertionError("U-bracket does not sit on the bottom deck")
    caster = children["CY-12A caster"]
    if not np.isclose(caster["max"][2] - caster["min"][2], 15, atol=1e-6):
        raise AssertionError("CY-12A caster height is not 15 mm")
    bottom, top = children["Bottom plate"], children["Top plate"]
    for deck, point, expected in (
            (bottom, (35.8, 103.8), [11.5, 14.5]),
            (bottom, (17.5, 123.63), [11.5, 13.7]),
            (bottom, (0.58, 135.28), [11.5, 13.7]),
            (top, (40.1, 104.4), [47.5, 50.5])):
        heights = z_intersections(deck, *point)
        if heights.tolist() != expected:
            raise AssertionError(f"Deck or recessed caster seat at {point} is {heights}, expected {expected}")
    for deck, points in (
            (bottom, [(0.11, 35.82), (37.1, 17.6), (0.12, 121.23), (0.35, 134.74),
                      (0.31, 83.57), (-38.91, 85.45)]),
            (top, [(0.39, 13.0), (0.41, 58.0)])):
        for point in points:
            if len(z_intersections(deck, *point)):
                raise AssertionError(f"Deck aperture blocked at {point}")


def write_report(files, failures, measurements=None):
    report = {"status": "FAIL" if failures else "PASS",
              "passed": sum(item["status"] == "PASS" for item in files.values()),
              "expected": 14, "files": files, "assembly": measurements,
              "failures": failures}
    if OUTPUT.is_dir():
        (OUTPUT / "verification_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")


def file_summary(info):
    return {"status": "PASS", "size_mm": np.round(info["size"], 5).tolist(),
            "instanced_triangles": info["triangles"], "unique_triangles": info["unique_triangles"],
            "mesh_objects": info["mesh_objects"], "materials": info["colors"]}


def main() -> int:
    failures: list[str] = []
    parts_dir = OUTPUT / "parts"
    files = {}

    print("=== 1. Verifying 13 Standalone Part 3MF Files ===")
    for fname in EXPECTED_PARTS:
        p = parts_dir / fname
        try:
            info = load_3mf(p)
        except PACKAGE_ERRORS as error:
            failures.append(f"{fname}: {error}")
            files[fname] = {"status": "FAIL", "error": str(error)}
            continue
        files[fname] = file_summary(info)
        sx, sy, sz = info["size"]
        print(
            f"[OK] {fname:32s} | tris={info['triangles']:6,d} | colors={info['colors']:2d} "
            f"| size={sx:6.2f} x {sy:6.2f} x {sz:5.2f} mm"
        )

    print("\n=== 2. Verifying Full Robot Assembly 3MF ===")
    asm_path = OUTPUT / "maze_robot_assembly.3mf"
    try:
        asm = load_3mf(asm_path)
        check_datums(asm["top_children"])
    except PACKAGE_ERRORS as error:
        failures.append(f"{asm_path.name}: {error}")
        files[asm_path.name] = {"status": "FAIL", "error": str(error)}
        write_report(files, failures)
        print("\n".join(f"[FAIL] {f}" for f in failures))
        return 1
    failures_before_assembly = len(failures)
    files[asm_path.name] = file_summary(asm)
    sx, sy, sz = asm["size"]
    print(
        f"[OK] {asm['name']} | tris={asm['triangles']:,d} | colors={asm['colors']} "
        f"| bbox=[{asm['min'][0]:.2f}..{asm['max'][0]:.2f}, "
        f"{asm['min'][1]:.2f}..{asm['max'][1]:.2f}, "
        f"{asm['min'][2]:.2f}..{asm['max'][2]:.2f}] mm"
    )
    print(f"     Overall envelope: {sx:.2f} (W) x {sy:.2f} (L) x {sz:.2f} (H) mm")

    if sx > 230.0 or sy > 230.0 or sz > 100.0:
        failures.append(f"Envelope exceeds 230x230x100 mm rule limit: {sx:.2f}x{sy:.2f}x{sz:.2f}")

    ch = asm["top_children"]
    print("\n=== 3. Component Bounding Boxes & Clearances ===")
    for cname, cinfo in ch.items():
        mn, mx = cinfo["min"], cinfo["max"]
        print(
            f"  - {cname:30s}: X[{mn[0]:6.2f},{mx[0]:6.2f}] "
            f"Y[{mn[1]:6.2f},{mx[1]:6.2f}] Z[{mn[2]:6.2f},{mx[2]:6.2f}]"
        )

    # Check ground contact
    ground = {}
    for key in ("Left 65 mm wheel", "Right 65 mm wheel", "CY-12A caster"):
        if key not in ch:
            failures.append(f"Missing assembly component: {key}")
            continue
        zmin = ch[key]["min"][2]
        ground[key] = round(float(zmin), 5)
        if abs(zmin) > 0.15:
            failures.append(f"{key} Z_min={zmin:.3f} mm (expected 0.00 ± 0.15 mm)")
        else:
            print(f"[CHECK OK] {key} ground contact Z_min = {zmin:.3f} mm")

    # Check top plate vs motors Z clearance (>= 2.0 mm)
    top_zmin = ch["Top plate"]["min"][2]
    motor_zmax = max(ch["Left MC310 motor"]["max"][2], ch["Right MC310 motor"]["max"][2])
    motor_top_gap = top_zmin - motor_zmax
    print(f"[CHECK] Top plate Z_min ({top_zmin:.2f}) - Motor Z_max ({motor_zmax:.2f}) = {motor_top_gap:.2f} mm")
    if motor_top_gap < 2.0:
        failures.append(f"Top plate to motor clearance {motor_top_gap:.2f} mm < 2.0 mm")

    # Check left vs right motor gap in X
    lm_xmax = ch["Left MC310 motor"]["max"][0]
    rm_xmin = ch["Right MC310 motor"]["min"][0]
    motor_x_gap = rm_xmin - lm_xmax
    print(f"[CHECK] Left-Right motor center X gap = {motor_x_gap:.2f} mm")
    if motor_x_gap <= 0.5:
        failures.append(f"Motors collide or too close in X: gap={motor_x_gap:.2f} mm")

    # Check battery vs motors, IR sensor, bottom plate
    bat = ch["2S 18650 battery holder"]
    battery_gaps = {}
    for other_name in ("Left MC310 motor", "Right MC310 motor", "YB-MUX04-2.0 infrared sensor"):
        other = ch[other_name]
        g = bbox_gap(bat, other)
        battery_gaps[other_name] = np.round(g, 5).tolist()
        if max(g) <= 0:
            failures.append(f"Battery bbox intersects {other_name}: axis gaps={g}")
        else:
            print(f"[CHECK OK] Battery vs {other_name} non-overlapping (axis gaps={[round(x, 2) for x in g]})")

    # Battery bottom vs bottom plate top (battery hangs above bottom plate window)
    bat_zmin = bat["min"][2]
    bot_zmax = ch["Bottom plate"]["max"][2]
    bottom_gap = bat_zmin - bot_zmax
    if bottom_gap <= 0:
        failures.append(f"Battery envelope overlaps the bottom deck in Z: {bottom_gap:.2f} mm")
    else:
        print(f"[CHECK OK] Battery vs Bottom plate including bosses: Z gap={bottom_gap:.2f} mm")

    # Check AT8236 driver vs custom carrier PCB on top deck
    drv = ch["AT8236 driver"]
    car = ch["Custom carrier PCB"]
    drv_car_gap = bbox_gap(drv, car)
    if drv_car_gap[1] <= 0:
        failures.append(f"AT8236 driver overlaps Custom carrier PCB: gaps={drv_car_gap}")
    else:
        print(f"[CHECK OK] AT8236 driver vs Custom carrier PCB separated (Y gap={drv_car_gap[1]:.2f} mm)")

    # Check ESP32-S3 and MPU6050 non-overlapping with each other
    esp = ch["YD-ESP32-S3"]
    imu = ch["GY-521 MPU6050"]
    if bbox_intersects(esp, imu):
        failures.append(f"YD-ESP32-S3 overlaps GY-521 MPU6050: gaps={bbox_gap(esp, imu)}")
    else:
        print(f"[CHECK OK] YD-ESP32-S3 vs GY-521 MPU6050 separated (gaps={[round(x, 2) for x in bbox_gap(esp, imu)]})")

    if len(failures) > failures_before_assembly:
        files[asm_path.name]["status"] = "FAIL"
    write_report(files, failures, {
        "bounds_mm": [np.round(asm["min"], 5).tolist(), np.round(asm["max"], 5).tolist()],
        "ground_z_mm": ground,
        "top_deck_over_motor_z_mm": round(float(motor_top_gap), 5),
        "motor_to_motor_x_mm": round(float(motor_x_gap), 5),
        "battery_signed_axis_gaps_mm": battery_gaps,
        "battery_over_bottom_deck_z_mm": round(float(bottom_gap), 5),
        "driver_to_carrier_y_mm": round(float(drv_car_gap[1]), 5),
        "deck_datums_and_apertures": "PASS",
    })
    if failures:
        print("\n=== VERIFICATION FAILED ===")
        for f in failures:
            print(f"  [FAIL] {f}")
        return 1

    print("\n=== ALL 3MF VERIFICATION CHECKS PASSED ===")
    return 0


if __name__ == "__main__":
    sys.exit(main())
