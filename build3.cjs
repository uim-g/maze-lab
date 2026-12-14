const fs=require('fs'),read=k=>fs.readFileSync(k,'utf8')
let h=read('Phase2.html')
function cut(a,b,v){let i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw Error(a);h=h.slice(0,i)+v+h.slice(j)}
h=h.replace('Lab · 02','Lab · 03').replace('02　 /','03　 /').replace('闭环控制测试台','迷宫探索与竞速')
cut('<select id="scene"','<button id="play"',`<select id="scene"><option value="lab">闭环训练场</option><option value="ppt">Briefing · Demo</option><option value="rulebook">Rule Book · Demo</option><option value="level2">Level 2 · Demo</option><option value="random">随机迷宫</option></select><label>种子 <input id="seedNum" type="number" value="5" style="width:68px"></label>`)
h=h.replace('<option>1×','<option>5×</option><option>10×</option><option>1×').replace('导出 CSV</button>','导出 CSV</button><button id="json">事件 JSON</button><label><input type="checkbox" id="overview" checked>全图</label>')
cut('<select id="action"','<p id="status"',`<nav><select id="strategy"><option value="hybrid">混合探索</option><option value="frontier">最近前沿</option><option value="dfs">深度优先</option><option value="lsrb">左手法则</option></select>
<select id="finish"><option value="smart">智能结束</option><option value="first">首次到达</option><option value="all">全部探索</option></select>
<select id="metric"><option value="time">估算耗时</option><option value="cells">距离最短</option><option value="turns">转弯加权</option></select>
<button id="explore">重新探索</button><button id="race">按已知地图竞速</button></nav>
<canvas id="graph" width="500" height="440"></canvas><small>相对地图 · 橙色短线为未知出口，绿色为已知最优路线</small><p id="summary"></p><pre id="events" style="white-space:pre-wrap;font-size:12px"></pre>`)
cut('<p>试试横移','</main>',`<p>首次运行自动建图。探索完成后点击竞速，将小车重新放回起点。复位清空本轮日志，已完成地图在本页按场地和种子缓存。改变探索策略或结束条件会复位。路线计价的修改在下次启动时用于控制器。</p>`)
h=h.replace('画面跟随车轴平移，网格间距 50 mm','取消全图可跟随车轴，局部网格间距 50 mm').replace('物理真值','物理真值')
cut('const bytes=','let cpu,s', ['floors','graph','nav'].map(k=>read('navigation/'+k+'.js')).join('\n')+`\nconst bytes=Uint8Array.from(atob('${fs.readFileSync('navigation/drive.wasm').toString('base64')}'),v=>v.charCodeAt(0))\n`)
h=h.replace('const knobs={',"const knobs={fast:['竞速上限 m/s',.55,.2,.65,.01],").replace("c.turn=+$('action').value*Math.PI/180;","")
.replace('function reset(){',read('navigation/panel.js')+'\nfunction reset(race=false){')
.replace("floor=floorRects(p,$('scene').value)","floor=floorFor(p,$('scene').value,+$('seedNum').value)")
.replace('cpu=new Controller(bytes);s=cpu.state;','begin(race===true);')
.replace("...Object.values(c).map(Number)","...Object.values(c).map(Number),pilot.state,...pilot.k.split(','),pilot.dir")
.replace("Object.keys(c).join(',')","Object.keys(c).join(',')+',state,nodeX,nodeY,direction'")
.replace("cpu.update(eye.bits,body.V,c)","pilot.update(eye.bits,body.V,c)")
.replace("if(!(body.tick%2))sample()","if(!(body.tick%10))sample();if(pilot.finished&&body.tick>=pilot.time+300){run=false;if(pilot.success&&!pilot.racing)archive[key]=pilot.graph;break}")
.replaceAll('body.tick<60000','body.tick<601000').replaceAll('body.tick>=60000','body.tick>=601000').replace('if(body.tick>=601000)reset()','if(pilot.finished||body.tick>=601000)reset()')
.replace("g.fillStyle='#151b21'",`if($('overview').checked){g.clearRect(x,y-.22,.76,.44);g.setTransform(395,0,0,-395,444,148);g.fillStyle='#fff';g.fillRect(-.1,-1.7,2,2)}
 g.fillStyle='#151b21'`)
.replace('g.lineWidth=.0025','g.lineWidth=$(\'overview\').checked?.007:.0025')
.replace("$('action').onchange=reset",'').replace('phase2-','phase3-')
cut("$('status').textContent=s[25]","const pair=", "refresh();\n ")
fs.writeFileSync('Phase3.html',h)
