# Union Park, north: the park, the Ashland station and the low buildings on Lake St

Built 2026-12-22 for Chicago Cityscape's Development Map, as the place stands. Research: `../union-park/union-park.md`.
`y = 0` is 181.6 m NAVD88, the park's median ground (the real ground runs from 181.2 to 182.0 m and is drawn flat).
139,537 triangles, 42 materials. `refs/make-data.py` writes `parts/data.js` from the research files.

## Measured
- 2022 Cook County LiDAR (ISGS): rail 6.3 m, platforms 7.3, canopy ridges 10.5, covered bridge ridge 15.2, elevator towers 19.2 and 14.3;
  Lake St roofs (9.4 / 6.3 to 6.5 / 4.5 to 4.9; 9.1; 8.5; 9.3 with ridges to 12.3; 4.7); fieldhouse 9 to 10, gymnasium 7.7 to 9, chimney 22; tree places and heights.
- OpenStreetMap: every outline, the paths, fields, courts, pool, playground and the monument's place.
- The 2025 county aerial: stairs, bridge, covered walk, barrel roof's extent, skylights, solar panels, pool deck, light tower.
- Scaled from u69: station house ridge 13.0 m, spire tip about 17.

## Where the numbers disagree
- The brief gives the station houses as 15.2 m. That LiDAR reading falls on the platforms, where the covered bridge is, not on the houses.
  Photo u69 puts the houses' ridge at about 13 m and the spire's tip at 16.5 to 17, so the model has 13.0 and 17.3 (with its finial).
- Six of the 225 LiDAR "trees" are the light tower (19.4 m), the covered stairs and the bridge stair. They aren't drawn as trees: 219 are.
- The 2025 aerial seems to show the west canopies green. They are drawn rust-streaked, as approved, from u159 (2022).

## Assumed
- Fronts of 1538-1546, 1534 W Lake and 208 N Justine (no usable photo): plain bays, windows, doors. The south and west walls of 1500-1506 are simplified.
- All rear walls; the north and west sides of 1600 W Lake are blank.
- Station: the north house mirrors the south one; bents every 12 m; the stairs' supports; lean-to size; a second stair at the north platform's east end (OpenStreetMap maps its landing; the aerial shows a green roof there); lattice under the platform edges.
- The gymnasium's north windows, the small park building's windows and doors, the fieldhouse's east and north sides.
- Playground equipment, benches, lamps, bleachers, court nets and hoops, field light places (one from the aerial), base and backstop layout, pool filled with water and lanes.
- Tree shapes and tones; light grime on brick, roofs, steel and concrete.
- The monument is a plain base with no statue, only where OpenStreetMap maps one.
- Left out: signs, names, lettering, murals and graffiti, people, cars, trains, the surface parking lots, streets.

## Sources
Nothing outside MODELING.md's allowed list, apart from the user's own photos.
| What | Source, license | Used for |
|---|---|---|
| `../union-park/refs/measurements.json`, `park-trees.json` | Own work from ISGS 2022 LiDAR; outlines OpenStreetMap contributors, ODbL | Sizes, heights, places |
| `../union-park/private/photos/` u60, u69, u111, u159, u192, u204, u207, u210, u213, u216, u222, u267 | The user's, looked at only | Fronts, colors, details |
| `../union-park/private/maps/` | Cook County 2025 orthophoto; OSM extracts, ODbL | Plan, relation outline |

No image is copied into the model. Every texture is painted in code. The photo comparisons are in `private/ref/` (not in git).
