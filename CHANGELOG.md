# Changelog · 更新日志

Reconstructed milestones in development order. All measurements are simulated.  
按开发顺序重建，数据均为仿真记录。

| Release | English | 中文 | HTML | Evidence / 依据 |
|---|---|---|---|---|
| [Phase 1](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.1.0-phase1) | Simulate wheel contact and eight optical channels before closing the loop. Straight travel, no-slip distance and dead zone passed the recorded checks. | 建立开环轮地接触与八路光学测试，记录显示直行、无滑移轮程与死区检查通过。 | [Phase1.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.1.0-phase1/Phase1.html) | [↗](tests/results.txt) |
| [Phase 2](https://github.com/uim-g/maze-lab-simulator/releases/tag/v0.2.0-phase2) | Feed sensor bits into a C++ controller compiled to WebAssembly. The straight-line sweep includes initial offsets from −30 to +30 mm. | 用八路数字量驱动 C++ / WASM 闭环，直线测试覆盖初始偏移 −30 至 +30 mm。 | [Phase2.html](https://github.com/uim-g/maze-lab-simulator/releases/download/v0.2.0-phase2/Phase2.html) | [↗](tests/closed.txt) |
