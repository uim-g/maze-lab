from core.electronics import button, capacitor, female, male, pads, pcb, pin_points, smd
from core.finish import GOLD, GREEN, LED_GREEN, LED_RED, NICKEL, SILK, TRACE
from core.layout import CARRIER_HOLES
from core.mesh_builder import AXIS_X, box, circle, cylinder, lathe, rect

ESP_X = 3.8
ESP_Y = -4.0
MPU_X = 3.8
MPU_Y = 20.0
MPU_PIN_Y = -5.8
PIN_ROWS = (-12.7, 12.7)


def build():
    esp = [p for y in PIN_ROWS for p in pin_points(ESP_X, ESP_Y + y, 22)]
    imu = pin_points(MPU_X, MPU_Y + MPU_PIN_Y, 8)
    connection = pin_points(-21, 16.5, 7, 2) + pin_points(10, -23, 8) + pin_points(-12, -23, 2)
    vias = [(-15.2 + 2.54 * i, 3.55) for i in range(13)] + [
        (-30, -9), (-30, -5.8), (-30, -2.6), (31, 13), (31, 16), (30, 19)]
    through = esp + imu + connection
    drilled = [*[circle(1.60, p, n=32) for p in CARRIER_HOLES],
               *[circle(0.44, p, n=12) for p in through],
               *[circle(0.25, p, n=12) for p in vias]]
    parts = pcb("Custom 2-layer ENIG carrier", GREEN, rect(72, 54, radius=2.1), drilled)
    for z in (-0.03, 1.6):
        parts += pads("Carrier / ENIG through-hole pad", through, z, GOLD, 0.94, 0.44)
        parts += pads("Carrier / via annulus", vias, z, GOLD, 0.54, 0.25)
        parts += pads("Carrier / M3 ENIG annulus", CARRIER_HOLES, z, GOLD, 2.6, 1.6)
    for row in PIN_ROWS:
        parts += female("ESP32-S3 22P socket", ESP_X, ESP_Y + row, 1.64, 22)
    parts += female("MPU6050 8P socket", MPU_X, MPU_Y + MPU_PIN_Y, 1.64, 8)
    parts += male("AT8236 2×7 interface", -21, 16.5, 1.6, 8.7, 1.64, 7, 2)
    parts += male("IR 8P digital inputs", 10, -23, 1.6, 8.7, 1.64, 8)
    parts += male("IR 2P supply", -12, -23, 1.6, 8.7, 1.64, 2)
    parts += [
        lathe("1N5822 / DO-201 moulded body", "#29292E",
              [(-4.55, 1.95), (-4.20, 2.55), (4.20, 2.55), (4.55, 1.95)],
              (-20, -9.5, 4.3), AXIS_X),
        cylinder("1N5822 / silver cathode band", NICKEL, 2.57, 2.45, 3.36, (-20, -9.5, 4.3), AXIS_X),
        *[cylinder("1N5822 / formed axial terminal", NICKEL, 0.50, lo, hi,
                   (-20, -9.5, 4.3), AXIS_X, n=20) for lo, hi in ((-7.1, -4.55), (4.55, 7.1))],
        *[cylinder("1N5822 / through-board leg", NICKEL, 0.50, 1.6, 4.3, (x, -9.5, 0), n=20)
          for x in (-27.1, -12.9)]
    ]
    parts += capacitor("Carrier / 470 µF radial decoupling", 24.6, 15.75, 1.6, 4.0, 12.5)
    for x, name in ((18.0, "MODE"), (25.25, "START")):
        parts += button(name, x, 23.0, 1.6)
    parts += smd("STATUS LED", -27.0, 23.0, 1.6, 2.7, 1.6, 0.9, LED_RED)
    parts += smd("READY LED", -20.0, 23.0, 1.6, 2.7, 1.6, 0.9, LED_GREEN)
    for i in range(10):
        parts.append(box("Carrier / solder-mask trace", TRACE, (-14.6 + i * 2.54, -4.1, 1.604),
                         (0.24, 13.2, 0.008)))
    for x, y, w, d in [(0, -26, 37, 0.2), (-21, 11.7, 17, 0.21), (7.5, 11.5, 12.3, 0.20)]:
        parts.append(box("Carrier / silkscreen footprint", SILK, (x, y, 1.61), (w, d, 0.02)))
    return parts
