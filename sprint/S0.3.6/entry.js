function show35(){
 if(!$('entry35').open)return
 if(!$('yaw35').value||!$('yaw35').checkValidity()){$('result35').textContent='−20° … +20°';$('plot35').replaceChildren();return}
 const t=angleTrial(+$('yaw35').value,+$('width35').value,$('arms35').value,+$('off35').value,+$('vel35').value)
 const gap=t.left!=null&&t.right!=null?Math.abs(t.left-t.right):'—'
 $('result35').textContent='IR1 '+(t.left??'—')+' ms   ·   IR8 '+(t.right??'—')+' ms   ·   Δt '+gap+' ms   ·   识别出口 '+(t.observed||'—')+'   ·   '+(t.ok?'正确驶出':t.arms===t.observed?'未稳定驶出':'出口不匹配')
 let svg='<rect x="40" width="720" height="112" fill="#eef3f7"/>'
 for(let i=0;i<8;i++){
  svg+='<text x="4" y="'+(11+i*14)+'">IR'+(i+1)+'</text>'
  for(const [ms,b] of t.samples)if(b[i]==='1')svg+='<rect x="'+(32+ms*1.6)+'" y="'+i*14+'" width="8" height="13" fill="#165b90"/>'
 }
 for(let i=0;i<=450;i+=50)svg+='<text text-anchor="middle" x="'+(40+i*1.6)+'" y="129">'+i+' ms</text>'
 $('plot35').innerHTML='<g font-size="11" fill="#485d70">'+svg+'</g>'
}
$('entry35').ontoggle=$('entry35').oninput=show35
