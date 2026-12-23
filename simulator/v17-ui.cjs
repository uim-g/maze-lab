module.exports=h=>{
function fix(a,b){
 if(!h.includes(a))throw Error(a)
 h=h.replace(a,()=>b)
}
fix('const words=Object.keys(dictionary)',`Object.assign(dictionary,{
 '红外 IR':'IR sensors','电源 Power':'Power','定位 Position mm':'Position (mm)','编码器 ENC':'Encoders','姿态 IMU':'Orientation (IMU)','Flood Fill · 洪泛':'Flood fill',
 '正在载入 3MF 装配…':'Loading assembly…','3D 加载失败':'3D view unavailable',
 '相对地图 · 橙色短线为未知出口，绿色为已知最优路线，多个终点节点表示同一黑块的不同入口':'Orange marks unexplored exits. Green shows the best known route. Several entrances can lead to the same goal.',
 '迷宫模拟器':'Simulator','三维装配':'CAD Viewer','等待首次采样':'Waiting for first sample'
})
const words=Object.keys(dictionary)`)
fix('  root.data=value\n','  root.data=value.replace(/(^|\\s)1 nodes\\b/g,"$11 node")\n')
fix("translate(document.querySelector('main'))}","translate(document.querySelector('main'));try{localStorage.setItem('bhbSim',english?'en':'zh')}catch{}}")
fix("$('lang').click()","let savedLang;try{savedLang=localStorage.getItem('bhbSim')}catch{};if(savedLang!=='zh')$('lang').click()")
fix('camera.aspect=aspect;camera.updateProjectionMatrix()','camera.aspect=aspect;camera.zoom=mode===7?Math.min(1,aspect/1.36):mode===8?Math.min(.89,aspect/1.2):1;camera.updateProjectionMatrix()')
fix("if(!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)","if(!e.ctrlKey&&!e.altKey&&!e.metaKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)")
fix('window.paint3=()=>dirty=true',"window.paint3=()=>{dirty=true;if(!run)$('hud').textContent=(body.tick/1000).toFixed(2)+' s   /   '+pilot.state+'   /   '+(body.v*1000).toFixed(0)+' mm/s'}")
// Phase 2: favicon, hide duplicate UIM logo, unified cross-site navigation, initial IR label
fix('</title>','</title><link rel="icon" type="image/png" href="data:image/png;base64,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">')
fix('<style>',`<style>
.marks{display:none!important}
header{gap:16px!important;min-height:72px;padding:10px 3vw!important}
.ml-nav{display:flex;align-items:center;gap:14px;margin-left:auto;font-size:13px;white-space:nowrap;flex-wrap:wrap}
.ml-nav a{color:inherit;text-decoration:none;padding:4px 2px;border-bottom:2px solid transparent;opacity:.78}
.ml-nav a:hover{opacity:1;border-bottom-color:rgba(8,102,183,.4)}
.ml-nav a.active{opacity:1;color:#0866b7;border-bottom-color:#0866b7;font-weight:600}
.ml-nav .sep{opacity:.25;user-select:none}
@media(max-width:720px){header{padding:10px 12px!important;gap:8px!important}.ml-nav{margin-left:0;width:100%;gap:10px;font-size:12px}header nav{width:100%;padding-top:6px;border-top:1px solid var(--line,#dde4e9)}}
`)
fix('<nav><button id="lang">',`<div class="ml-nav" aria-label="Maze Lab navigation"><a class="active" href="https://uim-g.github.io/maze-lab/" onclick="return false">迷宫模拟器</a><span class="sep">|</span><a href="https://uim-g.github.io/maze-lab/cad/" target="_blank" rel="noopener">三维装配</a><span class="sep">|</span><a href="https://github.com/uim-g/maze-lab" target="_blank" rel="noopener">GitHub</a></div><nav><button id="lang">`)
fix(`'">'+eye.bits[i]+'<span>'+Math.round(z.coverage*100)+'%</span></div>'`,`'" title="'+(a.tick===0&&eye.bits[i]===0&&z.coverage>0?'等待首次采样':'')+'">'+(a.tick===0&&eye.bits[i]===0&&z.coverage>0?'—':eye.bits[i])+'<span>'+Math.round(z.coverage*100)+'%</span></div>'`)
return h
}
