const fs=require('fs'),core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
const {job}=require('../../tests/tuning6.json')
console.log('version,type,channel,at,map,cleanRace,repeatRace')
for(let v of ['S0.3.4','S0.3.5']){
 const {createCase,runCase}=new Function(require('../'+v+'/patch.cjs')(core)+';return {createCase,runCase}')()
 for(let [type,value,n] of [['white',0,8],['black',1,8],['loss',50,2],['motor',55,2],['drift',25,1],['glare',.5,1],['fade',.65,1]])for(let channel=0;channel<n;channel++)for(let at of [0,2250,3850,6500]){
  let o=createCase({...job,scene:'lab',perturb:false},1);o.c.fast=.90
  o.plan=[{type,at,channel,value,duration:at===0?30000:600}]
  const m=runCase(o),y=m.ok?runCase(o,m.graph):null,c=m.ok?runCase({...o,plan:[]},m.graph):null
  console.log([v,type,channel,at,m.status,c?.status,y?.status].join(','))
 }
}
