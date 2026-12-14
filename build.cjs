const fs=require('node:fs')
fs.writeFileSync('Phase1.html',fs.readFileSync('bench.html','utf8').replace('/*PLANT*/',()=>fs.readFileSync('physics/plant.js','utf8')))
