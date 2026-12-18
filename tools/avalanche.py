"""Lawinenwarnstufe (EAWS) für austria-snow-card – wird von build.py nach den i18n-Ersetzungen angewendet.
Quellen (live im Browser, CORS offen, nichts wird mitgeliefert):
  Mikroregionen  https://regions.avalanches.org/micro-regions/<AT-xx>_micro-regions.geojson.json
  Lageberichte   https://static.avalanche.report/eaws_bulletins/<Datum>/<Datum>-<AT-xx>[.de].json (CAAMLv6-JSON)"""

EN = {
 '⚠ Lawinen': '⚠ Avalanche', 'Lawinenwarnstufe': 'Avalanche danger', 'Stufe': 'Level',
 'gering': 'low', 'mäßig': 'moderate', 'erheblich': 'considerable', 'groß': 'high', 'sehr groß': 'very high',
 'Neuschnee': 'New snow', 'Triebschnee': 'Wind slab', 'Altschnee': 'Persistent weak layers', 'Nassschnee': 'Wet snow',
 'Gleitschnee': 'Gliding snow', 'Günstige Situation': 'Favourable situation', 'Wechten': 'Cornices', 'Kein ausgeprägtes Problem': 'No distinct problem',
 'Lawinenprobleme': 'Avalanche problems', 'alle Höhen': 'all elevations', 'über': 'above', 'unter': 'below', 'Waldgrenze': 'treeline',
 'Vormittag': 'morning', 'Nachmittag': 'afternoon', 'gültig bis': 'valid until', 'abgelaufen': 'expired',
 'Lade Lagebericht …': 'Loading avalanche bulletin …', 'Lagebericht nicht erreichbar': 'Avalanche bulletin unavailable',
 'Kein Lagebericht für diese Region': 'No bulletin for this region', 'Region antippen = Lagebericht': 'Tap a region for the bulletin',
 'nur Übersicht – vor Touren den vollständigen Lagebericht lesen': 'overview only – read the full bulletin before going out',
 'Tendenz': 'Trend', 'steigend': 'increasing', 'gleichbleibend': 'steady', 'fallend': 'decreasing', 'Lawinen': 'Avalanche',
 'Höhenabhängig: ': 'By elevation: ',
}

CODE = r"""
/* Lawinenwarnstufe (EAWS): Mikroregionen einmal laden (vereinfacht, vorprojiziert, 30 Tage im Browser),
   Lageberichte der Landes-Lawinenwarndienste alle 30 min; ab 17 Uhr (Wien) der Bericht für morgen */
let LWON=(()=>{try{return localStorage.getItem('austriaSnowAval')==='1'}catch(e){return false}})(),LWA=true;
const LWL=['AT-02','AT-05','AT-06','AT-07'],LWCOL=['#5d5b70','#ccff66','#ffff00','#ff9900','#ff0000','#a0001e'],LWV={low:1,moderate:2,considerable:3,high:4,very_high:5},
LWN=['–','gering','mäßig','erheblich','groß','sehr groß'],LWT={increasing:'steigend',steady:'gleichbleibend',decreasing:'fallend'},
LWP={new_snow:'Neuschnee',wind_slab:'Triebschnee',persistent_weak_layers:'Altschnee',wet_snow:'Nassschnee',gliding_snow:'Gleitschnee',favourable_situation:'Günstige Situation',cornices:'Wechten',no_distinct_avalanche_problem:'Kein ausgeprägtes Problem'},
LWRU='https://regions.avalanches.org/micro-regions/',LWBU='https://static.avalanche.report/eaws_bulletins/',
LW={reg:null,regT:0,b:{},bT:0,lang:'',busy:0,rb:0,err:'',st:{}};
function lwDp(p,t){if(p.length<4)return p;const k=new Uint8Array(p.length);k[0]=k[p.length-1]=1;const st=[[0,p.length-1]];
 while(st.length){const [a,b]=st.pop(),[ax,ay]=p[a],[bx,by]=p[b],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);let mi=-1,md=t;
  for(let i=a+1;i<b;i++){const [x,y]=p[i],d=L<1e-9?Math.hypot(x-ax,y-ay):Math.abs(dx*(y-ay)-dy*(x-ax))/L;if(d>md){md=d;mi=i}}if(mi>=0){k[mi]=1;st.push([a,mi],[mi,b])}}return p.filter((_,i)=>k[i])}
function lwPrep([id,rs]){const P2=rs.map(s=>s.split('L').map(q=>q.split(' ').map(Number)));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P2.forEach(r=>r.forEach(([x,y])=>{if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}));
 return{id,d:'M'+rs.join('ZM')+'Z',p:P2,bb:[x0,y0,x1,y1]}}
async function lwReg(){if(LW.reg||LW.rb||Date.now()-LW.regT<6e5)return;LW.rb=1;
 try{const c=JSON.parse(localStorage.getItem('austriaSnowAvalReg')||'null');if(c&&c.v===1&&Date.now()-c.t<30*864e5){LW.reg=c.r.map(lwPrep);LW.rb=0;ping();return}}catch(e){}
 try{const now=new Date(),r=[];for(const l of LWL){const j=JSON.parse(await getText(LWRU+l+'_micro-regions.geojson.json'));
   for(const f of j.features||[]){const p=f.properties||{};if(p.end_date&&new Date(p.end_date)<=now||p.start_date&&new Date(p.start_date)>now)continue;
    const g=f.geometry||{},pl=g.type==='Polygon'?[g.coordinates]:(g.coordinates||[]),rs=[];
    for(const pg of pl){const s=lwDp((pg[0]||[]).map(([lo,la])=>PR(lo,la)),.12);if(s.length>3)rs.push(s.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L'))}if(rs.length)r.push([p.id,rs])}}
  LW.reg=r.map(lwPrep);LW.st={};try{localStorage.setItem('austriaSnowAvalReg',JSON.stringify({v:1,t:Date.now(),r}))}catch(e){}}
 catch(e){console.warn('austria-snow aval regions',e);LW.err=String(e&&e.message||e);LW.regT=Date.now()}LW.rb=0;ping()}
function lwDay(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Vienna',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),g=t=>(p.find(x=>x.type===t)||{}).value;
 const d=g('year')+'-'+g('month')+'-'+g('day'),t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+1);return +g('hour')>=17?[t.toISOString().slice(0,10),d]:[d]}
async function lwLoad(){if(LW.busy||(LW.lang===LANG&&Date.now()-LW.bT<18e5))return;LW.busy=1;const m={},ds=lwDay();let ok=0;
 await Promise.all(LWL.map(async l=>{for(const d of ds){try{const j=JSON.parse(await getText(LWBU+d+'/'+d+'-'+l+(LANG==='de'?'.de':'')+'.json'));
   (j.bulletins||[]).forEach(b=>(b.regions||[]).forEach(r=>{m[r.regionID]=b}));ok++;return}catch(e){}}}));
 if(ok){LW.b=m;LW.err='';LW.lang=LANG;LW.bT=Date.now()}else{LW.err='bulletin';LW.bT=Date.now()-18e5+3e5}LW.busy=0;ping()}
function lwOn(){return LWON||LWA}
function lwLv(id){const b=id&&LW.b[id];if(!b)return null;const R=(b.dangerRatings||[]).map(r=>({v:LWV[r.mainValue]||0,e:r.elevation||null,t:r.validTimePeriod||'all_day'}));if(!R.length)return null;return{mx:Math.max(...R.map(r=>r.v)),R,b}}
function lwAt(x,y){if(!LW.reg)return null;for(const r of LW.reg){const b=r.bb;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;let c=false;
 for(const p of r.p)for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}if(c)return r.id}return null}
function lwSt(id){if(id in LW.st)return LW.st[id];const c=P(id)._c||[];if(c.length<2||!LW.reg)return null;const [x,y]=PR(c[0],c[1]);return LW.st[id]=lwAt(x,y)}
const lwE=e=>{if(!e)return'';const f=v=>v==='treeline'?TX('Waldgrenze'):v+' m';return e.lowerBound&&e.upperBound?f(e.lowerBound)+'–'+f(e.upperBound):e.lowerBound?TX('über')+' '+f(e.lowerBound):e.upperBound?TX('unter')+' '+f(e.upperBound):''};
const lwAs=a=>(a||[]).length>=8?(LANG==='de'?'alle Hangrichtungen':'all aspects'):['N','NE','E','SE','S','SW','W','NW'].filter(x=>(a||[]).includes(x)).map(x=>LANG==='de'?x.replace(/E/g,'O'):x).join(' ');
const lwQ=(v,s)=>`<i class="lwq" style="background:${LWCOL[v]};${s||''}">${v||'?'}</i>`;
function lwBadge(ids){if(!lwOn())return'';lwReg();lwLoad();let v=0;ids.forEach(id=>{const L=lwLv(lwSt(id));if(L&&L.mx>v)v=L.mx});return v?`<span class="lwb">${lwQ(v)}${TX('Lawinen')} ${TX(LWN[v])}</span>`:''}
function lwPanel(id){const L=lwLv(id),b=L&&L.b,rn=b&&(b.regions||[]).find(r=>r.regionID===id);
 if(!L)return`<div class="card wsdp"><div class="wsk" style="color:var(--tx)">⚠ ${TX('Lawinenwarnstufe')}</div><div class="wsmsg">${LW.busy?TX('Lade Lagebericht …'):LW.err?TX('Lagebericht nicht erreichbar'):TX('Kein Lagebericht für diese Region')}</div></div>`;
 const per={earlier:TX('Vormittag'),later:TX('Nachmittag')},end=b.validTime&&b.validTime.endTime,old=end&&new Date(end)<new Date(),
  multi=L.R.length>1?L.R.slice().sort((a,b)=>(b.e&&b.e.lowerBound?1:0)-(a.e&&a.e.lowerBound?1:0)).map(r=>`<div class="lwr">${lwQ(r.v)}<span>${per[r.t]?per[r.t]+' · ':''}${lwE(r.e)||TX('alle Höhen')}</span></div>`).join(''):'',
  pr=(b.avalancheProblems||[]).map(p=>`<div class="lwp"><b>${esc(TX(LWP[p.problemType]||p.problemType))}</b><span>${lwE(p.elevation)||TX('alle Höhen')} · ${lwAs(p.aspects)}</span></div>`).join(''),
  hl=(b.avalancheActivity||{}).highlights||'',td=((b.tendency||[])[0]||{}).tendencyType,src=((b.source||{}).provider||{}).name||'',
  dt=end?new Date(end).toLocaleString(LANG==='de'?'de-AT':'en-GB',{weekday:'short',day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Vienna'}):'–';
 return`<div class="card wsdp lwd"><div class="wsk" style="color:var(--tx)">⚠ ${esc(rn?rn.name.trim():id)}</div>
  <div class="lwbig">${lwQ(L.mx)}<div><b>${TX('Stufe')} ${L.mx} · ${TX(LWN[L.mx])}</b><span>${TX('Lawinenwarnstufe')}${td&&LWT[td]?' · '+TX('Tendenz')+' '+TX(LWT[td]):''}</span></div></div>
  ${multi}${pr?`<div class="lwh">${TX('Lawinenprobleme')}</div>${pr}`:''}${hl?`<div class="lwt">${esc(hl)}</div>`:''}
  <div class="lwf">${TX('gültig bis')} ${dt}${old?' ('+TX('abgelaufen')+')':''} · ${esc(src)}<br>${TX('nur Übersicht – vor Touren den vollständigen Lagebericht lesen')}</div></div>`}
function lwSvg(k,q){if(!LWON)return'';lwReg();lwLoad();if(!LW.reg)return'';let g='',s='';
 for(const r of LW.reg){const L=lwLv(r.id),v=L?L.mx:0,on=S.lwr===r.id;g+=`<path d="${r.d}" fill="${LWCOL[v]}" fill-opacity="${v?(k>=4?.22:.52):.1}" stroke="#16151f" stroke-width="${q(.9)}" stroke-linejoin="round" data-a="wsx" data-k="lwr" data-o="${r.id}"/>`;
  if(on)s=`<path d="${r.d}" fill="none" stroke="#fff" stroke-width="${q(2.4)}" stroke-linejoin="round" pointer-events="none"/>`}return'<g class="lwg">'+g+s+'</g>'}
const lwLeg=()=>`<span>${TX('Lawinenwarnstufe')}:</span>${[1,2,3,4,5].map(v=>`<span>${lwQ(v,'margin-right:calc(var(--u)*.4)')}${TX(LWN[v])}</span>`).join('')}<span>${TX('Region antippen = Lagebericht')}</span><span class="at">EAWS · ${TX('Lawinenwarndienste')} · avalanche.report</span>`;
"""

CSS = (".lwq{display:inline-grid;place-items:center;min-width:calc(var(--u)*2.1);height:calc(var(--u)*2.1);padding:0 calc(var(--u)*.3);box-sizing:border-box;border-radius:calc(var(--u)*.5);font-style:normal;font-weight:700;font-size:calc(var(--u)*1.25);color:#16151f}"
       ".lwbig{display:flex;align-items:center;gap:calc(var(--u)*1.2);margin:calc(var(--u)*.9) 0 calc(var(--u)*.5)}.lwbig .lwq{min-width:calc(var(--u)*5);height:calc(var(--u)*5);font-size:calc(var(--u)*3);border-radius:calc(var(--u)*1)}"
       ".lwbig b{display:block;font-size:calc(var(--u)*1.75);color:var(--tx);font-weight:600}.lwbig span{font-size:calc(var(--u)*1.2);color:var(--mu)}"
       ".lwr{display:flex;align-items:center;gap:calc(var(--u)*.8);font-size:calc(var(--u)*1.25);color:var(--mu);margin:calc(var(--u)*.25) 0}"
       ".lwh{font-size:calc(var(--u)*1.05);text-transform:uppercase;letter-spacing:.08em;color:var(--fa,#6f6c80);margin-top:calc(var(--u)*.9)}"
       ".lwp{display:flex;flex-direction:column;margin:calc(var(--u)*.35) 0}.lwp b{color:var(--tx);font-weight:600;font-size:calc(var(--u)*1.3)}.lwp span{color:var(--mu);font-size:calc(var(--u)*1.15)}"
       ".lwt{font-size:calc(var(--u)*1.2);line-height:1.35;color:var(--tx);opacity:.85;margin-top:calc(var(--u)*.8);display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}"
       ".lwf{font-size:calc(var(--u)*1.02);color:var(--fa,#6f6c80);margin-top:auto;padding-top:calc(var(--u)*.6)}"
       ".lwb{display:inline-flex;align-items:center;gap:calc(var(--u)*.5);font-size:calc(var(--u)*1.15);color:var(--mu);white-space:nowrap}.lwb .lwq{min-width:calc(var(--u)*1.8);height:calc(var(--u)*1.8);font-size:calc(var(--u)*1.1)}"
       ".wszl .wssk.lw.on{border-color:#ff9900;color:#ffd08a}")

EN['Lawinenwarndienste'] = 'avalanche warning services'


def apply(rep):
    # Code vor mapPage
    rep("function mapPage(){", CODE.strip() + "\nfunction mapPage(){")
    # CSS
    rep(".wszl .wssk{margin-left:", CSS + "\n.wszl .wssk{margin-left:")
    # Karte: Regionen über Land/Relief, unter Orten/Skigebieten
    rep("if(GEON)g+='<g class=\"wsgel\">'+relSvg(V,k,q)+'</g>';", "if(GEON)g+='<g class=\"wsgel\">'+relSvg(V,k,q)+'</g>';\n g+=lwSvg(k,q);")
    # Chip
    rep("data-k=\"geon\" data-o=\"1\">${TX('⛰ Gelände')}</button>",
        "data-k=\"geon\" data-o=\"1\">${TX('⛰ Gelände')}</button><button class=\"wssk lw ${LWON?'on':''}\" data-a=\"wsx\" data-k=\"lwon\" data-o=\"1\">${TX('⚠ Lawinen')}</button>")
    # Detailbereich: Skigebiet > Lawinenregion > Station
    rep("const dp=S.ski!=null&&SKON&&SKI[S.ski]?skiPanel(SKI[S.ski],ids):",
        "const dp=S.ski!=null&&SKON&&SKI[S.ski]?skiPanel(SKI[S.ski],ids):S.lwr&&LWON?lwPanel(S.lwr):")
    # Stationsdetail (Karte): Warnstufe der Region
    rep("<span>${TX('Neuschnee 24 h')}</span></div></div>\n  ${sp.length?chart(320,80",
        "<span>${TX('Neuschnee 24 h')}</span></div></div>\n  ${lwBadge([sel])?`<div style=\"margin:calc(var(--u)*.2) 0 calc(var(--u)*.4)\">${lwBadge([sel])}</div>`:''}\n  ${sp.length?chart(320,80")
    # Legende
    # Legendenzeile immer mit fester Höhe, damit die Karte beim Umschalten nicht springt (Fabi 18.12.)
    rep("${leg?`<div class=\"wsml2\">${leg}</div>`:''}",
        "<div class=\"wsml2\">${(LWON&&(S.lwr||!leg))?lwLeg():leg||''}</div>")
    rep(".wsml2{display:flex;", ".wsml2{height:calc(var(--u)*5.2);flex:none;align-content:flex-end;overflow:hidden;display:flex;")
    # Bedienung
    rep("else if(k==='geon'){",
        "else if(k==='lwon'){LWON=!LWON;if(!LWON)S.lwr=null;try{localStorage.setItem('austriaSnowAval',LWON?'1':'0')}catch(e){}}"
        "else if(k==='lwr'){if(Date.now()-S.nc<500)return;S.lwr=S.lwr===v?null:v;S.ski=null}else if(k==='geon'){")
    rep("else if(k==='sel'){S.sel=v;S.ski=null}", "else if(k==='sel'){S.sel=v;S.ski=null;S.lwr=null}")
    rep("else if(k==='ski'){if(S.ski!==+v)", "else if(k==='ski'){S.lwr=null;if(S.ski!==+v)")
    # Favoriten-Karten
    rep("letter-spacing:0\">${al?' · '+al+' m':''}</b></div>", "letter-spacing:0\">${al?' · '+al+' m':''}</b><span style=\"margin-left:auto;text-transform:none;letter-spacing:0;font-weight:400\">${lwBadge([id])}</span></div>")
    # Kachel: Warnstufe neben dem Titel
    rep("<div class=\"wsft\">${TX('7 Tage')}</div>", "<div class=\"wsft\">${lwBadge(F)?lwBadge(F)+' · ':''}${TX('7 Tage')}</div>")
    # Konfiguration
    rep(" cfg(c){", " cfg(c){if(c.avalanche!==undefined)LWA=c.avalanche!==false;")
