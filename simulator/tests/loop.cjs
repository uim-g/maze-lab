const {Plant,Optics,floorRects}=require('../physics/plant'),Controller=require('../firmware/bridge'),assert=require('assert')
const bytes=require('fs').readFileSync('firmware/control.wasm')
function sim(y,options={},scene='line',ms=3000){
 let c={ir:true,imu:true,enc:true,speed:.25,biasGyro:.35,kp:.042,ki:.002,kd:.0018,wp:.75,wi:5,turn:0,...options}
 let a=new Plant(),eye=new Optics(a.p),f=floorRects(a.p,scene),cpu=new Controller(bytes),s=cpu.state
 a.y=y;eye.sample(a,f)
 for(let j=0;j<ms;j++){
  a.step(s[3],s[8],s[18]);cpu.sense(a,c)
  if(a.tick%2===0)eye.sample(a,f)
  if(a.tick%5===0)cpu.update(eye.bits,a.V,c)
 }
 let result=[a.x,a.y,a.v,a.yaw*180/Math.PI,s[18],s[20]*180/Math.PI,s[25]]
 console.log(y,options,scene,result.map(v=>v.toFixed(4)).join(' '))
 return result
}
for(const y of [-.03,-.015,0,.015,.03]){
 const [x,end,v,,,]=sim(y)
 assert(x>.68&&Math.abs(end)<.006&&Math.abs(v-.25)<.015)
}
for(const d of [90,-90,180]){
 const r=sim(0,{turn:d*Math.PI/180})
 assert(r[4]&&Math.abs(r[3]-d)<2.5)
}
assert(sim(0,{ir:false})[0]<.005)
assert(sim(0,{},'gap')[4])
assert(sim(0,{enc:false},'line',800)[6]===1)
assert(sim(0,{imu:false,turn:Math.PI/2},'line',1500)[6]===2)
assert.deepStrictEqual(sim(.01),sim(.01))
