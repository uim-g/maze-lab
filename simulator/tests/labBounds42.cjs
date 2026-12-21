const assert=require('node:assert/strict'),{floorFor}=require('../legacy/v41/floors'),sim=require('./nav42.cjs')
const margin=(x,y)=>Math.min(x+.2,1.8-x,y+1.8,.2-y)
let min=Infinity,clearance=Infinity
function observe(a){
 const c=Math.cos(a.yaw),s=Math.sin(a.yaw)
 for(let f of [-.035,.14])for(let r of [-.078,.078])
  clearance=Math.min(clearance,margin(a.x+c*f-s*r,a.y+s*f+c*r))
}
for(let corner=0;corner<4;corner++){
 for(let width of [.005,.02,.06])for(let name of ['lab','ppt','rulebook','level2']){
  for(let [x,y,u,v] of floorFor({width},name,5,corner).slice(2))
   min=Math.min(min,margin(x,y),margin(u,v))
  assert(min>=.17-1e-9,name)
 }
 for(let stop of ['first','smart','all']){
  let p=sim('lab',null,{corner,stop,observe})
  assert(p.success&&sim('lab',p.graph,{corner,observe}).success)
  if(stop==='all')assert(p.graph.nodes['1,-2']&&p.graph.goals.length===2)
 }
}
assert(clearance>0)
console.log('minimum fixed track line clearance mm',Math.round(min*1000),'lab chassis clearance mm',Math.round(clearance*1000))
