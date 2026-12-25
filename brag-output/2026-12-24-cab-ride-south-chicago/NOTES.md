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

- `assets/story.js`: the story cards (wording, times and sources). Steven (2026-12-25): don't say the Cultural Center was a private club; show the time saved at South Shore; no card over the ending.
- Music: "Warm Vacuum Tube" by Admiral Bob, featuring starfrosch, https://ccmixter.org/files/admiralbob77/59533, CC BY 3.0 (Steven's pick, 2026-12-25; its page, from 2019, has no AI label). It starts at 0:00 (Steven, 2026-12-25) and a 16 s phrase repeats so it ends under the credits. **The license needs a credit wherever the film is shown**: "Warm Vacuum Tube" by Admiral Bob (feat. starfrosch), CC BY 3.0, ccmixter.org/files/admiralbob77/59533.
- `lint.html`: the scene for the public scene linter. From `~/Sites/scene-linter`: `node bin/scene-lint.mjs <this folder> --page lint.html` (20 s; `--confirm-flicker --shots <dir>` takes 5 min or more). Flicker still listed is party walls, undersides and same-colored overlaps, which don't show; the ground's layers are kept 6 mm or more apart. It also gives the linter both tracks, to find anything solid in a train's way or within 8 ft of the middle of a track (2026-12-25); the end-of-track bumpers it reports are meant to be there.
- `assets/credits.js`: the final graphic, the Rogers Park film's with this film's credit lines (Steven, 2026-12-25). It follows the closing aerial, which is unchanged.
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
- The South Shore Cultural Center and its gate house are the model library's own (`south-shore-cultural-center`); its lake side is assumed. The South Shore stop's overhead shot turns from the train to it. Both approved 2026-12-25; the apartments in that shot stay plain blocks (Steven).
- **From the tunnel to 79th St** (2026-12-25) 205 more buildings within 47 m of the line are drawn in the same detail, outside the test stretch. Outlines are OpenStreetMap's and heights the 2022 LiDAR's; stories, years, uses, wood or brick, and pitched roofs come from City and County records where they exist (`tools/build-along.mjs` -> `assets/along.js`). Colors, windows, doors, porches and shop fronts are assumed: none was matched to a photo. Farther buildings stay plain (Steven: only along the track).
- **Every other building** (Steven, 2026-12-25: no plain gray boxes) has walls, windows, shop fronts, cornices and pitched roofs drawn by a shader (`assets/facades.js`), so 12,000 of them cost little; along.js now covers the whole film. Kinds and stories come from the records where they exist (9,485 of 12,717 buildings); colors and window layouts are assumed. The 2022 LiDAR gives garages the height of the trees over them, so `settle()` in stretch.js caps small buildings by size and recorded stories.
- **Cars** are the model library's own (`chicago-cars`): four bodies in sixteen paints. Steven asked for four drawn at random from the 100 makes and models most often in Chicago crashes: City crash data, vehicles (68nd-jvt3), drivers' and parked vehicles, spellings merged, "unknown" and "other" dropped, drawn 2026-12-25: Honda Civic (#4, 42,887 records), Dodge Journey (#37, 10,219), Jeep Patriot (#48, 8,165), Mazda CX-5 (#66, 5,731). Makers' dimensions; no badges. The fuller version is drawn within 24 m of the line.
- **Building detail** (Steven, 2026-12-25: "about 20% more refined"): windows set into the walls with sashes, blinds and curtains; brackets under the cornices, corner piers, keystones; shop displays, sign lamps and framed blank sign bands; piers, downspouts and back doors on side walls; vents, chimneys and stair heads on roofs. These small parts are typical of such buildings, not copied from each one.
- **Stations** are drawn roughly as they are today, all but 67th St and 93rd St.
- **67th St** (2026-12-25): two platforms, one outside each of our tracks, where the old station's still stand in the county's 2025 aerial and OpenStreetMap. An island between our tracks doesn't fit: they are 4 m apart. The shelters, benches and signs are assumed.
- **The crossovers** round 65th St and past 67th St are real (2025 aerial). Their long ties, and one deck of ballast over 65th St, follow the aerial. Wire posts north of 71st St move to the nearest gap between tracks. `lint.html` checks the main line's and CN's tracks too.
- **93rd St station** (`assets/terminal.js`): outlines of the canopy, houses, shelters, walls, fences and the wires' end frame from OpenStreetMap; looks from photos of June 2024. Heights are judged from the photos; the ramp's two flights, the houses' windows, benches and bins are assumed.
- **The park** round the Cultural Center (`assets/park.js`): golf course, paths, beach, lots, walls and breakwaters from OpenStreetMap. Colors, mowing stripes, flags and the shore's boulders are assumed.
- **Trees** within 168 m of the line, in the park and round 93rd St are the 2022 LiDAR's high points that aren't buildings: real places and heights, assumed kinds and crown sizes (`tools/build-grounds.py` -> `assets/grounds.js`). Some may have gone or been planted since. Farther ones are assumed.
- **Street details** outside Jeffery to Yates (`assets/street.js`): lights, benches, bins, hydrants, blank parking signs, crosswalks and people stand by the real curbs, but their places and styles are assumed.
- **Cars** are only parked at the curb: none wait at the crossings, stand in 71st St or Exchange Ave, or block a side street (Steven, 2026-12-24).
- The two passing trains, the cars, people, street trees and lamp spacing are assumed. Speeds are assumed, shown four times faster than life.
- **SACRED Apartments**, 9212 S. Burley Ave (`model-library/sacred-apartments/`): under construction, drawn finished as in the City's June 2022 Plan Commission deck. Its lot's old trees are replaced by the planting plan's. The mural wall and signs are blank.
- **Lots round 93rd St** (`assets/lots.js`): surfaces, stalls, islands and the garden at 3126 E 92nd St are placed from Cook County's 2025 aerial. Steven (2026-12-25): no cars or trucks on empty lots, so the storage lot at about 9139 S Baltimore Ave, full of vehicles in the aerial, stands empty. Weeds, cracks, colors, the scrap heaps behind 9301 S Baltimore Ave and the cars in Metra's stalls are assumed.
- South Works: only the library's Quantum Park, Advocate hospital and ore walls stand there, small in the closing aerial; the rest is a plain field. Steven (2026-12-25): leave the ending as it is.

## Rendering faster (2026-12-25)

Timed on the same 15 s (60-75 s, 720p, one Chrome, M1): 6.0 frames/s before, 7.8 after.

- The sun's shadows are drawn once a picture, not once for each of its three blur passes (`sunSet` in assets/scene.js): 6.7.
- The trees are split into 400 m squares (`sections`), so those out of sight aren't drawn: 7.7, and the picture is the same.
- `--draft` draws one picture a frame instead of three: 16.6. For timing and cards only.
- `--patch old.mp4 --start A --end B` renders only those seconds again and joins them into a copy of the old video.

Bridge girders don't stand up beside a track closer than 2.6 m (`crowded`), found by the scene linter's track check.
`npm run check` fails here, and did before: index.html isn't set up as a HyperFrames composition.

## To do after preview v7 (Steven, 2026-12-25: "needs so much work")

Wait for the rest of Steven's notes before starting. Then all four:

- Stations: riders on the platforms, and each stop closer to the real one instead of one repeated design.
- Cab: the Rogers Park film's dashboard (street map, door status, clock, speed-up label).
- 83rd to 93rd: empty lawns, blank garages, rows of identical trees.
- 71st St and Exchange Ave: more people, more variety in the plain buildings.
- The linter still finds the tunnel roof under the main line too low for its standard train outline.
