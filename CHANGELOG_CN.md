[English](CHANGELOG.md) · [项目首页](README_CN.md)

# 更新日志

按开发顺序整理的项目里程碑。仿真部分数据均为仿真记录。

| 版本 | 更新内容 | 离线包 | 依据 |
|---|---|---|---|
| [Phase 1](https://github.com/uim-g/maze-lab/releases/tag/v0.1.0-phase1) | 建立开环轮地接触与八路光学测试，记录显示直行、无滑移轮程与死区检查通过。 | [Phase1.html](https://github.com/uim-g/maze-lab/releases/download/v0.1.0-phase1/Phase1.html) | [↗](simulator/tests/results.txt) |
| [Phase 2](https://github.com/uim-g/maze-lab/releases/tag/v0.2.0-phase2) | 用八路数字量驱动 C++ / WASM 闭环，直线测试覆盖初始偏移 −30 至 +30 mm。 | [Phase2.html](https://github.com/uim-g/maze-lab/releases/download/v0.2.0-phase2/Phase2.html) | [↗](simulator/tests/closed.txt) |
| [Phase 3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.0-phase3) | 按相对坐标自主建图并沿已知边竞速。训练场记录为探图 39.24 秒、竞速 10.07 秒。 | [Phase3.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.0-phase3/Phase3.html) | [↗](simulator/tests/nav-results.txt) |
| [Phase 4](https://github.com/uim-g/maze-lab/releases/tag/v0.4.0-phase4) | 嵌入三维装配和探头光斑，直行路口仍有 240 ms 制动。 | [Phase4.html](https://github.com/uim-g/maze-lab/releases/download/v0.4.0-phase4/Phase4.html) | [↗](docs/phases/Phase4.md) |
| [Phase 4.1](https://github.com/uim-g/maze-lab/releases/tag/v0.4.1-phase4.1) | 支持四角出发、退出终点块后回线及场地边界检查。 | [Phase4.1.html](https://github.com/uim-g/maze-lab/releases/download/v0.4.1-phase4.1/Phase4.1.html) | [↗](docs/phases/Phase4.1.md) |
| [Phase 4.2](https://github.com/uim-g/maze-lab/releases/tag/v0.4.2-phase4.2) | 分离仿真探图预算与比赛时钟，超时时保留已知路径并支持导出部分地图。 | [Phase4.2.html](https://github.com/uim-g/maze-lab/releases/download/v0.4.2-phase4.2/Phase4.2.html) | [↗](docs/phases/Phase4.2.md) |
| [Phase 4.3](https://github.com/uim-g/maze-lab/releases/tag/v0.4.3-phase4.3) | 首次到达即停，对比七种策略。自适应探索在 30 张随机图中有 29 张发现最短路线。 | [Phase4.3.html](https://github.com/uim-g/maze-lab/releases/download/v0.4.3-phase4.3/Phase4.3.html) | [↗](simulator/tests/distance43.csv) |
| [Phase 5](https://github.com/uim-g/maze-lab/releases/tag/v0.5.0-phase5) | 增加八路波形、事件定位和回放分支，可在同一时刻比较控制参数。 | [Phase5.html](https://github.com/uim-g/maze-lab/releases/download/v0.5.0-phase5/Phase5.html) | [↗](docs/phases/Phase5.md) |
| [Phase 6](https://github.com/uim-g/maze-lab/releases/tag/v0.6.0-phase6) | 后台批测故障与 PID 候选，两组验证均完成 10/10，完成数未增加。 | [Phase6.html](https://github.com/uim-g/maze-lab/releases/download/v0.6.0-phase6/Phase6.html) | [↗](docs/phases/Phase6.md) |
| [Phase 6.1](https://github.com/uim-g/maze-lab/releases/tag/v0.6.1-phase6.1) | 按允许列表和共享频率随机注入故障，同种子可重复对照。 | [Phase6.1.html](https://github.com/uim-g/maze-lab/releases/download/v0.6.1-phase6.1/Phase6.1.html) | [↗](docs/phases/Phase6.1.md) |
| [Phase 7](https://github.com/uim-g/maze-lab/releases/tag/v0.7.0-phase7) | 快照间隔改为 5 秒。历史记录中从 7.456 秒分支重跑，轨迹与遥测逐字节一致。附件由留存脚本重建。 | [Phase7.html](https://github.com/uim-g/maze-lab/releases/download/v0.7.0-phase7/Phase7.html) | [↗](simulator/legacy/build7.cjs) |
| [Phase 8](https://github.com/uim-g/maze-lab/releases/tag/v0.8.0-phase8) | 已知直行路口免停，差速过弯。两组均完成 84/84，总用时减少 28.98%。附件由源码重建。 | [Phase8.html](https://github.com/uim-g/maze-lab/releases/download/v0.8.0-phase8/Phase8.html) | [↗](docs/phases/Phase8.md) |
| [Phase 9](https://github.com/uim-g/maze-lab/releases/tag/v0.9.0-phase9) | 单文件集成三枚标识、浅色界面与双语切换。离线训练场竞速记录为 6.385 秒。 | [MazeSimulator.html](https://github.com/uim-g/maze-lab/releases/download/v0.9.0-phase9/MazeSimulator.html) | [↗](simulator/legacy/build9.cjs) |
| [S0.1](https://github.com/uim-g/maze-lab/releases/tag/v0.1.0-s0.1) | 按运动状态分解用时，训练场基线为 6385 毫秒。源码与实验里程碑，无独立 HTML 附件。 | 仅源码 | [↗](simulator/sprint/S0.1/profile.csv) |
| [S0.2](https://github.com/uim-g/maze-lab/releases/tag/v0.2.0-s0.2) | 联合调整起转点、半径与角速度，离线训练场竞速 5.520 秒。 | [MazeSimulator-Sprint-S0.2.html](https://github.com/uim-g/maze-lab/releases/download/v0.2.0-s0.2/MazeSimulator-Sprint-S0.2.html) | [↗](simulator/sprint/S0.2/README.md) |
| [S0.3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.0-s0.3) | 按剩余距离规划制动并限制加速，84 条路线总用时从 1655.190 降至 1578.000 秒。 | [MazeSimulator-Sprint-S0.3.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.0-s0.3/MazeSimulator-Sprint-S0.3.html) | [↗](simulator/sprint/S0.3/README.md) |
| [S0.3.1](https://github.com/uim-g/maze-lab/releases/tag/v0.3.1-s0.3.1) | 行进中前探，失读后沿原路回退。训练场 50 次短时全白均恢复。 | [MazeSimulator-Sprint-S0.3.1.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.1-s0.3.1/MazeSimulator-Sprint-S0.3.1.html) | [↗](simulator/sprint/S0.3.1/README.md) |
| [S0.3.2](https://github.com/uim-g/maze-lab/releases/tag/v0.3.2-s0.3.2) | 增加缺线、横向载荷与偏航力矩实验，84 组开发场景均完成探图和竞速。 | [MazeSimulator-Sprint-S0.3.2.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.2-s0.3.2/MazeSimulator-Sprint-S0.3.2.html) | [↗](simulator/sprint/S0.3.2/README.md) |
| [S0.3.3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.3-s0.3.3) | 依据循迹风险减速，常规组 84/84 完成，竞速合计 1578.290 秒。 | [MazeSimulator-Sprint-S0.3.3.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.3-s0.3.3/MazeSimulator-Sprint-S0.3.3.html) | [↗](simulator/sprint/S0.3.3/README.md) |
| [S0.3.4](https://github.com/uim-g/maze-lab/releases/tag/v0.3.4-s0.3.4) | 借助航向反馈扫线，231 组环境试验中重复扰动竞速完成 193 组。 | [MazeSimulator-Sprint-S0.3.4.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.4-s0.3.4/MazeSimulator-Sprint-S0.3.4.html) | [↗](simulator/sprint/S0.3.4/README.md) |
| [S0.3.5](https://github.com/uim-g/maze-lab/releases/tag/v0.3.5-s0.3.5) | 分开记录两端触黑时刻，1458 次斜入测试中正确驶出由 1379 增至 1457。 | [MazeSimulator-Sprint-S0.3.5.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.5-s0.3.5/MazeSimulator-Sprint-S0.3.5.html) | [↗](simulator/sprint/S0.3.5/angle.csv) |
| [S0.3.6](https://github.com/uim-g/maze-lab/releases/tag/v0.3.6-s0.3.6) | 利用航向差异修正打滑多计格。存档由 56.99 秒位置异常变为 57.23 秒完成探图。 | [MazeSimulator-Sprint-S0.3.6.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.6-s0.3.6/MazeSimulator-Sprint-S0.3.6.html) | [↗](simulator/sprint/S0.3.6/check.cjs) |
| [S0.3.7](https://github.com/uim-g/maze-lab/releases/tag/v0.3.7-s0.3.7) | 弯前复核航向并确认终点入口。七次故障重放由 8.15 秒停车变为 14.62 秒到达。 | [MazeSimulator-Sprint-S0.3.7.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.7-s0.3.7/MazeSimulator-Sprint-S0.3.7.html) | [↗](simulator/sprint/S0.3.7/check.cjs) |
| [S0.3.8](https://github.com/uim-g/maze-lab/releases/tag/v0.3.8-s0.3.8) | 模拟轮径差与安装角，修正终点确认后 135 组机械测试全部完成。 | [MazeSimulator-Sprint-S0.3.8.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.8-s0.3.8/MazeSimulator-Sprint-S0.3.8.html) | [↗](simulator/sprint/S0.3.8/mech.csv) |
| [S0.3.9](https://github.com/uim-g/maze-lab/releases/tag/v0.3.9-s0.3.9) | 探图时估算轮径差与陀螺零偏。未叠加随机故障的 75 组标定试验均完成。 | [MazeSimulator-Sprint-S0.3.9.html](https://github.com/uim-g/maze-lab/releases/download/v0.3.9-s0.3.9/MazeSimulator-Sprint-S0.3.9.html) | [↗](simulator/sprint/S0.3.9/fit.csv) |
| [S0.4.0](https://github.com/uim-g/maze-lab/releases/tag/v0.4.0-s0.4.0) | 拟合路径成本，100 张留出图总计仅减少 0.250 秒，保留旧估时为默认。 | [MazeSimulator-Sprint-S0.4.0.html](https://github.com/uim-g/maze-lab/releases/download/v0.4.0-s0.4.0/MazeSimulator-Sprint-S0.4.0.html) | [↗](simulator/sprint/S0.4.0/hold.csv) |
| [S0.4.1](https://github.com/uim-g/maze-lab/releases/tag/v0.4.1-s0.4.1) | 连续弯提前制动，100 张图同路线总计从 2017.515 降至 1769.925 秒。 | [MazeSimulator-Sprint-S0.4.1.html](https://github.com/uim-g/maze-lab/releases/download/v0.4.1-s0.4.1/MazeSimulator-Sprint-S0.4.1.html) | [↗](simulator/sprint/S0.4.1/hold.csv) |
| [S1.0](https://github.com/uim-g/maze-lab/releases/tag/v1.0.0-s1.0) | 弯末降低角速度，100 图总计 1739.455 秒。混合故障下仅 27/50 完成两阶段。 | [MazeSimulator-Sprint-S1.0.html](https://github.com/uim-g/maze-lab/releases/download/v1.0.0-s1.0/MazeSimulator-Sprint-S1.0.html) | [↗](simulator/sprint/S1.0/README.md) |
| [S1.1](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1) | 四角双朝向与四边随机入口，96 组全部完成探图和竞速。 | [MazeSimulator-Sprint-S1.1.html](https://github.com/uim-g/maze-lab/releases/download/v1.1.0-s1.1/MazeSimulator-Sprint-S1.1.html) | [↗](simulator/sprint/S1.1/starts.csv) |
| [S1.1-Apple](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1-apple) | 浅色响应式界面重组视角、遥测和导航区，Chrome 离线验证探图与回放。 | [MazeLab-Apple.html](https://github.com/uim-g/maze-lab/releases/download/v1.1.0-s1.1-apple/MazeLab-Apple.html) | [↗](simulator/sprint/S1.1-Apple/layout.js) |
| [S1.1-Appearance](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1-appearance) | 支持跟随系统、深色与浅色。修正零格回起点、回放锁定、翻译、工具栏对齐和全屏按钮。Chrome 检查覆盖 390 与 1440 像素。 | [MazeLab-Apple-Dark.html](https://github.com/uim-g/maze-lab/releases/download/v1.1.0-s1.1-appearance/MazeLab-Apple-Dark.html) | [↗](simulator/sprint/S1.1-Appearance/verify.cjs) |

## 主控载板 PCB 里程碑

`main` 分支按演进顺序完整保留了 `S01` 至 `v1.0_RevB` 共 16 次独立提交，以下 6 个核心节点发布为 Release。**打样仅使用 `pcb-v1.0-revb`。**

| 版本 | 更新内容 | 核心附件 |
|---|---|---|
| [PCB S01](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.1-s01) *(Pre-release)* | 初版 22 器件原理图，确定主控、红外、AT8236、MPU6050、OLED、6 按键与 SS34 防倒灌方案。 | [BHB_S01.epro2](https://github.com/uim-g/maze-lab/releases/download/pcb-v0.1-s01/BHB_S01.epro2) |
| [PCB S02](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.2-s02) *(Pre-release)* | Rev B 原理图修订：J4 换为 1.02 mm 钻孔、按键改为对角接线、增加 R3/R4 ADC 分压预留。 | [BHB_S02.epro2](https://github.com/uim-g/maze-lab/releases/download/pcb-v0.2-s02/BHB_S02.epro2) |
| [PCB L06](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.5-l06) *(Pre-release)* | 28 器件定版布局（`80×76 mm`）：C1/C2 移至 ESP32 下方、SW5/SW6 避让天线区、新增 GPIO42 蜂鸣器驱动。 | [SCH_P1.png](https://github.com/uim-g/maze-lab/releases/download/pcb-v0.5-l06/SCH_P1.png) |
| [PCB R06](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.6-r06) *(Pre-release)* | 首次双层布线与双面 GND 铺铜（201 走线、3 过孔、原生 DRC 0 违例）。 | [BHB_R06.epro2](https://github.com/uim-g/maze-lab/releases/download/pcb-v0.6-r06/BHB_R06.epro2) |
| [PCB R09](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.9-r09) *(Pre-release)* | 5V 主干加粗、补齐 22 个 GND 缝合过孔、ADC 绕离蜂鸣器，原工程重建 115 个干净原生泪滴。 | [BHB_R09.epro2](https://github.com/uim-g/maze-lab/releases/download/pcb-v0.9-r09/BHB_R09.epro2) |
| **[PCB v1.0 Rev B](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb)** | **最终打样版**：28 器件、237 走线、28 过孔、完整丝印与背面 24 路 GPIO 对照表，0 DRC 且通过 Gerber/Excellon 核验。 | [Gerber_BHB_v1.0_RevB_FINAL.zip](https://github.com/uim-g/maze-lab/releases/download/pcb-v1.0-revb/Gerber_BHB_v1.0_RevB_FINAL.zip) |

## 机械底盘里程碑

| 版本 | 更新内容 | 核心文件 |
|---|---|---|
| **[Chassis V17](hardware/mechanical/cad/DESIGN_V17_CN.md)** | 双层 X 形骨架、8 mm 凸台、后移的红外模块与柔性排线。 | [3MF](hardware/mechanical/cad/03_Assembly_V17.3mf) · [3D](hardware/mechanical/cad/V17_Viewer.html) |
| **[Chassis V16](https://github.com/uim-g/maze-lab/blob/e79147ae2e5e39179459b9a3b6db0fcdd7f2ee68/hardware/mechanical/cad/README_CN.md)** | 修正 J4 线序、驱动插座和支架，含 19 组零件。 | [3MF](https://github.com/uim-g/maze-lab/blob/e79147ae2e5e39179459b9a3b6db0fcdd7f2ee68/hardware/mechanical/cad/03_Assembly_V16.3mf) · [3D](https://github.com/uim-g/maze-lab/blob/e79147ae2e5e39179459b9a3b6db0fcdd7f2ee68/hardware/mechanical/cad/V16_Viewer.html) |
| **[Chassis V14](https://github.com/uim-g/maze-lab/releases/tag/cad-v14)** | V14 双层 PETG 底盘（`100 × 175 × 3 mm`、`R7`），完整对齐 `BHB_v1.0_RevB`（`72 × 68 mm` 孔距）、`M3×35 mm` 尼龙柱、八孔扩口红外遮光框与底窗快换电池仓，双板单实体水密且布尔零干涉（含线束包络 `155 × 179.53 × 80.52 mm`）。 | [01_Bottom_V14.3mf](https://github.com/uim-g/maze-lab/blob/e9758106d22075eb5eb80a8c41397e358062a0f1/hardware/mechanical/cad/01_Bottom_V14.3mf) · [02_Top_V14.3mf](https://github.com/uim-g/maze-lab/blob/e9758106d22075eb5eb80a8c41397e358062a0f1/hardware/mechanical/cad/02_Top_V14.3mf) · [V14_Viewer.html](https://github.com/uim-g/maze-lab/blob/e9758106d22075eb5eb80a8c41397e358062a0f1/hardware/mechanical/cad/V14_Viewer.html) · [设计稿](hardware/mechanical/docs/CHASSIS_DESIGN_V14_CN.md) |
