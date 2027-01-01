# Wells Street Tower

Made: 2027-01-01. Last changed: 2027-01-01.

701 S Wells St, Chicago: a condominium tower on a parking base that fills its lot, between Wells St and the alley. Completed in 2002, according to listings. The model shows it as it stands in 2025-27, without the scaffolding permitted for facade work.

**Its shape, roofs and balcony strips are measured. Its walls are assumed:** no photo of the building could be opened, so the windows, piers, colors, balcony rails, base and entrances are a plausible stand-in.

## Elevation and height

`y = 0` is the Wells St sidewalk, 180.6 m NAVD88 (592.2-593.0 ft in the 2022 LiDAR DTM). **No lift is needed on a flat map at 180.8 m** (strictly -0.2 m). The alley is 0.3 m higher and isn't drawn.

| Level | y (m) | From |
|---|---|---|
| Roof of the parking base | +22.0 | LiDAR |
| Lower south roof | +101.0 | LiDAR |
| Main roof | +104.6 | LiDAR (105.0 above its ground, less rounding and roof curbs) |
| Penthouse top | +108.5 | Its shadow in the 2025 aerial |
| Published height | 118 | OpenStreetMap, and Skyscraper Center as quoted in a web search summary; not used |

- **The 22 m level is the base, not an error:** the tower stands back from all four of its edges.
- **Why not 118 m:** the tower's own shadow gives about 0.45 m of northward shadow per metre of height. The penthouse's is about 1.5 m long, so it stands about 3.5-4 m above the main roof. At 118 m its shadow would be about 6 m long and cover roof that is sunlit. The LiDAR has no usable return from the penthouse, so this isn't a direct measurement, and a mast or something else thin could account for the rest.
- **Floors:** condominium units run from 801 to 3401, with none on a 13th floor. That makes 26 levels above the base. Spread between the measured roofs they're 3.16 m each, with a taller 34th over the north part only. An elevator permit calls it a 35-floor elevator; OpenStreetMap and the City's building data say 34 stories.

## Options

- `walks: false` takes off the Wells St sidewalk strip with its trees and beds.

## Notes

- **Position:** the LiDAR and the 2025 aerial agree with each other and put the building about 0.8 m east and 2 m south of OpenStreetMap's outline. The model follows them. Neighbors placed by OpenStreetMap could overlap its south wall or leave a gap at the north.
- **Measured:** the base and tower in plan, the three roof levels, the step between the roofs, the two white roof fields, condenser banks, pipes, penthouse plan, units on the base's roof, the canopy's place, depth and height, tree and bed places, and where the balcony strips run.
- **Balcony strips:** the grid is too coarse to show separate balconies, so their number, floors (9 to 33), slabs, rails and dividers are assumed.
- **From records:** walls of concrete and masonry (repair permits), balconies, parking in the base.
- **Assumed:** window sizes and rhythm, piers, sills, all wall colors, blinds; the base's bays, louvers and ground-floor glass; the lobby's and garage doors' places; the alley wall; the canopy's make; terrace screens and planters; street furniture; light grime.
- **Photos wanted:** every side. Most useful: Wells St from across the street, including the base and the lobby; the east side from Financial Pl; the south side above the Swigart Building; the north side above the Regal Apartments.
- **Architect unconfirmed:** a web search summary says one real estate page names Solomon Cordwell Buenz. No document naming them could be opened.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/pack/ortho.jpg` | CookOrtho2025, Cook County orthophoto | Cook County GIS | Public data | 2025 | Roofs, units, penthouse and its shadow, balcony strips, canopy, trees |
| `private/pack/ndsm.npy`; point samples | IL_Cook 2022 LiDAR, [IL_Cook_DTM_2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey | Public data | 2022 | Roof heights, plan, canopy; sidewalk and alley elevations |
| `private/pack/osm.json` | [OpenStreetMap way 148788172](https://www.openstreetmap.org/way/148788172) | OpenStreetMap contributors | ODbL | read 2027-01-01 | Outline to replace; 34 levels, 118 m (not used) |
| - | [Building Footprints, bldg_id 815887](https://data.cityofchicago.org/resource/syp8-uezg.json?bldg_id=815887) | City of Chicago | Public data | edited 2007 | Name, 34 stories |
| - | [Property Report, 701 S Wells St](https://www.chicagocityscape.com/address.php?address=701+S+Wells+St&city=Chicago&state=IL&lat=41.87308&lng=-87.63328) | Chicago Cityscape, from Cook County and City of Chicago records | Public records | read 2027-01-01 | Unit numbers; parking units; permits B200400116 (2024, concrete and masonry repair), 100787114 (2018, balcony units), 101006424 (2023, 35-floor elevator), B200515209 (2026, scaffolding) |
| - | Web search summary quoting [Skyscraper Center](https://www.skyscrapercenter.com/building/wells-street-tower/10749), [Dreamtown](https://dreamtown.com/buildings/wells-street-tower) and [Urban Real Estate](https://www.urbanrealestate.com/chicago/South-Loop/701-S-Wells/profile) | As named | Facts only | read 2027-01-01 | 2002; 118.1 m and 35 floors (not used); architect (unconfirmed). The pages themselves couldn't be opened |

Open sources only: yes. No photo, drawing or rendering was used.
