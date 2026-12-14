const nightMedia=matchMedia('(prefers-color-scheme: dark)')
let appearanceMode='system'
try{const pref=localStorage.getItem('mazeLabAppearance');if(['light','dark'].includes(pref))appearanceMode=pref}catch{}
function isNight(){return appearanceMode==='dark'||(appearanceMode==='system'&&nightMedia.matches)}
function themeRoot(){document.documentElement.dataset.theme=isNight()?'dark':'light'}
themeRoot()
