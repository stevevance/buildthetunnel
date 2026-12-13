# Daley Center and Daley Plaza: sources

Model: `assets/daley-center.js` (slug `daley-center`), made 2026-12-12 for Chicago Cityscape's Real-Time Development Map.
Nothing outside MODELING.md's allowed list was used (no Google Maps in any form, no Nearmap, no Mapillary).

## Data

| File | Source | License | What the model took |
|---|---|---|---|
| `osm.json` | OpenStreetMap via `cli/overpass.php --json` (bbox 41.8830,-87.6316 to 41.8849,-87.6290; building, highway, leisure, landuse, fountain, water, natural=tree) | ODbL, (c) OpenStreetMap contributors | Tower footprint (way 64888389), curbs (block outline 1053110466, street centrelines), fountain (132454529), planting beds, 18 trees, pedway stairs |
| `lidar-grid.csv`, `lidar-grid.py`, `lidar-heights.png` | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DTM_2022` and `Elevation/IL_Cook_DSM_2022` image services, 2 m grid | public | Street grade 180.75 m NAVD88; plaza +0.1-0.15 m; main roof 192.7 m; rooftop blocks +5.1 m; tree heights; 4 extra trees |
| `commons.json` | Wikimedia Commons API search "Daley Center plaza Chicago" | - | The list the photos were picked from |

## Photos (about 1600 px on the long side)

| File | URL | Author | License | Date | Shows | Took |
|---|---|---|---|---|---|---|
| `wm-1.jpg` | https://commons.wikimedia.org/wiki/File:20110713_08_Daley_Center_Plaza_(6346581782).jpg | David Wilson | CC BY 2.0 | 2011-07-13 | The fountain in use, granite benches, plaza trees | Pool with low granite rim and jets in a grid |
| `wm-2.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Daley_Center_(960426572).jpg | Upsilon Andromedae | CC BY 2.0 | 2007-06-06 | South face from the plaza | Three bays on the long side, columns full height, dark top floors |
| `wm-3.jpg` | https://commons.wikimedia.org/wiki/File:Daley_Center_Chicago.jpg | TonyTheTiger (en.wikipedia) | Public domain | - | Whole tower from the south-east | Proportions, dark mechanical floors at the top, bronze glass |
| `wm-4.jpg` | https://commons.wikimedia.org/wiki/File:Richard_J._Daley_Center,_Chicago_Loop,_Chicago,_Illinois_(9181641122).jpg | Ken Lund | CC BY-SA 2.0 | 2013-06-27 | Clark St looking north, the tower's west end at right | Column taper and colour |
| `wm-5.jpg` | https://commons.wikimedia.org/wiki/File:Richard_J._Daley_Plaza.jpg | Daniel Schwen | CC BY-SA 4.0 | 2009-04-18 | Panorama of the south face from Washington St | Lobby height (1.45 floors), spandrel 42% of a floor, 8 panes per bay, lobby mullions, planters and benches, paving |
| `wm-6.jpg` | https://commons.wikimedia.org/wiki/File:View_from_Washington_St._showing_portion_of_Richard_J._Daley_Civic_Center_and_plaza,City_Hall_to_left_-_Chicago_City_Hall,_121_North_LaSalle_Street,_Chicago,_Cook_County,_IL_HABS_ILL,16-CHIG,94-3.tif | HABS (Library of Congress) | Public domain | 1960s-70s | West end and plaza from Washington St | Recessed lobby under the frame, fountain jets |

The Picasso sculpture appears in several photos; it is not modeled.
