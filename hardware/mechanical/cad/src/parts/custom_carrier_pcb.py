"""Rev.B. Import drill data and vector silkscreen from the archived board."""
from zipfile import ZipFile
from pathlib import Path
import re
import numpy as np
from core.finish import *
from core.electronics import pads,button,male,female,smd
from core.mesh_builder import box,cylinder,tube
from solids import block,cyl,mesh,cut,C
def gerber():
 repo_gerber=Path(__file__).resolve().parents[4]/'electronics'/'pcb'/'Gerber_BHB_v1.0_RevB_FINAL.zip'
 f=repo_gerber if repo_gerber.exists() else Path(__file__).resolve().parents[1]/'revb_inputs.zip'
 return ZipFile(f)
def build():
 z=gerber()
 drills=[]
 for s in z.read('Drill_PTH_Through.DRL').decode().splitlines():
  if re.fullmatch('T..',s):tool=int(s[1:])
  elif s.startswith('X'):
   x,y=map(float,s[1:].split('Y'))
   drills.append((x-40,y+38,[0,.15,.152525,.225,.510005,.524995,.55][tool]))
 holes=[cyl(x,y,-.1,r,2,24) for x,y,r in drills]
 holes.extend(cyl(x,y,-.1,1.6,2) for x in (-36,36) for y in (-34,34))
 p=[mesh(cut(block(0,0,0,80,76,1.6,2),holes),'BHB Rev.B / FR4 80x76 / production holes','#065B4A')]
 # Outline paths from filled G36/G37 regions including university crest and legend.
 data=z.read('Gerber_TopSilkscreenLayer.GTO').decode()
 rings=[]
 for region in re.findall('G36[*](.*?)G37[*]',data,re.S):
  loop=[(int(x)/1e5-40,38+int(y)/1e5) for x,y in re.findall(r'X(-?\d+)Y(-?\d+)',region)]
  if len(loop)>2:rings.append(np.array(loop))
 silk=max((C(rings),C([r[::-1] for r in rings])),key=lambda s:s.area()).simplify(.045)
 p.append(mesh(silk.extrude(.015).translate((0,0,1.6)),'Rev.B / Gerber silkscreen',WHITE))
 for x,y,r in drills:
  if r>.45:p+=pads('ENIG',[(x,y)],1.6,GOLD,.86,r)
 for y in [3,-22.4]:p+=female('ESP32 22P',8.5,y,1.64,22)
 p+=female('GY521 J5',-36.2,18.2,1.64,8,axis='y')
 p+=female('OLED J6',-5.5,9,1.64,4)
 p+=male('J3 IR',-11.5,-31.8,.15,9.8,1.64,12)
 p+=male('J4 DRIVER',20,-31.8,.15,9.8,1.64,7,2)
 for x,y in [(24,28.5),(24,12.5),(14,20.5),(34,20.5),(-34.5,-3.5),(-34.5,-18.5)]:p+=button('SW / navigation + IR',x,y,1.62,6)
 p+=[tube('BZ1 housing',BLACK,3.75,.95,1.62,4.12,(-11,-9,0)),cylinder('BZ1 diaphragm',GOLD,.95,1.62,3.85,(-11,-9,0))]
 for x in [21,30]:p+=smd('220uF',x,-9,1.62,4.2,6.2,2.9,'#393732')
 p+=smd('SS34',18.5,-17.2,1.62,5.8,2.5,2.3)
 for x,y in [(-34,27),(-31,27),(-18,15),(-15,15),(-12,15),(-8,15),(-4,15),(-3.8,-10),(0,-8)]:p+=smd('passive',x,y,1.62,1.6,.85,.6,BRASS)
 return p
def oled():
 p=[mesh(cut(block(0,0,0,27,27.8,1.4,1.2),[cyl(x,y,-.1,1.2,2) for x in (-11.25,11.25) for y in (-11.6,11.6)]+[cyl(x,-11.5,-.1,.5,2) for x in (-3.81,-1.27,1.27,3.81)]),'SSD1306 / illustrative PCB','#224F79')]
 p+=male('OLED 4P',0,-11.5,-5.7,1.7,-2.15,4)
 p+=[box('OLED glass',BLACK,(0,.3,2.15),(26,17,1.5),.55),box('OLED active area','#091D2A',(0,.3,2.93),(21.8,11,.06),.18)]
 return p
