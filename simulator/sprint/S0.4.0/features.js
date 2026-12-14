function features40(g,path){
 let k='0,0',d=0,n=0,run=0,bend=0,same=0,reverse=0,last=0,passes=0
 for(const dir of path){
  const edge=g.nodes[k][dir],t=mod(dir-d)
  if(t){
   bend+=t===2?2:1
   if(run===1&&last){if(t===last)same++;else reverse++}
   run=0;last=t
  }else if(k!=='0,0')passes++
  n+=edge.n;run+=edge.n;k=edge.to;d=dir
 }
 return [1,n,bend,same,reverse,passes]
}
