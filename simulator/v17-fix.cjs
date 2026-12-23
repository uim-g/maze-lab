// V17 stability & replay fixes ported from S1.1-Appearance/fix.cjs (plus Orbit Z-fighting fix).
// Does NOT alter V17 CAD geometry, 79.95 mm IR offset, or sprint/speed curves.
module.exports = h => {
  function edit(a, b, n) {
    const count = h.split(a).length - 1
    if (!count || (n && count !== n)) {
      throw Error(`v17-fix: expected ${n || '>=1'} match(es) for ${JSON.stringify(a.slice(0, 60))}, got ${count}`)
    }
    h = h.replaceAll(a, () => b)
  }

  // ALG-001: Clamp rounded cells before checking START ('0,0') so zero-cell return never triggers a false goal.
  // Applied identically to both main-thread Pilot and batch-worker Pilot.
  edit(
    "const cells=Math.round((this.center-this.anchor)/.2)\n    this.goal=move(this.k,this.dir,cells)!=='0,0'\n    if(this.goal&&!this.racing){\n     const n=Math.max(1,cells)",
    "const cells=Math.round((this.center-this.anchor)/.2),n=Math.max(1,cells)\n    this.goal=move(this.k,this.dir,n)!=='0,0'\n    if(this.goal&&!this.racing){",
    2
  )

  // ALG-002: Guard unverified graph node/edge lookup during racing to prevent TypeError.
  edit(
    'this.graph.nodes[this.k][this.dir].n',
    'this.graph.nodes[this.k]?.[this.dir]?.n',
    2
  )

  // SIM-005: Replay stop ordering, preview/loadingRecording guards, rate fallback, updated error wording.
  edit("let stop=rec.stops.find(z=>z.at===body.tick)", "const stop=stops.find(z=>z.at>=body.tick)", 1)
  edit("if(stop){stopRun(stop.reason);break}", "if(stop?.at===body.tick){stopRun(stop.reason);break}", 1)
  edit("rec.stops[0]?.at", "stop?.at", 1)
  edit("  let i=0\n  $('load5')", "  const stops=rec.stops.slice().sort((a,b)=>a.at-b.at)\n  let i=0\n  $('load5')", 1)
  edit("let book,parentBook,preview=false", "let loadingRecording=false,book,parentBook,preview=false", 1)
  edit("$('load5').disabled=true", "loadingRecording=true;$('load5').disabled=true", 1)
  edit("finally{$('load5').disabled=false}", "finally{loadingRecording=false;$('load5').disabled=preview}", 1)
  edit("if(competitive())return alert('请先切换到工程模式')", "if(preview||loadingRecording)return; if(competitive())return alert('请先切换到工程模式')", 1)
  edit("$('one').onclick=()=>{", "$('one').onclick=()=>{if(preview)return;", 1)
  edit("parseFloat($('rate').value)", "(parseFloat($('rate').value)||1)", 2)
  edit("disabled=!box.options.length||!!worker6", "disabled=preview||!box.options.length||!!worker6", 1)
  edit("worker6=null;$('go6').disabled=false", "worker6=null;$('go6').disabled=preview", 1)
  edit("无法加载，请使用 Phase 5 的记录或 config.json", "无法加载，请使用 Maze Lab V17 或兼容的历史记录 / config.json", 1)

  // WEB-001: Eliminate Orbit-view Z-fighting on overlapping black tape & goal/start patches
  // without modifying map coordinates or optical sensor sampling.
  edit(
    "const ink=new T.MeshBasicMaterial({color:0x151b22}),lines=group(track)",
    "const ink=new T.MeshBasicMaterial({color:0x151b22,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),lines=group(track)",
    1
  )
  edit(
    "box(lines,[(v-y)*1000,.25,(u-x)*1000],ink,[-500*(v+y),.13,-500*(u+x)])",
    "box(lines,[(v-y)*1000,.25,(u-x)*1000],ink,[-500*(v+y),.13+(u-x>.05&&v-y>.05?.04:(v-y>u-x?.01:0)),-500*(u+x)])",
    1
  )

  return h
}
