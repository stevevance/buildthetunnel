## Version 5 (December 22, 2026): realism and finish

Platforms, tracks, stairs, stationhouse, elevators and piers are where version 4 had them.

**The finish** comes from the kit: `rleKit({ THREE, finish: "fine" })` (listed in `rle-kit.js`'s header). It is off by default, so
Michigan and 130th keep their looks until their own upgrade. Repeated pieces are InstancedMesh. The perforated red metal is a
low-opacity texture with no alpha test, so it settles to an even see-through red at a distance.

**Errors fixed:** the crosswalk bars ran across the traffic instead of along it; the railroad crossing was a sheet 0.55 m up with
103rd St running flat underneath (now short ramps up to panels at the rails' height); many surfaces shared a plane.
Until this version the elevator towers had a glass strip on their outer face; CTA's renderings show solid red, so it's gone.

**Options:** `train` (true; false leaves out the stopped train), `makeTrain` (null; a function that builds the train instead).
Chicago Cityscape's 360-page copy had both already; the library file and that copy now need to differ only in import paths.
New exports: `RLE_103RD_BBOX`, `rle103rdBuildingFootprints(origin)`.

**Assumed (no source shows them):** roof plant, lobby interior, cable trays' size, bracing, the pipes' route, curb ramps' plates, stop
lines, lane lines, the ramps to the crossing, plant species, the service buildings' doors and louvres, light staining.

Sources: the CTA renderings already listed here (VIS01 to VIS04, April 2025 aerial and stationhouse), looked at only. CTA's
renderings page had nothing newer than June 18, 2026 on December 22, 2026. Side-by-sides: `private/compare-2026-12-22/`.
Stills in the Development Map's light: `stills/`.

## RLE 103rd v4: the stationhouse from the January 2026 plan, two elevators in it (model-library/rle-103rd/rle-103rd.js, 2026-12-04)

Steven, watching the tour: "are there really 3 elevators? usually cta would put the elevators connected to the station house, not this far away".
- **Sources** (all in model-library/rle-103rd/private/): the September 2025 deck, slide 9 ("elevators and escalators in main stationhouse on north side", "exit-only auxiliary station on south side"); the January 2026 board's plan enlargement; the April 2025 aerial (one tall red tower each side at the canopies' north end, against the low building); VIS03 and VIS04 (no elevator south of 103rd).
- **Plan georeferenced to OSM:** the alleys north and south of 103rd St (ways 38781462, 723983668; 105.25 m apart) are 201 px apart, so 0.524 m/px, +-0.015 (3%). Checks: the UP tracks within 1 px (0.4 m), 103rd St's centre line within 2 px (0.9 m). One pixel is half a metre, so +-1 m at best.
- **Stationhouse:** now 22.0 m wide (u -11 to 11) and 28.8 m long, 35.4 to 64.2 m north of 103rd St (was 12.4 x 14.5 m, 23.5 to 38 m north, which is the plan's north plaza). West face 3.0 m east of Eggleston's east curb (u -14.0). Glass front in the plan's 11 m entrance recess.
- **Elevators: two**, one per platform, red towers through the stationhouse's north corners (v -64.35 to -60.35), where the aerial has them. Removed: the two towers at the platforms' north ends (v -79) and the one at the east platform's south end. The canopies now start at the towers (v -60.2, was -63.5).
- **Escalators:** an escalator pair shares each north stair's red enclosure (stair outboard, escalators inboard, 2 m each); their feet are inside the stationhouse. The south side keeps the two exit enclosures and their stairs.
- **Added:** two low service buildings north of the stationhouse (the plan's two small rectangles; use and height assumed).
- **Assumed:** where in the building the elevators and escalators are (the plan has no interior), the escalators' place in the stair enclosures, the building's height (4.4 m).
- **Not changed, though the plan differs:** its piers (70 and 21.5 m north; 10.5, 31.4, 54.5 m south; the model 86, 54, 22; 13, 35, 57) and its 21 m outline of the structure overhead (the model's deck is 15.9 m).
- **Kept:** all five 360-page patches (stationhouse clear of Eggleston, EGG, sloped spans, `train`, the UP gates); the API and exports; rle-kit.js untouched.
- 178,330 triangles, 65 materials (was 177,518 / 65). `rle-103rd-v4.glb` and stills `*-v4.jpg` in ~/Desktop/model-previews-2026-11-26/rle-103rd/. Version 3's solved cameras are gone with their scratchpad, so the six side-by-sides use cameras set by eye.

# CTA Red Line Extension: 103rd Street station, references

For `model-library/rle-103rd/rle-103rd.js`. None of these images are openly licensed, so they are all in `private/` (gitignored).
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

## Version 4 (December 4, 2026): the stationhouse and the elevators

Nothing new was downloaded except OpenStreetMap geometry. Sources used, all from the allowed list: CTA's own documents
and renderings above, and OpenStreetMap. The Nearmap image in `private/` was not opened or used. No Google Maps, Street
View, YoChicago, Mapillary or Apple Look Around.

| Source (file in `private/`) | What version 4 took from it |
|---|---|
| `sep2025-p-09.png` (September 2025 deck, slide 9) | "Will include elevators and escalators in main stationhouse on north side of W. 103rd St"; "Exit-only auxiliary station on south side of W. 103rd St". This decides that the elevators belong to the stationhouse and that the south side has none |
| `board-2026-01-p2-a.jpg` (January 2026 board, plan enlargement, 303 x 351 px; `board-02.png` is the same page) | The "STATION" outline: x 198-240, y 78.5-133.5 px, with an entrance recess (x 207-228) in its south face; the north plaza (pink) between it and 103rd St; a smaller outline with two small rectangles north of it; the piers (circles) at y 67, 160, 221, 261, 305; the two exit enclosures south of 103rd |
| `PH_20250408_103rd-Street-Station-Aerial-View.jpg` | One tall red tower on each side at the canopies' north end, at the foot of the red stair, against the low building: two elevators, one per platform. The red at the far canopy's south end is the east exit stair's top, not a tower |
| `PH_20250408_103rd-St-Main-Stationhouse-Rendering.jpg` | The stationhouse's west end under the stair, the tower beyond the stair's foot, the pier in the plaza in front |
| `20260618_103RD_STATION_VIS03.jpg`, `VIS04.jpg` | South of 103rd: the exit enclosures ("Stop! No entry") and stairs only; no elevator |
| `plan-georeference-v4.jpg` (made here) | The plan with the model's footprints drawn on it at 0.524 m/px, beside the model from straight above |

**Georeferencing the plan** (as the 130th St board was): OpenStreetMap, December 4, 2026, via the Chicago Cityscape CLI.
- Control, along the line: the alleys north and south of W 103rd St, west of the line (ways 38781462 and 723983668),
  51.75 m north and 53.5 m south of the 103rd St centre line; on the plan at y 104 and y 305 (each read to about 2.5 px).
  105.25 m over 201 px: **0.524 m per pixel, +-0.015 (3%)**.
- Checks: the Union Pacific's two tracks (ways 58060389, 58064707; 20.6 and 24.6 m east of the RLE centre line) fall at
  x 258.3 and 265.9 against the plan's lines at 259 and 266 (0.4 m); 103rd St's centre line falls at y 202.8 against
  201 (0.9 m); the roadway of 103rd St comes to 13.6 m.
- S Eggleston Ave on the plan is west of OpenStreetMap's: its centre line 19.4 m west of the RLE centre line (OSM: 14.3 m)
  and its east curb 13.6-14.1 m west, which agrees with the model's `EGG` east curb (14.0 m).
- One pixel is 0.52 m, so no plan dimension is better than about +-1 m.

**Cameras:** version 3's solved cameras were in an earlier session's scratchpad, which no longer exists. The version 4
side-by-sides (`~/Desktop/model-previews-2026-11-26/rle-103rd/06-` to `11-sbs-*-v4.jpg`) use cameras set by eye; the
stationhouse view's camera stands north of where CTA's did, because the model's bus is in the way there.
