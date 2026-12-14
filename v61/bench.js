function createCase(job,seed){
 let n=seed>>>0
 function r(){n=(Math.imul(1664525,n)+1013904223)>>>0;return n/2147483648-1}
 const p={...job.p}
 let angle=job.angle,shift=job.shift,corner=job.corner,c={...job.c}
 if(job.perturb){
  p.bias=clamp(p.bias+r()*4,-30,30);p.volts=clamp(p.volts-.6+.6*r(),5,8.4)
  p.staticMu=clamp(p.staticMu*(1+.18*r()),.01,2);p.slideMu=Math.min(p.staticMu,p.slideMu*(1+.18*r()))
  p.seed=seed;p.noise=clamp(p.noise+Math.abs(r())*.045,0,.5)
  angle=clamp(angle+r()*4,-15,15);shift=Math.round(clamp(shift+r()*12,-55,55))
  c.biasGyro=clamp(c.biasGyro+r()*.9,-10,10);corner=seed%4
 }
 return {scene:job.scene,seed,p,shift,corner,angle,c,plan:job.plan.map(e=>e.type==="random"?{...e,seed:(e.seed+seed-job.seed)>>>0}:e),cfg:job.cfg}
}
function runCase(o,graph=null){
 const {p,c,cfg}=o,a=new Plant(p),eye=new Optics(p),floor=floorFor(p,o.scene,o.seed,o.corner)
 place41(a,o.corner,o.shift/1000);installFaults(a,o.plan,o.angle)
 const pilot=new Pilot(bytes,cfg,graph),cpu=pilot.cpu
 eye.sample(a,floor)
 let peak=0,sum=0,samples=0,travel=0,slip=0,lost=0,squared=0,observations=0,recoveries=0,previous='',edge=Infinity
 while(!pilot.finished&&a.tick<cfg.budgetMs){
  advanceSix(a,cpu,eye,floor,pilot,c)
  travel+=Math.abs(a.v)*.001
  if(a.slip[0]||a.slip[1])slip++
  if(a.tick%5)continue
  if(pilot.state==='循迹'&&eye.bits.some(Boolean)){
   squared+=pilot.s[10]**2;observations++
   // Measurement only. Project the nominal optical center onto the nearest line segment.
   const X=a.x+Math.cos(a.yaw)*p.offset,Y=a.y+Math.sin(a.yaw)*p.offset
   let minimum=Infinity
   for(let k=2;k<floor.length;k++){
    const z=floor[k],r=p.width/2
    const dx=X-clamp(X,z[0]+r,z[2]-r),dy=Y-clamp(Y,z[1]+r,z[3]-r)
    minimum=Math.min(minimum,dx*dx+dy*dy)
   }
   let mm=1000*Math.sqrt(minimum);peak=Math.max(peak,mm);sum+=mm;samples++
  }
  if(pilot.state==='搜线'&&previous!==pilot.state)lost++
  if(pilot.state==='循迹'&&['搜线','倒车'].includes(previous))recoveries++
  previous=pilot.state
  const cos=Math.cos(a.yaw),sin=Math.sin(a.yaw)
  for(const d of [-.035,.14])for(const b of [-.078,.078]){
   const x=a.x+d*cos-b*sin,y=a.y+d*sin+b*cos
   edge=Math.min(edge,x+.2,1.8-x,y+1.8,.2-y)
  }
 }
 // Independent judge. No ground truth ever enters choose() or the PID loop.
 const [x,y,u,v]=floor[1],inside=eye.channels.every(t=>t.x>=x&&t.x<=u&&t.y>=y&&t.y<=v)
 const valid=pilot.success&&(o.cfg.stop!=='first'&&!graph||inside)&&edge>=-.00001
 const status=edge<-.00001?'车身越界':pilot.success&&!valid?'误判终点':pilot.finished?pilot.state:'达到批测时限'
 return {faultCount:a.faultCount,avgMm:samples?sum/samples:null,peakMm:samples?peak:null,ok:!!valid,status,time:a.tick/1000,travel,slip,lost,recoveries,edge:edge*1000,rms:observations?Math.sqrt(squared/observations):null,graph:pilot.graph}
}
function execute(job,send){
 let base={kp:job.c.kp,ki:job.c.ki,kd:job.c.kd}
 let pool=[base]
 if(job.mode==='tune')for(const [a,b,d] of [[.75,1,.8],[1.25,1,1.2],[1,0,.75],[.85,1.5,1.4],[1.15,.5,.55]]){
  pool.push({kp:Math.min(.12,Math.round(base.kp*a*1000)/1000),ki:Math.min(.04,Math.round(base.ki*b*1000)/1000),kd:Math.min(.006,Math.round(base.kd*d*10000)/10000)})
 }
 const strategies=job.mode==='compare'?['hybrid','adaptive','flood','astar','frontier','dfs','lsrb']:[job.cfg.strategy]
 const total=job.n*(job.mode==='tune'?pool.length+2:strategies.length)
 let done=0
 function group(tag,params,strategy,first){
  let ok=0,cost=0,times=[]
  for(let j=0;j<job.n;j++){
   const o=createCase(job,first+j)
   Object.assign(o.c,params);o.cfg={...job.cfg,strategy}
   const m=runCase(o),race=m.ok&&job.race?runCase(o,m.graph):null
   const pass=m.ok&&(!race||race.ok)
   const row={tag,strategy,seed:o.seed,fault_seed:o.plan.find(e=>e.type==='random')?.seed??'',map_faults:m.faultCount,race_faults:race?.faultCount??'',corner:o.corner,...params,ok:+pass,status:race?.status||m.status,map_ok:+m.ok,race_ok:race?+race.ok:'',avg_mm:m.avgMm,peak_mm:m.peakMm,map_s:m.time,race_s:race?.time??'',distance_m:m.travel,slip_ms:m.slip,searches:m.lost,recovered:m.recoveries,line_rms:m.rms,min_mm:m.edge}
   if(pass){ok++;times.push(m.time);cost+=m.time+(race?.time||0)+.002*m.slip+1.5*m.lost+.5*(m.rms||0)}
   send({row,total,done:++done})
  }
  const result={tag,strategy,params,ok,n:job.n,score:ok?cost/ok:null,mean:ok?times.reduce((a,b)=>a+b,0)/ok:null}
  send({result});return result
 }
 const better=(a,b)=>a.ok>b.ok||a.ok===b.ok&&a.score!==null&&a.score<b.score-1e-6
 if(job.mode==='tune'){
  let winner=null
  pool.forEach((p,i)=>{const r=group('T'+i,p,job.cfg.strategy,job.seed);if(!winner||better(r,winner))winner=r})
  const baseline=group('V0',base,job.cfg.strategy,job.seed+job.n)
  const candidate=group('V1',winner.params,job.cfg.strategy,job.seed+job.n)
  send({validation:{winner,baseline,candidate,approved:candidate.ok>baseline.ok||candidate.ok===baseline.ok&&candidate.ok>0&&candidate.score<baseline.score*.99}})
 }else for(const strategy of strategies)group(strategy,base,strategy,job.seed)
 send({finished:true})
}
