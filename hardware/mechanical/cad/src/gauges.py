from verify import *
def check(p,top):
 q=next(iter(read(p).values()))[0]
 a=M(md.Mesh64(q.vertices.copy(),q.faces.astype('uint64')))
 def ray(x,y):
  x,y=50+(-x if top else x),35+y
  return [v.position[2] for v in a.ray_cast((x,y,-1),(x,y,12))]
 def opening(x,y,W,H):
  assert not ray(x,y)
  for k in (-1,1):
   for u,v in [(W/2,0),(0,H/2)]:
    assert not ray(x+k*u*.995,y+k*v*.995),(x,y)
    assert ray(x+k*u*1.005,y+k*v*1.005),(x,y)
 for i in [-1,1]:
  for y in [-26,129]:opening(i*42,y,3.4,3.4)
  if top:
   for x,y in [(36,54),(36,122),(29,-27.5),(29,21.5)]:opening(i*x,y,3.4,3.4)
   assert np.allclose(ray(i*27.7,35.5),[0,2.5])
  else:
   for y in [-8.5,8.5]:opening(i*32,y,3.4,3.4)
   opening(i*17.5,121,3.4,3.4)
   assert np.allclose(ray(i*13.3,70.8),[0,2])
   assert np.allclose(ray(i*41.7,35.5),[0,8])
 if top:
  for x in [-13.3,12.3]:opening(x,-19.5,22,10)
  for y in [12,59]:opening(0,y,24,4)
  opening(42,-15,6,6);opening(-6,69,40,10)
 else:
  opening(0,35.5,81,43);opening(0,121,28,28)
  assert np.allclose(ray(0,106.5),[0,2.2])
  for j in range(8):
   x=(j-3.5)*11.1
   opening(x,84.95,8,13)
   assert abs(ray(x+4.3,84.95)[0]-1.5)<.001
   assert abs(ray(x,91.95)[0]-1.5)<.001
 print(p.name,'OK')
if __name__=='__main__':
 for i in [1,2]: check(next(Path(__file__).resolve().parents[1].glob('0%d_*.3mf'%i)),i==2)
