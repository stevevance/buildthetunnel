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
- v5 (2026-12-23): the 12 approved details, plus white-striped bike lanes with bike symbols both ways on Roosevelt Rd (no green).
  - The plan (edges, curbs, lanes, medians, islands, crosswalks, masts, lamps, obelisks) is traced by eye from `refs/cook2025-*.jpg` to about 0.5 m,
    as [x, z] tables at the top of the module. It replaces what v2 and v3 say about lanes, medians, bike lanes, corners and signals.
  - Width, measured first: the deck is 34-35.5 m wide east of the river (v4 had 33) and 32-33 m over the yards (v4 had 30). Its north edge
    stops at z -24.1, 5 cm short of the Target model's plaza (z -24.15). Clark's west ramp starts at the plaza's edge (x 338.95), then follows the store's wall.
  - Unchanged: v4's deck heights (within 1 cm), every bent and soffit, the exports, options and bounding box. The site rings are up to 1.5 m wider.
  - Assumed: the heights of obelisks, posts, lamps, signals, planters and curbs; the short posts' spots; the signals' positions at Canal St; the tire paths; the
    plants' shapes; the ribbed walls and lights at both underpass mouths; the mild weathering.
  - Not drawn: the bascule span's open steel grating (the aerial shows its east end; the deck there is still plain concrete).
  - 57,665 triangles, 31 materials. GLB `roosevelt-road-bridge.glb`. The next line's counts are v4's.
- v4: 12,835 triangles, 21 materials, builds in about 15 ms. GLB `model-library/roosevelt-road-bridge/stills/roosevelt-road-bridge-v4.glb`.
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

## 2026-12-23 research (no change to the model)

Cook County orthophotos, CookOrtho2025, https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer
(exportImage in EPSG:3857, north up, fetched 2026-12-23; Cook County; the service states no license here). Bounds are the model's local
metres, so a pixel converts straight to x and z. The service labels the imagery 2025; the exact flight date was not checked.

| File (refs/) | Bounds | Shows |
|---|---|---|
| cook2025-clark-junction.jpg | x 320 to 390, z -45 to 30 | Clark St junction: lanes, arrows, crosswalks, corners, mast arms |
| cook2025-clark-south.jpg | x 325 to 395, z 20 to 260 | Clark St south: two planted islands, mid-block crossing, portal, ramps |
| cook2025-clark-north.jpg | x 315 to 385, z -225 to -15 | Clark St north: three carriageways and two openings |
| cook2025-rr-20-180.jpg | x 20 to 180, z -32 to 28 | Brick sidewalks, lamps, parapet posts, Delano Ct junction |
| cook2025-rr-180-340.jpg | x 180 to 340, z -35 to 25 | Hatched median and left-turn lane, posts, lamps |
| cook2025-rr-360-590.jpg | x 360 to 590, z -32 to 28 | Brick median with seven planters |
| cook2025-yards-w.jpg | x -410 to -220, z -28 to 32 | Canal St junction, five median planters, deck joints |
| cook2025-yards-e.jpg | x -220 to -30, z -28 to 32 | Seven median planters, deck joints |
| lidar-sections-2026-12-23.txt, lidar_sections_2026-12-23.mjs | 15 cross-sections at 1 m, ISGS IL_Cook_DSM_2022, metres above y = 0 | Deck widths, Clark St's carriageways and openings |

Photos (Wikimedia Commons, 1600 px, fetched 2026-12-23):

| File | Title and URL | Author | License | Date | Shows | For |
|---|---|---|---|---|---|---|
| commons-07-clark-south-2024.jpg | [Clark St south at Roosevelt Rd overpass - Chicago, IL - August 2024.jpg](https://commons.wikimedia.org/wiki/File:Clark_St_south_at_Roosevelt_Rd_overpass_-_Chicago,_IL_-_August_2024.jpg) | AlphaBeta135 | CC BY 4.0 | 15 August 2024 (acco | Clark St's lower level entering the tunnel under Roosevelt Rd: ribbed concrete wall, metal rail, two rows of warm lights | Proposed portal and trench finish |
| commons-12-roosevelt-near-state-2008.jpg | [Chicago 20080406 22 Roosevelt Rd. near State St. (30474821363).jpg](https://commons.wikimedia.org/wiki/File:Chicago_20080406_22_Roosevelt_Rd._near_State_St._(30474821363).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2008-04-06 15:25 | Roosevelt Rd near State St from the sidewalk: limestone obelisks and globe-topped posts on the parapet, black gooseneck lamps with fluted bases, red sidewalk | Proposed obelisk, post and lamp shapes |
| commons-13-roosevelt-west-from-state-2004.jpg | [Chicago 20041004 07 west on Roosevelt Rd. from State St. (8596981472).jpg](https://commons.wikimedia.org/wiki/File:Chicago_20041004_07_west_on_Roosevelt_Rd._from_State_St._(8596981472).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2004-10-04 00:00 | West along Roosevelt Rd from the L: obelisks down both parapets, lamps at the curbs | Proposed rhythm of posts and lamps |

- The aerial shows white-striped bike lanes with bike symbols on Roosevelt Rd, both directions, not green; OSM tags them too. The
  "no bike lanes (NAIP)" note above is not supported by it. Steven decided on 2026-12-23: add them, white stripes and bike symbols, no green.
- The deck does meet a street between the river and Clark St: Delano Ct (Roosevelt Collection), signalized, x 157 to 200. Wells St is below.
- Deck joints at about x -203, -156 and -97 fall within 3 m of three modeled bents. The columns can't be seen from above.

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

## Approved for the build (Steven, 2026-12-23)

Approved: all 12 details, plus white-striped bike lanes with bike symbols in both directions on Roosevelt Rd (no green), and the flicker fixes. Keep version 4's heights. If the budget runs short, drop 12, then the short posts in 10. The full list is `refs/DETAILS-2026-12-23.md`.

## Version 5 approved (Steven, 2026-12-23)

Steven looked at the before-and-after sheets and approved it. Ready for the models gallery update (`model-library/TODO.md` item 23).
