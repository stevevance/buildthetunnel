# C.A.R.E. Manor

A 3-story, U-shaped walk-up of 44 affordable homes under construction at 4531 W. Washington Blvd, West Garfield Park, Chicago, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `care-manor.js` (`buildCareManor`).

## Which design

- **Shape:** Triad Consortium's drawings adopted with the site's zoning (O2024-0014047, passed 2025-01-15): site plan, floor plans, roof plan, four elevations, sections. The sheets themselves carry older dates.
- **Colors and site:** Triad Consortium's renderings published in June 2026, the newest found.
- **Permit 101045789** (issued 2025-11-13): 3 stories and 44 homes, the same as the drawings. Parking differs: the permit's description says 23 spaces, the drawings and the permit's zoning note say 21. One building; no permits for others were found.
- A 4-story, 43-home version (O2020-4800, 2020) and the "four stories" in 2023 press reports are earlier designs.

## Position

- Laid out from the north-west corner of the County's parcels 16-10-330-002 to -008 (225 by 175 ft), turned 0.88 degree with the lot's Washington Blvd line. The yards printed in the ordinance (5, 3, 14.7 and 7.1 ft) fix the building on the lot.
- OpenStreetMap: the middles of the model's sidewalks are within about 0.5 m of the mapped sidewalks on Washington Blvd and Kenton Ave.
- **Not checked against an aerial.** The County's imagery server had a certificate that didn't match its name on 2026-12-23, and USGS NAIP timed out.
- y = 0 is the Washington Blvd sidewalk, 184.8 m NAVD88 (2022 LiDAR bare earth).

## Measured, scaled, assumed

- **Printed:** lot, yards, 19,146 sq ft a floor.
- **Scaled, about 0.5 ft either way:** walls, windows, doors, panel bays, stairs, balconies; floors 10 ft apart, roof 31.4 ft, parapet 33 ft, stair bays 34.6 ft. The ordinance's 30 ft 6 in is the height as zoning measures it. Walks, yards and trees are from the site plan.
- **From the renderings:** colors, the white bays, canopies, railings, fences, trash enclosures, lamps, play area.
- **Assumed:** curtains, roof fans' and hatches' places, the play equipment's exact shape, plant species and shrubs.
- **Sides:** elevations show all four street and alley sides and the court's north side. No elevation shows the court side of the two wings: those windows and stairs come from the plans and two renderings. No rendering shows the east side.
- **Differences between sources:** the middle Washington Blvd stair bay is brick in the elevation and white in the renderings; the model follows the renderings. The wood fences on the alley and the east side come from the site plan.
- **Left out on the map:** with `parking: false`, the 21 spaces.

Window bars are painted, not modeled, so they don't shimmer from a distance.

## Sources

Renderings and drawings belong to Triad Consortium and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Narrative and plans, O2024-0014047 | Chicago City Clerk | 2025-01-15 | Shape, sizes, facades |
| Site plan in color | https://chicagoyimby.com/2025/11/c-a-r-e-manor-lands-permit-to-build-44-units-in-west-garfield-park.html | 2024-09 | Site |
| Three exterior renderings | https://chicagoyimby.com/2026/06/groundbreaking-held-for-affordable-development-in-west-garfield-park.html | 2026-06 | Colors, court |
| Article | https://chicago.urbanize.city/post/cdc-approves-10-million-tif-4531-w-washington | 2023-11-20 | Check |
| Permit 101045789 | City of Chicago | 2025-11-13 | Floors, homes |
| Parcels | Cook County | 2025 | Position |
| Streets and sidewalks | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

No Google imagery, Nearmap or news photographers' photos were used.
