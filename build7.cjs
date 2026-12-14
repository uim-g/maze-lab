const fs=require('fs')
let h=fs.readFileSync('Phase6.1.html','utf8')
for(const [a,b] of [
 ['Lab · 06.1','Lab · 07'],['PHASE 06.1','PHASE 07'],
 ['function checkpoint(){','const checkpointMs=5000\nfunction checkpoint(){'],
 ['body.tick%1000===0)book.frames[body.tick/1000]', 'body.tick%checkpointMs===0)book.frames[body.tick/checkpointMs]'],
 ['book.frames[Math.floor(ms/1000)]','book.frames[Math.floor(ms/checkpointMs)]'],
 ['book.frames.slice(0,1+Math.floor(t/1000))','book.frames.slice(0,1+Math.floor(t/checkpointMs))']
]){
 if(h.split(a).length!==2)throw Error(a)
 h=h.replace(a,b)
}
fs.writeFileSync('MazeSimulator.html',h)
