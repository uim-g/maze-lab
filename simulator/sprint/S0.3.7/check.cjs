const fs=require('fs'),core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
for(const v of ['S0.3.6','S0.3.7']){
const o=structuredClone(require('./case.json').origin);o.cfg.budgetMs=180000
const run=new Function(require('../'+v+'/patch.cjs')(core).replace('return {faultCount:a.faultCount','return {log:pilot.log,faultCount:a.faultCount')+';return o=>runCase(o,Object.assign(new Graph(),o.graph))')()
const m=run(o,o.graph);console.log(v,m.status,m.time,m.log.filter(x=>x.time>=7500).map(x=>x.time+x.msg).join(' '))
}
