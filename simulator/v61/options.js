const picks61=()=>Array.from($('types61').querySelectorAll('input:checked'),x=>x.value)
function randomPlan(){
 if(!$('enable61').checked)return []
 return [{type:'random',types:picks61(),rate:num6('rate61'),duration:Math.round(num6('dur61')*1000),scale:num6('scale61'),seed:num6('seed61')}]
}
function proposed(){return [...draft6,...randomPlan()]}
function pending(){return JSON.stringify(plan6)!==JSON.stringify(proposed())||num6('angle6')!==angle6}
function configure61(plan){
 let r=plan.find(e=>e.type==='random')
 $('enable61').checked=!!r
 if(r){
  for(const k of $('types61').querySelectorAll('input'))k.checked=r.types.includes(k.value)
  $('rate61').value=r.rate;$('dur61').value=r.duration/1000;$('scale61').value=r.scale;$('seed61').value=r.seed
 }
}
function refresh61(){
 const n=picks61().length,en=$('enable61').checked
 $('pace61').textContent=num6('rate61')>0?'≈ '+(60/num6('rate61')).toFixed(2)+' s / 次':'—'
 const r=plan6.find(e=>e.type==='random')
 $('summary61').textContent=(r?r.types.length+' 项 · '+r.rate+' 次 / 分钟':'关闭')+(draft6.length?' + 定时 '+draft6.length:'')+(pending()?' · 等待应用':'')
 $('plan6').textContent=en&&!n?'请至少勾选一项':pending()?'等待应用':'已应用'
 $('commit6').disabled=en&&!n
}
for(const [type,[name]] of Object.entries(specs6)){
 const label=document.createElement('label'),el=document.createElement('input')
 el.type='checkbox';el.value=type;el.checked=['white','motor','loss','glare'].includes(type)
 el.onchange=()=>{if(el.checked)$('enable61').checked=true;refresh61()}
 label.append(el,' '+name);$('types61').append(label)
}
for(let id of ['enable61','rate61','dur61','scale61','seed61'])$(id).oninput=refresh61
for(let id of ['all61','none61'])$(id).onclick=()=>{
 for(const el of $('types61').querySelectorAll('input'))el.checked=id==='all61'
 $('enable61').checked=id==='all61';refresh61()
}
$('shuffle61').onclick=()=>{$('seed61').value=crypto.getRandomValues(new Uint32Array(1))[0];refresh61()}
refresh61()
