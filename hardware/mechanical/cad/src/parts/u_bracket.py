import numpy as np

from core.finish import ZINC as BLACK
from core.layout import BRACKET_HOLES
from core.mesh_builder import AXIS_X, AXIS_Y, circle, plate, rect, slot


def build():
    base = plate("U-bracket / 2 mm steel base", BLACK, rect(95.6, 25), 0, 2,
                 [circle(1.65,p) for p in BRACKET_HOLES]+[circle(1.2,(x,y)) for x in [-38.5,38.5] for y in [-7,7]])
    # Rounded upper ears retain the full 25 mm steel blank depth.
    a = np.linspace(0, np.pi, 33)
    dome = np.column_stack((12.5 * np.cos(a), 17.5 + 12.5 * np.sin(a)))
    ear = np.round(np.vstack([dome, [(-12.5, 3.2), (12.5, 3.2)]]), 9)
    holes = [circle(4, (0, 18), n=48), *[circle(1.6, (y, 18), n=32) for y in (-8.5, 8.5)]]
    parts = [base]
    for side in (-1, 1):
        bounds = sorted((49 * side, 51 * side))
        parts.append(plate("U-bracket / perforated motor ear", BLACK, ear, *bounds,
                           holes, rotation=AXIS_X))
        angle = np.linspace(-np.pi / 2, 0, 11)
        radial = np.column_stack((side * np.cos(angle), np.sin(angle)))
        center = np.array((side * 47.8, 3.2))
        bend = np.round(np.vstack((center + 3.2 * radial, center + 1.2 * radial[::-1])), 9)
        if side == -1:
            bend = bend[::-1]
        parts.append(plate("U-bracket / formed bend", BLACK, bend, -12.5, 12.5, rotation=AXIS_Y.T))
    return parts
