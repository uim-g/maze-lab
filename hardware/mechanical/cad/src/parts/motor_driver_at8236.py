import numpy as np

from core.electronics import capacitor, ic, male, pads, pcb, pin_points, shroud, smd
from core.finish import BLACK, BLUE, BOARD, NICKEL, RED, SILK, STEEL, WHITE
from core.layout import DRIVER_HOLES
from core.mesh_builder import AXIS_X, box, circle, cylinder, plate, rect, tube


def terminal(label, x, y):
    centers = [(x, y + d) for d in (-2.54, 2.54)]
    shell = rect(8.2, 10.9, (x, y), 0.55)
    return [
        plate(label + " / blue body", BLUE, shell, 1.6, 10.1,
              [circle(1.8, p, n=24) for p in centers]),
        *[cylinder(label + " / captive clamp screw", NICKEL, 1.67, 7.95, 8.85, (px, py, 0),
                   n=24, chamfer=0.10) for px, py in centers],
        *[box(label + " / screwdriver slot", "#686E73", (px, py, 8.863), (2.35, 0.38, 0.026))
          for px, py in centers],
    ]


def build():
    through = set(pin_points(28.0, -8.0, 7, 2, "y") + pin_points(11.0, -23.9, 6, 2))
    motor = [(x, 24.1) for x in (-12.3, 13.3)]
    for x, y in motor:
        through.update(pin_points(x, y, 6))
    parts = pcb("TK-MD320A V2.0", "#202226", rect(68, 58.7, radius=3.7),
                [*[circle(1.55, p, n=36) for p in DRIVER_HOLES],
                 *[circle(0.45, p, n=12) for p in sorted(through)]])
    parts += pads("AT8236 / plated pin pad", sorted(through), 1.6)
    parts += pads("AT8236 / plated mounting ring", DRIVER_HOLES, 1.6, NICKEL, 2.24, 1.55)
    parts += terminal("VIN1 screw terminal", -28.2, 12.3)
    parts += terminal("VOUT1 screw terminal", 28.2, 12.3)
    parts += shroud("VOUT3 keyed 2P power", -11.8, -25.4, 1.6, 2, pitch=3.96, height=8.0)
    for x, y in motor:
        parts += shroud("AT8236 / keyed 6P motor socket", x, y, 1.64, 6, height=6.9)
    parts += male("DRIVER 2×7", 28, -8, 1.6, 8.0, 1.65, 7, 2, "y")
    parts += male("VOUT2 VIN/5V/3V3", 11, -23.9, 1.6, 8.0, 1.65, 6, 2)
    parts += [
        box("VIN2 DC 5.5 × 2.1 barrel / housing", BLACK, (-29.5, -0.3, 5.4), (10.0, 9.0, 7.6), 0.7),
        tube("VIN2 DC barrel / mouth", BLACK, 3.65, 2.75, -35.4, -34.5, (0, -0.3, 5.4), AXIS_X),
        cylinder("VIN2 DC barrel / positive contact", NICKEL, 1.05, -35.25, -34.5, (0, -0.3, 5.4), AXIS_X),
        box("Master switch / phenolic body", RED, (-28.0, -15.4, 4.2), (7.6, 10.7, 5.2), 0.6),
        box("Master switch / red moulded guide", RED, (-32.45, -15.4, 5.0), (1.3, 10.1, 4.0), 0.3),
        box("Master switch / outer rocker actuator", WHITE, (-34.8, -14.0, 5.0), (3.4, 5.6, 4.5), 0.6),
        box("AT8236 / ferrite buck inductor", "#888886", (-6.4, -13.0, 4.0), (8.8, 8.8, 4.8), 0.8),
        box("AT8236 / inductor top marking", "#44454A", (-6.4, -13.0, 6.42), (3.2, 0.31, 0.04)),
    ]
    for dy in (-3.05, 0, 3.05):
        parts.append(box("Master switch / terminal", NICKEL, (-22.9, -15.4 + dy, 3.25), (2.6, 0.76, 0.75)))
    parts += capacitor("AT8236 / 220 µF 25 V", 0.1, 9.8, 1.6, 4.3, 11.4)
    for x in (-11.3, 11.8):
        parts += ic("AT8236 H-bridge / SOP-8", x, 8.1, 1.6, 4.4, 5.1, 4, 1.27, False)
        parts += smd("R150 current sense shunt", x + np.sign(x) * 5.2, 10.2, 1.6, 4.65, 3.1, 1.05)
    parts += ic("AT8236 / switching regulator", -12.5, -5.0, 1.6, 4.0, 3.9, 4, 0.65, False)
    parts += ic("AT8236 / 3.3 V regulator", 10.3, -8.7, 1.6, 5.4, 4.0, 3, 1.0, False)
    for x, y in ((-17, -4), (-16, -13), (-1, -7), (5, -5), (7, -13.8), (17, -4.5), (21, -13),
                 (17, 4), (-15, 2.4), (14, 1.3), (-4, 17), (3, 17), (19, 2.9), (-4, -19)):
        parts += smd("AT8236 / SMD passive", x, y, 1.6, 1.8, 1.1, 0.53, "#937D67")
    parts += smd("AT8236 / power LED", -2.5, -20.5, 1.6, 1.6, 0.85, 0.44, "#86B96D")
    for x in (-17.1, 4.0, 13.6):
        parts.append(box("AT8236 / white silk registration", SILK, (x, 15.4, 1.613), (3.0, 0.30, 0.026)))
    return parts
