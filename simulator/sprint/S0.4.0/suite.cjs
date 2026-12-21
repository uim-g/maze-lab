const fs=require('fs'),{job}=require('../../tests/tuning6.json'),fit=process.argv[2]==='train'
const core=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
const src=(fit?require('../S0.3.9/patch.cjs'):require('./patch.cjs'))(core)
const {createCase,runCase,F}=new Function(src.replace('return {faultCount:a.faultCount',`let stop40=null,arrival=pilot.log.find(e=>e.msg.includes('60 mm'))?.time
 if(graph&&valid){
 let held=0
 for(let i=1;i<=1200;i++){
 a.step(0,0,1)
 held=Math.abs(a.v)<.005&&Math.abs(a.w)<.05?held+1:0
 if(held>=100){stop40=(a.tick-99)/1000;break}
 }
 a.tick=pilot.time
 }
 return {stop40,arrival,faultCount:a.faultCount`)+(fit?fs.readFileSync(__dirname+'/features.js','utf8'):'')+';return {createCase,runCase,F:features40}')()
console.log('scene,seed,mode,map,status,decision,arrival,rest,loss,margin,path,base,cells,turns,same,opposite,passes,estimate')
for(let i=+process.argv[3];i<=+process.argv[4];i++){
 let scene=['lab','ppt','rulebook','level2'][i+3]||'random',seed=Math.max(1,i)
 const o=createCase({...job,scene,perturb:i>12},seed);o.c.fast=.9
 const m=runCase(o),g=m.graph
 if(process.argv[2]==='example')fs.writeFileSync(__dirname+'/Example42.json',JSON.stringify({version:'Sprint-S0.4.0',origin:{...o,p:{...o.p,zero39:0,diam38:0,cal38:0,tilt38:0},cfg:{...o.cfg,budgetMs:0,metric:'fit40'},race:true,graph:g},edits:[],stops:[],end:25065}))
 if(process.argv[2]==='fault'){const [type,value]=[['sag',1.5],['motor',30],['loss',50],['white',0]][i%4];o.plan=[{type,value,at:1200,duration:500,channel:type==='white'?3:0}]}
 for(const mode of (fit?['time']:['time','cells','fit40'])){
 const route=m.ok?g.paths('0,0',0,mode==='time'?'sprint':mode).best:null
 const y=route?runCase({...o,cfg:{...o.cfg,metric:mode}},g):{}
 console.log([scene,seed,mode,m.status,y.status,y.time,y.arrival/1000,y.stop40,y.lost,y.edge,route?.path.join(''),...(route?F(g,route.path):Array(6)),route?.cost].join(','))
 }
}
