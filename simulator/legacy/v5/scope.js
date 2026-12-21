const groups={
 '轮速 RPM':{'L target':a=>a[49]*60/.20420352,'L actual':a=>a[9],'R target':a=>a[54]*60/.20420352,'R actual':a=>a[10]},
 '红外 IR':Object.fromEntries(Array.from({length:8},(_,i)=>['D'+(i+1),a=>a[17+i]])),
 '循迹 PID':{Error:a=>a[55],P:a=>a[59],I:a=>a[60],D:a=>a[61],Sum:a=>a[59]+a[60]+a[61]},
 '驱动 PWM %':{L:a=>a[1],R:a=>a[2]},
 '编码器 ENC':{L:a=>a[41],R:a=>a[42],'ΔL':(a,b)=>a[41]-b[41],'ΔR':(a,b)=>a[42]-b[42]},
 '姿态 IMU':{'Gyro °/s':a=>a[43],'Fused °':a=>a[65]*180/PI,'True °':a=>(a[6]-book.samples[0][6])*180/PI},
 '电源 Power':{V:a=>a[15],A:a=>a[16],W:a=>a[15]*a[16]},
 '定位 Position mm':{X:a=>a[4]*1000,Y:a=>a[5]*1000,'Od X':a=>a[86]*1000,'Od Y':a=>a[87]*1000,Error:a=>a[88]}
}
const colors=['#68e8ce','#ffbd74','#8faaff','#ff848a','#d9a2ff','#a5d977','#79d9ff','#ff92c8']
let hover=null,muted=new Set(),plotStart=0,plotEnd=0
for(const k in groups)$('group').add(new Option(k,k))
$('group').onchange=()=>{muted.clear();scopeDraw()}
$('span').onchange=()=>scopeDraw()
function scopeDraw(){
 const el=$('scope'),g=el.getContext('2d'),data=book.samples,channels=Object.entries(groups[$('group').value])
 if(!data.length)return
 const size=+$('span').value/10,ir=channels.length===8
 plotEnd=Math.min(data.length-1,Math.floor(body.tick/10));plotStart=Math.max(0,plotEnd-size)
 const cursor=hover===null?plotEnd:Math.round(plotStart+(plotEnd-plotStart)*hover)
 const get=(f,i)=>f(data[i],data[Math.max(i-1,0)])
 let min=0,max=.001
 for(let [k,f] of channels)if(!muted.has(k))for(let i=plotStart;i<=plotEnd;i++){let v=get(f,i);min=Math.min(min,v);max=Math.max(max,v)}
 const x=i=>86+1092*(i-plotStart)/Math.max(1,plotEnd-plotStart),y=v=>262-232*(v-min)/(max-min)
 g.fillStyle='#0c151f';g.fillRect(0,0,1200,320);g.font='18px monospace'
 for(let j=0;j<=4;j++){
  g.fillStyle='#273a48';g.fillRect(86,30+j*58,1092,1);g.fillRect(86+j*273,30,1,232)
  g.fillStyle='#98adc0';if(!ir)g.fillText((max-j*(max-min)/4).toFixed(2),2,36+j*58,79)
  g.fillText(((plotStart+j*(plotEnd-plotStart)/4)/100).toFixed(2)+'s',58+j*266,299)
 }
 const legend=$('legend')
 if(legend.dataset.g!==$('group').value){
  legend.dataset.g=$('group').value;legend.replaceChildren()
  channels.forEach(([k],j)=>{const btn=document.createElement('button');btn.style.color=colors[j];btn.onclick=()=>{if(muted.has(k))muted.delete(k);else muted.add(k);scopeDraw()};legend.append(btn)})
 }
 channels.forEach(([k,f],j)=>{
  let b=legend.children[j];b.textContent=k+' '+get(f,cursor).toFixed(ir?0:3);b.style.opacity=muted.has(k)?.4:1
  if(muted.has(k))return
  g.strokeStyle=g.fillStyle=colors[j];g.lineWidth=2.5;g.beginPath()
  if(ir)g.fillText(k,18,45+j*30)
  for(let i=plotStart;i<=plotEnd;i++){
   if(ir&&i>plotStart)g.lineTo(x(i),49+j*30-19*get(f,i-1))
   g.lineTo(x(i),ir?49+j*30-19*get(f,i):y(get(f,i)))
  }
  g.stroke()
 })
 g.fillStyle='#f6f9ff';g.fillRect(x(cursor),22,1.5,246);g.fillText((cursor/100).toFixed(2)+' s',Math.min(x(cursor)+6,1100),20)
}
$('scope').onpointermove=e=>{hover=clamp((e.offsetX/$('scope').clientWidth*1200-86)/1092,0,1);scopeDraw()}
$('scope').onpointerleave=()=>{hover=null;scopeDraw()}
$('scope').onclick=e=>{if(!competitive()){let ratio=clamp((e.offsetX/$('scope').clientWidth*1200-86)/1092,0,1);seek(Math.round(plotStart+(plotEnd-plotStart)*ratio)*10)}}
