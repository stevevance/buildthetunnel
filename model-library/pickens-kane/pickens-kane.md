# Pickens-Kane building: sources

| File | URL | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| `lidar-grid.json`, `lidar-fine.json` (from `lidar-grid.mjs`) | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer, `.../IL_Cook_DTM_2022/ImageServer` | Illinois State Geological Survey / Cook County | public data | spring 2022 | DSM and DTM on 4 m and 2 m grids around Milwaukee and Kinzie | footprints, roof 17.5 m, penthouse 21.9 m, tank top 29.3 m, wing 12.4 m, ground 180.4 m NAVD88 |
| `osm-map.json` | https://api.openstreetmap.org/api/0.6/map.json?bbox=-87.6460,41.8880,-87.6425,41.8902 | OpenStreetMap contributors | ODbL | 2026-12-08 | streets, railways, buildings nearby | that there is no building way for Pickens-Kane (only landuse=industrial, way 1053152366); street lines |
| `ortho-NAIP.jpg` | https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer | USDA NAIP via USGS | public domain | latest in the service | the building from above | the diagonal Milwaukee face, the penthouse, the wing: the LiDAR footprint checked |
| `commons-2.jpg` | https://commons.wikimedia.org/wiki/File:Blommer_Chocolate_Company_factory_from_east.jpg | Tdl1060 | CC BY-SA 4.0 | 2019-12-03 | Blommer's factory across Desplaines St (not Pickens-Kane) | nothing for the model; context only |

Tried without success:
- Cook County imagery (`gis.cookcountyil.gov/imagery`, CookOrtho2025 and CookOrtho2023 exportImage): HTTP 500 or a timeout, twice.
- Wikimedia Commons searches for "Pickens-Kane", "Pickens Kane Chicago" and "Milwaukee Kinzie Chicago": no photo of the building or its sign
  (the one Milwaukee/Kinzie photo, by David Wilson, shows a sidewalk subway hatch; deleted).
- Flickr and Nearmap: not tried (no API key on the droplet; out of time). So the painted signs' text, place and size are assumed.

Nothing outside MODELING.md's allowed list, or Steven's 2026-12-08 additions, was used.
