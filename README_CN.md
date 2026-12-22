**[在线体验 Maze Lab](https://uim-g.github.io/maze-lab/)** · **[下载 V17 查看器](hardware/mechanical/cad/V17_Viewer.html)** · [English README](./README.md)

# Maze Lab

> Maze Lab 由 Bugs Help Bugs 学生团队独立开发，非诺丁汉大学或 IEEE 官方项目，未获两机构背书或赞助。

IEEE Maze Competition Season 4 · Bugs Help Bugs

循迹迷宫机器人项目。可直接查看[仿真工程](simulator/README_CN.md)或[实车固件进度](firmware/README_CN.md)。

## 底盘与三维装配

[![双层差速底盘后视图，可见驱动轮、驱动板与控制器](docs/images/Chassis_CAD.png)](hardware/mechanical/cad/V17_Viewer.html)

下载 HTML 文件后用浏览器打开，即可离线查看 V17 和 J4 线束。

[离线 HTML](hardware/mechanical/cad/V17_Viewer.html) · [底板 3MF](hardware/mechanical/cad/01_Bottom_V17.3mf) · [顶板 3MF](hardware/mechanical/cad/02_Top_V17.3mf) · [彩色总装 3MF](hardware/mechanical/cad/03_Assembly_V17.3mf) · [17 类独立零件](hardware/mechanical/cad/parts/) · [V17 装配说明](hardware/mechanical/cad/README_CN.md)

V17 彩色总装包含 19 组零件（可打印双层 PETG 板、定版 `BHB_v1.0_RevB` 主控载板、OLED、带魔术贴防脱带的电池仓及示意线束）。打开查看器可拖动旋转、滚轮缩放、拉动爆炸图并独立显隐各部件。**切片打印仅使用 `01_Bottom_V17.3mf` 与 `02_Top_V17.3mf`。**

### 核心硬件规格速查

| 子系统 | 选型与设计参数 | 说明 |
| :--- | :--- | :--- |
| **底盘与包络（V17）** | 自制双层黑色 PETG 板（`100 × 175 × 3 mm`，`R7`，`4× M3×35 mm` 尼龙柱 + 8 个 `8 mm` 一体凸台） | 裸板 `100 × 175 mm`，含示意线束包络 **`155 × 184.68 × 94.08 mm`**（规则上限 `230 × 230 × 100 mm`）；含八孔扩口遮光框与底窗快换电池仓 |
| **主控与载板** | **YD-ESP32-S3-N16R8**（44 针双 USB-C）+ 定版 **`BHB_v1.0_RevB`** 双层 PCB（`80.0 × 76.0 mm`，28 颗器件） | `25.40 mm` 排母插接、双层天线禁铜区、集成 `0.96"` I²C OLED、6 颗对角按键与 `MLT-7525` 无源蜂鸣器（`GPIO 42`） |
| **循迹传感** | **亚博 `YB-MUX04-2.0`** 八路数字红外（间距 `11.1 mm`，轴前 `79.95 mm`） | 8 路并行 GPIO 低延迟读取 + 板载 `KEY` 一键校准 |
| **动力与编码** | **2× 塔克 MC310**（`7.4 V`, `450 RPM`, `1:20`, 13 线霍尔）+ `65 × 26 mm` 橡胶胎 | 轮距 `129 mm`；四倍频 `1040 counts/rev`（`~0.20 mm/count`），配 `2 mm` 钢制 U 型支架 |
| **驱动与稳压** | **塔克 AT8236（`TK-MD320A V2.0`）** 双路驱动模块 | 集成 `5V/5A` + `3.3V` 稳压、原生 `3.3V` 编码器口、总开关与 `VIN` 电压检测 |
| **姿态与供电** | **GY-521 MPU6050**（I²C `0x68`）+ **2S EVE 18650**（`3500 mAh 3C` 底部快换） | 前置 **Zave `CY-12A`** 牛眼轮三点支承；所有物理参数均待实车装调标定 |

离线使用时，打开上方 HTML 链接，在 GitHub 点击 **Download raw file**，双击下载的文件，用支持 WebGL 2 的新版浏览器打开。模型和渲染库全部内嵌。数字几何检查已通过，实体装配与打印公差仍需验证。

### 主控载板 PCB（`BHB_v1.0_RevB` · 最终打样版）

| 顶面渲染（`top.png`） | 底面渲染（`bottom.png`） |
| :---: | :---: |
| ![顶面渲染](hardware/electronics/pcb/top.png) | ![底面渲染](hardware/electronics/pcb/bottom.png) |

[PCB 目录与装焊清单](hardware/electronics/pcb/README_CN.md) · [嘉立创 EDA Pro 工程](hardware/electronics/pcb/BHB_v1.0_RevB.epro2) · [最终打样 Gerber](hardware/electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip) · [28 器件原理图](hardware/electronics/pcb/SCH_P1.png) · [高清渲染与 PDF](hardware/electronics/pcb/renders/) · [硬件发布页 `pcb-v1.0-revb`](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb)

- **`80.0 × 76.0 mm`（`R2` 圆角）、双层 FR-4（`1.6 mm`，`1 oz`）**，`72.0 × 68.0 mm` M3 孔距；**28 器件 / 141 焊盘 / 34 网络 / 237 走线 / 28 过孔（22 个 GND 缝合 + 6 个信号）/ 115 泪滴 / 原生 DRC 0 违例**。
- **供电与保护**：`D1 SS34` 防倒灌二极管、`2× 220µF/16V` 主滤波 + `3× 100nF` 去耦；`J4.9/J4.11`（`3V3`）悬空 `NC`；`R1/R2/R4` 默认 `DNP`；`R3`（`0Ω`）待 8.4 V 满电实测 `J4.10` 后再焊。
- **人机交互与声光反馈**：`0.96"` I²C OLED（`J6`）、6 颗对角接线按键（`UP/DN/L/R` + 红外 `KEY/RST`），以及 `MLT-7525` 无源蜂鸣器（`GPIO 42` 经 `SS8050` + `1N4148W` + `R5 470Ω` + `R6 10Ω` + `R7 47kΩ` 由 `ESP_5V` 驱动）。

## 工程文档

| 文档 | 内容 |
|---|---|
| [物料清单](hardware/BOM_CN.md) | 单车用量、零件选型与替换核查 |
| [硬件设计](hardware/electronics/DESIGN_CN.md) | 双层布局、信号方向、供电域和装配净空 |
| [V17 设计记录](hardware/mechanical/cad/DESIGN_V17_CN.md) | 当前安装尺寸、打印方向、间隙与线束检查。 |
| [V14 底盘设计与变更记录](hardware/mechanical/docs/CHASSIS_DESIGN_V14_CN.md) | V14 完整坐标与孔位总表、红外遮光框、电池仓与 [V1–V17 变更总记录](hardware/mechanical/docs/CHASSIS_CHANGELOG_CN.md) |
| [元器件尺寸规格图](hardware/reference/specs/) | 建模依据的 7 份厂家机械尺寸参考图（`01`–`07`） |
| [系统架构](docs/ARCHITECTURE_CN.md) | 采样与控制时序、数据流和标定测量 |
| [开发记录](docs/development/README_CN.md) | 配对试验、失败案例与 CAD 复核方法 |

## 离线运行

[下载 MazeLab-Apple-Dark.html](https://github.com/uim-g/maze-lab/releases/download/v1.1.0-s1.1-appearance/MazeLab-Apple-Dark.html)，保存后双击，用支持 WebGL 2 的浏览器打开。控制器、Three.js、三维装配和徽标均已内嵌，无需服务器或安装依赖。

选择闭环训练场，先探图，再在同一地图上竞速。比较策略时固定地图和故障种子。换图前可导出记录，在回放中检查路口读数，也可以从较早的状态建立分支。

## 截图操作指南

[第一次运行](#start) · [视角与红外](#view) · [导航](#map) · [回放](#trace) · [调参](#pid) · [故障与导出](#lab) · [标定](#tests) · [批测](#batch) · [物理模型](#physics)

<a name="start"></a>

### 1. 在闭环训练场完成探图和竞速

![主界面，车模上方是场地与运行控制，右侧是导航区](docs/ui/zh/overview.png)

1. 选择 **工程调试 → 闭环训练场**，右侧保留 **混合探索** 和 **首次到达**，先关闭故障。换用随机迷宫时记下角落、出发箭头和种子，便于复现。
2. 点击 **运行**。到路口可暂停，再点 **+10 ms** 逐步观察。0.1× 便于慢看，10× 可以加快演示。倍速只改变仿真推进节奏，车辆的速度上限另以 m/s 设置。
3. 等待 **探索完成** 和绿色路线出现。先导出探图记录，再选 **高速圆弧 → 按已知地图竞速**。小车会自动回到起点出发。看到 **竞速到达** 后，在时间轴读取最终用时。
4. 保持场地不变，改选 **原版速度** 再跑一次作对照。**重新探索** 会重开探图。**复位** 清空本轮日志，但保留本页已完成的地图。刷新网页会清空缓存。

桌面端点 **收起侧栏** 可扩大视野。外观菜单可跟随系统或固定浅色、深色，语言按钮可即时切换。窄屏下请往仿真区下方滚动查找控制器。

<a name="view"></a>

### 2. 看清赛道与八路探头

![全场回放至 3.328 秒，中间两路红外检测到黑线](docs/ui/zh/arena.png)

- **1 自由、2 正交俯视、6 全场** 看场地与走线。**3 跟随、4 车头、5 传感器** 用来定位错过的路口。**7 特写、8 爆炸图** 查看装配。可按数字键 1–8，或点击标签。自由、特写和爆炸图支持拖动与缩放。
- 左下角显示仿真时间、状态和速度，单位为 mm/s。**轨迹** 记录车轴位置，对照 **里程计** 可观察漂移。**轮速矢量** 显示车轮运动。高画质、光斑、示意线缆可独立开关。全屏后底栏提供运行按钮。
- 红外从左至右为 IR1–IR8。数字 **1** 表示判黑，百分比表示当前黑线覆盖率，光斑颜色反映有延迟的读数。图中第 4、5 路压线。若八路全白，回看前几帧判断线从哪侧消失。多路同时判黑也可能是路口。

<a name="map"></a>

### 3. 选择路线并读懂相对地图

![控制器与已探索地图](docs/ui/zh/route.png) ![路线估时和决策事件](docs/ui/zh/compare.png)

- **探索策略** 决定如何发现道路。建议从混合探索开始，用相同种子对比洪泛、A* 前沿评估、自适应混合、最近前沿、深度优先和左手法则。**首次到达** 在第一次抵达时停车，**智能结束** 和 **全部探索** 可能继续探图。切换策略或结束条件会复位。
- 地图以出发朝向为参照。橙色短线是未知出口，绿色为当前已知最优路线。多个终点节点可能通向同一块黑区。中心方向相对于初始朝向显示。事件列表给出每次决策的时间和坐标。
- **原估时、拟合耗时、距离最短、转弯加权** 改变下一次启动时的路线计价。**弯道速度** 决定选好路线后怎样开。可分别比较原版速度、入弯优化、连续弯优化和高速圆弧。

![竞速完成后的最后两秒轮速](docs/ui/zh/race.png)

图中路线长 1.4 m，转弯一次，按基准速度估时约 **4.79 秒**，本次竞速时间轴实测 **5.015 秒**。比较成绩请用实测时间。存在未知出口时，仍可能有更短的路线。

#### 七种探索策略对比

七种策略仅用于**未知迷宫探图阶段**；确认终点后，竞速统一按已知图执行带入射方向的 Dijkstra 搜索。下表对照数据来自 **30 张随机迷宫** 的首次到达即停仿真实验（探图限时 `480 s`，`0.25 m/s` 探索 / `0.55 m/s` 竞速，原始记录见 [`simulator/tests/compare43.csv`](simulator/tests/compare43.csv)）：

| 策略 | 一句话核心逻辑 | 抗闭环 | 30 张随机图仿真表现 | 适用场景 |
| :--- | :--- | :---: | :--- | :--- |
| **左手法则 (LSRB)** | 固定按 左 → 直 → 右 → 掉头 顺序选路 | ❌ | 基线对照 | 仅无环简单图或兜底 |
| **深度优先 (DFS)** | 遇未知分支一条路走到黑，走尽再回溯 | ✅ | 基线对照 | 基础建图验证 |
| **最近前沿 (Frontier)** | 专挑离当前车位最近的未知岔路口 | ✅ | 回头路少，但不朝中心靠 | 均匀扫图 |
| **混合探索 (Hybrid)** *（默认）* | 最近前沿 + 朝迷宫中心终点的方向偏好 | ✅ | **30/30 完赛，中位探图 `36.3 s`，26/30 最短** | **默认主力策略**（快且稳） |
| **洪泛 (Flood Fill)** | 从中心入口乐观外推格距，遇堵即重算 | ✅ | 经典直奔中心对照 | 标准迷宫算法对照 |
| **A* 前沿 (A*)** | 优先评估“起点到出口已知代价 + 剩余乐观距离”最小者 | ✅ | 22/30 完赛（`8` 次超时），**完赛 22/22 最短** | 追求极致最短且不限探图时间 |
| **自适应混合 (Adaptive)** | 随剩余预算动态权衡路线质量与就近推进 | ✅ | **30/30 完赛，中位探图 `134.4 s`，29/30 最短** | 探图时间充裕时挖掘更短路 |

30 图对照中 **混合探索** 与 **自适应混合** 的最终竞速中位用时同为 `29.92 s`，而混合探索探图快约 3.7 倍，因此保留为 30 分钟双级赛制的默认基线。

<a name="trace"></a>

### 4. 回看一次决策并尝试另一组参数

![直行时的时间轴和轮速示波器](docs/ui/zh/trace.png)

1. 拖动时间轴、点击曲线或使用 **跳至事件**。两个时间分别是当前位置与记录总长。**回放** 播放记录，**+1 ms** 前进一个物理步，**下一控制周期** 前进到下一次 200 Hz 控制更新。
2. 选择 0.5、2、10 或 60 秒窗口，悬停查看数值。先比较目标和实际 RPM，再切换到同一时刻的红外与循迹 PID。用 PWM 和编码器检查驱动响应，用 IMU、电源和位置查看姿态、负载和位移。
3. 回看时部分控件会锁定。先点 **从此分支** 再改 PID，运行后可点 **返回原分支**。只想退出回看时点 **回到末尾**。

<a name="pid"></a>

### 5. 调节控制器并核对传感器反馈

![实时循迹与轮速控制参数](docs/ui/zh/tune.png)

- **目标速度** 设置常规目标，**竞速上限** 限制竞速速度。循迹 Kp 响应当前偏差，Ki 累积持续偏差，Kd 响应偏差变化。轮速 Kp、Ki 根据转速误差调节。零偏单位为度每秒。
- 先保存基准记录，每次只改一个增益，重复观察同一个弯道。若轮速跟得上目标，车却在线两侧摆动，先查循迹误差再提速。可用面板内的重置按钮恢复调参默认值。

![回看时上方为控制器反馈，下方为车身物理真值](docs/ui/zh/feedback.png)

成对数值按左轮、右轮排列。依次比较目标转速、反馈转速、电机占空比和编码器计数。角速度表示转得多快，融合航向表示朝向。P、I、D 分别显示三项修正量。

在 **传感器与车身** 里取消红外、编码器或陀螺仪勾选，会将对应控制器输入置零，屏幕仍显示观测值。下方 **物理真值** 仅供观察。排查漂移时对照轮胎状态、位置、电压和电流。起步横移正值向左。截图处于回看状态，回到末尾即可解除回看限制。

<a name="lab"></a>

### 6. 设置计时、保存记录和复现故障

![比赛与计时、文件工具和展开的故障设置](docs/ui/zh/tools.png)

- **比赛与计时** 的探图预算按仿真分钟计算，填 0 表示不限。**比赛计时** 从首次运行起连续计时 30 分钟，暂停也计时。**结束并保存** 可用时可提前结束探图，竞速前确认有路线存档。
- 需要别人协助分析时用顶部 **导出分析 ZIP**。在 **实验工具** 中，**保存记录 / 加载记录** 用于回放，**导出 CSV** 用于分析波形，**事件 JSON** 记录决策，**下载地图** 保存已探索的图。复位或开始竞速前先导出。
- **随机故障** 包含 11 类，覆盖红外读数、探头安装、动力、抓地力、编码器、陀螺仪、电压和光照。图中虽已勾选部分类型，总开关仍为 **关闭**。启用随机注入，设置类型、持续时间、强度和故障种子，再点 **应用并复位**。每分钟 6 次是所有类型合计平均每 10 仿真秒一次。
- 想固定复现一次异常，先关随机注入。展开 **高级**，选红外固定白、D4、开始 1 秒、持续 0.5 秒。点 **添加** 后再 **应用并复位**。对比正常记录中 1–1.5 秒的第 4 路读数。完成后点 **清空并复位**。

<a name="tests"></a>

### 7. 测试断线、标定与斜入路口

![环境测试、自动标定结果与八路路口时序图](docs/ui/zh/tests.png)

- **快速上手** 提示操作顺序。**环境测试** 先跑标准场地，再单独改变直线断口、路口缺口、侧向力或偏航力矩。固定地图种子，比较恢复循迹所需时间。
- **自动标定** 用探图时的快慢样本估算轮径差和陀螺零偏。先导出本轮记录，再点 **应用标定并竞速**。标定值保留到修改或恢复默认。横杠表示尚无估计值。
- **斜入路口实验** 独立使用默认控制参数。可调初始角度、出口组合、线宽、横移和速度。正角向左，F/L/R 分别为前、左、右，蓝格表示压黑线。图中 15°、0.25 m/s 时，IR8 在 70 ms 触发，IR1 在 150 ms 触发。虽然相差 80 ms，系统仍识别出 LR 并正确驶出。可改为 0° 对照。

<a name="batch"></a>

### 8. 批量对比策略并验证 PID

![从种子 31 开始，每种算法两次，共 14 次](docs/ui/zh/batch.png)

1. 打开 **实验工具 → 批量测试与自动调参**，选择当前算法批测、七种算法对比或 PID 自动调参。设置场地类型、首个种子、每组次数与单次上限。按需开启随机扰动和接续竞速。后台使用已应用的物理与故障设置。
2. 点 **开始批测**。示例中 7 × 2 共 14 次。进度条显示已完成次数，成功次数看 **成功** 列。再在相同条件下比较平均探图时间和综合成本。每组两次仅用于演示流程。
3. 切到 **仅失败**，选择试次，点 **载入试次并复位 → 运行**。复现竞速失败时先完成探图再竞速。用 **批测 ZIP** 保留结果。PID 自动调参比较六组配置，再用新种子对照原参数和候选参数，确认后再采用验证参数。

<a name="physics"></a>

### 9. 修改物理模型

![页面底部的物理参数与复位控件](docs/ui/zh/physics.png)

- **几何与驱动** 包括质量、偏航惯量、轮距、轮半径、电机响应和死区。质量与惯量独立设置。轮径差为左减右，标定值单独填写，补偿为零时仍保留实际轮径差。
- **供电与接触** 包括电池电压、内阻、容量、摩擦系数与滚动阻力。**光学** 包括探头位置、高度、阈值、噪声、反射率、延迟与线宽。◆ 表示设计值或 CAD 推算值，其他数值可能是估算或测试设置。
- 先导出记录。每次改一个值，核对单位，点 **应用并复位**，再用相同种子重跑。下一项实验前可 **恢复默认参数**。把参数用于实车前还需通过硬件实测验证。

## 工作原理

- 每 1 ms 积分一次轮速与轮地作用。八路光学传感器采样赛道，C++ 控制器编译为 WebAssembly，依据传感器反馈循迹，无法直接读取真值地图。
- 可比较七种探索算法，注入十一类故障。结合三维实模、光学波形与轮速记录，判断失败发生在循迹还是规划环节。
- 支持中英文和 Apple 风格明暗主题，可跟随系统。仿真结果仍需实车验证。

## 从源码构建

在仓库根目录使用现代 Node.js 和 POSIX shell 执行下列命令。脚本复用仓库内的 WASM 和模型，生成中间页面，验证 Appearance 构建，并与 `simulator/` 内的成品逐字节比对。

~~~sh
sh simulator/rebuild.sh
~~~

## 工程结构

| 路径 | 内容 |
|---|---|
| [hardware/electronics/pcb/](hardware/electronics/pcb/README_CN.md) | 定版 `BHB_v1.0_RevB` 主控载板（`.epro2`、Gerber、原理图与高清渲染） |
| [hardware/mechanical/cad/](hardware/mechanical/cad/README_CN.md) | V17 底板/顶板可打印 3MF、19 组彩色总装与离线查看器 |
| [hardware/mechanical/docs/](hardware/mechanical/docs/CHASSIS_DESIGN_V14_CN.md) | V14 底盘设计稿、V1–V17 变更记录与结构审核图 |
| [hardware/reference/specs/](hardware/reference/specs/) | 外设机械尺寸规格图（`01`–`07`） |
| [simulator/](simulator/) | 仿真源码、构建脚本和[离线成品](simulator/MazeLab-Apple-Dark.html) |
| [simulator/firmware/](simulator/firmware/) | 浏览器使用的 C++ 与 WASM 控制器 |
| [simulator/sprint/](simulator/sprint/) | 竞速实验、性能数据和最新界面 |
| [simulator/tests/](simulator/tests/) | 回归测试和测试记录 |
| [firmware/](firmware/) | 实车固件预留目录，尚无可烧录版本 |
| [docs/phases/](docs/phases/) · [docs/ui/](docs/ui/) | 阶段文档与双语教程截图 |

团队代码采用 [MIT 许可](LICENSE)。[Three.js](simulator/render/LICENSE) 保留原许可。徽标和第三方资产的权利归原权利人。

## 版本演进

Phase 从开环台架发展到离线竞速，Sprint 逐步优化速度、稳定性、路线与界面。历史依据留存文件重建，提交日期为整理发布时间。详见[更新日志](CHANGELOG_CN.md)中的依据和附件。

[Phase 1](https://github.com/uim-g/maze-lab/releases/tag/v0.1.0-phase1) · [Phase 2](https://github.com/uim-g/maze-lab/releases/tag/v0.2.0-phase2) · [Phase 3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.0-phase3) · [Phase 4](https://github.com/uim-g/maze-lab/releases/tag/v0.4.0-phase4) · [Phase 4.1](https://github.com/uim-g/maze-lab/releases/tag/v0.4.1-phase4.1) · [Phase 4.2](https://github.com/uim-g/maze-lab/releases/tag/v0.4.2-phase4.2) · [Phase 4.3](https://github.com/uim-g/maze-lab/releases/tag/v0.4.3-phase4.3) · [Phase 5](https://github.com/uim-g/maze-lab/releases/tag/v0.5.0-phase5) · [Phase 6](https://github.com/uim-g/maze-lab/releases/tag/v0.6.0-phase6) · [Phase 6.1](https://github.com/uim-g/maze-lab/releases/tag/v0.6.1-phase6.1) · [Phase 7](https://github.com/uim-g/maze-lab/releases/tag/v0.7.0-phase7) · [Phase 8](https://github.com/uim-g/maze-lab/releases/tag/v0.8.0-phase8) · [Phase 9](https://github.com/uim-g/maze-lab/releases/tag/v0.9.0-phase9) · [S0.1](https://github.com/uim-g/maze-lab/releases/tag/v0.1.0-s0.1) · [S0.2](https://github.com/uim-g/maze-lab/releases/tag/v0.2.0-s0.2) · [S0.3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.0-s0.3) · [S0.3.1](https://github.com/uim-g/maze-lab/releases/tag/v0.3.1-s0.3.1) · [S0.3.2](https://github.com/uim-g/maze-lab/releases/tag/v0.3.2-s0.3.2) · [S0.3.3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.3-s0.3.3) · [S0.3.4](https://github.com/uim-g/maze-lab/releases/tag/v0.3.4-s0.3.4) · [S0.3.5](https://github.com/uim-g/maze-lab/releases/tag/v0.3.5-s0.3.5) · [S0.3.6](https://github.com/uim-g/maze-lab/releases/tag/v0.3.6-s0.3.6) · [S0.3.7](https://github.com/uim-g/maze-lab/releases/tag/v0.3.7-s0.3.7) · [S0.3.8](https://github.com/uim-g/maze-lab/releases/tag/v0.3.8-s0.3.8) · [S0.3.9](https://github.com/uim-g/maze-lab/releases/tag/v0.3.9-s0.3.9) · [S0.4.0](https://github.com/uim-g/maze-lab/releases/tag/v0.4.0-s0.4.0) · [S0.4.1](https://github.com/uim-g/maze-lab/releases/tag/v0.4.1-s0.4.1) · [S1.0](https://github.com/uim-g/maze-lab/releases/tag/v1.0.0-s1.0) · [S1.1](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1) · [S1.1-Apple](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1-apple) · [S1.1-Appearance](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1-appearance)

**硬件里程碑：** [PCB S01](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.1-s01) · [PCB S02](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.2-s02) · [PCB L06](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.5-l06) · [PCB R06](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.6-r06) · [PCB R09](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.9-r09) · **[PCB v1.0 Rev B（最终打样版）](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb)** · **[Chassis V14（底盘定版）](https://github.com/uim-g/maze-lab/releases/tag/cad-v14)** · **[Chassis V17](https://github.com/uim-g/maze-lab/tree/cad-v17/hardware/mechanical/cad)**
