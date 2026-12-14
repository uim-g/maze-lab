// Relative start is the exit of the corner patch. Both mirror hypotheses
// remain possible until a lateral observation excludes one.
function floodDistances(g){
 const known=new Map(),queue=[],dist=new Map()
 const open=(k,d)=>{if(!known.has(k))known.set(k,new Set());known.get(k).add(d)}
 for(const [k,node] of Object.entries(g.nodes)){
  for(const [dir,link] of Object.entries(node)){
   const d=+dir;open(k,d)
   for(let i=1;i<(link?.n||1);i++){
    const mid=move(k,d,i);open(mid,d);open(mid,mod(d+2))
   }
  }
 }
 let signs=[-1,1].filter(sign=>[...known.keys()].every(k=>sign*Number(k.split(',')[1])>=-1))
 if(!signs.length)signs=[-1,1]
 for(const sign of signs)for(let x=3;x<=5;x++)for(let y=3;y<=5;y++){
  const k=x+','+sign*y;queue.push(k);dist.set(k,0)
 }
 for(let i=0;i<queue.length;i++){
  const k=queue[i]
  for(let d=0;d<4;d++){
   const q=move(k,d,1),[x,y]=q.split(',').map(Number)
   if(dist.has(q)||x<0||x>8||!signs.some(s=>y*s>=-1&&y*s<=8))continue
   if(known.has(k)&&!known.get(k).has(d))continue
   if(known.has(q)&&!known.get(q).has(mod(d+2)))continue
   dist.set(q,dist.get(k)+1);queue.push(q)
  }
 }
 return dist
}
function rankFrontiers(g,local,global,strategy,metric,time,budget){
 const wave=floodDistances(g),cost=new Map(),key=e=>e.k+'/'+e.d
 for(const e of global.front)if(!cost.has(key(e)))cost.set(key(e),e.cost)
 const unit=metric==='time'?.2/.43:1
 const urgency=Math.min(1,time/(budget||480000))
 function score(e){
  const h=wave.get(move(e.k,e.d,1))??32
  if(strategy==='flood')return e.cost+h
  const f=cost.get(key(e))+unit*h
  if(strategy==='astar')return f
  return f+(.22+.8*urgency)*e.cost+.12*unit*h
 }
 local.front.sort((a,b)=>score(a)-score(b)||a.cost-b.cost)
 return local.front[0].path.slice()
}
