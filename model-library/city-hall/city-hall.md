## City Hall-County Building see-through fix (`model-library/city-hall/city-hall.js`, 2026-12-14; Development Map)

- Steven saw through the north light court to the Randolph St colonnade and the street (model-library/city-hall/refs/steven-see-through-2026-12-13.png).
- Cause: the light-court walls faced into the solid, so back-face culling hid them. `prism()` maps the shape as (u, -w), which makes rect() a clockwise outline. ExtrudeGeometry reverses the holes only when it reverses the outline, and the OSM court rings were clockwise too, so they kept the wrong winding. The roof caps and the court-floor prisms (`clipU`) were fine.
- Fix: `prism()` now sets the winding itself (outline counter-clockwise, holes clockwise in shape space). Geometry only; no DoubleSide materials.
- Before and after at Steven's view: model-library/city-hall/stills/fix-before-1-steven.png, fix-after-1-steven.png; both courts from all four sides (fix-after-2..4, 06-09), and the four streets (02-05).
- Unchanged: exports, options, footprints, bbox; 30,530 triangles, 14 materials (GLB reloads with the same counts).
- Lint (droplet, Chrome): no city-hall issues. The two left are "(between stations)" in the film's facades.
- model-library/city-hall/refs/views.mjs: a droplet copy of tools/model-views.mjs (Linux Chrome). export-glb.mjs now finds Linux Chrome too.

## Flags (2026-12-23)

- The U.S., Illinois and Cook County flags on angled poles over the County Building's Clark St doors, south to north. They were
  noted earlier as a missing Daley Center group; the County's 2025 aerial puts them on the west side of Clark St. Order from
  OpenStreetMap (nodes 9337890805 to 9337890807), look from wm-1.jpg, drawn by `_lib/flags.js`. OSM has them about 6 m
  farther north; they're drawn over the model's doors. Height, length and angle are assumed.
- Not drawn: the rooftop pole with the U.S. and POW/MIA flags (OSM node 11988940741).

# City Hall-County Building: sources

Model: `model-library/city-hall/city-hall.js` (slug `city-hall`), for Chicago Cityscape's Development Map. Every source below is on
MODELING.md's allowed list; nothing else was used (no Google Maps in any form, no Nearmap, no Mapillary).

## Photos (Wikimedia Commons, downscaled to 1600 px)

| File | URL | Author or publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| wm-1.jpg | https://commons.wikimedia.org/wiki/File:Chicago_City_Hall,_Chicago,_Illinois_(9179430367).jpg | Ken Lund | CC BY-SA 2.0 | 2013-06-27 | Clark St face (corrected 2026-12-23: it shows the County Building's flags and doors), looking along the colonnade | base storeys and window rhythm, fluted columns in front of a recessed wall, belt course |
| wm-2.jpg | https://commons.wikimedia.org/wiki/File:Chicago_City_Hall_(51575574600).jpg | ajay_suresh | CC BY 2.0 | 2021-09-30 | LaSalle St entrance, three bronze door bays | three entrance bays at the face's centre, window sizes in the base |
| wm-3.jpg | https://commons.wikimedia.org/wiki/File:Chicago-City-Hall-Green-Roof_01.jpg | Conservation Design Forum | CC BY-SA 4.0 | 2008-08-15 | the green roof's planting, County Building behind | planted beds in raised edges, mixed planting colours |
| wm-4.jpg | https://commons.wikimedia.org/wiki/File:City_Hall_and_County_Building,_Chicago_(60782).jpg | Tichnor Brothers (postcard) | Public domain | c. 1930-1945 | the whole block from a corner | vertical zones: base, colossal order, entablature, attic storeys, heavy cornice; corner pavilions |
| wm-5.jpg | https://commons.wikimedia.org/wiki/File:Chicago-City-Hall-County-Building-Relief.jpg | Haydn Blackey | CC BY-SA 2.0 | 2007-08-16 | a relief panel at the entrance | saved, not viewed; reliefs not modelled |
| wm-6.jpg | https://commons.wikimedia.org/wiki/File:Chicago_City_Hall_Green_Roof.JPG | DWaterson | CC BY-SA 4.0 | 2007-03 | the green roof | saved, not viewed |

`commons.json` is the Commons API search result these came from.

## Measurements (the agent's own)

| File | Source | What it is |
|---|---|---|
| lidar-grid.py, lidar-grid.csv | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DTM_2022` and `Elevation/IL_Cook_DSM_2022` ImageServers (`cook-county-lidar` skill) | 6,237 points on a 2 m grid about (-87.631668, 41.883847): ground, wall lines, roof, attic, penthouse and light-court heights |
| lidar-heights.png | the same | height map with the fitted walls |
| osm.json, osm-frame.mjs | OpenStreetMap via `cli/overpass.php` (ODbL) | footprints (ways 108240964 City Hall, 108240968 Cook County Building), street centrelines, sidewalks and crossings for the curbs |
| export-glb.mjs | - | builds, counts, exports and reloads the GLB (adapted from model-library/thompson-center/refs/); Linux Chrome path added 2026-12-14 |
| views.mjs | - | tools/model-views.mjs copied for the droplet (Linux Chrome, SwiftShader); renders the stills in model-library/city-hall/stills/ |

## Bug reports

| File | URL | Author or publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| steven-see-through-2026-12-13.png | - (phone screenshot of the Development Map) | Steven | own use, not for publication | 2026-12-13 | the model from about 55° pitch looking north over Washington St; through the north light court, the walls and roof read as transparent, and the Randolph St colonnade and the street show behind | the camera for model-library/city-hall/stills/fix-before-1 and fix-after-1; the court walls' winding fix |
