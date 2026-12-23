# 227 W. Chicago Ave

A 10-story, 56-home apartment building under construction at Chicago Ave and Franklin St, River North, Chicago, beside the Chicago Brown Line station, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `227-w-chicago.js` (`buildChicago227`). The 'L' structure and the station are not part of it.

## Which design

Jonathan Splitt Architects' set of March 27 and 28, 2025 (site plan, tenth-floor plan, four elevations), published in June 2025, with three renderings published in May and June 2025. No later drawings were found; press reports up to October 2026 still use these pictures. An older rendering of a nine-story office building (Hirsch MPG, 2019) is a different, dropped plan.

It matches building permit 101068348 (issued 2025-09-30: 10 stories, no basement, 56 homes, one shop, occupiable roof deck). Parking: the permit says 22 garage spaces; the press says 20 or 28. The garage is indoors, so nothing outside depends on it. Caissons: permit 101069318 (2025-09-15). Photos of October 2026 show the steel frame near its full height, with the setbacks, the west balconies and the south window openings where the drawings put them.

## Position

- Laid out from the north-west corner of the County's parcel 17-09-202-026, turned 1.08 degrees with its lot lines. The site plan sets the outer walls 1 ft inside the lot lines.
- The parcel's sides agree with the lengths printed on the site plan (112, 80.3, 15, 50, 127 and 130.3 ft) to within 0.7 ft (0.2 m).
- `refs/plan-vs-aerial-2025.jpg`: yellow, parcel; pink, this model's walls; blue, OpenStreetMap. The newest County aerial (2025) shows the empty lot inside its fence. OpenStreetMap still has the shop that was demolished in 2020.
- y = 0 is grade, 180.7 m NAVD88 (2022 LiDAR bare earth along Chicago Ave, 180.7 to 180.85 m).

## Measured, scaled, assumed

- **Printed:** every floor height, podium parapet 18 ft, main parapet 117 ft 4 in, upper roof 125 ft 8 in and its parapet 130 ft 2 in, north-east block and stair 135 ft 4 in (41.25 m).
- **Scaled from the drawings, about 0.3 ft either way:** plan outlines, piers, windows and their bars, balconies, shopfronts, garage doors, canopy, roof deck and trellises, curbs, transformer pad. Cameras solved for the three renderings agree with these sizes to within a few pixels.
- **From the renderings:** colors, planters with ivy over the shopfronts, terrace rail and umbrella, terrace trees, the brick stair head.
- **Assumed:** curtains and lights behind the glass, furniture, plant species, equipment on the upper roof, bollards' look, paving patterns.
- **Sides:** the elevations show all four. The renderings show the north, west and south; the east side, on the neighbor's lot line, comes from its elevation alone.
- **Where drawings and renderings differ:** the south-west block's south side is brick on the elevation and dark panels between brick piers in both renderings that show it; the model follows the renderings. The Franklin St balconies of the two brick blocks run the blocks' full width on the elevation and in the south-west rendering, but only part of it in the north-west rendering; they're drawn full width. The north elevation shows a small box above the roof over the inner stair, which the south elevation, the roof plan and the renderings don't; it's left out. The trellises are on the plan but not in the renderings; they're drawn.

Window bars and panel joints are painted, not modeled, so they don't shimmer from a distance.

## Sources

Renderings, drawings and photos are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Site plan, tenth-floor plan, four elevations, rendering from the north-west | Jonathan Splitt Architects, in Urbanize Chicago, https://chicago.urbanize.city/node/26251 | 2025-03-27/28, published 2025-06 | Shape, sizes, facade, site |
| Renderings from the south-west and the south | Jonathan Splitt Architects, in Chicago YIMBY, https://chicagoyimby.com/2025/05/residential-mid-rise-proposed-for-227-w-chicago-avenue-in-river-north.html; Chicago Cityscape document 3658 | 2025-05-22 | Colors, south side, terrace |
| Construction photos by Daniel Schell (looked at only) | Chicago YIMBY, https://chicagoyimby.com/2026/10/construction-update-227-west-chicago-avenue-in-river-north.html | 2026-10 | Check of the shape and progress |
| Articles on permits, financing and progress | Urbanize Chicago nodes 26188, 27052, 27280; Chicago YIMBY ?p=80542, ?p=83896 and 2026 updates | 2025-05 to 2026-06 | Check |
| Permits 101068348, 101069318 | City of Chicago | 2025 | Floors, homes |
| Parcel | Cook County | 2025 | Position |
| Aerial `refs/plan-vs-aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`) | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

No Google imagery or Nearmap was used.
