// Relative grid: east=0, counterclockwise. Only observed junctions and measured links.
const mod=d=>(d+4)%4
function move(k,d,n){let [x,y]=k.split(',').map(Number);return [x+[1,0,-1,0][d]*n,y+[0,1,0,-1][d]*n].join(',')}
class Graph{
 constructor(){this.nodes={'0,0':{0:null}};this.goals=[]}
 record(k,d,n,exits,goal){
  let q=move(k,d,n),node=this.nodes[q]??={}
  this.nodes[k][d]={to:q,n};node[mod(d+2)]={to:k,n}
  for(let e of exits)if(!(e in node))node[e]=null
  if(goal&&!this.goals.includes(q))this.goals.push(q)
  return q
 }
 // Dijkstra on (junction, incoming heading); unknown exits terminate frontier paths.
 paths(start,heading,metric){
  let queue=[{k:start,d:heading,cost:0,path:[]}],seen=new Set(),front=[],goals=[]
  while(queue.length){
   queue.sort((a,b)=>b.cost-a.cost)
   let a=queue.pop(),key=a.k+'/'+a.d
   if(seen.has(key))continue
   seen.add(key)
   if(this.goals.includes(a.k))goals.push(a)
   for(let [dir,e] of Object.entries(this.nodes[a.k])){
    let d=+dir,t=Math.min(mod(d-a.d),mod(a.d-d)),n=e?.n||1
    let cost=a.cost+(metric==='cells'?n:metric==='turns'?n+2*t:Math.max(0,.2*n-.1)/.43+.84+(t?1.1+.56*t:0))
    let b={k:e?.to||a.k,d,cost,path:[...a.path,d]}
    if(e)queue.push(b);else front.push(b)
   }
  }
  front.sort((a,b)=>a.cost-b.cost)
  return {front,best:goals[0]}
 }
}
if(typeof module!=='undefined')module.exports={Graph,move,mod}
