const shelf=document.createElement('div')
shelf.className='shelf'
const help=$('fitPanel').previousElementSibling
strip.after(shelf)
shelf.append($('stressBar'),help,$('fitPanel'),$('entry35'))
const sensors=document.createElement('div')
sensors.className='sensors'
$('stage').after(sensors)
sensors.append($('ir').previousElementSibling,$('ir'))
const title=q('h1 span')
title.textContent='S1.1'
for(const [id,path] of Object.entries({bundle:'M8 6H3v13h14V6h-5 M10 12V1 M6 5l4-4 4 4',collapse:'M2 3h16v14H2z M12 3v14 M14 6h2 M14 9h2',reset:'M3 9a7 7 0 1 1 1 5 M3 4v5h5'})){
 const svg='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="'+path+'" fill="none" stroke="#0065d5" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>')
 $(id).style.setProperty('--symbol','url("'+svg+'")')
}
const appearanceSelect=document.createElement('select')
appearanceSelect.id='appearance'
appearanceSelect.innerHTML='<option value="system">跟随系统</option><option value="light">浅色模式</option><option value="dark">深色模式</option>'
appearanceSelect.value=appearanceMode
$('lang').before(appearanceSelect)
function repaintTheme(){
 themeRoot()
 $('legend').removeAttribute('data-g')
 refresh();scopeDraw();window.paint3?.()
}
appearanceSelect.onchange=()=>{
 appearanceMode=appearanceSelect.value
 try{localStorage.setItem('mazeLabAppearance',appearanceMode)}catch{}
 repaintTheme()
}
nightMedia.addEventListener('change',()=>{if(appearanceMode==='system')repaintTheme()})
function themeLabel(){appearanceSelect.setAttribute('aria-label',document.documentElement.lang==='en'?'Appearance':'外观')}
$('lang').addEventListener('click',themeLabel)
themeLabel()
function localizeLabels(){
 $('corner').setAttribute('aria-label',tr('起点与朝向'))
 $('rate').setAttribute('aria-label',tr('仿真倍速'))
 $('lang').setAttribute('aria-label',tr('切换语言'))
}
$('lang').addEventListener('click',localizeLabels)
localizeLabels()
