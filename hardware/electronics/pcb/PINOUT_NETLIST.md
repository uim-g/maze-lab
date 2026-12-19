# Bugs Help Bugs v1.0 Rev B 原理图复核 · 未放行

**下单前需拿实物万用表/丝印复核的引脚**

- YB-MUX04-2.0 单独供电，测 X1–X8 高电平，核实 KEY 和 RESET 各自按下时的电平及开关公共端。初版按低有效设计，确认前勿装 SW5/SW6 或短接。确认传感器朝下后 X1 所在侧。
- TK-MD320A 以 2S 满电 8.4 V 核对 ADC 输出和分压比，验证 GPIO1 所选衰减量程。两路 3V3 均独立悬空。确认 A/B 对应左右轮。
- 断电逐芯核对双母线，尤其 5V/GND 方向。检查主控 5Vin 到两路 USB VBUS 的隔离及背面跳线；未确认前避免电池和 USB 同时供电。单独 USB 调试时断开未供电外设，避免 IO 反向供电。
- 以实物核实 25.4 mm 排距、USB 插头空间、排母高度、主控背面焊点及电容最大高度。厂家图背面观察不可直接套用正面脚序。

## 机械和装配

80×76 mm，R2，左上为原点，向右和向下为正。四个 Ø3.2 NPTH 孔心 (4,4)、(76,4)、(4,72)、(76,72) mm，半径 3.5 mm 禁布。车架由用户适配 72×68 mm 孔距。默认阻焊和丝印，背面标全脚名和 Bugs Help Bugs v1.0。
前左 1×12P、后方 2×7P 均为 2.54 mm 公针，通过双母排线连接。六颗 6×6 mm 贴片常开键，四方向保持十字，第一排右侧并列 IR KEY、IR RST。取消外置灯及其电阻。

## TK-MD320A V2.0 DRIVER

J4 使用 C54570403，HMT-PZ254V-2X07P-C60。每行左奇右偶，首行 1/2，末行 13/14。按 AT8236模块图.png，电机插座朝上，DRIVER 在右侧，自上向下。A 暂对应左轮，B 对应右轮，装车核实。

|行|内列（左）|外列（右）|
|---|---|---|
|1|AIN1 → L_IN1 IO10|BIN1 → R_IN1 IO12|
|2|AIN2 → L_IN2 IO11|BIN2 → R_IN2 IO13|
|3|E1A → L_ENC_A IO40|E2A → R_ENC_A IO38|
|4|E1B → L_ENC_B IO41|E2B → R_ENC_B IO39|
|5|3V3 → NC|ADC → ADC_RAW → R3 → VIN_ADC IO1|
|6|3V3 → NC|5V → AT8236_5V|
|7|GND|GND|

## YB-MUX04-2.0

J3 按键面向观察者、排针朝下，从左起连续 12 芯直通，载板方焊盘标记 1。右侧 TX、RX、SCL、SDA 不接。

|脚|模块|载板|
|---|---|---|
|1|5V|AT8236_5V|
|2|GND|GND|
|3|KEY|IR_KEY → SW5 → GND（假设低有效）|
|4|RESET|IR_RST → SW6 → GND（假设低有效）|
|5|X1|IR_D1 IO4|
|6|X2|IR_D2 IO5|
|7|X3|IR_D3 IO6|
|8|X4|IR_D4 IO7|
|9|X5|IR_D5 IO15|
|10|X6|IR_D6 IO16|
|11|X7|IR_D7 IO17|
|12|X8|IR_D8 IO18|

## YD-ESP32-S3 N16R8

J1 为上排，J2 为下排。按厂家尺寸图及引脚图，元件面向上，USB 朝右。两排均从天线侧向 USB 侧计数。NC 仅表示载板不连接。

|序|上排|下排|
|---|---|---|
|1|GND|3V3|
|2|43 TX NC|3V3|
|3|44 RX NC|RST NC|
|4|1 VIN_ADC|4 IR_D1|
|5|2 BTN_UP|5 IR_D2|
|6|42 NC|6 IR_D3|
|7|41 L_ENC_B|7 IR_D4|
|8|40 L_ENC_A|15 IR_D5|
|9|39 R_ENC_B|16 IR_D6|
|10|38 R_ENC_A|17 IR_D7|
|11|37 NC|18 IR_D8|
|12|36 NC|8 I2C_SDA|
|13|35 NC|3 NC|
|14|0 NC|46 NC|
|15|45 NC|9 I2C_SCL|
|16|48 板载 RGB，载板 NC|10 L_IN1|
|17|47 BTN_RIGHT|11 L_IN2|
|18|21 BTN_LEFT|12 R_IN1|
|19|20 NC|13 R_IN2|
|20|19 NC|14 BTN_DOWN|
|21|GND|5Vin ESP_5V|
|22|GND|GND|

## 模块及无源器件

- J6 OLED 正面、排针在下，从左到右 4 SDA、3 SCL、2 VCC(3V3)、1 GND。外框 27×27 mm。目标地址 0x3C。
- J5 GY-521 元件面、排针在下，从左到右 1 VCC(3V3)、2 GND、3 SCL、4 SDA、5 XDA NC、6 XCL NC、7 AD0 GND、8 INT NC。地址 0x68。竖放时连同封装旋转。
- SDA IO8、SCL IO9 各预留 4.7 kΩ 1206 到 3V3，DNP。核对两模块自带上拉并联后的阻值和电平。
- SW1–SW4 依次为 UP、DOWN、LEFT、RIGHT，各接对应 GPIO 和 GND，固件启用上拉，按下为低。SW1–SW6 采用对角 1 脚信号、4 脚 GND，2、3 脚显式 NC，四焊盘均焊锡固定。实物须复核端子。
- SS34 SMB 阳极 AT8236_5V，阴极 ESP_5V。两只 220 µF/16 V 正极接 ESP_5V、负极接地，保留 LCSC C5246590，放主控外侧，直径 6.3 高 7.7 mm。100 nF/50 V 1206 共三只，分别跨接 ESP_5V、MPU 3V3、OLED 3V3 与地。
- 天线投影优先双面禁铜、禁走线、禁元件，周围尽量留空。双面 GND 缝合避开天线。布局仅作预排，射频净空、实际封装碰撞及 PCB DRC 待核。

## ADC 可配置网络

J4.10 → ADC_RAW → R3.1，R3.2 → VIN_ADC → J1.4 和 R4.1，R4.2 → GND。R3 采用 C17888，1206 0 Ω，进 BOM、转 PCB。R4 采用 C17936，1206 4.7 kΩ 作为占位选型，默认 DNP，不进 BOM、转 PCB。4.7 kΩ 不是已经计算好的分压值。两脚之间没有旁路。
默认组合没有分压或过压保护。首测断开 R3 或不插主控，独立测量 AT8236 ADC 满电输出及瞬态。结合输出源阻抗、允许输入和 ADC 量程确定 R3/R4；R3 为 0 Ω 时单装 R4 不能提供确定的分压。未实测前不要把原始电压送入 GPIO1。

## 核对来源

下载目录中的 tb_image_share_1797503564966.png、tb_image_share_1797503568399.png、AT8236模块图.png、引脚接口.png 及用户实物脚序。RGB 以源地官方更正为准 https://github.com/vcc-gnd/YD-ESP32-S3/pull/14

