# LeClaire Courts, first phase

Two 6-story apartment buildings (110 and 73 homes) under construction on the west side of Cicero Ave between 44th and 45th Sts, Garfield Ridge, Chicago, modeled as they will look when finished. The Chicago Housing Authority's redevelopment with The Habitat Company and Cabrera Capital Partners. For Chicago Cityscape's Development Map; not in a film. Module: `leclaire-courts.js` (`buildLeclaireCourts`).

## Which design

Solomon Cordwell Buenz (SCB). Plans: the presentation to the Chicago Plan Commission of December 21, 2023 (site plan, floor plans of both buildings, area table). Looks: SCB's three newer renderings, published in August 2024 and still used by the press in October 2026. They change the 2023 look: a cream top floor and tan bands on the north building; red brick, metal bay windows and a dark top floor on the south one. No drawings newer than the permits were found.

It matches the building permits:

| | 4809 W 44th St (north) | 4442 S Cicero Ave (south) |
|---|---|---|
| Permit | 101061913, 2025-10-16 | 101061910, 2025-10-22 |
| Stories, plan and permit | 6 | 6 |
| Homes, plan and permit | 110 | 73 |
| Parking, plan and permit | 134 spaces (both buildings share them) | none of its own |

Bike spaces: the plan has 40 and 30, the permits 40 each.

Under construction: ground was broken in fall 2026, and a photo of October 2026 shows a crane and a drill rig on the site. Completion is expected in 2028.

## Position

- Laid out from the Cicero Ave line of the County's 2025 parcel 19-04-415-041, turned 1.05 degrees with it. The plan's lot (250.4 by 599.5 ft) plus a 66 ft street equals the parcel (316.6 by 599.5 ft).
- `refs/plan-vs-aerial-2025.jpg`: yellow, the parcel; pink, this model's buildings, curbs and new street; blue, OpenStreetMap. The plan's curbs on Cicero Ave, 44th and 45th Sts fall on the aerial's curbs, within about 3 ft. The aerial still shows the empty lot.
- La Crosse Ave is the plan's new street, just east of today's, which still curves into 44th Place.
- y = 0 is the street, 181.4 m NAVD88 (2022 LiDAR bare earth along the Cicero Ave sidewalk, 181.3 to 181.5 m).

## Measured, scaled, assumed

- **Printed:** both buildings' height, 67 ft 6 in; the south building's 225 ft 2 in by 62 ft and its top floor's 198 ft 4 in by 57 ft; the lot.
- **Scaled from the plans, about 0.5 ft either way:** outlines, setbacks, walks, seat walls, fences, planting beds, trees.
- **Scaled from the renderings:** floor heights (ground floor 16 ft, then 10.3 ft each), parapets, the north building's windows on 44th St and Cicero Ave near the corner. Cameras solved for two renderings agree with the model to about 6 and 8 pixels in pictures 3,200 and 3,150 pixels wide.
- **By eye from the aerial rendering:** the south building's window columns, metal bay windows and dark recesses, and the north building's southern windows.
- **Changed from the plan to fit the 2024 renderings:** the north building's corner block is 34 ft wide on 44th St, not 45; the south building has a second dark recess and a brick corner at 45th St; its top floor sits about 5 ft farther north.
- **Assumed:** every wall facing the parking side (no picture shows them; same parts, evenly spaced), the north building's west end apart from its outline, roof units, elevator housings' heights, doors, play equipment, lamp posts, benches, plant species, shades and lights behind the glass.
- **Murals:** the renderings show one on each building. Drawn as plain bands of tone, because the artwork isn't settled and isn't ours to copy; `mural: false` leaves the walls bare.
- **Left out:** the two parking lots and their drives (plain ground), the placeholder signs, later phases, the school, the medical building.

Window bars, brick and siding are painted, not modeled, so they don't shimmer from a distance.

## Sources

Renderings and drawings belong to SCB and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Site plan, floor plans, area table, renderings | Chicago Cityscape document 3005, from the Chicago Plan Commission's December 2023 materials | 2023-12-21 | Shape, sizes, site |
| North building's floor plans | Chicago YIMBY, https://chicagoyimby.com/?p=93599 | 2023-12 | North building's setbacks |
| Three renderings: corner of 44th and Cicero, plaza, aerial | Urbanize Chicago, https://chicago.urbanize.city/node/23501 | 2024-08 | Looks, windows, heights |
| Articles on the financing and groundbreaking | https://rejournals.com/?p=189491, https://rebusinessonline.com/?p=472118 | 2026 | Status |
| Construction photo | Chicago Cityscape document 4193 | 2026-10-25 | Status |
| Permits 101061913 and 101061910 | City of Chicago | 2025-10 | Floors, homes, parking |
| Parcel 19-04-415-041 | Cook County | 2025 | Position |
| Aerial `refs/plan-vs-aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`) | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

No Google imagery, Nearmap or news photographers' photos were used.
