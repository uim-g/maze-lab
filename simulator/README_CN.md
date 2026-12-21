[English](README.md) · [项目首页](../README_CN.md)

# Maze Lab 仿真器

[在线体验](https://uim-g.github.io/maze-lab/) · [中文使用指南](../README_CN.md#start)

使用支持 WebGL 2 的浏览器直接双击运行 `MazeLab-Apple-Dark.html`，或在本目录使用 Node.js 执行 `sh rebuild.sh` 按阶段重建。

| 路径 | 用途 |
|---|---|
| [MazeLab-Apple-Dark.html](MazeLab-Apple-Dark.html) | 单文件离线仿真成品 |
| [physics/](physics/) · [navigation/](navigation/) | 车辆动力学与路径规划 |
| [firmware/](firmware/) | 仿真用 C++ / WASM 控制器 |
| [render/](render/) | Three.js 渲染与装配模型 |
| [sprint/](sprint/) · [tests/](tests/) | 当前界面（`S1.1-Appearance`）、竞速实验与回归测试数据 |
| [legacy/](legacy/) | 历史阶段构建脚本（`build*.cjs`）与增量补丁层（`v41`–`v9`） |
