import viewer as vw,json,re,subprocess,base64
from pathlib import Path
meta,raw=vw.extract_assembly_payload(vw.ASM_PATH)
jsdir=Path('/private/tmp/v14node')
labels={'OLED indicative':'OLED 位置示意','20mm retention strap':'20 mm 防脱绑带','Cable routes':'线束走向示意'}
for p in meta['parts']:
 if p['id'] in labels:p['label']=labels[p['id']]
 if p['id']=='OLED indicative':p['explode']=[0,108,-14]
 if p['id']=='Cable routes':p['explode']=[0,82,0]
s=re.sub(r'<script type="importmap">.*?</script>','',vw.HTML_TEMPLATE,flags=re.S)
js=s.split('<script type="module">')[1].split('</script>')[0]
(jsdir/'main.js').write_text(js)
subprocess.run([str(next(jsdir.glob('node_modules/@esbuild/*/bin/esbuild'))),'main.js','--bundle','--format=iife','--minify','--outfile=app.js'],cwd=jsdir,check=True)
s=s.replace(js,(jsdir/'app.js').read_text()).replace('__NT__',f"{meta['totalTris']:,}").replace('__NC__',str(len(meta['materials']))).replace('__META_JSON__',json.dumps(meta,ensure_ascii=False)).replace('__BIN_B64__',base64.b64encode(raw).decode())
vw.HTML_PATH.write_text(s+'\n<!--'+(jsdir/'node_modules/three/LICENSE').read_text()+'-->')
print(meta['totalTris'],len(meta['materials']),len(meta['parts']))
