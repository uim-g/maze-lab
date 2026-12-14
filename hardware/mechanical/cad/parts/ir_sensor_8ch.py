import numpy as np

from core.electronics import button, ic, pcb, pin_points, shroud, shifted, smd
from core.finish import BLACK, BOARD, GOLD, LED_GREEN, LED_RED, LENS, NICKEL, SILK
from core.mesh_builder import AXIS_X, box, circle, cylinder, lathe, plate, rect, slot


def build():
    outline = np.array([(-45.555, 0.8), (-44.755, 0), (-25.4, 0), (-25.4, -9.1),
                        (-24.17, -10.33), (24.17, -10.33), (25.4, -9.1), (25.4, 0),
                        (44.755, 0), (45.555, 0.8), (45.555, 19.3), (44.755, 20.1),
                        (-44.755, 20.1), (-45.555, 19.3)])
    slots = [slot(16.11, 3.0, (x, -3.6)) for x in (-13.3, 13.3)]
    pin_centers = pin_points(0, -8.25, 16)
    drills = [circle(0.46, p, n=12) for p in pin_centers]
    parts = pcb("YB-MUX04-2.0", BOARD, outline, [*slots, *drills], -1.6)
    for i, x in enumerate(np.linspace(-38.85, 38.85, 8), 1):
        label = f"IR X{i}"
        parts += [box(label + " / optical package", BLACK, (x, 10.55, 3.05), (6.0, 10.4, 6.1), radius=0.65),
                  lathe(label + " / emitter lens", LENS,
                        [(6.1, 1.83), (7.1, 1.83), (8.15, 1.22), (8.8, 0.42)],
                        (x, 13.0, 0), n=32),
                  lathe(label + " / receiver lens", "#25292D",
                        [(6.1, 1.65), (7.1, 1.65), (7.85, 1.18), (8.25, 0.45)],
                        (x, 8.1, 0), n=32),
                  box(label + " / channel marking", SILK, (x - 2.65, 16.6, 0.013), (0.32, 1.35, 0.026))]
        for delta in (-1.55, 1.55):
            parts += list(shifted(smd(label + " / filter", x + delta, -16.2, 0, 1.25, 0.7),
                                  (0, 0, -1.6), np.diag([1, -1, -1])))
        parts += list(shifted(smd(label + " / status LED", x, -12.6, 0, 1.7, 0.85, 0.46, LED_GREEN),
                              (0, 0, -1.6), np.diag([1, -1, -1])))
    parts += shroud("I2C 4P PH2.0", 24.8, 2.4, 0, 4, pitch=2, height=3.65)
    parts += shroud("UART 4P PH2.0", 36.6, 2.4, 0, 4, pitch=2, height=3.65)
    reverse = np.diag([1, -1, -1])
    logic = [*ic("YB-MUX04 / controller", -4.5, -9.2, 0, 6.3, 6.3, 8),
             *button("KEY", -36.0, -6.0, 0, 4.3), *button("RESET", -28.6, -6.0, 0, 4.3),
             *smd("MCU activity", -17, -7.7, 0, 1.7, 0.8, 0.55, LED_GREEN),
             *smd("ERROR", -17, -5.6, 0, 1.7, 0.8, 0.55, LED_RED)]
    for j in range(12):
        logic.extend(smd("IR analog conditioning", 5 + (j % 6) * 2.3, -3.4 - 2.1 * (j // 6), 0))
    parts.extend(shifted(logic, (0, 0, -1.6), reverse))
    parts.append(plate("IR / 16P right-angle spacer", BLACK, rect(40.64, 2.54, (0, -8.25), 0.24),
                       -3.85, -1.6, [rect(0.66, 0.66, p) for p in pin_centers]))
    # One bent solid per contact integrates the leg, elbow and rear-facing tail.
    bend = np.array([[-16.4, -4.7], [-8.51, -4.7], [-7.93, -4.12], [-7.93, 0.35],
                     [-8.57, 0.35], [-8.57, -3.74], [-8.89, -4.06], [-16.4, -4.06]])
    for x, _ in pin_centers:
        parts.append(plate("IR / bent square contact", GOLD, bend, x - 0.32, x + 0.32, rotation=AXIS_X))
        parts.append(cylinder("IR / exposed solder fillet", NICKEL, 0.58, 0, 0.09, (x, -8.25, 0), n=16))
    return parts
