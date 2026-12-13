# Maggie Daley Park: sources

Everything the model uses is open data. No photos were fetched in this run (time budget); nothing outside the allowed
list (no Google Maps, Nearmap or Mapillary) was used.

| File | URL | Author / publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| osm.json (trimmed), osm.ql | https://www.openstreetmap.org/way/224231352 (via Overpass, `overspan`) | OpenStreetMap contributors | ODbL | 2026-12-13 | The park outline, 176 paths, the skating ribbon (way 524270342), 69 beds, 15 meadows, 8 playgrounds, 3 tennis courts, 29 buildings (fieldhouse way 764227071), 1,240 trees | Every outline, path, surface, footprint and tree position |
| lidar-grid.csv (lidar-grid.py) | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer and .../IL_Cook_DSM_2022/ImageServer | Illinois State Geological Survey, 2022 Cook County LiDAR | public data | spring 2022 | DTM and DSM every 6 m over the park | The ground (hills to +8.0 m), street grade 185.95 m NAVD88 |
| lidar-trees.csv | same | ISGS | public data | 2022 | DTM/DSM at each OSM tree and 1.5 m round it | Tree heights (median 5.5 m, 90th percentile 9.1 m) |
| lidar-wall.csv, lidar-play.csv | same | ISGS | public data | 2022 | DTM/DSM every 2 m over the climbing wall/fieldhouse and the play garden | Climbing-tower and play-tower extents and tops; building heights |

Generators: prep.py (OSM + LiDAR into the module's data block), check.mjs (Node build, GLB, sidecar, software-rendered
stills), sheet.py (contact sheet), osm-summary.py.
