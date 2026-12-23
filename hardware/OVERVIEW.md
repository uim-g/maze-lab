[Project home](../README.md) · [中文](OVERVIEW_CN.md)

# V17 hardware

## Hardware overview

| Subsystem | Selected Component / Target Spec | Notes |
| :--- | :--- | :--- |
| **Chassis & Envelope (V17)** | Custom double-deck Black PETG (`100 × 175 × 3 mm`, `R7`, `4× M3×35 mm` nylon standoffs + eight integral `8 mm` bosses) | Bare deck `100 × 175 mm`; modeled envelope with indicative cables **`155 × 184.68 × 94.08 mm`** (rule limit `230 × 230 × 100 mm`); 8-hole flared IR shroud & bottom battery swap window |
| **Controller & Carrier PCB** | **YD-ESP32-S3-N16R8** (44-pin Dual USB-C) on finalized **`BHB_v1.0_RevB`** 2-layer PCB (`80.0 × 76.0 mm`, 28 parts) | `25.40 mm` socketed headers, dual-layer antenna keepout, `0.96"` I²C OLED, 6 diagonal buttons & `MLT-7525` buzzer (`GPIO 42`) |
| **Line Sensor** | **Yahboom `YB-MUX04-2.0`** 8-ch digital IR array (`11.1 mm` pitch, `79.95 mm` ahead of axle) | 8-ch parallel digital GPIO + onboard one-button `KEY` calibration |
| **Drive & Encoders** | **2× XTARK MC310** (`7.4 V`, `450 RPM`, `1:20`, 13-line Hall) + `65 × 26 mm` rubber tires | `129 mm` wheel track; `1040 counts/rev` (`~0.20 mm/count`), XTARK `2 mm` steel U-bracket |
| **Motor Driver** | **XTARK AT8236 (`TK-MD320A V2.0`)** dual-channel driver | Onboard `5V/5A` + `3.3V` regulators, native `3.3V` encoder ports, master switch & `VIN` sense |
| **IMU & Power** | **GY-521 MPU6050** (I²C `0x68`) + **2S EVE 18650** (`3500 mAh 3C`, underslung quick-swap) | Front **Zave `CY-12A`** ball caster for three-point contact; all physical specs await bench calibration |

## Carrier PCB (`BHB_v1.0_RevB`)

| Top Render (`top.png`) | Bottom Render (`bottom.png`) |
| :---: | :---: |
| ![Top Render](../hardware/electronics/pcb/top.png) | ![Bottom Render](../hardware/electronics/pcb/bottom.png) |

[PCB folder & checklist](../hardware/electronics/pcb/) · [EasyEDA Pro project](../hardware/electronics/pcb/BHB_v1.0_RevB.epro2) · [Final Gerber ZIP](../hardware/electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip) · [28-part schematic](../hardware/electronics/pcb/SCH_P1.png) · [High-res renders & PDF](../hardware/electronics/pcb/renders/) · [Hardware release `pcb-v1.0-revb`](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb)

- **`80.0 × 76.0 mm` (`R2`), 2-layer FR-4 (`1.6 mm`, `1 oz`)**, `72.0 × 68.0 mm` M3 mounting pattern, **28 parts / 141 pads / 34 nets / 237 tracks / 28 vias (`22 GND` stitching + `6 signal`) / 115 teardrops / 0 native DRC errors**.
- **Power & Protection**: `D1 SS34` anti-backfeed diode, `2× 220µF/16V` bulk + `3× 100nF` decoupling; `J4.9/J4.11` (`3V3`) left `NC`; `R1/R2/R4` `DNP`; `R3` (`0Ω`) held open until `J4.10` is bench-verified at `8.4 V`.
- **HMI & Audio**: `0.96"` I²C OLED (`J6`), 6 diagonal-wired tactile switches (`UP/DN/L/R` + IR `KEY/RST`), and `MLT-7525` passive buzzer (`GPIO 42`, `SS8050` + `1N4148W` + `R5 470Ω` + `R6 10Ω` + `R7 47kΩ` powered from `ESP_5V`).

## Engineering guides

| Guide | What you can check |
|---|---|
| [Bill of materials](../hardware/BOM.md) | Quantities for one robot, part variants and substitution checks |
| [Hardware design](../hardware/electronics/DESIGN.md) | Deck layout, signal directions, power domains and clearances |
| [V17 engineering notes](../hardware/mechanical/cad/DESIGN_V17.md) | Current mounting dimensions, print orientation, clearances and harness checks. |
| [Chassis V14 design & changelog](../hardware/mechanical/docs/CHASSIS_DESIGN_V14.md) | Full V14 coordinate/hole table, IR shading shroud, battery tray & [V1–V17 changelog](../hardware/mechanical/docs/CHASSIS_CHANGELOG.md) |
| [Reference dimension drawings](../hardware/reference/specs/) | Manufacturer mechanical dimension specs (`01`–`07`) used for CAD modeling |
| [System architecture](../docs/ARCHITECTURE.md) | Sensor and control timing, data flow and calibration measurements |
| [Engineering record](../docs/development/README.md) | Paired tests, failure cases and reproducible CAD comparisons |
