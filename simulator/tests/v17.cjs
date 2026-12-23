const html=require('fs').readFileSync('MazeSimulator-V17.html','utf8')
const core=html.split('id="worker6">')[1].split('onmessage=')[0]
const {runCase,createCase,defaults}=new Function(core+';return {runCase,createCase,defaults}')()
const {job}=require('./tuning6.json')
for(const scene of ['lab','ppt','rulebook','level2']){
 const o=createCase({...job,p:defaults,scene,perturb:false},1),m=runCase(o),r=m.ok&&runCase(o,m.graph)
 console.log(scene,o.p.offset,m.status,r.status,r.time)
 if(!r.ok)process.exitCode=1
}
