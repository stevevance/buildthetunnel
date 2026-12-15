# Sources: Ogilvie Transportation Center and 500 W Madison St

| File | Source | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| `lidar_grid.csv` (from `lidar_grid.py`) | ISGS image services `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022`, `getSamples`, a 3 m grid over x -1772..-1622, z -2440..-1984 (film frame) | Illinois State Geological Survey / Cook County | public data | LiDAR flown spring 2022; sampled 2026-12-06 | surface and bare-earth heights, NAVD88 | street level, street positions, the block's edges, the podium, slab, crown, terraces and cascade heights, the shed roof's height, ridge spacing and north ends, the track level, the Lake St viaduct's width |
| `city_boxes.mjs` output (not saved) | `assets/city-wide.js`, the film's city layer, built from OpenStreetMap via Overpass by `tools/build-city.mjs` | OpenStreetMap contributors | ODbL | as built into the film | the OSM building boxes on the block | which boxes the site clears (i = 19850, 38413, 37743, 37744, 37739, 35062, 35064-35068, 36844) and which it keeps (the Lake St "L"'s at Clinton) |

Scripts here: `lidar_grid.py` (sampling), `lidar_read.py` (ASCII map and box medians), `city_boxes.mjs`, `export-glb.html`
and `export-glb.mjs` (the GLB and its sidecar), `osm.ql` (an Overpass query that could not be run: `sudo overspan` was
refused in this session).

No photographs were saved: the facade's look (the curved cascade, the curtain wall's colours, the granite) is from
general knowledge of the building, not checked against an image. Wikimedia Commons photos of the tower and of the train
shed, and Metra's station documents, are the next things to look at. Nothing outside MODELING.md's allowed list was
used (no Google Maps, Street View, YoChicago, Mapillary or Nearmap).
