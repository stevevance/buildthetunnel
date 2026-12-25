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
- **Heights:** the State's LiDAR server timed out on 2026-12-24, so building heights come from story counts (OpenStreetMap, then the
  City's older footprints) or a guess, and the track's heights are assumed: raised to 67th St, down to the street by about 71st St.
- **71st St, Jeffery to Yates:** a few fronts follow Steven's October 2014 photos; the rest have their real outline and an assumed
  local-style front. Buildings may have changed since. No shop names are shown or invented.
- **Stations** are drawn roughly as they are today. The 93rd St platform is not in OpenStreetMap, so its place is assumed.
- The two passing trains, the cars, people, street trees and lamp spacing are assumed. Speeds are assumed, shown four times faster than life.
- South Works is still empty land here; its planned buildings come later.
