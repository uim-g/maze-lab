from solids import *
from functools import lru_cache
import pickle,collections
def inspect(data):
 entries=[(k,part) for k,parts in data.items() for part in parts]
 @lru_cache(None)
 def solid(i):
  q=entries[i][1]
  return M(md.Mesh64(np.ascontiguousarray(q.vertices),np.ascontiguousarray(q.faces,dtype='uint64')))
 low=np.array([p.vertices.min(0) for _,p in entries]);hi=np.array([p.vertices.max(0) for _,p in entries])
 counts=collections.defaultdict(float)
 for i,(k,q) in enumerate(entries):
  a=solid(i)
  if a.status()!=md.Error.NoError or a.volume()<=0:raise ValueError((k,q.name,a.status(),a.volume()))
  ids=np.where(np.all((hi>low[i]+1e-6)&(low<hi[i]-1e-6),axis=1))[0]
  for j in ids[ids>i]:
   k2,q2=entries[j]
   # check within modules as well
   v=(a^solid(j)).volume()
   if v>1e-6:counts[k[:10]+' / '+q.name+' vs '+k2[:10]+' / '+q2.name]+=v
 for k,v in sorted(counts.items(),key=lambda x:-x[1]):print(k,round(v,5))
 return counts
if __name__=='__main__':inspect(pickle.load(open('/private/tmp/m14cache','rb')))
