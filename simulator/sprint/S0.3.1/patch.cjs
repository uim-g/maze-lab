module.exports=(h,trim=.16,mm=30)=>{
 h=require('../S0.3/patch.cjs')(h,.90,2.2,1.8,130,.10)
 function sub(a,b){if(!h.includes(a))throw Error(a);h=h.replaceAll(a,b)}
 sub("if(!this.fly)speed=this.racing?.12:.10",`if(!this.fly)speed=this.racing?.12:this.white||dist-this.start>.029&&count===8?.10:Math.min(c.speed,.25)`)
 sub('!this.black&&travel>=(',`!this.black&&travel>=(!this.racing&&!this.white&&c.speed<=.30?${mm/1000}:`)
 sub('else if(this.racing&&!this.patch',`else if(!this.racing&&!this.white&&(this.left||this.right)&&c.speed>=.14&&c.speed<=.30&&
       this.center-this.anchor>.14&&Math.abs((this.center-this.anchor)/.2-Math.round((this.center-this.anchor)/.2))<.18){
     const exits=[this.front?this.dir:-1,this.left?mod(this.dir+1):-1,this.right?mod(this.dir-1):-1].filter(e=>e>=0)
     const next=this.choose(exits,false,Math.round((this.center-this.anchor)/.2))
     if(this.finished)return
     const t=mod(next-this.dir)
     if(t===2){this.pendingBack=next;this.enter('轴心定位')}
     else if(!exits.includes(next))return this.end('出口与记录冲突')
     else{
      this.tries=0;this.anchor=this.center
      if(!t){this.enter('循迹');this.event('直穿路口')}
      else{this.sign=t===1?1:-1;this.dir=next;this.arcYaw=yaw;this.arcStart=dist;this.enter('差速过弯')}
     }
    }else if(this.racing&&!this.patch`)
 sub('let next=this.choose(exits,this.goal,n)','let next=this.pendingBack??this.choose(exits,this.goal,n);this.pendingBack=null')
 sub('const swept=(yaw-this.arcYaw)*this.sign','const swept=(yaw-this.arcYaw)*this.sign')
 sub('trim=this.sign*0.18',`trim=this.sign*0.18
   if(!this.racing){trim=this.sign*${trim};speed=${trim*58/64.5}}`)
 sub("this.white=!count","this.white=!count;this.stableLine=0")
 sub("if(this.white&&count&&travel<.04){this.enter('循迹');this.clear()}",`this.stableLine=count>0&&count<=3&&(mask&60)?this.stableLine+1:0
   if(this.white&&this.stableLine>=3&&travel<.05){this.enter('循迹');this.event('短断线恢复');this.clear()}`)
 sub("if(this.white&&!this.front&&(this.center-this.anchor<.14", "if(this.white&&!this.front&&(this.racing||!this.deadCheck||this.center-this.anchor<.14")
     if(this.lastGapNode===this.k&&this.lastGapDir===this.dir&&Math.abs(this.start-this.lastGap)<.025&&this.time-this.lastGapTime<6000)return this.end("丢线停车")
     this.lastGapNode=this.k;this.lastGapDir=this.dir;this.lastGap=this.start;this.lastGapTime=this.time
 sub("this.searchOrigin=yaw;this.scan=0;startTurn((this.lastSign||1)*.26,'搜线')",`this.searchOrigin=this.ref;this.scan=0;this.stableLine=0;this.back=dist;this.deadCheck=false
     this.clear();this.enter('断线确认');s[18]=1;s[3]=s[8]=0;return`)
 sub("if(this.state==='轴心定位'){",`if(this.state==='断线确认'||this.state==='沿原路退回'){
   this.stableLine=count>0&&count<=3&&(mask&60)?this.stableLine+1:0
   if(this.stableLine>=3){
    this.clear();this.enter('循迹');this.event('断线恢复');this.tries=0
    if(!this.racing&&dist<=this.start+.003){this.deadCheck=true;this.checkedAt=this.start}
    return
   }
   if(this.state==='断线确认'){
    s[18]=1;s[3]=s[8]=0
    if(this.age>=180){this.clear();this.enter('沿原路退回')}
    return
   }
   mode=2;speed=-.065;trim=.3*(this.ref-yaw)
   if(this.back-dist>=.065||this.age>=1350){
    this.tries=1;this.scan=0
    startTurn(this.searchOrigin-yaw+(this.lastSign||1)*.20,'搜线');return
   }
  }
  if(this.state==='轴心定位'){`)
 sub('this.white=!count;this.stableLine=0','this.white=!count;this.stableLine=0;this.deadCheck=this.deadCheck&&this.white&&Math.abs(dist-this.checkedAt)<.012')
 sub("if(this.white&&this.stableLine>=3", "if(this.white&&!this.recheckGrid&&this.stableLine>=3")
 sub("this.white=!count;this.stableLine=0;", `this.white=!count;this.stableLine=0;
    const gridOffset=(dist+.095-this.anchor)/.2
    this.recheckGrid=this.white&&!this.racing&&gridOffset>.6&&Math.abs(gridOffset-Math.round(gridOffset))<.26;
    `)
 sub('if(this.white&&!this.front&&(this.racing','if(this.white&&(!this.front||this.recheckGrid&&!this.deadCheck)&&(this.racing')
 sub('if(this.stableLine>=3){','if(this.stableLine>=3&&(!this.recheckGrid||dist<this.start-.018)){')
 sub('this.back-dist>=.065','this.back-dist>=(this.recheckGrid?.100:.065)')
 sub('this.age>=1350','this.age>=2000')
 return h
}
