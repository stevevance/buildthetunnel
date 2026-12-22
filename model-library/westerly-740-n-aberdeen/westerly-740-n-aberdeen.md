# Westerly, 740 N Aberdeen St

An 11-story, L-shaped apartment building by FitzGerald Associates (permits 2019, finished about 2020-21), at Ogden and Aberdeen beside the Kennedy. Built on 2026-12-22 as it stands, for Chicago Cityscape's Development Map. The research is in `../chicago-blue-highrises/chicago-blue-highrises.md`.

- Tier M. `buildWesterly740({ THREE, origin })`, `WESTERLY_740_CENTRE`, `WESTERLY_740_BBOX`, `westerly740Site(origin)`, `westerly740BuildingFootprints(origin)`.
- y = 0 is 180.69 m NAVD88.
- Hides OSM way 791826141. No other OSM building is inside the site (Overpass, 55 m round the building, 2026-12-22).

## Position

The model follows the 2022 LiDAR's walls, not OpenStreetMap's outline.

- `refs/wall_fit.py` fits a line to each wall in the LiDAR; the walls scatter 0.13-0.3 m round their lines.
- **OSM's outline is off:** 2.4-2.8 m too far toward Aberdeen, about 1.5 m too far toward Ogden, about 2 m short at the south wall, and without the steps at the ends of the wings.
- Chicago's street centerlines (`m_chicago_roads`): the LiDAR's Aberdeen wall is 7.7 m from Aberdeen's centerline, half of a 50 ft street (7.62 m; that width is an inference, not looked up). OSM's outline would put it about 5 m away. Ogden's wall is about 17 m from Ogden's.
- Aberdeen's wall runs 41 degrees off east; Ogden's leans 8.9 degrees off square to it. The set-back middle of the Ogden side, the court walls and the wing ends are square to Aberdeen.

## Measured

| What | Metres | From |
|---|---|---|
| Main roofs / parapet | 35.8 / 36.7 | LiDAR / 2020 drone photo |
| Penthouse, glass tower, elevator box, screen | 39.6, 40.8, 41.2, about 41.9 | LiDAR |
| Terrace / mural wall top | 7.6 / 8.6 | LiDAR / estimated from photos |
| Link in the angle of the L, shade frames | 11.2, 10.3 | LiDAR |
| Floors 2 to 11 | 2.8, 6.35, 9.9, then about 3.05 each to 31.2 | Drone photo 116, read between ground and parapet; about 0.3 m |
| Bays, window rows | Aberdeen 12 bays; Ogden 5, and 4 in the set-back part; Ogden wing's end 4; court side of the Aberdeen wing 7 | Drone photos and aerials flattened with `refs/rectify.py` |
| Balconies | Three stacks of 8 | Photos, LiDAR |
| Street trees | 5 on Ogden, 4 of the 5 on Aberdeen | LiDAR |

## Assumed

- Street level: the shopfront's glass on Ogden, the entrance and canopy on Aberdeen, the lowest windows' sizes, the gate at the Ogden wing's end (an open drive-in there in 2020), the stone course.
- Five window bays on the court side of the Ogden wing, seen only at a slant; doors from the terrace; the link's glass.
- Aberdeen's 11th bay, hidden by a construction hoist in 2020 and only faint in the 2026 aerial.
- The tower's recessed balconies on Aberdeen: clear in 2020, not readable in 2026.
- The deck beside the tower: its depth, and the open frame over it. The mechanical units, vents and roof stains.
- Pool and spa size (from the aerial, about 1 m), loungers, tables, planting beds, shrubs.
- Glass tones and which rooms have shades down: a seeded pattern. The reflection is painted.
- Sidewalk widths, tree size and shape, the fifth tree on Aberdeen.
- Light aging: faint brick patches, water marks on the roofs and the mural wall.
- **The mural is invented:** arches, bands and leaves in similar colors. Nothing is copied from the artwork, and the rooftop sign is left out.

## Sources

| File (in `../chicago-blue-highrises/`) | Source, license | Used for |
|---|---|---|
| private/photos/drone-8, 36, 54, 92, 116 | The user's drone photos, 2020-04-10; reference only | Shape, bays, floors |
| private/nm-crop-westerly.jpg | Nearmap, 2026-03-09, approved for this building; reference only | Finished materials, roofs, terrace, balconies |
| refs/measurements.json | ISGS 2022 LiDAR; OpenStreetMap | Ground level |
| (queried) | ISGS IL_Cook_DSM_2022; OpenStreetMap contributors, ODbL; Chicago street centerlines | Walls, roofs, trees, position |

Nothing outside the approved list was used, and nothing private was copied into the model.

## Notes

- `refs/lidar_plan.py`, `wall_fit.py`, `rectify.py` and `camera_fit.py` need numpy, scipy, Pillow, matplotlib and pyproj. `camera_fit.py` also turns each photo to face the building, for `--ref`; its output belongs in `private/`.
- The building's turn is baked into the geometry. With a rotated root group the check measured the box 11 m too wide and warned about the bbox.
