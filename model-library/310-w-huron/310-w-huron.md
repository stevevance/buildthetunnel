# 310 W. Huron St

A 9-story, 149-home apartment building under construction at Huron and Franklin Sts, River North, Chicago, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `310-w-huron.js` (`buildHuron310`).

## Which design

Pappageorge Haymes Partners' set of June 30, 2025 (site plan, floor plans, four elevations, seven renderings), published in August 2025. No later drawings were found; press reports up to April 2026 still use these pictures.

It matches building permit 101075524 (issued 2025-12-16: 9 stories, 101 standard homes and 48 efficiencies, two commercial spaces). The set calls the building "8 stories of residential + rooftop amenity", so some listings say 8 stories; its own plan names the amenity level "9th floor". Homes: 48 efficiencies, 78 one-bedrooms, 12 two-bedrooms and 11 duplexes, 149. Parking: 21 spaces behind the building; this permit's description gives no number. The zoning board granted the ground-floor homes, the parking reduction and the rear setback (cases 381-25-S, 382-25-Z and 383-25-Z).

Earlier permits: caissons 101070670 (2025-11-03), foundation and core to the 7th-floor ceiling 101071274 (2025-11-21). A 24-story tower proposed here in 2015 is a different design.

## Position

- Laid out from the south-east corner of the County's parcels 17-09-208-005 to -015, turned 1.0 degree with the lot's Huron St line. The plans put the south and east walls on the lot lines.
- Check of the plan's scale: the lot it shows is 27,143 sq ft in print. The parcels less the neighboring lot printed on the plan (64.5 by 80 ft, with a 4.5 by 35.5 ft notch) come to within 1 percent of that.
- `refs/plan-vs-aerial-2025.jpg`: yellow, parcels; pink, this model's walls and curbs; blue, OpenStreetMap. The newest County aerial (2025) still shows the parking lot. Its pavement and curbs sit about 1 to 1.5 m (3 to 5 ft) south of the parcels, a difference between the County's two layers that was seen at 566 W Van Buren too. The model follows the parcels.
- OpenStreetMap's outline (way 240073322, marked as construction) has the same east wall. Its south wall is about 1.3 m farther south, its north wall 1.5 m farther north and its west wall 4.5 m farther west than the plans allow.
- y = 0 is Level 1, 180.7 m NAVD88 (2022 LiDAR bare earth on Huron St, 180.7 to 180.8 m).

## Measured, scaled, assumed

- **Measured or printed:** lot, position, the left-out neighboring lot.
- **Scaled from the drawings, about 0.3 ft either way:** 230 by 76 ft; floors (typical 11 ft 2 in); main parapet 95.6 ft, 9th floor's parapet 106.7 ft, elevator overrun 110.6 ft (33.7 m); every window and sash (`refs/facade.py`, `refs/facade.json`), piers, porches, shopfronts, balconies, the 9th floor, the deck's layout, street trees, pocket park. The elevations' height figures are too small to read in the published copy. Cameras solved for the renderings agree with these heights.
- **From the renderings:** colors, rib pattern, wood ceilings, steel beam, planters and screens, "310" sign, lamp posts, park fence.
- **Assumed:** shades and lights behind the glass, roof vents, plant species, bench and boulder shapes, exact place of the lamp posts.
- **Sides:** the elevations show all four. The renderings show the south, east, north and west sides, the north one at a steep angle.
- **Alley mural:** the drawings show chevrons and call them "exact artwork to be determined". Drawn as a stand-in; `mural: false` leaves plain brick.
- **Left out:** the renderings' "L+L Cafe" sign (no tenant is known), the neighboring lot, and, with `parking: false`, the 21 spaces.

Window bars and siding ribs are painted, not modeled, so they don't shimmer from a distance.

## Sources

Renderings and drawings belong to Pappageorge Haymes Partners and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Site plan, plans of floors 1, 2, 3-8 and 9, four elevations, seven renderings | Chicago Cityscape document 3651; Urbanize Chicago, https://chicago.urbanize.city/node/26676 (private) | 2025-06-30 | Shape, sizes, facade, colors, site |
| Project page (149 homes, 9 stories, 21 spaces) | https://www.pappageorgehaymes.com/?p=17422 | read 2026-12 | Check |
| Articles on the plan, permit and loan | Urbanize Chicago nodes 27737, 27899, 28434; Chicago YIMBY, https://chicagoyimby.com/?p=81636 and ?p=89241 | 2025-08 to 2026-04 | Check |
| Permits 101075524, 101071274, 101070670 | City of Chicago | 2025 | Floors, homes |
| Parcels | Cook County | 2025 | Position |
| Aerial `refs/plan-vs-aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`) | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

No Google imagery, Nearmap or news photographers' photos were used.
