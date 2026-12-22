# Advocate Center (Chicago Bulls training center): research

15 S Wood St, at the southeast corner of Madison St and Wood St. Researched and built 2026-12-22.
Dimensions are in `refs/measurements.json`.

## Facts

- **Building:** 60,850 sq ft practice facility plus a detached 4,350 sq ft storage building, permit 100494946 (November 8, 2013, $25 million). Ribbon-cutting September 12, 2014 (nba.com, read in a search summary only).
- **Architect:** 360 Architecture, whose name is on the 2013 drawings; the permit's architect is George Heinlein. Suppliers' pages credit HOK, and one adds NORR. HOK later absorbed 360 Architecture (from memory, not checked). **Builder:** James McHugh Construction.
- **The small building to the east is part of the project.** It is the permit's storage building, turned into offices in 2015 (permit 100571314, 1723 W Madison St). OpenStreetMap names Athletico Physical Therapy there.
- **The 1901 Project:** the 2025 subarea map shades the training center like the United Center, with hatched parcels south and east of it. We read that as kept, but no text found says so. The small building looks to be in the hatched part. The current model's ground stops at Wood St's west curb.
- **2026 permit 101081974** ($3 million) is for the weight room, locker room and a larger cardio floor. Its description names no exterior work.

## Approved details (user, 2026-12-22)

1. Sawtooth west wall: four tall metal boxes overhanging the sidewalk, each with a narrow full-height window facing north (`private/centria-2.jpg`, `private/centria-ap-a.png`).
2. Warm silver metal panels in long horizontal courses with thin dark joints (`private/centria-1.jpg`, `private/hydrotech-4.jpg`).
3. Rust-brown wood-composite band under the boxes, over a concrete base (`private/centria-ap-a.png`; the 2013 west elevation).
4. Madison St glass wall, milky low and clearer higher; the 2013 drawing has two glazed zones (`private/hydrotech-4.jpg`, `private/pd522-2013-p-149.png`).
5. Entrance at the south end of Wood St: a two-story glass wall in a dark metal frame, wood lining and a red ceiling inside (`private/centria-ap-c.png`).
6. White court roof, gently crowned, with two seams, stepping down to a white lower roof (`private/nm-bulls-north.png`, LiDAR).
7. Rooftop unit with ducts behind a dark corrugated screen, south of the court roof (`private/nm-bulls-east.png`, 2013 south elevation).
8. Green roof on the low east wing, with paved terrace, planting strips and pipe rail (`private/centria-1.jpg`, `private/hydrotech-2.jpg`).
9. Small east building: pale walls, green roof, rooftop unit, chiller yard to the south, service court between the buildings (`private/nm-bulls-north.png`, `private/pd522-2013-p-151.png`).
10. Sidewalks, planting beds and street trees on Madison St, Wood St and the south walk (`private/centria-ap-a.png`, LiDAR, `private/pd522-2013-p-145.png`).

## Assumed or weak

- Exact panel sizes, the south wall's window strips as built, the private entrance on the southeast, and the small building's walls: drawings or steep aerials only. The 2013 drawings are dated March 15; later revisions were approved that September.
- Colors: the best exterior photos are at dusk or from 2014. Light aging, plant species, terrace furniture.

## Notes on the model

`bulls-training-center.js`: about 24,800 triangles, 16 materials, all textures painted in code. y = 0 is 181.15 m NAVD88; the walks sit at 0.12.

- **Rooftop screen:** the approved list says dark. The March 2026 aerials show its outer faces light silver and only the inside dark, so it is drawn that way.
- **South block:** charcoal panels, as the entrance photos and the 2026 aerials show, not silver like the other sides.
- **Madison St glass:** two zones with metal between, x -39.8 to -8 and 7.6 to 14.3, plus the low wing's glass, x 15 to 25.8.
- **Chiller yard:** the aerials show it south of the measured outline (z -9.2 to -4), behind walls as high as the building.
- **Box tips** are at x -42.6: the LiDAR's -42.4, and OpenStreetMap's less its 1.1 m offset.
- **Parapets** are 0.35 to 0.45 m over the LiDAR's roofs, as in the 2013 drawings.
- **Entrance:** a room 5.2 m deep behind clear glass, closed on all sides: wood walls and ceiling, red soffit, red stair, desk.

**Assumed:** curbs at x -47.2 and z -35.3 (read off aerials); panel lengths of 3.66 m; tones and grime; doors on the east wing and small building, and its windows; the south wall's lower window strips (2013 drawing only); glass on the southeast entrance and patio walls (2013 drawing); the room behind the entrance beyond what the photos show; terrace furniture and closed umbrellas (seen in 2014, positions invented); roof vents, hatches and unit shapes; bed outlines and all planting; hedge and patio wall sizes; utility boxes, generator, dumpsters, picket fence line; bollards; trees by the small building and on the utility island.

**Left out:** signs, logos, lamp posts, parking lots, cars, people, rooftop cables.

## Sources

Open or ours, in `refs/`: `lidar_grid.py`, `lidar_edges.py`, `lidar-heights.png` (Illinois State Geological Survey, Cook County 2022 LiDAR; outlines © OpenStreetMap contributors, ODbL).

Private, not committed:

| File | Source | Credit |
|---|---|---|
| `centria-1.jpg`, `-2`, `-3` | https://www.centria.com/design_gallery/chicago-bulls-practice-facility/ | CENTRIA (panel maker); photographer not named |
| `centria-ap-a.png`, `-b`, `-c` | https://www.arch-products.com/exterior-panels-cladding/article/11014330/centria-team-effort-at-practice-facility | CENTRIA, in Architectural Products, April 2017 |
| `hydrotech-1.jpg` to `-4.jpg` | https://www.hydrotechusa.com/projects/advocate-center-chicago-bulls-training-facility | American Hydrotech (green roof maker) |
| `hydrotech-press.jpg` | https://www.hydrotechusa.com/press/hydrotech-vegetated-roof-new-chicago-bulls-practice-facility | American Hydrotech, October 2014 |
| `mchugh-01.jpg`, `mchugh-featured.jpg` | https://mchughconstruction.com/project/advocate-center/ | James McHugh Construction |
| `me-engineers-hok-0899.jpg` | https://me-engineers.com/our-projects/chicago-bulls-advocate-center/ | Michael Robinson Photography; interior only |
| `pd522-2013-p-143.png` to `-151.png` | City of Chicago PD 522 file, https://gisapps.chicago.gov/gisimages/zoning_pds/PD522.pdf | 360 Architecture, March 15, 2013 |
| `nm-bulls-*.png` | Nearmap, March 9, 2026 | For looking only |

The CENTRIA, Hydrotech and ME Engineers photos come from suppliers' and engineers' pages, which the source rules don't
list; the user approved them, and Nearmap, for looking only (2026-12-22). Nothing from them is copied into the model or `refs/`. A search of Wikimedia Commons turned up no photo that names this building.
