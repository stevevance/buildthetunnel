# Clark/Lake station, CTA Loop elevated (100 W Lake St)

Built 2026-12-25 for Chicago Cityscape's Development Map: the elevated station as it stands today, exterior only, without the Blue Line subway.

- Rebuilt 1988 to 1992, from the summary of one web search (Wikipedia; it also quoted chicago-l.org's 1990). The pages were not opened. It gave nothing usable on entrances, elevators or links, so the links come from OpenStreetMap and LiDAR, and no elevator is drawn.

## Joining
| | Value |
|---|---|
| Top of rail | 6.62 m over Lake St, level, the same as State/Lake (LiDAR here reads 6.3 to 6.6 over the tracks) |
| Track centers | 1.9 m each side of the middle, as at State/Lake; gauge 1.505 m between rail centers |
| West end, middle of the tracks | x -83.0, z -4.68 |
| East end, middle of the tracks | x 58.0, z -5.80 |
| Direction | 0.46 degrees north of east: z falls 0.00796 m per metre east |

Local metres round CLARK_LAKE_STATION_CENTRE (-87.6312, 41.8857), x east, z south. Both ends are cut square to the line.
State/Lake's west end is at x 166.4, z -6.66 in this frame. This line carried on east passes through that point, with the same rail level and track centers. About 108 m of track between the two ends is drawn by neither model. State/Lake itself runs due east, so the lines meet at a 0.46 degree bend.

## Position: a known offset
OpenStreetMap lies about 1.4 m west and 1.1 m north of the 2022 LiDAR and the aerial. The model keeps OpenStreetMap's frame, as the basemap does.

## Measured, scaled, assumed
- **Measured (LiDAR):** platforms 7.6 m and their widths; roof 12.0, higher part 14.25, long skylights' crests 13.3, arched skylight across the higher part 15.6; links' roofs 10.4; small north canopy 4.35; stair covers.
- **Measured (plan):** roof, footbridge, stairs and street stairs from OpenStreetMap; platform ends, skylight lengths and panes from the aerial.
- **Scaled from photos:** fascias, beams, side screens and railings, lamps, footbridge girders, link windows, plate girders, columns.
- **Assumed:** bents about 15 m apart, columns 6.3 m from the middle, girder depths; footbridge floor 11.35 m; the glazed band under the higher roof; the south link's sides (copied from the photographed link); the small canopy's posts; benches, bins, shelters; wear.
- **Left out:** signs, lettering, advertising, trains, people, elevators and rooms under the roof.

## Replaces on the basemap
OpenStreetMap ways 1176352904 (station), 1177445348 (small north canopy), 1511766366 (south link's roof; the LiDAR shows only a 4.4 m wide link there, which is what is drawn). The links stop about 0.1 m short of 203 N LaSalle and the Thompson Center.

## Sources
- OpenStreetMap, ODbL. Cook County 2022 LiDAR (ISGS) and Cook County aerial.
- refs/roof-end-2006.jpg (cropped; also in stills/ref-1.png): JeremyA, CC BY-SA 2.5, 2006-07-16, https://commons.wikimedia.org/wiki/File:Clark_Lake_CTA_060716.jpg
- refs/skylights-2019.jpg (cropped): Jacob G., CC BY-SA 2.0, 2019-03-10, https://commons.wikimedia.org/wiki/File:Under_the_canopy_at_Clark-Lake.jpg
- refs/girders-2024.jpg (cropped): Nairn McWilliams, CC BY-SA 2.0, 2024-09-27, https://commons.wikimedia.org/wiki/File:Clark-Lake_intersection_in_Chicago,_September_2024_(54285583882).jpg
- Also used, in private/photos/ (sources.json has the pages): p1 The West End, CC BY 2.0; p5 JeremyA, CC BY-SA 3.0; p6 Tripp, CC BY 2.0; p7 David Wilson, CC BY 2.0.

Check: passed, 31,064 triangles, 25 materials.
