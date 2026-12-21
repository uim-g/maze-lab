const fs=require('fs'),core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
for(const v of ['S0.3.5','S0.3.6']){
const o=structuredClone(require('./case.json').origin);o.cfg.budgetMs=180000
const run=new Function(require('../'+v+'/patch.cjs')(core).replace('return {faultCount:a.faultCount','return {log:pilot.log,faultCount:a.faultCount')+';return runCase')()
const m=run(o);console.log(v,m.status,m.time,m.log.filter(x=>x.time>=40800&&x.time<=41900||x.time>56600).slice(0,12),m.ok&&run({...o,plan:[]},m.graph).status)
}
