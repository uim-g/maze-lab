[中文版](DESIGN_CN.md) · [Project home](../../README.md)

# Mechanical and electrical design

[Parts list](../BOM.md) · [Online 3D viewer](https://uim-g.github.io/maze-lab/cad/) · [Offline viewer](../mechanical/cad/V17_Viewer.html) · [System architecture](../../docs/ARCHITECTURE.md)

![V17 dual-deck robot chassis with ribbon cables](../../docs/images/V17.png)

## Mechanical layout

Two independently driven wheels and a caster form the three contact points. The lower deck locates the drive assembly and front sensor. The battery hangs below the upper deck. The upper deck carries the driver and logic carrier. In the viewer, hide the upper layer to inspect the sensor and battery, then switch to the side view to inspect clearances.

The V17 CAD verification gives a bare-deck size of **100 × 175 × 3 mm** and a full modeled envelope with indicative cables of **155 × 184.68 × 94.08 mm** (within the `230 × 230 × 100 mm` competition limit). Both decks are watertight, single-body meshes with zero unintended boolean collisions. See the [V17 engineering notes](../mechanical/cad/DESIGN_V17.md) and [V1–V17 changelog](../mechanical/docs/CHASSIS_CHANGELOG.md) for the complete coordinate table, 8-channel IR shading shroud, and battery swap window.

## Logical interfaces

The table identifies signal direction and purpose. Pin numbers, connector orientation and voltage compatibility require verification against the actual boards. This page is not a wiring diagram.

| Signal | Direction | Interpretation and check |
|---|---|---|
| D1–D8 | IR array → MCU | `GPIO 4–7, 15–18` (`J3.5–J3.12`). Bench-confirmed `≤ 3.3 V` logic; `KEY`/`RST` active-low to `GND`. |
| Left A/B, right A/B | Encoders → MCU | Interleaved on `J4.5–J4.8` (see table below): odd pins left (`GPIO 40/41`), even pins right (`GPIO 38/39`). Verify direction and counts per revolution. |
| SDA, SCL | MCU ↔ IMU & OLED | `GPIO 8/9` shared I²C bus (`GY-521` on `J5`, `0.96"` OLED on `J6`). `R1/R2` (`4.7kΩ`) left `DNP` by default. |
| Left and right input pairs | MCU → driver | Interleaved on `J4.1–J4.4` (see table below): odd pins left (`GPIO 10/11`), even pins right (`GPIO 12/13`). |
| Voltage observation | Driver sense → MCU | `GPIO 1` (`VIN_ADC`) via `J4.10` → `R3` (`0Ω`, hold open until `8.4 V` bench measurement) / `R4` (`DNP`). |
| HMI & buzzer | Carrier ↔ MCU | `GPIO 2/14/21/47` (`UP/DN/L/R` diagonal switches) + `GPIO 42` (`MLT-7525` passive buzzer via `SS8050` low-side switch). |

### `J4` motor driver header pinout (interleaved)

Verified against the Rev B Gerber `FlyingProbeTesting.json` netlist:

| J4 Pin | Signal | ESP32-S3 GPIO |
|---|---|---|
| J4.1 | `L_IN1` | GPIO 10 |
| J4.2 | `R_IN1` | GPIO 12 |
| J4.3 | `L_IN2` | GPIO 11 |
| J4.4 | `R_IN2` | GPIO 13 |
| J4.5 | `L_ENC_A` | GPIO 40 |
| J4.6 | `R_ENC_A` | GPIO 38 |
| J4.7 | `L_ENC_B` | GPIO 41 |
| J4.8 | `R_ENC_B` | GPIO 39 |
| J4.9 | NC on carrier | — |
| J4.10 | `ADC_RAW` | GPIO 1 (via `R3`) |
| J4.11 | NC on carrier | — |
| J4.12 | `5 V` (`AT8236_5V`) | — |
| J4.13 | `GND` | — |
| J4.14 | `GND` | — |

## Power domains

The [`BHB_v1.0_RevB` carrier PCB](pcb/) separates `AT8236_5V` (feeding `J3` IR directly) from `ESP_5V` via a `D1 SS34` Schottky anti-backfeed diode, filtered by `2× 220µF/16V` (`C1/C2`) and `100nF` (`C3`). The passive buzzer (`MLT-7525`) is powered from `ESP_5V` through `R6` (`10Ω`) to avoid dipping the ESP32 onboard `3.3 V` LDO, which supplies only `MPU6050` (`J5`) and `OLED` (`J6`). Driver `3V3` pins (`J4.9/J4.11`) are explicitly `NC`.

## Assembly review

1. Compare the real board outlines and header spacing with the [V17 mounting datums](../mechanical/cad/DESIGN_V17.md) and [V17 CAD models](../mechanical/cad/README.md). Check USB access and connector removal space.
2. Measure sensor height with the battery installed. Check left and right clearances and whether the caster changes deck pitch.
3. Record the loaded rolling circumference of each wheel and the distance between tire contact centers. The 155 mm outer width is not the wheel track.
