# The Maxwell

Made: 2027-01-01. Last changed: 2027-01-01.

1100 S Canal St, Chicago: a two-story shopping center wrapped around a six-level garage, on the west side of Canal St between Taylor St and the alley behind Staples. Designed by Gensler for the Bond Companies and Bucksbaum Retail Properties, and built by Power Construction in 2013-14. The model shows it as it stood in 2025.

**Its size, roof and towers are measured.** The Clinton St wall, Taylor St's west end and Canal St's north end follow Steven Vance's photos of 2014 and 2016. The rest of Canal and Taylor Sts repeats that wall, and the alley wall is assumed.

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
- **From the photos:** a camera fitted to the LiDAR's corners gave positions along the walls to about 0.5 m and heights to about 0.3 m. Dark charcoal brick; storefront heads at +4.85, upper windows from +6.3 to +9.8, a plain brick band above.
- **Changed from the LiDAR reading:** the photos put the towers' faces 1.4 m out from the wall, not 0.7 m, and the garage's south stair 0.5 m further north. The photos show those edges directly; the LiDAR's cells are too coarse to.
- **From building permits:** two stories, six garage levels, 680 spaces, five loading spaces; towers that mark entrances, with signs on their north and south sides; blade signs on the Canal St and Taylor St walls.

| Wall | Seen in a photo | Assumed |
|---|---|---|
| Canal St | North end to about the third bay south of the north tower (2016): brick piers, light gray bases 0.8 m high, silver mullions, the north tower's glass face, light sides and canopy, blade signs, planter rails | The north corner bay, and everything south of there, which repeats it; most doors; the two other towers' glass and canopies |
| Taylor St | The two bays at Clinton St (2014) | The other bays, which repeat them; the entrance block's glass and canopy; blade signs' places |
| Clinton St, shops | Bays, piers, windows, panels and doorways from Taylor St to the garage, and from the garage to the south tower; the last bay at the alley | The upper windows south of the south tower, two bays under them, the glass bases (behind fences) |
| Clinton St, garage | All of it: five spandrels, slots, columns, street wall, louvers, doors, two recesses, both stairs | Depth of the recesses, and that cars enter at the south one and trucks at the north one |
| Alley | Only the brick at its Clinton St corner | Plain brick, doors, and two blank signs, which permits put at each end of this wall |

- **Unfinished in 2014, so their finish is assumed:** the Clinton St towers and the south stair (drawn like Canal St's north tower), and four waterproofed wall parts on Clinton St (drawn as dark gray panels with a service door).
- **Signs:** only Verizon has lettering, in plain type: its blade sign is in the 2016 photo and its license at 1004 S Canal St is current. The other signs in that photo keep their colors without lettering, because T.J. Maxx's City license there was canceled (its other Chicago stores renewed theirs in October 2025), Pier 1's ended in 2021, and the farther ones can't be read. Dark blank signs elsewhere are assumed.
- Also assumed: furniture, plants, wear.
- **Left out:** Staples and Chase, the tenants' interiors, and cars.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/pack/ortho.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Roof, units, green roofs, decks, trees, beds, curbs, alley |
| `private/pack/ndsm.npy` and point samples | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | All heights, the walls' lines |
| `private/steven/canal-front-looking-south-2016-02.jpg` | Steven Vance, own photo | Steven Vance | Own photo, private | 2016-02 | Canal St from the north end; brick, storefronts, north tower, canopy, blade signs, planter rails |
| `private/steven/taylor-clinton-corner-2014-03.jpg` | Steven Vance, own photo | Steven Vance | Own photo, private | 2014-03 | The corner and all of Clinton St, under construction; window and panel layout, levels, both stairs, tower overhang |
| `private/steven/clinton-garage-2014-03.jpg` | Steven Vance, own photo | Steven Vance | Own photo, private | 2014-03 | The garage and the shops south of it; spandrels, columns, street wall, doors, south stair |
| `private/steven/clinton-storefront-sign-2014-03.jpg` | Steven Vance, own photo | Steven Vance | Own photo, private | 2014-03 | The shops by the north tower; panel rows, doorway, patterned brick piers |
| `private/steven/clinton-south-end-alley-2014-03.jpg` | Steven Vance, own photo | Steven Vance | Own photo, private | 2014-03 | The brick corner at the alley; panel rows, service door |
| (read only) | [Business licenses](https://data.cityofchicago.org/d/r5kz-chrr), 1000-1118 S Canal St | City of Chicago | Public data | Read 2027-01-01 | Which signs may have lettering |
| (read only) | [Building permits](https://data.cityofchicago.org/Buildings/Building-Permits/ydr8-5enu), 1004-1104 S Canal St, 513 W Taylor St, 1117 S Clinton St | City of Chicago | Public data | 2013-2025, read 2027-01-01 | Stories, garage levels, loading, signs, shops |
| (read only) | [OpenStreetMap](https://www.openstreetmap.org/way/405410176), ways 405410176 and 1131554418 | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Footprint to replace, tenants, canopy |
| (facts only, from search results) | [Power Construction](https://www.powerconstruction.net/projects/retail/maxwell?market=9), [Bucksbaum](https://www.bucksbaumrp.com/portfolio/the-maxwell-sold), [Malls.com](https://www.malls.com/malls/maxwell-shopping-center/) | Their publishers | Facts only, no image used | Searched 2027-01-01 | Architect, developers, 676 spaces, closed stores |

Open sources only: yes
