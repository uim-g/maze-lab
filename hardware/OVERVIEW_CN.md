[项目首页](../README_CN.md) · [English](OVERVIEW.md)

# V17 硬件

## 核心硬件规格速查

| 子系统 | 选型与设计参数 | 说明 |
| :--- | :--- | :--- |
| **底盘与包络（V17）** | 自制双层黑色 PETG 板（`100 × 175 × 3 mm`，`R7`，`4× M3×35 mm` 尼龙柱 + 8 个 `8 mm` 一体凸台） | 裸板 `100 × 175 mm`，含示意线束包络 **`155 × 184.68 × 94.08 mm`**（规则上限 `230 × 230 × 100 mm`）；含八孔扩口遮光框与底窗快换电池仓 |
| **主控与载板** | **YD-ESP32-S3-N16R8**（44 针双 USB-C）+ 定版 **`BHB_v1.0_RevB`** 双层 PCB（`80.0 × 76.0 mm`，28 颗器件） | `25.40 mm` 排母插接、双层天线禁铜区、集成 `0.96"` I²C OLED、6 颗对角按键与 `MLT-7525` 无源蜂鸣器（`GPIO 42`） |
| **循迹传感** | **亚博 `YB-MUX04-2.0`** 八路数字红外（间距 `11.1 mm`，轴前 `79.95 mm`） | 8 路并行 GPIO 低延迟读取 + 板载 `KEY` 一键校准 |
| **动力与编码** | **2× 塔克 MC310**（`7.4 V`, `450 RPM`, `1:20`, 13 线霍尔）+ `65 × 26 mm` 橡胶胎 | 轮距 `129 mm`；四倍频 `1040 counts/rev`（`~0.20 mm/count`），配 `2 mm` 钢制 U 型支架 |
| **驱动与稳压** | **塔克 AT8236（`TK-MD320A V2.0`）** 双路驱动模块 | 集成 `5V/5A` + `3.3V` 稳压、原生 `3.3V` 编码器口、总开关与 `VIN` 电压检测 |
| **姿态与供电** | **GY-521 MPU6050**（I²C `0x68`）+ **2S EVE 18650**（`3500 mAh 3C` 底部快换） | 前置 **Zave `CY-12A`** 牛眼轮三点支承；所有物理参数均待实车装调标定 |

## 主控载板 PCB（`BHB_v1.0_RevB` · 最终打样版）

| 顶面渲染（`top.png`） | 底面渲染（`bottom.png`） |
| :---: | :---: |
| ![顶面渲染](../hardware/electronics/pcb/top.png) | ![底面渲染](../hardware/electronics/pcb/bottom.png) |

[PCB 目录与装焊清单](../hardware/electronics/pcb/README_CN.md) · [嘉立创 EDA Pro 工程](../hardware/electronics/pcb/BHB_v1.0_RevB.epro2) · [最终打样 Gerber](../hardware/electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip) · [28 器件原理图](../hardware/electronics/pcb/SCH_P1.png) · [高清渲染与 PDF](../hardware/electronics/pcb/renders/) · [硬件发布页 `pcb-v1.0-revb`](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb)

- **`80.0 × 76.0 mm`（`R2` 圆角）、双层 FR-4（`1.6 mm`，`1 oz`）**，`72.0 × 68.0 mm` M3 孔距；**28 器件 / 141 焊盘 / 34 网络 / 237 走线 / 28 过孔（22 个 GND 缝合 + 6 个信号）/ 115 泪滴 / 原生 DRC 0 违例**。
- **供电与保护**：`D1 SS34` 防倒灌二极管、`2× 220µF/16V` 主滤波 + `3× 100nF` 去耦；`J4.9/J4.11`（`3V3`）悬空 `NC`；`R1/R2/R4` 默认 `DNP`；`R3`（`0Ω`）待 8.4 V 满电实测 `J4.10` 后再焊。
- **人机交互与声光反馈**：`0.96"` I²C OLED（`J6`）、6 颗对角接线按键（`UP/DN/L/R` + 红外 `KEY/RST`），以及 `MLT-7525` 无源蜂鸣器（`GPIO 42` 经 `SS8050` + `1N4148W` + `R5 470Ω` + `R6 10Ω` + `R7 47kΩ` 由 `ESP_5V` 驱动）。

## 工程文档

| 文档 | 内容 |
|---|---|
| [物料清单](../hardware/BOM_CN.md) | 单车用量、零件选型与替换核查 |
| [硬件设计](../hardware/electronics/DESIGN_CN.md) | 双层布局、信号方向、供电域和装配净空 |
| [V17 设计记录](../hardware/mechanical/cad/DESIGN_V17_CN.md) | 当前安装尺寸、打印方向、间隙与线束检查。 |
| [V14 底盘设计与变更记录](../hardware/mechanical/docs/CHASSIS_DESIGN_V14_CN.md) | V14 完整坐标与孔位总表、红外遮光框、电池仓与 [V1–V17 变更总记录](../hardware/mechanical/docs/CHASSIS_CHANGELOG_CN.md) |
| [元器件尺寸规格图](../hardware/reference/specs/) | 建模依据的 7 份厂家机械尺寸参考图（`01`–`07`） |
| [系统架构](../docs/ARCHITECTURE_CN.md) | 采样与控制时序、数据流和标定测量 |
| [开发记录](../docs/development/README_CN.md) | 配对试验、失败案例与 CAD 复核方法 |
