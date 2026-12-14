const fs=require('fs')
module.exports=(h,fast,accel,decel,zone,start)=>{
 h=require('../S0.2/patch.cjs')(h,35,.18,58)
 function change(a,b){if(!h.includes(a))throw Error(a.slice(0,60));h=h.replaceAll(a,b)}
 change(fs.readFileSync(__dirname+'/../S0.2/drive.wasm').toString('base64'),fs.readFileSync(__dirname+'/drive.wasm').toString('base64'))
 change('speed=Math.min(c.fast,Math.sqrt(.16**2+2*1.25*Math.max(0,ahead-.126)))',`const available=Math.max(0,ahead-${zone/1000})
   const cap=Math.sqrt(.16**2+2*${decel}*available)
   const ramp=s[19]+.005*${accel}
   speed=Math.min(c.fast,cap,ramp)`)
 change('cpu.fn(1024,mask','if(this.racing&&mode===0)mode=4;cpu.fn(1024,mask')
 change('mode=2;speed=.10;trim=-.2*yaw','mode=2;speed=this.racing?'+start+':.10;trim=-.2*yaw')
 if(h.includes('const knobs='))change("fast:['竞速上限 m/s',.55,.2,.65", "fast:['竞速上限 m/s',"+fast+",.2,.95")
 return h
}
