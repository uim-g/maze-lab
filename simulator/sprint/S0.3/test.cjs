const fs=require('fs'),patch=require('./patch.cjs')
const core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
const measure=core.replace('let peak=0','let arc=0,probe=0,turns=0,sat=0,prevSign=0,same=0,opp=0;let peak=0').replace('advanceSix(a,cpu,eye,floor,pilot,c)\n  travel',`let st=pilot.state
 if(st==='差速过弯'){arc++;if(Math.max(Math.abs(pilot.s[3]),Math.abs(pilot.s[8]))>=.999)sat++}
 if(st==='前探'&&!pilot.fly&&pilot.route.length)probe++
 advanceSix(a,cpu,eye,floor,pilot,c)
 if(st!==pilot.state&&pilot.state==='差速过弯'){
 turns++
 if(prevSign&&pilot.graph.nodes[pilot.k][(pilot.dir-pilot.sign+6)%4]?.n===1){if(prevSign===pilot.sign)same++;else opp++}
 prevSign=pilot.sign
 }
 travel`).replace('return {faultCount:a.faultCount','return {arc,probe,turns,same,opp,sat,faultCount:a.faultCount')
const ref=fs.readFileSync(__dirname+'/../S0.2/results.csv','utf8').split('\n').filter(l=>l.startsWith('35-0.18-58,')).map(l=>l.split(',')[4]);const data=require('../../../maps02.json')
console.log('case,map,seed,base_s,time_s,status,probe_ms,arc_ms,turns,same,opposite,slip_ms,saturated_ms,searches,margin_mm')
for(const cfg of process.argv.slice(2)){
 const source=cfg==='base'?measure:patch(measure,...cfg.split('-').map(Number))
 const {Graph,runCase}=new Function(source+';return {Graph,runCase}')()
 for(const [idx,{o,g}] of data.entries()){const time=ref[idx]
  o.c.fast=+cfg.split("-")[0]
  const r=runCase(o,Object.assign(new Graph(),g))
  console.log([cfg,o.scene,o.seed,time,r.time,r.status,r.probe,r.arc,r.turns,r.same,r.opp,r.slip,r.sat,r.lost,r.edge.toFixed(2)].join(','))
 }
}
