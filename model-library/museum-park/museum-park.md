# Museum Park

The towers south of Roosevelt Rd between Indiana Ave and the Metra Electric: NEMA Chicago, One Museum Park, The Grant,
Museum Tower, Museum Pointe, Museum Park Towers 1 and 2, and Sky55. Module: `museum-park.js`.

## Notes

### As built, 2026-12-23

108,486 triangles, 19 materials, 170 instances. The module holds the footprints, facades and walls; `parts/details.js` the 12 approved details, by
number; `parts/kit.js` the geometry helpers. In the film from about 100 to 115.5 s. **What fills the picture at 114 s is the trackside deck on
Tower 2's 13.5 m podium**, not the tower's roof: it was redrawn from the 2025 orthophoto.

- Measured (2022 LiDAR): the podium and mid-rise heights in the table below. Museum Pointe's shoulder is 77.6 m.
- Published or OpenStreetMap: NEMA's top 273.1 m and its other squares; One Museum Park 221 m, The Grant 181 m, Museum Tower 124 m, Sky55 129 m.
- Read from the orthophoto (about ±0.7 m): roof plant, wells, pools, lawns, hedges, NEMA's planted setbacks; on Tower 2's podium the planting, dark
  patio, stained deck, screen, paved garden with a timber deck, parapet posts and three roof blocks at the south end.
- Estimated from photographs: One Museum Park's sloping crown (221 m at the north, 216 m at the south-west; about ±2 m), NEMA's upper dark
  band (152.5-160 m, about ±3 m), the 5 m bays, which faces of Museum Tower and Sky55 are glass, The Grant's balcony bands, the glazed
  base on Roosevelt Rd.
- Assumed: storey heights; which corners have balconies and their depth, including the stacks on Museum Tower's and Sky55's glass and the mid-rises'
  every fourth bay; NEMA's lower dark band and 0.3 m frame depth; heights of all roof plant, parapets and cornices; the small windows on Tower 1's
  raised middle; Museum Tower's 6 m frame and 3 m lower ends; Sky55's 6 m cap; One Museum Park's crown starting at 205 m; The Grant's box (164.5 m),
  rounded top (176 m) and screen (5 m); the podium wall's piers and bands, and the south blocks' 3 m height and windows; furniture, small vents,
  walkway pads, planters and shrubs; every lobby and canopy; podium colors; stains, streaks and ±3% tints.
- One Museum Park's architects' page names a copper dome. No photograph shows one on that tower, so it is left out.
- No signs, names or artwork are drawn.
- Changed from the build plan: Sky55's two fans moved south, onto its roof (the plan's first lay on the edge); One Museum Park's silver bands and The
  Grant's glass are lighter than the plan's shaded-side samples, to match the daylight photographs.

### Research, 2026-12-23 (before the update)

Check: PASS at tier L, 1,711 triangles, 15 materials, 297.08 x 277.2 x 337.96 m, no flicker failure and no warning.

**Not squeezed.** The LiDAR and orthophoto were asked for in EPSG:3435, came back with the extent asked for (within 0.3 ft), and OSM's
outlines lie on both. Sizes east-west x north-south, in metres:

| Outline | Model's coordinates | State Plane |
|---|---|---|
| NEMA | 47.2 x 69.9 | 47.9 x 70.3 |
| Museum Park Tower 2 | 28.6 x 66.0 | 29.2 x 66.3 |
| Museum Tower | 32.7 x 49.1 | 32.8 x 49.1 |

**Measured from the 2022 LiDAR.** Heights are above the area's median bare earth (592.9 ft NAVD88), which reads about 1 m higher than the
module's figures at the podiums.

| Part | Measured | Model has |
|---|---|---|
| Tower 1, slab | 24.4 x 63.4 m, roof 61.7 m | 39.3 m wide at 61.5 m |
| Tower 1, west strip (between the two OSM outlines) | about 13.5 m wide, 830 m2, 8.2 m high; 94% of it is under 20 m | 61.5 m high |
| Tower 1, raised middle | 21.6 x 36.0 m, 65.4 m | the whole inner outline at 66 m |
| Tower 1, dome and its base | 6.7 x 6.1 m above 71 m, top 77.8 m | nothing |
| Tower 2, roof at the north and south ends | about 62 m | 69 m |
| Tower 2, raised middle | 25.1 x 39.5 m, 68.6 m, highest points 71.7 m | the whole outline at 69 m |
| Museum Pointe | highest returns 83 to 85 m; returns over the tower are patchy | flat at 82 m (OSM: 88) |
| NEMA podium / wing | 51.1 / 56.5 m | 50 / 55.5 m |
| One Museum Park podium / lobby | 15.6 / 19.6 m | 14.4 / 19.3 m |

The LiDAR has no usable roof returns on NEMA's tower, One Museum Park, The Grant, Museum Tower or Sky55.

**In the film:** at 108 and 112.5 s the cab sees the south sides. At 114 and 115.5 s a camera above the portal looks down on a flat grey roof
and its trackside wall: Museum Park Tower 2's podium (confirmed in the build with the film's camera). By 117 s the train is in the tunnel.

## Sources

Licenses and authors of the photographs were checked on Commons on 2026-12-23.

| File | Source | Shows |
|---|---|---|
| refs/nema-from-ne.jpg | Commons, "NEMA Chicago from NE.jpg", Kestreltail, 2022, CC BY-SA 4.0 | NEMA's frame, dark open floors, One Museum Park's crown |
| refs/nema-2022.jpg | Commons, "NEMA, Near South Side, Chicago, IL, 2022.jpg", TonyTheTiger, 2022, CC BY-SA 4.0 | NEMA's setbacks, dark open floors, podium |
| refs/omp-grant-from-nema.jpg | Commons, "20210220 One Museum Park an the Grant from NEMA.jpg", TonyTheTiger, 2021, CC BY-SA 4.0 | One Museum Park's crown, The Grant's roof |
| refs/grant-2014.jpg | Commons, "The-Grant-One-Museum-Park-West-Chicago-2014.jpg", Acediscovery, CC BY 4.0 | Balconies on both towers |
| refs/omp-2011.jpg | Commons, "One Museum Park and One Museum Park West in 2011.JPG", Idej Elixe, CC BY-SA 3.0 | North sides; Sky55; Museum Pointe's dark roof |
| refs/from-sears-2008.jpg | Commons, "One Museum Park from Sears Tower.JPG", 2008, public domain | Museum Tower, the mid-rises, Sky55 |
| refs/lidar-osm.jpg | This run's plot: ISGS Cook County DSM less median DTM, 2022, OSM outlines in red (OpenStreetMap contributors, ODbL) | Heights and alignment |
| private/ortho-2025-osm.jpg | Cook County CookOrtho2025 with OSM outlines | Roofs and decks |

Header source not viewed this run: "Soldier Field, One Museum Park, the Grant, and Soldier Field, viewed from NEMA in February 2021.jpg".
Other header sources, not reread: Chicago Tribune, December 8, 2019 (NEMA); CTBUH and Pappageorge Haymes (One Museum Park).

## Decisions (Steven, 2026-12-23)

- All 12 details in `refs/DETAILS-2026-12-23.md` approved, with NEMA's top at 273.1 m.
- The build also corrects the header's credit for "NEMA, Near South Side, Chicago, IL, 2022.jpg": Commons names TonyTheTiger, not Valentinois26.

## Version 2 approved (Steven, 2026-12-23)

"Museum Park looks fine." The dark screen on Tower 2's terrace stays as it is. Ready for the models gallery update.
