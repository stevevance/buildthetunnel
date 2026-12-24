# Canal Station, 801 S Canal St

A six-story office building on Canal St between Polk St and the rail yards, formerly The Northern Trust Company's operations center. The 601W Companies had it reclad and given a new entrance in 2021-24; Solomon Cordwell Buenz (SCB) was the architect, Gardner Builders the contractor. Replaces OpenStreetMap way 152449871.

`buildCanalStation({ THREE, origin })`, `CANAL_STATION_CENTRE`, `CANAL_STATION_BBOX`, `canalStationBuildingFootprints(origin)`. Ground (y = 0) is Canal St, 184.2 m NAVD88.

## Not settled

- **Original architect and date.** Business listings say Eckenhoff Saunders Architects, 1991. That firm's own resume names an 8-story, 900,000 sq ft "Canal Center" for Northern Trust, which doesn't match this building and may be a neighbor. Listings give 1987 and 1989 too.
- **Size.** 655,000 to 850,000 sq ft, depending on the source and on whether parking is counted.
- **Floors.** Six, by the 2023 permit and SCB. Older sources say five (a floor was renumbered in 2023); OpenStreetMap says seven. The lowest level, facing the yards, is a further one below Canal St.
- **What's next.** News reports in 2025 said 601W was weighing a data center conversion. Permit 101088651 (December 18, 2026) covers demolition of mechanical piping at the lower level and roof. No approved plan that changes the outside was found, but the roof units may change.

## Measured, scaled, assumed

- **Measured** (about +-0.5 m): the plan, recess, terraces, bay spacing, every roof unit's place and size, forecourt and dock, from Cook County's 2025 orthophoto and OpenStreetMap. Street and yard levels: the county's 2022 ground model (DEM2022): Canal St 184.2 m, the yards 178.2 m.
- **Scaled** (about +-1 m): all facade heights, including the 29.5 m parapet, from SCB's straight-on rendering with the measured 9.0 m bay as the scale. The State's 2022 LiDAR server timed out twice, so there is no LiDAR height here. Check the parapet when it answers.
- **Scaled** (about +-0.5 m): roof units' heights, from shadows in the 2022 orthophoto.
- **Assumed**: windows and lights on the north and east walls; sides of the penthouse, units and screen wall; the buttress wall's panels; what is seen through the lobby glass; terrace furniture and planters; dock doors; grime.
- **From renderings, not photos**: the colors and facade details. No openly licensed photo of the finished building was found.

## Left out

- Corner terraces on floors 3-6 at the west corners (permit 101032111, issued December 26, 2023, and in the renderings): the 2025 orthophoto still shows a whole roof at both corners.
- The orange plastic barrier along the Canal St walk, there in 2024 and 2025: taken as temporary.
- Signs, the lobby screen's picture, parked trucks, and the renderings' street trees, which the 2025 orthophoto doesn't show.
- The level below Canal St on the east and south. The map's ground is flat, so the dock stands at y = 0 instead of 5-6 m down.

## Sources

| Source | License | Used for |
|---|---|---|
| Cook County orthophotos 2018, 2020-2025 (CookOrtho services) | public record; private/ | plan, roof, site, condition |
| Cook County DEM2022 | public record; private/ | ground levels |
| OpenStreetMap way 152449871 (December 2026) | ODbL | outline |
| Four renderings by SCB for 601W, published by Urbanize Chicago, August 2, 2023 | the designer's; private/renders/ | facades, colors, entrance, terraces |
| City of Chicago building permits for 801 S Canal St | public record | floors, terraces, recent work |
| scb.com, gardner-builders.com, jll.com, hospitalitysnapshots.com, Urbanize Chicago, Chicago YIMBY (text only) | facts only | history, sizes |

Chicago YIMBY's, the contractor's and SCB's photos were not used.

## Files

- `refs/DETAILS-2026-12-24.md`: the detail list and what became of each item
- `refs/orthophoto.py`: fetches the orthophotos with a 10 m grid and the outline
- `stills/check-sheet.png`: the check's contact sheet
