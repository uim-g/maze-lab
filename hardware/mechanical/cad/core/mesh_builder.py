"""Millimetre polygon solids. Polygon boundaries run counterclockwise."""
from dataclasses import dataclass

import numpy as np


@dataclass
class Mesh:
    name: str
    color: str
    vertices: np.ndarray
    faces: np.ndarray


IDENTITY = np.eye(3)
AXIS_X = np.array([[0, 1, 0], [0, 0, 1], [1, 0, 0]])
AXIS_Y = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]])


def circle(radius, center=(0, 0), n=48, start=0):
    theta = np.arange(n) * (2 * np.pi / n) + start
    return np.round(np.column_stack((np.cos(theta), np.sin(theta))) * radius + center, 9)


def rect(width, length, center=(0, 0), radius=0, steps=6):
    x, y = width / 2, length / 2
    corners = np.array([(x, y), (-x, y), (-x, -y), (x, -y)])
    if not radius:
        return np.round(corners + center, 9)
    angle = np.arange(4)[:, None] * np.pi / 2 + np.linspace(0, np.pi / 2, steps + 1)
    arc = np.stack((np.cos(angle), np.sin(angle)), axis=-1)
    return np.round((arc * radius + (corners - np.sign(corners) * radius)[:, None]).reshape(-1, 2)
                    + center, 9)


def slot(span, diameter, center=(0, 0), vertical=False):
    r = diameter / 2
    theta = np.linspace(-np.pi / 2, np.pi / 2, 13)
    arc = np.column_stack((np.cos(theta), np.sin(theta))) * r
    right = arc + (span / 2 - r, 0)
    loop = np.concatenate((right, -right))
    if vertical:
        loop = loop @ np.array([[0, 1], [-1, 0]])
    return np.round(loop + center, 9)


def d_profile(radius, flat, n=48):
    angle = np.arccos(flat / radius)
    theta = np.linspace(angle, 2 * np.pi - angle, n)
    return np.round(radius * np.column_stack((np.cos(theta), np.sin(theta))), 9)


def segment_x(a, b, y):
    return round(float(a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])), 9)


class Plane:
    """Split polygon caps into trapezoids with conforming horizontal edges."""
    def __init__(self, z, loops):
        self.z = z
        self.levels = sorted({round(float(p[1]), 9) for loop in loops for p in loop})
        self.breakpoints = {y: set() for y in self.levels}
        for loop in loops:
            for a, b in zip(loop, np.roll(loop, -1, axis=0)):
                for (x, y), _ in self.edge(a, b, False):
                    self.breakpoints[y].add(x)
        self.breakpoints = {y: sorted(xs) for y, xs in self.breakpoints.items()}

    def edge(self, a, b, horizontal=True):
        a, b = np.round(a, 9), np.round(b, 9)
        if a[1] == b[1]:
            xs = [a[0], b[0]]
            if horizontal:
                xs[1:1] = [x for x in self.breakpoints[a[1]] if min(a[0], b[0]) < x < max(a[0], b[0])]
                xs.sort(reverse=a[0] > b[0])
            return [((x, a[1]), (x - a[0]) / (b[0] - a[0])) for x in xs]
        ys = [y for y in self.levels if min(a[1], b[1]) <= y <= max(a[1], b[1])]
        if a[1] > b[1]:
            ys.reverse()
        return [((segment_x(a, b, y), y), (y - a[1]) / (b[1] - a[1])) for y in ys]

    def cap(self, surface, loops, up=True):
        rounded = [np.round(loop, 9) for loop in loops]
        edges = [(a, b) for loop in rounded for a, b in zip(loop, np.roll(loop, -1, axis=0))
                 if a[1] != b[1]]
        for low, high in zip(self.levels, self.levels[1:]):
            mid = (low + high) / 2
            active = sorted((e for e in edges if min(e[0][1], e[1][1]) < mid < max(e[0][1], e[1][1])),
                            key=lambda e: segment_x(*e, mid))
            if len(active) % 2:
                raise ValueError("Incomplete planar boundary")
            for left, right in zip(active[::2], active[1::2]):
                x0, x1 = segment_x(*left, low), segment_x(*right, low)
                x2, x3 = segment_x(*left, high), segment_x(*right, high)
                bottom = sorted({x0, x1} | {x for x in self.breakpoints[low] if x0 < x < x1})
                top = sorted({x2, x3} | {x for x in self.breakpoints[high] if x2 < x < x3}, reverse=True)
                rim = [(x, low, self.z) for x in bottom] + [(x, high, self.z) for x in top]
                center = ((x0 + x1 + x2 + x3) / 4, mid, self.z)
                for a, b in zip(rim, rim[1:] + rim[:1]):
                    surface.triangle(center, a, b, up)


class Surface:
    def __init__(self):
        self.vertices = []
        self.lookup = {}
        self.faces = []

    def triangle(self, a, b, c, forward=True):
        face = []
        for position in (a, b, c):
            key = tuple(round(float(v), 8) for v in position)
            if key not in self.lookup:
                self.lookup[key] = len(self.vertices)
                self.vertices.append(key)
            face.append(self.lookup[key])
        if len(set(face)) == 3:
            self.faces.append(face if forward else face[::-1])

    def wall(self, lower, upper, start, end, outward=True):
        if len(start) != len(end):
            raise ValueError("Loft loops must have corresponding corners")
        for a, b, c, d in zip(start, np.roll(start, -1, axis=0), end, np.roll(end, -1, axis=0)):
            lo, hi = lower.edge(a, b), upper.edge(c, d)
            i = j = 0
            while i + 1 < len(lo) or j + 1 < len(hi):
                p, q = (*lo[i][0], lower.z), (*hi[j][0], upper.z)
                if j + 1 == len(hi) or (i + 1 < len(lo) and lo[i + 1][1] <= hi[j + 1][1]):
                    i += 1
                    self.triangle(p, (*lo[i][0], lower.z), q, outward)
                else:
                    j += 1
                    self.triangle(p, (*hi[j][0], upper.z), q, outward)

    def mesh(self, name, color, origin=(0, 0, 0), rotation=IDENTITY):
        return Mesh(name, color, np.asarray(self.vertices) @ rotation + origin, np.asarray(self.faces))


def plate(name, color, outer, low, high, holes=(), upper_holes=None, origin=(0, 0, 0),
          rotation=IDENTITY):
    start = [outer, *holes]
    end = [outer, *(holes if upper_holes is None else upper_holes)]
    lower, upper = Plane(low, start), Plane(high, end)
    surface = Surface()
    lower.cap(surface, start, False)
    upper.cap(surface, end)
    for i, (a, b) in enumerate(zip(start, end, strict=True)):
        surface.wall(lower, upper, a, b, i == 0)
    return surface.mesh(name, color, origin, rotation)


def profile(name, color, rings, origin=(0, 0, 0), rotation=IDENTITY, closed=False):
    """Join aligned rings. A one-vertex ring closes the profile at a pole."""
    if not closed:
        rings = [(rings[0][0], np.zeros((1, 2))), *rings, (rings[-1][0], np.zeros((1, 2)))]
    surface = Surface()
    pairs = zip(rings, rings[1:] + (rings[:1] if closed else []))
    for (za, loop_a), (zb, loop_b) in pairs:
        for i in range(max(len(loop_a), len(loop_b))):
            a = (*loop_a[i % len(loop_a)], za)
            b = (*loop_a[(i + 1) % len(loop_a)], za)
            c = (*loop_b[(i + 1) % len(loop_b)], zb)
            d = (*loop_b[i % len(loop_b)], zb)
            surface.triangle(a, b, c)
            surface.triangle(a, c, d)
    return surface.mesh(name, color, origin, rotation)


def box(name, color, center, size, radius=0):
    width, length, height = size
    loop = rect(width, length, radius=radius)
    return profile(name, color, [(-height / 2, loop), (height / 2, loop)], center)


def cylinder(name, color, radius, low, high, origin=(0, 0, 0), rotation=IDENTITY,
             n=48, chamfer=0):
    stations = [(low, radius), (high, radius)]
    if chamfer:
        stations = [(low, radius - chamfer), (low + chamfer, radius),
                    (high - chamfer, radius), (high, radius - chamfer)]
    return profile(name, color, [(z, circle(r, n=n)) for z, r in stations], origin, rotation)


def lathe(name, color, stations, origin=(0, 0, 0), rotation=IDENTITY, n=48, closed=False):
    rings = [(z, circle(r, n=n) if r > 0 else np.zeros((1, 2))) for z, r in stations]
    return profile(name, color, rings, origin, rotation, closed)


def sphere(name, color, center, radius, n=48, latitudes=24):
    angles = np.linspace(-np.pi / 2, np.pi / 2, latitudes + 1)
    return lathe(name, color, [(radius * np.sin(a), radius * np.cos(a) if abs(a) < 1.57 else 0)
                               for a in angles], center, n=n, closed=True)


def tube(name, color, outer, inner, low, high, origin=(0, 0, 0), rotation=IDENTITY, n=48):
    return lathe(name, color, [(low, outer), (high, outer), (high, inner), (low, inner)],
                 origin, rotation, n, closed=True)


def swept_wire(name, color, path, radius, sides=10):
    """Sweep a round section along a smooth spring centreline."""
    path = np.asarray(path)
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1)[:, None]
    first = np.cross(tangent, [0, 0, 1])
    first /= np.linalg.norm(first, axis=1)[:, None]
    second = np.cross(tangent, first)
    ring = circle(radius, n=sides)
    points = path[:, None] + first[:, None] * ring[:, 0, None] + second[:, None] * ring[:, 1, None]
    surface = Surface()
    for a, b in zip(points, points[1:]):
        for i in range(sides):
            j = (i + 1) % sides
            surface.triangle(a[i], a[j], b[j])
            surface.triangle(a[i], b[j], b[i])
    for i in range(sides):
        j = (i + 1) % sides
        surface.triangle(path[0], points[0, j], points[0, i])
        surface.triangle(path[-1], points[-1, i], points[-1, j])
    return surface.mesh(name, color)
