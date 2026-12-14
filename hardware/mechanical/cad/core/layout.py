"""Rigid mounting datums shared between the plates and assembly."""
from .mesh_builder import rect

AXLE_Z = 32.5
BOTTOM_Z = 11.5
TOP_Z = 47.5
BRACKET_Y = 0.0
CASTER_Y = 121.0
BATTERY_Y = 35.5
IR_ORIGIN_Y = 74.4
DRIVER_Y = -3.0
CARRIER_X = 12.0
CARRIER_Y = 89.0
POSTS = tuple((x, y) for x in (-42, 42) for y in (-26, 129))
BRACKET_HOLES = tuple((x, y) for x in (-38, 38) for y in (-7, 7))
CASTER_HOLES = ((-17.5, CASTER_Y), (17.5, CASTER_Y))
IR_MOUNTS = ((-13.3, IR_ORIGIN_Y - 3.6), (13.3, IR_ORIGIN_Y - 3.6))
DRIVER_HOLES = tuple((x, y) for x in (-29, 29) for y in (-24.5, 24.5))
CARRIER_HOLES = tuple((x, y) for x in (-32, 32) for y in (-23, 23))
TOP_BOARDS = tuple((x, y + DRIVER_Y) for x, y in DRIVER_HOLES) + tuple(
    (x + CARRIER_X, y + CARRIER_Y) for x, y in CARRIER_HOLES)


def deck_outline():
    return rect(100, 175, (0, 52.5), radius=7)


def battery_window():
    return rect(81, 43, (0, BATTERY_Y), radius=2)
