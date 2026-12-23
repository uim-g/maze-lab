const fs=require('fs')

const read=f=>fs.readFileSync(f,'utf8')
let h=read('MazeSimulator.html')
for(const [id,val] of [['cadMeta',read('render/v17/parts.json')],['cadBin',fs.readFileSync('render/v17/mesh.bin','base64')]]){
 const start=h.indexOf('id="'+id+'">')+id.length+6
 if(start<20)throw Error(id)
 h=h.slice(0,start)+val+h.slice(h.indexOf('</script>',start))
}
h=h.replace(/\/\/ Flexible harness[\s\S]*?const led=/,'const led=')
.replace('group(base);g.name=name',"group(['Cable routes','IR harness'].includes(name)?wire:base);g.name=name")
.replace('207,203,69,89]','207,203,69,89,69,217,0,0]')
.replaceAll('.08495','.07995').replaceAll('remaining-.095','remaining-.08995').replaceAll('this.white?.075:.095','this.white?.06995:.08995').replace('21,-87','21,-81.95')
.replace('<h1>Maze Lab</h1>','<h1>Maze Lab · V17</h1>')
.replace('<title>Maze Lab','<title>Maze Lab V17')
if(!h.includes('217,0,0]')||!h.includes('?wire:base')||h.includes('function cable('))throw Error('V17 render')
fs.writeFileSync(process.argv[2] || 'MazeSimulator-V17.html',require('./v17-ui.cjs')(require('./v17-fix.cjs')(h)))
