// V17 stability & regression test suite (keeps original tests/v17.cjs intact).
const fs = require('fs')
const assert = require('node:assert/strict')
const path = require('path')

function med(values) {
  if (!Array.isArray(values) || values.length === 0) return NaN
  const sorted = values.slice().sort((a, b) => a - b)
  const mid = sorted.length >> 1
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

function parseArgs(argv, cwd = process.cwd(), defaultHtmlPath = path.join(__dirname, '..', 'MazeSimulator-V17.html')) {
  let htmlArg = null
  let runRandom = false
  for (const arg of argv) {
    if (arg === '--random') {
      runRandom = true
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown flag: ${arg}\nUsage: node tests/v17-regression.cjs [htmlPath] [--random]`)
    } else if (htmlArg === null) {
      htmlArg = arg
    } else {
      throw new Error(`Unexpected extra positional argument: ${arg}\nUsage: node tests/v17-regression.cjs [htmlPath] [--random]`)
    }
  }
  const htmlPath = htmlArg ? path.resolve(cwd, htmlArg) : defaultHtmlPath
  return { htmlPath, runRandom }
}

function runMedianUnitTests() {
  assert(Number.isNaN(med([])), 'med([]) must return NaN')
  assert.equal(med([42]), 42, 'med([42]) must return 42')
  assert.equal(med([10, 2, 30]), 10, 'med(odd) must return middle element')
  assert.equal(med([10, 2, 30, 4]), 7, 'med(even) must return average of two middle elements')
  assert.equal(med([5, 1, 5, 5, 9]), 5, 'med(duplicates odd) failed')
  assert.equal(med([1, 2, 2, 10]), 2, 'med(duplicates even) failed')
  assert.equal(med([35.295, 36.855]), 36.075, 'med(mapping middle pair) failed')
  assert(Math.abs(med([20.69, 24.665]) - 22.6775) < 1e-12, 'med(race middle pair) failed')

  // Numeric sort (not lexicographic) and non-mutation of input array
  const unsorted = [100, 2, 20, 1]
  assert.equal(med(unsorted), 11, 'med(unsorted) must sort numerically')
  assert.deepEqual(unsorted, [100, 2, 20, 1], 'med() must not mutate input array')
}

function runCliUnitTests() {
  const def = path.join(__dirname, '..', 'MazeSimulator-V17.html')
  const cwd = path.join(__dirname, '..')

  assert.deepEqual(parseArgs([], cwd, def), { htmlPath: def, runRandom: false })
  assert.deepEqual(parseArgs(['--random'], cwd, def), { htmlPath: def, runRandom: true })
  assert.deepEqual(parseArgs(['MazeSimulator-V17.html'], cwd, def), { htmlPath: def, runRandom: false })
  assert.deepEqual(parseArgs(['MazeSimulator-V17.html', '--random'], cwd, def), { htmlPath: def, runRandom: true })
  assert.deepEqual(parseArgs(['--random', 'MazeSimulator-V17.html'], cwd, def), { htmlPath: def, runRandom: true })
  assert.deepEqual(parseArgs(['/abs/path/sim.html', '--random'], cwd, def), { htmlPath: '/abs/path/sim.html', runRandom: true })
  assert.throws(() => parseArgs(['--unknown'], cwd, def), /Unknown flag: --unknown/)
  assert.throws(() => parseArgs(['a.html', 'b.html'], cwd, def), /Unexpected extra positional argument: b\.html/)
}

function isValidResult(res) {
  return Boolean(res && typeof res === 'object' && typeof res.ok === 'boolean' && Number.isFinite(res.time))
}

function main() {
  // 0. Framework self-tests (TEST-001 median & TEST-003 CLI parser)
  runMedianUnitTests()
  runCliUnitTests()
  console.log('PASS: Median unit tests & CLI parser self-tests')

  const { htmlPath, runRandom } = parseArgs(process.argv.slice(2))
  if (!fs.existsSync(htmlPath) || !fs.statSync(htmlPath).isFile()) {
    throw new Error(`HTML file not found: ${htmlPath}`)
  }
  const html = fs.readFileSync(htmlPath, 'utf8')

  // 1. Both Pilot copies exist and are byte-identical
  const copies = [...html.matchAll(/class Pilot\{[\s\S]*?mode===1\?this\.yawDiff/g)].map(m => m[0])
  assert.equal(copies.length, 2, 'Expected 2 Pilot copies (main thread + batch worker)')
  assert.equal(copies[0], copies[1], 'Main-thread Pilot and batch-worker Pilot drifted!')

  // 2. ALG-001 & ALG-002 on BOTH Pilot copies
  const moveFn = html.match(/function move\(k,d,n\).*/)[0]
  for (let idx = 0; idx < copies.length; idx++) {
    const s = copies[idx]
    const code = s.split('dist-this.fullAt>=.06){')[1].split('}else if(!this.black')[0]
    const probe = new Function(moveFn + '\n' + code)

    // ALG-001: zero-cell return to START
    const fake = {
      k: '1,0', dir: 2, anchor: 0.08, fullAt: 0, black: true, racing: false,
      graph: { goals: [], record() { throw Error('Must not record false goal on START return') } },
      enter() {}, clear() {}, event(msg) { this.msg = msg }
    }
    probe.call(fake)
    assert.equal(fake.goal, false, `Pilot[${idx}] ALG-001 failed: expected goal=false`)
    assert.equal(fake.msg, '返回起点', `Pilot[${idx}] ALG-001 failed: expected 返回起点`)

    // Normal 1-cell return to START
    const fakeReturn1 = {
      k: '1,0', dir: 2, anchor: 0.0, fullAt: 0.12, black: true, racing: false,
      graph: { goals: [], record() { throw Error('Must not record goal on 1-cell START return') } },
      enter() {}, clear() {}, event(msg) { this.msg = msg }
    }
    probe.call(fakeReturn1)
    assert.equal(fakeReturn1.goal, false, `Pilot[${idx}] 1-cell START return failed`)
    assert.equal(fakeReturn1.msg, '返回起点', `Pilot[${idx}] 1-cell START return message mismatch`)

    // True goal detection (2 cells north from '0,0')
    const fakeGoal = {
      k: '0,0', dir: 0, anchor: 0, fullAt: 0.32, black: true, racing: false, recorded: null,
      graph: { goals: [], record(k, d, n, exits, g) { this.recorded = { k, d, n, g } } },
      enter() {}, clear() {}, event(msg) { this.msg = msg }
    }
    probe.call(fakeGoal)
    assert.equal(fakeGoal.goal, true, `Pilot[${idx}] true goal check failed`)
    assert.equal(fakeGoal.graph.recorded.n, 2, `Pilot[${idx}] true goal cell count mismatch`)
    assert.equal(fakeGoal.graph.recorded.g, true, `Pilot[${idx}] true goal flag mismatch`)

    // ALG-002: missing node & missing edge must NOT throw
    assert(!s.includes('this.graph.nodes[this.k][this.dir].n'), `Pilot[${idx}] unguarded graph access remains`)
    const guardFn = new Function('return (this.racing&&!this.patch&&Math.abs(this.center-this.anchor-.2*this.graph.nodes[this.k]?.[this.dir]?.n)<.038)')
    const missingNodeOut = guardFn.call({ k: '1,0', dir: 0, anchor: 0, center: 0.2, racing: true, patch: false, graph: { nodes: {} } })
    assert.equal(missingNodeOut, false, `Pilot[${idx}] ALG-002 missing node should evaluate false`)
    const missingEdgeOut = guardFn.call({ k: '1,0', dir: 0, anchor: 0, center: 0.2, racing: true, patch: false, graph: { nodes: { '1,0': { 2: { to: '0,0', n: 1 } } } } })
    assert.equal(missingEdgeOut, false, `Pilot[${idx}] ALG-002 missing edge should evaluate false`)
  }
  console.log('PASS: Pilot parity, ALG-001 (START return + true goal), ALG-002 (missing graph node/edge)')

  // 3. SIM-005 / WEB-001 / UI invariants
  assert(!html.includes('rec.stops[0]'), 'SIM-005: rec.stops[0] must be removed')
  assert(!html.includes('无法加载，请使用 Phase 5'), 'SIM-005: stale Phase 5 alert remains')
  assert(html.includes('loadingRecording=false'), 'SIM-005: loadingRecording guard missing')
  assert(html.includes('const stops=rec.stops.slice().sort((a,b)=>a.at-b.at)'), 'SIM-005: replay stops sort missing')
  assert.equal(html.split("(parseFloat($('rate').value)||1)").length - 1, 2, 'SIM-005: invalid rate fallback must appear twice')
  assert(html.includes('polygonOffset:true'), 'WEB-001: polygonOffset missing on ink material')
  assert(html.includes('function translateAttrs('), 'i18n: translateAttrs missing')
  assert(html.includes('class="ml-nav"'), 'UI: ml-nav missing')
  assert(html.includes('rel="icon" type="image/png"'), 'UI: embedded favicon missing')
  console.log('PASS: SIM-005, WEB-001, attribute i18n, navigation & favicon invariants')

  // 4. Core extraction & TEST-004 focused algorithm/replay/reset edge-case tests
  const core = html.split('id="worker6">')[1].split('onmessage=')[0]
  const { runCase, createCase, defaults, Graph, Pilot, bytes } = new Function(core + ';return {runCase,createCase,defaults,Graph,Pilot,bytes}')()

  // 4a. Duplicate node handling & goal deduplication
  const dupGraph = new Graph()
  const q1 = dupGraph.record('0,0', 0, 1, [0, 1], false)
  assert.equal(q1, '1,0')
  const q2 = dupGraph.record('0,0', 0, 1, [0, 1], true)
  assert.equal(q2, '1,0')
  dupGraph.record('0,0', 0, 1, [0, 1], true)
  assert.deepEqual(dupGraph.goals, ['1,0'], 'Duplicate goal entries must not be created')
  assert.equal(dupGraph.nodes['1,0'][2].to, '0,0', 'Reverse edge must remain intact')
  assert.equal(dupGraph.nodes['1,0'][0], null, 'Unknown exit must remain preserved')

  // 4b. Empty route & racing missing node/edge behavior
  const noGoalGraph = new Graph()
  noGoalGraph.record('0,0', 0, 1, [1], false)
  assert.equal(noGoalGraph.paths('0,0', 0, 'sprint').best, undefined, 'Graph without goal must yield undefined best path')

  const raceGoalPilot = new Pilot(bytes, {}, dupGraph)
  assert.deepEqual(raceGoalPilot.route, [], 'Direct 1-edge goal from START has empty remaining turn route')
  raceGoalPilot.choose([], true, 1)
  assert.equal(raceGoalPilot.finished, true, 'Empty route arriving at recorded goal must finish')
  assert.equal(raceGoalPilot.success, true, 'Empty route arriving at recorded goal must succeed')
  assert.equal(raceGoalPilot.state, '竞速到达')

  const raceEmptyNonGoal = new Pilot(bytes, {}, dupGraph)
  raceEmptyNonGoal.choose([0, 1], false, 1)
  assert.equal(raceEmptyNonGoal.finished, true, 'Empty route at non-goal junction must stop')
  assert.equal(raceEmptyNonGoal.success, false, 'Empty route at non-goal junction must fail cleanly')
  assert.equal(raceEmptyNonGoal.state, '出口与记录冲突')

  const raceMissingNode = new Pilot(bytes, {}, dupGraph)
  raceMissingNode.k = '9,9'
  raceMissingNode.choose([0], false, 1)
  assert.equal(raceMissingNode.finished, true)
  assert.equal(raceMissingNode.success, false)
  assert.equal(raceMissingNode.state, '里程与记录冲突')

  const raceMissingEdge = new Pilot(bytes, {}, dupGraph)
  raceMissingEdge.k = '0,0'
  raceMissingEdge.dir = 3
  raceMissingEdge.choose([3], false, 1)
  assert.equal(raceMissingEdge.finished, true)
  assert.equal(raceMissingEdge.success, false)
  assert.equal(raceMissingEdge.state, '里程与记录冲突')

  // 4c. Replay stops sorting & missing replay data / invalid rate fallback
  const rawStops = [{ at: 500, reason: 'b' }, { at: 100, reason: 'a' }, { at: 300, reason: 'c' }]
  const sortedStops = rawStops.slice().sort((a, b) => a.at - b.at)
  assert.deepEqual(sortedStops.map(z => z.at), [100, 300, 500], 'Replay stops must sort ascending')
  assert.deepEqual(rawStops.map(z => z.at), [500, 100, 300], 'Replay stops sort must not mutate original array')
  assert.equal(sortedStops.find(z => z.at >= 0)?.at, 100)
  assert.equal(sortedStops.find(z => z.at >= 101)?.at, 300)
  assert.equal(sortedStops.find(z => z.at >= 501), undefined)

  const emptyStops = []
  const missingStop = emptyStops.find(z => z.at >= 0)
  assert.equal(missingStop?.at === 0, false, 'Empty replay stops must not trigger stop')
  assert.equal(missingStop?.at ?? Infinity, Infinity, 'Empty replay stops next boundary must be Infinity')

  const parseRate = v => (parseFloat(v) || 1)
  for (const bad of ['', 'abc', 'NaN', '0', null, undefined]) {
    assert.equal(parseRate(bad), 1, `Invalid rate ${JSON.stringify(bad)} must fallback to 1`)
  }
  assert.equal(parseRate('2.5'), 2.5, 'Valid rate must be preserved')

  // 4d. Reset state clearing (Pilot.clear + HTML reset/initBook invariants)
  const resetPilot = new Pilot(bytes, {})
  for (const idx of [2, 7, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24]) resetPilot.s[idx] = 99
  resetPilot.clear()
  for (const idx of [2, 7, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24]) {
    assert.equal(resetPilot.s[idx], 0, `Pilot.clear() must reset state slot s[${idx}]`)
  }
  assert(html.includes('run=false;remain=0;'), 'reset() must clear run and remain')
  assert(html.includes('trail=[];rows=[];initBook();'), 'reset() must clear trail/rows and re-init book')
  assert(html.includes('planVersion=-1;csvParts=[];trailOrigin++;'), 'begin() must clear planVersion/csvParts')
  assert(html.includes('parentBook=null;playing=preview=false;selected=-1'), 'initBook() must clear replay/preview state')
  console.log('PASS: Edge-case tests (duplicate node, empty route, missing node/edge, replay stops/rate, reset clearing)')

  // 5. Fixed 4 maze regression
  const { job } = require('./tuning6.json')
  const fixedFailures = []
  for (const scene of ['lab', 'ppt', 'rulebook', 'level2']) {
    try {
      const o = createCase({ ...job, p: defaults, scene, perturb: false }, 1)
      const m = runCase(o)
      if (!isValidResult(m)) {
        fixedFailures.push({ scene, reason: `invalid map result: ${JSON.stringify(m)}` })
        console.log(`FIXED ${scene}: FAIL invalid map result`)
        continue
      }
      const r = m.ok ? runCase(o, m.graph) : { ok: false, status: 'skip', time: 0, edge: 0, slip: 0 }
      if (m.ok && !isValidResult(r)) {
        fixedFailures.push({ scene, reason: `invalid race result: ${JSON.stringify(r)}` })
        console.log(`FIXED ${scene}: FAIL invalid race result`)
        continue
      }
      const nodes = Object.keys(m.graph?.nodes || {}).length
      const goals = (m.graph?.goals || []).length
      console.log(`FIXED ${scene}: map=${m.ok}(${m.time}s) race=${r.ok}(${r.time}s) nodes=${nodes} goals=${goals}`)
      if (!m.ok) fixedFailures.push({ scene, reason: `map failed (${m.status || 'unknown'})` })
      else if (!r.ok) fixedFailures.push({ scene, reason: `race failed (${r.status || 'unknown'})` })
    } catch (err) {
      fixedFailures.push({ scene, reason: `thrown error: ${err?.message || String(err)}` })
      console.log(`FIXED ${scene}: ERROR ${err?.message || String(err)}`)
    }
  }
  if (fixedFailures.length) {
    console.error('FIXED FAILURES:', JSON.stringify(fixedFailures))
    process.exitCode = 1
  }

  // 6. Optional 30x4=120 random seed matrix
  if (runRandom) {
    const totalRandom = 30 * 4
    let mapOk = 0, raceOk = 0
    const mapTimes = [], raceTimes = [], failures = []
    for (let seed = 1; seed <= 30; seed++) {
      for (let corner = 0; corner < 4; corner++) {
        try {
          const o = createCase({ ...job, p: defaults, scene: 'random', corner, perturb: false, seed }, seed)
          const m = runCase(o)
          if (!isValidResult(m)) {
            failures.push({ seed, corner, reason: `invalid map result: ${JSON.stringify(m)}` })
            continue
          }
          if (!m.ok) {
            failures.push({ seed, corner, reason: `map failed (${m.status || 'unknown'})` })
            continue
          }
          mapOk++
          mapTimes.push(m.time)

          const r = runCase(o, m.graph)
          if (!isValidResult(r)) {
            failures.push({ seed, corner, reason: `invalid race result: ${JSON.stringify(r)}` })
            continue
          }
          if (!r.ok) {
            failures.push({ seed, corner, reason: `race failed (${r.status || 'unknown'})` })
            continue
          }
          raceOk++
          raceTimes.push(r.time)
        } catch (err) {
          failures.push({ seed, corner, reason: `thrown error: ${err?.message || String(err)}` })
        }
      }
    }
    const medMap = Number(med(mapTimes).toFixed(4))
    const medRace = Number(med(raceTimes).toFixed(4))
    console.log(`RANDOM 30x4=120: map=${mapOk}/${totalRandom} race=${raceOk}/${totalRandom} medMap=${medMap}s medRace=${medRace}s failures=${failures.length}`)
    if (failures.length || mapOk !== totalRandom || raceOk !== totalRandom) {
      for (const f of failures) {
        console.error(`RANDOM FAIL seed=${f.seed} corner=${f.corner}: ${f.reason}`)
      }
      process.exitCode = 1
    }
  }
}

try {
  main()
} catch (err) {
  console.error(`ERROR: ${err?.message || String(err)}`)
  process.exitCode = 1
}
