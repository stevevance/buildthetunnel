# The Grand Central

Made: 2027-01-01. Last changed: 2027-01-01.

207 and 221 W Harrison St, Chicago (listed as 201-221): two 14-story apartment towers on a shared two-story base at the corner of Wells St, with a pool deck between and south of them. Built as Alta Grand Central for Wood Partners, designed by Pappageorge Haymes, built by Walsh Construction; topped out in May 2019, finished in 2020, renamed after Waterton bought it in October 2023. The model shows it as it stood in 2025.

**The outline, heights, roofs and deck are measured. Every wall is assumed:** no photo or drawing of them could be opened. The window grid, colors, materials, ground-floor fronts and doors need the user's photos before anyone takes them for the real ones.

## Elevation

`y = 0` is the Harrison St sidewalk, 180.8 m NAVD88 in the 2022 LiDAR's bare earth (IL_Cook_DTM_2022). **On a flat map at 180.8 m, lift it 0 m.** Nothing here is a raised street.

| Place | NAVD88 (m) | y (m) |
|---|---|---|
| Harrison St sidewalk | 180.8 | 0 |
| Corner, and Wells St sidewalk (drawn level at 0) | 180.5-180.6 | -0.2 to -0.3 |
| One block east, Harrison St | 180.3 | -0.5 |
| Empty lot to the south (not drawn) | 182.4 | +1.6 |
| Main deck; block between the towers | 187.7; 191.7-192 | +6.9; +11.0 |
| Roofs; raised plateaus | 225.05; 227.4 | +44.25; +46.6 |
| Cooling towers, west and east, the highest part | 228.7; 229.6 | +48.2; +48.8 |

## Options

- `walks: false` takes off the sidewalk, trees and corner beds.
- `planting: false` takes off the trees and hedges; `furniture: false` the deck furniture.
- There is no surface parking.

## Notes

- **Measured** (LiDAR, aerials; about 0.6 m in plan, 0.3 m in height): both outlines, the slanted Wells St wall, the west tower's notch, the cut corner, the one stack of balconies on the west wall, deck and roof levels, plateaus, green roofs, screens, roof units, drains and stains, pools, turf, hedges, canopies, pergola, curb, tree pits.
- **OpenStreetMap's outline lies about 2 m west** of the LiDAR's and the aerial's walls, so it is used only for `replaces`.
- **The floor height is derived:** twelve floors between the deck and the roof, 3.11 m each.
- **From permits:** 14 stories and 173 units in each tower; a monument sign at the corner, cabinet signs facing Harrison and Wells Sts. They were permitted in 2019 under the old name, so they are drawn blank; their exact places are assumed.
- **Assumed:** all walls; lobby doors and canopies on Harrison St (only the addresses are known); the garage door on Wells St (the aerial shows a curb cut there, and the 221 foundation permit says its parking is reached through the east tower); plain brick on the lot sides; louvers on the second floor; furniture shapes, plant sizes, wear on the walls.
- **Not in a planned development:** Chicago Cityscape's report gives DX-7 zoning, and the permits cite Zoning Board of Appeals cases 254-18-S and 255-18-Z. So there are no planned development drawings.
- **Left out:** interiors, cars, lettering.

## Photos needed

Harrison St front of both towers, with the doors; the Harrison and Wells corner and its sign; Wells St, down to the garage door; the west walls with the balconies, from Harrison St; the south walls across the empty lot; the towers' facing walls.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/pack/ortho.jpg`, `refs/plan-aerial-2025-lidar-2022.jpg` | [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer) | Cook County GIS | Public data | 2025 | Roofs, units, deck, pools, outlines |
| (read only) | [CookOrtho2019 to CookOrtho2024](https://gis.cookcountyil.gov/imagery/rest/services) | Cook County GIS | Public data | 2019-2024 | Deck, hedges, tree pits, curb, beds (2020 above all); 2019 shows it under construction |
| `private/pack/ndsm.npy` and point samples | [IL_Cook_DTM_2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) and [IL_Cook_DSM_2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022, after it was finished | Every height, the walls' lines, the balcony stack |
| (read only) | [OpenStreetMap way 636911799](https://www.openstreetmap.org/way/636911799) | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Name, levels, footprint to replace |
| (read only) | [Building permits](https://data.cityofchicago.org/Buildings/Building-Permits/ydr8-5enu) 100746949, 100746955, 100770639, 100770645, 100840605, 100840606, 100849683 | City of Chicago | Public data | 2018-2019, read 2027-01-01 | Stories, units, parking access, signs; architect David A. Haymes, contractor Walsh |
| (read only) | [Property Report, 221 W Harrison St](https://www.chicagocityscape.com/address.php?address=221+W+Harrison+St&city=Chicago&state=IL&lat=41.87412&lng=-87.63396) | Chicago Cityscape | Facts only | Read 2027-01-01 | Zoning |
| (search summary only; site blocked) | [Alta Grand Central](https://www.pappageorgehaymes.com/?p=2288) | Pappageorge Haymes | Facts only, no image opened | Searched 2027-01-01 | Its design firm, 346 units, 14 stories, 122 parking spaces, towers at 207 and 221 |
| (search summary only; site blocked) | [Walsh Construction Tops Out Alta Grand Central Residential Towers](https://www.walshgroup.com/news/2019/walshconstructiontopsoutaltagrandcentralresidentialtowers.html) | Walsh Group | Facts only | 2019 | Topping out, Wood Partners, designer |
| (search summary only) | [Waterton Acquires 346-Unit Alta Grand Central](https://rejournals.com/waterton-acquires-346-unit-alta-grand-central-in-chicagos-south-loop/) | REjournals | Facts only | 2023 | Finished 2020, sale, new name |

Flickr's openly licensed photos near here (Warren LeMay's River City set) don't show the building: not used. Wikimedia Commons refused requests (rate limit).

Open sources only: yes
