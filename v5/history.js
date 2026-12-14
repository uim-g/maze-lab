const clone=structuredClone
let book,parentBook,preview=false,playing=false,odo,selected=-1
function initBook(){
 book={id:Date.now(),frames:[],samples:[],end:0,edits:[],stops:[],origin:{scene:$('scene').value,seed:+$('seedNum').value,corner:+$('corner').value,shift:+$('shift').value,p:clone(p),cfg:clone(pilot.cfg),race:pilot.racing,graph:clone(pilot.graph),c:clone(c)}}
 odo={x:body.x,y:body.y,h:body.yaw,l:0,r:0}
 parentBook=null;playing=preview=false;selected=-1
}
function capture(){
 const {cpu:skip,s:state,...nav}=pilot,{fn,state:wasm,...sense}=cpu
 return clone({body,eye,s:[...s],nav,sense,c,odo})
}
function restore(snapshot){
 let z=clone(snapshot)
 body=Object.assign(Object.create(Plant.prototype),z.body)
 eye=Object.assign(Object.create(Optics.prototype),z.eye)
 pilot=Object.assign(Object.create(Pilot.prototype),z.nav)
 pilot.graph=Object.assign(new Graph(),pilot.graph)
 cpu=pilot.cpu=Object.assign(new Controller(bytes),z.sense)
 s=pilot.s=cpu.state;s.set(z.s);c=z.c;odo=z.odo
}
function syncControls(){
 for(const [i,k] of Object.keys(knobs).entries()){
  let el=$('tune').querySelectorAll('input')[i];el.value=c[k];el.previousSibling.value=String(c[k])
 }
 $('irOn').checked=c.ir;$('imu').checked=c.imu;$('enc').checked=c.enc
}
function checkpoint(){
 if(!body.tick||body.tick%1000===0)book.frames[body.tick/1000]=capture()
}
function logControls(){
 const prior=book.edits.at(-1)?.c||book.origin.c
 if(Object.keys(c).some(k=>c[k]!==prior[k]))book.edits.push({at:body.tick,c:clone(c)})
}
function integrateOdo(){
 const [l,r]=cpu.count,dl=(l-odo.l)*.20420352/1040,dr=(r-odo.r)*.20420352/1040
 let turn=(dr-dl)/.129
 odo.x+=(dl+dr)*.5*Math.cos(odo.h+turn/2)
 odo.y+=(dl+dr)*.5*Math.sin(odo.h+turn/2)
 odo.h+=turn;odo.l=l;odo.r=r
}
function tick5(){
 body.step(s[3],s[8],s[18]);cpu.sense(body,c)
 if(body.tick%2===0)eye.sample(body,floor)
 if(body.tick%5===0)pilot.update(eye.bits,body.V,c)
 if(body.tick%10===0)integrateOdo()
}
function displayTrail(){
 const n=Math.floor(body.tick/10)+1,step=Math.ceil(n/60000)
 trail=[]
 for(let i=0;i<n;i+=step){let a=book.samples[i];if(a)trail.push([a[4],a[5]])}
 trailOrigin++
}
function eventsNow(){return pilot.chunks.concat([pilot.log]).flat()}
function seek(ms,auto=false){
 if(competitive())return
 run=false;playing=auto;remain=0
 ms=Math.max(0,Math.min(book.end,Math.round(ms)))
 if(!preview)book.tip=capture()
 if(ms===book.end&&book.tip){restore(book.tip);preview=playing=false}
 else{
  preview=true
  if(!auto||ms<body.tick||ms-body.tick>1000)restore(book.frames[Math.floor(ms/1000)])
  let i=book.edits.findIndex(e=>e.at>=body.tick)
  while(body.tick<ms){
   while(i>=0&&book.edits[i]?.at===body.tick)c=clone(book.edits[i++].c)
   for(let e of book.stops)if(e.at===body.tick&&!pilot.finished)pilot.end(e.reason)
   tick5()
  }
 }
 syncControls();displayTrail();draw()
}
function fork(){
 if(!preview||competitive()||pilot.finished)return
 parentBook=book
 const t=body.tick
 book={...book,id:Date.now(),forkAt:t,tip:null,end:t,frames:book.frames.slice(0,1+Math.floor(t/1000)),samples:book.samples.slice(0,1+Math.floor(t/10)),edits:book.edits.filter(e=>e.at<t),stops:book.stops.filter(e=>e.at<t)}
 planVersion=-1;preview=playing=false
 rows=book.samples.map(a=>a.join(','));csvParts=[]
 selected=-1;draw()
}
$('timeline').oninput=()=>seek(+$('timeline').value)
$('live').onclick=()=>seek(book.end)
$('fork').onclick=fork
$('undo').onclick=()=>{run=false;book=parentBook;parentBook=null;preview=true;selected=-1;seek(book.end)}
$('replay').onclick=()=>{if(playing){playing=false;draw();return}seek(preview?body.tick:0,true);last=performance.now()}
$('jump').onchange=()=>{if($('jump').value!=='')seek(+$('jump').value);$('jump').value=''}
function stepBy(n){if(preview){seek(body.tick+n);return}if(!startClock()||pilot.finished)return;run=false;advance(n);draw()}
$('ms').onclick=()=>stepBy(1)
$('loop').onclick=()=>stepBy(5-body.tick%5)
function historyUI(){
 if(!preview){book.end=body.tick;book.events=eventsNow()}
 const eng=!competitive()
 $('timeline').max=book.end;$('timeline').value=body.tick
 $('cursor').value=(body.tick/1000).toFixed(3)+' / '+(book.end/1000).toFixed(3)+' s'
 for(const id of ['timeline','replay','jump'])$(id).disabled=!eng||!book.end
 $('live').disabled=!preview;$('undo').disabled=!parentBook||run
 $('fork').disabled=!preview||pilot.finished
 $('replay').textContent=playing?'暂停回放':'回放'
 $('notice').textContent=!eng?'比赛期间锁定回放':preview?'正在回看':parentBook?'分支起点 '+book.forkAt+' ms':''
 for(const el of document.querySelectorAll('#tune input,#standard,#enc,#imu,#irOn,#save,#json,#bundle,#saveRun'))el.disabled=preview
 if(preview)for(const id of ['play','toggle3','race','halt','one'])$(id).disabled=true
 else $('toggle3').disabled=false
 if(selected!==book.events.length){
  selected=book.events.length;$('jump').options.length=1
  for(let e of book.events)$('jump').add(new Option((e.time/1000).toFixed(2)+' s · '+e.msg,e.time))
 }
 scopeDraw()
}
