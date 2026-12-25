# Washington/Wells station, CTA Loop elevated (100 N Wells St)

Built 2026-12-25 for Chicago Cityscape's Development Map: the 1995 station as it stands today, exterior only.

- Opened July 17, 1995, a few hours after Randolph/Wells closed; it also replaced Madison/Wells (closed January 30, 1994). Stairs just south of Washington St, on both sides of Wells St, lead to a large mezzanine. From the summary of one web search (Wikipedia, chicago-l.org); the pages were not opened, and it said nothing about the elevators or a link into a neighboring building, so none is drawn.

## Joining
| | Value |
|---|---|
| Top of rail | 7.15 m over Wells St, level throughout, as at Quincy (LiDAR here reads 7.0 to 7.2 over the tracks) |
| Track centers | 1.8 m each side of the middle; gauge 1.505 m between rail centers, as at Quincy |
| North end, middle of the tracks | x -6.17, z -34.5 |
| South end, middle of the tracks | x -3.40, z 107.5 |
| Direction | 1.12 degrees off north: x grows 0.0195 m per metre south |

Local metres round WASHINGTON_WELLS_STATION_CENTRE (-87.6338, 41.8827), x east, z south. Both ends are cut square to the line.
Quincy's north end is at x 1.75, z 372.3 in this frame; this line carried on south reaches x 1.76 there. The two ends share one line and one rail level, with about 265 m of track between them that neither model draws. Quincy turns 0.02 degrees less.

## Position: a known offset
OpenStreetMap lies about 1.9 m west and 0.7 m north of the 2022 LiDAR and the aerial. The model keeps OpenStreetMap's frame, as the basemap and Quincy do.

## Measured, scaled, assumed
- **Measured (LiDAR):** platforms 8.25 m, canopy ridges 12.7 (ends) and 13.25 (middle), eaves about 11.9, ties about 13.5, elevator tops 14.75, south exits' covers 10.9, stair covers' slopes, mezzanine floor 4.65 (from the covers), center girder 8.1.
- **Measured (plan):** canopies, elevators, stairs and mezzanine walkways from OpenStreetMap; cross frames from the aerial; platform ends from LiDAR and the aerial.
- **Scaled from photos:** frames and king posts, railings, lamps (about 3.4 m apart), windbreaks, trusses, columns, the girder over Madison St.
- **Assumed:** bents 13 to 19 m apart, columns 6.3 m from the middle; which flights join mezzanine and platforms; the mezzanine's sides and crossing; elevator cladding; benches, bins and shelters; wear.
- **Left out:** signs, lettering, advertising, trains, people, interiors.

## Replaces on the basemap
OpenStreetMap ways 1175801195, 1175801196 (canopies), 1176706141, 1176706142 (elevators). The structure stays inside the street, clear of the outlines beside it.

## Sources
- OpenStreetMap, ODbL. Cook County 2022 LiDAR (ISGS) and Cook County aerial.
- refs/platform-2015.jpg (cropped; frames, lamps, railings): The West End, CC BY 2.0, 2015-03-29, https://commons.wikimedia.org/wiki/File:Washington_%26_Wells_station_2015.jpg
- refs/trusses-2025.jpg (cropped; trusses and color): AlphaBeta135, CC BY 4.0, 2025-08-03, https://commons.wikimedia.org/wiki/File:Wells_St_at_Washington-Wells_station_-_Chicago,_IL_-_August_2025.jpg
- Also used, in private/photos/ (sources.json has the pages): p2 Jacob G., CC BY-SA 2.0; p4 JeremyA, CC BY-SA 3.0; p5 David Wilson, CC BY 2.0.

Check: passed, 46,372 triangles, 23 materials.
