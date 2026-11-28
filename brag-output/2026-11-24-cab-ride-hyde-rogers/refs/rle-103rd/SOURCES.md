# CTA Red Line Extension: 103rd Street station, references

For `assets/rle-103rd.js`. None of these images are openly licensed, so they are all in `private/` (gitignored).
Downloaded November 28, 2026.

## CTA renderings and documents (transitchicago.com)

| File in `private/` | What it is | Date | Source |
|---|---|---|---|
| `20260618_103RD_STATION_VIS01.jpg` … `VIS04.jpg` | The newest renderings: VIS01 the plaza, bus area and side platforms from above (west); VIS02 the plaza under the tracks; VIS03 a farmers' market under the deck; VIS04 the exit-only auxiliary station from 103rd St | June 18, 2026 (file names) | https://www.transitchicago.com/rle/renderings/ (`/assets/1/6/20260618_103RD_STATION_VIS0N.jpg`) |
| `REF_20260116_RLE-Fall-Station-Meeting-Boards_Rev01.pdf` | Fall station meeting boards; page 2 has the plan enlargement of the 103rd St enhancement areas (stationhouse, north plaza, the two exit stairs south of 103rd, piers, Eggleston Ave two-way) | January 16, 2026 (PDF created) | https://www.transitchicago.com/assets/1/6/REF_20260116_RLE-Fall-Station-Meeting-Boards_Rev01.pdf |
| `board-2026-01-p1-rendering.jpg`, `board-2026-01-p2-a.jpg`, `board-2026-01-p2-b.jpg`, `board-02.png` | Images pulled from those boards (page 1's stationhouse rendering, page 2's plan and rendering) | January 2026 | as above |
| `PR_20250924_RLE-Station-Plaza-Enchantment.pdf`, `sep2025-p-08.png` … `p-10.png` | Station plaza community meeting deck: "main stationhouse on north side of W. 103rd St", "exit-only auxiliary station on south side", elevators and escalators, parking, bike storage, bus; opens 2030 | September 2025 | https://www.transitchicago.com/assets/1/6/PR_20250924_RLE-Station-Plaza-Enchantment-FINAL_Rev0.pdf |
| `PH_20250408_103rd-St-Main-Stationhouse-Rendering.jpg` | Main stationhouse from the southwest (red stair enclosure, hammerhead pier, roundel) | April 8, 2025 | https://www.transitchicago.com/rle/ |
| `PH_20250408_103rd-Street-Station-Aerial-View.jpg` | Aerial from the west over 103rd St: both side platforms with canopies, the elevator towers, the red stairs | April 8, 2025 | https://www.transitchicago.com/rle/renderings/ |
| `Rendering_103rd_Looking_East_along_103rd.png` | Older rendering looking east along 103rd St (an earlier design; not used) | about 2020 | https://www.transitchicago.com/rle/whats-new/ |

No 103rd St rendering newer than June 18, 2026 was on CTA's site (the RLE, renderings, what's new and documents pages)
on November 28, 2026. chicago-l.org and news copies were not checked.

## Site

| File | What it is | Date |
|---|---|---|
| `private/nearmap-vertical-z19.png` | Cook County's public Nearmap viewer, vertical, zoom 19, centred on -87.633214, 41.707078 (the cleared strip west of the UP, the UP's at-grade crossing of 103rd; the station not yet built) | survey of March 2026 (the viewer's default) |

- OpenStreetMap, November 28, 2026, via the Chicago Cityscape CLI (`overpass.php`): RLE `railway=construction` ways
  1125364745 and 1524103124; UP Villa Grove Subdivision ways 58060389 and 58064707; W 103rd St, S Eggleston Ave. No OSM
  building lies in the model's site rings (the nearest, west of Eggleston, are 20 m or more outside).
- Ground: 2022 Cook County LiDAR, ISGS `IL_Cook_DTM_2022` (bare earth): 184.0 m NAVD88 at the model's origin (103rd St at
  the guideway), about 182.9 m at the platforms' north end.

## Version 2 (November 28, 2026): drawings, the parts kit, camera matching

- **Dimensions** from `../rle/DIMENSIONS.md` and `../rle/dimensions.json` (CTA RLE Final EIS, August 2022, Appendix F,
  sheet CT-1007; the 2015 Draft EIS sections in its part 2). Used: aerial, west of the UP; the top-of-rail profile every
  100 ft (9.08 m above W 103rd St at 64+60; the model's ground is flat at the street's level, so the rail follows the
  profile's elevations, 8.8-9.08 m above it across the platforms); 2.29 m top of rail to soffit (6.8 m clear at 103rd);
  the 85 ft (25.9 m) span over 103rd, centred on the street; 3.96 m track centres; the 9.24 m deck between stations.
- **Platform layout: side platforms, from the renderings**, not the drawings' island (tracks 10.71 m apart). Evidence:
  the April 2025 aerial shows two separate canopies with the near platform's railing and canopy columns on the deck's
  west edge, and a red stair reaching the platform level outboard on each side; VIS01 (June 2026) shows a train standing
  *behind* the near platform, whose outer edge is the deck's edge with its railing (with an island, a track would come
  first); VIS04 shows an exit enclosure under each side of the deck. So the tracks stay 3.96 m apart through the
  station, and the deck is sized for two 4.4 m platforms (15.9 m, against the drawings' 16 m).
- **South exit stairs:** the newest source, VIS04 (June 18, 2026), shows the exit enclosure beside the deck near 103rd
  with its red stair rising *south* from it, as the April 2025 aerial does; the January 2026 plan's two rectangles in
  the south plaza are read as the two exit enclosures (about 24-33 m south of the 103rd St centre line).
- **Camera matching:** each rendering's camera was estimated (position, target, field of view) and the model rendered
  from it; positions along the line (towers, stairs, canopies, stationhouse, exit enclosures, platform ends) were fitted
  to the April 2025 aerial, whose 103rd St and pier positions line up with the model's. The cameras and the renderer are
  in the session scratchpad (`rle/103rd-v2/cams.json`, `views.mjs`); the side-by-sides are on the Desktop
  (`model-previews-2026-11-26/rle-103rd/v2-01` to `v2-06`).
- **Still unresolved:** the renderings put the piers by 103rd about 34 m apart (north pier set back into the north
  plaza), not the 2015 drawings' 85 ft; the model keeps 85 ft. The stationhouse's width (the drawings: 14.3 m) is drawn
  6.6 m, under the deck's west half, so that the pier stands east of its glass front as in the April 2025 view and VIS02.

## Version 3 (November 28, 2026): kit v3, cameras solved view by view

- Same sources as version 2; nothing new was downloaded. Used: the six CTA renderings above (VIS01-VIS04, the April
  2025 aerial and stationhouse views) and the January 2026 board plan. The Nearmap image above (a v2 download) was
  **not** used: Nearmap needs Steven's OK.
- **Cameras:** each rendering's camera (position, target, vertical field of view) was solved by least squares from
  features it shares with the model: the stationhouse view and VIS02 from the north pier's base and cap and the
  stationhouse's four front corners (eye height fixed at 1.5-1.6 m); VIS01 from both piers' bases and caps and the
  deck's vanishing point; the aerial kept v2's camera; VIS03 and VIS04 were set by hand (horizon, the stairs, the
  pier). Scripts and cameras: the session scratchpad's `rle/103rd-v3/` (`cam.py`, `cams2.json`).
- **What the renderings gave, read through those cameras:** the piers by 103rd (aerial: 22 m north, 13 m south of the
  centre line, so a 35 m span); the stationhouse's place (aerial: 23.5-38 m north), width (12.4 m: the stationhouse
  view and VIS02, scaled by the 6.8 m soffit) and height (4.4 m); the north stairs passing over the stationhouse's west
  half (VIS02); the bus crossing Eggleston (VIS01); the roundel pylon beside the north pier (VIS01, VIS02); the Divvy
  dock and the tall sign (modelled as the kit's monolith) in the south plaza (VIS03).
- Side by sides (rendering left, model right): `~/Desktop/model-previews-2026-11-26/rle-103rd/v3-01` to `v3-06`.
