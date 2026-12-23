// V17 stability & regression test suite (keeps original tests/v17.cjs intact).
const fs = require('fs')
const assert = require('node:assert/strict')
const path = require('path')

const htmlPath = process.argv[2] || path.join(__dirname, '..', 'MazeSimulator-V17.html')
const runRandom = process.argv.includes('--random')
const html = fs.readFileSync(htmlPath, 'utf8')

// 1. Both Pilot copies exist and are byte-identical
const copies = [...html.matchAll(/class Pilot\{[\s\S]*?mode===1\?this\.yawDiff/g)].map(m => m[0])
assert.equal(copies.length, 2, 'Expected 2 Pilot copies (main thread + batch worker)')
assert.equal(copies[0], copies[1], 'Main-thread Pilot and batch-worker Pilot drifted!')

// 2. ALG-001 & ALG-002 on BOTH Pilot copies
const moveFn = html.match(/function move\(k,d,n\).*/)[0]
for (let idx = 0; idx < copies.length; idx++) {
  const s = copies[idx]
  // ALG-001: zero-cell return to START
  const code = s.split('dist-this.fullAt>=.06){')[1].split('}else if(!this.black')[0]
  const probe = new Function(moveFn + '\n' + code)
  const fake = {
    k: '1,0', dir: 2, anchor: 0.08, fullAt: 0, black: true, racing: false,
    graph: { goals: [], record() { throw Error('Must not record false goal on START return') } },
    enter() {}, clear() {}, event(msg) { this.msg = msg }
  }
  probe.call(fake)
  assert.equal(fake.goal, false, `Pilot[${idx}] ALG-001 failed: expected goal=false`)
  assert.equal(fake.msg, '返回起点', `Pilot[${idx}] ALG-001 failed: expected 返回起点`)

  // True goal detection (2 cells north from '0,0')
  const fakeGoal = {
    k: '0,0', dir: 0, anchor: 0, fullAt: 0.32, black: true, racing: false, recorded: null,
    graph: { goals: [], record(k, d, n, exits, g) { this.recorded = { k, d, n, g } } },
    enter() {}, clear() {}, event(msg) { this.msg = msg }
  }
  probe.call(fakeGoal)
  assert.equal(fakeGoal.goal, true, `Pilot[${idx}] true goal check failed`)
  assert.equal(fakeGoal.graph.recorded.n, 2, `Pilot[${idx}] true goal cell count mismatch`)

  // ALG-002: missing node/edge must NOT throw
  assert(!s.includes('this.graph.nodes[this.k][this.dir].n'), `Pilot[${idx}] unguarded graph access remains`)
  const guardFn = new Function('return (this.racing&&!this.patch&&Math.abs(this.center-this.anchor-.2*this.graph.nodes[this.k]?.[this.dir]?.n)<.038)')
  const out = guardFn.call({ k: '1,0', dir: 0, anchor: 0, center: 0.2, racing: true, patch: false, graph: { nodes: {} } })
  assert.equal(out, false, `Pilot[${idx}] ALG-002 guarded access should evaluate false`)
}
console.log('PASS: Pilot parity, ALG-001 (START return + true goal), ALG-002 (missing graph edge)')

// 3. SIM-005 / WEB-001 / UI invariants
assert(!html.includes('rec.stops[0]'), 'SIM-005: rec.stops[0] must be removed')
assert(!html.includes('无法加载，请使用 Phase 5'), 'SIM-005: stale Phase 5 alert remains')
assert(html.includes('loadingRecording=false'), 'SIM-005: loadingRecording guard missing')
assert(html.includes('polygonOffset:true'), 'WEB-001: polygonOffset missing on ink material')
assert(html.includes('function translateAttrs('), 'i18n: translateAttrs missing')
assert(html.includes('class="ml-nav"'), 'UI: ml-nav missing')
assert(html.includes('rel="icon" type="image/png"'), 'UI: embedded favicon missing')
console.log('PASS: SIM-005, WEB-001, attribute i18n, navigation & favicon invariants')

// 4. Fixed 4 maze regression
const core = html.split('id="worker6">')[1].split('onmessage=')[0]
const { runCase, createCase, defaults } = new Function(core + ';return {runCase,createCase,defaults}')()
const { job } = require('./tuning6.json')

const fixed = {}
for (const scene of ['lab', 'ppt', 'rulebook', 'level2']) {
  const o = createCase({ ...job, p: defaults, scene, perturb: false }, 1)
  const m = runCase(o)
  const r = m.ok ? runCase(o, m.graph) : { ok: false, status: 'skip', time: 0, edge: 0, slip: 0 }
  fixed[scene] = { mapOk: m.ok, mapTime: m.time, raceOk: r.ok, raceTime: r.time, nodes: Object.keys(m.graph?.nodes || {}).length, goals: (m.graph?.goals || []).length, edge: r.edge, slip: r.slip }
  console.log(`FIXED ${scene}: map=${m.ok}(${m.time}s) race=${r.ok}(${r.time}s) nodes=${fixed[scene].nodes} goals=${fixed[scene].goals}`)
  assert(m.ok && r.ok, `Fixed maze ${scene} failed`)
}

// 5. Optional 30x4=120 random seed matrix
if (runRandom) {
  let mapOk = 0, raceOk = 0
  const mapTimes = [], raceTimes = [], failures = []
  for (let seed = 1; seed <= 30; seed++) {
    for (let corner = 0; corner < 4; corner++) {
      const o = createCase({ ...job, p: defaults, scene: 'random', corner, perturb: false, seed }, seed)
      const m = runCase(o)
      const r = m.ok ? runCase(o, m.graph) : { ok: false, status: 'skip', time: 0 }
      if (m.ok) { mapOk++; mapTimes.push(m.time) }
      if (r.ok) { raceOk++; raceTimes.push(r.time) }
      else failures.push({ seed, corner, mapStatus: m.status, raceStatus: r.status })
    }
  }
  mapTimes.sort((a, b) => a - b)
  raceTimes.sort((a, b) => a - b)
  const med = a => a.length ? a[a.length >> 1] : NaN
  console.log(`RANDOM 30x4=120: map=${mapOk}/120 race=${raceOk}/120 medMap=${med(mapTimes)}s medRace=${med(raceTimes)}s failures=${failures.length}`)
  if (failures.length) console.log('FAILURES:', JSON.stringify(failures))
}
