[中文版](BOM_CN.md) · [Project home](../README.md)

# Reference bill of materials

This list describes **one robot** in the [3MF assembly](mechanical/cad/). Quantities count physical items, not CAD files. One motor model and one wheel model each appear twice. The list records design choices, not a tested kit.

| Component | Reference design | Qty | Check before substitution |
|---|---|---:|---|
| Controller | YD-ESP32-S3 N16R8, 44-pin | 1 | Module width, header spacing and USB clearance |
| Line sensor | Yahboom YB-MUX04-2.0, 8 digital channels | 1 | Channel order, polarity and optical height |
| Inertial sensor | GY-521 with MPU6050 | 1 | Axis orientation and I²C interface |
| Gearmotor | MC310 with encoder, nominal 7.4 V, 450 RPM, 1:20 | 2 | Output shaft, loaded speed and counts per wheel turn |
| Motor driver | AT8236 dual-channel module, TK-MD320A V2.0 | 1 | Board revision, connector order and logic levels |
| Logic carrier | Custom 2-layer PCB `BHB_v1.0_RevB`, `80.0 × 76.0 mm` (28 parts: OLED, 6 switches, buzzer driver, SS34, passives) | 1 | Rev B fabrication files in [electronics/pcb/](electronics/pcb/); aligned with V17 top deck (`72 × 68 mm` holes) |
| Battery assembly | 2S EVE 18650 pack, nominal 3,500 mAh | 1 | Holder dimensions, mass and connector clearance |
| Drive wheels | 65 × 26 mm with hubs | 2 | Hub fit and loaded rolling circumference |
| Motor bracket | Shared 2 mm steel U-bracket | 1 | Hole spacing and axle alignment |
| Caster | CY-12A | 1 | Contact height and deck tilt |
| Decks | Lower and upper plates, Black PETG `100 × 175 × 3 mm` (V17) | 1 each | Printable 3MFs in [mechanical/cad/](mechanical/cad/README.md); see [V17 design](mechanical/cad/DESIGN_V17.md) |
| Deck and board supports | 4 M3×35 female-to-female nylon posts, 8 integral 8 mm bosses and 12 M3×4×4.5 inserts | 1 set | Eight inserts for the boards, two for the battery and two for the sensor. Use M3×6 board screws with 0.5 mm washers. |
| Fasteners and interconnects | Screws, inserts, nuts, headers and harnesses | 1 set | Confirm lengths and counts on the actual build |

**Scope.** Individual V17 parts live in [mechanical/cad/parts/](mechanical/cad/parts/) and manufacturer dimension drawings in [reference/specs/](reference/specs/). The [hardware guide](electronics/DESIGN.md) describes interface checks, and the manufacturable carrier PCB (`BHB_v1.0_RevB`) is published in [electronics/pcb/](electronics/pcb/).
