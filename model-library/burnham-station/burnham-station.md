# Burnham Station

A ten-story condominium building at 61 W 15th St, at Clark St, South Loop, Chicago. Architect: Stanley Tigerman of Tigerman McCurry Architects, for JDL Development. Its ends step back one floor at a time, and nearly every step is a terrace.

Module: `burnham-station.js` (`buildBurnhamStation`). It replaces OpenStreetMap way 153273202 only.

**No second Burnham Station tower was found.** The same development includes the townhouses east of this building (47 to 59 W 15th St), which OpenStreetMap maps separately. They are not drawn.

## Where sources disagree

| Fact | Sources |
|---|---|
| Date | 2000 (most listings); 1998 (others); US Modernist lists "The Dearborn Park Apartments" at this address, 1990. The developer's company was formed in September 1997 (2007 appellate ruling), so 1990 can't be the finish |
| Homes | 72 (two listing sites); 75 (Domu); 157 (Homes.com, which may count more than this building). Not settled |
| Floors | 10 (listings); 11 (OpenStreetMap). The model has a base and nine floors, plus the mechanical penthouse |
| Height | No published figure found; LiDAR gives 31.9 m to the roof and 36.5 m to the penthouse roof |

## Measured

- Heights, from 2022 LiDAR samples 8.3 m by 3.3 m apart. y = 0 is Clark St, about 179.0 m NAVD88. Each terrace is 3.01 m above the last.
- Plan, from the 2025 aerial, about 0.5 m either way: steps, terraces, white roof, penthouse, cooling well, roof units, the low east deck.

## Scaled from photos

- 24 by 8 bays, concrete ribs and caps, window divisions, dark panels, louvers, colors, brick base, the tall brick wall on the east deck.
- The west wall's 25 balconies. Those in the lower south part of the wall are read through a tree and are less certain.
- Four balconies seen on the east wall are in the same bays as on the west, so the east repeats the west pattern.
- The base's height (4.8 m) follows from the floor spacing; the low deck's shadow agrees with it.

## Assumed

- The other east balconies, and the north wall below its terraces (copied from the south).
- The entrance's form and canopy, the garage door and its place, and the brick below the east deck.
- Furniture, plants, trees' sizes, party fences' heights, light grime.
- Flat ground. The lane east of the building is really about 2 m above Clark St.

## Sources

| File | Source | License, date | Used for |
|---|---|---|---|
| `refs/commons-cn-5503-2010.jpg` | vxla, https://commons.wikimedia.org/wiki/File:CN_5503_%26_CN_9610.jpg | CC BY 2.0, 2010-05-31 | South and east walls, terraces, panels, penthouse |
| `refs/commons-clark-18th-2003.jpg` | David Wilson from Oak Park, Illinois, USA, https://commons.wikimedia.org/wiki/File:20030314_17_Clark_St._near_18th_St._(5599268458).jpg | CC BY 2.0, 2003-03-14 | South wall, base, brick wall |
| `refs/commons-clark-jct-2009.jpg` | David Wilson from Oak Park, Illinois, USA, https://commons.wikimedia.org/wiki/File:20090428_04_Clark_Jct.,_Chicago_(39920321525).jpg | CC BY 2.0, 2009-04-28 | West wall's base, south steps |
| `refs/commons-16th-street-tower-2010.jpg` | vxla, https://commons.wikimedia.org/wiki/File:16th_Street_Tower_(5192339791).jpg | CC BY 2.0, 2010-11-20 | West wall, balconies |
| `refs/commons-cn-ic-5637-2010.jpg` | vxla, https://commons.wikimedia.org/wiki/File:CN_IC_5637_at_16th_Street_Junction_(5192962128).jpg | CC BY 2.0, 2010-11-20 | West wall, balconies |
| `refs/commons-gr-pei-54823201977.jpg` | GR_Pei, https://commons.wikimedia.org/wiki/File:GR_Pei_-_54823201977.jpg | Public domain, 2025-09-30 | Ribs, windows, balconies up close |
| `private/pack-lidar/ortho.jpg` and `../wells-wentworth-connector/private/pack-clark/ortho.jpg` | Cook County, CookOrtho2025 | County imagery, 2025 | Plan and roofs |
| `../st-charles-air-line/refs/lidar-east.csv`, `lidar-grid.csv` | Illinois State Geological Survey, Cook County LiDAR | 2022 | Heights |
| None | OpenStreetMap, way 153273202 | ODbL, read 2026-12-24 | Outline, neighbors |
| None | https://caselaw.findlaw.com/court/il-court-of-appeals/1300351.html | Text only, read 2026-12-24 | Developer, architect, 1997 |
| None | https://bestchicagoproperties.com/neighborhoods/south-loop/burnham-station-condos/, https://www.domu.com/chicago/central/dearborn-park/burnham-station, https://www.homesbymarco.com/subdivisions/aspen_burnham_station_in_chicago_il | Text only, read 2026-12-24 | Floors, homes, dates |
| None | https://www.usmodernist.org/tigerman.htm | Text only, read 2026-12-24 | Architect, address |
| None | Homes.com and Dreamtown | Search summaries only; the pages refused to load | Homes, dates |

The architect's project photo was not opened or used.

## Notes

- The State's LiDAR server timed out for this site's pack, so `pack-lidar` has no height grid.
- The nearest exported geometry, the St. Charles Air Line, starts about 8 m south of this model's trees.
- Left out: signs, vehicles, the townhouses, the lane east of the building.
