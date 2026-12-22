# Spoke, 738 and 728 N Morgan St

Two apartment towers on linked podiums between Chicago Ave, Carpenter, Morgan and Milwaukee, by FitzGerald Associates (permits 2016, opened 2018). Built on 2026-12-22 as it stands, for Chicago Cityscape's Development Map. The research is in `../chicago-blue-highrises/chicago-blue-highrises.md`.

- Tier M. `buildSpokeMorgan({ THREE, origin })`, `SPOKE_MORGAN_CENTRE`, `SPOKE_MORGAN_BBOX`, `spokeMorganSite(origin)`, `spokeMorganBuildingFootprints(origin)`.
- y = 0 is 180.58 m NAVD88, between the north tower's ground (180.56) and the south tower's (180.60).
- Hides OSM ways 477700749, 477700750, 1443435051 and **548603184**, the bridge, which OSM draws separately and the research hadn't listed. 727 N Milwaukee (477700748) stays a gray map building.

## Position

- OSM's outlines line up with the 2022 LiDAR's walls on the research's height plot, to about 0.5 m, read by eye.
- Chicago's street centerlines (`m_chicago_roads`): walls are 10.4-12.4 m from Morgan's, 11.6 m from Carpenter's, 11.5 m from Chicago's and about 12 m from Milwaukee's. Half of a 66 ft street is 10.06 m, so the walls stand 0.3-2.3 m behind the lot lines. Nothing was moved.
- Supporting check: drone cameras solved from these corners land about 5 m (drone 34, 66) and 12 m (drone 44) from the photos' own GPS points. The solver was nudged toward those points, so this isn't independent proof. Corners fit to within 9 pixels of 1,500 in drone 34 and 66, and 17 in drone 44.
- The building is turned 1.1 degrees from north.

## Measured

| What | Metres | From |
|---|---|---|
| Roofs | 42.0 north, 51.7 south, 47.2 step | LiDAR |
| Mechanical enclosures | 46.2 north; 57.2 falling to 54.9 south | LiDAR, photos |
| Decks; stair box | 14.2; 17 | LiDAR |
| Floors | about 2.95 each above the deck: 9 north (4 to 12), 12 south (4 to 15) | Drone 44 and 66 (`refs/spoke_levels.py`), about 0.3 m |
| Window sills beside the podium | 5.4 and 8.9 | Drone 66 |
| Teal bands | shop top 3.8, gap 5.8-6.2, joint 11.7, top 14.5 | Drone 44 |
| Corner pier | 17.4 | Drone 44, about 1 m |
| Window columns and glass bays on Carpenter, the north face of the south tower, the west face of the north tower | in the code | Same photos, about 0.5 m |
| Morgan and Chicago Ave faces, court faces, roof layouts, south deck | in the code | March 2026 aerials and the green roof plan, about 1 m |

## Photos against drawings

- The City's height table gives 152 ft and 188 ft (46.3 and 57.3 m). Those match the LiDAR's mechanical tops, not the main roofs.
- The drawings on file are plans, with no elevations of the towers. Rows and bays were counted in the photos: 15 stories south and 12 north, as the permits say.
- The green roof plan shows a planted court where the aerials show two long gray strips on the south deck. The model follows the aerials.

## Assumed

- Street level everywhere: shopfront divisions, doors, louvered garage doors, canopies, the wall behind the south podium's columns, the wall under 727 N Milwaukee's roofline.
- Brick below the glass on the Milwaukee wing: its window spacing. Photos show that face only at a slant.
- Window rows on the podium's Chicago Ave wall and the small high windows on Morgan: blurred in the aerials.
- Bridge: the ramp edge's slope, and four columns. Six columns along the drive (photos show at least four); their spacing.
- Which windows have blinds down: a seeded pattern, about as many as in the photos, not pane by pane.
- What the gray strips on the south deck are; drawn as low paved courts.
- Pool water (nearly empty in 2020, covered in 2026), loungers, tables, planters, shrubs, vents, roof units, bollards.
- Street trees: count and rough spacing after the landscape plan; size and shape invented. Sidewalk width.
- Aging: roof stains, faint streaks and patches in the brick.

Left off: the rooftop sign (its panel is a plain dark enclosure wall), the round sign, the supermarket sign, window posters.

## Sources

| File (in `../chicago-blue-highrises/`) | Source, license | Used for |
|---|---|---|
| private/photos/drone-24, 34, 44, 48, 62, 66 (and 8, 20, 28, 54 at a glance) | The user's drone photos, 2020-04-10; reference only | Floors, windows, bays, bands, decks, roofs, colors |
| private/nm-crop-spoke.jpg, nm-avenir-spoke-*.png | Nearmap, 2026-03-09, approved for this building; reference only | Morgan, Chicago Ave and court faces, roofs, south deck |
| private/spoke-pd-plans.pdf, pages 21-22 | Planned Development 1263, City Clerk O2025-0015282 | Site plan, green roof plan |
| refs/lidar2022-roof-heights-core.png, measurements.json | ISGS 2022 LiDAR | Walls, roof heights, ground |
| (queried) | OpenStreetMap contributors, ODbL; Chicago street centerlines | Outlines, position |

Nothing outside the approved list was used, and nothing private was copied into the model or `refs/`.
