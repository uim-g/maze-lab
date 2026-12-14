const fs=require('fs'),vm=require('vm'),assert=require('assert')
const page=fs.readFileSync('Phase2.html','utf8'),elements={}
for(const [,id] of page.matchAll(/id="(\w+)"/g))elements[id]={}
const g=new Proxy({},{get:()=>()=>{}})
elements.view.getContext=()=>g
Object.assign(elements.scene,{value:'line'})
elements.action.value=0;elements.tune.append=()=>{};elements.enc.checked=elements.imu.checked=elements.irOn.checked=true;elements.shift.value=0
let blob
const ctx={atob,document:{getElementById:id=>elements[id],createElement:()=>({click(){},append(){}})},Blob,URL:{createObjectURL:b=>{blob=b}},setTimeout(){},requestAnimationFrame(){}}
vm.runInNewContext(page.split('<script>')[1].split('</script>')[0],ctx)
for(let i=0;i<180;i++)elements.one.onclick()
elements.save.onclick()
blob.text().then(csv=>{
const lines=csv.split('\n');assert.equal(lines.length,902);assert(lines.every(r=>r.split(',').length===82));console.log('CSV',lines.length,lines.at(-1))
})
