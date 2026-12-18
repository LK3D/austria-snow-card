#!/usr/bin/env python3
"""Testdaten für die Lawinen-Vorschau: regions.txt (vereinfachte EAWS-Mikroregionen, 1/200°, Delta-kodiert)
-> <land>_micro-regions.geojson.json, und gekürzte Lageberichte vom 18.12.2026 -> 2026-12-18-<land>.de.json"""
import json, pathlib
H = pathlib.Path(__file__).parent
feats = {}
for ln in (H/'regions.txt').read_text().split('\n'):
    if not ln.strip(): continue
    rid, rings = ln.split('|')
    polys = []
    for r in rings.split(';'):
        x = y = 0; pts = []
        for p in r.split(' '):
            dx, dy = map(int, p.split(',')); x += dx; y += dy; pts.append([x/200, y/200])
        pts.append(pts[0]); polys.append([pts])
    land = 'AT-' + rid[:2]
    feats.setdefault(land, []).append({'type': 'Feature', 'properties': {'id': 'AT-'+rid, 'start_date': None, 'end_date': None},
                                       'geometry': {'type': 'MultiPolygon', 'coordinates': polys}})
for l, f in feats.items():
    (H/f'{l}_micro-regions.geojson.json').write_text(json.dumps({'type': 'FeatureCollection', 'features': f}))

V = {'g': 'low', 'm': 'moderate', 'e': 'considerable'}
def dr(s):
    out = []
    for t in s.split():
        v, e, p = t.split('/')
        o = {'mainValue': V[v], 'validTimePeriod': p}
        if e: o['elevation'] = {('upperBound' if e[0] == '<' else 'lowerBound'): e[1:]}
        out.append(o)
    return out
def pr(s):
    out = []
    for t in s.split():
        k, e, a = t.split('/')
        o = {'problemType': k, 'aspects': a.split(','), 'validTimePeriod': 'all_day'}
        if e: o['elevation'] = {('upperBound' if e[0] == '<' else 'lowerBound'): e[1:]}
        out.append(o)
    return out
ALL = 'N,NE,E,SE,S,SW,W,NW'
B = {
 'AT-06': ('LWD Steiermark', [
  ('06-02=Totes Gebirge Süd;06-01=Dachsteingebiet;06-06=Rottenmanner Tauern;06-10-01=Steirische Ybbstaler Alpen;06-04-01=Schladminger Tauern Nord;06-10-02=Hochschwabgebiet;06-05=Wölzer Tauern Nord;06-03=Ennstaler Alpen',
   'm//all_day', 'persistent_weak_layers/>treeline/W,NW,N,NE,E gliding_snow//'+ALL,
   'In den Hochlagen steht das Altschneeproblem im Vordergrund! Spontane Gleitschneelawinen sind möglich!', 'steady'),
  ('06-11=Mürzsteger Alpen;06-09=Eisenerzer Alpen;06-08-02=Gaaler Alpen;06-07-01=Wölzer Tauern Süd;06-08-01=Triebener Tauern;06-04-02=Schladminger Tauern Süd',
   'm//all_day', 'persistent_weak_layers/>treeline/W,NW,N,NE,SE,E gliding_snow//W,SW,SE,S,E', 'Älteren Triebschnee beachten.', 'steady'),
  ('06-13-01=Fischbacher Alpen Ost;06-14-01=Fischbacher Alpen West;06-14-02=Fischbacher Alpen;06-12=Mürztaler Alpen;06-07-02=Murberge Ost;06-18-02=Gurktaler Alpen Ost;06-18-01=Murberge West;06-17=Seetaler Alpen;06-16=Koralpe Ost;06-15-01=Stub- und Gleinalpe;06-15-02=Gleinalpe Ost;06-18-03=Gurktaler Alpen West;06-13-03=Jogelland;06-13-02=Steirisches Wechselgebiet',
   'g//all_day', 'wet_snow//W,SW,SE,S,E', 'Wenig Schnee - vereinzelte Gefahrenstellen beachten.', 'increasing')]),
 'AT-05': ('LWD Salzburg', [
  ('05-09=Goldberggruppe Nord;05-07=Venedigergruppe Mitte;05-18=Loferer und Leoganger Steinberge;05-06=Glocknergruppe Mitte;05-17=Steinernes Meer, Hochkönig, Hagengebirge, Göllstock;05-05=Goldberggruppe Mitte;05-16=Tennengebirge, Gosaukamm;05-04=Niedere Tauern Alpenhauptkamm;05-15=Kitzbüheler Alpen Oberpinzgau;05-03=Weisseck, Muhrtal;05-02=Niedere Tauern Süd;05-11=Venedigergruppe Nord;05-10=Glocknergruppe Nord',
   'm/<1800/all_day e/>1800/all_day', 'persistent_weak_layers/>1800/E,W,NE,N,NW wind_slab/>treeline/'+ALL,
   'Südföhn legt frischen Triebschnee auf schwachen Altschnee', 'steady'),
  ('05-12=Pongauer Grasberge;05-21=Chiemgauer Alpen Süd;05-20=Untersbergstock;05-19=Osterhorngruppe, Gamsfeldgruppe;05-08=Niedere Tauern Nord;05-14=Kitzbüheler Alpen Glemmtal;05-13=Dientner Grasberge',
   'g/<1800/all_day m/>1800/all_day', 'persistent_weak_layers/>1800/E,W,NE,N,NW gliding_snow//E,SW,SE,W,S', 'Langlebiges Altschneeproblem', 'steady'),
  ('05-01=Nockberge', 'g//all_day', 'persistent_weak_layers/>2000/E,W,NE,N,NW', 'Ungünstiger Schneedeckenaufbau in der Höhe', 'steady')]),
 'AT-02': ('LWD Kärnten', [
  ('02-03-01-01=Ankogel- Hochalmgruppe;02-03-02=Hafnergruppe;02-01-02-01=Goldberggruppe Süd;02-01-01=Glocknergruppe Pasterze',
   'm/<2200/all_day e/>2200/all_day', 'persistent_weak_layers/>2200/'+ALL, 'Vorsicht vor schwachem Altschnee.', 'steady'),
  ('02-03-01-02=Reisseckgruppe;02-01-02-02=Sadniggruppe;02-02=Schobergruppe Ost;02-09=Kreuzeckgruppe;02-14=Karnische Alpen Lesachtal;02-16=Karnische Alpen – Oisternig;02-10=Gailtaler Alpen West;02-15-02=Karnische Alpen Nassfeld;02-15-01=Karnische Alpen Plöckenpass',
   'g/<2200/all_day m/>2200/all_day', 'persistent_weak_layers/>2200/W,NE,NW,N,E', 'Schwacher Altschnee.', 'increasing'),
  ('02-05-02=Gurktaler Alpen Süd;02-06-02=Saualpe Süd;02-05-01=Gurktaler Alpen Mitte;02-04-01=Nockberge Mitte;02-04-02=Nockberge Süd;02-08=Koralpe West;02-07=Packalpe;02-12-02=Goldeckgruppe;02-12-01=Gailtaler Alpen Ost;02-11=Gailtaler Alpen Mitte;02-06-01=Saualpe Nord;02-19=Karawanken Ost;02-18=Karawanken Mitte;02-17=Karawanken West;02-13=Villacher Alpe',
   'g//all_day', '', 'Geringe Lawinengefahr.', 'increasing')]),
 'AT-07': ('LWD Tirol', [
  ('07-23-02=Zillertaler Alpen Nordwest;07-23-01=Zillertaler Alpen Nordost;07-26-02=Goldried;07-21=Gurgler Gruppe;07-26-01=Glocknergruppe Süd;07-22=Stubaier Alpen Mitte;07-24=Venedigergruppe Süd;07-25=Lasörlinggruppe;07-05=Brandenberger Alpen;07-06=Kaisergebirge - Waidringer Alpen;07-18=Kitzbüheler Alpen Wildseeloder;07-02-01=Ammergauer Alpen Süd;07-04-02=Karwendel Ost;07-17-02=Kitzbüheler Alpen Brixental;07-17-01=Kitzbüheler Alpen Wildschönau;07-15=Tuxer Alpen West;07-16=Tuxer Alpen Ost;07-19=Glockturmgruppe;07-14-04=Kalkkögel;07-09=Grieskogelgruppe;07-14-05=Serleskamm;07-14-02=Kühtai - Geigenkamm;07-14-03=Sellrain - Alpeiner Berge;07-14-01=Kaunergrat;07-20=Weißkugelgruppe;07-12=Silvretta Ost;07-13=Samnaungruppe;07-08=Lechtaler Alpen Mitte;07-02-02=Lechtaler Alpen Ost;07-04-01=Karwendel West;07-11=Verwallgruppe Ost;07-03=Mieminger Gebirge',
   'm/<1800/all_day e/>1800/all_day', 'persistent_weak_layers/>1800/W,NE,NW,N,E gliding_snow/<2400/SE,W,SW,S,E',
   'Weiterhin heikle Lawinensituation. Schwachschichten im Altschnee erfordern Vorsicht und Zurückhaltung.', 'steady'),
  ('07-07=Lechtaler Alpen West;07-10=Verwallgruppe Mitte;07-01=Allgäuer Alpen Ost', 'm//all_day',
   'persistent_weak_layers/>1800/W,NE,NW,N,E gliding_snow/<2400/SE,W,SW,S,E', 'Schwachschichten im Altschnee erfordern Vorsicht.', 'steady'),
  ('07-27=Deferegger Alpen Ost;07-28=Schobergruppe West;07-29-02=Lienzer Dolomiten;07-29-03=Kreuzeckgruppe Osttirol;07-29-01=Karnische Alpen Osttirol',
   'g/<treeline/all_day m/>treeline/all_day', 'wind_slab/>treeline/W,NE,NW,N,E persistent_weak_layers/>treeline/W,NE,NW,N,E',
   'Triebschnee und schwacher Altschnee sind die Hauptgefahr.', 'increasing')]),
}
for l, (src, bs) in B.items():
    out = []
    for i, (r, d, p, h, t) in enumerate(bs):
        out.append({'bulletinID': f'{l}-{i}', 'lang': 'de', 'publicationTime': '2026-12-17T16:00:00+00:00',
                    'validTime': {'startTime': '2026-12-17T16:00:00+00:00', 'endTime': '2026-12-18T16:00:00+00:00'},
                    'regions': [{'regionID': 'AT-'+x.split('=')[0], 'name': x.split('=', 1)[1]} for x in r.split(';')],
                    'dangerRatings': dr(d), 'avalancheProblems': pr(p), 'avalancheActivity': {'highlights': h},
                    'tendency': [{'tendencyType': t}], 'source': {'provider': {'name': src}}})
    (H/f'2026-12-18-{l}.de.json').write_text(json.dumps({'bulletins': out}, ensure_ascii=False))
print({l: len(f) for l, f in feats.items()})
