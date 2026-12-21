const fs=require('fs'),core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
const {runCase,createCase}=new Function(require('./patch.cjs')(core).replace('return {faultCount:a.faultCount','return {log:pilot.log,faultCount:a.faultCount')+';return {runCase,createCase}')()
const {job}=require('../../tests/tuning6.json')
console.log('at_ms,duration_ms,time_s,status,replay_status,events')
for(let at of [2300,3900,4100,4550,5700,6550])for(let duration of [40,120,300,700,1500,30000]){
 let o=createCase({...job,scene:'lab',perturb:false},1)
 o.plan=Array.from({length:8},(_,channel)=>({type:'white',channel,at,duration,value:0}))
 const r=runCase(o);o.c.fast=.9;const race=r.ok?runCase({...o,plan:[]},r.graph).status:'-'
 console.log([at,duration,r.time,r.status,race,r.log.filter(e=>/断线|原路|搜线/.test(e.msg)).map(e=>e.msg).join('/')].join(','))
}
