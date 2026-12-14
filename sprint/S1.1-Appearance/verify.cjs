const fs=require('fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/MazeLab-Apple-Dark.html','utf8')
const copies=[...html.matchAll(/class Pilot\{[\s\S]*?mode===1\?this.yawDiff/g)].map(m=>m[0])
assert.equal(copies.length,2)
assert.equal(copies[0],copies[1])
for(const s of copies){
 const move=html.match(/function move\(k,d,n\).*/)[0]
 const code=s.split('dist-this.fullAt>=.06){')[1].split('}else if(!this.black')[0]
 const probe=new Function(move+'\n'+code)
 const p={k:'1,0',dir:2,anchor:.08,fullAt:0,enter(){},clear(){},event(msg){this.msg=msg},end(msg){throw Error(msg)}}
 probe.call(p)
 assert.equal(p.msg,'返回起点')
 assert(!s.includes('this.graph.nodes[this.k][this.dir]'))
}
assert(!html.includes('!important'))
assert(!html.includes('rec.stops[0]'))
assert(!html.includes('Phase 5'))
console.log('Pilot copies and zero-cell return verified')
