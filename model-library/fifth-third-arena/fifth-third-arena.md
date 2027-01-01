# Fifth Third Arena (Blackhawks Ice Center)

Made: 2026-11-28. Last changed: 2027-01-01.

## Sources

Model: `model-library/fifth-third-arena/fifth-third-arena.js`. No openly licensed photo of this building was found online: Wikimedia Commons'
"Category:Fifth Third Arena" is the Cincinnati arena. Since 2027-01-01 the Jackson Blvd side rests on Steven Vance's own photos. Everything in
`private/` is kept out of the public repo.

| File | URL | Author / publisher | License | Date | Shows | Used for |
|---|---|---|---|---|---|---|
| `private/steven/jackson-entrance-2026-12-31.jpg` | none | Steven Vance | own photo, private | 2026-12-31 | the 2026 entrance, looking south from Jackson Blvd | brick, recessed doors and their frames, terrace, rail, its roof and heaters, fins (0.6 m apart), tower, bollards, emblem and USG sign; colors |
| `private/steven/jackson-sidewalk-looking-east-2026-12-31.jpg` | none | Steven Vance | own photo, private | 2026-12-31 | Rink 3's front and the original arena, from the sidewalk at about u 97 | corrugated precast and its joints and tie holes, metal panels, east window, wall lights, glass strip and ribbon, vestibule and doors, bike racks, mulch bed |
| `private/steven/jackson-sidewalk-looking-west-2026-12-31.jpg` | none | Steven Vance | own photo, private | 2026-12-31 | Rink 3's front and the entrance's east end, from about u 100 | west window, wall lights, tower, the terrace's two-step edge and the fins' place, arborvitae, hydrangeas, grasses, bike racks |
| (LiDAR grid, not saved as an image) | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServers | Illinois State Geological Survey | public | spring 2022 | 6 m grid of heights over the lot | original arena's roof (12.8 m), bands (10.7, 10.9 m), east wing (4.9 m), core (10.8 m), canopy (3.95 m), rooftop-unit line; west wall; ground 180.81 m NAVD88 |
| (OSM, not saved) | ways 556094621, 556094622, 1539349133, 1539349134 | OpenStreetMap contributors | ODbL | 2026-11-28 | outline (with the expansion), east lot, drives | plan |
| `naip.png` | USGS NAIPImagery ImageServer exportImage | USDA NAIP via USGS | public domain | before the expansion (year not returned) | white roof, green roof on the east wing, east lot, empty west half | roof colors, green roof |
| `private/yimby-2025-02-fifth-third-08.jpg`, `-09.jpg`, `-10.jpg`, `-01.jpg`, `-06.jpg`, `-07.jpg` | https://chicagoyimby.com/2025/02/fifth-third-arena-expansion-continues-on-near-west-side.html | Daniel Schell for Chicago YIMBY | news photo | 2025-02-24 | expansion under construction: brick base, the box above, the steel trellis over the entrance | brick base height, the trellis, the big west door |
| `private/yimby-2025-02-fifth-third-13-777x583.jpg` | same article | Chicago YIMBY | news photo | 2025-02 | the arena from the Eisenhower | general look |
| `private/yimby-2023-08-fifth-third-02.png` | same article (2023 rendering) | Generator Studio via Chicago YIMBY | rendering | 2023-08 | the expansion looking east on Jackson Blvd: cream metal panels over a dark base, planting, the west lot | facade colors, planting, west lot |
| `private/yimby-2023-08-fifth-third-01.png` | same article (2023 massing diagram) | Generator Studio via Chicago YIMBY | rendering | 2023-08 | existing and proposed massing, stepped up to the west | the step between the two new blocks |
| `private/nhl-2026-03-staircase-entry.png` | https://www.nhl.com/blackhawks/news/release-blackhawks-ice-center-officially-opens-to-public-with-completed-expansion | Chicago Blackhawks | press image | 2026-03-02 | the staircase entry inside | not used in the model (interior) |
| `ortho-2025.jpg` | https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer | Cook County | public | spring 2025, by the foliage | the whole block at 0.5 ft per pixel, the expansion roofed but still a building site to its west and south (an earlier try had failed with HTTP 500) | the east lot's islands, stalls, beds and trees; walks and curbs; Ogden Ave's fence line; the equipment, dock and garden south of the original arena; the west end's trees |
| `private/pd1309-p4-2024.png`, `-p5-2024.png`, `-p8-2024.png` (and pages 6, 7, 47, 48 of `private/pd1309.pdf`) | https://gisapps.chicago.gov/gisimages/zoning_pds/PD1309.pdf | Generator Studio, in the City of Chicago's Planned Development 1309 (minor change, 2024-09-25; signage plan, 2023-09-14) | public record; designer's drawings | 2024-09-03, 2024-09-04; 2023-08-14 | four elevations at 1/32 in., the entry view, two views from the north-west, the signage plan | the expansion's heights, its south and west facades, the Jackson front west of u 46; where the south and west signs go and their areas |
| `private/pd1309-p67-68-2016-elevations.png` (and page 66, the green roof plan) | same file | the original arena's designer, in PD 1309 as adopted 2016-02-10 | public record | 2016-01 | the original arena's elevations and green roof plan, before it was built | its corners, small windows, the far strips |
| (aerials of 2019, 2022, 2023, 2024, not saved) | https://gis.cookcountyil.gov/imagery/rest/services (CookOrtho2019 to CookOrtho2024) | Cook County | public | spring of each year | the original before the expansion | the three bays on Jackson Blvd, the green roofs, the rooftop units, the ridge line |
| `pd1309-l003-landscape-plan.png`; whole file `private/pd1309.pdf` | https://gisapps.chicago.gov/gisimages/zoning_pds/PD1309.pdf (page 33; plant list p. 35, fences p. 37, minor change p. 2-8) | City of Chicago, Planned Development 1309, as amended 2023-09-14; drawings by Generator Studio for 1851 Land LLC | public record | 2023-08-17; minor change 2024-09-25 | landscape plan of the expansion's lots, 329 spaces with the original's; 2024 views of the north-west garden | the west and south lots, islands, hedges, new trees, parkway planters, fences, the equipment yard, trash enclosure and monument sign; the garden's seats and gravel |
| (LiDAR grid, not saved as an image) | Cook County 2022 LiDAR, from `tools/site-pack.py` | Illinois State Geological Survey | public | spring 2022 | heights round the original arena, before the expansion | tree heights, equipment heights, the advertising sign's top (25.7 m) |
| (bare-earth points) | ISGS `Elevation/IL_Cook_DTM_2022` | Illinois State Geological Survey | public | spring 2022 | Jackson 180.75, Van Buren 180.95, Wood 180.80, Damen 180.72, Adams 181.10, the lot 181.13 m NAVD88 | the block is at grade: no lift needed |

Open sources only: no. The expansion's heights and its south and west facades come from Generator Studio's drawings and views, published in the
City's planned development file. Since 2027-01-01 nothing in the model rests on the Chicago YIMBY photos or the other news images above: they weren't opened for the redraw.
The rest uses only public records, public data and OpenStreetMap.

Facts from text (not images): heights 44 ft against the old arena and 52 ft over the west rink, 135,000 sq ft, two
rinks, 219-space temporary west lot (Urbanize Chicago, Chicago YIMBY, Bisnow, 2023, via search summaries); the name
"Blackhawks Ice Center presented by Fifth Third Bank", USG Arena (2,000 seats), Rink 3, Centennial Hall, the open-air
patio for 150 (NHL.com release, 2026-03-02); Generator Studio, McHugh Construction, two-storey (Chicago YIMBY,
2025-02-24).

## Notes

**Jackson Blvd side, corrected from Steven's photos, 2027-01-01.** The arena is on the south side of the street, so this is its north side. The
cameras were solved against the plan; the photos then agree with it to about 0.3 m near the camera, 1 to 3 m beyond u 135. Plan, roofs, footprint and
parapets didn't change. Where the table below differs, this is the later word.

| Part | Before (drawings) | Now (photos) |
|---|---|---|
| Fins | 44 at 0.79 m, orange | 58 at 0.6 m, pale wood color, y 4.3 to 10.3 |
| Entrance | flush glass, a column at u 45, a name sign on the fascia | doors set back 1.4 m between brick piers (u 49.3 to 59.8), two sets of doors under a clerestory; no column, no name sign |
| Terrace | one band 3.62 to 5.05, roof from 9.7 | two stepped bands, 3.5 to 4.3 to 5.05; roof from 9.45 with a stepped edge; rail along the east end; five hanging heaters |
| Brick | big blocks, near black | small dark grey bricks, pale mortar; black cap on the tower |
| Walls | tan ribbed metal, tan precast | light grey corrugated precast on a 3.08 x 1.2 m grid with tie holes, smooth blue-grey metal above, a paler band at the top |
| Rink 3's windows | 1.5 m lights at u 84 to 93, 100.2 to 109 | 3 x 3 large lights in pale frames, u 84.4 to 93.6 and 99.8 to 109 |
| Glass strip at u 118.6 | 3 m wide | 2.6 m; the next one moved 1.6 m west, to u 139.9 |
| First bay (u 127) | glass box | white vestibule, double doors on its west end |
| Sidewalk | one bed, u 73 to 104 | 13 black racks (u 95 to 106), ten arborvitae, hydrangeas and grasses u 60 to 94, bare mulch u 106 to 122, planting east of the vestibule |

What each wall rests on:
- North, u 46 to 126: photos. North, u 126 to 155: photos, seen at a slant. North, u 155 to 209.6: aerial, LiDAR and 2016 elevations, in the photos' materials.
- North, u 0 to 46 (west end): 2024 drawings; only the brick's look comes from the photos.
- South and west: 2024 drawings (expansion) and 2016 elevations (original); materials carried round from Jackson Blvd, assumed. The drawings
  call for panels "to match existing".
- East: aerial, LiDAR and 2016 elevations; materials carried round, assumed.

Also assumed here: planting is drawn in leaf, as in the rest of the model; the racks and arborvitae are counted from two photos that overlap in part;
the easternmost heater; the second and third bays repeat the vestibule's white frames. The emblem is a plain plaque.

**Building, 2027-01-01.** Redrawn: plan from the 2025 aerial (rectified, +-0.3 m), the original's levels from the 2022 LiDAR, the expansion's
heights and facades from the 2024 elevations. u = metres east of the south-west corner, w = metres north. What changed:

| Part | Before | Now | Evidence |
|---|---|---|---|
| Original's low front and east side | white roof | green roof at 10.7 m: u 183 to 209.6 along the front, u 193 to 209.6 down the east side, and across to u 221.6 south of w 22.8 | 2022 to 2025 aerials; LiDAR; 2016 green roof plan |
| East wing | 4.9 m with a "core" at w 10 to 23 | no core: the 10.7 m block fills the south-east corner, and the 4.8 m wing (w 22.8 to 70.5) has its own green roof and a paved roof terrace (u 212 to 221, w 24 to 33) | LiDAR, aerials |
| USG Arena | full-height block to Jackson Blvd, 15.85 m | u 3.4 to 48.6, w 0 to 66.8, parapet 15.24 m (50 ft), with a brick building 5.94 m high (19.5 ft) round its west and north sides | aerial, 2024 elevations |
| Between the rinks | none | low roof u 48.6 to 67.5 at 10.7 m, with mechanical units and a penthouse | aerial, its shadows |
| Rink 3 | u 55 to 106.5 | u 67.5 to 108, w 0 to 66.8, parapet 13.4 m (44 ft), with a 11 m front on Jackson Blvd that runs to the original's at u 118.5 | aerial, 2024 elevations |
| Entrance | glass pavilion with an open steel trellis out to w 84, past the curb | brick ground floor, terrace at 5.05 m under a solid roof, brick stair tower, 44 wood-look fins; stops at w 78.7 | 2024 elevations and entry view, aerial |
| Jackson Blvd front of the original | one long window, a canopy at u 181 to 193 | three glazed bays 2 m out, 3.7 m high, at u 127 to 136, 150 to 171 and 184 to 197; the LiDAR's "canopy" was the last of them | aerials 2019 to 2025, LiDAR |
| Walls | silver over dark; cream over brick all round | metal, a pale band, and precast concrete; brick only on the low building and the entrance | 2024 and 2016 elevations |
| South doors | u 60 to 66, 84 to 88, 120 to 140 | overhead doors at u 37.5, 87 and 122; a glass entrance at u 54 to 63 | 2024 elevations; landscape plan for u 122 |
| Main roof of the original | flat, 12.8 m | 12.2 m to a 13.0 m ridge at u 158 | LiDAR |
| Rooftop units | rows of boxes, half of them assumed | the original's five at their real places; none on the new rinks | aerials, LiDAR |
| Signs | 29 m wide, north and west walls | west wall (360 sq ft), south wall (500) | signage plan |

`fifthThirdArenaBuildingFootprints` follows the new outline, bays included. The LiDAR sits about 1 m east of the aerial and OSM; the plan follows the aerial.

Assumed in the building:
- Away from Jackson Blvd, the expansion was finished as the September 2024 drawings show: no photo shows those walls. The 2025 aerial still shows
  a building site, but its massing matches the drawings.
- The green roof on the low brick building: the 2024 view shows it, the 2025 aerial shows the roof bare. PD 1309 asks for 12,616 sq ft of green roof on
  the expansion, so more of its low roofs may be planted; they are left white, as in the aerial.
- The original's south and east walls were built with the 2016 elevations' glass. Its bays are where the aerials and LiDAR have them.
- The units between the rinks may be finished or crated equipment; their heights (1.2 to 3 m) come from shadows. The terrace's tables and the overhead door at u 203.
- The south and west signs' wording comes from the January 2026 name. The PD's three murals on the west wall are left out.

**Grounds, 2027-01-01.** Redrawn from the landscape plan and the 2025 aerial. `parking: false` (or the older `parkingLots: false`) replaces the lots with lawn and a
service drive, and keeps the trees, walks, beds outside the lots, fences and equipment. `fifthThirdArenaSite` now covers the block between
its curbs; `fifthThirdArenaBuildingFootprints` is the building alone.

Assumed:
- The expansion's lots were built as the 2023 plan shows. The 2025 aerial still has cranes and fill there.
- The west end (Subarea C, Damen Ave to 23 m west of the building) is lawn, with the trees and the Damen Ave drive of the aerial. In 2025
  its middle was the builder's yard; the plan gives it no design. Its fence is there in the aerial, its type and 1.83 m height assumed.
- New trees are drawn 4.5 to 6 m tall, as planted at 2.5 in. caliper. Shrub positions, lot lights, benches, bike racks, bollards, patio tables, the four units in
  the equipment yard and the pavement arrows.
- The teal object on the patio east of the wing is a canopy. The monument sign and the advertising sign are blank.
- No planting along the original arena's Jackson Blvd wall east of u 150: the photo shows some beyond, too far off to place.
