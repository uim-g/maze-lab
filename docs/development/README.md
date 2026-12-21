[中文版](README_CN.md) · [Project home](../../README.md)

# Engineering record

[System architecture](../ARCHITECTURE.md) · [Version history](../../CHANGELOG.md) · [Open the simulator](https://uim-g.github.io/maze-lab/)

These notes trace design changes through public source files and archived results. The figures below are recalculations of stored simulation trials. Each section uses a different test set. The results do not measure a physical robot.

## 1. Separate motion from observation

The [open-loop bench](../phases/Phase1.md) established wheel and optical behavior before [closed-loop tracking](../phases/Phase2.md). The next step was to build a graph from observed exits. This separation makes a missed junction easier to investigate. Check the channel trace first, then the inferred exit and finally the motor response.

### First-arrival comparison

The [strategy table](../../README.md#exploration-strategies-compared) uses the [Phase 4.3 trials](../../simulator/tests/compare43.csv). Filter to `map=random` before grouping by `strategy`. Each group has 30 attempts. Count all attempts when reporting completion, then use `race_ok=1` for race times and `gap_pct=0` for a shortest route among finishes.

Hybrid and Adaptive both finished 30/30 with the same median race time of 29.92 s. Their median mapping times differed (36.3 s and 134.4 s), as did the number of shortest routes (26 and 29). A* found a shortest route on all 22 finishes, but eight attempts timed out. Comparing only successful races would hide that difference.

## 2. Reduce unnecessary braking

Phase 8 let the robot pass known straight junctions without stopping. In [84 paired trials](../../simulator/tests/race8.csv), summing `baseline_s` and `new_s` gives **3,524.62 s → 2,503.15 s**. The aggregate reduction was **28.98%**. All 84 rows report a race finish. The reduction refers to total simulated race time across these pairs.

## 3. Handle staggered sensor arrivals

A skewed approach makes the two ends of the IR array cross a junction at different times. S0.3.5 tracked the observations separately. Group the [angle sweep](../../simulator/sprint/S0.3.5/angle.csv) by `version` and count `ok=true`. S0.3.4 passed **1,379/1,458** cases and S0.3.5 passed **1,457/1,458**.

To inspect the remaining S0.3.5 failure, select 20° yaw, R exit, 24 mm tape, −6 mm offset and 0.30 m/s in the [historical build](https://github.com/uim-g/maze-lab/releases/tag/v0.3.5-s0.3.5). The recorded classifier added a forward exit. This test varied geometry, leaving independent electronic delays untested.

## 4. Keep failure cases visible

In the [S1.0 mixed-fault log](../../simulator/sprint/S1.0/mix.csv), **27 of 50** rows have a successful `repeatRace`. Twelve have no repeated race result and eleven contain a failure state. A blank result cannot count as a finish. Inspect the mapping and race columns separately before attributing failure to a turn.

## 5. Vary the starting frame

The [S1.1 start suite](../../simulator/sprint/S1.1/starts.csv) contains eight start configurations and four distinct finish entrances. **96/96** rows show both mapping and racing complete. This checks orientation handling under the recorded conditions. It does not supersede the separate fault tests.

## 6. Connect the CAD and simulator

The [V14 3MF verification summary](../../hardware/mechanical/cad/README.md#verification-summary) covers the two printable decks and the 18-group [V14 assembly](../../hardware/mechanical/cad/03_Assembly_V14.3mf) (`428,688` triangles). Note that the frozen browser simulator (`simulator/render/mesh.bin` and `parts.json`) retains the earlier 13-part V1 chassis payload (`72 × 54 mm` placeholder carrier), whereas `hardware/mechanical/cad/` tracks the finalized V14 mechanical design (`80 × 76 mm` `BHB_v1.0_RevB` carrier). To verify that the render extractor parses the V14 assembly cleanly without overwriting tracked files, run these commands from the repository root with Python 3 and NumPy:

~~~sh
work=$(mktemp -d)
cp simulator/render/extract.py "$work/"
python3 "$work/extract.py" hardware/mechanical/cad/03_Assembly_V14.3mf
python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); assert d["totalTris"]==428688 and len(d["parts"])==18' "$work/parts.json"
~~~

Successful extraction confirms valid 3MF mesh hierarchy and materials. Wheel slip, board fit and sensor latency remain to be [measured independently](../ARCHITECTURE.md).
