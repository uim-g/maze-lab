// Relative start is the exit of the corner patch. Both mirror hypotheses
// remain possible until a lateral observation excludes one.
function floodDistances(g){
 const known=new Map(),queue=[],dist=new Map()
 const open=(k,d)=>{if(!known.has(k))known.set(k,new Set());known.get(k).add(d)}
 for(const [k,node] of Object.entries(g.nodes)){
  for(const [dir,link] of Object.entries(node)){
   const d=+dir;open(k,d)
   for(let i=1;i<(link?.n||1);i++){
    const mid=move(k,d,i);open(mid,d);open(mid,mod(d+2))
   }
  }
 }
 let signs=[-1,1].filter(sign=>[...known.keys()].every(k=>sign*Number(k.split(',')[1])>=-1))
 if(!signs.length)signs=[-1,1]
 for(const sign of signs)for(let x=3;x<=5;x++)for(let y=3;y<=5;y++){
  const k=x+','+sign*y;queue.push(k);dist.set(k,0)
 }
 for(let i=0;i<queue.length;i++){
  const k=queue[i]
  for(let d=0;d<4;d++){
   const q=move(k,d,1),[x,y]=q.split(',').map(Number)
   if(dist.has(q)||x<0||x>8||!signs.some(s=>y*s>=-1&&y*s<=8))continue
   if(known.has(k)&&!known.get(k).has(d))continue
   if(known.has(q)&&!known.get(q).has(mod(d+2)))continue
   dist.set(q,dist.get(k)+1);queue.push(q)
  }
 }
 return dist
}
function rankFrontiers(g,local,global,strategy,metric,time,budget){
 const wave=floodDistances(g),cost=new Map(),key=e=>e.k+'/'+e.d
 for(const e of global.front)if(!cost.has(key(e)))cost.set(key(e),e.cost)
 const unit=metric==='time'?.2/.43:1
 const urgency=Math.min(1,time/(budget||480000))
 function score(e){
  const h=wave.get(move(e.k,e.d,1))??32
  if(strategy==='flood')return e.cost+h
  const f=cost.get(key(e))+unit*h
  if(strategy==='astar')return f
  return f+(.22+.8*urgency)*e.cost+.12*unit*h
 }
 local.front.sort((a,b)=>score(a)-score(b)||a.cost-b.cost)
 return local.front[0].path.slice()
}
class Pilot{
 constructor(bytes,config={},saved=null){
  this.cpu=new Controller(bytes)
  this.s=this.cpu.state
  this.cfg={strategy:'hybrid',stop:'smart',metric:'time',...config}
  this.graph=saved||new Graph();this.racing=!!saved
  this.route=saved?this.graph.paths('0,0',0,this.cfg.metric).best?.path.slice(1):[]
  this.k='0,0';this.dir=0;this.anchor=0;this.time=0;this.log=[];this.age=0
  this.state='驶离起点';this.tries=0;this.stack=[];this.noNew=0;this.repeated=new Set();this.escape=[];this.chunks=[];this.revision=0
  this.event(saved?'竞速出发':'探索出发')
 }
 event(msg){
  if(this.log.length>=1000){this.chunks.push(this.log);this.log=[]}
  this.log.push({time:this.time,node:this.k,dir:this.dir,msg})}
 enter(name){this.state=name;this.age=0;this.event(name)}
 end(msg,ok=false){this.finished=true;this.success=ok;this.enter(msg);this.s[18]=1;this.s[3]=this.s[8]=0}
 clear(){const s=this.s;s[2]=s[7]=0;for(let i=10;i<=19;i++)s[i]=0;s[22]=s[23]=s[24]=0}
 choose(exits,goal,n){
  let g=this.graph,d=this.dir,q=move(this.k,d,n)
  if(this.racing){
   if(g.nodes[this.k]?.[d]?.to!==q)return this.end('里程与记录冲突')
   this.k=q
   if(goal)return this.end('竞速到达',true)
   let next=this.route.shift()
   if(!exits.includes(next))return this.end('出口与记录冲突')
   return next
  }
  let prev=this.k
  const progress=this.confirmedNew||!g.nodes[q]||!g.nodes[prev]?.[d]||exits.some(e=>!(e in g.nodes[q]))||(goal&&!g.goals.includes(q))
  this.confirmedNew=false
  this.k=g.record(prev,d,n,exits,goal)
  if(progress){
   this.revision++;this.repeated.clear();this.noNew=0;this.escape=[]
  }else this.noNew++
  const visit=q+'/'+d,again=this.repeated.has(visit)
  this.repeated.add(visit)
  if(this.stack.at(-1)===q)this.stack.pop();else this.stack.push(prev)
  const {strategy,stop,metric}=this.cfg
  let global=g.paths('0,0',0,metric),local=g.paths(q,d,metric)
  if(global.best&&(stop==='first'||!local.front.length||(stop==='smart'&&global.front.every(e=>e.cost>=global.best.cost))))return this.end('探索完成',true)
  if(!local.front.length)return this.end('探索耗尽')
  let order=[1,0,3,2].map(t=>mod(d+t)),node=g.nodes[q]
  // A long path without repeated directed junctions is normal backtracking.
  if(this.noNew>=20&&again&&!this.escape.length){
   this.escape=local.front[0].path.slice()
   this.event('重复路口无进展，改走最近未知出口')
   this.noNew=0;this.repeated.clear();this.stack=[]
  }
  if(this.escape.length){
   const step=this.escape.shift()
   if(step in node)return step
   this.escape=[]
  }
  if(['flood','astar','adaptive'].includes(strategy)){
   if(strategy==='flood')local=g.paths(q,d,'cells')
   this.escape=rankFrontiers(g,local,global,strategy,metric,this.time,this.cfg.budgetMs)
   return this.escape.shift()
  }
  if(strategy==='lsrb')return order.find(i=>i in node)
  if(strategy==='dfs'){
   let forward=order.find(i=>node[i]===null)
   return forward??order.find(i=>node[i]?.to===this.stack.at(-1))??local.front[0].path[0]
  }
  if(strategy==='hybrid'){
   const score=e=>{let [x,y]=move(e.k,e.d,1).split(',').map(Number);return e.cost+1.45*(Math.abs(x-4.5)+Math.abs(Math.abs(y)-4))}
   local.front.sort((a,b)=>score(a)-score(b))
  }
  return local.front[0].path[0]
 }
 update(bits,V,c){
  if(this.finished)return
  let cpu=this.cpu,s=this.s,[L,R]=cpu.count,dist=(L+R)*.20420352/2080
  this.time+=5;this.age+=5
  let mask=c.ir?bits.reduce((m,v,i)=>m|(v<<i),0):0
  let count=c.ir?bits.reduce((a,b)=>a+b):0
  let yaw=.85*cpu.yaw+.15*(R-L)*.20420352/1040/.129
  let speed=c.speed,mode=0,trim=0,target=0
  if(this.racing){
   const link=this.graph.nodes[this.k]?.[this.dir]
   const remaining=(link?.n||1)*.2-(dist-this.anchor)
   speed= Math.min(c.fast,Math.sqrt(.30**2+2*1.35*Math.max(0,remaining-.19)))
  }
  const startTurn=(angle,type)=>{this.clear();this.target=yaw+angle;this.yawDiff=cpu.yaw-(R-L)*.20420352/1040/.129;this.enter(type)}
  if(!this.racing&&this.cfg.budgetMs>0&&this.time>=this.cfg.budgetMs)return this.end('探图预算用完')
  if(s[25])return this.end('反馈异常 '+s[25])
  if(this.state==='驶离起点'){
   mode=2;speed=.10;trim=-.2*yaw
   if(count===8)this.startBlack=true
   if(this.startBlack&&count>0&&count<=3){
    this.anchor=dist+.08495
    this.clear();this.enter('循迹');return
   }
   if(dist>.21||this.age>3500)return this.end('起点出线失败')
  }
  if(this.state==='循迹'){
   if(count&&count<4)this.lastSign=Math.sign(s[10])||this.lastSign
   if(count>=4||!count){
    this.start=dist;this.ref=yaw;this.left=this.right=false;this.black=true;this.fullAt=null;this.white=!count
    this.enter('前探')
   }
  }
  if(this.state==='前探'){
   mode=2;trim=.25*(this.ref-yaw);speed=.10
   let travel=dist-this.start
   if(count>=4){this.left||=!!(mask&3);this.right||=!!(mask&192)}
   if(count===8)this.fullAt??=dist
   else {this.fullAt=null;if(travel>.008)this.black=false}
   if(this.white&&count&&travel<.04){this.enter('循迹');this.clear()}
   else if(this.black&&this.fullAt!==null&&dist-this.fullAt>=.06){
    this.center=this.fullAt+.08495
    const cells=Math.round((this.center-this.anchor)/.2)
    this.goal=move(this.k,this.dir,cells)!=='0,0'
    if(this.goal&&!this.racing){
     const n=Math.max(1,cells)
     this.confirmedNew=!this.graph.goals.includes(move(this.k,this.dir,n))
     this.graph.record(this.k,this.dir,n,[],true)
     this.revision++
    }
    this.patch=true;this.front=this.left=this.right=false
    this.event(this.goal?'全黑持续 60 mm':'返回起点')
    this.enter('制动');this.clear()
   }else if(!this.black&&travel>=.05){
    this.goal=false;this.front=!!(mask&60)
    this.center=this.start+(this.white?.075:.095)
    if(this.white&&!this.front&&(this.center-this.anchor<.14||Math.abs((this.center-this.anchor)/.2-Math.round((this.center-this.anchor)/.2))>.18)){
     this.searchOrigin=yaw;this.scan=0;startTurn((this.lastSign||1)*.26,'搜线')
    }else if(!this.left&&!this.right&&this.front){this.clear();this.enter('循迹')}
    else this.enter('轴心定位')
   }
  }
  if(this.state==='轴心定位'){
   mode=2;trim=.25*(this.ref-yaw);speed=Math.min(.10,Math.max(.035,(this.center-dist)*5))
   if(dist>=this.center-.005){this.enter('制动');this.clear()}
  }
  if(this.state==='制动'){
   s[18]=1;s[3]=s[8]=0
   if(this.age<240)return
   let n=Math.max(1,Math.round((this.center-this.anchor)/.2))
   const exits=this.goal?[]:[this.front?this.dir:-1,this.left?mod(this.dir+1):-1,this.right?mod(this.dir-1):-1].filter(e=>e>=0)
   this.event(this.goal?'终点色块':('前左右 '+[this.front,this.left,this.right].map(Number).join('')+' · '+n+' 格'))
   let next=this.choose(exits,this.goal,n)
   if(this.finished)return
   if(this.patch){
    this.patch=false;this.dir=mod(this.dir+2);this.clear();this.tries=0
    this.edgeSeen=0;this.enter('退出黑块');return
   }
   this.anchor=dist;this.tries=0
   let t=mod(next-this.dir);this.dir=next;this.clear()
   if(!t){this.enter('循迹');return}
   startTurn((t===3?-1:t)*Math.PI/2,'转向')
  }
  if(this.state==='退出黑块'){
   mode=2;speed=-.060;trim=.3*(this.ref-yaw)
   this.edgeSeen=count>0&&count<=3?this.edgeSeen+1:0
   if(this.edgeSeen>=5&&dist<this.fullAt-.004){
    this.clear();this.enter('回线制动')
   }else if(dist<this.fullAt-.055||this.age>3000)return this.end('退出未找到来线')
  }
  if(this.state==='回线制动'){
   s[18]=1;s[3]=s[8]=0
   if(this.age<250)return
   if(!count||count>3)return this.end('来线确认失败')
   this.anchor=dist-(this.center-dist)
   this.returning=true;startTurn(Math.PI,'转向')
  }
  if(this.state==='转向'||this.state==='搜线'){
   mode=1;target=this.target-.85*this.yawDiff
   let found=(mask&24)&&count<=3
   if(this.state==='搜线'&&found){this.clear();this.enter('循迹');return}
   if(s[22]||this.age>3500){
    if(count&&count<=3){if(this.returning){this.returning=false;this.event('掉头回线')}this.clear();this.enter('循迹');return}
    if(this.state==='转向'){this.searchOrigin=this.target;this.scan=0}
    let angles=[.28,-.35,.62,-.65]
    if(this.scan>=angles.length){
     if(this.tries++)return this.end('丢线停车')
     this.back=dist;this.clear();this.enter('倒车');return
    }
    this.target=this.searchOrigin+angles[this.scan++]*(this.lastSign||1);this.clear();this.enter('搜线');return
   }
  }
  if(this.state==='倒车'){
   mode=2;speed=-.08
   if(count&&count<=3){this.clear();this.enter('循迹');return}
   if(this.back-dist>.055){this.scan=0;startTurn(this.searchOrigin-yaw,'搜线');return}
  }
  if(this.age>15000&&this.state!=='循迹')return this.end('动作超时')
  cpu.fn(1024,mask,L,R,cpu.yaw-(mode===1?this.yawDiff:0),Math.round(V*100)/100,speed,c.kp,c.ki,c.kd,c.wp,c.wi,target,mode,trim)
 }
}
