# Inspire West Town, 670 N May St

An eight-story, V-shaped apartment building round a south-facing courtyard, by FitzGerald Associates (permits 2021). Built on 2026-12-22 as it stands, for Chicago Cityscape's Development Map. The research is in `../chicago-blue-highrises/chicago-blue-highrises.md`.

- Tier M. `buildInspireWestTown({ THREE, origin })`, `INSPIRE_WEST_TOWN_CENTRE`, `INSPIRE_WEST_TOWN_BBOX`, `inspireWestTownSite(origin)`, `inspireWestTownBuildingFootprints(origin)`.
- y = 0 is 180.74 m NAVD88.
- Hides OSM way 210307153, the only map building inside the site.

## Position

- OSM's outline against the 2022 LiDAR's walls: within about 0.5 m, read off the research's height plot. On the curve, OSM draws the low base; the tall walls stand up to about 2 m behind it.
- Street centerlines (`m_chicago_roads`): Ogden 14.1 m from the wall, Erie 12.9 m, May 7.1 and 8.5 m. Not half of a standard street, so these only confirm that the walls clear the streets.

## Measured

| What | Metres | From |
|---|---|---|
| Main roof / parapet | 28.0 / 28.7 | LiDAR 28-29 |
| Raised roof on the northeast wing | 29.8 | LiDAR 29-31 |
| Stair tower at the east tip; elevator tower at the inner corner | 31.8; 31.3 | LiDAR 32; 30-32 |
| East tip's lower roof and deck | 24.4 | LiDAR 24-25 |
| Courtyard deck and low base | 5.2 | LiDAR 5 |
| Stories above the base | seven at 3.2; six at the east tip | Counted on the 2026 aerials |

The courtyard's shape was read off the LiDAR plot, about 0.5-1 m. Aerial cameras (`refs/camera_fit.py`) were only approximated: Nearmap's views are cut from a wider picture, so some corners are off by 30 to 65 pixels in 965.

## Assumed

- Window sizes. Column counts follow the aerials, but which windows step sideways or join two stories is a pattern, not window by window. Ogden's dark groups are five regular modules; the real spacing varies a little.
- The whole ground floor, seen only from above: Ogden's shop windows, the lobby door, the garage door and canopy on Erie, the small windows in the brick.
- Balcony depth, rails and doors; the narrow windows in the dark strips.
- Deck furniture, umbrellas, planters and lawn follow the aerials loosely. The east roof deck's furniture and planters are invented.
- Dark roof units: clusters follow the aerials, sizes and exact places are invented. Small vents invented.
- Street planting and four small trees on Erie; planting at the east corner.
- Light aging: faint streaks and small tone changes in the panels.

## Sources

| File (in `../chicago-blue-highrises/`) | Source, license | Used for |
|---|---|---|
| private/nm-crop-nwtower-inspire.jpg, nm-nw-*.png | Nearmap, 2026-03-09, approved for this building; reference only | Every face, roofs, courtyard, colors |
| refs/lidar2022-roof-heights-west.png, measurements.json | ISGS 2022 LiDAR | Walls, courtyard, heights |
| (queried) | OpenStreetMap contributors, ODbL; Chicago street centerlines | Outline, sidewalks, position |

The 2020 drone photos show the site before the building. Nothing outside the approved list was used, and nothing private was copied into the model.
