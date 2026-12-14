module.exports=h=>{
 h=require('../S0.3.4/patch.cjs')(h)
 function sub(a,b){if(!h.includes(a))throw Error(a.slice(0,70));h=h.replaceAll(a,b)}
 sub('this.sideTicks=this.sideMax=0;', 'this.firstL=this.firstR=null;this.skew=0;this.wideEnd=0;this.sideTicks=this.sideMax=0;')
 sub('if(this.white&&!this.recheckGrid',`if(mask&1)this.firstL??=dist
   if(mask&128)this.firstR??=dist
   if(this.firstL!==null&&this.firstR!==null){
    const diff=this.firstL-this.firstR
    if(Math.abs(diff)>.010)this.skew=clamp(Math.atan(diff/.0777),-.35,.35)
   }
   if(count>=4||mask&129)this.wideEnd=travel
   const clearOfBar=(!this.skew&&this.wideEnd<.020&&count<=2)||this.white||travel>=.055||!(mask&60)||travel-this.wideEnd>=.017
   if(this.white&&!this.recheckGrid`)
 sub('else if(!this.black&&travel>=','else if(!this.black&&clearOfBar&&travel>=')
 sub('const swept=(yaw-this.arcYaw)*this.sign','const swept=(yaw-this.arcYaw+this.skew)*this.sign')
 sub('this.searchOrigin=this.arcYaw+this.sign','this.searchOrigin=this.arcYaw-this.skew+this.sign')
 sub('if(count===8)this.startBlack=true','if(count>=7)this.startBlack=true')
 sub('if(count===8)this.fullAt??=dist',`if(count>=7){
    if(this.fullAt===null){this.fullAt=dist;this.commonMask=mask}
    this.commonMask&=mask
    if(this.commonMask.toString(2).replaceAll('0','').length<7){this.fullAt=dist;this.commonMask=mask}
   }`)
 sub('dist-this.start>.029&&count===8','dist-this.start>.029&&count>=7')
 sub('this.sideTicks=this.sideMax=0;', 'this.adjL=this.adjR=0;this.sideTicks=this.sideMax=0;')
 sub('if(count>=4){this.left||=!!(mask&1);this.right||=!!(mask&128)}',`if(count>=4){
    this.adjL=(mask&14)===14&&!(mask&128)?this.adjL+1:0
    this.adjR=(mask&112)===112&&!(mask&1)?this.adjR+1:0
    this.left||=!!(mask&1)||this.racing&&side===1&&this.adjL>=3
    this.right||=!!(mask&128)||this.racing&&side===3&&this.adjR>=3
   }`)
 sub("if(this.state==='循迹'&&count<=3&&(mask&24))",`if(this.state==='循迹'&&count===0&&this.preLoss35&&!this.wait35&&this.time-(this.last35??-3000)>1200){
   const cells=(dist+.075-this.anchor)/.20
   const grid=cells>.7&&Math.abs(cells-Math.round(cells))<.13
   if(this.racing){
    this.wait35=this.time;this.last35=this.time;this.blindYaw=yaw
    this.event('暂失信号')
   }
  }
  this.preLoss35=this.state==='循迹'&&count>0&&count<=3&&!!(mask&60)
  if(this.wait35){
   if(s[25])return this.end('反馈异常 '+s[25])
   if(!count&&this.time-this.wait35<560){
    cpu.fn(1024,mask,L,R,cpu.yaw,V,.035,c.kp,c.ki,c.kd,c.wp,c.wi,0,2,clamp(.3*(this.blindYaw-yaw),-.055,.055))
    return
   }
   this.wait35=0;this.slowUntil=this.time+350
   this.event(count?'信号恢复':'信号持续缺失')
  }
  if(this.state==='循迹'&&count<=3&&(mask&24))`)
 if(h.includes('<main>'))sub("Object.assign(dictionary,{'六项混合'", "Object.assign(dictionary,{'暂失信号':'Signal lost','信号恢复':'Signal restored','信号持续缺失':'No signal','六项混合'")
 return h
}
