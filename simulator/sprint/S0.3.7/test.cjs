const fs=require('fs'),patch=require('./patch.cjs')
const core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
const {job}=require('../../tests/tuning6.json')
const [cfg,first,last]=process.argv.slice(2)
const src=cfg==='base'?require('../S0.3/patch.cjs')(core,.9,2.2,1.8,130,.1):patch(core,...cfg.split('-').map(Number))
const {createCase,runCase}=new Function(src.replace('return {faultCount:a.faultCount','return {log:pilot.log,faultCount:a.faultCount')+';return {createCase,runCase}')()
console.log('map,seed,explore_s,status,race_s,race_status,passes,arcs,searches,slip_ms,margin_mm')
for(let i=+first;i<=+last;i++){
 let scene=['lab','ppt','rulebook','level2'][i+3]||'random',seed=Math.max(1,i)
 const o=createCase({...job,scene,perturb:i>12},seed);o.c.fast=.9
 const m=runCase(o),y=m.ok?runCase(o,m.graph):{}
 console.log([scene,seed,m.time,m.status,y.time,y.status,...['直穿路口','差速过弯'].map(k=>m.log.filter(e=>e.msg===k).length),m.lost,m.slip,m.edge.toFixed(2)].join(','))
}
