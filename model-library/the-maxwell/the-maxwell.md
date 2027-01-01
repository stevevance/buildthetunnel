# The Maxwell

Made: 2027-01-01. Last changed: 2027-01-01.

1100 S Canal St, Chicago: a two-story shopping center wrapped around a six-level garage, on the west side of Canal St between Taylor St and the alley behind Staples. Designed by Gensler for the Bond Companies and Bucksbaum Retail Properties, and built by Power Construction in 2013-14. The model shows it as it stood in 2025.

**Its size, roof and towers are measured. What its walls look like is assumed:** no photo or rendering of them could be reached.

## Elevation

`y = 0` is the Canal St sidewalk at the lobby tower, 182.4 m NAVD88. **On a flat map at 180.8 m (the base of `canal-street-viaducts`), lift it 1.6 m.**

| Place | NAVD88 (m) | y (m) |
|---|---|---|
| Canal St sidewalk at Taylor St | 183.8 | +1.4 |
| Canal St sidewalk at the lobby tower | 182.4 | 0 |
| Canal St sidewalk at the alley | 181.6 | -0.8 |
| Taylor St sidewalk at Clinton St | 181.0 | -1.4 |
| Clinton St (drawn at the map's ground; really 180.4-180.6) | 180.84 | -1.56 |
| Roof | 195.05 | +12.65 |
| Garage top deck, north and south bays | 197.9, 194.9 | +15.5, +12.5 |
| Elevator core, the highest part | 202.9 | +20.5 |

## Options

- `walks: false` beside `canal-street-viaducts`. It draws the Canal St and Taylor St walks; this model then draws only what lies between them and the walls, the corner, and a strip out to Taylor St's real south curb, which the viaducts model has 1-4.5 m too far south.
- `alley: false` takes off the alley's pavement and the drive-through canopy.
- `planting: false` takes off the trees, beds and furniture.

## Notes

- **Measured** (LiDAR, aerial): the plan, roof, towers, stairs, elevator core, penthouse, garage decks and ramp, green roofs, roof units, light poles, canopy, trees, planting beds and curbs. About 0.3 m in height, 0.5 m in plan.
- **From building permits:** two stories, six garage levels, 680 spaces, five loading spaces; towers that mark entrances, with signs on their north and south sides; blade signs on the Canal St and Taylor St walls; the order of the shops.
- **Assumed, by wall:**
  - Canal St: precast and brick, shop glass, doors, canopies, upper windows, the towers' glass fronts.
  - Taylor St: the same, and the entrance block's glass. A restaurant's corner at Clinton St comes from a permit, its look doesn't.
  - Clinton St: the garage's open bays and spandrels, the way in beside the south stair, and five dock doors north of the garage, where the aerial shows no cars parked at the curb.
  - Alley: plain wall, doors, and two blank signs, which permits put at each end of this wall.
  - Also assumed: furniture, plants, wear, the garage's lower floor heights.
- **Signs are blank.** Permits name Dick's Sporting Goods, T.J. Maxx, Pier 1, Potbelly, Noodles & Company and Five Below. The first three have closed. Five Below's 2022 permits say "south elevation", but OpenStreetMap puts the store in the north half, so its signs couldn't be placed. No permit says which walls have Nordstrom Rack's or Burlington's.
- **Left out:** Staples and Chase, the tenants' interiors, and cars.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/pack/ortho.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Roof, units, green roofs, decks, trees, beds, curbs, alley |
| `private/pack/ndsm.npy` and point samples | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | All heights, the walls' lines |
| (read only) | [Building permits](https://data.cityofchicago.org/Buildings/Building-Permits/ydr8-5enu), 1004-1104 S Canal St, 513 W Taylor St, 1117 S Clinton St | City of Chicago | Public data | 2013-2025, read 2027-01-01 | Stories, garage levels, loading, signs, shops |
| (read only) | [OpenStreetMap](https://www.openstreetmap.org/way/405410176), ways 405410176 and 1131554418 | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Footprint to replace, tenants, canopy |
| (facts only, from search results) | [Power Construction](https://www.powerconstruction.net/projects/retail/maxwell?market=9), [Bucksbaum](https://www.bucksbaumrp.com/portfolio/the-maxwell-sold), [Malls.com](https://www.malls.com/malls/maxwell-shopping-center/) | Their publishers | Facts only, no image used | Searched 2027-01-01 | Architect, developers, 676 spaces, closed stores |

Open sources only: yes
