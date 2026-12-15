### Roosevelt Road bridge and viaduct (`model-library/roosevelt-road-bridge/roosevelt-road-bridge.js`, 2026-12-04)

- One deck, 990 m, from grade just west of Canal St (-87.63966) to grade at State St (-87.62772): fill with retaining walls to -87.6381, girders on 12 bents over the yards, the 1928 double-leaf bascule (deck trusses, two round limestone bridge houses on the south-west and north-east corners, yellow fenders), then fill with three short bridges (22 m east of the pier, 25 m over Wells St, 35 m over the Rock Island). Also Clark St's upper level (north bridge and ramp, south block and two ramps round the lower level's portal), the Lumber St ramp and the Canal St aprons.
- y = 0 is 180.66 m NAVD88 (as Roosevelt Collection and Target). Deck heights from the 2022 LiDAR DSM: +3.9 at the west abutment, +5.4 to +5.8 over the yards, +7.2 at mid-span, +7.25 at Wells St, +7.4 to +8.0 along Roosevelt Collection, +7.95 and +7.6 at the Rock Island bridge's ends, +6.8 at Clark St.
- North side, Wells St to the Rock Island: the sidewalk rises from the deck to Roosevelt Collection's 8.4 m deck at its south face and laps 0.6 m under it, so its podium wall is covered (no gap). East of the tracks an apron at deck level meets the Target model's south edge. Turn the Target's `clarkRamp` off: this model draws Clark St north of Roosevelt Rd.
- `waterY` defaults to the film's -2.44 (real river -5.07, a flat map 0); `yardY` sets where the yard bents' columns stand (the real yard is 1.6 to 2.4 m below y = 0); `previewWater` is for stills only.
- Exports for the neighbours: `rooseveltRoadDeck(origin)` ([x, z, y] along the centreline), `rooseveltRoadBents(origin)` (every support line), `rooseveltRoadSpanAt(x)`, the site rings, bbox and the bridge houses' footprints.
- Assumed, not checked against an aerial: which track gaps hold the bents, the lane layout and bike lanes, the obelisks' and lamps' positions, girder and truss sizes. No stairs are drawn.
- v2 (same day, after Steven's "the roosevelt/clark intersection needs to be improved"): Roosevelt Rd and Clark St's upper level meet in one plain slab (x 333.5 to 367) with crosswalks and stop bars on all four legs, corner sidewalks with curb radii and four signal masts, and no lane lines, median or lamp posts through it; the same at Canal St. Wells St passes under the deck, so it has no junction. Clark's lower level is real (OSM layer -1, LiDAR): a headwall and dark opening at each end, its roadway at grade between the ramps. North leg: east carriageway on a bridge then fill, west ramp on fill along Target's east wall (the Target model's figures).
- v3 (2026-12-05): concrete Roosevelt Rd, no bike lanes, Clark St's planted median (NAIP). GLB `roosevelt-road-bridge-v3.glb`.
- v4 (2026-12-08, Steven: "use the true height of the roosevelt road viaduct"): LiDAR at each bent (`measure_v4.py`, `measure-v4.csv`):
  the ground under the deck is 1.6-2.4 m below y = 0, the deck +4.7 to +5.8, so the real clearance is 5.1-5.8 m to the bent caps
  (0.3 m more to the girders; their depth assumed). The film's yard is flat, so the deck over the yards is raised by 0.15 m minus
  that ground (1.7-2.5 m, to +7.6-7.9), easing in from Canal St's junction to bent 2 and out from bent 11 to the west pier:
  clearance over the film's tracks now matches the real one within 0.05 m at bents 2-11 (bent 1 0.3 m short, bent 12 0.6 m).
  Canal St, the bascule, Lumber St ramp and everything east are unchanged. Keep `yardY` 0 with this deck. `rooseveltRoadBents`
  now gives each line's `top` and `soffit`. Yard trains can now stand under the deck (roosevelt-yards.js's 20 m rule can go).
- 12,835 triangles, 21 materials, builds in about 15 ms. GLB `model-library/roosevelt-road-bridge/stills/roosevelt-road-bridge-v4.glb`.
  Sources: `model-library/roosevelt-road-bridge/roosevelt-road-bridge.md`.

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
| gen_data.py | This model's generator | PROFILE and BENTS in model-library/roosevelt-road-bridge/roosevelt-road-bridge.js |
| naip-river-to-clark.jpg | USDA NAIP via USGS, https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer, exportImage bbox -87.6345,41.8662,-87.6305,41.8684 (1200 x 900) | USDA Farm Service Agency, served by USGS | Public domain | The service's current Cook County mosaic, before the Fire stadium's construction (fetched 2026-12-05) | Roosevelt Rd from the river to Clark St from above, north up | v3: the concrete deck, no bike lanes, the narrow median |
| naip-clark-junction.jpg | The same service, bbox -87.6322,41.8664,-87.6300,41.8680 (1200 x 1100) | As above | Public domain | As above | The Clark St junction and its legs | v3: the concrete junction, three lanes each way, two-lane queues eastbound, Clark's planted median south of Roosevelt |
| export-glb.mjs | Adapted from model-library/lake-shore-drive-bridge/refs/export-glb.mjs | The GLB and its counts |

Roosevelt Collection's south face and deck height come from model-library/roosevelt-collection/roosevelt-collection.js (its site ring, 8.4 m); Target's south edge from model-library/target-clark/target-clark.js (its site ring).

Not used: a Cook County orthophoto chip (CookOrtho2025 exportImage) did not download in one try, so the lane layout, the bike lanes and the bent positions were not checked against an aerial. v3 (2026-12-05) checked the lane layout against NAIP (above): there are no bike lanes. The bent positions are still unchecked.
