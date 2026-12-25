# Sources: chicago-halsted-viaducts

## Redrawn from CDOT's photo (2026-12-24)

- **What changed:** pale concrete decks; Halsted wider toward Chicago Ave (about 24 m south of it, 32 m north of it) and narrow again at the river; corners cut back, the south-west one curved; two lanes each way on Halsted with turn lanes; bus, through and turn lanes on Chicago Ave; crosswalks, arrows, stop lines; the hatched median down the south ramp; nine girders and wider piers to match.
- **From:** CDOT's aerial photo looking north, December 2026 (supplied by the user, not kept here), and the overall plan and cross-sections in `private/chicagoyimby-2024-07-rebuild-04.jpg` to `-08.jpg`.
- **Scaled by eye, good to about 1 m:** the widths (`WIDTHS` in the module).
- **From the plans, not the photo:** Chicago Ave's lanes east of Halsted, which weren't striped yet.
- **Not drawn:** the unfinished state of Chicago Ave, the new tied-arch bridge over the river (still the old flat one).
- **Red bus lane on Halsted:** the northbound curb lane, from the ramp to Chicago Ave (Steven, 2026-12-25). The photo was taken before it was painted. Whether it continues north of Chicago Ave is unconfirmed, so it isn't drawn there.
- **The station:** `chicago-halsted-station.js` has the same east edge (`EDGE_E`). Change both together.
- **The film draws this model** since 2026-12-25 (its own copy had 16 m decks). For it the builder takes `canvas` (sharper textures), `framePosts` (the overhead's posts, which the piers keep clear of) and `foot` (walls and columns run on below ground), returns its columns in `userData.columns`, and exports `chicagoHalstedEastEdge(z)`, which the film's station reaches to.
- **Small fixes, 2026-12-25:** pier caps run up into the slab, and the signals' faces, bearings and pole bases no longer share a plane with what they touch (they flickered); the columns past the freight track are 2.95 m from its middle. The GLB is older than these.

## Files

| File | Source | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| osm.json, osm-buildings.json | Overpass (cli/overpass.php) | OpenStreetMap contributors | ODbL | 2026-12-07 | Halsted and Chicago centrelines, bridge and viaduct ways, rail spur, retaining walls, buildings, Halsted bridge outline and bridge house | Plan, widths, cross streets, spur (pier clearance), bridge house footprint |
| lidar-halsted.csv, lidar-chicago.csv, x-*.csv | ISGS IL_Cook_DTM_2022 / IL_Cook_DSM_2022 image services (cook-county-lidar skill) | Illinois State Geological Survey / Cook County | public | spring 2022 | Profiles along both streets, cross-sections, Huron/Superior/Green, bridge house | All heights, deck widths, open-span limits |
| export-glb.mjs | adapted from refs/roosevelt-road-bridge/export-glb.mjs | Steven Vance / Claude | CC0 | 2026-12-07 | GLB export and count check | - |
| private/streetsblog-2024-06-rendering-1..10.png | chi.streetsblog.org/2024/06/06 (images by CDOT) | Streetsblog Chicago / CDOT | news, private | 2024-06-06 | Raised bike lane, river bridge, revised design, Halsted six lanes | Lane layout (from captions); not viewed |
| private/streetsblog-2024-01-meeting-1..4.png | chi.streetsblog.org/2024/01/24 | Streetsblog Chicago / CDOT | news, private | 2024-01-24 | Meeting slides | not viewed |
| private/chicagoyimby-2024-07-rebuild-*.jpg | chicagoyimby.com 2024-07-15 (images by CDOT) | Chicago YIMBY / CDOT | news, private | 2024-07-15 | Chicago Ave and Halsted renderings, site map, intersection plan | not viewed |
| private/cdot-chicago-halsted-rendering.png, -project-area.png | chicago.gov CDOT project page | CDOT | public document | current | Main rendering, project area | not viewed |
| private/roadsbridges-2025-07-chicago-halsted-rendering.png | roadsbridges.com 2025-07-24 | Roads & Bridges / CDOT | news, private | 2025-07-24 | Same CDOT rendering | not viewed |

Text facts (no images): CDOT project page (chicago.gov .../chicago-avenue-bridge-and-halsted-street-viaduct-.html); ConstructConnect bid listing 4434816 (13 spans, steel multi-girder on open concrete piers, in kind); Streetsblog 2024-06-06 and 2024-01-24 (lanes, bus lanes, raised bike lanes, tied-arch river bridge).

## Column rows for the Low Line (December 25, 2026)

- Over the railway, columns stand in rows along it: down the middle of the platform, and 9.5 ft from the freight track's middle on Bally's side. None between our east track and the freight track. Chicago Ave also has a row beside our west track. The rows are assumed, not CDOT's plan.
- South of the tracks Halsted is a solid ramp with a slanted end, 7 ft from a train (Cook County's 2022 LiDAR, which predates the viaduct's rebuild).
- The line and the freight track come from the film's `assets/low-line-route.js`. The gallery's GLB is still the old one.
