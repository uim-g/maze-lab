const fs=require('fs')
require('./build7.cjs')
const h=require('./v8/upgrade.cjs')(fs.readFileSync('MazeSimulator.html','utf8'))
fs.writeFileSync('MazeSimulator.html',h.replace('Lab · 07','Lab · 08').replace('PHASE 07','PHASE 08').replace('version:6,origin','version:8,origin').replace('[5,6].includes(rec.version)','[5,6,8].includes(rec.version)'))
