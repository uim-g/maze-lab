[简体中文](README_CN.md)

# V16 robot assembly

Download the HTML file and open it in a browser to inspect V16 and the J4 harness offline.

Open the [offline viewer](V16_Viewer.html) for the exploded assembly, J4 harness and infrared routing. Use the [bottom](01_Bottom_V16.3mf) and [top](02_Top_V16.3mf) for printing. The [assembly](03_Assembly_V16.3mf) and [parts](parts/) are for review.

![Assembly](Car.png)

Both rows of the J4 harness now follow the Rev.B pin order. White dots mark J4 pin 1 and AIN1. Check continuity before applying power. Changes also cover driver headers, motor plug inserts, carrier component placement, ESP32 controls and the nominal 25 mm bracket height. The plates and corrected infrared assembly carry over from V15.

![Driver harness](J4.png)

Geometry checks cover 20 files. Only the knurled inserts overlap the plastic. Contact checks cover the 14 driver wires and the ESP32, OLED and GY-521 headers. The modeled envelope measures approximately 155 × 179.53 × 95.95 mm. Image-derived offsets, bracket holes, OLED, hub adapters and flexible leads require physical verification. The motor leads show routing only.

[V14 archive](https://github.com/uim-g/maze-lab/blob/e9758106d22075eb5eb80a8c41397e358062a0f1/hardware/mechanical/cad/README.md)
