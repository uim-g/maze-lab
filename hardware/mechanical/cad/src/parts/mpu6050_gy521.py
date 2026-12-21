from core.electronics import ic, male, pads, pcb, pin_points, smd
from core.finish import BLUE, NICKEL, SILK
from core.mesh_builder import box, circle, rect

PIN_Y = -5.8


def build():
    mount = [(-8.25, 4.9), (8.25, 4.9)]
    points = pin_points(0, PIN_Y, 8)
    parts = pcb("GY-521 / blue module", BLUE, rect(21, 16, radius=1.1),
                [*[circle(1.48, p, n=28) for p in mount],
                 *[circle(0.46, p, n=32) for p in points]])
    parts += pads("GY-521 / plated contacts", points, 1.6)
    parts += pads("GY-521 / mounting annulus", mount, 1.6, NICKEL, 1.9, 1.48)
    parts += male("GY-521 / 8P downward male", 0, PIN_Y, -5.7, 1.7, -2.15, 8)
    parts += ic("InvenSense MPU-6050 / QFN-24", -0.25, 0.35, 1.6, 4, 4, 6, 0.5)
    parts += ic("GY-521 / onboard LDO", -5.6, -0.5, 1.6, 2.6, 1.55, 2, 0.8, False)
    for x, y in ((4.0, 0.2), (5.9, 0.2), (4.0, 1.7), (5.9, 1.7), (-5.8, 2.1), (1, 4.9), (-2, 4.9)):
        parts += smd("GY-521 / passives", x, y, 1.6, 1.45, 0.73)
    parts += smd("GY-521 / power LED", 6.3, -2.4, 1.6, 1.75, 0.9, 0.47, "#AC613F")
    parts += [box("GY-521 / orientation silk", SILK, (3.9, 4.35, 1.612), (0.24, 3.1, 0.024)),
              box("GY-521 / orientation silk", SILK, (4.77, 2.9, 1.612), (1.5, 0.24, 0.024))]
    return parts
