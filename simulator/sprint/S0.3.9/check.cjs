const fs=require('fs'),src=require('./patch.cjs')(require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8')))
const {createCase,runCase}=new Function(src.replace('return {faultCount:a.faultCount','return {fit:pilot.fit39,faultCount:a.faultCount')+';return {createCase,runCase}')()
const {job}=require('../../tests/tuning6.json')
console.log('scene,diam,bias,map,fast,slow,estimate_mm,estimate_deg_s,race')
for(const scene of process.argv.slice(2))for(const d of [-4,-2,0,2,4])for(const b of [-1,.35,1]){
 const o=createCase({...job,scene,perturb:false,corner:0},5);o.c.fast=.9;o.c.biasGyro=b;o.p.diam38=d
 const m=runCase(o),z=m.fit,f=z.result
 if(f){o.p.cal38=f.d;o.p.zero39=f.b}
 const r=m.ok&&f&&runCase(o,m.graph)
 console.log([scene,d,b,m.status,z.fast.length,z.slow.length,f?.d,f?.b,r?.status].join(','))
}
