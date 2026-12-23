# Madison to Washington, west of Desplaines

Three neighbors in Chicago's West Loop, as they stand, for Chicago Cityscape's Development Map; not in a film. Module: `madison-washington-east.js` (`buildMadisonWashingtonEast`).

- 647-659 W. Washington Blvd: six-story red brick loft building (Assessor: 1907)
- 22 N. Desplaines St (651 W. Washington Blvd): two-level brick garage (Assessor: 1990) with a potted garden on its roof
- 650-660 W. Madison St: electric substation (2005-2006), two buildings and walled yards

A City permit of 2022 (100976711) calls the first a "6-story masonry building", which matches the model.

## Position

- OpenStreetMap's outlines, the 2025 aerial and the LiDAR agree to about 0.5 m. The block is turned 1.22 degrees.
- The County's parcel lines agree with the office and garage to about 1 m. The substation's west wall stands about 1.5 to 2 m west of its parcel line; two surveys put the wall there, so the model follows the wall.
- y = 0 is grade, 180.8 m NAVD88.

## Measured, scaled, assumed

- **Measured (LiDAR, meters):** office roof 26.4, parapet about 27.1, main penthouse 31.7, smaller ones 29 to 30.2, roof units 33.6; passage roof 11.0; garage deck 10.15, parapet 11.4; substation 10.9 and 9.1, tall yard walls about 7.7, low ones 3.7, equipment cabins 2.8.
- **Scaled from photos,** about 0.3 m either way: the west side's nine glass bays 5 m apart, piers, carved stone blocks, window rows 3.55 m apart, ground-floor windows and the car entrance; the south side's six window columns; the substation's bands, iron grilles and square panels.
- **Assumed:** the office's east side; the north side's upper windows, copied from the south (the photos show only part); the number of garage bays; the substation's alley side and the sides facing its yards; shapes of transformers and roof units; the roof steelwork's bracing; which pots stand where; planting beds; light grime.
- **Left out:** all business signs, banners and logos; the parking and service drive west of the office; parked cars.

The check's warnings: hedge plants in rows count as separate pieces, and a 0.08 square meter sliver at the foot of a yard wall is hidden behind plants.

## Sources

| What | Where | Date | Used for |
|---|---|---|---|
| `refs/madison-bridge-and-east-side-from-above-2014-07.jpg`, `refs/office-from-above-2014-07-crop.jpg`, `refs/substation-from-above-2014-07-crop.jpg` | Tony Webster, CC BY 2.0, https://commons.wikimedia.org/wiki/File:Chicago_Skyline_and_I-90_(17198229167).jpg (resized; cropped) | 2014-07-02 | West and south sides, roofs, substation |
| `refs/view-north-from-madison-east-side-2021-09.jpg` | AlphaBeta135, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Madison_St_north_view_at_I-90_%26_I-94_EB_-_JBI_project_-_25_Sep_2021.jpg (resized) | 2021-09-25 | West side |
| `refs/view-north-from-monroe-2025-08.jpg` | Dough4872, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:I-90-I-94_WB_from_Monroe_Street_Chicago_overpass.jpeg (resized) | 2025-08-23 | Present state, colors |
| The user's own photos (private) | - | 2010-02, 2012-12, 2013-03, 2024-07, 2026-06 | North side's street level, garage corner, west side |
| Permits | City of Chicago | 2015-2023 | Floors, chiller |
| `refs/aerial-2025-grid.jpg` (`refs/survey.py`) | Cook County, CookOrtho2025 | 2025 | Position, roof units, trees; grid in metres from the model's centre |
| `refs/lidar-2022-heights.jpg` (`refs/survey.py`) | Illinois State Geological Survey, 2022 surface and bare earth | 2022 | Heights, outline |
| `refs/osm-outlines.json` | OpenStreetMap contributors, ODbL | 2026-12 | Outlines (the pink lines on the two pictures above) |
| Parcel lines | Cook County | 2025 | Position check |

No Google imagery, Nearmap or news photographers' photos were used.
