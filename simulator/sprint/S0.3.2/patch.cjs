module.exports=h=>{
 h=require('../S0.3.1/patch.cjs')(h)
 function sub(a,b){if(!h.includes(a))throw Error(a.slice(0,50));h=h.replaceAll(a,b)}
 sub('return f.map(([x,y,u,v])=>{',`// Cut the incoming tape in local course coordinates before rotation.
 const [kind,size]=String(p.stress||'').split(':')
 if(kind==='gap'||kind==='junction'){
  const start=kind==='gap'?.11:.4-Number(size)/2000,end=start+Number(size)/1000
  f=f.flatMap((z,i)=>{
   const [x,y,u,v]=z
   if(i<2||y>0||v<0||x>=end||u<=start||v-y>p.width+.0001)return [z]
   return [...(x<start?[[x,y,start,v]]:[]),...(u>end?[[end,y,u,v]]:[])]
  })
 }
 return f.map(([x,y,u,v])=>{`)
 sub('const mid=this.yaw+this.w*dt/2',`// External side load, lateral Coulomb impulse and off-centre yaw moment.
 if(p.stress&&!this.load32)this.load32=p.stress.split(':')
 if(this.load32){
  const [kind,n]=this.load32,active=this.tick>=1200&&this.tick<1300
  const force=active&&kind==='side'?Number(n):0
  const moment=active&&kind==='yaw'?Number(n)/1000:force*.018
  this.w+=moment*dt/I
  const lateral=(this.lateral||0)+force*dt/m
  const bound=m*9.81*dt
  this.lateral=Math.abs(lateral)*m<=bound*p.staticMu?0:lateral-Math.sign(lateral)*9.81*dt*p.slideMu
 }
 const mid=this.yaw+this.w*dt/2
 if(this.lateral){this.x-=dt*this.lateral*Math.sin(mid);this.y+=dt*this.lateral*Math.cos(mid)}`)
 sub("if(count>=4){this.left||=!!(mask&3);this.right||=!!(mask&192)}","if(count>=4){this.left||=!!(mask&1);this.right||=!!(mask&128)}")
 sub('let speed=c.speed,mode=0',`if(this.racing&&c.enc&&c.imu){
   const discrepancy=cpu.yaw-(R-L)*.20420352/1040/.129
   const history=this.yawWindow??=[]
   history.push(discrepancy)
   if(history.length>21)history.shift()
   const change=Math.abs(discrepancy-history[0])
   if(change>.24||(!count&&change>.15))return this.end('航向反馈冲突')
  }
  let speed=c.speed,mode=0`)
 // Repeated white regions must not trigger unbounded reverse-and-retry loops.
 sub('this.searchOrigin=this.ref;',`if(this.retryNode===this.k&&this.retryDir===this.dir&&Math.abs(this.start-this.retryDist)<.12){
      if(++this.retryCount>=2)return this.end('丢线停车')
     }else{this.retryNode=this.k;this.retryDir=this.dir;this.retryDist=this.start;this.retryCount=0}
     this.searchOrigin=this.ref;`)
 sub("this.event('直穿路口')", "this.retryCount=0;this.event('直穿路口')")
 sub("this.searchOrigin=this.arcYaw+this.sign*Math.PI/2;this.scan=0","this.searchOrigin=this.arcYaw+this.sign*Math.PI/2;this.scan=0;this.tries=1")
 if(h.includes('<main>')){
 sub('<div class="layout">',`<div id="stressBar" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:15px"><label>环境测试 <select id="stress32"><option value="">标准场地</option></select></label><output id="stressInfo"></output></div><div class="layout">`)
 sub('const words=',`Object.assign(dictionary,{'航向反馈冲突':'Heading mismatch','环境测试':'Stress test','标准场地':'Standard course','暂停后切换':'Pause before switching'})
 const words=`)
 sub("reset();requestAnimationFrame(frame)",`for(const [kind,label,unit,vals] of [
 ['gap','Tape gap','mm',[5,15,25,40,60,80]],
 ['junction','Junction gap','mm',[10,20,30,50]],
 ['side','Side load','N',[-6,-5,-4,4,5,6]],
 ['yaw','Yaw torque','mN·m',[-110,-70,-35,35,70,110]]]){
 for(const v of vals)$('stress32').add(new Option(label+' · '+v+' '+unit,kind+':'+v))
 }
 $('stress32').onchange=()=>{if(run||preview||competitive()){$('stress32').value=p.stress||'';return}
 p={...p,stress:$('stress32').value};reset()}
 reset();requestAnimationFrame(frame)`)
 sub('run=false;remain=0;body=new Plant(p);',`$('stress32').value=p.stress||''
 $('stressInfo').textContent=!p.stress?'':/^(side|yaw)/.test(p.stress)?'1.20–1.30 s · simulation time':p.stress.startsWith('gap')?'110 mm from START':'400 mm from START'
 run=false;remain=0;body=new Plant(p);`)
 sub('p=q;reset()', 'p={...q,stress:p.stress};reset()')
 sub("+'-'+$('seedNum').value\n","+'-'+$('seedNum').value+'-'+(p.stress||'standard')\n")
 sub('layout.before(strip)',"$('stressBar').before(strip)")
 }
 return h
}
