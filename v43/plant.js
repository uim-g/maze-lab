// SI units. x forward, y left, positive yaw CCW. Only optics has access to floor.
const PI=Math.PI, clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const defaults={mass:.45,inertia:.0019,track:.129,radius:.0325,load:.72,
 rpm:450,stall:.1471,tau:.08,dead:.12,bias:3,volts:8.2,resistance:.16,capacity:3.5,
 staticMu:.85,slideMu:.65,drag:.024,offset:.08495,pitch:.0111,height:.0098,
 threshold:.5,spread:.025,noise:.01,ambient:0,black:.08,white:.92,delay:2,
 width:.020,seed:42}
class Plant{
 constructor(p={}){
  this.p={...defaults,...p}
  this.x=this.y=this.yaw=this.v=this.w=this.tick=this.ah=0
  this.omega=[0,0];this.angle=[0,0];this.slip=[false,false]
  this.V=this.p.volts;this.current=0
 }
 step(left,right,brake=false){
  const p=this.p,dt=.001,b=p.track/2,r=p.radius,m=p.mass,I=p.inertia
  const free=p.rpm*PI/30,J=p.tau*p.stall/free
  const u=[left,right].map(q=>brake?0:Math.sign(q)*clamp((Math.abs(q)-p.dead)/(1-p.dead),0,1))
  const k=[1-p.bias/100,1+p.bias/100]
  const emf=this.omega.map((o,i)=>o/(free*k[i]))
  const open=Math.max(0,p.volts-2*this.ah/p.capacity)
  // Solve supply sag for motoring current. No regeneration.
  let V=open
  for(let n=0;n<5;n++){
   this.current=.12+u.reduce((a,h,i)=>a+2*Math.max(0,h*(h*V/7.4-emf[i])),0)
   V=Math.max(0,open-p.resistance*this.current)
  }
  this.V=V;this.ah+=this.current*dt/3600
  for(let i=0;i<2;i++){
   const torque=p.stall*(u[i]||brake?clamp(u[i]*V/7.4-emf[i],-1.15,1.15):-.035*emf[i])
   this.omega[i]+=dt*torque/J
  }
  // Rolling resistance and front ball caster yaw resistance.
  this.v-=clamp(this.v,-p.drag*9.81*dt,p.drag*9.81*dt)
  const dw=p.drag*m*9.81*(1-p.load)*.121*dt/I
  this.w-=clamp(this.w,-dw,dw)
  // Project two longitudinal contact impulses onto friction limits.
  const A=r*r/J+1/m+b*b/I,B=1/m-b*b/I
  const error=[r*this.omega[0]-this.v+b*this.w,r*this.omega[1]-this.v-b*this.w]
  const normal=m*9.81*p.load*dt/2,h=[0,0]
  for(let n=0;n<10;n++)for(let i=0;i<2;i++){
   let f=(error[i]-B*h[1-i])/A
   this.slip[i]=Math.abs(f)>normal*p.staticMu
   h[i]=this.slip[i]?Math.sign(f)*normal*p.slideMu:f
  }
  for(let i=0;i<2;i++){
   this.omega[i]-=r*h[i]/J
   this.angle[i]+=dt*this.omega[i]
  }
  this.v+=(h[0]+h[1])/m;this.w+=b*(h[1]-h[0])/I
  const mid=this.yaw+this.w*dt/2
  this.x+=dt*this.v*Math.cos(mid);this.y+=dt*this.v*Math.sin(mid)
  this.yaw+=dt*this.w;this.tick++
 }
}
function floorRects(p,scene){
 const a=p.width/2
 let f=[[-.5,-a,scene==='turn'?.45+a:3,a]]
 if(scene==='cross'||scene==='turn')f.push([.45-a,scene==='turn'?0:-1,.45+a,1])
 if(scene==='gap')f=[[-.5,-a,.35,a],[.5,-a,3,a]]
 return f
}
const rays=[[0,0]]
for(let j=1;j<=4;j++)for(let i=0;i<6*j;i++){
 const t=PI*i/(3*j);rays.push([j*Math.cos(t)/4,j*Math.sin(t)/4])
}
class Optics{
 constructor(p){
  this.p=p;this.seed=p.seed;this.queue=[];this.bits=Array(8).fill(0)
  this.trim=this.bits.map(()=>this.rand()*p.spread)
 }
 rand(){this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0;return this.seed/2147483648-1}
 sample(body,floor){
  const p=this.p,c=Math.cos(body.yaw),s=Math.sin(body.yaw)
  this.radius=.0015+.28*p.height
  this.channels=this.bits.map((_,i)=>{
   const lateral=(3.5-i)*p.pitch
   const x=body.x+c*p.offset-s*lateral,y=body.y+s*p.offset+c*lateral
   const r=this.radius
   const near=floor.filter(z=>x+r>=z[0]&&x-r<=z[2]&&y+r>=z[1]&&y-r<=z[3])
   let hits=0
   if(near.length)for(const [dx,dy] of rays){
    const X=x+dx*this.radius,Y=y+dy*this.radius
    for(const z of near)if(X>=z[0]&&X<=z[2]&&Y>=z[1]&&Y<=z[3]){hits++;break}
   }
   const coverage=hits/rays.length
   const signal=clamp(p.white+(p.black-p.white)*coverage+p.ambient+p.noise*this.rand(),0,1)
   return {x,y,coverage,signal,bit:+(signal<p.threshold+this.trim[i])}
  })
  this.queue.push({at:body.tick+p.delay,data:this.channels.map(a=>a.bit)})
  while(this.queue.length&&this.queue[0].at<=body.tick)this.bits=this.queue.shift().data
 }
}
if(typeof module!=='undefined')module.exports={Plant,Optics,floorRects,defaults}
