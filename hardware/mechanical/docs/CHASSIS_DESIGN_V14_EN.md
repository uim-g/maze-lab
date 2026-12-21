[中文完整版](CHASSIS_DESIGN_V14.md) · [V1–V14 Changelog](CHASSIS_CHANGELOG_EN.md) · [Project home](../../../README.md)

# Dual-Deck Chassis & Top Plate Design Spec (V14)

> **Status**: V14 parametric 3MF decks and 18-group colored assembly are generated and boolean-verified ([`checks.json`](../cad/checks.json)), awaiting physical PETG slicing and bench fitment. For full manufacturing notes and tolerances in Chinese, see [`CHASSIS_DESIGN_V14.md`](CHASSIS_DESIGN_V14.md).

![V14 Assembly Overview](chassis_review_v14/V14-assembly.png)

![V14 Top & Bottom Deck Faces](chassis_review_v14/V14-faces.png)

[Bottom deck detail](chassis_review_v14/V14-bottom.png) · [Top deck detail](chassis_review_v14/V14-top.png) · [Inter-deck cable section](chassis_review_v14/V14-section.png)

## 1. Frozen Architecture & Print Orientation

| Subsystem | V14 Specification |
|---|---|
| **Decks** | Black PETG, `100 × 175 × 3 mm` (`R7` corners), flat outer face against print bed (`01_Bottom_V14.3mf`, `02_Top_V14.3mf`) |
| **Inter-deck Standoffs** | `4× M3 × 35 mm` female-female nylon standoffs at `(±42, −26)` and `(±42, 129)` |
| **PCB Mounting** | Front **`BHB_v1.0_RevB`** (`80 × 76 mm`, `72 × 68 mm` holes centered at `(0, 88)`); rear **`AT8236`** (`58 × 49 mm` holes centered at `(0, −3)`), each on `4× M3 × 6 mm` nylon standoffs |
| **Drive & Caster** | Rear `2× MC310` motors on shared `2 mm` steel U-bracket (`64 × 17 mm` `Ø3.3` holes) + `Ø65 × 26 mm` tires; front `CY-12A` ball caster at `(0, 121)` with `0.8 mm` recessed pocket |
| **Battery Bay** | Underslung transverse 2S 18650 holder on two `Ø9 × 6 mm` heat-set bosses (`±27.7, 35.5`), `20 mm` longitudinal Velcro retention strap, and `81 × 43 mm` bottom battery swap window reinforced with `S`-curve longitudinal ribs and 8 gussets |
| **Line Sensor & Shroud** | Downward `YB-MUX04-2.0` at optical axis `Y = 84.95 mm` (`11.1 mm` pitch), 8 individual flared apertures (`8 × 13 mm` top → `9.2 × 15 mm` bottom) with integrated `5 mm` shared-wall shading shroud and D-cut heat-set bosses |
| **Cable Routing** | Top-deck IR slot `40 × 10 mm` at `(−6, 69)` for vertical header exit; dual enclosed rear motor-wire slots `22 × 10 mm` at `(−13.3 / +12.3, −19.5)` under `AT8236`; `Ø6 mm` `VIN` wire hole at `(+42, −15)` |

## 2. Coordinate & Datum Summary

Vehicle frame: origin `(0, 0, 0)` at ground projection of drive-axle midpoint (`+X` right, `+Y` forward, `+Z` up; deck bounds `X = ±50`, `Y = −35..140`).

| Height Datum | Nominal `Z` (`mm`) |
|---|---:|
| Wheel & caster ground contact | `0.0` |
| Drive axle centerline | `32.5` |
| Bottom deck lower / upper face | `11.5` / `14.5` |
| Top deck lower / upper face | `49.5` / `52.5` |
| Carrier & driver PCB underside (with `0.5 mm` base washer) | `59.0` |
| Full modeled height (with horizontal OLED & indicative cables) | `80.52` |
