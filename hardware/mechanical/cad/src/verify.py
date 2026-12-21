"""Independent read-back of serialized output including 3MF component transforms."""
from solids import M,md
from pathlib import Path
from xml.etree import ElementTree as E
from zipfile import ZipFile
from core.mesh_builder import Mesh
import numpy as np, trimesh, json
from audit import inspect
def read(p):
 z=ZipFile(p);assert z.testzip()==None
 r=E.fromstring(z.read('3D/3dmodel.model'))
 assert r.get('unit')=='millimeter'
 palette=[a.get('displaycolor') for a in r.findall('.//{*}base')]
 nodes={a.get('id'):a for a in r.findall('.//{*}object')}
 def tr(a):
  mat=np.eye(4)
  if a.get('transform'):mat[:,:3]=np.fromstring(a.get('transform'),sep=' ').reshape(4,3)
  return mat
 def collect(a,M):
  mat=tr(a)@M
  o=nodes[a.get('objectid')]
  if o.find('{*}mesh') is None:
   for c in o[0]:yield from collect(c,mat)
  else:
   vs,fs=o[0]
   v=np.array([[float(a.get(k)) for k in 'xyz'] for a in vs])
   f=np.array([[int(a.get(k)) for k in ['v1','v2','v3']] for a in fs])
   yield Mesh(o.get('name'),palette[int(o.get('pindex'))],v@mat[:3,:3]+mat[3,:3],f)
 a=r.find('.//{*}item');o=nodes[a.get('objectid')]
 if o.find('{*}mesh') is not None:return {o.get('name'):list(collect(a,np.eye(4)))}
 return {nodes[c.get('objectid')].get('name'):list(collect(c,tr(a))) for c in o[0]} if p.name.startswith('03_') else {o.get('name'):list(collect(a,np.eye(4)))}
def check(path):
 data=read(path)
 meshes=[q for group in data.values() for q in group]
 vs=np.vstack([q.vertices for q in meshes])
 b=np.stack([vs.min(0),vs.max(0)])
 res=dict(components=len(data),solids=len(meshes),colors=len(set(q.color for q in meshes)),triangles=sum(len(q.faces) for q in meshes),bounds=b.tolist(),dimensions=(b[1]-b[0]).tolist())
 if len(meshes)==1:
  q=meshes[0];a=trimesh.Trimesh(q.vertices,q.faces,process=False)
  assert a.is_volume and a.is_watertight and a.is_winding_consistent and len(M(md.Mesh64(q.vertices.copy(),q.faces.astype("uint64"))).decompose())==1 and a.area_faces.min()>1e-11
  assert np.allclose(b[0],0) and np.allclose(b[1,:2],[100,175])
  res.update(volume_mm3=a.volume,through_features=int(1-a.euler_number/2),watertight=True)
 if path.name.startswith('03_'):
  res["overlaps_mm3"]=inspect(data)
  assert all("dual knurl" in key for key in res["overlaps_mm3"])
  for k,l in data.items():
   v=np.vstack([q.vertices for q in l])
   res.setdefault('groups',{})[k]=np.round(np.ptp(v,axis=0),4).tolist()
 print(path.name,res['triangles'],res['dimensions'])
 return res
if __name__=='__main__':
 root=Path(__file__).resolve().parents[1]
 report={p.name:check(p) for p in sorted(root.rglob('*.3mf'))}
 assert len(report)==19
 (root/'checks.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
