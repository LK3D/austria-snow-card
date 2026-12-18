"""Leistung einstellbar + Vollbild (Fabi 18.12.): performance: auto | saver | full
saver = Sparmodus vom Fire-Tablet (Relief nur in Skigebieten, Gelände/Pisten beim Schieben aus, Neuzeichnen 600 ms nach der Geste)
full  = Relief überall, beim Schieben alles sichtbar, Neuzeichnen nach 150 ms
auto  = saver auf Amazon-Fire-Geräten (Silk/KF…) oder ≤ 2 GB RAM, sonst full"""

CODE = r"""
let PERF='auto';
const LITE=()=>PERF==='saver'||(PERF!=='full'&&(/Silk|\bKF[A-Z]{3,6}\b/.test(navigator.userAgent)||(navigator.deviceMemory&&navigator.deviceMemory<=2)));
"""

def apply(rep):
    rep("let SKON=(()=>", CODE.strip() + "\nlet SKON=(()=>")
    # beim Schieben/Zoomen ausblenden nur im Sparmodus
    rep("sv.classList.add('wsmv');", "if(LITE())sv.classList.add('wsmv');", 2)
    rep("S.upT=setTimeout(ping,600)", "S.upT=setTimeout(ping,LITE()?600:150)")
    # Relief: Sparmodus nur Skigebiete, sonst ganzer Ausschnitt; ab Zoom 2 statt 3
    rep("BB:skiBB()}})", "BB:LITE()?skiBB():[[X0+1.5,Y0+1.5,X0+W-1.5,Y0+H-1.5]]}})")
    rep("const key=trZ(k)+'|'+(k<6?2:k<20?1:0)+'|'", "const key=trZ(k)+'|'+(k<6?2:k<20?1:0)+'|'+(LITE()?'s':'f')+'|'")
    rep("function relSvg(V,k,q){if(k<3)return'';", "function relSvg(V,k,q){if(k<(LITE()?3:2))return'';")
    # Vollbild: Ausschnitt passt sich dem Bildschirm an (auch Hochformat), Österreich bleibt mittig
    rep("const a=MW/MH;if(w/h>a)", "const a=ZA();if(w/h>a)")
    rep("y=Math.max(0,Math.min(MH-h,y));return[x,y,w,h]}", "y=h>MH?(MH-h)/2:Math.max(0,Math.min(MH-h,y));return[x,y,w,h]}\nfunction FIT(){return !!(S.full||(S.host&&S.host._nw))}\nfunction ZA(){if(!FIT())return MW/MH;try{const r=S.host._$('.wsmap svg').getBoundingClientRect();if(r.width>50&&r.height>50)return Math.max(.35,r.width/r.height)}catch(e){}return MW/MH}")
    rep("if(o==='home'){S.zv=null;return}", "if(o==='home'){S.zv=FIT()?zfix([0,0,MW,MH]):null;return}")
    rep("if(S.zv[2]>=MW-1)S.zv=null}", "if(S.zv[2]>=MW-1&&!FIT())S.zv=null}")
    rep("S.zv=v[2]>=MW-1?null:v;", "S.zv=v[2]>=MW-1&&!FIT()?null:v;")
    rep("S.zv=n[2]>=MW-1?null:n;", "S.zv=n[2]>=MW-1&&!FIT()?null:n;")
    # Gelände: hoher Ausschnitt (Vollbild Hochformat) braucht mehr Kacheln -> gröbere Zoomstufe statt gar nichts
    rep("function trReq(V,k,key){const z=trZ(k),n=256*2**z,", "function trReq(V,k,key){let z=trZ(k),n=256*2**z;const ")
    rep("const tx0=tx(lo(X0)),tx1=tx(lo(X0+W)),ty0=ty(la(Y0)),ty1=ty(la(Y0+H));if((tx1-tx0+1)*(ty1-ty0+1)>48)return;", "let tx0,tx1,ty0,ty1;for(;;){n=256*2**z;tx0=tx(lo(X0));tx1=tx(lo(X0+W));ty0=ty(la(Y0));ty1=ty(la(Y0+H));if((tx1-tx0+1)*(ty1-ty0+1)<=48)break;if(z<=6)return;z--}")
    # Schnelles Wischen hing manchmal (Fabi 18.12.): ein Neuaufbau (Gelände/Daten fertig) ersetzte das SVG,
    # während der Finger schon wieder unten war -> Geste ging ins Leere. Jetzt gilt jede Berührung sofort als Geste.
    rep("sv.addEventListener('pointerdown',e=>{clearTimeout(S.upT);pt.set(", "sv.addEventListener('pointerdown',e=>{clearTimeout(S.upT);S.gest=Date.now();pt.set(")
    rep("pt.set(e.pointerId,[e.clientX,e.clientY]);const c=cen();if(!mv", "pt.set(e.pointerId,[e.clientX,e.clientY]);S.gest=Date.now();const c=cen();if(!mv")
    rep("if(pt.size){start();return}if(mv){", "if(pt.size){start();return}if(!mv){S.gest=0;if(S.dirty)setTimeout(ping,50)}if(mv){")
    # Konfiguration
    rep(" cfg(c){", " cfg(c){PERF=String(c.performance||'auto');")
    # Vollbild: bei Größenänderung (Vollbild an, Drehen, Adressleiste) Ausschnitt ans neue Seitenverhältnis anpassen
    rep(" redraw(){S.dirty=1;ping()}", " redraw(){if(FIT())S.zv=zfix(S.zv||[0,0,MW,MH]);else if(S.zv&&S.zv[2]>=MW-1)S.zv=null;S.dirty=1;ping()}")
    # Vollbild: Knopf + Zustand; die Karte (src/card.js) macht das eigentliche Vollbild
    rep("title=\"${TX('Ganze Karte')}\">⤢</button></div>", "title=\"${TX('Ganze Karte')}\">⤢</button>${S.host&&S.host._full?`<button class=\"wsfs\" data-a=\"wsx\" data-k=\"full\" data-o=\"1\" title=\"${TX('Vollbild')}\">${S.full?'✕':'⛶'}</button>`:''}</div>")
    rep("else if(k==='lwon'){", "else if(k==='full'){S.full=v==='0'?false:!S.full;const h=S.host;if(h&&h._full)h._full(S.full);setTimeout(()=>{S.zv=zfix(S.zv||[0,0,MW,MH]);if(!FIT()&&S.zv[2]>=MW-1)S.zv=null;S.dirty=1;ping()},400)}else if(k==='lwon'){")
