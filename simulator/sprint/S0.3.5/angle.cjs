const fs=require('fs'),src=require('../../legacy/v8/upgrade.cjs')(require('../../legacy/v61/engine.cjs')+fs.readFileSync('legacy/v61/bench.js','utf8'))
console.log('version,angle,width,arms,offset,velocity,entry,left,right,observed,done,ok')
for(let v of ['S0.3.4','S0.3.5']){
const trial=new Function(require('../'+v+'/patch.cjs')(src)+fs.readFileSync(__dirname+'/angle.js','utf8')+';return angleTrial')()
for(const a of [-20,-15,-10,-5,0,5,10,15,20])for(const w of [16,20,24])for(const arms of ['FLR','FL','FR','LR','L','R'])for(const o of [-6,0,6])for(const speed of [.2,.25,.30]){
 const {samples,...r}=trial(a,w,arms,o,speed)
 console.log([v,...Object.values(r)].join(','))
}}
