# 1229 W Concord Pl (Ally)

Office and laboratory building on the North Branch, the only Lincoln Yards building completed. Designed by Gensler for Sterling Bay; Power Construction; structure by Thornton Tomasetti. Topped out and roofed in the spring 2022 LiDAR flight, finished 2023. Built 2026-12-21 (tier M): 48,800 triangles, 38 materials, for Chicago Cityscape's Development Map.

## Files

| File | What it is |
|---|---|
| `refs/measure.py`, `refs/measurements.json` | OpenStreetMap footprint in the building's own frame, roof heights every 4 x 2 m, wells, floors, ground levels. Needs the grids from `north-branch-lincoln-yards/refs/lidar-grid.py` |
| `refs/roof-compare.py` | Draws the LiDAR roof beside the orthophoto (output in `private/`). Its orthophoto half is misplaced: see Notes |
| `concord-1229.js` | The model: `buildConcord1229({ THREE, origin, grounds })`, centre, bbox, `concord1229Site`, `concord1229BuildingFootprints` |
| `concord-1229.glb`, `.json` | The export and its sidecar |
| `refs/river-edge.json` | The riverwalk's outer edge and height, for `north-branch-lincoln-yards` |
| `stills/` | Six views in the map's light, and the check's contact sheet |

## Measured

- Footprint 104.9 x 35.9 m, long axis 28.56 degrees north of east (OSM way 1008965202). Glass wing (north) u 4 to 105 m, 15 m deep; white wing (south) u 0 to 93 m, 18 m deep. A slot 6 m deep separates them at the west end; at the river end the glass wing runs 12 m past the white one.
- Main roof 219.2 m NAVD88, mechanical level's roof 225.5 m: 39.9 and 46.2 m above the stadium's ground (179.3 m). From Concord's sidewalk (181.2 m) the top is 44.3 m, matching Urbanize's 144 ft (43.9 m).
- 8 stories plus a mechanical level. OSM's 9 counts that level; Thornton Tomasetti's 10 may add the basement.
- Two open equipment wells in the top level: northwest and southeast.
- Typical floor 4.6 m; the glass wing's underside is about 11.2 m above 179.3 m. Both scaled from a photo to LiDAR, +-0.4 m.
- Ground falls from 181.2 m on Concord to 178.9 m at the river end, about 177.9 m on the riverwalk, water 175.6 m.

- Terraces, riverwalk, overlook, planters, turnaround, street planters, ramp, rooftop units: positions from the 2025 orthophoto, +-0.5 m.

## Assumed

- Levels: Concord, its sidewalk, the plaza and the lobby floor at y = 0 (Concord is really up to 1.9 m higher); riverwalk at -1.6 m (177.7 m; the unfinished one measured 177.9); a middle terrace at -0.8 m; the ramp's 1.45 m drop.
- The sunken ramp leads to the garage and the two pale doors are loading. The low deck over the garage door is 2.4 m high (LiDAR); its door, railing and the stair beside it are assumed.
- Column spacing (9.45 m), 4.4 m window bays, 1.5 m glass panels, band height (1.6 m), balcony depth (4.4 m, second floor's length), all read by eye from photos. The canopy's place (u 45.6 to 64.4) is read from an aerial, +-2 m.
- Glass color: blue-green, taken from the June 2023 daylight photos, with small panel-to-panel differences.
- Mechanical level: the pattern of light and dark ribs, where the open grilles are, a 0.5 m parapet. Heights of all rooftop units; vents and hatches.
- The west half of Concord's ground floor (dark glass over a gray base), the ground floor's south windows and louvers, everything inside the lobby (the ring light and white stair are in the photos, their size and place aren't measured).
- Plants, trees, tables, chairs, benches, lamps, bollards, handrails, the green bike lane's exact shape, and the aging: thin streaks on the bands, pale stains on the roofs.

## Notes

- The researched orthophoto comparison treats `ortho2025.jpg` as 41.9125 to 41.9138 north. The server returned square-degree pixels, so it really covers 41.912277 to 41.914023; read that way it fits the footprint and the wells.
- The riverwalk and ramp are below y = 0. The check tool's own ground hides them unless run with `--ground -3.7`.
- `{ grounds: false }` draws the building alone.
- The lawn between the turnaround and the river, north of the riverwalk, isn't drawn here.

## Sources

| File or page | Author | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|
| `private/photos/` (8), the user's photos, private | Steven Vance | Private reference | 2023-06-18, 2023-08-29 | Street front, river end, south and north sides | Facades, balconies, columns, terraces, floor heights |
| `../north-branch-lincoln-yards/private/nearmap-angled-*.png` (4) | Nearmap | Private reference, approved by the user for this model only | 2026-03-09 | All sides from above | West end, roof, south facade |
| `../north-branch-lincoln-yards/private/cook-county-nearmap-vertical.png` | Nearmap | Same | 2026-10-03 | Plan | Terraces |
| `private/ortho2025.jpg`, `private/roof-compare.png` | Cook County, CookOrtho2025 | County GIS terms, private | 2025 | Plan | Wells, equipment, terraces |
| LiDAR 2022, `IL_Cook_DTM_2022`, `IL_Cook_DSM_2022` | ISGS, Cook County | Public | Spring 2022 | Ground, roof | All heights |
| OpenStreetMap | Contributors | ODbL | 2026-12-21 | Footprint, walls, gardens | Outline |
| [Urbanize Chicago](https://chicago.urbanize.city/node/15627) | Facts only | - | 2022-09 | - | 144 ft, 45 basement spaces, ninth floor all mechanical |
| [Power Construction](https://powerconstruction.net/projects/science-lab-construction/1229-w-concord) | Facts only | - | - | - | Curtain wall with metal panel, bird-friendly glass, two-story lobby |
| [Gensler](https://www.gensler.com/projects/1229-w-concord-place), [Dezeen](https://www.dezeen.com/2023/10/15/1299-west-concord-place-chicago-gensler-sterling-bay/), [WBEZ](https://www.wbez.org/stories/first-lincoln-yards-building-1229-w-concord-place/a656a61f-4532-4ab8-9488-da9e859380d8) | Facts only | - | 2023 | - | Architect, curved corners, terraces on every floor; their photos weren't saved |

No openly licensed photo turned up in one round of Commons and Openverse searches.

## Boundary with its neighbors

This model owns the building, terraces, riverwalk and its railing. `north-branch-lincoln-yards` owns everything from the riverwalk's outer edge to the water. `premier-flag-stadium` stops at its Concord gate; check the turnaround when placing.
