# Maze Lab · 3MF assembly / 整车装配

[Open viewer · 在线查看](https://uim-g.github.io/maze-lab/cad/) · [Offline HTML · 离线查看器](robot_3mf_viewer.html) · [Assembly · 总装](output/maze_robot_assembly.3mf) · [Parts · 零件](output/parts/) · [Report · 检查报告](output/verification_report.json)

[![Two-deck robot chassis · 双层机器人底盘](../../../docs/images/Chassis_CAD.png)](https://uim-g.github.io/maze-lab/cad/)

The assembly measures **155 × 175 × 69.27 mm**. Thirteen part designs appear as 15 groups because the motors and wheels are paired. The 3MF contains 324,580 instanced triangles. The illustration includes suggested cable routing. The assembly omits cables.

总装外形为 **155 × 175 × 69.27 mm**。电机和车轮左右成对，13 类零件在查看器中分为 15 组，实例化后共 324,580 个三角面。展示图中的布线仅作示意，总装不含线缆。

## Inspect / 查看

Download the HTML using GitHub’s **Download raw file** button. Open it locally in a modern WebGL 2 browser. Expand the control panel on small screens. Drag to orbit and scroll to zoom. No network or local server is required.

在 GitHub 点击 **Download raw file** 下载 HTML，用支持 WebGL 2 的新版浏览器双击打开。小屏幕先展开控制面板。拖动旋转，滚轮缩放，无需联网或启动本地服务器。

| Control / 控件 | Use / 用途 |
|---|---|
| 展开爆炸图 · 合拢 | Separate the layers or reassemble them / 展开或合拢装配 |
| 等轴测 · 正视 · 后视 · 侧视 · 俯视 · 仰视 | Choose a fixed camera angle / 选择固定视角 |
| 顶板透视 · 隐藏顶层 · 全部显示 | Inspect the lower deck and restore visibility / 查看下层或恢复显示 |
| 23×23×10 框 | Show the reference envelope in cm / 显示参考尺寸框，单位为厘米 |
| 导出高清 PNG | Save the current view / 保存当前视图 |

## Rebuild / 重新生成

Use Python 3.10+ and NumPy. From the repository root, run the commands below. They replace generated models, the report and the viewer. To rebuild just the viewer from the supplied assembly, run only the last command.

使用 Python 3.10 或更新版本和 NumPy，在仓库根目录执行下列命令。生成过程会覆盖模型、报告和查看器。若直接使用已有总装，仅需最后一条命令。

```sh
python3 hardware/mechanical/cad/assemble_robot.py
python3 hardware/mechanical/cad/verify_3mf.py
python3 hardware/mechanical/cad/build_html_viewer.py
```

[Core](core/) defines shared geometry and mounting points. [Parts](parts/) contains component generators. The viewer builder embeds the repository’s [Three.js and OrbitControls](../../../simulator/render/) with their [license](../../../simulator/render/LICENSE). Keep the repository layout when rebuilding.

[core](core/) 定义公共几何与安装基准，[parts](parts/) 保存各零件的建模代码。查看器构建脚本从仓库内嵌入 Three.js、OrbitControls 和许可声明，构建时请保留仓库目录结构。

The checks cover file structure and selected geometric constraints. Confirm tolerances, clearances and mounting dimensions on hardware before fabrication.

检查范围为文件结构及部分几何约束。加工前请按实物复核公差、间隙和安装尺寸。
