module.exports=h=>{
 h=require('../S0.3.3/patch.cjs')(h)
 function sub(a,b){if(!h.includes(a))throw Error(a.slice(0,55));h=h.replaceAll(a,b)}
 sub('let disagreement=0;',`if(this.state==='循迹'&&count<=3&&(mask&24))this.lastGyro=cpu.yaw
  if(this.state==='陀螺搜线'){
   if(!c.imu||!c.ir||s[25]||this.age>=4000||Math.abs(dist-this.sweepDist)>.045)return this.end('丢线停车')
   const delta=cpu.yaw-this.sweepRef
   const targets=this.smallSweep?[.12,-.12,0]:[.16,-.20,.38,-.42,.59,-.59,0]
   this.lockTicks=(mask&24)&&count<=3?this.lockTicks+1:0
   if(this.lockTicks>=3){
    this.clear();this.enter('循迹');this.event('重新捕获');this.slowUntil=this.time+600
    this.tries=0;this.yawWindow=[];return
   }
   const error=targets[this.sweepIndex]*this.sweepSign-delta
   if(Math.abs(error)<.035&&this.age>100){
    if(++this.sweepIndex===targets.length)return this.end('丢线停车')
   }
   cpu.fn(1024,mask,L,R,cpu.yaw,V,0,c.kp,c.ki,c.kd,c.wp,c.wi,0,3,clamp(.7*error,-.135,.135));return
  }
  const sweep=(ref)=>{
   if(!c.imu||!c.ir||s[25]||this.time-(this.sweepTime??-1e6)<5500)return this.end('丢线停车')
   this.smallSweep=this.state==='路口复核';this.sweepTime=this.time;this.sweepRef=ref;this.sweepSign=this.lastSign||1
   this.lockTicks=this.sweepIndex=0;this.sweepDist=dist;this.clear()
   this.enter('陀螺搜线');s[18]=1;s[3]=s[8]=0
  }
  if(this.pause34){
   s[18]=1;s[3]=s[8]=0
   if(this.time-this.pause34<550)return
   this.pause34=0;this.cautious=true;this.yawWindow=[];this.clear();this.slowUntil=this.time+900
   this.event('航向复核')
   if(!count&&this.state==='循迹')return sweep(this.lastGyro??cpu.yaw)
  }
  if((this.state==='陀螺转向'||(s[25]===2&&this.state==='转向'))&&c.imu&&c.ir){
   if(this.state!=='陀螺转向'){
    this.enter('陀螺转向');this.clear();s[25]=0;this.alignLock=0;this.alignDist=dist
   }
   if(s[25]||this.age>3200||Math.abs(dist-this.alignDist)>.04)return this.end('航向反馈冲突')
   const e=this.rawTurnGoal-cpu.yaw
   if(Math.abs(e)<.06){
    if((mask&60)&&count<=3){
     if(++this.alignLock>=3){this.clear();this.returning=false;this.enter('循迹');this.slowUntil=this.time+600;return}
    }else if(Math.abs(e)<.025)return sweep(this.rawTurnGoal)
   }else this.alignLock=0
   cpu.fn(1024,mask,L,R,cpu.yaw,V,0,c.kp,c.ki,c.kd,c.wp,c.wi,0,3,clamp(.6*e,-.125,.125));return
  }
  if(s[25]===2&&this.state==='搜线'&&c.imu&&c.ir){
   s[25]=0;return sweep(cpu.yaw+this.searchOrigin-yaw)
  }
  let disagreement=0;`)
 sub("if(change>.24||(!count&&change>.15))return this.end('航向反馈冲突')",`if(change>.24||(!count&&change>.15)){
    if((this.state!=='差速过弯'&&Math.abs(cpu.rate)>75)||s[25]||this.time-(this.prevPause??-1e6)<2200||!['循迹','差速过弯','前探'].includes(this.state))return this.end('航向反馈冲突')
    this.prevPause=this.pause34=this.time;this.event('航向暂停');s[18]=1;s[3]=s[8]=0;return
   }`)
 sub("if(this.tries++)return this.end('丢线停车')","if(this.tries++)return sweep(cpu.yaw+this.searchOrigin-yaw)")
 sub("if(this.age>2250||this.retreatFrom-dist>.136||remaining>Math.min(.206,link.n*.2-.006))return this.end('丢线停车')","if(this.age>2250||this.retreatFrom-dist>.136||remaining>Math.min(.206,link.n*.2-.006))return Math.abs(this.holdYaw-yaw)>.18?this.end('丢线停车'):sweep(cpu.yaw+this.holdYaw-yaw)")
 sub('this.target=yaw+angle;', 'this.target=yaw+angle;this.rawTurnGoal=cpu.yaw+angle;')
 sub('if(this.goal&&!this.racing){',`if(this.goal&&!this.racing){
     const [gx,gy]=move(this.k,this.dir,cells).split(',').map(Number)
     if(gx<3||gx>5||Math.abs(gy)<3||Math.abs(gy)>5)return this.end('终点位置异常')`)
 if(h.includes('<main>')){
 sub('<button id="all61">','<button id="preset34" type="button">六项混合 · 30/min</button><button id="all61">')
 sub("$('shuffle61').onclick=",`$('preset34').onclick=()=>{
  configure61([{type:'random',types:['white','motor','mu','loss','fade','glare'],rate:30,duration:500,scale:1,seed:2289302996}]);refresh61()
 }
 $('shuffle61').onclick=`)
 sub("Object.assign(dictionary,{'路口复核'", "Object.assign(dictionary,{'六项混合':'Six faults','陀螺搜线':'Gyro sweep','航向暂停':'Heading check','航向复核':'Heading recheck','重新捕获':'Line reacquired','路口复核'")
 sub("+(pilot.cautious?", "+(pilot.pause34?' · 航向暂停':pilot.state==='陀螺搜线'?' · 陀螺搜线':'')+(pilot.cautious?")
 }
 return h
}
