const fs=require('fs'),{job}=require('../../tests/tuning6.json')
const core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
const {createCase,runCase,layout,floorFor,place41}=new Function(require('./patch.cjs')(core)+';return {createCase,runCase,layout,floorFor,place41}')()
console.log('seed,corner,entry,side,map,race')
for(let seed=1;seed<=+process.argv[3];seed++){
 const k=+process.argv[2],o=createCase({...job,scene:'random',corner:k,perturb:false},seed);o.cfg.bends='arc';o.c.fast=.9
 const m=runCase(o),r=m.ok&&runCase(o,m.graph)
 console.log([seed,k,layout('random',seed).goalNodes[0].join('_'),m.graph.side11,m.status,r?.status].join(','))
}
