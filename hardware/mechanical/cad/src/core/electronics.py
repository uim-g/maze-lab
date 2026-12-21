"""PCB, contacts and component packages used in the hardware models."""
import numpy as np

from .finish import BLACK, CHIP, FR4, GOLD, NICKEL, SILK, STEEL, WHITE
from .mesh_builder import AXIS_X, IDENTITY, box, circle, cylinder, plate, rect, tube


def shifted(meshes, xyz, rotation=IDENTITY):
    for mesh in meshes:
        yield type(mesh)(mesh.name, mesh.color, mesh.vertices @ rotation + xyz, mesh.faces)


def pcb(name, color, outer, holes, z=0, thickness=1.6):
    return [plate(name + " / FR4 edge", FR4, outer, z + 0.045, z + thickness - 0.045, holes),
            plate(name + " / bottom solder mask", color, outer, z, z + 0.045, holes),
            plate(name + " / top solder mask", color, outer, z + thickness - 0.045, z + thickness, holes)]


def pin_points(x, y, count, rows=1, axis="x", pitch=2.54):
    return [(x + along, y + across) if axis == "x" else (x + across, y + along)
            for row in range(rows) for col in range(count)
            for along, across in [((col - (count - 1) / 2) * pitch, (row - (rows - 1) / 2) * pitch)]]


def pads(name, points, z, color=GOLD, outer=0.91, inner=0.48):
    return [tube(name, color, outer, inner, z, z + 0.035, (x, y, 0), n=16) for x, y in points]


def female(name, x, y, z, count, rows=1, axis="x", height=7.1):
    pts = pin_points(x, y, count, rows, axis)
    dims = (count * 2.54, rows * 2.54) if axis == "x" else (rows * 2.54, count * 2.54)
    wells = [rect(1.22, 1.22, p) for p in pts]
    return [plate(name + " / socket body", BLACK, rect(*dims, (x, y), radius=0.35),
                  z, z + height, wells),
            *[plate(name + " / spring contact", GOLD, rect(1.17, 1.17, p), z + height - 1.1,
                     z + height - 0.3, [rect(0.78, 0.78, p)]) for p in pts]]


def male(name, x, y, low, high, base, count, rows=1, axis="x"):
    pts = pin_points(x, y, count, rows, axis)
    dims = (count * 2.54, rows * 2.54) if axis == "x" else (rows * 2.54, count * 2.54)
    holes = [rect(0.66, 0.66, p) for p in pts]
    return [plate(name + " / spacer", BLACK, rect(*dims, (x, y), radius=0.35),
                  base, base + 2.15, holes),
            *[box(name + " / square contact", GOLD, (px, py, (low + high) / 2),
                   (0.64, 0.64, high - low)) for px, py in pts]]


def shroud(name, x, y, z, count, pitch=2.54, color=WHITE, height=5.5):
    """Top-entry keyed connector with a true cavity and recessed pins."""
    width = (count - 1) * pitch + 4.1
    outer = rect(width, 5.7, (x, y), radius=0.45)
    inner = rect(width - 1.5, 4.05, (x, y), radius=0.4)
    pins = pin_points(x, y, count, pitch=pitch)
    contact_height = min(3.30, height - 1.25)
    return [plate(name + " / floor", color, outer, z, z + 0.8),
            plate(name + " / keyed walls", color, outer, z + 0.8, z + height, [inner]),
            *[box(name + " / contact", NICKEL, (px, py, z + 0.8 + contact_height / 2), (0.55, 0.55, contact_height))
              for px, py in pins],
            *[box(name + " / locking tab", color, (x + sign * width * 0.30, y - 3.10, z + height - 1.1),
                   (1.25, 0.5, 1.8)) for sign in (-1, 1)]]


def smd(name, x, y, z, width=1.6, depth=0.8, height=0.55, color=CHIP, finish=NICKEL):
    seam = min(0.32, width * 0.22)
    return [box(name, color, (x, y, z + height / 2), (width - 2 * seam, depth, height)),
            *[box(name + " / end cap", finish, (x + s * (width - seam) / 2, y, z + height / 2),
                   (seam, depth, height)) for s in (-1, 1)]]


def ic(name, x, y, z, width, depth, count, pitch=0.5, four=True):
    meshes = [box(name, CHIP, (x, y, z + 0.5), (width, depth, 1.0), radius=0.28),
              cylinder(name + " / pin 1", SILK, 0.19, z + 1.0, z + 1.035,
                       (x - width / 2 + 0.5, y + depth / 2 - 0.5, 0), n=12)]
    for side in (-1, 1):
        for index in range(count):
            offset = (index - (count - 1) / 2) * pitch
            meshes.append(box(name + " / side lead", NICKEL, (x + side * (width / 2 + 0.28), y + offset, z + 0.14),
                              (0.56, pitch * 0.55, 0.28)))
            if four:
                meshes.append(box(name + " / end lead", NICKEL, (x + offset, y + side * (depth / 2 + 0.28), z + 0.14),
                                  (pitch * 0.55, 0.56, 0.28)))
    return meshes


def button(name, x, y, z, width=5.1):
    return [
        box(name + " / base", BLACK, (x, y, z + 0.6), (width, width, 1.2), radius=0.42),
        box(name + " / stamped lid", STEEL, (x, y, z + 1.38), (width, width, 0.36), radius=0.42),
        cylinder(name + " / plunger", BLACK, width * 0.23, z + 1.56, z + 2.6, (x, y, 0),
                 n=24, chamfer=0.10),
        *[box(name + " / terminal", NICKEL, (x + i * (width / 2 + 0.31), y + j * width / 3.5, z + 0.14),
               (0.62, 0.72, 0.28)) for i in (-1, 1) for j in (-1, 1)]]


def capacitor(name, x, y, z, radius, height, color="#44474C"):
    return [tube(name + " / sleeve", color, radius, radius - 0.16, z + 0.2, z + height - 0.25, (x, y, 0)),
            cylinder(name + " / aluminium can", STEEL, radius - 0.18, z, z + height, (x, y, 0), chamfer=0.13),
            *[box(name + " / vent scoring", "#81858A", (x, y, z + height + (0.014 if dims[0]>.2 else .042)), dims)
              for dims in ((radius, 0.17, 0.028), (0.17, radius, 0.028))]]


def usb_c(name, x, y, z):
    outer = rect(8.95, 3.28, radius=1.15)
    inner = rect(8.34, 2.70, radius=0.92)
    return [plate(name + " / shell", STEEL, outer, x - 7.3, x, [inner],
                  origin=(0, y, z + 1.64), rotation=AXIS_X),
            box(name + " / back", BLACK, (x - 7.45, y, z + 1.64), (0.30, 8.4, 2.8)),
            box(name + " / tongue", BLACK, (x - 4.0, y, z + 1.61), (6.6, 5.9, 0.66), radius=0.46),
            *[box(name + " / contact", GOLD, (x - 2.1, y + p * 0.5, z + 1.96),
                  (1.85, 0.20, 0.04)) for p in range(-5, 6)]]
