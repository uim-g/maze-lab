const sim=require('./nav43.cjs'),fs=require('fs'),assert=require('assert')
const layout=new Function(fs.readFileSync('legacy/v41/floors.js','utf8')+';return layout')()
// Offline reference only. Expand polylines into unit links, stop at first END edge.
function exact(name,seed){
 const graph=new Map()
 for(const line of layout(name,seed).polylines)for(let i=1;i<line.length;i++){
  let [x,y]=line[i-1],[X,Y]=line[i]
  while(x!==X||y!==Y){
   const a=x+','+y;x+=Math.sign(X-x);y+=Math.sign(Y-y);const b=x+','+y
   for(const [u,v] of [[a,b],[b,a]]){if(!graph.has(u))graph.set(u,new Set());graph.get(u).add(v)}
  }
 }
 let queue=['1,9'],dist=new Map([['1,9',0]])
 for(const q of queue){
  const [x,y]=q.split(',').map(Number)
  if(x>=4&&x<=6&&y>=4&&y<=6)return dist.get(q)
  for(const v of graph.get(q))if(!dist.has(v)){dist.set(v,dist.get(q)+1);queue.push(v)}
 }
 throw Error('unreachable')
}
function length(g,metric){
 const plan=g.paths('0,0',0,metric).best
 if(!plan)return ''
 let k='0,0',sum=0
 for(const d of plan.path){let edge=g.nodes[k][d];sum+=edge.n;k=edge.to}
 return sum
}
console.log('map,seed,strategy,map_ok,explore_s,known_cells,race_cells,race_ok,race_s,optimal_cells,gap_pct,status')
for(const id of process.argv.slice(2)){
 const name=Number(id)?'random':id,seed=Number(id)||5
 for(const strategy of ['lsrb','dfs','frontier','hybrid','flood','astar','adaptive']){
  let c={seed,strategy,stop:'first',metric:'time',budgetMs:480000}
  const p=sim(name,null,c),r=p.success?sim(name,p.graph,c):null
  const best=exact(name,seed),known=length(p.graph,'cells')
  if(known)assert(known>=best)
  console.log([name,seed,strategy,+!!p.success,p.time/1000,known,length(p.graph,'time'),+!!r?.success,r?r.time/1000:'',best,known?((known/best-1)*100).toFixed(2):'',r?.state||p.state].join(','))
 }
}
