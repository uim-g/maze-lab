const fs=require('fs'),assert=require('node:assert/strict')
const Pilot=new Function('Controller','Graph','move','mod',fs.readFileSync('legacy/v42/nav.js','utf8')+';return Pilot')(require('../firmware/bridge'),...Object.values(require('../navigation/graph')))
const bytes=fs.readFileSync('navigation/drive.wasm')
function make(){return new Pilot(bytes,{strategy:'lsrb',stop:'all'})}
const a=make()
for(let i=0;i<4001;i++)a.event('event')
a.update([0,0,0,1,1,0,0,0],8,{ir:true})
assert(!a.finished&&a.chunks.length===4&&a.log.length===2)
console.log('4002 events retained')
let p=make(),g=p.graph
g.record('0,0',0,1,[1,0],false)
g.record('1,0',1,1,[2],false)
g.record('1,1',2,1,[3],false)
g.record('0,1',3,1,[0],false)
for(let i=0;i<20;i++){
 p.dir=i%4;p.choose([],false,1)
}
assert(p.log.some(e=>e.msg.includes('无进展')))
console.log('repeated loop replanned after 20 traversals')
let b=make()
for(let i=0;i<27;i++)b.graph.record(i+',0',0,1,[0],false)
for(let i=0;i<26;i++){b.dir=0;b.choose([],false,1)}
assert(!b.log.some(e=>e.msg.includes('无进展')))
console.log('26 known links without repeats: no false alarm')
const sim=require('./nav42.cjs')
const result=sim('lab',null,{budgetMs:11000})
assert(result.graph.goals.length===1)
assert(sim('lab',result.graph).success)
