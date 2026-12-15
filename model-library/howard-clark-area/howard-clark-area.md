- **Howard/Clark area** (`model-library/howard-clark-area/howard-clark-area.js`, 2026-12-06): the 119 buildings round the Howard/Clark stop for the
  film's ending, from OSM footprints (via the city layer) and 2022 Cook County LiDAR heights per building. Types inferred
  from size, height and frontage: courtyard flats and three-flats (brick, limestone base and coping, sills), gabled
  houses, garages, shopfronts on Howard and Clark/Chicago Ave, the shopping centre's three big boxes, the 51 m tower at
  Chicago Ave in Evanston. 60,961 triangles, 14 materials, windows instanced. Facades assumed (no photos used); no
  building names (Overpass was unreachable from the droplet). `{ film: true }` sets every building on y = 0.
  Site = the building footprints only; howardClarkSite()'s area is excluded. GLB in model-library/howard-clark-area/stills/.

# Howard/Clark area: sources

| File | Source | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| osm-corridor.json | OpenStreetMap, as stored in the film's city layer (assets/city-corridor.js, built by tools/build-corridor.mjs from Overpass) | OpenStreetMap contributors | ODbL | November 2026 | 147 building footprints within 280 m of the station, with OSM's heights | The footprints (119 kept) |
| heights.json (lidar_heights.py) | ISGS `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022` ImageServer getSamples | Illinois State Geological Survey / Cook County | public | 2022 survey, sampled 2026-12-06 | Roof (DSM median of up to 9 interior points) and ground (lowest DTM point 3 m outside) per footprint | Every building's height and ground level |
| osm.ql | Overpass query for names and tags | — | — | — | Not used: the droplet's `overspan` needs sudo, which this run's permissions refused; overpass-api.de answered 406 then "at capacity", overpass.kumi.systems returned no JSON | Nothing |

No photos were used: no Wikimedia Commons or Flickr photo was fetched in this run, so facades are assumed. Nothing outside
MODELING.md's allowed list was used (no Google Maps, YoChicago, Mapillary or Nearmap).

Generators: `lidar_heights.py` (heights), `make-footprints.mjs` (writes model-library/howard-clark-area/parts/footprints.js),
`export-glb.mjs` (the GLB and its sidecar).
