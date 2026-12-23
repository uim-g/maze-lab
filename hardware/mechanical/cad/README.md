[简体中文](README_CN.md) · [Engineering notes](DESIGN_V17.md)

# V17 robot assembly

**V17 is the released CAD revision.** Physical fit, printed strength and driving performance still need testing. Open the [online 3D viewer](https://uim-g.github.io/maze-lab/cad/), or download the STL, 3MF and offline viewer files from the [V17 CAD release](https://github.com/uim-g/maze-lab/releases/tag/cad-v17.1).

![V17 assembly with ribbon cables](Car.png)

| File | Use |
|---|---|
| [Bottom deck 3MF](01_Bottom_V17.3mf) / [STL](01_Bottom_V17.stl) | Printing. Print flat with the ribs and infrared shroud facing up. |
| [Top deck 3MF](02_Top_V17.3mf) / [STL](02_Top_V17.stl) | Printing. Print flat with all bosses facing up. Do not flip the file. |
| [Complete assembly](03_Assembly_V17.3mf) | Inspect the 19 assembly groups, mounting locations and wire routing. |
| [17 individual component groups](parts/) | Inspect components outside the assembly. Their local origins differ from the installed positions. |

Only the two deck files are intended for slicing. The [engineering notes](DESIGN_V17.md) cover all revisions since V16, dimensions, assembly hardware, clearance checks and remaining tests.
Use **Inspect** to check the bracket, ribs, connectors and wiring. Orange pins show an assumed 3 mm projection below the board. **Parts** controls all 19 groups. Press **Esc** to restore the assembly or **1–6** to change views. Select **中文** to switch languages.
