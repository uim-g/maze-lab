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
 if(name==='lab')return {polylines:[[[1,9],[1,5],[3,5],[3,7],[1,7]],[[3,7],[5,7],[5,5]],[[1,7],[0,7]],[[3,5],[5,5]]],goalNodes:[[5,5]]}
 if(MAPS[name])return MAPS[name]
 // Randomized spanning tree with extra loops. Reserve a single entrance and a terminal leaf.
 let rand=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
 let paths=[[[1,9],[1,8]]],seen=new Set(['1,9','1,8','5,5']),stack=[[1,8]]
 while(stack.length){
  let [x,y]=stack.at(-1),opts=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(q=>q.every(v=>v>=0&&v<10)&&!seen.has(String(q)))
  if(!opts.length){stack.pop();continue}
  let next=opts[Math.floor(rand()*opts.length)]
  paths.push([[x,y],next]);seen.add(String(next));stack.push(next)
 }
 for(let i=0;i<10;i++){let x=Math.floor(rand()*9),y=Math.floor(rand()*9);if(y!==5)paths.push([[x,y],[x+1,y]])}
 paths.push([[5,6],[5,5]])
 return {polylines:paths,goalNodes:[[5,5]]}
}
function floorFor(p,name,seed){
 let m=layout(name,seed),a=p.width/2,f=[[-.035,-.07,.015,.07]]
 const xy=([c,r])=>[(9-r)*.2,(1-c)*.2]
 for(let path of m.polylines)for(let i=1;i<path.length;i++){
  let [x,y]=xy(path[i-1]),[u,v]=xy(path[i])
  f.push([Math.min(x,u)-a,Math.min(y,v)-a,Math.max(x,u)+a,Math.max(y,v)+a])
 }
 for(let g of m.goalNodes){let [x,y]=xy(g);f.push([x-.055,y-.055,x+.055,y+.055])}
 return f
}
if(typeof module!=='undefined')module.exports=floorFor
