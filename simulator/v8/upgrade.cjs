module.exports=function upgrade(h){
function sub(a,b){if(!h.includes(a))throw Error(a);h=h.split(a).join(b)}
sub('if(this.racing){\n   const link','let through=false,remaining=Infinity\n  if(this.racing){\n   const link')
sub('const remaining=(link','remaining=(link')
sub('speed= Math.min(c.fast,Math.sqrt(.30**2+2*1.35*Math.max(0,remaining-.19)))',`through=this.route[0]===this.dir&&!!link
   let ahead=remaining,edge=link
   for(const d of this.route){
    if(d!==this.dir||!edge)break
    edge=this.graph.nodes[edge.to]?.[d]
    if(!edge)break
    ahead+=edge.n*.2
   }
   speed=Math.min(c.fast,Math.sqrt(.16**2+2*1.25*Math.max(0,ahead-.126)))
   if(this.state==='循迹'&&remaining<.028)return this.end('未检测到预期路口')`)
sub("if(goal)return this.end('竞速到达',true)","if(goal)return this.end(g.goals.includes(q)&&!this.route.length?'竞速到达':'终点与记录冲突',g.goals.includes(q)&&!this.route.length)")

sub("this.enter('前探')","this.fly=through&&count>=4&&Math.abs(remaining-.095)<.038;this.enter('前探')")
sub('trim=.25*(this.ref-yaw);speed=.10','trim=.25*(this.ref-yaw);if(!this.fly)speed=this.racing?.12:.10')
sub("else this.enter('轴心定位')",`else if(this.racing&&!this.patch&&Math.abs(this.center-this.anchor-.2*this.graph.nodes[this.k][this.dir].n)<.038&&
      ((this.fly&&this.front)||(!through&&[1,3].includes(mod(this.route[0]-this.dir))&&(mod(this.route[0]-this.dir)===1?this.left:this.right)))){
     let next=this.choose([this.front?this.dir:-1,this.left?mod(this.dir+1):-1,this.right?mod(this.dir-1):-1],false,Math.round((this.center-this.anchor)/.2))
     if(this.finished)return
     this.anchor=this.center
     if(this.fly){
      this.enter('循迹');this.event('直穿路口')
     }else{
      this.sign=mod(next-this.dir)===1?1:-1
      this.dir=next;this.arcYaw=yaw;this.arcStart=dist
      this.enter('差速过弯')
     }
    }else this.enter('轴心定位')`)
sub("if(this.state==='轴心定位'){",`if(this.state==='差速过弯'){
   const swept=(yaw-this.arcYaw)*this.sign
   mode=2;speed=.050;trim=this.sign*.080
   if(swept>1.44&&count>0&&count<=3&&(mask&60)){
    this.anchor=dist-(dist-this.arcStart)*.637
    this.enter('循迹');mode=0;speed=.12
   }else if(swept>1.59||this.age>1900){
    this.anchor=dist-(dist-this.arcStart)*.637
    this.searchOrigin=this.arcYaw+this.sign*Math.PI/2;this.scan=0
    startTurn(this.searchOrigin-yaw,'搜线');return
   }
  }
  if(this.state==='轴心定位'){`)
// Keep exploration costs unchanged. Charge straight crossings by length, turns separately.
sub("metric==='cells'?n:", "metric==='sprint'?(.2*n/.50+(t===1?1.50:t===2?3:0)):metric==='cells'?n:")
sub("this.graph.paths('0,0',0,this.cfg.metric)", "this.graph.paths('0,0',0,this.cfg.metric==='time'?'sprint':this.cfg.metric)")
if(h.includes("const g=pilot.graph,plan="))sub("plan=g.paths('0,0',0,$('metric').value)", "plan=g.paths('0,0',0,$('metric').value==='time'?'sprint':$('metric').value)")
return h
}
