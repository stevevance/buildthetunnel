# Fifth Third Arena (Blackhawks Ice Center)

Made: 2026-11-28. Last changed: 2027-01-01.

## Sources

Model: `model-library/fifth-third-arena/fifth-third-arena.js`. No openly licensed photo of this building was found: Wikimedia Commons'
"Category:Fifth Third Arena" is the Cincinnati arena. Everything in `private/` is a news photo or rendering, kept out
of the public repo.

| File | URL | Author / publisher | License | Date | Shows | Used for |
|---|---|---|---|---|---|---|
| (LiDAR grid, not saved as an image) | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServers | Illinois State Geological Survey | public | spring 2022 | 6 m grid of heights over the lot | original arena's roof (12.8 m), bands (10.7, 10.9 m), east wing (4.9 m), core (10.8 m), canopy (3.95 m), rooftop-unit line; west wall; ground 180.81 m NAVD88 |
| (OSM, not saved) | ways 556094621, 556094622, 1539349133, 1539349134 | OpenStreetMap contributors | ODbL | 2026-11-28 | outline (with the expansion), east lot, drives | plan |
| `naip.png` | USGS NAIPImagery ImageServer exportImage | USDA NAIP via USGS | public domain | before the expansion (year not returned) | white roof, green roof on the east wing, east lot, empty west half | roof colors, green roof |
| `private/yimby-2025-02-fifth-third-08.jpg`, `-09.jpg`, `-10.jpg`, `-01.jpg`, `-06.jpg`, `-07.jpg` | https://chicagoyimby.com/2025/02/fifth-third-arena-expansion-continues-on-near-west-side.html | Daniel Schell for Chicago YIMBY | news photo | 2025-02-24 | expansion under construction: brick base, the box above, the steel trellis over the entrance | brick base height, the trellis, the big west door |
| `private/yimby-2025-02-fifth-third-13-777x583.jpg` | same article | Chicago YIMBY | news photo | 2025-02 | the arena from the Eisenhower | general look |
| `private/yimby-2023-08-fifth-third-02.png` | same article (2023 rendering) | Generator Studio via Chicago YIMBY | rendering | 2023-08 | the expansion looking east on Jackson Blvd: cream metal panels over a dark base, planting, the west lot | facade colors, planting, west lot |
| `private/yimby-2023-08-fifth-third-01.png` | same article (2023 massing diagram) | Generator Studio via Chicago YIMBY | rendering | 2023-08 | existing and proposed massing, stepped up to the west | the step between the two new blocks |
| `private/nhl-2026-03-staircase-entry.png` | https://www.nhl.com/blackhawks/news/release-blackhawks-ice-center-officially-opens-to-public-with-completed-expansion | Chicago Blackhawks | press image | 2026-03-02 | the staircase entry inside | not used in the model (interior) |
| `ortho-2025.jpg` | https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer | Cook County | public | spring 2025, by the foliage | the whole block at 0.5 ft per pixel, the expansion roofed but still a building site to its west and south (an earlier try had failed with HTTP 500) | the east lot's islands, stalls, beds and trees; walks and curbs; Ogden Ave's fence line; the equipment, dock and garden south of the original arena; the west end's trees |
| `pd1309-l003-landscape-plan.png`; whole file `private/pd1309.pdf` | https://gisapps.chicago.gov/gisimages/zoning_pds/PD1309.pdf (page 33; plant list p. 35, fences p. 37, minor change p. 2-8) | City of Chicago, Planned Development 1309, as amended 2023-09-14; drawings by Generator Studio for 1851 Land LLC | public record | 2023-08-17; minor change 2024-09-25 | landscape plan of the expansion's lots, 329 spaces with the original's; 2024 views of the north-west garden | the west and south lots, islands, hedges, new trees, parkway planters, fences, the equipment yard, trash enclosure and monument sign; the garden's seats and gravel |
| (LiDAR grid, not saved as an image) | Cook County 2022 LiDAR, from `tools/site-pack.py` | Illinois State Geological Survey | public | spring 2022 | heights round the original arena, before the expansion | tree heights, equipment heights, the advertising sign's top (25.7 m) |
| (bare-earth points) | ISGS `Elevation/IL_Cook_DTM_2022` | Illinois State Geological Survey | public | spring 2022 | Jackson 180.75, Van Buren 180.95, Wood 180.80, Damen 180.72, Adams 181.10, the lot 181.13 m NAVD88 | the block is at grade: no lift needed |

Open sources only: no. The building's facade comes from Chicago YIMBY news photos and Generator Studio renderings (rows marked news photo or
rendering). The grounds use only public records, public data and OpenStreetMap.

Facts from text (not images): heights 44 ft against the old arena and 52 ft over the west rink, 135,000 sq ft, two
rinks, 219-space temporary west lot (Urbanize Chicago, Chicago YIMBY, Bisnow, 2023, via search summaries); the name
"Blackhawks Ice Center presented by Fifth Third Bank", USG Arena (2,000 seats), Rink 3, Centennial Hall, the open-air
patio for 150 (NHL.com release, 2026-03-02); Generator Studio, McHugh Construction, two-storey (Chicago YIMBY,
2025-02-24).

## Notes

**Grounds, 2027-01-01.** Redrawn from the landscape plan and the 2025 aerial; the building is unchanged, except that the east wing's coping
now stops at the core it ran through (it flickered). `parking: false` (or the older `parkingLots: false`) replaces the lots with lawn and a
service drive, and keeps the trees, walks, beds outside the lots, fences and equipment. `fifthThirdArenaSite` now covers the block between
its curbs; `fifthThirdArenaBuildingFootprints` is the building alone.

Assumed:
- The expansion's lots were built as the 2023 plan shows. The 2025 aerial still has cranes and fill there.
- The west end (Subarea C, Damen Ave to 23 m west of the building) is lawn, with the trees and the Damen Ave drive of the aerial. In 2025
  its middle was the builder's yard; the plan gives it no design. Its fence is there in the aerial, its type and 1.83 m height assumed.
- New trees are drawn 4.5 to 6 m tall, as planted at 2.5 in. caliper. Shrub positions, lot lights, benches, bike racks, bollards, patio tables, the four units in
  the equipment yard and the pavement arrows.
- The teal object on the patio east of the wing is a canopy. The monument sign and the advertising sign are blank.
- No planting along the original arena's Jackson Blvd wall: it is in shadow in the aerial, and the strip drawn before had no source.

Seen in the 2025 aerial, and left as it was in the building:
- USG Arena's high roof is set back, about u 3 to 48 and w 0 to 67, with a lower roof along Jackson Blvd; a low roof valley with the
  mechanical units runs between it and Rink 3 (u 48 to 67). The model has full-height blocks.
- The original's east band (u 193 to 209) and the north band's east end (u 183 to 209) are green roofs; the model has them white.
- The second-floor core on the east wing is a roof terrace at about u 211 to 221, w 23 to 34, and the green roof at w 34 to 70 is its own level.
- Three glazed bays stand about 1.5 m out from the north wall (u 116 to 126, 150 to 170, 184 to 197). The canopy at u 181 to 193 isn't visible.
- The model's terrace and trellis over the entrance reach w 84, past the curb at w 81.9; the aerial's roof ends at w 78.5.
- The plan puts the ice resurfacers' doors at u 87 to 90 and 122 to 126; the model's south doors at u 60 to 66 and 128 to 140 face a bed and stalls.
