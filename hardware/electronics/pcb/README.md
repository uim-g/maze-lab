# Bugs Help Bugs Carrier PCB — v1.0 Rev B (Final Tapeout)

> **Fabrication Notice / 打样提示**: Only use `Gerber_BHB_v1.0_RevB_FINAL.zip` from this folder (or the `pcb-v1.0-revb` official Release) for manufacturing. Historical commits (`S01`–`P02`) are preserved strictly as engineering revision history and must **not** be fabricated.

| Parameter | Specification |
|---|---|
| **Board Size & Stackup** | `80.0 × 76.0 mm` (`R2` corners), 2-layer FR-4, `1.6 mm`, `1 oz` copper |
| **Mounting Holes** | `4× M3` cutouts (`72.0 × 68.0 mm` pitch, `3.1385 mm` min inscribed Ø) |
| **Design Metrics** | 28 components · 141 pads · 34 nets · 237 tracks · 28 vias (`22 GND` + `6 signal`) · 115 teardrops · **0 DRC errors** |
| **Controller** | `YD-ESP32-S3-N16R8` (44-pin Dual USB-C, `25.40 mm` socket spacing, dual-layer antenna keepout `X=11.0–20.5, Y=33.5–62.0 mm`) |
| **HMI & Audio** | `0.96"` I²C OLED (`J6`) · 6 diagonal-wired tactile switches (`UP/DN/L/R` + IR `KEY/RST`) · `MLT-7525` passive buzzer (`GPIO 42` via `SS8050` + `1N4148W` + `R5 470Ω` + `R6 10Ω` + `R7 47kΩ`) |
| **Power Protection** | `D1 SS34` anti-backfeed diode · `2× 220µF/16V` bulk + `3× 100nF` decoupling · `J4.9/J4.11` (`3V3`) left `NC` |

## Files in This Folder

- [`BHB_v1.0_RevB.epro2`](BHB_v1.0_RevB.epro2) — EasyEDA Pro native project (final tapeout)
- [`Gerber_BHB_v1.0_RevB_FINAL.zip`](Gerber_BHB_v1.0_RevB_FINAL.zip) — JLCPCB-ready Gerber & Excellon manufacturing package
- [`SCH_P1.png`](SCH_P1.png) — Final 28-component schematic
- [`top.png`](top.png) / [`bottom.png`](bottom.png) — Top & bottom silkscreen/copper renders
- [`renders/`](renders/) — High-resolution silkscreen/bare renders (`PCB_*_Silkscreen.png`, `PCB_*_NoSilkscreen.png`) & printable [`PCB_MazeCompetition.pdf`](renders/PCB_MazeCompetition.pdf)
- [`drc.json`](drc.json) / [`gerber.json`](gerber.json) / [`current.json`](current.json) — Native DRC & export metadata

## Pre-Power-Up Assembly Notes / 焊装与上电核对

1. **DNP by default (默认不焊)**: `R1`, `R2` (`4.7kΩ` backup I²C pull-ups) and `R4` (`4.7kΩ` ADC divider placeholder).
2. **Hold `R3` (`0Ω`) open initially (先空焊 `R3`)**: Measure `J4.10` (`ADC_RAW`) at full `8.4 V` 2S battery charge before soldering `R3`; if `ADC_RAW > 3.1 V`, populate a resistor divider across `R3`/`R4`.
3. **24-GPIO Allocation**: Printed directly on the bottom silkscreen (`bottom.png`).

| Top View / 顶面 | Bottom View / 底面 |
| :---: | :---: |
| ![Top Render](top.png) | ![Bottom Render](bottom.png) |

### Schematic / 原理图
![Schematic](SCH_P1.png)
