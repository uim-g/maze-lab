const assert=require('node:assert/strict'),{floorFor}=require('../legacy/v41/floors'),sim=require('./nav41.cjs')
const margin=(x,y)=>Math.min(x+.2,1.8-x,y+1.8,.2-y)
let min=Infinity
for(let seed=1;seed<=1000;seed++)for(let corner=0;corner<4;corner++)for(let width of [.005,.02,.06]){
 const f=floorFor({width},'random',seed,corner)
 for(let [x,y,u,v] of f.slice(2))min=Math.min(min,margin(x,y),margin(u,v))
 assert(min>=.17-1e-9)
}
console.log('12000 layouts checked, minimum line clearance mm',Math.round(min*1000))
let clearance=Infinity
function observe(a){
 const c=Math.cos(a.yaw),s=Math.sin(a.yaw)
 for(let f of [-.035,.14])for(let r of [-.078,.078])
  clearance=Math.min(clearance,margin(a.x+c*f-s*r,a.y+s*f+c*r))
}
const p=sim('random',null,{seed:5,observe})
assert(p.success&&sim('random',p.graph,{seed:5,observe}).success)
console.log('seed 5 minimum chassis envelope clearance mm',clearance*1000)
assert(clearance>0)
