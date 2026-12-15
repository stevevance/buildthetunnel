## Hilton Chicago O'Hare Airport (`ohare-hilton`, Dev Map, droplet, 2026-12-13)

- `model-library/ohare-hilton/ohare-hilton.js`: the 10-storey crescent hotel in the terminal core, built along its own curved centreline from
  OSM way 163500121 (223 m long, 17.6-19 m deep). 3,516 triangles, 9 materials, one 256 px canvas.
- y = 0 is the grade round the hotel, 197.6 m NAVD88. The roof is at 31.5 m (2022 DSM median 229.1 m), measured; the
  penthouse position comes from the DSM; the storeys, canopy sizes and grid are assumed from Commons photos.
- Drawn: the dark grid curtain wall, the lobby set back behind cream columns, the entrance canopy facing the terminals,
  the low garage-side canopy, stair towers, the parapet, the penthouse with red HILTON letters, rooftop units and masts.
- Not drawn: the parking garage, the ATS, the CTA station below, the roadways, the forecourt lot, people and cars.
- Options: `canopies`, `rooftop`. Lint: 0 issues. The stills come from a Node software renderer (no Chrome needed).

# Hilton Chicago O'Hare Airport: sources

Nothing outside the allowed list was used: no Google Maps in any form, no Nearmap, no Mapillary. Nothing is in
`private/` (no CDA renderings were needed).

## Data

| File | Source | License | What the model took |
|---|---|---|---|
| osm.ql (query; result pasted into the module as `RING`) | OpenStreetMap way 163500121, Overpass via `overspan`, 2026-12-13 | ODbL | The crescent footprint, building:levels=10 |
| lidar-along.csv, lidar-along-m6.csv, lidar-along-p5.csv, lidar-cross-mid.csv, lidar-cross-nw.csv | ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` ImageServer getSamples (cook-county-lidar skill), 2026-12-13 | public | Grade 197.6 m NAVD88; main roof 229.1 m (31.5 m); penthouse and units 231-234.4 m between d 98 and 128; canopy tops 6.6-6.7 m |

## Photos (wm-N.jpg, about 1600 px)

| File | URL | Author | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| wm-1.jpg | https://commons.wikimedia.org/wiki/File:O%27Hareatstower.JPG | Lex839 | Public domain | 2008-07-22 | The ATS, a tower and the hotel's end with roof masts | The end elevation's grid, the masts |
| wm-3.jpg | https://commons.wikimedia.org/wiki/File:Hilton_Hotel_@_Chicago_O%27Hare_International_Airport_(3160691452).jpg | Wouter Kiel | CC BY 2.0 | 5 September, year not given (Flickr upload about 2009) | The crescent from the roadway at dusk, penthouse with HILTON sign | Massing, curve, penthouse set back mid-roof, sign |
| wm-4.jpg | https://commons.wikimedia.org/wiki/File:Hilton_(1305762283).jpg | Katherine Johnson | CC BY 2.0 | 2007-09-02 | The long entrance canopy, cream columns, curtain wall from below | Canopy with white fascia, cream-clad columns, set-back lobby glass |
| wm-6.jpg | https://commons.wikimedia.org/wiki/File:At_Chicago_2024_004.jpg | Mike Peel | CC BY-SA 4.0 | 2024-07-21 | The facade from the ATS | Window grid, dark spandrels, a vertical stair band, low white canopy |
| wm-7.jpg | https://commons.wikimedia.org/wiki/File:At_Chicago_2024_005.jpg | Mike Peel | CC BY-SA 4.0 | 2024-07-21 | Facade and penthouse with red HILTON letters | Penthouse colour, red letters |
| wm-8.jpg | https://commons.wikimedia.org/wiki/File:Chicago_O%27Hare_Airport_emergency_vehicles.jpg | Mike Peel | CC BY-SA 4.0 | 2024-07-21 | The entrance and its forecourt | Entrance canopy and columns (the forecourt lot is not drawn) |
| wm-2, wm-5, wm-9, wm-10 | (search hits; see commons.json) | various | CC | | A suite interior; a view from the hotel; the Rosemont DoubleTree; an unrelated Sydney Hilton | Nothing |

## Scripts

commons.mjs (Commons search and download), sheet.py (contact sheets), test-build.mjs, render.mjs (software renderer,
adapted from ohare-terminal-1's), views.mjs (the stills), export-glb.mjs (GLB, sidecar and reload check).
