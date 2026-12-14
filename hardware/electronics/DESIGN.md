[中文版](DESIGN_CN.md) · [Project home](../../README.md)

# Mechanical and electrical design

[Parts list](../BOM.md) · [Interactive assembly](https://uim-g.github.io/maze-lab/cad/) · [System architecture](../../docs/ARCHITECTURE.md)

![Two-deck differential drive with illustrative cables](../../docs/images/Chassis_CAD.png)

## Mechanical layout

Two independently driven wheels and a caster form the three contact points. The lower deck locates the drive assembly and front sensor. The battery hangs below the upper deck. The upper deck carries the driver and logic carrier. In the viewer, hide the upper layer to inspect the sensor and battery, then switch to the side view to inspect clearances.

The [geometry report](../mechanical/cad/output/verification_report.json) gives an overall envelope of **155 × 175 × 69.27 mm**. It records a 9.55 mm vertical gap between the battery and lower deck including bosses, and 35.65 mm of separation along the model Y axis between driver and carrier. These are nominal model distances. Plugs and cable bends may occupy some of that space.

## Logical interfaces

The table identifies signal direction and purpose. Pin numbers, connector orientation and voltage compatibility require verification against the actual boards. This page is not a wiring diagram.

| Signal | Direction | Interpretation and check |
|---|---|---|
| D1–D8 | IR array → MCU | Eight parallel bits. Cover one channel at a time and record the order. The simulator uses left to right with black = 1. |
| Left A/B, right A/B | Encoders → MCU | Quadrature feedback. Record direction and counts over several full revolutions per wheel. |
| SDA, SCL | MCU ↔ IMU | I²C. Record stationary bias and the sign of a known rotation. |
| Left and right input pairs | MCU → driver | Independent PWM and direction commands. Check that command, wheel and feedback labels refer to the same side. |
| Voltage observation | Driver sense output → MCU | Proposed analog reading. Record the conversion scale and compare with an independent measurement. |

## Power domains

The reference layout separates the 2S motor supply, the regulated supply for the controller board and IR module, and the low-voltage logic and IMU domain. Module supply voltage does not establish the level of a digital output. Record the board revision, rail readings under load, signal levels and connector orientation before finalizing the carrier.

## Assembly review

1. Compare the real board outlines and header spacing with the [mounting datums](../mechanical/cad/core/layout.py). Check USB access and connector removal space.
2. Measure sensor height with the battery installed. Check left and right clearances and whether the caster changes deck pitch.
3. Record the loaded rolling circumference of each wheel and the distance between tire contact centers. The 155 mm outer width is not the wheel track.
