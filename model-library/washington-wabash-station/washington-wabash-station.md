# Washington/Wabash station, CTA Loop elevated (Wabash Ave between Washington and Madison Streets)

Built 2026-12-25 for Chicago Cityscape's Development Map: the station as it stands in 2026, exterior only.

- Opened August 31, 2017, replacing Randolph/Wabash and Madison/Wabash. Designed by EXP (Thomas Hoepf) for the Chicago Department of Transportation; built by F.H. Paschen. Four elevators and one escalator. From the summary of one web search (it named CTA, the Architecture MasterPrize and F.H. Paschen); the pages themselves were not opened.

## Joining the next stretch

| | Value |
|---|---|
| Top of rail | 7.15 m over Wabash Ave, level throughout (same as Adams/Wabash) |
| Track centers | 1.8 m each side of the middle; gauge 1.505 m between rail centers (same) |
| North end, middle of the tracks | x -10.56, z -58.98 |
| South end, middle of the tracks | x -6.63, z 83.97 |
| Direction | 1.58 degrees off north: x grows 0.0275 m per metre south |

Local metres round WASHINGTON_WABASH_STATION_CENTRE (-87.6261, 41.8826), x east, z south. Both ends are cut square to the line.

**Adams/Wabash, next south:** its north end falls at x -4.37, z 269.7 in this frame, so the gap is about 186 m. The rails are level with each other. The aerial shows the line bending slightly south of Madison St: a straight link between the two ends runs 0.70 degrees off north, against 1.58 here and 1.09 there, so it needs a slight bend at each end (0.9 and 0.4 degrees).

## Measured, scaled, assumed

- **Measured (LiDAR):** rail 7.15 m, platforms 8.2; canopy valley 11.85; track edge waving from 12.3 to 14.1, street edge from 11.95 to 12.8 (read about every 6 m on each side); elevators about 13.4; stair covers. The canopies' wave has no steps: a smooth curve runs through the readings.
- **Measured (plan):** elevators, stairs and mezzanine passages from OpenStreetMap; platform and canopy edges, rib spacing (1.19 m) and the girder between the tracks from the aerial.
- **Mezzanine:** underside 3.96 m, from the posted 13 ft 0 in clearance in p3; floor 4.25 m.
- **Scaled from photos:** ribs, spine, posts, printed glass, fences, stair covers, elevator screens, girders.
- **Assumed:** bents' places, columns 6.2 m from the middle, track centers, shallow girders over the passages, the mezzanine's inner walls, stair widths and landings, benches and windbreaks, wear.
- **Left out:** signs, screens, lettering, advertising, trains, interiors, and the flights from mezzanine to platform (only their slatted sides show).

## Position: a known offset

OpenStreetMap lies about 1.5 m west and 0.8 m north of the 2022 LiDAR and the aerial here (1.0 to 2.1 m by place). The model keeps OpenStreetMap's frame, as the basemap does. Adams/Wabash used 2.1 m and 0.6 m.

## Replaces on the basemap

OpenStreetMap ways 1175853280, 1175853281 (canopies), 1176666066, 1176666067 (elevators).

## Sources

- OpenStreetMap, ODbL, read 2026-12-25. Cook County 2022 LiDAR (ISGS) and aerial (Cook County).
- refs/stair-and-canopy-2018.jpg (p3, cropped): Pi.1415926535, CC BY-SA 3.0, 2018-12-20, https://commons.wikimedia.org/wiki/File:Entrance_to_Washington_Wabash_station,_December_2018.JPG
- refs/canopy-2023.jpg (p4, cropped): AlphaBeta135, CC BY 4.0, 2023-04-22, https://commons.wikimedia.org/wiki/File:Washington-Wabash_station_canopy_-_Chicago,_IL_-_April_2023.jpg
- Also used, in private/photos/ (sources.json has the pages): p1 VX1NG, CC BY-SA 4.0; p2 AlphaBeta135, CC BY-SA 4.0; p5 AlphaBeta135, CC BY 4.0; p6 RailTypes, CC BY-SA 4.0.
