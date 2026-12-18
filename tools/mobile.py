"""Handy/Hochformat (< 640 px): Kern-Anpassungen; das Layout selbst steht als CSS in src/card.js (.narrow)."""
def apply(rep):
    # Hauptdiagramm in schmaler Karte mit kleinerem Koordinatensystem, damit die Schrift lesbar bleibt
    rep("chart(740,300,hs,", "chart(S.host&&S.host._nw?380:740,S.host&&S.host._nw?250:300,hs,")
    # Karte meldet Breitenwechsel -> Seite neu aufbauen
    rep(" cfg(c){", " redraw(){S.dirty=1;ping()},\n cfg(c){")
