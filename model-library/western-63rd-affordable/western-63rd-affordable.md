# 6301 S. Western Ave (2355 W. 63rd St)

A 5-story building with 44 affordable apartments over a shop, under construction at the south-east corner of Western Ave and 63rd St, Chicago Lawn, Chicago, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `western-63rd-affordable.js` (`buildWestern63rd`).

## Which design

K2 Studio's set published in October 2025, when the permit was issued: site plan, plans of floors 2 to 5, four elevations, three renderings. Coverage of the April 2026 groundbreaking still used these renderings; no later drawings were found.

It matches building permit 101067018 (issued 2025-10-07): 5 stories, 11 homes on each of four floors (44), one commercial space, 11 outdoor parking spaces. An earlier plan (September 2024) had two shops.

The three-story building that stood here since 1924 wasn't kept: its demolition permit, 101072276, was issued 2026-01-08, and a photo of the April 13, 2026 groundbreaking shows it gone. Completion is expected in spring 2027.

## Position

- Laid out from the north-west corner of the County's parcel 20-19-100-001, turned 1.14 degrees with its lot lines. The plan puts the walls on the Western Ave and 63rd St lot lines, 4 ft from the east one. The parcel measures 101.6 by 135.0 ft; the plan prints 100.96 by 135.19 ft.
- `refs/plan-vs-aerial-2025.jpg`: yellow, parcel; pink, this model's walls and curbs; blue, OpenStreetMap. The newest County aerial (2025) still shows the old building. Its roof and OpenStreetMap's outline (way 209675075) sit about 1 m (3 ft) east or south-east of the parcel, the usual difference between the County's two layers. The model follows the parcel.
- y = 0 is the new ground-floor slab, taken as 183.5 m NAVD88 (2022 LiDAR bare earth on the Western Ave sidewalk, 183.5 to 183.6 m).

## Measured, scaled, assumed

- **Printed on the drawings:** 134 ft 9 in by 97 ft; 55 ft 6 in deep along Western Ave; parapets 63 ft 1 in and 61 ft 7 in; roof deck 58 ft 9 in.
- **Scaled, about 0.4 ft either way:** columns, sidewalks, trees, planters, bus shelters, driveway (site plan); windows, openings, canopies, sunshades, 70 ft elevator overrun (elevations).
- **Where the drawings disagree:**
  - The elevations' widths and heights imply scales 4.5 percent apart. Widths are fitted to the printed length and heights to the printed levels. If the widths' scale is the right one, the building is about 2.8 ft (0.9 m) lower.
  - The 63rd St wing slants 5 degrees on the site and floor plans, about 10 degrees in the elevations and renderings. The model follows the plans, which show the permit's single shop.
  - The floor plans space some windows differently. The model follows the elevations, which agree with the renderings.
- **From the renderings:** colors, wood look, window surrounds, canopies, planting, the "6301" and "2355 W 63RD ST" signs.
- **Assumed:** roof units and vents, shades behind the glass, the refuse room's gates, grasses in one parking island.
- **Mural:** the elevations leave a tall panel on the south wall for one. Its design isn't legible in the rendering, so plain colored bands stand in for it; `mural: false` leaves the panel blank.
- **Sides:** the elevations show all four. The renderings show the west, north and south sides; the walls round the parking court are only glimpsed.
- **Left out:** the "LEASE SPACE" sign, existing street lights and traffic signals, and, with `parking: false`, the 11 spaces and their pavement.

Window bars and panel joints are painted, not modeled, so they don't shimmer from a distance.

## Sources

Renderings, drawings and photos are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Site plan, floor plans, elevations, renderings, by K2 Studio | Urbanize Chicago, https://chicago.urbanize.city/post/full-building-permit-issued-mixed-use-affordable-development-6301-s-western (private) | 2025-10 | Shape, sizes, facade, colors, site |
| Zoning narrative and plans, SO2024-0012471 (up to 67 ft, 11 spaces) | Chicago City Clerk (private) | passed 2025-02-19 | Check |
| Articles | Chicago YIMBY, 2024-09-28, 2025-02-21, 2025-10-09, 2026-04; Urbanize Chicago, 2024-09, 2026-04; Block Club Chicago, 2025-02-20; Brinshore Development, 2026-04-13; Southwest Regional Publishing, 2026-05-04 | 2024 to 2026 | Status, history |
| Groundbreaking photo, Toro Construction | Urbanize Chicago (private) | 2026-04 | Old building gone |
| Permits 101067018, 101072276 | City of Chicago | 2025, 2026 | Floors, homes, demolition |
| Parcel | Cook County | 2025 | Position |
| Aerial `refs/plan-vs-aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`) | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

Nothing in the model comes from Google imagery, Nearmap or news photographers' photos.
