[English](README.md) · [项目首页](../../README_CN.md)

# 工程开发记录

[系统架构](../ARCHITECTURE_CN.md) · [版本历史](../../CHANGELOG.md) · [打开仿真器](https://uim-g.github.io/maze-lab/)

本记录依据公开源码和存档结果梳理设计变化。以下数字由留存的仿真试次重新统计。各节使用不同测试集，不能直接横向排名，也不能作为实车成绩。

## 1. 分开验证运动和观测

先用[开环台架](../phases/Phase1.md)检查车轮与光学响应，再接入[闭环循迹](../phases/Phase2.md)，之后根据观测出口建立地图。这样排查漏检时，可以先看通道记录，再检查出口判断，最后核对电机响应。

### 首次到达对照实验

[策略表](../../README_CN.md#七种探索策略对比)采用 [Phase 4.3 试验记录](../../simulator/tests/compare43.csv)。先筛选 `map=random`，再按 `strategy` 分组，每组有 30 次尝试。完赛率的分母取全部尝试，竞速用时只统计 `race_ok=1` 的记录，再在完赛记录中按 `gap_pct=0` 统计最短路线。

混合探索与自适应混合均为 30/30 完赛，竞速用时中位数同为 29.92 秒。两者探图用时中位数分别为 36.3 秒与 134.4 秒，找到最短路线的次数分别为 26 与 29。A* 的 22 次完赛都找到了最短路线，另有 8 次超时。只比较成功记录的竞速用时会忽略这项差异。

## 2. 减少不必要的制动

Phase 8 让小车在已知直行路口连续通过。对 [84 组配对记录](../../simulator/tests/race8.csv)的 `baseline_s` 与 `new_s` 分别求和，结果为 **3,524.62 秒 → 2,503.15 秒**，累计竞速耗时下降 **28.98%**。84 行均记录竞速到达。该比例针对这批配对仿真的总耗时。

## 3. 处理探头先后触线

斜入路口时，红外阵列两端会先后触线。S0.3.5 分开跟踪两端观测。将[角度扫描记录](../../simulator/sprint/S0.3.5/angle.csv)按 `version` 分组，统计 `ok=true`。S0.3.4 通过 **1,379/1,458** 例，S0.3.5 通过 **1,457/1,458** 例。

在[当时的版本](https://github.com/uim-g/maze-lab/releases/tag/v0.3.5-s0.3.5)中设置偏航 20°、R 出口、线宽 24 mm、横移 −6 mm、速度 0.30 m/s，可检查剩余失败案例。记录中多判了前方出口。这项测试改变了几何入射条件，未覆盖各通道独立电子延迟。

## 4. 保留失败案例

[S1.0 混合故障记录](../../simulator/sprint/S1.0/mix.csv)中，**50 条仅 27 条**的 `repeatRace` 为竞速到达。另有 12 条该列为空，11 条记录了失败状态。空值不能算作完赛。判断弯道是否导致失败前，要先分开查看探图和竞速结果。

## 5. 改变出发参考系

[S1.1 出发测试](../../simulator/sprint/S1.1/starts.csv)包含八种出发配置和四个不同终点入口。**96/96** 条均完成探图和竞速。结果说明记录条件下的方向处理通过检查，不能代替单独的故障测试。

## 6. 核对 CAD 与仿真模型

[V14 3MF 回读与核验结果](../../hardware/mechanical/cad/README_CN.md)覆盖两块独立打印板件与 18 组 [V14 彩色总装](../../hardware/mechanical/cad/03_Assembly_V14.3mf)（`428,688` 个三角面）。注意当前浏览器仿真器内嵌的渲染载荷（`simulator/render/mesh.bin` 与 `parts.json`）仍保留早期 13 组 V1 底盘外形（`72 × 54 mm` 占位板），而 `hardware/mechanical/cad/` 已升级至适配 `80 × 76 mm` `BHB_v1.0_RevB` 载板的 V14 定版模型。在仓库根目录使用 Python 3 和 NumPy 执行下列命令，可在临时目录验证 V14 总装模型的网格与分组提取，避免覆盖仓库文件：

~~~sh
work=$(mktemp -d)
cp simulator/render/extract.py "$work/"
python3 "$work/extract.py" hardware/mechanical/cad/03_Assembly_V14.3mf
python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); assert d["totalTris"]==428688 and len(d["parts"])==18' "$work/parts.json"
~~~

提取与断言通过可确认 3MF 层级与材质数据完整。轮胎打滑、板卡装配与探头延迟仍需[独立测量](../ARCHITECTURE_CN.md)。
