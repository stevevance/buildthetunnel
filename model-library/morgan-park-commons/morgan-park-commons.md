# Morgan Park Commons

The redevelopment of the 13-acre former Jewel-Osco site at the north-west corner of 115th and Halsted Sts, Morgan Park, Chicago. For Chicago Cityscape's Development Map; not in a film. Module: `morgan-park-commons.js` (`buildMorganParkCommons`).

## Status and design

**Proposed**, as of December 23, 2026. The groundbreaking for phase 1 is announced for January 14, 2027. A permit to wreck the 1-story store at 800 W 115th St (101086535) was issued on November 3, 2026; whether the work has begun wasn't confirmed. No building permit has been issued, so there's none to match.

The design is Planned Development 131 as approved: Plan Commission November 20, 2025, City Council December 10, 2025 (SO2024-0009537). The City's land sale to Far South CDC (O2026-0029008, October 14, 2026) repeats the same site plan. Developers: Far South CDC and DL3 Realty, with POAH on phase 1. Architect: Lamar Johnson Collaborative.

## What's real and what's a placeholder

- **Phase 1, full detail:** buildings A.1 (north) and A.2 (south), 4 stories and 35 homes each; W 114th St, W 114th Pl and S Peoria St; the plazas; the stormwater basin (B.1) and the open space (B.2). Some reports say "five stories": the drawings show four floors and mark the roof "Level 05".
- **Later phases, plain blocks in one light color:** 12 blocks on lots D and E for up to 174 homes, and the performing arts and culinary center on lot C. The ordinance requires a separate site plan approval for them, so they may change. `laterPhases: false` removes them and leaves lawn, which is what the plan shows until they're built.

## Position

- Laid out from the south-east corner of the County's parcels 25-20-226-018 and -020 (13.1 acres), along their Halsted St and 115th St lines. The lots and 66 ft streets are the ordinance's printed dimensions; they add up to the parcels' north and west lines within 2 ft.
- `refs/plan-vs-aerial-2025.jpg`: yellow, parcels; pink, this model's buildings and streets, on the County's 2025 aerial. The sidewalk meets the existing curb on Halsted St. The old store, still standing in 2025, is hidden by the model's `replaces`.
- y = 0 is the street, 188.1 m NAVD88 (2022 LiDAR bare earth, 617.2 ft at Halsted St, 616.7 ft in the north-west).

## Measured, scaled, assumed

- **Printed:** lots, streets; buildings 192 ft long and 66 ft deep; floors 15 ft, then 10 ft 8 in; brick corner 27 ft 8 in; 51 ft 8 in to the top; street trees 25 ft apart.
- **Scaled, about 0.5 ft either way:** windows and their slanted reveals, piers, shopfronts, canopies, brick blocks, stair towers, on all four sides of both buildings (`refs/facade.py`, `refs/facade.json`). The scanned elevations are 5 percent small; the printed dimensions set the scale.
- **Scaled, 1 to 5 ft:** planting beds, pergola, bus shelter, trees, basin outline, walks. The three parts of the phase 1 plans disagree by up to 3 ft on the gap between the buildings.
- **Roughly, 5 to 15 ft or more:** the later blocks. `refs/blocks.py` solves the architect's massing view, which fits today's plan only loosely (phase 1's north building is off in it), and the results were squared up to the lots.
- **From the renderings:** colors, corrugated metal, roofs, paving.
- **Assumed:** later blocks 36 ft high and the arts center 30 ft (the limit is 60 ft); small roof units; plant species; building A.1's colors, taken as A.2's; the basin is drawn as a shallow dip because no depth was found and the map can't show ground below the street.
- **Murals:** the renderings show placeholder art on the stair towers. The model has simple shapes in the same colors; `mural: false` leaves plain panels.
- **Left out:** the lettering over the lobby doors and the gateway walls' signs (no legible source), people, cars, and any posts under the overhang. With `parking: false`, the parking lots with their fence and island.

## Options

`parking` (true), `laterPhases` (true), `mural` (true).

## Sources

Drawings and renderings belong to Lamar Johnson Collaborative and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Final statements and plans, 26 pages: subarea map, two subarea plans, elevations | City Clerk, SO2024-0009537 | 2025-11-20 | Lots, buildings, windows, planting |
| Plan Commission deck pages: site plan, floor plans, two street renderings, massing views | Chicago Cityscape document 3715; Urbanize Chicago, https://chicago.urbanize.city/node/29068 and /27884 | 2025-11-20 | Colors, open space, later blocks |
| Site plan and project phases (exhibit C) | City Clerk, O2026-0029008 | 2026-10-14 | Phases, streets |
| Groundbreaking date, streets, basin | Block Club Chicago (read for facts only) | 2026-12-22 | Status |
| Wrecking permit 101086535 | City of Chicago | 2026-11-03 | Status |
| Parcels | Cook County | 2025 | Position |
| Aerial `refs/plan-vs-aerial-2025.jpg` | Cook County, CookOrtho2025 (`refs/ortho.py`) | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | The old store's outline, the trail |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

No Google imagery, Nearmap or news photographers' photos were used.
