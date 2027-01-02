# Pullman National Historical Park, 610 E. 111th St. (`pullman-national-historical-park`)

Made: 2027-01-01. Last changed: 2027-01-01.

For Chicago Cityscape's Real-Time Development Map (`js/models/pullman-national-historical-park.js` there). Standalone: not in the film.

Open sources only: yes

`groundElevationNAVD88_m`: 180.4 (the lawn and courts round the buildings; 111th St. is 179.8, Cottage Grove Ave. 180.0).

## Notes

- **The Rear Erecting Shop's condition is unverified after spring 2025.** In December 2024 the state's Capital Development Board ordered
  emergency stabilization with some demolition. The county aerials of 2021 to 2025 show all four walls and the steel standing; 2025's
  also shows scaffolding along the north wall, towers on the east wall and pallets of salvaged brick in the yard. Nothing newer was
  found. Check before relying on it.
- **Flat ground.** The Front Yard is a detention pond about 1.4 m deep (2022 LiDAR). The map's ground is flat, so it is drawn level.
- **Ghost frames.** The aerials' shadows show posts, rails and curved tops in two runs (z -168 to -157 and -154 to -137), with three
  short frames turned out from the line; the 2022 surface model gives the height. The exact pattern is ours.
- **The entrance from 111th St.** The aerial shows a curved wall, posts and a tall open frame; their design is assumed.
- **OpenStreetMap's outline** of the clock tower building and North Wing (way 210701534) is 3-4 m west of the LiDAR. The LiDAR is used.
- **Hotel Florence** (#43) is south of 111th St. This model stops at the street's north curb, z 70.

The module's header comment:

```
Pullman National Historical Park, 610 E. 111th St., Chicago: the Administration Clock Tower Building (Solon S. Beman, 1880;
burned 1998, rebuilt by 2005; visitor center since 2021), the North Wing of the Front Erecting Shops, the roofless Rear
Erecting Shop, and the grounds between them (landscape by Site Design Group). As it stands. Made for Chicago Cityscape's
Real-Time Development Map; standalone, not in the film.

Drawn: the clock tower with its four dials, belfry, spire and mast; the two pavilions, chimneys, mansard and dormers; the
freestanding arched wall; the North Wing with its roof monitors and corner pavilion; the Rear Erecting Shop's four walls,
dividing wall and standing steel; and (option `landscape`) the Front Yard, the Transfer Pit, the "ghost frames", the slab of
the lost south wing, the east plaza and lawn, the 111th St. entrance, the trees.

NOT DRAWN: the 2025 repair scaffolding and brick pallets at the Rear Erecting Shop; the parking lot and service drive; the
wooded corner on the north-east; the Front Yard's dip (a detention pond 1.4 m deep: the map's ground is flat); the park's
signs; the streets; Hotel Florence, south of 111th St.

Coordinates: local metres, x east, y up, z south, about PULLMAN_NATIONAL_HISTORICAL_PARK_CENTRE; correct for any origin. y = 0
is 180.4 m NAVD88, the lawn and courts round the buildings. Built in the buildings' frame, turned 0.75 degrees:
x = u cos + w sin, z = -u sin + w cos.

MEASURED (USGS Cook County LiDAR, flown April-May 2017; refs/lidar-heights.png)
  - Tower: centre u -29.55, w -87.5, 6 m square; brick to 25.7, belfry 32.3-33.8, spire to 40.9, mast 48.9 m.
  - Pavilions: eaves 13.2, ridges 21.0 m. Links: 16.6 and 20.1. Rear part: eaves 12.2, flat roof 16.7, dormers 15.6 m.
  - Chimneys: 23.8 m by the tower, 21.3 on the pavilions, 18.5 at the east.
  - North Wing: u -26.5 to -0.1, w -193.3 to -102.8; eaves 7.1, flat top 11.0, monitors about 13; corner pavilion 9.9, 14.1, 17.1 m.
  - Rear Erecting Shop: u 23.9 to 81.4, w -42.6 to 17.4, dividing wall w -12.6; west wall 7.4, 5.0 and 9.4, east 8.9, gables 9.5-11.8 m;
    a steel frame every 5.8 m, trusses at 7-11 m.
  The ghost frames' line and height (x 21.3, up to 4.7 m) and the entrance frame (5.2 m) are the 2022 county surface model's.
FROM THE AERIALS (Cook County, 2021-2025): every walk, bed, paver strip and slab; roof colours and boxes; the boulders; where trees are.
FROM PHOTOS (Wikimedia Commons: Atonarks 2024, Matthew Dillon 2019, Jillmurtagh 2014 and 2016, Loco Steve 2010): windows, hoods, entrance, corbels,
  clock stage, belfry, colours; the North Wing's boarded bays; the Rear Erecting Shop's south wall; PULLMAN by the entrance.
ASSUMED: the east and north walls' windows and doors, like the south's (no open photo); the Rear Erecting Shop's openings on the
  north, east and west; the ghost frames' exact pattern; the design of the entrance frame, posts and wall; the plant species.
  The Rear Erecting Shop is drawn as it stood in spring 2025: emergency stabilization was under way and nothing newer was found.

Tier M: 58,924 triangles, 31 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| `refs/lidar-heights.png` (ours, from the point cloud) | every wall, roof and height; [USGS_LPC_IL_4County_Cook_2017_LAS_2019](https://s3-us-west-2.amazonaws.com/usgs-lidar-public/USGS_LPC_IL_4County_Cook_2017_LAS_2019/ept.json) | U.S. Geological Survey | public domain | April-May 2017 |
| not saved: [IL_Cook_DSM_2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer) and IL_Cook_DTM_2022 | ghost frames, entrance frame, the Front Yard's depth | Illinois State Geological Survey, Cook County | public | 2022 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer) and 2021-2024 | walks, paving, beds, slab, roofs, trees; the Rear Erecting Shop year by year | Cook County GIS | county public imagery | 2021-2025 |
| not saved: [Pullman NHP Factory Building](https://commons.wikimedia.org/wiki/File:Pullman_NHP_Factory_Building.jpg) | the clock tower building from the south-west, the North Wing's west side, PULLMAN | Atonarks | CC BY-SA 4.0 | 2024-05-05 |
| not saved: [Pullman National Monument (50225200281)](https://commons.wikimedia.org/wiki/File:Pullman_National_Monument_(50225200281).jpg) | the Rear Erecting Shop's south wall | Matthew Dillon | CC BY 2.0 | 2019-12-24 |
| not saved: [1 Pullman National Monument](https://commons.wikimedia.org/wiki/File:1_Pullman_National_Monument,_Chicago,_Illinois.jpg) | the clock tower building's south side | Jillmurtagh | CC BY-SA 4.0 | 2016-06-01 |
| not saved: [2 Pullman National Monument](https://commons.wikimedia.org/wiki/File:2_Pullman_National_Monument,_Chicago,_Illinois.jpg) | the west front | Jillmurtagh | CC BY-SA 4.0 | 2014-09-20 |
| not saved: [Pullman Clock Tower, Arcade Row](https://commons.wikimedia.org/wiki/File:Pullman_Clock_Tower,_Arcade_Row_-_Chicago_-_panoramio.jpg) | the west front | Loco Steve | CC BY 3.0 | 2010-12-20 |
| not saved: [way 1093926199](https://www.openstreetmap.org/way/1093926199), [210701534](https://www.openstreetmap.org/way/210701534), [244980704](https://www.openstreetmap.org/way/244980704) | the curving walk; outlines, to check the LiDAR | OpenStreetMap contributors | ODbL | January 2027 |

## Views

`node tools/model-views.mjs --model pullman-national-historical-park --check --tier M --devmap --expect 186,279,48.9` (in the film's
folder), plus `sw=-62,9,-45@-26,13,-84@42` (the 2024 photo's side), `shop=14,26,48@50,3,-10@52`, `ghost=8,5,-140@22,2,-152@60` and
`air=-110,95,70@-5,0,-60@48`.
