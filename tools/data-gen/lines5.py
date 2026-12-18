import json,re
src=open('gen.py').read().split("STM=set")[0].replace("EPS=float(sys.argv[1]) if len(sys.argv)>1 else 0.008","EPS=0.05")
exec(src)
Q=4
SKI=json.loads(re.search(r'SKI:(\[.*?\]),LRN:',open('/tmp/wk/ski3.js').read(),re.S).group(1))
names=[a[0] for a in SKI]
d=json.load(open('/tmp/ski/ski_areas.geojson'))
A={}
for f in d['features']:
    n=(f['properties'].get('name') or '').replace(' - ',' – ')
    if n in names:
        st=f['properties'].get('statistics') or {};runs=((st.get('runs') or {}).get('byActivity') or {}).get('downhill') or {}
        A[f['properties']['id']]=(sum(v.get('lengthInKm',0) for v in (runs.get('byDifficulty') or {}).values()),names.index(n))
def area_of(p):
    c=[A[s['properties']['id']] for s in p.get('skiAreas') or [] if (s.get('properties') or {}).get('id') in A]
    return min(c)[1] if c else -1
DIF={'novice':'n','easy':'e','intermediate':'i','advanced':'a','expert':'x','freeride':'f',None:'u'}
LT={'chair_lift':'c','gondola':'g','cable_car':'g','funicular':'g','mixed_lift':'g'}
cl=lambda s:(s or '').replace('|','/').replace(';',',').replace('~','-')
# skip features already in Stmk set
stm=set()
for fn in ['runs','lifts']:
    for ln in open(f'/tmp/ski/{fn}_stm.jsonl'):stm.add(json.loads(ln)['properties']['id'])
seen=set(stm);OUT={}
for land in ['sbg','tir','ktn']:
    rec={'r':[],'l':[]}
    for kind,fn in [('r','runs'),('l','lifts')]:
        px=py=0
        for ln in open(f'/tmp/ski/{fn}_{land}.jsonl'):
            o=json.loads(ln);p=o['properties']
            if p['id'] in seen or p.get('status')!='operating':continue
            if kind=='r' and 'downhill' not in (p.get('uses') or []):continue
            seen.add(p['id'])
            g=o['geometry'];ls=[g['coordinates']] if g['type']=='LineString' else g['coordinates'] if g['type']=='MultiLineString' else []
            ar=area_of(p);ref=cl(p.get('ref'));nm=cl(p.get('name'))
            if kind=='r' and ref:nm=''
            t=DIF.get(p.get('difficulty'),'u') if kind=='r' else LT.get(p.get('liftType'),'s')
            for l in ls:
                P=dp([PR(*c[:2]) for c in l],EPS)
                if len(P)<2:continue
                s='';fx,fy=round(P[0][0]*100/Q),round(P[0][1]*100/Q);s+=num(fx-px)+num(fy-py);px,py=fx,fy;qx,qy=fx,fy
                for x,y in P[1:]:
                    X,Y=round(x*100/Q),round(y*100/Q);s+=num(X-qx)+num(Y-qy);qx,qy=X,Y
                rec[kind].append(f"{t}{ar}|{nm}|{ref}|{s}")
    OUT[land]=('~'.join(rec['r']),'~'.join(rec['l']))
    print(land,len(rec['r']),len(rec['l']),len(OUT[land][0].encode()),len(OUT[land][1].encode()))
json.dump(OUT,open('/tmp/ski/gen3/lines5.json','w'),ensure_ascii=False)
