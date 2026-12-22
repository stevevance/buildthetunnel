# Ore walls at Steelworkers Park (`steelworkers-park-ore-walls`)

The concrete ore-yard walls of U.S. Steel South Works, off E. 87th St at the lake, as they stand today, for Chicago
Cityscape's Development Map, with the ground at their feet, the climbing wall and its plaza, and the path beside them. Not in
any film.

| File | Draws |
|---|---|
| `steelworkers-park-ore-walls.js` | The walls' massing, the broken stump, the fallen slabs and rubble; the exports |
| `parts/facade.js` | Concrete textures, the climbing wall's fittings, end block openings, steel, loose concrete and weeds on the tops |
| `parts/grounds.js` | The yards' ground, the path, the plaza and its furniture, the planting |
| `parts/dims.js` | Every shared dimension, each marked measured, estimated or assumed |

Not drawn: the lawn, the "Tribute to the Past" sculpture, the lake edge, the road north of wall D, any sign lettering.

## Notes

- y = 0 is 180.5 m NAVD88, the concrete path at the walls' east end. The ground itself is drawn a little above it.
- **The map is flatter than the place.** The two yards between the walls are pits at 177.5 m, 3 m below the path, so from
  inside a yard the high walls stand 12.4 m (41 ft); from the plaza they stand 8.7 m (28 ft). The model draws flat ground and 9.4 m.
  `pits: true` takes the walls' feet down to the yards.

| Measured | Value | From |
|---|---|---|
| High wall A (south, with the climbing wall) | x -391 to 381.6 (773 m), top 189.85 m | LiDAR DSM; ends agree with OSM within 1 m |
| High wall B (north) | x -389.5 to 381.6 (771 m), top 190.02 m | LiDAR DSM |
| Thickness | 2.4 m at the top, 5.4 m at y = 0, both faces leaning 0.16 m per m | LiDAR cross-sections (+-0.3 m); lean seen in photos |
| Breach | x 315.6 to 347 in both; A keeps a stump 1 to 6 m high, B is open | LiDAR, aerial |
| Buttresses, B's south face | every 7.26 m, x -342 to -22 | LiDAR |
| Low walls C and D | 686 m, top 186.2 m; D bends south-east and falls away | LiDAR |
| Low wall E | x 167.5 to 321, top 185.9 m | LiDAR |
| Cross wall, west end | x -375.6, top about 185.3 m (+-0.5, under trees) | LiDAR, aerial |

Published figures: "30-foot ore wall" (Nature in Chicagoland), "thirty- to forty-foot-high" (South Side Weekly) and
"2,000-foot-long" (Bloomberg). The first two fit; the LiDAR gives 2,535 ft of length.

**Slabs in B's breach:** outlines measured from the aerial, tops simplified from the LiDAR (+-0.5 m). Two of them, and most of
the spill, really lie below y = 0 in the yard, and are raised to show on flat ground.

**Estimated from photos:** the rounding of the walls at the breach, and the climbing wall's frame, planks and hold area (`CLIMB`).

### Assumed

- **Walls:** the shape of the lumps on the stump, each small block's place and size, the depth of four joints, the low walls'
  thickness to +-0.3 m and their face color.
- **Concrete:** pour-joint spacing on the faces (5.2 m) and where the stains and streaks fall.
- **Climbing wall:** each hold's position and color.
- **End blocks:** the size of the openings.
- **On the walls:** the number and places of the bent bars, and the loose concrete and weeds on the tops.
- **Plaza:** the shade structure's height (3.3 m) and framing, and the sizes of the furniture. The bike rack is on a small pad
  the aerial shows at x 376.4, z 55.7; that the pad is the rack's is a reading of the aerial and `cpd-ore-wall.jpg`.
- **Planting:** every plant's place, size and species.

## Sources

| File | What it shows | Author, license, date |
|---|---|---|
| `refs/aerial-cook2025-west.jpg`, `-east.jpg`, `-breach.jpg` | Plan of all the walls; `-breach` is the east end, climbing wall, plaza and path | Cook County, CookOrtho2025, spring 2025 (`refs/fetch-aerials.mjs`) |
| `refs/lidar-dsm-2022.png` | Surface heights, 181 to 193 m black to white: west half above, east half below | ISGS IL_Cook_DSM_2022, own plot |
| `refs/lidar_grid.py`, `refs/measure-lidar.py` | How the numbers were measured. Need `DTM.tif` and `DSM.tif` beside them (below) | own |
| `refs/flickr-raedmansour-49417889961.jpg`, `-49418103637.jpg` | One of the sculpture and one of the lake edge, 2019-12-25: planting and season only, not the walls | Raed Mansour, CC BY 2.0, `https://www.flickr.com/photos/raedmansour/<id>` |
| `private/cpd-ore-wall.jpg` | A's breach, the plaza, benches and bike rack, looking north-west | Chicago Park District, climbing wall page |
| `private/cpd-climbing.jpg`, `private/cpd-patrons.jpg` | Climbing wall close up: concrete, holds, planks, belay frame | Chicago Park District, same page |
| `private/ssw-ore-walls.jpg` | An east end block, steel channels, the path with its flangeways | Lizzie Smith, South Side Weekly, 2019 |
| `private/wttw-01.jpg` | The climbing wall square on, from the south | WTTW, interactive.wttw.com/node/19070 |
| `private/wttw-02.jpg`, `-03.jpg` | A's stump and broken end; the climbing wall looking east | WTTW, same page |
| `private/wttw-04.jpg` | The sculpture (not drawn) | WTTW, same page |

Also OpenStreetMap ways 243740070 to 243740074 (the walls, tagged "Ore wall") and 242286941, 242286945, 243740075, 243740076
(paths). LiDAR rasters: `exportImage` on ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022`, bbox
455120,4620930,456060,4621110 in EPSG:26916, size 1880,360, F32 TIFF, nearest neighbour. No openly licensed photo of the walls
was found on Wikimedia Commons or Flickr.
