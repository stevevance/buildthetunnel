# 626 On The Park, 626 S Wabash Ave, Chicago

Apartment tower with 19 floors, 164 apartments, 60 to 73 parking spaces depending on the source, and a shop. Replaces OpenStreetMap way 1004190543, which is still tagged as under construction.

- Developers: DAC Developments and Melrose Ascension Capital. Architect: Antunovich Associates. Builder: Clark Construction.
- **It's finished, not under construction.** City permit 100972139 (issued 2022-12-01) has the milestone "Certificate of occupancy issued", its revision 101073461 (issued 2026-04-15) is complete, and the building's website says "Now open". Work began in March 2025, and the tower topped out in October 2025.
- **164 apartments, not 110**: the main permit, the architect and Urbanize agree. The developer's page says 360 "residences", which probably counts bedrooms. The revision changed four-bedroom units on floor 17 to three bedrooms and added none.
- **Design modeled: the 2025 renderings.** The 2021 design (tall windows, a glass pool over the edge) and the January 2022 one (white metal frame on the north wall) were replaced.

## Measured

| What | Value | Source |
|---|---|---|
| Base outline | 50.3 x 28 m, turned 1.4 degrees | OpenStreetMap |
| Tower | 50.3 x 19.8 m, 4 m in from the north, 4.2 m from the south | 2022 floor plans, +-0.3 m |
| Floor 18 terrace | 4 m deep | 2022 floor plan |
| Height | "just under 218 feet" (66.4 m); the court's top is at 66.3 m | Urbanize Chicago |

No survey of the finished building was used: it's newer than the 2022 LiDAR.

## Scaled from the 2025 renderings (+-0.5 m)

The view from Wabash and Harrison shows 600 S Wabash next door, whose heights are measured by LiDAR. Flattening each wall with `private/rectify.py` gave:

- floors 2.97 m apart from 12 m up, brick parapet 13 m, soffit 57.3 m, metal edge 59.3 m, penthouse steps 64 and 66.3 m. The top came out within 0.5 m of the published height, a separate check on the scale;
- the window groups on the Wabash wall, the north wall from floor 12 up, and the south wall.

The west wall's openings come from the 2022 floor plan, and its tall court windows from the rendering of the court. The base's terraces and the alley doors come from the 2022 floor plans.

## Assumed

- North wall, floors 4 to 11 west of the first bays: hidden behind 600 S Wabash in the renderings.
- Penthouse depth (its north wall follows the elevator core), the pool's exact place and size, planters, lounge seats.
- Every roof unit and vent, and the white roofs.
- The alley wall: brick, louvered garage openings, door sizes. The base's north and south walls are plain brick.
- The guardrails have posts and rails but no glass. The pool sits 0.16 m over the deck instead of in it.
- Signs are left out. The website's "private balconies" aren't in any drawing, so none are modeled apart from the terraces.

## Sources

Designer's renderings and drawings, copyright Antunovich Associates / the developers, used with the user's approval, kept in `private/`:

- `mac-626-exterior-2.jpg`, `mac-wabash-1.jpg`: https://www.melrose-capital.com/projects/626-s-wabash
- `antunovich-2025-*.jpg`: https://chicago.urbanize.city/post/626-s-wabash-lands-financing-breaks-ground (2025-06-19), credited to Antunovich Associates
- `antunovich-2022-plan-*.jpg`: Antunovich Associates, "630 South Wabash", 2022-01-27, in Urbanize Chicago's gallery

Facts: https://www.antunovich.com/626-south-wabash, https://www.clarkconstruction.com/our-work/projects/626-south-wabash, https://www.626onthepark.com, https://chicago.urbanize.city/project/626-s-wabash, https://chicagoyimby.com/2025/10/glass-crawls-up-the-exterior-of-topped-out-626-south-wabash.html, https://chicagoyimby.com/2026/01/the-glass-is-nearly-full-at-626-south-wabash-in-the-south-loop.html (text only), and the City's building permits.

Outline: OpenStreetMap (ODbL). Neighbor's heights: Illinois State Geological Survey 2022 LiDAR.

## Not used: needs permission

- Three aerial photos of the finished building on 626onthepark.com/gallery ("90 Degree Look Down View", "Context View", "Context View 2"). The site's alt text calls them renderings, so they were opened once on 2026-12-24, found to be photos, and deleted. Nothing was measured or traced from them, though the assumed pool and roof layout was drawn after they had been seen. They show the real roof and alley side, so they're the best way to replace the assumptions above.
- Other pictures in that gallery ("Entrance", "Alternate View 2", "626-on-the-Park_001" to "_016"), not opened.
- Daniel Schell's construction photos in Chicago YIMBY (July and October 2025, January 2026), not opened.
- Two 2022 Antunovich pictures are drawn over an aerial 3D city view that looks like Google Earth; not used for the model.
