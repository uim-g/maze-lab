[中文版](DESIGN_CN.md) · [Project home](../../README.md)

# Mechanical and electrical design

[Parts list](../BOM.md) · [Interactive assembly](https://uim-g.github.io/maze-lab/cad/) · [System architecture](../../docs/ARCHITECTURE.md)

![Two-deck differential drive with illustrative cables](../../docs/images/Chassis_CAD.png)

## Mechanical layout

Two independently driven wheels and a caster form the three contact points. The lower deck locates the drive assembly and front sensor. The battery hangs below the upper deck. The upper deck carries the driver and logic carrier. In the viewer, hide the upper layer to inspect the sensor and battery, then switch to the side view to inspect clearances.

The [V14 verification report](../mechanical/cad/checks.json) gives a bare-deck size of **100 × 175 × 3 mm** and a full modeled envelope with indicative cables of **155 × 179.53 × 80.52 mm** (within the `230 × 230 × 100 mm` competition limit). Both decks are watertight, single-body meshes with zero unintended boolean collisions. See the [V14 chassis design spec](../mechanical/docs/CHASSIS_DESIGN_V14_EN.md) and [V1–V14 changelog](../mechanical/docs/CHASSIS_CHANGELOG_EN.md) for the complete coordinate table, 8-channel IR shading shroud, and battery swap window.

## Logical interfaces

The table identifies signal direction and purpose. Pin numbers, connector orientation and voltage compatibility require verification against the actual boards. This page is not a wiring diagram.

| Signal | Direction | Interpretation and check |
|---|---|---|
| D1–D8 | IR array → MCU | `GPIO 4–7, 15–18` (`J3.5–J3.12`). Bench-confirmed `≤ 3.3 V` logic; `KEY`/`RST` active-low to `GND`. |
| Left A/B, right A/B | Encoders → MCU | `GPIO 40/41` (left), `GPIO 38/39` (right) via `J4.5–J4.8`. Verify direction and counts per revolution. |
| SDA, SCL | MCU ↔ IMU & OLED | `GPIO 8/9` shared I²C bus (`GY-521` on `J5`, `0.96"` OLED on `J6`). `R1/R2` (`4.7kΩ`) left `DNP` by default. |
| Left and right input pairs | MCU → driver | `GPIO 10/11` (`L_IN1/2`), `GPIO 12/13` (`R_IN1/2`) via `J4.1–J4.4`. |
| Voltage observation | Driver sense → MCU | `GPIO 1` (`VIN_ADC`) via `J4.10` → `R3` (`0Ω`, hold open until `8.4 V` bench measurement) / `R4` (`DNP`). |
| HMI & buzzer | Carrier ↔ MCU | `GPIO 2/14/21/47` (`UP/DN/L/R` diagonal switches) + `GPIO 42` (`MLT-7525` passive buzzer via `SS8050` low-side switch). |

## Power domains

The finalized [`BHB_v1.0_RevB` carrier PCB](pcb/) separates `AT8236_5V` (feeding `J3` IR directly) from `ESP_5V` via a `D1 SS34` Schottky anti-backfeed diode, filtered by `2× 220µF/16V` (`C1/C2`) and `100nF` (`C3`). The passive buzzer (`MLT-7525`) is powered from `ESP_5V` through `R6` (`10Ω`) to avoid dipping the ESP32 onboard `3.3 V` LDO, which supplies only `MPU6050` (`J5`) and `OLED` (`J6`). Driver `3V3` pins (`J4.9/J4.11`) are explicitly `NC`.

## Assembly review

1. Compare the real board outlines and header spacing with the [V14 coordinate table](../mechanical/docs/CHASSIS_DESIGN_V14_EN.md) and [CAD source](../mechanical/cad/src/). Check USB access and connector removal space.
2. Measure sensor height with the battery installed. Check left and right clearances and whether the caster changes deck pitch.
3. Record the loaded rolling circumference of each wheel and the distance between tire contact centers. The 155 mm outer width is not the wheel track.
