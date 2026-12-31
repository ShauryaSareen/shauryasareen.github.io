"""Recompute the public figures from aggregate CSVs. Standard library, Python 3.10+."""
from pathlib import Path
from statistics import mean,median
from collections import defaultdict
import json,csv,math
root=Path(__file__).resolve().parent
def table(name):
    with (root/(name+'.csv')).open(encoding='utf8') as f:
        return [{k:(v if k in ('lang','arch','metric','condition','model','bestA','bestN') else float(v) if v else None) for k,v in r.items()} for r in csv.DictReader(f)]
def quantile(x,p):
    a=sorted(x);q=(len(a)-1)*p;i=int(q)
    return a[i]+(q-i)*(a[min(i+1,len(a)-1)]-a[i])
def study():
    rows=table('cohorts')
    pairs=defaultdict(list)
    for r in table('partitions'):pairs[r['lang'],r['model']].append(r)
    base=[r for r in rows if r['cohort']==4]
    assert len(base)==len(pairs)==11
    for r in base:
        p=pairs[r['lang'],r['model']]
        assert len(p)==200 and {x['split'] for x in p}==set(range(200))
        for k in ['same','fresh','closest']:
            assert abs(mean(x[k] for x in p)-r[k])<1e-7
        for k,q in [('lo',.025),('hi',.975)]:
            assert abs(quantile([x['fresh'] for x in p],q)-r[k])<1e-7
    base.sort(key=lambda r:(r['lang'],r['model']))
    for k in ['same','fresh','closest']:
        print(k,'median MAE change',round(median(r[k] for r in base),3),'improved',sum(r[k]<0 for r in base))
    matched=[]
    for n in [4,8,16,32]:
        group=[r for r in rows if r['cohort']==n]
        languages={r['lang'] for r in group}
        res=dict(n=n,settings=len(group)//(1 if n==4 else 2))
        for key in ['targets','pairs']:
            counts=[{r[key] for r in group if r['lang']==lang} for lang in languages]
            assert all(len(c)==1 for c in counts)
            res[key]=int(sum(next(iter(c)) for c in counts))
        assert all({r['b'] for r in group if (r['lang'],r['model'])==key}=={4,n} for key in {(r['lang'],r['model']) for r in group})
        for k in ['pool','fresh']:
            res[k]=[median(r[k] for r in group if r['b']==b) for b in [4,n]]
        matched.append(res)
        print(n,res['targets'],res['pairs'],res['settings'],[round(x,2) for x in res['pool']])
    geometry=[]
    for arch in ['sg','cbow']:
        for metric in ['lid','cent']:
            v=[r for r in table('geometry') if r['arch']==arch and r['metric']==metric]
            def get(cond):
                return sorted([r for r in v if r['condition']==cond],key=lambda r:r['run'])
            def slope(r):
                return sum(r['m'+str(k)]*a for k,a in zip([1,2,4,8],[-.3,-.1,.1,.3]))/r['scale']
            near,far=get('near'),get('far')
            assert len(near)==len(far)==10 and all(a['run']==b['run']==i and a['scale']==b['scale'] for i,(a,b) in enumerate(zip(near,far)))
            contrast=[slope(y)-slope(x) for x,y in zip(near,far)]
            def curve(a):return [mean(r['m'+str(k)] for r in a) for k in (1,2,4,8)]
            geometry.append(dict(arch=arch,metric=metric,near=curve(near),far=curve(far),effect=mean(contrast),positive=sum(x>0 for x in contrast)))
            print(arch,metric,round(mean(contrast),3))
    return dict(base=base,matched=matched,geometry=geometry,choice=table('choice'),prediction=table('prediction'))
if __name__=='__main__':
    d=study()
    assert [round(median(r[k] for r in d['base']),2) for k in ['same','fresh']]==[-1.15,-.04]
    assert [round(r['effect'],3) for r in d['geometry']]==[.554,-.095,.551,.035]
    assert [[round(x,2) for x in r['pool']] for r in d['matched'][1:]]==[[12,9.57],[11.61,7.98],[11.23,6.86]]
    print('Maximum mean held-out R² increase (percentage points)',round(100*max(r['delta_r2'] for r in d['prediction']),3))
    (root/'figures.json').write_text(json.dumps(d,indent=1,allow_nan=False)+'\n')
