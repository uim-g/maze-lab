from make import *
from audit import inspect
def export(data):
 (out/'parts').mkdir(exist_ok=True)
 objs=[]
 for i,(n,v) in enumerate(data.items()):
  obj=group(n,v) if len(v)>1 else Object(n,meshes=tuple(v))
  objs.append(Instance(obj))
  if i<2:
   part=[bottom_plate,top_plate][i].build()[0]
   write(out/['01_Bottom_V14.3mf','02_Top_V14.3mf'][i],Object('V14 / '+n,meshes=(part,)),transform(I,(50,35,0)))
  else:
   low=np.vstack([p.vertices for p in v]).min(0)
   write(out/'parts'/('%02d_%s.3mf'%(i+2,n.replace(' ','_'))),obj,transform(I,-low))
 write(out/'03_Assembly_V14.3mf',Object('BHB V14 / Maze Robot',children=tuple(objs)))
if __name__=='__main__':
 data=build()
 inspect(data)
 export(data)
