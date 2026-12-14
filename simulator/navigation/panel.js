let pilot,archive={},key
function begin(race=false){
 key=$('scene').value+'-'+$('seedNum').value
 const config={strategy:$('strategy').value,stop:$('finish').value,metric:$('metric').value}
 pilot=new Pilot(bytes,config,race?archive[key]:null)
 cpu=pilot.cpu;s=pilot.s
}
function refresh(){
 const g=pilot.graph,plan=g.paths('0,0',0,$('metric').value).best
 $('race').disabled=!archive[key]||run
 $('status').textContent=(pilot.racing?'竞速':'探索')+'  /  '+pilot.state+'  ·  ('+pilot.k+')'
 $('events').textContent=pilot.log.slice(-6).map(e=>(e.time/1000).toFixed(3)+'  ('+e.node+')  '+e.msg).join('\n')
 $('summary').textContent=Object.keys(g.nodes).length+' 个节点 · '+(plan?'已知路线 '+plan.path.map(i=>'→↑←↓'[i]).join(' '):'尚未找到终点')
 const ctx=$('graph').getContext('2d')
 ctx.clearRect(0,0,500,440)
 const points=Object.keys(g.nodes).map(k=>k.split(',').map(Number))
 let x=Math.min(...points.map(p=>p[0])),y=Math.max(...points.map(p=>p[1]))
 let scale=Math.min(430/Math.max(3,...points.map(p=>p[0]-x)),370/Math.max(3,...points.map(p=>y-p[1])))
 const point=k=>{let [u,v]=k.split(',').map(Number);return [35+(u-x)*scale,35+(y-v)*scale]}
 function edge(a,b,color,width){
  ctx.beginPath();ctx.moveTo(...point(a));ctx.lineTo(...point(b));ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
 }
 for(let [k,node] of Object.entries(g.nodes))for(let [d,e] of Object.entries(node))
  edge(k,e?.to||move(k,+d,.22),e?'#7891a4':'#ef923a',5)
 let prev='0,0'
 for(let d of plan?.path||[]){let q=g.nodes[prev][d].to;edge(prev,q,'#07997c',7);prev=q}
 for(let k in g.nodes){
  ctx.fillStyle=k===pilot.k?'#eb6535':g.goals.includes(k)?'#009979':'#183045'
  ctx.beginPath();ctx.arc(...point(k),k===pilot.k?10:6,0,Math.PI*2);ctx.fill()
 }
}
$('race').onclick=()=>{if(archive[key]){reset(true);$('play').click()}}
$('explore').onclick=()=>reset()
for(let id of ['strategy','finish','seedNum'])$(id).onchange=()=>reset()
$('metric').onchange=()=>refresh()
$('overview').onchange=()=>draw()
$('json').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({key,p,c,config:pilot.cfg,events:pilot.log,graph:pilot.graph},null,2)]))
 a.download='navigation-'+key+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
