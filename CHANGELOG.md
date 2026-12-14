# Changelog · 更新日志

Reconstructed milestones in development order. All measurements are simulated.  
按开发顺序重建，数据均为仿真记录。

| Release | English | 中文 | HTML | Evidence / 依据 |
|---|---|---|---|---|
| [Phase 1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.1.0-phase1) | Simulate wheel contact and eight optical channels before closing the loop. Straight travel, no-slip distance and dead zone passed the recorded checks. | 建立开环轮地接触与八路光学测试，记录显示直行、无滑移轮程与死区检查通过。 | [Phase1.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.1.0-phase1/Phase1.html) | [↗](tests/results.txt) |
| [Phase 2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.2.0-phase2) | Feed sensor bits into a C++ controller compiled to WebAssembly. The straight-line sweep includes initial offsets from −30 to +30 mm. | 用八路数字量驱动 C++ / WASM 闭环，直线测试覆盖初始偏移 −30 至 +30 mm。 | [Phase2.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.2.0-phase2/Phase2.html) | [↗](tests/closed.txt) |
| [Phase 3](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.3.0-phase3) | Build a relative graph, then race on observed edges. The lab trace records a 39.24 s map and a 10.07 s race. | 按相对坐标自主建图并沿已知边竞速。训练场记录为探图 39.24 秒、竞速 10.07 秒。 | [Phase3.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.3.0-phase3/Phase3.html) | [↗](tests/nav-results.txt) |
| [Phase 4](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.0-phase4) | Render the embedded assembly and optical footprints in WebGL. Junctions still brake for 240 ms, including straight passes. | 嵌入三维装配和探头光斑，直行路口仍有 240 ms 制动。 | [Phase4.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.4.0-phase4/Phase4.html) | [↗](Phase4.md) |
| [Phase 4.1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.1-phase4.1) | Rotate the course for four corners and reacquire the entry line after backing off the finish patch. | 支持四角出发、退出终点块后回线及场地边界检查。 | [Phase4.1.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.4.1-phase4.1/Phase4.1.html) | [↗](Phase4.1.md) |
| [Phase 4.2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.4.2-phase4.2) | Separate simulated mapping time from the match clock. Preserve discovered routes and export partial maps on timeout. | 分离仿真探图预算与比赛时钟，超时时保留已知路径并支持导出部分地图。 | [Phase4.2.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.4.2-phase4.2/Phase4.2.html) | [↗](Phase4.2.md) |
