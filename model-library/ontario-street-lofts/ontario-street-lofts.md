# Ontario Street Lofts

411-451 W Ontario St, River North, Chicago. OpenStreetMap way 210679961. Built for Chicago Cityscape's Development Map on December 24, 2026.

## What it is

Three connected seven-story warehouses from the 1910s, converted to condominiums by LR Development in phases from 1993.

| Building | Frontage | First tenant | Architect |
|---|---|---|---|
| West | 175 ft | J. C. Whitney Co., tea importers | S. N. Crowen |
| Center | 120 ft | Not found (announced October 1915) | Not found |
| East | 150 ft | Birmingham & Seaman, paper dealers | Paul Gerhardt |

- **Dates conflict.** The Tribune announced the east building in June 1915 and the west one in October 1915. The Tribune's 1993 article says 1908-1914, the Assessor's year is 1913, and Chicagology gives 1916. The 1915 items are the closest to the event.
- **Later uses:** a tool works, then document storage for First Chicago Corp. until about 1992.
- **Homes:** 159 condominium records at the Assessor (Chicago Cityscape database); 179 were planned in 1993.
- **Floors:** seven, plus rooftop rooms. Elevator permits say 8 floors, which may count the basement or roof level.

## Measured, scaled and assumed

- **Measured (about 1 m):** the outline, from OpenStreetMap, checked against the 2025 orthophoto; the places of rooftop rooms, decks, trellises, skylights and condenser groups, the balconies in plan, the canopy, the garage drive and the tree pits, from the orthophoto.
- **Scaled:** the parapet (29.3 m) and floor spacing (3.5 m), from a camera solution for the 2013 photo, fitted to the parapet's curve, the corner building at 463 W Ontario and Trump Tower's bearing. About +-1.5 m. No LiDAR: the State's server timed out on the one try. Window places on the first six bays of the curve are from the same solution.
- **From the photo:** tan common brick, the red brick corner, green sash, sills, anchors, balconies on bays 2 and 5, picket railing, conifers.
- **Assumed:** the Ontario Street front's design (bays, piers, belt, cornice, window sizes, door details), since only its red brick and limestone are documented; the east wall and the east building's south wall; the first-floor windows; which floors have balconies beyond bays 2 and 5; rooftop heights, wall colors and patio doors; furniture, plants and tree sizes; light grime. The curve's lower floors are hidden in the photo.
- **Left out:** signs, the parking strip south of the building, cars.

## Sources

| Source | License, date | Used for |
|---|---|---|
| refs/wilson-ontario-kingsbury-2013.jpg: [20130604 11 Ontario & Kingsbury Sts.](https://commons.wikimedia.org/wiki/File:20130604_11_Ontario_%26_Kingsbury_Sts._(10217452994).jpg), David Wilson | CC BY 2.0, June 4, 2013 | Heights, west end, curve |
| [Kingsbury St at Ohio St feeder ramp](https://commons.wikimedia.org/wiki/File:Kingsbury_St_at_Ohio_St_feeder_ramp_-_Chicago,_IL_-_May_2023.jpg), Wikimedia Commons (not saved here; license not recorded) | May 2023 | Two-light windows on the curve, roof vents |
| private/ortho-2025.jpg: Cook County CookOrtho2025, EPSG:3435, 3 in a pixel | Cook County, 2025 | Plan check, rooftop, canopy, drive |
| OpenStreetMap way 210679961 | ODbL, read December 24, 2026 | Outline, floors |
| [Chicagology, Ontario Building](https://chicagology.com/skyscrapers/skyscrapers121/), quoting the Chicago Tribune of June 17 and October 3, 1915 and November 14, 1993 | Read for facts | History, architects, frontages, materials |
| private/: the 1994 Tribune advertisement and 1993 headline | Not open; not published | Checked for pictures of the building; it has none |
| City of Chicago building permits; Cook County Assessor | Public records | Roof decks, garage ramp, year, homes |

Chicagology's 2021 photo wasn't opened: its author and license aren't stated.

## Check

`node tools/model-views.mjs --model ontario-street-lofts --check --tier M --devmap`: 58,464 triangles, 29 materials. The camera solution's script is private/camera-solution.py.
