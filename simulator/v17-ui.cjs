module.exports=h=>{
function fix(a,b){
 if(!h.includes(a))throw Error(a)
 h=h.replace(a,()=>b)
}
fix('const words=Object.keys(dictionary)',`Object.assign(dictionary,{
 '红外 IR':'IR sensors','电源 Power':'Power','定位 Position mm':'Position (mm)','编码器 ENC':'Encoders','姿态 IMU':'Orientation (IMU)','Flood Fill · 洪泛':'Flood fill',
 '正在载入 3MF 装配…':'Loading assembly…','3D 加载失败':'3D view unavailable',
 '相对地图 · 橙色短线为未知出口，绿色为已知最优路线，多个终点节点表示同一黑块的不同入口':'Orange marks unexplored exits. Green shows the best known route. Several entrances can lead to the same goal.'
})
const words=Object.keys(dictionary)`)
fix('  root.data=value\n','  root.data=value.replace(/(^|\\s)1 nodes\\b/g,"$11 node")\n')
fix("translate(document.querySelector('main'))}","translate(document.querySelector('main'));try{localStorage.setItem('bhbSim',english?'en':'zh')}catch{}}")
fix("$('lang').click()","let savedLang;try{savedLang=localStorage.getItem('bhbSim')}catch{};if(savedLang!=='zh')$('lang').click()")
fix('camera.aspect=aspect;camera.updateProjectionMatrix()','camera.aspect=aspect;camera.zoom=mode===7?Math.min(1,aspect/1.36):mode===8?Math.min(.89,aspect/1.2):1;camera.updateProjectionMatrix()')
fix("if(!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)","if(!e.ctrlKey&&!e.altKey&&!e.metaKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)")
fix('window.paint3=()=>dirty=true',"window.paint3=()=>{dirty=true;if(!run)$('hud').textContent=(body.tick/1000).toFixed(2)+' s   /   '+pilot.state+'   /   '+(body.v*1000).toFixed(0)+' mm/s'}")
return h
}
