[中文完整版](CHASSIS_DESIGN_V14_CN.md) · [V1–V14 Changelog](CHASSIS_CHANGELOG.md) · [Project home](../../../README.md)

# Dual-Deck Chassis & Top Plate Design Spec (V14)

> **Status**: V14 parametric 3MF printable decks (`01_Bottom_V14.3mf`, `02_Top_V14.3mf`) and 18-group colored assembly (`03_Assembly_V14.3mf`) are generated and boolean-verified, awaiting physical PETG slicing and trial fitment. See [V1–V14 Changelog](CHASSIS_CHANGELOG.md) and [V14 CAD README](https://github.com/uim-g/maze-lab/blob/e9758106d22075eb5eb80a8c41397e358062a0f1/hardware/mechanical/cad/README.md).
>
> All linear dimensions are in `mm`. Rectangles are written as lateral `X ×` longitudinal `Y`; `R` denotes fillet radius, `Ø` denotes diameter.

## V14 Engineering Highlights

- **Confirmed cable routing**: Top-deck IR cable slot centered at `(−6, 69)`, size `40 × 10`. The IR sensor uses an upward straight pin header on the PCB rear; the plug exits vertically through the slot, folds rearward between the top deck and carrier PCB, and routes into `J3`. Sensor position, longitudinal battery strap, and dual rear enclosed motor-wire slots remain unchanged.
- **Mechanical refinements for trial print**: Four heat-set blind holes are `6.5` deep (`Ø4.0` initial pilot); IR bosses use `Ø9` D-cut profiles flattened on the pin-header side (`Y = 67.2`); flared IR apertures taper from `8 × 13` (top) to `9.2 × 15` (bottom) with an integrated `5` tall shared-wall shading shroud (`1.6` nominal outer wall).

![V14 Assembly Overview](chassis_review_v14/V14-assembly.png)

*Isometric concept overlay with the Rev.B top view. Motors, controller, and plugs are simplified; OLED and minor harnesses omitted.*

![V14 Top & Bottom Deck Faces](chassis_review_v14/V14-faces.png)

[Bottom deck detail](chassis_review_v14/V14-bottom.png) · [Top deck detail](chassis_review_v14/V14-top.png) · [Inter-deck cable section](chassis_review_v14/V14-section.png)

---

## 1. Frozen Architecture & Print Orientation

| Subsystem | V14 Specification |
|---|---|
| **Decks** | Black PETG, `100 × 175 × 3`, rounded rectangle (`R7` corners). Full width retained; no decorative cutouts or logos |
| **Inter-Deck Standoffs** | `4× M3 × 35` female-female through-threaded nylon standoffs clamping both decks (replacing `30 mm` brass standoffs) |
| **PCB Mounting** | Front `BHB_v1.0_RevB` (`80 × 76`) and rear `AT8236` (`68 × 58.7`), each on `4× M3 × 6` female-female nylon standoffs; uses `AT8236` onboard switch only |
| **Drive & Caster** | Rear `2× MC310` gearmotors on shared `2 mm` steel U-bracket + `Ø65 × 26` tires; single front `CY-12A` ball caster |
| **Battery Bay** | Transverse underslung `2S 18650` holder secured by two low-profile M3 screws + one `20` wide longitudinal Velcro retention strap; bottom swap window |
| **Line Sensor** | Downward `YB-MUX04-2.0` 8-channel IR array, 8 individual flared apertures + integrated shared-wall shading shroud, D-cut bosses with tuning shims |
| **Fasteners** | Standard M3 socket-head cap screws (except low-profile M3 inside battery box); plain through-holes or heat-set insert bosses, no countersinks |
| **Print Orientation** | Ribs and bosses protrude on one side only. Bottom deck prints underside-down; top deck prints top-surface-down (flipped `180°` for assembly). Both print features-up, support-free target |
| **Boss Root Fillets** | `R1` outward root fillets (`R1.5` candidate) at the two battery-holder bosses; flat mating face and height preserved |

---

## 2. Vehicle Coordinate Frame & Complete Hole/Feature Table

Top-down vehicle view with nose pointing `+Y`. Origin `(0, 0, 0)` is the ground projection of the drive-axle midpoint (`+X` right, `+Y` forward, `+Z` up; ground `Z = 0`). Deck bounds: `X = ±50`, `Y = −35..140`. *(Note: top-deck print orientation mirrors left/right when nose points up.)*

| Deck & Feature | `X` (`mm`) | `Y` (`mm`) | Qty & Specification |
|---|---:|---:|---|
| Inter-deck standoff holes (both decks) | `±42` | `−26`, `129` | 4 per deck, `Ø3.4` M3 through-holes |
| Bottom deck U-bracket mount | `±32` | `−8.5`, `8.5` | 4× `Ø3.4` through-holes (matches `64 × 17` `Ø3.3` bracket holes) |
| Bottom deck caster pocket | `0` | `121` | `Ø28` center hole; recessed flange seat `48.5 × 30`, `R8`, depth `0.8` |
| Caster mounting ears | `±17.5` | `121` | 2 holes, `35` pitch |
| IR sensor mounting bosses | `±13.3` | `70.8` | 2× D-shaped bosses (`Ø9`, flat at `Y = 67.2`), height `5.5` |
| 8× IR optical apertures | `±5.55`, `±16.65`, `±27.75`, `±38.85` | `84.95` | `11.1` pitch, flared `8 × 13` (top) → `9.2 × 15` (bottom) |
| Bottom battery swap window | `0` | `35.5` | `81 × 43`, `R4` corners |
| Window longitudinal ribs | `±41.7` | `37.5` | 2× ribs flush with window straight edges (`2.4` W × `5` H × `49` L) |
| Top deck `BHB_v1.0_RevB` mount | `±36` | `54`, `122` | 4 holes, `72 × 68` pitch, PCB centered at `(0, 88)` |
| Top deck `AT8236` mount | `±29` | `−27.5`, `21.5` | 4 holes, `58 × 49` pitch, PCB centered at `(0, −3)` |
| Battery holder heat-set bosses | `±27.7` | `35.5` | 2× `Ø9 × 6` bosses on top-deck underside, `55.4` pitch (`R1` fillet) |
| Velcro retention strap slots | `0` | `12`, `59` | 2× transverse slots, `24 × 4` each with rounded ends |
| IR cable slot (top deck) | `−6` | `69` | `40 × 10`, `R1`, aligned over active 12-pin IR header |
| Rear enclosed motor-wire slots | `−13.3`, `+12.3` | `−19.5` | 2× `22 × 10`, `R1.5`, located underneath `AT8236` |
| Battery `VIN` wire hole | `+42` | `−15` | `Ø6` through-hole near rear-right `VIN` terminal |

---

## 3. Bottom Deck Structure

### 3.1 Battery Window Reinforcement
- Each side of the `81` wide swap window leaves `(100 − 81) / 2 = 9.5` of deck web.
- Two longitudinal ribs (`2.4` W × `5` H × `49` L, `Y = 13..62`) run flush along the window edges with `4` long smooth cubic `S`-ramps (`5 × (3t² − 2t³)`) at both ends and `R1` root fillets toward the solid web.
- Eight outward triangular gussets (4 per side at `Y = 23, 33, 43, 53`; `5` base × `4` H × `1.6` thick) stiffen the ribs while leaving `2.1` outer edge margin.

### 3.2 IR Sensor Array & Integrated Shading Shroud
- **Header & wiring**: Use an upward straight pin header on the IR PCB rear; map only the 12 used pins (`5V, GND, KEY, RESET, X1–X8`) to `BHB_v1.0_RevB` `J3` (do not connect unused UART/I²C pins on the 16-pin module).
- **Clearance**: Nominal header centerline at `Y = 66.15` sits inside the top-deck slot (`X = −26..14`, `Y = 64..74`), leaving `27.1` vertical space between the IR PCB back (`Z = 22.4`) and top-deck underside (`Z = 49.5`).
- **Shading shroud**: 8 individual flared apertures (`11.1` pitch, `8 × 13` top → `9.2 × 15` bottom, `1.9` minimum bottom septum) topped by a single `5` tall 8-cell shading shroud (`88.9 × 16.2` outer footprint, 7 shared `3.1` interior walls). Two rear-wall notches (`X = −24.8, −36.6`, width `11.3`, height reduced to `1.95`) clear the unused white `PH2.0` sockets.
- **Optical height**: Boss height `5.5` + `0.8` initial shim places the IR PCB bottom at `Z = 20.8`, recessing emitter/receiver lenses `0.5–1.05` above the `Z = 11.5` bottom deck face (`~12.0–12.55` ground clearance).

### 3.3 Drive Wheels, U-Bracket & Leveling
- Based on `Ø65 × 26` tires, `129` wheel track, and `18` axle height on the steel U-bracket ([Spec 02](../../reference/specs/02_bracket_MC310_U_shape.jpg)): inner tire-to-deck clearance is `1.5` per side. Always use the `64 × 17` `Ø3.3` mounting holes (never the outer `Ø2.4` holes).

| Height Datum | Nominal `Z` (`mm`) |
|---|---:|
| Wheel & caster ground contact | `0.0` |
| Drive axle centerline | `32.5` |
| Bottom deck lower / upper face | `11.5` / `14.5` |
| Top deck lower / upper face | `49.5` / `52.5` |
| Carrier & driver PCB underside (with `0.5` base washer) | `59.0` |
| Full modeled height (horizontal OLED + indicative cables) | `80.52` |

- **Caster leveling**: `CY-12A` total height is `15` (`Ø12` ball, `0.8` flange). The `0.8` deck recess puts the flange seat at `Z = 13.7`; adding `0.5` shims reaches the `Z = 14.2` target. Re-level under full battery load.

---

## 4. Top Deck, Cable Routing & Battery Bay

![V14 Inter-Deck Section & Routing](chassis_review_v14/V14-section.png)

### 4.1 PCB Mounting & Under-Board Clearance
- Front **`BHB_v1.0_RevB`** (`80 × 76 × 1.6`, [PCB folder](../../electronics/pcb/README.md)) and rear **`AT8236`** (`68 × 58.7`, rotated `180°` with `VIN` rear-right) each sit on `M3 × 6` standoffs + `0.5` base washers (`6.5` total under-board clearance).
- Motor `PH2.0 → XH2.54 6P` plugs thread through the dual rear enclosed slots before mounting `AT8236`. Battery leads pass through the `(+42, −15)` `Ø6` hole.
- **PCB header projection check** (from `Drill_PTH_Through.DRL` in [`Gerber_BHB_v1.0_RevB_FINAL.zip`](../../electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip), transformed via `X = drill_X − 40`, `Y = drill_Y + 126`):

| Header | `X` Range (`mm`) | `Y` (`mm`) | Clearance Note |
|---|---|---|---|
| `J2` | `−18.17 .. 35.17` | `65.60` | Overlaps IR cable slot projection |
| `J3` | `−25.47 .. 2.47` | `56.20` | `0.8` behind front strap slot edge; route cable rearward past `Y = 50` before turning up |
| `J4` | `12.38 .. 27.62` | `54.93`, `57.47` | Leftmost pin is `0.38` from strap-slot right edge; verify solder tails & plug housing |

*Assembly order*: Tighten underside standoffs first → thread Velcro strap (single-layer on deck top) and harnesses → mount battery holder → mount PCBs. Trim excessive header solder tails and add local abrasion tape where harnesses cross under `J2/J3/J4`.

### 4.2 Battery Holder, Dual Bosses & Retention Strap
- Per [Spec 07](../../reference/specs/07_battery_box.jpg): holder body `77.10 × 39.90 × 15`, terminal span `86`, dual `Ø3.20` mounting holes on `55.40` pitch, concentric with the swap window (`1.95` lateral / `1.55` longitudinal margin).
- Two `Ø9 × 6` bosses on the top-deck underside carry M3 heat-set inserts; low-profile M3 screws (`head height ≤ 1.5`) fasten from inside the holder without touching cell wraps.
- The `20` wide longitudinal Velcro strap loops through `(0, 12)` and `(0, 59)` to retain both 18650 cells independently of the holder screws and allow bottom-window swaps without removing PCBs.
- Vertical clearance beneath cells (`20.45` est. pack height): `35 − 6 − 20.45 = 8.55` above the bottom deck.

---

## 5. Fasteners & Heat-Set Inserts

| Location | Qty | Trial-Fit Spec & Notes |
|---|---:|---|
| `35 mm` inter-deck standoffs | 4 standoffs, 8 screws | `M3 × 8` both ends (`~5` engagement through `3` deck) |
| `6 mm` PCB standoffs | 8 standoffs, 16 screws | Check thread collision below when using `M3 × 6` both ends |
| IR module | 2 screws | `M3 × 6` (`~3.6` engagement through `1.6` PCB + `0.8` shim) |
| Battery holder | 2 screws | Low-profile M3 (`head ≤ 1.5`), verify zero contact with cells |
| U-bracket to bottom deck | 4 sets | Prefer supplied bracket hardware; check ground clearance if using `M3 × 12` |
| `CY-12A` caster | 2 sets | `M3 × 8` candidate + wide washer over `Ø4` mounting ear |

- **6 mm standoff thread-collision check**: With `1.6` PCB and `0.5` bottom washer, two `M3 × 6` screws engage `(6 − 1.6) + (6 − 3 − 0.5) = 6.9 > 6.0` (interfering by `0.9`). Adding a `2.0` insulating washer under the top screw head reduces engagement to `2.4 + 2.5 = 4.9` (`1.1` safety margin).
- **Heat-set inserts (4 total)**: `M3 × 4 L × Ø4.5 OD` knurled brass inserts (2 IR bosses, 2 battery bosses). Blind holes are `6.5` deep (`2.0` solid floor on IR bosses, `2.5` on battery bosses). Test-fit pilot diameters (`Ø3.8–4.1`) in the same PETG batch before final printing.

---

## 6. Envelope Verification & Pre-Print Checklist

- Competition limit: `230 × 230 × 100 mm` (excluding jumpers). V14 bare deck is `100 × 175 mm`; modeled envelope with horizontal OLED and indicative cables is **`155 × 179.53 × 80.52 mm`**.
- [ ] Verify U-bracket `64 × 17` hole pattern, wheel track (`129`), coupler engagement, and tire-to-deck sweep clearance.
- [ ] Test-print heat-set pilot holes in PETG and verify `M3 × 4 × 4.5` insert pull-out and verticality.
- [ ] Dry-fit without cells first: confirm `6 mm` standoff screw margins, low-profile battery screw clearance, and cable-slot plug passage.
- [ ] After full assembly: verify 3-point deck leveling, IR working height (`~12 mm`), shading shroud cross-talk, USB-C & power-switch access, and sub-5-second bottom battery swap.

---

## 7. References & Revision History

- [Manufacturer Dimension Specs (`01`–`07`)](../../reference/specs/)
- [Full V1–V14 Chassis Changelog](CHASSIS_CHANGELOG.md)
