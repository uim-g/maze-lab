[中文完整版](CHASSIS_CHANGELOG_CN.md) · [V14 Design Spec](CHASSIS_DESIGN_V14.md) · [Project home](../../../README.md)

# Chassis & Mechanical Assembly Changelog (V1–V17)

**[V17 release](../cad/README.md)** · [Full engineering notes](../cad/DESIGN_V17.md)

V15 rotated the IR module to keep its right-angle header. V16 corrected J4 routing, sockets and bracket geometry. V17 adds two X cutouts, two rails and one cross rib, 8 mm bosses, a flush battery tray and flexible ribbons. The records below cover V14 and earlier revisions.

![V14 Assembly Render](https://raw.githubusercontent.com/uim-g/maze-lab/e9758106d22075eb5eb80a8c41397e358062a0f1/hardware/mechanical/cad/Car.png)

## Iteration Summary

| Revision | Key Structural Decisions |
|---|---|
| **V1–V2** | Updated for `BHB_v1.0_RevB` footprint (`80 × 76 mm`), transverse battery holder, longitudinal strap; tapered nose trial later retired |
| **V3–V4** | Restored `100 × 175 mm` rounded rectangle (`R7`), added 8 flared IR apertures, raised IR mounting datum, switched to `35 mm` nylon standoffs, aligned `VIN` to right-rear |
| **V5–V6** | Added battery-window longitudinal stiffening ribs, 8 triangular gussets, shared-wall IR shading shroud, and standard M3 socket-head cap screws · [V6 sections](historical-reviews/maze-v6.png) |
| **V7–V8** | Resolved short-standoff thread collision and above-battery screw clearance by adopting `6 mm` PCB standoffs |
| **V9–V10** | Verified 2-hole battery holder + retention strap; moved heat-set bosses to top-deck underside and adopted flat-face-down print orientation (`R1` root fillets) · [V9 battery layout](historical-reviews/maze-v9.png) · [V10 print orientation and rib section](historical-reviews/maze-v10.png) |
| **V11–V12** | Notched IR shroud rear wall around unused `PH2.0` headers; moved motor cable slots underneath `AT8236` and removed side cutouts · [V12 cable routing](historical-reviews/V12-routing.png) |
| **V13** | Corrected steel U-bracket hole pattern (`64 × 17 mm`), refined rib `S`-ramps, prioritized upward straight IR header, switched battery holder to low-profile M3 screws |
| **V14** | Finalized `(−6, 69)` `40 × 10 mm` IR cable slot, `6.5 mm` blind heat-set holes, D-shaped IR bosses, horizontal OLED clearance, and complete 18-group 3MF export & boolean verification |
