const fs=require('fs')
const {createCase,runCase}=new Function(require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))+';return {createCase,runCase}')()
const {job}=require('../../tests/tuning6.json')
let data=[]
for(let row of fs.readFileSync('tests/race8.csv','utf8').trim().split('\n').slice(1)){
 let [scene,seed,corner,p,,time]=row.split(',')
 let o=createCase({...job,scene,perturb:p==='true'},+seed),m=runCase(o)
 if(!m.ok)throw Error(row)
 data.push({o,g:m.graph,time:+time})
}
fs.writeFileSync('../maps02.json',JSON.stringify(data))
