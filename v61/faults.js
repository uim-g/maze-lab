// Separate deterministic stream. No controller, sensor or maze data is read.
const amplitudes={black:1,white:0,offset:8,tilt:8,motor:30,mu:85,loss:50,drift:10,sag:1.5,fade:.65,glare:.5}
function drawRandom(a){
 let t=a.faultSeed=(a.faultSeed+0x6D2B79F5)>>>0
 t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61)
 return ((t^t>>>14)>>>0)+.5
}
function waitRandom(a){return Math.max(1,Math.round(-Math.log(drawRandom(a)/4294967296)*60000/a.random.rate))}
function spawnRandom(a){
 const r=a.random,pick=n=>Math.floor(n*drawRandom(a)/4294967296)
 const type=r.types[pick(r.types.length)]
 const channel=pick(['black','white'].includes(type)?8:['motor','mu','loss'].includes(type)?2:1)
 let value=amplitudes[type]
 if(!['black','white'].includes(type)){
  value=Math.min(['motor','mu','loss'].includes(type)?100:Infinity,value*r.scale)
  if(['offset','tilt','drift'].includes(type)&&pick(2))value=-value
 }
 const e={type,channel,value,at:a.tick,duration:r.duration,random:true}
 a.schedule.push(e);a.faultCount++;a.lastFault=e;a.due=a.tick+waitRandom(a)
}
// One time base, ms. No access to maze topology in controller or fault scheduler.
function installFaults(a,list,angle=0){
 a.random=list.find(f=>f.type==='random')
 if(a.random){
  const r=a.random
  if(!Array.isArray(r.types)||!r.types.length||!r.types.every(t=>Object.hasOwn(amplitudes,t))||
    !(r.rate>0&&r.rate<=120&&r.duration>=1&&r.duration<=60000&&r.scale>0&&r.scale<=1.5&&Number.isInteger(r.seed)))throw Error('Invalid random plan')
 }
 a.schedule=list.filter(e=>e.type!=='random').map(f=>({...f}))
 a.faultCount=0;a.faultSeed=a.random?.seed>>>0
 a.due=a.random?waitRandom(a):Number.MAX_SAFE_INTEGER
 a.yaw+=angle*Math.PI/180
 a.active='';a.f={};faultTick(a)
}
function faultTick(a){
 const t=a.tick
 if(a.nextChange>t)return
 let f={motor:[1,1],mu:[1,1],loss:[0,0],ir:{},offset:0,tilt:0,sag:0,drift:0,fade:0,glare:0},labels=[]
 if(a.due<=t)spawnRandom(a)
 a.nextChange=a.due
 a.schedule=a.schedule.filter(e=>!e.random||e.at+e.duration>t)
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
 if(body.lastFault?.at===body.tick){
  const e=body.lastFault
  pilot.event('Random '+e.type+' #'+(e.channel+1)+' · '+e.duration+' ms')
  Object.assign(pilot.log.at(-1),{time:e.at,fault:{...e}})
 }else if(old!==body.active){pilot.event('Fault '+(body.active||'off')+' @ '+body.tick+' ms');pilot.log.at(-1).time=body.tick}
 cpu.sense(body,c)
 if(body.tick%2===0)eye.sample(body,floor)
 if(body.tick%5===0)pilot.update(eye.bits,body.V,c)
}
