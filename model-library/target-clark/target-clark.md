# Target, 1154 S Clark St (Clark St and Roosevelt Rd): sources

Nothing outside MODELING.md's allowed list was used (no Google Maps, Street View, YoChicago, Mapillary or Nearmap).

| File | Source | Author / publisher | License | Date | Shows | The model took |
|---|---|---|---|---|---|---|
| `commons-target-on-roosevelt-road.jpg` | https://commons.wikimedia.org/wiki/File:Target_on_Roosevelt_Road,_Chicago.jpg | Mx. Granger | CC0 | 2015-06-19 | The store from the Clark/Roosevelt intersection (south-east) | The rotunda (glass, metal drum, projecting disc), red walls under a gray band, the bullseyes either side of the rotunda, the openings along Clark, the taller parapet by the rotunda, the trees on Roosevelt |
| `commons-clark-roosevelt-interchange.jpg` | https://commons.wikimedia.org/wiki/File:Clark_Street_and_Roosevelt_Road_interchange.jpg | AlphaBeta135 | CC BY-SA 4.0 | 2022-10-21 | A Clark St ramp to Roosevelt Rd, its tan parapet | The ramp parapet's tan color |
| `naip.jpg` | USDA NAIP through USGS's `USGSNAIPPlus` image service (exportImage, bbox -87.6322,41.8670,-87.6300,41.8700) | USDA / USGS | Public domain | latest NAIP in the service | The roof, deck and streets from above (0.6 m) | The five sedum beds, the white membrane, the deck's stall rows, the rotunda's ring, the deck ramp |
| `lidar-grid.csv` (`lidar-grid.py`) | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` image services, 2.5 m grid, 3,700 points | Illinois State Geological Survey / Cook County | Public | spring 2022 | Surface and bare-earth heights over the block | Every height (see the module's header), the rooftop units, the deck, both ramps |
| (not saved) | OpenStreetMap way 151216593 "Target" and the streets round it, through the Chicago Cityscape Overpass CLI | OpenStreetMap contributors | ODbL | 2026-12-04 | The footprint | The outline, the skewed west wall, the north jogs, the rounded corner (the rotunda's circle) |

`cook-ortho.jpg` is an error page: Cook County's `CookOrtho2025` export failed (as it did for Roosevelt Collection). `generator/survey.mjs`
lists the city layer's boxes inside the site; `generator/export-glb.mjs` exports and re-loads the GLB.
