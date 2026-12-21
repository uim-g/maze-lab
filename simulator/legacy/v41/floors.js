const MAPS = {
  ppt: {
    startRect: { c: 0, r: 9, w: 2, h: 1 },
    endRect: { c: 4, r: 4, w: 2, h: 2 },
    startNode: [1, 9], startDir: 0, goalNodes: [[6, 5]],
    polylines: [
      [[1, 9], [1, 1]],
      [[1, 8], [3, 8], [3, 9], [9, 9], [9, 2], [2, 2], [2, 1], [9, 1]],
      [[9, 8], [7, 8], [7, 7]],
      [[9, 7], [2, 7], [2, 3], [7, 3], [7, 5], [6, 5]],
      [[2, 5], [3, 5], [3, 6]],
      [[8, 2], [8, 6], [7, 6]],
    ],
  },
  rulebook: {
    startRect: { c: 0, r: 9, w: 2, h: 1 },
    endRect: { c: 4, r: 4, w: 2, h: 2 },
    startNode: [1, 9], startDir: 0, goalNodes: [[5, 6]],
    polylines: [
      [[1, 9], [1, 7], [3, 7]],
      [[3, 8], [3, 1]],
      [[1, 2], [1, 1], [9, 1]],
      [[3, 3], [1, 3], [1, 5], [3, 5]],
      [[3, 3], [6, 3], [6, 2]],
      [[7, 1], [7, 6]],
      [[7, 3], [8, 3], [8, 5]],
      [[8, 4], [9, 4], [9, 9], [5, 9], [5, 6]],
      [[9, 7], [7, 7], [7, 9]],
      [[7, 8], [5, 8]],
    ],
  },
  level2: {
    startRect: { c: 0, r: 9, w: 2, h: 1 },
    endRect: { c: 4, r: 4, w: 2, h: 2 },
    startNode: [1, 9], startDir: 0, goalNodes: [[5, 6], [6, 5]],
    polylines: [
      [[1, 9], [1, 1], [9, 1], [9, 9], [3, 9], [3, 7]],
      [[1, 7], [3, 7]],
      [[1, 5], [3, 5], [3, 3], [7, 3], [7, 7], [5, 7], [5, 6]],
      [[7, 7], [7, 9]],
      [[7, 5], [6, 5]],
      [[5, 1], [5, 3]],
      [[9, 5], [8, 5], [8, 2], [3, 2]],
      [[2, 7], [2, 8], [4, 8]],
      [[3, 7], [3, 5]],
    ],
  },
};

function layout(name,seed=5){
 if(name==='lab')return {polylines:[[[1,9],[1,5],[3,5],[3,7],[1,7]],[[3,7],[5,7],[5,5]],[[3,7],[3,8]],[[3,5],[5,5]]],goalNodes:[[5,5]]}
 if(MAPS[name])return MAPS[name]
 // A 10-cell field has grid lines 0..10. Only interior lines leave room to turn.
 const valid=([x,y])=>x>=1&&x<=9&&y>=1&&y<=9&&
  !(x>=4&&x<=6&&y>=4&&y<=6)&&!(y===9&&x<=2)
 let rand=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
 let paths=[[[1,9],[1,8]]],seen=new Set(['1,8']),stack=[[1,8]]
 while(stack.length){
  let [x,y]=stack.at(-1),opts=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(q=>valid(q)&&!seen.has(String(q)))
  if(!opts.length){stack.pop();continue}
  let next=opts[Math.floor(rand()*opts.length)]
  paths.push([[x,y],next]);seen.add(String(next));stack.push(next)
 }
 // Add only distinct unused edges whose endpoints are both in the tree.
 const edge=(a,b)=>[String(a),String(b)].sort().join('|')
 const used=new Set(paths.map(([a,b])=>edge(a,b))),extra=[]
 for(const key of seen){
  const a=key.split(',').map(Number),[x,y]=a
  for(const b of [[x+1,y],[x,y+1]])
   if(seen.has(String(b))&&!used.has(edge(a,b)))extra.push([a,b])
 }
 for(let i=0;i<5&&extra.length;i++)paths.push(extra.splice(Math.floor(rand()*extra.length),1)[0])
 paths.push([[5,7],[5,6]])
 return {polylines:paths,goalNodes:[[5,5]]}
}
// Rotate the entire physical scene, never the navigator's observations.
function rotate41(x,y,k){
 for(let j=0;j<k;j++)[x,y]=[-y,x-1.6]
 return [x,y]
}
function place41(a,k,offset=0){
 ;[a.x,a.y]=rotate41(-.145,offset,k)
 a.yaw=k*Math.PI/2
}
function floorFor(p,name,seed,k=0){
 let m=layout(name,seed),a=p.width/2,f=[[-.2,-.2,0,.2],[.6,-1,1,-.6]]
 const xy=([c,r])=>[(9-r)*.2,(1-c)*.2]
 for(let path of m.polylines)for(let i=1;i<path.length;i++){
  let [x,y]=xy(path[i-1]),[u,v]=xy(path[i])
  f.push([Math.min(x,u)-a,Math.min(y,v)-a,Math.max(x,u)+a,Math.max(y,v)+a])
 }
 return f.map(([x,y,u,v])=>{
  let [X,Y]=rotate41(x,y,k),[U,V]=rotate41(u,v,k)
  return [Math.min(X,U),Math.min(Y,V),Math.max(X,U),Math.max(Y,V)]
 })
}
if(typeof module!=='undefined')module.exports={floorFor,place41}
