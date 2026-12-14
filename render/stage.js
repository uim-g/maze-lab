async function launch3D(){
 const url=src=>URL.createObjectURL(new Blob([src],{type:'text/javascript'}))
 const lib=url(atob($('threeLib').textContent))
 const T=await import(lib)
 const addon=id=>import(url(atob($(id).textContent).replace("from 'three'","from '"+lib+"'")))
 const {OrbitControls}=await addon('orbitLib'),{RoomEnvironment}=await addon('roomLib')
 const scene3=new T.Scene(),vec=(...a)=>new T.Vector3(...a),group=(parent)=>{let g=new T.Group();parent.add(g);return g}
 const canvas=$('world'),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08
 scene3.background=new T.Color(0x111d2a)
 const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment(renderer)
 scene3.environment=pm.fromScene(room,.04).texture;scene3.environmentIntensity=.52;room.dispose();pm.dispose()
 const camera=new T.PerspectiveCamera(38,1,.8,15000),ortho=new T.OrthographicCamera(-1,1,1,-1,.1,10000)
 const orbit=new OrbitControls(camera,canvas);orbit.minDistance=80;orbit.maxDistance=5000;orbit.maxPolarAngle=1.55
 const root=group(scene3),base=group(root),wire=group(root),markers=group(scene3),track=group(scene3)
 const standard=(color,metalness=.06,roughness=.55)=>new T.MeshStandardMaterial({color,roughness,metalness})
 function mesh(parent,geo,mat,xyz=[0,0,0],cast=false){
  let m=new T.Mesh(geo,mat);parent.add(m);m.position.set(...xyz);m.castShadow=cast;m.receiveShadow=true;return m
 }
 const box=(parent,dims,mat,xyz)=>mesh(parent,new T.BoxGeometry(...dims),mat,xyz)
 const sun=new T.DirectionalLight(0xfff3dc,2.25);scene3.add(sun,sun.target);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-260,right:260,top:260,bottom:-260,near:10,far:2000})
 sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.25;sun.shadow.bias=-.00015
 scene3.add(new T.HemisphereLight(0xebf6ff,0x6d7991,1))
 const rim=new T.DirectionalLight(0x99cdff,1.4);rim.position.set(-2,2,-3);scene3.add(rim)
 const bytes=Uint8Array.from(atob($('cadBin').textContent),c=>c.charCodeAt(0))
 const buf=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()
 const meta=JSON.parse($('cadMeta').textContent),parts={},materials=meta.materials.map(m=>standard(m.color,m.metal,m.rough))
 for(let [name,sets] of Object.entries(meta.parts)){
  let g=parts[name]=group(base);g.name=name
  for(let t of sets){
   let geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.BufferAttribute(new Float32Array(buf,t.vo,t.vc*3),3))
   geo.setIndex(new T.BufferAttribute(new Uint32Array(buf,t.fo,t.fc*3),1))
   geo.computeVertexNormals();mesh(g,geo,materials[t.m],[0,0,0],true)
  }
 }
 // Flexible harness paths are illustrative. All dimensions in mm.
 function cable(points,color,r){
  const curve=new T.CatmullRomCurve3(points.map(p=>vec(...p)))
  mesh(wire,new T.TubeGeometry(curve,30,r,7,false),standard(color,0,.48),[0,0,0],true)
 }
 for(let side of [-1,1])for(let i=0;i<4;i++){
  let x=side*(14+i*2.3)
  cable([[x,30,11],[x,32,38],[x*1.5,47,43],[x*1.6,73,35],[side*(25+i*1.6),68,19]],[0x24272c,0xb5362d,0xd6a241,0x254666][i],.92)
 }
 for(let i=0;i<10;i++){
  let x=-15+i*2.54
  cable([[x,62,-24],[x,77,-33],[x+3,79,-48],[x+5,65,-66]],i===0?0xb23226:0x353b43,1.04)
 }
 for(let i=0;i<2;i++)cable([[-36,37+3*i,-38],[-54,39+3*i,-37],[-54,61+3*i,-24],[-33,64+3*i,-15]],i?0xb32820:0x1d2429,1.38)
 const led=[],spots=[]
 for(let i=0;i<8;i++){
  led.push(mesh(parts['YB-MUX04-2.0 infrared sensor'],new T.SphereGeometry(1.35,12,8),new T.MeshBasicMaterial(),[(i-3.5)*11.1,21,-87]))
  let disc=mesh(markers,new T.CircleGeometry(1,32),new T.MeshBasicMaterial({transparent:true,opacity:.9,depthTest:false}))
  disc.rotation.x=-Math.PI/2;disc.renderOrder=12;spots.push(disc)
 }
 const plane=box(track,[2000,14,2000],standard(0xf3f6f9,0,.82),[700,-7,-900])
 box(track,[2016,15,2016],standard(0x35465b),[700,-15,-900])
 const ink=new T.MeshBasicMaterial({color:0x151b22}),lines=group(track)
 const matShadow=(()=>{let cv=document.createElement('canvas');cv.width=cv.height=128;let c=cv.getContext('2d'),gr=c.createRadialGradient(64,64,6,64,64,64);gr.addColorStop(0,'#0009');gr.addColorStop(1,'#0000');c.fillStyle=gr;c.fillRect(0,0,128,128);return new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false})})()
 const shadow=mesh(root,new T.PlaneGeometry(220,270),matShadow,[0,.45,-44]);shadow.rotation.x=-Math.PI/2
 const trailGeo=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(61000*3),3)
 trailGeo.setAttribute('position',positions)
 const path=new T.Line(trailGeo,new T.LineBasicMaterial({color:0x00b894}));path.frustumCulled=false;track.add(path)
 let lastFloor=null,n=0,mode=7,dirty=true
 const names=['自由','正交俯视','跟随','车头','传感器','全场','特写','爆炸图']
 const lift=[0,0,0,128,24,24,10,-40,-6,165,168,207,203,69,89]
 const V=(x,y,z)=>vec(x,y,z).applyAxisAngle(vec(0,1,0),body.yaw).add(root.position)
 function choose(i){
  mode=i;dirty=true
  $('cams').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('active',j+1===i))
  orbit.enabled=[1,7,8].includes(i)
  orbit.enablePan=i===1
  camera.up.set(0,1,0)
  if(orbit.enabled){
   let center=i===1?vec(700,0,-900):V(0,i===8?125:39,-48)
   camera.position.copy(center).add(i===1?vec(850,1750,1770):i===8?vec(405,250,375):vec(191,158,219))
   orbit.target.copy(center);orbit.update()
  }
  render()
 }
 names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=(i+1)+' '+name;b.onclick=()=>choose(i+1);$('cams').append(b)})
 window.addEventListener('keydown',e=>{if(!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&/^[1-8]$/.test(e.key))choose(+e.key)})
 orbit.addEventListener('change',()=>dirty=true)
 function render(){
  let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
  let aspect=w/h,high=$('quality').checked
  renderer.shadowMap.enabled=high
  if(renderer.getPixelRatio()!==(high?Math.min(devicePixelRatio,2):1))renderer.setPixelRatio(high?Math.min(devicePixelRatio,2):1)
  if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
  camera.aspect=aspect;camera.updateProjectionMatrix()
  if(lastFloor!==floor){
   for(let m of lines.children)m.geometry.dispose()
   lines.clear();lastFloor=floor;n=0
   for(let [x,y,u,v] of floor)box(lines,[(v-y)*1000,.25,(u-x)*1000],ink,[-500*(v+y),.13,-500*(u+x)])
  }
  for(;n<trail.length;n++)positions.setXYZ(n,-1000*trail[n][1],1,-1000*trail[n][0])
  positions.needsUpdate=true;trailGeo.setDrawRange(0,n);path.visible=$('showTrack').checked
  root.position.set(-body.y*1000,0,-body.x*1000);root.rotation.y=body.yaw
  sun.target.position.copy(root.position);sun.position.copy(root.position).add(vec(-255,535,340))
  const exp=mode===8
  track.visible=!exp;wire.visible=mode!==5&&!exp&&$('cables').checked;shadow.visible=!exp;markers.visible=!exp&&$('spots').checked
  Object.values(parts).forEach((g,i)=>{
   g.position.y=(i<2?32.5:0)+(exp?lift[i]:0)
   g.position.x=exp&&i<2?(i?76:-76):0
   if(i<2){
    g.rotation.x=-body.angle[i]
    g.scale.y=g.scale.z=p.radius/.0325
    g.position.y=p.radius*1000
    g.position.x+=(i?1:-1)*(p.track*500-64.5)
   }
   g.visible=mode!==5||i===8
  })
  for(let i=0;i<8;i++){
   let z=eye.channels[i];led[i].position.set((i-3.5)*p.pitch*1000,21,-p.offset*1000-2);led[i].material.color.set(eye.bits[i]?0x39ff86:0x234034)
   spots[i].position.set(-1000*z.y,1.2,-1000*z.x);spots[i].scale.setScalar(eye.radius*1000)
   spots[i].material.color.set(eye.bits[i]?0x00efaf:0xf19733)
  }
  if(mode===7||exp){
   let center=V(0,exp?125:39,-48)
   camera.position.add(center.clone().sub(orbit.target));orbit.target.copy(center);orbit.update()
  }
  if(mode===2){
   let half=1080/Math.min(1,aspect)
   Object.assign(ortho,{left:-half*aspect,right:half*aspect,top:half,bottom:-half})
   ortho.position.set(700,2700,-900);ortho.up.set(0,0,-1);ortho.lookAt(700,0,-900);ortho.updateProjectionMatrix()
  }
  if(mode===3){camera.position.copy(V(0,235,320));camera.lookAt(V(0,12,-106))}
  if(mode===4){camera.position.copy(V(0,80,-135));camera.lookAt(V(0,0,-460))}
  if(mode===5){camera.position.copy(V(0,53,6));camera.lookAt(V(0,9,-85))}
  if(mode===6){camera.position.set(700,2830,1130);camera.lookAt(700,0,-790)}
  renderer.render(scene3,mode===2?ortho:camera)
  $('toggle3').textContent=run?'暂停':'运行';$('hud').textContent=(body.tick/1000).toFixed(2)+' s   /   '+pilot.state+'   /   '+(body.v*1000).toFixed(0)+' mm/s'
  dirty=false
 }
 new ResizeObserver(()=>{dirty=true}).observe(canvas)
 for(let id of ['quality','spots','showTrack','cables'])$(id).onchange=()=>dirty=true
 $('toggle3').onclick=()=>$('play').click()
 $('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('stage').requestFullscreen()
 window.paint3=()=>dirty=true
 function tick(){if(dirty)render();requestAnimationFrame(tick)}
 choose(7);tick();$('loading').hidden=true
}
launch3D().catch(e=>{$('loading').textContent='3D 加载失败 · '+e.message;console.error(e)})
