#!/usr/bin/env python3
"""Baut dist/austria-snow-card.js aus src/core.js (Kern) + src/card.js (HA-Karten).
Kern stammt aus „Wand Schnee“ v2.19.1; hier nur die nötigen Ersetzungen."""
import re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
VER = (R/'VERSION').read_text().strip()
s = (R/'src/core-wand-schnee-2.19.1.js').read_text()

def rep(old, new, count=1, regex=False):
    global s
    n = len(re.findall(old, s, re.S)) if regex else s.count(old)
    if n != count:
        sys.exit(f'Anker {old[:60]!r}: {n}x statt {count}x')
    s = re.sub(old, new, s, flags=re.S) if regex else s.replace(old, new)

# Kopf
s = s[s.index('\n')+1:]
rep("(()=>{if(window.wandSchnee)return;\n", "(()=>{if(window.austriaSnowCore)return;\nlet FAVE=null,DEF=['TAUP2','LAWI2'];\n")
rep("FAVE='input_text.wand_schnee_favoriten',DEF=['TAUP2','LAWI2'],", "")
# globale Namen
rep('window.wandSchneePisten', 'window.austriaSnowPisten', 3)
rep('window.wandSchneePX', 'window.austriaSnowPX', 2)
rep('window.wandSchneeSki', 'window.austriaSnowSki', 3)
rep("'wandSchneeSki2'", "'austriaSnowSki'", 2)
rep("'wandSchneeGel2'", "'austriaSnowTerrain'", 2)
rep("'wandSchneeFav'", "'austriaSnowFav'", 2)
rep("console.warn('wand-schnee", "console.warn('austria-snow", s.count("console.warn('wand-schnee"))
# Daten aus dist/data/ neben der Karte (HACS: /hacsfiles/austria-snow-card/data/…)
rep("['r1','r2','r3'].forEach(n=>import(location.origin+'/local/wand-schnee/'+n+'.js?v=219')",
    "['stm','r1','r2','r3'].forEach(n=>import(new URL('./data/'+n+'.js?v='+ASC_VER,import.meta.url).href)")
# Diagnose-Zeile raus
rep(r"\nsetInterval\(\(\)=>\{try\{const h=S\.host,r=h&&h\._root.*?\},1000\);", "", regex=True)
# Saison-Pause (nur Fabis Wandtablet) raus
rep(r"/\* v2\.18:.*?window\.wandSchnee=\{", "window.austriaSnowCore={", regex=True)
rep("if(r&&typeof r[0]==='string')r[0]+='<i class=\"wscalm\" hidden></i>';", "")
rep("window.wandSchnee.", "window.austriaSnowCore.", s.count("window.wandSchnee."))
# Kachel: Stationen + Titel aus der Kartenkonfiguration
rep("loadCur();const F=DEF;F.forEach", "loadCur();const F=(host&&host._stations)||DEF;F.forEach")
rep("${n<=2&&F.every(id=>/^(TAUP|LAWI)/.test(id))?'Tauplitz · ':''}Schnee<span", "${esc(host&&host._title||'Schnee')}<span")
rep("<div class=\"wsft\">7 Tage · antippen für Verlauf</div>", "<div class=\"wsft\">7 Tage</div>")
# Konfiguration von außen
rep("window.austriaSnowCore={", "window.austriaSnowCore={\n cfg(c){if(c.favorites_entity!==undefined)FAVE=c.favorites_entity||null;if(Array.isArray(c.stations)&&c.stations.length)DEF=c.stations.map(String).slice(0,4);if(c.mode&&!S._m0){S._m0=1;S.mode=c.mode==='map'?'map':'fav'}if(c.ski!==undefined&&!S._s0){S._s0=1;try{if(localStorage.getItem('austriaSnowSki')==null)SKON=!!c.ski}catch(e){SKON=!!c.ski}}if(c.terrain!==undefined&&!S._t0){S._t0=1;try{if(localStorage.getItem('austriaSnowTerrain')==null)GEON=!!c.terrain}catch(e){GEON=!!c.terrain}}S.dirty=1},")
# Achsenbeschriftung „150 cm“ wurde links abgeschnitten
rep('function chart(W,H,sets,o){const L=40,', 'function chart(W,H,sets,o){const L=52,')
# Zweisprachigkeit
sys.path.insert(0, str(R/'tools')); import i18n, json
for o, n, c in i18n.EDITS: rep(o, n, c)
import avalanche
avalanche.apply(rep)
i18n.EN.update(avalanche.EN)
i18n.EN['Vollbild']='Full screen'
import legend
i18n.EN.update(legend.EN)
rep("let FAVE=null,DEF=['TAUP2','LAWI2'];\n", "let FAVE=null,DEF=['TAUP2','LAWI2'],LANG='de';\nconst EN="+json.dumps(i18n.EN, ensure_ascii=False)+";\nconst TX=s=>LANG==='en'&&EN[s]!=null?EN[s]:s;\n")
rep("window.austriaSnowCore={\n cfg(c){", "window.austriaSnowCore={\n L:s=>TX(s),lang(x){x=String(x||'de').slice(0,2)==='de'?'de':'en';if(x!==LANG){LANG=x;S.dirty=1;ping()}},\n cfg(c){")
import mobile
mobile.apply(rep)
import perf
perf.apply(rep)
legend.apply(rep)
assert 'wandSchnee' not in s and 'wand_schnee' not in s, [m.start() for m in re.finditer('wand.?[sS]chnee', s)][:5]

card = (R/'src/card.js').read_text()
hdr = (R/'src/header.js').read_text().replace('@VERSION@', VER)
out = hdr + f"const ASC_VER='{VER}';\n" + s + '\n' + card.replace('@VERSION@', VER)
(R/'dist/austria-snow-card.js').write_text(out)

# Daten: globale Namen anpassen
for n, src in [('stm', 'src/data-stm.js'), ('r1', 'src/data-r1.js'), ('r2', 'src/data-r2.js'), ('r3', 'src/data-r3.js')]:
    t = (R/src).read_text()
    t = t.replace('window.wandSchneePisten', 'window.austriaSnowPisten').replace('window.wandSchneePX', 'window.austriaSnowPX').replace('window.wandSchneeSki', 'window.austriaSnowSki')
    t = re.sub(r'^/\*.*?\*/', lambda m: m.group(0).replace('Wand Schnee', 'austria-snow-card').replace('Wird von austria-snow-card gelesen, nicht löschen.', '').replace('Wird von austria-snow-card gelesen, nicht lösc', ''), t, count=1, flags=re.S)
    assert 'wandSchnee' not in t, n
    (R/f'dist/data/{n}.js').write_text(t)
print('ok', VER, len(out.encode()))
