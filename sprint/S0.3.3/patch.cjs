module.exports=h=>{
 h=require('../S0.3.2/patch.cjs')(h)
 function sub(a,b){if(!h.includes(a))throw Error(a.slice(0,60));h=h.replaceAll(a,b)}
 sub('if(this.racing&&c.enc&&c.imu){','let disagreement=0;if(this.racing&&c.enc&&c.imu){')
 sub('const change=Math.abs(discrepancy-history[0])','const change=disagreement=Math.abs(discrepancy-history[0])')
 sub("if(this.state==='循迹'&&remaining<.028)",`const narrow=count>0&&count<=3&&(mask/(mask&-mask))===(1<<count)-1
   let error=0
   if(narrow)for(let j=0;j<8;j++)if(mask&(1<<j))error+=(7-2*j)/count
   const tracking=this.state==="循迹"&&dist-this.anchor>.075
   const bias=tracking&&narrow&&Math.abs(error)>=2.8?Math.sign(error):0
   this.biasTicks=bias&&this.biasSide===bias?this.biasTicks+1:0
   this.biasSide=bias
   const jump=tracking&&narrow&&this.prevErr!=null&&Math.abs(error-this.prevErr)>=2&&!(this.route.length&&Math.abs(remaining-.095)<.019&&Math.abs(error)<2.8)
   this.prevErr=tracking&&narrow?error:null
   const recovered=['搜线','沿原路退回','断线确认','倒车'].includes(this.state)
   const danger=tracking&&(jump||this.biasTicks>=2||disagreement>.045)
   if(danger||recovered){
    if(!(this.time<this.slowUntil)){
     this.alarms=(this.alarms||0)+1
     if(this.alarms>=3)this.cautious=true
     this.event(this.cautious?'持续限速':'自适应减速')
    }
    this.slowUntil=this.time+350
   }
   if(this.time<this.slowUntil||this.cautious){
    const limit=this.time<this.slowUntil?.16:.35
    speed=Math.min(speed,limit,s[19]+.004)
   }
   if(s[25])return this.end('反馈异常 '+s[25])
   const retry=()=>{
    if(this.retried===this.k||remaining<-.025)return false
    this.retried=this.k;this.holdYaw=this.lineNode===this.k?this.lineYaw:yaw;this.retreatFrom=dist
    this.clear();this.enter('路口复核');s[18]=1;s[3]=s[8]=0;return true
   }
   if(tracking&&narrow&&(mask&24)&&!danger&&!(this.time<this.slowUntil)){this.lineYaw=yaw;this.lineNode=this.k}
   if(this.state==="循迹"&&remaining<.028&&retry())return
   if(tracking&&this.retried!==this.k&&remaining<.22&&remaining>.025&&(jump||this.biasTicks>=2)){
    if(retry())return
   }
   if(this.state==='路口复核'){
    if(this.age>2250||this.retreatFrom-dist>.136||remaining>Math.min(.206,link.n*.2-.006))return this.end('丢线停车')
    if(this.age<400){cpu.fn(1024,mask,L,R,cpu.yaw,V,0,c.kp,c.ki,c.kd,c.wp,c.wi,0,2,.35*(this.holdYaw-yaw));return}
    if(remaining>=Math.min(.175,link.n*.2-.026)&&narrow){
     this.clear();this.enter('循迹');this.slowUntil=this.time+700;this.event('自适应减速');return
    }
    mode=2;speed=-.09;trim=.28*(this.holdYaw-yaw)
   }
   if(this.state==='循迹'&&remaining<.028)`)
 sub("let travel=dist-this.start",`let travel=dist-this.start
   if(this.racing&&this.white&&count>=4&&Math.abs(remaining-.095)<.03&&travel<.04){
    this.white=false;this.start=dist;travel=0;this.fly=through;this.black=true;this.fullAt=null
   }`)

 if(h.includes('<main>')){
 sub("Object.assign(dictionary,{'航向反馈冲突'", "Object.assign(dictionary,{'路口复核':'Rechecking junction','自适应减速':'Adaptive slowdown','持续限速':'Reduced pace','航向反馈冲突'")
 sub("+(body.active?'⚠ '+body.active:'')","+(body.active?'⚠ '+body.active:'')+(pilot.cautious?' · 持续限速':pilot.time<pilot.slowUntil?' · 自适应减速':'')")
 }
 return h
}
