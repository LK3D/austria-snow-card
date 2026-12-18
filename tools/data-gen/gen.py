import json,sys,collections
LO0,LA1,KX,MS,MOY=10.0485,48.0780,0.679352,195.4898,64.719
PR=lambda lo,la:((lo-LO0)*KX*MS, MOY+(LA1-la)*MS)
EPS=float(sys.argv[1]) if len(sys.argv)>1 else 0.008
def dp(pts,eps):
    if len(pts)<3:return pts
    a,b=pts[0],pts[-1];dx,dy=b[0]-a[0],b[1]-a[1];L=(dx*dx+dy*dy)**.5 or 1e-9
    i,m=0,0
    for k in range(1,len(pts)-1):
        p=pts[k];dd=abs(dy*p[0]-dx*p[1]+b[0]*a[1]-b[1]*a[0])/L
        if dd>m:i,m=k,dd
    if m>eps:return dp(pts[:i+1],eps)[:-1]+dp(pts[i:],eps)
    return [a,b]
PC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdef';PT='ghijklmnopqrstuvwxyz0123456789_.'
def num(v):
    z=(~v<<1|1) if v<0 else v<<1
    s=''
    while z>=32:s+=PC[z&31];z>>=5
    return s+PT[z]
def enc(line):
    P=dp([PR(*c[:2]) for c in line],EPS);o='';px=py=0
    for x,y in P:
        X,Y=round(x*100),round(y*100);o+=num(X-px)+num(Y-py);px,py=X,Y
    return o
# check vs decoder: zigzag v&1?~(v>>1):v>>1  -> negative v: z=2*(~v)+1 ; ~(z>>1)=~(~v)=v ok
def ring(r):
    P=[PR(*c[:2]) for c in r];h=len(P)//2
    Q=dp(P[:h+1],.35)[:-1]+dp(P[h:],.35)
    return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in Q[:-1])+'Z' if len(Q)>=4 else ''
STM=set(a[0] for a in json.loads(open('/tmp/ski/gen/ski.js').read()[len('const SKI='):-1]))
d=json.load(open('/tmp/ski/ski_areas.geojson'))
LANDS=[('sbg','AT-5'),('tir','AT-7'),('ktn','AT-2')]
A={} # id -> info
for f in d['features']:
    p=f['properties'];n=p.get('name')
    if not n or 'downhill' not in (p.get('activities') or []) or p.get('status') not in ('operating',None):continue
    isos=[pl.get('iso3166_2') for pl in p.get('places') or []]
    if 'AT-6' in isos and n.replace(' - ',' – ') in STM:continue
    land=next((l for l,iso in LANDS if iso in isos),None)
    if not land:continue
    st=p.get('statistics') or {}
    runs=((st.get('runs') or {}).get('byActivity') or {}).get('downhill') or {}
    km=sum(v.get('lengthInKm',0) for v in (runs.get('byDifficulty') or {}).values())
    if km<0.8:continue
    A[p['id']]=dict(f=f,n=n,km=km,land=land,st=st,cnt=0)
def area_of(p):
    c=[(A[s['properties']['id']]['km'],s['properties']['id']) for s in p.get('skiAreas') or [] if (s.get('properties') or {}).get('id') in A]
    return min(c)[1] if c else None
DIF={'novice':'n','easy':'e','intermediate':'i','advanced':'a','expert':'x','freeride':'f',None:'u'}
LT={'chair_lift':'c','gondola':'g','cable_car':'g','funicular':'g','mixed_lift':'g'}
cl=lambda s:(s or '').replace('|','/').replace(';',',').replace('~','-')
seen=set();REC={l:{'r':[],'l':[]} for l,_ in LANDS}
for kind,fn in [('r','runs'),('l','lifts')]:
    for land,_ in LANDS:
        for ln in open(f'/tmp/ski/{fn}_{land}.jsonl'):
            o=json.loads(ln);p=o['properties']
            if p['id'] in seen:continue
            if p.get('status')!='operating':continue
            if kind=='r' and 'downhill' not in (p.get('uses') or []):continue
            seen.add(p['id'])
            g=o['geometry'];ls=[g['coordinates']] if g['type']=='LineString' else g['coordinates'] if g['type']=='MultiLineString' else []
            aid=area_of(p)
            if aid:A[aid]['cnt']+=1
            for l in ls:REC[land][kind].append((aid,p,l))
# drop aggregate areas (no own runs)
keep={k:v for k,v in A.items() if v['cnt']>0}
out={}
for land,_ in LANDS:
    ar=[(k,v) for k,v in keep.items() if v['land']==land];ar.sort(key=lambda kv:-kv[1]['km'])
    idx={k:i for i,(k,_) in enumerate(ar)}
    SK=[]
    for k,v in ar:
        f=v['f'];g=f['geometry'];st=v['st'];path=''
        if g['type']=='Point':cx,cy=PR(*g['coordinates'][:2])
        else:
            rings=[g['coordinates'][0]] if g['type']=='Polygon' else [pg[0] for pg in g['coordinates']]
            path=''.join(ring(r) for r in rings)
            pts=[PR(*c[:2]) for r in rings for c in r];cx=sum(x for x,_ in pts)/len(pts);cy=sum(y for _,y in pts)/len(pts)
        lifts=sum(x.get('count',0) for x in ((st.get('lifts') or {}).get('byType') or {}).values())
        SK.append([v['n'].replace(' - ',' – '),round(v['km']),lifts,round(st.get('minElevation') or 0),round(st.get('maxElevation') or 0),round(cx,1),round(cy,1),path])
    R=[];L=[]
    for aid,p,l in REC[land]['r']:R.append(f"{DIF.get(p.get('difficulty'),'u')}{idx.get(aid,-1)}|{cl(p.get('name'))}|{cl(p.get('ref'))}|{enc(l)}")
    for aid,p,l in REC[land]['l']:L.append(f"{LT.get(p.get('liftType'),'s')}{idx.get(aid,-1)}|{cl(p.get('name'))}|{cl(p.get('ref'))}|{enc(l)}")
    out[land]=(SK,'~'.join(R),'~'.join(L))
    print(land,len(SK),'areas',len(R),'runs',len(L),'lifts','bytes',len(json.dumps(SK,ensure_ascii=False).encode()),len(out[land][1].encode()),len(out[land][2].encode()))
json.dump(out,open(f'/tmp/ski/gen3/out_{EPS}.json','w'),ensure_ascii=False)
