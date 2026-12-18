import json,sys
LO0,LA1,KX,MS,MOY=10.0485,48.0780,0.679352,195.4898,64.719
PR=lambda lo,la:(( lo-LO0)*KX*MS, MOY+(LA1-la)*MS)
d=json.load(open('/tmp/ski/ski_areas.geojson'))
SKIP={'Ski amadé','Schladming Dachstein','4-Berge-Skischaukel Schladming, 4-mountain ski area Schladming','Horsefeathers Superpark Planai'}
def dp(pts,eps):
    if len(pts)<3:return pts
    a,b=pts[0],pts[-1];dx,dy=b[0]-a[0],b[1]-a[1];L=(dx*dx+dy*dy)**.5 or 1e-9
    i,m=0,0
    for k in range(1,len(pts)-1):
        p=pts[k];dd=abs(dy*p[0]-dx*p[1]+b[0]*a[1]-b[1]*a[0])/L
        if dd>m:i,m=k,dd
    if m>eps:return dp(pts[:i+1],eps)[:-1]+dp(pts[i:],eps)
    return [a,b]
def ring(r):
    P=[PR(*c[:2]) for c in r];h=len(P)//2
    Q=dp(P[:h+1],.35)[:-1]+dp(P[h:],.35)
    return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in Q[:-1])+'Z' if len(Q)>=4 else ''
out=[]
for f in d['features']:
    p=f['properties']
    if not any(pl.get('iso3166_2')=='AT-6' for pl in p.get('places') or []):continue
    if 'downhill' not in (p.get('activities') or []) or p.get('status') not in ('operating',None):continue
    n=p.get('name')
    if not n or n in SKIP:continue
    st=p.get('statistics') or {}
    runs=((st.get('runs') or {}).get('byActivity') or {}).get('downhill') or {}
    km=sum(v.get('lengthInKm',0) for v in (runs.get('byDifficulty') or {}).values())
    if km<0.8:continue
    lifts=sum(v.get('count',0) for v in ((st.get('lifts') or {}).get('byType') or {}).values())
    g=f['geometry'];path='';
    if g['type']=='Point':cx,cy=PR(*g['coordinates'][:2])
    else:
        rings=[g['coordinates'][0]] if g['type']=='Polygon' else [pg[0] for pg in g['coordinates']]
        path=''.join(ring(r) for r in rings)
        pts=[PR(*c[:2]) for r in rings for c in r];cx=sum(x for x,_ in pts)/len(pts);cy=sum(y for _,y in pts)/len(pts)
    n=n.replace(' - ',' – ')
    out.append([n,round(km),lifts,round(st.get('minElevation') or 0),round(st.get('maxElevation') or 0),round(cx,1),round(cy,1),path])
out.sort(key=lambda o:-o[1])
js='const SKI='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';'
open('/tmp/ski/gen/ski.js','w').write(js);print(len(out),len(js))
for o in out:print(o[:7])
