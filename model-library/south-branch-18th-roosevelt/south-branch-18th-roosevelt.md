# South Branch river's edge, 18th St to Roosevelt Rd

Both banks of the Chicago River's South Branch as they stood in 2025, for Chicago Cityscape's Development Map. Module: `south-branch-18th-roosevelt.js`, builder `buildSouthBranch18thRoosevelt`. Not in the cab-ride film.

## Notes

- **Map mode:** `flatWater: true`. The map draws the river at y = 0, so walls stand 0.8-0.85 m and banks about 0.6 m over it, the same height as the ping-tom-park model's river edge; that model starts at 0.05-0.07 m on the shared line at 41.8601, so this bank drops to meet it. The default keeps the true depth, water at `waterY` -3.6 m (y = 0 is 179.2 m NAVD88).
- **River's edge:** OpenStreetMap's river polygon (relation 13462125, saved as `refs/river-osm.json`), which agrees with the 2025 aerial within about 1 m by eye. Ground and walls run 0.45-0.6 m out over that line, so no seam shows.
- **roosevelt-yards:** the copy on the map (December 22) has no riverside strip, so this model draws the apron and S Lumber St there, at y = 0.10, tucked 0.4 m under the yard's ground. The library's newer version has the strip and a curb at the river: its strip (0.19 m) covers this apron, and the curb (0.5 m high) sits inside this wall, except south of about 41.8622, where the strip runs up to 1.4 m past OSM's river edge.
- **East limit:** the back of the planted strip and two rows of old square slabs. The long white slab at 41.8635-41.8650, 35 m inland, the sports fields and the new road are left out. Colors fade to the map's pale ground (#f2efe9) over the last 5 m.
- **Ground, planting and rubble:** `refs/prep.py` writes `DATA`. Ground colors are averaged from the aerial and pulled toward two tones. Trees are LiDAR tops over 2.4 m on spots still green in 2025; bare spots were dropped as cleared.
- **Painted name:** the user's photos show "...ENTAL PAPER GRADIN..." on the river wall and "...DING CO." on the south wall; the rest comes from OpenStreetMap's name. A phone number and banners there are left out.
- **Assumed:** rubble, shrub and grass positions; up to 10 of the trees south of the warehouse, and 5 bushes at its foot (the photos show a solid mass); wall chips, joints and stains; eight light poles on S Lumber St; pile positions within their rows; missing slabs; window, door and downpipe sizes; the warehouse's north and west walls and annex doors.
- **Left out:** parking lots, the round tank at about 41.8603 (not at the edge), graffiti, boats, people, bridges and piers, the old pile row in front of Ping Tom Park (OSM way 1326132301).

## Sources

| Source | License | Used for |
|---|---|---|
| OpenStreetMap, fetched 2026-12-24 | ODbL | river's edge, walls, fences, guard rails, warehouse outline (way 56393272) and name, drop shaft (way 1256424730) |
| ISGS 2022 Cook County LiDAR (`IL_Cook_DTM_2022`, `IL_Cook_DSM_2022`) | public | river 175.6 m, 24 bank profiles, roof levels, tree tops |
| Cook County orthophoto `CookOrtho2025` | public | check of the river's edge, inland limits, slabs, roof, ground color |
| The user's photos, 2011-07-18, 2019-08-22, 2022-08-26, 2023-06-04 (`private/`, not published) | used with permission | wall faces, pipe rail, warehouse fronts, piles, sheet piling, pipe, planting |

No Wikimedia Commons photo was used. Nothing outside the allowed list was used.
