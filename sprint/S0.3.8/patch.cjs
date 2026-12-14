module.exports=h=>{
 h=require('../S0.3.7/patch.cjs')(h)
 function edit(a,b){if(!h.includes(a))throw Error(a);h=h.replaceAll(a,b)}
 edit('const defaults={mass:', 'const defaults={diam38:0,tilt38:0,cal38:0,mass:')
 edit('const A=r*r/J+1/m+b*b/I,B=', 'const delta=(p.diam38||0)/4000,rad=[r+delta,r-delta],A=rad.map(x=>x*x/J+1/m+b*b/I),B=')
 for(let i of [0,1])edit('r*this.omega['+i+']','rad['+i+']*this.omega['+i+']')
 edit('B*h[1-i])/A','B*h[1-i])/A[i]')
 edit('this.omega[i]-=r*h[i]', 'this.omega[i]-=rad[i]*h[i]')
 edit('body.f.tilt)', '(body.f.tilt+(p.tilt38||0)*Math.PI/180))')
 edit('cpu.sense(body,c)','cpu.sense(body,c);pilot.trim38=(body.p.cal38||0)/130')
 edit('[L,R]=cpu.count,dist=', '[L,R]=this.trim38?cpu.count.map((x,i)=>Math.round(x*(1+(i?-1:1)*this.trim38))):cpu.count,dist=')
 edit('if(this.fullAt===null){this.fullAt=dist;', 'if(this.fullAt===null){if(!this.white&&travel<=.025)this.black=true;this.fullAt=dist;')
 if(h.includes('<main>')){
 edit('const [l,r]=cpu.count,dl=', 'const [l,r]=pilot.trim38?cpu.count.map((x,i)=>Math.round(x*(1+(i?-1:1)*pilot.trim38))):cpu.count,dl=')
 edit('body.omega[i]*p.radius','body.omega[i]*(p.radius+(i?-1:1)*p.diam38/4000)')
 edit('g.scale.y=g.scale.z=p.radius/.0325','const wheel38=p.radius+(i?-1:1)*p.diam38/4000;g.scale.y=g.scale.z=wheel38/.0325')
 edit('g.position.y=p.radius*1000','g.position.y=wheel38*1000')
 edit('led[i].position.set((i-3.5)*p.pitch*1000,21,-p.offset*1000-2)', 'const theta38=p.tilt38*Math.PI/180+body.f.tilt,side38=(i-3.5)*p.pitch*1000;led[i].position.set(side38*Math.cos(theta38)-body.f.offset*1000,21,-p.offset*1000-2-side38*Math.sin(theta38))')
 edit('<form id="form">','<p>轮径差为左减右，标定值独立输入，零表示不补偿。</p><form id="form">')
 edit('const words=',"Object.assign(dictionary,{'轮径差为左减右，标定值独立输入，零表示不补偿。':'Enter left minus right diameter. Calibration is independent. Zero disables compensation.'});const words=")
 edit('const fields={', "const fields={diam38:['左减右轮径差 mm',-6,6],tilt38:['探头安装角 °',-15,15],cal38:['轮径差标定 mm',-6,6],")
 edit('const words=',"Object.assign(dictionary,{'左减右轮径差':'Diameter L − R','探头安装角':'Sensor mount angle','轮径差标定':'Calibrated L − R'});const words=")
 edit("+(p.stress||'standard')","+(p.stress||'standard')+((p.diam38||p.tilt38||p.cal38)?'-mech-'+[p.diam38,p.tilt38,p.cal38].join('_'):'')")
 }
 return h
}
