# Avenir, 730 N Milwaukee Ave

A 23-story apartment tower by Antunovich Associates (permits 2018, opened 2020), joined to an older three-story brick building at Huron and Carpenter. Built on 2026-12-22 as it stands, for Chicago Cityscape's Development Map. The research is in `../chicago-blue-highrises/chicago-blue-highrises.md`.

- Tier M. `buildAvenir730({ THREE, origin })`, `AVENIR_730_CENTRE`, `AVENIR_730_BBOX`, `avenir730Site(origin)`, `avenir730BuildingFootprints(origin)`.
- y = 0 is 180.59 m NAVD88.
- Hides OSM ways 548876546, 210307023 and **210307059**. The third is the west half of the old brick building, which OSM draws separately; the research hadn't listed it.

## Position

- OSM's outline against the 2022 LiDAR's walls: within about 0.5 m on the east, north, west and Huron sides, read off the research's height plot.
- Chicago's street centerlines (`m_chicago_roads`): walls are 9.7-10.4 m from Carpenter's and 10.1 m from Huron's, half of a 66 ft street (10.06 m). Milwaukee's is 11.9 m away, about 1.8 m more than half; OSM's centerline there is 12.6 m away, so the wall wasn't moved.
- The building is turned 1 degree from north; OSM and the LiDAR agree.
- County parcel: the query returned no shape, so it wasn't compared.

## Measured

| What | Metres | From |
|---|---|---|
| Roof / glass screen top | 76.2 / 79.4 | Written on the drawing / scaled from it |
| Floors 11 to 23 | 35, then about 3.0 each; the top two 3.7 and 4.3 | Two 2020 drone photos solved together (`refs/camera_fit.py`, `refs/floor_levels.py`), about 0.5 m |
| Brick top, roof terrace | 35 | Same; the LiDAR has the terrace at 34-35 |
| Brick frame top | 37.9 | Same photos; about 1 m less certain |
| Podium roof / its parapet | 15.1 / 15.8 | LiDAR, photos |
| Old building | 13.9 | LiDAR 13.5-14 |
| Ground floor top | 11.5 | Between the drawing (11.1) and the March 2026 aerial (about 11.5-12) |

**The building differs from the City's drawings.** The drawings show six brick rows topping out at 29.9 m. The photos and the March 2026 aerial show seven rows, and the brick tops out near 35 m. The model follows the photos. Thirteen glass floors (11 to 23) stand above, not 14.

## Assumed

- Milwaukee: the brick's length (14 m), its five window columns, and the shopfront spacing. Photos show that face only at a slant.
- Ground floor: pier widths, shop glass divisions, awnings, wall lights, lobby canopy and doors. The louvers at the south end, the narrow bay and two wide shop windows on Carpenter are visible in the aerial, blurred.
- Garage door sizes, podium window spacing (counted, not measured), old-building basement windows.
- Which panes are light or dark: a seeded pattern that follows the photos' light strips, dark rooms and shaded floors, not pane by pane.
- Pool water (the pool was empty in April 2020 and dark in March 2026), seats, planters, turf edges, trellis details, small roof units, vents, walkway pads, bike racks.
- Street trees: positions near the landscape plan's 12; size and shape invented.
- Aging: faint brick patches on the new parts; stronger tone changes and water marks on the old building.
- The sidewalk's width.

## Sources

| File (in `../chicago-blue-highrises/`) | Source, license | Used for |
|---|---|---|
| private/photos/drone-24, 34, 62, 72, 92, 98, 116 | The user's drone photos, 2020-04-10; reference only | Floors, glass pattern, balconies, terraces, frame, roofs, colors |
| private/avenir-pd-plans.pdf, pages 11-15 | Planned Development 1396, City Clerk O2024-0008416, 2024 | Plans, elevations, roof plan, trees |
| private/nm-crop-avenir-*.jpg | Nearmap, 2026-03-09, approved for this building; reference only | Carpenter's window columns, roofs, seven brick rows |
| refs/commons-avenir-crop-2025-08.jpg | [Commons](https://commons.wikimedia.org/wiki/File:Milwaukee_Ave_at_Ohio_St_feeder_ramp_-_August_2025.jpg), AlphaBeta135, CC BY 4.0 | Daylight brick and glass colors |
| refs/lidar2022-roof-heights-core.png, measurements.json | ISGS 2022 LiDAR | Walls and roof heights |
| (queried) | OpenStreetMap contributors, ODbL; Chicago street centerlines | Outline, position |

Nothing outside the approved list was used, and nothing private was copied into the model.
