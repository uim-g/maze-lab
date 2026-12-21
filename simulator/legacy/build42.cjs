const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let h=read('Phase4.1.html')
function rep(a,b){
 if(!h.includes(a))throw Error(a.slice(0,90))
 h=h.replace(a,()=>b)
}
rep(read('legacy/v41/nav.js').trim(),read('legacy/v42/nav.js'))
rep('PHASE 04.1','PHASE 04.2')
rep('Lab · 04.1','Lab · 04.2')
rep('<div class="layout">',`<section style="margin-bottom:12px;padding:12px"><nav>
<select id="session"><option value="dev">工程调试</option><option value="match">比赛计时</option></select>
<b id="clock"></b><button id="nextLevel">晋级 L2</button><button id="newMatch">新比赛</button>
<label>探图预算（分钟） <input type="number" id="budget" style="width:79px" min="0" step="0.1" value="0"></label>
<small>0 不限</small><output id="elapsed"></output><button id="halt">结束并保存</button>
<small id="saved"></small><button id="partial">下载地图</button></nav>
<small>探图预算按仿真时间计算。比赛从首次运行开始连续计时 30 分钟，暂停也计时，倍速只影响车辆。复位保留存档，刷新网页会清空。</small></section><div class="layout">`)
rep('let pilot,archive={},key','let pilot,archive={},key\n'+read('legacy/v42/session.js'))
rep("key=$('corner').value","key=(competitive()?'match'+matchId+'L'+level:'dev')+'-'+$('corner').value")
rep('const config={strategy:',"planVersion=-1;csvParts=[];trailOrigin++;const config={budgetMs:budgetMs(),strategy:")
rep('function refresh(){','function refresh(){clockPanel();')
rep("$('race').disabled=!archive[key]||run\n","")
rep("pilot.log.slice(-6)","(pilot.chunks.at(-1)||[]).slice(-6).concat(pilot.log.slice(-6)).slice(-6)")
rep('events:pilot.log','events:pilot.chunks.concat([pilot.log]).flat(),competition:competitive(),level')
rep('function reset(race=false){','function reset(race=false){if(pilot&&!pilot.finished&&body.tick)saveMap(true);')
rep(' if(a.tick%10===0)trail.push([a.x,a.y])',` if(rows.length===3000){csvParts.push(new Blob([rows.join('\\n'),'\\n']));rows=[]}
 if(a.tick%10===0){
  trail.push([a.x,a.y])
  if(trail.length>60000){trail=trail.filter((_,i)=>i%2===0);trailOrigin++}
 }`)
rep('j<n&&body.tick<601000','j<n')
rep('if(body.tick%5===0)pilot.update(eye.bits,body.V,c)','if(body.tick%5===0){pilot.update(eye.bits,body.V,c);saveMap()}')
rep('if(pilot.success&&!pilot.racing)archive[key]=pilot.graph','saveMap(true)')
rep('if(body.tick>=601000)run=false','if(expired()&&!pilot.finished)stopRun("比赛时间用完")')
rep("if(pilot.finished||body.tick>=601000)reset();run=!run","if(!startClock())return;if(pilot.finished)reset();run=!run")
rep("run=false;advance(10);draw()","if(!startClock()||pilot.finished)return;run=false;advance(10);draw()")
rep("[[head,...rows].join('\\n')]","[head,'\\n',...csvParts,rows.join('\\n')]")
rep("let lastFloor=null","let renderedOrigin=-1,lastFloor=null")
rep("for(;n<trail.length;n++)","if(renderedOrigin!==trailOrigin){renderedOrigin=trailOrigin;n=0}for(;n<trail.length;n++)")
h=h.slice(0,h.indexOf('function draw(){window.paint3?.();'))+"function draw(){window.paint3?.();const a=body;\n"+h.slice(h.indexOf(" $('ir').innerHTML=eye.channels"))
rep("speed:['目标 m/s',.25,.05","speed:['目标 m/s',.25,.03")
rep('function frame(now){if(run){','function frame(now){if(run&&expired())stopRun("比赛时间用完");if(run){')
fs.writeFileSync('Phase4.2.html',h)
