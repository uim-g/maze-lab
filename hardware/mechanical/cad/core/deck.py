"""Continuous deck surfaces with heat-set bosses and a stepped caster seat."""
from .mesh_builder import Plane, Surface, circle

INSERT_RADIUS = 2.4


def loops_at(points, radius):
    return [circle(radius, p, n=24) for p in points]


def make_deck(name, color, outline, lower_holes, upper_holes, through=(), bosses=(),
              underside_bosses=(), pocket=None):
    surface = Surface()
    top_rims = loops_at(bosses, 4)
    top_bores = loops_at(bosses, INSERT_RADIUS)
    bottom_rims = loops_at(underside_bosses, 4)
    bottom_bores = loops_at(underside_bosses, INSERT_RADIUS)
    minor = loops_at(underside_bosses, 1.65)
    pocket_holes = [] if pocket is None else [pocket[1], *pocket[2]]
    low_cuts = [*lower_holes, *through]
    high_cuts = [*upper_holes, *through]
    low_loops = [outline, *low_cuts, *bottom_rims, *minor, *pocket_holes]
    high_loops = [outline, *high_cuts, *top_rims, *minor]
    if pocket:
        high_loops.append(pocket[0])
    low = Plane(0, low_loops)
    high = Plane(3, high_loops)
    low.cap(surface, [outline, *low_cuts, *bottom_rims, *pocket_holes], False)
    high.cap(surface, high_loops)
    surface.wall(low, high, outline, outline)
    for a, b in zip(low_cuts, high_cuts, strict=True):
        surface.wall(low, high, a, b, False)
    if pocket:
        opening, central, ears = pocket
        step = Plane(2.2, [opening, central, *ears])
        step.cap(surface, [opening, central, *ears])
        surface.wall(step, high, opening, opening, False)
        for loop in pocket_holes:
            surface.wall(low, step, loop, loop, False)
    if bosses:
        tip = Plane(6, [*top_rims, *top_bores])
        floor = Plane(1.75, top_bores)
        for rim, bore in zip(top_rims, top_bores, strict=True):
            surface.wall(high, tip, rim, rim)
            surface.wall(floor, tip, bore, bore, False)
            tip.cap(surface, [rim, bore])
            floor.cap(surface, [bore])
    if underside_bosses:
        tip = Plane(-3, [*bottom_rims, *bottom_bores])
        step = Plane(1.25, [*bottom_bores, *minor])
        for rim, bore, hole in zip(bottom_rims, bottom_bores, minor, strict=True):
            surface.wall(tip, low, rim, rim)
            surface.wall(tip, step, bore, bore, False)
            surface.wall(step, high, hole, hole, False)
            tip.cap(surface, [rim, bore], False)
            step.cap(surface, [bore, hole], False)
    return surface.mesh(name, color)
