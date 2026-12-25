# 626 On The Park, 626 S Wabash Ave, Chicago

Apartment tower with 19 floors, 164 apartments, 60 to 73 parking spaces depending on the source, and a shop. Replaces OpenStreetMap way 1004190543, which is still tagged as under construction.

- Developers: DAC Developments and Melrose Ascension Capital. Architect: Antunovich Associates. Builder: Clark Construction.
- **It's finished, not under construction.** City permit 100972139 (issued 2022-12-01) has the milestone "Certificate of occupancy issued", its revision 101073461 (issued 2026-04-15) is complete, and the building's website says "Now open". Work began in March 2025, and the tower topped out in October 2025.
- **164 apartments, not 110**: the main permit, the architect and Urbanize agree. The developer's page says 360 "residences", which probably counts bedrooms. The revision changed four-bedroom units on floor 17 to three bedrooms and added none.
- **Design modeled: the 2025 renderings, corrected from two photos of the finished building.** The 2021 design (tall windows, a glass pool over the edge) and the January 2022 one (white metal frame on the north wall) were replaced.

## Measured

| What | Value | Source |
|---|---|---|
| Base outline | 50.3 x 28 m, turned 1.4 degrees | OpenStreetMap |
| Tower | 50.3 x 19.8 m, 4 m in from the north, 4.2 m from the south | 2022 floor plans, +-0.3 m |
| Floor 18 terrace | 4 m deep | 2022 floor plan |
| Height | "just under 218 feet" (66.4 m); the court's top is at 66.3 m | Urbanize Chicago |

No survey of the finished building was used: it's newer than the 2022 LiDAR.

## Taken from the aerial photos of the finished building

Two photos, scaled to the tower's known 50.3 x 19.8 m (about +-0.3 m on the roof, +-0.5 m on the walls):

- **Straight down:** the penthouse's outline (the lounge is 5.2 m deep and ends 11.7 m from Wabash; the court is 10 m deep), the elevator cap, the pool (4.2 x 12.1 m of water), loungers, sofas, tables, planters, the grill counter, the cream roofs, the roof units and the open yard with two cooling towers. There is no pergola.
- **From the southwest:** the west wall's three window groups and their shifts at floors 8 and 12, the court's single wide window on the alley, the south wall's west end on floors 4 to 11, the plain gray base with two louvers near its north end, the pavers and green roof at the southwest, near-black metal, and pale blinds that look green through the glass.
- **Confirmed, not changed:** the tower's outline, the main heights (the penthouse steps scaled to within 0.5 m of 64 and 66.3 m), the south wall's windows from floor 12 up, the setback at floor 18.

## Scaled from the 2025 renderings (+-0.5 m)

The view from Wabash and Harrison shows 600 S Wabash next door, whose heights are measured by LiDAR. Flattening each wall with `private/rectify.py` gave:

- floors 2.97 m apart from 12 m up, brick parapet 13 m, soffit 57.3 m, metal edge 59.3 m, penthouse steps 64 and 66.3 m. The top came out within 0.5 m of the published height, a separate check on the scale;
- the window groups on the Wabash wall, the north wall from floor 12 up, and the south wall.

The base's other terraces and the alley doors come from the 2022 floor plans.

## Assumed

- North wall, floors 4 to 11 west of the first bays: hidden in every picture. Neither photo shows the north wall.
- South wall, floors 4 to 11 east of about 33 m from Wabash: hidden behind the building to the south, so it still follows the renderings.
- The lounge's windows and doors onto the pool deck, and all heights of furniture, small roof units, the elevator cap (65 m) and the cooling towers.
- The yard's floor level (drawn level with the pool deck) and the pale strip on top of its walls, which could be a pipe.
- The base's north wall and the hidden part of its south wall: gray, like the parts that show. The alley's ground-floor doors are hidden by the elevated tracks; their sizes are assumed.
- The share of windows with blinds down, and which ones.
- The guardrails have posts and rails but no glass. The pool's rim sits 0.16 m over the deck. Small drains, hoses, cables, umbrellas and a few side tables are left out.
- Signs are left out. The website's "private balconies" aren't in any drawing, so none are modeled apart from the terraces.

## Sources

Designer's renderings and drawings, copyright Antunovich Associates / the developers, used with the user's approval, kept in `private/`:

- `mac-626-exterior-2.jpg`, `mac-wabash-1.jpg`: https://www.melrose-capital.com/projects/626-s-wabash
- `antunovich-2025-*.jpg`: https://chicago.urbanize.city/post/626-s-wabash-lands-financing-breaks-ground (2025-06-19), credited to Antunovich Associates
- `antunovich-2022-plan-*.jpg`: Antunovich Associates, "630 South Wabash", 2022-01-27, in Urbanize Chicago's gallery

Photos of the finished building, from the building's website, https://626onthepark.com/gallery. Not openly licensed; used privately with the user's permission on 2026-12-24, for this model only, and kept in `private/`:

- `site-90-degree-look-down-view.jpg` ("90 Degree Look Down View")
- `site-context-view-2.jpg` ("Context View 2")
- `side-by-side-roof.jpg` and `side-by-side-alley.jpg` compare them with the model

Facts: https://www.antunovich.com/626-south-wabash, https://www.clarkconstruction.com/our-work/projects/626-south-wabash, https://www.626onthepark.com, https://chicago.urbanize.city/project/626-s-wabash, https://chicagoyimby.com/2025/10/glass-crawls-up-the-exterior-of-topped-out-626-south-wabash.html, https://chicagoyimby.com/2026/01/the-glass-is-nearly-full-at-626-south-wabash-in-the-south-loop.html (text only), and the City's building permits.

Outline: OpenStreetMap (ODbL). Neighbor's heights: Illinois State Geological Survey 2022 LiDAR.

## Not used

- A third photo in that gallery, "Context View": approved on 2026-12-24 too, but it didn't save.

These need permission:

- Other pictures in that gallery ("Entrance", "Alternate View 2", "626-on-the-Park_001" to "_016"), not opened.
- Daniel Schell's construction photos in Chicago YIMBY (July and October 2025, January 2026), not opened.
- Two 2022 Antunovich pictures are drawn over an aerial 3D city view that looks like Google Earth; not used for the model.
