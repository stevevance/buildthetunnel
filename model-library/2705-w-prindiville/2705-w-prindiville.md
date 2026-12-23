# 2705 W. Prindiville St (2240 N. Milwaukee Ave)

A 7-story, 50-home apartment building with ground-floor shops, permitted in 2026 at the south corner of Milwaukee Ave and Prindiville St in Logan Square, Chicago, beside the Blue Line's elevated tracks. Modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `2705-w-prindiville.js` (`buildPrindiville2705`).

## Which design

Jonathan Splitt Architects' set of October 27, 2025 (site plan, three floor plans, four elevations), filed with zoning application 22920T1 (O2025-0020891) and adopted by the City Council on December 10, 2025. It's the newest published design. Colors come from the same architect's three renderings of August 27, 2025.

It matches building permit 101079047 (issued 2026-05-13): 7 stories, 50 homes (5 studios, 20 one-bedrooms, 25 two-bedrooms), shops, 11 indoor parking spaces. The set calls it a "new 7 story building". Articles say six stories: they count floors 1 to 6 and leave out the smaller 7th floor, an amenity room with a roof deck. Caissons have their own permit, 101079046 (2026-04-07).

Not used: a 40-home, 31-space proposal of 2014-15, a scheme of April 2025, and a 2017 rendering of a diner. All are different projects or earlier schemes for the lot.

**August renderings against October drawings.** The drawings win. So this model has brick, not stone, over the windows of the garage side; a window and a single door behind each balcony, not a wide door; one shorter window beside them; high windows over a planting bed at the garage end of Prindiville St, not a shopfront; and a recessed entrance.

## Position

- Laid out from the corner of the County's parcels 13-36-219-001 to -003 at Milwaukee and Prindiville, turned square with the Milwaukee Ave lot line. The site plan puts the walls 8 in and 3 5/8 in from that corner. The lot isn't square, so the Prindiville wall drifts to about 3 ft from its line at the garage end, as drawn.
- The parcels' Milwaukee Ave line is 119.6 ft; the owner's survey (January 2025) says 119.00 ft.
- `refs/plan-vs-aerial-2025.jpg`: yellow, parcels; pink, this model's walls and curbs; blue, OpenStreetMap. The newest County aerial (2025) shows the empty lot, and the plan's curbs and property lines fall on it to within about 2 ft. OpenStreetMap has no building on the lot.
- y = 0 is the first floor, 182.0 m NAVD88 (2022 LiDAR bare earth along Prindiville St, 181.9 to 182.1 m).

## Measured, scaled, assumed

- **Printed on the drawings:** 101 by 115 ft 4 in; the upper floors' step (24 by 70 ft); the light well; floors at 14 ft and every 11 ft 4 in above; 7th floor 71 ft 8 in; parapet 75 ft 8 in; 7th-floor ceiling 79 ft 10 in; the curbs.
- **Scaled, about 0.3 ft either way:** windows, piers, shopfronts, garage doors, balconies, penthouse (top 82.8 ft), elevator overrun (88.4 ft, 26.9 m), roof deck, terraces, street trees, transformer, planting bed.
- **Check of the heights:** cameras solved for two of the three renderings (`private/web/fit.py`) agree with this shape to within a few pixels.
- **From the renderings:** brick, stone and metal colors, dark stone base, windows on the light well's sides (the floor plan is unclear there), the screen between the terraces, umbrella and loungers.
- **Assumed:** how deep the bays sit behind the piers (9 in), condensers' number and places inside the areas the plan sets aside, vents, roof deck furniture, plants, paving joints, metal color of the 7th floor.
- **Sides:** the elevations show all four; the renderings show all but the 7th floor's walls.
- **Left out:** the elevated tracks, and the street lamp, signs and bus stop already on the sidewalk.

## Sources

Drawings and renderings belong to Jonathan Splitt Architects and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Narrative and plans, O2025-0020891 | Chicago City Clerk, https://occprodstoragev1.blob.core.usgovcloudapi.net/matterattachmentspublic/1d493a2c-df8c-4590-ab5d-9ea222fa211f.pdf | 2025-10-27 | Shape, sizes, facades, site |
| Three renderings, earlier drawings | Public project folder linked from Chicago Cityscape document 3567, https://drive.google.com/drive/folders/1iTFVDOoWUMQ9CweuQLbHS7VRoXrhesEt | 2025-08-27 | Colors |
| Plat of survey, Preferred Survey, Inc. | Same folder | 2025-01-17 | Lot size check |
| Article | Chicago YIMBY, https://chicagoyimby.com/2025/12/50-units-approved-by-city-council-in-logan-square.html | 2025-12-21 | Check |
| Permits 101079047, 101079046 | City of Chicago | 2026 | Floors, homes, parking |
| Parcels | Cook County | 2025 | Position |
| Aerial `refs/plan-vs-aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`, `refs/footprint.json`) | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

No Google imagery, Nearmap or news photographers' photos were used.
