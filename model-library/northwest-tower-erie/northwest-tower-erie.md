# Northwest Tower, 1140 W Erie St

A 16-row concrete apartment slab of about 1970 beside the Kennedy Expressway. Built on 2026-12-22 as it stands, for Chicago Cityscape's Development Map. The research is in `../chicago-blue-highrises/chicago-blue-highrises.md`.

- Tier M (S before the parking deck was added). `buildNorthwestTowerErie({ THREE, origin, parking = false })`, `NORTHWEST_TOWER_ERIE_CENTRE`, `NORTHWEST_TOWER_ERIE_BBOX`, `northwestTowerErieSite(origin)`, `northwestTowerErieBuildingFootprints(origin)`.
- y = 0 is 180.87 m NAVD88.
- Includes the raised parking deck to the south, on Racine and Ogden, added the same day. It's always drawn; `parking: true` adds only the two surface lots.
- Hides OSM ways 1286900332 (tower) and 1293287681 (deck), the only map buildings inside the site.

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

### Parking deck

| What | Metres above y = 0 | From |
|---|---|---|
| Outline | 18.4 x 54.4 m, west corner clipped | OSM; LiDAR edges within about 0.3 m on the northwest, north and Ogden sides. The south side is under a tree in the LiDAR, so it's OSM's |
| Surface | 1.75, level | LiDAR: 1.62-1.79 down the aisle |
| Parapet top | 2.65 | LiDAR: about 2.4-2.8 along the edges |
| Ground beside it | -0.1 at Racine and Ogden, about -0.5 in the lot | LiDAR. So the surface is about 1.85 m above the sidewalks and 2.2 m above the lot; the model's ground is level at 0 |
| Ramp | 5.7 m wide; from the ground at Racine to the deck in about 16 m | LiDAR; its curve also from the drone photos |

`refs/deck_lidar.py` has the measuring. The ISGS export service widens the box it's asked for to fit the picture's shape, so the script uses the real extent; without that, everything shifts by several metres.

The drone cameras were solved from the building's corners (`refs/camera_fit.py`) for the side-by-sides; corners land within about 5 to 20 pixels in 1500.

## Assumed

- The north face: seen only from above, so its red panels follow the pattern of the other faces.
- Which windows have red panels, light panes or shades: columns as photographed on the south and east, single windows seeded.
- Depth of the fins (0.56 m) and windows, width of the glass corners (about 1.1 m), door layout under the canopy, canopy size.
- Concrete streaks are invented in place; the roof's soot follows the 2026 aerials.
- Antennas, dishes and vent sizes; positions follow the aerials roughly.
- Play equipment is simplified; the ground shapes, tables, benches and boulders are placed by eye, 1-2 m. The evergreens are as in 2020.
- Lawn where the two parking lots are (`parking: true` draws the lots). Tree crowns; positions of the big ones follow the LiDAR.
- Deck: the south wall and clipped corner are drawn solid (no photo shows them clearly); the north side and the whole Ogden side are drawn open below. Column spacing (5.8 m), size of the openings, and a dark back 0.9 m in, which stands for the unseen lower level. Lamp posts: one on Ogden placed from a photo, the other three and all heights approximate. Drains, stains and scuffs are invented in place. The coating's color is between the bluer 2020 photos and the grayer 2026 aerial. Shrubs by the ramp, and the exact trunk of the big tree to the south.
- Left out by request: the deck's cars, stripes and stall numbers. Also the steps and railings between the tower and the deck.
- Left out: fences, transformer, trailer, the lot's cars.

## Sources

| File (in `../chicago-blue-highrises/`) | Source, license | Used for |
|---|---|---|
| private/photos/drone-86, 100, 112 | The user's drone photos, 2020-04-10; reference only | Rows, fins, colors, roof, entrance, play area |
| private/nm-nw-*.png, nm-crop-nwtower-inspire.jpg | Nearmap, 2026-03-09, approved for this building; reference only | All sides, roof stains, grounds |
| refs/lidar2022-roof-heights-west.png, measurements.json | ISGS 2022 LiDAR | Walls, heights, trees |
| (fetched) | ISGS `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` | Parking deck and ramp |
| (queried) | OpenStreetMap contributors, ODbL; Chicago street centerlines | Outlines, walks, position |

Nothing outside the approved list was used, and nothing private was copied into the model.
