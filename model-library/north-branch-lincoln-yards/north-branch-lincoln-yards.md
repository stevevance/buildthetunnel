# North Branch at Lincoln Yards

The North Branch of the Chicago River from the Cortland St bridge to North Ave: water at its true level, and both banks. Built 2026-12-21, tier L: 99,788 triangles, 11 materials; the check passes with no warnings.

## Files

| File | What it is |
|---|---|
| `north-branch-lincoln-yards.js` | The model. `.glb` and `.json` are its export |
| `refs/map-look.js` | Draws it over a stand-in for the map (pale ground and bright blue river at y = 0, hiding nothing) with the bridge, stadium and 1229: use it to look for blue slivers and check both ends |
| `refs/bank-segments.json`, `.png`, `.py` | The 25 bank segments: coordinates, type, height above water, certainty, evidence |
| `refs/bank-profiles.json`, `.py` | Ground height every 5 m along both banks, 1.5 to 20 m inland |
| `refs/lidar-grid.py` | Downloads the LiDAR grids both models use |
| `refs/osm-river.json`, `refs/osm.json` and their `.ql` queries | River edge, dock lines, walls, dolphins, woods |

Local metres: x east, z south of -87.6600, 41.9132, the frame of the stadium's `plan-measurements.json`.

## Measured

- Water 175.59 m NAVD88, 3.7 m below the stadium's ground (179.3 m).
- Edge heights are the 2022 LiDAR's bare earth 3 m in from OSM's edge. Trees blur them by perhaps 0.5 m. Segments 1229's riverwalk touches (W8 to W11) were still being built in 2022: use the photos for their shape.
- Ends: the south face of the Cortland St bridge (about 41.91688) and the north face of North Ave (about 41.91090).

## Assumed

- Every tree, shrub and stone: its place, size and kind (tree belts follow the segment table; heights follow the LiDAR loosely).
- Sheet pile folds (1.4 to 1.7 m a pair, 0.42 m deep), the uneven tops of old piles, cap beam and rub rail sizes, gaps in the rails, rust colors.
- The swing span's girder depth (2.2 m), deck, cross frames, pivot drum, rack and rest blocks; the shack's size (3.4 x 2.4 m). Its place and 53 m length are from the 2025 orthophoto.
- The trestle's bents, abutment, deck level (about 0.6 m above y = 0) and fender wall height; the dolphins' height. Their places are OSM's.
- W7's second line stands 3.6 m back and shows 0.9 m; W13's planters and fence spacing; the ring on W11.
- The ground 5 to 13 m behind the edge is brought to y = 0 to meet the map's flat ground (really up to 0.8 m higher or 0.4 m lower), and its colors.
- River corners are eased by up to 2.5 m, and OSM jogs under about 1.5 m are left out.
- The material of any wall marked "medium"; which trees are which; the underwater depth (not drawn).
- Whether the old scrap yard's fence and the sheet pile by Cortland St are unchanged since the photos.

## Notes

- **Water color:** a muted blue-green (#6d9294 before light), darker within 6 m of walls and 9 m of trees.
- **South end:** from about z = 230 to 255 (25 m) the water rises from -3.7 to 0.05 m, turns to the map's blue (#a0bcf8) and fades out. The rise was kept because it lines the edges up with the map's water at y = 0. Both banks rise and fade with it, so the North Ave abutments (W15, E10) hardly show.
- **North end:** the water and plain abutments run about 12 m under the Cortland St bridge and stop there. The map's blue still shows north of the bridge, and through the opening when seen from river level.
- **Curtain:** a hidden, unlit strip in the basemap's color (#e9e7e2) stands under the back of the ground strip, facing inland. Without it the water shows through the land at low angles, because the map hides nothing below y = 0. Change its color if the basemap's changes.
- **1229 W Concord:** the ground ends just inside `../concord-1229/refs/river-edge.json`; W11's piles stop under that model's concrete beam. Without concord-1229 on the map, blue shows behind W9 to W11.
- Transparent parts (`water-fade`, the banks' `-fade`) carry their alpha in four-part vertex colors: keep `vertexColors` and `transparent` if materials are changed.

## Neighbors

- `cortland-street-bridge` draws its own piers but no water. The map passes it `waterY: 0`; so its piers would stop above this model's water. Pass `waterY: -3.7` instead. (Its deck is really 6.9 m above the water, but the map sets the deck at its flat ground, 3.2 m too low against the stadium's.)
- `foundry-park`: the map shows phase 1 only, all north of Cortland St. Its later phases draw flat ground to OSM's bank south of Cortland (E1 to E3) and west of the river (W1): switch those banks to a plain wall if they are turned on.
- `marcey-1840`, `salt-shed`, `halsted-pointe`: no water or bank in this stretch.
- `premier-flag-stadium`: its fence is 13 m or more from W7's edge; this ground fades out by about 12 m.
- `concord-1229` owns the riverwalk and its railing; this model owns the wall and slope below.

## Sources

| File or page | Author | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|
| `private/photos/` (24), the user's photos, private | Steven Vance | Private reference | 2017-05-27, 2017-06-01, 2020-08-23, 2023-08-29, 2026-01-06 | Both banks | Wall types, trees, rail bridge, water color |
| `../concord-1229/private/photos/`, the user's photos, private | Steven Vance | Private reference | 2023-08-29 | Banks by 1229 and Home Depot | W8 to W14 |
| `private/nearmap-angled-*.png` (4) | Nearmap | Private reference, approved by the user for this model only | 2026-03-09 | Middle of the stretch | Today's banks, barge |
| `private/cook-county-nearmap-vertical.png` | Nearmap | Same | 2026-10-03 | Same, from above | Trees |
| `private/ortho2025-river.jpg` | Cook County, CookOrtho2025 | County GIS terms, private | 2025 | Whole stretch | What is there now |
| LiDAR 2022, `IL_Cook_DTM_2022`, `IL_Cook_DSM_2022` | ISGS, Cook County | Public | Spring 2022 | Ground, trees | Heights |
| OpenStreetMap, relation 3485552 and dock lines | Contributors | ODbL | 2026-12-21 | River edge | Outline |
| [City river task force notes, 2021](https://www.chicago.gov/content/dam/city/depts/dcd/River_Ecology_Governance/development_review/REGTF_DRWG_summary_10521.pdf) | City of Chicago | Public document | 2021-01-05 (from its file name) | Seen only as a search summary, not opened | "Decayed seawall, naturally sloped, gravel, and vegetated edges" |
