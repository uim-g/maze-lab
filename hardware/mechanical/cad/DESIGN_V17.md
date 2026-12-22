[简体中文](DESIGN_V17_CN.md) · [Files and viewer](README.md)

# V17 engineering notes

V17 freezes the mechanical design and assembly model. The Rev.B carrier circuit and production files are unchanged. All dimensions are in millimetres. The origin is the ground projection of the drive axle midpoint. X points right, Y forward and Z up.

## Revision history

| Revision | Decisions |
|---|---|
| V14 to V15 | Rotate the eight-channel IR module 180° to keep the factory right-angle header. Correct the two PH2.0 sockets and use image-derived 6.2 × 10.4 sensor housings. Route the 12-pin plug past the caster. Keep eight flared openings and shared shroud walls. |
| V16 | Correct both rows of the J4 harness, driver sockets, motor plugs, component positions, ESP32 ports and switches, and the nominal 25 mm U-bracket height. Keep Rev.B pin 1 aligned with AIN1 and pin 2 with BIN1. Pin 12 carries 5 V, pins 13 and 14 are ground and pins 9 and 11 are open on the carrier. Verify the actual cable with power off. |
| V17 layout | Move the optical line back 5, extend the battery-window ribs and replace eight short nylon posts with integral bosses. Raise the bosses from the initial 6.5 to 8 for wire clearance. Raise the battery holder 6 to sit flush against the underside. |
| V17 cutouts | Replace two upper X patterns with one rectangular X. The three small rear openings became a single slot, then merged with the middle of the motor mount into a larger flush X. Keep solid material above the battery and dedicated cable and strap slots. |
| V17 ribs | Compare the original multi-rib layout with two rails alone and two rails plus one cross rib. Select the last configuration, option B, retaining support between the upper X and IR slot. |
| V17 routing | Fix pinched cross-sections, join conductors into ribbons between connectors, and adjust twist, bending and sag. |

## Assembly datums

Both decks measure 100 × 175 with a 3 thick base and R7 corners. The lower base spans Z=11.5–14.5 and the upper base Z=49.5–52.5. Four M3×35 female-to-female nylon posts sit at X=±42 and Y=−26 or 129. Both boards start at Z=60.5. The carrier mounts at X=±36 and Y=54 or 122. The driver mounts at X=±29 and Y=−27.5 or 21.5.

The model uses twelve M3×4×4.5 heat-set inserts with opposing knurls. Eight support the carrier and driver, two hold the battery tray and two fasten the IR module. Test insert fit on a printed sample before assembly.

## Lower deck

![Rear cutout](Rear_X.png)

The window spans X=±25 and Y=−30.75 to 8. Four R2 triangular openings leave a 5 wide X flush with the 3 thick base. It leaves 4.25 at the tail, 6 to the battery window and at least 5.3 to the edges of the four motor mounting holes. The bracket underside sits at Z=14.5. It loses about 699 mm² of contact area compared with the earlier continuous slot. Check bolt seating and torsional stiffness on the printed chassis.

[Bracket overlay](Bracket_X.png) · [Bottom deck](01_Bottom_V17.3mf)

The 81 × 43 battery window is centred at (0,35.5). Its two 5 high ribs now run from Y=13 to 69 instead of 62. Each end uses a 10 long smoothstep ramp, formerly 4, with a 36 long plateau. Gussets sit at Y=24, 35, 46 and 57 on both sides. The motor end clears the bracket by about 0.5. The other end clears the shroud by 2.85.

The sensor line moved from Y=84.95 to 79.95 along with the module, eight openings, shroud, mounting bosses, plug and leads. The bosses are at (±13.3,97.43). Each aperture flares from 8 × 13 to 9.2 × 15. Verify optical height, channel order and intersection timing on the robot.

## Upper deck

![Rib layout and longitudinal profile](Top_Ribs.png)

The rectangular X is centred at (0,101) in a 64 × 30 region. Diagonal webs are 4 wide with R1.5 opening corners. Rails at X=±36 span Y=−27.5 to 122. A single transverse rib at Y=79.3 bridges the rails. The motor-slot frame, short driver boss links and IR slot end ribs were removed. Longitudinal ribs rise 2.4, the cross rib 2.0. Both have a 2.5 body, 3.4 foot, R0.45 root and chamfered crown. The exposed rail ends rise over 8 using a smooth S profile. The opposite ends meet the front bosses.

Print the [top deck](02_Top_V17.3mf) flat with bosses up. Eight Ø9 bosses have R1 roots and nominal Ø4 × 5.5 blind holes. An M3×6 screw through a 0.5 washer and 1.6 board has about 3.9 nominal thread engagement. The eight short posts and underside screws are omitted.

The two battery bosses project 4.5 above the deck between boards on 55.4 centres. Their 5.5 deep holes open underneath and leave 2 of material at the top. Check bridging during printing. Seat inserts flush or slightly recessed. Use low-head M3×6 screws and retain the 20 wide strap. Check cell wrappers, contacts and lead bends. The strap slots are 24 × 4. Motor slots are 22 × 10, the power hole is Ø6 and the 38 × 10 R1.5 IR slot remains at (−11.5,71.5).

## Wiring and checks

[Motor plug detail](Motor_6P.png) · [Complete assembly](03_Assembly_V17.3mf)

Each motor uses one 6-core ribbon. The 12-core IR ribbon and 14-core J4 ribbon separate at the plugs. J4 fans into two rows. Battery leads remain separate. Nominal ribbon pitches are 1.18 for motor and driver and 1.20 for IR. All 80 endpoints of the 40 leads were checked against their previous coordinates.

The driver ribbon, exposed motor loops and controller end of the IR ribbon use a simplified static elastic rod model with fixed exit directions, estimated slack, bending, stretch, gravity and routing constraints. Smooth sag curves approximate the battery wires and suspended IR span. The motor loops use slightly different slack and extend up to 9.68 beyond the tail. Cable stiffness, springback, spare length and actual pin order require physical verification.

For clearance checks, 82 Rev.B through-hole positions and 38 modeled driver contacts use Ø2.5 cylinders projecting 3 below the boards. The rails leave 5.6 to the board plane and at least 2.6 to those projections. The horizontal IR and motor runs are at Z=55.575 and 55.0. At approximate wire diameters of 1.04 and 1.06, IR clearance to both the assumed pins and strap is about 1.41. Motor clearance to driver pins is about 1.98. Check unmodeled switch and terminal leads, extra components, actual insulation and strap thickness before use.

The two X patterns remove about 4.074 cm³ from the upper deck and 3.932 cm³ from the lower deck compared with solid regions. Option B saves another 0.877 cm³ over the earlier upper rib layout. The rear X removes 1.538 cm³ more than the slot alone. Use identical slicer settings to compare printed mass.

The 20 files comprise two watertight, single-body decks, the full assembly and 17 component groups. The assembly has 19 groups, 1,310 solids, 841,446 triangles and 66 display materials. The viewer embeds matching meshes. The only positive-volume overlaps found were the intended knurled insert fits. The full envelope is 155 × 184.68 × 94.08. The tallest rigid component reaches 76.27 and the motor leads reach 82.69. Print tolerances, load strength, vibration and driving performance remain untested.
