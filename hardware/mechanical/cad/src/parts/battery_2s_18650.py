import numpy as np

from core.finish import BLACK, NICKEL, WHITE
from core.mesh_builder import circle, AXIS_X, box, lathe, plate, rect, swept_wire, tube

WRAP = "#74A347"


def build():
    outer = rect(77.1, 39.9, radius=1.15)
    from solids import block,mesh,cut
    frame=block(0,0,1.8,77.1,39.9,13.2,1.15)
    frame=cut(frame,[block(0,y,1.7,71.4,18.65,14,.64) for y in [-9.55,9.55]]+[block(0,0,1.7,68,3,14)])
    for side in [-1,1]:
        frame-=block(0,side*20,11.2,23,4,6,1)
        for x in (-26,26):
            frame-=block(x,side*20,11,6,4,6,.6)
    parts = [plate("2S holder / bottom", BLACK, outer, 0, 1.8,[circle(1.6,(x,0)) for x in (-27.7,27.7)]),
             mesh(frame,"2S / injection moulded case",BLACK)]
    for y, positive in ((-9.55, 1), (9.55, -1)):
        # Cell specifications include both terminals in the 65 mm length.
        pp = np.diag([1, positive, positive]) @ AXIS_X
        origin = (0, y, 11.25)
        parts += [
            lathe("EVE 18650 / green heat shrink", WRAP,
                  [(-32.4, 8.93), (-31.9, 9.2), (31.25, 9.2), (31.75, 8.92)], origin, pp, n=96),
            lathe("EVE 18650 / flat negative pole", NICKEL,
                  [(-32.5, 8.42), (-32.40, 8.45)], origin, pp, n=72),
            tube("EVE 18650 / positive insulating ring", WHITE, 8.48, 4.75,
                 31.75, 31.95, origin, pp, n=72),
            lathe("EVE 18650 / formed positive button", NICKEL,
                  [(31.75, 4.65), (32.15, 4.61), (32.5, 3.58)], origin, pp, n=64),
            box("Holder / stamped positive terminal", NICKEL,
                (positive * 34.0, y, 11.25), (0.78, 8.2, 9.1), 0.34),
            lathe("Holder / positive contact dimple", NICKEL, [(32.50, 1.78), (33.61, 2.30)], origin, pp, n=32),
        ]
        t = np.linspace(0, 8 * np.pi, 129)
        r = np.linspace(4.15, 2.45, len(t))
        spring = np.column_stack((-positive * np.linspace(35.17, 32.76, len(t)),
                                  y + r * np.cos(t), 11.25 + r * np.sin(t)))
        parts.append(swept_wire("Holder / nickel-plated compression spring", NICKEL, spring, 0.26))
        parts.append(tube("Holder / spring anchor plate", NICKEL, 4.76, 1.3, -35.7, -35.43, origin, pp, n=48))
    for x in (-1,1):
        for y in (-9.55,9.55):
            parts.append(plate("2S / contact tab",NICKEL,rect(4.45,6.35,(40.775*x,y),radius=.4),3,3.45,[rect(1.5,2.6,(41*x,y),radius=.3)]))
    return parts
