const assert=require('node:assert/strict'),sim=require('./nav.cjs')
for(let [strategy,stop,metric] of [['dfs','all','cells'],['frontier','all','turns'],['lsrb','first','time'],['hybrid','smart','time']]){
 let p=sim('lab',null,{strategy,stop,metric})
 assert(p.success);assert(sim('lab',p.graph,{metric}).success)
}
let blind=sim('lab',null,{ir:false})
assert(!blind.success&&blind.log.some(e=>e.msg==='倒车')&&blind.state==='丢线停车')
for(let name of ['ppt','rulebook','level2','random']){
 let p=sim(name);assert(p.success);assert(sim(name,p.graph).success)
}
