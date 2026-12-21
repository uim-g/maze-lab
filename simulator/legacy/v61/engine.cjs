const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let old=read('Phase5.html')
let core=old.slice(old.indexOf('// SI units.'),old.indexOf('let cpu,s,c={}'))
function rep(a,b){if(!core.includes(a))throw Error(a);core=core.replace(a,()=>b)}
rep('const open=Math.max(0,p.volts-','const open=Math.max(0,p.volts-this.f.sag-')
rep('this.omega[i]+=dt*torque/J','this.omega[i]+=dt*torque*(brake?1:this.f.motor[i])/J')
rep('normal*p.staticMu','normal*p.staticMu*this.f.mu[i]')
rep('normal*p.slideMu','normal*p.slideMu*this.f.mu[i]')
rep('const lateral=(3.5-i)*p.pitch','const span=(3.5-i)*p.pitch,lateral=span*Math.cos(body.f.tilt)+body.f.offset,forward=p.offset-span*Math.sin(body.f.tilt)')
rep('body.x+c*p.offset','body.x+c*forward')
rep('body.y+s*p.offset','body.y+s*forward')
rep('let hits=0\n   for(const [dx,dy] of rays)',`let hits=0
   const r=this.radius,near=floor.filter(z=>x+r>=z[0]&&x-r<=z[2]&&y+r>=z[1]&&y-r<=z[3])
   if(near.length)for(const [dx,dy] of rays)`)
rep('for(const z of floor)if(X','for(const z of near)if(X')
rep('p.white+(p.black-p.white)*coverage+p.ambient','p.white+(p.black-p.white)*(1-body.f.fade)*coverage+p.ambient+body.f.glare')
rep('while(this.queue.length&&this.queue[0].at<=body.tick)this.bits=this.queue.shift().data',`while(this.queue.length&&this.queue[0].at<=body.tick)this.raw=this.queue.shift().data
  this.bits=(this.raw||Array(8).fill(0)).map((v,i)=>body.f.ir[i]??v)`)
rep('this.count=a.angle.map(v=>c.enc?Math.round(v*1040/(2*Math.PI)):0)',`this.lastTicks??=[0,0];this.missed??=[0,0]
  this.count=a.angle.map((v,i)=>{
   const raw=Math.round(v*1040/(2*Math.PI)),delta=raw-this.lastTicks[i]
   this.lastTicks[i]=raw
   this.missed[i]+=delta*a.f.loss[i]
   return c.enc?raw-Math.trunc(this.missed[i]):0
  })`)
rep('c.biasGyro+this.drift','c.biasGyro+a.f.drift+this.drift')
module.exports=core+read('legacy/v61/faults.js')
