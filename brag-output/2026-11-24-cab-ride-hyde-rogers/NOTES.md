# Cab ride: Hyde Park to Rogers Park

The X1 from **59th (University of Chicago)**, the stop for the Obama Presidential Center, to **Rogers Park**,
in the operator's seat: no transfer, 18 stops, 17 miles. Copied from the main film (`../2026-11-15-cab-ride/`,
v19) on 2026-11-24. It has its **own diverged copy** of `assets/cab-ride.js`, so port scene changes by hand.

## Brief

| | Decision |
|---|---|
| Audience | Train nerds |
| Length | 4–6 minutes. Variable speed: 8x on the open-air ends, 4x in the tunnel and downtown. Full dwells at 59th, Union Station, Chicago/Halsted and Rogers Park; quick dissolves at the rest |
| Format | Horizontal 16:9 |
| Lighting | Morning rush, like v19 |
| Overlays | Same as v19 (captions, minimap) |
| South junction | The rendering the main film already has |
| Other trains | CrossTowner double-deckers (a four-car KISS) on the Metra Electric, the UP North and in the tunnel; a FLIRT like ours on the South Shore's track at 27th |
| Audio | v19's train sound and announcements, plus a house music bed (laerlooper) |
| Ending | 79 min today vs 49 with CrossTowner (Trip Planner, updated 2026-11-28 from 78 vs 47); one seat instead of Metra Electric + walk + Red Line; UChicago to Loyola; jobs reached (LODES) |

Trip times are the planner matrix's, 8 AM, station to station (`planner/data/matrix/{today,scenario}/0800/`).
Today: ME to Museum Campus, 10-min walk, Red Line Roosevelt to Morse. CrossTowner: X1 from 59th, no transfer.

## The route (X1, CrossTowner GTFS)

| Segment | Stops | Track miles | In v19? |
|---|---|---|---|
| South, on the Metra Electric | 59th, 55th-56th-57th, 51st/53rd, 47th (Kenwood), Oakwood Blvd, 27th, McCormick Place | ~5.2 | No |
| Core | 18th, Roosevelt, Taylor/Clinton, Union Station, Randolph/Clinton, Chicago/Halsted, Division/Elston, Clybourn | 5.7 | Yes |
| North, on the UP North | Addison/Lincoln, Ravenswood, Peterson/Ridge, Rogers Park | 6.4 | No |

## Progress

1. Done: copied the film; TODO #1 and #2 (see `TODO.md`).
2. Done: track. `node tools/build-tracks.mjs` writes `assets/tracks.js` from OpenStreetMap (Overpass, cached):
   - `ME_LINE`: the Metra Electric from ~400 m south of 59th, through McCormick Place, the S-curve north of it,
     and 18th, with the train on the northbound local track (the eastern of the middle two of four), which every
     platform from 59th to 18th serves. Past 18th's footbridge it eases (12.7 m, over ~430 m) onto the main film's
     straight before the south ramp (`JOIN_SIGMA`). The main film had a straight chord from McCormick Place to
     18th, 20–50 m off the real tracks, missing the curve.
   - `UPN_LINE`: the UP North (relation 3117572) on from where `LOW_LINE` ends to ~1.2 km past Rogers Park.
   - `buildPlan` puts them on the ends of the plan, smoothed like the UP North always was. The plan is 18.2 mi.
     `D0` (in `createCabRide`) is where the main film's first frame would be along the plan, so a point s metres
     along the main film's straight is `D0 + s` (the south ramp, `START`, McCormick Place). The south corridor
     now follows the line (`curvedCorridor`). The ground rectangle grows to cover the plan (otherwise the longer
     corridor's hole broke it and hid the ballast).
   - The film still plays McCormick Place → Clybourn.

   Platforms (OSM): one island between the middle two tracks at 18th, McCormick Place and 47th, so doors open on
   the **left** there; at 51st/53rd, 55th-56th-57th and 59th each pair has its own island, so ours is on the
   **right**. The main film's 18th has side platforms with doors on the right; step 4 should change that.
3. Done: timing. The film runs 59th → Rogers Park, **5:34** (4–6 min is fine).
   - `CALLS`: all 18 stops in order. `ALL` stays the main film's 8, the ones with platforms and crowds; the new
     ones (`SOUTH_STOPS`, `NORTH_STOPS`, GTFS positions, the train centred on them) are timing-only until step 4.
   - `speedupAt(d)`: 8x (`SPEEDUP_ENDS`) on the ends, 4x from 18th through Clybourn, easing between them on the
     runs McCormick Place → 18th and out of Clybourn. Each run's film time (`tf`) is integrated from it.
   - Dwells: 6 s at 59th, Union Station, Chicago/Halsted (the aerial shot needs it) and Rogers Park; 3 s at the
     rest. Every stop is 60 s on the clock. `clockAt` adds up the phases' real time from 7:41 at 59th.
   - Running side: the UP North runs on the left. `sideAt(d)` is the train's side of the line: right on the Metra
     Electric and in the tunnel, left on the UP North, the two tracks swapping through a diamond just past
     Chicago/Halsted's platforms (`XO_FROM`, assumed). The UP North line is shifted `UPN_SHIFT` (2.15 m) east of
     OSM's northbound track so the train runs on that real track. Boarding, alighting and "Exit on the left"
     follow it (`S.our`, `S.doors`). The UP Northwest's track (west) now curves away at Clybourn instead of
     running on to Rogers Park.
   - Captions, announcements and the minimap are still timed to v19 (step 6).
   - Seen, not fixed: the aerial pull-away above Chicago/Halsted smears at ~199 s (v19 does the same at 136 s);
     at 8x the overhead-wire frames leave ghost copies (motion blur sampling); peak speeds reach 84–99 mph.
4. Scenery and stations.
   - Top speed capped at 79 mph (`TRAIN.top`), Metra's limit. The film is 5:36.
   - City: `node tools/build-corridor.mjs` writes `assets/city-corridor.js` (22,230 buildings, streets, water,
     parks within 500 m of the new track, outside `city-wide.js`'s area; same rules as `build-city.mjs`), which
     `index.html` adds to `city-wide.js`'s lists. Its Overpass queries go through the Chicago Cityscape CLI
     (`cli/overpass.php --json`: the paid Overspan endpoint, then the public servers), one at a time, 55 s each;
     water and parks from the OpenFreeMap tiles. Landmarks: the Obama Presidential Center, the Griffin Museum of
     Science and Industry, McCormick Place's halls.
   - Motion blur: the shutter shortens as the speed-up rises (`SHUTTER * SPEEDUP / speedupAt`), and the samples
     increase where the train moves more than ~0.3 m between them, so 8x looks like the main film's 4x.
   - Tracks: the Metra Electric's other three tracks where OSM has them (`ME_SIDES`, from `build-tracks.mjs`);
     our other track is its real southbound local (`meSide(1)`) until it closes in to -OFF before the ramp. The UP
     Northwest's two tracks (moved west past the platforms, assumed) curve away at Clybourn.
   - Stations: `islandStation` builds the Metra Electric's islands (`ISLANDS`): our side's, with a canopy, the
     name facing both tracks and a stair down to an underpass (18th's: up to the footbridge, replacing the main
     film's side platforms), and at the Hyde Park stations the western pair's across the tracks. The UP North's
     new stops are side platforms with a footbridge, like Division/Elston (all assumed). Crowds stand by
     `platAt` (x metres back from a platform's edge), so the main film's stay where they were.
   - `curvedCorridor.has` uses a grid (the corridors are miles long); the Metra Electric's wires follow the curve.
   - Assumed and not modelled: the UP North and the Hyde Park Metra Electric are on embankments with street
     viaducts in reality; here, as in the main film, the line is at grade.
5. Done: other trains, met at our stops (at 8x one passing on the open line is gone in a blink). They are the
   CrossTowner double-decker (`makeKiss`: a four-car KISS, `assets/kiss-train/`, 106.2 m) everywhere but 27th, where
   a FLIRT like ours (`makeTrain`) runs on the South Shore's track. (The stand-ins they replaced, `makeConsist`'s
   Highliner, South Shore and UP North push-pull, are in git history; `makeConsist` now builds only the Brown Line
   train.) `OTHERS` says where and when, `frontAt` moves them (arrive and stand, pull away, or run through):
   - 59th: a southbound double-decker beside us at the western island, pulling out at 4.6 s (in the opening shot).
   - McCormick Place: a southbound double-decker draws in on the far side of our island; those waiting board it.
   - 27th: a FLIRT runs through southbound on the outer western track (the South Shore's).
   - Addison/Lincoln: a double-decker runs through southbound.
   - Rogers Park: a southbound double-decker draws in at the east platform; its riders board.
   - Union Station: the train the other way (`meetTrain`) is a double-decker too, its windows lit, its pantograph at
     the tunnel's wire (5.3 m); so is the one that pulls in to Chicago/Halsted in the closing shot (`southbound`).
   - The tunnel needed no enlarging for it: the KISS is 4.84 m to its roof, under the tunnel's wire (5.3 m) and the
     station boxes' ceilings (6.0 m), and the bore (5.3 m radius, centred 2.7 m up) clears its upper corners by 1.4 m.
6. Done: words, sound and the map. The film is **5:49**.
   - Announcements: `build.py` writes them from `STOPS` (spoken name, transfers, door side) for all 18 stops; Zoe
     speaks them. `tools/place-audio.mjs` places them by each stop's own dwell: the full sequence at the four full
     stops; at the rest the door chimes and "Next stop…", without its pre-chime where the run is too short.
   - Cards: the Obama Center (59th), the Metra Electric (51st/53rd), "Into the tunnel" (18th), "On the left"
     (Ravenswood), and the ending, under a dimmed view from Rogers Park to the stop at Howard/Clark (see "The ending at
     Howard/Clark" below; it was once `REVEAL_TAIL`, the train running on past Rogers Park):
     79 vs 49 min (was 78 vs 47 until 2026-11-28), one seat, campus to campus, 155,000 more jobs, then "Plan your own trip".
   - Jobs: `analysis/r5r_jobs_59th.R` (LODES 2023, 8 AM, from 59th St): within 60 min 1,122,206 today, 1,277,235
     with CrossTowner (+155,029, +13.8%); within 45 min +122,605. In `analysis/results/jobs_access_59th.csv`.
   - Minimap: rebuilt for the whole ride (`tools/minimap/README.md`); `tools/minimap/via-cityscape.py` sends the
     skill's Overpass queries through the Cityscape CLI. `assets/minimap-geo.js` keeps the opening map's view.
7. Done: music. "This Time With Soul!" by laerlooper (EJG), https://ccmixter.org/files/laerlooper/4570, CC BY 2.5,
   credited on the closing screen. Chosen over "Perpetual Motion (AndyPop Mix)" (andrewwainwright) and "Our Generation"
   (MartynJoseph2000). `tools/place-audio.mjs` loops it once (4 s crossfade), keeps it low under the train, dips it under
   every announcement, fades it in and out into the credits, and writes `assets/audio/music.m4a`. The repo ignores
   audio: copy the MP3 from `~/Music/CCmixter/` to `assets/music/`.

## Open questions

- Platform sides: settled from OSM's platforms (see step 2). Worth a glance at aerials when building them.
- Loyola is on the Red Line, not at Rogers Park Metra; "campus to campus" is approximate at the north end.
- Which Metra Electric tracks the X1 uses (assumed, not checked against Metra's track use): the inner west track,
  northbound, with southbound trains on the eastern of the middle two. Its track is the real one smoothed (two passes
  of an 80 m moving average) and leaves it 75 m short of the 18th St footbridge, easing in to the tunnel's spacing,
  where the real track swings 6 m or more west.

## Audio files

All the film's audio is AAC (`.m4a`, 192 kbit/s), written by `build.py` and `tools/place-audio.mjs`: as WAV the train
sound and the music bed were 64 MB each, over half of what goes to a render droplet (the folder is now ~20 MB).

## Embankments (from LiDAR)

Heights come from Cook County's 2022 LiDAR (ISGS `IL_Cook_DTM_2022` / `IL_Cook_DSM_2022` image services, sampled
along and across the tracks). In the scene, `EMB(d)` is the track bed's height above the streets, added to the
profile; `GAPS` puts a plate-girder bridge wherever a street (not a service road) crosses where `EMB` > 2.5 m.

| Stretch | Measured | In the film |
|---|---|---|
| Metra Electric, 59th to 47th | streets 4.5-6.3 m under the bed; fill +5.0 to +5.4 m | 5.3 m |
| 47th to about 43rd | descends to grade | eases to 0 over 750 m |
| Oakwood, 27th | at grade (even a shallow cut) | 0 |
| UP North, Chicago/Halsted | at grade, under the Chicago Ave and Halsted St viaducts (the LiDAR's ~6 m there is the viaducts, not the track) | 0 |
| Division/Elston, North Ave | Division 4.4 m, North 4.2 m | rises to 4.4 m |
| Clybourn to Fullerton | Ashland 5.5 m | 5.0 m, but for the sag below |
| Fullerton to about Bryn Mawr | fill +3.4 m Fullerton to Cornelia, +4.2 m at Addison, +3.5 to +3.6 m to Lawrence, +3.7 to +4.0 m on to Bryn Mawr | the measured fill (`FILL`, `lowered(d)`, since 2026-12-23); 24 streets dip under it (`DIPS`) |
| Hollywood to Howard | fill +4.7 to +5.0 m | 5.0 m |
| Armitage to Webster (within the above) | 2017 LiDAR: fill +3.9 m just past Armitage, +3.2 to +3.5 m to Elston, +2.4 to +3.0 m from Elston to 100 m short of Webster, +3.1 to +3.2 m near Webster; rail to street: Armitage 4.65 m, Elston 5.2 m, Webster 4.5 m | sags to 3.0 m midway (`EMB_SAG`); Armitage and Webster 4.7 m; Elston dips 2.0 m (`DIPS`) |

North of Clybourn (Armitage to Webster, about 500 m) the 2022 LiDAR's bare-earth model reads 2-4 m below the track, as
if the ground were open, but the 2017 LiDAR's bare earth (ISGS `IL_Cook_DEM_2018`) keeps the bed at 183.0-183.8 m (lowest,
183.0, from just south of Elston to 100 m north of it), level with the 2022 surface model, and dips only at the bridges; its
cross-sections between the streets show a solid bank (near-vertical on the west, likely a retaining wall; steep on the east,
about 1:1). So the 2022 classifier dropped the fill (it does the same from the river to Fullerton). The fill there is lower
than the film's 5.0 m: 2.4-3.9 m above the ground 24-60 m to either side (cross-sections at 130, 165, 200, 290, 330, 370, 410,
450 and 480 m past the Clybourn stop). So `EMB` sags by `EMB_SAG` (2 m) to 3.0 m midway (about 305 m past the stop), easing
down from the end of Clybourn's platforms (30 m past) and back up to 5.0 m 580 m past, before the Deering Bridge (591 m), at
no more than 1% (`graded`). That 1% limit, between the platforms and the Deering Bridge, keeps the bed 0.5-1.3 m above the
measured fill near Armitage and from Elston to Webster, and puts its low point about 80 m south of the real one; at Armitage
and Webster it leaves the bed 4.7 m over the street, close to the rail-to-street depths measured there (4.65 m and 4.5 m),
so those streets stay flat. Elston, 5.2 m under the rail, dips 2.0 m (`DIPS`, `streetDip`): level for 33 m from the middle of
its bridge, easing back to street level over 45 m, with a 2.5 m sidewalk and a low wall each side; the ground and the
railway's floor are cut away over the dip by the stencil (ref 2; the river uses 1), and the bridge's abutments reach down to
it. The dip is round the bridge, so nearby streets that run into it (Ashland, near the Elston intersection) dip with it. Under
the girders (deck 1.3 m) Elston clears about 3.9 m, Armitage 3.4 m, Webster 3.4 m; OpenStreetMap's posted clearances are
13'6" (4.1 m), 13'10" (4.2 m) and 12'2" (3.7 m). From the river to Rogers Park the fill is +3.3 to +4.1 m, also less than
the film's 5.0 m (the 5.0 m matches the streets' depth under the rail, not the fill), but that stretch is left as it is.
Check views: `tools/stills.mjs <dir> p9@<stop>` / `p10@` (from the street under the nearest bridge, east / west), `p11@` /
`p12@` (from above, east / west); `p13@7` / `p14@7` (Clybourn to the river: from the street, from above). For Elston:
`v17841.5,30,1.2,17896.4,0,1.5` / `v17951.4,-30,1.2,17896.4,0,1.5` (down the dip from the east / west) and
`v17836.4,70,45,17936.4,0,3.2` / `v17836.4,-70,45,17936.4,0,3.2` (from above).

Scene check: `node tools/scene-lint.mjs [--station <name>] [--shots <dir>] [--json]` finds signs cut into or hidden by a
structure, people in each other, in a structure or off the floor, and small steps between walking surfaces (thresholds in its
header; about 1.5 min; exits 1 when it finds anything). It reads `window.__cabRide.debug` (end of `createCabRide`).

## Shareable modules

The train's exterior and Bally's Chicago are their own modules, like the Deering Bridge: `assets/crosstowner-train.js`
(`buildCrossTowner`: a four-car Stadler FLIRT, Metra's battery train without its PowerPack; the PowerPack is kept on its
own in `assets/flirt-powerpack.js`, whose `BEMU_CONSIST` puts it back), `assets/kiss-train/` (`buildKiss`: the
CrossTowner double-decker) and `assets/ballys-resort/` (`buildBallysResort`). `node tools/export-models.mjs` writes each
as `exports/<name>.glb` with a preview PNG (see `exports/README.md`). `node tools/train-views.mjs <dir> [--lit] [--bemu] [--kiss]`
draws a train alone from set viewpoints (front, side, aerial, PowerPack...), for checking its design without the film.

- **The double-decker** (`assets/kiss-train/`) is the "Caltrain Stadler KISS" model (`assets/Caltrain-KISS-project.zip`)
  cut to four cars (B cab, G coach, F bicycle car with the raised pantograph, A cab: 106.2 m) and redesigned: the
  CrossTowner's white (#dce2e4) and teal (#0b7285), a deep teal band low on the side that climbs at each cab to meet a
  teal band straight across under the windscreen (Caltrain's red top and red stripe gone), a nose raked back 0.5 m more
  at the roof, a square-footed windscreen, a slim headlamp bar in place of the KISS's twin-lamp pod, horizontal low
  lamps, a "CrossTowner" wordmark on the cab cars, invented fleet numbers (2131...), and no Caltrain or Stadler marks.
  The body, roof and running gear are the model's (`body.js`, `roof.js`, `gear.js`); `index.js` lays it out like the
  FLIRT (cars along +z, `userData { len, from }`), so `placeTrain` stands it on the track. The KISS has two sets of
  doors for Caltrain's two platform heights (low ones mid-car, sill 0.55 m; high ones over the bogies, 1.44 m); the
  CrossTowner keeps only the end doors, their sill at the film's platform height (1.10 m), and the low doors' places get
  lower-deck windows. (Nov 28 fix: the GLB had all four cars stacked at the origin, because `buildKiss` leaves placing
  them to the film, so the gallery showed B's wordmark over F's end window, two fleet numbers side by side, a "wide door"
  that was another car's body showing through, and z-fighting specks. `buildKiss({ layout: true })` now strings the cars
  out along -z, as the FLIRT's does, and `tools/export-models.html` and `tools/train-views.html` use it; car A's wordmark
  moved from -11.00 to -11.93 m, 2.26 m clear of its door as on B, since at -11.00 it covered the door window.
  `train-views.mjs ... q1 q2 q3 q4 --kiss` gives one side view per car.)
- **Bally's Chicago** (`assets/ballys-resort/`) is the "Bally's Chicago exterior model" (`assets/Ballys-Chicago-Project.zip`,
  after HKS's Phase 1 site approval): the casino podium with its parking decks and green roof, the hotel tower, and
  the riverwalk and park. Its four modules are the model's as delivered, but for two changes: the landscape's ground slab
  is left out (the film has its own ground), and the glass mirrors a painted sky (it went black with none). Its own
  streets, river, neighbours and people are left out. It is registered by fitting ten named buildings of its context data
  to OpenStreetMap's (turned 2.5 degrees, then moved; each within 11 m; its railway lands within about 3 m of OSM's);
  its outline clears OSM's buildings. The earlier model, `assets/ballys-chicago.js`, still supplies `ballysPlan`, for
  the employee car park west of the tracks (its east side now follows the line, 19 m off; redrawn 2026-12-23, see "Casino lot" below).
  (Nov 28: `landscape.js`'s riverfront redrawn to HKS's Phase 1 landscape plan, sheet 14, and its park rendering,
  sheet 24, after Steven asked where the "park mixed with roads" came from. The park is now one open lawn sloping
  gently to a single curved stone edge above the riverwalk, beds only along the top of the slope (some red-orange, the
  sheet 24 perennials once misread as three red "entry frames", now gone), one walk, the riverside path, one stair and
  ten shade trees clustered at the south end. Gone: the stepped terraces, extra walks, spurs, 82 boulder seats, Jefferson's
  cul-de-sac and the riverwalk on to Grand Ave (none in Phase 1). Jefferson ends plainly where the park does; the hotel
  drop-off runs under its porte cochère on the south-west face; the casino drop-off is 25 m shorter; two floating
  wetlands, not four.)
- **The line by Bally's** (`RR_STRIP` in `cab-ride.js`): the straight from the 1000 m curve to Chicago/Halsted ran 4-11 m
  east of the railroad's land, so its north ramp, trench and platforms sat on the Bally's site and its new Jefferson
  St. Checked against Cook County's 2025 parcels (Cityscape database, `parcel_2025`, class RR), the county's 2025
  orthophoto (`CookOrtho2025` ImageServer; note `exportImage` widens the extent to the requested size's aspect, so read
  the returned extent with `f=json`) and OSM, the line now eases over into the middle of that railroad strip (25-40 m
  wide, the old spur's tracks between the site and Halsted St): up to 25 m west, in the bore from about 1 km before the
  stop, back toward the straight through the platforms (a reverse curve of about 730 m) and along the curve onto the
  UP North. The portal stays just north of the Ohio St feeder ramp. Conflicts looked for: the resort is now 25 m or
  more away; the trench and platforms are inside the railroad's parcels but for a small non-RR parcel at the ramp and
  the street under Chicago Ave; 734 N Halsted and 825 W Chicago Ave (7 storeys) come within the cleared corridor but
  are 11.5 and 13.4 m from the line, clear of the platforms, so they are kept (`KEPT`); the UP North join tightens from
  305 m to 287 m; the timing moves by 0.03 s.
- **The Ohio St feeder** (`assets/ohio-feeder.js`, `buildOhioFeeder`, `ohioFeederSite`, `OHIO_FEEDER_CENTRE`; modeled by
  a subagent): the ramp between the Kennedy and Ohio/Ontario Sts, over the old C&NW yard, the CrossTowner's north portal
  (which opens under its west end), the North Branch and Kingsbury St. OSM's city data has no motorway links, so
  before this there was nothing here but the flat emergency road between the two roadways (now skipped in the street
  loop). One structure carries both directions: two three-lane roadways with a barrier between, 26 m over the
  parapets; east of the bridge they part, eastbound down to Ohio St, westbound up from Ontario St at Orleans (both
  modeled).
  - Heights: the 2022 LiDAR, profiles along both roadways and three cross-sections (`refs/ohio-feeder/`). Street grade
    179.5 m west of the river, 180.9 m east. The deck rises from grade just east of the UP North's bridge (which carries
    the railroad over the feeder) up a walled fill at 4.4% to the west abutment (6.4 m), 7.8 m over the portal,
    10.9 m at the crest over the river (15.4 m over the water), 5 m at the east abutment, then down to grade at Orleans.
    Abutments where the DTM steps: -87.64477 and -87.63928. The river span re-checked across mid-river (-87.6420): deck
    190.9-191.0 m over its whole width, water 175.6 m; the bascule's leaves were down (no high readings).
  - Clearances: the girders' underside is 5.5 m above the ground over the portal; the trench's walls, wires and frames
    are all below ground there, and no bent stands within 18 m of the line (the first span, 68 m, clears the line and
    the yard tracks). Checked from the trench looking back at the portal.
  - The cut, west of the UP North (Steven, 2026-11-28): from the UP North's bridge (not in the film: its tracks end at the
    junction, so nothing floats) under Halsted St and Milwaukee Ave to -87.6503, where it's brought up to the film's
    ground by the Kennedy (the real one runs on down into the Kennedy's trench; not drawn). The road at its LiDAR depth
    below the street beside it: 6.1 m under Halsted's deck (road 175.9 m, deck 182.15), 6.4 m under Milwaukee's (175.6,
    182.0-182.2), 6.7 m at the lowest between them (174.3, ground ~181); vertical walls 15 m south and 18 m north of the
    middle (the south wall is vertical in the LiDAR; the north side is really a slope), a parapet and rail on each.
    The cut's outline is written into the stencil (ref 2, as the streets' dips under the UP North are), so the ground
    and parks aren't drawn over it; the streets still are, so the film's Halsted and Milwaukee stay at street level and
    the module adds their bridges under them (1.3 m slab with girders, sidewalks, parapets and rails, 22 m wide).
    Cross-sections at -87.6474, -87.6482, -87.6490, -87.6500 and along both streets: `refs/ohio-feeder/lidar-*.csv`.
  - Assumed: where the bents stand (about 30 m apart, kept off the tracks, the trench, Kingsbury St and the river; the
    real piers are hidden under the deck in the aerials and the LiDAR), the columns, cap beams, girders (2 m) and their
    colour, the parapet and rail, and the lane paint. OSM tags the river span movable (a bascule); it's drawn fixed.
- **Museum Park** (`assets/museum-park.js`, `buildMuseumPark`): the towers south of Grant Park, west of the south portal:
  NEMA, One Museum Park, The Grant, Museum Tower, Museum Pointe, Museum Park Towers 1 and 2 and Sky55, from OSM's
  footprints and parts. `museumParkSite` gives one outline per footprint, and OSM's buildings inside them are cleared.
  The Michigan Ave towers are still OSM extrusions.
  - Heights: the podiums and mid-rises are measured with the 2022 LiDAR. The LiDAR has no returns from the five tall
    towers' roofs, so those use OSM's heights; One Museum Park's levels are scaled to its published 221 m.
  - Looks: checked against Commons photographs (credited in the module's header):
    - NEMA: dark glass in a light frame with heavy piers, and a white finned podium.
    - One Museum Park: blue glass with balconies, a silver elliptical core, and a crown of fins and a winding band wall.
    - The Grant: green glass with balconies and a braced screen on its rounded top.
    - Museum Tower and Sky55: dark glass in a white grid.
  - The architects' copper dome on One Museum Park appears in no photograph, so it's left out.
  - Previews: `previews/museum-park/` (the model alone from the south-east, the north and NEMA's top; and the film from
    the south, from the south-east and at cab height).
  - Assumed: storey heights, the facades' proportions, which columns have balconies, where One Museum Park's crown
    starts (205 m) and that its spiral makes one turn, and how The Grant's 181 m is split between box, top and screen.
- **Soldier Field** (`assets/soldier-field.js`, `buildSoldierField`): replaces the OSM boxes and the instanced columns that
  stood in for it. The 1924 Doric colonnades on both sides (22 columns in a double row, 9.4 m, on a 14 m base; four end
  pavilions with pediments), the old horseshoe wall round the south end, the north plaza and lawn on the garage (13.5 m),
  and the 2003 bowl: the west grandstand's "saucer" cantilevered over the west colonnade (rim 37.6-43 m, frames to
  44.8 m), the east glass suite building behind the east colonnade (40.5 m), the field and stands. Heights from the 2022
  LiDAR; shapes from OSM's parts and nine Commons photographs (credited in the header). Assumed: the field at street level
  (it is about 2 m below), column details, the soffit. Updated 2026-12-23: the rim 3 m higher, single struts, the old
  wall's windows and south entrance, stepped seats, the grounds, light aging. `soldierFieldSite` clears OSM's buildings
  and keeps the film's trees off, now also from the promenade and the beds west of the north lawn.
- **Halsted Pointe** (`assets/halsted-pointe.js`, `buildHalstedPointe`, `phases`): Onni's project at the southern tip of
  Goose Island (901 N Halsted), about 280 m east of the line north of the Chicago/Halsted stop. Phase 1 (Hartshorne
  Plunkard, 46 floors, 497 ft, under construction) inside OSM's construction outline (way 1187740901), 7.1 m south of
  OSM's building outline (way 1561094811), where HPA's setback and the City's site plan put it; then SCB's November 2026
  redesign: towers of 44, 51, 44 and 46 floors on one continuous podium per pair, a 13-story hotel, Pointe Park and the
  beach. From the City's Plan Commission deck (November 19, 2026, PD 1522: `931_N_Halsted_CPC_Draft_for_posting.pdf`)
  and HPA's drawings. The deck gives heights above Chicago City Datum; the model's y 0 is the raised terrace at +26 ft
  CCD, so B2 tops out at 171.9 m. Not to be confused with Onni's Halsted Landing (700 W Chicago Ave, PD 1399), beside the
  stop, which isn't modeled. Previews: `previews/halsted-pointe-cpc/` (the first version's: `previews/halsted-pointe/`).
- **Foundry Park** (`assets/foundry-park.js`, `buildFoundryPark`, `phases`): JDL's plan for the Finkl site (PD 1439),
  from the City's Plan Commission deck of January 15, 2026 (`2026-01-12_Foundry_Park_CPC_PD_PowerPoint.pdf`, by
  Hartshorne Plunkard and Nudge Design), about 410 m east of the line before Clybourn. Phase 1 in detail (the 520 ft,
  39-story tower at Cortland and Kingsbury, the brick hotel and two brick blocks round Central Square, the new streets and
  riverwalk); the later subareas from the deck's enlarged master plans (townhouses, river houses, three stepped podium
  towers, the curved riverside towers by the 606 extension, and two towers across the river by Elston). Placed on OSM's
  streets (six intersections, within 3 m); where the deck's drawing doesn't fit OSM (Dickens, Elston), the buildings keep
  to OSM's streets. Previews: `previews/foundry-park-cpc/` (the first version's: `previews/foundry-park/`).
- **The Salt Shed** (`assets/salt-shed.js`, `buildSaltShed`): the West Shed of the Morton Salt Company Warehouse
  Complex, 1357 N Elston Ave (Graham, Anderson, Probst & White, 1929-30; a Chicago Landmark since 2021; renovated by HBRA
  Architects for Blue Star Properties and 16" On Center, opened as a venue in 2023), in place of city-wide.js i 37826, a
  21.6 m box. 68.4 x 31.1 m, eaves 5.45 m, roof pitch 41 degrees, a monitor to the 19.65 m ridge (the 2022 LiDAR fits
  the west slope to 0.03 m); white corrugated roof with "MORTON SALT" in navy on its west slope, as every photo of the
  rebuilt roof shows; concrete and red-brown brick walls, the 2022 gallery on the east and the East Shed's two kept
  rusted trusses. OSM's outline (way 1316824002) is 10-30 m off at the ends, so the plan is from the LiDAR and the 2019
  NAIP aerial, and two of the Packaging Buildings' parts that ran into it are trimmed in city-additions.js. 1,058
  triangles. References in refs/salt-shed/ (non-open ones in private/).
  v2 (2026-11-28, Steven: the building with the name, the outdoor stage): the Packaging Buildings' four-story brick
  block (27.8 x 14.7 m, parapet 16.0 m, 2022 LiDAR) with "SALT SHED" on its north parapet and "WINTRUST" under it, and
  its wings (8.8, 8.7, 5.5 m), in place of OSM parts i 37894-37899 (saltShedSite's new ring clears them and the
  trimmed 37827/37898); the Fairgrounds' lawn and fence, the stage (canopy on four truss towers, "SALTSHED" fascia,
  line arrays) and two lighting towers. The stage's place and design and the sign's letters are assumed: no openly
  licensed photo of either, and no post-2022 aerial (Cook County 2025 timed out). Stills 10-18 on the Desktop.
- **The Blue Line's island entrance at Chicago/Milwaukee/Ogden** (`assets/chicago-blue-entrance.js`,
  `buildChicagoBlueEntrance`, `chicagoBlueEntranceSite`): the "Your New Blue" entry kiosk (installed February 2020,
  Chicago-L.org) over the stairway from the traffic island down to the Chicago station's mezzanine, in place of
  city-wide.js i 9491, a 6 m white box with windows (Steven, 2026-11-27: "actually the blue line subway staircase").
  7.9 x 2.5 m and 3.5 m to its flat roof (the 2022 LiDAR), its long side along Milwaukee Ave: steel posts, brushed-steel
  panels to 1 m, glass to the roof, a dark fascia with "Chicago" / "Blue Line" signs, the stair opening and its granite
  treads, open at the north-west end (assumed), a blue roundel. Colors, signs and the open end are from CTA's rendering
  of the same kiosk type at Grand, not a photograph of this one (none allowed was found): want checking. It shows in
  the hero 360 view (south face, about 820 m off, 25 degrees down).
  The same module draws the other four kiosks of the same type (`buildBlueLineKiosks`, `blueLineKiosksSite`, the list in
  `BLUE_LINE_KIOSKS`; Steven, 2026-11-28): Chicago's north stairway (north side of Chicago Ave, in place of i 9492) and
  west one (south-west corner, i 9493), and Grand's three (Halsted St north of Grand, i 9490; north side of Grand, i 9488;
  south side, i 9489). All 3.4-3.5 m tall and 8.0-8.4 x 2.5 m in the 2022 LiDAR, square to the street grid; placed from
  the LiDAR, the OSM subway_entrance nodes and Nearmap's vertical of 2026-03-09 (refs/chicago-blue-entrance/private/).
  Open ends assumed at the end by each OSM node, away from the intersection. Two things to check: Nearmap shows the
  roofs blue (the model's are gray, the island's kept as first built), and by the same node rule the island kiosk would
  open to the south-east, not the north-west. Grand doesn't show in the hero frame (217.03 s).
  References in refs/chicago-blue-entrance/ (Nearmap's in private/).
- **1840 N Marcey** (`assets/marcey-1840.js`, `buildMarcey1840`): Sterling Bay's two towers by Solomon Cordwell Buenz
  (PD 1605; Plan Commission June 20, 2024; passed by the City Council, scaled back, July 16, 2025; not started), on the
  strip between Marcey, Kingsbury, Clifton and Wisconsin, about 690 m east of the UP North beyond Foundry Park: A, 19
  stories to 68.6 m, and B, 16 stories, 59.4 m north of its notch and 53.3 m south of it, both on 12 m brick-and-glass
  bases; 590 homes. Footprints traced from the PD's roof plan; heights from its elevations (A's label is blurred, so
  its 225 ft is the scale bar's). Replaces city-wide.js entries i 28880 and i 29198. References (none openly licensed)
  in refs/marcey-1840/private/.
- **410 N Elizabeth** (`assets/elizabeth-410.js`, `buildElizabeth410`): the first (east) tower of PD 1528 (400 N
  Elizabeth; Tree Street Group with Mark Goodman & Associates; Archeo Design Studio; Clark Construction; 33 stories,
  106.2 m to the main roof) as it would stand at level 7: levels 1-4 finished in the PD's champagne fins and fritted glass
  in a charcoal frame (levels 2-6 are parking behind that screen, so no apartment windows), levels 5-7 bare slabs and
  columns with guardrails and netting, the core with its climbing forms to 28 m, and a red hammerhead crane south of
  the tower (its spot from Chicago YIMBY's photos). The builder's default puts the jib 20 m above the finished roof (my
  brief); the film passes `jibHeight: 60`, a free-standing height for this stage (assumed). The site is OSM way
  1308334948 (landuse=construction), which had no city buildings on it. 1,714 triangles. References (the PD ordinance,
  the Plan Commission slides, YIMBY's photos; none openly licensed) in refs/elizabeth-410/private/.
- **875 N Michigan** (`assets/875-north-michigan.js`, `buildNorthMichigan875`): the old John Hancock Center, in place
  of OSM's five tower parts, penthouse and two antenna boxes (city-wide.js entries 33028-33032, 36873, 33174-33175, and
  the canopies 36868, 36869, 36875, 36876; a 2 m kiosk, 36874, goes with them). The tower tapers in straight lines from
  80.8 x 50.3 m at grade to 48.8 x 30.5 m at the parapet (337.4 m, matching the 2022 LiDAR), with the penthouse to
  343.7 m, X-braces on all four faces (their levels assumed, from photos), and white antennas to 457.2 m (east, FCC
  via SkyscraperPage) and 424.3 m (west, assumed: Wikipedia's "reduced to 285 ft"). The lattice masts have a solid grey
  core inside their white members: the real steel is dense and full of feed lines and panels, and drawn as an open
  frame it looked hollow (Steven, 2026-11-27). About 2,100 triangles, 9 draw calls.
  References in refs/875-north-michigan/.
- **Willis Tower** (`assets/willis-tower.js`, `buildWillisTower`): replaces OSM's single 442 m box (city-wide.js
  entry 36109, whose antenna rule had also drawn two white masts 85 m too tall). The nine 75 ft tubes stepping back at
  the 50th (NW, SE), 66th (NE, SW) and 90th (N, E, S) floors, W and C to the 108th (436.4 m) and the penthouse to
  442.1 m; heights from the 2022 LiDAR. The antennas as of August 2026 (tips level at about 528 m, from a photo; the
  FCC's 527.3 m for the west); black louver bands capping the setbacks (TODO.md had asked for white ones; every photo
  shows black); the five glass boxes of the Skydeck Ledge on the west face at the 103rd floor. Previews:
  `previews/willis-tower/`.
- **Prairie Material's Yard 32** (`assets/prairie-material.js`, `buildPrairieMaterial`): the ready-mix concrete plant at
  835 N Peoria St by Chicago/Halsted (it makes concrete, not cement): 11 slip-formed aggregate silos with the conveyor
  gallery on top, the batch tower over its truck bay, four steel cement silos, the barge quay and crane, conveyors,
  stockpiles, trucks; all measured from the LiDAR. The film passes it its line (`railway`), so the yard's paving stops at
  the ballast and the fence and trucks keep off the track. Previews: `previews/prairie-material/`.
- The line past Chicago/Halsted now keeps to the industrial spur it follows (OSM way 927810930; `RR_STRIP`, 100 to 480 m
  past the stop): the plain curve had cut the corner by up to 14.7 m and put the track through Prairie's silos. The
  line is 5 m shorter; every later stop arrives 0.02 s earlier. The assumed extra track 10.5 m east of ours ends 100 m
  past the stop, short of the silos.
- **The 1901 Project** (`assets/project-1901.js`, `buildProject1901`, `project1901Site`, `PROJECT_1901_CENTRE`; 2026-11-28):
  the United Center as it stands and the first two buildings of the development planned on its parking lots (United
  Center Joint Venture, the Reinsdorf and Wirtz families; RIOS; Planned Development 522 as amended: Plan Commission
  January 16, 2025, City Council February 19, 2025; 9,463 homes, 1,309 hotel rooms, 660 ft at the tallest, six subareas
  estimated to open from 2028 (A) to 2040 (F); Phase 1 broke ground June 3, 2026). Steven, 2026-11-28: only the arena,
  the Music Hall and the West Garage are drawn for now; and, later that day, "the sidewalks and walkways between
  buildings". The South Garage and its hotel and phases B to F are not; the module's header lists them, and
  `refs/project-1901/private/` keeps the Plan Commission deck's massing slides for when they are wanted.
  - The Music Hall (Damen Ave, Monroe St to Adams St; 6,000 seats) and the West Garage (Damen Ave, Madison St to Monroe
    St) follow the City's file for PD 522 (`PD522.pdf`), which has two minor changes since the ordinance: May 28, 2026
    (RIOS's sheets revised April 21: the garage lost its rooftop park, the hall moved 50 ft east, both redesigned) and
    September 24, 2026 (a new site plan and landscape roof plan). The January 2025 deck's designs are superseded.
    - Music Hall: 135 x 118 m (OSM's construction outline, which matches the City's plans to 1-2 m); a 19 ft
      brick-framed base with storefronts, a planted terrace on it along the north and west with the stair up from
      Monroe St, a 39 ft tier, the hall to 78 ft 6 in (23.9 m) and a 66 ft east block, in dark bronze metal panels.
      Refined 2026-12-03 (v2) to all four RIOS elevations and BrickVisual/RIOS's September 2026 renderings (Sun-Times,
      kept in `refs/project-1901/private/`): the main front faces east onto the plaza south of the arena, a glazed
      lobby (19-47 ft) under a lit soffit, the "CHICAGO LOVES MUSIC" marquee over red doors, "MUSIC HALL" letters,
      wings that sweep down (the renderings; the April elevations show steps), the hall's hipped top, patchwork
      perforated and embossed bronze panels, the loading dock's two coiling doors on Adams St, a perforated black
      guard round the terrace, louvered rooftop equipment, a pale membrane roof (assumed). 2,483 triangles, 35
      materials (was 2,136 / 27). Stills and `project-1901-v2.glb`: `~/Desktop/model-previews-2026-11-26/project-1901/`
      (`music-hall-*-v2.png`); views script `refs/project-1901/music-hall-views.sh`.
    - West Garage: 88 x 103 m, two levels and parking on the roof (29 ft; fascia about 32 ft), dark brick with
      storefronts facing the arena and the park, a dark green stair core to 47 ft. OSM's outline stops 21 m short of
      Madison St; both City plans carry the building to a 10 ft setback there, so the plans are followed.
  - The United Center: OSM's footprint, atrium and office building; heights from the 2022 LiDAR (roof crown 42.3 m,
    eaves 31-33 m, corner blocks 23.9 m, atrium 21.5 m, office building 25.9 m); the look from two Commons photographs.
    It replaces a flat 28.8 m box with windows on every side (city-wide.js i 1262), and the atrium and office building
    as 6 m boxes (i 34447, 38346). Also cleared: OSM's two construction outlines (i 38149, 38425) and site offices
    (i 37745, 37844), all drawn as 6 m boxes, and three small boxes by the arena (i 34444-34446).
  - The ground (section 4 of the module, at y = 0.06, over the film's streets and lawns at 0.02): concrete sidewalks on
    Damen Ave, Madison St, Adams St and Wood St, each from the film's curb to the buildings' line (so wider than the
    real ones: the film's streets are narrower); pavers for the walk between the garage and the arena, the park and
    plaza between the garage and the Music Hall, the Monroe St corridor along the arena's south side to Honore St, the
    walk east of the Music Hall and the atrium's forecourts; the West Park beside Damen Ave as four lawns; planters;
    planting strips along the curbs. What is paved, planted or lawn is from the September 2026 landscape roof plan; the
    planters' and lawns' shapes are plain rectangles (the plan's are free-form). East and south of the office building
    the walks keep clear of the lawns the film already draws from OSM. Not settled: the plan shows about 21 m between
    the garage and the arena; the model has 9 to 13 m (garage from the plan, arena from OSM).
  - Where it shows: in none of the film's aerial frames that were compared (the cab's own views and the opening shot
    were not compared: the site is 2.7 km or more to one side of the line). The site is 3.08 km from the hero shot's camera at bearing 215 degrees
    (south-west), and that shot looks south-east (153 degrees); frames compared with and without the module every 2 s
    through the Chicago/Halsted aerial (195.5-219.1 s) and in the south portal and Webster Ave shots are identical.
    It shows in the web page's hero 360 view, to the south-west, 6.7 degrees below the horizon, so
    `tools/web-panos.sh` must be re-run for the page to have it. There is no outside shot near Union Station or
    Randolph/Clinton (the train is in the tunnel). The free camera (`view`) cuts off at 2 km (`previewCam`'s far
    plane), so it can't see the site from over the line; the check views stand 1.1 km west of it.
  - Assumed: the hall's north-south extents where the elevations don't dimension them, its 7 m chamfers, which roofs
    are planted, the stair as ten steps; the garage's 8.8 m bays, its cores' sizes, the roof's stall lines; the arena's
    window bays (20 m apart), doors and sign sizes. No trees, people or cars. 2,136 triangles, 27 draw calls.
  - Previews: `previews/project-1901/` (`before/` and `after/`: the hero frame, the hero 360 view, four views of the
    site, two aerials from 1.1 km west of Union Station and Randolph/Clinton and one of the whole neighborhood from the
    south-east; `model/`: the module alone; `pano-hero-southwest-before-after.png`: the hero 360 view toward the
    three models, cut by `pano-crop.py` from 4096 px cube maps; `stills-before.mjs` and `cubemap-before.mjs`: copies of
    `tools/stills.mjs` and `tools/cubemap.mjs` serving empty stand-ins for the modules named in `STUB`, for the before
    views). The `after/` views were redrawn with the ground and the two neighbors below. References:
    `refs/project-1901/SOURCES.md`.
- **Malcolm X College** (`assets/malcolm-x-college.js`, `buildMalcolmXCollege`, `malcolmXCollegeSite`,
  `MALCOLM_X_COLLEGE_CENTRE`; 2026-11-28, Steven: "also model malcolm x college and the damen green line station, which
  are nearby"; modeled by a subagent, 15 minutes): the City Colleges' campus at 1900 W Jackson Blvd, across Adams St
  from the Music Hall (CannonDesign, design architect; Moody Nolan, architect of record; opened January 2016), as a
  massing model with its roofs and main facades. Every height is from the 2022 LiDAR: the tower 68.5 x 25.5 m and
  40.0 m, the Jackson Blvd bar 100 x 25 m and 20.0 m (turned 12 degrees off the grid), the wings 5 to 20 m, the garage
  136 x 39.5 m and 17.3 m. OSM has the college as one outline (way 388287815; garage 398847067); the split into parts
  is from the LiDAR, the roofs from the NAIP aerial, the facades from two Commons photographs. Its sidewalks and
  plazas are at their real places, so bare ground shows between them and the film's narrower streets. Replaces
  city-wide.js i 33453 and i 33459 (6 m boxes); the church on Adams St (i 4771) stays. Assumed: the facades no
  photograph shows (the north sides, the garage), floor heights, the walks' widths; the credits are from search
  results. 262 triangles, 20 materials. The module's header has the rest. Previews: `previews/malcolm-x-college/`.
  References: `refs/malcolm-x-college/SOURCES.md` (all open).
- **Damen station, Green Line** (`assets/damen-green-line.js`, `buildDamenGreenLine`, `damenGreenLineSite`,
  `DAMEN_GREEN_LINE_CENTRE`; 2026-11-28; modeled by a subagent, 13 minutes): the CTA's infill station at Lake St and
  Damen Ave (a CDOT project designed by Perkins&Will, built by F.H. Paschen; opened August 5, 2024), with 332 m of
  the Lake St elevated structure, since the film draws no Lake St "L": under the station and 100 m beyond each end of
  the platforms, cut clean. Drawn: the structure (top of rail 6.5 m, a bent every 15 m), two side platforms 132 m
  long under glass canopies, the glass station house (12 x 37 m, 10.2 m) with its lift tower, the green truss bridge,
  the north tower (20.6 m), the plaza and walks. The plan is OSM's (relation 17911266 and the station's own ways); the
  structure's height is the 2022 LiDAR's. The station was built after the LiDAR flight, so every height above the
  rail is from CTA's platform height and the proportions in seven Commons photographs; no drawing was read. No CTA
  emblem is drawn; signs say "Damen". Replaces five 6 m boxes that are the station's own OSM objects (city-wide.js
  i 37085-37088, 38385). Assumed: the bents' spacing, the canopies', bridge's and towers' heights, the north tower's
  plan. 1,876 triangles, 21 materials. The module's header has the rest. Previews: `previews/damen-green-line/`.
  References: `refs/damen-green-line/SOURCES.md` (all open).
- Where the three show (United Center and the 1901 Project, Malcolm X College, Damen): in no film frame that was
  compared with and without them (2, 6, 10, 109, 110.5, 196 to 216 every 4 s, 217.03 and 244.5 s: all identical), and
  in the hero 360 view to the south-west: Malcolm X College at bearing 213 degrees (3.33 km), the United Center 215
  (3.08 km), Damen 225 (2.87 km), all 6 to 7 degrees below the horizon. `tools/web-panos.sh` has not been re-run.
  All three are registered in `tools/export-models.html` and export to `exports/<name>.glb`; each GLB, with a JSON
  sidecar (origin, ground elevation, axes, counts), is also in `~/Desktop/model-previews-2026-11-26/<slug>/`.
  MODELING.md hooks a model only if it is in view in a frame: these three are in view only in the 360 view, and
  are hooked so the page's 360 view has them (Steven's brief for the 1901 Project asked for the hook).
- **Fifth Third Arena, now the Blackhawks Ice Center** (`assets/fifth-third-arena.js`, `buildFifthThirdArena`,
  `fifthThirdArenaSite`, `FIFTH_THIRD_ARENA_CENTRE`; 2026-11-28, Steven: "model the 5/3rd arena, too"; subagent, ~20
  min): 1801 W Jackson Blvd, south of Malcolm X College; the 2017 arena plus its 2026 expansion to the west (Generator
  Studio; two rinks, USG Arena and Rink 3; open March 2026), OSM's outline (way 556094621, which has the expansion).
  - Original arena from the 2022 LiDAR: roof 12.8 m, north and east bands 10.7/10.9 m, green-roofed east wing 4.9 m,
    core 10.8 m, entrance canopy 3.95 m. The expansion postdates the LiDAR: 52 ft (15.85 m) over USG Arena and 44 ft
    (13.4 m) by the old arena, from press reports of the 2023 application; the step's place, the 5.5 m brick base, the
    entrance pavilion's heights and the steel trellis are assumed from Daniel Schell's 2025 photos and the rendering.
  - Signs read "BLACKHAWKS ICE CENTER / PRESENTED BY FIFTH THIRD BANK" (the January 2026 name), on the north and west
    walls (placement assumed; no emblem). Lots: OSM's east lot, the drives, an assumed west lot; stall lines assumed.
  - Replaces city-wide.js i 33860 (a 6 m box). Not in any film frame (by the 1901 Project's checks: bearing about 210
    degrees, 3.4 km from the hero camera); in the hero 360 view, so `tools/web-panos.sh` must be re-run. Not checked
    in the film or exported to GLB yet. 16 materials, 17 draw calls, about 4,500 triangles (estimated, not counted). Stills: `~/Desktop/model-previews-2026-11-26/fifth-third-arena/`.
    References: `refs/fifth-third-arena/SOURCES.md` (no open photos exist; the rest is in `private/`).
- `node tools/model-views.mjs <out-dir> <module> <builder> [--centre NAME] <views>` draws any of these modules alone.
- `node tools/map-view.mjs <spec.json> <out.png> [--raw]` draws the whole scene from a web map's camera (MapLibre's
  `#map=` hash), with the CrossTowner line, a station's circle and labels on top: a "real" version of a Chicago
  Cityscape Development Map view. Specs in `tools/map-views/`; the first, `foundry-park-crosstowner.json` (2026-12-10),
  is Foundry Park Phase 1 with Clybourn. It needs `renderer` in `createCabRide`'s `debug`.
- RLE parts kit v3 (`assets/rle-kit.js`, 2026-11-28): lighter and closer to CTA's renderings, for all four RLE stations.
  Each station drops from about 560,000 to 145,000-215,000 triangles and from about 200 to 55-64 materials. How: people.js
  gets a THREE with fewer round segments (about 1,600 triangles a person; `rleKit({ peopleDetail: "full" })` undoes
  it); `crowd()`, `trees()` and `bake()` merge people (vertex colours, one matcap) and crowns (one mesh per leaf colour);
  the small signs share one 2,048 px atlas (`K.labels.*`; `K.signs.*` still make materials); look-alike materials share
  one. New: hammerhead piers (a bell, a deep cap; a station pier (capWidth > 12) reaches `D.carryWidth` 15.4 m with
  pedestals), edge beams under a wide (> 12 m) guideway's wing tips (`edgeBeam`, `D.edgeBeam` 1.15), mid-landings on
  stairs (`landings`, `landingLength`), opaque perforated red cladding, grey platform signs (`grid` for the address
  line), a transparent blue roundel, and `monolith()`. No station module changed. Backups of v2:
  the session scratchpad's `rle/backups/v2/`.
- RLE kit v4: piers from photos (`assets/rle-kit.js` `pier()`, 2026-11-28; Steven: "the pylon supports don't look great";
  Alex Cannon's Bluesky photos of Nov 20, 2026, in `refs/rle/private/bsky-acannon-2026-11-20/`, see `refs/rle/SOURCES.md`).
  `pier()` now builds the piers as built: a round 2.4 m column (32 sides, `D.columnRadius` 1.2) with a 0.7 m neck under a
  deep faceted cap, a 0.85 m vertical band over eight planar trapezoids tapering to an octagon round the neck (an
  inverted, truncated pyramid with chamfered corners), 6.4 x 3.4 m and 3.4 m deep by default (`D.capWidth/capLength/
  capDepth/capBand/capChamfer`). Station piers (capWidth > 12) are the same cap out to the deck's edge, 3.8 m along the
  line, deeper (3.4 + 0.13 per m of width over 6.4, at most 0.55 x height). Pedestals now sit fully under the edge beams
  (outer face flush with the deck's edge, `deckWidth` default carryWidth + 0.5). `style: "hammerhead"` keeps v3's bell and plate.
  Station edits: line piers' capWidth 8.0/7.6/7.2 to 6.4 (103rd, 111th, Michigan), and the old plate `capDepth`/`capLength`
  dropped (Michigan keeps 0.9 for its pier inside the stationhouse). 130th has no kit piers. Backups: `rle/backups/v4-pre/`.
- RLE kit v5: station piers sized to the renderings (`assets/rle-kit.js` `pier({ style: "station" })`, 2026-11-28; Steven,
  on 111th VIS03: "your piers are too big compared to the rendering's piers"). A station pier is now a plain round column
  with a smooth trumpet cap (a lathe, r = t^1.5) under the spine girder only, `D.stationCap` 4.4 m across x 3.6 m along x
  2.0 m deep (about 1.8 column widths; read against the 2.44 m column through VIS03's hand-tuned camera, assumed within
  ~20%), with a 0.25 m lip. The wings cantilever past it on a 0.6 m transverse rib each side, from inside the spine's web
  out to the edge beam (options `cantilever`, `ribWidth`, `spine`, `depth`); no pedestals. Line piers and `style:
  "faceted"` (v4) unchanged. 111th, 103rd and Michigan use it (Michigan's pier inside the stationhouse keeps v4's low
  cap). Counts: 111th 185,981 tris / 64 materials, 103rd 180,440 / 63, Michigan 182,830 / 62. Open: the stations' spine
  soffits (9.0 / 8.4 / 11 m) are wider than the new caps. Backups: `rle/backups/v5-pre/`.
- RLE kit v6: station piers as crossbeam hammerheads, from Steven's interview (`assets/rle-kit.js` `pier({ style:
  "crossbeam" })`, `crossbeamPier()`, 2026-11-28). Steven: v4's "triangle is too fat and starts too low", v5 "looks like a
  mushroom" with no triangle under the outer parts of the track; he asked for a "hammerhead crossbeam", deck unchanged. A
  plain round column (r 1.22, all three stations now) carries a crossbeam across the line out to `carryWidth` (deck - 0.5 m,
  tips under the edge beams), 2.7 m along the line, corners chamfered 0.25 m in plan. Flat top just under the edge beams'
  bearings (so the spine girder beds into it; no ribs, no pedestals); slim triangular underside, 2.4 m deep at the column to
  0.9 m at the tips, set by eye against VIS03's second pier (not measured), meeting the column with a plain shoulder about
  1.6 m below the spine's soffit. About 130 triangles a pier. `"faceted"`, `"station"` (v5) and `"hammerhead"` (v3) still
  build; line piers and Michigan's pier inside the stationhouse unchanged. Counts: 111th 180,185 tris / 64 materials, 103rd
  175,472 / 63, Michigan 178,690 / 62. Stills `rle-kit/v6-1-*`. Backups: `rle/backups/v6-pre/`.
- RLE 111th v3 (`assets/rle-111th.js`, 2026-11-28; standalone, not in the film): on kit v3 (`K.bake`: 806 draw calls
  down to 65; station piers with `pedestal`/`carryWidth`; signs with `grid` "11100 S | 350 W"; a `monolith()` at the plaza's
  south end) and its plaza rebuilt from CTA's June 2026 renderings through solved cameras (`scratchpad/rle/111th-v3/solve.mjs`:
  VIS02 from 14 m over the Agape Center's roof, VIS03 at eye level under the deck's east edge, VIS04A/B from the north end
  looking south-west). New, module-built: the red zigzag screen 12.5 m west of the line, a hexagonal play court and two
  seating courts, a beige walk under the deck's east edge, an asphalt path with bollards and a lawn on the east, low beds
  with boulders, double-headed light poles, a market court with stands and a banner near 110th Street, the 110th Place
  cul-de-sac. 184,129 triangles, 64 materials. Open: VIS02 shows no east stair where VIS01 (and the model) has one; the
  stair was pulled against the deck's edge. Backup of v2: `scratchpad/rle/backups/v3-pre/`.
- RLE Michigan v3 (`assets/rle-michigan.js`, 2026-11-28; standalone): on kit v3 (station piers with `pedestal` 0.79 m and
  `carryWidth` 15.4; signs' `grid` "100 E | 11600 S"; straight stairs, `landings: 0`, in closed 4.2 m enclosures without
  legs, as VIS01 and VIS02 draw them) and re-checked against VIS01 and VIS02 with solved cameras (`scratchpad/rle/polish2/`,
  `solve.py` on the 103rd agent's `cam.py`, field of view held). Following the renderings over the FEIS: the stationhouse is
  21 m long (X -26 to -5), not 41.5 m, so the pier at X 1.1 stands free in the plaza, as both renderings show; the fascia
  roundel moved beside it. No monolith (no rendering shows one). 181,606 triangles, 62 materials. Backup: `rle/backups/v3-pre/`.
- RLE 130th v3 (`assets/rle-130th.js`, 2026-11-28; standalone): on kit v3 (signs' `grid` "1300 E | 13000 S", E estimated;
  no kit piers or stairs to change), 52 people down to 37 and baked into one mesh (the glTF had 4 extra people materials),
  the walk's trees at detail 1, the plaza's and walk's trees 15 m tall with high crowns (VIS02), re-checked against VIS01
  and VIS02 with solved cameras. 191,893 triangles (from 215,565), 64 materials in the glTF (68 before the people were
  baked). No monolith.
- RLE 103rd v3 (`assets/rle-103rd.js`, 2026-11-28): on kit v3 (station piers with `pedestal` 0.79 m and `carryWidth`
  15.4, the signs' `grid` "400 W | 10300 S", straight stairs (`landings: 0`, to fit their red skirts), a `monolith()` in
  the south plaza), and matched to CTA's renderings by solved cameras (least squares on the piers' bases and caps, the
  stationhouse's corners, the deck's vanishing point; scratchpad `rle/103rd-v3/cam.py`, `cams2.json`). Moved to fit
  them: the piers by 103rd 35 m apart (22 m north, 13 m south); the stationhouse's front 23.5 m north of 103rd, 12.4 m
  wide (neither v2's 6.6 m nor the drawings' 14.3 m fits), 14.5 m deep, 4.4 m tall, its west half out past the deck
  under the stair; the north stairs 24 m long; the bus, pylon and Divvy dock. 178,000 triangles, 63 materials. VIS04's
  camera is still set by hand, and the exit enclosures read too near there. Backup of v2: scratchpad `rle/backups/v3-pre/`.

## The web page (tunnel.stevevance.net/cabride/)

The page around the film lives in `cabride/` at the repo root (plan: `docs/plans/2026-11-26-cabride-page-plan.md`).
The film side:
- `index.html?web` / `tools/direct-render.mjs --web` renders the cut for the page: no story cards, captions or minimap
  (the page shows them, with a MapLibre map); the badge stays. The cut is film 157 to 217.3 s: Union Station to the top
  of the hero pull-up at Chicago/Halsted (217.28 s), the 360 view's own frame, where the page opens the 360 view as the
  video ends. Its sound fades out over the last second, before "Next stop, Division and Elston" (217.16 s) begins
  (v2, 2026-11-27; v1 ran to 218.5 s and stopped mid-sentence, the cab dissolving back in).
- `tools/export-web.mjs <cabride/data> --from 157 --to 217.3` writes the page's data from the film: the story cards,
  stops, the train's track (lon/lat every 0.25 s), the route and the captions. Re-run it whenever the film's timing or
  line changes.
- `tools/cubemap.mjs` renders a 360 view from the scene (`createCabRide`'s `cube()`), as six faces or as tiles at a
  level of detail; `tools/web-panos.sh` renders the page's two views at Chicago/Halsted (from the hero shot's own camera
  at its top, 217.28 s; and on the platform beside the train's last car, d 14435) at 2048, 4096 and 8192 px, with the
  hotspots' directions from `cabride/data/places.json`. Phones load only the 2048 px tiles.
- Station signs are two-sided now (`twoSided`): they read correctly from behind, exit arrows pointing the right way.
- The overlays are three switches (`createCabRide`'s `opts`: `cards`, `minimap`, `captions`; index.html `?nocards`,
  `?nominimap`, `?nocaptions`, or `?web` for none of them; `direct-render.mjs --no-cards` etc.; `PARAMS="nocards"` for
  `tools/stills.mjs`). From v8 the film itself goes without the cards and the minimap (Steven, 2026-11-27), except the
  opening: the map of the terminals and the tunnel still draws with its two cards (TODAY, WITH THE TUNNEL), then fades
  away where it used to shrink into the minimap, and an "A PROPOSAL" card follows, so the film shared on its own still
  says the line isn't built. Cards marked `keep: true` are the ones that stay (`drawStory(t, true)`); `?web` drops them too.
- From v9 the minimap is back (Steven, 2026-11-27), on the cab's right-hand screen (once a static "Signals" diagram,
  now "Route"; 1.4 times its old size), drawn on its canvas every frame (`drawSignals`), so it shows only from the cab,
  not in the shots from outside. The opening map shrinks onto it (its corners slide straight to the screen's, as the
  camera sees it: `sigToFrame`) and fades into it. With `--no-minimap` or `--web` the screen is the old diagram. The
  hood over the two middle screens is shallower (3 cm past their faces), and the T-handle 7 cm further left, clear of it.
- Stops north of Clybourn take 30 s on the clock (`realDwellOf`), the others 60 s.
- Since left-hand running (2026-11-27) the train stands on the west track at Chicago/Halsted: the platform 360 view
  moves to 7.3 m left of the line (`--at 14435,-7.3,2.7` in `tools/web-panos.sh`), and the page's data (`export-web.mjs`)
  and video must be re-made with the 360 views, or the paused frame and the 360 view won't match.
- From the page's v4 (1.4, 2026-11-27) the page plays the whole ride: `direct-render.mjs --web --start 0 --end 333.1`
  (to the fade to black after Rogers Park, before the credits) and `export-web.mjs --from 0 --to 333.1`. The page pauses
  at 217.03 s, a quarter second before the top of the pull-up (`PAUSE_AT` = `film.hero.pullTo - 0.25`), so "Next stop,
  Division and Elston" (217.14 s) plays whole when the ride goes on; the hero 360 view is rendered at that same moment
  (`tools/web-panos.sh`). The v4 master was rendered in two halves joined (the first whole try ran the Mac out of memory
  at frame 7,650).
- `tools/web-wards.py` (run by `tools/web-panos.sh`) writes `cabride/data/wards.json` for the page's "Ward boundaries"
  switch: the City's 2023 wards (`analysis/data/wards2023.geojson`) laid on the ground and given as directions from
  each 360 view's camera, cut at 6 km (3 km bright) above Chicago/Halsted and 700 m on the platform, and for each ward
  candidate points for its name, spread evenly in yaw and pitch. The page draws the lines as markers over the scene
  (so they show through buildings) and, as the view moves, names each ward in sight at the candidate nearest the
  middle of its visible part (Steven, 2026-11-27: the 27th Ward, under the camera, had been named miles out of view).

## City data fixes

`assets/city-additions.js` corrects buildings the OSM-built city files get wrong, until OSM is fixed and the files are
rebuilt: index.html drops the generated buildings inside each `replace` ring and adds its `buildings`, which the film
draws like their neighbors. So far: Westerly, 740 N Aberdeen St (OSM way 791826141 has no height, so it was drawn 6 m
tall; now its 11-story U, 36 m, round a 7.5 m courtyard podium, heights from the 2022 LiDAR). A JOSM file adding
`building:levels=11` and `height=36` to the way was written for Steven (Desktop, westerly-740-n-aberdeen.osm); once OSM
has them and the city files are rebuilt, remove the entry.
- Halsted St over the North Branch (2026-11-27; Steven saw its elevation was wrong): the viaduct's north ramp used to
  run down across the river and stood in it as fill. Now the deck comes down from the viaduct's 8.4 m to 6.4 m before
  the south bank, crosses at 6.4-6.0-5.0 m (the 2022 LiDAR; OSM's bascule, way 24231504, layer 1) on girders with no
  piers in the water, and reaches grade 185 m north of the river (`H.bank`, `H.end`).
- Every train keeps to the left-hand track (Steven, 2026-11-27: on the Metra Electric to match the UP lines, and in
  the tunnel too), so past Chicago/Halsted our two tracks just run parallel under the wires; the scissors crossover
  that used to change sides there (`XO_FROM`, `trackAt`) is gone. `sideAt` is the west track, `otherAt` the east.

## People

The people are their own module, `assets/people.js` (`peopleKit`). It has ten kinds of rider:
- commuter (coat, shoulder bag, phone)
- student (hoodie, backpack, sometimes headphones)
- nurse (scrubs, lanyard, coffee)
- trades (hi-vis vest over flannel, boots, beanie, lunch bag)
- elder (gray hair, cardigan or quilted vest, cane)
- dress (dress with denim jacket or cardigan, tote)
- parent (zip jacket, jeans, crossbody bag)
- cyclist (dressed as the parent, with the bike)
- child (rain jacket)
- wheelchair user (sweater)

Each is varied by its seed: skin tone, hair color and style (a headscarf now and then), clothing colors, build and
height. Faces have eyes, eyebrows, a nose and ears; every hairstyle and the beanie keep above the eyebrows. Arms reach
their hands with two-bone IK, so hands meet a stroller's handle, a bike's bars, a suitcase's handle or a child's hand.

Each station's people are merged into one vertex-colored mesh per lot that comes and goes together (waiting for our
train, waiting for the other, got off), so they cost a few draws, not one per body part. The Quaternius rigged bodies
(`USE_HUMANS` in index.html) are off and their posing code is gone from cab-ride.js (it is in the git history).

Check views:
- `node tools/people-lineup.mjs <dir>` shows the ten in a row: front, three-quarter, side, back, faces close (`faces1`, `faces2`), and five variations of each crowd kind (`vary1`, `vary2`). Add `--seed n` for others.
- `node tools/stills.mjs <dir> p0@<stop>` to `p5@` show the film's wheelchair user, stroller, bike, family, traveller and couple; `p15@` to `p18@` show four of the crowd, close.

## The opening shot

The film opens on an 11 s shot (`INTRO`, `SHOTS[4]`, flight in `INTRO_FLIGHT`). It starts 240 m up, 650 m south of
where the plan begins, looking at the Obama Center's tower; it passes the tower to the west and comes down over 59th
St's platforms to just behind and above the operator's seat, then dissolves into the cab over the last 1.4 s
(`INTRO_FADE`). The ride, and everything timed to it (the opening map, the cards, the audio), starts at `INTRO`;
`clampT` holds the train at 59th until then, and `tools/place-audio.mjs` times the first announcements from
`arrivals[0].t`.

What the shot looks over beyond the corridor's data is `assets/city-intro.js`, from `node tools/build-intro-area.mjs`
(Overpass through the Cityscape CLI, cached). It covers Jackson Park, Woodlawn and the south of Hyde Park
(`AREA`: 67th to 55th, Washington Park's edge to the lake), with buildings, streets, parks and water the corridor
lacks. For the whole area it adds park paths, mapped trees, woods and residential streets. In the scene:
- the paths are pale ribbons;
- `plantTrees` plants trees thick in the woods, scattered over the parks, along the residential streets, and at the
  mapped trees, kept clear of streets, paths, buildings, water, the railway and the Obama Center's grounds.

The Obama Center itself is `assets/obama-center.js` (`buildObamaCenter`), with OSM's buildings on its site cleared. So is
the Museum of Science and Industry: `assets/msi.js` (`buildMSI`).
- Footprint: OSM's outline of the whole complex.
- Heights: measured from Cook County's 2022 LiDAR on a 3 m grid. The main hall's blocks are 14.3 m; the cross's gabled
  arms are 33 m wide with 28 m ridges; the central dome's crown is 44 m and its lantern 47.4 m; the pavilions are 15.8 m
  with small domes to about 23 m; the Space Center's dome reaches 20 m.
- Porticos and columns: assumed.

South of where the film's own alignment begins (about 240 m south of 59th), the Metra Electric runs on from OSM's main
tracks (`city.rails`): its four, under the wires, and east of them one CN track (OSM has two; Steven, 2026-11-27: there
are 4 + 1, so the inner one, within 6 m of the Metra Electric's, is left out). All five are on one 5.3 m embankment, as
the film's own is: cross-sections every 4 m, each the tracks it cuts merged into stretches; steep grassed sides (2.5 m
out), hardly seen, ringed with trees (planted with the opening's own); a plate-girder bridge between concrete abutments
over each street that passes under (not service roads); the film's colours; portals every 46 m and wires over the four
Metra Electric tracks only (OSM's `electrified=contact_line`, kept as `e: 1` in `assets/city-intro.js` by
`tools/build-intro-area.mjs`). North of d = 0, as far as the opening's area goes (just north of 55th), the film's own
embankment is widened east to take CN's track (`introEmb.beside`), with trees along its foot.

## Review batch, 2026-11-26

- **The lake** reaches the horizon: `assets/lake.js` (OSM's "Lake Michigan" shore, Indiana to Evanston, simplified to
  10 m; `python3 tools/build-lake.py`) is closed 40 km out and added to `city.water` at the top of `createCabRide`.
- **South of 59th** OSM has six tracks (four Metra Electric, two CN "Chicago Subdivision"), and Cook County's 2025
  orthophoto shows them too: the extension south of the plan (`city.rails`) is right to draw six. North of the plan's
  start the film's own corridor shows five. Decided (2026-11-26): keep five; don't add the fifth and sixth tracks.
  (Changed 2026-11-27: there are 4 + 1 on one embankment, south of 59th too; see "The opening shot".)
- **Curves eased** (end of `buildPlan`): the arcs met their straights with a step in curvature, a ~0.3 m kink over 34 m
  that made the train lurch at 4x (by the south portal; at the UP North join). Two passes of the 50 m moving average over
  the whole plan turn each step into a ~100 m ramp; the line moves at most 1.4 m; arrivals from Roosevelt on are ~2 s
  earlier (the speed profile no longer reads the kinks as tight curves).
- **The Brown Line** reaches 2.5 km from where it crosses the UP North (`BROWN_REACH` in `tools/build-tracks.mjs`, on a
  wider Overpass box), so its structure runs out of view instead of ending in mid-air.
- **Minimap landmarks** (`SIGHTS`): the Obama Center, the Museum of Science and Industry, McCormick Place, Soldier Field
  and Bally's Chicago, as amber diamonds, each labelled on the side away from the line (below it if it would run off).
- **The cab's pillars** follow the train's own nose (`FLIRT_CAB` in `assets/crosstowner-train.js`): the windscreen wraps
  round each corner and back as it rises, so from the seat (an eye 2.1 m behind the face, 2.75 m up) its edges sit at
  the lower corners of the view and sweep up and out of it. The pillar is the 0.35 m strip behind that edge; the cab's
  sides below and above the side windows are drawn too. (Before: two near-upright bars leaning in.) Approved as is.
- **Captions**: of the two alternatives mocked up (`previews/notes-batch/4a`, `4b`), A (cards like today's) over B (an LED
  sign in the cab). No new landmark labels (such as Museum Park). No pinning either: most cards are ideas with nothing on screen to
  point at, and at 4x a leader line would chase its subject out of frame. So the story cards stay as they are.

## Review batch, 2026-11-27 (for v9)

- **Clybourn's announcement** transfers to "the A and C lines" (Steven), not Union Pacific Northwest trains: `build.py`'s
  STOPS; only `next14.m4a` re-voiced (same `say` voice and loudness), then `./build.py --no-audio --no-render`.
- **No double-deckers in the tunnel** (Steven): the train that meets ours at Union Station (`meetTrain`) is a FLIRT.
  The KISS double-deckers stay where they are, all in the open: 59th, McCormick Place, Addison/Lincoln, Rogers Park, and
  the one pulling in to Chicago/Halsted in the closing shot.
- **Stairs that match the ground** (Steven: Oakwood and 27th are at grade). Every stop checked against its bed (`EMB`):
  the Hyde Park stops and the UP North's are on embankments (stairs down, right); 18th, Oakwood Blvd, 27th and McCormick
  Place are at grade. Now (`ISLAND_UP`, `islandStation`):
  - Oakwood Blvd: up to the road bridge's south edge (`overEdge`), through an opening in its parapet (`OVERS` `gaps`); the
    bridge crosses the middle of the platform, so the canopy runs north of it, over the front of the train.
  - 27th: up along the island to the end of its footbridge, OSM way 822860196 (from the west side over the two western
    tracks, then south over the island), added to `OVERS` (`endsOver`), with a column down to the island 4 m short of its
    end; on the west a ramp down (assumed: OSM has steps).
  - McCormick Place: up into the building (see below).
  - The island stairs are 1.8 m wide (they were 2.6 m), to leave the platform its width.
- **McCormick Place's undercroft** is low (Steven's photo, `refs/mccormick-place-station/`): `COVER_UP` 6.1 m (it was
  13), just above a Highliner and its wire; raised to 7.1 m on 2026-11-27 (Steven) for the lit ceiling (below). No portals under it, and the other tracks' messenger eases down to just under
  it. The island has no canopy roof there; its posts run up to the ceiling, and the undercroft's own columns are off it.
  Its stair is drawn after Steven's photo, simply: one steep flight (10.5 m and 36 steps; 11.7 m and 40 since the raise) with teal treads, a wall to the ceiling toward
  our track and a handrail on the other side, ochre posts at its foot carrying a white "McCORMICK PLACE" band, a blue
  mosaic column beside it, and a lit stairwell through an opening in the ceiling to a concourse floor a metre above it
  (assumed). Its stop is 60 s on the clock, as all are south of Clybourn (3 s on screen, the "60-second stop" dissolve).
- **McCormick Place is a transfer station** (TODO, notes on preview v7, item 3; 2026-11-27): Scott's plan adds platforms
  here so riders can change between the X trains and the Metra Electric's and South Shore's (18th hasn't the room). Four
  tracks run through, west to east (film metres from the line, `meSide`/`railAt`): the outer west track (-11.1) for
  Metra Electric and South Shore trains to Millennium Station; the inner west (-6.3), the X1's, northbound; the inner
  east (+2.15), the X trains southbound; the outer east (+7.0), Metra Electric and South Shore trains leaving downtown
  (each keeping left, as ours do; the outer tracks' use is assumed). Today's island stays, for the X trains. The outer
  tracks are only 4.8 m from the inner ones (OSM's `ME_SIDES`), too close for islands between, and the X1's doors open
  on the right (the island, as the announcement says), so each outer track gets a **side platform** on its outer face
  (`MP.sidePlats`, `mccSide` in the `ISLAND_UP` block; assumed), 6 m wide, 1.7 m from the track as every platform is:
  the west one's back wall stands on the undercroft's column line, the east one's 4 m short of it, with columns set in
  it. Each is drawn by `islandStation` with `stair.back` (no edge strip or face at the back; the wall to the ceiling,
  the name on it facing the track, and a blue "Metra Electric · South Shore Line" board with the direction), a stair in
  the island's `mcc` style in line with it (its wall toward the track, the mosaic column toward the wall), through its
  own opening in the ceiling (`MP.upStairs`, used by `undercroft`), and a glass lift against the wall behind the stair
  (assumed). About ten riders wait on each (their trains don't come while we're there, so they stay), the wheelchair users
  by the lift. Scott's site (buildthetunnelchicago.org) shows McCormick Place only as a rail transfer station on its
  schematic diagrams, with lines U, Y and Z (Metra Electric to University Park, South Shore to Dyer and to Michigan
  City/South Bend), not its layout, so nothing was saved to `refs/`. OSM (2026-11-27, within 40 m of the stop) has the four
  electrified Metra tracks and one platform, plus CN's two unelectrified Chicago Subdivision tracks (freight and Amtrak,
  no stop here), which the film doesn't draw and which get no platform.
- **McCormick Place's lit ceiling** (Steven, 2026-11-27: "cool overhead lighting"; all assumed): a coffered ceiling.
  Concrete beams `MCC_BEAM` (0.6 m) deep span the undercroft every `MCC_BAY` (4.5 m), and every bay is a lit coffer: a
  cool white trough down the middle of each of the four tracks, and over each platform two warm panels; each light has a
  soft additive glow on the ceiling round it, the platforms' a pool of brighter paving under them, the tracks' a faint
  wash on the bed. Unlit materials (as the tunnel's lamps), six `InstancedMesh`es plus the beams cut round the stairs'
  openings (where the platforms' panels also stop). Only where the line is under one of the buildings (`COVER_IN`, the
  4 m samples `undercroft` already takes), so nothing hangs in the gap between them. The fixtures are set at a height
  above the ground, as the slab is, not the rail: on the banked curve north of the stop, `at()`'s heights lean with the
  track and the left-hand tracks' troughs had gone up into the slab. The ceiling went up 1 m for it (`COVER_UP` 7.1):
  everything built from it moved with it (the walls and slab, the columns, the island's posts, the back walls, the
  lifts, the stairs' tops, openings and stairwells); the stairs are longer (`MCC_RUN` 11.7 m, 40 steps) to keep their
  pitch; the messenger wire under the undercroft now eases down to `COVER_UP - MCC_BEAM - 0.45` (6.05 m), under the
  beams (the contact wire stays at 5.7). The hanging name signs stay at 3.55 m, the wall ones at 2.75.
- **Street names** (Steven): the major streets the line crosses between stops get a green street-sign label under the
  speed badge as the train passes (`STREET_X`, `drawStreet`; the announcement caption moves down under it). The names
  are OSM's named trunk, primary and secondary roads near the route, `assets/streets-named.js`, from
  `node tools/build-streets.mjs`; the film finds the crossings and leaves out those in the tunnel and within 120 m of a
  platform: 13 in all (55th, 31st, Elston twice, North, Fullerton, Clybourn, Diversey, Belmont, Irving Park, Montrose,
  Foster, Devon).
- **Chapters** (Steven): `node tools/chapters.mjs <film.mp4>` writes `<film>.chapters.txt` (ffmpeg FFMETADATA; added
  with `ffmpeg -i film.mp4 -i film.chapters.txt -map_metadata 1 -map_chapters 1 -codec copy out.mp4`) and a `.vtt`:
  every stop (4 s before it arrives), every modelled place (`POIS`, when it's in view; those seen only from above, at
  the top of the aerial shot over Chicago/Halsted), the tunnel and the credits. `--page ../../cabride/data` writes the
  web page's `chapters.json`, the list the page's side panel shows among its cards.
- **The North Ave yard** (`assets/north-ave-yard.js`, modelled by a subagent from OSM, NAIP and the 2022 LiDAR;
  `refs/north-ave-yard/`): UP's yard east of our line from Division/Elston to the North Ave bridge, level with our bed,
  18 OSM tracks, freight and maintenance cars (assumed), and a signal bridge (assumed: none found in the allowed
  sources; at d = 16648, between two of our portals).
- **NewCity** (`assets/new-city.js`, modelled by a subagent from OSM, the 2022 LiDAR, NAIP and OKW Architects' photos;
  `refs/new-city/`): the shopping center and tower at Halsted and Clybourn, replacing OSM's plain blocks (the whole
  landuse way 325764479 is cleared). The Residences at NewCity, 19 storeys: blue glass with white slab edges, rounded
  all-glass prows at the north-west and south-east (a curve assumed over OSM's chamfer), balcony stacks on the long faces,
  roof 66 m and penthouse 72 m (LiDAR); its silver podium 16.6 m (pool deck 15.6 m); the north building 12.4 m under a
  green roof; the main block (Mariano's, the cinema) 24 m, grey panels, a curtain wall on the plaza; the garage, deck at
  21.6 m with OSM's two courts on it. A chapter in `POIS` ("NewCity", place key `new-city`, which the web page's
  `places.json` doesn't have yet). It is 1.15 km east of the line, so it is seen from above, from the top of the aerial
  shot over Chicago/Halsted and in the 360 view there, not from the cab.
- **The Low Line** (`assets/low-line.js`, `buildLowLine`, `lowLineSite`; modelled by a subagent from OSM and the 2022
  LiDAR, 2026-11-27; `refs/low-line/`): the old C&NW industrial track (Union Pacific's, disused, never electrified) that
  the CrossTowner takes over north of its portal, drawn from the portal junction south to Kinzie St by the former Blommer
  factory, where it ends at a bumping post 23 m north of Kinzie's center line. One track at grade the whole way (bare
  earth 179.1-179.9 m over 470 m: no embankment and no bridges of its own), on a low ballast bed; a level crossing over
  Grand Ave (asphalt panels); north of Grand Ave it lies on our own line (OSM's track and `RR_STRIP` agree to 1 m), over
  the bore, and 40 m north of Grand Ave it splits, the two legs easing out onto the existing tracks 10.5 m either side
  of the trench exactly where `surfaceTracks` starts them (`PORTAL2 - 40`). The film's line there is copied into the
  module (`FILM_LINE`, d = 13860-14040): (changed 2026-12-25: one track on its own route, no split; see "The Low Line redrawn") **if the line moves near the north portal, re-sample it** or the join will
  step. Not drawn: Metra's Ogilvie embankment, whose Geneva and Harvard Subdivision bridges pass 7.9 m over the track
  north of Kinzie (the film has no embankment there, so the track runs in the open); the disused branch south-east to the
  Kinzie St bridge; crossbucks. The Ohio St feeder ramp over the junction is `assets/ohio-feeder.js`.
- **Howard/Clark** (`assets/howard-clark.js`, `buildHowardClark`, `howardClarkSite`, `HOWARD_CLARK_CENTRE`; modelled by
  a subagent from OSM and the 2022 LiDAR, 2026-11-28; `refs/howard-clark/`): the X1's next stop after Rogers Park, at
  Howard St. The film now ends there, the train stopped at its platforms (see "The ending at Howard/Clark", next), so
  it is hooked in with `film: true` (only the station, on our own rail height there,
  `at(pdLL(...HOWARD_CLARK_CENTRE), 0, 0).p.y`; the film draws its own fill, bridge and ground) and its site is in
  `MODEL_SITES` (no city-layer building is inside it). Measured: the bed 5.0-5.1 m over Howard St (183.85 m NAVD88 under
  the bridge), the fill 5.6-6.2 m over the ground on the west, 4.2-4.5 m on the east; the bridge 18 m long, skewed 9.7
  degrees (square to Howard), its deck 11.9 m wide in the DSM. Assumed: the whole station (no plans exist): side
  platforms 106 m long abutting Howard on its south side, an elevator tower and an open two-flight stair per platform
  down to Howard's south sidewalk, canopies, glass windbreaks, film-style name boards, a CTA wayfinding pylon at each
  entrance; and the bridge's 4.0 m clearance (LiDAR can't see its underside). Standalone (`film` false) it also draws the
  setting: a 4 m DTM ground grid, the fill, the tracks, the bridge with the name on both faces, OSM's streets.
  About 25,500 triangles (14,500 merged plus 916 instanced ties), 25 materials, 25 meshes.
- **The ending at Howard/Clark** (Steven, 2026-11-28: "the train should brake into the station and the film should end
  there"). The film's last stop is now Howard/Clark, not a run-on past Rogers Park. In `assets/cab-ride.js`: `HC`
  (`stopAt`, the CrossTowner GTFS's position) is the last of `CALLS`, so it gets the HUD (next stop, "NOW AT", "Exit on
  the left"), its dot on the progress bar (`END` is now `HC.stop`) and its pin on the minimap. It is **not** in
  `NORTH_STOPS` or `ALL`, so it gets no generic platforms, crowd or `UNDERPASS`/`openStation` stairs: the model draws its
  own. It stops with its nose 3 m short of the platforms' north end (`HC.platTo`, 9.1 m south of `HOWARD_CLARK_CENTRE`,
  the south abutment), braking at `TRAIN.brake` (1.0 m/s^2, as everywhere) from 68 mph; the run is an ordinary
  `fastest` run. Its stop phase is `final`: `FINAL_DWELL` (5 s) standing, no dissolve, no time skipped, and the doors
  stay open through the fade to the credits. `REVEAL_TAIL` and the `away` run are gone; past the ride the train stands.
  `END_K` (3.25, was 2) is the speed-up for the run in, and it is what holds the film at **342 s**. LAST is still Rogers
  Park (its full stop, the double-decker drawing in at its east platform during the stop, the dimming from its doors
  closing). Timeline: Rogers Park 305.57-311.57, braking from about 318.3, stopped 327.76, doors open 328.06, "This is
  Howard and Clark" 328.66, fade 331.1-333.1 (the ride ends 332.76), credits to 342. The cards keep their times: "Hyde
  Park to Rogers Park" over the Rogers Park stop (305.97-311.37), "One seat" (311.57-316.17) and "Campus to campus"
  (316.37-320.97) over the run, "More jobs in reach" (321.17-326.17) over the braking, "Plan your own trip" (326.37-332.0)
  as it stops and stands. Announcements: `build.py` STOPS has "Howard and Clark" (no transfer: CTA's Howard is 350 m
  east), next19/this19 spoken with Zoe; `tools/place-audio.mjs` plays "Next stop" before it and, at the `final` stop,
  the door chime and "This is…" with no "Doors closing". Trip Planner (8 AM) 59th St to Howard/Clark: 70 min today
  (Metra Electric, walk, Purple Line), 49 with CrossTowner; the card says 59th St to Rogers Park, 79 vs 49 (updated 2026-11-28 from 78 vs 47 to
  match the matrix).
  Then (Steven, 2026-11-28, "add a new card for howard/clark", with a Trip Planner share link): a sixth ending card,
  "NORTH SIDE TO WEST SIDE", Howard/Clark to the Garfield Park Conservatory, 64 min today vs 49 with CrossTowner (8 AM),
  from 326.4 s as the train pulls in until 332.4 s; "Plan your own trip" follows to 338 s. To fit it, `FINAL_DWELL` went
  from 5 to 11 s, so the film is now 348 s (credits from about 339 s). `tools/place-audio.mjs` was re-run. The train's
  sound (`rumble.m4a`) hadn't been remade since 2026-11-26: an inline comment had cut `meet` and `tunnel` out of
  `info`, so `build.make_rumble()` failed on a missing key. With that fixed, the rumble was remade for the current
  ride (348 s).

## Metra's 63rd St station (assets/station-63rd.js, 2026-11-28)

Metra's existing 63rd St (Woodlawn) as it is today (no reconstruction design found): two timber island platforms on the
western and eastern pairs of Metra Electric tracks (OSM, 4.7 m wide, 125 m long), a glazed shelter with a blue band on
each, a stair house at each north end over the stairs down through the 63rd St bridge's south abutment, two lit doorways
there and the sidewalk under the bridge, column rows under the deck (assumed), teal "63rd" signs. In the film it stands on
the opening's own embankment (`film: true, railY: EMB_ME + 0.03`; those tracks are OSM's), hooked beside Howard/Clark, with
a MODEL_SITES entry. But the opening's camera starts almost straight over it (d = -650, 63rd is d = -612) looking north,
so it isn't in frame at t = 0-5. Refs: refs/station-63rd/. Heights from the 2022 LiDAR (platform 1.25 m over the rail;
the film uses its own 1.1).

**Woodlawn Central** (`assets/woodlawn-central.js`, 2026-11-28): the Apostolic Church of God's PD round its church at 63rd
and Dorchester, its ten sub areas (A-J) from the PD's sub-area plan scaled to OSM's streets. Phase 1 (sub area C, the wedge
between Dorchester and the Metra Electric, 63rd to 64th) in detail from Gensler's PD elevations and plans: a 36 ft podium
(storefront, copper fins over two parking levels, the amenity deck) and two 160 ft towers (the hotel across the north end,
the residential slab on the track side). The later phases as pale massing from the master-plan massing (A's two towers
240 ft, the theater, the urban farm, housing), and the church (kept) from OSM and the 2022 LiDAR. Groups carry
`userData.phase` (0 church, 1, 2 later). Hooked, with MODEL_SITES and the building filter clearing the sub areas, but, like
the station, it's under and behind the opening's camera, so not in frame (a 400 m test tower didn't show at t = 0.5).
Refs: refs/woodlawn-central/ (news reproductions only, in private/).

## The start at 63rd (2026-11-28)

Steven: "the next version of the cab ride video should start at 63rd so we can see the woodlawn central model." In
`assets/cab-ride.js`: the plan now starts ~950 m farther south (`ME_SOUTH`, prepended to `ME_LINE` in `buildPlan`),
measured from the opening's OSM rails so the train runs on the inner west track (1.8 m west of the line, as `meSide`
holds it) with 63rd's western island on its left. `S0` is where `ME_LINE` starts (the old d = 0): the film's own tracks
(`SOUTH`), the opening's embankment cut (`at(S0)`) and `meSide` start there; south of it the train is on the OSM rails
that `station-63rd.js` stands on. `S63` (GTFS position) is the first of `CALLS`, like `HC` not in `SOUTH_STOPS` or `ALL`
(the module draws its platforms), so `SOUTH_STOPS[0]` is still 59th and `ISLANDS` etc. are unchanged; it stops with its
nose 3 m short of the island's north end. `FULL_STOPS` has 63rd in place of 59th (59th is now a 3 s stop, as
55th-56th-57th). `START` is `S63.stop`. The clock is set back from 59th's departure (`DEPART_59`, 7:42, `CLOCK0`), so it
reads 7:39 at 63rd (GTFS: 7:40 there) and is unchanged from 59th on. The opening flight starts 140 m up over 64th St,
east of the tracks, with the Woodlawn Central towers low in frame and the Obama Center tower on the skyline, and comes
down into 63rd; the opening's southbound double-decker moved to 63rd. Cards: a new "Woodlawn Central" (5.2-10.3 s);
the Obama Center's moved to 59th, as Steven asked ("this card should not show at 63rd - it should show at 59th and be
reworded"): "This is 59th St, the Metra stop closest to the Obama Presidential Center in Jackson Park." (22.0-27.5 s),
with "A proposal" after it (27.7-33.7 s; it had followed the opening map, which now ends as the train comes into 59th). Audio: 59th's `next1`/`this1` (say, Zoe (Enhanced)) added, the other stops'
files moved up one (next2..next20, audio unchanged); `this1` doesn't play, as 59th is a short stop. Everything from
59th's departure is 10.53 s later: 63rd 11.00, 59th 24.53, Chicago/Halsted 214.32, the 360 stop (`pullTo`) 227.82,
Howard/Clark 338.29, the ride's end 349.29; the film is 359 s (was 348).

## The opening chase, 63rd to 59th (2026-11-28)

Steven: "1. camera starts at 63rd to see the woodlawn central. 2. train drives and camera follows. 3. obama card shows up
4. camera zooms into train 5. pov switches to cab/driver, like v9 does now." The ride now starts at 0 s (`tAcc = 0`;
`clampT` clamps at 0, not INTRO): the train stands at 63rd for `OPEN_STAND` (2.5 s), runs to 59th at `OPEN_K` (6.5x,
in `speedupAt`, easing back to 8x over 150 m out of 59th; 9.3 s), and stands at 59th `FIRST_DWELL` (10 s; 59th is in
`FULL_STOPS` again, 63rd not). `INTRO` = arrival at 59th + `HANDOFF` (2 s) = 13.77 s. The aerial (`SHOTS[4]`) is
`CHASE`/`chaseAt`, keys [t, angle, R, H, look a/s/h] relative to the cab each frame (a C1 cubic, at rest at the last):
SE of 63rd with the towers right of centre, over the tracks behind as it pulls out, to its west looking NE at the Obama
Center (its tower in frame about 5-10 s), then in behind it as it brakes, ending at the cab's pose. Cards: Woodlawn
Central 0.5-4.9 s, the Obama Center 5.9-11.97 s (new wording), "A proposal" back to `OPENING.done + 0.3`. Audio
(`tools/place-audio.mjs`): nothing at 63rd; `next1` on the way; at 59th `this1`, then the welcome, then doors closing.
Rumble remade. Times: 59th 11.77, Chicago/Halsted 208.86, `pullTo` 222.36, Howard/Clark 332.83, ride's end 343.83;
353 s.

## v10 fixes (2026-11-28)

From the v10 code review and stills sweep. The ending now keys off Howard/Clark (`HC`), not `LAST` (Rogers Park): the
dimming starts after the end card at HC, the stand there gets a "30-second stop" badge, and the Rogers Park cards end
as the train reaches HC. The train stops a car length short of HC's north end, so the canopies and signs frame the last
shot (Steven: "Yes"). `POIS` gains Woodlawn Central (chapter "63rd · Woodlawn Central" at 0:00). `MAP_PAST_END` 1300,
and the minimap plate remade to reach HC. `tools/web-panos.sh` reads the hero and platform views' times from the
film's info instead of v9's hard-coded ones; `tools/stills.mjs info:` now throws on a missing key. Rumble and audio
redone. Times: Rogers Park 310.65, Howard/Clark 337.84, credits 350.1; 361 s. Checked in stills (320-346 s).

**700 W Chicago Ave (2026-11-28).** `assets/chicago-700w.js` models the Chicago Tribune's Freedom Center North (2002, OSM
way 210307936), replacing city-wide.js box i = 21651 (6 m) through `chicago700wSite` and `MODEL_SITES`. The OSM
footprint; heights from the 2022 LiDAR over the truck court's grade (179.3 m): low block 9.1 m, the tall block along
Chicago Ave 21.8 m, the block west of it 15.5 m, a dock canopy at 5.7 m. Brick, pale coping, small windows, the glazed
bay and the "Chicago Tribune" sign on the tall block's east face, from Sea Cow's April 2022 Commons photos; box trucks
at the north docks where the LiDAR caught them. Window spacing, doors, rooftop units and the sign's font are assumed.
Refs in `refs/chicago-700w/`. 1,070 triangles, 13 materials.

## Halsted St (v11 items 1 and 2, 2026-11-28)

Steven: "this building collides with halsted st. halsted street should be shown with wider sidewalks, and one travel
lane in each direction." The building is 681-695 N Green (OSM way 210307922, 6 m), beside the viaduct's south ramp.
OSM has it right: its east wall is 9.4 m from Halsted's real centreline (-87.64773). The film's viaduct (VIA_HX -2300)
is about 6 m west of that south of Chicago Ave (and the at-grade Halsted south of the ramp, from city.roads, is at x
-2291, so the two jog), while north of the river the real street is about 6 m west of it. Rather than move the deck
(the station's stairs, the corner signals and Chicago Ave hang off VIA_HX), `clearHalsted` (near `KEPT`) cuts every
city building that reaches within 8.5 m of x -2300 between z -3385 and -3990 back to that line: 681-695 N Green (5 m
off), the 10.8 m block north of it and 734 N Halsted (3-4 m each). Halsted Pointe's own model (931 N Halsted) may still
touch the north ramp by about 1.5 m; not checked.

The viaduct's Halsted now has one 3.3 m lane each way (`street(..., 3.3)`, was 4.9: one lane south, two north), the
double yellow in the middle, the raised bike lanes kept (1.4 m) and 2.9 m sidewalks (were 1.3 m); the bus stands in
the middle of the northbound lane. OSM today tags the viaduct ways `highway=construction` (CDOT's rebuild) with
`lanes` 2 to 4 per carriageway (it maps the two directions as separate ways round the station), and the bridge and
north of the river `sidewalk:both=separate`, `cycleway:both=lane`, no lane count. So the real street has more lanes
than the film now shows; the film follows Steven.

**Moved onto the real line (later the same day).** Steven: "keep the bike lanes, move the viaduct to where it really
belongs". The deck now follows Halsted's real centreline from OSM (`HAL_LINE`, `VIA_X(z)` in cab-ride.js, by
`clearHalsted`'s old spot): x -2291 at the south ramp's foot, -2295 at Chicago Ave (VIA_HX is now that), -2301 at the
south bank, -2310 at the north ramp's foot, so it was 9 m east of the old straight deck at the south end and 10 m west
at the north. `street()` takes a bend, `off(s)`, and `frame` turns with it; the stair gaps and `openStation`'s reach
measure to VIA_X at each point. It meets city.roads' Halsted at both ends with no jog. `clearHalsted` is gone: the
nearest city building, 681-695 N Green, is 9.9 m from the line (1.9 m off the deck's edge), 734 N Halsted keeps its whole
footprint, Halsted Pointe's paving is 10.2 m off (was about 1.5 m into the deck) and 700 W Chicago 31 m. Then Steven: "I
don't think the roads go under like this" (spans over Huron, Superior and a parking lot). The 2022 LiDAR's DTM and DSM
agree along Halsted up to z -3535 (fill, 180.7 to 185.9 m), and the ground drops under the deck only from z -3550, where
OSM's bridge begins; so `H.bridge0` keeps the spans north of there and the south ramp is fill between retaining walls.
Huron and Superior still run at grade into the wall (really they climb to meet the ramp; not modeled).

## The Metra Electric's other two tracks, put back (2026-11-28)

Steven, on v10: "geometry issues ... track alignment here and here" (0:35 and 0:44, between 55th-56th-57th and 47th).
The outer west and east tracks were drawn 951.5 m out of place: `surfaceTracks` calls its `lats` with s, metres along
the corridor, and `SOUTH` started at d = 0 in v9 (so s was d) but starts at `S0` since the start at 63rd, while
`meSide` takes d. Each track took its offset from 951.5 m south of where it was drawn, so they crowded into ours and
the trains' the other way. Fixed by passing `SOUTH.d0 + s`. Nothing else in the scene feeds a corridor's s to a
function of d (the islands, crossings, wires and `has` all use d; the other corridors' functions take s).

## RLE 111th: the east stair, turned around and without posts (2026-11-28)

Steven, on the RLE flyover: "the staircase terminates into the elevator shaft, and the stairs should not be supported
by poles." The stair rose north from a foot against the east tower's north face (its bottom landing touching the
tower, over the tower's ground door) and stood on the kit's red legs. VIS01 shows it the other way: the enclosure
climbs south toward the tower, right behind it. Now, in both `assets/rle-111th.js` and
`assets/rle-drop-in/site-111th.js`, the foot is on the walkway to the north and the top landing ends 0.1 m short of the
tower's north face, with the bridge from that landing to the platform; same footprint as before (z -40.3 to -19.3).
No posts: the kit's `stairEnclosure` has a new `stringers` option (default false, so the other stations are unchanged)
that draws 0.9 m red plate stringers under both edges of the flights and the top landing; 111th uses `legs: false,
stringers: true`. Stills pending (a v11 render was running); the GLB and gallery not yet re-exported.

## RLE stations: 520 ft side platforms (2026-11-28)

Steven: "use 520 ft island platforms like the FEIS, but can you measure it against some of the engineering drawings to
be sure?", then: "none of the stations have islands, though. they are all side platform stations." So the platforms stay
side platforms (inner edges |z| 3.53, outer 7.93 in the flyover's frame) and only their length changes, to the FEIS
Appendix E's 520 ft (158.5 m, "built to accommodate ten-car trains"). The 2022 plan sheets were measured again from
their vector track centrelines (refs/rle/DIMENSIONS.md, "Platform length check"): every station's spread zone is longer
than 520 ft, so 520 ft fits; the drawings show no platform ends.

| Station | Was | Now (flyover x / stationing) |
|---|---|---|
| 103rd | -68 to 60 (128 m) | -83.25 to 75.25, 61+90 to 67+10 (stretched 15.25 m each end); the wide deck's station piers re-spaced, D_N -86, D_S 78 |
| 111th | -88.9 to 67.2 (156 m) | -91.3 to 67.2, 111+92 to 117+12 (2.4 m more at the north end) |
| Michigan | -67.5 to 52.5 (120 m) | -84 to 74.5, 161+28 to 166+48; station deck two spans longer (piers -102.46 to 78.86); the auxiliary stair follows the south end |
| 130th | 286+00 to 290+20 (128 m island) | unchanged: see below |

Canopies are as before (they follow the renderings, which don't cover the whole platform). The towers at the platform
ends move with the ends. 130th is left alone: our model is an island between Track 1 and Track 2 with the yard lead 3.96 m
west of Track 1, as on CT-1030, so there's no room for a west side platform without moving the yard lead, and a 520 ft
platform would run into the entrance block. Waiting for Steven's call.

> **2026-12-23: the 130th St positions below are out of date.** Version 9 (`model-library/rle-130th/`, commit 7933173) moves the station about
> 104 m nearer E 130th St; `RLE_130TH_CENTRE` stays and `RLE_130TH_STATION` is the entrance. Recheck the flyover's site-130th.js (cameras,
> track ends, trains, people, labels) against `rle-130th.md` before using it again.

## RLE 130th: side platforms and a stub end (assets/rle-130th.js v4, 2026-11-28)

Steven: "it looks like 130th has side platforms and a stub end track whereas our flyover shows the track continuing
beyond where it should." Read from CTA's 2026 images: VIS01 shows lawn and trees right against the closed section's east
side and nothing but a fence and parking east of the stationhouse, so no track runs on beside it; the January 2026 aerial
shows the same; the January 2026 site plan's track strip ends at the station building's north end. The coordinator checked
CT-1030 and CT-1038: all three 2022 lines end at the station's south end (293+20 to 293+50), and CT-1038 shows no track, so
the yard lead does not run on to a yard (DIMENSIONS.md corrected).

What changed (the frame is unchanged: s = 0 is v3's island centre line, t = 0 is 293+40):
- Tracks 1 and 2 stay 13'-0" apart (no swing); their centre line is at s = -3.375.
- Two side platforms (kit), 158.5 m x 4.4 m, edges 1.55 m from the track centres, t -259.5 to -101.0 (284+89 to 290+09);
  the west one backs onto the west wall, the east one has a glass railing. Open single canopies on each (v3's stretch,
  t -221.6 to -140), the closed section from -140 to the entrance block, now wide enough for both platforms.
- Tracks 1 and 2 end in bumpers: rail ends t -101.2 (290+08), bumper heads t -103.8 (289+99). A concourse at platform
  level crosses the track ends (t -101.0 to -95.5) and joins both platforms to the entrance block (FEIS App. E: the main
  entrance "at the terminus of the extension"). How it steps down 2.9 m to the plaza is inside the block, not modelled.
  The main pedestrian route (Steven, from CT-1038: a mid-block crosswalk over S Greenwood Ave, a straight walk, a second
  crosswalk, then the station) is the axis v3 already models: the park road's crosswalk at t -126 to -106, the walk east
  and the plaza up to the entrance block, as on the January 2026 site plan's pink area and VIS02. Not changed. The 2022
  Figure 3-4 entrance by 132nd St is not modelled separately (no 2026 rendering shows one).
- The yard lead ends in a bumper 6 m north of the west platform (t -265.5): assumed; no rendering shows a third track by
  the station. No park-and-ride bridge: no 2026 rendering shows one.
- No tail tracks beside the stationhouse; the track fill ends at the entrance block. Stationhouse, plaza, bus canopy and
  lot unchanged. 183,979 triangles, 63 materials (glTF), 17.4 MB.

For the RLE flyover (site-130th.js: x = t + 117.85, z = -s): the bumper heads at x = 14.05, the rail ends at x = 16.65,
the concourse x 16.85 to 22.35; the platforms x -141.65 to 16.85; both running tracks end, nothing continues south.

## RLE 130th v5: where the tracks end (unresolved) and the bus bays (assets/rle-130th.js v5, 2026-11-28)

**Where the tracks end: three sources, three answers; the model stays at v4.** The January 2026 site plan was
georeferenced to OpenStreetMap through the board's inset (control points: Greenwood Ave at E 130th Pl and at E 132nd St,
the E 132nd St curve, Greenwood's nearest point to the tracks, the track line; similarity fit, residuals 3.4 m or less;
details in refs/rle-130th/SOURCES.md). In the model's frame (t = 0 at 293+40, + to the south):

| Source | Track ends | Station building / main walk |
|---|---|---|
| FEIS CT-1030 (April 2022) | 293+20 to 293+50: t -6 to +3 by the overpass-based stationing (t +24 to +32 measured from its own E 132nd St curve) | station area 287+00 to 293+57; walk at about t -115 (CT-1038's Greenwood crosswalk) |
| Model v4 / v5 | bumper heads t -103.8 (289+99), rail ends t -101.2 | entrance block t -95.5 to -77.5, stationhouse to t -12; walk t -126 to -106 |
| CTA site plan (January 2026) | track hatching ends t -237 (285+61); platforms end t -200 | building t -200 to -118 (286+83 to 289+52); walk across Greenwood t -203, at the middle of the lawn |

The 2026 plan disagrees with both (about 100-135 m north of v4, 235 m north of CT-1030), so nothing moved. Taken at face
value it puts the station in the middle of the lawn's east side, with a new road parallel to the tracks at s -91 (the
lawn's north leg turned south), and 520 ft platforms from about t -358 to -200, which would overlap the 2022 crossovers
(t -445 to -274). Steven to decide; the September 2026 Nearmap shows the site untouched.

**The bus bays** (Steven: "buses pull in and are parallel to the long side of the sawtooth"; v4 had the buses square to
the canopy, noses to the curb). The teeth now face the other way (deepest at their east end, +s), so a bus pulls in
westbound with its doors (right side) at the curb: each of the three buses (bays 0, 2, 3) lies along its tooth's long
side, 17.7 degrees off the canopy's line, its right side 0.3 m off the curb, its nose 1 m short of the step; a 1 m block
at the island's west end gives bay 0 its step, and each bay's marking is now a line along its outer edge, 3.3 m out.
The kit, 103rd, 111th, Michigan and the drop-ins have no sawtooth bays (their buses are curbside on streets): unchanged.
183,979 triangles, 63 materials (unchanged). GLB `rle-130th-v5.glb`.

For the flyover's site-130th.js (x = t + 117.85, z = -s; heading as [dx, dz]): positions unchanged from v4 (bumper heads
x 14.05, rail ends x 16.65, platforms x -141.65 to 16.85, concourse x 16.85 to 22.35). Bus bays: island x 51.85 to 64.85,
z 34 to 84; tooth i (0-4) is the polygon (x, z) = (64.85, 83 - 9.6i), (64.85, 73.4 - 9.6i), (68.05, 73.4 - 9.6i),
(68.05, 74.2 - 9.6i), (65.25, 83 - 9.6i), plus a block x 64.85 to 68.05, z 83 to 84. Buses (centre x, z; heading
[-0.303, 0.953]): bay 0 (x 68.92, z 76.72), bay 2 (x 68.92, z 57.52), bay 3 (x 68.92, z 47.92).

## RLE ground fix: no trees on asphalt, no crosswalks to nowhere (130th v6, 103rd, 111th, Michigan, drop-ins; 2026-11-28)

Steven: "we cant have trees growing out of asphalt or a crosswalk to nowhere." Every tree now stands on lawn, in a curbed
planted strip or island, or in a tree grate; every crosswalk runs sidewalk/plaza to sidewalk/plaza. Station, tracks and
platforms not moved.

| Module | Was wrong | Fix |
|---|---|---|
| rle-130th.js (v6) | 5 trees at t -76 (s -86 to -42) and 4 at s -92 (t -44 to -8) stood on the bus apron's asphalt; the Greenwood crosswalk at t -60 to -40 ended in the apron (no east sidewalk there) | curbed planted strips (0.15 m curb, grass): along the plaza's south edge s -66 to -49 and -44 to -36, t -77.5 to -74.5, and along the apron's west edge s -96 to -89, t -46 to -6; the two t -76 trees west of the plaza (s -86, -75, on the apron lane) dropped (tree seeds kept); the t -60 crosswalk removed; a new crosswalk from the plaza (paved gap s -49 to -44, flush) across the north bus lane to the bus island, t -74.3 to -67.6, with a curb ramp up to the island's curb (t -67.4 to -66). The main route (Greenwood crosswalk t -126 to -106, the walk, the plaza) unchanged |
| rle-103rd.js, drop-in site-103rd.js | Eggleston's street trees in the bare sidewalk; three trees on the plaza pavers | 1.5 m tree grates (one new material) |
| rle-111th.js | the lot's island trees (u 19, 37) stood in the stalls' asphalt; a plaza tree (z -81) 3 m outside its bed | curbed kit planters (2.4 x 5.4 m) under the lot trees; the tree moved to z -86, inside the bed (also in drop-in site-111th.js) |
| rle-michigan.js, drop-in site-michigan.js | the new street's crosswalk (X -2 to 2) ended on the north side in nothing; one street tree on the east plaza's paving | a 2 m north sidewalk along the new street (Z -45 to -43); a tree grate |

Not changed, flagged: 111th's row of trees west of the line at z -14/-17 (x -40 to -13) stands on unmodelled ground beside
the UP tracks, two of them close to the ballast. 103rd's and Michigan's crosswalks are flush with their sidewalks (no
curbs modelled), so no ramps.

For the flyover's site-130th.js (x = t + 117.85, z = -s): trees removed at (x 41.85, z 86) and (41.85, 75); trees kept
on strips at (41.85, z 64 / 53 / 42) and (x 73.85 / 85.85 / 97.85 / 109.85, z 92). Planted strips: x 40.35 to 43.35,
z 49 to 66 and 36 to 44 (paved gap z 44 to 49); x 71.85 to 111.85, z 89 to 96. Crosswalk removed: x 57.85 to 77.85,
z 96 to 105. New crosswalk: z 44 to 49, from the plaza edge x 43.35 (pavers from x 40.35) to x 50.25, curb ramp x 50.45
to 51.85 (the bus island's north curb).

Counts (glTF): 130th 182,897 triangles, 63 materials (`rle-130th-v6.glb`); 103rd 176,956 / 64 (`rle-103rd-ground.glb`);
111th 182,650 / 65 (`rle-111th-ground.glb`); Michigan 179,008 / 63 (`rle-michigan-ground.glb`). Stills:
scratchpad rle-ground-fix/r1, r2. The new 130th crosswalk, the grates and Michigan's north sidewalk were not seen
clearly in the stills.

130th v7 (Steven: "there's a light pole in the middle of the asphalt"): the park road's 8 m poles at s -94.5 stood on the apron's and the lot's open asphalt, which runs on from the road's with no curb; on the apron, (s -94.5, t -98.55) moved to the walk's pavers (-94.5, -105) and t -79.55 / -60.55 to the road's west sidewalk (s -107.5); the five in the lot's west aisle (t -231.55 to -155.55) became four on its west grass median (s -75.75, t -223.55 / -199.55 / -175.55 / -151.55, between the trees). Flyover frame (x = t + 117.85, z = -s): (19.3, 94.5) to (12.85, 94.5); (38.3 / 57.3, 94.5) to (38.3 / 57.3, 107.5); (x -113.7 to -37.7 step 19, z 94.5) removed, four added at (x -105.7 / -81.7 / -57.7 / -33.7, z 75.75). `rle-130th-v7.glb`: 182,781 triangles, 63 materials.

RLE 130th accepted (2026-11-28): Steven accepted the flyover's 130th as it stands ("I accept this version of 130th"), so
the station keeps v7's position: bumper heads at 289+99, side platforms 284+89 to 290+09, between CT-1030 (track ends
about 293+30) and the 2026 site plan's reading (about 286+83). The track-end question is closed at that position.

RLE 111th, the UP tracks (2026-11-28): the two trees west of the station that stood on and beside the Union Pacific
tracks are gone (the row is now two, at x -40 and -31). The UP crossing at 111th Street is at grade: the rails come down
from their 1.0 m bed on 14 m ramps to sit flush with the sidewalks (0.43) and the asphalt (0.31) between z -11 and 11
(Steven: "the railroad crossing needs to be same level as the asphalt"). GLB re-exported (181,882 triangles).

## RLE Michigan v4: stair, stationhouse, bus road (rle-michigan.js, drop-in site-michigan.js; 2026-11-28)

Steven compared the flyover's view of the drop-in with CTA's VIS01 and picked three differences. Platforms (x -84 to
74.5), canopy, piers and the drop-in's frame unchanged.

| What | Was | Now (both modules) |
|---|---|---|
| Main stair | a closed-looking red box from beside the tower, foot hidden behind it | kit `stairEnclosure` with `legs: false, stringers: true`; the kit's redMesh cloned see-through (opacity 0.62, one new material) so the frame and treads show; foot on the plaza at X -29.5, 1.5 m past the tower (a way in at its side), rising north-west to X -49.5, top landing under the canopy; bike racks (7) under the low end at X -38.5. The far and auxiliary stairs the same build |
| Stationhouse and tower | house 15 m deep (front at Z -7.5), tower at X -22 standing in front of its glass | house under the deck (front at Z -6.8), dark brick (#5f5752), glass doors facing the plaza; tower at X -26 to -22, against its north-west corner, brick filling the 1.25 m behind it |
| Bus road | the "new street": 10 m two-way, centre line, parallel to the tracks the whole way, meeting Michigan obliquely | the January 2026 plan's bus road: one 6.5 m lane, one-way toward Michigan, arrows, no centre line; parallel to the tracks along the plaza (curb Z -33, the shelters kept at X -44 and -58), a 20 m curve at X -36 (34.3 degrees), then square to Michigan (its centre line meets Michigan about 73 m north of the tracks' crossing); both buses face Michigan |
| Ground | | plaza to the road's curb; a crosswalk across the road by Michigan and (full model) one across Michigan at the plaza's corner (VIS01); Michigan's west sidewalk opens for the road; trees within 5.75 m of the road's centre line dropped, grates under trees on the west plaza; poles, bollards and the pylon (it stood in Michigan's asphalt) along the curb |

References: VIS01 (stair from the plaza beside the stationhouse rising away from the tower, bikes under its low end,
tower at the house's corner, the bus road meeting Michigan square with the shelter at its turn and a bus facing
Michigan); the January 2026 plan board (south at the top: an east-west leg from Michigan, then a turn to run beside the
tracks, the plaza the triangle between them, the station and Michigan); the January 2026 aerial (shelter and plaza
order). The leg's length (corner about 36 m west of Michigan's centre line) was read off the 338 px board; scale
assumed, not measured. Stills: scratchpad michigan-fix/r1-r3. Counts (glTF): 175,890 triangles, 64 materials
(`rle-michigan-v4.glb`, copied to models/glb/rle-michigan.glb). The stairs' stringers dip 1.25 m below the foot
(buried; bbox min y -1.25). For the flyover: re-copy site-michigan.js; if its own deck under the station is narrower
or thinner than 15.9 m x 1.9 m, the stationhouse roof can still show past it.

## RLE Michigan v5: two-wing stationhouse, stair clear of the tower (rle-michigan.js, drop-in site-michigan.js; 2026-11-28)

Steven, with VIS01 beside the flyover: "the station box has two sides, at a 45 degree angle to each other, and there is
a separation between the elevator core and the stairs."

| What | v4 | v5 (both modules) |
|---|---|---|
| Stationhouse | one box, X -26 to -5 | two wings: the front wing (kit `stationhouse`, glass doors and roundel to the plaza) X -24 to -5, front at Z -6.8; a plain brick wing (own box, roofFlat coping) 6 m long and 6 m deep, its face turned 45 degrees back from the tower's back north-west corner (X -26, Z -7.85) to X -30.2, Z -3.6, under the deck (constants `HJ`, `WL`, `WD`) |
| Tower | X -26 to -22 against the house's corner | unchanged, now standing in front of the wings' joint; the brick behind it kept |
| Main stair | bottom landing 1.5 m past the tower | 4 m clear of the tower (`GAP`; about one tower width, read off VIS01 at the ground), foot beyond the angled wing's end; its run 19 m (`RUN_MAIN`; the other stairs keep 20) so the top landing (X -51 to -54) stays under the canopy; `legs: false, stringers: true`; bike racks follow it (`STAIR_FOOT - 9`) |
| Utility building | X -54 to -42 | X -54 to -44: the moved stair's stringers (1.25 m deep) would have cut its roof at X -42 |

Planters, benches, trees, poles, the bus road and the far and auxiliary stairs unchanged (checked: none in the new
wing's or stair's footprint). Assumed, not from a plan: the wing's length, depth and exact angle (read as 45 degrees
from VIS01), the 4 m gap. Stills: scratchpad michigan-wings/r1, r2, r2b (drop-in), r3full (full model); previews
`v5-0*.png` on the Desktop. Counts (glTF): 175,914 triangles, 64 materials (`rle-michigan-v5.glb`, copied to
models/glb/rle-michigan-v5.glb, a new name for the gallery's cache; models.json updated; uploaded to R2).

## RLE Michigan v6: lighter brick, the tower free of the house, no plaza door on it (rle-michigan.js, drop-in site-michigan.js; 2026-11-28)

Steven's interview, after VIS01, v4 and v5 side by side. What's wrong with v5: "Too dark" and "Tower placement" (the
brick almost black where VIS01's walls are a lighter grey-brown with a light roof edge; VIS01's red tower stands in front
of the stationhouse, touching the ground ahead of the joint between the two wings, ours was flush with the front wall).
Doors: "Left wing, facing the plaza" (already so; kept). Keep as is: the red mesh stair, the bus road and the plaza; the
tower's size and cladding "looks right, but it has a door on the plaza level that doesn't belong". Not flagged, so left
alone: the two-wing shape and the size and length.

| What | v5 | v6 (both modules) |
|---|---|---|
| Brick | `#5f5752` (read about `#34322d` under the deck) | `#c2a292`, for the kit's stationhouse and the own `brick` material (the angled wing). VIS01's lit wall around the roundel samples `#6d5a50` (`#6a5a50` to `#735f54`); the harness's deck shade multiplies brick by about 0.28 (linear), so the albedo is lifted until the wall reads `#6c5a4f` in the drop-in's VIS01-like view |
| Coping | front wing: the kit's light steel coping; angled wing: `roofFlat` grey | both light: the angled wing's coping is the kit's `steel` (0.25 m, 0.08 m overhang, as the front wing's) |
| Tower | X -26 to -22, back face at Z -8.05 (0.1 m off the deck), v4's brick block filling to the house front (Z -6.8), the angled wing's corner at Z -7.85 right behind it: it read as part of the wall | unchanged in place (it can't go back without hitting the deck, and going forward would leave its platform door off the platform's edge); the brick block removed, and the angled wing re-anchored at the front wing's corner (the joint, X -24, Z -6.8), so the tower stands free on the plaza, its back 1.25 m ahead of the joint, centred on it. The wing keeps its size and 45 degree turn; corners now X -24 to -28.2, Z -6.8 to 1.7 |
| Tower doors | `-z` at the plaza level, `+z` at the platform | `+z` at the platform only (no rendering shows a ground-level door elsewhere) |
| Main stair | foot 4 m clear of the tower | unchanged (the tower didn't move in X) |

Assumed: the lighting correction (the film's light under the deck may differ from the harness's); the elevator's
ground-level entrance (none modelled now). Stills: scratchpad michigan-v6/r1, r2 (drop-in), r2full (full model),
sheets r1-sheet.jpg, r2-sheet.jpg; previews `v6-0*.png` on the Desktop. Counts (glTF): 175,878 triangles, 64
materials, 14,209,304 bytes (`rle-michigan-v6.glb`, copied to models/glb/rle-michigan-v6.glb; models.json updated;
uploaded to R2).

## RLE Michigan v7: the stationhouse from Steven's plan sketch, doors to Michigan Ave (rle-michigan.js, drop-in site-michigan.js; 2026-11-28)

Steven: "the doors of the station house are supposed to face michigan avenue, and that wall also needs to be parallel to
michigan ave. in a plan view, it looks like this." His sketch (north up, Michigan Ave a band on the east): the house is
part A, a rectangle on the tracks, and part B, a wedge south-east of it whose east wall is parallel to Michigan; the
elevator at A's east corner, at the north end of B's east wall; the stair running north-west from A's north corner, its
north-east edge continuing A's north-east face, so A's north-east face (about 203 px) separates the elevator and the stair.

| What | v6 | v7 (both modules) |
|---|---|---|
| Stationhouse | front wing X -24 to -5 under the deck, doors facing the plaza (-Z); 45 degree wing at its north-west corner | one brick mass, two parts. A, on the tracks: X 4.3 to 11.4 (7.1 m), Z -11.65 (flush with the tower's north-east face) to 1.15 (12.8 m), plain walls. B: from A's south-east face to the door wall, which runs parallel to Michigan from the tower's south corner (X 15.4, Z -8.05) to the tip on A's south-west line (X 22.05, Z 1.15), 11.35 m; its middle 15.6 m from the model's Michigan centre line (5.6 m behind the right-of-way line, as sketched). Constants `AX0`, `AX1`, `AZ0`, `BZ0`, `AZ1`, `MB`, `DM`, `NM`, `wallX` |
| Doors | kit front on the -Z face | on B's east wall only: a thin kit `stationhouse` (0.8 m deep) turned to face east, 5.6 m of glass with the "Michigan Avenue Station" band 2.7 m short of the tower, the roundel between them (VIS01). B's own brick wall stands 0.25 m behind it |
| Tower | X -26 to -22 | X 11.4 to 15.4, same Z, in the notch at A's east corner; its east corner 13.75 m from Michigan's centre line, sticking out past the door wall |
| Main stair | foot 4 m clear of the tower at X -30 | foot (bottom landing) against A's north-west face, X 4.3 to 2.3; flight to X -16.7, top landing to -19.7, under the canopy at the platform's edge; Z unchanged (its north-east side 0.35 m inside A's face line); bike racks at X -6.7 |
| Plaza | | a light walk (sidewalk material) from Michigan's right-of-way to the doors, square to the door wall; 6 people at the doors; the Roseland sign moved by the pier south-east of the doors (X 24.5, Z 3.2 to 6.8; the stair crossed its old place); two planters and a bench shifted west off the tower (`[5, -18.5]`, `[12.5, -14.9]`, bench `[5, -15.8]`) |
| Piers (full model) | the one at X -24.75 inside the house, low cap | none in the house; X -24.75 gets the crossbeam cap; the pier at X 27.05 stands 4.7 m out from the door wall's line, 2 m past the tip |

Angle: Michigan's bearing by the station is 178.47 degrees (OSM ways 1323985095 and 33834704, November 2026), the line's
124.31, so the door wall is 54.16 degrees to the tracks and 35.84 degrees to A's south-east face (the sketch: 45 and 45).
The model's own Michigan Ave (lines, plaza edge, trees, bus road) still assumes due north-south, 1.53 degrees off; and
OSM's centre line crosses the RLE at X 37.44, not 40, so in the flyover's imagery the door wall stands about 2.1 m nearer
the real street than the model's lines. Scale: the tower as the yardstick, 0.035 m a pixel (108 px for 3.6 to 4.0 m);
the door wall then scales to 11.35 m, about what VIS01 shows left of the tower, so no scale-up. Assumed: the sketch's
Michigan band read as the street's right-of-way; A's extent across the line (12.8 m) and B's walls; the walk's width.
Stills: scratchpad michigan-v7/r1, r2, r3 (drop-in harness copy, with a plan view clipped at 5.5 m and a band for OSM's
Michigan Ave), r2full (full model); sheets r1-sheet.jpg, r2-sheet.jpg, r3-plan-vs-sketch.jpg; previews `v7-0*` on the
Desktop. Counts (glTF): 184,801 triangles (+8,923, mostly the 6 people), 64 materials, 14,703,288 bytes
(`rle-michigan-v7.glb`, copied to models/glb/rle-michigan-v7.glb; models.json updated; uploaded to R2). For the
flyover: re-copy site-michigan.js. The harness's stand-in piers (every 26 m from X -247) put one at X 13, inside B; if the
flyover's piers are there too, one pokes through B's roof; the full model's (X 1.15, 27.05) clear the house.

## RLE Michigan v8: Michigan Ave where it really is, no pier in the road (rle-michigan.js, drop-in site-michigan.js; 2026-11-28)

Steven, of the flyover's still: "now the pier is in the middle of the road". The flyover had our piers at X 1.15 and 27.05,
but they were spaced from the model's Michigan (X 40, due north-south); in its imagery the real street is at X 37.44.

Michigan measured at the crossing:

| What | Value | Source |
|---|---|---|
| Centre line | crosses the RLE at X 37.44, bearing 178.47 (54.16 degrees to the line: a width across Michigan is 1.234 times longer along the line) | OSM ways 1323985095, 33834704; no `width`, `lanes`, `parking` or `sidewalk` tags. South of Z 15.5 it splits round the UP viaduct's piers (oneway ways 1323985093/94); the model keeps one roadway |
| Curb to curb | 13.1 m (43 ft); 4 lanes of about 3.3 m | March 2026 Nearmap vertical (`refs/rle-michigan/private/`), brightness profiles across the street north of the UP: 58.5 px at 0.223 m a pixel (1.40625 / 2^19 degrees a pixel, the viewer's lon/lat grid) |
| Sidewalks | 3.5 m each, to a 66 ft (20.1 m) right-of-way | same profiles (89 px outer edge to outer edge = 19.85 m, a standard 66 ft street); OSM's sidewalk ways 1317977871 and 1378125573 sit at plus or minus 9.0 m, about right |
| Along the line, Z 0 | west sidewalk edge X 25.03, west curb 29.36, east curb 45.52, east sidewalk edge 49.85 | at Z -7.95 (the deck's north-east edge) all 5.74 less, at Z +7.95 5.74 more |

| What | v7 | v8 (both modules) |
|---|---|---|
| Michigan's lines | `MICH_X` 40, due north-south (`mX` with `AX`), ROW 20 m, curbs 15 m apart | `MICH_X` 37.44, `MROW` 10.06, `MCURB` 6.55; `mX` at the real bearing (`DM`, `kz = DM[0] / DM[1]`): rle-michigan.js:108-109, 326-329; site-michigan.js:51-52, 149. The plaza's edge, the east plaza and lawn, the tree grates' test, the walk to the doors (`toRow`, now 3.1 m at its middle) all follow (rle-michigan.js:358-365, 415; site-michigan.js:178-185, 209) |
| The street (full model only) | axis-aligned strips | the strips in a group `michigan-ave`, centred on the crossing, turned 1.53 degrees; asphalt 13.1 m, sidewalks 3.5 m, bus lanes 3.1 m, dashes at 3.27 m; the west sidewalk's gap and the crosswalk at the plaza's corner placed by the bus road's edges measured along the street (rle-michigan.js:369-390) |
| Bus road junction | turned 34.3 degrees to meet a north-south Michigan square | `RTH = 90 - 54.16 = 35.84` degrees, so it meets the real Michigan square; `sAt` and `U_ROW`/`U_END` at the real lines (rle-michigan.js:334-337; site-michigan.js:154-157) |
| Station piers | X -102.46 ... 78.86 (27.05 in Michigan's west sidewalk edge in the imagery, 1.15 by the house) | the FEIS's 85 ft span over Michigan centred on X 37.44: **X -105.05, -79.15, -53.24, -27.33, -1.42, 24.49, 50.39, 76.30** (rle-michigan.js:111 `PIERS`, unchanged code; drop-in exports them as `RLE_MICHIGAN_PIERS`, site-michigan.js:46). Approach piers every 85 ft beyond |
| Bollards | along Michigan's ROW | the same, skipping any within 2.2 m of a pier (the one at the NW pier) (rle-michigan.js:397; site-michigan.js:192) |
| Tree at X 40, Z 19 | | X 36 (it stood 1 m into the real west sidewalk) |

Piers either side of Michigan, X 24.49 and 50.39 (column radius 1.22): 10.50 m from the centre line, so their faces are 2.73 m
back from the curbs and stand 0.78 m into the back of the 3.5 m sidewalks (2.7 m of walk left between curb and column).
The north-west one is 1.48 m clear of the stationhouse's tip (X 22.05, Z 1.15; 1.40 m from its coping), beyond the door
wall's end. Clearing the sidewalks fully would need a 91 ft span and leave 0.65 m to the house, so the FEIS's 85 ft
stays. The other piers keep 85 ft; -1.42 stands 5.7 m north-west of A; none in the house, the stairs or the utility
building; the platforms (to X 74.5) still end before the deck (76.30).

Assumed: that OSM's centre line is the roadway's middle (the Nearmap picture isn't georeferenced well enough to check it to
better than a metre); one roadway through the crossing. Stills: scratchpad michigan-v8/r1, r2 (drop-in harness copy with
the model's piers as magenta discs and OSM's Michigan lines: centre yellow, curbs white, ROW orange), r1full, r2full (full
model); sheets r1-sheet.jpg, r2-sheet.jpg; previews `v8-0*.png` on the Desktop. Counts (glTF): 184,375 triangles (-426),
64 materials, 14,662,244 bytes (`rle-michigan-v8.glb`, copied to models/glb/rle-michigan-v8.glb; models.json updated;
uploaded to R2). For the flyover: re-copy site-michigan.js and put its station piers at `RLE_MICHIGAN_PIERS` (the two by
the house: X -1.42 and 24.49; across Michigan: 50.39). Done in the flyover's fork the same day (rle-video): our eight
piers replace its even spacing from x -118 to 100, with one pier midway in each joining gap (x -123.8 and 96.4, spans
of about 19 and 20 m); in its stills the two either side of Michigan stand at the edges of the aerial's roadway.

## v11 notes: 8x to Howard/Clark, Evanston to Salt Shed, no HUD in the credits (2026-11-28)

**8x after Rogers Park.** Steven: "maintain 8x speed after rogers park where it's currently 2-4x ... remove the jobs card
that's here if it won't fit anymore." `speedupAt` no longer eases to `END_K` (2.3, now gone) after Rogers Park, so the
run to Howard/Clark plays at `SPEEDUP_ENDS` (8x) and brakes in as before: 8.1 s, was 21.2 s. Times: Rogers Park 310.65
(stands 6 s), Howard/Clark 324.78, ride's end 338.78, credits 339; 348 s (was 361). Rogers Park's cards are now keyed
back from the arrival at Howard/Clark (`h`): "HYDE PARK TO ROGERS PARK" h-17.8 to h-12.4 (306.98-312.38, so it comes up
as the train brakes into Rogers Park), "ONE SEAT" 312.58-317.38, "CAMPUS TO CAMPUS" 317.58-322.38, ending 2.4 s before the
stop so the pull-in is clear. "MORE JOBS IN REACH" (about 155,000 more jobs within an hour of 59th St) didn't fit and is
removed. Howard/Clark's trip card (326.38-332.38), "Plan your own trip" (332.58-338.0) and the dimming are unchanged. The
14 s stand at Howard/Clark still shows "2× speed" with the "30-second stop" pill (the stop's 30 s stretched over 14 s);
left as in v10. Rumble remade, `tools/place-audio.mjs` re-run. Chapters (dry run): Rogers Park 5:06, Howard/Clark 5:20,
Credits 5:37.

**Evanston to Salt Shed.** (Numbers updated 2026-12-23: 48 vs 38, since the planner's walking limit changed on 2026-11-29;
it calls that 9 minutes faster; since 2026-12-23 the card says 10, to match its two numbers. The text below is the first version.) Steven: "right after division/halsted, add a card that says 'evanston to salt shed, tk minutes
faster'". A trip card, "EVANSTON TO SALT SHED", Evanston (Davis St) to Salt Shed, 56 today vs 38 with CrossTowner (18
minutes faster), from `HERO_END + 7.5` to `arrive(CLY) - 1.2` (231.66-239.13: 1.7 s after the train leaves Division/
Elston, once "TODAY'S TRACKS" is done). Numbers from the planner's own code run in Node on its local data (planner/app.js's
walk graph from `data/walk/` and `bestTotal` over the 8 AM `data/matrix/` shards; no browser, no live site): from Davis
St's point in `stations.json` (42.0481, -87.6847; the planner's Evanston (Davis St.) station, served by the X1 and X4) to
the Salt Shed's front on Elston Ave (41.9063, -87.6597; the walk snaps 3 m to Elston). Today: UP North Davis St to
Clybourn, the #9 bus to Division (Blue Line), a 14-minute walk (1.6 + 41 + 13.8). With CrossTowner: the X4 to
Division/Elston, a 7-minute walk (1.6 + 30 + 6.9). The Salt Shed's station is Division/Elston; Clybourn is beyond the
20-minute walk. From the shed's centre (41.90618, -87.659204, which snaps 19 m to another edge) it's 60 vs 43 (17 faster),
so the saving is 17-18 minutes whichever point a geocoder returns. The script is in the session's scratchpad (not kept).

**No HUD in the credits.** Steven: "get rid of this in the credits" (the "2× speed" badge). The badge (with its stop
pill), the street pill and the captions now fade out over the first 0.6 s of the final fade (`hud`, from 337.1 s), and
those three draw functions multiply the caller's alpha instead of setting their own, so the badge's stop pill also fades in
with the badge after the opening. In the v11 preview's own frames the opaque fade already hid the badge by 349 s, so where
the screenshot came from (the fade's first second, or the web page) isn't certain; it's gone from the fade's start now.
Checked in stills (234.5, 309, 315, 320, 323.5, 329, 335, 341 s).

The "2× speed" badge during the 14 s stand at Howard/Clark (30 real seconds) stays as it is (Steven, 2026-11-28: "leave it").

410 N Elizabeth, the crane (2026-11-28): Steven, "make the tower crane half as tall". `buildElizabeth410`'s default
`jibHeight` is now `(FINAL_ROOF + 20) / 2` = 63.1 m (was 126.2 m, 20 m over the final roof); the mast, tower head, tie
bars and counter-jib follow it, and the hook still hangs over level 7 (shorter ropes). The film passes its own
`jibHeight: 60` (cab-ride.js:1388), so the film is unchanged unless that is halved too (30 m would leave the jib about
2 m over the core's climbing forms at 28.2 m). Gallery stills 01-04 retaken at the new height (05, from the film, kept);
copies on the Desktop as `crane-half-*.png`.

Credits (2026-11-28): Steven, of the credits slide, "this was never removed from the video": the "Train look inspired by
Acrobatic Train (x282665.com)" line is gone from the credits' second column (cab-ride.js, the CREDITS block), which now
has three lines. v12 at 1080 (`cab-ride-hyde-rogers-preview-v12-1080.mp4`) has it removed; the v12 720 preview still
shows it.

## Archer GS9: the Archer Ave underpass at the Belt Railway (archer-gs9.js; standalone, 2026-12-02)

- CREATE GS9 for the Development Map's Models layer (issue #4); no film hook. `buildArcherGs9`, `ARCHER_GS9_CENTRE`, `archerGs9Site`.
- Laid out in skewed coordinates (a along Archer, o square off it). y = 0 is the street at the ends, 183.51 m NAVD88; rails at 1.19.
- 6.5% grades, K = 19 ft/%, low point -5.2 m: fitted to the 2018 deck's p. 19 wall ends. Structure depth 1.85 m assumed.
- Single-sided pit plus a ground apron, so it works on a flat map: no leak in a ray test to 70 degrees of pitch, except
  through the footprints of the two buildings just north (their 3D extrusions hide it).
- 32,740 triangles, 21 materials. refs/archer-gs9/SOURCES.md.
- v2 (2026-12-02): 23 neighboring buildings (`buildings: false` or hide "gs9-buildings" leaves them out), LiDAR heights, assumed
  facades. No building overlaps the walls, road or bridge; 5274 Archer's two are 2.4 and 3.3 m from the north wall. Fixed corner
  walk and verge overlaps at 5301, 5285 and 5244-5260; the apron now runs under 5274's, so the ray test is clean to 70 degrees
  without them. CDOT recommended buying those lots (2018 p. 30), but no drawing shows a building removed. 44,711 / 37.

## 4160-4162 S Lake Park Ave (2026-12-02, tier S)

- `assets/lake-park-4160.js` (`buildLakePark4160`, `LAKE_PARK_4160_CENTRE`, `lakePark4160Site`): an 1888 two-story
  masonry house (Assessor), OSM way 210913665's 15.0 x 7.4 m footprint, gable ridge 10.3 m along the long axis, eaves
  5.5 m, ground 182.3 m NAVD88 (2022 LiDAR); one-story 3.0 m rear addition 8 m long (LiDAR; its 6 m width assumed).
  Front gable, stoop and door face Lake Park Ave (ENE). The LiDAR's 5 m return in the front yard is a tree (NAIP).
- Standalone: about 206 m from the nearest track point, so no film hook. Windows, floors, chimney and colors assumed;
  no street photo found. 1,216 triangles, 8 materials. GLB on the Desktop. refs/lake-park-4160/SOURCES.md.
- v2 facade (2026-12-02, tier S, from Apple Look Around, approved by Steven for this model, photo in private/): Queen
  Anne front with limestone ashlar first floor, south turret (fish-scale second floor, bell roof), north brick entry
  bay, 6-step stoop and cream wood bay above, beltcourse, fish-scale gable. v1 had the door on the south half (+c is
  SSE); v2 puts it at c = -2.4 (north), checked in the north still. Massing unchanged. 2,550 triangles, 12 materials.

## Forest Hill Flyover, CREATE P3 (forest-hill-flyover.js; standalone, 2026-12-03, tier L)

- For the Development Map: `buildForestHillFlyover`, `FOREST_HILL_FLYOVER_CENTRE` [-87.67855, 41.75755],
  `FOREST_HILL_FLYOVER_BBOX` [-87.6822, 41.7508, -87.6737, 41.7644], `forestHillFlyoverSite`. No film hook.
- It carries CSX's Blue Island Sub (2 tracks, N-S) over the BRC Kenton Line (2) and Metra SWS (1), not Metra.
  Viaduct per OSM bridge=yes (41.75569-41.76199, ~700 m), walled approaches to 79th and to just south of 71st.
- y = 0 = 185.8 m NAVD88 (junction ground). The 2022 LiDAR predates the flyover: deck heights are assumed (top of rail
  11.2 m, 23 ft clearance under a 48 m, 2.8 m-deep span; ~1.1% grades to +3.4 S / +3.5 N). Ends tie to the old bed.
- 118,512 triangles (ties instanced), 12 materials. GLB + stills on the Desktop. refs/forest-hill-flyover/SOURCES.md.
- 2026-12-03 (GS19 run): north end now +5.3 m (level for its last 60 m) to meet GS19; the two connection tracks climb to
  +5.3 m on walled fill over their last 485 m (they cross 71st on GS19's bridge). 122,402 triangles. forest-hill-flyover-v2.glb.

## GS19, the 71st St grade separation, CREATE (gs19-71st-street.js; standalone, as completed Q3 2027, 2026-12-03, tier L)

- For the Development Map, beside Forest Hill: `buildGs1971stStreet({ THREE, origin, apron })`, `GS19_71ST_STREET_CENTRE`
  [-87.67863, 41.76476], `GS19_71ST_STREET_BBOX` [-87.6795, 41.7642, -87.6777, 41.7683], `gs1971stStreetSite`. No film hook.
- CSX (and Metra SWS) over a lowered 71st St (CREATE fact sheet, July 2026): one girder span, three tracks, stone-faced walls;
  71st St 2.2 m below grade, 4.6 m clearance; tracks +5.3 m, easing to the old bed at 69th St, where it ends.
- Joins Forest Hill on the line lat 41.764235 (FH z = -742.5): same centreline, spacing, top of rail, walls; rails agree to 1 cm.
- y = 0 = 184.0 m NAVD88 (71st St's grade); both models' heights there are local-ground relative (top of rail 189.3 m).
- 21,966 triangles, 15 materials. GLB + 11 stills on the Desktop. refs/gs19-71st-street/SOURCES.md. Stills need the
  harness ground not to hide the pit: previews/gs19-71st-street/both.js (gitignored) also builds both models together.

## Rock Island Connection, CREATE P2 (rock-island-connection.js; standalone, PLANNED, 2026-12-03, tier M)

- For the Development Map: `buildRockIslandConnection`, `ROCK_ISLAND_CONNECTION_CENTRE` [-87.6400, 41.7592],
  bbox [-87.65139, 41.75599, -87.63453, 41.76351] (v3), `rockIslandConnectionSite`, `rockIslandConnectionBuildingFootprints`
  (9 OSM buildings between Parnell and Normal, 74th-75th), `ROCK_ISLAND_CONNECTION_REMOVED`, `rockIslandConnectionDesign`.
- Alignment assumed from the CREATE fact-sheet schematic: 2 tracks 6.5 m north of the SWS along 75th from Morgan, one
  340 m curve onto the Rock Island ~75 m north of 74th, 95 m on the raised RI bed to 73rd. Profile is computed: 2% max,
  8.8 m top of rail over every track crossed (23 ft + 1.8 m structure). Peak +13.9 m. y = 0 = 181.0 m NAVD88.
- Existing tracks from OSM with 2022 LiDAR bed heights. Lighter concrete = proposed. No trains. 2014 EIS not used.
- v2 (2026-12-03): GENERATED; edit refs/rock-island-connection/generator/module.tpl.js, run gen.py r c (data in ../data).
  Existing ways joined into 8 chains on one smoothed LiDAR bed surface; viaducts (abutments + steel deck) wherever an
  OSM street crosses (Morgan, Peoria, Halsted, Union, 74th x3, 75th at RI; Sangamon/Green/Emerald/Lowe dead-end, LiDAR
  solid); corridor extended to Aberdeen's east abutment; edges cut square; new tracks turn out of the SWS main.
- v3 (2026-12-03): sides from LiDAR cross-sections every 25 m (SIDES; SOURCES.md table): concrete retaining walls
  (coping, pilasters at 8 m, weathered texture) on the Rock Island 76th-74th, NS west side 74th-72nd, RI east at 72nd;
  grass slopes elsewhere (corridor, NS/curves 76th-74th, RI north of 74th). Cinder tops; decks span the full top.
  76th St viaducts drawn (ends 8 m past the south abutments); north ends moved from ~73rd to 72nd's south abutments.
- 40,932 triangles + 147 instanced pilasters, 13 materials. GLB + stills (-v3) on the Desktop.

## 400 Lake Shore, north tower (lake-shore-400.js; standalone, as of Dec 2026, 2026-12-03, tier L)

- For the Development Map: `buildLakeShore400({ THREE, origin, southTower = true, grounds = true })`,
  `LAKE_SHORE_400_CENTRE` [-87.61488, 41.88987], `LAKE_SHORE_400_BBOX` [-87.61539, 41.88916, -87.61431, 41.89021],
  `lakeShore400Site`, `lakeShore400BuildingFootprints` (OSM ways 1361811949 tower, 1491872307 canopy). No film hook.
- The first tower is the NORTH one (not south): 857 ft / 261.2 m (SOM), 72 stories, exterior done July 2026, drawn
  finished, no crane. Footprint from OSM; east end steps back 11 x 2.6 m from 150 m up (photos, ENR); faceted bays.
- South tower (not started): faint outlined placeholder, child "south-tower-placeholder". DuSable Park not drawn.
- y = 0 = 179.4 m NAVD88. 11,317 triangles, 15 materials + 1 line. GLB + stills on the Desktop. refs/lake-shore-400/.

## Chicago Fire stadium at The 78 / McDonald's Park (fire-stadium-78.js; standalone, as of Dec 2026, 2026-12-03, tier L)

- For the Development Map: `buildFireStadium78({ THREE, origin, state = "construction" | "designed" })`,
  `FIRE_STADIUM_78_CENTRE` [-87.63218, 41.86463], `FIRE_STADIUM_78_BBOX` [-87.633296, 41.863687, -87.630685, 41.866165],
  `fireStadium78Site` (OSM 1392247399's fence line), `fireStadium78BuildingFootprints` (returns []: OSM has no buildings there).
- Default "construction": lower bowl + concourse deck at 9.6 m on columns, upper-bowl column stubs W/N/S, shoring E,
  tower crane E, crawler crane W, 2 boom pumps, red fence (Schell's Oct 2026 photos; club: steel "soon"). No rakes, steel, roof.
- "designed" (proposed look): 175 x 200 m brick box, parapet 23.0 m, truss + PVC canopy to 30.9 m (PD SO2025-0018863).
- Turned 1.12 deg to Wells. y = 0 = 12'-0" CCD (~180.3 m NAVD88). 8,724 tris / 11 mats (designed 10,588 / 16).
- GLBs (both states) + stills on the Desktop; refs/fire-stadium-78/ (export-glb.mjs, osm_site.py in generator/).
- **Updated 2026-12-23 (replaces the numbers above).** Moved to the PD plan's place, 4.3 m west and 32.5 m north of the centre, and
  resized to 169.6 x 183 m (both states). The centre export is unchanged; the bbox and site ring changed a little.
- Construction now shows October-November 2026: flat deck, bowl poured in sections, open southeast corner (bare columns, shoring,
  plywood, rebar), blue wraps, stock and crews, lower tower crane (jib 30 m), pump and mixers north, yards with tracks.
- 111,108 tris / 29 mats / 254 instances (designed 10,318 / 16). Details: model-library/fire-stadium-78/refs/DETAILS-2026-12-23.md.
- **Version 3, 2026-12-23: the site on December 7, 2026** (Omni's drone video, facts only; replaces the October-November state). Steel in
  two rows down the west deck and round both corners with blue-gray decking, southeast deck complete on shoring, two red crawler cranes and
  a yellow telescopic crane, bare rakers on the east, block walls and mast climbers northeast, wetter ground. Same place, exports and
  hook. North corners stepped in as built (v3b). 101,646 tris / 33 mats / 133 instances. Details: model-library/fire-stadium-78/refs/DETAILS-2026-12-07-state.md.

## DuSable Park (dusable-park.js; dev map, standalone; built 2026-12-03 on the models droplet, trees v2 2026-12-03, tier S)

- `buildDusablePark({ THREE, origin, previewWater })`, `DUSABLE_PARK_CENTRE` [-87.6132, 41.88954], `DUSABLE_PARK_BBOX`
  [-87.613908, 41.888773, -87.612539, 41.890402], `dusableParkSite(origin)`. Outline OSM way 30503627; layout by eye from
  the Ross Barney/Brook axonometric: entry plaza + statue (assumed) + DUSABLE pylon, three hills (to 3.4 m), steps and an
  arched bridge to the flyover (permit 101082662; 6.5 m end assumed), two corten portal pavilions 6.1 m (permit 101077431),
  prairie + stone-stump ring, boardwalk with rock strip and seawall cap, mural wall. Stays east of 400 Lake Shore's bbox.
- Trees v2 (Steven: refine, re-place, some started below grade): named `TREE_GROUPS` (beds along the drive and north edge,
  big-hill flanks, lake/river promenades, oval loop, statue-plaza frame, 4 layered conifers by the pavilions); base y from
  `groundAt()` (every prism and mound mesh is recorded as drawn). Node ray check: 35/35 within 5 cm. 19,990 tris, 24 mats.
- Stills: `~/Desktop/model-previews-2026-11-26/dusable-park/*-v2.png`. The renderings/axonometric aren't in this checkout
  (refs/dusable-park/private holds only the droplet transcript; no SOURCES.md). Old previews/GLB in `previews/dusable-park/`.

## Lake Shore Drive bridge (lake-shore-drive-bridge.js; dev map, standalone; 2026-12-03, tier L)

- `buildLakeShoreDriveBridge({ THREE, origin, waterY = 0, previewWater = false })`, `LAKE_SHORE_DRIVE_BRIDGE_CENTRE`
  [-87.614086, 41.888424] (mid-span), `LAKE_SHORE_DRIVE_BRIDGE_BBOX` [-87.614401, 41.887789, -87.613777, 41.889058],
  `lakeShoreDriveBridgeSite(origin)`, `lakeShoreDriveBridgeBuildingFootprints(origin)` (the 4 OSM bridge houses).
- Outer Drive / Link / FDR Memorial Bridge as it stands, leaves closed. Plan from OSM (1.2-degree skew, 67 m channel);
  heights from a 2 m LiDAR grid: upper deck +12.0, lower deck/east trail +5.8, house roofs +25.8, river -3.53 (y 0 =
  179.4 m). The map draws water at y 0, so piers start at waterY (default 0); waterY -3.53 for the true river.
- Truss panels, pier depth (to s = +-56), soffit curve and tower details assumed from HAER IL-54 and Commons photos.
- NE bridge house's outer wall is 0.1-1 m from DuSable Park's outline; deck end 0.4-1.2 m from it. 400 Lake Shore >8 m.
- 7,676 tris (372 instanced), 12 mats. Stills, GLB, sidecar: `~/Desktop/model-previews-2026-11-26/lake-shore-drive-bridge/`.
  refs/lake-shore-drive-bridge/ (SOURCES.md, lidar-grid.py, export-glb.mjs, combined.js for the neighbours still).
- v2 (2026-12-03, tier M): upper-deck approaches on girders and bents from OSM ways + a 3 m LiDAR grid
  (lidar-grid-approaches.py): north 244 m to REF z -305 (fill begins toward Grand Ave), south 152 m to z 230 (the
  Randolph/Wacker ramps split off); the NB exit to Illinois St; Lower LSD north falling to grade at z -243 (assumed);
  the Navy Pier Flyover (+5.4 to +4.5, rising to +7.2) over DuSable's west strip and plaza to z -265, and its branch
  east to Navy Pier (+4.5 to +3.0). Site ring and BBOX now cover them: [-87.614404, 41.886419, -87.612874, 41.891251].
- DuSable's pedestrian bridge (BRIDGE_N, assumed 6.5 m) ends over open water; the flyover branch's south edge is at
  DuSable-local (17.0, -120.5), deck +3.0 m: move BRIDGE_N to about -120 and its end height to 3.0.
- 21,740 tris (1,430 instanced), 14 mats; files with a -v2 suffix in the Desktop folder.
- v3 (2026-12-04, Steven: water below grade and in the right place): previewWater now draws OSM's water round the mouth
  (river rel 13730103 with DuSable's inlet and the channel to Ogden Slip, DuSable Harbor, Ogden Slip, Lake Michigan;
  refs/lake-shore-drive-bridge/water-ref.py writes WATER_REF/LAND_REF) at waterY, land at -0.05, concrete bank walls,
  a skirt round the 940 x 780 m box. combined.js uses LAKE_SHORE_DRIVE_BRIDGE_RIVER_Y (-3.53). model-views.mjs has a
  new --ground flag (stills: --ground -8); export-glb.mjs takes previewWater as a 4th argument. Map default unchanged
  (waterY 0, no preview water); the Chicago Cityscape dev-map copy is still v1. 22,278 tris, 16 mats; -v3 files.

## Griffin Museum of Science and Industry (griffin-msi.js; dev map, standalone; 2026-12-03, tier L)

- `buildGriffinMsi({ THREE, origin })`, `GRIFFIN_MSI_CENTRE` [-87.5829253, 41.7905495] (the dome), `GRIFFIN_MSI_BBOX`
  [-87.585039, 41.790047, -87.580835, 41.791534], `griffinMsiBuildingFootprints(origin)` (OSM way 24826230 only; the two
  2.9 m Entry Hall kiosks north of it, ways 24925366/7, stay on the basemap). Replaces the film-only msi.js for the map.
- Whole museum minus the South Portico (griffin-msi-south-entrance.js draws it): its arm ends at z 54.8, 0.5 m behind
  that model's glass; the south wings flank it only, 0.6 m into its terrace. Seam checked with refs/griffin-msi/combo.js.
- Heights from a 1e-5 deg DSM/DTM grid (y 0 = 178.7 m, as the south entrance): hall 13.3/15.4, arms 21.7 eave/27.0
  ridge, dome 46.0, pavilions 10.85/15.6/22.7, corridors 9.9, junctions 13.4, Space Center 6.7, its dome 20.4.
- Columns, caryatids, porticos' and colonnades' counts assumed from Commons photos. 24,139 tris (122 instanced), 10 mats.
- Stills, GLB, sidecar: `~/Desktop/model-previews-2026-11-26/griffin-msi/`. refs/griffin-msi/ (SOURCES.md, sample.py,
  lidar_plot.py, check.mjs, export.mjs, combo.js).

## Griffin MSI South Portico entrance (griffin-msi-south-entrance.js; dev map, standalone; 2026-12-03)

- **Griffin MSI South Portico entrance** (`assets/griffin-msi-south-entrance.js`, dev map only, standalone; 2026-12-03, droplet).
  RAMSA's $22M Driehaus Foundation South Portico (broke ground 2026-10-13, due 2027-12), drawn finished in the light
  "proposed" look: 8 context columns, the entablature and pediment, a glass wall behind the columns, rebuilt steps, a +1.3 m
  terrace with a 23-table cafe on two wings, and a glass elevator from the plaza. Exports `buildGriffinMsiSouthEntrance`,
  `GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE` [-87.58291, 41.7899] and `GRIFFIN_MSI_SOUTH_ENTRANCE_BBOX`
  [-87.583175, 41.789823, -87.582645, 41.790067]. No footprints function, so the basemap's museum stays. Width and front line
  from OSM; levels from the 2022 LiDAR. The columns, glass wall, terrace layout and elevator are assumed (no renderings
  read). 3,880 triangles, 8 materials, 8 meshes. Stills: `previews/griffin-msi-south-entrance/`. GLB exported 2026-12-04 (models gallery).
  The porch, columns and glass wall sit inside the OSM footprint, so the basemap's museum box may hide them on the map.


## The river shot: under the South Branch, from above (2026-12-04; for v13)

Steven: "when the crosstowner is in the tunnel going from roosevelt to taylor/clinton and under the river, pull the camera
to above ground to show the fire stadium, roosevelt collection, 1010 S Wells St, River City, and show the train,
semi-transparently, going under the river"; then "we also need to render the target at 1154 S Clark St, the former union
station power plant, the roosevelt road bridge, and the amtrak and metra yards north and south of roosevelt road".

- **The shot** is `SHOTS[5]` (`RIVER`, `river: true`), from the cab at `RIVER_SHOT[0]` (360 m before the water) to
  `RIVER_SHOT[1]` (200 m past it): 136.6 to 150.1 s, dissolving in and out of the cab. `RIVER_X` is where the centreline
  lies under OSM's water (found from `city.water`).
- **Speed:** `RIVER_K` = 1.75 there (Steven: "use between 1.5x and 2x"), eased in over the 140 m before the shot and out
  over the 160 m after it (`speedupAt`). The film is 358 s (was 348); the badge reads "2x speed". Every arrival after
  Roosevelt is about 10 s later. `tools/place-audio.mjs` re-run (index.html, captions.js); the rumble remade.
- **Camera:** `riverCam` swings round `RIVER_PIVOT` (on Roosevelt Rd just east of the crossing), `RIVER_ORBIT` from 46
  degrees east of due south, 890 m out and 330 m up (over The 78: the stadium below, the Target and Roosevelt Collection
  beyond) to 24 degrees west of south, 850 m out and 400 m up (over the yards), looking at `RIVER_LOOK`. From the
  south-east alone River City stood hidden behind 1010 S Wells; from the south-west it stands clear, and the power house,
  the bridge and the yards show.
- **The ghost:** the train, the bore and the two stations' boxes are drawn through the ground in a pass of their own
  after the picture (`drawGhost`, called from `drawScene`). They live on layer `GHOST` (1); `hemi` and `sun` are on it
  too. The train is a fifth FLIRT (`ghost`, a lit one), every material see-through (`GHOST_ALPHA` 0.85). The pass clears
  the depth buffer, draws the train's depth only (`colorWrite` off), then its colour, so only its nearest faces show. The
  bore is a teal band as wide as the bore with pale walls, Roosevelt's platforms to Taylor/Clinton's (`ghostBore`); a
  dark band read as a street beside Roosevelt Rd. Not drawn in the page's 360 cube.
- **Name tags** (`TAGS`, `drawTags`): pills over each place, coming up 0.3 s apart from 0.7 s into the shot, projected
  with the shot's camera: the stadium, Roosevelt Collection, 1010 S Wells, River City (a taller stem, clear of 1010's)
  and the yards. None for the Target, the river, the power plant or the bridge (Steven: "don't label the target in the
  river shot"; "don't label the river, the power plant, or the bridge").
- **The "REGIONAL RAIL" card** moved from 2.5 s after Roosevelt's stop to just after the shot (`RIVER.to + 0.3`), where
  it runs on into the stop at Taylor/Clinton: it would have covered the tags.
- **Flat streets cut:** Roosevelt Rd, Clark St's upper level and the Lumber St ramp are skipped in the street loop where
  their segments' middles lie in the bridge's footprint (`onViaduct`); Wells St and Clark's lower level pass under.
- **Models hooked in** (import, site, city-box skip, `scene.add`, `MODEL_SITES`): `fire-stadium-78.js` (state
  "construction"), `wells-1010.js`, `roosevelt-collection.js`, `river-city.js` (`waterLevel: -RIVER_DOWN`),
  `target-clark.js` (`clarkRamp: false`: the viaduct draws Clark's ramps), `union-station-power-plant.js`,
  `roosevelt-yards.js` (with `amtrak-cardinal.js`, the amtrak session's train, v2, used once), `roosevelt-road-bridge.js`
  (`waterY: -RIVER_DOWN`).
- **Not settled:** the viaduct's soffit is 3.5-3.9 m over the yards' flat ground (really 5.9 m: the yards are 1.5-2.5 m
  below Roosevelt's datum, the film's ground is flat), so no train stands within 20 m of it; whether the power house
  still stands (latest dated source January 2021; the 2022 LiDAR shows it); River City's Wells St side (being refined);
  no clip of the shot rendered yet, only stills (`~/Desktop/model-previews-2026-11-26/river-shot/`).
- **At the v13 render:** chapters (`tools/chapters.mjs`), the page's data (`tools/export-web.mjs`,
  `tools/chapters.mjs --page ../../cabride/data`, `tools/export-route.mjs`), the 360 tiles if the hero view changed (it
  didn't), upload under a new version name.

### The river shot's models (the agents' notes)

### Roosevelt Road bridge and viaduct (`assets/roosevelt-road-bridge.js`, 2026-12-04)

- One deck, 990 m, from grade just west of Canal St (-87.63966) to grade at State St (-87.62772): fill with retaining walls to -87.6381, girders on 12 bents over the yards, the 1928 double-leaf bascule (deck trusses, two round limestone bridge houses on the south-west and north-east corners, yellow fenders), then fill with three short bridges (22 m east of the pier, 25 m over Wells St, 35 m over the Rock Island). Also Clark St's upper level (north bridge and ramp, south block and two ramps round the lower level's portal), the Lumber St ramp and the Canal St aprons.
- y = 0 is 180.66 m NAVD88 (as Roosevelt Collection and Target). Deck heights from the 2022 LiDAR DSM: +3.9 at the west abutment, +5.4 to +5.8 over the yards, +7.2 at mid-span, +7.25 at Wells St, +7.4 to +8.0 along Roosevelt Collection, +7.95 and +7.6 at the Rock Island bridge's ends, +6.8 at Clark St.
- North side, Wells St to the Rock Island: the sidewalk rises from the deck to Roosevelt Collection's 8.4 m deck at its south face and laps 0.6 m under it, so its podium wall is covered (no gap). East of the tracks an apron at deck level meets the Target model's south edge. Turn the Target's `clarkRamp` off: this model draws Clark St north of Roosevelt Rd.
- `waterY` defaults to the film's -2.44 (real river -5.07, a flat map 0); `yardY` sets where the yard bents' columns stand (the real yard is 1.6 to 2.4 m below y = 0); `previewWater` is for stills only.
- Exports for the neighbours: `rooseveltRoadDeck(origin)` ([x, z, y] along the centreline), `rooseveltRoadBents(origin)` (every support line), `rooseveltRoadSpanAt(x)`, the site rings, bbox and the bridge houses' footprints.
- Assumed, not checked against an aerial: which track gaps hold the bents, the obelisks' and lamps' positions, girder and truss sizes. No stairs are drawn.
- v2 (same day, after Steven's "the roosevelt/clark intersection needs to be improved"): Roosevelt Rd and Clark St's upper level meet in one plain slab (x 333.5 to 367) with crosswalks and stop bars on all four legs, corner sidewalks with curb radii and four signal masts, and no lane lines, median or lamp posts through it; the same at Canal St. Wells St passes under the deck, so it has no junction. Clark's lower level is real (OSM layer -1, LiDAR): a headwall and dark opening at each end, its roadway at grade between the ramps. North leg: east carriageway on a bridge then fill, west ramp on fill along Target's east wall (the Target model's figures).
- v3 (2026-12-05, Steven: "the model shows green bike lanes, which roosevelt does not have"): checked against NAIP
  (`refs/roosevelt-road-bridge/naip-*.jpg`) and the Commons photo of Target's corner. Roosevelt Rd is now pale concrete with no
  bike lanes, three 3.9 m lanes each way and a 1 m median (it was dark asphalt, 1.8 m green bike lanes, a 2.4 m median); the
  Clark and Canal junctions are concrete. Clark St's upper block south of Roosevelt has its own asphalt texture, two lanes each
  way and a raised 4 m planted median with shrubs (NAIP shows it from about 10 to 55 m south; drawn the block's length). No turn
  lanes: NAIP's lane lines aren't legible. GLB `roosevelt-road-bridge-v3.glb`.
- 12,597 triangles, 21 materials, builds in about 13 ms. Sources: `refs/roosevelt-road-bridge/SOURCES.md`.

### Roosevelt Rd yards (`assets/roosevelt-yards.js`, 2026-12-04)
- Amtrak's 14th Street Coach Yard and maintenance facility (east, by the river) and Metra/BNSF's 14th Street yard (west, by Canal St), Polk St to 16th St, for the river shot (t = 136.6-150.1 s). `buildRooseveltYards({ THREE, origin, trains = true, level = 0.15 })`, `rooseveltYardsSite(origin)` (one ring, 31 ha), `ROOSEVELT_YARDS_CENTRE`, `ROOSEVELT_YARDS_BBOX`, `rooseveltYardsBuildingFootprints()`.
- The file is assembled: edit `refs/roosevelt-yards/module-src.js` (code) or rerun `generate-data.py` (data), then `refs/roosevelt-yards/build-module.sh`. Don't edit `assets/roosevelt-yards.js` by hand.
- Measured: 246 OSM tracks; 23 OSM buildings and 2 LiDAR-only sheds with LiDAR roof heights; 19 light towers and 46 train positions from the 2022 LiDAR. Assumed: 16 more Metra trains (the LiDAR caught that yard nearly empty), consists and liveries, flat ground, roof and wall colours.
- 55,575 triangles and 29 materials with trains (22,987 and 13 without); 240 vehicles, 233 of them instanced boxes, plus one `assets/amtrak-cardinal.js` train (v2, copied unchanged) beside the Amtrak Car Shop.
- Nothing but ground and tracks within 20 m of Roosevelt Rd's centreline (lat 41.86731), for the roosevelt-road-bridge model. The Union Station power plant's parcel (18 m round its footprint) and the ComEd substation are off the site.
- Not drawn: the St. Charles Air Line and B&OCT viaducts over the yard's south end at 16th St, signals, wash-rack equipment.
- Flat layers use polygonOffset and 5-15 cm lifts so they don't flicker from 1 km away; if the film's ground still shows through, raise `level`.

### Union Station Power House (assets/union-station-power-plant.js), 2026-12-04

- The former Union Station Power House, 301 W. Taylor St. (Graham, Anderson, Probst & White, 1931), for the river shot (t = 136.6-150.1 s). Modeled as it stands: no source found says it has been demolished (latest dated one, Preservation Chicago, January 2021: threatened).
- One block 26.5 x 33.1 m turned 6.8 degrees to the river wall (OpenStreetMap), roof 31.0 m, attic 33.6 m, raised middle 33.0 m, stacks to 54 m and 56.6 m (2022 LiDAR). Strips of windows from two Commons photos: nine on the east and west walls, six on the south; the north wall is assumed to match the south.
- Also: two flues on the north wall, the rust-coloured stack on the west wall, a lean-to, the dock, the river wall and fender piles (the last three assumed). `pad: false` leaves out the dock's surface.
- `unionStationPowerPlantSite()` is the plant's parcel only (3 m west of the west wall to the river wall) and clears city-wide.js i = 10349 and 10350, the two stacks. Also exports `UNION_STATION_POWER_PLANT_BBOX` and `unionStationPowerPlantFootprints()`.
- 9,728 triangles, 14 materials. The river wall goes down to y = -3.2 (the river is 3 m below the dock): it shows only where the film draws the water below the ground.
- Left out: the "301 TAYLOR" letters, the steam pipe bridge to the yard, whatever stands 3-7 m high along the river north of the building.
- Stills and the GLB: ~/Desktop/model-previews-2026-11-26/union-station-power-plant/. Sources: refs/union-station-power-plant/SOURCES.md.

- **Roosevelt Collection** (`assets/roosevelt-collection.js`, refs/roosevelt-collection/): 150 W Roosevelt Rd, for the
  planned aerial over Roosevelt Rd (t about 136-150 s). Footprints from OSM, heights from a 6 m grid of the 2022 LiDAR
  (y = 0 at 180.66 m NAVD88): parking podium to the deck at 8.4 m (level with the Roosevelt Rd viaduct), the two shop
  wings (outer ranges 20 m), the north block 25 m with the AMC cinema's box 28 m, Lofts West and East 40 m with a 45.5 m
  section each, Delano Court's loop, the lawn, gardens, playground, two pavilions and about 64 trees. Only Phase 1 exists;
  the proposed towers were never built. 3,203 triangles, 15 materials. Its site removes city boxes 1082, 10351, 10700,
  7979, 7980 and 10352-10374. Facades assumed from 2008 renderings (no aerial: the Cook County orthos failed). In the
  film the deck's podium shows as a wall along Roosevelt Rd, because the film's Roosevelt Rd is flat, not a viaduct.
  - **v2, 2026-12-23** (model-library/roosevelt-collection/): walls, roofs and avenue rebuilt from 2017 and 2026 photos and the 2025
    aerial; the lines above on facades and counts are v1's. The outer walls are gray corrugated metal, not terracotta and precast;
    the lofts have recessed balcony bays under dark red canopies, glass south ends and glass middle bays; the roofs have their sedum
    fields, lawns and air handlers. The outline and city boxes are unchanged. 39,914 triangles, 37 materials. The podium's south
    wall is now behind the Roosevelt Rd viaduct model. Details: its refs/DETAILS-2026-12-23.md.

- **Target, Clark and Roosevelt** (`assets/target-clark.js`, refs/target-clark/): 1154 S Clark St is the north-WEST corner of
  Clark and Roosevelt (centre -87.63113, 41.86800), east of the Rock Island tracks, not the south-east corner. Outline from
  OSM way 151216593, heights from a 2.5 m grid of the 2022 LiDAR, y = 0 at 180.66 m NAVD88 (as Roosevelt Collection). The
  store's floor and corner rotunda are at the Roosevelt Rd viaduct's level (+6.75 m), over a parking level at grade; roof
  +19.65 m (12.9 m above Roosevelt), rotunda +22.45 m; north of it a parking deck at +6.55 m with its ramp, stair towers,
  and the store's second entrance. White roof with five sedum beds (NAIP) and 18 units (LiDAR); red walls under a gray band,
  two bullseyes (2015 Commons photo). Options: `parkingLots` (stalls, cars, the drive apron), `clarkRamp` (Clark's west ramp
  along the east wall: turn it off if roosevelt-road-bridge.js draws it), `trees`. 2,490 triangles, 20 materials. Its site
  removes city boxes 788 (the deck) and 796 (the store). It stops at z = 163 survey m, Roosevelt Rd's north sidewalk: the
  viaduct's deck must meet it at about +6.75 m (Clark) to +7.8 m (the tracks), or the plaza's concrete face shows.

### 1010 S. Wells at Riverline (assets/wells-1010.js), 2026-12-04

- CMK Companies' 22-story, 388-unit tower by Gensler (PD 225 Building G), under construction (15th floor in August
  2026). Drawn as designed, light "proposed" look, for the planned aerial over Roosevelt Rd (t about 136-150 s).
- Footprint from OSM way 1491636109; height 69.2 m (227 ft, Urbanize) to the roof, mechanical screen to 74.6 m.
- A 82 x 33 m glass slab on a three-level podium (glazed ground floor, garage behind a fin screen) that it overhangs
  by 8 m at each end on columns, with a gold soffit; the "cascading" glass is a canvas texture of stepped bays.
- 188 triangles, 9 materials. Its site clears city-wide boxes i 10636 and 10637. Refs: refs/wells-1010/SOURCES.md.
- Not verified: floor heights, the mechanical screen's extent, podium-roof planters (assumed); the ground elevation.

- **River City** (`assets/river-city.js`, 2026-12-04, tier L): Goldberg's 1986 S-shaped block at 800 S Wells, for the
  planned aerial shot over the Clinton-Roosevelt river crossing (t about 136-150 s). Two curved slabs of rounded silo bays
  (one round-cornered window per bay per floor) either side of the skylit River Road atrium, stepping 9 to 14 floors as the
  2022 LiDAR shows them bay by bay, two plain 54 m towers at Polk St, the glazed base on flared columns, the 14 m plinth
  with its roof park and pavilion, the marina's docks with boats, gardens and the surface lot (`parkingLots`). The S's
  line is a hand trace refined against the LiDAR (refs/river-city/spine.py); OSM gives the plinth, docks and gardens.
  Docks sit at the film's water level (-2.44 m; `waterLevel` option). 10,687 triangles, 14 materials. The site clears
  city-wide boxes 35026, 38242, 38244, 38245, 38247 (the plinth, pavilion and OSM pieces); The Reed (35044, 147.6 m)
  and 1010 S Wells (38238/9) stay. Sources: refs/river-city/SOURCES.md.
- **River City v2: the Wells St side** (2026-12-04, tier M): Steven: "river city's wells street elevation doesn't look like
  this - refine it". The plain banded box is gone from the east side. Now: a rock-faced stone wall of round arches (wide
  glazed arches every third 28 ft bay, narrow windows between) 2 m in front of the upper storey, a ledge with planters and
  a railing, a strip of glass, a coved overhang, the park's fascia and railing, sidewalk trees; the north 18 m is a terrace
  one storey lower (8.6 m, LiDAR) with an oval opening, open to the north on round columns; the park's edge onto it is
  glazed. From David Wilson's 2004 photos (Commons), a 2014 aerial, Goldberg's east elevation (private) and the LiDAR.
  Assumed: which bays have wide arches, the south end (no photo), heights between ledge and park. The wall starts at
  y = 0, so it is 1.6 m taller than the real one (Wells St is 1.6 m above the site's ground). LiDAR "trees" that were the
  terrace and ledge are dropped (TREES2). 11,886 triangles, 19 materials. API, exports, site and footprints unchanged
  (the stone wall stands 2 m outside OSM's line). GLB: river-city-v2.glb. Mapillary was allowed but not reachable.
- **The Metra train** (2026-12-04; Steven: "render a metra train on the rock island line, going south"): `metra`
  (`buildMetraTrain`, six cars) follows `RI_TRACK` (`rockIslandTrack`, the west track, every 5 m) in the river shot only:
  `placeMetra(t)` puts its nose `METRA_FROM` (480 m) down the track from Polk St as the shot begins, 42 m north of
  Roosevelt Rd's middle, and moves it at `METRA_MPH` (30, assumed) times `RIVER_K`, so it comes out from under the viaduct
  in the shot's first two seconds and is 275 m south of Roosevelt Rd at its end.
### Rock Island line and Metra train (`assets/rock-island-line.js`, 2026-12-04)
- `buildRockIslandLine` draws Metra's Rock Island main line from Polk St (lat 41.8720) to 18th St (41.8567): a ballast bed, painted ties and rails; three tracks to 180 m south of Roosevelt Rd, two from there. 6,840 triangles, 3 materials.
- `rockIslandTrack(origin, "southbound")` is the west track every 5 m at top of rail (y = 0.35), north to south; OSM's `railway:preferred_direction` shows right-hand running. Also "northbound" and "east".
- `buildMetraTrain({ THREE, cars: 6 })`: an MP36PH-3S and gallery cars, the last a cab car; 176.2 m, 2,092 triangles, 10 materials. Children and `userData.from`/`len` as `buildCrossTowner`, so `placeTrain` works; `layout: true` strings it along -z.
- Fitted to the neighbours, not to the ground: nudged up to 2.5 m west at Roosevelt Rd (the viaduct model's pier is square to the road) and up to 3.9 m west near 14th St, and the third track ends 440 m early, both for the bridge model's Clark St ramp site. Trim that ramp rectangle's south-west corner and both can go back to OSM (`nudge`, `Z3A`, `Z3B`).
- The real bed is at grade at Roosevelt Rd (180.3-180.8 m NAVD88), +3.9 m at Polk St and +2.8 m at 16th-18th St; the model is flat at y = 0.14.
- Clearances: `refs/rock-island-line/clearances.txt`. Stills and GLBs: `node refs/rock-island-line/views.mjs <out-dir> --glb`.
- **The train sound in the river shot** (2026-12-04; Steven: "the rumbling noise of the train should be more muted in
  this scene"): `info.river` gives the shot's times, `tools/place-audio.mjs --ride` passes them on, and
  `build.make_rumble()` eases the rumble to `RIVER_RUMBLE` (0.3) and the roar and motor whine to `RIVER_ROAR` (0.08) over
  `RIVER_FADE` (0.6 s) at each end, as if heard from the street. Measured 139-148 s: -31.5 dB mean. `place-audio.mjs` must
  be run again after the rumble is remade, since it reads the file's length (the rumble's `data-duration` had stayed 348).

## RLE 103rd v4: the stationhouse and elevators (2026-12-04)

## RLE 103rd v4: the stationhouse from the January 2026 plan, two elevators in it (assets/rle-103rd.js, 2026-12-04)

Steven, watching the tour: "are there really 3 elevators? usually cta would put the elevators connected to the station house, not this far away".
- **Sources** (all in refs/rle-103rd/private/): the September 2025 deck, slide 9 ("elevators and escalators in main stationhouse on north side", "exit-only auxiliary station on south side"); the January 2026 board's plan enlargement; the April 2025 aerial (one tall red tower each side at the canopies' north end, against the low building); VIS03 and VIS04 (no elevator south of 103rd).
- **Plan georeferenced to OSM:** the alleys north and south of 103rd St (ways 38781462, 723983668; 105.25 m apart) are 201 px apart, so 0.524 m/px, +-0.015 (3%). Checks: the UP tracks within 1 px (0.4 m), 103rd St's centre line within 2 px (0.9 m). One pixel is half a metre, so +-1 m at best.
- **Stationhouse:** now 22.0 m wide (u -11 to 11) and 28.8 m long, 35.4 to 64.2 m north of 103rd St (was 12.4 x 14.5 m, 23.5 to 38 m north, which is the plan's north plaza). West face 3.0 m east of Eggleston's east curb (u -14.0). Glass front in the plan's 11 m entrance recess.
- **Elevators: two**, one per platform, red towers through the stationhouse's north corners (v -64.35 to -60.35), where the aerial has them. Removed: the two towers at the platforms' north ends (v -79) and the one at the east platform's south end. The canopies now start at the towers (v -60.2, was -63.5).
- **Escalators:** an escalator pair shares each north stair's red enclosure (stair outboard, escalators inboard, 2 m each); their feet are inside the stationhouse. The south side keeps the two exit enclosures and their stairs.
- **Added:** two low service buildings north of the stationhouse (the plan's two small rectangles; use and height assumed).
- **Assumed:** where in the building the elevators and escalators are (the plan has no interior), the escalators' place in the stair enclosures, the building's height (4.4 m).
- **Not changed, though the plan differs:** its piers (70 and 21.5 m north; 10.5, 31.4, 54.5 m south; the model 86, 54, 22; 13, 35, 57) and its 21 m outline of the structure overhead (the model's deck is 15.9 m).
- **Kept:** all five 360-page patches (stationhouse clear of Eggleston, EGG, sloped spans, `train`, the UP gates); the API and exports; rle-kit.js untouched.
- 178,330 triangles, 65 materials (was 177,518 / 65). `rle-103rd-v4.glb` and stills `*-v4.jpg` in ~/Desktop/model-previews-2026-11-26/rle-103rd/. Version 3's solved cameras are gone with their scratchpad, so the six side-by-sides use cameras set by eye.

### Old Main Post Office (`assets/old-post-office.js`), 2026-12-05 (models droplet)

- The 1932 GAPW building, Canal St to the river, Van Buren to Harrison: the 12-storey main block (roof 55.5 m), four
  corner towers (67.5 m), the river wing (32.5 m) with two small towers, the central east pavilion, the north light court.
  Heights from the 2022 LiDAR over a 183.5 m NAVD88 street; footprint from OSM's building parts.
- The Congress Pkwy / Eisenhower passage is open (32 m wide, 7.5 m clear) on the film's two carriageways; the track
  undercroft (x -11..34 m from Canal, 6.5 m clear, columns) is open at Van Buren and Harrison. The film draws the tracks
  at street level, so the undercroft is too (the real tracks are 6 m lower).
- Rooftop park (lawn, ring and cross paths, planters, ~90 trees as InstancedMesh) and nine penthouses; layout assumed.
- Window grid is a canvas texture (bay 3.05 m, floor 4.36 m) with pier relief as instances.
- 13,486 triangles, 14 materials, 525 instances; builds in ~45 ms. GLB: previews/old-post-office/old-post-office.glb.
- Not modeled: the structures south of Harrison (another block), interiors, signage, the riverwalk.
- In the film (hooked in on the Mac): seen at the top left of the river shot's last seconds (149 s). In the gallery.

### McCormick Place halls (`assets/mccormick-place.js`)

- **McCormick Place halls** (2026-12-05, models droplet, `assets/mccormick-place.js`, `buildMccormickPlace`): the North (1986: 29 m hall,
  12 masts at about 47.5 m, cable fans), South (1997: 29 m, 34 m clerestory band, glazed stepped frontage on King Dr with
  slim towers), West (2007: 28.5/31.4 m halls, 36 m spine and band, 42.8 m penthouses), Lakeside Center (1971: dark
  glass, a flat black roof at 28.2 m with a 3.2 m truss edge overhanging the glass, Arie Crown fly tower), the Grand
  Concourse (eaves 31, ridge 39.1) and the Sky Bridge. Heights from the 2022 LiDAR over 181.1 m NAVD88, outlines from
  OSM. North and South start at COVER_UP (7.1 m), so the film's undercroft and station stay open; the film passes
  `base: false`, and `overTracks: false` drops the Concourse. 15,966 triangles, 12 materials. Not checked against
  photos (Commons refused, HTTP 429). Stills and GLB: `previews/mccormick-place/`, drawn by
  `refs/mccormick-place/views.mjs` (a Node software rasterizer, since the droplet has no Chrome).
- In the film (hooked in on the Mac, `base: false`): the cab approaches the South building and stops in the untouched undercroft (85-90 s). The LAKESIDE/MEASURED fix in cab-ride.js no longer has a box to act on. In the gallery. A first pass: walls, glazing and colours need photos.

### Union Station headhouse (`assets/union-station-chicago.js`)

- **Chicago Union Station** (2026-12-05, `assets/union-station-chicago.js`, droplet run): the headhouse between Canal,
  Clinton, Adams and Jackson (OSM footprint, LiDAR heights: 18 m base with 21 m corners, 40 m office block round a light
  well, the Great Hall's barrel skylight springing at 26 m, crown 33 m), the Canal St colonnade, the low concourse
  building along Jackson east of Canal (22 m), six platform canopies Jackson to Van Buren over dark track pits, and
  (option `towers`, on) plain massings of 222 and 300 S. Riverside Plaza, which the city layer lacks. 19,488 triangles,
  17 materials. `unionStationChicagoSite()` clears the headhouse block and Canal's east curb to the river, Adams to 10 m
  short of Van Buren. Window rhythm, column count and canopy layout assumed from four CC BY Commons photos.
  Not checked in a film frame: film stills render blank on the droplet (SwiftShader).
- In the film (hooked in on the Mac): behind the Old Post Office at the end of the river shot. In the gallery.

### McCormick Square (Wintrust Arena, Marriott Marquis, Hyatt Regency McCormick Place), 2026-12-05

- `assets/mccormick-square.js`: Wintrust Arena (the bowl roof, 23.2 m at the walls to 32.2 m at the crown, measured;
  the glazed SE and NE corners, the white cantilevered roof over the SE corner, rounded white panel volumes along
  Cermak, brick and panel strips, the glazed bridge over Prairie Ave), the Marriott Marquis (an L of dark glass, 141 / 125 m,
  assumed; the 33.9 m ballroom block and 23.6 m east wing, measured), the Hyatt (the 55.9 m north slab and the 108 m south
  tower (assumed), both under flat cantilevered roofs; garage, podium, conference center, measured).
- 8,692 triangles, 13 materials. GLB in previews/mccormick-square/.
- The 2022 DSM has almost no returns on the tall glass towers: their heights are from storey counts, not LiDAR.
- refs/mccormick-place's 1 m LiDAR grid is about 36 m off north-south against OSM; use direct `getSamples` sections.
- Not in the film yet: the coordinator adds the import, the scene.add and the MODEL_SITES entry (see the report). The
  film's city buildings inside `mccormickSquareSite()` need dropping the way FIFTH_THIRD_ARENA's are (cab-ride.js ~1350).
- In the film (hooked in on the Mac) beside McCormick Place. Its agent found the mccormick-place grid offset north-south (confirmed; fixed in mccormick-place v2). In the gallery.

### McCormick Place halls v2 (`assets/mccormick-place.js`)

- **McCormick Place halls v2** (2026-12-05, `assets/mccormick-place.js`, `buildMccormickPlace`): v1 read its LiDAR grid
  against the requested bbox, but exportImage (imageSR 4326, mismatched aspect) had widened the extent north-south, so
  every grid-placed feature was squeezed ~0.75 about z = 72. `refs/mccormick-place/lidar_grid.py` now reads against the
  returned extent (`ij()`); everything re-measured (`measure_v2.py`, `maps_v2.py`) and checked with getSamples. The
  North's 12 masts are now 36.5 m apart (they match the coordinator's points to 1 m), its hall is 144 x 280 m in the masts' frame. The
  South gained its 40 m wide 34.3 m east strip, the West its 43 m plant block and 34.4 m strip, and the Concourse
  roof is one slope (39.1 to 32.2 m), not a gable. From Commons photos (fetched politely): the South's King Dr stone
  fins, base and curved canopy, and the West north block's deep canopy. Undercroft rule, options and exports unchanged.
  17,157 triangles, 13 materials. Stills (tools/model-views.mjs) in `previews/mccormick-place/v2/`, GLB beside them.
- Checked in the film on the Mac (the approach, 85 s). Gallery GLB `mccormick-place-v2.glb`.

### Ogilvie Transportation Center and 500 W Madison (assets/ogilvie-500-west-madison.js), 2026-12-05

- Replaces the OSM boxes on the Clinton-Canal block from Madison St to 10 m short of Lake St (`ogilvie500WestMadisonSite`);
  the Lake St "L"'s stair at Clinton (city-wide.js i = 37740) stays.
- 500 W Madison: 15 m granite podium, an 81 x 37 m slab to 160 m with a 170 m crown, the curved glass cascade over Madison
  St, a central glass bay, an arched entrance, stepped terraces down the north side. Heights from the 2022 LiDAR (glass
  gives sparse returns: the main roof is the 90th percentile; the published 179 m wasn't reached).
- The train shed: the deck at 5.0 m over Washington and Randolph, eight island platforms, sixteen tracks that fan into
  ten over the Lake St viaduct, eight 12 m roof bays at 11.4-12.6 m (west half to 60 m north of Randolph, east half to
  Randolph), the Clinton and Canal walls.
- Not checked against any photograph: the facade's look and colours, the platform count and layout, the throat.
- About 5,000 triangles, 16 materials. Generator scripts and the LiDAR grid in refs/ogilvie-500-west-madison/.
- Hooked into the film on the Mac. Not in any video frame (the line is underground there, and the hero aerial looks north); it shows only in the 360 view, to the south-east, once `tools/web-panos.sh` is re-run. In the gallery.

### Howard/Clark surroundings (`assets/howard-clark-area.js`)

- **Howard/Clark area** (`assets/howard-clark-area.js`, 2026-12-05): the 119 buildings round the Howard/Clark stop for the
  film's ending, from OSM footprints (via the city layer) and 2022 Cook County LiDAR heights per building. Types inferred
  from size, height and frontage: courtyard flats and three-flats (brick, limestone base and coping, sills), gabled
  houses, garages, shopfronts on Howard and Clark/Chicago Ave, the shopping centre's three big boxes, the 51 m tower at
  Chicago Ave in Evanston. 60,961 triangles, 14 materials, windows instanced. Facades assumed (no photos used); no
  building names (Overpass was unreachable from the droplet). `{ film: true }` sets every building on y = 0.
  Site = the building footprints only; howardClarkSite()'s area is excluded. GLB in previews/howard-clark-area/.
- Hooked into the film on the Mac with a skip check for its rings (the agent's hook left the city layer's copies in place). Seen at the ending (333 s). Not in the gallery: unnamed buildings with invented facades (ask Steven).

### Salt Shed v3 (2026-12-05): stage and sign, searched again, unchanged

- Searched again for openly licensed photos of the Fairgrounds stage and the "SALT SHED" sign on the Packaging Building.
  Commons (a 600 m geosearch and a "Salt Shed" text search) and Flickr (CC BY, BY-SA, CC0, PDM) had none. Openverse
  now needs an API key (401).
- Cook County's CookOrtho2025 failed again (HTTP 500, then a timeout), so the stage's position and footprint are still
  unmeasured.
- `assets/salt-shed.js` is unchanged: the stage's place, size and design, and the sign's letters, stay assumed as in v2.
  Counts unchanged.
- Standalone stills: `previews/salt-shed/1-4`. The film stills made with `tools/stills.mjs` on the droplet came out
  blank (t = 228 and 233 black, 231.5 white), so the film frame wasn't checked.
- Next sources: a newer NAIP (2023 or later) or a working CookOrtho2025 for the stage. For the sign, a photo needs
  Steven's OK (news photos go in `private/`).

### Chicago Ave and Halsted St viaducts, standalone for the Development Map (`assets/chicago-halsted-viaducts.js`), 2026-12-07
- Pulled out of cab-ride.js's inline viaducts and rebuilt on its own data. The film is unchanged and keeps its own copy (no hook).
- Heights come from the 2022 LiDAR, with grade 180.5 m NAVD88 as y = 0. The deck is +6.2 at the intersection; the film assumed 8.4.
  Every ramp reaches y = 0. Widths come from LiDAR and OSM (Chicago 27.6 m, Halsted 22-30 m); the film used 16 m.
- Lanes follow CDOT: Halsted has 5 lanes plus raised bike lanes south of Chicago and 6 lanes north. Chicago has 6 lanes with red bus lanes.
- Huron, Superior and Green climb on fill to meet the ramps (LiDAR), so they have short side ramps. Piers keep 3 m off the rail spur.
- The Chicago Ave river bridge is at grade, as in the film. CDOT's new one is a tied arch, which is not modelled.
- 22,580 triangles, 21 materials, 67 instanced lights. GLB, sidecar and stills are in `~/Desktop/model-previews-2026-11-26/chicago-halsted-viaducts/`.

### Chicago/Halsted station, standalone for the Development Map (`assets/chicago-halsted-station.js`), 2026-12-10
- Pulled out of openStation's `stair.mezz` (commit 77f7a35). The film is unchanged and keeps its own copy (no hook).
- The line comes from the film's alignment, read with `refs/chicago-halsted-station/standalone-probe.mjs`.
- Steven, 2026-12-10, called the LiDAR-measured viaduct module "overbuilt and inaccurate" and chose the film's. So `assets/chicago-halsted-viaducts.js` is now the film's inline viaduct, ported (the measured one is in commit 77f7a35). It keeps the old exports, and its `stationOpening` (on by default) leaves out Halsted's east parapet at the mezzanine. The station is back on the film's datum: the mezzanine 8.55 m up, 1.2 m girders, 40 steps over 15 m.
- `train: true` stands a CrossTowner X1 (`assets/crosstowner-train.js`, imported) at the northbound platform. `parapet: false` swaps the platforms' 1.15 m back walls for glass railings.
- Left out: people, the departure boards' text, the area buildings, the portal and trench.
- Station: 24,364 triangles, 37 materials (48,752 and 55 with the train). Viaducts: 14,622 triangles, 34 materials. The GLBs and stills are `standalone-v2-*` in `~/Desktop/model-previews-2026-11-26/chicago-halsted-station/` and `film-*` in `.../chicago-halsted-viaducts/`.

### Cortland Street bridge (`assets/cortland-street-bridge.js`), 2026-12-10
- The 1902 trunnion bascule over the North Branch, drawn lowered, at about -87.66428, 41.91696 (OSM way 705792408). Hooked into the film beside Foundry Park; `cortlandStreetBridgeSite` clears the city layer's box at the north-east corner, which was the tender's house, and the model draws it instead.
- From OSM (37.4 x 18.6 m span), the 2022 LiDAR (deck level with the street; water 6.9 m down; trusses at +-5.9 m, 6.4 m tall at the trunnions, ~1.6 m mid-river) and Commons photos (curved racks, lattice, portals). The tender's house's walls, roof and windows, the piers and floor system are assumed.
- In the film the piers go down to the river at -2.44 (`waterY`); the GLB uses the measured -6.9.
- 4,064 triangles, 8 materials. Stills, GLB and sidecar in `~/Desktop/model-previews-2026-11-26/cortland-street-bridge/`. Sources: `refs/cortland-street-bridge/SOURCES.md`.

### Clybourn station house, the UP-NW embankment and the viaducts (`assets/clybourn-station-house.js`), 2026-12-10
- Steven: "make a new station house at clybourn" and "both of the railroad viaducts ... so I can see both of the embankments". A design (no renderings): brick-and-glass lobby on Ashland's side of the fill (its street face follows Ashland's west sidewalk), a brick elevator tower bridging to the east platform, a stair inside the glass, an entrance canopy, a plaza with a bike shelter, trees, benches and lights; CrossTowner "Clybourn" signs. A glass elevator on the west platform down to the film's tunnel (CLY.bridge); a lit portal and a stair/elevator tower up to the UP-NW.
- The UP-NW now leaves the film's line at `UPNW_END = CLY.d - 240` (was CLY.d + 320 on an assumed curve): the module draws it on OSM's line (two main tracks, 4.6 m apart) on its own fill out past Webster, bed from the 2022 LiDAR (station 183.73 m = the film's 5.0), with two low platforms and green-roofed glass shelters where OSM has today's.
- Viaducts at every street under either embankment (the film's GAPS on the UP-N; Cortland/Ashland, Armitage, Webster on the UP-NW): painted fascia girders with stiffeners and railings, stringers, bridge seats, bents of columns at the curbs (and Ashland's median). Options: `viaducts`, `upnw`, `house`, `platforms`, `signs`.
- `clybournStationHouseSite` clears the city layer's shelter boxes (OSM building=roof, e.g. city-wide i 34966) and anything on the UP-NW's fill. The city layer's flat UP-NW rails still lie under the new fill and show under its bridges.
- 75,174 triangles, 24 materials. Data: `assets/clybourn-station-house/data.js` (refs/clybourn-station-house/make-data.py). Stills, GLB and sidecar in `~/Desktop/model-previews-2026-11-26/clybourn-station-house/`. Sources: `refs/clybourn-station-house/SOURCES.md`.

### Division/Orleans Brown Line station and tower (`assets/division-orleans.js`), 2026-12-10
- Steven: "a brown line station at division/orleans, with a high-rise apartment building in place of the existing chicago public library (but with a branch on the ground floor)". Not a proposal anyone has made: the whole design is ours and assumed; only the site is measured.
- The el on OSM's line (ways 1217577704, 1217577711) from the curve off Franklin (41.9030) to 41.9060, top of rail 5.6 m (2022 LiDAR, deck 7 m wide), bents every 15 m (assumed) with the two by Division at its curbs. Two 126 m side platforms north of Division (8 cars), CTA's 2006-09 look: canopies, windbreaks, mesh guardrails, "Division" signs, a few riders.
- The tower on the library's whole lot (parcel 17-04-220-050, which takes in the shed, OSM 210680616): a 4-story terracotta podium (6.7 m first floor = platform level) and 26 floors of apartments, 104 m to the crown. All three doors face Division (the lot has no other street frontage): the CTA station house with its coffee shop at the west end by the el, the tenants' lobby, then the library (double-height glass).
- To the platforms, all in the paid area, step-free: northbound by a stair and elevator inside the podium to its second floor and a 4 m bridge to the east platform; southbound by a glass passage at street level under the deck to a stair and elevator on the far side. The Red Line subway runs under Division's centre line, 12-14 m south of the lot line.
- In the film only in the hero 360 view (shot 2, t = 231.65, the east face); `divisionOrleansSite` clears the library and the shed from the city layer, and the trees on the lot and along the el. The 360 web tiles have not been re-rendered.
- 129,610 triangles (50,968 of them the six riders), 50 materials. Stills, GLB and sidecar in `~/Desktop/model-previews-2026-11-26/division-orleans/`. Sources: `refs/division-orleans/SOURCES.md`.
- v2 (2026-12-10, Steven's review): all four platform ends closed (2.4 m mesh barrier with a locked staff gate and a "No trespassing" plate, a finished end fascia); the west platform's elevator and a U stair moved to its south end at Division, reached by the passage now along the lot's south edge (z -13.4 to -17.4); the east bridge, and the podium's stair and elevator up to it, at the south end too, with the fare line turned north-south so the paid side is the house's west strip.
- v2 also: a residents' roof deck on the podium (pavers, glass rail set back 1.5 m, two pergolas, chaises, dining tables, planters with small trees, two smaller planted beds); the header's camera note fixed (the hero 360 camera is 380 m up near Division/Elston, 1.3 km due west). 134,962 triangles, 55 materials; stills `v2-*.jpg` and `division-orleans-v2.glb` in the Desktop folder.
- v3 (2026-12-10, "extend the brown line tracks"): the el now runs 1.96 km on OSM's two tracks, from just south of the Chicago station (41.8950) round the S-curve at Chicago Ave and north through Sedgwick (west along 41.9104) to Hudson Ave, at the 2022 LiDAR's height every 10 m (`refs/division-orleans/along-v3.csv`; top of rail 6.4 m at Chicago, 5.4-5.9 between, 5.8 at Sedgwick). Bents move to the curbs of the 17 streets it crosses, with deeper girders over each. Chicago and Sedgwick are drawn simply: side platforms, canopies, name signs, Chicago's glass house and Sedgwick's brick one.
- v3 options: `elSouth` / `elNorth` (default true; off gives v2's Division stretch, for the Development Map), and `divisionOrleansSite(origin, { elSouth, elNorth })` clears the whole right of way. Girders, rails and platforms are extruded along a simplified centre line, and the ties beyond Division are one across both tracks every 1.2 m. That leaves 134,576 triangles and 58 materials (108,654 and 55 with the extension off). Stills `v3-*.jpg` and `division-orleans-v3.glb` are in the Desktop folder.

### The buildings round Division/Orleans and the Jewel-Osco (`assets/division-orleans-area.js`), 2026-12-10

- Steven: "refine the nearby buildings, add a jewel-osco shopping center". 244 OSM footprints within about 300 m of Division St at the el, heights from the 2022 LiDAR (DSM/DTM rasters, `refs/division-orleans-area/make-footprints.py`), roof colours from NAIP 2019; tall parts over podiums (The Venetian, The Neapolitan) from the LiDAR's tall pixels. Leaves clear the library's lot and the CTA right of way (17-04-500-*); checked against `divisionOrleansSite`, no vertex inside.
- The LiDAR holds nothing over about 68 m here: Onni's towers (PD 136) are holes in it. Their plates are the holes, their heights PD 136's: phase 1 at Division/Wells 341'-8", phase 2 at Wells/Hill 430', phase 3 by the el at Hill 447'-2" (option `phase3`, default on: in 2022 a hole its size stood on its podium; not verified as topped out). The CTA's 30 x 100 ft easement at Atrium Village's north-west corner is drawn as the parking lot it is.
- The Jewel-Osco (424 W Division): 7.9 m store with an 11 m cream spine over the entrance (from the LiDAR), vestibule, glass front, "Jewel-Osco" sign; 400 W Division (Wells Fargo, Pearle Vision); the lot with stalls, 438 cars (seeded), poles and corrals. Option `parking` (default on; off for the Development Map).
- Film: `scene.add(buildDivisionOrleansArea({ THREE, origin: city.origin, film: true }))`, its rings in the city-clearing list (`DIV_AREA`) and `MODEL_SITES`. 68,143 triangles, 17 materials (54,006 and 10 without parking). Stills, two orbit frames and `division-orleans-area.glb` + `.json` in `~/Desktop/model-previews-2026-11-26/division-orleans-area/`. Sources: `refs/division-orleans-area/SOURCES.md`.

- **Millennium Park (Development Map, 2026-12-13, droplet).** `assets/millennium-park.js`, generated by
  `refs/millennium-park/generate.py` from `module.template.js` (edit the template). The ground is the 2022 LiDAR bare
  earth on a 2.5 m grid (y = 0 is 181.5 m NAVD88; the park runs y -3.6 to +14.3), classed per cell from OSM (lawn,
  garden, rink, water, paving, sidewalk). Pritzker bandshell (18 seeded ribbons, crest y 30.9 measured), trellis,
  seating, BP Bridge (LiDAR deck) to its east landing at x 251, Nichols Bridgeway to the Modern Wing's wall (z 218),
  Exelons, Harris entry, peristyle, rink, Lurie hedge, 631 OSM trees with LiDAR heights. Cloud Gate and Crown Fountain
  are simplified massings of copyrighted works behind `cloudGate` / `crownFountain`. 113,748 triangles, 21 materials.
  Not done on the droplet: scene-lint (timed out at 300 s building the scene), photos (Commons gave 1 file), Chrome
  stills (software-rendered instead). The BP Bridge's east half overlaps the maggie-daley-park model's area.

### Maggie Daley Park (Development Map, standalone), 2026-12-13

Moved 2026-12-14 to `model-library/maggie-daley-park/` (module, data, scripts, GLB, stills, notes and sources); `assets/maggie-daley-park.js` was a symlink to it until 2026-12-15 (now load `model-library/maggie-daley-park/maggie-daley-park.js`).

- `assets/maggie-daley-park.js`: `buildMaggieDaleyPark`, `MAGGIE_DALEY_PARK_CENTRE`, `MAGGIE_DALEY_PARK_BBOX`,
  `maggieDaleyParkSite`, `maggieDaleyParkBuildingFootprints` (29 OSM footprints). Option `trees` (default true).
- Ground: the 2022 LiDAR DTM every 6 m, clipped to OSM's park outline (way 224231352), with one 1024 px canvas
  texture painting paths, the skating ribbon, beds, meadows, playgrounds and the tennis courts. y = 0 is street grade,
  185.95 m NAVD88. A curb wall drops the edge to 1 m below grade.
- Climbing wall and play towers come from DSM-DTM clusters (2 m grid) and are drawn plainly as equipment.
- 1,240 OSM trees, LiDAR heights, InstancedMesh. About 41,000 triangles, 12 materials.
- The data block is generated by model-library/maggie-daley-park/scripts/prep.py; don't edit it by hand.
- The GLB was exported in Node (no Chrome for the export script), so it has no ground texture; stills are software-rendered.
- The BP Bridge is left to the Millennium Park model.

### randolph-east (2026-12-13, models droplet; Development Map, standalone)

- `assets/randolph-east.js`: the north side of Randolph from One Pru to Harbor Point, one building deep. Nine buildings: One and Two Pru, Aon, BCBS, 340 on the Park, the Buckingham, Outer Drive East, North Harbor Tower and Harbor Point, with their podiums. 26 OSM rings.
- Exports `buildRandolphEast`, `RANDOLPH_EAST_CENTRE`, `RANDOLPH_EAST_BBOX`, `randolphEastSite`, `randolphEastBuildingFootprints` (26 rings).
- y = 0 is 181.0 m NAVD88, the lower-level grade. Upper Randolph is a deck 9-12 m higher, and the buildings rise from y = 0.
- Heights come from a 4 m LiDAR grid, using each roof's mode. Measured: Aon 344.4 (screen 351), One Pru 179.8, BCBS 224.4/236.6, 340 on the Park 212.8, Buckingham 128.2, ODE 110.5/99.5, NHT 166.1.
- Assumed: Two Pru's crown (pyramid to 282, spire to 303 m), Harbor Point 169.5 m and One Pru's mast 278 m. The LiDAR got too few returns on these.
- 2,485 triangles, 16 materials, 109 instanced Aon piers, ten 512 px facade textures. The GLB was exported in Node with flat colours in place of the textures.
- Lint: two FLICKER pairs, both between the film city layer's "MeshBasic #ffffff textured" facades at y = 2. Neither is this model's.
- Photos show BCBS in gray-blue glass, not black. Two Pru's chevron gables are not drawn.
- 2026-12-13 streak fix: split masses are now inset before they're clipped. Clipping first let the inset open a 0.25 m see-through slot down One Pru's south face (to 164.8 m) and a 0.28 m one behind Outer Drive East's slab. Now 2,499 triangles. The GLB is `previews/randolph-east/randolph-east-streakfix.glb`; the probe is `refs/randolph-east/probe-bcbs.mjs`.

### Michigan Avenue streetwall, run 1 of 3: Randolph to Monroe, west side (2026-12-13, models droplet; Dev Map, standalone)
- `assets/michigan-avenue.js`: 12 buildings, from the Cultural Center (domes as glass skylight hips) to the Monroe
  Building, on OSM footprints, every height from the 2022 LiDAR (3 m grid inside each footprint). 30,112 triangles,
  2,101 instances, 17 materials. Exports buildMichiganAvenue({ THREE, origin, segments }), MICHIGAN_AVENUE_CENTRE,
  MICHIGAN_AVENUE_BBOX, MICHIGAN_AVENUE_SEGMENTS, michiganAvenueSite, michiganAvenueBuildingFootprints.
- A data-driven kit for runs 2 and 3: append entries to BUILDINGS (ring, parts with tops, style). Party walls,
  cornice corners and stacked tiers are worked out from the parts, so neighbours share OSM edges without z-fighting.
- No Chrome on the droplet: the stills come from a Node software rasteriser (refs/michigan-avenue/render.mjs) and the
  GLB from GLTFExporter in Node. scene-lint couldn't run here; lint it on the Mac.
- Assumed: storeys, bays, materials (no photos for 6 N, 20 N, 30 N, Ascher); gable roofs of University Club and Monroe.

### Michigan Avenue streetwall, run 2 of 3: Monroe to Congress, west side, and the Art Institute (2026-12-13, droplet)
- Segment `monroe-congress`: 15 entries (112 S to the Auditorium and its Congress tower, the Straus Building, and the Art
  Institute's Allerton Building, Gunsaulus Hall over the tracks, east wings, Modern Wing with its flying carpet, and the
  Columbus Drive building). Heights from the 2022 LiDAR. The module is now 27 buildings, 99,438 triangles, 18 materials.
- Kit additions: `style.front: "west"` (the museum faces west), extras `pin` (the Straus beehive) and `carpet`.
  The site ring now steps across Michigan between Monroe and Jackson.
- OSM has no Straus Building (310 S Michigan): ring and parts assumed from the LiDAR. 104 S (Monroe Building) is run 1's.
- GLB: previews/michigan-avenue/michigan-avenue-run2.glb/.json. scene-lint timed out here (280 s): lint it on the Mac.

### Michigan Avenue streetwall, run 3 of 3: Congress to Roosevelt, west side (2026-12-13, droplet)
- Segment `congress-roosevelt`: 20 entries, Congress Plaza Hotel to the Columbian, incl. the Hilton (light-court comb
  from a 4 m LiDAR map), the Blackstone (copper mansard), and the Standard Oil Building (no OSM way; outline from LiDAR).
  Module: 47 buildings, 163,585 triangles, 12,215 instances, 19 materials. Site ring steps out ~8 m south of Congress.
- The LiDAR has no returns on the glass towers: Essex on the Park, 1000M, the Columbian (OSM height tags), 1130 S (CTBUH).
- scene-lint ran here (384 s): 54 issues, mostly FLICKER between neighbours' boxes at y 5-8 m in all three runs. Cause:
  OSM rings overlap their neighbours by 1-1.5 m, so facades run into each other. Kit fix to make: trim each facade run
  where the wall line lies inside another building's ring (exact end, not per metre). Not fixed or re-linted (time).
- GLB: previews/michigan-avenue/michigan-avenue-run3.glb/.json; stills run3-01..05.

- Michigan Avenue kit fixes (2026-12-13, droplet): two flicker passes on the whole module. The Mac lint of all three stretches went from about 210 m² of the model's own flicker to 18 spots totalling 16.5 m², each under 0.5 m², at party lines. The map loads it as three entries, one per segment.

### Michigan Avenue flicker pass 2 (2026-12-13, droplet)
- Kit rules in buildPart: one owner per wall stretch (where a wall lies inside a taller part's ring, or an as-tall
  earlier one, it's cut exactly at that ring and its ends count as party ends); corner blocks reach 0.5 m into the
  building (their inner faces met band/spandrel back planes within 5 mm); no bands on runs whose end piers meet;
  mullions start 15 cm above the ground storey. 153,305 triangles, 19 materials. GLB michigan-avenue-flicker-pass2.
- refs/michigan-avenue/pair-detail.mjs prints the boxes behind each pair from flicker-diag.mjs.

**2026-12-13 — The 1901 Project: lighter ground, landscaping, a bake script (droplet, Dev Map).** Steven's decisions of 2026-12-13.
- Paving is now light concrete (#dedad2 for plazas, #e6e3dc for sidewalks, joints lighter), and only on the walks and plazas. The rest of the old lots is left undrawn. The Music Hall's roof is now a light membrane (#c4c2bd), and its terrace has pale pavers (#e2ded5), planters along the guard and seven multi-stem trees.
- Landscaping, ASSUMED where the plans show none: lawns with mowing stripes, beds, shade-tree clusters in the West Park and the park between the garage and the Music Hall, street trees in grates every 9 m on all four streets, and a tree row down the Monroe St corridor. Three crown looks (at most 72 triangles each), instanced and seeded. `trees: false` leaves them out.
- New exports: `PROJECT_1901_BBOX` and `project1901BuildingFootprints(origin)`. Size: 19,303 triangles and 39 materials (it was 2,483 and 35).
- Fixed flicker: the atrium's walls in the arena's and the office's planes, the stair's steps and beds, and the east block's end in the hall's plane.
- Linting this model with `--query devmap-models=project-1901` also loads the film's own copy (cab-ride.js:1528), so every part shows up as a FLICKER pair with itself. Only pairs of two different objects are real (`refs/project-1901/lint-filter.mjs`).
- The Blender bake (`refs/project-1901/bake.py`) could not run on the droplet: this session's permissions refused `blender`. Run it on the Mac: `blender -b -P refs/project-1901/bake.py -- previews/project-1901/project-1901-bake-input.glb assets/project-1901/project-1901-baked.glb`, then `node refs/project-1901/views.mjs previews/project-1901 assets/project-1901/project-1901-baked.glb --nolights <views>` for the baked stills (with CHROME set to the Mac's Chrome). The script has not been tested.
- Later on 2026-12-13 the bake ran on the Mac: `project-1901-baked.glb` is what the Development Map loads.

### JW Marriott Chicago, 208 S LaSalle (2026-12-13, droplet, Dev Map; standalone, not in the film)

- `assets/jw-marriott.js`: `buildJwMarriott`, `JW_MARRIOTT_CENTRE`, `JW_MARRIOTT_BBOX`, `jwMarriottSite`,
  `jwMarriottBuildingFootprints` (camelCase: a hyphen isn't legal in a JS name). The former Continental and Commercial
  National Bank (Burnham / Graham, Burnham, 1914), the whole half block LaSalle-Adams-Wells-Quincy, 97.2 x 49.5 m (OSM).
- LiDAR 2022: main roof 84.0 m, end blocks 90.0 m, equipment 93.2 m, cornice about 80 m, light court 47.5 x 15 m over
  the banking hall's roof at about 25 m. Grade 180.87 m NAVD88. Grid turned 1.1 degrees clockwise.
- Detailed on LaSalle and Adams (giant colonnade in a loggia, pavilions, piers and mullions, attic colonnade, 1.2 m
  cornice); Wells and Quincy plainer (no photos; LiDAR shows no deep cornice). Adams hotel canopy from OSM + LiDAR.
- 3,640 triangles (177 instances), 14 materials, 7 canvas textures. Lint: no jw-marriott issues (2 runs).
- Sources and every assumption: refs/jw-marriott/SOURCES.md and the module header.

### Auburn Park station (Development Map, standalone), 2026-12-13

- **Auburn Park station (Metra Rock Island, 79th St and Lowe Ave), 2026-12-13, for the Development Map.** `assets/auburn-park.js`
  (`buildAuburnPark`, `AUBURN_PARK_CENTRE` [-87.63929, 41.75080], `AUBURN_PARK_BBOX`, `auburnParkSite`, `auburnParkBuildingFootprints`;
  options `trains` false, `beltRailway` true, `plaza` true). 480 ft island platform spanning 79th St, yellow wave canopy,
  two shelters, headhouse with two elevators, street entrance, vendor building, plaza, green wall; the Rock Island 250 m
  past each end with the 80th, 79th and 78th St bridges as they stand, and the BRC/NS fill it crosses over 79th St.
  Track positions OSM, heights 2022 LiDAR (bed 9.1-10.8 m; one 142 m span over 79th and the BRC/NS fill); station from
  published descriptions and Metra's rendering; platform position along the line, widths and plaza layout ASSUMED.
  Not drawn: the north entrance, the 2027 78th St bridge replacement, the parking lot and kiss-n-ride. 45,754 triangles,
  21 materials. Lint clean (run 2). The slug's export names are camelCase (`auburnParkSite`), since `auburn-parkSite`
  isn't a JS identifier. Refs: refs/auburn-park/SOURCES.md; stills and GLB in previews/auburn-park/.

## O'Hare (Development Map, models droplet, 2026-12-13)

- Six modules: Terminals 1, 2, 3 and 5, O'Hare 21 (the Global Terminal and Concourses D and E) and the Hilton. Run cost $25.96 in all.
- On the map, `phase: "today"` shows Terminal 2 as it stands and leaves the Global Terminal out; `"built"` on both swaps them.
- Fixed on the Mac: Terminals 1, 3 and 5 put y = 0 at the departures curb, so each builder now sets `group.position.y = -APRON` to put the apron on the map's ground; Terminal 1's jet-bridge legs were moved back 0.1 m to stop flicker. All six lint clean on the Mac.

### O'Hare Terminal 1 (`ohare-terminal-1`, Dev Map, droplet, 2026-12-13)

- `assets/ohare-terminal-1.js`: Jahn's headhouse (one glass barrel vault, 44.6 m span, curb canopy), Concourse B (vault, stinger, B22 walkway) and Concourse C (vault, half-dome ends), with 50 retracted jet bridges (`jetBridges`, default true). 35,129 triangles, 7 materials.
- Footprints from OSM (B way 163500101, C rel 13749364, T1 rel 20666733, connector way 163500130). Heights from 16 LiDAR sections; y = 0 is the departures curb, 202.9 m NAVD88; the apron is y = -4.15.
- Boundary: T1 ends at Terminal 2's north-west wall (way 163500141); the T1-T2 connector is drawn here, stopped 0.3 m short of that wall.
- C's vault crest (y 10.3) rests on one section; four others read 2.6 m lower (likely returns through the glass). The 2018 DEM is bare earth, so it couldn't check this.
- No Chrome on the droplet: the stills come from a Node rasteriser (`refs/ohare-terminal-1/render.mjs`), the GLB from GLTFExporter in Node, without its two canvas textures. scene-lint couldn't run (no Chrome) and needs a run on the Mac.
- Not drawn: B23/B24 bridges (no structure reaching them in OSM), OSM's 100-200 m "jet_bridge" ways west of C's south end, and the B-C tunnel (nothing above ground).

### O'Hare Terminal 2 (today), `assets/ohare-terminal-2.js` (2026-12-13, droplet, Dev Map)

- Headhouse, E/F link and junction, Concourses E and F from OSM ways 163500141/105/104/106; 36 retracted jet bridges at
  the OSM gate nodes (F24/F25 are apron-boarded, no bridge). Nothing of T2 is demolished yet; all drawn.
- `phase: "today"` (default) or `"built"` (nothing: the Global Terminal replaces it); footprints honour it.
  `jetBridges: true` by default. No surface parking exists.
- Heights all from the 2022 LiDAR: headhouse 12.3 m with a 17.0 m central monitor, canopy 11.1 m, concourses 8.1 m,
  junction block 12.3 m, Concourse E spine 10.1 m. y = 0 is the apron, 199.0 m NAVD88 (landside curb at y -1.2).
- 16,996 triangles, 7 materials, 1,179 instances. Lint clean (0 issues) on the droplet.
- T1's module owns the curved T1-T2 connector (way 163500130); control towers and the upper roadway are not drawn.
- Facade bands, mullion spacing, skylights and rooftop-unit placement are assumed (photos for character only).

### O'Hare Terminal 3 (`ohare-terminal-3`, Dev Map, droplet, 2026-12-13)

- `assets/ohare-terminal-3.js` is generated: edit `refs/ohare-terminal-3/template.js`, then re-run `gen_module.py` (it fills the OSM rings, gates and bbox).
- Covers the headhouse, the Rotunda (#6), Central ATAC, Hall of Flags, the H/K Link and hall, and Concourses G, H, K, L and the L stinger. It stops at the Rotunda's west side, where T2 (Building #4) begins.
- y = 0 is the departures curb (upper roadway deck), 202.9 m NAVD88, so the apron is at y -3.7 and the lower roadway at -5.1. On the map, place the model at 202.9 m, or lift it by 3.7 m over the apron.
- Heights come from the 2022 DSM (median) minus the DTM. Concourse roofs y 4.7-5.2 with glazed barrel-vault spines to about 8.5; headhouse 8.5 with a ridge to 13.1; H/K hall apex 16.6.
- 81 jet bridges, one per OSM gate node, as two InstancedMeshes placed on the nearest wall of 8 m or longer and swung back 55 degrees. `jetBridges: false` drops them, and drops the 73 small gate buildings from the footprints.
- Walls stand 0.15 m inside each roof edge so that parts sharing OSM edges don't flicker.
- Not verified: a strip of headhouse near Concourse L that reads as ground in the 2022 DSM is drawn roofed. There were no close exterior photos of the headhouse or the stinger, so their finishes are assumed.
- Counts: 14,985 triangles, 9 materials, 230 instances.

### O'Hare 21: Concourses D and E and the Global Terminal (`assets/ohare-global-terminal.js`, Dev Map, standalone)

- Concourse D (SOM's Satellite Concourse 1, under construction): OSM way 1539553297's outline, a 46 m silver vault
  with crown skylights, the head with a dimpled oculus, the link to Concourse C (1 m short of it), and 19 jet bridges.
- Concourse E (Satellite Concourse 2, ground broken 2026-11-17): phase 1 only, a 308 m lozenge on OSM way 1459944636,
  with its Halo oculus and 14 jet bridges. Its plan size and position are assumed.
- Global Terminal (Studio ORD): a Y on Terminal 2's site with a pleated, half-glazed roof rising to 42 m at a
  six-point star oculus, tree columns and a wood soffit under the curb canopy, and 16 jet bridges. `phase: "built"` only.
- `phase` "today" (default) or "built"; the footprints honour it; `ohareGlobalTerminalHeadhouseFootprint()` is for
  ohare-terminal-2. y = 0 is 197.7 m NAVD88 (the landside curb at T2).
- 53,406 triangles, 10 materials built (22,072 and 8 today). Tunnel underground throughout (only its oculi drawn).

### O'Hare Terminal 5 (`assets/ohare-terminal-5.js`, Dev Map, standalone) — 2026-12-13, droplet

- Concourse M as it stands today: the headhouse, its departures hall, the NW leg, the original south concourse and the 2022 East Concourse extension (the L's bar and north pier), all inside OSM relation 20178000. It does not include the T5 garage, ATS, roadways, the curb canopy, the towers, the Hyatt Place or aircraft.
- y = 0 is the departures curb deck, 202.72 m NAVD88; apron at y -4.53 (198.19 m). Walls run down to y -10.9 for the sunken landside road.
- Heights come from the 2022 LiDAR: side roofs 8.5-8.7 m, glazed-vault spines 13.3 m, headhouse 13.5 m, hall 13.5-22 m along its length, expansion 10-15.7 m (above the apron). The pier's north end was still under construction in the 2022 DSM, so it's drawn from the outline and the 2024 aerials.
- 25 retracted jet bridges (InstancedMesh, one per OSM gate position, MARS pairs merged; `jetBridges` option, default true), 63 rooftop units (`rooftopUnits`), 146 hall mullion fins.
- 7,698 triangles, 10 materials; lint: no issues. GLB and sidecar are in previews/ohare-terminal-5/.
- Exports: buildOhareTerminal5, OHARE_TERMINAL_5_CENTRE, OHARE_TERMINAL_5_BBOX, ohareTerminal5Site, ohareTerminal5BuildingFootprints(origin, { jetBridges }).
- Open: the expansion's white swept roof is simplified to a two-pitch white roof. No CDA renderings were available to check it.

### Hilton Chicago O'Hare Airport (`ohare-hilton`, Dev Map, droplet, 2026-12-13)

- `assets/ohare-hilton.js`: the 10-storey crescent hotel in the terminal core, built along its own curved centreline from
  OSM way 163500121 (223 m long, 17.6-19 m deep). 3,516 triangles, 9 materials, one 256 px canvas.
- y = 0 is the grade round the hotel, 197.6 m NAVD88. The roof is at 31.5 m (2022 DSM median 229.1 m), measured; the
  penthouse position comes from the DSM; the storeys, canopy sizes and grid are assumed from Commons photos.
- Drawn: the dark grid curtain wall, the lobby set back behind cream columns, the entrance canopy facing the terminals,
  the low garage-side canopy, stair towers, the parapet, the penthouse with red HILTON letters, rooftop units and masts.
- Not drawn: the parking garage, the ATS, the CTA station below, the roadways, the forecourt lot, people and cars.
- Options: `canopies`, `rooftop`. Lint: 0 issues. The stills come from a Node software renderer (no Chrome needed).

## Distant models (2026-12-22)

`DISTANT` in `assets/cab-ride.js` is one table of library models seen from afar: slug, builder, site, the city boxes it
replaces, options. The 30 in it each changed at least 18 pixels of a 480 x 270 frame somewhere in the film (checked every 3 s),
except the Heritage and the Bulls training center, added without that check. Left out: `chicago-theatre` (it ignores `origin`
and landed on the tracks at 31st St) and `griffin-msi` (the film has its own, `assets/msi.js`). The rendered videos and the
360 views predate this; render them again to show it.

## Faster renders and stills (2026-12-22)

Measured on the M1 at 720p: 11,209 meshes and 3,393 materials, 6,000-50,000 draw calls and 47-118 million triangles a frame (8
blur passes), about 220-270 ms a frame. JavaScript (three.js's work per object) and the GPU (mostly triangles) run side by side,
and both are near the limit, so cutting only one hardly helps. The frame size matters little. The time grows with the number of
blur passes.

A trial on the whole scene, outside the repo (2026-12-22; not in the film):

| Change | Frame time |
|---|---|
| Skip anything under 1 pixel (40% fewer draws) | about 5% less |
| Also cut the big city meshes and the trees into 800 m blocks, so those out of view are skipped, and merge static meshes by material | about 25% less (10-30% by place), pictures the same to the eye |
| 2 blur passes instead of 8 | about 60% less |

- Since 2026-12-22 the motion blur is made from 3 pictures a frame, or more where the train is fastest, each spread along the
  motion (`assets/motion-blur.js`), not 8 or more averaged: 1.2 min against 2.3 for the frames of 70-80 s at 720p on the M1.
  Steven couldn't tell which looked better in motion. Known flaw: at 8x beside 31st St's trees, poles and tree edges step
  when a frame is enlarged. `--blur old` (stills: `PARAMS=blur=old`) goes back; `--hq` and the river shot still average.
- Since 2026-12-22 (Steven: "it looks good") the ground, ballast, grass, streets, abutments and open-air platforms carry a fine
  texture laid on the world in metres, and the trees from 47th to 27th and in the opening are leafy (`assets/surfaces.js`); a
  strip of grass runs under the trees from 47th to 27th (assumed, after the aerials). It costs about 15% of the speed in both
  places. `--no-look` (stills: `PARAMS=nolook`) goes back. The library models' own trees and the 360 views aren't changed; the
  GLB export (`sceneGlb()`) hasn't been tried with it.
- Since 2026-12-22 (Steven: "it looks good") the sun casts shadows round whichever camera is in use (`LIGHT` in
  `assets/cab-ride.js`): the ground is lit so they fall on it, the map is drawn once a frame, and its box grows with the
  camera's height (240 m across in the cab, up to 2 km). The sun is stronger, the haze a third thinner, the sky deeper. Frames
  take 20-35% longer. The city layer's buildings cast shadows but take none (they're unlit). `--no-light`
  (stills: `PARAMS=nolight`) goes back. Before remaking a 360 view, check it: the box sits ahead of the camera, so what's
  behind may have no shadows.
- Since 2026-12-22 (Steven: "water yes") the river and the lake have moving ripples, mirror the sky's colours (not the clouds or
  what stands on the banks) and take shadows (`water` in `assets/surfaces.js`), at no measurable cost. The colour (0x477085 in
  `assets/cab-ride.js`) is a choice, not matched to a photo. `--no-water` (stills: `PARAMS=nowater`) goes back.
- Since 2026-12-22 (Steven approved these two) the riders who get off walk, at every stop since 2026-12-23 (`strollers` in The riders are the finer kind of `model-library/_lib/people.js` (`fine: true`: sloping shoulders, trousers with hems, fingers, lips, folds in cloth, soft shadows underfoot); other models keep the plain kind. On stairs their stride follows the slope, so feet land on the steps.
  `assets/cab-ride.js`; `walking` in `model-library/_lib/people.js`: one mesh, eight poses as morph targets), at normal speed on
  screen whatever the film's speed, and the aerial moves start and stop gently (`drift`). `--no-motion` (stills:
  `PARAMS=nomotion`) goes back. Steven rejected a cab that tips forward as it brakes: don't add it again.
- Since 2026-12-23 (Steven) nobody getting off is shown beyond the stair's foot, the exit signs over the stairs are a fifth smaller and
  hang higher (over riders' heads) at every station, and the card over Chicago/Halsted is about that stop (homes and jobs; not the casino, whose workers travel to it: Steven, 2026-12-24;
  within 45 minutes with and without the stop: `analysis/r5r_casino_access.R`) instead of O'Hare's jobs.
- `direct-render.mjs`: until 2026-12-22 a clip whose file ended just past 8 MB could come out unreadable ("moov atom not
  found"): its pieces were sent all at once and could land out of order. They now go one after another.
- `direct-render.mjs --draft`: 2 motion-blur samples instead of 8 or more; 2.8 to 3.8 times as fast a frame at t = 44-47.
- `direct-render.mjs --workers N` / `--parts N`: the film in parts, joined without re-encoding. Checked at 44-48 s: same frame
  count and sound as one render. Two workers on the 16 GB Mac were slower than one; not yet timed on a server.
- `stills.mjs --serve`: keeps the film loaded between calls, and reloads when a file it uses changes.

## The to-do round of 2026-12-23

Steven: "work on all of thoes except for platform heights and ensure the latest model revisions are in tehre."

- **Chicago/Halsted: the island platform.** One island 7.5 m wide in place of two side platforms. The tracks spread from 2.15 to
  5.45 m each side of the line between the tunnel ramp's end and the platform (`CH_SPREAD`, `spread(d)`) and close within 130 m
  north of it; doors open on the right, and next13 says so. One stair and one glazed elevator stand in the middle, up to the
  mezzanine; its columns moved outside the tracks (7.97 m out), the art wall west of the elevator, the planters to the
  edges. All assumed. The standalone model in `model-library/chicago-halsted-station/` has the same design; the gallery's stills
  and GLB don't yet.
- **Flicker.** Fixed: McCormick Place's ceiling panels, the rail fixings, the viaduct's soffits, the stairs' stringers and treads,
  Union Station's headhouse cornice, Clybourn's elevator tower, 8 buildings listed twice in the city file (`TWICE`), and the parts of towers in the
  city layer that share a wall (224 pairs, Trump Tower's among them): `extrude` now draws such a wall once (`WALLS`). The checker
  confirms by looking straight at the overlap, from inside a building if need be, so walls between touching buildings and undersides
  still count: look at a still before fixing one.
- **Models.** The film reads `model-library/` as it stands, so models it uses are at their latest. Added: the Griffin MSI with its south
  entrance (in place of `assets/msi.js`, now unused), the south portal, and 24 more in `DISTANT`. Left out because they'd be specks from the
  line: 111-s-halsted, thompson-center, chicago-temple, inspire-west-town, westhaven-park-iid, northwest-tower-erie, casa-nayarit,
  chicago-theatre, 1628-w-division, state-lake-station, fulton-651-665-w, city-hall, 227-w-chicago, cook-county-hospital,
  lake-shore-drive-bridge, 105-n-halsted, larrabee-955, randolph-lake-east, dusable-park. Not tried: north-branch-lincoln-yards (its water
  would clash with the film's), lake-park-4160.
- **Foundry Park v2** (`model-library/foundry-park/`, 2026-12-23): redrawn to the designers' December 2026 renderings, with modeled
  piers, bands, arches, balconies, roofs and streets in place of painted walls. The hotel is limestone now, F.2 (the tower beside the
  line at 246 s) a black frame over a white podium; C.3 and E.4 had been drawn the wrong way round. Same site outline and hook;
  143,300 triangles, 27 materials.
- **Halsted Pointe v2** (`model-library/halsted-pointe/`, 2026-12-23): rebuilt to the City's November 2026 renderings and elevations. The two
  wavy towers now run in glass and balconies down to V columns (they had five floors of brick), the garages have bronze fins, B1 and C1 a
  modeled dark frame, and the beach, Pointe Park, riverwalk, courts and roof decks are laid out from the landscape plan. Same site
  outline, heights and hook; 124,455 triangles, 43 materials. At 219 s the brick warehouse across the river hides most of the grounds.
- **Solstice on the Park v2** (`model-library/solstice-on-the-park/`, 2026-12-23): rebuilt from photographs. The bays' glass now slopes back
  to balconies (it leaned out over the street), in 11 rows (three of three storeys, eight of two) with the stagger the right way round;
  the ends are cream and tan panels in a warm grey grid, cut back at the corner bays (the west one off Steven's 2020 photo). New roof, garage deck, drive and planting off the aerial.
  Same site outline, heights and hook; 37,093 triangles, 30 materials. In the film the trees by the tracks hide its street level.
- **Casino lots** (`assets/casino-lot.js`, 2026-12-23): the bare ground either side of the tracks between Halsted St and Jefferson St is now the
  casino's two interim lots, traced from "Phase 1: Employee Parking Lot - South" and "- North" (the visitors' lot; updated January 17, 2024) in
  the City's February 7, 2024 approval for PD 1426: tree islands, planted edges, the driveway from Halsted, the shuttle loop. **They may never
  be built:** the January 23, 2025 approval leaves the sheets out ("to be developed in future phases"), and Steven's photos of November 27, 2026
  show a construction yard. He chose the lots because the film shows the casino finished. The north lot stands 7.5 m east of the plan's
  place, up to Jefferson St as the 2025 plan has it, and loses up to about 10 m to the film's corridor on its track side.
  Assumed: the stripes, the parked cars, the light poles, the fence's height, the north lot's way out to Jefferson and the grass beside it.
- **Halsted lofts** (`model-library/chicago-halsted-area/parts/halsted-lofts.js`, 2026-12-23): the six buildings on Halsted's west side between
  Ancona St and Chicago Ave are modeled from Steven's photos, the LiDAR and the 2025 aerial, in place of plain boxes. The walls of the two on
  Superior St that no photo shows are assumed (sources in `chicago-halsted-area.md`).
- **Jefferson St** at the casino had no pavement in the film: the model's lies 5 cm below grade, under the film's flat ground. It's raised now,
  with the drop-offs' and the garage driveway's (`RESORT.traverse` in `assets/cab-ride.js`; the model is unchanged).
- `tools/place-audio.mjs` needs `node --preserve-symlinks --preserve-symlinks-main`, as `model-library` is a link (`build.py` passes them).
- **Buildings wrongly left out** (2026-12-24): the skip list for buildings listed twice went by place in the list and dropped three that aren't
  duplicates, the warehouse at 1116 N Elston among them. It goes by OpenStreetMap building number (`b.i`) and exact copies now.
- **Union Station Transit Center and The Green at 320** (`model-library/union-station-transit-center/`, 2026-12-24): the bus canopies, pavilion and
  raised park by the BMO Tower, in place of a solid block over the bus lanes. From the 2025 aerial, LiDAR and Commons photos.
- `?nomezz` is gone: Chicago/Halsted's elevator towers belonged to the old side platforms.
- **Trackbeds lighter** (2026-12-24): every trackbed is the light gray of dry crushed stone, #b0aaa0 (`BALLAST` in `assets/cab-ride.js`), the
  same as in the models, whose color came from Chicago Cityscape's map. Clybourn's model lost its misplaced wing walls and the girders between
  the two lines south of the station, and its slopes end at the street.
- **The view from the platform** (in the film since later on 2026-12-24, see the end of this item; `?noplatform` leaves it out; Steven: "people getting on and off the train - model one for an underground
  station and one for an above ground station"): Union Station and 59th, 9.8 s each. The train stands, its doors open (0.5 to 1.6 s), riders
  walk out and off toward the exit, then those waiting beside the doors go in (one uses a wheelchair, one pushes a stroller), and the
  doors shut (8.3 to 9.3 s). No cards.
  - Draw a frame: `PARAMS="size=1280x720" node tools/stills.mjs <dir> b0@3.5 b1@3.5` (b0 Union Station, b1 59th, then the view's own second).
  - `assets/platform-view.js`: the riders, their ways, the camera (`stationsFor`); `platform(k, t)` in `assets/cab-ride.js` draws it. Each rider's
    step is matched to their size and speed, so feet don't slide. `checkPlatform()` there finds bodies that touch each other, a post or a
    door's edge (none now); run it after moving anyone.
  - `model-library/crosstowner-train/open-doors.js`: doors that open and an inside, added to a finished train on request. The train
    model itself only gained an export, so every other train is as it was.
  - Assumed: the plug doors' travel, the step plate over the gap to the platform, the whole interior, who the riders are and how long they take.
    In the tunnel, soft light is added for this view only, or the train's side would be nearly black.
  - **In the film** (Steven: "Both stations"): `SHOTS` 6 and 7. At 59th the opening chase dissolves into it and it into the cab (7.0 s, 59th now stands 17 s);
    at Union Station it starts 1.5 s after the train stops (7.6 s, a 13.6 s stop), and the "Union Station" card comes up after it. The film is 372 s
    (was 358). Each stop's dissolve (`ph.mid`) happens behind the view. The speed pill is hidden during it, as it runs at real speed.
    59th has a cast of its own (`OTHER`), and its camera is on the train's side of the posts; one stays at the picture's left edge.
    Rumble remade and `tools/place-audio.mjs` re-run. The web page's data (`cabride/data`) is not re-exported.
- **Textured walls, seats and bins in the four underground stations** (2026-12-24, approved by Steven; `model-library/underground-station-kit`; `?nokit`
  leaves them out). The first benches (wood slats) looked like outdoor ones and the bins were too close and boring; the second design follows
  the Paris Metro's shell seats and Budapest M3's sculpted benches (its `refs/SOURCES.md`).

## Track conflicts (2026-12-25, not in any render yet)

From `tools/scene-lint.mjs --only tracks`: 32 places blocked before, 11 after. The south portal's pump house moved west, clear of the
Metra Electric's track; past the portal that track bends up to 9 m nearer the line (in the tunnel by then), clear of three buildings;
the wires' posts stand farther out where a track swings wide; bridge girders don't stand up beside a track closer than 2.6 m.
Left: five by the Ohio St feeder and Chicago/Halsted (d 15029-15548), settled by the Low Line redraw (below), and six at platform
edges on curves and the Deering Bridge's braces.

## The Low Line redrawn (2026-12-25, not in any render yet)

Steven approved a layout that fits the railroad's own land, from Grand Ave to the UP North. The points, and where they came from, are in
`assets/low-line-route.js`; `buildPlan` puts them in place of the old line, and `LOW` in `cab-ride.js` holds the freight track, the ballast's edges and the wires' posts.

- **Tracks:** our two, with Chicago/Halsted's island platform still under the viaduct, and one freight track on the right from Kinzie St to the
  UP North. The freight track on the left is gone. Our line moves up to 2.4 m at the portal, 3 m along the platform and 6.6 m beside Prairie Material.
- **Land:** open land of 770 Halsted LP and the edge of Bally's parking. No building is touched: 6.1 ft from a train to the stair tower at 825 W Chicago,
  6.8 ft to the end of Halsted's solid ramp, 22.3 ft to the short building by 734 N Halsted. Past Chicago Ave a train also overhangs slivers of
  17-05-424-001 and 17-05-422-012 (checked on the layout before the last few-foot shift, not after).
- **Viaduct:** columns in rows down the middle of the platform and beyond the freight track, none between it and our east track. South of the tracks Halsted is a
  solid ramp with a slanted end, from the 2022 LiDAR, which predates the viaduct's rebuild.
- **Timing:** the line is 1.0 m shorter, so every stop from Division/Elston on is at a d 1.0 m less. `STOPS_AT` keeps the stops' film times (within 1 ms); the film is still 372 s.
- **Checks** (`tools/scene-lint.mjs`): tracks blocked 11 to 6 (the five here are gone), too close 133 to 42, everything 439 to 331, no new kind of problem.
- **Assumed:** the draft isn't engineered (about 210 m at the tightest for our tracks, 180 m for the freight track near Kinzie St). The freight track starts about 75 m
  north of Kinzie St, because nearer the street the parcel lies inside the embankment model's fill. Past Sangamon St it follows today's spur, then joins our east track by a turnout.
- **Not redone:** the web page's data and 360 views (`cabride/`), and the gallery's GLBs of the station, viaducts, north portal and Low Line.

## The Halsted St and Chicago Ave viaducts at their real width (2026-12-25, not in any render yet)

Steven: "chicago/halsted is actually wider than drawn". The film's own 16 m decks are gone from `cab-ride.js`; it now draws
`model-library/chicago-halsted-viaducts/`, whose widths come from CDOT's December 2026 aerial photo (good to about 1 m).

- **Width:** Halsted is about 24 m wide south of Chicago Ave and 32 m just north of it, Chicago Ave 23 to 29 m, with cut-back corners; both taper to 16 m at their far ends. South of Chicago Ave the 2022 LiDAR agrees.
- **New with it:** pale concrete decks, two lanes each way on Halsted, turn lanes and arrows, pale bike lanes with white lines (they were green), and the hatched median on the south ramp.
- **Tracks, freight track, platform and the ramp's slanted end:** not moved. The rows of columns are where they were, but the one past the freight track is 5 cm farther out.
- **Station:** the mezzanine, house, stair and elevator follow the wider east edge (`chicagoHalstedEastEdge`), about 6 m east; the platform's canopy is shorter to match.
- **Buildings:** the deck overlaps none that the film draws, and none was cut. Nearest: about 0.3 m to 825 W Chicago and to 681-695 N Green, 2.3 m to the Tribune building.
- **Bally's lots** (`casino-lot.js`): no trees within 3.5 m of a deck or ramp, no parked cars under one, and the south lot's fence stops where Halsted's ramp stands.
- **Checks:** stop times and the 372 s are unchanged. `scene-lint`: 331 findings to 324; tracks blocked 6 to 3 (from the track fixes in the next section, not this one), too close 42 to 43.
- **Not redone:** the web page's data and 360 views, and the gallery's GLBs.

## The last track conflicts, and rendering only what changed (2026-12-25)

- **Leaning track:** `tools/scene-lint.mjs` now leans the train's outline with the track's cant (`lintPaths` gives it as each point's fourth number). Four of the six conflicts left were false alarms from checking it upright.
- **Webster / Deering Bridge:** the portal brace stood across both tracks at 3.65 m; it is now at 6.65 m, on the sloped end posts.
- **Howard/Clark:** the film's track runs 0.06-0.14 m east of the model's line, so the east platform's edge was inside the train's outline. In the film the station is moved 0.1 m east and its platform edges stand 4 cm further back.
- **Tunnel end walls:** their holes are 2 cm wider, which leaves one finding at Taylor/Clinton: a corner of the freight-car outline grazes the wall over 1 cm. Our train is narrower there.
- **`tools/direct-render.mjs --patch old.mp4 --start A --end B`** renders only those seconds again and puts them in a copy of the old video (from the South Chicago film). A part that fails is tried up to three times.
