import numpy as np

from core.finish import NICKEL, WHITE, ZINC
from core.mesh_builder import circle, lathe, plate, sphere


def build():
    # The drawing measures 15 mm from the ball to the outer face of the flange.
    flange = circle(1, n=96) * (23.5, 13.7)
    return [
        plate("CY-12A / zinc-plated mounting flange", ZINC, flange, 14.2, 15,
              [circle(12.95, n=72), *[circle(2.0, (x, 0), n=32) for x in (-17.5, 17.5)]]),
        lathe("CY-12A / formed metal cup", ZINC,
              [(3.8, 6.72), (4.25, 8.1), (5.5, 10.25), (8.2, 12.2), (12, 13.5),
               (14.2, 13.5), (14.2, 12.95), (13.3, 12.65), (10.3, 11.85),
               (7.5, 10.8), (5.35, 8.9), (3.8, 6.23)], n=96, closed=True),
        lathe("CY-12A / white nylon bearing seat", WHITE,
              [(5.3, 7.6), (7.7, 9.45), (10.8, 10.4), (13.2, 9.2), (13.2, 3.4),
               (12.05, 3.4), (11.5, 3.8), (10.4, 4.8), (9.2, 5.45),
               (7.7, 5.98), (5.3, 6.11)], n=96, closed=True),
        sphere("CY-12A / Ø12 polished steel ball", NICKEL, (0, 0, 6), 6, n=80, latitudes=32),
    ]
