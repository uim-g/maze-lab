[English](BOM.md) · [项目首页](../README_CN.md)

# 参考物料清单

本表对应 [3MF 总装](mechanical/cad/)中的**一台机器人**。数量按实物计算，左右电机与车轮分别复用同一个零件模型。表中为设计选型，尚未完成整车实测。

| 部件 | 参考设计 | 数量 | 替换前需核对 |
|---|---|---:|---|
| 主控 | YD-ESP32-S3 N16R8，44 针 | 1 | 板宽、排针间距和 USB 插拔空间 |
| 循迹传感器 | Yahboom YB-MUX04-2.0，八路数字输出 | 1 | 通道顺序、极性和光学高度 |
| 惯性传感器 | GY-521，MPU6050 | 1 | 安装轴向与 I²C 接口 |
| 减速电机 | MC310 带编码器，标称 7.4 V、450 RPM、1:20 | 2 | 输出轴、负载转速与车轮每圈计数 |
| 电机驱动 | AT8236 双通道模块，TK-MD320A V2.0 | 1 | 板卡版本、接口顺序及逻辑电平 |
| 主控载板 | 定制双层 PCB `BHB_v1.0_RevB`，`80.0 × 76.0 mm`（28 颗器件：含 OLED、6 按键、蜂鸣器驱动、SS34 与阻容） | 1 | 最终打样文件见 [electronics/pcb/](electronics/pcb/README_CN.md)；已与 V14 顶板 `72 × 68 mm` 孔位对齐 |
| 电池组件 | 2S EVE 18650 电池组，标称 3,500 mAh | 1 | 电池盒尺寸、质量和接头空间 |
| 驱动轮 | 65 × 26 mm，含轮毂 | 2 | 联轴配合和负载下的滚动周长 |
| 电机支架 | 双电机共用 2 mm 钢制 U 型支架 | 1 | 孔距和两侧轴线对齐 |
| 从动轮 | CY-12A 牛眼轮 | 1 | 接地高度和底板倾角 |
| 底盘板 | 上下两层黑色 PETG 板，`100 × 175 × 3 mm`（V14 定版） | 各 1 | 可打印 3MF 见 [mechanical/cad/](mechanical/cad/README_CN.md)，详见 [V14 设计稿](mechanical/docs/CHASSIS_DESIGN_V14_CN.md) |
| 层间与板载支撑 | `4× M3 × 35 mm` 贯通尼龙柱 + `8× M3 × 6 mm` 尼龙柱 + `4× M3×4×4.5` 热熔螺母 | 1 套 | 核对螺纹余量、柱底 `0.5 mm` 垫圈与板面 `2 mm` 绝缘垫 |
| 紧固与连接件 | 螺钉、嵌件、螺母、排针及线束 | 1 套 | 按实际装配复核长度与数量 |

**适用范围。** V14 独立零件见 [mechanical/cad/parts/](mechanical/cad/parts/)，外设尺寸参考图见 [reference/specs/](reference/specs/)。[硬件设计说明](electronics/DESIGN_CN.md)列出了接口核查项，可直接用于嘉立创打样的 `BHB_v1.0_RevB` 载板文件已发布在 [electronics/pcb/](electronics/pcb/)。
