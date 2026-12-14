const specs6={
 black:['红外固定黑',1,1,1,'',8],white:['红外固定白',0,0,0,'',8],
 offset:['探头横移',-35,35,8,'mm'],tilt:['探头旋转',-25,25,8,'°'],
 motor:['动力损失',0,100,30,'%',2],mu:['抓地力损失',0,100,85,'%',2],
 loss:['编码器漏计',0,100,50,'%',2],drift:['陀螺附加偏置',-90,90,10,'°/s'],
 sag:['电源压降',0,4,1.5,'V'],fade:['黑线褪色',0,1,.65,'0–1'],glare:['反光增量',0,1,.5,'0–1']
}
let plan6=[],angle6=0,draft6=[],worker6=null,result6=null
const get6=k=>$(k).value,num6=k=>+get6(k)
for(let [key,[name]] of Object.entries(specs6))$('faultType').add(new Option(name,key))
function type6(){
 const [,lo,hi,val,unit,count]=specs6[get6('faultType')]
 Object.assign($('amount6'),{min:lo,max:hi,value:val,disabled:lo===hi})
 $('unit6').textContent=unit;$('channel6').hidden=!count;$('channel6').replaceChildren()
 for(let j=0;j<count;j++)$('channel6').add(new Option(count===8?'D'+(j+1):j?'R':'L',j))
}
$('faultType').onchange=type6;type6()
function line6(e){
 const [name,,,,unit,count]=specs6[e.type]
 return name+' '+(count===8?'D'+(e.channel+1):count===2?e.channel?'R':'L':'')+'   '+(count===8?'':e.value+unit)+'   ·   '+e.at/1000+' → '+(e.at+e.duration)/1000+' s'
}
function list6(){
 $('list6').replaceChildren()
 draft6.forEach((e,i)=>{
  const row=document.createElement('div'),del=document.createElement('button')
  del.textContent='×';del.onclick=()=>{draft6.splice(i,1);list6()}
  row.append(del,'  '+line6(e));$('list6').append(row)
 })
 $('plan6').textContent=JSON.stringify(plan6)!==JSON.stringify(draft6)||num6('angle6')!==angle6?'等待应用':'已应用 '+plan6.length
}
function setPlan6(plan,angle){
 plan6=clone(plan);draft6=clone(plan);angle6=angle;$('angle6').value=angle;list6()
}
$('angle6').oninput=list6
$('add6').onclick=()=>{
 const type=get6('faultType'),value=num6('amount6'),channel=num6('channel6'),at=Math.round(num6('at6')*1000),duration=Math.round(num6('duration6')*1000)
 if(['amount6','at6','duration6'].some(k=>get6(k)==='')||at<0||duration<1||value<specs6[type][1]||value>specs6[type][2])return alert('请检查强度和时间范围')
 draft6.push({type,value,channel,at,duration});list6()
}
$('commit6').onclick=()=>{if(!$('angle6').checkValidity())return $('angle6').reportValidity();setPlan6(draft6,num6('angle6'));reset()}
$('clear6').onclick=()=>{setPlan6([],0);reset()}
function trial6(){
 const box=$('trial6'),old=box.value;box.replaceChildren()
 result6.rows.forEach((r,i)=>{if(get6('filter6')==='all'||!r.ok)box.add(new Option([r.tag,r.strategy,'#'+r.seed,r.status,r.map_s+' s'].join(' · '),i))})
 if([...box.options].some(v=>v.value===old))box.value=old
 $('repro6').disabled=!box.options.length||!!worker6
}
$('filter6').onchange=()=>{if(result6)trial6()}
function done6(){
 if(worker6)worker6.terminate()
 worker6=null;$('go6').disabled=false;$('cancel6').disabled=true;$('export6').disabled=!result6.rows.length
 trial6()
}
$('cancel6').onclick=()=>{result6.cancelled=true;$('verdict6').textContent='已停止，保留已完成试次';done6()}
$('go6').onclick=()=>{
 if(competitive()||preview||run)return alert('请先暂停并返回工程模式的实时末尾')
 for(let id of ['n6','limit6','seed6'])if(!get6(id)||!$(id).checkValidity())return $(id).reportValidity()
 if(JSON.stringify(plan6)!==JSON.stringify(draft6)||num6('angle6')!==angle6)return alert('请先应用或清除故障')
 inputs()
 const job={mode:get6('mode6'),n:num6('n6'),seed:num6('seed6'),scene:get6('maps6')==='random'?'random':get6('scene'),corner:num6('corner'),angle:angle6,shift:num6('shift'),plan:clone(plan6),p:clone(p),c:clone(c),cfg:{strategy:get6('strategy'),stop:get6('finish'),metric:get6('metric'),budgetMs:num6('limit6')*1000},perturb:$('perturb6').checked,race:$('race6').checked}
 result6={job,rows:[],summary:[]}
 $('table6').replaceChildren();$('trial6').replaceChildren()
 for(const id of ['apply6','export6','go6','repro6'])$(id).disabled=true
 $('cancel6').disabled=false;$('bar6').value=0;$('progress6').value='0'
 $('verdict6').textContent=job.scene+' · '+job.cfg.stop+' · '+job.cfg.metric+' · '+job.plan.length+' 项故障'
 const url=URL.createObjectURL(new Blob([$('worker6').textContent],{type:'text/javascript'}))
 worker6=new Worker(url);URL.revokeObjectURL(url)
 worker6.onerror=e=>{$('verdict6').textContent=e.message;done6()}
 worker6.onmessage=({data:d})=>{
  if(d.row){result6.rows.push(d.row);$('bar6').value=d.done/d.total;$('progress6').value=d.done+' / '+d.total}
  if(d.result){
   let r=d.result;result6.summary.push(r)
   let tr=$('table6').insertRow()
   for(const v of [r.tag,r.strategy,Object.values(r.params).join(' / '),r.ok+'/'+r.n,r.mean?.toFixed(2)??'—',r.score?.toFixed(2)??'—'])tr.insertCell().textContent=v
  }
  if(d.validation){
   result6.validation=d.validation
   $('apply6').disabled=!d.validation.approved
   $('verdict6').textContent=d.validation.winner.tag+' → V1　'+(d.validation.approved?'验证通过，可手动采用':'保留原参数。验证集成功次数未增加，综合成本也未降低至少 1%。')
  }
  if(d.finished){result6.finished=true;done6()}
 }
 worker6.postMessage(job)
}
$('apply6').onclick=()=>{
 if(run||preview||competitive()||!result6?.validation?.approved)return
 Object.assign(c,result6.validation.candidate.params);syncControls();reset()
}
$('repro6').onclick=()=>{
 if(run||preview||competitive())return alert('请先暂停并返回工程模式的实时末尾')
 const row=result6.rows[num6('trial6')],o=createCase(result6.job,row.seed)
 for(const id of ['kp','ki','kd'])o.c[id]=row[id]
 for(const [id,v] of Object.entries({scene:o.scene,seedNum:o.seed,shift:o.shift,corner:o.corner,finish:o.cfg.stop,metric:o.cfg.metric,strategy:row.strategy,budget:o.cfg.budgetMs/60000}))$(id).value=v
 p=o.p;for(const k of keys)$('p_'+k).value=p[k]
 c=o.c;syncControls();setPlan6(o.plan,o.angle);reset()
}
$('export6').onclick=()=>{
 const r=result6,cols=Object.keys(r.rows[0])
 const csv=[cols.join(','),...r.rows.map(row=>cols.map(k=>row[k]).join(','))].join('\n')
 download('MazeLab-batch-'+Date.now()+'.zip',zip({'trials.csv':csv,'batch.json':JSON.stringify(r,null,2),'cases.json':JSON.stringify(r.rows.map(row=>{const o=createCase(r.job,row.seed);o.cfg={...o.cfg,strategy:row.strategy};for(const k of ['kp','ki','kd'])o.c[k]=row[k];return o}))}))
}
