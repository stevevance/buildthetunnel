### O'Hare Terminal 2 (today), `model-library/ohare-terminal-2/ohare-terminal-2.js` (2026-12-13, droplet, Dev Map)

- Headhouse, E/F link and junction, Concourses E and F from OSM ways 163500141/105/104/106; 36 retracted jet bridges at
  the OSM gate nodes (F24/F25 are apron-boarded, no bridge). Nothing of T2 is demolished yet; all drawn.
- `phase: "today"` (default) or `"built"` (nothing: the Global Terminal replaces it); footprints honour it.
  `jetBridges: true` by default. No surface parking exists.
- Heights all from the 2022 LiDAR: headhouse 12.3 m with a 17.0 m central monitor, canopy 11.1 m, concourses 8.1 m,
  junction block 12.3 m, Concourse E spine 10.1 m. y = 0 is the apron, 199.0 m NAVD88 (landside curb at y -1.2).
- 16,996 triangles, 7 materials, 1,179 instances. Lint clean (0 issues) on the droplet.
- T1's module owns the curved T1-T2 connector (way 163500130); control towers and the upper roadway are not drawn.
- Facade bands, mullion spacing, skylights and rooftop-unit placement are assumed (photos for character only).

# ohare-terminal-2: sources

O'Hare Terminal 2 (headhouse, E/F link and junction, Concourses E and F, jet bridges) for Chicago Cityscape's
Real-Time Development Map. Module: `model-library/ohare-terminal-2/ohare-terminal-2.js`. Gathered 2026-12-13.

## Data

| File | Source | License | What it shows | What the model took |
|---|---|---|---|---|
| osm-list.ql, osm-geom.ql, osm-geom.json, osm-local.json, osm-plot.png | OpenStreetMap via Overpass (`sudo /usr/local/bin/overspan`), osm_base 2026-12-13T18:01:51Z | ODbL, © OpenStreetMap contributors | Ways 163500141 (Terminal 2 (Building #4)), 163500105 (Concourse E/F & E/F Link), 163500104 (Concourse E), 163500106 (Concourse F), and their neighbours | The four footprints, simplified to 0.5 m (make-data.py, data.js.txt). The headhouse's north and east corners are the Global Terminal module's landside wall ends |
| osm-gates.ql, osm-gates.json | OpenStreetMap, aeroway=gate nodes, osm_base 2026-12-13T18:05:51Z (transcribed from the Overpass reply) | ODbL | 38 gates, E2-E17 and F4-F28, with level tags | One jet bridge per gate; none at F24 and F25 (level 0, apron boarding) |
| lidar-grid.py, lidar-grid.csv, lidar-grid.png, lidar-analyse.py, lidar-sections.txt | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022` ImageServer getSamples (US survey feet, converted) | Public (Illinois State Geological Survey) | DSM and DTM on a 5 m grid over Terminal 2 (10,088 points) | Every height in the model and y = 0 (apron, 199.0 m NAVD88); see lidar-sections.txt |

## Photos (Wikimedia Commons, downloaded at 1600 px; contact sheet photos-sheet.jpg; metadata photos.json)

| File | URL | Author | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| photo-01.jpg | https://commons.wikimedia.org/wiki/File:Terminals_2_and_3,_Chicago_O%27Hare_International_Airport,_Chicago,_IL_(54600736995.jpg | Warren LeMay | CC BY-SA 4.0 | 2025-05-17 | The upper departures roadway at Terminals 2 and 3, the tower | The white canopy over the curb, the dark glass frontage under a light fascia |
| photo-02.jpg | https://commons.wikimedia.org/wiki/File:Terminal_2_Entrance_Hall,_Chicago_O%27Hare_International_Airport,_Chicago,_IL_(54600618264).jpg | Warren LeMay | CC BY-SA 4.0 | 2025-05-27 | Terminal 2's ticketing hall (Air Canada counters), interior | Confirms the hall is in use in 2025 (not closed off); glazing above the counters |
| photo-03.jpg | https://commons.wikimedia.org/wiki/File:20141007_04_O%27Hare_Airport.jpg | David Wilson | CC BY 2.0 | 2014-10-07 | A Terminal 2 hall ("Concourses E1-E15, F1-F28" sign), skylights overhead, glass walls | The glazed clerestory/skylights along the hall (the monitor), full-height glass walls |
| photo-04.jpg | https://commons.wikimedia.org/wiki/File:Parked_at_the_gate_at_O%27Hare_(2452160728).jpg | Shawn from Airdrie, Canada | CC BY-SA 2.0 | 2008-04-27 | United Express regional jets at an O'Hare gate (concourse not identified) | Nothing specific (location unconfirmed) |
| photo-05.jpg | https://commons.wikimedia.org/wiki/File:Sayonara_(13925806283).jpg | Payton Chung | CC BY 2.0 | 2014-04-18 | Gate B17, Terminal 1 (not Terminal 2) | Not used |
| photo-06.jpg | https://commons.wikimedia.org/wiki/File:Airport_Sunset,_O%27Hare,_Chicago_(marcegottlieb_wikimedia).png | MarcEGottlieb | CC BY-SA 4.0 | September (year in the file page) | A low concourse with jet bridges and a concourse control tower at sunset | Low concourse with a dark apron level and glass above, light grey jet bridges on rotundas |

Nothing in `private/`. No Google Maps, Nearmap, Mapillary or CDA renderings were used. Commons did not rate-limit.

## Scripts (generators, kept here)

- `osm-plot.py` (OSM to local metres and a plot), `make-data.py` (the module's data block), `lidar-grid.py`,
  `lidar-analyse.py`, `fetch-photos.py`, `check.mjs` (splices the data, builds in Node, prints counts),
  `views.html` + `views.mjs` (stills and GLB in headless Chrome, after model-library/ohare-global-terminal/refs/), `sheet.py`,
  `glb-check.mjs` (loads the GLB back, writes the JSON sidecar).
