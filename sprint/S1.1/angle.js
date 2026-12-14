// Rolling approach fixture. Set initial state once. A judge reads the first observed node.
function angleTrial(angle,width,arms,offset,velocity){
 const p={...defaults,width:width/1000},a=new Plant(p),eye=new Optics(p),pilot=new Pilot(bytes,{strategy:'hybrid',stop:'first',metric:'time',budgetMs:5000}),cpu=pilot.cpu
 const c={speed:velocity,fast:.90,kp:.042,ki:.002,kd:.0018,wp:.75,wi:5,biasGyro:.35,ir:true,enc:true,imu:true}
 const r=p.width/2,line=[[-.8,-r,arms.includes('F')?.9:r,r],[-r,arms.includes('R')?-.65:-r,r,arms.includes('L')?.65:r]]
 a.yaw=angle*Math.PI/180;a.x=-.12;a.y=offset/1000-p.offset*Math.sin(a.yaw)
 a.v=velocity;a.omega=[a.v/p.radius,a.v/p.radius]
 installFaults(a,[],0)
 pilot.state='循迹';pilot.anchor=-.28;cpu.state[19]=velocity;cpu.yaw=a.yaw
 eye.sample(a,line)
 let left=null,right=null,entry=null,observed='',done=false
 const samples=[]
 while(a.tick<2100&&!pilot.finished){
  advanceSix(a,cpu,eye,line,pilot,c)
  if(a.tick%5)continue
  const b=eye.bits
  if(b[0])left??=a.tick
  if(b[7])right??=a.tick
  if(b[0]||b[7])entry??=a.yaw*180/Math.PI
  if(a.tick<=450)samples.push([a.tick,b.join(''),Math.round(a.yaw*1800/Math.PI)/10])
  const node=pilot.graph.nodes['2,0']
  if(node&&!observed){observed=[0,1,3].map((d,i)=>d in node?'FLR'[i]:'').join('')||'-'}
  if(observed&&pilot.state==='循迹'&&a.tick>300&&Math.hypot(a.x,a.y)>.105){
   done=(pilot.dir===0?a.x:pilot.dir===1?a.y:-a.y)>.10&&b.some(Boolean)&&b.reduce((x,y)=>x+y)<=3;break
  }
 }
 return {angle,width,arms,offset,velocity,entry:entry?.toFixed(1),left,right,observed,done,ok:observed===arms&&done,samples}
}
