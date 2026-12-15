- **River City** (`model-library/river-city/river-city.js`, 2026-12-04, tier L): Goldberg's 1986 S-shaped block at 800 S Wells, for the
  planned aerial shot over the Clinton-Roosevelt river crossing (t about 136-150 s). Two curved slabs of rounded silo bays
  (one round-cornered window per bay per floor) either side of the skylit River Road atrium, stepping 9 to 14 floors as the
  2022 LiDAR shows them bay by bay, two plain 54 m towers at Polk St, the glazed base on flared columns, the 14 m plinth
  with its roof park and pavilion, the marina's docks with boats, gardens and the surface lot (`parkingLots`). The S's
  line is a hand trace refined against the LiDAR (model-library/river-city/refs/spine.py); OSM gives the plinth, docks and gardens.
  Docks sit at the film's water level (-2.44 m; `waterLevel` option). 10,687 triangles, 14 materials. The site clears
  city-wide boxes 35026, 38242, 38244, 38245, 38247 (the plinth, pavilion and OSM pieces); The Reed (35044, 147.6 m)
  and 1010 S Wells (38238/9) stay. Sources: model-library/river-city/river-city.md.
- **River City v2: the Wells St side** (2026-12-04, tier M): Steven: "river city's wells street elevation doesn't look like
  this - refine it". The plain banded box is gone from the east side. Now: a rock-faced stone wall of round arches (wide
  glazed arches every third 28 ft bay, narrow windows between) 2 m in front of the upper storey, a ledge with planters and
  a railing, a strip of glass, a coved overhang, the park's fascia and railing, sidewalk trees; the north 18 m is a terrace
  one storey lower (8.6 m, LiDAR) with an oval opening, open to the north on round columns; the park's edge onto it is
  glazed. From David Wilson's 2004 photos (Commons), a 2014 aerial, Goldberg's east elevation (private) and the LiDAR.
  Assumed: which bays have wide arches, the south end (no photo), heights between ledge and park. The wall starts at
  y = 0, so it is 1.6 m taller than the real one (Wells St is 1.6 m above the site's ground). LiDAR "trees" that were the
  terrace and ledge are dropped (TREES2). 11,886 triangles, 19 materials. API, exports, site and footprints unchanged
  (the stone wall stands 2 m outside OSM's line). GLB: river-city-v2.glb. Mapillary was allowed but not reachable.

# River City: sources

Everything here is from the allowed list in MODELING.md. Nothing from Google Maps, YoChicago, Nearmap or Mapillary.

## Photos (Wikimedia Commons, Category "River City (Chicago)")

All by w_lemay (Flickr), CC BY-SA 2.0, taken 2024-06-14; downloaded at 1600 px on the long side. The page for each is
`https://commons.wikimedia.org/wiki/<title>` (spaces as underscores).

| File | Commons title | What it shows | What the model took from it |
|---|---|---|---|
| commons-01.jpg | File:River City, Wells Street and Polk Street, Chicago, IL.jpg | The south curve over the marina, from the harbour's edge | Silo bays, one window per bay per floor, the glazed base, boats |
| commons-02.jpg | ... - 54519334447.jpg | The two plain towers at Polk St, bays beyond | The flat towers (taller, slot windows), buff concrete |
| commons-03.jpg | ... - 54520201096.jpg | The base close up | Flared columns under the bays, the glass behind them |
| commons-04.jpg | ... - 54520386574.jpg | The marina and the south curve | Bay rhythm, the docks along the building |
| commons-05.jpg | ... - 54520386879.jpg | The same from farther north | Stepped heights along the curve |
| commons-06.jpg | ... - 54520387304.jpg | Bays over the marina, boats | Window shape (wide, round-cornered) |
| commons-07.jpg | ... - 54520387719.jpg | The top of the block from Wells St | Bay tops, a tower's top |
| commons-08.jpg | ... - 54520551005.jpg | The two plain towers and the bays | The towers' slot between them, their height over the bays |
| commons-09.jpg | ... - 54520551115.jpg | Bays over the marina, close | Window proportions, the spandrels |
| commons-10.jpg | ... - 54520551930.jpg | A tower and the bays over the marina | Columns and base along the harbour |
| commons-11.jpg | ... - 54520552010.jpg | Bays and base | The base's height (about two storeys) |

The Commons description (same on all eleven) gives 449 apartments, the S plan curving west to the river at the south and
east at the north round the marina's harbour, 9 to 14 storeys, the facade pulled in at the base onto flared columns.

## Text

- Wikipedia, "River City (building)" (read 2026-12-04): two 7- to 14-storey serpentine towers of poured-in-place
  concrete, a 10-storey skylit atrium ("River Road") between them, a 4-storey plinth, a 70-slip marina, 449 units.

## Data (the agent's own, in this folder)

| File | What it is |
|---|---|
| osm-raw.json | OpenStreetMap via Overpass (cli/overpass.php), 2026-12-04: buildings, piers, quay, gardens, parking, land use round the site. (c) OpenStreetMap contributors, ODbL |
| lidar_grid.py | Fetches the 2022 Cook County LiDAR (ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` image services, exportImage) as 1 m grids (cached in private/) and plots lidar-osm.png |
| lidar-osm.png, lidar-zoom.png, lidar-hillshade.png | Height above ground with OSM outlines; contoured close-up; hillshade the spine was traced on |
| spine.py, spine.json | The S's spine, half widths and slab heights, refined against the LiDAR band every ~2.6 m |
| gen_data.py | Writes the data block in model-library/river-city/river-city.js (spine, plinth, roof park, pavilion, docks, quay, gardens, lot, trees, site) |

## The Wells St side (v2, 2026-12-04)

Steven allowed, for this task: open photos, other published photos and drawings as private reference, and Mapillary.
Mapillary was not used: no API token is configured on this machine and the Chrome extension was not connected, so its
viewer could not be opened. Nothing from Google Maps, YoChicago, Nearmap or Apple Look Around. The line at the top of
this file still holds.

| File | Source | Author, license, date | What it shows | What the model took from it |
|---|---|---|---|---|
| wells-2004-looking-north.jpg | https://commons.wikimedia.org/wiki/File:Chicago_20041009_08_north_on_Wells_St._near_Polk_St._(8593869028).jpg | David Wilson, CC BY 2.0, 9 Oct 2004 (title; the metadata says 2009) | The plinth's Wells St face from its south end | The rock-faced stone wall, the wide glazed arches and narrow round-headed windows, the coping, the ledge with planters and a railing, the strip of glass, the coved overhang, the fascia and picket railing, the roof's trees and two concrete drums, the sidewalk trees |
| wells-2004-from-polk.jpg | https://commons.wikimedia.org/wiki/File:Chicago_20041009_07_River_City_(8592768929).jpg | David Wilson, CC BY 2.0, 9 Oct 2004 | The north-east corner from Wells St north of Polk | The stone pier at the corner, the open north end under a slab on round columns with dark glass set back, the glazed storey above the terrace |
| aerial-2014-from-willis.jpg | https://commons.wikimedia.org/wiki/File:Chicago_-_River_City_-_01.jpg | HaSt, CC BY-SA 4.0, 8 Sep 2014 | The whole site from Willis Tower, Wells St on the left | The lower terrace at the north with its oval opening (a painted star then), planters along its Wells St edge, the white-roofed glazed pavilion between terrace and park, the park's trees along Wells St |
| north-end-2014.jpg | https://commons.wikimedia.org/wiki/File:River_City_01.jpg | Smerdis, CC BY-SA 3.0, 27 Dec 2014 | The north end from the lot to the north | The terrace's slab on white round columns, the glass behind them (a panel with a round hole is left out) |
| private/goldberg-river-city-ii-elevations.jpg | https://bertrandgoldberg.org/projects/river-city-ii/ ("River City elevation") | Bertrand Goldberg Associates drawing; all rights reserved, private reference | North and east elevations | The east elevation's arcade on 28 ft bays (a wide arch about every third bay, narrow arches between), "coved soffit, cement plaster, approx. 3'-0\" radius", plate glass above, metal railing, "reference masonry pattern of existing viaduct structure", levels +2 (36.25') and +3 (50.25') |
| private/goldberg-river-city-ii-park-plan.jpg | same page ("River City plan") | Bertrand Goldberg Associates, sheet A-8, 1984; private reference | Housing/park level +3 | 9 equal bays at 28'-0" along Wells St, the handrails, the stair and boiler stacks (13 ft concrete pipes) at the south-east corner |

Also looked at, not used: the other 28 Commons files listed in private/commons2.tsv (river side, aerials); UIC's digital
library pages (blocked by a bot check, not pursued); LoopNet and Crexi listings (not opened).
New data: the 1 m LiDAR profiles along the Wells St edge (terrace 8.5-9.0 m from z = -54 to -37, the ledge at 8.5 m at
x = 64.5, park 14 m south of it; the plinth's real south edge is about z = 32, 4 m north of OSM's, left as OSM has it).
`export-glb.mjs` exports the GLB (adapted from model-library/lake-shore-drive-bridge/refs/export-glb.mjs).
