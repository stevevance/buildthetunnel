# Howard/Clark area: sources

| File | Source | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| osm-corridor.json | OpenStreetMap, as stored in the film's city layer (assets/city-corridor.js, built by tools/build-corridor.mjs from Overpass) | OpenStreetMap contributors | ODbL | November 2026 | 147 building footprints within 280 m of the station, with OSM's heights | The footprints (119 kept) |
| heights.json (lidar_heights.py) | ISGS `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022` ImageServer getSamples | Illinois State Geological Survey / Cook County | public | 2022 survey, sampled 2026-12-06 | Roof (DSM median of up to 9 interior points) and ground (lowest DTM point 3 m outside) per footprint | Every building's height and ground level |
| osm.ql | Overpass query for names and tags | — | — | — | Not used: the droplet's `overspan` needs sudo, which this run's permissions refused; overpass-api.de answered 406 then "at capacity", overpass.kumi.systems returned no JSON | Nothing |

No photos were used: no Wikimedia Commons or Flickr photo was fetched in this run, so facades are assumed. Nothing outside
MODELING.md's allowed list was used (no Google Maps, YoChicago, Mapillary or Nearmap).

Generators: `lidar_heights.py` (heights), `make-footprints.mjs` (writes assets/howard-clark-area/footprints.js),
`export-glb.mjs` (the GLB and its sidecar).
