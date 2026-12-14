const fs=require('fs')
module.exports=(h,probe,trim,radius)=>{
 const old=fs.readFileSync('navigation/drive.wasm').toString('base64')
 function change(a,b){if(!h.includes(a))throw Error(a.slice(0,50));h=h.replaceAll(a,b)}
 change(old,fs.readFileSync(__dirname+'/drive.wasm').toString('base64'))
 change('mode=2;speed=.050;trim=this.sign*.080','mode=3;speed='+trim*radius/64.5+';trim=this.sign*'+trim)
 change('this.fly=through','this.sideTicks=this.sideMax=0;this.fly=through')
 change('let travel=dist-this.start',`let travel=dist-this.start
   const side=this.racing&&this.route.length?mod(this.route[0]-this.dir):0
   const seen=count>=4&&(side===1?mask&3:side===3?mask&192:0)
   this.sideTicks=seen?this.sideTicks+1:0
   this.sideMax=Math.max(this.sideMax,this.sideTicks)`)
 change('!this.black&&travel>=.05','!this.black&&travel>=(this.sideMax>=2&&Math.abs(remaining+travel-.095)<.038?'+probe/1000+':.05)')
 return h
}
