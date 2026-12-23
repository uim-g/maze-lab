[中文](README_CN.md) · [Project home](../README.md)

# Maze Lab simulator

Open the [online simulator](https://uim-g.github.io/maze-lab/) in your browser, or download `MazeSimulator-V17.html` from the [V17 simulator release](https://github.com/uim-g/maze-lab/releases/tag/sim-v17.0) for offline use in Chrome. Choose **Loop course**, press **Run** and wait for the robot to reach the goal. Use **Race saved route** to compare the two runs.

Press **5** to watch the sensors, **7** for a close view or **8** for the exploded assembly. Export the trace before reloading. The browser remembers your language but clears the map on reload.

## Rebuild and test

Run `sh simulator/rebuild.sh` from the repository root with Node.js. The script checks both offline builds and runs mapping and racing on four fixed tracks. V17 uses [the new mesh](render/v17/), a 79.95 mm sensor offset and a 20 mm line. The [test](tests/v17.cjs) reads the worker embedded in the HTML.

## Earlier builds

[S1.1 Appearance](MazeLab-Apple-Dark.html) includes the dark theme and sprint experiments. Use its [illustrated guide](../docs/S1.1.md) to reproduce those runs. The older renderer and mesh remain in [render/](render/), with build scripts in [legacy/](legacy/) and [sprint/](sprint/).
