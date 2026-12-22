# Old Town Canvas

Researched 2026-12-21, built 2026-12-22 from the detail list the user approved. The real building is approved but not built. 57,477 triangles, 19 materials.

A 36-story, 349-home tower by Fern Hill (applicant: Old Town Triangle Partners I, LLC), designed by GREC Architects, on the north side of North Ave from Wells St to LaSalle Dr.

## Confirmed from city filings

- Addresses in the ordinance: 1600, 1620, 1609-1641 and 1647 N LaSalle; 1601 N Wells; 130 and 200 W North. The tower is Subarea B, 27,382 sq ft.
- Residential-Business Planned Development No. 89 (amended), SO2024-0008415, application 22377. Introduced 2024-03-20; Plan Commission 2025-02-20; zoning committee 2025-04-15; City Council 2025-04-16 as a substitute.
- 349 homes, 285 parking spaces shared by Subareas A and B, FAR 15.56, one bike space per home, 3 loading berths, height 379 ft.
- Subareas A (Moody Church and gas station parcels), C (Piper's Alley) and D (1620 N LaSalle, 3 stories) are listed as existing to remain.
- The elevations say balconies must be fully inset and none may be below 200 ft, except on the east side. None is drawn.

## Reported

- 36 floors, 70 affordable homes; Walgreens and a Moody Church parking lot are replaced and Walgreens returns to about half the ground floor (Urbanize Chicago, 2025-04-18).
- Lawsuit dismissed in April 2026, with leave to amend and a hearing set for May 18 (The Real Deal, 2026-04-10; seen only as a search summary, the page refused). Outcome after that not found.
- No start date found. No wrecking or tower permit seen in the Chicago Cityscape permits table for the block since April 2025 (7 rows, all neighbors' work).

## Which drawings are current

- **Current:** the February 2025 Plan Commission deck and the exhibits passed in April 2025.
- **Out of date:** the September 2023 36-story, 500-home scheme and the 2024 44-story, 480 ft, 500-home scheme. "36 stories" alone doesn't identify the current design.

## Conflicts in the sources

- Deck roof plan calls the west wing's roof Level 8. The ordinance roof plan says Level 5, which matches both sets of elevations (about 48 ft). Use Level 5.
- Wing setback on North Ave: 8 ft in the deck, 7 ft 2 in in the ordinance. Tower: 214 ft against 210 ft plus 2 ft each end.
- The deck lists removing and cleaning up two gas stations, but the ordinance and the deck's own site map show Subarea A's retail as existing.
- One article gives 258 parking spaces; the ordinance says 285.

## Sources

Private files are in `private/`. Designer's images: GREC Architects, February 2025.

| File | What it is | Used for |
|---|---|---|
| private/final-exhibits.pdf | Ordinance exhibits, City Clerk, https://occprodstoragev1.blob.core.usgovcloudapi.net/matterattachmentspublic/ef3ee13c-6eff-45d0-8fa7-47eab6ee529c.pdf | Bulk table, plans, landscape, elevations |
| private/ex/r19.png to r24.png | Pages 19-24 of it, turned upright | Site, landscape and roof plans; elevations |
| private/cpc/7376.png to 7392.png | Deck slides held by Chicago Cityscape (files_info 3479) | Site map, floor and roof plans |
| private/cpc/grec-01.jpg to grec-13.jpg | Larger copies of deck images, https://chicagoyimby.com/wp-content/uploads/2025/02/Old-Town-Canvas-NN.jpg | Color elevations, renderings |
| refs/measurements.json | Our measurements | Dimensions, marked printed, scaled or estimated |

- The full deck is at https://www.chicago.gov/content/dam/city/depts/zlup/Planning_and_Policy/Agendas/cpc_materials/02_2025/1600_N_La_Salle_CPC_Presentation.pdf. chicago.gov answered 403, so it wasn't downloaded.
- Building outlines: OpenStreetMap contributors, ODbL. Ground: ISGS Cook County LiDAR, 2022.

## Notes

- Hide OSM way 31250247 (Walgreens) only. Way 210684923 (rear of 1615 N Wells) shares its north edge; keep it.
- Roof heights of the neighbors weren't measured: the LiDAR requests timed out twice.

### Position, checked 2026-12-22

- Cook County 2025 parcels (`parcel_2025`): the block front is 100.5 m long against 331.22 ft (100.95 m) printed. The parcels' street line, kinks at (-55.3, 11.5) and (45.1, 9.6) m from the model's centre, is the lot's south side to within 0.4 m, turned 1.17 degrees. The west part's north edge agrees within about 0.2 m.
- One edge disagrees: the east part is 72 ft deep as printed, and the parcel line is about 1.2 m farther north. The printed depth is used.
- City centerlines (`m_chicago_roads`): the lot line is about 12.7 m from Wells's (half of an 80 ft street is 12.2 m), 16.7 m from LaSalle's and 17-19 m from North's. North and LaSalle were widened and their right-of-way widths weren't looked up, so those two only show the lot is on the right side at a plausible distance.
- The first estimate, hung on OpenStreetMap's Walgreens, was 1.1 m too far west and 0.35 m too far north. Corrected.
- The Walgreens' north edge is shared with way 210684923. The model's brick wall there reaches about 0.2 m past the OSM line.

### How it's built

- Fins: one warm side (orange, yellow) with the front edge, one cool side (green, blue). Warm faces west on North Ave, south on Wells and LaSalle, east at the back. The colored panel sits behind the cool side, so it hides from the warm direction.
- 33 panels on North Ave and 10 on the short sides, as on the color elevations; dark panels run two or three floors.
- North and west walls follow the ordinance's line elevations (pages 23 and 24): five bays and two loading doors on the driveway, brick pilasters, a blank stretch with a service door at the north end of Wells.

### Assumed

- Order and shades of the fin, panel and glass colors; colors of the north and west tower faces (drawn only in line).
- Brick bond and tone, scrollwork design, shop interiors, exact lamp places, door positions within bays.
- Terrace furniture, planters, dividers and rails; dog-run equipment; cooling units; green-roof plants.
- Tree sizes, bed plants, climbing plants, bike racks. Tree and bed places are from the landscape plan, rounded.
- The court's paving, and the drive's.

### Left out

Signs and the store's logo, balconies, people, cars, the bus shelter, neighbors. The re-entrant corner beside the garage elevator is simplified.

Side-by-sides with GREC's images are in `private/compare/`, because they contain those images.
