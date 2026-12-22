# Northwest Tower, 1140 W Erie St

A 16-row concrete apartment slab of about 1970 beside the Kennedy Expressway. Built on 2026-12-22 as it stands, for Chicago Cityscape's Development Map. The research is in `../chicago-blue-highrises/chicago-blue-highrises.md`.

- Tier S. `buildNorthwestTowerErie({ THREE, origin, parking = false })`, `NORTHWEST_TOWER_ERIE_CENTRE`, `NORTHWEST_TOWER_ERIE_BBOX`, `northwestTowerErieSite(origin)`, `northwestTowerErieBuildingFootprints(origin)`.
- y = 0 is 180.87 m NAVD88.
- Hides OSM way 1286900332, the only map building inside the site. The raised parking deck to the south (way 1293287681) is outside the site and stays as the map draws it.

## Position

- OSM's outline against the 2022 LiDAR's walls: within about 0.5 m on all four sides, read off the research's height plot.
- Racine Avenue's centerline (`m_chicago_roads`) is 12.0 m from the west wall: half of a 66 ft street (10.06 m) plus the strip of planting that photos show there.
- Turned 1 degree from north; OSM and the LiDAR agree.

## Measured

| What | Value | From |
|---|---|---|
| Outline | 28.2 x 27.0 m | OSM, LiDAR |
| Roof, penthouse top | 42.6, 47.8 m | LiDAR |
| Penthouse | 9.7 x 15 m | LiDAR plot |
| Rows | 16; 2.60 m each above a 0.42 m base, under a 0.7 m roof edge | Counted; the research's 2.66 is the height divided by 16 |
| Fins | 15 a face, 1.84 and 1.75 m apart | Counted on the south, east and west; narrow glass corner bays take up the rest |
| Brown fins | the three in the middle of each face, with their floor edges | Drone photos |
| Brown rows | the bottom two | Drone photos |

The drone cameras were solved from the building's corners (`refs/camera_fit.py`) for the side-by-sides; corners land within about 5 to 20 pixels in 1500.

## Assumed

- The north face: seen only from above, so its red panels follow the pattern of the other faces.
- Which windows have red panels, light panes or shades: columns as photographed on the south and east, single windows seeded.
- Depth of the fins (0.56 m) and windows, width of the glass corners (about 1.1 m), door layout under the canopy, canopy size.
- Concrete streaks are invented in place; the roof's soot follows the 2026 aerials.
- Antennas, dishes and vent sizes; positions follow the aerials roughly.
- Play equipment is simplified; the ground shapes, tables, benches and boulders are placed by eye, 1-2 m. The evergreens are as in 2020.
- Lawn where the two parking lots are (`parking: true` draws the lots). Tree crowns; positions of the big ones follow the LiDAR.
- Left out: fences, transformer, trailer, the lot's cars.

## Sources

| File (in `../chicago-blue-highrises/`) | Source, license | Used for |
|---|---|---|
| private/photos/drone-86, 100, 112 | The user's drone photos, 2020-04-10; reference only | Rows, fins, colors, roof, entrance, play area |
| private/nm-nw-*.png, nm-crop-nwtower-inspire.jpg | Nearmap, 2026-03-09, approved for this building; reference only | All sides, roof stains, grounds |
| refs/lidar2022-roof-heights-west.png, measurements.json | ISGS 2022 LiDAR | Walls, heights, trees |
| (queried) | OpenStreetMap contributors, ODbL; Chicago street centerlines | Outline, walks, position |

Nothing outside the approved list was used, and nothing private was copied into the model.
