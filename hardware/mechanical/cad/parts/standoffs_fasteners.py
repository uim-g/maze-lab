import numpy as np

from core.finish import BLACK, BRASS, NICKEL
from core.mesh_builder import circle, lathe, plate, profile, tube


def post():
    outline = circle(5.5 / np.sqrt(3), n=6, start=np.pi / 6)
    return plate("M3 × 30 female brass standoff", BRASS, outline, 0, 30, [circle(1.53, n=36)])


def screw(length=6, height=2.4, radius=2.7):
    stations = [(0, 1.18), (0.3, 1.43), (length, 1.43)]
    shank = lathe("M3 / black oxide screw shank", BLACK, stations, n=48)
    shape = circle(radius, n=48)
    head = plate("M3 / socket head with true hex recess", BLACK, shape, length + 0.42,
                 length + height, [circle(2.5 / np.sqrt(3), n=6)])
    floor = lathe("M3 / socket head underside", BLACK,
                  [(length, radius - 0.30), (length + 0.23, radius),
                   (length + 0.42, radius)], n=48)
    return [shank, floor, head]


def insert(length=4.25):
    count = 96
    unit = circle(1, n=count)
    tooth = np.arange(count) % 6
    radii = np.where((tooth == 0) | (tooth == 1), 2.39, 2.19)
    return profile("M3 / dual knurl heat-set insert", BRASS,
                   [(0, unit * 2.13), (0.34, unit * 2.27), (0.7, unit * radii[:, None]),
                    (length * 0.44, unit * np.roll(radii, 2)[:, None]),
                    (length * 0.53, unit * 2.24),
                    (length * 0.63, unit * np.roll(radii, 2)[:, None]),
                    (length - 0.36, unit * radii[:, None]), (length, unit * 2.25),
                    (length, unit * 1.5), (0, unit * 1.5)], closed=True)


def shim():
    return tube("CY-12A / 0.5 mm levelling shim", NICKEL, 3.2, 1.65, 0, 0.5, n=40)


def build():
    from core.electronics import shifted
    return [post(), *shifted(screw(), (8, 0, 0)), *shifted([insert()], (15, 0, 0))]
