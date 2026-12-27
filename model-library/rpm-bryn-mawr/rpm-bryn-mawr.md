# Bryn Mawr station (Red Line, RPM)

CTA's rebuilt Bryn Mawr station, opened July 20, 2025, as it stands today. Module: `rpm-bryn-mawr.js` (`buildRpmBrynMawr({ THREE, origin, ground, people })`), on `../rpm-kit/`.

## Sources

CTA files are kept in `rpm-kit/private/`, the aerial strips in `private/` (neither published).

| Source | What it shows | What the model took |
|---|---|---|
| CTA, neighborhood identifier presentation, pages/ident-11.jpg | Main entrance, north side of Bryn Mawr Ave (rendering) | Doors, pilasters, corner blocks, canopy, louvers, west window, furniture |
| CTA, same, pages/ident-12.jpg | Auxiliary entrance, south side (rendering) | Low wings, grille, turnstiles, canopy, louvers, roof railings |
| CTA, same, pages/ident-13.jpg | Hollywood Ave entrance, from the north (rendering) | Front, charcoal panels, pylon, elevator tower |
| CTA, presentation to its Citizens Advisory Board, May 16, 2025, pages/cab-01, cab-03, cab-07.jpg | Construction photos: entrance wall, platform, interiors | Panel proportions, black frames, stair enclosure, dark floors, white tile |
| CTA, under-L boards, pages/board-08.jpg and board-09.jpg | Plans either side of Bryn Mawr Ave | The auxiliary house's narrower back half; piers |
| CTA news images, cta/RPM_Opening_*.png and Bryn_Mawr_Original.jpg | Today (William Conger), Avian Listening (Alice Hargrave), the old station | The artworks' colors only |
| OpenStreetMap contributors (ODbL), ways 1466905805, 1466905806, 1466905811 and others in rpm-kit/DIMENSIONS.md | Stationhouses, stairs, escalator, elevators | Outlines and positions |
| Cook County 2025 aerial (CookOrtho2025), private/pack/ and private/ortho-brynmawr.jpg, ortho-hollywood.jpg | Canopy, elevator tower, curbs, lane lines | Canopy's north end, tower size, road edges |

## Notes

- **The canopy's north end is x 151.4**, measured on the 2025 aerial (about 0.3 m); the kit has 150.3. The module uses its own figure.
- **The historic columns** that CTA said would frame the entrance are there: tan stone on granite bases, with stepped ornaments at the top, on either side of the middle doors (Steven Vance's own photos and video stills, July 25, 2025 (five days after the opening)). The compass set in the sidewalk ("BRYN MAWR") and the pale speckled floor are from the same photos. The pair at Hollywood is still assumed.
- **No crosswalk is drawn.** Two renderings show stripes west of the line and the boards show them near the axis, but the aerial shows none in the parts it can see; the viaduct hides the rest.
- **The auxiliary entrance's turnstiles carry no exit signs:** OSM calls it an entrance, and ident-12 has signs only on the middle doors.
- **Assumed:** house walls 4.4 high (auxiliary 4.9); stair landings at 1.9, 2.2 and 1.8; the stair and escalator shafts' shape and finish; the north stair's top, about 1 m from OSM's; interiors, fare control and lights; where each artwork hangs and its size; Hollywood Ave's north curb; service furniture, bollards and people.
- Sidewalks and floors are at y = 0 and the roads 0.12 below, so a flat ground at y = 0 would cover the roads.
- The kit's deck stays level at 8.0; the 2022 LiDAR has it falling toward the north.
- Not modeled: the planned under-L trail, neighboring buildings, the "neighborhood identifier" artwork (the red-outlined rectangles on the renderings).

After the build (2026-12-26): everything standing on the ground was lifted 0.12 m, tapering to nothing at the platform, so that the roads lie at y = 0 like the other stations; the stills numbered before that show the old levels.

**Changed after Steven's review, 2026-12-26, checked against Steven's photos of July 25, 2025** (through the kit): bare brown third rails on insulators on both sides of a dark gray walkway between the tracks, a second walkway along the parapet, rail clips; H-shaped platform columns with the station's small sign ("B", the name, the direction) in place of a black band, which was a misreading of that sign. Read on the photos at Lawrence; its wording at the others is assumed.
