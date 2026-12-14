import csv,numpy as np,json,pathlib
root=pathlib.Path(__file__).parent
a=list(csv.DictReader(open(root/'train.csv')))
X=np.array([[float(x[k]) for k in ['base','cells','turns','same','opposite','passes']] for x in a])
y=np.array([float(x['decision']) for x in a])
w=np.linalg.lstsq(X,y,rcond=None)[0]
print(w,np.mean(abs(X@w-y)),X.sum(axis=0))
(root/'weights.json').write_text(json.dumps(w.tolist()))
