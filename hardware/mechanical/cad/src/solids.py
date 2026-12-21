"""V14. SI millimetres. Manifold double precision CSG; deck local z=0 at print bed."""
import numpy as np, manifold3d as md
from core.mesh_builder import Mesh,rect
from core.finish import PETG
M=md.Manifold
C=md.CrossSection
def poly(v):
 a=np.array(v,float)
 if (a[:,0]@np.roll(a[:,1],-1)-a[:,1]@np.roll(a[:,0],-1))<0:a=a[::-1]
 return C([a])
def block(x,y,z,w,d,h,r=0):
 return poly(rect(w,d,radius=r,steps=12)).extrude(h).translate((x,y,z))
def cyl(x,y,z,r,h,n=64):
 return M.cylinder(h,r,quality=n).translate((x,y,z))
def add(parts):return M.batch_boolean(parts,md.OpType.Add)
def cut(base,parts):return M.batch_boolean([base]+parts,md.OpType.Subtract)
def mesh(s,name,col):
 assert s.status()==md.Error.NoError and s.volume()>0,name
 t=s.to_mesh64()
 return Mesh(name,col,t.vert_properties[:,:3].copy(),t.tri_verts.astype(int))
def boss(x,y,h,flat=False):
 # concave 1 mm root fillet
 prof=[(0,0),(5.5,0)]+[(5.5-np.sin(t),1-np.cos(t)) for t in np.linspace(.001,np.pi/2,19)]+[(4.5,h),(0,h)]
 a=poly(prof).revolve(96).translate((x,y,3))
 if flat:a-=block(x,y-8.6,2,14,10,8)
 return a
def rib(i):
 # X extrusion of smoothstep longitudinal section, R1 fillet trimmed by profile
 pts=[(13,3),(62,3)]
 for t in np.linspace(0.025,1,40):pts.append((62-4*t,3+5*t*t*(3-2*t)))
 for t in np.linspace(1,0.025,40):pts.append((13+4*t,3+5*t*t*(3-2*t)))
 main=poly(pts).extrude(3.4).rotate((90,0,90)).translate((40.5,0,0))
 fil=[(40.5,3),(43.9,3)]+[(43.9-np.sin(t),4-np.cos(t)) for t in np.linspace(.05,np.pi/2,18)]+[(42.9,8),(40.5,8)]
 main=main^poly(fil).extrude(51).rotate((90,0,0)).translate((0,63,0))
 for y in [23,33,43,53]:
  main+=poly([(42.8,3),(47.9,3),(42.8,7.08)]).extrude(1.6).rotate((90,0,0)).translate((0,y+.8,0))
 return main if i==1 else main.mirror((1,0,0))
def deck(top):
 # model in print orientation, top reflected in x. final rotation about Y.
 base=block(0,52.5,0,100,175,3,7)
 holes=[cyl(x,y,-1,1.7,5) for x in (-42,42) for y in (-26,129)]
 if top:
  holes += [cyl(x*i,y,-1,1.7,5) for i in [-1,1] for x,y in [(36,54),(36,122),(29,-27.5),(29,21.5)]]
  holes += [block(6,69,-1,40,10,5,1),cyl(-42,-15,-1,3,5)]
  holes += [block(x,-19.5,-1,22,10,5,1.5) for x in (13.3,-12.3)]
  holes += [block(0,y,-1,24,4,5,1) for y in (12,59)]
  X,Y,H=27.7,35.5,6
 else:
  X,Y,H=13.3,70.8,5.5
  holes+=[block(0,35.5,-1,81,43,5,4),block(0,121,2.2,48.5,30,2,8),cyl(0,121,-1,14,5,128)]
  for i in (-1,1):
   holes += [cyl(32*i,y,-1,1.7,5) for y in [-8.5,8.5]]+[cyl(17.5*i,121,-1,1.7,5)]
   base+=rib(i)
  base+=block(0,84.95,3,88.9,16.2,5,.9)
  for x in [(i-3.5)*11.1 for i in range(8)]:
   holes += [C.square((9.2,15),True).extrude(3,scale_top=(8/9.2,13/15)).translate((x,84.95,0)),block(x,84.95,3,8,13,6)]
  # Relieve the rear wall locally under PH2 sockets per V14 clearance rule.
  for x in [-24.8,-36.6]:
   holes.append(block(x,76.8,4.95,11.3,6.9,4))
 for i in [-1,1]:
  base+=boss(i*X,Y,H,not top)
  holes.append(cyl(i*X,Y,3+H-6.5,2,7.5))
 s=cut(base,holes).simplify(1.e-6)
 assert len(s.decompose())==1
 return mesh(s,'Top plate' if top else 'Bottom plate',PETG)
if __name__=='__main__':
 import trimesh
 for i in [0,1]:
  t=deck(i);a=trimesh.Trimesh(t.vertices,t.faces,process=False)
  print(t.name,a.is_volume,a.volume,a.bounds,a.area_faces.min(),a.euler_number)
