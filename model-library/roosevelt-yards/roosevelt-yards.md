### Roosevelt Rd yards (`model-library/roosevelt-yards/roosevelt-yards.js`, 2026-12-04)
- Amtrak's 14th Street Coach Yard and maintenance facility (east, by the river) and Metra/BNSF's 14th Street yard (west, by Canal St), Polk St to 16th St, for the river shot (t = 136.6-150.1 s). `buildRooseveltYards({ THREE, origin, trains = true, level = 0.15 })`, `rooseveltYardsSite(origin)` (one ring, 31 ha), `ROOSEVELT_YARDS_CENTRE`, `ROOSEVELT_YARDS_BBOX`, `rooseveltYardsBuildingFootprints()`.
- The file is assembled: edit `model-library/roosevelt-yards/refs/module-src.js` (code) or rerun `generate-data.py` (data), then `model-library/roosevelt-yards/refs/build-module.sh`. Don't edit `model-library/roosevelt-yards/roosevelt-yards.js` by hand.
- Measured: 246 OSM tracks; 23 OSM buildings and 2 LiDAR-only sheds with LiDAR roof heights; 19 light towers and 46 train positions from the 2022 LiDAR. Assumed: 16 more Metra trains (the LiDAR caught that yard nearly empty), consists and liveries, flat ground, roof and wall colours.
- 55,575 triangles and 29 materials with trains (22,987 and 13 without); 240 vehicles, 233 of them instanced boxes, plus one `model-library/amtrak-cardinal/amtrak-cardinal.js` train (v2, copied unchanged) beside the Amtrak Car Shop.
- Nothing but ground and tracks within 20 m of Roosevelt Rd's centreline (lat 41.86731), for the roosevelt-road-bridge model. The Union Station power plant's parcel (18 m round its footprint) and the ComEd substation are off the site.
- Not drawn: the St. Charles Air Line and B&OCT viaducts over the yard's south end at 16th St, signals, wash-rack equipment.
- Flat layers use polygonOffset and 5-15 cm lifts so they don't flicker from 1 km away; if the film's ground still shows through, raise `level`.

# Roosevelt Rd yards: sources

Nothing outside MODELING.md's allowed list was used (no Google Maps, YoChicago, Mapillary or Nearmap). Cook County's
2025 orthophoto service (CookOrtho2025) was tried twice and answered HTTP 500 both times, so the aerial is NAIP.

| File | Source | Author / publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `osm-raw.json` | OpenStreetMap, Overpass through the Chicago Cityscape CLI; bbox 41.8595,-87.6400,41.8722,-87.6345 | OpenStreetMap contributors | ODbL | fetched 2026-12-04 | railway=rail ways, buildings, landuse=railway, service roads, bridges, man_made | Every track (246 after clipping), 23 building footprints and their names, service roads, 9 footbridge ways, the yard land's outline |
| `naip-north.jpg`, `naip-south.jpg` | USGS NAIP Plus image service (`imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer`), exportImage | USDA / USGS | Public domain | fetched 2026-12-04 (the service's latest mosaic; year not checked) | The yards from above, about 0.6 m a pixel | A check of OSM's tracks and buildings, roof colours, where trains stand, the two long sheds OSM lacks |
| (not saved: 1 m rasters, cached in the session scratchpad) | Cook County 2022 LiDAR: ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` image services, exportImage as float TIFF | Illinois State Geological Survey / Cook County | Public | flown spring 2022 | Bare earth and first-return surface | Roof heights, the two sheds' outlines and height, the 19 lighting towers, where trains stood (46 stretches), ground levels |
| `check-plan.jpg` | Own plot (generate-data.py) | this model | CC0 | 2026-12-04 | NAIP with the site outline (green), tracks, buildings with heights, LiDAR trains (red Amtrak, magenta Metra), assumed Metra trains (white), the detailed train (lime), lights (stars); right: height above ground from the LiDAR | The check of the data block |
| `check-plan-lidar-only.jpg` | Own plot | this model | CC0 | 2026-12-04 | The same before the assumed Metra trains and the sheds were added | |

Scripts: `osm-survey.py` (lists the OSM extract), `lidar-survey.py <cache-dir>` (fetches and caches the two LiDAR rasters; its
own building table and plots used the wrong latitude extent and are superseded), `generate-data.py <cache-dir>` (writes
`data-block.js` and `check-plan.jpg`), `build-module.sh` (assembles `model-library/roosevelt-yards/roosevelt-yards.js` from `module-src.js` and
`data-block.js`), `export-glb.mjs` (GLB and counts).

Note on the rasters: ArcGIS `exportImage` keeps pixels square in the image's units, so a lon/lat request returns more
latitude than the bbox asked for. `generate-data.py` allows for it (`PXD`, `NT`).
