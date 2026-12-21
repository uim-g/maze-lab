import numpy as np

from core.electronics import button, ic, pcb, pin_points, shroud, shifted, smd
from core.finish import BLACK, BOARD, GOLD, LED_GREEN, LED_RED, LENS, NICKEL, SILK
from core.mesh_builder import AXIS_X, box, circle, cylinder, lathe, plate, rect, slot


def build():
    outline = np.array([(-45.555, 0.8), (-44.755, 0), (-25.4, 0), (-25.4, -9.1),
                        (-24.17, -10.33), (24.17, -10.33), (25.4, -9.1), (25.4, 0),
                        (44.755, 0), (45.555, 0.8), (45.555, 19.3), (44.755, 20.1),
                        (-44.755, 20.1), (-45.555, 19.3)])
    slots = [slot(16.11, 3.0, (x, -3.6)) for x in (-12.97, 12.97)]
    pin_centers = pin_points(0, -8.25, 16)
    drills = [circle(0.46, p, n=32) for p in pin_centers]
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
        parts += list(shifted(smd(label + " / status LED", x, -13.65, 0, 1.7, 0.85, 0.46, LED_GREEN),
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
    from core.electronics import male
    parts.extend(shifted(male("IR / vertical 16P",0,0,-.65,9.75,1.6,16),(0,-8.25,0),np.diag([-1,1,-1])))
    return parts
