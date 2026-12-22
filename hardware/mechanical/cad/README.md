[简体中文](README_CN.md) · [Engineering notes](DESIGN_V17.md)

# V17 robot assembly

**V17 is the released CAD revision.** Physical fit, printed strength and driving performance still need testing. Download the [offline 3D viewer](V17_Viewer.html) and open it in a browser. It contains the complete assembly and works without a server.

![V17 assembly with ribbon cables](Car.png)

| File | Use |
|---|---|
| [Bottom deck](01_Bottom_V17.3mf) | Print flat with the ribs and infrared shroud facing up. |
| [Top deck](02_Top_V17.3mf) | Print flat with all bosses facing up. Do not flip the file. |
| [Complete assembly](03_Assembly_V17.3mf) | Inspect the 19 assembly groups, mounting locations and wire routing. |
| [17 individual component groups](parts/) | Inspect components outside the assembly. Their local origins differ from the installed positions. |

Only the two deck files are intended for slicing. The [engineering notes](DESIGN_V17.md) cover all revisions since V16, dimensions, assembly hardware, clearance checks and remaining tests.

The viewer controls use Chinese labels. Select **底板大 X** for the bare rear cutout, **支架透视** for the bracket overlay, **顶板两纵一横** for the upper ribs or **S 形缓坡** for the rib ends. Use **电机 6P**, **驱动 14P** and **红外 12P** for the three cable routes. Orange pins in the clearance views represent assumed solder projections.
