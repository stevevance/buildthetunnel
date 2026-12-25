# Millennium Park Plaza, 151-155 N Michigan Ave, Chicago

The 40-story apartment and office tower between Michigan Ave and Beaubien Ct, opened in 1982 as Doral Plaza, with the three-story shop
building added on its Randolph St end in 2023-24. Drawn as it stands, for Chicago Cityscape's Development Map. Built 2026-12-24.

- Module: `millennium-park-plaza.js`. Exports `buildMillenniumParkPlaza({ THREE, origin })`, `MILLENNIUM_PARK_PLAZA_CENTRE`,
  `MILLENNIUM_PARK_PLAZA_BBOX`, `millenniumParkPlazaBuildingFootprints(origin)` and `millenniumParkPlazaSite(origin)`.
- y = 0 is the Michigan Ave and Randolph St sidewalk, the level of the main entrance. `michigan-150-n` across the street measured that
  sidewalk at 181.24 m NAVD88; this model reuses the figure. The lower streets aren't drawn.
- 6,362 triangles, 23 materials.

## The three OpenStreetMap shapes

| Way | What it is | Here |
|---|---|---|
| 127107026 | The tower, with a low block at its Lake St end | Drawn, replaced |
| 228971614 | The 2023-24 addition at Randolph; a shop called Bye Bye Chicago is mapped in it | Drawn, replaced |
| 234499258 | Millennium Station and the Pedway: `layer=-1`, `location=underground` | Left out, not replaced |

## Facts

| What | Value | Source |
|---|---|---|
| Former name | Doral Plaza | SkyscraperPage; Chicago Reader (search excerpt; the page itself wouldn't load) |
| Architect | Martin Reinheimer (Reinheimer & Associates) | The same two |
| Year | Finished 1982 (the Reader says 1981) | The same two |
| Floors, height | 40; roof 400 ft (122 m), marked unconfirmed | SkyscraperPage; OpenStreetMap has 40 and 122 m |
| Homes | Not confirmed. A search excerpt of an old YoChicago listing says 550; that source isn't allowed, so it isn't used | None |
| Addition | Lamar Johnson Collaborative; three stories; 74 ft; on the site of a one-story restaurant | Chicago YIMBY, 2022-23 |

## Measured

| What | Value | From |
|---|---|---|
| Outlines | Tower about 21 by 91 m, addition about 21 by 25 m | OpenStreetMap |
| Main roof, parapet | 117.5, 118.4 m | 2022 LiDAR (most returns 116.5-118.5) |
| Penthouse | 123.5 m | 2022 LiDAR |
| Low north block | 7.5 m high, 6.7 m deep | 2022 LiDAR |
| Roof dome (14.3 m across), penthouse, terrace, chillers | Places and sizes | Cook County aerial |

## Scaled from photos (about 0.3 m low down, 1 m along the far end of Michigan)

The 2025 photo's camera was worked out from six corners of the outline; the model overlays it closely (`stills/ref-1.png`).

- Shop floors to 9.3 m; six office floors of 3.48 m; an open level from 30.6 to 32.8 m; 31 apartment floors of 2.64 m; a glazed top floor.
  With the shop floor counted as one, that is 40.
- South face: concrete panels, four window strips, fins, pale band and office glass, from the 2010 and 2012 photos.
- Michigan side: piers every 22 m, and the shallow bays with slanted ends over the open level.
- Addition: terrace 10.8 m, roof edge 14.45 m, housings 17.6 and 18.8 m. Those are lower than the published 74 ft (22.6 m); no photo
  shows anything that high, so the photo was followed.

## Assumed

- The north face copies the south, and Beaubien copies Michigan (one photo shows only its edge, with similar ribs).
- Beaubien's ground floor and the low north block's walls; the addition's Beaubien side.
- How far the bays stand out (0.4 m), and the bay at the Lake St end.
- Heights of the small roof units and how much the dome rises (the LiDAR's highest return there is 119.3 m).
- The exact place of the entrance canopy, door details, blinds, window tones, light grime.

Left out: signs, satellite dishes, people, trees, street furniture.

## Sources

| File | Source | License, date | Taken from it |
|---|---|---|---|
| `private/osm-buildings.json` | OpenStreetMap, through Overspan | ODbL | Outlines, tags |
| `private/pack-lidar/` | ISGS 2022 Cook County LiDAR; Cook County orthophoto | Public; kept private | Heights, roof |
| `refs/from-southwest-2025.jpg` | AlphaBeta135, https://commons.wikimedia.org/wiki/File:No_Kings_protest_in_Chicago_135317.jpg | CC0, 2025-06-14, cropped to the buildings | Michigan side, addition, floor heights, colors |
| `refs/michigan-from-south-2010.jpg` | Vincent Desjardins, https://commons.wikimedia.org/wiki/File:Chicago_(ILL)_Downtown_N_Michigan_Ave_%22_The_Magnificient_Mile_%22_(4824462496).jpg | CC BY 2.0, 2010-06-09 | South face, top floor, floor count |
| `refs/south-face-lookup-2012.jpg` | Augustin Liviu, https://commons.wikimedia.org/wiki/File:Chicago_-_panoramio_(49).jpg | CC BY-SA 3.0, 2012-05-13 | Fins, panel joints, cut corners |
| `refs/southeast-corner-2017.jpg` | Brian Crawford, https://commons.wikimedia.org/wiki/File:Sky_(31772399920).jpg | CC BY-SA 2.0, 2017-01-05 | Southeast corner, edge of the Beaubien side |
| `refs/michigan-sidewalk-2020.jpg` | Wanderingpeacock, https://commons.wikimedia.org/wiki/File:Michigan_Ave_2.jpg | CC BY-SA 4.0, 2020-03-22 | Street level, shop fronts; shows the restaurant since replaced |

Read for facts only: https://skyscraperpage.com/cities/?buildingID=42601 and Chicago YIMBY's articles of June 2022, May 2023 and August 2023.
Their pictures weren't used. The Mapillary photos on Commons near this corner (user juvie96, 2020-01-27) weren't opened: they need the
user's permission. `private/commons.py` is the photo search and `private/commons.json` its results.
