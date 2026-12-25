# Dearborn Tower

A condominium building at 1530 S State St, South Loop, Chicago: a concrete-framed cold storage warehouse, formerly Beatrice Foods', with a residential tower added on its roof. Architect of the conversion: Pappageorge Haymes, for State Street Development Corporation. The warehouse's own architect wasn't found.

Module: `dearborn-tower.js` (`buildDearbornTower`). It replaces OpenStreetMap way 153273213, which covers the warehouse, the tower standing on it and the low parking deck to the north.

## Where sources disagree

| Fact | Sources |
|---|---|
| Warehouse date | 1906 (architect); 1907 (listing sites) |
| Conversion | 1999 start, 2001 exit (JK Equities, an investor); 2001 on most listings |
| Floors | 18 (architect); 17 (OpenStreetMap, SkyDB) |
| Homes | 316 (architect); 317 (JK Equities) |
| Added floors | Seven (architect); photos show six above the warehouse roof, and the warehouse's top two floors look rebuilt |

## Measured

- Heights, from 2022 LiDAR samples 8 m by 3 m apart: warehouse roof 43.8 m, tower roof 65.0 m, penthouse 69.7 m, stair house 68.7 m, parking deck 6.1 to 9.2 m, canopy 5.8 m. The street is y = 0, about 180.3 m NAVD88.
- Plan, from the 2025 aerial, about 0.7 m either way on the roofs: tower outline, curved north wall, roof units, terraces, corner frame, brick slab, canopy, awnings.

## Scaled from photos

- Eight warehouse floors of 3.54 m above 15.5 m, and six tower floors of 3.53 m.
- Bays, windows, balconies, fins, colors and white panels on the south, west and east walls.
- The brick slab's top (75.5 m) and the cooling unit's (73.3 m), about 2 m either way.
- The mast's tip is set at SkyDB's 87 m for the building. That the figure means the mast is an inference.

## Assumed

- The north wall below its roof line, and the glass bay below the penthouse. No open photo shows them.
- The clock's place, size and face. The architect's text says the masonry tower has one; the one photo of its upper east side shows none.
- The parking deck's walls, and the west and north walls below 15.5 m.
- Storefront layout, canopy materials, furniture, plants, umbrellas, light grime.

## Sources

| File | Source | License, date | Used for |
|---|---|---|---|
| `refs/commons-state-at-16th-2004.jpg` | David Wilson from Oak Park, Illinois, USA, https://commons.wikimedia.org/wiki/File:Chicago_20041009_40_State_St._@_16th_St._(8599467598).jpg | CC BY 2.0, 2004-10-09 | South and east walls, State St, floor count |
| `refs/commons-saluki-2010.jpg` | vxla, https://commons.wikimedia.org/wiki/File:Amtrak%27s_Saluki_on_the_St._Charles_Air_Line.jpg | CC BY 2.0, 2010-05-01 | West wall, corner frame, fins, balconies |
| `refs/commons-cn-grain-train-2025.jpg` | G Pei, https://commons.wikimedia.org/wiki/File:CN_grain_train_in_Chicago_(Surprise_Run).jpg | Public domain, 2025-09-01 | South wall, white panels, concrete color |
| `refs/commons-cn-ic-5637-2010.jpg` | vxla, https://commons.wikimedia.org/wiki/File:CN_IC_5637_at_16th_Street_Junction_(5192962128).jpg | CC BY 2.0, 2010-11-20 | West wall, corner frame |
| `refs/commons-15th-wabash-2004.jpg` | David Wilson from Oak Park, Illinois, USA, https://commons.wikimedia.org/wiki/File:20041009_96_southwest_near_15th_St._%26_Wabash_Ave._(8635284963).jpg | CC BY 2.0, 2004-10-09 | Brick slab, mast, penthouse glass |
| `refs/commons-17th-l-2011.jpg` | David Wilson from Oak Park, Illinois, USA, https://commons.wikimedia.org/wiki/File:20110327_24_CTA_South_Side_L_@_17th_St._(5927466597).jpg | CC BY 2.0, 2011-03-27 | South wall, bays, storage floors |
| `private/pack-lidar/ortho.jpg` | Cook County, CookOrtho2025 | County imagery, 2025 | Plan and roofs |
| `../st-charles-air-line/refs/lidar-east.csv` | Illinois State Geological Survey, Cook County LiDAR | 2022 | Heights |
| None | OpenStreetMap, way 153273213 | ODbL, read 2026-12-24 | Outline |
| None | https://www.pappageorgehaymes.com/projects/dearborn-tower/ | Text only, read 2026-12-24 | History, architect, floors, design |
| None | https://jkequities.com/project/dearborn-tower-chicago-il-2/ | Text only, read 2026-12-24 | Dates, homes |
| None | https://www.skydb.net/building/854150783/dearborn-tower-chicago/ | Search summary only; the page refused to load | 87 m, 17 floors, 2001 |

The architect's own project photo was not opened or used: it is a photo, not a rendering, so it needs permission.

## Notes

- The State's LiDAR server timed out for this site's pack, so `pack-lidar` has no height grid.
- The existing St. Charles Air Line model overlaps the foot of this building's south wall: some of its geometry, up to 5.9 m high, reaches about 5 to 6 m inside the wall. This wall follows the aerial, OpenStreetMap and LiDAR, so the overlap comes from the Air Line model. The two haven't been drawn together.
- Left out: signs, vehicles, parking stripes, the drive and lawn north of the building.
