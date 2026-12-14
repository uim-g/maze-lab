module.exports=h=>{
 h=require('../S0.4.0/patch.cjs')(h)
 function edit(a,b){if(!h.includes(a))throw Error(a);h=h.replaceAll(a,()=>b)}
 edit('const available=Math.max(0,ahead-0.13)',`const plan=this.cfg.bends&&this.route.some(d=>d!==this.dir)&&!this.cautious&&!(this.time<this.slowUntil)
   const short=plan&&this.after41&&ahead<=.201
   const available=Math.max(0,ahead-(plan?(short?.135:.145):.13))`)
 edit('const cap=Math.sqrt(.16**2+2*1.8*available)',`const cap=Math.sqrt((plan?.20:.16)**2+2*1.8*available)`)
 edit('if(!this.fly)speed=this.racing?.12:',`if(!this.fly)speed=this.racing?(this.cfg.bends&&this.route.length&&!this.white&&!this.cautious&&!(this.time<this.slowUntil)?.16:.12):`)
 edit('this.dir=next;this.arcYaw=yaw;this.arcStart=dist\n      this.enter',`this.dir=next;this.arcYaw=yaw;this.arcStart=dist
      this.after41=this.graph.nodes[this.k]?.[next]?.n===1&&this.route.length>0&&this.route[0]!==next
      this.boost41=this.cfg.bends===true&&!this.cautious&&!(this.time<this.slowUntil)
      this.enter`)
 edit('trim=this.sign*0.18',`trim=this.sign*0.18
   if(this.racing&&this.boost41){trim=this.sign*(this.after41?.21:.23);speed=Math.abs(trim)*.8992248}`)
 if(h.includes('<main>')){
 edit('<button id="explore">','<label>弯道速度 <select id="bend41"><option value="base">原版速度</option><option value="brake">入弯优化</option><option value="full">连续弯优化</option></select></label><button id="explore">')
 edit('const words=',"Object.assign(dictionary,{'弯道速度':'Cornering','原版速度':'Baseline','入弯优化':'Approach only','连续弯优化':'Linked turns','估时按原版速度计算':'Estimates use baseline speeds'});const words=")
 edit('<div id="routes40"', '<small>估时按原版速度计算</small><div id="routes40"')
 edit('const config={budgetMs:budgetMs()', "const config={bends:read41(),budgetMs:budgetMs()")
 edit('function begin(race=false)',"function read41(){return $('bend41').value==='full'?true:$('bend41').value==='brake'?'brake':false}\nfunction begin(race=false)")
 edit("metric:get6('metric'),budgetMs:", "metric:get6('metric'),bends:read41(),budgetMs:")
 edit("metric:o.cfg.metric,", "metric:o.cfg.metric,bend41:o.cfg.bends===true?'full':o.cfg.bends||'base',")
 }
 return h
}
