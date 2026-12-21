const fs=require('fs'),core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
const {job}=require('../../tests/tuning6.json')
console.log('version,scene,seed,map,time,cleanRace,repeatRace,gyroScans')
for(let version of (process.env.OLD?['S0.3.7']:['S0.3.8'])){
const src=require('../'+version+'/patch.cjs')(core)
const {createCase,runCase}=new Function(src.replace('return {faultCount:a.faultCount','return {log:pilot.log,faultCount:a.faultCount')+';return {createCase,runCase}')()
for(let scene of process.argv.slice(3))for(let i=0;i<+process.argv[2];i++){
 const seed=+(process.env.SEED||2289302996)+i
 let o=createCase({...job,scene,perturb:false},5);o.c.fast=.9
 o.plan=[{type:'random',types:['white','motor','mu','loss','fade','glare'],rate:30,duration:500,scale:1,seed}]
 let m=runCase(o),c=m.ok?runCase({...o,plan:[]},m.graph):null,y=m.ok?runCase(o,m.graph):null
 console.log([version,scene,seed,m.status,m.time,c?.status,y?.status,m.log.filter(e=>e.msg==='陀螺搜线').length].join(','))
 if(process.env.TRACE)for(let r of [m,y])if(r&&!r.ok)console.log(r.log.slice(-12).map(e=>e.time+' '+e.msg).join(' | '))
}}
