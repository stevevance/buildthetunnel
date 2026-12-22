# The Legacy at Millennium Park, 60 E Monroe St

Model for the Development Map, built 2026-12-22. Tier M: 49,322 triangles, 20 materials. Not in any film. The research, with
photo credits, is in `../millennium-park-towers/` (`millennium-park-towers.md`, `refs/measurements.json`, `refs/photo-credits.json`).

## What sets each dimension

| Part | Value | From |
|---|---|---|
| Outline, halves, terraces' plan | OpenStreetMap parts | measured |
| y = 0 | 181.15 m NAVD88 | 2022 LiDAR |
| Podium roof; low roofs behind the fronts | 53.8; 26.7 north, 25.1 south | 2022 LiDAR |
| Top | 249.3 | CTBUH |
| Slant of the south top | 3.05 m, high toward the park | PD 969 (822'-3" and 812'-3") |
| North roof and parapet | 236.2, 241.5 | PD 969 |
| Terraces, levels 42 and 60 | 136.5, 191.5 | PD 969 |
| Floor to floor | 3.062 | PD 969 |
| Windows, arches, doors of the fronts | about 0.2 m | scaled from w100 at 35.6 px per metre |
| Tops of the fronts | 28.0, 27.6 (pediment 28.35), 25.45 | PD 969 and LiDAR |

The three window rows of 29-35 seen in w100 fall on the drawing's rows once its top is 25.45, which confirms the photo's scale.

## The fronts

| Address | Material and color | How it was matched |
|---|---|---|
| 21-23 | Weathered gray-buff limestone on the two arched floors, smoother pale gray stone above and below | Arches grouped two-one-two in both |
| 25-27 | Cream glazed terra cotta, fluted piers, Ionic capitals | Four single windows a floor in both |
| 29-35 | White glazed brick, dark blue-gray frames, near-black bracketed cornice | Wide three-part windows, lower cornice in both |

## Assumed

- The part of the fronts above w100's frame: top-floor windows, cornices and pediment follow the 2005 drawing; their colors are assumed,
  except 29-35's dark cornice, whose lower edge shows.
- Ground floors, partly hidden by the 'L': door and shopfront divisions. The bed, fence, planters, bench and lamps follow w100 loosely.
- The east tip's underside at 28 m; the alley wall's masonry, louvers and doors (the drawing shows dark masonry and openings there).
- The party walls (hidden by neighbors), trimmed 0.2-0.9 m inside the OpenStreetMap line to avoid flicker.
- Planting on terraces and roofs, pavers, roof units and cooling towers (the roof plan names the cooling tower well, not its shape).
- Balcony slot width on the south face (2.5 m) and its ends (57 and 225 m), by eye from the SCB photo.
- Two narrow slots on the north face and seven slits near the south top: seen on photos, placed by eye.
- The sidewalk's 6.3 m width, from the PD plan and w100.
- The painted sky and clouds, and light grime on the fronts. North and east glass is painted lighter to offset the map's shade.

Left out: small openings the drawing shows on the west face, which no photo confirmed.

## Sources

| File or source | Author, license | Used for |
|---|---|---|
| OpenStreetMap way 147478372 and parts | ODbL | plan |
| ISGS 2022 Cook County LiDAR | public | heights |
| PD 969, https://gisapps.chicago.gov/gisimages/zoning_pds/PD969.pdf | City of Chicago, SCB drawings; private | levels, terraces, fronts |
| `legacy-from-monroe-2010.jpg`, `legacy-from-northeast-2009.jpg` | see `../millennium-park-towers/refs/photo-credits.json` | glass, slots, outline |
| `scb-legacy-dusk.jpg`, `scb-legacy-from-millennium.jpg`, https://scb.com/project/the-legacy-at-millennium-park/ | credit SCB; private | floor lines, slots, slits, louvers |
| w100, w101 (2023), w111 (2025) | the user's photos; private | fronts, louvered band, sidewalk |
| `nm-legacy-east.png` | Nearmap, 2026-03; look only, private | podium and terraces, general look |

No image is copied into the model. `private/compare/` has the side-by-sides.
