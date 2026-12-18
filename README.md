# Austria Snow Card

🇬🇧 English · 🇦🇹 [Deutsch](README.de.md)

A Home Assistant dashboard card for **snow depths from the Austrian avalanche warning services** and **ski areas with slopes, lifts and live status**, on one zoomable map.

![Map](docs/map.png)

> Screenshots use sample data.

## Features

- **Map** with all snow stations in Styria, Salzburg, Carinthia and Tyrol (lawinen.at), colored by snow depth or new snow in 24 h
- Zoom with two fingers, mouse wheel or buttons; tap a station for details, a 7-day trend and to save it as a favorite
- **Favorites** (up to 4): snow depth over 7 days / 30 days / winter / last year, temperature and wind, tap the chart to read values
- **Ski areas** (≈190 areas from OpenSkiMap): outlines, slopes by difficulty, lifts; live open/closed status from LiftRadar, list of lifts and slopes
- **Terrain**: hillshading in ski areas and contour lines (AWS Terrain Tiles), computed in a Web Worker
- **Avalanche danger** (EAWS): switch “⚠ Avalanche” colors the warning regions by danger level 1–5; tap a region for the level by elevation, avalanche problems, short text and validity. Stations, favorites and the tile show a small level badge
- **Full screen** button on the map (⛶), also in portrait on phones
- **Phone layout**: below 640 px width everything is stacked (map on top, details below) with larger buttons
- A small second card, the **tile**, for up to 4 stations
- German and English, picked automatically from your Home Assistant language

| Ski area | Favorites | Tile |
|---|---|---|
| ![](docs/ski-area.png) | ![](docs/favorites.png) | ![](docs/tile.png) |

## Installation

**HACS / Marketplace:** add `https://github.com/LK3D/austria-snow-card` as a custom repository of type **Dashboard** (Home Assistant 2026.11 and later: **Settings → Marketplace → Add from link**), install "Austria Snow Card" and reload the browser.

**Manual:** copy the contents of `dist/` to `/config/www/austria-snow-card/` and add `/local/austria-snow-card/austria-snow-card.js` as a resource (JavaScript module). The `data/` folder must stay next to the file.

## Configuration

```yaml
type: custom:austria-snow-card
title: Snow Austria            # optional
height: 640                    # px or any CSS value, e.g. 80vh
mode: map                      # map | fav (start view)
stations: [TAUP2, LAWI2]       # default favorites
favorites_entity: input_text.snow_favorites   # optional, otherwise stored in the browser
ski: true                      # ski areas on when first opened
terrain: false                 # terrain on when first opened
avalanche: true                # danger level badges (default true); the map switch is separate
language: en                   # optional: de | en, otherwise the HA language
performance: auto              # auto | saver | full – saver: hillshade only in ski areas, terrain/slopes hidden while panning (auto = saver on Amazon Fire tablets)
```

Works best in a **Panel** view or a full-width section.

```yaml
type: custom:austria-snow-tile
title: Tauplitz · Snow
stations: [TAUP2, LAWI2]
tap_action:                    # optional
  action: navigate
  navigation_path: /dashboard-snow/0
```

**Station IDs:** Styria without a prefix (`TAUP2`), other states with a prefix: `sbg:…`, `ktn:…`, `tir:…`. The easiest way: tap a station on the map and choose "☆ Favorite".

**Store favorites in Home Assistant:** create a text helper (`input_text`, max. 255 characters) and set it as `favorites_entity`. Your favorites are then shared across all devices.

## Notes

- All data is loaded directly in the browser (lawinen.at, liftradar.eu, AWS). No account, no API key.
- LiftRadar is queried at most once per hour per ski area.
- Vorarlberg, Upper and Lower Austria are not included yet (lawinen.at has no station lists for them in the same format).
- Dark design only.

## Sources and licenses

Code: [MIT](LICENSE). Ski data: © OpenStreetMap contributors, OpenSkiMap, [ODbL](DATA-LICENSE.md). Measurements: the avalanche warning services of the Austrian states (lawinen.at). Live status: LiftRadar (CC BY 4.0, Intermaps). Terrain: AWS Terrain Tiles (Mapzen). Avalanche danger: avalanche warning services of the Austrian states via EAWS / avalanche.report, regions from regions.avalanches.org. Details: [DATA-LICENSE.md](DATA-LICENSE.md).

## Disclaimer

- This is an **unofficial** community project. It is not affiliated with, endorsed by or supported by the avalanche warning services of the Austrian states, lawinen.at, EAWS, avalanche.report, OpenSkiMap, OpenStreetMap, LiftRadar, Intermaps or Amazon Web Services.
- Station measurements and avalanche bulletins are fetched **live in your browser** (lawinen.at, avalanche.report, regions.avalanches.org). They are not stored or redistributed by this project, and all rights remain with their owners.
- **No guarantee** of accuracy, completeness or availability. Measurements can be wrong, delayed or missing. **Do not use this card to judge avalanche danger or to plan tours.** The danger level shown is only an overview and may be outdated or incomplete. Always read the full official avalanche bulletin of your region.
- If you are a rights holder and want a data source removed or changed, please [open an issue](https://github.com/LK3D/austria-snow-card/issues). It will be removed promptly.

## Development

`python3 tools/build.py` builds `dist/` from `src/`; translations are in `tools/i18n.py`. Test page: `tools/test/` (Playwright, sample data). The generators for the ski data are in `tools/data-gen/` (not automated yet).
