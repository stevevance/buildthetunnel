# Cortland Street bridge: sources

Model: `model-library/cortland-street-bridge/cortland-street-bridge.js`. Collected 2026-12-10. All allowed sources (MODELING.md); nothing from Google
Maps, YoChicago, Nearmap or Mapillary.

| File | URL / service | Author or publisher | License | Date | Shows | Taken for the model |
|---|---|---|---|---|---|---|
| `osm-bridge.json` | Overpass (OSM way 705792408 `man_made=bridge` "Cortland Street Drawbridge"; ways 24304976, 1571113873 the deck) | OpenStreetMap contributors | ODbL | 2026-12-10 | the span's outline, the one-way pair over it (tagged construction, opening 2027-09-01) | ends, width (18.6 m), length (37.4 m), axis |
| `osm-roads-buildings.json` | Overpass, roads and buildings round it | OpenStreetMap contributors | ODbL | 2026-12-10 | Cortland St either side, the Bloomingdale Line bridge to the south | context; the "Bridge House" buildings there belong to the Bloomingdale bridge, not this one |
| `lidar-axis.png`, `lidar-axis.csv` | ISGS `IL_Cook_DTM_2022` / `IL_Cook_DSM_2022` getSamples, along Cortland St | Illinois State Geological Survey; our plot | public | 2022 | deck 182.5 m NAVD88, level with the street; water 175.6 m; gap 38 m | deck height, water depth below it |
| `lidar-dsm-grid.png`, `lidar-grid.json`, `lidar-grid.py` | the same DSM, 1.2 m grid, OSM outline drawn on | ISGS; our plot | public | 2022 | truss lines at +-5.9 m, truss heights (6.4 m at the trunnion to ~1.6 m mid-river), the tender's house at the NE corner (+5.8 m) | trusses' positions and profile, the house's place and height |
| `naip.png` | USGS `USGSNAIPImagery` ImageServer exportImage | USDA NAIP via USGS | public domain | year not returned | plan: roadway, trusses, sidewalks outside them, the joint mid-river | plan layout |
| `commons-01.jpg` | https://commons.wikimedia.org/wiki/File:CortlandStDrawbridge.jpg | Ryan Kirby (Hyperion924) | public domain | 2007-09-08 | from the street at the land end: curved racks, portal, yellow curbs, plate parapet | the rack's curve, portal, curbs, parapet |
| `commons-02.jpg` | https://commons.wikimedia.org/wiki/File:Cortland_St_Bridge_-_Chicago,_IL_-_April_2023.jpg | AlphaBeta135 | CC BY 4.0 | 2023-04-12 | the approach from the west, the bridge far off | context |
| `commons-03.jpg` | https://commons.wikimedia.org/wiki/File:Cortland_Street_Drawbridge_looking_east.jpg | John G. Suhayda | CC BY-SA 4.0 | (on Commons) | looking east over the deck: the top chord's sweep, lattice web | top chord shape, lattice |
| `commons-04.jpg` | https://commons.wikimedia.org/wiki/File:Cortland_Street_Drawbridge_structural.jpg | John G. Suhayda | CC BY-SA 4.0 | (on Commons) | close-up of the heel: riveted plates, plaques, bracing | colour (oxide red), member sizes |

Not obtained: Cook County `CookOrtho2025` (exportImage returned nothing within 25 s). No photo of the tender's house
was found among these, so its walls, roof and windows are assumed.

`export-glb.mjs` builds the model in headless Chrome, exports the GLB (waterY -6.9, measured) and counts it again
after loading it back.
