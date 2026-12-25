# Adams/Wabash station, CTA Loop elevated (Wabash Ave at Adams St)

Built 2026-12-25 for Chicago Cityscape's Development Map: the station as it stands today, exterior only.

- In service November 8, 1896; both original station houses were gone by 1971. From the summary of one web search (it named chicago-l.org and Wikipedia); the pages were not opened.
- No elevators drawn: neither OpenStreetMap, the 2022 LiDAR nor the aerial shows any. The search didn't settle it.

## Joining the next stretch

| | Value |
|---|---|
| Top of rail | 7.15 m over Wabash Ave, level throughout (same as Quincy) |
| Track centers | 1.8 m each side of the middle; gauge 1.505 m between rail centers (same as Quincy) |
| North end, middle of the tracks | x -12.66, z -74.59 |
| South end, middle of the tracks | x -9.89, z 70.39 |
| Direction | 1.09 degrees off north: x grows 0.0191 m per metre south |

Local metres round ADAMS_WABASH_STATION_CENTRE (-87.6260, 41.8795), x east, z south. Both ends are cut square to the line.

## Position: a known offset

OpenStreetMap lies about 2.1 m west and 0.6 m north of the 2022 LiDAR and the aerial here (estimated from the landings, bridges and stairs). The model was measured on the LiDAR, then moved into OpenStreetMap's frame, as Quincy is.

## Measured, scaled, assumed

- **Measured (LiDAR and aerial):** platforms 8.2 m, flat canopies 10.7 to 11.25, ridged canopies 12.35, bridge roofs 15.25, landing roofs 7.6; ends and widths of platforms, canopies, skylights, bridges and stairs. Track deck reads 7.0 to 7.2.
- **Scaled from photos (2003 to 2011):** posts, bands of color, brackets, lattice railings, bridge girders and parapets. The canopy, skylight and bridge layout in them agrees with the newer aerial.
- **Assumed:** bents' places, columns 6.3 m from the middle, track centers, bridge floors (12.3 m), bench and light places, stair covers' sides, wear, the color of the steel under the tracks.
- **Least certain:** the mezzanine under the tracks. OpenStreetMap maps its passages, but no photo shows it; its floor (4.45 m), walls and windows are invented.
- **Left out:** signs, lettering, trains, interiors. Stairs from the mezzanine to the platforms are drawn as dark openings.

## Replaces on the basemap

OpenStreetMap relation 15910908 (canopies and bridges). Its outline wasn't in the site data, so the footprints function returns this model's own outline of them, in four rings.

## Sources

- OpenStreetMap, ODbL, read 2026-12-25. Cook County 2022 LiDAR (ISGS) and aerial (Cook County).
- refs/bridge-and-canopy-2006.jpg (cropped): Aude, CC BY-SA 2.5, 2006-03, https://commons.wikimedia.org/wiki/File:Adams_wabash_station.jpg
- refs/platform-railing-2011.jpg (cropped): David Wilson, CC BY 2.0, 2011-04-22, https://commons.wikimedia.org/wiki/File:20110422_06_CTA_Loop_L_@_Adams_%26_Wabash_(5970152246).jpg
- Also used, in private/photos/ (sources.json has the pages): p3 Graham Garfield, CC BY-SA 2.0, 2003; p4 David Wilson, CC BY 2.0, 2005.

Check: passed, 48,220 triangles, 26 materials; two small flicker warnings (0.06 square metres or less).
