module.exports=h=>{
 h=require('../S0.4.1/patch.cjs')(h)
 function edit(a,b){if(!h.includes(a))throw Error(a);h=h.replaceAll(a,()=>b)}
 edit('this.boost41=this.cfg.bends===true',"this.boost41=(this.cfg.bends===true||this.cfg.bends==='arc')")
 edit('this.after41?.21:.23',"this.cfg.bends==='arc'?(swept>1.23?.21:(this.after41?.28:.30)):this.after41?.21:.23")
 edit("Math.abs(trim)*.8992248","Math.abs(trim)*(this.cfg.bends==='arc'?.85:.8992248)")
 if(h.includes('<main>')){
 edit('<details id="fitPanel"',`<details style="margin-bottom:12px"><summary>快速上手</summary><p>选择地图后点运行。首次抵达终点后，选择弯道速度，再点按已知地图竞速。同一张地图可反复竞速。</p><p>高速圆弧在弯中加速，出弯前减速。原版速度用于对照。先导出记录，再复位或开始下一轮。</p></details><details id="fitPanel"`)
 edit('const words=',"Object.assign(dictionary,{'快速上手':'Quick start','选择地图后点运行。首次抵达终点后，选择弯道速度，再点按已知地图竞速。同一张地图可反复竞速。':'Choose a maze and start mapping. After the first finish, select a cornering profile and race on the saved map. Repeat to compare times.','高速圆弧在弯中加速，出弯前减速。原版速度用于对照。先导出记录，再复位或开始下一轮。':'Sprint arcs accelerates through each bend and slows before exit. Choose Baseline for comparison. Export the run before resetting or starting another.'});const words=")

 edit('<select id="bend41">','<select id="bend41"><option value="arc" selected>高速圆弧</option>')
 edit('const words=',"Object.assign(dictionary,{'高速圆弧':'Sprint arcs'});const words=")
 edit("function read41(){return","function read41(){if($('bend41').value==='arc')return 'arc';return")
 edit('<small>估时按原版速度计算','<small style="display:block">估时按原版速度计算')
 }
 return h
}
