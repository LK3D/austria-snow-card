# Austria Snow Card

🇬🇧 [English](README.md) · 🇦🇹 Deutsch

Home-Assistant-Karte für **Schneehöhen der österreichischen Lawinenwarndienste** und **Skigebiete mit Pisten, Liften und Live-Status** – auf einer zoombaren Karte.

![Karte](docs/map.png)

> Screenshots mit Beispieldaten.

## Funktionen

- **Karte** mit allen Schneemessstationen aus Steiermark, Salzburg, Kärnten und Tirol (lawinen.at), eingefärbt nach Schneehöhe oder Neuschnee 24 h
- Zoomen mit zwei Fingern, Mausrad oder Knöpfen; Station antippen → Details, 7-Tage-Verlauf, als Favorit merken
- **Favoriten** (bis 4): Schneehöhe 7 Tage / 30 Tage / Winter / Vorjahr, Temperatur und Wind, Werte durch Antippen ablesen
- **Skigebiete** (≈190 Gebiete aus OpenSkiMap): Umrisse, Pisten nach Schwierigkeit, Lifte; Live-Status offen/zu über LiftRadar, Lift-/Pistenliste
- **Gelände**: Schattenrelief in Skigebieten und Höhenlinien (AWS Terrain Tiles), Berechnung im Web Worker
- **Lawinenwarnstufe** (EAWS): Schalter „⚠ Lawinen“ färbt die Warnregionen nach Stufe 1–5; Region antippen → Stufe nach Höhe, Lawinenprobleme, Kurztext und Gültigkeit. Stationen, Favoriten und Kachel zeigen ein kleines Stufen-Abzeichen
- **Vollbild**-Knopf auf der Karte (⛶), am Handy auch im Hochformat
- **Handy-Layout**: unter 640 px Breite alles untereinander (Karte oben, Details darunter) mit größeren Knöpfen
- Zweite kleine Karte **Kachel** für bis zu 4 Stationen

| Skigebiet | Favoriten | Kachel |
|---|---|---|
| ![](docs/ski-area.png) | ![](docs/favorites.png) | ![](docs/tile.png) |

## Installation (HACS)

1. HACS → ⋮ → **Benutzerdefinierte Repositories** → `https://github.com/LK3D/austria-snow-card`, Typ **Dashboard**
   (ab HA 2026.11: **Einstellungen → Marketplace → Add from link**)
2. „Austria Snow Card“ herunterladen, Browser neu laden

Manuell: Inhalt von `dist/` nach `/config/www/austria-snow-card/` kopieren und `/local/austria-snow-card/austria-snow-card.js` als Ressource (JavaScript-Modul) eintragen. Der Ordner `data/` muss neben der Datei liegen.

## Konfiguration

```yaml
type: custom:austria-snow-card
title: Schnee Österreich      # optional
height: 640                   # px oder CSS-Wert, z. B. 80vh
mode: map                     # map | fav (Startansicht)
stations: [TAUP2, LAWI2]      # Standard-Favoriten
favorites_entity: input_text.schnee_favoriten   # optional, sonst im Browser gespeichert
ski: true                     # Skigebiete beim ersten Öffnen an
terrain: false                # Gelände beim ersten Öffnen an
avalanche: true               # Abzeichen mit Warnstufe (Standard an); Kartenschalter unabhängig
language: de                  # optional: de | en, sonst HA-Sprache
performance: auto             # auto | saver | full – saver: Relief nur in Skigebieten, Gelände/Pisten beim Schieben aus (auto = saver auf Amazon-Fire-Tablets)
```

Am besten in einer Ansicht vom Typ **Panel** oder in Sections mit voller Breite.

```yaml
type: custom:austria-snow-tile
title: Tauplitz · Schnee
stations: [TAUP2, LAWI2]
tap_action:                   # optional
  action: navigate
  navigation_path: /dashboard-schnee/0
```

**Stations-IDs:** Steiermark ohne Präfix (`TAUP2`), andere Länder mit Präfix: `sbg:…`, `ktn:…`, `tir:…`. Am einfachsten: auf der Karte antippen und „☆ Favorit“ wählen.

**Favoriten in HA speichern:** Einen Text-Helfer (`input_text`, max. 255 Zeichen) anlegen und als `favorites_entity` angeben. Dann gelten die Favoriten auf allen Geräten.

## Hinweise

- Alle Daten werden direkt im Browser geladen (lawinen.at, liftradar.eu, AWS). Kein Konto, kein API-Key.
- LiftRadar wird höchstens einmal pro Stunde und Skigebiet abgefragt.
- Sprache Deutsch oder Englisch: automatisch nach der HA-Sprache, oder fest mit `language: de` / `language: en`. Dunkles Design.
- Vorarlberg, Ober- und Niederösterreich fehlen noch (lawinen.at liefert dafür keine Stationslisten im gleichen Format).

## Quellen und Lizenzen

Code: [MIT](LICENSE). Ski-Daten: © OpenStreetMap-Mitwirkende, OpenSkiMap, [ODbL](DATA-LICENSE.md). Messwerte: Lawinenwarndienste der Länder (lawinen.at). Live-Status: LiftRadar (CC BY 4.0, Intermaps). Gelände: AWS Terrain Tiles (Mapzen). Lawinenwarnstufe: Lawinenwarndienste der Länder über EAWS / avalanche.report, Regionen von regions.avalanches.org. Details: [DATA-LICENSE.md](DATA-LICENSE.md).

## Haftungsausschluss

- Dies ist ein **inoffizielles** Community-Projekt. Es steht in keiner Verbindung zu den Lawinenwarndiensten der Länder, lawinen.at, EAWS, avalanche.report, OpenSkiMap, OpenStreetMap, LiftRadar, Intermaps oder Amazon Web Services und wird von diesen weder unterstützt noch empfohlen.
- Die Messwerte der Stationen und die Lageberichte werden **live im Browser** geladen (lawinen.at, avalanche.report, regions.avalanches.org). Dieses Projekt speichert sie nicht und gibt sie nicht weiter, alle Rechte bleiben bei den Inhabern.
- **Keine Gewähr** für Richtigkeit, Vollständigkeit oder Verfügbarkeit. Messwerte können falsch, verspätet oder lückenhaft sein. **Die Karte ist nicht zur Beurteilung der Lawinengefahr oder zur Tourenplanung gedacht.** Die angezeigte Warnstufe ist nur eine Übersicht und kann veraltet oder unvollständig sein. Maßgeblich ist immer der vollständige offizielle Lawinenlagebericht.
- Rechteinhaber, die eine Datenquelle entfernt oder geändert haben möchten, können ein [Issue eröffnen](https://github.com/LK3D/austria-snow-card/issues). Die Quelle wird dann umgehend entfernt.

## Entwicklung

`python3 tools/build.py` baut `dist/` aus `src/`. Testseite: `tools/test/` (Playwright, Beispieldaten). Die Generatoren für die Ski-Daten liegen in `tools/data-gen/` (noch nicht automatisiert).
