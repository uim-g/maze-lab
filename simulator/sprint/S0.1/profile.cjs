// Run from simulator. Instrument the simulation clock only.
const fs=require('fs'),assert=require('assert/strict'),upgrade=require('../../legacy/v8/upgrade.cjs')
const core=require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8')
const source=upgrade(core).replace('let peak=0','let ms={},turns=0;let peak=0').replace('advanceSix(a,cpu,eye,floor,pilot,c)\n  travel',`const state=pilot.state
  const key=state==="前探"?(pilot.fly?"直穿前探":pilot.route.length?"弯前探":"终点前探"):state;ms[key]=(ms[key]||0)+1
  advanceSix(a,cpu,eye,floor,pilot,c)
  if(state!==pilot.state&&pilot.state==='差速过弯')turns++
  travel`).replace('return {faultCount:a.faultCount','return {ms,turns,faultCount:a.faultCount')
const {createCase,runCase}=new Function(source+';return {createCase,runCase}')()
const {job}=require('../../tests/tuning6.json')
const rows=fs.readFileSync('tests/race8.csv','utf8').trim().split('\n').slice(1)
console.log('map,seed,corner,perturb,total_ms,start_ms,track_ms,pass_probe_ms,turn_probe_ms,finish_probe_ms,arc_ms,brake_ms,other_ms,turns,slip_ms')
for(const row of rows){
 const [scene,seed,corner,perturb,,time]=row.split(',')
 const o=createCase({...job,scene,perturb:perturb==='true'},+seed)
 const m=runCase(o);assert(m.ok)
 const y=runCase(o,m.graph);assert(y.ok);assert.equal(y.time,+time)
 const t=y.ms,parts=['驶离起点','循迹','直穿前探','弯前探','终点前探','差速过弯','制动'].map(k=>t[k]||0)
 const total=Math.round(y.time*1000)
 console.log([scene,seed,corner,perturb,total,...parts,total-parts.reduce((a,b)=>a+b),y.turns,y.slip].join(','))
}
