const fs=require('fs'),src=require('./patch.cjs')(require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8')))
const {createCase,runCase}=new Function(src.replace("previous=pilot.state", "if(graph&&o.p.stress&&a.tick>=1200&&a.tick%100===0&&a.tick<3600)console.log(a.tick,a.x.toFixed(3),a.y.toFixed(3),a.yaw.toFixed(2),pilot.state,eye.bits.join(''),pilot.holdYaw);previous=pilot.state").replace('let peak=0','let lateral=0,angle=0,peak=0').replace('travel+=Math.abs(a.v)',`lateral+=Math.abs(a.lateral||0)
 if(a.tick>=1200&&a.tick<=1400)angle=Math.max(angle,Math.abs(a.w))
 travel+=Math.abs(a.v)`).replace('return {faultCount:a.faultCount','return {lateral,angle,events:pilot.log,faultCount:a.faultCount')+';return {createCase,runCase}')()
const {job}=require('../../tests/tuning6.json')
console.log('scene,corner,case,map_status,map_s,clean_race,same_race,side_travel_mm,yaw_rate_peak_rad_s,slip_ms,searches,margin_mm,race_s,adaptive_events,recovery')
for(const scene of process.argv.slice(2))for(const corner of (scene==='lab'&&!process.env.QUICK?[0,1,2,3]:[0])){
 for(const [kind,vals] of Object.entries({normal:[0],gap:[5,15,25,40,60,80],junction:[10,20,30,50],side:[-6,-5,-4,4,5,6],yaw:[-110,-70,-35,35,70,110],offset:[-35,-18,-8,8,18,35],mu:[-98,-85,85,98]})){
 for(const n of vals){
  const o=createCase({...job,scene,perturb:false,corner},1);o.c.fast=.9
  if(kind==='offset'||kind==='mu')o.plan=[{type:kind,at:scene==='lab'?3850:1200,duration:400,value:kind==='mu'?Math.abs(n):n,channel:+(n<0)}]
  else if(kind!=='normal')o.p.stress=kind+':'+n
  if(!(kind==='side'&&n===6))continue;const r=runCase(o)
  const clean=r.ok?runCase({...o,p:{...o.p,stress:''},plan:[]},r.graph):null
  const same=r.ok?runCase(o,r.graph):null
  console.log([scene,corner,kind+':'+n,r.status,r.time,clean?.status,same?.status,r.lateral.toFixed(2),r.angle.toFixed(2),r.slip,r.lost,r.edge.toFixed(2),same?.time,same?.events.filter(e=>/限速|自适应减速/.test(e.msg)).length,r.events.filter(e=>/断线|原路|搜线/.test(e.msg)).map(e=>e.msg).join('/')].join(','))
 }
 }
}
