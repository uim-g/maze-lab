# Rev B 定向修复记录

P1 保存成功。重新打开后清单就绪探针超时，后续独立读取的电气网表、几何、DRC 均成功。未进行跨机器恢复、实测或 PCB DRC。

- J4 C54570403，2×7 直公针。当前绑定封装 14 孔均 1.02001 mm，计入孔偏移后保守环宽至少 0.29988 mm。旧库封装记录不代表当前绑定。J4.9、11 显式 NC。只有 10 脚经 ADC_RAW 接 R3，原 VIN_ADC 留在 J1.4。
- SW1–6 分别保留 1 信号、4 地、2/3 显式 NC，四个焊盘均在。R3 C17888 0 Ω，BOM/PCB 是/是。R4 C17936 4.7 kΩ DNP，BOM/PCB 否/是。默认未分压。
- 核对现场旧、新读数，原有位号仅 J4、SW1–6 发生变动，新增 R3、R4。原生 DRC 0 致命、0 错误、35 警告，Undefined-Undefined 29→28，Undefined-IN 5→7（新增 ADC_RAW、VIN_ADC）。未屏蔽。
- evidence 下运行 python verify.py checked.json 复验网表；python audit.py ../Bugs_Help_Bugs_Carrier_RevB.epro2 expected.json 解析实际器件关联、焊盘、端点、NC 和电阻属性。22 位号、126 脚、30 网、31 NC，零差异。
- 仅布局约束，不可投产。移出 C1/C2，SW5/SW6 放右前方。实物单测 X1–X8、KEY/RESET 极性及满电 ADC，详见 PINOUT_NETLIST.md。