const assert=require('node:assert/strict'),fs=require('fs')
const {installFaults,faultTick,createCase}=new Function(require('../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8')+';return {installFaults,faultTick,createCase}')()
const plan=[{type:'random',types:['motor','black'],rate:12,duration:500,scale:1,seed:42}]
function test(p){
 const a={yaw:0,tick:0},events=[]
 installFaults(a,p)
 while(a.nextChange<36000000){
  a.tick=a.nextChange;faultTick(a)
  if(a.lastFault.at===a.tick)events.push(a.lastFault)
 }
 return events
}
const events=test(plan)
assert.deepEqual(events,test(plan))
assert(events.every(e=>plan[0].types.includes(e.type)&&e.duration===500&&e.channel<(e.type==='black'?8:2)))
assert(Math.abs(events.length/600-12)<.6)
assert.equal(test([]).length,0)
const job={seed:5,plan}
assert.equal(createCase(job,6).plan[0].seed,43)
assert.notDeepEqual(events,test(createCase(job,6).plan))
console.log(events.length/600,events.slice(0,2))
