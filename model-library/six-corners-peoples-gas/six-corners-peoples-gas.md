# Six Corners Peoples Gas site (3955 N Kilpatrick Ave)

Two apartment buildings, a parking deck and four one-story retail buildings on the old Peoples Gas lot in Portage Park, Chicago, modeled as they will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `six-corners-peoples-gas.js` (`buildSixCornersPeoplesGas`).

## Which design

HKM Architects + Planners' drawings dated November 6, 2025 for XRPR Portage Park, LLC (Prairie Ridge Development). The City approved them on April 10, 2026 as a minor change and site plan review for Planned Development 1595 (the letter gives the drawings' date as November 5).

| | Approval, April 2026 | Permit applications, September 17, 2026 |
|---|---|---|
| Residential 1 | 4 stories, 213 homes | 3453605: 4 stories, 212 homes |
| Residential 2 | 2 and 3 stories, 40 homes | 3453625: 3 stories, 39 homes |
| Deck | 162 spaces | 162 spaces |
| Retail | 4 one-story buildings, 30,100 sq ft | none found |

- No building permit had been issued by December 23, 2026, so the status is "proposed".
- Not used: the 346-home design of 2023 and 2024 by Pappageorge Haymes for the earlier owner.

## Position

- Laid out from the north-west corner of Cook County parcel 13-22-102-001, along its Kilpatrick Ave line. The plan's lot lines agree with the County's within 3 ft. `refs/plan-on-aerial-2025.jpg` shows both on the 2025 aerial.
- The model replaces the one-story building at 3865 N Milwaukee Ave, whose wrecking permit application dates from October 2025.
- y = 0 is 186.3 m NAVD88 (2022 LiDAR bare earth: 185.7 to 186.6 m across the lot).

## Measured, scaled, assumed

- **Printed on the drawings:** undersides of the roofs, 18 ft for the shops, 34 ft for Residential 2, 49 ft for Residential 1.
- **Scaled (about 1 ft):** all plan outlines; heights, windows, balconies and panels of the sides the elevations show.
- **The elevations disagree with their own 49 ft label:** measured by the same scale that makes Residential 2 34 ft, Residential 1's roof is drawn at about 45 ft with parapets at 48 to 50 ft. The model follows the drawing.
- **Assumed, colors:** the public copy is black and white. Dark brown brick, gray siding, off-white panels and dark metal match its shades only.
- **Assumed, walls no elevation shows in full:** Residential 1's west side (partly visible in two elevations), its courtyard and the walls over the deck; Residential 2's east side and south end; the parking side of the shops.
- **Assumed, small things:** the deck's upper levels and ramp, roof units, stair heads, furniture, the shelters' form, fences' runs, tree sizes. Tree places follow the landscape plan, simplified.
- **The parking lot (2026-12-24, on the map because the user asked):** traced from the approved site plan to about 1 to 2 ft: curbs, islands, stalls, walks, crossings, the drop-off, the loading dock, the trash enclosure and bike racks. The plan's lines give 142 stalls in the shops' lot, though its note says 134 commercial spaces plus 6 for residents' guests; the model follows the lines.
- The retail parking and the 16 spaces by the deck are drawn by default; `parking: false` leaves them out. `trees: false` clears the view of the walls.

## Sources

The drawings belong to HKM Architects + Planners and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| PD 1595: approval letter, site plans, landscape plan, six elevations | City of Chicago, https://gisapps.chicago.gov/gisimages/zoning_pds/PD1595.pdf (private) | 2025-11-06, approved 2026-04-10 | Everything built |
| Permit applications 3453605, 3453625 | City of Chicago | 2026-09-17 | Floors, homes, deck spaces |
| Ordinance O2024-0007049 | Chicago City Clerk | 2024-09-18 | The earlier design, not used |
| Parcels 13-22-102-001, -002, -011, -012 | Cook County | 2025 | Position |
| Aerial | Cook County, CookOrtho2025 | 2025 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |
| Neighboring buildings | OpenStreetMap contributors, ODbL | 2026-12 | Check |

No Google imagery, Nearmap or news photographers' photos were used.
