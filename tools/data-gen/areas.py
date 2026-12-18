import json,re,math,unicodedata
LO0,LA1,KX,MS,MOY=10.0485,48.0780,0.679352,195.4898,64.719
PR=lambda lo,la:((lo-LO0)*KX*MS, MOY+(LA1-la)*MS)
o=json.load(open('out_0.02.json'))
SKIP={'Ski amadé','4-Berge-Skischaukel Schladming, 4-mountain ski area Schladming','Ski Arlberg','Schnalstal','Gletscher-Skigebiet Zugspitze, Ski resort Zugspitze','Rossfeld','Stubai'}
lr=[r for r in json.load(open('/tmp/lr/index.json'))['resorts'] if r['country']=='at']
def toks(s):
    s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    s=s.replace('ue','u').replace('oe','o').replace('ae','a')
    return set(t for t in re.split(r'[^a-z0-9]+',s) if len(t)>2 and t not in {'ski','skigebiet','bergbahnen','bergbahn','skilifte','lifte','alm','see','the','und','tirol','im','am'})
ALL=[];LRN={}
for land,(SK,R,L) in o.items():
    for a in SK:
        if a[0] in SKIP:continue
        nums=[float(x) for x in re.findall(r'-?\d+\.\d',a[7])];xs=nums[0::2];ys=nums[1::2]
        bb=(min(xs),min(ys),max(xs),max(ys)) if xs else (a[5]-2,a[6]-2,a[5]+2,a[6]+2)
        tk=toks(a[0]);best=None
        for r in lr:
            x,y=PR(r['location']['lon'],r['location']['lat'])
            dd=math.hypot(max(bb[0]-x,0,x-bb[2]),max(bb[1]-y,0,y-bb[3]))*0.5694
            if dd>=4:continue
            rt=toks(r['name']+' '+r['id'].replace('-',' ')+' '+' '.join(r.get('aliases') or []))
            sc=(len(tk&rt),-dd)
            if sc[0]==0 and dd>1.2:continue
            if best is None or sc>best[0]:best=(sc,r['id'])
        if best:LRN[a[0]]=best[1]
        if a[0]=='Wagrain':LRN[a[0]]='snow-space-salzburg'
        ALL.append(a)
ALL.sort(key=lambda a:-a[1])
js='/* Wand Schnee Skigebiete v1.0 – Skigebiete Salzburg, Tirol, Kärnten aus OpenSkiMap (c) OpenStreetMap-Mitwirkende, ODbL, Stand 18.12.2026, vorprojiziert wie Wand Schnee. [Name, Pisten-km, Lifte, min m, max m, cx, cy, Umriss]. LRN = LiftRadar-IDs (liftradar.eu, CC BY 4.0). Wird von Wand Schnee gelesen. */\nwindow.wandSchneeSki={v:1,SKI:'+json.dumps(ALL,ensure_ascii=False,separators=(',',':'))+',LRN:'+json.dumps(LRN,ensure_ascii=False,separators=(',',':'))+'};\n'
open('/tmp/wk/ski3.js','w').write(js)
print(len(ALL),len(LRN),len(js.encode()))
print({a[0]:LRN.get(a[0]) for a in ALL if a[1]>=20})
