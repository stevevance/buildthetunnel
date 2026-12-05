# Rock Island Connection (CREATE P2): sources

| File | Source | Publisher / author | License | Date | Shows | Used for |
|---|---|---|---|---|---|---|
| private/fs2024-p4-4.png, private/fs2024-p4-maps.png | CREATE Rock Island Connection fact sheet, page 4 ("Rock Island Connection (P2) Project Maps") | CREATE Program / 75th St. CIP | public document | December 2024 (same P2 text April 2025) | Schematic existing vs proposed track diagrams | The flyover leaves the 75th St corridor's north side, crosses the north-south NS line and curves onto the Rock Island |
| (text) | https://www.createprogram.org/projects/rock-island-connection-75th-street-corridor-improvement-project/ | CREATE Program | public | read 2026-12-03 | "rail-rail flyover at 75th Street"; SWS trains to LaSalle St | Scope |
| osm-tracks-lidar.json | OpenStreetMap railway ways (Overpass) + 2022 Cook County LiDAR DTM/DSM (ISGS IL_Cook_DTM_2022, IL_Cook_DSM_2022) sampled every 8 m | OSM contributors (ODbL); ISGS | ODbL; public | 2026-12-03 | 28 existing track ways with bed heights (m above 181.0 NAVD88) | Existing tracks and all clearances |
| (data) | OSM streets and buildings, bbox 41.755-41.766, -87.652 to -87.632 | OSM contributors | ODbL | 2026-12-03 | Street lines; building footprints | Bridge spans, pier placement, the 9 buildings to remove |
| (data) | 2022 LiDAR bare earth along 74th St and 75th St | ISGS | public | 2022 | Street grade 180.6-181.3 m | y = 0 = 181.0 m NAVD88 |
| plan-model.png | the model, from above | this run | - | 2026-12-03 | plan of the alignment | check against the schematic |

Not used, by instruction: the 2014 75th St CIP Final EIS, its figures, and the 2014 hearing exhibits.
No P2 rendering was found (two web searches, 2026-12-03; the only 75thcip.org rendering found is a 71st St bridge).
No source outside MODELING.md's allowed list was used.

## v2 (2026-12-03)

- Generator inputs moved from the session scratchpad to `data/` (tracks.json from `data/prep.py`, LiDAR CSVs in
  `data/lidar/`, streets.json, removed.json, `osm-buildings.json` for `generator/conflicts.mjs`, rail.json).
- OpenStreetMap via Overpass (`cli/overpass.php`), 2026-12-03: highways in 41.7555,-87.6585,41.7625,-87.6340 to find
  the street underpasses (`tunnel=yes`, `layer=-1`): Aberdeen, Morgan, Peoria, Halsted, Union, 76th (NS, RI), 75th (RI),
  74th (RI). Aberdeen St's line added to `data/streets.json`. 2022 Cook County LiDAR re-sampled along the corridor west
  to Aberdeen. No other sources; the 2014 75th St CIP documents were not used.

## v3 (2026-12-03): walls or slopes

- 2022 Cook County LiDAR (ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022 image services, `getSamples`), cross-sections
  +-38 m at 1 m square to the OSM tracks every 25 m (`data/xsec.py`; output `data/lidar/cross-sections-v3.txt`: per
  side, height above the ground 28-38 m out, half-height edge offset from the track, and run:rise of the 20%-80% rise).
  Run:rise under ~1 = a near-vertical face (retaining wall); 1.5 and up = a sloped bank. Stations on streets read ~0.
- OSM via Overpass, 2026-12-03, bbox 41.754,-87.645,41.765,-87.632: `bridge=yes` railways and `tunnel=yes` /
  `layer=-1` highways. 76th St passes under the NS line and the Rock Island (ways 57708114, 57782145, 1323963515,
  1323963520); the NS (SouthWest Service) line and the Rock Island cross 72nd St on bridges (1564100111/113/115,
  57781901/903); 73rd St dead-ends at both embankments, with footway tunnels under them (359843935, 359844213).
- Photos: two web searches (Flickr, Wikimedia Commons; Eric Allix Rogers's Flickr) found no photo of these stretches.
  Not checked against photos; Google, Nearmap and Mapillary not used.

| Line | Stretch | West / north side | East / south side |
|---|---|---|---|
| 75th St corridor | Aberdeen to Union | slope, 2.5-3.7:1 (5 m high) | slope, 1.8-3.7:1 |
| NS line + BRC curve | 76th to the corridor | slope, 2-6:1 (BRC west) | slope, 1.7-3.3:1 |
| NS + BRC | south of 76th (stub) | wall (0.8-1.5) | wall (0.5-1.0) |
| NS (SouthWest Service) | 74th to 72nd | wall, 0.8-1.9, 4-15 m out | slope 2.2-10:1; wall in the last ~40 m (1.0, not drawn) |
| Rock Island | 76th to ~41.7569 | steep bank 1.4-2.0:1 | wall 0.3-0.7, 6-7 m out |
| Rock Island | ~41.7569 to 75th | wall 0.4-0.7, 19-20 m out (wide bed) | wall 0.2-0.7 |
| Rock Island | 75th to 74th | wall 0.3-0.9 (1.2-4.5 just north of 75th), 13-22 m out | wall 0.5-1.5, 9-12 m out |
| Rock Island | 74th to 72nd | long bank 4-13:1 to Hamilton Park | slope 2.0-2.6:1; wall 0.8 at 72nd |
