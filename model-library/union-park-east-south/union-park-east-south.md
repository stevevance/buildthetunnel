# Union Park, east and south sides

The buildings along Randolph, Ogden, Washington and Warren facing Union Park, as they stand in 2026, for the Development Map.
Built 2026-12-22 from the shared research in `../union-park/union-park.md`.

- y = 0 is 181.6 m NAVD88. The ground is flat, its walks at 0.10 m. Real ground here is 181.16 to 181.62.
- Exports: `UNION_PARK_EAST_SOUTH_CENTRE`, `UNION_PARK_EAST_SOUTH_BBOX`, `unionParkEastSouthSite(origin)`,
  `unionParkEastSouthBuildingFootprints(origin)`, `buildUnionParkEastSouth({ THREE, origin })`.
- Replaces OSM ways 209828603, 209828570, 209828583, 1531809320, 209828593, 209828580, 209828571, 209830034, 209828712,
  209828488, 209828591 and 779960460.
- 115,247 triangles, 42 materials.

## Measured

| What | Value | From |
|---|---|---|
| Outlines | 12 ways | OpenStreetMap |
| Evo roof, podium, penthouse; corner loft | 33.1, 5.8, 37; 20.8 m | 2022 LiDAR |
| Parq Fulton podium, lower block, tower | 11.2, 53.7, 86.0 m | LiDAR; tower published (282 ft) |
| Hotel roof, peak; neighbor | 19.7, 23.5; 22.9 and 19.3 m, parapets above | LiDAR |
| Union halls, 1415 W Randolph, harp factory, Salvation Army | as in the research table | LiDAR |
| Setbacks, terraces, pools, courtyards, roof parts | about 1 m | 2025 orthophoto |

Counted on photos: Evo 11 stories, 8 glass bays between 9 brick piers on Randolph, 5 balcony bays and 9 rows on the east block
(u204, u210); Parq Fulton 3 podium levels, 14 floors, an amenity floor and 7 floors above, 25 in all, which matches its designer
(u183); the corner loft 5 stories, 4 window columns on Randolph and 9 in the top row on Ogden (u93, u123); the hotel 6 stories, 8
window columns (Jameson 2010).

## Correction to the research

The five-story brick building with the mural in u204 and u210 is the loft at Randolph and Ogden. It stands inside Evo's OSM outline
(209828603), not in 209828591, which is the darker brick building behind it at Lake and Ogden. Both are modeled. The mural wall is plain.

## Assumed

- Rear and side windows of Evo, Parq Fulton (north and east), the hotel, its neighbor, the harp factory, the police hall and 1415 W Randolph.
- Fronts of the police hall, the Pipefitters' hall, 1426-1440 W Washington, 1415 W Randolph and the Salvation Army: Nearmap shows their
  plan, tone and rough window rows only. Window counts are plausible, not counted.
- The Plumbers' hall's Washington front: copper over a recessed glass ground floor (Gensler photo); its window sizes are guesses.
- Balcony columns on Parq Fulton's south and east sides are close to the architect's photos, not exact.
- Hotel shopfronts are drawn as glass; the 2010 photo has them shuttered.
- Trees, planters, loungers, tables, pergola slats, small roof units, roof patches, ivy's exact spread, glass tones, light wear on old brick.
- Bricks' and metals' tones are lighter than in the photos, so the map's light doesn't turn them black.

## Left out

Signs, lettering, the mural, people, cars, parking lots, the 'L', and the two low buildings at 1427 and 1431 W Lake (not in the list).

## Sources

| File | Source, license | Used for |
|---|---|---|
| ../union-park/refs/union-park-hotel-2010-jameson.jpg | Andrew Jameson, 2010, CC BY-SA 3.0 | Hotel front |
| ../union-park/private/photos/ u48, u60, u93, u102, u123, u132, u165, u183, u189, u204, u210 | The user's | Evo, loft, Parq Fulton, union halls |
| ../union-park/private/architect/ parq-parkfowler-3, -4 | ParkFowler Plus | Parq Fulton, south and east |
| ../union-park/private/architect/local130-gensler-2.jpg | Gensler | Plumbers' hall entrance |
| ../union-park/private/nearmap/ | Nearmap, March 2026, looked at only, approved for this task | Rears, Pipefitters, Salvation Army |
| ../union-park/private/maps/ortho2025.jpg | Cook County, 2025 | Plans and roofs |
| ../union-park/refs/measurements.json | Own work, ISGS 2022 LiDAR; OpenStreetMap contributors, ODbL | Heights, outlines |

No image is copied into the model or this folder's `refs/`. Comparisons are in `private/compare/` (gitignored).
