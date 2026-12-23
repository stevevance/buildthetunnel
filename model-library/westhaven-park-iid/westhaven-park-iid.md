# Westhaven Park Station (Westhaven Park Phase IID)

The 12-story, 96-home apartment building at 145 N. Damen Ave., Chicago, the last phase of the Chicago Housing Authority's redevelopment of the Henry Horner Homes. For Chicago Cityscape's Development Map; not in a film. Module: `westhaven-park-iid.js` (`buildWesthavenParkStation`).

## Which design

As built, from photographs of 2024 to 2026. Finished in July 2025; the City's record of building permit 100939994 (2022-08-30) says "certificate of occupancy issued". The permit's 12 stories, 96 homes and 16 parking spaces match the building.

The architect's 2021 renderings and site plan differ from it: the yellow panels, the yellow canopy and the shape of the one-story base are new. The model follows the photographs; the site plan gives the lot, the trees and the planting.

## Position

- Outline: OpenStreetMap way 475761220, which fits Cook County's 2025 aerial within about 0.3 m. `refs/aerial-2025.jpg`: yellow, the County's parcel 17-07-416-041; blue, OpenStreetMap; pink, this model's `replaces` outline (simplified along the entrance).
- The site plan's distances from the lot lines agree with it: tower 6.2 ft from the Damen Ave line and 12.6 ft from the Lake St line.
- Walks are 6 cm above the street and the same color as the Damen Green Line station's. The station's model draws no walk east of Damen Ave, so nothing overlaps; its exit stair stands on this model's Lake St walk.

## Measured, scaled, assumed

- **Scaled from a photograph:** heights and the west and south openings, by a camera solved on 18 points of the plan (`refs/fit.mjs`, about 7 px or 0.7 ft off). Tower 125.3 ft, wing 47 ft, base 18.9 ft, floors 9.7 ft, canopy 24.9 ft. The east side and stair heads are 132.5 ft: two photographs give 131.5 to 134. The press gives 136 ft for the building.
- **Read off photographs by eye (about 1 ft):** the north side.
- **From a steep view:** the east side has nine window columns and dark margins. Which side of each window has the pale strip is assumed.
- **Not shown by any source:** the wing's north and east sides, and the ground floor on the north and east.
- **Assumed:** shades and lights behind the glass, sizes of the rooftop units (their places are from the aerial), terrace furniture, plant species, the garage's inside.
- **Left out:** the garage's clearance sign, lettering on shop windows, people, vehicles. The numbers 145 and 135 are drawn, as in the photographs.

The 2022 LiDAR was flown before construction, so it gives only the ground.

## Sources

| What | Where | Date | Used for |
|---|---|---|---|
| `refs/commons-westhaven-park-station-2024-08.jpg` | AlphaBeta135, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Westhaven_Park_Station_-_Chicago,_IL_-_August_2024.jpg | 2024-08-05 | West side: panels and dark margins |
| Two photographs of the finished building (private) | McShane Construction, https://mcshaneconstruction.com/westhaven-park-station-completed-chicago/ | 2025-07 | Heights, west and south sides, colors, grounds |
| A third, the front on Damen Ave (private) | Published by Urbanize Chicago with the builder's announcement, no credit given, https://chicago.urbanize.city/node/26619 | 2025-07 | Entrance, ground floor |
| Six photographs, the user's own photos (private) | | 2024-06 to 2026-06 | North and east sides, the taller east parapet |
| Site plan and four renderings (private) | Landon Bone Baker Architects, Chicago Cityscape document 1444 | 2021-03 | Lot, trees, planting |
| Permits 100939994 and 100939990 | City of Chicago | 2022 | Stories, homes, parking |
| `refs/aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`) | 2025 | Position, roof |
| Outline | OpenStreetMap contributors, ODbL | 2026-12 | Position |
| Bare earth | Illinois State Geological Survey, 2022 LiDAR | 2022 | Grade |

No Google imagery or Nearmap was used.
