[中文版](README_CN.md) · [Project home](../README.md)

# Maze Lab Simulator

[Online demo](https://uim-g.github.io/maze-lab/) · [User guide](../README.md#start)

Open `MazeLab-Apple-Dark.html` locally in any modern WebGL 2 browser, or run `sh rebuild.sh` from this directory with Node.js to rebuild all phases in sequence.

| Path | Purpose |
|---|---|
| [MazeLab-Apple-Dark.html](MazeLab-Apple-Dark.html) | Self-contained offline simulator app |
| [physics/](physics/) · [navigation/](navigation/) | Vehicle dynamics and route planning |
| [firmware/](firmware/) | Simulated C++ / WASM controller |
| [render/](render/) | Three.js renderer and 3D assembly mesh |
| [sprint/](sprint/) · [tests/](tests/) | Current UI (`S1.1-Appearance`), racing experiments and regression tests |
| [legacy/](legacy/) | Historical phase build scripts (`build*.cjs`) and incremental patch layers (`v41`–`v9`) |
