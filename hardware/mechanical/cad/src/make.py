from pathlib import Path
import numpy as np
from core.mesh_builder import *
from core.finish import *
from core.electronics import shifted
from core.writer_3mf import group, Object,Instance,write,transform
from parts import bottom_plate,top_plate,motor_mc310,u_bracket,wheel_65mm,caster_cy12a,ir_sensor_8ch,motor_driver_at8236,custom_carrier_pcb,esp32_s3_devkit,mpu6050_gy521,battery_2s_18650,standoffs_fasteners as fast
from solids import poly,mesh
out=Path(__file__).resolve().parents[1]
I=np.eye(3); FX=np.diag([1,-1,-1]);FY=np.diag([-1,1,-1]);Z=np.diag([-1,-1,1])
clockwise=np.array([[0,-1,0],[1,0,0],[0,0,1]])
def hardware():
 p=[]
 def screw(x,y,z,L,h=3,down=False):
  p.extend(shifted(fast.screw(L,h), (x,y,z+L if down else z-L), FX if down else I))
 def washer(x,y,z,h,r=3,col=NICKEL):
  p.append(tube('M3 washer',col,r,1.57,z,z+h,(x,y,0)))
 def nut(x,y,z):
  p.append(plate('M3 nut',STEEL,circle(3.17,n=6),z-2.4,z,[circle(1.51)],origin=(x,y,0)))
 for i in [-1,1]:
  for y in [-26,129]:
   x=i*42;p.extend(shifted([fast.post()],(x,y,14.5)))
   screw(x,y,11.5,8,down=True);screw(x,y,52.505,8)
  for x,y in [(i*29,-27.5),(i*29,21.5),(i*36,54),(i*36,122)]:
   washer(x,y,52.5,.5);washer(x,y,60.64,2,2.7,WHITE)
   p.append(plate('M3 x 6 nylon',WHITE,circle(3.175,n=6),53,59,[circle(1.53)],origin=(x,y,0)))
   screw(x,y,62.64,6);screw(x,y,49.495,6,down=True)
  for y in [-8.5,8.5]:
   screw(32*i,y,16.5,8);nut(32*i,y,11.5)
   p.extend(shifted(fast.screw(6,2.4,2.65),(45*i,y,32.5),AXIS_X if i==1 else AXIS_X@Z))
  x=i*17.5
  washer(x,121,13.7,.5,3);washer(x,121,15,.5,3)
  screw(x,121,15.5,8);nut(x,121,11.5)
  x=i*13.3;washer(x,70.8,20,.8,2.6,WHITE)
  p.extend(shifted([fast.insert()],(x,70.8,16)))
  screw(x,70.8,22.4,6)
  p.extend(shifted([fast.insert()],(i*27.7,35.5,43.5)))
  screw(i*27.7,35.5,41.7,6,1.3,True)
 return p
def strap():
 # conform sides around holder
 outer=[(11.36,48),(11.36,53.65),(59.64,53.65),(59.64,48),(56.7,28),(51,21.9),(20,21.9),(14.3,28)]
 inner=[(12.51,48.1),(12.51,52.5),(58.49,52.5),(58.49,48.1),(55.55,28.6),(50.4,23.04),(20.6,23.04),(15.45,28.6)]
 return [mesh((poly(outer)-poly(inner)).extrude(20).rotate((90,0,90)).translate((-10,0,0)),'20mm hook and loop belt','#53402E'),box('Closure','#84603D',(0,35.5,21.4),(20,23,1),.4)]
def harness():
 p=[]
 def wire(n,c,pts,r):
  v=np.array(pts,float)
  for _ in range(3):v=np.vstack((v[0],np.stack([.75*v[:-1]+.25*v[1:],.25*v[:-1]+.75*v[1:]],axis=1).reshape(-1,3),v[-1]))
  # local X,Y reversed via proper rotation to avoid vertical initial tangent
  rot=AXIS_X
  p.extend(shifted([swept_wire(n,c,v@rot,r,12)],(0,0,0),rot.T))
 colors=['#C43830','#262936','#E6AB37','#EEEADD','#418688','#366595']
 for name,x,y,z in [('IR 12P plug',-5.08,66.15,26.15),('J3 return plug',-11.5,56.2,63.5)]:
  p.append(plate(name,BLACK,rect(30.48,2.54,(x,y),radius=.35),z,z+12.4,[rect(.83,.83,(x+2.54*(i-5.5),y)) for i in range(12)]))

 for j in range(12):
  x=-19.05+j*2.54;u=x-6.42
  wire('IR 12P',colors[j%6],[(x,66.15,38.55),(x,66.15,54.9),(x,66.15,56),(u,44,56),(u,43,62),(u,43,80),(u,56.2,80),(u,56.2,75.9)],.52)
 for i,x in [(-1,-13.3),(1,12.3)]:
  p.append(box('Motor 6P plug',WHITE,(x,-27.1,70.55),(15.6,3.8,5),.4))
  p.append(box("Motor PH plug",WHITE,(i*3.425,0,43.2),(2.4,12.4,5.8),.2))
  for j in range(6):
   u=x+2.54*(j-2.5)
   h=j if i==1 else 5-j
   y=h*2-5
   wire('6P motor lead',colors[j],[(i*3.425,y,46.1),(i*3.425,y,47.5),(u,y,47.5),(u,-19.5,47.5),(u,-19.5,55.5),(u,-35.5,55.5),(u,-39,59),(u,-39,78),(u,-27.1,78),(u,-27.1,73.05)],.53)
 # J4 and DRIVER housings and 14 paths. Routing envelope only, not a pin map.
 for x,y,vertical in [(20,56.2,False),(-28,5,True)]:
  holes=[rect(.84,.84,(x+(j if vertical else k),y+(k if vertical else j))) for j in [-1.27,1.27] for k in [2.54*(a-3) for a in range(7)]]
  p.append(plate('2x7 ribbon connector',BLACK,rect(6 if vertical else 18,18 if vertical else 6,(x,y),.4),63.6,73,holes))
 for r in [-1,1]:
  for j in range(7):
   off=(j-3)*2.54
   z=78.2+r*1.1
   wire('DRIVER ribbon',RED if j==0 else '#929DA9',[(20+off,56.2+r*1.27,73),(20+off,56.2+r*1.27,z),(19+off,34,z),(-10,6-off,z),(-28-r*1.27,5-off,z),(-28-r*1.27,5-off,73)],.54)
 for j in [-1,1]:
  wire('VIN',RED if j==1 else BLACK,[(43,35.5+j*9.55,40.275),(44.1,35.5+j*9.55,40.275),(45.5+j*1.5,35.5+j*9.55,40.275),(45.5+j*1.5,16,47.2),(45.5+j*1.5,-8,47.2),(42,-15-j*1.22,47.2),(42,-15-j*1.22,59),(42,-15.3-j*2.54,66),(33,-15.3-j*2.54,66)],.8)
 return p
def build():
 data={}
 def place(name,ms,t=(0,0,0),rotation=I):
  data[name]=list(shifted(ms,t,rotation))
 place('Bottom plate',bottom_plate.build(),(0,0,11.5))
 place('Top plate',top_plate.build(),(0,0,52.5),FY)
 place('CY-12A caster',caster_cy12a.build(),(0,121,0))
 place('U-bracket',u_bracket.build(),(0,0,14.5))
 for i,n,rot in [(1,'Right',AXIS_X),(-1,'Left',AXIS_X@Z)]:
  place(n+' MC310 motor',motor_mc310.build(),(49*i,0,32.5),rot)
  place(n+' 65 mm wheel',wheel_65mm.build(),(51.5*i,0,32.5),rot)
 place('YB-MUX04-2.0 infrared sensor',ir_sensor_8ch.build(),(0,74.4,20.8),FY)
 place('2S 18650 battery holder',battery_2s_18650.build(),(0,35.5,43.5),FX)
 place('20mm retention strap',strap())
 place('AT8236 driver',motor_driver_at8236.build(),(0,-3,59),Z)
 place('Custom carrier PCB',custom_carrier_pcb.build(),(0,88,59))
 place('YD-ESP32-S3',esp32_s3_devkit.build(),(8.5,78.3,69.89))
 place('GY-521 MPU6050',mpu6050_gy521.build(),(-30.4,106.2,69.89),clockwise)
 place('OLED indicative',custom_carrier_pcb.oled(),(-5.5,108.5,69.89))
 place('Standoffs and fasteners',hardware())
 place('Cable routes',harness())
 return data
if __name__=='__main__':
 import pickle
 data=build()
 pickle.dump(data,open('/private/tmp/m14cache','wb'))
 for k,v in data.items():
  a=np.vstack([x.vertices for x in v]);print(k,len(v),np.round(a.min(0),3),np.round(a.max(0),3))
