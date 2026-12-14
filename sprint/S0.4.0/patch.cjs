module.exports=h=>{
 h=require('../S0.3.9/patch.cjs')(h)
 function edit(a,b){if(!h.includes(a))throw Error(a);h=h.replaceAll(a,()=>b)}
 const F=require('fs').readFileSync(__dirname+'/features.js','utf8')
 edit('class Graph',F+'\nconst weights40='+JSON.stringify(require('./weights.json'))+';\nclass Graph')
 edit("let a=queue.pop(),key=a.k+'/'+a.d","let a=queue.pop(),key=a.k+'/'+a.d+(metric==='fit40'?'/'+(a.prev40||0):'')")
 edit('let b={k:e?.to||a.k,d,cost,path:[...a.path,d]}',`if(metric==='fit40'){
     const [base,cell,bend,same,opposite,pass]=weights40
     const turn=mod(d-a.d)
     cost=a.cost+cell*n+bend*t+(a.path.length?(!t?pass:a.prev40?(turn===a.prev40?same:opposite):0):base)
    }
    let b={k:e?.to||a.k,d,cost,path:[...a.path,d],prev40:n===1?mod(d-a.d):0}`)
 edit('const {strategy,stop,metric}=this.cfg',"const {strategy,stop}=this.cfg,metric=this.cfg.metric==='fit40'?'time':this.cfg.metric")
 if(h.includes('<main>')){
 edit('<option value="time">估算耗时</option>','<option value="time">原估时</option><option value="fit40">拟合耗时</option>')
 edit('<p id="distance"></p>',`<p id="distance"></p><details id="compare40" hidden><summary>竞速路线比较</summary><small>按当前已探地图计算。各行均用同一模型预测，基准限速 0.90 m/s。仅供参考。</small><div id="routes40" style="font-variant-numeric:tabular-nums"></div></details>`)
 edit('const words=',"Object.assign(dictionary,{'原估时':'Legacy time','拟合耗时':'Fitted time','竞速路线比较':'Compare race routes','按当前已探地图计算。各行均用同一模型预测，基准限速 0.90 m/s。仅供参考。':'Known routes only. All estimates use the same model fitted at a 0.90 m/s speed limit.','次转弯':'turns','一次转向':'1 turn'});const words=")
 edit("const cells=g.paths('0,0',0,'cells').best?.cost",`$('compare40').hidden=!plan
 if(plan){
  const id40=[$('metric').value,pilot.revision,JSON.stringify(g.nodes),g.goals.join('/')].join('|')
  if($('compare40').cache!==id40){
   $('compare40').cache=id40
   $('routes40').replaceChildren()
   for(const [metric,label] of [['time','原估时'],['cells','距离最短'],['fit40','拟合耗时']]){
    const path=g.paths('0,0',0,metric==='time'?'sprint':metric).best.path
    const v=features40(g,path),secs=v.reduce((s,x,i)=>s+x*weights40[i],0)
    const row=document.createElement('div')
    row.style.cssText='padding:7px 0;border-bottom:1px solid #e4e9ef;overflow-wrap:anywhere;'+(metric===$('metric').value?'font-weight:600;color:#185994':'')
    row.textContent=label+' · '+(v[1]*.2).toFixed(1)+' m · '+(v[2]===1?'一次转向':v[2]+' 次转弯')+' · ≈ '+secs.toFixed(2)+' s'
    const arrows=document.createElement('small');arrows.style.display='block';arrows.textContent=path.map(i=>'→↑←↓'[i]).join(' ')
    row.append(arrows);$('routes40').append(row)
   }
  }
 }
 const cells=g.paths('0,0',0,'cells').best?.cost`)
 }
 return h
}
