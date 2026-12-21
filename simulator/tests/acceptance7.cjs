const assert=require('node:assert/strict'),fs=require('fs')
const core=require('../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8')
const {runCase,defaults,Plant,Controller,Optics,installFaults,faultTick}=new Function(core+';return {runCase,defaults,Plant,Controller,Optics,installFaults,faultTick}')()
const {job}=require('./tuning6.json')
const baseline={...job,p:defaults,scene:'lab',seed:5}
for(const [type,value] of Object.entries({black:1,white:0,offset:12,tilt:8,motor:100,mu:95,loss:100,drift:30,sag:2,fade:1,glare:.7})){
 const a=new Plant(),c=new Controller(new Uint8Array(fs.readFileSync('navigation/drive.wasm'))),eye=new Optics(a.p)
 const plan=[{at:1000,duration:1000,type,channel:0,value}]
 installFaults(a,plan)
 for(let i=0;i<=2100;i++){
  faultTick(a);assert.equal(!!a.active,i>=1000&&i<2000)
  if(i===1500){
   if(type==='sag')assert(a.V<7)
   if(type==='loss')assert(c.count[0]<c.count[1])
   if(type==='motor')assert(a.omega[1]-a.omega[0]>.5);if(type==='mu')assert(a.slip[0])
   if(type==='drift')assert(c.rate-a.w*180/Math.PI>25)
   if(['black','white','fade','glare','tilt','offset'].includes(type)){
    a.yaw=0;eye.sample(a,[[-4,-4,4,4]]);a.tick+=2;eye.sample(a,[[-4,-4,4,4]]);a.tick-=2
    if(type==='tilt')assert(eye.channels[0].x!==eye.channels[7].x)
    else if(type==='offset')assert(eye.channels[0].y-a.y>.05)
    else assert.equal(eye.bits[0],+(type==='black'))
   }
  }
  a.step(type==='mu'&&i>=1000?1:.3,.3,false);c.sense(a,job.c)
 }
 let r=runCase({...baseline,plan});console.log(type,r.status,r.time)
}
const test=runCase(baseline)
assert.equal(test.time,11.125)
assert.equal(runCase(baseline,test.graph).time,9.675)
console.log('No fault baseline passed')
