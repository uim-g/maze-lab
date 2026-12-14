// One time base, ms. No access to maze topology in controller or fault scheduler.
function installFaults(a,list,angle=0){
 a.schedule=list.map(f=>({...f}));a.yaw+=angle*Math.PI/180
 a.active='';a.f={};faultTick(a)
}
function faultTick(a){
 const t=a.tick
 if(a.nextChange>t)return
 let f={motor:[1,1],mu:[1,1],loss:[0,0],ir:{},offset:0,tilt:0,sag:0,drift:0,fade:0,glare:0},labels=[]
 a.nextChange=Number.MAX_SAFE_INTEGER
 for(const e of a.schedule){
  const end=e.at+e.duration
  if(t<e.at){a.nextChange=Math.min(a.nextChange,e.at);continue}
  if(t>=end)continue
  a.nextChange=Math.min(a.nextChange,end)
  let v=e.value
  if(e.type==='black'||e.type==='white')f.ir[e.channel]=+(e.type==='black')
  else if(['motor','mu','loss'].includes(e.type))f[e.type][e.channel]=e.type==='loss'?v/100:1-v/100
  else if(e.type==='offset')f.offset=v/1000
  else if(e.type==='tilt')f.tilt=v*Math.PI/180
  else if(['sag','drift','fade','glare'].includes(e.type))f[e.type]=v
  labels.push(e.type+'#'+(e.channel+1))
 }
 a.active=labels.join('+');a.f=f
}
function advanceSix(body,cpu,eye,floor,pilot,c){
 const s=pilot.s,old=body.active
 body.step(s[3],s[8],s[18])
 faultTick(body)
 if(old!==body.active){pilot.event('Fault '+(body.active||'off')+' @ '+body.tick+' ms');pilot.log.at(-1).time=body.tick}
 cpu.sense(body,c)
 if(body.tick%2===0)eye.sample(body,floor)
 if(body.tick%5===0)pilot.update(eye.bits,body.V,c)
}
