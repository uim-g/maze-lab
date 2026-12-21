import numpy as np

from core.electronics import pcb, shifted, shroud, smd
from core.finish import BLACK, BOARD, NICKEL, STEEL, ZINC
from core.mesh_builder import Plane, Surface, circle, cylinder, d_profile, lathe, profile


def build():
    face = circle(12.4, n=96)
    pilot = circle(3.5, n=48)
    holes = [circle(1.45, (x, 0), n=24) for x in (-8.5, 8.5)]
    throat = circle(1.55, n=48)
    back = Plane(-18.75, [face])
    front = Plane(0, [face, *holes, pilot])
    floor = Plane(-4.2, holes)
    step = Plane(2.7, [pilot, throat])
    shaft_floor = Plane(0.1, [throat])
    gear = Surface()
    back.cap(gear, [face], False)
    front.cap(gear, [face, *holes, pilot])
    gear.wall(back, front, face, face)
    gear.wall(front, step, pilot, pilot)
    step.cap(gear, [pilot, throat])
    gear.wall(shaft_floor, step, throat, throat, False)
    shaft_floor.cap(gear, [throat])
    for hole in holes:
        gear.wall(floor, front, hole, hole, False)
        floor.cap(gear, [hole])

    shaft = d_profile(1.5, 1.0)
    parts = [
        gear.mesh("MC310 / zinc gearhead, Ø7 register and 2×M3", ZINC),
        profile("MC310 / Ø3 D output shaft", NICKEL,
                [(0.1, shaft), (10.85, shaft), (11, shaft * 0.93)]),
        lathe("MC310 / motor can", STEEL,
              [(-38.05, 11.7), (-37.7, 12.1), (-19.55, 12.1), (-19.25, 11.8)], n=96),
        cylinder("MC310 / rolled gear-case seam", ZINC, 12.24, -19.25, -18.75, n=96, chamfer=0.11),
        lathe("MC310 / black encoder retaining cap", BLACK,
              [(-42.95, 10.9), (-42.65, 11.75), (-38.05, 11.75)], n=80),
        cylinder("MC310 / encoder magnet", "#39363A", 3.25, -45.0, -43.75, n=64, chamfer=0.15),
        *pcb("MC310 / Hall encoder", BOARD, circle(10.8, n=64), [], -43.75, 0.8),
        *smd("MC310 / Hall IC", -4.6, -7.9, -44.35, 2.1, 1.15, 0.60),
        *smd("MC310 / Hall IC", 4.6, -7.9, -44.35, 2.1, 1.15, 0.60),
    ]
    # side-exit PH, radial opening. Motor thickness in axial direction is kept at 47.4.
    from core.mesh_builder import rect,plate,box
    up=np.array([[1,0,0],[0,0,-1],[0,1,0]])
    parts.append(plate("MC310 / PH2.0 radial shroud", "#F0EFE5",rect(14,3.65,radius=.2),3.5,9.6,
                       [rect(12.55,2.6)],origin=(0,0,-45.575),rotation=up))
    parts.append(box("MC310 / PH seat","#F0EFE5",(0,3.88,-45.575),(12.55,.76,2.6)))
    for x in [-5,-3,-1,1,3,5]:
        parts.append(box("MC310 / PH pin",NICKEL,(x,5.9,-45.575),(.45,3.2,.45)))
    return parts
