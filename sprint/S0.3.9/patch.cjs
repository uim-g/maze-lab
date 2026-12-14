module.exports=h=>{
 h=require('../S0.3.8/patch.cjs')(h)
 function edit(a,b){if(!h.includes(a))throw Error(a);h=h.replaceAll(a,b)}
 edit('const defaults={diam38:', 'const defaults={zero39:0,diam38:')
 edit('function advanceSix(',require('fs').readFileSync(__dirname+'/cal.js','utf8')+'\nfunction advanceSix(')
 edit('cpu.sense(body,c);pilot.trim38=',`cpu.sense(body,c)
 const offset39=body.p.zero39||0
 if(c.imu&&body.tick%2===0){cpu.rate-=offset39;cpu.yaw-=offset39*Math.PI/180*.002}
 learn39(pilot,cpu,c,body.tick,offset39)
 pilot.trim38=`)
 if(h.includes('<main>')){
 edit('const fields={',"const fields={zero39:['陀螺补偿 °/s',-10,10],")
 edit('<div id="stressBar"',`<details id="fitPanel" style="margin-bottom:12px"><summary>自动标定</summary><p>探图时估算。仅用于下一次模拟竞速，开始前请先导出本次记录。</p><p>快慢样本 <span id="samples39"></span> · 轮径差估计 <span id="dd39"></span> mm · 陀螺零偏估计 <span id="bb39"></span> °/s</p><button id="use39" disabled>应用标定并竞速</button></details><div id="stressBar"`)
 edit('const words=',"Object.assign(dictionary,{'陀螺补偿':'Gyro correction','自动标定':'Auto calibration','探图时估算。仅用于下一次模拟竞速，开始前请先导出本次记录。':'Estimated during mapping. Export this run before starting a calibrated race. Settings persist until changed or reset to defaults.','快慢样本':'Fast / slow samples','轮径差估计':'Estimated diameter difference','陀螺零偏估计':'Estimated gyro bias','应用标定并竞速':'Calibrate and race'});const words=")
 edit('仅用于下一次模拟竞速，开始前请先导出本次记录。','竞速前请先导出本次记录。标定值保留至修改或恢复默认。')
 edit('function refresh(){clockPanel();',`function refresh(){clockPanel();
 const z39=pilot.fit39,f39=z39?.result
 $('samples39').textContent=(z39?.fast.length||0)+' / '+(z39?.slow.length||0)
 $('dd39').textContent=f39?f39.d.toFixed(3):'—'
 $('bb39').textContent=f39?f39.b.toFixed(3):'—'
 $('use39').disabled=!f39||!pilot.success||competitive()||preview||run||!archive[key]||expired()
 `)
 edit("p.diam38||p.tilt38||p.cal38","p.diam38||p.tilt38")
 edit("[p.diam38,p.tilt38,p.cal38].join","[p.diam38,p.tilt38].join")
 edit("$('race').onclick=()=>",`$('use39').onclick=()=>{
  const f=pilot.fit39?.result
  if(!f||!pilot.success||competitive()||preview||run||!archive[key]||expired())return
  p={...p,cal38:f.d,zero39:f.b}
  $('p_cal38').value=f.d;$('p_zero39').value=f.b
  $('race').click()
 }
 $('race').onclick=()=>`)
 }
 return h
}
