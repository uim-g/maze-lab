module.exports=h=>{
 function edit(a,b,n){
  const count=h.split(a).length-1
  if(!count||n&&count!==n)throw Error(a+' count '+count)
  h=h.replaceAll(a,()=>b)
 }
 edit('const cells=Math.round((this.center-this.anchor)/.2)','const cells=Math.round((this.center-this.anchor)/.2),n=Math.max(1,cells)',2)
 edit('move(this.k,this.dir,cells)','move(this.k,this.dir,n)',4)
 edit('     const n=Math.max(1,cells)\n','',2)
 edit('this.graph.nodes[this.k][this.dir].n','this.graph.nodes[this.k]?.[this.dir]?.n',4)
 edit('<canvas id="world">','<div class="viewport"><canvas id="world">')
 edit('<div id="hud"></div>','<div id="hud"></div></div>')
 h=h.replace(/<select id="rate">.*?<\/select>/,'<select id="rate">'+[.1,.25,.5,1,2,5,10].map(v=>'<option'+(v===1?' selected':'')+'>'+v+'×</option>').join('')+'</select>')
 edit("parseFloat($('rate').value)","(parseFloat($('rate').value)||1)",2)
 edit("$('one').onclick=()=>{","$('one').onclick=()=>{if(preview)return;")
 edit("if(!body.tick)eye.sample(body,floor)","if(!body.tick)eye.sample(body,floor)\n const displayedBits=initialReadout()")
 edit("...eye.bits,...eye.channels","...displayedBits,...eye.channels")
 edit("function draw(){","function initialReadout(){return body.tick?eye.bits:eye.channels.map((ch,i)=>body.f.ir[i]??ch.bit)}\nfunction draw(){const shown=initialReadout();")
 h=h.replace(/\$\('ir'\).innerHTML=.*/,s=>s.replaceAll('eye.bits','shown'))
 edit('let z=eye.channels[i];const theta38','let reading=body.tick?eye.bits[i]:(body.f.ir[i]??eye.channels[i].bit);let z=eye.channels[i];const theta38')
 edit('eye.bits[i]?0x','reading?0x')
 edit("+(draft6.length?' + 定时 '+draft6.length:'')","+(timed?' + 定时 '+timed:'')")
 edit("$('summary61').textContent=(","const timed=plan6.filter(e=>e.type!=='random').length\n $('summary61').textContent=(")
 edit(" $('partial').disabled=!historyMaps[key]"," $('partial').disabled=!historyMaps[key]\n if(preview)for(const id of ['play','one','race','halt','session','budget','nextLevel','newMatch'])$(id).disabled=true")
 edit(" else $('toggle3').disabled=false",` else $('toggle3').disabled=false
 for(const el of document.querySelectorAll('#corner,#scene,#seedNum,#shift,#center,#reset,#explore,#strategy,#finish,#metric,#bend41,#stress32,#form input,#form button,#faultPanel input,#faultPanel select,#faultPanel button,#file5')){
  if(el.id!=='commit6')el.disabled=preview||(el.id==="amount6"&&el.min===el.max)
 }
 $('load5').disabled=preview||loadingRecording
 $('commit6').disabled=preview||($('enable61').checked&&!picks61().length)
 $('go6').disabled=preview||!!worker6
 $('repro6').disabled=preview||!!worker6||!$('trial6').options.length
 $('apply6').disabled=preview||!!worker6||!result6?.validation?.approved`)
 edit("disabled=!box.options.length||!!worker6","disabled=preview||!box.options.length||!!worker6")
 edit("disabled=!d.validation.approved","disabled=preview||!d.validation.approved")
 edit("worker6=null;$('go6').disabled=false","worker6=null;$('go6').disabled=preview")
 edit("let stop=rec.stops.find(z=>z.at===body.tick)","const stop=stops.find(z=>z.at>=body.tick)")
 edit("if(stop){stopRun(stop.reason);break}","if(stop?.at===body.tick){stopRun(stop.reason);break}")
 edit("rec.stops[0]?.at","stop?.at")
 edit("  let i=0\n  $('load5')","  const stops=rec.stops.slice().sort((a,b)=>a.at-b.at)\n  let i=0\n  $('load5')")
 edit("'phase5-'","'Sprint-S1.1-'")
 edit("无法加载，请使用 Phase 5 的记录或 config.json","无法加载，请使用 Sprint-S1.1 的记录或 config.json")
 edit("let book,parentBook,preview=false","let loadingRecording=false,book,parentBook,preview=false")
 edit("$('load5').disabled=true","loadingRecording=true;$('load5').disabled=true")
 edit("finally{$('load5').disabled=false}","finally{loadingRecording=false;$('load5').disabled=preview}")
 edit("if(competitive())return alert('请先切换到工程模式')","if(preview||loadingRecording)return; if(competitive())return alert('请先切换到工程模式')")
 edit("for(const k in groups)$('group').add(new Option(k,k))","for(const k in groups)$('group').add(new Option(k.replace(/ (Power|Position|IR)/,''),k))")
 const dictionary={
 '起点出线失败':'Failed to leave start','动作超时':'Maneuver timed out','终点位置异常':'Unexpected finish position','反馈异常 ':'Feedback error ','退出未找到来线':'Entry line not found on exit','来线确认失败':'Entry line not confirmed','掉头回线':'Turn back to line','探索耗尽':'No unexplored exits','重复路口无进展，改走最近未知出口':'No progress. Trying nearest unexplored exit','路口复核':'Rechecking junction','回线制动':'Braking at line','退出黑块':'Leaving black patch','航向反馈冲突':'Heading conflict','探图预算用完':'Mapping budget exhausted','丢线停车':'Stopped after losing line','倒车':'Reversing','搜线':'Searching for line','陀螺转向':'Gyro turn',
 '无法加载，请使用 Sprint-S1.1 的记录或 config.json':'Load failed. Choose a Sprint-S1.1 recording or config.json.',
 '静摩擦系数须 ≥ 动摩擦系数，黑反射率须低于白反射率':'Static friction must be at least as high as kinetic friction. Black reflectance must be lower than white reflectance.',
 '请先切换到工程模式':'Switch to engineering mode first.',
 '请检查强度和时间范围':'Check the intensity and time range.',
 '请先暂停并返回工程模式的实时末尾':'Pause and return to the live end in engineering mode.',
 '请先应用或清除故障':'Apply or clear pending faults first.',
 '车身越界':'Out of bounds','误判终点':'False finish','达到批测时限':'Trial timed out','3D 加载失败':'3D load failed',
 '起点与朝向':'Start and heading','仿真倍速':'Simulation speed','切换语言':'Switch language',
 '断线间距':'Tape gap','路口缺线':'Junction gap','横向载荷':'Side load','偏航力矩':'Yaw torque',
 '仿真时间段':'simulation time','距起点 110 mm':'110 mm from START','距起点 400 mm':'400 mm from START',
 '左轮目标':'L target','左轮实际':'L actual','右轮目标':'R target','右轮实际':'R actual','偏差值':'Error','合计值':'Sum','陀螺角速度':'Gyro °/s','融合角度':'Fused °','真实角度':'True °','里程计横坐标':'Od X','里程计纵坐标':'Od Y','左侧值':'L','右侧值':'R','左增量':'ΔL','右增量':'ΔR'
 }
 edit('const words=',`Object.assign(dictionary,${JSON.stringify(dictionary)});function tr(msg){return english?(dictionary[msg]??msg):msg}
 const words=`)
 h=h.replace(/alert\(('[^']*')\)/g,'alert(tr($1))')
 edit("for(const w of words)if(value.includes(w))value=value.split(w).join(dictionary[w])","for(const w of words)if(value.includes(w))value=value.split(w).join(dictionary[w]);value=value.replace(/\\b1 nodes\\b/g,'1 node')")
 for(const key of ['断线间距','路口缺线','横向载荷','偏航力矩','距起点 110 mm','距起点 400 mm'])edit("'"+dictionary[key]+"'","'"+key+"'")
 edit('1.20–1.30 s · simulation time','1.20–1.30 s · 仿真时间段')
 const labels=Object.fromEntries(Object.entries(dictionary).slice(-15).map(([k,v])=>[v,k]))
 edit('b.textContent=k+\' \'+get(f,cursor)',"b.textContent=("+JSON.stringify(labels)+"[k]||k)+' '+get(f,cursor)")
 edit("color:#185994","color:var(--accent)")
 edit("border-bottom:1px solid #e4e9ef","border-bottom:1px solid var(--border)")
 return h.replace(/(<details(?: id="(?:entry35|fitPanel)")?|<div id="stressBar"|<h1>Maze Lab <span) style="[^"]*"/g,'$1')
}
