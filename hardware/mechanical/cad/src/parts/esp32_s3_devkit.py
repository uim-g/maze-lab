from core.electronics import button, ic, male, pads, pcb, pin_points, smd, usb_c
from core.finish import ALUMINIUM, BLACK, BOARD, NICKEL, SILK
from core.mesh_builder import box, circle, rect

ROWS = (-12.7, 12.7)


def build():
    pt = [p for y in ROWS for p in pin_points(0, y, 22)]
    outline = rect(57.15, 27.94, radius=1.25)
    parts = pcb("VCC-GND YD-ESP32-S3 dual USB-C", "#151D22", outline,
                [circle(0.46, p, n=32) for p in pt])
    parts += pads("YD / plated pin pads", pt, 1.6)
    for y in ROWS:
        parts += male("YD / 22P downward male header", 0, y, -5.7, 1.7, -2.15, 22)
    parts += [
        box("ESP32-S3-WROOM-1 / castellated module board", "#255546", (-22.04, 0, 1.99),
            (25.55, 18, 0.78), 0.45),
        box("ESP32-S3-WROOM-1 / antenna keepout end", BLACK, (-32.21, 0, 2.43),
            (5.15, 17.8, 0.10), 0.25),
        box("ESP32-S3-WROOM-1 / stamped RF shield base", NICKEL, (-19.14, 0, 2.62), (17.95, 16.1, 0.48), 0.5),
        box("ESP32-S3-WROOM-1 / brushed shield cap", ALUMINIUM, (-19.14, 0, 3.86), (17.6, 15.8, 2.0), 0.65),
    ]
    for port, y in (("USB OTG", -6.15), ("USB UART", 6.15)):
        parts += usb_c(port, 28.575, y, 1.6)
    for name, x, y in (("BOOT", 17.8, 8.2), ("RST", 17.8, -8.2)):
        parts += button(name, x, y, 1.6, 3.9)
    parts += ic("CH343P USB-UART", 13.7, 2.7, 1.6, 4.8, 4.8, 4, 0.65, False)
    parts += ic("3.3 V LDO", 4.1, -4.0, 1.6, 3.2, 2.4, 3, 0.7, False)
    parts += smd("RGB LED", 5.2, 5.4, 1.6, 3.5, 3.2, 0.95, "#DDD3A8")
    parts += smd("Power LED", 13.1, -6.1, 1.6, 1.7, 0.95, 0.53, "#A65737")
    for i in range(14):
        for side in (-1, 1):
            parts.append(box("WROOM / gold castellation", "#BDA46A", (-28.84 + i * 1.21, side * 9.13, 2.21),
                             (0.63, 0.26, 0.34)))
    for x, y in [(0.7, 3.8), (1.8, 6.4), (8.9, -5.0), (8.9, -7.1), (15.5, -2.5), (20, 0), (10.7, 7.3)]:
        parts += smd("YD / chip capacitor or resistor", x, y, 1.6)
    for y in (-10.85, 10.85):
        for x in range(-26, 28, 3):
            parts.append(box("YD / pin-number silkscreen ticks", SILK, (x, y, 1.611), (0.3, 0.77, 0.022)))
    return parts
