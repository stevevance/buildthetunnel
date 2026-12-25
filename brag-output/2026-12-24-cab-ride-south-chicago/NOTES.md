# Cab ride: 63rd St to South Chicago (93rd)

An operator's-eye ride on the X2 down the Metra Electric's South Chicago branch, by 71st St and Exchange Ave. Independent of
the Woodlawn to Rogers Park film for now, but in the same map coordinates, so the two could be joined later.

Decided with Steven (2026-12-24): southbound; today's street with CrossTowner trains; South Works as planned, labeled as planned;
simpler versions of the buildings south of 79th St; first a rough ride of the whole line plus 71st St from Jeffery to Yates finished.

| Task | Command (from this folder) |
|---|---|
| Street, track and building data | `uv run --no-project --with numpy python tools/build-data.py` (reads `cache/`, which isn't in git) |
| City footprints (story counts) | `python3 -I tools/fetch-footprints.py cache/city-footprints.json` |
| Sound | `node tools/place-audio.mjs` (after any change in timing) |
| Stills | `node tools/stills.mjs <out-dir> 67 82 v3330,3,2.6,3372,24,5` (seconds, or a view: from d,side,up to d,side,up, lens) |
| Render | `node tools/direct-render.mjs --size 720 --parts 2 --output <name>.mp4` |

- `assets/scene.js`: the ride. Positions are d = metres along the southbound track. `assets/stretch.js`: the finished test stretch.
- Cached map data: OpenStreetMap through Cityscape's `php cli/overpass.php --json` (the queries are the `.ql` files in `cache/`).

Steven's review of the first rough ride (2026-12-24): keep the pace (3:36); more detail in the test stretch before going further; Mapillary
is allowed as a reference for this film (facts only, see the other film's `refs/MAPILLARY.md`).

## Assumed or missing
- **Heights** of buildings, the railroad's bank and its tracks: the State's 2022 LiDAR (`tools/fetch-lidar.py`); about 640 of the
  12,717 buildings aren't in it and use story counts or a guess.
- **The way down under the main line (67th to 71st St):** the walled trench, the tunnel, the ten openings in its roof, both mouths and the
  overhead frames are placed from Cook County's 2025 aerial. The LiDAR can't see into the trench, so the grade down, the tunnel's
  headroom, its wires' height, its lights, the look of its walls and the tunnel's width (3.2 m from each track's middle, wider than the trench) are assumed.
- **71st St, Jeffery to Yates:** fronts marked `photo` in `assets/stretch.js` follow Steven's October 2014 photos, and `seen` ones
  street-level pictures of July 2018 (Mapillary); the rest have their real outline and height and an assumed local-style front. Buildings may
  have changed since. No shop names or banner art are shown or invented.
- The Apostolic Church of God by 63rd St is the model library's own (`apostolic-church-of-god`); its north and west walls are assumed. Steven approved the model on 2026-12-25.
- Thrive Exchange at 79th St is the model library's own (`thrive-exchange`), from the architect's November 2023 drawings; its plain south wall is assumed, and it hasn't been checked against photos of the finished building. Approved 2026-12-25.
- The South Shore Cultural Center and its gate house are the model library's own (`south-shore-cultural-center`); its lake side is assumed. The theater and police stables beside it are plain blocks. The South Shore stop's overhead shot turns from the train to it. Both approved 2026-12-25; the apartments in that shot stay plain blocks (Steven).
- **Building detail** (Steven, 2026-12-25: "about 20% more refined"): windows set into the walls with sashes, blinds and curtains; brackets under the cornices, corner piers, keystones; shop displays, sign lamps and framed blank sign bands; piers, downspouts and back doors on side walls; vents, chimneys and stair heads on roofs. These small parts are typical of such buildings, not copied from each one.
- **Stations** are drawn roughly as they are today. The 93rd St platform is not in OpenStreetMap, so its place is assumed.
- **Cars** are only parked at the curb: none wait at the crossings, stand in 71st St or Exchange Ave, or block a side street (Steven, 2026-12-24).
- The two passing trains, the cars, people, street trees and lamp spacing are assumed. Speeds are assumed, shown four times faster than life.
- South Works is still empty land here; its planned buildings come later.
