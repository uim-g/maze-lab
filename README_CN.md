**[在线体验 Maze Lab](https://uim-g.github.io/maze-lab-simulator/)** · [English README](./README.md)

# Maze Lab

> Maze Lab 由 Bugs Help Bugs 学生团队独立开发，非诺丁汉大学或 IEEE 官方项目，未获两机构背书或赞助。

IEEE Maze Competition Season 4 · Bugs Help Bugs

基于传感器闭环的循迹迷宫机器人仿真器。

## 离线运行

[下载 MazeLab-Apple-Dark.html](https://github.com/uim-g/maze-lab-simulator/releases/latest/download/MazeLab-Apple-Dark.html)，保存后双击，用支持 WebGL 2 的浏览器打开。控制器、Three.js、三维装配和徽标均已内嵌，无需服务器或安装依赖。

选择 lab 地图，先探图，再在同一地图上竞速。比较策略时固定地图和故障种子。换图前可导出记录，在回放中检查路口读数，也可以从较早的状态建立分支。

## 工作原理

- 每 1 ms 积分一次轮速与轮地作用。八路光学传感器采样赛道，C++ 控制器编译为 WebAssembly，依据传感器反馈循迹，无法直接读取真值地图。
- 可比较七种探索算法，注入十一类故障。结合三维实模、光学波形与轮速记录，判断失败发生在循迹还是规划环节。
- 支持中英文和 Apple 风格明暗主题，可跟随系统。仿真结果仍需实车验证。

## 从源码构建

在仓库根目录使用现代 Node.js 和 POSIX shell 执行下列命令。脚本复用仓库内的 WASM 和模型，生成中间页面，验证 Appearance 构建，并与根目录成品逐字节比对。

~~~sh
sh rebuild.sh
~~~

## 工程结构

| 路径 | 内容 |
|---|---|
| physics/、firmware/、navigation/ | 动力学、控制器与图导航 |
| render/、v41/ 至 v9/ | 三维资源与历代功能模块 |
| tests/、sprint/ | 回归记录、实验和构建脚本 |
| sprint/S1.1-Appearance/ | 当前样式、布局与打包入口 |

团队代码采用 [MIT 许可](LICENSE)。[Three.js](render/LICENSE) 保留原许可。徽标和第三方资产的权利归原权利人。

## 版本演进

Phase 从开环台架发展到离线竞速，Sprint 逐步优化速度、稳定性、路线与界面。历史依据留存文件重建，提交日期为整理发布时间。详见[双语更新日志](CHANGELOG.md)中的依据和附件。

[Phase 1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.1.0-phase1) · [Phase 2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.2.0-phase2) · [Phase 3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.0-phase3) · [Phase 4](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.0-phase4) · [Phase 4.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.1-phase4.1) · [Phase 4.2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.2-phase4.2) · [Phase 4.3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.3-phase4.3) · [Phase 5](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.5.0-phase5) · [Phase 6](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.6.0-phase6) · [Phase 6.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.6.1-phase6.1) · [Phase 7](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.7.0-phase7) · [Phase 8](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.8.0-phase8) · [Phase 9](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.9.0-phase9) · [S0.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.1.0-s0.1) · [S0.2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.2.0-s0.2) · [S0.3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.0-s0.3) · [S0.3.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.1-s0.3.1) · [S0.3.2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.2-s0.3.2) · [S0.3.3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.3-s0.3.3) · [S0.3.4](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.4-s0.3.4) · [S0.3.5](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.5-s0.3.5) · [S0.3.6](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.6-s0.3.6) · [S0.3.7](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.7-s0.3.7) · [S0.3.8](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.8-s0.3.8) · [S0.3.9](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.9-s0.3.9) · [S0.4.0](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.0-s0.4.0) · [S0.4.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.1-s0.4.1) · [S1.0](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.0.0-s1.0) · [S1.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.1.0-s1.1) · [S1.1-Apple](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.1.0-s1.1-apple) · [S1.1-Appearance](https://github.com/uim-g/maze-lab-simulator/releases/tag/v1.1.0-s1.1-appearance)
