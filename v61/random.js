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
