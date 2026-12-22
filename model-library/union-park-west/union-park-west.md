# Union Park, west side of Ashland Avenue

Warren Boulevard to Lake Street, as the buildings stood in 2026: First Baptist Congregational Church, Carpenter Chapel, the Rudolph school, 140 N Ashland and 150 N Ashland. Built 2026-12-22 for the Development Map.

- Module: `union-park-west.js`: `buildUnionParkWest({ THREE, origin })`, `UNION_PARK_WEST_CENTRE`, `UNION_PARK_WEST_BBOX` (degrees: west, south, east, north), `unionParkWestSite(origin)`, `unionParkWestBuildingFootprints(origin)`.
- y = 0 is about 181.6 m NAVD88. The five buildings' own ground is 181.5 to 181.8.
- Hides OpenStreetMap ways 209830049, 210281222, 209828566, 1243567408 and relation 2817279.
- Ground: walks and lawns out to the curbs. The Ashland walk stops at z = -138, about 12 m south of the elevated. Parking lots aren't drawn.

## Dimensions

| Building | Used | Status |
|---|---|---|
| Church | Nave ridge 31, eaves 14.6, cross gables 26; tower 7 m square, stone to 31; spire tip 64 | Ridge measured; eaves and gables scaled from the aerial and photos; tip estimated, give or take 3 |
| Small spire | Tip 33.8 | Scaled from the 2010 photo |
| Chapel | Front ridge 20.2, rear eave 17 and ridge 18.8 | Measured; rear ridge assumed |
| School | Wings 11.6, hub 16.8, low parts 5.8 | Measured |
| 140 N Ashland | Parapet 19, curved top 20.6, top story 23.3, northwest block 24.2 | First and third measured; others scaled |
| 150 N Ashland | Base 5.8, main parapet 41.2, south block 46.9; 12 stories | Top published; the split is assumed from counting rows |

Conflict: the research notes put the tower's stone top at 26 to 27 m (LiDAR cells). Two photos, u48 and the 2010 one, both put it level with the nave's ridge, so the model uses 31.

## Counts against the photos

- 140 N Ashland: 5 stories; 9 windows a floor on Ashland (1, 1, 2, 1, 2, 1, 1) and 5 on each Randolph block (2, 1, 2), four upper floors.
- 150 N Ashland, Ashland side: one-story base, a gray second floor, nine floors of pale bands, and a twelfth story on the south block only. Four gray bays, then 10 pale bands between six window columns and three balcony columns.
- School: two rows of window bands on the wings, one on the hub and the low parts.

## Assumed

- All colors are matched by eye. Glass tones, the painted sky, brick and stone variation and soot are invented; the soot is light.
- Church: the south gable's window, the west gable's small openings, the rear wings' windows, the tower's north door details, the low rear walls' materials.
- Chapel: its door, the north side, window rows on the west and north sides. The south side has five rows, as in the March 2026 view.
- 140 N Ashland: the ground-floor and court windows, the west side, the low entrance in the court, the top story's window spacing. The parapet's carving is a plain oval.
- 150 N Ashland: floor heights, the storefront's divisions, the ground floor of the rear and north sides, the rear balconies' exact places, the terrace dividers.
- School: window bands spaced evenly; doors at the east entrance.
- Trees, shrubs, exact sizes of roof units, the paths across the lawns.

## Notes

- Repeated parts (windows, sashes, quoins, balconies, buttresses, condensers, glass, trees) are instanced.
- The brick house just west of the church on Washington (way 209828856) isn't in this model, so the map keeps its own version.
- `private/` holds comparisons with photos that can't be shared.

## Sources

The research, with every photo's license, is in `../union-park/union-park.md`. Used here:

| Source | Used for |
|---|---|
| `../union-park/refs/church-east-2010-jameson.jpg`, Andrew Jameson, 2010, CC BY-SA 3.0, commons.wikimedia.org/wiki/File:Union_Park_Congregational_Church_and_Carpenter_Chapel_Chicago_IL.jpg | Church and chapel, east and north |
| `../union-park/refs/measurements.json`: OpenStreetMap contributors (ODbL) and ISGS 2022 LiDAR | Outlines, heights |
| Cook County 2025 orthophoto | Roof plans, terraces, trees |
| The user's photos u48, u138, u141, u195, u219, u258, u267, u297 (private) | Facades |
| Nearmap, March 2026 (private, looked at only; approved for this task) | 150 and 140 N Ashland, school and church roofs, chapel's south side |

Nothing from the private images is copied into the model.
