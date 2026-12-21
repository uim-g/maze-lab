const fs=require('fs'),{Plant,Optics}=require('../physics/plant'),{floorFor,place41}=require('../legacy/v41/floors')
const Pilot=new Function('Controller','Graph','move','mod',fs.readFileSync('legacy/v42/nav.js','utf8')+';return Pilot')(require('../firmware/bridge'),...Object.values(require('../navigation/graph')))
const bytes=fs.readFileSync('navigation/drive.wasm')
function sim(name,saved=null,options={}){
 let a=new Plant(),eye=new Optics(a.p),floor=floorFor(a.p,name,options.seed,options.corner),pilot=new Pilot(bytes,options,saved),s=pilot.s
 const c={speed:.25,fast:.55,ir:true,enc:true,imu:true,biasGyro:.35,kp:.042,ki:.002,kd:.0018,wp:.75,wi:5,...options}
 place41(a,options.corner||0);eye.sample(a,floor)
 let len=0
 while(!pilot.finished&&a.tick<2400000){
 a.step(s[3],s[8],s[18]);pilot.cpu.sense(a,c)
 if(options.observe)options.observe(a)
 if(!(a.tick%2))eye.sample(a,floor)
 if(!(a.tick%5))pilot.update(eye.bits,a.V,c)
 if(process.env.DEBUG&&len!==pilot.log.length){len=pilot.log.length;console.log(a.tick,pilot.k,pilot.dir,pilot.log.at(-1).msg,...[a.x,a.y,a.yaw*57.296].map(v=>v.toFixed(3)),eye.bits.join(''))}
 }
 if(pilot.racing&&pilot.success){
  const [x,y,u,v]=floor[1]
  require('assert')(eye.channels.every(z=>z.x>=x&&z.x<=u&&z.y>=y&&z.y<=v),'sensors missed END')
  console.log('Verified END sensors',eye.bits.join(''))
 }
 console.log(name,pilot.racing?'run':'map',pilot.state,pilot.time,pilot.k,pilot.log.length)
 return pilot
}
if(require.main===module)for(let name of process.argv.slice(2)){
 let p=sim(name,null,{stop:process.env.STOP||'smart'});if(p.success)sim(name,p.graph)
}
module.exports=sim
