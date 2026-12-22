# Clemente High School

Roberto Clemente Community Academy, 1147 N Western Ave at Division St, Chicago (Office of Mies van der Rohe, 1970s), as it stands. Built for the Development Map, 2026-12-22. Research, with every measurement: `../clemente-st-marys/clemente-st-marys.md`.

Module `clemente-high-school.js`: `buildClementeHighSchool`, `CLEMENTE_HIGH_SCHOOL_CENTRE`, `CLEMENTE_HIGH_SCHOOL_BBOX`, `clementeHighSchoolSite(origin)` (two rings, one per block) and `clementeHighSchoolBuildingFootprints(origin)` (hides OSM ways 209388596, 209389648, 209394693). y = 0 is 181.87 m NAVD88.

## Measured

- Tower 73.9 x 46.4 m, roof 35.9 m, rooftop block 41.1 m. Gym 91.9 x 36.9 m, roof 10.8 m. Bridge 39.5 m long, 8.8 m wide, roof 10.5 m.
- Counted in the 2006 photo: 8 x 5 bays, seven window bands, six windows to a bay, each a tall light over a low one.
- Read from the 2025 aerial, to about 0.5 m: paving, lawns, planters, court, tree positions, roof units, the ball field and its lines.
- The buildings sit 1.47 degrees off true north; the turn is baked in.

## Assumed

- Tower soffit 5.2 m, scaled from the 2006 photo (the research guessed 6.5-7); story height 4.25 m follows from it.
- Lobby set back 5 m, and where its solid brick parts are. Only the west side and part of the south side are photographed.
- Which windows have blinds, and how far down they are.
- Bridge underside 5.5 m, eight truss panels (scaled from c6 and c7), deck lights' spacing. The west side copies the east.
- Gym: ten bays by four; the layout of the glass section's panes, its entrance canopy, the glass doors under the bridge and the service doors. The north and west walls are plain brick by assumption.
- Heights of roof units, ducts, the square well (3.2 m), parapets, fences (2.4 m, 8 m behind the plates), light poles (18 m), dugouts, bleachers and trees. Two of the six light poles (west side) have assumed positions.
- Goals: the aerial's white marks are read as small movable goals.
- Benches, shrubs and planter edges. The flagpole is bare and its position approximate.
- Staining at grade is light and assumed.
- The sunken court, its light wells and the Haddon ramp are drawn at grade with walls and shading, because the map shows what's below y = 0.

## Left out

Signs, flag, lettering, people, cars, Division St, the parking area at Haddon and Oakley (drawn as lawn), the park's playground, the yellow posts in the 2006 photo and the street lights.

## Sources

| File | Author, license | Date | Used for |
|---|---|---|---|
| `../clemente-st-marys/refs/commons/roberto-clemente-community-academy-chicago-2006.jpg` | Wikimedia Commons; credit in `../clemente-st-marys/refs/CREDITS.md` | 2006 | Facade, bays, ground floor, colors |
| `refs/aerial-2025-field.jpg`, `refs/aerial-2025-tower-block.jpg` (fetched with `refs/aerial.py`) | Cook County orthophoto, CookOrtho2025 | 2025 | Field, plaza, roofs |
| `../clemente-st-marys/refs/measurements.json`, `osm.json` | OpenStreetMap (ODbL); ISGS 2022 LiDAR | 2022, 2026 | Outlines, heights |
| `../clemente-st-marys/private/photos/` c4, c6, c7, c45 | The user's photos, private | - | Bridge, gym walls |
| `../clemente-st-marys/private/nearmap/` | Nearmap, private, looked at only | - | Gym's south glass, roofs |

Comparisons are in `private/compare/` (gitignored: they hold private photos).

## Notes

- Glass is painted, matte and opaque, except the bridge's, which is see-through with a real floor and ceiling behind it.
- 57,724 triangles and 33 materials: near the tier's 60,000, so take something out before adding more.
