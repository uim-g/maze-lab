const {Plant,Optics,floorRects}=require('../physics/plant'),assert=require('node:assert/strict')
function drive(p={},l=.3,r=.3,n=2000,a=new Plant({bias:0,...p}),brake=false){
 for(let i=0;i<n;i++)a.step(l,r,brake)
 return a
}
function check(name,pass,...data){assert.ok(pass,name);console.log('PASS',name,...data)}
let a=drive()
check('straight, x m',a.x>.55&&Math.abs(a.y)<1e-8,a.x)
check('no slip wheel travel',Math.abs(a.angle[0]*a.p.radius-a.x)<1e-7)
check('dead zone',drive({},.1,.1).x===0)
check('reverse',Math.abs(drive({},-.3,-.3).x+a.x)<1e-8)
let b=drive({bias:3})
check('motor mismatch, y mm',b.y>0,b.y*1000)
let spin=drive({},-.3,.3)
check('pivot',Math.abs(spin.x)<1e-7&&spin.yaw>2)
check('low voltage',drive({volts:6.8}).x<a.x)
let ice=drive({staticMu:.08,slideMu:.05},1,1,100)
check('slip',ice.slip.every(Boolean)&&ice.angle[0]*ice.p.radius>ice.x)
let roll=drive({},0,0,200,drive()),stop=drive({},0,0,200,drive(),true)
check('brake vs coast, travel mm',stop.x<roll.x,(stop.x-a.x)*1000,(roll.x-a.x)*1000)
function track(scene,batch){
 let car=new Plant({bias:0}),eye=new Optics(car.p),f=floorRects(car.p,scene),s=[]
 for(let j=0;j<2000;j+=batch)for(let k=0;k<Math.min(batch,2000-j);k++){
  car.step(.3,.3)
  if(!(car.tick%2)){eye.sample(car,f);s.push(eye.bits.join(''))}
 }
 return {s,x:car.x,y:car.y,raw:eye.channels}
}
let cross=track('cross',1),turn=track('turn',16),gap=track('gap',32)
check('cross',cross.s.includes('11111111')&&cross.s.at(-1)==='00011000')
check('gap',gap.s[10]==='00011000'&&gap.s[600]==='00000000'&&gap.s.at(-1)==='00011000')
check('turn: no automatic steering',turn.s.includes('11111000')&&turn.s.at(-1)==='00000000'&&turn.x===cross.x&&turn.y===cross.y)
assert.deepEqual(cross,track('cross',33));check('deterministic batching',true)
let eye=new Optics(a.p),f=floorRects(a.p,'line')
eye.sample(a,f);check('sensor delay',eye.bits.join('')==='00000000');a.tick+=2;eye.sample(a,f)
check('centered',eye.bits.join('')==='00011000')
a.y=.01;eye.sample(a,f);check('partial optical coverage',eye.channels.some(z=>z.coverage>0&&z.coverage<1))
