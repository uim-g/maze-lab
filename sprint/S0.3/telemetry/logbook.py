"""Python 3. Run with a simulator ZIP or a CSV following the field guide."""
import csv,io,sys,zipfile,statistics
from pathlib import Path
p=Path(sys.argv[1])
sim=zipfile.is_zipfile(p)
if sim:
    with zipfile.ZipFile(p) as z:
        rows=list(csv.DictReader(io.TextIOWrapper(z.open('telemetry.csv'),encoding='utf-8-sig')))
else:
    with p.open(encoding='utf-8-sig') as f:rows=list(csv.DictReader(f))
if len(rows)<2:raise SystemExit('Need at least two samples')
ts=[int(r['ms']) for r in rows]
dt=[b-a for a,b in zip(ts,ts[1:])]
if min(dt)<=0:raise SystemExit('Use one run with increasing timestamps')
events=[(ts[i],r['state']) for i,r in enumerate(rows) if not i or r['state']!=rows[i-1]['state']]
missing='未记录序号'
if 'seq' in rows[0]:
    seq=[int(r['seq']) for r in rows]
    gaps=[(b-a)%65536 for a,b in zip(seq,seq[1:])]
    missing=str(sum(n-1 for n in gaps)) if all(0<n<32768 for n in gaps) else '重复帧或乱序，请检查原始记录'
print('# 测试日志草稿 ·',p.name)
print('\n来源为', '仿真 ZIP' if sim else '外部 CSV，来源待核对')
print(f"\n共 {len(rows)} 帧，观测时长 {(ts[-1]-ts[0])/1000:.3f} s。采样间隔中位数 {statistics.median(dt)} ms，最大 {max(dt)} ms。序号缺帧 {missing}。")
print(f"\n最低采样电压 {min(float(r['V']) for r in rows):.2f} V，末帧状态 {rows[-1]['state']}。观测时长含停车记录，不能直接当作比赛成绩。")
for k in ('left_rpm','right_rpm'):
    print(f"\n{k} 峰值绝对值 {max(abs(float(r[k])) for r in rows):.1f} RPM。")
print('\n|板载或仿真时间 ms|状态|\n|---:|---|')
for t,s in events:print(f'|{t}|{s}|')
print('\n待人工补充：固件版本、赛道、起点、光照、轮胎、电池、实测停车位置、异常原因和下一次改动。')
