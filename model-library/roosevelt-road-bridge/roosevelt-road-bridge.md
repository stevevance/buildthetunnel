# Roosevelt Road bridge and viaduct: sources

Nothing outside MODELING.md's allowed list was used (no Google Maps, YoChicago, Mapillary or Nearmap).

v4 (2026-12-08): only the 2022 Cook County LiDAR (ISGS `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` image services, sampled
by `measure_v4.py` into `measure-v4.csv`): the deck top, the ground under the deck and the yard beside it at each bent
and gap. Nearmap and the Cook County ArcGIS imagery (allowed for this task) were not used: the LiDAR answered the question.

## Photos (Wikimedia Commons, saved at 1600 px)

| File | Title and URL | Author | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| commons-01-east-tower-2004.jpg | [East tower Roosevelt Rd Bridge Chicago 2004.jpg](https://commons.wikimedia.org/wiki/File:East_tower_Roosevelt_Rd_Bridge_Chicago_2004.jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2004-10-04 | A bridge house close up: round battered limestone drum, window band under a cornice, low dome | The bridge houses' shape and colour |
| commons-02-from-north-2006.jpg | [Roosevelt Road Bridge from north in 2006.jpg](https://commons.wikimedia.org/wiki/File:Roosevelt_Road_Bridge_from_north_in_2006.jpg) | stu_spivack | CC BY-SA 2.0 | 2006-05-20 | The bascule span from the river, north side: deck trusses with an arched bottom chord, a house at each end on opposite corners, yellow fenders | Truss type and depth, pier and fender layout |
| commons-03-from-willis-2004.jpg | [River City Chicago Condos and Roosevelt Rd from Willis Tower.jpg](https://commons.wikimedia.org/wiki/File:River_City_Chicago_Condos_and_Roosevelt_Rd_from_Willis_Tower.jpg) | User:Dori | CC BY 2.0 | 2004-11-12 | Aerial from Willis Tower: the viaduct east of the river on fill, the bridge, the yards (before The 78 and Roosevelt Collection) | Fill east of the river, the deck's width |
| commons-04-south-branch-2023.jpg | [South Branch Chicago River 2023l.jpg](https://commons.wikimedia.org/wiki/File:South_Branch_Chicago_River_2023l.jpg) | Antony-22 | CC BY-SA 4.0 | 2023-05-15 | The span in 2023 from the north: dark trusses and railing, both houses, obelisks on the east approach | Colours, railing, the obelisks |
| commons-05-power-plant-2013.jpg | [Power plant on west bank of Chicago River-South Branch (9430910577).jpg](https://commons.wikimedia.org/wiki/File:Power_plant_on_west_bank_of_Chicago_River-South_Branch_(9430910577).jpg) | Roy Luck | CC BY 2.0 | 2013-07-28 | The span and the Union Station power house | Context only |
| commons-06-chicago-bridge-c-2014.jpg | [Chicago bridge -c.jpg](https://commons.wikimedia.org/wiki/File:Chicago_bridge_-c.jpg) | https://pixabay.com/en/users/joejensen888-1527480/ | CC0 | 2014-04-28 | Both leaves raised, from the south: stone piers, a house, fenders, the leaves' underside | Pier masonry, the leaves' three-truss framing (assumed from this view) |

## Measurements and data

| File | Source | What the model took from it |
|---|---|---|
| lidar-centreline.csv | 2022 Cook County LiDAR, ISGS image services IL_Cook_DSM_2022 and IL_Cook_DTM_2022 (data.isgs.illinois.edu), sampled every 5 m along the centreline, -87.6440 to -87.6250, 2026-12-04 | The deck's height profile, both touchdowns, where the deck is a structure and where it is fill |
| (not saved) | The same services: 33 north-south cross-sections of the deck at 1.5 m; lines along Clark St (both carriageways), the Lumber St ramp, through both bridge houses and along the north railing | Deck widths, ground levels each side, Clark St's and Lumber St's profiles, the bridge houses' heights, that there are two houses and not four |
| osm-roads.json | OpenStreetMap via Overpass, 2026-12-04 (ODbL): roads, bridges, footways and steps round Roosevelt Rd | Centreline, bridge extents, Clark St's two levels, the Lumber St ramp, way ids |
| osm-tracks-houses.json | OpenStreetMap via Overpass, 2026-12-04 (ODbL): the bridge houses, retaining walls, tracks, signals, Target's footprint | House positions, where the walls are, the 32 yard tracks and 3 Rock Island tracks the bents avoid |
| gen_data.py | This model's generator | PROFILE and BENTS in assets/roosevelt-road-bridge.js |
| naip-river-to-clark.jpg | USDA NAIP via USGS, https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer, exportImage bbox -87.6345,41.8662,-87.6305,41.8684 (1200 x 900) | USDA Farm Service Agency, served by USGS | Public domain | The service's current Cook County mosaic, before the Fire stadium's construction (fetched 2026-12-05) | Roosevelt Rd from the river to Clark St from above, north up | v3: the concrete deck, no bike lanes, the narrow median |
| naip-clark-junction.jpg | The same service, bbox -87.6322,41.8664,-87.6300,41.8680 (1200 x 1100) | As above | Public domain | As above | The Clark St junction and its legs | v3: the concrete junction, three lanes each way, two-lane queues eastbound, Clark's planted median south of Roosevelt |
| export-glb.mjs | Adapted from refs/lake-shore-drive-bridge/export-glb.mjs | The GLB and its counts |

Roosevelt Collection's south face and deck height come from assets/roosevelt-collection.js (its site ring, 8.4 m); Target's south edge from assets/target-clark.js (its site ring).

Not used: a Cook County orthophoto chip (CookOrtho2025 exportImage) did not download in one try, so the lane layout, the bike lanes and the bent positions were not checked against an aerial. v3 (2026-12-05) checked the lane layout against NAIP (above): there are no bike lanes. The bent positions are still unchecked.
