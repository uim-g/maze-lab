# Maze Lab

[简体中文](README_CN.md) · [Simulator](simulator/MazeSimulator-V17.html) · [CAD viewer](hardware/mechanical/cad/V17_Viewer.html)

We’re Bugs Help Bugs. We built Maze Lab to test how our robot follows a line, recognises a junction and chooses a route through a maze.

[![V17 chassis with its motor driver, carrier board and ribbon cables](hardware/mechanical/cad/Car.png)](hardware/mechanical/cad/V17_Viewer.html)

## Try a run

Open the [simulator file](simulator/MazeSimulator-V17.html) on GitHub, choose **Download raw file** and open the saved HTML in Chrome. Both the simulator and the CAD viewer work offline.

1. Select **Loop course** and press **Run**. Watch the map grow as the robot finds new exits.
2. When it reaches the goal, select **Race saved route**. Watch how it crosses a junction on the way back through the maze.
3. Press **5** to see the eight sensors or **7** for a close view. Export the run before refreshing the page.

## Why the sensor position matters

The V17 sensor row sits 79.95 mm ahead of the axle. When the sensor reaches the edge of a 20 mm crossing, the wheels still need to travel about 90 mm before they can turn at its centre. Open the [CAD viewer](hardware/mechanical/cad/V17_Viewer.html) and choose **Inspect** to see how the sensor cable passes the front caster.

| Project files | Where to start |
|---|---|
| Hardware | [Parts list](hardware/BOM.md) · [V17 dimensions and wiring](hardware/OVERVIEW.md) · [Rev B carrier PCB](hardware/electronics/pcb/) |
| Chassis | [Print files](hardware/mechanical/cad/) · [Design notes](hardware/mechanical/cad/DESIGN_V17.md) |
| Simulator | [Build and test](simulator/) · [S1.1 guide and dark theme](docs/S1.1.md) · [Test records](docs/development/) |
| Robot | [Firmware status](firmware/) · [Version history](CHANGELOG.md) |

The times in the test logs come from simulation. We still need to check the fit of the printed parts and measure the robot’s turns on the track.

Maze Lab is an independent student project for IEEE Maze Competition Season 4. Team code uses the [MIT licence](LICENSE). [Three.js](simulator/render/LICENSE) and third-party assets retain their own licences.
