{
const q=s=>document.querySelector(s), layout=q('.layout'), bar=q('header nav'), session=q('main>section')
const panel=(label,before)=>{
 const d=document.createElement('details')
 d.innerHTML='<summary>'+label+'</summary>'
 before.before(d);return d
}
const tools=panel('实验工具',layout)
tools.append($('faultPanel'),$('batchPanel'))
const files=document.createElement('nav')
files.append(...['saveRun','load5','save','json','partial'].map($))
tools.prepend(files)
const settings=panel('比赛与计时',tools)
settings.append(session)
const strip=document.createElement('div')
strip.className='strip'
layout.before(strip);strip.append(settings,tools)
strip.prepend($('session'),$('clock'),$('elapsed'))
bar.append($('bundle'),$('collapse'),$('lang'))
const aside=q('aside'),control=q('aside nav')
control.after($('status'))
const more=panel('传感器与车身',q('aside nav:nth-of-type(2)'))
while(more.nextSibling)more.append(more.nextSibling)
aside.append(more)
const tune=panel('调节控制器',$('desk').nextElementSibling)
while(tune.nextSibling)tune.append(tune.nextSibling)
const toolbar=q('.layout section nav')
toolbar.prepend($('scene'))
toolbar.append($('rate'),$('one'),$('reset'),$('play'))
$('lang').click()
}
