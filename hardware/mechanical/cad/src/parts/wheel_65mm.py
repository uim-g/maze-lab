import numpy as np

from core.finish import BLACK, BRASS, RUBBER
from core.mesh_builder import circle, d_profile, lathe, plate, profile


def hexagon(across_flats, n=96):
    angles = np.arange(n) * 2 * np.pi / n
    sector = (angles + np.pi / 6) % (np.pi / 3) - np.pi / 6
    radii = across_flats / (2 * np.cos(sector))
    return np.round(circle(1, n=n) * radii[:, None], 9)


def build():
    n = 384
    angle = np.arange(n) * 2 * np.pi / n
    direction = np.column_stack((np.cos(angle), np.sin(angle)))
    rings = [(0, direction * 29.7), (1.0, direction * 31.4)]
    for row, z in enumerate((3.4, 8.15, 13.0, 17.85, 22.6)):
        phase = row % 2 * 1.5
        for dz, drift in ((-2.35, -0.8), (-1.65, -0.45), (1.65, 0.45), (2.35, 0.8)):
            tooth = (np.arange(n) + phase + drift) % 8
            crown = np.clip(np.minimum(tooth, 8 - tooth) - 2.05, 0, 1)
            amplitude = 0.25 if abs(dz) > 2 else 1.1
            rings.append((z + dz, direction * (31.4 + amplitude * (1 - crown[:, None]))))
    # Shoulder stations and a flat crown sample retain the exact 65 mm contact diameter.
    rings.sort(key=lambda ring: ring[0])
    rings.extend([(25.35, direction * 31.1), (26, direction * 29.7),
                  (26, direction * 27.3), (24.8, direction * 27.0),
                  (1.2, direction * 27.0), (0, direction * 27.3)])
    # The centre station has full-radius lugs on the four cardinal directions.
    crown = np.where(np.arange(n) % 8 == 0, 32.5, 31.40)
    insert = next(i for i, (z, _) in enumerate(rings) if z > 13)
    rings.insert(insert, (13, direction * crown[:, None]))
    parts = [
        profile("Wheel / five-row moulded rubber tread", RUBBER, rings, closed=True),
        lathe("Wheel / black bead rim", BLACK,
              [(0.8, 26.98), (25.2, 26.98), (26, 26.3), (26, 23.0), (0.8, 23.0)],
              n=96, closed=True),
        profile("Wheel / hub with AF12 blind hex socket, inset 8.8", BLACK,
                [(8.8, circle(7.8, n=96)), (20.5, circle(8.15, n=96)),
                 (24.7, circle(7.0, n=96)), (24.7, np.zeros((1, 2))),
                 (15.35, np.zeros((1, 2))), (15.35, hexagon(12)), (8.8, hexagon(12))], closed=True)
    ]
    for t in np.arange(10) * 2 * np.pi / 10:
        spoke = np.array([[7.7, -1.38], [10.5, -1.20], [23, -1.9], [23, 1.9], [10.5, 1.2], [7.7, 1.38]])
        rotation = np.array([[np.cos(t), np.sin(t)], [-np.sin(t), np.cos(t)]])
        parts.append(plate("Wheel / black radial spoke", BLACK, np.round(spoke @ rotation, 9), 20.5, 23.8))
    outer = hexagon(11.9)
    bore = d_profile(1.54, 1.04, n=96)
    # 8.8 is the inset from the tyre inner edge, not the socket depth.
    shaft=circle(3.7,n=96)
    parts.append(profile("Wheel / AF12 extension coupler (nominal)",BRASS,
                       [(0.45,shaft),(8.82,shaft),(8.82,outer*.98),(9.04,outer),
                        (15.0,outer),(15.25,outer*.96),(15.25,bore),(.45,bore)],closed=True))
    from solids import add,mesh,md,M
    rim=add([M(md.Mesh64(q.vertices.copy(),q.faces.astype('uint64'))) for q in parts[1:-1]]).simplify(1e-6)
    return [parts[0],mesh(rim,"Wheel / ten-spoke rim",BLACK),parts[-1]]
