const sim=require('./nav43.cjs'),assert=require('assert')
const data=require('fs').readFileSync('tests/compare43.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(',')).filter(r=>r[0]==='random'&&r[2]==='adaptive')
console.log('seed,explore_s,cells_race_s,estimated_time_race_s,optimal_cells,chosen_cells')
for(const r of data){
 const opt={strategy:'adaptive',stop:'first',metric:'time',seed:+r[1],budgetMs:480000}
 const p=sim('random',null,opt);assert(p.success&&p.time/1000===+r[4])
 const race=sim('random',p.graph,{...opt,metric:'cells'});assert(race.success)
 console.log([r[1],r[4],race.time/1000,r[8],r[9],p.graph.paths('0,0',0,'cells').best.cost].join(','))
}
