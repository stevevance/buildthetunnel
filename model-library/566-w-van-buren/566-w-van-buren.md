# 566 W Van Buren St

A 12-story, 199-home apartment building under construction at Van Buren and Jefferson, Chicago, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `566-w-van-buren.js` (`buildVanBuren566`).

## Which design

The current one: the architect's plans and elevations for the Zoning Board of Appeals (published February 2026) and renderings of April 2026. They match building permit 101073356 (issued 2026-03-25): 12 stories, 199 homes, 42 parking spaces, no basement. The earlier permit 100979631 says 14 stories, a leftover of the 2022 design (14 stories, 198 homes, shops, 76 spaces), which the model doesn't use. Construction photos of 2026-10-11 show the frame at full height and window wall on the lower floors in the same pattern of piers, silver floor bands and opening windows.

## Position

- Laid out from the south-west corner of Cook County parcel 17-16-119-010 along the lot's Jefferson St line, with the distances to the lot lines written on the drawings.
- Overall sizes from the drawings fit the parcels: 173 ft 10 in deep against 173.4 ft; 150 ft 3 in wide on Van Buren against 151.5 ft.
- `refs/ortho-2025.jpg` shows the lot lines and walls on the 2025 County aerial. There the curbs and the neighbor's wall sit about 1 m (3 ft) east and south of where the parcels and site plan put them: the County's parcel lines and its photo differ by that much. The model follows the parcels.
- OpenStreetMap agrees with the model within about 0.5 m: 321 S Jefferson's south wall meets the model's north wall, and Union Tower (550 W Van Buren) is 5.5 m east of the lot line against 5.9 m on the site plan.
- y = 0 is level 1, 180.8 m NAVD88 (2022 LiDAR bare earth, 180.6 to 181.1 m across the lot).

## Measured, scaled, assumed

- **Written on the drawings:** overall sizes, floor heights (roof 129 ft 6 in, 39.5 m), pool 12 by 40 ft, grid.
- **Scaled from the drawings:** every pier, mullion, opening window and spandrel (`refs/facade.py`, `refs/facade.json`), doors, louvers, saw-tooth roofs (high edge 135 ft 11 in), rooftop units, cooling tower (to 147 ft), terraces, deck planters, sidewalk widths, beds and street trees.
- **From the renderings:** colors, wood trellis and soffits, hedge, loungers and tables by the pool.
- **Assumed:** brick color and block color; how far piers and bands stand out (1 to 9 in); drapes; small roof vents and curbs; terrace furniture and planting; tree sizes.
- **Sides:** the drawings show all four. The renderings show only Van Buren and Jefferson, so the north and alley sides' colors come from the drawings' notes.

## Sources

Renderings and drawings belong to Antunovich Associates and are kept in `private/` only, as is everything else below marked private.

| What | Where | Date | Used for |
|---|---|---|---|
| Plans (levels 1, 2, 3-11, 12) and four elevations, Antunovich Associates | Urbanize Chicago, https://chicago.urbanize.city/node/28609 (private) | 2026-02 | Shape, sizes, facade |
| Three renderings, Antunovich Associates | Urbanize Chicago, https://chicago.urbanize.city/node/28728 (private) | 2026-04 | Colors, pool deck |
| Construction photos, Chicago Cityscape (private) | Cityscape documents 4069 and 4145 | 2026-07-21, 2026-10-11 | Check of the window wall as built |
| Permits 101073356 and 100979631 | City of Chicago | 2026-03 | Floors, homes, parking |
| Parcels 17-16-119-009 to -013 | Cook County | 2025 | Position |
| Aerial `refs/ortho-2025.jpg` | Cook County, CookOrtho2025 | 2025 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |
| Streets and neighboring buildings | OpenStreetMap contributors, ODbL | 2026-12 | Position check |

No Google imagery, Nearmap or news photographers' photos were used.
