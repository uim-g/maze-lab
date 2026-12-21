const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let h=read('legacy/bench.html').replaceAll('01　 /　开环测试　·　无自动循迹','02　 /　C++ · WebAssembly').replace('Lab · 01','Lab · 02').replace('底盘与红外测试台','闭环控制测试台').replace('value="line"','selected value="line"')
function splice(a,b,content){let i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw Error(a);h=h.slice(0,i)+content+h.slice(j)}
splice('<aside>','<hr><h3>物理',`<aside><h3>控制器　·　200 Hz</h3>
<select id="action"><option value="0">八路循迹</option><option value="90">独立左转 90°</option><option value="-90">独立右转 90°</option><option value="180">独立掉头 180°</option></select>
<p id="status"></p><div id="feedback"></div><hr><h3>控制器输入</h3>
<nav><label><input type="checkbox" checked id="irOn">红外</label><label><input type="checkbox" checked id="enc">编码器</label><label><input type="checkbox" checked id="imu">陀螺仪</label></nav>
<p>取消勾选后对应输入置零。下方光斑与八路读数仍显示探头观测。</p>`)
splice('<p>建议先','</main>',`<p>试试横移 30 mm 后运行。连续 40 ms 全白会锁定制动，复位可解锁。转向测试只跟踪角度，不执行路口决策。复位清空记录。</p>`)
h=h.replace('</section>',`<hr><h3>闭环参数　·　实时生效</h3><div id="tune" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:6px 20px"></div><button id="standard">恢复控制参数</button></section>`)
h=h.replace('/*PLANT*/',()=>read('physics/plant.js')+'\n'+read('firmware/bridge.js')+`
const bytes=Uint8Array.from(atob('${fs.readFileSync('firmware/control.wasm').toString('base64')}'),v=>v.charCodeAt(0))
let cpu,s,c={}
const knobs={speed:['目标 m/s',.25,.05,.65,.01],kp:['循迹 Kp',.042,0,.12,.001],ki:['循迹 Ki',.002,0,.04,.001],kd:['循迹 Kd',.0018,0,.006,.0001],wp:['轮速 Kp',.75,0,3,.05],wi:['轮速 Ki',5,0,15,.1],biasGyro:['零偏 °/s',.35,-10,10,.05]}
function controls(){
 const box=document.getElementById('tune');box.innerHTML=''
 for(const [k,[title,v,min,max,step]] of Object.entries(knobs)){
  const label=document.createElement('label'),slider=document.createElement('input'),o=document.createElement('output')
  Object.assign(slider,{type:'range',min,max,step,value:v})
  slider.oninput=()=>{c[k]=+slider.value;o.value=' '+slider.value}
  slider.oninput();label.append(title,o,slider);box.append(label)
 }
}
controls()
document.getElementById('standard').onclick=controls
function inputs(){
 c.turn=+$('action').value*Math.PI/180;c.ir=$('irOn').checked;c.enc=$('enc').checked;c.imu=$('imu').checked
}
`)
h=h.replace('trail=[];rows=[]','cpu=new Controller(bytes);s=cpu.state;inputs();trail=[];rows=[]')
.replace(' eye.sample(body,floor)',' if(!body.tick)eye.sample(body,floor)')
.replace("$('l').value,$('r').value,+brake","100*s[3],100*s[8],s[18]")
.replace('...eye.channels.map(z=>z.signal)','...eye.channels.map(z=>z.signal),...cpu.count,cpu.rate,cpu.yaw,...s,...Object.values(c).map(Number)')
.replace("body.step($('l').value/100,$('r').value/100,brake)",`body.step(s[3],s[8],s[18]);cpu.sense(body,c)
  if(body.tick%2===0)eye.sample(body,floor)
  if(body.tick%5===0)cpu.update(eye.bits,body.V,c)`)
.replace('function advance(n){','function advance(n){inputs();')
splice("$('lo').value","$('play').onclick",`
 $('pos').value=$('shift').value+' mm'
 $('status').textContent=s[25]===1?'已制动 · 编码器无脉冲':s[25]===2?'已制动 · 航向反馈冲突':s[18]?(c.turn?'已制动 · 到达转向阈值':'已制动 · 丢线'):(run?'运行中':'已暂停')
 const pair=(a,b,m=1)=>[a,b].map(v=>(v*m).toFixed(1)).join(' / ')
 $('feedback').innerHTML=Object.entries({'目标 RPM':pair(s[4],s[9],60/.20420352),'反馈 RPM':pair(s[1],s[6],60/.20420352),'PWM %':pair(s[3],s[8],100),'编码器':cpu.count.join(' / '),'角速度 °/s':cpu.rate.toFixed(2),'融合航向 °':(s[20]*180/PI).toFixed(2),'循迹误差':s[10].toFixed(2),'P · I · D':[14,15,16].map(i=>s[i].toFixed(3)).join(' ')}).map(([k,v])=>'<div class="row" style="margin:8px 0"><label>'+k+'</label><code>'+v+'</code></div>').join('')
}
$('action').onchange=reset
`)
splice("$('l').oninput","$('save').onclick",'')
h=h.replace(".join(',')\n let link",`.join(',')+',countL,countR,gz_deg_s,gyro_rad,prevL,speedL,intL,pwmL,targetL,prevR,speedR,intR,pwmR,targetR,error,last,deriv,integral,P,I,D,lostTicks,braking,base,fused_rad,enc_rad,done,staleL,staleR,fault,'+Object.keys(c).join(',')
 let link`).replace('phase1-','phase2-')
fs.writeFileSync('Phase2.html',h)
