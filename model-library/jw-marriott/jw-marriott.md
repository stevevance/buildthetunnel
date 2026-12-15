### JW Marriott Chicago, 208 S LaSalle (2026-12-13, droplet, Dev Map; standalone, not in the film)

- `model-library/jw-marriott/jw-marriott.js`: `buildJwMarriott`, `JW_MARRIOTT_CENTRE`, `JW_MARRIOTT_BBOX`, `jwMarriottSite`,
  `jwMarriottBuildingFootprints` (camelCase: a hyphen isn't legal in a JS name). The former Continental and Commercial
  National Bank (Burnham / Graham, Burnham, 1914), the whole half block LaSalle-Adams-Wells-Quincy, 97.2 x 49.5 m (OSM).
- LiDAR 2022: main roof 84.0 m, end blocks 90.0 m, equipment 93.2 m, cornice about 80 m, light court 47.5 x 15 m over
  the banking hall's roof at about 25 m. Grade 180.87 m NAVD88. Grid turned 1.1 degrees clockwise.
- Detailed on LaSalle and Adams (giant colonnade in a loggia, pavilions, piers and mullions, attic colonnade, 1.2 m
  cornice); Wells and Quincy plainer (no photos; LiDAR shows no deep cornice). Adams hotel canopy from OSM + LiDAR.
- 3,640 triangles (177 instances), 14 materials, 7 canvas textures. Lint: no jw-marriott issues (2 runs).
- Sources and every assumption: model-library/jw-marriott/jw-marriott.md and the module header.

# JW Marriott Chicago (208 S LaSalle St), sources

Model: `model-library/jw-marriott/jw-marriott.js`. All photos below are openly licensed (public domain or CC BY-SA) and were fetched at
1600 px on the long side through the Wikimedia Commons API (no HTTP 429 this time). Nothing outside the allowed list
was used: no Google Maps in any form, no Nearmap, no Mapillary. No news photos (nothing in `private/`).

## Photos (`photos/`)

| File | URL | Author | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `photos/Continental_S_LaSalle.JPG` | https://commons.wikimedia.org/wiki/File:Continental_S_LaSalle.JPG | Smallbones | Public domain | 2010-02-02 | Looking up along the colonnaded front from the sidewalk at dusk | The giant colonnade in a recessed loggia between solid corner pavilions, the entablature with its inscription frieze and wreaths, the transition storey, belt courses, shaft piers |
| `photos/Continental_and_Commercial_National_Bank_6039061228_.jpg` | https://commons.wikimedia.org/wiki/File:Continental_and_Commercial_National_Bank_(6039061228).jpg | Teemu008 from Palatine, Illinois (Flickr) | CC BY-SA 2.0 | 2010-08-12 | The LaSalle/Adams corner from the street, the whole height | Corner pavilions (solid, coursed, two windows a storey, tall bronze windows in the base); shaft of continuous main piers with a thin mullion pier mid-bay and rosette spandrels; attic colonnade of three storeys under the frieze and main cornice; top storey; street lamps on the curb; flags (not drawn) |
| `crop-top.jpg` | (crop of the photo above) | as above | CC BY-SA 2.0 | 2010-08-12 | The upper half | Bay rhythm (two windows to a bay), attic colonnade, cornice |
| `photos/Continental_and_commercial_bank_building.jpg` | https://commons.wikimedia.org/wiki/File:Continental_and_commercial_bank_building.jpg | victorgrigas | CC BY-SA 3.0 | 29 January (year not given) | The National Register plaque | Architects and date only (D. H. Burnham & Co., Graham, Anderson, Probst & White, 1914) |
| `photos/Continental_and_Commercial_Bank_ad_1922-10.png` | https://commons.wikimedia.org/wiki/File:Continental_and_Commercial_Bank_ad_1922-10.png | unknown | Public domain | 1922-10 | A bank advertisement (a ship) | Nothing; doesn't show the building |
| `photos-sheet.jpg`, `final-sheet.jpg` | made here | this run | (as their sources) | 2026-12-13 | Contact sheets of the photos and of the stills | For checking |

Commons categories searched: "Continental and Commercial National Bank Building" (2 files), "Continental and
Commercial National Bank" (2 files). There were no openly licensed photos of the Wells St or Quincy St sides, of the
roof, or of the hotel canopy close up.

## Data

| File | Source | License | What the model took from it |
|---|---|---|---|
| `osm.ql` (query; the JSON came back to the console and is summarised by `osm_summary.py`) | OpenStreetMap via Overpass (`sudo /usr/local/bin/overspan`), 2026-12-13 | ODbL | Footprint, way 64888193 (208 South LaSalle Street, `building:levels=21`, `height=87`); the Adams St canopy, way 1181800662 (`building=roof`); street centrelines (LaSalle 934416474, Adams 615900441, Wells 1351951431, Quincy 24075632 / 59670543); trees (none near the block) |
| `lidar-grid.csv` | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServer `getSamples`, 2.5 m grid in the model's grid frame | public (ISGS) | Grade 180.87 m NAVD88; main roof 84.0 m; the Adams bar's raised block 88 m; end blocks 90.0 m; equipment to 93.2 m; cornice about 80 m; light court 47.5 x 15 m with its floor at 24.2-25.8 m; canopy top 4.3 m and reach; curbs from the DTM step; no deep cornice on Wells and Quincy |

## Not used / not found

- The Chicago Landmarks designation report: not looked for in this run (the building is on the National Register,
  per the plaque); the hotel's and owner's pages for the 2010 conversion: not fetched. The model takes nothing from
  them; the canopy and entrances come from OSM, LiDAR and the photos.
- Flickr search (beyond the one Flickr photo mirrored on Commons): not done; it needs an API key.

## Generator scripts (here)

`osm.ql`, `osm_summary.py` (OSM in local metres), `lidar_grid.py` (LiDAR grid and height map), `lidar_stats.py`
(zone heights and ground profiles), `commons.py` (Commons search, list, fetch), `sheet.py` and `crop.py` (contact
sheets), `views.mjs` (tools/model-views.mjs for the Linux droplet: stills), `export-glb.mjs` (GLB, load-back counts and
the JSON sidecar).
