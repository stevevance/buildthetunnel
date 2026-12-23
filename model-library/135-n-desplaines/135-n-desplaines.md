# 135 N. Desplaines St

A 9-story, 50-home apartment building under construction at the south-east corner of Desplaines and Randolph Sts, West Loop, Chicago, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `135-n-desplaines.js` (`buildDesplaines135`).

## Which design

Axios Architects & Consultants' renderings (published March 2023) and site and floor plans (published April 2023). No later drawings were found; press reports up to June 2026 still use these pictures.

They match building permit 101044816 (issued 2026-01-13: 9 stories with a roof deck, 50 homes on floors 2 to 9, 14 of them efficiencies, one loading and three indoor parking spaces): seven homes on each of floors 2 to 8, two of them efficiencies, and one home on the 9th floor. That floor is set back on the roof, so the renderings show only eight stories. Nothing had to be adjusted.

Permit 101081242 (2026-05-27) revises the east elevation, and part of it on floors 1 and 2. Those drawings aren't public, so the change isn't in the model.

**Progress:** the first floor and both block cores were up by August 2026. Chicago YIMBY reported on 2026-08-11 that work may have slowed or stopped, without confirmation from the developer.

## Position

- Cook County's 2025 parcels 17-09-331-001 and -002. Lot 86.03 by 75.92 ft in print, 85.5 by 76.1 ft by the parcels. The building (84'-2" by 75'-4") is centered on it and turned 0.85 degrees, between the angles of the lot's Randolph St and Desplaines St lines.
- `refs/plan-vs-aerial-2025.jpg`: yellow, parcels; pink, this model's walls, curbs and planters; blue, OpenStreetMap (way 1471691115). The aerial shows the former parking lot. Its curbs and planters sit about 4 ft south and 3 to 4 ft east of the plan's, all by the same amount: an offset between the County's two layers, seen at 310 W Huron and 566 W Van Buren too. The model follows the parcels. OpenStreetMap, drawn from imagery, sits 2 to 4 ft south-east of the model.
- y = 0 is the ground floor, about 180.8 m NAVD88 (2022 LiDAR bare earth on the Desplaines St sidewalk, 180.73 to 180.83 m).

## Measured, scaled, assumed

- **Printed:** lot, building width and depth, floor and home counts.
- **Scaled from the plans, about 0.3 ft either way:** openings, piers, balconies, the notch over the one-story south-east corner, the 9th floor's outline, both decks, planters and pergola; street planters, trees, driveway, curbs, bike racks, canopies.
- **From the renderings:** heights, by solving two cameras against the plan. They give floors 11'-4" to 11'-9" apart and a parapet at 104.6 to 106.9 ft; used 11'-4" and 104.5 ft (31.9 m). No elevation was published, so allow 2 to 3 ft. Also stone surrounds, window bars, colors, wood header with "135", lamps.
- **Assumed:** the 9th floor's height (12 ft), dark metal cladding and lift overrun (top 35.1 m); brick on the south and east walls; curtains, deck furniture, roof units, lamp posts' exact shape, plant species.
- **Sides:** the renderings show the north and west sides. No source shows the south and east walls; their windows and balconies come from the floor plans.
- **Left out:** the abstract artwork in the ground-floor windows, the mailbox, the gas meters and exterior passage on the south lot line, and everything indoors.

Window bars and brick are painted, not modeled, so they don't shimmer from a distance.

## Sources

Renderings, drawings and photos are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Three renderings (Axios Architects & Consultants) | Chicago Cityscape document 2589; Chicago YIMBY, https://chicagoyimby.com/?p=91284 | 2023-03 | Facades, colors, heights |
| Site plan; plans of floors 1, 2, 3-8, and 9 with the roof (Axios) | Urbanize Chicago, https://chicago.urbanize.city/node/28051 | 2023-04 | Shape, sizes, site |
| Construction photos (Daniel Schell) | Chicago YIMBY, https://chicagoyimby.com/?p=89249, ?p=91284 and the update of 2026-08-11 | 2026-04 to 08 | Progress |
| Permits 101044816, 101081242 | City of Chicago | 2026 | Floors, homes, parking |
| Parcels | Cook County | 2025 | Position |
| `refs/plan-vs-aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`) | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

No Google imagery or Nearmap was used.
