"""Build all standalone hardware models and the layered maze robot assembly."""
from pathlib import Path
import sys

sys.dont_write_bytecode = True

import numpy as np

from core.layout import (
    AXLE_Z, BATTERY_Y, BOTTOM_Z, BRACKET_HOLES, CARRIER_X, CARRIER_Y, CASTER_HOLES, CASTER_Y,
    DRIVER_Y, IR_MOUNTS, IR_ORIGIN_Y, POSTS, TOP_BOARDS, TOP_Z,
)
from core.finish import NICKEL
from core.mesh_builder import AXIS_X, circle, plate, tube
from core.writer_3mf import Instance, Object, group, transform, write
from parts import (
    battery_2s_18650, bottom_plate, caster_cy12a, custom_carrier_pcb, esp32_s3_devkit,
    ir_sensor_8ch, motor_driver_at8236, motor_mc310, mpu6050_gy521, standoffs_fasteners,
    top_plate, u_bracket, wheel_65mm,
)

OUTPUT = Path(__file__).resolve().parent / "output"
PARTS = (
    (bottom_plate, "Bottom plate"),
    (top_plate, "Top plate"),
    (motor_mc310, "MC310 motor"),
    (u_bracket, "U-bracket"),
    (wheel_65mm, "65 mm wheel"),
    (caster_cy12a, "CY-12A caster"),
    (ir_sensor_8ch, "YB-MUX04-2.0 infrared sensor"),
    (motor_driver_at8236, "AT8236 driver"),
    (custom_carrier_pcb, "Custom carrier PCB"),
    (esp32_s3_devkit, "YD-ESP32-S3"),
    (mpu6050_gy521, "GY-521 MPU6050"),
    (battery_2s_18650, "2S 18650 battery holder"),
    (standoffs_fasteners, "Standoffs and fasteners"),
)
FLIP_X = np.diag([1, -1, -1])
FLIP_Y = np.diag([-1, 1, -1])
TURN_Z = np.diag([-1, -1, 1])


def instance(obj, xyz=(0, 0, 0), rotation=np.eye(3)):
    return Instance(obj, transform(rotation, xyz))


def side_instance(obj, label, xyz, rotation):
    return Instance(Object(label, children=(instance(obj, xyz, rotation),)))


def hardware():
    post = group("M3 × 30 brass post", [standoffs_fasteners.post()])
    insert = group("M3 heat-set insert", [standoffs_fasteners.insert()])
    shim = group("Caster 0.5 mm shim", [standoffs_fasteners.shim()])
    ir_shim = group("IR 0.8 mm shim", [tube("IR / levelling washer", NICKEL, 2.55, 1.5, 0, 0.8, n=36)])
    deck_screw = group("M3 deck socket screw", standoffs_fasteners.screw(5.4, 2.1, 2.6))
    motor_screw = group("M3 motor socket screw", standoffs_fasteners.screw(5.4, 1.65, 2.65))
    pcb_screw = group("M3 low PCB socket screw", standoffs_fasteners.screw(4.8, 1.85, 2.40))
    low_screw = group("M3 low socket screw", standoffs_fasteners.screw(4.4, 1.75, 2.4))
    washer = group("M3 underside washer", [tube("Caster / underside washer", NICKEL, 2.7, 1.55, 0, 0.55, n=32)])
    caster_screw = group("Caster mounting screw", standoffs_fasteners.screw(6.2, 2.1, 2.7))
    nut = group("M3 underside retaining nut", [plate("Caster / hex locknut", NICKEL, circle(3.17, n=6), 0, 2.15, [circle(1.53, n=36)])])
    hardware_instances = []
    for x, y in POSTS:
        hardware_instances += [instance(post, (x, y, 17.5)), instance(insert, (x, y, 13.25)),
                               instance(deck_screw, (x, y, 45.1))]
    for x, y in TOP_BOARDS:
        hardware_instances += [instance(insert, (x, y, 49.25)), instance(pcb_screw, (x, y, 50.3))]
    for x, y in BRACKET_HOLES:
        hardware_instances += [instance(insert, (x, y, 8.5)), instance(deck_screw, (x, y, 11.1))]
    for x, y in CASTER_HOLES:
        hardware_instances += [instance(shim, (x, y, 13.7)), instance(washer, (x, y, 10.95)),
                               instance(nut, (x, y, 8.8)), instance(caster_screw, (x, y, 8.8))]
    for x, y in IR_MOUNTS:
        hardware_instances += [instance(ir_shim, (x, y, 17.5)), instance(insert, (x, y, 13.25)),
                               instance(low_screw, (x, y, 15.5))]
    for side in (-1, 1):
        rotation = AXIS_X if side == 1 else AXIS_X @ TURN_Z
        for y in (-8.5, 8.5):
            hardware_instances.append(instance(motor_screw, (side * 45.6, y, AXLE_Z), rotation))
    # Bottom-to-post retaining screws are captured in the female posts.
    post_screw = group("M3 brass-post stud", [tube("M3 / post threaded-shank envelope", NICKEL, 1.43, 0.55,
                                                  0, 7, n=36)])
    hardware_instances.extend(instance(post_screw, (x, y, 14.5)) for x, y in POSTS)
    return Object("Standoffs and fasteners", children=tuple(hardware_instances))


def assembly(objects):
    bottom, top, motor, bracket, wheel, caster, ir, driver, carrier, esp, imu, battery, _ = objects
    right = AXIS_X
    left = AXIS_X @ TURN_Z
    board_z = TOP_Z + 6
    socket_plane = board_z + 1.64 + 7.1
    controller_z = socket_plane + 2.15
    return Object("IEEE Maze Season 4 · Dual deck robot", children=(
        instance(bottom, (0, 0, BOTTOM_Z)),
        instance(top, (0, 0, TOP_Z)),
        side_instance(motor, "Left MC310 motor", (-49, 0, AXLE_Z), left),
        side_instance(motor, "Right MC310 motor", (49, 0, AXLE_Z), right),
        instance(bracket, (0, 0, BOTTOM_Z + 3)),
        side_instance(wheel, "Left 65 mm wheel", (-51.5, 0, AXLE_Z), left),
        side_instance(wheel, "Right 65 mm wheel", (51.5, 0, AXLE_Z), right),
        instance(caster, (0, CASTER_Y, 0)),
        instance(ir, (0, IR_ORIGIN_Y, 18.3), FLIP_Y),
        instance(driver, (0, DRIVER_Y, board_z), TURN_Z),
        instance(carrier, (CARRIER_X, CARRIER_Y, board_z)),
        instance(esp, (CARRIER_X + custom_carrier_pcb.ESP_X, CARRIER_Y + custom_carrier_pcb.ESP_Y, controller_z)),
        instance(imu, (CARRIER_X + custom_carrier_pcb.MPU_X, CARRIER_Y + custom_carrier_pcb.MPU_Y, controller_z)),
        instance(battery, (0, BATTERY_Y, TOP_Z), FLIP_X),
        Instance(hardware()),
    ))


def main():
    (OUTPUT / "parts").mkdir(parents=True, exist_ok=True)
    objects = []
    for index, (module, label) in enumerate(PARTS, 1):
        pieces = module.build()
        obj = group(label, pieces)
        lo = np.min([mesh.vertices.min(axis=0) for mesh in pieces], axis=0)
        path = OUTPUT / "parts" / f"{index:02}_{module.__name__.split('.')[-1]}.3mf"
        write(path, obj, transform(offset=-lo))
        objects.append(obj)
        print(f"{path.relative_to(OUTPUT)}  {sum(len(m.faces) for m in pieces):,} triangles", flush=True)
    path = OUTPUT / "maze_robot_assembly.3mf"
    write(path, assembly(objects))
    print(path.name, flush=True)


if __name__ == "__main__":
    main()
