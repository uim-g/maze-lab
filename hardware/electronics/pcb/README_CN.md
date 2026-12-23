[English](README.md) · [项目首页](../../../README_CN.md)

# Bugs Help Bugs 主控载板 PCB — v1.0 Rev B（Rev B 制造版本）

> **打样提示**：投板仅使用本目录（或官方 [`pcb-v1.0-revb`](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb) Release）内的 `Gerber_BHB_v1.0_RevB_FINAL.zip`。仓库历史提交（`S01`–`P02`）仅供工程演进追溯，**禁止投产**。

| 参数 | 规格 |
|---|---|
| **板框与叠层** | `80.0 × 76.0 mm`（`R2` 圆角）、双层 FR-4、`1.6 mm` 板厚、`1 oz` 铜厚 |
| **安装孔** | 四角 `4× M3` 切口（孔距 `72.0 × 68.0 mm`，最小内切直径 `3.1385 mm`） |
| **设计指标** | 28 器件 · 141 焊盘 · 34 网络 · 237 走线 · 28 过孔（22 个 GND + 6 个信号）· 115 泪滴 · **原生 DRC 0 违例** |
| **主控** | `YD-ESP32-S3-N16R8`（44 针双 USB-C，`25.40 mm` 排母距，双层天线禁铜区 `X=11.0–20.5, Y=33.5–62.0 mm`） |
| **人机与音频** | `0.96"` I²C OLED（`J6`）· 6 颗对角接线按键（`UP/DN/L/R` + 红外 `KEY/RST`）· `MLT-7525` 无源蜂鸣器（`GPIO 42` 经 `SS8050` + `1N4148W` + `R5 470Ω` + `R6 10Ω` + `R7 47kΩ`） |
| **电源与保护** | `D1 SS34` 防倒灌二极管 · `2× 220µF/16V` 主滤波 + `3× 100nF` 去耦 · `J4.9/J4.11`（`3V3`）显式 `NC` |

## 本目录文件

- [`BHB_v1.0_RevB.epro2`](BHB_v1.0_RevB.epro2) — 嘉立创 EDA Pro 原生工程（Rev B 制造工程）
- [`Gerber_BHB_v1.0_RevB_FINAL.zip`](Gerber_BHB_v1.0_RevB_FINAL.zip) — 嘉立创打样用 Gerber 与 Excellon 生产包
- [`SCH_P1.png`](SCH_P1.png) — 28 器件定版原理图
- [`top.png`](top.png) / [`bottom.png`](bottom.png) — 顶面与底面丝印/铜层渲染图
- [`renders/`](renders/) — 高清含/无丝印正反面渲染图与可打印 [`PCB_MazeCompetition.pdf`](renders/PCB_MazeCompetition.pdf)

## 装焊与首次上电核对

1. **默认不焊（DNP）**：`R1`、`R2`（`4.7kΩ` 备用 I²C 上拉）与 `R4`（`4.7kΩ` ADC 分压占位）。
2. **先空焊 `R3`（`0Ω`）**：接 2S 满电 `8.4 V` 电池后，先用万用表实测 `J4.10`（`ADC_RAW`）对地电压；`≤ 3.1 V` 再焊 `R3`，若超过则在 `R3`/`R4` 焊分压电阻。
3. **24 路 GPIO 分配表**：已直接印在背面丝印上（见 `bottom.png`）。

| 顶面 | 底面 |
| :---: | :---: |
| ![顶面渲染](top.png) | ![底面渲染](bottom.png) |

### 原理图
![原理图](SCH_P1.png)
