# Casa Nayarit (phase 1)

900 W 18th St, Pilsen, Chicago. Proposed, not approved. Researched and built 2026-12-22.
The module is `casa-nayarit.js`; dimensions are in `refs/measurements.json`. The zoning application is the source to model from, not the April renderings.

## Status

- **Confirmed (City Council record):** O2026-0029362, app no. 23182, by The Resurrection Project (TRP). Introduced and referred
  to committee 2026-10-14. It asks for M1-2 to B3-3, then a residential-business planned development. The record on 2026-12-22 shows no hearing,
  no Plan Commission approval and no passage. The planned development has no number.
- **Confirmed:** the ordinance text says TRP has *applied* for low-income housing tax credits or other City assistance.
  No award was found.
- **Confirmed:** no new-construction permit in our `permits` table within 250 m since 2020. Pending applications weren't checked.
- **From TRP (2026-04-01):** TRP will develop 76 affordable apartments and an early childhood center with Chicago Commons.
- **Reported (Chicago YIMBY, April 2026):** $48 million, start in 2027, finish toward the end of 2029, roof deck for residents.
- **Framework plan:** Plan Commission, May 2023 (stated in our ordinance record and by YIMBY). It isn't zoning approval.

| Item | Value | Source |
|---|---|---|
| Floors, height | 7; roof 73 ft, mural blocks 80 ft | elevations |
| Height limit requested | 100 ft | bulk table |
| Homes, parking, bikes, loading | 76; 18; 76; 2 | bulk table |
| Building area | 103,500 sq ft | subarea map |
| Lot (Subarea A) | 41,398 sq ft | subarea map |
| Architect | Canopy / Architecture + Design | application |

A TRP one-pager, seen only as a search summary (its link now returns 404), adds to 77 homes. The filing's 76 governs.

## Which drawings are current

Newest: "O2026-0029362 Statements and Plans.pdf", scanned 2026-10-09. The sheets carry no date.
TRP's images are older (its page is dated 2026-04-01) and out of date in three ways:

- **Colors:** bright turquoise, purple, lime and red became softer teal, pale blue, orange, coral, pink, mint and sage, in new blocks.
- **Murals:** geometric panels became a flower (west block) and a monkey (east block). All are labeled "mural with local artist contribution",
  so they are likely placeholders.
- **Yard:** redrawn as separate child care and resident playgrounds.

The massing is broadly the same. The aerial and the corner rendering have no date of their own.

## Site

- Today: open ground, no structure in the 2022 LiDAR and no building in OpenStreetMap. The current surface wasn't checked in an aerial.
- Ground: 180.3 m NAVD88 by 18th St, 179.9 m mid-lot (ISGS 2022 LiDAR).
- Phase 1 is Subarea A. Subareas B-J (phases 2-10) would add up to 417 more homes (493 maximum in all; YIMBY reported 432 planned), a roughly
  15,000 sq ft open space north of phase 1 (Subarea C), alleys and a 66 ft wide Peoria St. None are modeled.
- Position, settled: the lot's southwest corner is county parcel 1720404028's, and its south line is the parcel's, 33.5 ft from the 18th St
  centerline and 1.12 degrees off due east. The parcel is 248 ft long there, so the drawing's 242 ft fit with 6 ft to spare on the Peoria side.
  The research's "6 ft too long" came from assuming a 66 ft wide Peoria St; the parcels leave about 40 ft today. The plan gives up the
  6 ft to widen it. Laid on the county's 2025 aerial, the parcel lines sit on the sidewalks' back edges, within about 1 ft.
- Today's curbs (2025 aerial): 10.5 ft south of the lot on 18th, 14.2 ft east of it on Peoria. The model's ground stops there, not at the plan's
  new Peoria curb (about 15.8 ft).
- Hide list: none from OpenStreetMap. Confirm on the live map, whose building source may differ.
- Neighbors: 917-925 W 18th (5 floors) and 903 W 18th (4) across the street; 830 W 18th (3) to the east.

## Approved details, as built

1. L-shaped building, court at the northeast: from the landscape plan.
2. Color blocks on floors 2-5, all six walls: each block and window read off the elevations on a grid, about 0.5 ft. Palette deepened.
3. Off-white upper block, 30 ft back from 18th, 53 to 73 ft.
4. Two mural blocks to 80 ft, painted on the south face only, as the October east elevation shows.
5. Southwest porch, 23 ft high, one corner pier, one mural across the back and side walls.
6. 235 windows in pockets 1.15 ft deep, wider on one side where the drawing shows it; frames are instanced.
7. Smooth, corrugated (6 in ribs) and textured (raked) concrete, own textures at true scale.
8. Ground-floor glass recessed 3.6 ft, with colored fins on 18th and on the west.
9. Glass room (floor 6) with a planted roof, deck at the northwest corner, planted roof elsewhere.
10. Peoria St entrance. The tall glass slot is on floors 6-7 only: the October east elevation has none on floors 2-5 (April's did).
11. Child care yard with trike track and turf, round resident play areas, 6 ft solid fence.
12. Street trees in railed planters, bike racks.

## Assumed

- Exact colors; pocket depth (1.15 ft); color blocks alternately 3.5 in proud; fin size, spacing and color order.
- Which blocks are corrugated or textured, beyond those the notes point at: coral, pink and the mint blocks on the south and north.
- Every mural's pattern (invented). The panel on floor 7's west side is painted too; the drawing shows a gray pattern.
- Glass is opaque, with a painted sky; blinds in some windows.
- Roof layout from the April site plan. Parapets, roof units, deck furniture, planters and plants have no source.
- Depths of the upper and mural blocks: about 3 ft either way.
- Play equipment shapes and surface colors, benches, shrubs, tree sizes, fence color.
- Service boxes in the rear pad; doors on the court side; the ground floor of the court's west side, which is faint on the drawing.

## Left out

Signs, people, cars, parking stripes, Subareas B-J, and the plan's wider Peoria St.

## Notes

- Coordinates in the module are the drawings' feet; `bake` turns and scales them.
- A wall's color blocks and windows are the lists near the top (`SOUTH`, `NORTH`, `WING`, `WEST`, `EAST`, `COURT`), so a revised elevation is
  an edit to those.
- The west sheet draws the 125 ft wall as 129.5 ft; `W()` corrects it.
- Checked with `model-views.mjs --check --tier M --devmap --glb`: passes, about 56,350 triangles, 30 materials, no warnings.
- Comparisons with the drawings are in `private/compare/`.

## Sources

| File | Source | Rights | Used for |
|---|---|---|---|
| private/application.pdf, p-14 to p-21.png, zooms, elevation-south-view.png | City Clerk, matter 6771D61B-F7C3-F111-AAAE-001DD80FDA55; drawings by Canopy | public filing, private reference | everything measured |
| private/rendering_1.jpg, site_plan_color.jpg, corner_rendering_02.jpg, rendering_color.jpg | TRP, https://resurrectionproject.org/the-resurrection-project-announces-community-vision-becomes-reality-at-18th-and-peoria/ (copies in our files 9011, 9012, 9038, 9039); credit Canopy / TRP | designer's, private reference | massing, roof; old colors |
| private/yimby.html | https://chicagoyimby.com/2026/04/plans-revealed-for-first-phase-of-redevelopment-of-massive-pilsen-site.html | read for facts only | cost, dates |
| refs/osm-raw.json | OpenStreetMap contributors, ODbL | open | neighbors |
| refs/measurements.json | this run; ISGS 2022 LiDAR, county parcels, m_chicago_roads | own data | dimensions |
| private/compare/position-on-2025-aerial.png | Cook County, CookOrtho2025 image service | public aerial | checking the position, today's curbs |
