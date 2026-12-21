const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let h=read('Phase4.2.html')
function rep(a,b){if(!h.includes(a))throw Error(a.slice(0,80));h=h.replace(a,()=>b)}
rep(read('legacy/v42/nav.js').trim(),read('legacy/v43/nav.js'))
rep('PHASE 04.2','PHASE 04.3')
rep('Lab · 04.2','Lab · 04.3')
rep('<option value="hybrid">混合探索</option>',`<option value="hybrid">混合探索</option><option value="flood">Flood Fill · 洪泛</option><option value="astar">A* · 前沿评估</option><option value="adaptive">自适应混合</option>`)
rep('value="first"','value="first" selected')
rep('<p id="summary"></p>',`<p id="summary"></p><p id="distance"></p><small id="explain"></small>`)
rep(" const ctx=$('graph').getContext('2d')",` const cells=g.paths('0,0',0,'cells').best?.cost
 let at='0,0',length=0
 for(const d of plan?.path||[]){const e=g.nodes[at][d];length+=e.n;at=e.to}
 $('distance').textContent=plan?'已知最短 '+(cells*.2).toFixed(1)+' m · 所选路线 '+(length*.2).toFixed(1)+' m':'到达终点后显示已知路线长度'
 $('explain').textContent=({flood:'洪泛 · 从中心反推格数，优先寻找离当前车位较近的低代价出口。',astar:'A* 前沿 · 从起点到未知出口的代价，加上到中央区域的乐观估计。',adaptive:'自适应 · 综合起点代价、中心距离和回溯成本，时间越紧越倾向附近的出口。'})[pilot.cfg.strategy]||''
 const ctx=$('graph').getContext('2d')`)
fs.writeFileSync('Phase4.3.html',h)
