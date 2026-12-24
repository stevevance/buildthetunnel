### Roosevelt Rd yards (`model-library/roosevelt-yards/roosevelt-yards.js`, 2026-12-04)
- Amtrak's 14th Street Coach Yard and maintenance facility (east, by the river) and Metra/BNSF's 14th Street yard (west, by Canal St), Polk St to 16th St, for the river shot (t = 136.6-150.1 s). `buildRooseveltYards({ THREE, origin, trains = true, level = 0.15, lightGround = false })`, `rooseveltYardsSite(origin)` (one ring, 31 ha), `ROOSEVELT_YARDS_CENTRE`, `ROOSEVELT_YARDS_BBOX`, `rooseveltYardsBuildingFootprints()`.
- The file is assembled: edit `model-library/roosevelt-yards/refs/module-src.js` (code), `data-extra.js` (2025 details) or rerun `generate-data.py` (data), then `model-library/roosevelt-yards/refs/build-module.sh`. Don't edit `model-library/roosevelt-yards/roosevelt-yards.js` by hand.
- **Refreshed 2026-12-23** from the 2025 orthophoto, to the approved list in `refs/DETAILS-2026-12-23.md` (positions in `refs/data-extra.js`, which `build-module.sh` appends to the data block): ground in zones, pale train roofs, a full Metra yard, service platforms, the white riverside strip, roof equipment, 245 parked cars and trucks, greasy crossovers, the skybridge, yard clutter, signal and pipe bridges, and a plain instanced train in place of the `amtrak-cardinal` copy.
- **`lightGround` (false by default).** The film gets the darker ground. `true` gives the ground 0xcbc6bc, roads 0xa9a69f, ballast #bdb8ae and ties #857d72 of commit 98c308c, for light maps. **An export for Chicago Cityscape's Development Map needs `lightGround: true`** (`--opts '{"lightGround":true}'`); the GLB exported here has the film's dark ground.
- Measured: 246 OSM tracks; 23 OSM buildings and 2 LiDAR-only sheds with LiDAR roof heights; 19 light towers and 36 Amtrak train positions from the 2022 LiDAR; Metra's trains car by car, platforms, crossovers, parked rows, stacks, tanks, roof units, bridges over the tracks and the riverside strip from CookOrtho2025, to 1-2 m; footbridge tops 7.9 m, tanks 7.6 m, signal and pipe bridges 6.2-9.3 m from the LiDAR (it may include signal masts).
- Assumed: Amtrak consists, all liveries, car shades, vents and end doors; flat ground; the zones' simplified outlines, dust, oil and stains; platform height 0.32 m; roof unit heights and the pipe runs between the Car Shop's curbs; roof edges, wall panels and grime; the skybridge's windows; vehicle colors; the pieces in each stack; weeds; the Canal St fence; trusses, legs (moved clear of the tracks) and unlit signal heads.
- The extra Amtrak run beside the Car Shop starts at 299 m on track 16, not 273: a car shorter, because the track OpenStreetMap draws runs too close to the shop's corner. Platforms and the river curb stop 20 m short of Roosevelt Rd's centreline.
- 116,830 triangles and 24 materials with trains (67,726 and 23 without). Check passes with no warnings: truck boxes now start 2 cm over the rail (the 191 "unsupported" pieces) and `ROOSEVELT_YARDS_BBOX` takes in the buildings and the river strip (the diesel shop reached 41 m past it). `rooseveltYardsSite()` is unchanged.
- Nothing but ground and tracks within 20 m of Roosevelt Rd's centreline (lat 41.86731), for the roosevelt-road-bridge model. The Union Station power plant's parcel (18 m round its footprint) and the ComEd substation are off the site.
- Not drawn: the St. Charles Air Line and B&OCT viaducts over the yard's south end at 16th St (the `st-charles-air-line` model), wash-rack equipment, the lots east of the diesel shop (off the site).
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
| `cookortho2025-north.jpg`, `cookortho2025-south.jpg` | Cook County GIS, CookOrtho2025 ImageServer (`gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer`), exportImage in EPSG:3435, in tiles placed by the returned extent; reduced from 0.5 ft a pixel | Cook County | Public county imagery | 2025 (fetched 2026-12-23) | The whole yard in the growing season | Research for the refresh: ground, roofs, platforms, trains, viaducts, parked vehicles |
| `cookortho2025-details.jpg` | Six crops of the same | Cook County | Public county imagery | 2025 | Metra trains and pads, Amtrak Car Shop and skybridge, 16th St viaducts, the throat's crossovers, the diesel shop roof | Colors and sizes for the refresh |
| `check-overlay-2025.jpg` | Own plot over CookOrtho2025 | this model | CC0 (the photo: Cook County) | 2026-12-23 | The model's tracks (cyan), trains (red from the LiDAR, magenta assumed), buildings (green), light towers (yellow) | The squeeze test: no squeeze |
| `commons-fulton-2018.jpg` | https://commons.wikimedia.org/wiki/File:14th_Street_Coach_Yard_and_Willis_Tower,_October_2018.jpg | Charles Fulton | CC BY 2.0 | 2018-10-19 | North throat from Roosevelt Rd | Ballast and tie colors, Superliner roofs, a white track-side shed |
| `commons-locosteve-2010-a.jpg` | https://commons.wikimedia.org/wiki/File:Amtrak_14th_Street_Coach_Yard_%26_Maintainence_facility_View_from_Willis_Sears_Tower_Chicago_(6107051927).jpg | Loco Steve | CC BY 2.0 | 2010-09-26 | The inspection shed's north end, trains, parked cars from Willis Tower | Shed roof vents and open doors, dark ground |
| `commons-locosteve-2010-b.jpg` | https://commons.wikimedia.org/wiki/File:Amtrak_14th_Street_Coach_Yard_%26_Maintainence_facility_View_from_Willis_Sears_Tower_Chicago_(6107656162).jpg | Loco Steve | CC BY 2.0 | 2010-09-26 | Both yards from above, Polk St to 16th St | Yellow platforms, viaducts, overall color contrast |

Scripts: `osm-survey.py` (lists the OSM extract), `lidar-survey.py <cache-dir>` (fetches and caches the two LiDAR rasters; its
own building table and plots used the wrong latitude extent and are superseded), `generate-data.py <cache-dir>` (writes
`data-block.js` and `check-plan.jpg`), `build-module.sh` (assembles `model-library/roosevelt-yards/roosevelt-yards.js` from `module-src.js` and
`data-block.js`), `export-glb.mjs` (GLB and counts).

Note on the rasters: ArcGIS `exportImage` keeps pixels square in the image's units, so a lon/lat request returns more
latitude than the bbox asked for. `generate-data.py` allows for it (`PXD`, `NT`).

## Decisions (Steven, 2026-12-23)

- All 12 details in `refs/DETAILS-2026-12-23.md` approved.
- Keep the Metra yard full, as the 2025 aerial shows, though many trains would be out at the film's time of day.
- Replace the copied `amtrak-cardinal` train with a plain instanced one.
