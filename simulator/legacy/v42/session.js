let deadline=0,matchId=0,level=1,csvParts=[],planVersion=-1,historyMaps={},trailOrigin=0
const competitive=()=>$('session').value==='match'
const expired=()=>competitive()&&deadline>0&&Date.now()>=deadline
const fmt=t=>Math.floor(t/60000)+':'+String(Math.floor(t/1000)%60).padStart(2,'0')
function saveMap(force=false){
 if(pilot.racing||(!force&&planVersion===pilot.revision))return
 planVersion=pilot.revision
 const graph=pilot.graph
 if(graph.goals.length&&graph.paths('0,0',0,pilot.cfg.metric).best){
  archive[key]=Object.assign(new Graph(),structuredClone(graph))
 }
 if(force||graph.goals.length)historyMaps[key]=structuredClone(graph)
}
function stopRun(reason){
 if(!pilot.finished){
  pilot.end(reason)
  for(let i=0;i<300;i++){
   body.step(0,0,true);cpu.sense(body,c)
   if(body.tick%2===0)eye.sample(body,floor)
   if(body.tick%10===0)sample()
  }
 }
 saveMap(true);run=false;draw()
}
function clockPanel(){
 const match=competitive(),left=deadline?Math.max(0,deadline-Date.now()):1800000
 $('clock').textContent=match?'L'+level+' · '+fmt(Math.ceil(left/1000)*1000)+' 剩余':'工程 · 无总时限'
 $('elapsed').textContent='本轮 '+fmt(pilot.time)+(pilot.racing?' · 竞速':pilot.cfg.budgetMs?' / '+fmt(pilot.cfg.budgetMs):' · 探图不限时')
 $('nextLevel').hidden=$('newMatch').hidden=!match
 $('nextLevel').disabled=level===2||expired()||run||!deadline
 $('newMatch').disabled=run
 $('budget').disabled=body.tick>0&&!pilot.finished
 $('session').disabled=run
 $('halt').disabled=pilot.finished||!body.tick
 $('play').disabled=$('one').disabled=expired()
 $('race').disabled=!archive[key]||run||expired()
 $('saved').textContent=archive[key]?'已保存可竞速路线':historyMaps[key]?'已保留部分地图，未发现终点':'尚无存档'
 $('partial').disabled=!historyMaps[key]
}
function startClock(){
 if(competitive()&&!deadline)deadline=Date.now()+1800000
 return !expired()
}
function budgetMs(){return Math.max(0,Math.round((Number($('budget').value)||0)*12000)*5)}
$('budget').onchange=()=>{if(!body.tick)pilot.cfg.budgetMs=budgetMs();clockPanel()}
$('halt').onclick=()=>stopRun('手动结束')
$('session').onchange=()=>reset()
$('nextLevel').onclick=()=>{level=2;$('scene').value='level2';reset()}
$('newMatch').onclick=()=>{deadline=0;matchId++;level=1;reset()}
$('partial').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({key,graph:historyMaps[key]},null,2)]))
 a.download='map-'+key+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
setInterval(()=>{
 if(expired()&&!pilot.finished)stopRun('比赛时间用完')
 clockPanel()
},250)
