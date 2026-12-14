module.exports=h=>{
 h=require('../S1.0/patch.cjs')(h)
 function edit(a,b){if(!h.includes(a))throw Error(a);h=h.replaceAll(a,()=>b)}
 edit('paths.push([[5,7],[5,6]])\n return {polylines:paths,goalNodes:[[5,5]]}',`const entry=[[[5,7],[5,6]],[[7,5],[6,5]],[[5,3],[5,4]],[[3,5],[4,5]]][Math.floor(rand()*4)]
 paths.push(entry)
 return {polylines:paths,goalNodes:[entry[1]]}`)
 edit('function rotate41(x,y,k){', 'function rotate41(x,y,k){if(k>=4){[x,y]=[-y,-x];k-=4}')
 edit('rotate41(-.145,offset,k)','rotate41(-.145,k>=4?-offset:offset,k)')
 edit('a.yaw=k*Math.PI/2','a.yaw=(k>=4?k-5:k)*Math.PI/2')
 edit('corner=seed%4','corner=seed%4+(job.corner>=4?4:0)')
 edit('this.k=g.record(prev,d,n,exits,goal)',`this.k=g.record(prev,d,n,exits,goal)
  if(!goal&&(d===1||d===3)&&n>=1){
   const y=Number(this.k.split(',')[1])
   if(y&&(!g.side11||Math.abs(y)>=2)&&Math.sign(y)!==g.side11){
    g.side11=Math.sign(y);this.event(y>0?'中心在左':'中心在右')
   }
  }`)
 edit('if(!signs.length)signs=[-1,1]', 'if(!signs.length)signs=[-1,1];if(g.side11&&signs.includes(g.side11))signs=[g.side11]')
 edit('Math.abs(x-4.5)+Math.abs(Math.abs(y)-4)','Math.abs(x-4)+Math.abs((g.side11?y*g.side11:Math.abs(y))-4)')
 if(h.includes('<main>')){
 const names=['左下出发 ↑','右下出发 ←','右上出发 ↓','左上出发 →','左下出发 →','右下出发 ↑','右上出发 ←','左上出发 ↓']
 edit(h.match(/<select id="corner"[^>]*>.*?<\/select>/)[0],'<select id="corner" aria-label="Start and heading">'+[0,4,1,5,2,6,3,7].map(i=>'<option value="'+i+'">'+names[i]+'</option>').join('')+'</select>')
 edit('<p id="distance">','<small id="side11"></small><p id="distance">')
 edit('function refresh(){','function refresh(){ $("side11").textContent=pilot.graph.side11?(pilot.graph.side11>0?"中心在左":"中心在右"):"中心方向待定";')
 edit('const words=',"Object.assign(dictionary,{'中心在左':'Center left of initial heading','中心在右':'Center right of initial heading','中心方向待定':'Center side unknown'});const words=")
 }
 return h
}
