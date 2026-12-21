const fs=require('fs'),upgrade=require('../legacy/v8/upgrade.cjs')
const core=require('../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8')
function api(h){return new Function(h+';return {Graph,createCase,runCase}')()}
const a=api(core),b=api(upgrade(core)),{job}=require('./tuning6.json')
console.log('map,seed,corner,perturb,baseline_s,new_s,status,searches,edge_mm')
for(let i=-3;i<=+process.argv[2];i++){
 const scene=['lab','ppt','rulebook','level2'][i+3]||'random',seed=Math.max(i,1)
 const o=a.createCase({...job,scene,perturb:i>12},seed)
 const m=a.runCase(o)
 if(!m.ok){console.log(scene,seed,'map',m.status);continue}
 const x=a.runCase(o,m.graph),y=b.runCase(o,Object.assign(new b.Graph(),m.graph))
 console.log([scene,seed,o.corner,i>12,x.ok?x.time:x.status,y.time,y.status,y.lost,y.edge.toFixed(1)].join(','))
}
