const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let h=read('Phase3.html').replace('Lab · 03','Lab · 04').replace('PHASE 03','PHASE 04').replace('迷宫探索与竞速','3D 迷宫仿真').replace('<option>5×</option><option>10×</option><option>1×','<option>5×</option><option>10×</option><option selected>1×')
h=h.replace('</style>',`
#stage{background:#111d2a;margin:14px 0;position:relative;border-radius:10px;overflow:hidden}
#world{height:clamp(380px,51vh,680px);background:transparent;margin:0;touch-action:none}
#stage:fullscreen #world{height:calc(100vh - 102px)}
#cams,#options{padding:9px;background:#141e29;gap:6px}
#cams button,#options button{font-size:12px;padding:6px 8px}
#cams .active{background:#72e6cd;color:#0c2426;border-color:#72e6cd}
#hud,#loading{position:absolute;left:14px;bottom:56px;padding:6px 12px;background:#101a28dd;color:#8ef7dd;border-radius:5px;font:13px monospace;pointer-events:none}
#loading{bottom:50%;color:white}#options label{font-size:12px}
#graph{width:100%;max-height:230px;object-fit:contain}
.layout{grid-template-columns:minmax(0,1fr) 300px}
@media(max-width:900px){.layout{grid-template-columns:1fr}}
</style>`)
h=h.replace('<label><input type="checkbox" id="overview" checked>全图</label>','<input type="hidden" id="overview">')
.replace('<canvas width="1520"',`<div id="stage"><nav id="cams"></nav><canvas id="world"></canvas>
<div id="loading">正在载入 3MF 装配…</div><div id="hud"></div>
<nav id="options"><button id="toggle3">运行</button><label><input type="checkbox" id="quality" checked>高画质</label><label><input type="checkbox" id="spots" checked>光斑</label><label><input type="checkbox" id="showTrack" checked>轨迹</label><label><input type="checkbox" id="cables" checked>示意线缆</label><button id="expand">全屏</button></nav></div>
<canvas style="display:none" width="1520"`)
.replace('青色虚线为驱动轴实际轨迹。取消全图可跟随车轴，局部网格间距 50 mm。橙色圆圈为光斑，数字输出有采样延迟。','按 1–8 切换视角。自由、特写与爆炸图可拖动旋转、滚轮缩放。青色轨迹记录驱动轴位置，光斑颜色显示延迟后的数字读数。')
.replace('function draw(){','function draw(){window.paint3?.();')
h=h.split('</script></html>')[0]+'</script>'
for(const [id,file] of Object.entries({threeLib:'build/three.module.min.js',orbitLib:'examples/jsm/controls/OrbitControls.js',roomLib:'examples/jsm/environments/RoomEnvironment.js',cadBin:'mesh.bin',cadMeta:'parts.json'})){
 h+='<script type="text/plain" id="'+id+'">'+fs.readFileSync('render/'+file,id==='cadMeta'?'utf8':'base64')+'</script>'
}
h+='<!--'+read('render/LICENSE')+'--><script>'+read('render/stage.js')+'</script></html>'
fs.writeFileSync('Phase4.html',h)
