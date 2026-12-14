function download(name,data){
 const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function zip(files){
 const bytes=new TextEncoder(),parts=[],central=[],table=new Uint32Array(256)
 for(let i=0;i<256;i++){let t=i;for(let j=0;j<8;j++)t=t&1?0xedb88320^(t>>>1):t>>>1;table[i]=t}
 const word=n=>[n&255,(n>>>8)&255],dword=n=>[...word(n),...word(n>>>16)]
 let offset=0,size=0
 for(let [name,text] of Object.entries(files)){
  const data=bytes.encode(text),id=bytes.encode(name);let crc=-1
  for(let v of data)crc=table[(crc^v)&255]^(crc>>>8)
  const common=[20,0,0,8,0,0,0,0,33,0,...dword(~crc),...dword(data.length),...dword(data.length),...word(id.length),0,0]
  const head=new Uint8Array([80,75,3,4,...common,...id])
  const entry=new Uint8Array([80,75,1,2,20,0,...common,...Array(10).fill(0),...dword(offset),...id])
  parts.push(head,data);central.push(entry);offset+=head.length+data.length;size+=entry.length
 }
 const count=central.length
 return new Blob([...parts,...central,new Uint8Array([80,75,5,6,0,0,0,0,...word(count),...word(count),...dword(size),...dword(offset),0,0])],{type:'application/zip'})
}
function record5(){return {version:5,origin:book.origin,edits:book.edits,stops:book.stops,end:body.tick,forkAt:book.forkAt}}
$('saveRun').onclick=()=>download('run-'+book.id+'.json',JSON.stringify(record5()))
$('bundle').onclick=()=>{
 const data=book.samples,events=eventsNow(),json=o=>JSON.stringify(o,null,2)
 let distance=0,maxError=0,slip=0,peak=0
 for(let i=1;i<data.length;i++){
  const a=data[i],b=data[i-1];distance+=Math.hypot(a[4]-b[4],a[5]-b[5]);maxError=Math.max(maxError,a[88]);if(a[13]||a[14])slip+=10;peak=Math.max(peak,Math.abs(a[7]))
 }
 const files={
  'telemetry.csv':[header5(),...data.map(a=>a.join(','))].join('\n'),
  'trajectory.csv':['ms,x_m,y_m,yaw_rad,odoX_m,odoY_m,error_mm',...data.map(a=>[a[0],a[4],a[5],a[6],...a.slice(86,89)].join(','))].join('\n'),
  'events.json':json(events),'config.json':json(record5()),'maze.json':json({key,rectangles_m:floor,observed:pilot.graph}),
  'report.json':json({state:pilot.state,success:!!pilot.success,finished:!!pilot.finished,mode:pilot.racing?'race':'mapping',decision_ms:pilot.time,elapsed_ms:body.tick,rows:data.length,distance_m:distance,max_odom_error_mm:maxError,slip_ms:slip,peak_m_s:peak,events:events.length})
 }
 download('MazeLab-'+book.id+'.zip',zip(files))
}
$('file5').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value=''
 if(competitive())return alert('请先切换到工程模式')
 try{
  const rec=JSON.parse(await file.text()),o=rec.origin
  if(rec.version!==5||!Number.isSafeInteger(rec.end)||rec.end<0||!Array.isArray(rec.edits)||!Array.isArray(rec.stops))throw Error()
  for(const k of keys){const v=o.p[k];if(!Number.isFinite(v)||v<fields[k][1]||v>fields[k][2])throw Error()}
  run=false
  for(let [k,v] of Object.entries({scene:o.scene,corner:o.corner,seedNum:o.seed,shift:o.shift,strategy:o.cfg.strategy,finish:o.cfg.stop,metric:o.cfg.metric,budget:o.cfg.budgetMs/60000}))$(k).value=v
  p=o.p;for(const k of keys)$('p_'+k).value=p[k]
  c=o.c;syncControls();reset()
  if(o.race){archive[key]=Object.assign(new Graph(),o.graph);reset(true)}
  let i=0
  $('load5').disabled=true
  const active=book
  while(body.tick<rec.end){
   if(active!==book)return
   while(rec.edits[i]?.at===body.tick){c=clone(rec.edits[i++].c);syncControls()}
   let stop=rec.stops.find(z=>z.at===body.tick)
   if(stop){stopRun(stop.reason);break}
   let t=body.tick
   advance(Math.min(2500,rec.end-t,(rec.edits[i]?.at??Infinity)-t,(rec.stops[0]?.at??Infinity)-t))
   if(t===body.tick)throw Error()
   if(t%25000===0){draw();await new Promise(resolve=>setTimeout(resolve,0))}
  }
  draw()
 }catch{alert('无法加载，请使用 Phase 5 的记录或 config.json')}finally{$('load5').disabled=false}
}
$('load5').onclick=()=>$('file5').click()
