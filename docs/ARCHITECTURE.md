[中文版](ARCHITECTURE_CN.md) · [Project home](../README.md)

# System architecture

[Simulator](../simulator/) · [Hardware interfaces](../hardware/electronics/DESIGN.md) · [Physical firmware status](../firmware/) · [Development record](development/README.md)

The browser runs the closed loop today. The hardware path below is a proposed integration boundary. The repository contains no flashable ESP32-S3 release or measured vehicle performance.

~~~mermaid
flowchart LR
    A[Course geometry] --> B[Optical sampling]
    P[Vehicle dynamics] --> B
    P --> C[Encoder and gyro model]
    B --> D[Sensor feedback]
    C --> D
    D --> E[Navigation and learned graph]
    E --> F[WASM drive controller]
    D --> F
    F -->|PWM| P
    P --> G[Rendering and diagnostics]
    E --> G
~~~

## One control cycle

| Simulation interval | Owner | Responsibility |
|---|---|---|
| 1 ms | [Plant](../simulator/physics/plant.js) | Integrate drive response, traction, wheel rotation, pose and electrical load. |
| 2 ms | [Optics](../simulator/physics/plant.js) and [sensor bridge](../simulator/firmware/bridge.js) | Sample eight optical channels and update gyro readings. Encoder counts derive from wheel rotation. |
| 5 ms | [Navigation](../simulator/navigation/nav.js), [graph](../simulator/navigation/graph.js) and [drive](../simulator/navigation/drive.cpp) | Interpret observations, choose motion and compute left and right commands. |

These are simulation intervals. Browser frame rate and playback speed can vary. The links show base modules. [Sprint builds](../simulator/sprint/) modify them during [packaging](../simulator/rebuild.sh). Use the generated HTML to inspect the exact shipped revision.

## What the controller can observe

The sampler evaluates the floor under the sensor array. Navigation receives channel bits and motion feedback. It builds a relative graph from observations and can reuse that graph for racing. Unseen exits remain unknown. The renderer can show the complete floor and true pose, but those values are excluded from the controller interface.

Wheel rotation can continue during slip. Compare encoder distance against an independent reference before changing the navigation code. A plausible encoder trace alone cannot establish ground travel.

## From simulation to bench measurements

| Model assumption | Measure independently | Record |
|---|---|---|
| 65 mm nominal wheel diameter | Measure rolling distance over multiple loaded revolutions | Left and right mm/rev |
| 1,040 counts per revolution | Compare count deltas with marked wheel revolutions | Counts/rev and decoding mode |
| 129 mm model track | Compare wheel contact spacing with observed turn angle | Physical spacing and fitted effective track separately |
| Gyro and line sensor response | Measure stationary drift and move a line across each channel | Bias in °/s, channel order and latency in ms |

For each wheel, distance equals count change × measured circumference ÷ counts per turn. Check [drive constants](../simulator/navigation/drive.cpp) as well as the physics settings when testing a calibration. A simulated parameter change does not automatically update compiled constants.

For paired trials, retain the software revision, setup, monotonic timestamp, state, raw IR bits, count deltas, target and observed RPM, PWM, yaw rate and voltage. Align runs at a shared event and examine the earliest divergence. The [telemetry tools](../simulator/sprint/S0.3/telemetry/) are interface prototypes. Hardware timing and transport remain unvalidated.
