const sim=require('./nav41.cjs'),assert=require('node:assert/strict')
for(let corner=0;corner<4;corner++)for(let stop of ['first','smart','all']){
 console.log('corner',corner,stop)
 const p=sim('lab',null,{corner,stop})
 assert(p.success)
 const messages=p.log.map(e=>e.msg)
 if(stop==='first')assert(!messages.includes('退出黑块'))
 else {
  assert.equal(p.graph.goals.length,2)
  assert.equal(messages.filter(m=>m==='掉头回线').length,2)
  assert(messages.indexOf('回线制动')>messages.indexOf('退出黑块'))
 }
 const r=sim('lab',p.graph,{corner})
 assert(r.success&&!r.log.some(e=>e.msg==='退出黑块'))
}
assert(!sim('lab',null,{ir:false}).success)
for(const map of ['ppt','rulebook','level2','random']){
 const p=sim(map);assert(p.success)
 assert(sim(map,p.graph).success)
}
