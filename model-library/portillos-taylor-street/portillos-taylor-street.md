# Portillo's, 520 W Taylor St

Made: 2027-01-01. Last changed: 2027-01-01.

A two-story, ground-up Portillo's restaurant with a drive-through, opened May 31, 2016, on its own lot on the north side of Taylor St between Clinton and Canal Sts, Chicago. Jarrett J. Jensen is the architect on the building permit; Novak Construction built it. The model shows it as it stood in the county's 2025 aerial.

**Its size, heights, roof and lot are measured. What its walls look like is assumed:** no open photo of this building was found, and the articles' sites could not be reached.

## Elevation

`y = 0` is the lot at the main entrance, 181.6 m NAVD88. **On a flat map at 180.8 m (the base of `canal-street-viaducts`), lift it 0.8 m.**

| Place | NAVD88 (m) | y (m) |
|---|---|---|
| Clinton St walk, west edge of the lot | 180.7-180.8 | -0.8 |
| Lot at the building | 181.55 | 0 |
| Lot at the southeast corner | 183.1 | +1.5 |
| Taylor St walk, west to east | 180.9-183.7 | -0.7 to +2.1 |
| Canal St walk | 184.1 | +2.5 |
| Strip north of the lot, west to east | 180.3-178.3 | -1.3 to -3.3 |
| Service roof, main roof | 187.0, 188.8 | +5.4, +7.2 |
| Parapets | 189.3, 190.65 | +7.7, +9.05 |
| Entrance front, the highest part | 192.6 | +11 |

## Options

- `parking: false` takes off the cars, stall lines and accessible-stall marks.
- `drop: true` takes the north retaining wall down to the strip beside the lot. By default it stops at a flat map's ground.

## Notes

- **Edges:** Canal St's wall, rail and walk, and Taylor St's north walk, belong to `canal-street-viaducts`. This lot stops at their lines: that model's Canal St wall is 0.6 to 1 m east of the real one, so the hedge bed here is that much wider. Clinton St, the strip to the north and its sheds are left out.
- **Measured** (2022 LiDAR, 2025 aerial; about 0.3 m in plan, 0.1 m in height): main block 40.3 x 20.5 m, turned 1.4 degrees; the two patios; the entrance front and canopy; the east wing; roof levels, units and ducts; lanes, curbs, stalls, pavers, beds, trees, hedges; trash enclosure; places and sizes of the pole and monument signs. OpenStreetMap's outline is about 1.5 m too far west and north, so it is used only for `replaces`.
- **Walls, side by side:** brick, precast and a cornice are named in articles; their color, windows, doors and layout are assumed on all four sides. The drive-through window is assumed to be on the north, where cars stand against the wall in the aerial.
- **The east wing** is read as a covered stair, because its roof falls 2.5 m over 4.4 m towards a paved landing. Not confirmed.
- **The west patio** is under the sloping metal roof. Glazed bays between brick piers are assumed.
- **Signs:** permits put letters on the south, east and west walls, a double-faced pole sign at the southeast, a monument sign at the southwest, a menu at the northeast and small signs reading ENTER, EXIT, DRIVE THRU and NO RIGHT TURN / EXIT. The permits don't give the big signs' words: the restaurant's name in a plain typeface, not its logo, is assumed, and so are all colors and exact places on the walls. The menu has no readable words.
- **Also assumed:** light strip color, iron fences' design, light poles' exact places and heights, patio furniture, benches, bollards, small planting, bins, vehicles, wear.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/pack/ortho.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Roof, lot, lanes, stalls, trees, cars |
| `private/pack/ndsm.npy` and a read of [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | 2022 LiDAR | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | All heights, ground, plan |
| `private/pack/osm.json` | [OpenStreetMap way 558366726](https://www.openstreetmap.org/way/558366726) | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Outline, for `replaces` only |
| (read only) | [City of Chicago building permits](https://data.cityofchicago.org/d/ydr8-5enu): 100608907, 100626771, 100626869, 100626870, 100626885, 100626889, 100626891, 100627081 to 100627093, 100637561, 100639272 | City of Chicago | Public record | 2015-2016 | Architect, contractor, two stories, elevator, signs, light strip |
| (facts only, from search results) | [REjournals on Novak's completion](https://rejournals.com/novak-completes-construction-on-new-portillos-location-in-chicagos-south-loop/), [Time Out](https://timeout.com/chicago/blog/chicagos-second-portillos-location-opens-tuesday-and-it-has-a-patio-052616) | REjournals; Time Out | Facts only, no image used | 2016-2017 | Brick veneer, cornices, precast panels, two patios, drive-through window |

Open sources only: yes
