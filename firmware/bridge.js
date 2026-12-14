class Controller{
 constructor(bytes){
  const mem=new WebAssembly.Memory({initial:1})
  this.state=new Float32Array(mem.buffer,1024,26)
  this.fn=new WebAssembly.Instance(new WebAssembly.Module(bytes),{env:{__linear_memory:mem}}).exports.control
  this.seed=27;this.yaw=this.rate=this.drift=0;this.count=[0,0]
 }
 rand(){this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;return this.seed/2147483648-1}
 sense(a,c){
  this.count=a.angle.map(v=>c.enc?Math.round(v*1040/(2*Math.PI)):0)
  if(a.tick%2===0){
   this.drift+=.002*this.rand()
   this.rate=c.imu?Math.round(32.8*Math.max(-1000,Math.min(1000,a.w*180/Math.PI+c.biasGyro+this.drift+.25*this.rand())))/32.8:0
   this.yaw+=this.rate*Math.PI/180*.002
  }
 }
 update(bits,volts,c){
  this.fn(1024,c.ir?bits.reduce((m,b,i)=>m|(b<<i),0):0,...this.count,this.yaw,Math.round(volts*100)/100,c.speed,c.kp,c.ki,c.kd,c.wp,c.wi,c.turn)
 }
}
if(typeof module!=='undefined')module.exports=Controller
