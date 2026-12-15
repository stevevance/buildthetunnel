# Millennium Park: sources

Copyrighted artworks: **Cloud Gate** (Anish Kapoor, 2006) and the **Crown Fountain** (Jaume Plensa, 2004) are
copyrighted works. At Steven's request they are drawn only as simplified massings (a smooth matte silver form with its
arch; two plain pale glass towers and a black granite pool), with no reflections, textures, faces or images, each
behind a builder option (`cloudGate`, `crownFountain`, both default true).

| File | URL | Author / publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| osm.xml, osm-local.json | https://api.openstreetmap.org/api/0.6/map?bbox=-87.6250,41.8790,-87.6188,41.8862 | OpenStreetMap contributors | ODbL 1.0 | fetched 2026-12-13 | Every mapped feature round the park | All outlines (park, lawns, gardens, rink, fountain, pavilion, Exelon pavilions, Harris, peristyle, Crown towers, Cycle Center, Park Grill, Cloud Gate), the BP Bridge and Nichols Bridgeway centrelines, the Boardwalk, 631 trees, street centrelines (way ids in the module header) |
| lidar-grid.csv, measured.txt | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer and IL_Cook_DSM_2022 (getSamples) | Illinois State Geological Survey / Cook County | public data | 2022 survey, sampled 2026-12-13 | Bare earth and surface on a 4 m grid over the park, bridge and bridgeway | The ground model; every roof, the bandshell crest, the trellis, the bridges' decks, tree heights |
| wm-1.jpg | https://commons.wikimedia.org/wiki/File:2017_Warrior_Games_A551ea7ce7df4d34a0057d203efeddee.jpg | U.S. Department of Defense (Warrior Games) | Public domain | 2017 | An event photo filed under the BP Pedestrian Bridge | Not used for any dimension (not viewed in detail) |

Photos: the Commons category query (commons.py) returned only this one file for ten categories (the API gave no
files for the others, most likely rate limiting; Commons has returned HTTP 429 on this droplet before). Flickr was not
tried (no API key here). So the pavilion's ribbons, the trellis's pattern, the seat colour, the hedge, the Nichols
Bridgeway's section and the peristyle's columns are from published descriptions and general knowledge, marked
assumed in the module header; they should be checked against photos on the Mac.

Nothing outside the allowed list was used (no Google Maps in any form, Nearmap or Mapillary). OSM came through the
OSM API's map call, not `overspan`: `sudo` wasn't permitted in this run, and the public Overpass servers returned
HTTP 502 / an empty reply (osm.json is that empty reply, left in place).

Generator scripts (all in this folder): research.py (OSM + LiDAR), summarise.py, commons.py, generate.py (writes
assets/millennium-park.js from module.template.js), export-glb.mjs and three-hooks.mjs (GLB and sidecar in Node),
stills.mjs (a software rasteriser for the stills, since the droplet has no Chrome).
