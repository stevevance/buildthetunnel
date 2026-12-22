# The Heritage at Millennium Park, 130 N Garland Ct

Apartment tower by Solomon Cordwell Buenz, finished in 2005, 57 stories, behind four old fronts on Wabash Ave. Research, measurements and photo
credits are in `../millennium-park-towers/` (`millennium-park-towers.md`, `refs/measurements.json`, `refs/photo-credits.json`).

- Module: `heritage-130-n-garland.js`, `buildHeritage130NGarland({ THREE, origin })`
- For the map: `HERITAGE_130_N_GARLAND_CENTRE`, `HERITAGE_130_N_GARLAND_BBOX`, `heritage130NGarlandSite`, `heritage130NGarlandBuildingFootprints`
- Hides OpenStreetMap way 147397547 and its parts 686199648, 686199649 and 686199650
- 53,351 triangles, 22 materials. y = 0 is 181.12 m NAVD88.

## Measured or counted

| What | Value | From |
|---|---|---|
| Outline of the podium and tower | 51.2 x 87.1 m | OpenStreetMap; the curves are circle arcs fitted to it |
| Top, penthouse, tower roof | 192.0, 190.0, 181.3 m | 2018 LiDAR |
| South wing, its stair block | 90.5 (LiDAR 90.3), 94.0 m | LiDAR; 90.5 is the nearest floor line |
| Podium, pool house | 33.3, 38.2 m | LiDAR |
| Floors above the podium | 49, at 3.03 m; the wing has 19 | Heights and drawings; checked against the belts in the photos |
| Belts | every 6 floors on the tower's curves, every 3 on straight parts and the wing's curve, counted down from the roof | 2007 and 2012 photos |
| West curve | 6 bays, balconies in the middle two | Nearmap, 2012 photo |
| East curve | 8 bays, balconies in the southernmost | 2007 photo |
| South wing on Garland Ct | bends in 3.8 m; 11 bays, four balcony stacks | Drawing, 2007 photo; bays may be off by one |
| Crown | windows three floors tall | 2007 and 2012 photos |
| Wabash fronts | widths, window rows, heights | PD 787 drawing |
| Randolph and Garland Ct podium walls | openings | PD 787 drawing (small and coarse); Randolph also from the 2012 photo |

## Assumed

- **Colors of the three southern old fronts.** Only their shapes are known. From north to south they're warm gray stone, cream and tan. The
  2012 photo catches the fronts in shadow and very small: the second may be buff like the first, and those farther south look darker.
- Ground floors of all the old fronts, and every shopfront division. The drawing is cropped just above the sidewalk.
- Garland Ct lobby: its canopy and doors. The plain wall on the south lot line, which the Garland Building covers.
- Trees, shrubs, lawns' exact outlines, tables, privacy walls and units on the terraces (the oval planters, tan paving, hedges and the wing's
  stair block show on Nearmap, but their positions are by eye).
- Roof units, the stair box on the tower roof, and the stowed window-washing arms (arms show in photos; size by eye).
- Pool house roof curve: 38.2 m at the north falling to 35.8 at the south, from the drawing's shape. Its walls and frame.
- Lamps, planters and trees on the sidewalks; curb distances (4.7 m on Wabash, 4.2 on Randolph, 1.6 on Garland Ct).
- Aging: slight differences in tone, a little grime on the old fronts. The sky painted on the glass.

## Sources

| Source | Used for |
|---|---|
| OpenStreetMap (ODbL), 2018 and 2022 Cook County LiDAR (ISGS) | Outline, heights |
| Planned Development 787 drawings, City of Chicago (kept private) | Plans, elevations, Wabash fronts |
| `heritage-northwest-2012`, `heritage-east-face-2007`, `heritage-podium-from-east-2007`, `heritage-wabash-facade-2017-crop` (Wikimedia Commons, credits in `../millennium-park-towers/refs/photo-credits.json`) | Counts, colors, crown, podium, northernmost front |
| Nearmap, March 2026 (looked at only, approved for this task) | Roofs, terraces, west side |
| The user's photos w91, w99, w109 and w116 | Looked at, not used: w99 shows other fronts, near Madison, and the rest show no useful part of this building |

Nothing in the model is copied from an image: every texture is drawn by the code.

## Notes

- `private/views.sh` draws close-ups in the map's light. The contact sheet cuts off the tower's top; `stills/6-crown.png` shows it.
- The 'L' on Wabash and the Garland Building aren't drawn.
