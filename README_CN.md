# Maze Lab

[English](README.md) · **[在线运行模拟器](https://uim-g.github.io/maze-lab/)** · **[在线查看 3D 装配模型](https://uim-g.github.io/maze-lab/cad/)**

我们是 Bugs Help Bugs。为了弄清小车什么时候该转弯、遇到环路怎么选路，我们做了一个模拟器，把八路红外传感器的读数和小车走过的路线放在一起看。

[![V17 双层底盘、电机驱动板、主控载板和排线](docs/images/V17.png)](https://uim-g.github.io/maze-lab/cad/)

| 工具 | 在线使用 | 下载 |
|---|---|---|
| 迷宫模拟器 | [打开模拟器](https://uim-g.github.io/maze-lab/) | [下载 V17](https://github.com/uim-g/maze-lab/releases/tag/sim-v17.0) |
| 3D CAD 查看器 | [打开查看器](https://uim-g.github.io/maze-lab/cad/) | [下载 STL、3MF 和查看器](https://github.com/uim-g/maze-lab/releases/tag/cad-v17.1) |

## 先跑一圈

直接打开[模拟器](https://uim-g.github.io/maze-lab/)，点击右上角「中文」即可切换语言。

1. 选择「闭环训练场」，点击「运行」。小车每发现一个新出口，右侧地图就会更新。
2. 到达终点后，点击「按已知地图竞速」。留意小车第二次经过同一个路口时，哪些地方可以直接通过。
3. 按 5 看八路红外读数，按 7 看整车特写。刷新会清空地图，需要复盘时请先导出记录。

## 为什么看到路口还要往前走

V17 的传感器在轮轴前方 79.95 mm。以 20 mm 宽的黑线为例，传感器刚碰到横线时，轮轴还要往前走约 90 mm 才到路口中心。打开[装配查看器](https://uim-g.github.io/maze-lab/cad/)，在「检查」里还能看到红外排线是怎么绕过前轮的。

| 项目 | 文件 |
|---|---|
| 硬件 | [物料清单](hardware/BOM_CN.md) · [尺寸与接线](hardware/OVERVIEW_CN.md) · [Rev B 载板](hardware/electronics/pcb/README_CN.md) |
| 底盘 | [打印文件（3MF / STL）](hardware/mechanical/cad/README_CN.md) · [V17 设计说明](hardware/mechanical/cad/DESIGN_V17_CN.md) |
| 模拟器 | [构建与测试](simulator/README_CN.md) · [S1.1 深色版图文指南](docs/S1.1_CN.md) · [实验记录](docs/development/README_CN.md) |
| 实车 | [固件进度](firmware/README_CN.md) · [版本记录](CHANGELOG_CN.md) |

测试记录里的用时来自模拟器。打印后的装配间隙和实车转弯表现还需要在赛道上验证。

Maze Lab 是我们为 IEEE Maze Competition 第四季独立开发的学生项目。团队代码采用 [MIT 许可](LICENSE)，[Three.js](simulator/render/LICENSE) 和其他第三方资源沿用各自的许可。
