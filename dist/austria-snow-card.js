/*! austria-snow-card v0.4.4 – Schneehöhen der Lawinenwarndienste (lawinen.at) und Skigebiete mit Pisten, Liften und Live-Status für Home Assistant.
 * Code: MIT-Lizenz. Daten: Messwerte © Lawinenwarndienste der Länder via lawinen.at (live geladen);
 * Skigebiete/Pisten/Lifte © OpenStreetMap-Mitwirkende, OpenSkiMap (ODbL, dist/data/);
 * Live-Status LiftRadar (liftradar.eu, CC BY 4.0, Daten Intermaps); Gelände: AWS Terrain Tiles (Mapzen u. a.).
 * https://github.com/LK3D/austria-snow-card */
const ASC_VER='0.4.4';
(()=>{if(window.austriaSnowCore)return;
let FAVE=null,DEF=['TAUP2','LAWI2'],LANG='de';
const EN={"Neuschnee 24 h": "New snow 24 h", "Änderung 24 h": "Change 24 h", "Luft": "Air", "Oberfläche": "Surface", "Böen": "Gusts", "Stand": "As of", "Sessel": "Chair", "Gondel": "Gondola", "Seilbahn": "Cable car", "Schlepp": "T-bar", "Teller": "Platter", "Seil": "Rope tow", "Förderband": "Carpet", "Standseilbahn": "Funicular", "Kombi": "Combi", "Lifte": "Lifts", "Pisten": "Slopes", "Ganze 4-Berge-Skischaukel · ": "Whole 4-mountain area · ", "Zeile antippen = auf Karte zeigen": "Tap a row = show on map", "Kein Live-Status für dieses Gebiet · Namen aus OpenStreetMap": "No live status for this area · names from OpenStreetMap", "Live-Status nicht erreichbar · Namen aus OpenStreetMap": "Live status unavailable · names from OpenStreetMap", "Lade Live-Status …": "Loading live status …", "Keine": "No", "mit Namen": "with names", "km Pisten": "km of slopes", " · nochmal antippen = hinzoomen": " · tap again to zoom in", "Auf der Karte nicht gefunden · ": "Not found on map · ", "Schnee cm": "Snow cm", "Neu 24 h cm": "New 24 h cm", "⛷ Skigebiet antippen · nochmal antippen = hineinzoomen · dann Pisten und Lifte mit Live-Status": "⛷ Tap a ski area · tap again to zoom in · then slopes and lifts with live status", "OpenStreetMap-Mitwirkende": "OpenStreetMap contributors", "leicht": "easy", "mittel": "intermediate", "schwer": "difficult", "Skiroute": "Ski route", "Piste offen": "Slope open", "Piste zu": "Slope closed", "Lift offen": "Lift open", "Lift zu": "Lift closed", "ohne Status": "no status", "Ganze Karte": "Whole map", "⛷ Skigebiete": "⛷ Ski areas", "⛰ Gelände": "⛰ Terrain", "Lade Verlauf …": "Loading history …", "7 Tage": "7 days", "30 Tage": "30 days", "Verlauf öffnen ›": "Open history ›", "★ Favorit": "★ Favorite", "☆ Favorit": "☆ Favorite", "Am meisten Schnee": "Most snow", " · im Ausschnitt": " · in view", "★ Favoriten": "★ Favorites", "Karte": "Map", "Schneehöhe": "Snow depth", "Punkt antippen · zwei Finger/Mausrad = zoomen · Ringe = Favoriten (max. 4)": "Tap a station · two fingers/mouse wheel = zoom · rings = favorites (max. 4)", "Noch keine Favoriten – auf der Karte eine Station antippen und „☆ Favorit“ wählen (bis zu 4).": "No favorites yet – tap a station on the map and choose “☆ Favorite” (up to 4).", "Wind · 7 Tage": "Wind · 7 days", "Temperatur": "Temperature", "Temperatur · 7 Tage": "Temperature · 7 days", "km/h · ━ Mittel · ┅ Böen": "km/h · ━ mean · ┅ gusts", "Keine Windmessung bei diesen Stationen": "No wind measurement at these stations", "Wind · jetzt": "Wind · now", "━ dieser Winter · ┅ letzter Winter": "━ this winter · ┅ last winter", "keine Vorjahresdaten beim LWD": "no data for last winter", "Winter": "Winter", "Vorjahr": "Last year", "Ins Diagramm tippen oder wischen: Werte an dieser Stelle": "Tap or swipe in the chart: values at that point", "Kein Verlauf verfügbar": "No history available", " entfernt": " removed", "Schon 4 Favoriten – erst einen entfernen": "Already 4 favorites – remove one first", " ist jetzt Favorit": " is now a favorite", "Schnee": "Snow", "Lade …": "Loading …", "cm in 24 h": "cm in 24 h", "Keine Daten von lawinen.at (": "No data from lawinen.at (", "Lade Daten von lawinen.at …": "Loading data from lawinen.at …", " Schneemessstellen · lawinen.at": " snow stations · lawinen.at", "Station": "Station", "Favoriten": "Favorites", "Schnee Österreich": "Snow Austria", "Steiermark": "Styria", "Salzburg": "Salzburg", "Kärnten": "Carinthia", "Tirol": "Tyrol", "Stmk · Sbg · Ktn · Tirol · ": "Styria · Salzburg · Carinthia · Tyrol · ", "⚠ Lawinen": "⚠ Avalanche", "Lawinenwarnstufe": "Avalanche danger", "Stufe": "Level", "gering": "low", "mäßig": "moderate", "erheblich": "considerable", "groß": "high", "sehr groß": "very high", "Neuschnee": "New snow", "Triebschnee": "Wind slab", "Altschnee": "Persistent weak layers", "Nassschnee": "Wet snow", "Gleitschnee": "Gliding snow", "Günstige Situation": "Favourable situation", "Wechten": "Cornices", "Kein ausgeprägtes Problem": "No distinct problem", "Lawinenprobleme": "Avalanche problems", "alle Höhen": "all elevations", "über": "above", "unter": "below", "Waldgrenze": "treeline", "Vormittag": "morning", "Nachmittag": "afternoon", "gültig bis": "valid until", "abgelaufen": "expired", "Lade Lagebericht …": "Loading avalanche bulletin …", "Lagebericht nicht erreichbar": "Avalanche bulletin unavailable", "Kein Lagebericht für diese Region": "No bulletin for this region", "Region antippen = Lagebericht": "Tap a region for the bulletin", "nur Übersicht – vor Touren den vollständigen Lagebericht lesen": "overview only – read the full bulletin before going out", "Tendenz": "Trend", "steigend": "increasing", "gleichbleibend": "steady", "fallend": "decreasing", "Lawinen": "Avalanche", "Höhenabhängig: ": "By elevation: ", "Lawinenwarndienste": "avalanche warning services", "Vollbild": "Full screen"};
const TX=s=>LANG==='en'&&EN[s]!=null?EN[s]:s;
const B='https://lawinen.at/smet/',LANDS=['stm','sbg','ktn','tir'],LN={stm:'Steiermark',sbg:'Salzburg',ktn:'Kärnten',tir:'Tirol'},LS={stm:'Stmk',sbg:'Sbg',ktn:'Ktn',tir:'Tirol'},
COL=['#4f8fe8','#d4852a','#9a6ad6','#3aa58a'],
S={cur:null,curT:0,curL:{},zv:null,gest:0,nc:0,ch:{},lastPg:null,wk:{},wkT:{},yr:{},yrT:{},busy:{},err:'',view:'winter',right:'temp',mode:'fav',mm:'hs',sel:'',peek:'',fl:'',flT:0,favL:null,favLT:0,hosts:new Set(),host:null};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fx=(v,d=0)=>v==null||isNaN(v)?'–':(+v).toFixed(d).replace('.',LANG==='en'?'.':',').replace('-','−');
const sg=(v,d=0)=>v==null||isNaN(v)?'–':(v>0?'+':'')+fx(v,d);
const DIRS=['N','NNO','NO','ONO','O','OSO','SO','SSO','S','SSW','SW','WSW','W','WNW','NW','NNW'];
const dirTx=d=>d==null||isNaN(d)?'':DIRS[Math.round(((d%360)+360)%360/22.5)%16];
const hm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const ping=()=>{S.dirty=1;S.hosts.forEach(h=>{try{h._req&&h._req()}catch(e){}})};
async function getText(url){const r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw new Error(r.status+' '+url);let b=new Uint8Array(await r.arrayBuffer());
 if(b[0]===0x1f&&b[1]===0x8b){b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}return new TextDecoder().decode(b)}
/* SMET (Spezifikation WSL/SLF): Header key = value, danach [DATA] mit Zeitstempel + Spalten; Werte in SI (HS m, TA K, VW m/s, RH 0..1) */
function parseSMET(txt){let F=[],nd=-999,tz=0,mul=[],off=[];const T=[],V=[];let data=false;
 for(const ln of txt.split(/\r?\n/)){if(!data){const m=ln.match(/^\s*([#\w]+)\s*=\s*(.*)$/);if(m){const k=m[1],v=m[2].trim();if(k==='fields')F=v.split(/\s+/);else if(k==='nodata')nd=+v;else if(k==='tz')tz=+v;else if(k==='units_multiplier')mul=v.split(/\s+/).map(Number);else if(k==='units_offset')off=v.split(/\s+/).map(Number);continue}if(/^\s*\[DATA\]/.test(ln)){data=true;continue}if(!/^\d{4}-\d\d-\d\d/.test(ln))continue}
  if(!/^\d{4}-\d\d-\d\d/.test(ln))continue;const c=ln.trim().split(/\s+/);let ds=c[0];if(ds.length===19)ds+=tz?((tz<0?'-':'+')+String(Math.floor(Math.abs(tz))).padStart(2,'0')+':'+String(Math.round(Math.abs(tz)%1*60)).padStart(2,'0')):'Z';
  T.push(Date.parse(ds));for(let i=1;i<F.length;i++){(V[i]=V[i]||[]);let x=+String(c[i]).replace(',','.');x=(isNaN(x)||x===nd)?null:x*(mul[i]==null?1:mul[i])+(off[i]||0);V[i].push(x)}}
 const o={t:T};F.forEach((f,i)=>{if(i)o[f]=V[i]||[]});return o}

/* Stationslisten je Land; Schlüssel: Steiermark ohne Präfix (TAUP2), sonst land:ID (sbg:ABER1) – IDs wiederholen sich zwischen Ländern */
async function loadCur(){if(S.busy.cur||Date.now()-S.curT<6e5)return;S.busy.cur=1;let ok=0,er='';
 const r=await Promise.all(LANDS.map(l=>getText(B+l+'/stations_'+l+'.geojson').then(t=>[l,JSON.parse(t)],e=>{console.warn('austria-snow cur',l,e);er=String(e&&e.message||e);return[l,null]})));
 const m=Object.assign({},S.cur||{});for(const [l,j] of r){if(!j)continue;ok++;for(const k in m)if(m[k]._l===l&&!m[k]._lt)delete m[k];(j.features||[]).forEach(f=>{const p=f.properties||{};if(!p.shortName)return;p._c=(f.geometry||{}).coordinates||[];p._l=l;m[l==='stm'?p.shortName:l+':'+p.shortName]=p})}
 if(ok){dupMark(m);S.cur=m;S.err=''}else S.err=er;S.curT=ok===LANDS.length?Date.now():Date.now()-6e5+12e4;S.busy.cur=0;ping()}
/* LWD Tirol: eigene Stationen nur über die EAWS-Stationsliste (avalanche.report, ~1,4 MB) – nur laden, wenn Karte offen oder ein Tirol-LWD-Favorit gesetzt ist; alle 30 min */
const LIN='https://avalanche.report/eaws_weather_stations/linea.geojson';
function dupMark(m){const L=Object.values(m).filter(p=>p._lt&&p._c&&p._c.length>1);for(const k in m){const p=m[k];if(p._lt||p._l!=='tir'||!p._c)continue;p._dup=L.some(q=>Math.abs(q._c[0]-p._c[0])<0.012&&Math.abs(q._c[1]-p._c[1])<0.008)}}
async function loadLin(){if(!S.cur||S.busy.lin||Date.now()-(S.linT||0)<18e5)return;if(S.mode!=='map'&&!favs().concat(S.peek?[S.peek]:[]).some(x=>/^lt:/.test(x)))return;S.busy.lin=1;
 try{const j=JSON.parse(await getText(LIN)),m=Object.assign({},S.cur);for(const k in m)if(m[k]._lt)delete m[k];let n=0;
  (j.features||[]).forEach(f=>{const p=f.properties||{};if(p.dataProviderID!=='ALBINA'||!/^LWD Tirol/.test(p.operator||''))return;const c=(f.geometry||{}).coordinates||[];if(c.length<2)return;
   const q={name:p.name,shortName:p.shortName||f.id,operator:p.operator,HS:p.HS,HSD_24:p.HSD_24,HSD_72:p.HSD_72,TA:p.TA,TSS:p.TSS,RH:p.RH,VW:p.VW,VW_MAX:p.VW_MAX,DW:p.DW,date:p.date,dataURLs:p.dataURLs,_c:c,_l:'tir',_lt:1};m['lt:'+q.shortName]=q;n++});
  dupMark(m);S.cur=m;S.linN=n;S.linE='';S.linT=Date.now()}catch(e){console.warn('austria-snow linea',e);S.linE=String(e&&e.message||e);S.linT=Date.now()-18e5+3e5}S.busy.lin=0;ping()}
function url(id,j){const p=P(id),u=(p.dataURLs||[])[j],x=String(id).split(':');return u||B+(x.length>1?x[0]:'stm')+'/'+(j?'jahr/':'woche/')+x.pop()+'.smet.gz'}
async function loadOne(kind,id){const k=kind+id,age=kind==='wk'?18e5:108e5;if(!id||S.busy[k]||Date.now()-(S[kind+'T'][id]||0)<age)return;S.busy[k]=1;
 try{S[kind][id]=parseSMET(await getText(url(id,kind==='wk'?0:1)));S[kind+'T'][id]=Date.now()}catch(e){console.warn('austria-snow',id,e);S[kind+'T'][id]=Date.now()-age+12e4}S.busy[k]=0;ping()}
const P=id=>(S.cur||{})[id]||{};
const nm=id=>String(P(id).name||id).replace(/ (Schnee|Wind)messstation\b/,'').replace(/ Schneemessstation/,'').replace(/^(Wlv|Oebb|Grohag) /,'').replace(/[ _](Schneemessfeld|Windmessfeld|Schneestation|Windstation|Schnee|Wind|Hauptmessfeld)$/,'').replace(/_/g,' ');
const sn=id=>{const n=nm(id),w=n.split(' ');return n.length>16&&w.length>1?w.slice(1).join(' '):n};
const hasHS=id=>P(id).HS!=null;
const wid=id=>{const p=P(id);if(p.VW!=null)return id;const o=id.replace(/2$/,'1');return o!==id&&P(o).VW!=null?o:null};
function favs(){const h0=S.host&&S.host._h,st0=h0&&h0.states&&h0.states[FAVE];if(S.favL&&st0&&st0.state===S.favL.join(','))S.favL=null;if(S.favL&&Date.now()-S.favLT<2e4)return S.favL;const h=S.host&&S.host._h,st=h&&h.states&&h.states[FAVE];let a;
 if(st&&st.state!=null&&st.state!=='unknown'&&st.state!=='unavailable')a=String(st.state).split(/[ ,;]+/).filter(Boolean);
 else{try{a=JSON.parse(localStorage.getItem('austriaSnowFav')||'null')}catch(e){}if(!Array.isArray(a))a=DEF}
 return a.filter((x,i)=>a.indexOf(x)===i).slice(0,4)}
function setFavs(a){S.favL=a;S.favLT=Date.now();const h=S.host&&S.host._h;
 if(h&&h.states&&h.states[FAVE])h.callService('input_text','set_value',{entity_id:FAVE,value:a.join(',')});else try{localStorage.setItem('austriaSnowFav',JSON.stringify(a))}catch(e){}ping()}
const colOf=(id,L)=>COL[Math.max(0,(L||favs()).indexOf(id))%4];
/* Reihe aus SMET: [t, Wert] mit Umrechnung, ausgedünnt */
function ser(d,key,f,from,step){if(!d||!d[key])return[];const o=[];let last=-1e15;for(let i=0;i<d.t.length;i++){const t=d.t[i],v=d[key][i];if(t<from||v==null)continue;if(t-last<step&&i<d.t.length-1)continue;last=t;o.push([t,f(v)])}return o}
const cm=v=>v*100,deg=v=>v-273.15,kmh=v=>v*3.6;
function chart(W,H,sets,o){const L=52,R=o.lab?92:10,T=8,Bt=24,w=W-L-R,h=H-T-Bt,t1=o.to||Math.ceil(Date.now()/6e5)*6e5,t0=o.to?o.from:Math.floor(o.from/6e5)*6e5;let mn=o.min,mx=o.max;
 const all=sets.flatMap(s=>s.d.map(q=>q[1]));if(all.length&&o.fit){mn=Math.max(0,Math.min(...all)-10);mx=Math.max(...all)+10}else if(all.length){if(o.auto){mn=Math.min(mn,Math.floor(Math.min(...all)/o.step)*o.step);mx=Math.max(mx,Math.ceil(Math.max(...all)/o.step)*o.step)}else mx=Math.max(mx,Math.ceil(Math.max(...all)/o.step)*o.step)}
 if(mx-mn>o.step*6)o.step=Math.ceil((mx-mn)/5/o.step)*o.step;
 const x=t=>L+(t-t0)/(t1-t0)*w,y=v=>T+(1-(v-mn)/(mx-mn||1))*h;let s=`<svg class="wsg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet"${o.id?` data-ch="${o.id}"`:''}>`;if(o.id)S.ch[o.id]={W,H,L,w,T,h,t0,t1,mn,mx,u:o.unit||'',sets:sets.filter(q=>q.d.length)};
 for(let v=mn;v<=mx+1e-9;v+=o.step)s+=`<line x1="${L}" x2="${L+w}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" stroke="${v===0&&o.zero?'#55536a':'#2a2939'}"/><text x="${L-7}" y="${(y(v)+4).toFixed(1)}" text-anchor="end">${fx(v)}${o.unit||''}</text>`;
 const days=(t1-t0)/864e5,dstep=days>60?14:days>12?7:days>4?2:1,d0=new Date(t0);d0.setHours(0,0,0,0);d0.setDate(d0.getDate()+1);if(dstep>=7)while(d0.getDay()!==1)d0.setDate(d0.getDate()+1);
 for(const d=new Date(d0);d.getTime()<t1-864e5*dstep*.35;d.setDate(d.getDate()+dstep))s+=`<text x="${x(d.getTime()).toFixed(1)}" y="${H-6}" text-anchor="middle">${d.getDate()}.${d.getMonth()+1}.</text>`;
 const ends=[];sets.forEach(q=>{if(!q.d.length)return;const p=q.d.map((a,i)=>(i?'L':'M')+x(a[0]).toFixed(1)+' '+y(a[1]).toFixed(1)).join('');
  if(q.fill)s+=`<path d="${p}L${x(q.d[q.d.length-1][0]).toFixed(1)} ${y(mn)}L${x(q.d[0][0]).toFixed(1)} ${y(mn)}Z" fill="${q.c}" opacity=".12"/>`;
  s+=`<path d="${p}" fill="none" stroke="${q.c}" stroke-width="${q.dash?1.4:2.2}" ${q.dash?'stroke-dasharray="3 3" opacity=".8"':''} stroke-linejoin="round"/>`;
  if(!q.dash){const e=q.d[q.d.length-1];s+=`<circle cx="${x(e[0]).toFixed(1)}" cy="${y(e[1]).toFixed(1)}" r="4.5" fill="${q.c}" stroke="#1a1828" stroke-width="2"/>`;if(o.lab&&q.n)ends.push([y(e[1]),q.n,x(e[0])])}});
 ends.sort((a,b)=>a[0]-b[0]);for(let i=1;i<ends.length;i++)if(ends[i][0]-ends[i-1][0]<15)ends[i][0]=ends[i-1][0]+15;
 ends.forEach(([yy,n,xx])=>s+=`<text x="${xx+10}" y="${(yy+4).toFixed(1)}" class="wsn">${esc(n)}</text>`);
 if(o.id&&S.ro&&S.ro.id===o.id&&Date.now()-S.ro.T<2e4)s+=ovl(o.id,S.ro.t);
 return s+'</svg>'}
const CSS=`<style>
.wsmv .wsgel{display:none}
.wsp{display:flex;flex-direction:column;gap:calc(var(--u)*1.4);height:100%;min-height:0}
.wsr{display:flex;gap:calc(var(--u)*1.6)}
.wsc{flex:1;padding:calc(var(--u)*1.5) calc(var(--u)*2)!important;border-radius:calc(var(--u)*2.2)}
.wsk{font-size:calc(var(--u)*1.2);letter-spacing:.12em;text-transform:uppercase;color:var(--mu);font-weight:600;display:flex;align-items:center;gap:calc(var(--u)*.8)}
.wsd{display:inline-block;width:calc(var(--u)*1.1);height:calc(var(--u)*1.1);border-radius:50%;background:var(--c);flex:none}
.wsm{display:flex;align-items:center;gap:calc(var(--u)*2.2);margin-top:calc(var(--u)*.6)}
.wsb{font-size:calc(var(--u)*4.6);font-weight:300;line-height:1}.wsb small{font-size:calc(var(--u)*2);color:var(--mu);margin-left:calc(var(--u)*.4)}
.wsn24{text-align:center;padding:calc(var(--u)*.5) calc(var(--u)*1.4);border-radius:calc(var(--u)*1.2);background:rgba(79,143,232,.16)}.wsn24 b{display:block;font-size:calc(var(--u)*2.6);font-weight:400}.wsn24 b small{font-size:calc(var(--u)*1.4);color:var(--mu);margin-left:calc(var(--u)*.3)}.wsn24 span{font-size:calc(var(--u)*1.2);color:var(--mu);white-space:nowrap}
.wsi{font-size:calc(var(--u)*1.4);color:var(--mu);line-height:1.55;white-space:nowrap}.wsi b{color:var(--tx);font-weight:600}
.wsch{flex:1;min-height:0;display:flex;gap:calc(var(--u)*1.8);padding:calc(var(--u)*1.4) calc(var(--u)*1.8)!important}
.wsl{flex:1.9;min-width:0;display:flex;flex-direction:column}.wsrt{flex:1;min-width:0;display:flex;flex-direction:column;border-left:1px solid var(--bd);padding-left:calc(var(--u)*1.8)}
.wsh{display:flex;justify-content:space-between;align-items:center;min-height:calc(var(--u)*3.6)}
.wsseg{display:flex;background:rgba(0,0,0,.25);border:1px solid var(--bd);border-radius:calc(var(--u)*1.8);padding:calc(var(--u)*.3)}
.wsseg button{all:unset;cursor:pointer;padding:calc(var(--u)*.6) calc(var(--u)*1.5);border-radius:calc(var(--u)*1.4);font-size:calc(var(--u)*1.35);color:var(--mu)}.wsseg button.on{background:var(--sf2);color:var(--tx)}
.wsg{width:100%;flex:1;min-height:0;display:block}.wsg text{fill:var(--fa,#8f8ca0);font-size:12px;font-family:inherit}.wsg .wsn{fill:var(--tx);font-size:13px}
.wsw{display:flex;gap:calc(var(--u)*1)}.wswt{flex:1;min-width:0;display:flex;align-items:center;gap:calc(var(--u)*.8);padding:calc(var(--u)*.6) calc(var(--u)*1);border:1px solid var(--bd);border-radius:calc(var(--u)*1.4);background:rgba(0,0,0,.2);white-space:nowrap}
.wswt svg{width:calc(var(--u)*3.6);height:calc(var(--u)*3.6);flex:none}.wswt div{min-width:0;font-size:calc(var(--u)*1.2);color:var(--mu)}.wswt b{font-size:calc(var(--u)*1.8);font-weight:400;color:var(--tx)}
.wsrt .wsg{flex:none;height:auto;margin-top:calc(var(--u)*1)}.wsleg{font-size:calc(var(--u)*1.1);color:var(--mu);margin:0 0 calc(var(--u)*.6) calc(var(--u)*4)}
.wsmsg{color:var(--mu);font-size:calc(var(--u)*1.5);padding:calc(var(--u)*2)}
.wst{display:flex;flex-direction:column;gap:calc(var(--u)*.5);text-align:left}.wst .wsrow{display:flex;gap:calc(var(--u)*2)}
.wst .wsv{flex:1;min-width:0}.wst .wsv b{font-size:calc(var(--u)*3);font-weight:300}.wst .wsv b small{font-size:calc(var(--u)*1.5);color:var(--mu);margin-left:calc(var(--u)*.3)}
.wst .wsv div{font-size:calc(var(--u)*1.2);color:var(--mu);margin-left:calc(var(--u)*1.9);white-space:nowrap}.wst .wsv .wsns{color:#cfe0ff;font-size:calc(var(--u)*1.3)}
.wst .wsg{height:calc(var(--u)*6);flex:none}.wsq{display:none;float:right;text-transform:none;letter-spacing:0;color:#cfe0ff;font-weight:400}.blk.snow.c1{padding-top:calc(var(--u)*.9)!important;padding-bottom:calc(var(--u)*.9)!important}.snow.c1 .wsg,.snow.c1 .wsft,.snow.c1 .wsv div{display:none}.snow.c1 .wst{flex-direction:row;align-items:center;gap:calc(var(--u)*1.2)}.snow.c1 .wst .lbl{display:block;order:2;margin:0 0 0 auto;text-align:right;line-height:1.12;white-space:nowrap}.snow.c1 .wsq{display:block;float:none}.snow.c1 .wsrow{gap:calc(var(--u)*1.4)}.snow.c1 .wsv{flex:none}.snow.c1 .wsv b{font-size:calc(var(--u)*2.5);line-height:1.1;white-space:nowrap}.blk.snow.c2{display:none}.side.wsnoh .hint{display:none}.wst .wsft{font-size:calc(var(--u)*1.1);color:var(--mu);text-align:right}

.wstb{display:flex;align-items:center;gap:calc(var(--u)*1.4);min-height:calc(var(--u)*3.6)}.wstb .wsx2{margin-left:auto;font-size:calc(var(--u)*1.2);color:var(--fa,#8f8ca0)}
.wspk{display:flex;align-items:center;gap:calc(var(--u)*.8);padding:calc(var(--u)*.6) calc(var(--u)*1.4);border-radius:calc(var(--u)*1.6);background:var(--sf2);font-size:calc(var(--u)*1.35)}
.wsfb{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:calc(var(--u)*.6);padding:calc(var(--u)*1.1) calc(var(--u)*1.4);border-radius:calc(var(--u)*1.4);font-size:calc(var(--u)*1.45);font-weight:600;flex:1;text-align:center}
.wsfb.pr{background:var(--sf2);color:var(--tx)}.wsfb.st{border:1px solid #e2a33c;color:#e2a33c}.wsfb.st.on{background:#e2a33c;color:#1a1828}
.wsmap{flex:1;min-width:0;position:relative;padding:calc(var(--u)*1.2) calc(var(--u)*1.4)!important;display:flex;flex-direction:column}
.wsmap svg{flex:1;min-height:0;width:100%;display:block}.wsmap svg text{font-family:inherit}
.wsdp{width:calc(var(--u)*36);flex:none;padding:calc(var(--u)*1.8) calc(var(--u)*2)!important;display:flex;flex-direction:column;gap:calc(var(--u)*.6);overflow:hidden}
.wsdp .wsg{flex:none;height:calc(var(--u)*7)}
.wsmap svg [data-a]{transition:none!important}.wsmap svg [data-a]:active{transform:none!important}
.wsml{display:flex;gap:calc(var(--u)*1.1);align-items:center;font-size:calc(var(--u)*1.15);color:var(--mu);flex-wrap:wrap}.wsml i{display:inline-block;width:calc(var(--u)*1.1);height:calc(var(--u)*1.1);border-radius:50%;margin-right:calc(var(--u)*.4);vertical-align:-1px}
.wstop{display:flex;justify-content:space-between;font-size:calc(var(--u)*1.35);color:var(--tx);padding:calc(var(--u)*.45) 0;border-top:1px solid var(--bd);cursor:pointer}.wstop span{color:var(--mu)}
.wsfl{font-size:calc(var(--u)*1.2);color:#e2a33c;min-height:calc(var(--u)*1.5)}
.wsr.n3 .wsi,.wsr.n4 .wsi{display:none}.wsr .wsc{min-width:0;overflow:hidden}.wsr.n3 .wsb,.wsr.n4 .wsb{font-size:calc(var(--u)*3.8)}.wsr.n4 .wsm{gap:calc(var(--u)*1.4)}.wsr.n4 .wsc{padding:calc(var(--u)*1.3) calc(var(--u)*1.5)!important}
.wsr.n3 .wsk b,.wsr.n4 .wsk b{display:none}
.wst .wsrow.n3,.wst .wsrow.n4{display:grid;grid-template-columns:1fr 1fr;row-gap:calc(var(--u)*.6)}
.snow.c1 .wsrow.n3,.snow.c1 .wsrow.n4{display:flex}.snow.c1.nn .wst .lbl{display:none}.snow.c1.nn .wsv b{font-size:calc(var(--u)*2.2)}.snow.c1.nn .wsrow{gap:calc(var(--u)*1.1)}.snow.c1.nn .wsv b small{display:none}.snow.c1.nn .wsv:last-child b small{display:inline}.snow.c1.nn .wsd{margin-right:calc(var(--u)*.5)!important}.snow.c1.nn .wst{overflow:hidden}
.wsx1{display:none;font-size:calc(var(--u)*1.2);color:#cfe0ff;margin-left:calc(var(--u)*.4)}.snow.c1.nn .wsx1{display:inline}
.wszb{position:absolute;right:calc(var(--u)*1.4);top:calc(var(--u)*1.2);display:flex;flex-direction:column;gap:calc(var(--u)*.6)}.wszb button,.wszl button{all:unset;cursor:pointer;text-align:center;background:rgba(30,29,44,.92);border:1px solid var(--bd);color:var(--tx)}.wslr{display:flex;flex-wrap:wrap;gap:calc(var(--u)*.4) calc(var(--u)*1.4);align-items:baseline;margin-top:calc(var(--u)*.8);font-size:calc(var(--u)*1.35);color:var(--mu)}.wslr b{font-size:calc(var(--u)*2);font-weight:400;color:#7ee0a0}.wslr i{font-style:normal;font-size:calc(var(--u)*1.1);color:var(--fa,#6f6c80);flex-basis:100%}
.lwq{display:inline-grid;place-items:center;min-width:calc(var(--u)*2.1);height:calc(var(--u)*2.1);padding:0 calc(var(--u)*.3);box-sizing:border-box;border-radius:calc(var(--u)*.5);font-style:normal;font-weight:700;font-size:calc(var(--u)*1.25);color:#16151f}.lwbig{display:flex;align-items:center;gap:calc(var(--u)*1.2);margin:calc(var(--u)*.9) 0 calc(var(--u)*.5)}.lwbig .lwq{min-width:calc(var(--u)*5);height:calc(var(--u)*5);font-size:calc(var(--u)*3);border-radius:calc(var(--u)*1)}.lwbig b{display:block;font-size:calc(var(--u)*1.75);color:var(--tx);font-weight:600}.lwbig span{font-size:calc(var(--u)*1.2);color:var(--mu)}.lwr{display:flex;align-items:center;gap:calc(var(--u)*.8);font-size:calc(var(--u)*1.25);color:var(--mu);margin:calc(var(--u)*.25) 0}.lwh{font-size:calc(var(--u)*1.05);text-transform:uppercase;letter-spacing:.08em;color:var(--fa,#6f6c80);margin-top:calc(var(--u)*.9)}.lwp{display:flex;flex-direction:column;margin:calc(var(--u)*.35) 0}.lwp b{color:var(--tx);font-weight:600;font-size:calc(var(--u)*1.3)}.lwp span{color:var(--mu);font-size:calc(var(--u)*1.15)}.lwt{font-size:calc(var(--u)*1.2);line-height:1.35;color:var(--tx);opacity:.85;margin-top:calc(var(--u)*.8);display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}.lwf{font-size:calc(var(--u)*1.02);color:var(--fa,#6f6c80);margin-top:auto;padding-top:calc(var(--u)*.6)}.lwb{display:inline-flex;align-items:center;gap:calc(var(--u)*.5);font-size:calc(var(--u)*1.15);color:var(--mu);white-space:nowrap}.lwb .lwq{min-width:calc(var(--u)*1.8);height:calc(var(--u)*1.8);font-size:calc(var(--u)*1.1)}.wszl .wssk.lw.on{border-color:#ff9900;color:#ffd08a}
.wszl .wssk{margin-left:calc(var(--u)*.6);color:var(--mu)}.wszl .wssk.on{border-color:#8fa6c8;color:#cfe0ff}
.wsvl{position:absolute;left:calc(var(--u)*2.2);top:calc(var(--u)*6.6);display:flex;flex-direction:column;padding:calc(var(--u)*.7) calc(var(--u)*.9);background:rgba(22,21,31,.82);border:1px solid var(--bd);border-radius:calc(var(--u)*1);font-size:calc(var(--u)*1.1);color:var(--mu);pointer-events:none}
.wsvl div{display:flex;align-items:center;gap:calc(var(--u)*.6);height:calc(var(--u)*2.3)}.wsvl i{width:calc(var(--u)*1.2);align-self:stretch}.wsvl div:nth-child(2) i{border-radius:3px 3px 0 0}.wsvl div:last-child i{border-radius:0 0 3px 3px}
.wsvl b{font-weight:600;color:var(--tx);font-size:calc(var(--u)*1.05);margin-bottom:calc(var(--u)*.4)}
.wsml2{height:calc(var(--u)*5.2);flex:none;align-content:flex-end;overflow:hidden;display:flex;gap:calc(var(--u)*.4) calc(var(--u)*1.3);align-items:center;flex-wrap:wrap;font-size:calc(var(--u)*1.15);color:var(--mu);min-height:calc(var(--u)*2.2)}.wsml2 span{display:inline-flex;align-items:center;white-space:nowrap}
.wsml2 svg{width:calc(var(--u)*2.8);height:calc(var(--u)*1.4);margin-right:calc(var(--u)*.45);flex:none}.wsml2 .sep{width:1px;height:calc(var(--u)*1.6);background:var(--bd)}.wsml2 .at{margin-left:auto;font-size:calc(var(--u)*.95);color:var(--fa,#6f6c80)}
.wsll{flex:1;min-height:0;overflow-y:auto;margin:0 calc(var(--u)*-.6);padding:0 calc(var(--u)*.6);overscroll-behavior:contain;touch-action:pan-y}
.wsli{display:flex;align-items:center;gap:calc(var(--u)*.7);font-size:calc(var(--u)*1.3);color:var(--tx);padding:calc(var(--u)*.55) calc(var(--u)*.4);border-top:1px solid var(--bd);cursor:pointer}.wsli.wzu{color:var(--mu)}.wsli.hl{background:rgba(255,216,74,.13);border-radius:calc(var(--u)*.6)}
.wsli .st{width:calc(var(--u)*1.6);text-align:center;flex:none;font-size:calc(var(--u)*1.25)}.wsli .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wsli .ty{font-size:calc(var(--u)*1.05);color:var(--fa,#6f6c80)}.wsli .df{width:calc(var(--u)*1);height:calc(var(--u)*1);border-radius:50%;flex:none}
.wsdp .wsseg button{padding:calc(var(--u)*.6) calc(var(--u)*1.2)}
.wszb button{width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);line-height:calc(var(--u)*4.4);border-radius:calc(var(--u)*1.2);font-size:calc(var(--u)*2.4)}
.wszl{position:absolute;left:calc(var(--u)*1.4);top:calc(var(--u)*1.2);display:flex;gap:calc(var(--u)*.5)}.wszl button{padding:calc(var(--u)*.5) calc(var(--u)*1.1);border-radius:calc(var(--u)*1.2);font-size:calc(var(--u)*1.2);color:var(--mu)}
svg[data-ch]{touch-action:pan-y;cursor:crosshair}.wsxh text{font-size:12px;fill:var(--tx)}
.wswl{display:flex;flex-direction:column;gap:calc(var(--u)*.5);width:100%}.wswl div{display:flex;align-items:center;gap:calc(var(--u)*.8);font-size:calc(var(--u)*1.3);color:var(--mu);white-space:nowrap}.wswl b{margin-left:auto;color:var(--tx);font-weight:500}.wswl span:last-child{width:calc(var(--u)*7);text-align:right}
</style>`;
const ns=p=>p.HSD_24==null?null:Math.max(0,p.HSD_24*100);
function stCard(id,c){const p=P(id),al=(p._c||[])[2];return`<div class="card wsc" style="--c:${c}"><div class="wsk"><span class="wsd"></span>${esc(sn(id))}<b style="font-weight:600;text-transform:none;letter-spacing:0">${al?' · '+al+' m':''}</b><span style="margin-left:auto;text-transform:none;letter-spacing:0;font-weight:400">${lwBadge([id])}</span></div>
 <div class="wsm"><div class="wsb">${fx(p.HS!=null?p.HS*100:null)}<small>cm</small></div><div class="wsn24"><b>${fx(ns(p))}<small>cm</small></b><span>${TX('Neuschnee 24 h')}</span></div>
 <div class="wsi">${TX('Änderung 24 h')} <b>${sg(p.HSD_24!=null?p.HSD_24*100:null)}</b> · 72 h <b>${sg(p.HSD_72!=null?p.HSD_72*100:null)} cm</b><span class="wsi2"><br>${TX('Luft')} ${fx(p.TA!=null?deg(p.TA):null,1)}° · ${TX('Oberfläche')} ${fx(p.TSS!=null?deg(p.TSS):null)}° · ${fx(p.RH!=null?p.RH*100:null)} % Feuchte</span></div></div></div>`}
function windTile(id,c){const p=P(id),d=p.DW;return`<div class="wswt"><svg viewBox="-23 -23 46 46"><circle r="21" fill="none" stroke="#3a3850" stroke-width="1.5"/><text x="0" y="-12" text-anchor="middle" style="font-size:8px;fill:var(--mu)">N</text>${d!=null?`<g transform="rotate(${d+180})"><path d="M0 -15 L5 4 L0 0 L-5 4 Z" fill="var(--tx)"/></g>`:''}</svg>
 <div><span class="wsd" style="--c:${c};width:calc(var(--u)*.9);height:calc(var(--u)*.9);margin-right:calc(var(--u)*.5)"></span>${esc(sn(id))}<br><b>${fx(p.VW!=null?kmh(p.VW):null)}</b> km/h ${dirTx(d)}<br>${TX('Böen')} ${fx(p.VW_MAX!=null?kmh(p.VW_MAX):null)} km/h</div></div>`}
const seg=(k,opts,cur)=>`<div class="wsseg">${opts.map(([v,n])=>`<button class="${v===cur?'on':''}" data-a="wsx" data-k="${k}" data-o="${v}">${n}</button>`).join('')}</div>`;
function standOf(ids){const t=Math.max(0,...ids.map(id=>Date.parse(String(P(id).date||'').replace(' ','T'))||0));return t?TX('Stand')+' '+hm(t):''}
/* ---------- Karte (Stmk, Sbg, Ktn, Tirol) ---------- */
/* Skigebiete Steiermark: OpenSkiMap (© OpenStreetMap-Mitwirkende, ODbL), Stand 18.12.2026, vorprojiziert. [Name, Pisten-km, Lifte, min m, max m, cx, cy, Umriss] */
const SKI=[["Planai & Hochwurzen",68,26,743,1901,482.5,201.7,"M482.2 199.5L483.8 201.8L486.6 203.8L489.2 204.8L492.4 203.5L491.9 202.6L491.0 202.3L489.4 204.0L488.7 203.6L489.3 202.5L488.8 200.9L485.6 198.6L480.6 199.4L479.9 200.3L478.4 201.7L475.9 201.9L475.1 200.6L473.3 200.0L475.5 202.2L477.2 205.6L478.0 203.7L480.1 202.1L478.8 201.7Z"],["Kreischberg",40,11,863,2116,533.2,259.2,"M535.7 255.8L533.9 258.4L530.2 262.1L530.0 260.3L527.9 261.1L530.2 263.0L531.3 264.7L532.5 264.4L533.1 263.4L533.1 260.4L536.7 255.9Z"],["Tauplitz / Bad Mitterndorf",37,18,921,1964,522.2,162.0,"M524.3 164.4L525.9 165.7L526.7 165.5L525.2 160.1L527.5 158.8L527.1 158.3L524.0 157.7L521.6 158.4L519.5 158.2L518.6 158.6L519.1 161.4L519.7 162.2L517.1 166.4L517.7 167.4L520.0 167.3L521.3 164.5Z"],["Turracher Höhe",35,15,1392,2193,507.7,290.1,"M505.6 292.0L506.7 291.7L508.0 292.6L508.6 291.8L510.8 291.0L511.1 288.8L510.1 286.8L508.1 288.6L507.4 290.2L506.2 289.8L505.6 288.7L504.8 288.7Z"],["Hauser Kaibling",32,11,724,2004,494.7,200.4,"M493.7 195.8L493.5 201.0L494.0 201.8L492.2 203.7L492.4 204.2L493.3 204.1L493.3 203.7L495.7 205.4L495.0 203.7L495.0 202.5L495.8 202.2L497.1 197.5L496.2 194.7Z"],["Reiteralm",28,13,771,1858,471.5,202.9,"M470.8 206.0L472.2 204.9L473.6 202.2L473.5 199.7L471.3 199.2L470.2 200.8L469.8 205.0Z"],["Riesneralm – Donnersbachwald",27,8,966,1819,538.4,202.0,"M539.2 200.0L537.5 199.9L536.6 200.9L536.6 203.9L537.3 204.1L540.5 202.6L541.1 201.5L540.8 200.0Z"],["Lachtal",25,10,1572,2199,572.8,224.1,"M571.5 225.7L573.2 226.5L575.3 226.2L574.8 221.2L574.3 221.3L573.3 223.3L571.3 221.8L570.2 222.4L570.6 224.6Z"],["Stuhleck – Semmering",22,12,800,1767,759.4,159.6,"M757.7 155.9L757.3 156.9L759.9 162.7L759.9 164.3L762.8 163.5L760.0 160.5L760.0 157.3Z"],["Loser-Altaussee",22,10,854,1765,493.6,146.8,"M488.9 148.1L490.5 148.5L490.6 146.6L492.3 147.8L494.4 148.1L496.2 147.2L497.9 145.4L497.8 144.7L496.6 145.9L495.7 145.6L495.8 146.9L494.7 147.1L490.0 145.7L488.9 145.9Z"],["Ramsau am Dachstein",21,10,1131,1494,475.6,191.4,"M472.9 194.9L476.6 195.8L478.9 193.2L482.2 192.0L481.5 190.7L475.3 190.2L474.4 189.6L474.7 188.5L474.1 187.5L472.8 187.6L472.3 188.6L472.4 194.3Z"],["Präbichl",19,8,1073,1793,652.2,174.2,"M652.0 171.7L651.2 173.3L652.4 173.5L652.5 174.2L651.1 173.9L650.2 175.2L652.1 174.9L652.5 175.8L653.6 175.3L652.3 174.8L653.6 173.3L652.8 172.7L652.6 171.7Z"],["Aflenzer Bürgeralm",18,7,858,1798,688.2,165.3,"M686.2 164.3L687.6 168.3L688.4 168.7L689.1 168.1L689.2 167.2L688.3 164.3L689.0 162.4L688.4 161.6L687.5 161.7Z"],["Planneralm",14,6,1589,1957,552.1,196.8,"M552.5 195.4L551.0 196.2L551.4 198.9L552.1 198.7L553.4 196.5L553.1 195.5Z"],["Grebenzen",13,7,1004,1869,568.0,263.5,"M565.9 261.1L568.4 265.5L569.0 268.8L569.3 265.3L569.3 262.3L568.2 262.5Z"],["Galsterberg",13,5,1136,1976,507.0,198.9,"M506.7 196.1L506.3 196.5L506.8 199.4L506.1 201.3L506.7 202.1L508.0 200.0L507.7 198.8L508.1 198.1Z"],["Weinebene",13,8,1598,1843,658.7,307.9,"M659.8 306.4L658.6 306.5L657.5 307.7L657.4 309.0L658.1 309.6L658.9 309.6L658.7 308.6L660.0 307.2Z"],["Mariazell – Bürgeralpe",11,6,870,1256,700.6,122.3,""],["Salzstiegl",10,6,1293,1705,640.8,263.4,""],["Mönichkirchen – Mariensee",9,5,861,1428,791.8,174.3,"M788.2 174.3L794.3 175.6L794.6 175.2L793.7 174.7L792.1 173.8L790.3 171.5Z"],["Semmering Hirschenkogel",9,2,990,1328,767.9,152.8,"M766.9 152.6L768.9 154.3L768.8 152.3L767.9 151.8Z"],["Rieseralm",9,5,1321,1606,605.1,257.3,"M605.2 258.2L607.0 256.9L604.7 256.9L604.3 257.6Z"],["Hohentauern",8,5,1242,1724,587.7,191.9,"M588.7 190.7L586.3 192.3L586.6 192.5L588.4 193.2Z"],["Brunnalm – Hohe Veitsch",8,5,1058,1423,713.6,151.3,"M712.8 151.6L714.6 151.9L714.3 151.0L713.7 150.2L712.9 150.4Z"],["Gaberl",7,2,1302,1549,647.3,254.9,"M646.5 254.5L647.0 255.7L647.6 255.8L648.5 254.8L647.7 253.8Z"],["Niederalpl",7,5,1054,1418,708.9,142.1,"M710.3 142.5L707.9 140.9L706.7 141.7L708.0 142.5Z"],["Gaaler Lifte",6,3,861,1224,615.2,224.5,"M614.9 224.9L615.2 225.4L616.5 223.5L615.3 223.8L614.5 224.2Z"],["Modriach-Winkel Hoislifte",5,4,1013,1175,668.0,286.1,"M668.5 285.6L667.5 285.4L667.6 287.0L668.2 286.8Z"],["Seeberg / Seewiesen",5,2,1158,1403,695.6,153.2,"M694.6 152.4L695.4 152.9L695.6 154.1L696.5 154.1L696.3 153.0Z"],["Teichalm Lifte",4,4,1174,1415,718.3,207.9,"M717.5 208.1L718.5 208.5L718.9 207.8L718.5 206.9Z"],["Turnau",4,5,776,1240,703.8,167.2,""],["Sonnberglifte Wald am Schoberpass",4,3,851,1145,614.0,185.8,""],["Arabichl",4,1,1369,1508,778.3,163.7,"M778.2 163.2L777.6 163.6L778.7 164.3Z"],["Kaiserau",3,5,1133,1369,589.2,172.2,"M589.3 171.5L587.2 172.3L589.4 172.7L589.7 173.2L590.7 172.8Z"],["Hauereck – St. Kathrein am Hauenstein",3,2,996,1302,749.9,175.2,"M750.3 176.3L749.6 174.1L749.5 175.2Z"],["Familienschiberg St. Jakob im Walde",3,3,1010,1190,761.8,181.7,"M761.4 181.4L762.3 182.1L762.3 181.6Z"],["Spechtenseelift – Wörschachwald",2,1,1099,1259,535.7,165.2,""],["Klug Lifte",2,3,1322,1458,662.0,293.4,"M661.8 293.1L661.7 293.8L662.9 293.5Z"],["Strallegg",1,2,688,989,751.1,189.9,"M751.1 189.2L751.1 191.2L751.6 190.2Z"],["Schilift Obdach",1,1,897,1176,616.3,264.1,""],["Schneeland Wenigzell",1,3,948,1120,758.0,192.4,""],["Preggrabenhöhe",1,0,908,986,655.2,221.0,""]];
/* Pisten/Lifte (eigene Resource „Wand Schnee Pisten“) erst ab Zoom 4 zeichnen, nur im Ausschnitt */
let PL=null,PLn=-1,SM=0,XL=0;/* v2.19: Daten Sbg/Tirol/Ktn liegen als Dateien in /config/www/wand-schnee/ und werden erst geladen, wenn „Skigebiete“ an ist (nicht bei jedem Dashboard-Start) */ function loadX(){if(XL)return;XL=1;['stm','r1','r2','r3'].forEach(n=>import(new URL('./data/'+n+'.js?v='+ASC_VER,import.meta.url).href).then(()=>{S.dirty=1;ping()}).catch(e=>console.warn('austria-snow daten',n,e)))} function skiMerge(){if(SM||!window.austriaSnowSki)return;SM=1;const w=window.austriaSnowSki;S.skiOff=SKI.length;w.SKI.forEach(a=>{SKI.push(a);LRI.push(w.LRN[a[0]]||null)});Object.assign(LRN,w.LRN);SBB=null;SKO=null} let SKO=null;const skiOrd=()=>SKO||(SKO=SKI.map((a,i)=>i).sort((x,y)=>SKI[y][1]-SKI[x][1]));
/* v2.19: weitere Länder (Sbg, Tirol, Ktn) als Daten-Stücke in window.austriaSnowPX (Resources „Wand Schnee Skigebiete“, „… Pisten Tirol“, „… Pisten Tirol/Ktn“): Format v5 = Raster Q/100, Startpunkt relativ zum vorigen Datensatz */
function plData(){skiMerge();const X=window.austriaSnowPX||[],xn=window.austriaSnowSki?X.length:0;if(PL&&PLn===xn)return PL;if(!window.austriaSnowPisten)return PL;const M={};'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdef'.split('').forEach((c,i)=>M[c]=i);'ghijklmnopqrstuvwxyz0123456789_.'.split('').forEach((c,i)=>M[c]=32+i);
 const dec=(s,sc,ch,off)=>{let cx=0,cy=0;return s?s.split('~').map(r=>{const f=r.split('|'),t=r[0],a0=+f[0].slice(1),ar=a0<0?-1:a0+off,nm=f[1],rf=f[2],cs=f[3]||'',n=[],p=[];for(let i=0,v=0,sh=0;i<cs.length;i++){const b=M[cs[i]];if(b===undefined)continue;if(b<32){v|=b<<sh;sh+=5}else{v|=(b-32)<<sh;n.push(v&1?~(v>>1):v>>1);v=0;sh=0}}let x=ch?cx:0,y=ch?cy:0;for(let i=0;i+1<n.length;i+=2){x+=n[i];y+=n[i+1];if(i===0&&ch){cx=x;cy=y}p.push([x*sc,y*sc])}let a=1e9,b=1e9,c=-1e9,d=-1e9;p.forEach(([u,v])=>{a=Math.min(a,u);b=Math.min(b,v);c=Math.max(c,u);d=Math.max(d,v)});return{t,ar,nm,rf,p,bb:[a,b,c,d],s:null}}):[]};
 const r=dec(window.austriaSnowPisten.PIS,.01,0,0),l=dec(window.austriaSnowPisten.LIF,.01,0,0);if(xn)X.forEach(c=>{const o=S.skiOff||0,sc=(c.Q||1)/100;dec(c.PIS,sc,1,o).forEach(x=>r.push(x));dec(c.LIF,sc,1,o).forEach(x=>l.push(x))});
 PL={r,l};PLn=xn;Object.keys(S.lr||{}).forEach(id=>{try{if(S.lr[id]&&S.lr[id].d)lrMark(id)}catch(e){}});return PL}
/* Live-Status Lifte/Pisten: LiftRadar (liftradar.eu, CC BY 4.0, Daten von Intermaps), je Skigebiet höchstens 1×/h, nur wenn gezoomt bzw. Gebiet offen */
const LRN={'Planai & Hochwurzen':'schladming','Hauser Kaibling':'schladming','Reiteralm':'schladming','Ramsau am Dachstein':'ramsau-am-dachstein','Kreischberg':'kreischberg','Lachtal':'lachtal','Riesneralm – Donnersbachwald':'riesneralm','Planneralm':'planneralm','Tauplitz / Bad Mitterndorf':'tauplitz','Stuhleck – Semmering':'stuhleck','Loser-Altaussee':'loser','Grebenzen':'grebenzen','Mariazell – Bürgeralpe':'mariazeller-buergeralpe','Turracher Höhe':'turracher-hoehe'};
const LRI=SKI.map(a=>LRN[a[0]]||null);S.lr={};
const GEN=new Set(['berg','sessel','seil','gondel','dsl','er','sb','mit','bubbles','6er','8er','4er','und','der','die','das','zum','ab','bis']);
const TK=s=>String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/(bahn|lift|jet|express)(?=[^a-z]|$)/g,' ').split(/[^a-z0-9]+/).filter(w=>w&&!GEN.has(w));
const RF=s=>{s=String(s||'');const m=s.match(/\((\d+[a-z]?)\)/)||s.match(/^(\d+[a-z]?)\b/);return m?m[1]:''};
function lrMark(id){const D=plData(),L=S.lr[id];if(!D||!L||!L.d)return;const A=new Set(LRI.map((x,i)=>x===id?i:-1).filter(i=>i>=0)),lf=(L.d.lifts||[]).map(x=>({t:TK(x.name),s:x.status})),sl=L.d.slopes||[];
 for(const o of D.l){if(!A.has(o.ar))continue;const a=TK(o.nm);o.s=null;o.li=null;if(!a.length)continue;let best=0,bs=null,bi=null,tie=0;for(const [xi,x] of lf.entries()){const n=a.filter(w=>x.t.includes(w)).length,sc=n/Math.max(a.length,x.t.length);if(sc>best+1e-9){best=sc;bs=x.s;bi=xi;tie=0}else if(Math.abs(sc-best)<1e-9&&x.s!==bs)tie=1}if(best>=.5&&!tie){o.s=bs;o.li=bi}}
 for(const o of D.r){if(!A.has(o.ar))continue;o.s=null;o.si=null;if(!o.rf)continue;const mi=sl.map((x,i)=>String(x.ref||RF(x.name))===o.rf?i:-1).filter(i=>i>=0),m=mi.map(i=>sl[i]);if(m.length)o.si=mi;if(m.length)o.s=m.some(x=>x.status==='open')?'open':m.every(x=>x.status==='closed')?'closed':null}}
async function loadLR(id){const L=S.lr[id];if(!id||(L&&(L.busy||Date.now()-L.t<36e5)))return;S.lr[id]={...(L||{}),busy:1,t:Date.now()};
 try{const d=JSON.parse(await getText('https://liftradar.eu/json/at/'+id+'.details.json'));S.lr[id]={t:Date.now(),d};lrMark(id)}catch(e){console.warn('austria-snow liftradar',id,e);S.lr[id]={...(L||{}),busy:0,t:Date.now()-36e5+9e5,err:1}}ping()}
const lrCnt=id=>{const d=S.lr[id]&&S.lr[id].d;if(!d)return null;const c=a=>a?[a.filter(x=>x.status==='open').length,a.length]:null;return{l:c(d.lifts),s:c(d.slopes),t:d.fetched_at||d.updated_at}};

/* Markierung aus der Liste rechts: l<i>/s<i> = LiftRadar-Eintrag, ol<i>/or<i> = OSM-Objekt (alle gleichnamigen im Gebiet) */
function hlSet(){const D=plData(),h=S.hl;if(!D||!h||S.ski==null)return new Set();const id=LRI[S.ski],ai=S.ski,o=new Set();
 if(h[0]==='l'||h[0]==='s'){const i=+h.slice(1);if(!id)return o;for(const x of(h[0]==='l'?D.l:D.r))if(LRI[x.ar]===id&&(h[0]==='l'?x.li===i:(x.si||[]).includes(i)))o.add(x)}
 else{const L=h[1]==='l'?D.l:D.r,b=L[+h.slice(2)];if(b)for(const x of L)if(x.ar===ai&&x.nm===b.nm&&x.rf===b.rf)o.add(x)}return o}
function hlZoom(){const H=[...hlSet()];if(!H.length)return 0;let a=1e9,b=1e9,c=-1e9,d=-1e9;H.forEach(o=>{a=Math.min(a,o.bb[0]);b=Math.min(b,o.bb[1]);c=Math.max(c,o.bb[2]);d=Math.max(d,o.bb[3])});
 const w=Math.min(MW/4.5,Math.max(MW/150,(c-a)*1.6,(d-b)*1.6*MW/MH)),h=w*MH/MW;S.zv=zfix([(a+c)/2-w/2,(b+d)/2-h/2,w,h]);return 1}
const PCOL={n:'#5aa0f0',e:'#5aa0f0',i:'#e5484d',a:'#f4f4f8',x:'#f4f4f8',f:'#e2a33c',u:'#8f8ca0'};
function plSvg(V,k,q){const D=plData();if(!D||k<4)return'';const vis=o=>o.bb[2]>=V[0]&&o.bb[0]<=V[0]+V[2]&&o.bb[3]>=V[1]&&o.bb[1]<=V[1]+V[3],P=o=>'M'+o.p.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L');
 const R=D.r.filter(vis),L=D.l.filter(vis);new Set(R.concat(L).map(o=>LRI[o.ar]).filter(Boolean)).forEach(loadLR);
 const CL=o=>o.s==='closed',OP=o=>o.s==='open',mid=o=>{const p=o.p,i=Math.floor((p.length-1)/2),a=p[i],b=p[Math.min(p.length-1,i+1)];return[(a[0]+b[0])/2,(a[1]+b[1])/2]};
 let s0='',s1='',s2='',sx='';const HL=hlSet();
 for(const o of HL)s0+=`<path d="${P(o)}" fill="none" stroke="#ffd84a" stroke-width="${q(10)}" stroke-linecap="round" stroke-linejoin="round" opacity=".55" pointer-events="none"/>`;
 /* geschlossen: dunkelgrau, dünn, gestrichelt – ganz unten */
 for(const o of R.filter(CL))s0+=`<path d="${P(o)}" fill="none" stroke="#4a475c" stroke-width="${q(1.3)}" stroke-dasharray="${q(2)} ${q(2.4)}" stroke-linecap="round" pointer-events="none"/>`;
 /* offen: grüner Schein darunter + volle Pistenfarbe, kräftiger */
 for(const o of R.filter(o=>!CL(o))){const op=OP(o),c=PCOL[o.t]||PCOL.u,w=o.t==='a'||o.t==='x'?2.6:2.2;
  if(op)s1+=`<path d="${P(o)}" fill="none" stroke="#3ddc84" stroke-width="${q(w+3.4)}" stroke-linecap="round" stroke-linejoin="round" opacity=".22" pointer-events="none"/>`;
  s1+=`<path d="${P(o)}" fill="none" stroke="${c}" stroke-width="${q(op?w:w*.8)}" stroke-linecap="round" stroke-linejoin="round"${o.t==='f'?` stroke-dasharray="${q(5)} ${q(3)}"`:''}${o.t==='x'?` stroke-dasharray="${q(7)} ${q(2.5)}"`:''} opacity="${op?1:.7}" pointer-events="none"/>`}
 for(const o of L){const a=o.p[0],b=o.p[o.p.length-1],w=o.t==='s'?1.1:1.7,cl=CL(o),op=OP(o),lc=cl?'#ff5a5f':op?'#3ddc84':'#b48cff';
  s2+=`<path d="${P(o)}" fill="none" stroke="#16151f" stroke-width="${q(w+2.4)}" pointer-events="none"/><path d="${P(o)}" fill="none" stroke="${lc}" stroke-width="${q(w)}"${cl||o.t==='s'?` stroke-dasharray="${q(cl?3:4)} ${q(2)}"`:''} pointer-events="none"/>`;
  for(const e of [a,b])s2+=`<circle cx="${e[0].toFixed(2)}" cy="${e[1].toFixed(2)}" r="${q(2.4)}" fill="${lc}" stroke="#16151f" stroke-width="${q(1)}" pointer-events="none"/>`;
  if(cl){const [x,y]=mid(o),r=3.2/k;sx+=`<g pointer-events="none"><circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${q(5.5)}" fill="#16151f" stroke="#ff5a5f" stroke-width="${q(1.2)}"/><path d="M${(x-r).toFixed(2)} ${(y-r).toFixed(2)}L${(x+r).toFixed(2)} ${(y+r).toFixed(2)}M${(x+r).toFixed(2)} ${(y-r).toFixed(2)}L${(x-r).toFixed(2)} ${(y+r).toFixed(2)}" stroke="#ff5a5f" stroke-width="${q(1.5)}" stroke-linecap="round"/></g>`}}
 return mrg(s0)+mrg(s1)+mrg(s2)+sx}
/* gleich aussehende Pfade zu einem Pfad zusammenfassen – viel weniger Elemente fürs Tablet */
function mrg(str){const M=new Map();str.replace(/<path d="([^"]*)"([^>]*)\/>|(<circle[^>]*\/>)/g,(m,d,at,ci)=>{if(ci){M.set(ci+'#'+M.size,null);return''}const e=M.get(at);if(e)e.push(d);else M.set(at,[d]);return''});let o='';for(const [at,ds] of M)o+=ds?`<path d="${ds.join('')}"${at}/>`:at.replace(/#\d+$/,'');return o}
/* Gelände live: AWS Terrain Tiles (Terrarium-PNG, CORS offen), nur für den sichtbaren Ausschnitt; ab Zoom 3 Schattenrelief (nur Skigebiete), ab 4 Höhenlinien überall (200/100/50 m je nach Zoom); Chip „⛰ Gelände“, beim Zoomen/Schieben ausgeblendet. Rechnen im Web Worker (Oberfläche bleibt bedienbar), Fallback ohne Worker im Hauptthread */
const TT=new Map();let TRQ=0,TRT=0,TR=null,TRP=null;
const trSched=()=>{clearTimeout(TRT);TRT=setTimeout(()=>{TRQ++;ping()},300)};
const trZ=k=>Math.max(9,Math.min(13,Math.round(Math.log2(186.4*k))));
let SBB=null;const skiBB=()=>SBB||(SBB=SKI.map(a=>{const n=(String(a[7]||'').match(/-?[\d.]+/g)||[a[5]-1,a[6]-1,a[5]+1,a[6]+1]).map(Number);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<n.length;i+=2){x0=Math.min(x0,n[i]);x1=Math.max(x1,n[i]);y0=Math.min(y0,n[i+1]);y1=Math.max(y1,n[i+1])}return[x0,y0,x1,y1]}));
/* Rechenkern: läuft im Worker (als Text eingebettet) oder notfalls direkt */
const TRCORE=`
const TC=new Map();
function dps(p,t){if(p.length<3)return p;const keep=new Uint8Array(p.length);keep[0]=keep[p.length-1]=1;const st=[[0,p.length-1]],t2=t*t;
 while(st.length){const [a,b]=st.pop();const [ax,ay]=p[a],[bx,by]=p[b],dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy;let mi=-1,md=t2;
  for(let i=a+1;i<b;i++){const [x,y]=p[i];let d;if(L===0)d=(x-ax)**2+(y-ay)**2;else{const c=(dx*(y-ay)-dy*(x-ax));d=c*c/L}if(d>md){md=d;mi=i}}
  if(mi>=0){keep[mi]=1;st.push([a,mi],[mi,b])}}return p.filter((_,i)=>keep[i])}
function build(R){const {V,k,z,C,BB}=R,[MOX,KX,MS,LO0,LA1,MOY]=C,n=256*2**z,pd=.12,X0=V[0]-V[2]*pd,Y0=V[1]-V[3]*pd,W=V[2]*(1+2*pd),H=V[3]*(1+2*pd);
 const tpx=106150/2**z/569.4,NX=Math.max(40,Math.round(Math.min(200,W/(tpx*.9)))),cw=W/NX,NY=Math.max(20,Math.round(H/cw)),ch=H/NY;
 const PX=new Float64Array(NX),PY=new Float64Array(NY);
 for(let i=0;i<NX;i++){const lo=(X0+(i+.5)*cw-MOX)/(KX*MS)+LO0;PX[i]=(lo+180)/360*n-.5}
 for(let j=0;j<NY;j++){const la=(LA1-(Y0+(j+.5)*ch-MOY)/MS)*Math.PI/180;PY[j]=(1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2*n-.5}
 let any=0;const el=(ix,iy)=>{const e=TC.get(z+'/'+(ix>>8)+'/'+(iy>>8));if(e)any=1;return e?e[(iy&255)*256+(ix&255)]:NaN};
 const E0=new Float32Array(NX*NY);
 for(let j=0;j<NY;j++){const y=PY[j],iy=Math.floor(y),fy=y-iy;for(let i=0;i<NX;i++){const x=PX[i],ix=Math.floor(x),fx=x-ix;
  const a=el(ix,iy),b=el(ix+1,iy),c=el(ix,iy+1),d=el(ix+1,iy+1);E0[j*NX+i]=(a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy}}
 if(!any)return null;
 const E=new Float32Array(NX*NY);
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){let s=0,m=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const ii=i+u,jj=j+v;if(ii<0||jj<0||ii>=NX||jj>=NY)continue;const e=E0[jj*NX+ii];if(e===e){const w=(u||v)?1:2;s+=e*w;m+=w}}E[j*NX+i]=m?s/m:NaN}
 /* Schattenrelief nur in den Skigebieten (Box + 1,5 Einheiten, weicher Rand); Licht NW 45°, Schatten schwarz / Licht weiß mit Transparenz */
 const rel=[],cm=cw*569.4,ex=k<6?1.5:k<20?1.3:1.1,g=(ii,jj)=>E[Math.min(NY-1,Math.max(0,jj))*NX+Math.min(NX-1,Math.max(0,ii))],fd=1.2/cw;
 for(const b of BB){const bx0=b[0]-1.5,by0=b[1]-1.5,bx1=b[2]+1.5,by1=b[3]+1.5;
  const i0=Math.max(0,Math.floor((bx0-X0)/cw)),i1=Math.min(NX-1,Math.ceil((bx1-X0)/cw)),j0=Math.max(0,Math.floor((by0-Y0)/ch)),j1=Math.min(NY-1,Math.ceil((by1-Y0)/ch));
  if(i1-i0<2||j1-j0<2)continue;const w=i1-i0+1,h=j1-j0+1,D=new Uint8ClampedArray(w*h*4);
  const ei0=(bx0-X0)/cw,ei1=(bx1-X0)/cw,ej0=(by0-Y0)/ch,ej1=(by1-Y0)/ch;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=(g(i+1,j)-g(i-1,j))/(2*cm)*ex,dy=(g(i,j+1)-g(i,j-1))/(2*cm)*ex;let v=128;
   if(dx===dx&&dy===dy){const l=Math.sqrt(dx*dx+dy*dy+1),f=Math.pow(Math.max(0,Math.min(1,Math.min(i-ei0,ei1-i,j-ej0,ej1-j)/fd)),1.5);v=128+((-dx*-.5+-dy*-.5+.7071)/l-.7071)*230*f}
   const o=((j-j0)*w+(i-i0))*4;if(v<128){D[o]=D[o+1]=D[o+2]=0;D[o+3]=Math.min(255,(128-v)*1.7)}else{D[o]=D[o+1]=D[o+2]=255;D[o+3]=Math.min(255,(v-128)*1.0)}}
  rel.push([X0+i0*cw,Y0+j0*ch,w*cw,h*ch,w,h,D])}
 /* Höhenlinien: Marching Squares, verkettet, vereinfacht; fertiger SVG-Text */
 let svg='';
 if(k>=4){const iv=k<6?200:k<20?100:50,seg=new Map(),P=(lv,e1,e2,p1,p2)=>{let a=seg.get(lv);if(!a)seg.set(lv,a=[]);a.push(e1,e2,p1,p2)},lines=[];
  for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){const a=E[j*NX+i],b=E[j*NX+i+1],c=E[(j+1)*NX+i+1],d=E[(j+1)*NX+i];
   if(!(a===a&&b===b&&c===c&&d===d))continue;const lo=Math.min(a,b,c,d),hi=Math.max(a,b,c,d);
   for(let lv=Math.ceil(lo/iv)*iv;lv<hi;lv+=iv){const m=(a>lv?8:0)|(b>lv?4:0)|(c>lv?2:0)|(d>lv?1:0);if(!m||m===15)continue;
    const x0=X0+(i+.5)*cw,y0=Y0+(j+.5)*ch;
    const T=['t'+j+'_'+i,x0+cw*(lv-a)/(b-a),y0],R=['v'+j+'_'+(i+1),x0+cw,y0+ch*(lv-b)/(c-b)],B=['t'+(j+1)+'_'+i,x0+cw*(lv-d)/(c-d),y0+ch],L=['v'+j+'_'+i,x0,y0+ch*(lv-a)/(d-a)];
    const S2=(p,q)=>P(lv,p[0],q[0],[p[1],p[2]],[q[1],q[2]]),ctr=(a+b+c+d)/4>lv;
    switch(m){case 1:case 14:S2(L,B);break;case 2:case 13:S2(B,R);break;case 3:case 12:S2(L,R);break;case 4:case 11:S2(T,R);break;case 6:case 9:S2(T,B);break;case 7:case 8:S2(L,T);break;
     case 5:if(ctr){S2(L,T);S2(B,R)}else{S2(L,B);S2(T,R)}break;case 10:if(ctr){S2(T,R);S2(L,B)}else{S2(L,T);S2(B,R)}break}}}
  for(const [lv,a] of seg){const ad=new Map(),ns=a.length/4,used=new Uint8Array(ns);
   for(let s=0;s<ns;s++)for(const e of [a[s*4],a[s*4+1]]){let l=ad.get(e);if(!l)ad.set(e,l=[]);l.push(s)}
   const walk=(s,e,out)=>{for(;;){const l=ad.get(e);let nx=-1;if(l)for(const t of l)if(!used[t]){nx=t;break}if(nx<0)return;used[nx]=1;const f=a[nx*4]===e;out.push(f?a[nx*4+3]:a[nx*4+2]);e=f?a[nx*4+1]:a[nx*4]}};
   for(let s=0;s<ns;s++){if(used[s])continue;used[s]=1;const f=[a[s*4+2],a[s*4+3]],r=[];walk(s,a[s*4+1],f);walk(s,a[s*4],r);const p=dps(r.reverse().concat(f),cw*.4);if(p.length>2||k>=20)lines.push({lv,p})}}
  const q=n=>(n/k).toFixed(3),fx=k<20?1:2,MJ=iv===50?100:iv===100?500:1000,Pp=o=>'M'+o.p.map(([x,y])=>x.toFixed(fx)+' '+y.toFixed(fx)).join('L');let A='',Bs='',t='';const LB=[];
  for(const o of lines){const m=o.lv%MJ===0;if(m)A+=Pp(o);else Bs+=Pp(o);
   if((m||iv>=100)&&k>=8&&o.p.length>4){const i=o.p.findIndex(([x,y])=>x>V[0]+V[2]*.08&&x<V[0]+V[2]*.92&&y>V[1]+V[3]*.1&&y<V[1]+V[3]*.9);if(i>=0&&i<o.p.length-2){const [x,y]=o.p[i],[x2,y2]=o.p[i+2];let an=Math.atan2(y2-y,x2-x)*180/Math.PI;if(an>90)an-=180;if(an<-90)an+=180;
    if(!LB.some(([u,w])=>Math.hypot(u-x,w-y)<80/k)){LB.push([x,y]);t+='<text x="'+x.toFixed(2)+'" y="'+y.toFixed(2)+'" transform="rotate('+an.toFixed(0)+' '+x.toFixed(2)+' '+y.toFixed(2)+')" text-anchor="middle" dy="'+q(3)+'" style="font-size:'+q(8.5)+'px;fill:#cbbfa6;opacity:.75;paint-order:stroke;stroke:#22212f;stroke-width:'+q(2.5)+'px">'+o.lv+'</text>'}}}}
  if(Bs)svg+='<path d="'+Bs+'" fill="none" stroke="#c9bb9c" stroke-width="'+q(iv===50?.6:.7)+'" opacity="'+(iv===50?.16:.2)+'" pointer-events="none"/>';
  if(A)svg+='<path d="'+A+'" fill="none" stroke="#c9bb9c" stroke-width="'+q(k>=10?1:.9)+'" opacity="'+(k>=10?.32:.3)+'" pointer-events="none"/>';
  svg+=t}
 return{rel,svg}}
function onMsg(m){if(m.tile){TC.set(m.tile,m.e);if(TC.size>72)TC.delete(TC.keys().next().value);return null}if(m.del){TC.delete(m.del);return null}
 if(m.req){let r=null;try{r=build(m.req)}catch(e){r={err:String(e)}}return{id:m.req.id,r}}return null}
`;
let TW2=null,TWF=0;const TLOC={};(new Function('X',TRCORE+';X.onMsg=onMsg'))(TLOC);
function trW(){if(TW2||TWF)return TW2;try{const u=URL.createObjectURL(new Blob([TRCORE+';self.onmessage=e=>{const o=onMsg(e.data);if(o)self.postMessage(o,o.r&&o.r.rel?o.r.rel.map(x=>x[6].buffer):[])}'],{type:'text/javascript'}));TW2=new Worker(u);TW2.onmessage=e=>trDone(e.data);TW2.onerror=e=>{console.warn('austria-snow worker',e.message||e);TWF=1;TW2=null;for(const t of TT.values())t.sent=0;TRP=null;trSched()}}catch(e){console.warn('austria-snow worker aus',e);TWF=1;TW2=null}return TW2}
function trPost(m,tr){const w=trW();if(w)w.postMessage(m,tr||[]);else{const o=TLOC.onMsg(m);if(o)setTimeout(()=>trDone(o),0)}}
function ttGet(z,x,y){const key=z+'/'+x+'/'+y;let t=TT.get(key);if(t){TT.delete(key);TT.set(key,t);return t}
 t={st:0};TT.set(key,t);if(TT.size>64)for(const [kk,v] of TT){if(TT.size<=56)break;if(v.st){TT.delete(kk);if(v.sent)trPost({del:kk})}}
 const im=new Image();im.crossOrigin='anonymous';
 im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=256;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0);const d=cx.getImageData(0,0,256,256).data,e=new Float32Array(65536);for(let i=0;i<65536;i++)e[i]=d[i*4]*256+d[i*4+1]+d[i*4+2]/256-32768;t.e=e;t.st=1}catch(er){t.st=2}trSched()};
 im.onerror=()=>{t.st=2;trSched()};im.src=`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;return t}
let TRID=0;
function trReq(V,k,key){let z=trZ(k),n=256*2**z;const pd=.12,X0=V[0]-V[2]*pd,Y0=V[1]-V[3]*pd,W=V[2]*(1+2*pd),H=V[3]*(1+2*pd);
 const tx=lo=>Math.floor(((lo+180)/360*n)/256),ty=la=>{la=la*Math.PI/180;return Math.floor(((1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2*n)/256)},lo=x=>(x-MOX)/(KX*MS)+LO0,la=y=>LA1-(y-MOY)/MS;
 let tx0,tx1,ty0,ty1;for(;;){n=256*2**z;tx0=tx(lo(X0));tx1=tx(lo(X0+W));ty0=ty(la(Y0));ty1=ty(la(Y0+H));if((tx1-tx0+1)*(ty1-ty0+1)<=48)break;if(z<=6)return;z--}
 let any=0;for(let x=tx0;x<=tx1;x++)for(let y=ty0;y<=ty1;y++){const t=ttGet(z,x,y);if(t.st===1){any=1;if(!t.sent){t.sent=1;const kk=z+'/'+x+'/'+y;if(trW()){trPost({tile:kk,e:t.e},[t.e.buffer]);t.e=null}else trPost({tile:kk,e:t.e})}}}
 if(!any)return;const id=++TRID;TRP={id,key,q:TRQ};trPost({req:{id,V,k,z,C:[MOX,KX,MS,LO0,LA1,MOY],BB:LITE()?skiBB():[[X0+1.5,Y0+1.5,X0+W-1.5,Y0+H-1.5]]}})}
function trDone(o){if(!o||!TRP||o.id!==TRP.id)return;const r=o.r,P0=TRP;TRP=null;if(!r||r.err){if(r&&r.err)console.warn('austria-snow relief',r.err);return}
 const rel=r.rel.map(([x,y,w,h,pw,ph,D])=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;c.getContext('2d').putImageData(new ImageData(D,pw,ph),0,0);return[x,y,w,h,c.toDataURL('image/png')]});
 TR={key:P0.key,q:P0.q,rel,svg:r.svg};ping()}
function relSvg(V,k,q){if(k<(LITE()?3:2))return'';const key=trZ(k)+'|'+(k<6?2:k<20?1:0)+'|'+(LITE()?'s':'f')+'|'+V.map(v=>v.toFixed(2)).join(',');
 if((!TR||TR.key!==key||TR.q!==TRQ)&&!(TRP&&TRP.key===key&&TRP.q===TRQ))trReq(V,k,key);
 if(!TR)return'';let s='';for(const [x,y,w,h,u] of TR.rel)s+=`<image href="${u}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" preserveAspectRatio="none" opacity="${k<4?.6:.9}" pointer-events="none"/>`;
 return k<4?s:s+TR.svg}
let PERF='auto';
const LITE=()=>PERF==='saver'||(PERF!=='full'&&(/Silk|\bKF[A-Z]{3,6}\b/.test(navigator.userAgent)||(navigator.deviceMemory&&navigator.deviceMemory<=2)));
let SKON=(()=>{try{return localStorage.getItem('austriaSnowSki')==='1'}catch(e){return false}})(),GEON=(()=>{try{return localStorage.getItem('austriaSnowTerrain')==='1'}catch(e){return false}})();
const MW=820,MH=470,LO0=10.0485,LA1=48.0780,KX=0.679352,MS=195.4898,MOX=0.000,MOY=64.719,PR=(lo,la)=>[MOX+(lo-LO0)*KX*MS,MOY+(LA1-la)*MS],
LP={stm:'M535 271L531 275L527 275L526 281L521 283L518 287L516 286L505 293L500 291L496 286L503 282L504 278L507 276L507 272L512 262L509 256L517 249L519 251L523 251L524 248L511 239L505 230L507 228L507 226L501 223L502 218L499 218L493 223L492 221L488 221L487 225L479 221L476 222L471 218L472 211L467 194L471 185L470 183L488 185L488 181L493 174L491 169L492 167L490 163L484 162L484 154L486 145L490 144L495 135L497 136L506 133L514 138L518 137L523 139L526 138L532 145L532 155L548 151L552 148L556 148L555 150L560 156L568 157L577 151L578 148L584 147L590 142L594 142L595 139L594 138L598 135L603 135L606 133L611 134L612 131L614 130L617 126L623 129L627 133L634 130L636 132L639 131L641 135L648 136L651 132L662 128L665 131L675 129L676 127L684 128L686 126L685 121L687 120L696 121L698 115L704 114L708 114L711 117L712 122L715 121L719 125L725 125L725 128L728 130L739 129L742 135L744 135L748 139L750 136L753 137L754 149L757 152L761 150L767 151L769 155L772 155L770 161L770 164L776 164L778 166L778 169L779 172L794 175L797 179L799 180L799 177L805 173L806 176L806 178L809 185L808 187L813 193L804 194L805 198L803 199L802 195L799 200L795 201L795 208L798 214L802 227L803 237L805 243L806 249L803 253L802 261L811 277L807 277L803 284L803 288L800 288L792 299L791 305L789 309L790 312L789 324L790 328L796 337L796 343L792 341L791 338L784 336L774 330L768 330L760 334L744 333L745 335L742 338L737 336L730 340L731 343L730 347L726 350L719 351L718 348L713 343L699 343L689 346L682 343L672 342L669 345L664 340L662 341L662 338L663 330L662 321L655 317L657 309L660 306L659 304L659 299L661 293L657 287L653 279L645 275L637 269L637 266L627 268L620 272L608 273L607 276L604 275L603 273L595 274L592 272L592 270L588 272L586 276L582 275L576 279L575 277L576 273L573 270L556 270L552 261L546 265L543 263L542 267L535 271Z',sbg:'M498 285L496 286L495 285L495 280L491 277L490 277L484 274L483 268L478 267L477 265L469 265L453 260L449 259L446 262L443 260L443 257L439 256L425 258L424 261L425 265L410 269L409 270L403 270L402 273L392 267L387 268L384 260L381 259L370 259L368 256L357 256L356 250L348 251L348 254L346 256L341 252L334 249L333 250L329 248L329 246L323 245L321 247L317 246L314 247L312 245L308 248L307 253L301 255L300 257L297 257L294 261L291 262L289 259L284 257L277 260L274 248L272 247L270 237L274 228L270 222L274 215L278 219L281 216L287 216L288 215L294 216L299 211L304 211L309 215L314 214L318 211L323 212L325 208L323 203L326 198L334 197L336 199L342 193L344 188L343 186L345 184L348 184L352 182L348 176L346 170L343 168L348 162L344 159L336 157L336 152L339 144L356 142L363 146L360 148L369 156L366 156L363 162L365 166L368 169L372 169L372 172L376 173L380 178L388 183L390 181L392 185L396 180L398 179L398 174L396 171L399 166L398 161L402 160L400 158L405 151L402 144L403 141L398 136L393 134L390 137L383 137L379 133L383 130L385 126L384 122L392 111L392 108L384 92L381 91L380 88L375 86L374 81L377 82L380 75L384 73L388 75L398 73L400 77L409 81L411 85L418 85L432 78L432 81L441 85L440 92L433 87L429 89L430 94L428 101L431 106L430 113L434 116L444 120L452 118L456 119L457 121L462 120L463 124L461 124L454 122L451 124L450 131L465 136L463 142L458 145L456 150L457 152L461 154L459 162L456 164L456 167L455 172L461 178L470 183L471 185L467 194L472 211L471 218L476 222L479 221L487 225L488 221L492 221L493 223L499 218L502 218L501 223L507 226L507 228L505 230L511 239L524 248L523 251L519 251L517 249L509 256L512 262L507 272L507 276L504 278L503 282L498 285Z',ktn:'M583 384L566 387L563 384L556 386L550 384L547 386L543 383L541 378L530 374L526 377L513 369L502 370L498 372L488 369L484 369L475 365L468 366L467 363L460 364L459 360L455 362L448 362L446 359L442 358L435 363L426 361L424 363L421 359L416 358L414 356L383 352L373 353L370 352L370 348L362 344L356 347L351 342L351 334L354 333L354 327L356 326L367 323L367 324L371 324L379 319L383 321L388 317L387 315L378 309L377 306L371 303L370 292L365 290L358 281L355 276L361 267L354 266L352 262L346 256L348 254L348 251L356 250L357 256L368 256L370 259L381 259L384 260L387 268L392 267L402 273L403 270L409 270L410 269L425 265L424 261L425 258L429 257L432 258L439 256L443 257L443 260L446 262L449 259L453 260L469 265L477 265L478 267L483 268L484 274L490 277L491 277L495 280L495 285L500 291L505 293L516 286L518 287L521 283L526 281L527 275L534 273L538 268L542 267L543 263L546 265L552 261L556 270L573 270L576 273L575 277L576 279L582 275L586 276L588 272L592 270L592 272L595 274L603 273L604 275L607 276L608 273L620 272L627 268L632 268L635 266L637 266L637 269L645 275L653 279L657 287L661 293L659 299L659 304L660 306L657 309L655 317L662 321L663 330L662 338L662 341L664 340L666 343L660 346L655 353L654 349L652 347L647 353L642 351L640 353L636 361L634 371L629 373L626 372L622 375L620 373L618 380L603 387L603 394L601 397L597 390L593 388L590 390L584 388L582 386L583 384Z',tir:'M354 327L354 333L351 334L350 337L351 342L332 342L328 338L323 338L322 337L318 336L310 331L307 319L297 318L298 314L297 312L300 308L298 302L295 297L291 297L287 299L285 294L280 293L280 292L282 287L278 284L276 273L279 270L286 270L288 264L294 261L297 257L300 257L301 255L307 253L308 248L312 245L314 247L317 246L321 247L323 245L329 246L329 248L333 250L334 249L341 252L352 262L354 266L361 267L355 276L358 281L365 290L370 292L371 303L377 306L378 309L387 315L388 317L383 321L379 319L371 324L365 323L354 327ZM26 289L24 297L25 298L24 301L19 301L16 305L13 304L12 300L9 298L7 290L10 287L13 279L15 279L14 274L11 273L11 270L14 266L14 263L11 263L11 260L18 250L21 250L22 245L20 237L22 235L22 231L20 229L23 226L17 224L37 216L46 202L52 201L51 199L52 195L57 191L55 181L52 180L51 177L54 167L59 170L70 171L71 167L73 164L94 171L95 174L97 175L112 170L114 174L109 178L109 181L118 182L117 184L124 191L123 197L142 198L143 195L154 191L160 192L156 198L163 198L165 196L165 192L169 191L171 187L182 188L181 184L178 184L178 181L185 174L186 176L194 177L202 175L205 173L204 167L207 162L212 159L214 161L229 160L239 162L240 158L261 154L262 156L268 154L276 157L282 155L283 158L286 157L287 155L286 150L281 138L289 135L292 130L294 132L292 140L293 143L303 139L308 142L318 140L318 144L326 153L330 151L336 152L336 157L346 160L348 162L343 168L346 170L348 176L352 182L348 184L345 184L343 186L344 188L342 193L336 199L334 197L326 198L323 203L325 208L323 212L318 211L314 214L309 215L304 211L299 211L294 216L288 215L287 216L281 216L278 219L274 215L270 222L274 228L270 237L272 247L274 248L276 254L276 257L277 260L275 261L273 260L269 264L265 264L262 266L256 266L248 269L238 277L230 277L228 281L226 281L223 281L221 277L215 277L210 273L198 278L195 274L190 273L189 276L187 277L184 280L180 282L174 277L172 278L169 277L159 281L148 282L149 286L145 290L142 289L139 293L140 297L136 304L137 310L132 313L129 321L116 319L111 322L105 318L102 319L99 316L91 317L90 315L95 310L94 308L86 304L85 301L82 300L69 306L56 304L55 298L58 292L59 288L51 284L50 280L45 275L40 277L37 284L35 285L36 290L26 289ZM54 167L51 164L51 161L55 161L56 164L54 167Z'},
LB={stm:[457, 104, 366, 257],sbg:[260, 63, 274, 234],ktn:[336, 240, 340, 168],tir:[-3, 120, 401, 232]},
OTH='M493 174L488 181L488 185L470 183L457 175L456 164L459 162L461 154L456 150L465 136L450 131L454 122L461 124L463 124L462 120L444 120L434 116L430 113L431 106L428 101L429 89L433 87L440 92L441 85L432 81L432 78L418 85L411 85L409 81L400 77L398 73L388 75L384 73L377 82L374 81L362 67L359 58L372 47L375 40L386 39L395 29L403 26L426 23L446 7L453 -21L450 -28L455 -29L460 -36L489 -20L491 -24L491 -26L498 -32L498 -36L502 -41L500 -55L503 -57L498 -60L504 -71L509 -70L519 -60L525 -59L533 -52L532 -48L526 -45L538 -36L561 -34L569 -28L572 -32L577 -33L576 -36L582 -35L585 -44L584 -46L587 -46L592 -41L599 -39L606 -43L608 -38L611 -39L613 -34L619 -33L623 -28L629 -30L644 -22L647 -19L640 -14L653 6L650 17L656 17L657 30L651 37L654 41L650 35L643 34L639 35L637 42L620 45L616 49L599 35L594 33L590 36L587 56L590 58L586 63L585 71L590 80L624 96L627 103L619 109L621 113L620 116L622 119L619 121L623 129L617 126L611 134L598 135L594 138L594 142L578 148L577 151L568 157L560 156L555 150L556 148L552 148L532 155L532 145L526 138L514 138L506 133L495 135L490 144L486 145L484 154L484 162L490 163L493 174ZM799 305L790 308L792 299L800 288L803 288L807 277L811 277L802 261L806 249L805 243L795 201L799 200L802 195L803 199L805 198L804 194L820 192L831 184L836 174L832 169L832 165L840 150L838 143L832 141L830 136L831 122L826 121L829 117L832 118L832 122L841 114L842 111L837 106L844 104L846 97L851 93L859 91L867 102L876 90L883 86L884 78L901 74L907 66L922 74L926 66L920 60L923 59L928 63L932 57L936 60L934 63L933 69L935 71L933 74L938 74L945 79L936 86L939 88L935 93L938 94L935 104L925 108L930 112L933 117L930 120L933 133L936 137L906 140L906 134L901 142L890 142L886 132L878 130L875 127L863 128L862 136L852 142L850 139L849 144L847 145L867 154L877 154L880 162L879 164L881 166L884 173L877 178L880 183L878 186L867 196L859 195L858 198L850 196L851 204L848 206L852 210L856 221L854 224L848 226L849 230L846 235L852 242L851 248L859 246L861 251L852 256L853 260L860 263L850 268L857 276L847 277L837 273L831 276L829 273L827 283L817 287L814 294L799 305ZM639 131L627 133L623 129L619 121L622 119L620 116L621 113L619 109L627 103L622 95L607 90L590 80L585 71L586 63L590 58L587 56L587 51L590 36L594 33L603 37L616 49L620 45L637 42L639 35L643 34L650 35L654 41L651 37L657 30L656 17L650 17L653 6L640 -14L647 -19L633 -28L623 -28L617 -34L621 -38L620 -47L623 -57L632 -64L632 -72L642 -73L652 -68L655 -72L652 -74L652 -79L657 -96L655 -110L658 -118L677 -115L680 -108L679 -104L688 -108L692 -107L696 -113L706 -112L724 -103L726 -99L744 -93L750 -87L758 -87L761 -91L771 -90L770 -88L777 -86L790 -72L804 -66L838 -62L845 -66L852 -77L860 -76L862 -79L869 -73L877 -74L880 -71L881 -62L890 -63L892 -60L907 -61L912 -57L913 -42L915 -41L915 -31L917 -27L904 -8L905 -2L904 5L901 6L903 11L911 16L909 19L914 27L916 27L916 34L920 46L927 52L931 52L932 58L928 63L923 59L920 60L926 66L922 74L907 66L901 74L884 78L883 86L876 90L867 102L859 91L855 91L846 97L844 104L837 106L842 111L841 114L832 122L832 118L829 117L826 121L831 122L830 136L832 141L838 143L840 150L832 165L832 169L836 174L828 186L820 192L813 193L808 187L805 173L799 177L799 180L794 175L779 172L776 164L770 164L772 155L767 151L757 152L754 149L753 137L748 139L742 135L739 129L728 130L725 125L719 125L715 121L712 122L711 117L708 114L698 115L696 121L687 120L684 128L676 127L665 131L662 128L651 132L648 136L641 135L639 131ZM847 17L849 23L853 26L854 23L857 23L859 24L858 26L863 28L862 41L864 48L867 48L867 53L859 49L848 53L849 56L842 55L834 53L832 57L826 54L820 56L820 53L815 46L818 39L815 36L818 28L825 32L829 27L839 25L843 17L847 17ZM11 270L11 273L14 274L15 279L7 290L13 304L8 306L-3 296L-23 287L-23 281L-21 278L-23 271L-29 273L-49 263L-59 263L-55 256L-57 254L-55 250L-57 246L-62 242L-62 235L-66 231L-64 228L-69 222L-57 204L-50 201L-54 190L-52 187L-60 185L-64 179L-59 177L-58 174L-54 172L-49 177L-40 176L-42 168L-36 159L-33 159L-30 160L-29 169L-23 172L-22 168L-17 172L-12 171L-6 181L-1 180L3 186L5 185L7 191L3 196L7 206L9 202L16 203L16 200L24 199L25 202L20 212L22 215L16 221L17 224L23 226L20 229L22 231L20 237L22 242L21 250L13 256L11 263L14 266L11 270Z';
const TW=[['Graz',15.44,47.07,1],['Salzburg',13.04,47.8,1],['Innsbruck',11.39,47.27,1],['Klagenfurt',14.31,46.62,1],['Liezen',14.24,47.57,0],['Schladming',13.69,47.39,0],['Leoben',15.09,47.38,0],['Mariazell',15.32,47.775,0],['Murau',14.17,47.11,0],['Villach',13.85,46.61,0],['Lienz',12.77,46.83,0],['Zell am See',12.8,47.32,0],['Bischofshofen',13.22,47.42,0],['Landeck',10.57,47.14,0],['Kitzbühel',12.39,47.45,0],['Spittal',13.5,46.8,0],['Hartberg',15.97,47.28,0]];
const RHS=[[0,'#4a4860'],[1,'#2e4a7a'],[25,'#3a67b0'],[50,'#5b8fe0'],[100,'#9cc0f4'],[150,'#e8f1ff']],RD=[[0,'#4a4860'],[1,'#5b8fe0'],[5,'#9cc0f4'],[10,'#e8f1ff']];
function mval(id){const p=P(id);return S.mm==='hs'?p.HS*100:ns(p)||0}
function mcol(v){const R=S.mm==='hs'?RHS:RD;return v<=0.5?R[0][1]:R.filter(r=>v>=r[0]).pop()[1]}
const ZV0=[0,0,MW,MH];
function zfix(v){let [x,y,w,h]=v;const a=ZA();if(w/h>a)h=w/a;else w=h*a;w=Math.max(MW/150,Math.min(MW,w));h=w/a;x=Math.max(0,Math.min(MW-w,x));y=h>MH?(MH-h)/2:Math.max(0,Math.min(MH-h,y));return[x,y,w,h]}
function FIT(){return !!(S.full||(S.host&&S.host._nw))}
function ZA(){if(!FIT())return MW/MH;try{const r=S.host._$('.wsmap svg').getBoundingClientRect();if(r.width>50&&r.height>50)return Math.max(.35,r.width/r.height)}catch(e){}return MW/MH}
function zset(o){const v=S.zv||ZV0;if(o==='home'){S.zv=FIT()?zfix([0,0,MW,MH]):null;return}if(LB[o]){const b=LB[o];S.zv=zfix([b[0],b[1]-22,b[2],b[3]+22]);return}const f=o==='in'?1/1.7:1.7,cx=v[0]+v[2]/2,cy=v[1]+v[3]/2,w=v[2]*f,h=v[3]*f;S.zv=zfix([cx-w/2,cy-h/2,w,h]);if(S.zv[2]>=MW-1&&!FIT())S.zv=null}
const vbs=v=>v.map(n=>n.toFixed(2)).join(' ');
const k0=()=>MW/((S.zv||ZV0)[2]);
function skiPanel(a,ids){const ai=S.ski,id=LRI[ai],D=plData();if(id)loadLR(id);const c=id?lrCnt(id):null,L=id&&S.lr[id]&&S.lr[id].d,tab=S.skt==='s'?'s':'l',HS=S.hl||'';
 const ST=s=>s==='open'?'<span class="st" style="color:#3ddc84">●</span>':s==='closed'?'<span class="st" style="color:#ff5a5f">✕</span>':'<span class="st" style="color:#6f6c80">○</span>';
 const LT={chairlift:TX('Sessel'),chair_lift:TX('Sessel'),chair:TX('Sessel'),gondola:TX('Gondel'),cable_car:'Seilbahn',draglift:'Schlepp',drag_lift:'Schlepp','t-bar':'Schlepp',j_bar:'Schlepp',platter:'Teller',rope_tow:'Seil',magic_carpet:'Band',mixed_lift:'Kombi',funicular:'Standseilbahn'};
 const DC=d=>{d=String(d||'').toLowerCase();return /easy|novice|blue|leicht/.test(d)?PCOL.e:/inter|red|mittel/.test(d)?PCOL.i:/adv|expert|black|schwer/.test(d)?PCOL.a:/freeride|route|extreme/.test(d)?PCOL.f:null};
 const row=(k,st,nm,ex)=>`<div class="wsli ${st==='closed'?'wzu':''} ${HS===k?'hl':''}" data-a="wsx" data-k="hl" data-o="${k}">${ST(st)}<span class="nm">${esc(nm)}</span>${ex||''}</div>`;
 let tabs='',rows='',nl=0,ns=0,nt='';
 if(L){const ls=L.lifts||[],ss=L.slopes||[];nl=ls.length;ns=ss.length;
  tabs=seg('skt',[['l',`${TX('Lifte')} <b style="color:#7ee0a0;font-weight:500">${c.l?c.l[0]:'–'}</b>/${nl}`],['s',`${TX('Pisten')} <b style="color:#7ee0a0;font-weight:500">${c.s?c.s[0]:'–'}</b>/${ns}`]],tab);
  if(tab==='l')rows=ls.map((x,i)=>{const t=LT[String(x.type||'').toLowerCase()];return row('l'+i,x.status,x.name,t?`<span class="ty">${t}</span>`:'')}).join('');
  else rows=ss.map((x,i)=>{let col=DC(x.difficulty);if(!col&&D){const o=D.r.find(o=>LRI[o.ar]===id&&(o.si||[]).includes(i));if(o)col=PCOL[o.t]}return row('s'+i,x.status,x.name,`<span class="df" style="background:${col||'transparent'};${col?'':'border:1px solid var(--bd)'}"></span>`)}).join('');
  const t=Date.parse(c&&c.t||'');nt=`${id==='schladming'?TX('Ganze 4-Berge-Skischaukel · '):''}${TX('Stand')} ${t?hm(t):'–'} · LiftRadar (Intermaps) · ${TX('Zeile antippen = auf Karte zeigen')}`}
 else{const seen=new Set(),pick=(A,p)=>A.map((o,i)=>[o,i]).filter(([o])=>o.ar===ai&&o.nm&&!seen.has(p+o.nm+'|'+o.rf)&&seen.add(p+o.nm+'|'+o.rf));
  const ol=D?pick(D.l,'l'):[],or=D?pick(D.r,'r'):[];nl=ol.length;ns=or.length;
  tabs=seg('skt',[['l',`${TX('Lifte')} ${nl}`],['s',`${TX('Pisten')} ${ns}`]],tab);
  rows=(tab==='l'?ol.map(([o,i])=>row('ol'+i,null,o.nm,'')):or.map(([o,i])=>row('or'+i,null,(o.rf?o.rf+' ':'')+o.nm,`<span class="df" style="background:${PCOL[o.t]||PCOL.u}"></span>`))).join('');
  nt=!id?TX('Kein Live-Status für dieses Gebiet · Namen aus OpenStreetMap'):S.lr[id]&&S.lr[id].err?TX('Live-Status nicht erreichbar · Namen aus OpenStreetMap'):TX('Lade Live-Status …')}
 if(!rows)rows=`<div class="wsmsg" style="padding:calc(var(--u)*1) 0">${TX('Keine')} ${tab==='l'?TX('Lifte'):TX('Pisten')} ${TX('mit Namen')}</div>`;
 return `<div class="card wsdp"><div class="wsk" style="color:#f3c27a">⛷ ${esc(a[0])}</div><div style="font-size:calc(var(--u)*1.25);color:var(--mu)">${a[3]}–${a[4]} m · ${a[1]} ${TX('km Pisten')} · ${a[2]} ${TX('Lifte')}${k0()<4?TX(' · nochmal antippen = hinzoomen'):''}</div>
  <div style="margin-top:calc(var(--u)*.6)">${tabs}</div><div class="wsll">${rows}</div>
  <div style="font-size:calc(var(--u)*1.05);color:var(--fa,#6f6c80)">${S.hln&&HS?TX('Auf der Karte nicht gefunden · '):''}${nt}</div></div>`}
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
function mapPage(){const F=favs(),ids=Object.keys(S.cur||{}).filter(id=>hasHS(id)&&!P(id)._dup),sel=S.sel&&P(S.sel).HS!=null?S.sel:(F[0]||ids[0]);S.sel=sel;
 const V=S.zv||ZV0,k=MW/V[2],q=n=>(n/k).toFixed(3),f1=n=>n.toFixed(2);
 let g=`<svg viewBox="${vbs(V)}" preserveAspectRatio="xMidYMid meet" style="touch-action:none" id="slider"><path d="${OTH}" fill="none" stroke="#33314a" stroke-width="${q(1)}"/>`;
 for(const l of LANDS)g+=`<path d="${LP[l]}" fill="#22212f" stroke="#4a4762" stroke-width="${q(1.4)}"/>`;
 if(GEON)g+='<g class="wsgel">'+relSvg(V,k,q)+'</g>';
 g+=lwSvg(k,q);
 for(const [n,a,b,m] of TW){if(!m&&k<1.6)continue;const [x,y]=PR(a,b);g+=`<rect x="${f1(x-2.5/k)}" y="${f1(y-2.5/k)}" width="${q(5)}" height="${q(5)}" fill="#6f6c80"/><text x="${f1(x+7/k)}" y="${f1(y+4/k)}" style="font-size:${q(11)}px;fill:#7d7a8f">${n}</text>`}
 if(SKON){loadX();skiMerge();let sl='';const LB=[];skiOrd().forEach(i=>{const a=SKI[i];const on=S.ski===i;if(a[7])g+=`<path d="${a[7]}" fill="${k>=4?(on?'rgba(226,163,60,.10)':'rgba(190,215,255,.05)'):(on?'rgba(226,163,60,.28)':'rgba(190,215,255,.13)')}" stroke="${on?'#e2a33c':'#8fa6c8'}" stroke-width="${q(on?1.6:.9)}" stroke-linejoin="round" data-a="wsx" data-k="ski" data-o="${i}"/>`;
  else g+=`<path d="M${f1(a[5])} ${f1(a[6]-4/k)}L${f1(a[5]+3.5/k)} ${f1(a[6]+2.5/k)}L${f1(a[5]-3.5/k)} ${f1(a[6]+2.5/k)}Z" fill="${on?'#e2a33c':'#8fa6c8'}" data-a="wsx" data-k="ski" data-o="${i}"/>`;
  const lw=(a[0].length*5.6+14)/k,lh=13/k,fr=!LB.some(b=>Math.abs(b[0]-a[5])<(b[2]+lw)/2&&Math.abs(b[1]-a[6])<lh);if((on||k>=3||(k>=1.6&&a[1]>=10)||a[1]>=30)&&(fr||on)&&(LB.push([a[5],a[6],lw]),1))sl+=`<text x="${f1(a[5])}" y="${f1(a[6]+15/k)}" text-anchor="middle" data-a="wsx" data-k="ski" data-o="${i}" style="font-size:${q(on?11.5:10)}px;fill:${on?'#f3c27a':'#aebfda'};font-style:italic;paint-order:stroke;stroke:#16151f;stroke-width:${q(3)}px">⛷ ${esc(a[0])}</text>`});S.skl=sl;g+='<g class="wsgel">'+plSvg(V,k,q)+'</g>'}else S.skl='';
 const ord=ids.slice().sort((a,b)=>mval(a)-mval(b)),R0=k<1.6?4.6:6.5;let hit='';
 for(const id of ord){const p=P(id),c=p._c||[];if(c.length<2)continue;const [x,y]=PR(c[0],c[1]),v=mval(id),z=v<=0.5;
  g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${q(z?R0*.6:R0)}" fill="${mcol(v)}" stroke="#16151f" stroke-width="${q(1.6)}"/>`;
  hit+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${q(k<1.6?9:13)}" fill="transparent" data-a="wsx" data-k="sel" data-o="${id}"/>`}
 F.forEach((id,i)=>{const c=P(id)._c||[];if(c.length<2)return;const [x,y]=PR(c[0],c[1]);g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${q(R0+4)}" fill="none" stroke="${COL[i]}" stroke-width="${q(2.5)}"/>`});
 {const c=P(sel)._c||[];if(c.length>1){const [x,y]=PR(c[0],c[1]);g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${q(R0+7)}" fill="none" stroke="#fff" stroke-width="${q(2.5)}"/><text x="${f1(x)}" y="${f1(y-(R0+13)/k)}" text-anchor="middle" style="font-size:${q(13)}px;fill:#fff;font-weight:600;paint-order:stroke;stroke:#16151f;stroke-width:${q(3)}px">${esc(sn(sel))}</text>`}}
 g+=S.skl+hit+'</svg>';
 const R=S.mm==='hs'?RHS:RD,vl=`<div class="wsvl"><b>${S.mm==='hs'?TX('Schnee cm'):TX('Neu 24 h cm')}</b>${R.map(([v,c],i)=>`<div><i style="background:${c}"></i>${i?(i<R.length-1?v+'–'+(R[i+1][0]-1):v+'+'):'0'}</div>`).reverse().join('')}</div>`;
 const SW=(d,x='')=>`<svg viewBox="0 0 28 14">${d}</svg>${x}`,ln=(c,w,da,o)=>`<path d="M2 7H26" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${da?` stroke-dasharray="${da}"`:''}${o?` opacity="${o}"`:''}/>`;
 const leg=!SKON?'':k<4?`<span>${TX('⛷ Skigebiet antippen · nochmal antippen = hineinzoomen · dann Pisten und Lifte mit Live-Status')}</span><span class="at">OpenSkiMap · © ${TX('OpenStreetMap-Mitwirkende')}</span>`
  :`<span>${SW(ln(PCOL.e,2.6))}${TX('leicht')}</span><span>${SW(ln(PCOL.i,2.6))}${TX('mittel')}</span><span>${SW(ln(PCOL.a,2.6))}${TX('schwer')}</span><span>${SW(ln(PCOL.f,2.4,'5 3'))}${TX('Skiroute')}</span><i class="sep"></i>
  <span>${SW(ln('#3ddc84',8,0,.25)+ln(PCOL.e,2.6))}${TX('Piste offen')}</span><span>${SW(ln('#4a475c',1.6,'2 2.4'))}${TX('Piste zu')}</span><i class="sep"></i>
  <span>${SW(ln('#16151f',4.5)+ln('#3ddc84',2)+'<circle cx="3" cy="7" r="2.4" fill="#3ddc84"/><circle cx="25" cy="7" r="2.4" fill="#3ddc84"/>')}${TX('Lift offen')}</span><span>${SW(ln('#ff5a5f',2,'3 2')+'<circle cx="14" cy="7" r="5.2" fill="#16151f" stroke="#ff5a5f" stroke-width="1.2"/><path d="M11 4L17 10M17 4L11 10" stroke="#ff5a5f" stroke-width="1.5" stroke-linecap="round"/>')}${TX('Lift zu')}</span><span>${SW(ln('#16151f',4.5)+ln('#b48cff',2)+'<circle cx="3" cy="7" r="2.4" fill="#b48cff"/><circle cx="25" cy="7" r="2.4" fill="#b48cff"/>')}${TX('ohne Status')}</span>
  <span class="at">OpenSkiMap · © OSM · LiftRadar · Relief: AWS Terrain Tiles (Mapzen)</span>`;
 const zb=`<div class="wszb"><button data-a="wsx" data-k="zoom" data-o="in">+</button><button data-a="wsx" data-k="zoom" data-o="out">−</button><button data-a="wsx" data-k="zoom" data-o="home" title="${TX('Ganze Karte')}">⤢</button>${S.host&&S.host._full?`<button class="wsfs" data-a="wsx" data-k="full" data-o="1" title="${TX('Vollbild')}">${S.full?'✕':'⛶'}</button>`:''}</div>
 <div class="wszl"><button class="wssk ${SKON?'on':''}" data-a="wsx" data-k="skion" data-o="1">${TX('⛷ Skigebiete')}</button><button class="wssk ${GEON?'on':''}" data-a="wsx" data-k="geon" data-o="1">${TX('⛰ Gelände')}</button><button class="wssk lw ${LWON?'on':''}" data-a="wsx" data-k="lwon" data-o="1">${TX('⚠ Lawinen')}</button></div>`;
 const p=P(sel),isF=F.includes(sel);loadOne('wk',sel);const from=Date.now()-7*864e5,d=S.wk[sel],sp=d?ser(d,'HS',cm,from,3*36e5):[];
 const inV=id=>{const c=P(id)._c||[];if(c.length<2)return 0;const [x,y]=PR(c[0],c[1]);return x>=V[0]&&x<=V[0]+V[2]&&y>=V[1]&&y<=V[1]+V[3]};
 const top=ids.filter(inV).sort((a,b)=>P(b).HS-P(a).HS).slice(0,4);
 const dp=S.ski!=null&&SKON&&SKI[S.ski]?skiPanel(SKI[S.ski],ids):S.lwr&&LWON?lwPanel(S.lwr):`<div class="card wsdp"><div class="wsk" style="color:var(--tx)">${esc(nm(sel))}</div><div style="font-size:calc(var(--u)*1.25);color:var(--mu)">${(p._c||[])[2]||'–'} m · ${esc(TX(LN[p._l]||''))} · ${esc(p.operator||'')}</div>
  <div class="wsm" style="margin-top:calc(var(--u)*1)"><div class="wsb">${fx(p.HS!=null?p.HS*100:null)}<small>cm</small></div><div class="wsn24"><b>${fx(ns(p))}<small>cm</small></b><span>${TX('Neuschnee 24 h')}</span></div></div>
  ${lwBadge([sel])?`<div style="margin:calc(var(--u)*.2) 0 calc(var(--u)*.4)">${lwBadge([sel])}</div>`:''}
  ${sp.length?chart(320,80,[{d:sp,c:isF?colOf(sel,F):'#5b8fe0',fill:1}],{from,min:0,max:50,step:50,lab:0,fit:1}).replace(/<text[^>]*>[^<]*<\/text>/g,'').replace(/<line[^>]*\/>/g,''):`<div class="wsmsg" style="padding:calc(var(--u)*1) 0">${d===undefined?TX('Lade Verlauf …'):''}</div>`}
  <div style="font-size:calc(var(--u)*1.1);color:var(--fa,#6f6c80)">${TX('7 Tage')} · ${TX('Änderung 24 h')} ${sg(p.HSD_24!=null?p.HSD_24*100:null)} · 72 h ${sg(p.HSD_72!=null?p.HSD_72*100:null)} cm</div>
  <div style="display:flex;gap:calc(var(--u)*1);margin-top:calc(var(--u)*.6)"><button class="wsfb pr" data-a="wsx" data-k="peek" data-o="${sel}">${TX('Verlauf öffnen ›')}</button><button class="wsfb st ${isF?'on':''}" data-a="wsx" data-k="fav" data-o="${sel}">${isF?TX('★ Favorit'):TX('☆ Favorit')}</button></div>
  <div class="wsfl">${Date.now()-S.flT<6e3?esc(S.fl):''}</div>
  <div class="wsk" style="margin-top:calc(var(--u)*.2)">${TX('Am meisten Schnee')}${S.zv?TX(' · im Ausschnitt'):''}</div>${top.map(t=>`<div class="wstop" data-a="wsx" data-k="sel" data-o="${t}">${esc(nm(t))}<b>${fx(P(t).HS*100)} cm</b></div>`).join('')}</div>`;
 return `<div class="wsp"><div class="wstb">${seg('mode',[['fav',TX('★ Favoriten')],['map',TX('Karte')]],'map')}${seg('mm',[['hs',TX('Schneehöhe')],['d',TX('Neuschnee 24 h')]],S.mm)}<span class="wsx2">${TX('Punkt antippen · zwei Finger/Mausrad = zoomen · Ringe = Favoriten (max. 4)')}${S.linE?' · Tirol-LWD nicht erreichbar':''}</span></div>
 <div style="flex:1;min-height:0;display:flex;gap:calc(var(--u)*1.6)"><div class="card wsmap">${g}${zb}${vl}<div class="wsml2">${(LWON&&(S.lwr||!leg))?lwLeg():leg||''}</div></div>${dp}</div></div>`}
/* Pinch/Pan auf der Karte: viewBox direkt am SVG ändern, am Ende in S.zv übernehmen */
function bindMap(host){const R0=host&&host._root;if(R0&&!R0._wsm){R0._wsm=1;let dn=null;
  R0.addEventListener('pointerdown',e=>{dn=e.pointerType==='mouse'&&!e.button&&e.composedPath().some(n=>n.classList&&n.classList.contains('wsmap'))?[e.clientX,e.clientY]:null},true);
  R0.addEventListener('pointerup',e=>{const d=dn;dn=null;if(!d||e.pointerType!=='mouse'||Math.hypot(e.clientX-d[0],e.clientY-d[1])>6)return;const s=host._$('.wsmap svg');if(!s)return;let b=null,bd=1e9;
   s.querySelectorAll('[data-k="sel"]').forEach(c=>{const r=c.getBoundingClientRect(),q=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY);if(q<bd){bd=q;b=c}});
   if(b&&bd<=Math.max(16,b.getBoundingClientRect().width/2+4)){S.nc=Date.now();window.austriaSnowCore.set('sel',b.dataset.o)}},true)}
 const sv=host&&host._$&&host._$('.wsmap svg');if(!sv||sv._wb)return;sv._wb=1;const pt=new Map();let v0=null,st=null,mv=false;
 const vb=()=>sv.getAttribute('viewBox').split(' ').map(Number),sc=v=>{const r=sv.getBoundingClientRect();return Math.max(v[2]/r.width,v[3]/r.height)},
 cen=()=>{const a=[...pt.values()];return a.length>1?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])]:[a[0][0],a[0][1],0]},
 start=()=>{v0=vb();st=cen()};
 sv.addEventListener('pointerdown',e=>{clearTimeout(S.upT);S.gest=Date.now();pt.set(e.pointerId,[e.clientX,e.clientY]);start()});
 sv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;if(e.pointerType==='mouse'&&!e.buttons){up(e);return}pt.set(e.pointerId,[e.clientX,e.clientY]);S.gest=Date.now();const c=cen();if(!mv&&Math.hypot(c[0]-st[0],c[1]-st[1])<9&&Math.abs(c[2]-st[2])<9)return;mv=true;S.gest=Date.now();if(LITE())sv.classList.add('wsmv');
  const s=sc(v0),r=sv.getBoundingClientRect(),ox=(r.width-v0[2]/s)/2,oy=(r.height-v0[3]/s)/2,f=pt.size>1&&st[2]>0&&c[2]>0?st[2]/c[2]:1;
  const ax=v0[0]+(st[0]-r.left-ox)*s,ay=v0[1]+(st[1]-r.top-oy)*s,w=v0[2]*f,h=v0[3]*f,nx=ax-(c[0]-r.left-ox)*s*f,ny=ay-(c[1]-r.top-oy)*s*f;
  sv.setAttribute('viewBox',vbs(zfix([nx,ny,w,h])))});
 function up(e){if(!pt.delete(e.pointerId))return;if(pt.size){start();return}if(!mv){S.gest=0;if(S.dirty)setTimeout(ping,50)}if(mv){S.nc=Date.now();const v=vb();S.zv=v[2]>=MW-1&&!FIT()?null:v;S.gest=0;mv=false;clearTimeout(S.upT);S.upT=setTimeout(ping,LITE()?600:150)}}
 sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);sv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')up(e)});
 sv.addEventListener('wheel',e=>{e.preventDefault();if(LITE())sv.classList.add('wsmv');const v=vb(),s=sc(v),r=sv.getBoundingClientRect(),ox=(r.width-v[2]/s)/2,oy=(r.height-v[3]/s)/2,ax=v[0]+(e.clientX-r.left-ox)*s,ay=v[1]+(e.clientY-r.top-oy)*s,f=e.deltaY>0?1.25:0.8,n=zfix([ax-(ax-v[0])*f,ay-(ay-v[1])*f,v[2]*f,v[3]*f]);sv.setAttribute('viewBox',vbs(n));S.zv=n[2]>=MW-1&&!FIT()?null:n;clearTimeout(S.wt);S.wt=setTimeout(ping,600)},{passive:false});
 sv.addEventListener('click',e=>{if(Date.now()-(S.nc||0)<450){e.stopPropagation();e.preventDefault()}},true)}
/* ---------- Favoriten-Seite ---------- */
function favPage(){const F=favs(),L=S.peek?[S.peek]:F,n=L.length;L.forEach(id=>{loadOne('wk',id);const w=wid(id);if(w&&w!==id)loadOne('wk',w)});if(S.view!=='woche')L.forEach(id=>loadOne('yr',id));
 const tb=`<div class="wstb">${seg('mode',[['fav',TX('★ Favoriten')],['map',TX('Karte')]],S.peek?'':'fav')}${S.peek?`<span class="wspk">${esc(nm(S.peek))}</span><button class="wsfb st ${F.includes(S.peek)?'on':''}" style="flex:none" data-a="wsx" data-k="fav" data-o="${S.peek}">${F.includes(S.peek)?TX('★ Favorit'):TX('☆ Favorit')}</button><span class="wsfl">${Date.now()-S.flT<6e3?esc(S.fl):''}</span>`:''}</div>`;
 if(!n)return `<div class="wsp">${tb}<div class="wsmsg">${TX('Noch keine Favoriten – auf der Karte eine Station antippen und „☆ Favorit“ wählen (bis zu 4).')}</div></div>`;
 const C=id=>S.peek?'#5b8fe0':colOf(id,F);
 const now=Date.now(),win=S.view!=='woche',td=new Date(),sm=new Date(td.getMonth()>=8?td.getFullYear():td.getFullYear()-1,9,1);
 const m30=S.view==='m30',src=win?S.yr:S.wk,f0=m30?now-30*864e5:win?sm.getTime():now-7*864e5;let hs=L.map(id=>({d:ser(src[id],'HS',cm,f0,(m30?3:win?6:1)*36e5),c:C(id),n:sn(id),fill:n<=2?1:0}));
 if(win&&!m30){const first=Math.min(...hs.map(q=>{const i=q.d.findIndex(a=>a[1]>2);return i<0?now:q.d[i][0]}));const f1=Math.min(now-14*864e5,first-3*864e5);if(f1>f0)hs=hs.map(q=>({...q,d:q.d.filter(a=>a[0]>=f1)}));var from=Math.max(f0,f1)}else var from=f0;
 let to=0,vjn='';if(S.view==='vj'){const sp=new Date(sm);sp.setFullYear(sp.getFullYear()-1);const sh=sm.getTime()-sp.getTime(),se=new Date(sm.getFullYear()+1,6,1).getTime();
  const pv=L.map(id=>({d:ser(S.yr[id],'HS',cm,sp.getTime(),6*36e5).filter(a=>a[0]<sm.getTime()).map(a=>[a[0]+sh,a[1]]),c:C(id),dash:1,rn:sn(id)+' (Vorjahr)'}));
  if(pv.some(q=>q.d.length)){const lp=Math.max(...pv.map(q=>{let i=q.d.length-1;while(i>0&&q.d[i][1]<=2)i--;return q.d.length?q.d[i][0]+14*864e5:0}));to=Math.min(se,Math.max(now,lp));const fp=Math.min(...pv.map(q=>{const i=q.d.findIndex(a=>a[1]>2);return i<0?to:q.d[i][0]}));from=Math.min(from,Math.max(sm.getTime(),fp-3*864e5));hs=hs.concat(pv)}else vjn=TX('keine Vorjahresdaten beim LWD')}
 const w7=now-7*864e5,WI=[...new Set(L.map(wid).filter(Boolean))],wc=w=>C(L.find(id=>wid(id)===w)),tiles=WI.length>2?`<div class="wswl">${WI.slice(0,4).map(w=>{const p=P(w);return`<div><span class="wsd" style="--c:${wc(w)}"></span>${esc(sn(w))}<b>${fx(p.VW!=null?kmh(p.VW):null)} km/h ${dirTx(p.DW)}</b><span>${TX('Böen')} ${fx(p.VW_MAX!=null?kmh(p.VW_MAX):null)}</span></div>`}).join('')}</div>`:WI.map(w=>windTile(w,wc(w))).join('');let right;
 if(S.right==='wind'){const ws=WI.flatMap(w=>{const d=S.wk[w];return[{d:ser(d,'VW_MAX',kmh,w7,2*36e5),c:wc(w),dash:1,rn:sn(w)+' '+TX('Böen')},{d:ser(d,'VW',kmh,w7,2*36e5),c:wc(w),n:'',rn:sn(w)}]});
  right=`<div class="wsh"><div class="wsk">${TX('Wind · 7 Tage')}</div>${seg('right',[['temp',TX('Temperatur')],['wind','Wind']],S.right)}</div>${WI.length?chart(370,150,ws,{from:w7,min:0,max:40,step:20,lab:0,id:'wi',unit:' km/h'})+'<div class="wsleg">'+TX('km/h · ━ Mittel · ┅ Böen')+'</div>':'<div class="wsmsg">'+TX('Keine Windmessung bei diesen Stationen')+'</div>'}<div class="wsw">${tiles}</div>`}
 else{const ts=L.filter(id=>P(id).TA!=null).map(id=>({d:ser(S.wk[id],'TA',deg,w7,36e5),c:C(id),n:(q=>q.length<=11?q:(q.split(' ').pop().length<=11?q.split(' ').pop():q.slice(0,9)+'.'))(sn(id))}));
  right=`<div class="wsh"><div class="wsk">${TX('Temperatur · 7 Tage')}</div>${seg('right',[['temp',TX('Temperatur')],['wind','Wind']],S.right)}</div>${chart(370,150,ts,{from:w7,min:-6,max:6,step:6,unit:'°',zero:1,lab:1,auto:1,id:'ta'})}${tiles?`<div class="wsk" style="margin:calc(var(--u)*.4) 0 calc(var(--u)*.8)">${TX('Wind · jetzt')}</div><div class="wsw">${tiles}</div>`:''}`}
 const noHS=!hs.some(q=>q.d.length),busy=L.some(id=>S.busy['wk'+id]||S.busy['yr'+id]);const vjl=S.view==='vj'?`<div class="wsleg">${TX('━ dieser Winter · ┅ letzter Winter')}${vjn?' · '+vjn:''}</div>`:'';
 return `<div class="wsp">${tb}<div class="wsr n${n}">${L.map(id=>stCard(id,C(id))).join('')}</div>
 <div class="card wsch"><div class="wsl"><div class="wsh"><div class="wsk">${TX('Schneehöhe')}</div>${seg('view',[['woche',TX('7 Tage')],['m30',TX('30 Tage')],['winter',TX('Winter')],['vj',TX('Vorjahr')]],S.view)}</div>
 ${noHS?`<div class="wsmsg">${busy?TX('Lade Verlauf …'):TX('Kein Verlauf verfügbar')}</div>`:chart(S.host&&S.host._nw?380:740,S.host&&S.host._nw?250:300,hs,{from,to,min:0,max:50,step:50,lab:1,id:'hs',unit:' cm'})}<div class="wsleg" style="margin-top:calc(var(--u)*.3)">${TX('Ins Diagramm tippen oder wischen: Werte an dieser Stelle')}</div>${vjl}</div>
 <div class="wsrt">${right}</div></div></div>`}
/* Antippen/Wischen im Diagramm: senkrechte Linie + Werte der nächsten Messung je Reihe */
function ovl(id,t){const C=S.ch[id];if(!C||!C.sets.length)return'';const X=v=>C.L+(v-C.t0)/(C.t1-C.t0)*C.w,Y=v=>C.T+(1-(v-C.mn)/(C.mx-C.mn||1))*C.h;
 const rows=[];C.sets.forEach(q=>{let b=null,bd=1e15;for(const a of q.d){const d=Math.abs(a[0]-t);if(d<bd){bd=d;b=a}}if(b&&bd<2*864e5)rows.push([q,b])});if(!rows.length)return'';
 const t1=rows[0][1][0],d=new Date(t1),dt=d.getDate()+'.'+(d.getMonth()+1)+'. '+hm(t1),x=X(t1),lines=[dt].concat(rows.map(([q,b])=>(q.rn||q.n||'')+' '+fx(b[1],C.u==='°'?1:0)+C.u)),bw=Math.max(...lines.map(l=>l.length))*7.2+14,bh=lines.length*16+8,bx=x+bw+12>C.L+C.w?x-bw-8:x+8;
 let g=`<g class="wsxh" pointer-events="none"><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${C.T}" y2="${C.T+C.h}" stroke="#8f8ca0" stroke-dasharray="2 3"/>`;
 rows.forEach(([q,b])=>g+=`<circle cx="${X(b[0]).toFixed(1)}" cy="${Y(b[1]).toFixed(1)}" r="4" fill="${q.c}" stroke="#fff" stroke-width="1.5"/>`);
 return g+`<rect x="${bx.toFixed(1)}" y="${C.T+2}" width="${bw.toFixed(0)}" height="${bh}" rx="6" fill="#14131d" opacity=".92"/>`+lines.map((l,i)=>`<text x="${(bx+7).toFixed(1)}" y="${C.T+18+i*16}" style="font-size:13px;fill:${i?'#e8e6f0':'#8f8ca0'}">${esc(l)}</text>`).join('')+'</g>'}
/* Antippen/Wischen im Diagramm: Linie + Werte; bleibt 20 s stehen (auch über Neuzeichnen hinweg) */
function readout(e){const sv=e.target&&e.target.closest&&e.target.closest('svg[data-ch]');if(!sv)return;if(e.type==='pointermove'&&!e.buttons&&e.pointerType==='mouse')return;const id=sv.dataset.ch,C=S.ch[id];if(!C)return;
 const r=sv.getBoundingClientRect(),s=Math.max(C.W/r.width,C.H/r.height),vx=(e.clientX-r.left-(r.width-C.W/s)/2)*s,t=C.t0+Math.max(0,Math.min(1,(vx-C.L)/C.w))*(C.t1-C.t0);
 S.ro={id,t,T:Date.now()};const o=sv.querySelector('.wsxh');if(o)o.remove();sv.insertAdjacentHTML('beforeend',ovl(id,t))}
function bindAll(host){bindMap(host);const r=host&&host._root;const ll=r&&r.querySelector&&r.querySelector('.wsll');if(ll){if(S.llTop)ll.scrollTop=S.llTop;if(!ll._wsl){ll._wsl=1;ll.addEventListener('scroll',()=>{S.llTop=ll.scrollTop},{passive:true})}}if(r&&!r._wsch){r._wsch=1;r.addEventListener('pointerdown',readout);r.addEventListener('pointermove',readout)}}
/* Diagnose-Anzeige (vorübergehend): FPS, längster Frame, Aufbauzeit, Neuaufbauten/s, SVG-Elemente, Browser-Version */
const DG={b:0,n:0,f:0,mx:0,last:0,el:null,on:0};
function dgLoop(t){if(DG.last){const d=t-DG.last;DG.f++;if(d>DG.mx)DG.mx=d}DG.last=t;requestAnimationFrame(dgLoop)}
window.austriaSnowCore={
 L:s=>TX(s),lang(x){x=String(x||'de').slice(0,2)==='de'?'de':'en';if(x!==LANG){LANG=x;S.dirty=1;ping()}},
 redraw(){if(FIT())S.zv=zfix(S.zv||[0,0,MW,MH]);else if(S.zv&&S.zv[2]>=MW-1)S.zv=null;S.dirty=1;ping()},
 cfg(c){PERF=String(c.performance||'auto');if(c.avalanche!==undefined)LWA=c.avalanche!==false;if(c.favorites_entity!==undefined)FAVE=c.favorites_entity||null;if(Array.isArray(c.stations)&&c.stations.length)DEF=c.stations.map(String).slice(0,4);if(c.mode&&!S._m0){S._m0=1;S.mode=c.mode==='map'?'map':'fav'}if(c.ski!==undefined&&!S._s0){S._s0=1;try{if(localStorage.getItem('austriaSnowSki')==null)SKON=!!c.ski}catch(e){SKON=!!c.ski}}if(c.terrain!==undefined&&!S._t0){S._t0=1;try{if(localStorage.getItem('austriaSnowTerrain')==null)GEON=!!c.terrain}catch(e){GEON=!!c.terrain}}S.dirty=1},
 sub(){loadCur();const F=favs();if(!S.cur||!F.length)return'';return F.map(id=>fx(P(id).HS!=null?P(id).HS*100:null)).join(' · ')+' cm'},
 set(k,v){S.ro=null;if(k==='view')S.view=v;else if(k==='right')S.right=v;else if(k==='mm')S.mm=v;else if(k==='mode'){S.mode=v;S.peek=''}else if(k==='sel'){S.sel=v;S.ski=null;S.lwr=null}else if(k==='skt'){S.skt=v;S.hl=null;S.llTop=0}else if(k==='hl'){if(S.hl===v){S.hl=null;S.hln=0}else{S.hl=v;S.hln=!hlZoom()}}else if(k==='ski'){S.lwr=null;if(S.ski!==+v){S.hl=null;S.hln=0;S.llTop=0}if(S.ski===+v){const a=SKI[+v];S.zv=zfix([a[5]-MW/56,a[6]-MH/56,MW/28,MH/28])}S.ski=+v}else if(k==='full'){S.full=v==='0'?false:!S.full;const h=S.host;if(h&&h._full)h._full(S.full);setTimeout(()=>{S.zv=zfix(S.zv||[0,0,MW,MH]);if(!FIT()&&S.zv[2]>=MW-1)S.zv=null;S.dirty=1;ping()},400)}else if(k==='lwon'){LWON=!LWON;if(!LWON)S.lwr=null;try{localStorage.setItem('austriaSnowAval',LWON?'1':'0')}catch(e){}}else if(k==='lwr'){if(Date.now()-S.nc<500)return;S.lwr=S.lwr===v?null:v;S.ski=null}else if(k==='geon'){GEON=!GEON;try{localStorage.setItem('austriaSnowTerrain',GEON?'1':'0')}catch(e){}}else if(k==='skion'){SKON=!SKON;if(!SKON){S.ski=null;S.hl=null};try{localStorage.setItem('austriaSnowSki',SKON?'1':'0')}catch(e){}}else if(k==='peek'){S.peek=v;S.mode='fav'}else if(k==='zoom')zset(v)
  else if(k==='fav'){const F=favs().slice(),i=F.indexOf(v);if(i>=0){F.splice(i,1);S.fl=sn(v)+TX(' entfernt')}else if(F.length>=4){S.fl=TX('Schon 4 Favoriten – erst einen entfernen')}else{F.push(v);S.fl=sn(v)+TX(' ist jetzt Favorit')}S.flT=Date.now();if(i>=0||F.length<=4)setFavs(F);setTimeout(ping,6100)}ping()},
 tile(host){if(host){S.hosts.add(host);S.host=host}loadCur();const F=(host&&host._stations)||DEF;F.forEach(id=>loadOne('wk',id));if(!S.cur)return S.err?'':`<div class="lbl">${TX('Schnee')}</div><div class="mut">${TX('Lade …')}</div>`;if(!F.length)return'';
  const n=F.length,from=Date.now()-7*864e5,v=(id,i)=>{const p=P(id),x=ns(p);return`<div class="wsv"><b><span class="wsd" style="--c:${COL[i]};margin-right:calc(var(--u)*.8)"></span>${fx(p.HS!=null?p.HS*100:null)}<small>cm</small>${x?`<span class="wsx1">❄+${fx(x)}</span>`:''}</b><div>${esc(sn(id))}</div><div class="wsns">❄ ${x?'+'+fx(x):'0'} ${TX('cm in 24 h')}</div></div>`};
  const sets=F.map((id,i)=>({d:ser(S.wk[id],'HS',cm,from,3*36e5),c:COL[i],fill:n<=2?1:0}));
  const nq=F.map(id=>{const x=ns(P(id));return x?'+'+fx(x):'0'}).join(' · ');requestAnimationFrame(()=>window.austriaSnowCore.fit(host));
  return CSS+`<div class="wst"><div class="lbl">${esc(host&&host._title||TX('Schnee'))}<span class="wsq">❄ 24 h: ${nq} cm</span></div><div class="wsrow n${n}">${F.map(v).join('')}</div>${sets.some(q=>q.d.length)?chart(330,64,sets,{from,min:0,max:50,step:50,lab:0,fit:1}).replace(/<text[^>]*>[^<]*<\/text>/g,'').replace(/<line[^>]*\/>/g,''):''}<div class="wsft">${lwBadge(F)?lwBadge(F)+' · ':''}${TX('7 Tage')}</div></div>`},
 fit(host){try{const el=host&&host._$&&host._$('.snow'),w=host&&host._$&&host._$('.wrap');if(!el||!w)return;const sd=el.parentElement;el.classList.remove('c1','c2','nn');sd.classList.remove('wsnoh');if(!el.firstElementChild||!el.offsetParent)return;const lim=w.getBoundingClientRect().bottom-parseFloat(getComputedStyle(w).paddingBottom)+1,ok=()=>Math.max(el.getBoundingClientRect().bottom,sd.lastElementChild.getBoundingClientRect().bottom)<=lim;el.classList.remove('nn');if(ok())return;el.classList.add('c1');if(ok())return;sd.classList.add('wsnoh');if(ok())return;sd.classList.remove('wsnoh');el.classList.add('c2')}catch(e){}},
 page(host){if(host){S.hosts.add(host);S.host=host}if(S.gest&&Date.now()-S.gest<4e3&&S.lastPg)return S.lastPg;S.gest=0;/* nur neu bauen, wenn sich etwas geändert hat (ping) oder alle 30 s – sonst baut jedes HA-Update die ganze Karte neu */if(!S.dirty&&S.lastPg&&Date.now()-(S.lastT||0)<3e4)return S.lastPg;S.dirty=0;S.lastT=Date.now();const T0=performance.now();const r=this._page(host);S.lastPg=r;DG.b=performance.now()-T0;DG.n++;requestAnimationFrame(()=>bindAll(host));return r},
 _page(host){loadCur();skiMerge();/* Tirol-LWD (loadLin) aus: CORS, Fabi 17.12. */
  if(!S.cur)return[CSS+`<div class="wsmsg">${S.err?TX('Keine Daten von lawinen.at (')+esc(S.err)+')':TX('Lade Daten von lawinen.at …')}</div>`,'LWD Steiermark'];
  const F=favs();if(S.mode==='map')return[CSS+mapPage(),TX('Stmk · Sbg · Ktn · Tirol · ')+Object.keys(S.cur).filter(id=>hasHS(id)&&!P(id)._dup).length+TX(' Schneemessstellen · lawinen.at')+(S.linN?' + LWD Tirol':'')+' · '+standOf(F.length?F:Object.keys(S.cur).slice(0,3))];
  return[CSS+favPage(),(S.peek?'Station':TX('Favoriten'))+' · LWD · '+standOf(S.peek?[S.peek]:F)]}};
setInterval(()=>{if(S.hosts.size){loadCur();[...new Set(favs().concat(DEF))].forEach(id=>{if(S.wkT[id])loadOne('wk',id);if(S.yrT[id])loadOne('yr',id)})}},6e4);
})();
/* ---------- Home-Assistant-Karten ---------- */
const ASC_CSS=`:host{display:block}
ha-card{display:block;overflow:hidden;background:#0d0f15;border-radius:var(--ha-card-border-radius,12px);color:#f2f3f6}
.root{--tx:#f2f3f6;--mu:#98a0af;--fa:#a0a4ad;--bd:rgba(255,255,255,.075);--sf:rgba(255,255,255,.055);--sf2:rgba(255,255,255,.1);
 position:relative;box-sizing:border-box;color:var(--tx);font-family:Inter,"Segoe UI",Roboto,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.big{container-type:size;height:var(--asc-h,640px)}
.big .root{--u:min(calc(100cqw/124),calc(100cqh/66));height:100%;padding:calc(var(--u)*1.6);display:flex;flex-direction:column;gap:calc(var(--u)*1);font-size:calc(var(--u)*1.6)}
.hd{display:flex;align-items:baseline;gap:calc(var(--u)*1.2);flex:none}.hd b{font-size:calc(var(--u)*2);font-weight:500}.hd span{font-size:calc(var(--u)*1.2);color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bd{flex:1;min-height:0}
.small{container-type:inline-size}
.small .root{--u:calc(100cqw/42);padding:calc(var(--u)*1.6) calc(var(--u)*2);font-size:calc(var(--u)*1.6);cursor:pointer}
.card{background:var(--sf);border:1px solid var(--bd);border-radius:calc(var(--u)*2.2);box-sizing:border-box}
.lbl{display:flex;align-items:baseline;gap:calc(var(--u)*1);font-size:calc(var(--u)*1.25);letter-spacing:.12em;text-transform:uppercase;color:var(--mu);font-weight:600}
.mut{color:var(--mu);font-size:calc(var(--u)*1.5)}
button{font-family:inherit}
/* Handy/Hochformat: schmale Karte (< 640 px) – alles untereinander, Höhe nach Inhalt, größere Tippflächen */
.big.narrow{container-type:inline-size;height:auto}
.big.narrow .root{--u:calc(100cqw/40);height:auto;padding:calc(var(--u)*1.8) calc(var(--u)*1.4);gap:calc(var(--u)*1.2)}
.narrow .hd{flex-direction:column;align-items:flex-start;gap:calc(var(--u)*.4)}.narrow .hd b{font-size:calc(var(--u)*2.5)}.narrow .hd span{white-space:normal;font-size:calc(var(--u)*1.2)}
.narrow .wsp{height:auto;gap:calc(var(--u)*1.2)}
.narrow .wstb{flex-wrap:wrap;gap:calc(var(--u)*.8)}.narrow .wsx2{display:none}
.narrow .wstb .wsseg{flex:1 1 auto}.narrow .wsseg button{flex:1;text-align:center;white-space:nowrap;padding:calc(var(--u)*1.1) calc(var(--u)*1.2)!important;font-size:calc(var(--u)*1.5)}
.narrow .wsp>div[style*="display:flex"]{flex-direction:column!important;gap:calc(var(--u)*1.2)!important}
.narrow .wsmap{flex:none!important;height:auto;padding:calc(var(--u)*5.4) calc(var(--u)*.6) calc(var(--u)*.6)!important}.narrow .wsmap svg{flex:none;height:auto;aspect-ratio:4/5;max-height:72vh}.narrow .wsml2{font-size:calc(var(--u)*.85)!important;min-height:0!important;gap:calc(var(--u)*.3) calc(var(--u)*1)!important}
.narrow .wszl{left:calc(var(--u)*1);top:calc(var(--u)*1);gap:calc(var(--u)*.4)}.narrow .wszl .wssk{margin-left:0}.narrow .wszl button{padding:calc(var(--u)*.9) calc(var(--u)*1);font-size:calc(var(--u)*1.35);border-radius:calc(var(--u)*1.6)}
.narrow .wszb{top:calc(var(--u)*1);right:calc(var(--u)*1)}.narrow .wszb button:nth-child(-n+2){display:none}.narrow .wszb button{width:calc(var(--u)*3.8);height:calc(var(--u)*3.8);line-height:calc(var(--u)*3.8);font-size:calc(var(--u)*2)}
.narrow .wsvl{display:none}
.narrow .wsml2{height:auto;min-height:calc(var(--u)*2.4);font-size:calc(var(--u)*1.2)}
.narrow .wsdp{width:auto!important;overflow:visible}
.narrow .wsfb{padding:calc(var(--u)*1.4)}
.narrow .wstop{padding:calc(var(--u)*.9) 0}
.narrow .wsll{max-height:calc(var(--u)*40)}
.narrow .wsr{flex-direction:column}
.narrow .wsm{flex-wrap:wrap;gap:calc(var(--u)*1.2)}.narrow .wsi{flex-basis:100%}
.narrow .wsh{flex-wrap:wrap;gap:calc(var(--u)*.6)}.narrow .wsh .wsseg{width:100%}
.narrow .wsrt{border-left:0;padding-left:0;border-top:1px solid var(--bd);padding-top:calc(var(--u)*1.4);margin-top:calc(var(--u)*1.4)}
.narrow .wsch{flex-direction:column}
/* Vollbild: nur die Karte, ganze Fläche */
.big.full{position:fixed;inset:0;z-index:9;height:100vh!important;height:100dvh!important;border-radius:0}
.big.full .root{height:100%!important}.full .hd,.full .wstb,.full .wsdp{display:none!important}
.full .wsp{height:100%!important}.full .wsp>div[style*="display:flex"]{flex:1!important;min-height:0}
.full .wsmap{flex:1!important;height:auto!important;border-radius:0}.full .wsmap svg{aspect-ratio:auto!important;flex:1!important;min-height:0;height:auto}
.full .wsfs{background:#e2a33c!important;color:#1a1828!important}.narrow.full .wsml2{font-size:calc(var(--u)*.85);min-height:0;gap:calc(var(--u)*.3) calc(var(--u)*1)}.narrow .wsch>*{width:auto!important;min-width:0}
`;
const ascEsc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ascCore=()=>window.austriaSnowCore;
class AustriaSnowBase extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._root=this.shadowRoot;this._last='';}
 _$(s){return this.shadowRoot.querySelector(s)}
 set hass(h){const f=!this._h;this._h=h;const c=this._cfg||{},lg=c.language||(h&&((h.locale&&h.locale.language)||h.language))||'de';ascCore().lang(lg);if(f)this._req()}
 get hass(){return this._h}
 _req(){if(this._raf)return;this._raf=requestAnimationFrame(()=>{this._raf=0;if(!this.isConnected)return;try{this._update()}catch(e){console.error('austria-snow-card',e)}})}
 connectedCallback(){this._req();if(!this._iv)this._iv=setInterval(()=>this._req(),3e4)}
 disconnectedCallback(){clearInterval(this._iv);this._iv=0;const c=ascCore();c&&c._drop&&c._drop(this)}
}
class AustriaSnowCard extends AustriaSnowBase{
 static getStubConfig(){return{stations:['TAUP2','LAWI2'],mode:'map',ski:true}}
 setConfig(c){this._cfg=Object.assign({},c||{});ascCore().cfg(this._cfg);
  this.shadowRoot.innerHTML=`<style>${ASC_CSS}</style><ha-card class="big${this._nw?' narrow':''}" style="--asc-h:${/^\d+$/.test(String(this._cfg.height||''))?this._cfg.height+'px':ascEsc(this._cfg.height||'640px')}"><div class="root"><div class="hd"><b></b><span></span></div><div class="bd"></div></div></ha-card>`;
  this._last='';const r=this.shadowRoot;
  r.addEventListener('click',e=>{const t=e.composedPath().find(n=>n&&n.dataset&&n.dataset.a==='wsx');if(!t)return;e.preventDefault();ascCore().set(t.dataset.k,t.dataset.o)});
  this._req()}
 connectedCallback(){super.connectedCallback();if(!this._ro){this._ro=new ResizeObserver(e=>{const w=e[0].contentRect.width,n=w>0&&w<640,c=this._$('ha-card');if(n!==!!this._nw||(c&&n!==c.classList.contains('narrow'))){this._nw=n;if(c)c.classList.toggle('narrow',n);const k=ascCore();k&&k.redraw&&k.redraw();this._req()}else if(c&&c.classList.contains('full')){clearTimeout(this._rzT);this._rzT=setTimeout(()=>{const k=ascCore();k&&k.redraw&&k.redraw();this._req()},120)}});this._ro.observe(this)}}
 _full(on){const c=this._$('ha-card');if(!c)return;c.classList.toggle('full',on);
  try{if(on&&!document.fullscreenElement&&this.requestFullscreen)this.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement===this)document.exitFullscreen()}catch(e){}
  if(!this._fsl){this._fsl=1;document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&c.classList.contains('full')){const k=ascCore();k&&k.set('full','0')}})}
  const k=ascCore();k&&k.redraw&&k.redraw();this._req()}
 getCardSize(){return 12}
 getGridOptions(){return{columns:'full',rows:12,min_rows:8}}
 _update(){const tb=this._$('.hd b'),tt=this._cfg.title||ascCore().L('Schnee Österreich');if(tb&&tb.textContent!==tt)tb.textContent=tt;const r=ascCore().page(this);if(!r)return;const [html,sub]=r,bd=this._$('.bd');if(bd&&html!==this._last){bd.innerHTML=html;this._last=html}const sp=this._$('.hd span');if(sp&&sp.textContent!==sub)sp.textContent=sub||''}
}
class AustriaSnowTile extends AustriaSnowBase{
 static getStubConfig(){return{stations:['TAUP2','LAWI2'],title:'Tauplitz · Schnee'}}
 setConfig(c){this._cfg=Object.assign({},c||{});this._stations=Array.isArray(c.stations)&&c.stations.length?c.stations.map(String).slice(0,4):null;this._title=c.title||'Schnee';
  this.shadowRoot.innerHTML=`<style>${ASC_CSS}</style><ha-card class="small"><div class="root"></div></ha-card>`;this._last='';
  this._$('.root').addEventListener('click',()=>{const a=this._cfg.tap_action;if(a&&a.action==='navigate'&&a.navigation_path){history.pushState(null,'',a.navigation_path);window.dispatchEvent(new CustomEvent('location-changed'))}});
  this._req()}
 getCardSize(){return 3}
 getGridOptions(){return{columns:6,rows:3,min_rows:2}}
 _update(){const html=ascCore().tile(this),el=this._$('.root');if(el&&html!==this._last){el.innerHTML=html||'';this._last=html}}
}
if(!customElements.get('austria-snow-card'))customElements.define('austria-snow-card',AustriaSnowCard);
if(!customElements.get('austria-snow-tile'))customElements.define('austria-snow-tile',AustriaSnowTile);
window.customCards=window.customCards||[];
if(!window.customCards.some(c=>c.type==='austria-snow-card'))window.customCards.push(
 {type:'austria-snow-card',name:'Austria Snow Card',description:'Snow depths from the Austrian avalanche services and ski areas with slopes, lifts and live status',preview:false,documentationURL:'https://github.com/LK3D/austria-snow-card'},
 {type:'austria-snow-tile',name:'Austria Snow Tile',description:'Snow depth and new snow of up to 4 stations',preview:false,documentationURL:'https://github.com/LK3D/austria-snow-card'});
console.info('%c AUSTRIA-SNOW-CARD %c v0.4.4 ','background:#4f8fe8;color:#fff;border-radius:3px 0 0 3px','background:#222;color:#fff;border-radius:0 3px 3px 0');
