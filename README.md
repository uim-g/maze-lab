**[Run Maze Lab online](https://uim-g.github.io/maze-lab/)** · **[Download V17 viewer](hardware/mechanical/cad/V17_Viewer.html)** · [中文版 README](./README_CN.md)

# Maze Lab

> Maze Lab is an independent student project by Bugs Help Bugs. It is not an official project of the University of Nottingham or IEEE. Neither institution endorses or sponsors this simulator.

IEEE Maze Competition Season 4 · Bugs Help Bugs

A line-maze robotics project. Start with the [simulator](simulator/) or check [robot firmware status](firmware/).

## Chassis and 3D assembly

[![Rear view of the two-deck chassis with drive wheels, driver and controller](docs/images/Chassis_CAD.png)](hardware/mechanical/cad/V17_Viewer.html)

Download the HTML file and open it in a browser to inspect V17 and the J4 harness offline.

[Offline HTML](hardware/mechanical/cad/V17_Viewer.html) · [Bottom deck 3MF](hardware/mechanical/cad/01_Bottom_V17.3mf) · [Top deck 3MF](hardware/mechanical/cad/02_Top_V17.3mf) · [Assembly 3MF](hardware/mechanical/cad/03_Assembly_V17.3mf) · [17 part files](hardware/mechanical/cad/parts/) · [V17 CAD guide](hardware/mechanical/cad/README.md) · [V14 design & changelog](hardware/mechanical/docs/CHASSIS_DESIGN_V14.md)

The V17 3MF assembly includes 19 colored groups (printable PETG decks, finalized `BHB_v1.0_RevB` carrier PCB, OLED, battery tray with retention strap, and indicative cable routes). Open the viewer, drag to orbit, scroll to zoom, and use the explosion slider or visibility toggles to inspect clearances. **Only `01_Bottom_V17.3mf` and `02_Top_V17.3mf` are intended for slicing.**

### Hardware overview

| Subsystem | Selected Component / Target Spec | Notes |
| :--- | :--- | :--- |
| **Chassis & Envelope (V17)** | Custom double-deck Black PETG (`100 × 175 × 3 mm`, `R7`, `4× M3×35 mm` nylon standoffs + eight integral `8 mm` bosses) | Bare deck `100 × 175 mm`; modeled envelope with indicative cables **`155 × 184.68 × 94.08 mm`** (rule limit `230 × 230 × 100 mm`); 8-hole flared IR shroud & bottom battery swap window |
| **Controller & Carrier PCB** | **YD-ESP32-S3-N16R8** (44-pin Dual USB-C) on finalized **`BHB_v1.0_RevB`** 2-layer PCB (`80.0 × 76.0 mm`, 28 parts) | `25.40 mm` socketed headers, dual-layer antenna keepout, `0.96"` I²C OLED, 6 diagonal buttons & `MLT-7525` buzzer (`GPIO 42`) |
| **Line Sensor** | **Yahboom `YB-MUX04-2.0`** 8-ch digital IR array (`11.1 mm` pitch, `79.95 mm` ahead of axle) | 8-ch parallel digital GPIO + onboard one-button `KEY` calibration |
| **Drive & Encoders** | **2× XTARK MC310** (`7.4 V`, `450 RPM`, `1:20`, 13-line Hall) + `65 × 26 mm` rubber tires | `129 mm` wheel track; `1040 counts/rev` (`~0.20 mm/count`), XTARK `2 mm` steel U-bracket |
| **Motor Driver** | **XTARK AT8236 (`TK-MD320A V2.0`)** dual-channel driver | Onboard `5V/5A` + `3.3V` regulators, native `3.3V` encoder ports, master switch & `VIN` sense |
| **IMU & Power** | **GY-521 MPU6050** (I²C `0x68`) + **2S EVE 18650** (`3500 mAh 3C`, underslung quick-swap) | Front **Zave `CY-12A`** ball caster for three-point contact; all physical specs await bench calibration |

For offline use, open the HTML link above, choose **Download raw file** on GitHub and double-click the saved file in a recent WebGL 2 browser. The model and rendering libraries are embedded. Geometry checks passed. Physical fit and printing tolerances still need testing.

### Carrier PCB (`BHB_v1.0_RevB` — Final Tapeout)

| Top Render (`top.png`) | Bottom Render (`bottom.png`) |
| :---: | :---: |
| ![Top Render](hardware/electronics/pcb/top.png) | ![Bottom Render](hardware/electronics/pcb/bottom.png) |

[PCB folder & checklist](hardware/electronics/pcb/) · [EasyEDA Pro project](hardware/electronics/pcb/BHB_v1.0_RevB.epro2) · [Final Gerber ZIP](hardware/electronics/pcb/Gerber_BHB_v1.0_RevB_FINAL.zip) · [28-part schematic](hardware/electronics/pcb/SCH_P1.png) · [High-res renders & PDF](hardware/electronics/pcb/renders/) · [Hardware release `pcb-v1.0-revb`](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb)

- **`80.0 × 76.0 mm` (`R2`), 2-layer FR-4 (`1.6 mm`, `1 oz`)**, `72.0 × 68.0 mm` M3 mounting pattern, **28 parts / 141 pads / 34 nets / 237 tracks / 28 vias (`22 GND` stitching + `6 signal`) / 115 teardrops / 0 native DRC errors**.
- **Power & Protection**: `D1 SS34` anti-backfeed diode, `2× 220µF/16V` bulk + `3× 100nF` decoupling; `J4.9/J4.11` (`3V3`) left `NC`; `R1/R2/R4` `DNP`; `R3` (`0Ω`) held open until `J4.10` is bench-verified at `8.4 V`.
- **HMI & Audio**: `0.96"` I²C OLED (`J6`), 6 diagonal-wired tactile switches (`UP/DN/L/R` + IR `KEY/RST`), and `MLT-7525` passive buzzer (`GPIO 42`, `SS8050` + `1N4148W` + `R5 470Ω` + `R6 10Ω` + `R7 47kΩ` powered from `ESP_5V`).

## Engineering guides

| Guide | What you can check |
|---|---|
| [Bill of materials](hardware/BOM.md) | Quantities for one robot, part variants and substitution checks |
| [Hardware design](hardware/electronics/DESIGN.md) | Deck layout, signal directions, power domains and clearances |
| [V17 engineering notes](hardware/mechanical/cad/DESIGN_V17.md) | Current mounting dimensions, print orientation, clearances and harness checks. |
| [Chassis V14 design & changelog](hardware/mechanical/docs/CHASSIS_DESIGN_V14.md) | Full V14 coordinate/hole table, IR shading shroud, battery tray & [V1–V17 changelog](hardware/mechanical/docs/CHASSIS_CHANGELOG.md) |
| [Reference dimension drawings](hardware/reference/specs/) | Manufacturer mechanical dimension specs (`01`–`07`) used for CAD modeling |
| [System architecture](docs/ARCHITECTURE.md) | Sensor and control timing, data flow and calibration measurements |
| [Engineering record](docs/development/README.md) | Paired tests, failure cases and reproducible CAD comparisons |

## Run offline

[Download MazeLab-Apple-Dark.html](https://github.com/uim-g/maze-lab/releases/download/v1.1.0-s1.1-appearance/MazeLab-Apple-Dark.html) and double-click the saved file in a WebGL 2 browser. The controller, Three.js, assembly and logos are embedded. No server or package installation is required.

Choose Loop course, press Run, then select Race saved route on the same map. To compare strategies, keep the maze and fault seeds fixed. Export a trace before changing maps. Use replay to inspect a junction and branch from an earlier state.

## Illustrated guide

[First run](#start) · [Cameras](#view) · [Navigation](#map) · [Replay](#trace) · [Tuning](#pid) · [Faults and exports](#lab) · [Calibration](#tests) · [Batch tests](#batch) · [Physics](#physics)

<a name="start"></a>

### 1. Map the loop course and race

![The main screen with course controls above the robot and navigation on the right](docs/ui/en/overview.png)

1. Choose **Engineering → Loop course**. Keep **Hybrid** and **First arrival** in the right panel. Leave faults off. For a random maze, record the corner, heading arrow and seed so you can repeat the layout.
2. Press **Run**. Pause to inspect a junction or advance **+10 ms**. Use 0.1× to slow down or 10× to finish sooner on screen. This changes playback pace, leaving the speed limits in m/s alone.
3. Wait for **Mapping complete** and a green route. Export the mapping run first. Select **Sprint arcs → Race saved route**. The robot returns to the start and runs automatically. Check **Race complete** and read the final timeline time.
4. Repeat with **Baseline** on the same course. **New map run** restarts exploration. **Reset** clears this run’s log but retains completed maps for the current page. Reloading clears that cache.

Use **Hide panel** to widen the view on desktop. The appearance menu follows the system or fixes light or dark mode. The language button switches the live interface. On narrow screens, scroll below the simulation for the controller.

<a name="view"></a>

### 2. Read the track and the eight sensors

![Arena view at 3.328 seconds with the two middle IR channels active](docs/ui/en/arena.png)

- **1 Orbit / 2 Top / 6 Arena** show geometry and route shape. **3 Chase / 4 Front / 5 Sensors** help locate a missed turn. **7 Close / 8 Exploded** show the assembly. Press 1–8 or click the tabs. Drag and zoom in Orbit, Close or Exploded.
- The corner readout gives simulation time, state and speed in mm/s. **Trail** follows the axle. Compare **Odometry** with the trail to spot drift. **Wheel vectors** show wheel motion. Toggle quality, IR spots and cables for clarity. Fullscreen adds its own run control.
- Read IR1–IR8 from left to right. A digital **1** means black. The percentage is current tape coverage. The spots reflect delayed readings. Here channels 4 and 5 see tape. If all eight go low, check the preceding frames for the side where the line disappeared. A wide black reading can also be a junction.

<a name="map"></a>

### 3. Choose a route and interpret the map

![Controller and learned graph](docs/ui/en/route.png) ![Route estimates and time-stamped decisions](docs/ui/en/compare.png)

- **Strategy** controls exploration. Start with Hybrid. Compare Flood Fill, A* Frontier, Adaptive, Nearest frontier, DFS and Left hand on the same seeds. **First arrival** stops at the first finish. **Smart stop** and **Explore all** can continue exploring. Changing strategy or stop policy resets the run.
- The graph uses the starting heading as its reference. Orange stubs are unexplored exits. Green is the best known route. Several goal nodes can lead to one patch. The center-side label is relative to the initial heading. Read the event list for the time and location of each decision.
- **Legacy time / Fitted time / Distance / Turn penalty** change how known routes are scored on the next start. **Cornering** changes how a route is driven. Compare Baseline, Approach only, Linked turns and Sprint arcs separately.

![Completed race and the last two seconds of wheel speed](docs/ui/en/race.png)

Here the route panel estimates **4.79 s** for 1.4 m and one turn using baseline speeds. The race timeline ends at **5.015 s**. Use the measured time for comparisons. Unexplored exits mean a shorter route may still exist.

#### Exploration strategies compared

All seven strategies govern **unknown-maze exploration** only; once a goal is confirmed, racing always runs Dijkstra over the observed graph (state = junction + incoming heading). Simulated benchmark below uses **30 random layouts** under a first-arrival stop (`480 s` mapping budget, `0.25 m/s` explore / `0.55 m/s` sprint, see [`simulator/tests/compare43.csv`](simulator/tests/compare43.csv)):

| Strategy | Decision Rule (Plain Summary) | Loop-Safe | 30-Map Simulated Result | Recommended Use |
| :--- | :--- | :---: | :--- | :--- |
| **Left hand (LSRB)** | Always pick Left → Straight → Right → Back | No | Baseline reference | Simple acyclic maps / fallback |
| **DFS** | Follow an untried branch to the end, then backtrack | Yes | Baseline reference | Basic graph-traversal check |
| **Nearest frontier** | Go to the closest unexplored junction from current pose | Yes | Minimal backtracking, ignores center | Full-coverage sweeping |
| **Hybrid** *(default)* | Nearest frontier + attraction toward central goal region | Yes | **30/30 finished, `36.3 s` median map, 26/30 shortest** | **Default match baseline** (fast & reliable) |
| **Flood Fill** | Optimistic grid distance from central entrances; recomputes on blocks | Yes | Goal-directed classic reference | Standard maze benchmark |
| **A* Frontier** | Minimize `start → exit` known cost + optimistic remaining distance | Yes | 22/30 finished (`8` timeouts), **22/22 shortest** | Shortest-distance focus without tight budget |
| **Adaptive** | Shifts from route-quality focus to nearby exits as budget tightens | Yes | **30/30 finished, `134.4 s` median map, 29/30 shortest** | When extra mapping time is available |

Both **Hybrid** and **Adaptive** achieved the same median sprint time (`29.92 s`) on the 30-map set, so **Hybrid** remains the default for the shared 30-minute match clock.

<a name="trace"></a>

### 4. Replay a decision and try another setting

![Timeline and wheel speed during straight travel](docs/ui/en/trace.png)

1. Drag the timeline, click the plot or use **Jump to event**. The two times are cursor position and total duration. **Replay** plays the recording. **+1 ms** advances one physics step. **Next control tick** advances to the next 200 Hz controller update.
2. Choose a 0.5, 2, 10 or 60 second window. Hover for values. Compare target and actual RPM, then check IR and tracking PID at the same time. PWM and encoder counts help diagnose drive response. IMU, power and position show heading, electrical load and displacement.
3. Preview locks some controls. Use **Branch here** before changing PID, run the alternative, then **Restore parent** to return. To leave preview without branching, select **Go to end**.

<a name="pid"></a>

### 5. Tune the controller and check sensor feedback

![Live tracking and wheel speed controls](docs/ui/en/tune.png)

- **Target** sets the nominal speed and **Race limit** caps racing speed. Tracking Kp reacts to current line error, Ki accumulates persistent error and Kd responds to changes. Wheel speed Kp and Ki act on RPM error. Bias is expressed in degrees per second.
- Save a baseline. Change one gain at a time and replay the same bend. If RPM tracks well but the robot oscillates across the line, inspect tracking error before raising speed. Use the tuning reset to undo gain changes.

![Controller feedback above the independent chassis readings during preview](docs/ui/en/feedback.png)

Read paired values left/right. Compare target RPM, feedback RPM, motor duty cycle and encoder counts. Angular rate measures turning speed. Fused heading is an angle. P, I and D show the correction components.

In **Sensors & chassis**, disabling IR, encoder or gyro zeros that controller input. The display still shows the observations. The physical state below is for inspection only. Compare wheel slip, position, voltage and current when diagnosing drift. Positive start offset moves left. Return to the end of the trace to unlock controls.

<a name="lab"></a>

### 6. Set time limits, save evidence and reproduce faults

![Match settings, file controls and the expanded fault scheduler](docs/ui/en/tools.png)

- **Match settings** uses simulated minutes for the mapping budget. Zero removes that limit. In **Competition**, the 30-minute clock starts on first run and continues during pauses. When enabled, **End & save** ends mapping early. Check that a route was saved before racing.
- Use **Analysis ZIP** to share a run. Under **Lab tools**, use **Save run / Load run** for replay, **Export CSV** for waveforms, **Events JSON** for decisions and **Map JSON** for the learned graph. Export before resetting or starting a race.
- **Random faults** offers 11 types spanning optical readings, sensor mounting, drive, grip, encoders, gyro, voltage and lighting. The screenshot shows selected types with injection still **off**. Enable it, pick types, set duration, severity and fault seed, then **Apply & reset**. Six events/minute means one every ten simulated seconds on average across all selected types.
- For a repeatable incident, turn random injection off. Under **Advanced**, choose IR stuck white, D4, start 1 s and duration 0.5 s. Click **Add**, then **Apply & reset**. Compare IR4 at 1–1.5 s with a clean run. **Clear & reset** removes the experiment.

<a name="tests"></a>

### 7. Test gaps, calibration and angled junctions

![Stress presets, calibration estimates and the eight-channel junction timing chart](docs/ui/en/tests.png)

- **Quick start** summarizes the run sequence. In **Stress test**, start with Standard course, then change one tape gap, junction gap, side load or yaw torque. Hold the maze seed fixed and compare recovery time.
- **Auto calibration** uses fast and slow samples collected during mapping to estimate wheel diameter difference and gyro bias. Export the run before **Calibrate and race**. Estimates persist until changed or restored. A dash means an estimate is unavailable.
- **Oblique junction test** runs independently with default controls. Set yaw, exits, tape width, lateral offset and speed. Positive yaw points left. F/L/R mean forward/left/right. Blue cells mean black tape. At 15° and 0.25 m/s, IR8 trips at 70 ms and IR1 at 150 ms. Despite the 80 ms gap, the test recognizes LR and verifies the exit. Try 0° for comparison.

<a name="batch"></a>

### 8. Compare strategies and validate PID

![Seven strategies tested twice each, starting at seed 31](docs/ui/en/batch.png)

1. Open **Lab tools → Benchmarks & tuning**. Choose a single strategy, strategy comparison or PID tuning. Set course type, first seed, cases per group and timeout. Decide whether to perturb the setup and race after mapping. The worker uses applied physics and faults.
2. Click **Start batch**. In the example, 7 × 2 gives 14 trials. The progress count shows finished trials. Read **Success** separately, then compare mean mapping time and cost within the same setup. Two cases per group only demonstrate the workflow.
3. Filter **Failures only**, select a trial and **Load trial → Run**. For a race failure, finish mapping first and then race. Download **Batch ZIP** to keep results. PID tuning tests six configurations and checks the candidate against the baseline on new seeds before you apply it.

<a name="physics"></a>

### 9. Change the physical model

![Physical parameters and reset controls at the bottom of the page](docs/ui/en/physics.png)

- **Geometry and drive** cover mass, yaw inertia, track width, wheel radius, motor response and dead zone. Mass and inertia are independent. Wheel diameter difference is left minus right. Its calibration field is separate. Zero compensation leaves the mismatch in place.
- **Power and contact** cover battery voltage, resistance, capacity, friction and rolling resistance. **Optics** cover sensor position, height, thresholds, noise, reflectance, delay and line width. ◆ marks design or CAD-derived values. Other values can be estimates or test settings.
- Export first. Change one value, check the unit, apply and reset, then repeat the same seed. Restore defaults before the next experiment. Validate model assumptions on hardware before using these settings on a real robot.

## How it works

- Physics integrates wheel motion and traction every 1 ms. Eight optical channels sample the course. The C++ controller runs as WebAssembly and follows sensor feedback without access to the true map.
- Compare seven exploration algorithms and inject eleven fault types. Check the sensor traces and wheel speeds alongside the 3D assembly before attributing a failed run to the planner.
- Switch between English and Chinese or follow system appearance with Apple-style light and dark themes. Simulation results need validation on the physical robot.

## Build from source

From the repository root with modern Node.js and a POSIX shell, run the following command. It reuses the checked-in WASM and mesh, generates intermediate pages, verifies the Appearance build and compares it with the tracked copy in `simulator/`.

~~~sh
sh simulator/rebuild.sh
~~~

## Repository

| Path | Contents |
|---|---|
| [hardware/electronics/pcb/](hardware/electronics/pcb/) | Finalized `BHB_v1.0_RevB` carrier PCB (`.epro2`, Gerber ZIP, schematic & high-res renders) |
| [hardware/mechanical/cad/](hardware/mechanical/cad/) | V17 printable bottom/top 3MF decks, 19-group colored assembly & offline viewer |
| [hardware/mechanical/docs/](hardware/mechanical/docs/) | V14 chassis design spec, V1–V17 changelog & review diagrams |
| [hardware/reference/specs/](hardware/reference/specs/) | Component dimension drawings (`01`–`07`) |
| [simulator/](simulator/) | Simulation source, build scripts and [offline app](simulator/MazeLab-Apple-Dark.html) |
| [simulator/firmware/](simulator/firmware/) | C++ and WASM controller for the browser |
| [simulator/sprint/](simulator/sprint/) | Racing experiments, performance records and current UI |
| [simulator/tests/](simulator/tests/) | Regression tests and results |
| [firmware/](firmware/) | Reserved for robot firmware. No flashable build yet. |
| [docs/phases/](docs/phases/) · [docs/ui/](docs/ui/) | Phase notes and localized screenshots |

Team code uses the [MIT license](LICENSE). [Three.js](simulator/render/LICENSE) retains its own notice. Logos and third-party assets remain with their owners.

## Release history

Phases cover the bench through offline racing. Sprints cover speed, robustness, routing and appearance. This timeline was reconstructed from preserved files. Commit dates record publication work. See the [changelog](CHANGELOG.md) for evidence and assets.

[Phase 1](https://github.com/uim-g/maze-lab/releases/tag/v0.1.0-phase1) · [Phase 2](https://github.com/uim-g/maze-lab/releases/tag/v0.2.0-phase2) · [Phase 3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.0-phase3) · [Phase 4](https://github.com/uim-g/maze-lab/releases/tag/v0.4.0-phase4) · [Phase 4.1](https://github.com/uim-g/maze-lab/releases/tag/v0.4.1-phase4.1) · [Phase 4.2](https://github.com/uim-g/maze-lab/releases/tag/v0.4.2-phase4.2) · [Phase 4.3](https://github.com/uim-g/maze-lab/releases/tag/v0.4.3-phase4.3) · [Phase 5](https://github.com/uim-g/maze-lab/releases/tag/v0.5.0-phase5) · [Phase 6](https://github.com/uim-g/maze-lab/releases/tag/v0.6.0-phase6) · [Phase 6.1](https://github.com/uim-g/maze-lab/releases/tag/v0.6.1-phase6.1) · [Phase 7](https://github.com/uim-g/maze-lab/releases/tag/v0.7.0-phase7) · [Phase 8](https://github.com/uim-g/maze-lab/releases/tag/v0.8.0-phase8) · [Phase 9](https://github.com/uim-g/maze-lab/releases/tag/v0.9.0-phase9) · [S0.1](https://github.com/uim-g/maze-lab/releases/tag/v0.1.0-s0.1) · [S0.2](https://github.com/uim-g/maze-lab/releases/tag/v0.2.0-s0.2) · [S0.3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.0-s0.3) · [S0.3.1](https://github.com/uim-g/maze-lab/releases/tag/v0.3.1-s0.3.1) · [S0.3.2](https://github.com/uim-g/maze-lab/releases/tag/v0.3.2-s0.3.2) · [S0.3.3](https://github.com/uim-g/maze-lab/releases/tag/v0.3.3-s0.3.3) · [S0.3.4](https://github.com/uim-g/maze-lab/releases/tag/v0.3.4-s0.3.4) · [S0.3.5](https://github.com/uim-g/maze-lab/releases/tag/v0.3.5-s0.3.5) · [S0.3.6](https://github.com/uim-g/maze-lab/releases/tag/v0.3.6-s0.3.6) · [S0.3.7](https://github.com/uim-g/maze-lab/releases/tag/v0.3.7-s0.3.7) · [S0.3.8](https://github.com/uim-g/maze-lab/releases/tag/v0.3.8-s0.3.8) · [S0.3.9](https://github.com/uim-g/maze-lab/releases/tag/v0.3.9-s0.3.9) · [S0.4.0](https://github.com/uim-g/maze-lab/releases/tag/v0.4.0-s0.4.0) · [S0.4.1](https://github.com/uim-g/maze-lab/releases/tag/v0.4.1-s0.4.1) · [S1.0](https://github.com/uim-g/maze-lab/releases/tag/v1.0.0-s1.0) · [S1.1](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1) · [S1.1-Apple](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1-apple) · [S1.1-Appearance](https://github.com/uim-g/maze-lab/releases/tag/v1.1.0-s1.1-appearance)

**Hardware milestones:** [PCB S01](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.1-s01) · [PCB S02](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.2-s02) · [PCB L06](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.5-l06) · [PCB R06](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.6-r06) · [PCB R09](https://github.com/uim-g/maze-lab/releases/tag/pcb-v0.9-r09) · **[PCB v1.0 Rev B](https://github.com/uim-g/maze-lab/releases/tag/pcb-v1.0-revb)** · **[Chassis V14](https://github.com/uim-g/maze-lab/releases/tag/cad-v14)** · **[Chassis V17](https://github.com/uim-g/maze-lab/tree/cad-v17/hardware/mechanical/cad)**
