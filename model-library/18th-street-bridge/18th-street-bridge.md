# 18th Street Bridge and viaduct

The single-leaf bascule bridge that carries 18th Street over the South Branch, its bridge house, and the viaducts and ramps from Canal Street to Wentworth Avenue, as they stand in 2025-2026. Module `18th-street-bridge.js`, builder `buildBridge18thStreet`.

## Notes

- **Level:** y = 0 is 179.8 m NAVD88 (Lumber St grade, the same as 329 W 18th Street). The deck is 6.8 m up at the river. One datum serves the whole street, so clearances over ground that is really lower read short: by about 1.1 m over Ping Tom Park (178.7 m) and 1.5 m over the Amtrak yard (178.3 m). The river (about 175.6-176 m) is at y -4.2 to -3.8.
- **History:** opened August 18, 1967; replaced a 1905 Scherzer rolling lift. Rehabbed 2014-15 (NBI gives 2014). NBI dates both viaducts to 1967 and lists no reconstruction.
- **Profile (LiDAR, bare earth where it is fill, surface where it is a deck):** 0.65 m above y = 0 at both ends, 5.4 at the west abutment (x -134.5), 6.3-6.8 from the yard to the river, 6.6 at x 100, 4.4 at the east abutment (x 214).
- **Bent to fit flat ground:** the end 0.65 m is eased out over the last 63 m (Canal) and 67 m (Wentworth). Stewart Avenue really climbs from 180.3 to 183.7 m on its own fill and meets 18th at grade; it's drawn that way, 74 m long, down to y = 0. The lot between Canal and Stewart is really level with both streets; on the map's flat ground, plain retaining walls stand in for its edge.
- **Deck edges and curbs:** read off the 2025 aerial, then moved north by up to 0.7 m in proportion to height, because the aerial leans; checked against LiDAR cross-sections.
- **Assumed:** bents at x -88, -62, 123, 140.4 and 173.7 (the aerial shows no joint there; the spans fit NBI's counts, and its 27 m and 33.3 m maximums); column and beam counts, beam depth 1.15 m, bracing; the steel bent on the east bank; heights of poles and masts; small windows, roof unit and mast of the bridge house; stains; the walls west of Stewart.
- **Portal frame (x 65.5):** measured and photographed, but its use wasn't found.
- **Left out:** the park's welcome lettering, Chinese lettering, murals and graffiti on the bents; water, tracks, vehicles.
- **Neighbors:** the south sidewalk stops 10 cm short of 329 W 18th's north wall. No column stands on an OSM track or on a path center line; the nearest path is the one by the bent at x 75. Loaded together with both models and the pack's buildings, nothing of theirs falls inside the bridge's strip.
- **Rock Island line:** it doesn't pass under this viaduct. It crosses 18th on its own bridge at x about 393 (-87.63085), east of Wentworth.

## Sources

OpenStreetMap contributors (ODbL). ISGS `IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` (`refs/lidar-centerline-2022.csv`: meters from -87.6394). Cook County 2025 orthophoto (`refs/ortho-2025-west.jpg`, `ortho-2025-east.jpg`, made by `refs/ortho-strips.py`). National Bridge Inventory, structures 016601700000000, 016611700000000 and 016611600000000 (USDOT NTAD). Facts only: [raddoc1947.com](https://raddoc1947.com/2017/09/04/18th-street-bridge-over-the-south-branch-of-the-chicago-river), [Industrial History](https://industrialscenery.blogspot.com/2016/09/18th-street-bridge.html).

| File in refs/ | Wikimedia Commons | Author, license, date | Used for |
|---|---|---|---|
| river-northeast-2012.jpg | [18th St Bridge from northeast (2012).jpg](https://commons.wikimedia.org/wiki/File:18th_St_Bridge_from_northeast_(2012).jpg) | Jaysin Trevino from Evanston, IL, US, CC BY 2.0, 2012-09-08 | bridge house, portal frame, lower chord, east pier |
| river-south-2024.jpg | [18th Street Bridge, 18th Street, Chinatown, Chicago, IL (54838504422).jpg](https://commons.wikimedia.org/wiki/File:18th_Street_Bridge,_18th_Street,_Chinatown,_Chicago,_IL_(54838504422).jpg) | Warren LeMay from Chicago, IL, United States, CC BY-SA 4.0, 2024-06-20 | lower chord, west and east piers, lights, masts |
| span-south-2026.jpg | [Chicago, Illinois (2026) - 084.jpg](https://commons.wikimedia.org/wiki/File:Chicago,_Illinois_(2026)_-_084.jpg) | Another Believer, CC BY-SA 4.0, 2026-09-24 | truss panels, brackets, picket railing, name plate |
| `private/mural-pier-2026.jpg` (shows murals, so not published) | [Chicago, Illinois (2026) - 085.jpg](https://commons.wikimedia.org/wiki/File:Chicago,_Illinois_(2026)_-_085.jpg) | Another Believer, CC BY-SA 4.0, 2026-09-24 | solid pier, beams, color of the concrete |
| `private/park-bent-2026.jpg` (shows murals, so not published) | [Chicago, Illinois (2026) - 087.jpg](https://commons.wikimedia.org/wiki/File:Chicago,_Illinois_(2026)_-_087.jpg) | Another Believer, CC BY-SA 4.0, 2026-09-24 | bent, parapet, pipe rails, beam color |
| railroad-span-2025.jpg | [GTW 4908 Under the Bridge.jpg](https://commons.wikimedia.org/wiki/File:GTW_4908_Under_the_Bridge.jpg) | GR_Pei, Public domain, 2025-09-03 | railroad span from below |
