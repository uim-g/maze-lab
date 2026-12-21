[中文版](README.md) · [Project home](../../../README.md)

# Maze Robot V14 · Colored 3MF Assembly & Printable Decks

Built from the [V14 chassis design spec](../docs/CHASSIS_DESIGN_V14_EN.md), [reference dimension drawings](../../reference/specs/), and the finalized [`BHB_v1.0_RevB` Gerber package](../../electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip). All dimensions are in `mm`. V14 is a verified digital CAD release awaiting physical slicing and trial assembly. Do not mix hole tables with the earlier V1 model (`cdb0270`).

## Usage

- **[Bottom deck (`01_Bottom_V14.3mf`)](01_Bottom_V14.3mf)** and **[Top deck (`02_Top_V14.3mf`)](02_Top_V14.3mf)** are standalone watertight meshes oriented flat-side-down on the print bed (raised ribs/bosses facing up). Flip the top deck `180°` about the longitudinal axis during physical assembly. Keep `100%` scale in your slicer and inspect first-layer bridges, flared IR apertures, and heat-set blind holes before full printing.
- **[Colored assembly (`03_Assembly_V14.3mf`)](03_Assembly_V14.3mf)** is an 18-group visual and clearance reference (including cells, fasteners, retention strap, and indicative cable routes) — **do not slice the full assembly for printing**. Open **[`V14_Viewer.html`](V14_Viewer.html)** directly in any WebGL 2 browser (fully offline, Three.js `0.165.0` embedded) to orbit, explode, and toggle individual components.
- **[Individual reference parts (`parts/`)](parts/)** contain 16 standalone `.3mf` reference models in vehicle orientation. Coordinate origin `(0, 0, 0)` is the ground projection of the drive-axle midpoint (`+X` right, `+Y` forward, `+Z` up).

![V14 Colored Assembly](Car.png)
![Bottom deck (left) and print-flipped top deck (right)](Decks.png)

## Verification & Reproducibility

[`checks.json`](checks.json) and [`check_log.txt`](check_log.txt) record post-export mesh readback and pairwise boolean intersection checks:
- **Bottom deck**: `12,308` triangles, `20` through-features, single watertight manifold body.
- **Top deck**: `12,956` triangles, `18` through-features, single watertight manifold body.
- **Full V14 assembly**: `428,688` triangles, `51` display colors, nominal bare deck `100 × 175 × 3 mm`, full envelope with indicative cables **`155 × 179.53 × 80.52 mm`**. Pairwise boolean checks report zero unintended collisions (only the expected knurled heat-set insert press-fit interference).

Parametric build scripts live in [`src/`](src/) (`Python 3.12`, `numpy 2.3.5`, `manifold3d 4.0.0`, `trimesh 5.2.5`). From `src/`, run `python3 export.py`, `python3 verify.py`, and `python3 gauges.py` to rebuild 3MFs, verify manifold/collision properties, and ray-cast hole/slot gauges. The carrier PCB script reads [`../../electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip`](../../electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip) directly (falling back to `src/revb_inputs.zip`).
