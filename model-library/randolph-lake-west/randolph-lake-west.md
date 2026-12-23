# Randolph to Lake, west side of the Kennedy Expressway

Five existing buildings in Chicago's West Loop, in one model for Chicago Cityscape's Development Map; not in a film. Module: `randolph-lake-west.js` (`buildRandolphLakeWest`).

| Building | Floors | Built | Permit |
|---|---|---|---|
| City View Tower, 720 W. Randolph St | 13 | 2002-2003 | older than the permit data |
| 730 W. Randolph St | 6 | 1888 (Assessor) | - |
| 732 W. Randolph St (Hirsch MPG) | 9: eight in brick, a metal-clad one on the roof | 2022-2023 | 100810308 (2020-03-06), revised by 100886552 |
| Lake Street Studios, 727 W. Lake St (Harley Ellis Devereaux) | 10, 61 studios | 2014-2015 | 100515166 (2013-10-29) |
| The Parker, 730 W. Couch Pl (Booth Hansen) | 29, 247 homes, 3 garage floors | 2015-2016 | 100582044 (2015-02-19) |

Floors match the permits. The three low storefront buildings at Randolph and Halsted (736 to 740 W. Randolph) and East Bank Storage, north of Lake St, aren't in it.

## Position

- Plan units are metres from the north-west corner of City View Tower's lot (-87.6468198, 41.8850489), turned with the lots: 0.3 degree along the streets, 1.2 degrees across them.
- `refs/plan-vs-aerial-2025.jpg`: yellow, the County's 2025 parcels; pink, this model's walls; on the County's 2025 aerial. Roofs lean a little outward in the aerial, most at The Parker.
- Walls stand on or inside the lot lines. City View Tower's bays reach 24.75 m east of the lot's west line; the lot is 24.5 to 24.8 m wide.
- y = 0 is the ground beside the buildings, 180.8 m NAVD88 (2022 LiDAR).

## Measured, scaled, assumed

- **Measured (2022 LiDAR, above the ground):** City View Tower's setbacks 33.4 and 36.4 m, main roof 39.7 m, penthouse 45 m; 730 W. Randolph 25.1 m; Lake Street Studios' roof 30.3 m, north part 33.4 m, stair head 34.4 m; The Parker's decks 15 and 19 m. The Parker's top, 96 m: Council on Tall Buildings; the 2018 LiDAR agrees (the 2022 one misses the tower).
- **Scaled from a photo:** 732 W. Randolph, newer than the LiDAR. In the August 2025 photo its parapet is 8.0 m above 730's (26.2 m), with City View Tower's 33.5 and 40.2 m levels as the scale: 34.2 m, and about 39 m at the penthouse, give or take 0.7 m. That's 4.16 m a floor.
- **From photos:** windows, bays, balconies, brick patterns, the blue, white and copper panels, roofs and decks.
- **Assumed:** 732 W. Randolph's west windows (from the architect's 2020 rendering) and north ones; 730 W. Randolph's north windows and street level; City View Tower's shopfronts, canopy and alley base; the balconies on The Parker's north side (its south and west ones are in photos) and its street level; part of the stripe order on Lake Street Studios' west wall; plants, furniture, cooling units, light aging.
- **Sides:** the expressway sides are in clear photos. No photo shows the alley side of the Randolph St buildings, except City View Tower's from afar, or The Parker's Lake St side close up.
- **Left out:** business names, building signs, house numbers, the parking lot and trees between Lake Street Studios and the expressway slope.

Window bars, panel joints and the glass tower's panels are painted, so they don't shimmer from a distance.

## Sources

Files marked private aren't in the repository.

| What | Where | Date | License | Used for |
|---|---|---|---|---|
| `refs/view-north-from-madison-west-side-2021-09.jpg`, AlphaBeta135 | https://commons.wikimedia.org/wiki/File:Madison_St_north_view_at_I-90_%26_I-94_WB_-_JBI_project_-_25_Sep_2021.jpg | 2021-09-25 | CC BY 4.0 | City View Tower's south side, The Parker |
| `refs/view-north-from-madison-2021-12.jpg`, AlphaBeta135 | https://commons.wikimedia.org/wiki/File:Madison_St_north_view_at_I-90_%26_I-94_-_JBI_project_-_26_Dec_2021.jpg | 2021-12-26 | CC BY 4.0 | 730 W. Randolph, The Parker |
| `refs/view-south-from-fulton-2021-10.jpg`, AlphaBeta135 | https://commons.wikimedia.org/wiki/File:Fulton_St_south_view_at_I-90_%26_I-94_-_JBI_project_-_23_Oct_2021.jpg | 2021-10-23 | CC BY 4.0 | North sides |
| `refs/view-north-from-monroe-2025-08.jpg` and its crop `refs/randolph-2025-08-crop.jpg`, Dough4872 | https://commons.wikimedia.org/wiki/File:I-90-I-94_WB_from_Monroe_Street_Chicago_overpass.jpeg | 2025-08-23 | CC BY-SA 4.0 | 732 W. Randolph's height, front, penthouse |
| Lake Street Studios project pictures, Harley Ellis Devereaux (private) | https://www.architectmagazine.com/?p=235228 | 2015 | look-only | Its four sides and roof; City View Tower's expressway side |
| The Parker project pictures and floor plan, Booth Hansen (private) | https://boothhansen.com/project/the-parker-fulton-market | 2016 | look-only | Deck, tower outline |
| 732 W. Randolph renderings, Hirsch MPG (private) | https://chicagoyimby.com/2023/08/final-brickwork-seen-at-732-w-randolph-street-in-fulton-market.html | 2020 | look-only | Window layout, west side, roof deck |
| The user's own photos (private) | - | 2018, 2020, 2021 | look-only | The Parker's west and south sides, the pool deck, roofs, west walls |
| Aerial CookOrtho2025, parcels | Cook County | 2025 | public | Plan, roofs |
| LiDAR surfaces 2018 and 2022, bare earth 2022 | Illinois State Geological Survey | 2018, 2022 | public | Heights |
| Outlines, ways 210268941, 210270544, 566817176, 210270543, 330879851, 686311445 | OpenStreetMap | read 2026-12-23 | ODbL | Plan check, bays |
| Building permits | City of Chicago | 2013 to 2026 | public | Floors, homes |

One of the 732 W. Randolph renderings sets the building in a street photo that looks like Google Street View. Only the rendered building was used from it.

## Weight

39,376 triangles, 43 materials, 356 repeated parts. The checker passes; its warnings are two overlaps under 0.1 m² (a stone sill and a deck edge) and nine deck loungers' tilted backs, which touch their seats only along an edge.
