import csv,statistics as st
rows=list(csv.DictReader(open('tests/compare43.csv')))
assert len(rows)==238 and len({(r['map'],r['seed'],r['strategy']) for r in rows})==238
for title,group in [('随机种子 1–30',[r for r in rows if r['map']=='random']),('四张固定地图',[r for r in rows if r['map']!='random'])]:
 print('## '+title+'\n')
 print('|策略|探图成功|发现最短|竞速成功|实际采用最短|平均超长|探图中位秒|竞速中位秒|')
 print('|---|---:|---:|---:|---:|---:|---:|---:|')
 for method in dict.fromkeys(r['strategy'] for r in group):
  allrows=[r for r in group if r['strategy']==method]
  ok=[r for r in allrows if int(r['map_ok'])]
  runs=[r for r in ok if int(r['race_ok'])]
  count=lambda a,k:sum(r[k]==r['optimal_cells'] for r in a)
  med=lambda a,k:round(st.median(float(r[k]) for r in a),2)
  print(f"|{method}|{len(ok)}|{count(ok,'known_cells')}|{len(runs)}|{count(runs,'race_cells')}|{st.mean(float(r['gap_pct']) for r in ok):.1f}%|{med(ok,'explore_s')}|{med(runs,'race_s')}|")
 print()
