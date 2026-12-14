module.exports=h=>{
 h=require('../S0.3.5/patch.cjs')(h)
 return h.replaceAll('let yaw=.85*cpu.yaw',`const discrepancy36=cpu.yaw-(R-L)*.20420352/1040/.129
  if(this.anchor36!==this.anchor||this.key36!==this.k||this.state==='转向'){
   this.anchor36=this.anchor;this.key36=this.k;this.base36=discrepancy36
  }
  let yaw=.85*cpu.yaw`)
 .replaceAll('let n=Math.max(1,Math.round((this.center-this.anchor)/.2))',`let n=Math.max(1,Math.round((this.center-this.anchor)/.2))
   if(!this.racing&&!this.patch&&!this.white&&c.imu&&c.enc&&n>1){
    const residual=Math.abs(discrepancy36-this.base36)
    const length=this.center-this.anchor
    const corrected=length-Math.min(.16,residual*.129/2)
    if(residual>1.1&&Math.abs(corrected-(n-1)*.2)<.055&&Math.abs(length-n*.2)>.045){
     n--;this.event('打滑计格修正')
    }
   }`)
 .replace('const words=',"Object.assign(dictionary,{'打滑计格修正':'Wheel slip distance corrected'});const words=")
}
