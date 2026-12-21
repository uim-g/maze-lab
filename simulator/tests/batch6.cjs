const fs=require('fs'),source=require('../legacy/v6/engine.cjs')+fs.readFileSync('legacy/v6/bench.js','utf8')
const {execute,defaults}=new Function(source+';return {execute,defaults}')()
const job={mode:'tune',seed:31,n:10,perturb:true,scene:'random',plan:[],angle:0,shift:0,corner:0,p:defaults,c:{fast:.55,speed:.25,kp:.042,ki:.002,kd:.0018,wp:.75,wi:5,biasGyro:.35,ir:true,enc:true,imu:true},cfg:{strategy:'hybrid',stop:'first',metric:'time',budgetMs:480000},race:true}
let rows=[],summary=[]
execute(job,d=>{if(d.row)rows.push(d.row);if(d.result){summary.push(d.result);console.log(d.result.tag,d.result.ok,d.result.mean)}if(d.validation)fs.writeFileSync('tests/tuning6.json',JSON.stringify({job,summary,rows,validation:d.validation},null,2))})
