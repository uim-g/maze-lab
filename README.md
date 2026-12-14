**[Run Maze Lab online](https://uim-g.github.io/maze-lab-simulator/)** · [中文版 README](./README_CN.md)

# Maze Lab

> Maze Lab is an independent student project by Bugs Help Bugs. It is not an official project of the University of Nottingham or IEEE. Neither institution endorses or sponsors this simulator.

IEEE Maze Competition Season 4 · Bugs Help Bugs

A sensor-driven simulator for line-maze robots.

## Run offline

[Download MazeLab-Apple-Dark.html](https://github.com/uim-g/maze-lab-simulator/releases/latest/download/MazeLab-Apple-Dark.html) and double-click the saved file in a WebGL 2 browser. The controller, Three.js, assembly and logos are embedded. No server or package installation is required.

Choose the lab map, run Mapping, then select Race on the same map. To compare strategies, keep the maze and fault seeds fixed. Export a trace before changing maps. Use replay to inspect a junction and branch from an earlier state.

## How it works

- Physics integrates wheel motion and traction every 1 ms. Eight optical channels sample the course. The C++ controller runs as WebAssembly and follows sensor feedback without access to the true map.
- Compare seven exploration algorithms and inject eleven fault types. Check the sensor traces and wheel speeds alongside the 3D assembly before attributing a failed run to the planner.
- Switch between English and Chinese or follow system appearance with Apple-style light and dark themes. Simulation results need validation on the physical robot.

## Build from source

From the repository root with modern Node.js and a POSIX shell, run the following command. It reuses the checked-in WASM and mesh, generates intermediate pages, verifies the Appearance build and compares it with the root copy.

~~~sh
sh rebuild.sh
~~~

## Repository

| Path | Contents |
|---|---|
| physics/, firmware/, navigation/ | Dynamics, controller and graph navigation |
| render/, v41/ … v9/ | 3D assets and successive feature layers |
| tests/, sprint/ | Regression records, experiments and builds |
| sprint/S1.1-Appearance/ | Current styles, layout and packaging |

Team code uses the [MIT license](LICENSE). [Three.js](render/LICENSE) retains its own notice. Logos and third-party assets remain with their owners.

## Release history

Phases cover the bench through offline racing. Sprints cover speed, robustness, routing and appearance. This timeline was reconstructed from preserved files. Commit dates record publication work. See the [bilingual changelog](CHANGELOG.md) for evidence and assets.

[Phase 1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.1.0-phase1) · [Phase 2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.2.0-phase2) · [Phase 3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.0-phase3) · [Phase 4](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.0-phase4) · [Phase 4.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.1-phase4.1) · [Phase 4.2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.2-phase4.2) · [Phase 4.3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.3-phase4.3) · [Phase 5](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.5.0-phase5) · [Phase 6](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.6.0-phase6) · [Phase 6.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.6.1-phase6.1) · [Phase 7](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.7.0-phase7) · [Phase 8](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.8.0-phase8) · [Phase 9](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.9.0-phase9) · [S0.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.1.0-s0.1) · [S0.2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.2.0-s0.2) · [S0.3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.0-s0.3) · [S0.3.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.1-s0.3.1) · [S0.3.2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.2-s0.3.2) · [S0.3.3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.3-s0.3.3) · [S0.3.4](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.4-s0.3.4) · [S0.3.5](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.5-s0.3.5) · [S0.3.6](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.6-s0.3.6) · [S0.3.7](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.7-s0.3.7) · [S0.3.8](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.8-s0.3.8) · [S0.3.9](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.9-s0.3.9) · [S0.4.0](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.0-s0.4.0) · [S0.4.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.1-s0.4.1) · [S1.0](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.0.0-s1.0) · [S1.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.1.0-s1.1) · [S1.1-Apple](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.1.0-s1.1-apple) · [S1.1-Appearance](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.1.0-s1.1-appearance)
