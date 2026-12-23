[English](README.md) · [项目首页](../README_CN.md)

# Maze Lab 模拟器

直接打开[在线模拟器](https://uim-g.github.io/maze-lab/)，或从 [V17 模拟器发布页](https://github.com/uim-g/maze-lab/releases/tag/sim-v17.0)下载 `MazeSimulator-V17.html` 用 Chrome 离线打开。点击右上角「中文」，选择「闭环训练场」并运行。小车找到终点后，点击「按已知地图竞速」，观察第二次经过同一路口时的变化。

按 5 看传感器，按 7 看整车，按 8 看爆炸图。刷新后会保留语言偏好，但会清空地图。需要复盘时请先导出记录。

## 构建与测试

安装 Node.js 后，在仓库根目录运行 `sh simulator/rebuild.sh`。脚本会核对两个离线版本，再用四张固定地图测试探图和竞速。V17 使用[新版模型](render/v17/)，传感器前距为 79.95 mm，默认线宽为 20 mm。[测试脚本](tests/v17.cjs)直接读取 HTML 中的批测程序。

## 旧版

[S1.1 外观版](MazeLab-Apple-Dark.html)保留了深色主题和竞速实验。复现旧实验请看[图文指南](../docs/S1.1_CN.md)。旧模型和渲染器在 [render/](render/)，各阶段的构建脚本在 [legacy/](legacy/) 和 [sprint/](sprint/)。
