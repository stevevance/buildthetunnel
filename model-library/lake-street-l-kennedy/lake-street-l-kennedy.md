# The Lake Street 'L' over the Kennedy: Halsted St to Desplaines St

Built 2026-12-22 for Chicago Cityscape's Development Map. The CTA Green and Pink Lines' structure as it stands, x -138.5 to 157 (296 m).

Datum: y = 0 is 180.8 m NAVD88. Plan frame: x east, n north, metres from -87.6460, 41.8818.

## What's there

| Part | x | Structure |
|---|---|---|
| Bridge over Halsted | -135.5 to -108 | Two deep edge girders 14.6 m apart, on four columns, with cross girders between them |
| Ordinary street structure | -108 to -62.6, and 61 to 157 | A pair of laced steel columns at the curbs every 12-17 m, a cross girder, four girders under the tracks |
| Long bridge over the Kennedy and its ramps | -62.6 to 61.25 | Two edge girders 124 m long, cross girders every 14-17 m, trussed bracing, seven pairs of columns. Spans: 16, 18.5, about 24, 29, 15 and 20 m. Three pairs are skewed, up to 2.5 m |

- **Rail:** 6.6 m up at Halsted, 7.1 m over the expressway, 9.0 m at Desplaines (LiDAR). It climbs about 1.2% east of the expressway.
- **The line isn't parallel to the plan's x axis:** it runs 0.8 to 1.2 degrees north of east, so the columns drift 1.8 m north between x -62 and 59.
- **The red and grey pylons** behind the long bridge's middle ten columns belong to the Lake St road bridge. They hold lights, not the 'L'. `{ pylons: false }` leaves them out.

## Footings and headroom

Footings are buried to y = -0.12, so they reach flat ground, and their tops follow Lake St's hump over the expressway. The edge girders' undersides are about 4.9 m up at x 2, about 4.3 m over today's road. The girder depth is scaled from photos, so check it before relying on this.

## Assumed

- Columns read from the aerial are good to about 0.4 m; an elevated structure leans a little in it.
- Scaled from photos, about 10%: girder depths, column sizes, footings, pylons. The photos show laced columns on the street and plain ones on the long bridge.
- The third rail's side, the footwalk's planks, the bracing under the tracks, the cross-frames' members, two cables on the south side (seen, simplified).
- The four small railed platforms are in the aerial; what they carry wasn't clear, so they're empty.
- Paint and rust: cream as in the photos, the wear's pattern invented.
- Both cut ends: a plate closes the track girders 3 m past the last columns.
- There are no outer walkways: the aerial shows none.

## Sources

| Source | Terms | Used for |
|---|---|---|
| OpenStreetMap, 2026-12-22 | ODbL | Tracks, streets |
| ISGS IL_Cook_DSM_2022, IL_Cook_DTM_2022 (`refs/lidar.txt`) | Public | Rail and girder heights, street level |
| Cook County CookOrtho2025 (`refs/ortho-2025-grid.jpg`) | County's public service | Columns, girders, bracing, pylons |
| Eight photos in `private/`, 2017-2023 | The user's own, look only | Steelwork, columns, pylons, color |

| Photo | Page | Author | License, date | Used for |
|---|---|---|---|---|
| `refs/commons-20020420-09-kennedy-expy-lake-st-8107041861.jpg` | [Commons](https://commons.wikimedia.org/wiki/File:20020420_09_Kennedy_Expy_@_Lake_St._(8107041861).jpg) | David Wilson | CC BY 2.0, 2002-04-20 | The long bridge from the south-west |
| `refs/commons-20060421-07-cta-green-line-l-crossing-kennedy-expy-145071530.jpg` | [Commons](https://commons.wikimedia.org/wiki/File:20060421_07_CTA_Green_Line_L_crossing_Kennedy_Expy._(14507153056).jpg) | David Wilson | CC BY 2.0, 2006-04-21 | The long bridge's girders, columns and pylons; girder depth scaled from it |
| `refs/commons-20110111-15-lake-st-desplaines-st-5394254102.jpg` | [Commons](https://commons.wikimedia.org/wiki/File:20110111_15_Lake_St._@_Desplaines_St._(5394254102).jpg) | David Wilson | CC BY 2.0, 2011-01-11 | Street bents at Desplaines: laced columns, footings, knee braces, girders |
| `refs/commons-green-line-clinton.jpg` | [Commons](https://commons.wikimedia.org/wiki/File:Green_Line_@_Clinton.jpg) | Eric Allix Rogers | CC BY-SA 2.0, 2010-02-06 | Tracks, footwalk and railings near Clinton |
| `refs/commons-i-90-i-94-eb-at-lake-st-jbi-project-22-jan-2022.jpg` | [Commons](https://commons.wikimedia.org/wiki/File:I-90_%26_I-94_EB_at_Lake_St_-_JBI_project_-_22_Jan_2022.jpg) | AlphaBeta135 | CC BY 4.0, 2022-01-22 | Girder panels, bracing and a pylon from the expressway |
| `refs/commons-lake-st-south-view-at-i-90-i-94-jbi-project-23-oct-2021.jpg` | [Commons](https://commons.wikimedia.org/wiki/File:Lake_St_south_view_at_I-90_%26_I-94_-_JBI_project_-_23_Oct_2021.jpg) | AlphaBeta135 | CC BY 4.0, 2021-10-23 | Girder panels, bracing and a pylon from the expressway |
| `refs/commons-lake-st-south-view-at-i-90-i-94-jbi-project-26-dec-2021.jpg` | [Commons](https://commons.wikimedia.org/wiki/File:Lake_St_south_view_at_I-90_%26_I-94_-_JBI_project_-_26_Dec_2021.jpg) | AlphaBeta135 | CC BY 4.0, 2021-12-26 | Girder panels, bracing and a pylon from the expressway |

The City's street centerlines weren't compared: its data portal couldn't be reached (four tries). No news photos, Google Maps or Nearmap were used.

## Rebuild

`refs/fetch.py OUTDIR` (numpy, pillow) fetches the aerial and LiDAR.

## The check

Tier M, `--devmap --glb`: passed, 49,768 triangles, 19 materials.
