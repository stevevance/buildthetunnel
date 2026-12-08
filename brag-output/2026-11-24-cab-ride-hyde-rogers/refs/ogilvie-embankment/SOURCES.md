# Ogilvie embankment: sources

No images were saved: there was no time left to fetch the Cook County ortho, and nothing from Nearmap (not tried).

| File | Source | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| data/stations.json, data/geneva.json | ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` ImageServers, `getSamples` (scripts/measure.py) | Illinois State Geological Survey, Cook County 2022 LiDAR | public | sampled 2026-12-08 | cross-sections ±44 m every 2 m, every 10 m along the Harvard Sub (Lake St to Division) and the Geneva Sub (500 m west from the split); centre profiles every 2 m | bed height, top edges, feet, wall or slope, the streets under it and their levels |
| data/osm-merged.json | OpenStreetMap ways saved by other models: `refs/ohio-feeder/osm-2026-11-27.json`, `refs/chicago-halsted-viaducts/osm.json` (scripts/osm_merge.py) | OpenStreetMap contributors | ODbL | November 2026 | Harvard and Geneva Subdivision tracks, crossovers, the Low Line, streets | the tracks drawn, the centrelines, the bundle widths |
| data/model-data.json | scripts/gen.py | this model | | 2026-12-08 | the module's data | |

Tried and failed (2026-12-08): Overpass through `sudo overspan` (not permitted in this session), overpass-api.de (the droplet's IP
is banned), overpass.private.coffee (non-JSON reply); Cook County's `CookDEM2017` ImageServer (timed out after 20 s).
Nothing outside MODELING.md's allowed list was used.
