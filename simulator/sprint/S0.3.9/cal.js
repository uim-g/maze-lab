function learn39(pilot,cpu,c,t,offset){
 if(pilot.racing||pilot.finished)return
 const z=pilot.fit39??={fast:[],slow:[],n:0}
 if(!c.enc||!c.imu){z.n=0;z.result=null;z.fast=[];z.slow=[];return}
 if(t%2)return
 const [l,r]=cpu.count
 if(!z.n){z.l=l;z.r=r;z.sum=0;z.start=cpu.rate;z.n=1;return}
 z.sum+=cpu.rate+offset
 if(++z.n<=100)return
 z.n=0
 const dl=(l-z.l)*.20420352/1040,dr=(r-z.r)*.20420352/1040
 const x=(dl+dr)/.2/.129/130*180/Math.PI,y=(dr-dl)/.2/.129*180/Math.PI-z.sum/100
 if(Math.abs(z.start)>12||Math.abs(cpu.rate)>12||Math.abs(y)>10+6*Math.abs(x))return
 if(Math.abs(x)<.6)z.slow.push([x,y])
 else if(x>1.0)z.fast.push([x,y])
 else return
 for(const a of [z.fast,z.slow])if(a.length>100)a.shift()
 if(z.fast.length<5||z.slow.length<2)return
 const median=a=>{a.sort((x,y)=>x-y);return (a[a.length>>1]+a[(a.length-1)>>1])/2}
 let d=median(z.fast.map(([x,y])=>y/x)),b=0
 for(let i=0;i<4;i++){
  b=median(z.slow.map(([x,y])=>x*d-y))
  d=median(z.fast.map(([x,y])=>(y+b)/x))
 }
 const err=median([...z.fast,...z.slow].map(([x,y])=>Math.abs(x*d-y-b)))
 z.result=err<1&&Math.abs(d)<=6&&Math.abs(b)<=10?{d,b,err}:null
}
