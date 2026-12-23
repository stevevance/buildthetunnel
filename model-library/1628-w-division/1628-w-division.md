# 1628 W Division St (Vision II)

A 13-story, 121-home apartment building in Wicker Park, Chicago, behind the shops on Division St, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `1628-w-division.js` (`buildDivision1628`).

## Which design

Kennedy Mann's design for RDM Companies: drawings dated July 15, 2022, published in April 2026 when the City issued the permit, and the architect's renderings (published by July 2024, repeated in April 2026).

| | Permit 100994035 (2026-04-09) | Drawings |
|---|---|---|
| Floors | 13 | 13 |
| Homes | 121 | 11 floors of 11 = 121 |
| Parking | First-floor garage, no count | First-floor garage, 24 spaces |

- Articles that say 131 spaces count the whole property, with Vision I. The open spaces behind the building are left out.
- Not used: the 16-story, 168-home building of the City Council's 2019 ordinance (O2016-6342), and the 7-story, 43-condo building at 1648 W. Division, which is another project, already built.
- The developer's page also shows an older set of renderings (blue sky). Same shape, other windows; not used.
- No newer drawings were found. The permit set itself isn't public, so details may have changed since 2022.

## Position

- Laid out from the west corner of Cook County parcel 17-06-235-116 along its north-west line, 6 in inside (scaled from the plan).
- The site plan gives the lot 72.00 ft on its south-west side; the County's parcel measures 67.1 ft. The building crosses the parcel's south-east line, onto the developer's own Vision I parcel, as the site plan shows ("ownership to remain the same").
- `refs/ortho-2025.jpg` shows the walls on the 2025 County aerial. The plan has this building touching Vision I's ground-floor wall; on the aerial the two overlap by about 3 ft, the sum of the parcel, plan and aerial errors.
- OpenStreetMap draws Vision I (way 210977464) about 7 ft north-west of where the aerial shows its lower wall, and as one four-story block, so on the map it covers this model's second-floor terrace at the east corner and stands about 10 ft into the building. Its 1640 W. Division (way 724361417) overlaps the garage wall by 1 to 5 ft.
- y = 0 is the ground floor, 181.0 m NAVD88 (2022 LiDAR bare earth, 180.96 to 181.13 m across the lot).

## Measured, scaled, assumed

- **Written on the drawings:** tower 138 ft 7 in by 55 ft 6 in with its middle 10 ft 2 in forward; club-room walls; every floor height; roof 140 ft 6 in (42.8 m).
- **Scaled from the drawings (about 0.5 ft):** garage walls and doors, lobby, second-floor terraces, top of the screen (150 ft), drive loop, lane and walk.
- **Scaled from the renderings (about 1 ft):** all windows, parapets, trellis, roof units. Each rendering's camera was solved from known corners (`refs/cameras.py`) and its walls straightened (`refs/facades.py`).
- **The drawings and renderings disagree on windows:** the 2022 elevations show nearly all-glass white ends; the renderings show solid panels with separate windows. The model follows the renderings.
- **Assumed:** panel joints, curtains, room light, furniture, planting, tree and shrub sizes, door leaves, the window in the brick part's short side wall (its size), light block on the walls facing neighbors ("concealed masonry" on the elevation).
- **Sides:** the renderings and drawings show all four. The lowest floors of the north-west side and the ground floor's walls against neighbors come from plans only.

## Sources

Renderings and drawings belong to Kennedy Mann and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Site plan, floor plans 1, 2, 3-12, 13, two elevations, Kennedy Mann | Urbanize Chicago, https://chicago.urbanize.city/project/1628-w-division (private) | 2022-07-15 | Shape, sizes, heights, site |
| Renderings, Kennedy Mann | https://www.kennedymann.com/live/project-one-f5w4d-3zgjb (private) | by 2024-07 | Windows, colors, roof |
| Article and floor plans | Chicago YIMBY, https://chicagoyimby.com/2026/04/permit-issued-to-build-121-unit-vision-ii-at-1628-west-division-in-wicker-park.html | 2026-04-11 | Facts, plans |
| Project page, RDM Companies | https://www.rdm-co.com/vision-ll (private) | undated | Older renderings: trellis check |
| Permits 100994035 and 101081190 (tower crane) | City of Chicago | 2026 | Floors, homes, garage |
| Ordinance O2016-6342 | Chicago City Clerk | 2019-04-10 | The 16-story version, not used |
| Parcels 17-06-235-092 and -116 | Cook County | 2025 | Position |
| Aerial `refs/ortho-2025.jpg` | Cook County, CookOrtho2025 | 2025 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |
| Neighboring buildings | OpenStreetMap contributors, ODbL | 2026-12 | Position check |

No Google imagery, Nearmap or news photographers' photos were used.
