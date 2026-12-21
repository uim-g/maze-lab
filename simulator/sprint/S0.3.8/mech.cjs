const fs=require('fs'),src=require('./patch.cjs')(require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8')))
const {createCase,runCase}=new Function(src.replace('let peak=0','let maxYaw=0,startYaw=a.yaw,peak=0').replace('travel+=Math.abs(a.v)',`const [l38,r38]=cpu.count.map((x,i)=>Math.round(x*(1+(i?-1:1)*(pilot.trim38||0))))
 maxYaw=Math.max(maxYaw,Math.abs((r38-l38)*.20420352/1040/.129-(a.yaw-startYaw))*180/Math.PI)
 travel+=Math.abs(a.v)`).replace('return {faultCount:a.faultCount','return {maxYaw,faultCount:a.faultCount')+';return {createCase,runCase}')()
const {job}=require('../../tests/tuning6.json')
console.log('scene,diameter_diff_mm,tilt_deg,cal_mm,map,map_s,race,race_s,map_peak_encoder_yaw_error_deg,race_peak_encoder_yaw_error_deg')
for(const scene of process.argv.slice(2))for(const d of [-4,-2,0,2,4])for(const tilt of [-10,0,10])for(const cal of new Set([0,d])){
 const o=createCase({...job,scene,perturb:false,corner:0},5);o.c.fast=.9
 Object.assign(o.p,{diam38:d,tilt38:tilt,cal38:cal})
 const m=runCase(o),r=m.ok&&runCase(o,m.graph)
 console.log([scene,d,tilt,cal,m.status,m.time,r?.status,r?.time,m.maxYaw.toFixed(2),r?.maxYaw.toFixed(2)].join(','))
}
