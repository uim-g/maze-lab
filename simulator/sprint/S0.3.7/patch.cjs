module.exports=h=>require('../S0.3.6/patch.cjs')(h).replaceAll('if(change>.24||',`if((this.state==='循迹'&&change>.12&&Math.min(Math.abs(s[1]),Math.abs(s[6]))<.06&&(s[6]-s[1])*cpu.rate<0&&this.time<this.slowUntil&&Math.abs(cpu.rate)<60&&count>0&&count<=3&&this.route.length&&this.route[0]!==this.dir&&this.graph.nodes[this.k]?.[this.dir]?.n*.2-(dist-this.anchor)<.17&&this.graph.nodes[this.k][this.dir].n*.2-(dist-this.anchor)>.08)||change>.24||`)
.replaceAll("if(goal)return this.end(g.goals",`if(goal&&this.route.length&&this.route.length<=2&&this.route.every(turn=>turn===d)){
    const inside=k=>{const [x,y]=k.split(',').map(Number);return Math.abs(x-4)<=1&&Math.abs(Math.abs(y)-4)<=1}
    let tip=q,valid=inside(q)
    for(const turn of this.route){
     const edge=g.nodes[tip]?.[turn]
     if(!edge||edge.n!==1||edge.to!==move(tip,d,1)||!inside(edge.to)||[mod(d+1),mod(d+3)].some(side=>g.nodes[tip][side])){valid=false;break}
     tip=edge.to
    }
    if(valid&&g.goals.includes(tip)){this.event('终点块入口确认');return this.end('竞速到达',true)}
   }
   if(goal)return this.end(g.goals`)
.replace('const words=',"Object.assign(dictionary,{'终点块入口确认':'Finish entry verified'});const words=")
