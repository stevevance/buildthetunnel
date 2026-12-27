# Hyde Park to Rogers Park: changes carried over from the main film

The main film's TODO as of 2026-11-24, done here first. They are still open in `../2026-11-15-cab-ride/`
and the alders' cut.

| # | Change | Alders' cut | Status |
|---|--------|-------------|--------|
| 1 | Wheelchair users waiting on a station platform should board the train, not be left behind on the platform. | Yes | Done here |
| 2 | The oncoming train we pass should arrive into the station at the same time as ours (both trains in the station together), instead of passing us on the open line. Meet at **Union Station**. | Yes | Done here |

## Notes

- **#1:** The fixed wheelchair rider is placed per station in `assets/cab-ride.js` (`stand(wheelchairUser(...), "wheelchair", ...)`, ~line 1853). Its side is `sw * (PLAT_IN + 1.7)`, and `sw` alternates by station, so at every other station the rider is on the far platform. Only riders with `side > 0` get added to `boarders[si]`. Fix: keep the wheelchair rider on the train's platform (or add a second one there), and check that the boarding animation moves a seated rider.
- **#2:** The oncoming train is set up in `assets/cab-ride.js` ~line 2399: it passes at `MEET_D = stops[0] + 500` (between stations) at a constant `ON_SPEED = 40`, and is only drawn within 9 s of `MEET_T` (~line 2507). Fix: move the meeting point to Union Station (stop 3), make it slow to a stop at the far platform as we pull in, and keep it visible while both trains dwell. Its riders would board from the other platform.

## Done here (2026-11-24)

- **#1:** where the fixed wheelchair rider waits on the far platform (`sw < 0`), a second waits on the train's platform and boards.
  Tightened 2026-11-28 to Steven's rule, "if they are on the platform before the train arrives, they should not be
  visible after the doors close": wheelchair riders now wait only on the train's own platform, and board. Before this,
  the one across the tracks stayed, and on an island platform they were left standing beside the departing train.
- **#2:** `meetTrain` (a new lit train; `oncoming` stays as the dark shot's stand-in) brakes into Union Station's far platform
  0.8 s after ours stops, its tail at the platform's north end (`MEET_D`) so the cab sees it, and stays until ours has gone.
  The far platform's riders board it at the dissolve (`farBoarders`).

## Notes on preview v1 (2026-11-24), for v2

| # | Note | Status |
|---|------|--------|
| 1 | South Shore trains are stainless with orange accents (not red). | Done |
| 2 | People in wheelchairs can't go down stairs: keep wheeled riders off the island stairs (27th and the other islands). | Done |
| 3 | Two sharp bends in the track ~1:18 (McCormick Place to 18th). | Done |
| 4 | A sharp bend ~1:20 where a track seems to vanish for a short stretch (approaching 18th). | Done |
| 5 | 18th's stair up to the footbridge has a weird wall in it. | Done |
| 6 | After Chicago/Halsted, 8x between stations, as south of 18th. | Done |
| 7 | The Brown Line's elevated tracks overhead just before Addison/Lincoln, on their OSM alignment. | Done |
| 8 | Peterson/Ridge: stairs down to an underpass (draw the openings, not the underpass), no footbridge. | Done |
| 9 | Fade out entirely before the end of the track can be seen. | Done |
| 10 | The minimap's line keeps going up past the map's edge at the end. | Done |
| 11 | Straighten the soft bends (from the OSM data) on the straights between the north side stations. | Done |
| 12 | The UP North's bridge over the river at Webster Ave (drawn by a Haiku 5.5 subtask); cut to an overhead shot there, back to the cab once the whole train is over it. | Done |

## Notes on preview v2 (2026-11-24), for v3

| # | Note | Status |
|---|------|--------|
| 1 | The track is wiggly north of Clybourn (around Diversey Pkwy / Clybourn Ave). | Done |
| 2 | A Brown Line train passing above on the Brown Line structure, heading inbound (toward the Loop). | Done |
| 3 | Addison/Lincoln: announce "Transfer to Brown Line trains"; stairs down to an invisible underpass instead of stairs up to a footbridge. | Done |
| 4 | Many buildings have really small windows: half of those should have larger windows. | Done |
| 5 | Ravenswood: stairs down to an invisible underpass. | Done |
| 6 | Division/Elston and every station north of it are on embankments: the line should sit a little above the ground and be seen crossing over the streets. (The stations south of 27th are on a wider embankment where the streets below are harder to see: later.) | Done (heights from Cook County's 2022 LiDAR; see NOTES.md) |
| 7 | Station name signs cut by a pole (59th's island canopy): names must not be interrupted. | Done |

## Notes on preview v3, for v4

| # | Note | Status |
|---|---|---|
| 1 | Pedestrian bridges over the Metra Electric at 43rd St, 41st St (the curving ramps with blue cable stays) and 35th St (a straight deck, up from Lake Park Ave). | Done (OSM ways 1120034136, 822859695, 32971805; heights and mast shapes assumed) |
| 2 | The line passes under the Oakwood Blvd and 31st St road bridges: draw them. | Done (OSM ways 57254762, 57254853; walled ramps assumed) |
| 3 | Trees along both sides of the tracks from 47th (Kenwood) to 27th (after Apple Maps aerials). | Done |
| 4 | Lakeside Center (McCormick Place East) at its real height, measured with the Cook County LiDAR. | Done (25.9 m roof; OSM had 100 m) |
| 5 | McCormick Place station is underneath a building: draw it (find photos of the station). | Done (under the North and South buildings, per OSM's platform; North Building 28.7 m from LiDAR) |
| 6 | Minimap: major POIs (Soldier Field, Field Museum, ...). Deferred until the POI list is complete. | Deferred |
| 7 | Division/Elston: stairs down from the platforms to the street (like Addison/Lincoln and Ravenswood), not the footbridge. | Done |
| 8 | Continue the Brown Line tracks north and draw its Addison station. | Done (tracks to 750 m from the crossing; Addison's platforms from OSM) |
| 9 | Does the top speed between stations match the FLIRT's acceleration? Yes: each run is a physics run (assumed FLIRT figures: 1.2 m/s² start, 2.6 MW, 1.0 m/s² braking), capped at 79 mph and the curve limits. Short runs peak lower (59th to 55th-56th-57th: 54 mph, 0.37 mi). | Answered |

## Notes on preview v4, for v5

| # | Note | Status |
|---|---|---|
| 1 | Minimap: once the new tunnel line is shown, the Union Station and Ogilvie icons change to a "transfer possible" icon. | Done (teal ring with two arrows, as the tunnel finishes drawing) |
| 2 | Approaching Oakwood Blvd: objects hang down from the road bridge onto the tracks. | Done (a bug: every OVERS bridge's span had shrunk to a point, so its walls came down between the tracks; the footbridges' masts were off too) |
| 3 | Refine the trees: more definition. | Done (crowns of 4-5 lumpy lobes, shaded underneath; three shapes) |
| 4 | At every station, nobody waits at the near (approach) end of the platform. | Done (everyone waiting stands behind where the cab stops) |
| 5 | 18th St: the footbridge passes over one of the outer tracks (impossible). East of it, remove the tiny buildings. | Done (its north ramp moved east, clear of the tracks; small OSM buildings removed east of the line, 18th St to Soldier Field) |
| 6 | The smokestack (near Lawrence, UP North) has windows: it's not a building. | Done (any footprint under 8 m and over 15 m tall is drawn as a plain brick chimney) |
| 7 | Rephrase the awkward left-hand-running caption. | Done ("Trains on the UP North keep to the left-hand track, a holdover from the Chicago & North Western, which built the line.") |
| 8 | Straighten the random bend at 4:36 (north of Foster). | Done (OSM's 3.5 m jog between Ravenswood and Peterson/Ridge straightened in tools/build-tracks.mjs) |
| 9 | Rogers Park still has a footbridge: give it stairs down instead. | Done |
| 10 | "No transfer." → "No transfer needed!" | Done |
| 11 | Drop "/planner" from the closing URL label. | Done |

## Notes on preview v7 (2026-11-26), for v8

| # | Note | Status |
|---|---|---|
| 1 | Remove the "Low Line" label from the minimap (drawn at the north portal's junction, `label("Low Line", ...)` in `assets/cab-ride.js`). | Moot: the next version has no minimap (item 7). |
| 2 | Left-hand running on the Metra Electric, to match the UP North and UP Northwest. | Decided (2026-11-27): yes, and in the tunnel too (Steven: "Scott didn't say what to do in the tunnel so I presume we must run on the left in the tunnel, too"). Done (2026-11-27): the X1 keeps left the whole way. On the Metra Electric it uses the inner west track (the western pair's island at 59th, 55th-56th-57th and 51st/53rd; the middle island, on its right, from 47th to 18th); the crossover past Chicago/Halsted is gone; door sides flipped at the Metra Electric and tunnel stops, and the 12 "next stop" announcements from 55th-56th-57th to Chicago/Halsted were re-voiced (same voice, checked bit for bit against unchanged clips). |
| 3 | McCormick Place: add platforms so it's a transfer station (Steven, 2026-11-26: "Can you add additional platforms at McCormick Place to make it a transfer station?"). | Announcement done (2026-11-27): Scott's plan does add platforms there, as 18th St hasn't room to be the transfer, so the approach now says "Transfer to Metra Electric District and South Shore Line trains" (build.py; next6 re-voiced, 7.1 s, ending just as the train stops). Platforms modeled (2026-11-27): today's island stays for the X trains; the outer tracks, the Metra Electric's and South Shore's (assumed), each get a side platform with a stair up through the ceiling in the island's style, a lift, signs and waiting riders (too close to the inner tracks for islands; see NOTES, "McCormick Place is a transfer station"). |
| 4 | The tunnel would carry four lines, not six: fix the "SIX ROUTES" card ("Six CrossTowner routes, X1 to X6, would share this new tunnel") and anything else that says six. | Done (2026-11-26): X1 to X4 run in the tunnel, X5 and X6 through Union Station (Steven); the card now says so. Union Station's announcement already named X5 and X6. Nothing else said six. |
| 5 | Platform heights: high platforms on the Metra Electric and in the tunnel, low ones on the UP North and UP Northwest (today every platform is `PLAT_UP` = 1.10 m). Real, from Metra's Design Manual rev. 3 (September 2025), section 8.2, table 8-6: high-level (Metra Electric) 4 ft 3.5 in (1.31 m) above top of rail, edge 5 ft 7 in (1.70 m) from the track's centre on straight track; low-level (diesel lines) 8 in (0.20 m; the host railroad may ask for about 9 in), edge 5 ft 6 in (1.68 m), 5 ft 1 in on the inside of curves; side platforms at least 10 ft clear. UP/BNSF's platform guideline also caps platforms beside freight tracks at 8 in. Then the trains need doors for both heights, as the KISS had before its low doors were removed, and the CrossTowner FLIRT's sill must be checked. | To do |
| 6 | Shorter stops: 30 s (real time) at the stations north of Clybourn (Steven, 2026-11-27; this replaces "Metra Electric dwells to 30 s, except McCormick Place") (today every stop is `DWELL_REAL` = 60 s on the clock, in `cab-ride.js`; it needs a per-stop value, and the clock, the "60-second stop" tag and the ride-time cards, such as 18th to Clybourn, will change with it). | Done (2026-11-27): `realDwellOf` gives the four stops north of Clybourn 30 s on the clock; where a stop is shorter than its time on screen (Rogers Park, shown in full at 8x) the clock slows rather than skipping, and the yellow pill shows each stop's own time ("30-second stop"), only where the dissolve skips. |
| 7 | The next version has no story cards and no minimap (Steven, 2026-11-27): the page shows the cards beside the video and a map that follows the train. | Ready (2026-11-27): render with `tools/direct-render.mjs --no-cards --no-minimap` (the announcements' captions stay; `--no-captions` drops them too). The opening map and its two cards stay, the map fades instead of shrinking, and a new "A PROPOSAL" card says the line isn't built (Steven agreed with a side agent's note that a film with no cards wouldn't say so). |
## For v10

| # | Note | Status |
|---|---|---|
| 1 | Howard/Clark: the film ends there (Steven, 2026-11-28: "the train should brake into the station and the film should end there"; "add howard clark to the todo for the next version"; "make sure howard/clark gets a chapter in the mp4"). | In the scene (2026-11-28), not yet rendered: `assets/howard-clark.js` is modeled and hooked in; the train brakes in from Rogers Park and stops at 327.8 s; the doors open; "Next stop" and "This is Howard and Clark" are voiced (next19, this19). A sixth ending card, Howard/Clark to the Garfield Park Conservatory (64 vs 49), plays as the train pulls in; the stand there is now 11 s, so the film is 348 s. See NOTES, "The ending at Howard/Clark". At the render: (a) **chapters**: run `node tools/chapters.mjs <v10>.mp4` and mux the `.chapters.txt` in (the command is in the script's header). A dry run on 2026-11-28 gives "Rogers Park" 5:01, "Howard/Clark" 5:23 (323.76 s, 4 s before the stop), "Credits" 5:31. (b) Check the view after Rogers Park isn't dimmed with `--no-cards`, so the arrival shows clearly. (c) Re-export the page's data (`tools/export-web.mjs`, `tools/chapters.mjs --page ../../cabride/data`), whose stop list now ends at Howard/Clark. (d) Raise `MAP_PAST_END` (1000) to about 1300 and re-run `tools/export-route.mjs`, so the page's line reaches the station. (e) Upload the video under a new version name. Trip cards checked against the planner's 8 AM matrix (2026-11-28): Rogers Park to McCormick Place, 63 vs 39, matches; 59th St to Rogers Park was 78 vs 47 and is now 79 vs 49 (the matrix is unchanged since 2026-08-27, so the card was simply off); Foundry Park to Soldier Field, "51 today, 2 transfers", isn't a station-to-station figure (18th to Clybourn is 31 today), so re-check it as a place-to-place trip in the planner. Open: whether the last card should name Howard/Clark (70 vs 49) instead of Rogers Park, and whether to add "Transfer to Red, Purple and Yellow Line trains" to the announcement. |
| 2 | Start at 63rd (Steven, 2026-11-28: "the next version of the cab ride video should start at 63rd so we can see the woodlawn central model"). Today the opening camera starts almost straight over 63rd St looking north, so neither `assets/station-63rd.js` nor `assets/woodlawn-central.js` is in frame. | Done (2026-11-28): the opening chase from 63rd to 59th, then the v10 fixes (see NOTES "v10 fixes"); 361 s. Steven approved the Woodlawn Central card's wording, kept its later-phase towers as drawn, and approved the opening chase (720p test clip). |

## For v11

| # | Note | Status |
|---|---|---|
| 1 | A building collides with Halsted St, beside its bridge or viaduct (Steven, 2026-11-28, screenshot in the 2026-11-28 session: a long white two-storey block runs under the deck). | Done, not yet checked close up: 681-695 N Green (OSM way 210307922, 6 m) beside Halsted's south ramp; its footprint is right but the film's deck is about 6 m west of the real street there. `clearHalsted` in cab-ride.js cuts it, and the two others the deck ran into (the 10.8 m block north of it and 734 N Halsted, 3-4 m each), back to 0.5 m clear of the deck. Moving the deck onto the real line is the better fix (see NOTES, "Halsted St"). Then done (2026-11-28, "move the viaduct to where it really belongs"): the deck follows OSM's real centreline (`VIA_X`), `clearHalsted` is gone and every building clears by itself (nearest 1.9 m off the deck's edge); the south ramp is fill up to OSM's bridge start ("I don't think the roads go under like this"). Seen in preview stills only, not yet in a render. |
| 2 | Halsted St: "should be shown with wider sidewalks, and one travel lane in each direction" (Steven, 2026-11-28). It is now two lanes each way with a double yellow line and narrow sidewalks. | Done (seen at 209 s): the viaduct (the only place the film draws Halsted's lanes) now has a 3.3 m lane each way, the double yellow in the middle, and behind each curb the 1.4 m raised bike lane and a 2.9 m sidewalk (was 1.3 m); 16 m overall as before. The Ohio feeder's Halsted bridge carries the film's generic street, no lanes, so it is unchanged. |
| 3 | "make a better model of this existing building at 700 W Chicago, including getting its height and walls right" (Steven, 2026-11-28, screenshot in the 2026-11-28 session: a long low white block under the line's viaduct, beside the river). | Done (2026-11-28): `assets/chicago-700w.js`, the Tribune's Freedom Center North (OSM way 210307936): OSM footprint; LiDAR heights (main block 9.1 m, tall block along Chicago Ave 21.8 m, middle block 15.5 m); brick walls, small windows, the glazed bay and "Chicago Tribune" sign, the north truck court with docks and trucks, from Sea Cow's 2022 Commons photos. Replaces city-wide.js box i = 21651. Check it in the hero aerial before v11. |
| 4 | "maintain 8x speed after rogers park where it's currently 2-4x. this will have implications on the timing of other cards. remove the jobs card that's here if it won't fit anymore." (Steven, 2026-11-28) | Done, not yet rendered: `END_K` is gone, so the run from Rogers Park to Howard/Clark stays at 8x (8.1 s, was 21.2 s); Howard/Clark 324.78 s, the ride ends 338.78, credits 339, the film 348 s (was 361). Rogers Park's cards are keyed back from the Howard/Clark arrival: "HYDE PARK TO ROGERS PARK" 306.98-312.38 (comes up as the train brakes into Rogers Park), "ONE SEAT" 312.58-317.38, "CAMPUS TO CAMPUS" 317.58-322.38 (2.4 s before the stop at Howard/Clark). "MORE JOBS IN REACH" didn't fit and is removed. Howard/Clark's trip card 326.38-332.38 and "Plan your own trip" 332.58-338.0 as before, the dimming too. Open: during the 14 s stand at Howard/Clark the badge still reads "2× speed" (its 30-second stop stretched over 14 s, with the "30-second stop" pill), as in v10. Rumble and audio redone. See NOTES, "v11 notes: 8x to Howard/Clark, Evanston to Salt Shed, no HUD in the credits". |
| 5 | "right after division/halsted, add a card that says 'evanston to salt shed, tk minutes faster'" (Steven, 2026-11-28; he means Division/Elston) | Done, not yet rendered: a trip card "EVANSTON TO SALT SHED", Evanston (Davis St) to Salt Shed, 56 today vs 38 with CrossTowner, "18 minutes faster", 231.66-239.13 s (1.7 s after the train leaves Division/Elston, once "TODAY'S TRACKS" is done, to 1.2 s before Clybourn). From the planner's 8 AM data run in Node with its own walk and matrix code; the Salt Shed's nearest station is Division/Elston (7 min walk; Clybourn is out of walking range). Measured from the shed's centre instead of its front on Elston it's 60 vs 43 (17 faster). |
| 6 | "get rid of this in the credits" (Steven, 2026-11-28, screenshot: the "2× speed 8:22:21 AM" badge over the credits) | Done, not yet rendered: the badge (with its stop pill), the street pill and the captions fade out over the first 0.6 s of the final fade (337.1 s), so none is drawn over the credits. |

## For v13

| # | Note | Status |
|---|---|---|
| 1 | "when the crosstowner is in the tunnel going from roosevelt to taylor/clinton and under the river, pull the camera to above ground to show the fire stadium, roosevelt collection, 1010 S Wells St, River City, and show the train, semi-transparently, going under the river" (Steven, 2026-12-04); slowed to "between 1.5x and 2x"; name tags on the places. Then: "we also need to render the target at 1154 S Clark St, the former union station power plant, the roosevelt road bridge, and the amtrak and metra yards north and south of roosevelt road." | In the scene (2026-12-04), stills only, not rendered: the river shot, 136.6-150.1 s at 1.75x, the camera swinging from south-east to south-west of the crossing, the train and tunnel drawn through the ground, five name tags: the stadium, Roosevelt Collection, 1010 S Wells, River City and the yards ("don't label the target in the river shot"; "don't label the river, the power plant, or the bridge"). The film is 358 s. See NOTES, "The river shot". Open: Steven's review of the shot and of each model; a 720p clip to check the motion. |
| 2 | "the lower level of roosevelt collectino should be hidden by the roosevelt road viaduct" (Steven, 2026-12-04) | Done: the viaduct's deck and north sidewalk run at the collection's deck level up to its south face (no gap). |
| 3 | "river city's wells street elevation doesn't look like this - refine it" (Steven, 2026-12-04) | Done (2026-12-04, v2): the base on Wells is a rock-faced stone wall with wide glazed round arches and narrow round-headed windows, a ledge with planters, a glass strip, a coved overhang and a railed fascia, from David Wilson's 2004 photos (Commons) and Goldberg's east elevation; its north 18 m is a lower terrace (LiDAR). Mapillary wasn't reached (no token, no browser), so today's condition isn't checked. Awaiting Steven's review. Version 3 (2026-12-23), rebuilt on the corrected plan: approved by Steven. |
| 4 | "the roosevelt/clark intersection needs to be improved" (Steven, 2026-12-04) | Done (the bridge's v2): one slab, crosswalks, stop bars, curb radii, signal masts; Clark's ramps; its lower level's portals. Then (2026-12-05, Steven: "try one more time to refine the roosevelt and clark intersection, as well as roosevelt road, because the model shows green bike lanes, which roosevelt does not have"): v3, checked against NAIP: Roosevelt in concrete with no bike lanes, three lanes each way, a 1 m median; concrete junctions; Clark south of Roosevelt with its own asphalt and a raised planted median. Awaiting Steven's review. Version 5 (2026-12-23), matched to the 2025 aerial, with white-striped bike lanes: approved by Steven. |
| 5 | "render a metra train on the rock island line, going south." (Steven, 2026-12-04, pointing at the river shot between Roosevelt Collection and the Target) | Done (2026-12-04), seen in stills and a 720p clip: `assets/rock-island-line.js` draws the Rock Island's tracks from Polk St to 18th St, under the viaduct between Roosevelt Collection and the Target, and a Metra train (an MP36PH-3S and six gallery cars) runs south on the west track through the shot at 30 mph (assumed), from 42 m north of Roosevelt Rd's middle to 275 m south of it (`placeMetra`, `METRA_FROM`). The tracks are nudged 2.5-3.9 m west of OSM's line to clear the viaduct model's pier and Clark St ramp. Awaiting Steven's review. |
| 6 | "the rumbling noise of the train should be more muted in this scene" (Steven, 2026-12-04, the river shot) | Done: in the river shot the train sound drops to 30% for the rumble and 8% for the roar and the motor whine, easing over 0.6 s at each end (`build.py` `make_rumble`, from the film's `info.river`). Measured about 11 dB down. Not heard in a full render; a 720p clip with the train sound alone is on the Desktop. |

## For v14

v13 rendered 2026-12-06/07: `cab-ride-hyde-rogers-preview-v13-720(-chapters).mp4` and, with the McCormick fix below,
`cab-ride-hyde-rogers-preview-v13-1080(-chapters).mp4` (four 89.5 s pieces), which replaced Vimeo 1250156972 (a new version).
The page (cabride/) plays v13 since 2026-12-07: page 1.5, `cabride-v5-1080/720.mp4` (the `--web` cut 0-349.1 s, re-encoded from a 1080 master as v4 was: x264 slow, CRF 21 / 23, keyint 60) and 360 tiles `pano/v5`.

| # | Note | Status |
|---|---|---|
| 1 | "there is a weird beige wall here ... at mccormick place station" (Steven, 2026-12-06, v13 at 1:27, screenshot: a flat beige wall closing the station's far end across both tracks, under the lit ceiling). | Done (2026-12-06): the Grand Concourse's lower walls in `assets/mccormick-place.js` (ground to its floor, open only over the Metra tracks) stood across the CrossTowner's station; they're now drawn only with `base` (the film passes `base: false`). Checked in stills at 84, 86.5, 87.5 and 89 s: the platforms run through as in v12. In the v13 1080 render. |

## For the next render (notes passed on 2026-12-09)

| # | Change | Status |
|---|--------|--------|
| 1 | Some South Side stations still dwell 60 s; tighten them to 30 s. | Done, rendered in v16 (2026-12-13): `realDwellOf` in `assets/cab-ride.js` gives 30 s on the clock to 63rd through 18th (the Metra Electric stops), as north of Clybourn and at Howard/Clark; the tunnel stops through Clybourn stay 60 s. Only the clock changes (the film's length and timing don't): checked in a still at 51st/53rd ("30-second stop"). |
| 2 | Clybourn announces transfers to the X2 and X3, the routes that branch off onto the UP-NW. | Done, rendered in v16 (2026-12-13): "Transfer to X2 and X3 trains, and the A and C lines." (`build.py`; the CrossTowner GTFS has the X1-X4 at Clybourn). `next15.m4a` re-spoken, `tools/place-audio.mjs` re-run; checked the caption in a still. |
| 3 | Howard/Clark announces connections to the Red, Purple and Yellow lines. | Done, rendered in v16 (2026-12-13): "Transfer to Red, Purple, and Yellow Line trains." (`build.py`); `next20.m4a` re-spoken and re-placed, caption checked in a still. The longer announcement leaves no room for its pre-chime (the run out of Rogers Park is about 8 s on screen), so `place-audio.mjs` drops the chime there. |
| 4 | If possible, remove the overhead catenary north of Division/Elston. Current thinking: CrossTowners run under wire on the Metra Electric and through the tunnel, but on battery on the UP-N and UP-NW. Make it an option in the video (Steven, 2026-12-13): where the wire ends, show the pantograph coming down (and going back up on the way in, if the film shows that direction). A battery train needs batteries, so the CrossTowner then needs its battery PowerPack: `assets/flirt-powerpack.js` already draws Stadler's PowerPack (9.3 m, between the intermediate cars, via `BEMU_CONSIST`), but the film uses the four-car consist without it, so switch the film's train to `BEMU_CONSIST` (84.1 m instead of 74.8 m; check platform lengths, the stopping marks and anything else that assumes `TRAIN_LENGTH`), and decide which car carries the lowering pantograph (the PowerPack has its own). | Done, rendered in v16 (2026-12-13). Steven's answers (interview, 2026-12-13): the wire runs on through Clybourn and over the Webster Ave bridge, and ends at the first frame past it; the PowerPack's pantograph folds down as the train crosses the bridge, in the bridge shot (3); the cab's status screen turns "Pantograph" to "Battery" (teal); the double-deckers are left as they are; a switch, on. In `assets/cab-ride.js`: `BATTERY` (`opts.battery`, default on; `index.html?nobattery` turns it off), `TRAIN_CONSIST` = `BEMU_CONSIST` (84.1 m; every CrossTowner FLIRT, ours and the others), `WIRE_END` (d 19265; the last span climbs 0.7 m to an anchor on that frame), `PAN_DOWN` (the fold, over the bridge's middle). `assets/crosstowner-train.js`: the pantograph folds (`userData.raise(r)`), and `train.userData.pans`. The platforms (105.7 m) take the longer train. Checked in stills: the wire ends past the bridge, the panel reads "Battery" after; the fold itself is a blur at the shot's 3x (Steven chose this over slowing the shot); `tools/train-views.mjs --bemu --pan 0` shows it folded. Not changed: the physics (`TRAIN`) is still the four-car FLIRT's (mass 154 t, length 75 m); the status screen still shows four cars. |
| 5 | The CrossTowner's doors don't line up with the platform (Steven, 2026-12-12, from the Blender render of the Chicago/Halsted platform 360 view): with the film's `sill: PLAT_UP` (1.10 m), `assets/crosstowner-train.js` paints the teal band (`BAND`, 1.12-1.32 m) across the door leaves, so each door seems to stop short of the platform. Run the door leaves and their frame down to the sill, with a threshold plate level with the platform. | Done, rendered in v16 (2026-12-12): the band stops at each door frame, leaves and frame run to the sill over a dark threshold plate (top at the sill, out to the car's widest), checked in WebGL and Blender. |
| 6 | Door-open request buttons on every door leaf of the CrossTowner (Steven, 2026-12-12): a lit push button that riders press to open the door, on each leaf, in `assets/crosstowner-train.js`. | Done, rendered in v16 (2026-12-12): a raised button in an emissive green ring on a dark plate with a door-arrows pictogram, 1.05 m above the sill by the meeting edge of every leaf, both sides (ASSUMED, FLIRT-style). |
| 7 | One door-open button per doorway, not two (Steven, 2026-12-13, from the Chicago/Halsted platform 360): trains like this usually have a single button for the pair of leaves. In `doorFittings()` in `assets/crosstowner-train.js`, replace the `for (const lf of [-1, 1])` loop with one button, and update the header comment. Re-render the platform 360's faces that show the train. | Done, rendered in v16 and in the Chicago/Halsted platform 360 (v8 on R2, not yet on the page) (2026-12-13): one button a doorway, on the leaf to the right as seen from the platform (of a car facing forward), 7.5 cm from where the leaves meet; header comment updated. |
| 8 | The cab's nose is all black in the Blender render of the Chicago/Halsted platform 360 (Steven, 2026-12-13); it should be white with the teal V and dark only at the windscreen. Likely cause: the windscreen overlay (`screenMat`, a dark copy of the nose 1.2 cm proud of it) cuts out everything but the glass with a separate `alphaMap` (`noseLook.mask`), which three's GLTFExporter doesn't export, so in the GLB the overlay covers the whole nose. Fix in the export (`sceneGlb()` in `assets/cab-ride.js`: fold the mask into a map's alpha with alphaTest, so glTF gets alphaMode MASK) or give `screenMat` a map with alpha instead of `alphaMap`, then check the nose in WebGL and Blender and re-render. The film itself (WebGL) looks right. | Done, rendered in v16 and in the Chicago/Halsted platform 360 (v8 on R2, not yet on the page) (2026-12-13): `screenMat` is cut by its map's alpha (the mask: white, its alpha the glass) instead of an `alphaMap`, so the GLB carries it (alphaMode MASK, base color texture); the film looks the same. |
| 9 | The station name signs on the Chicago/Halsted platforms read both ways at once in the Blender 360 (Steven, 2026-12-13): "Chicago/Halsted" overlaid on its own mirror image. Cause: `twoSided()` in `assets/cab-ride.js` makes a sign from two one-sided planes in the same place, back to back. WebGL hides each plane's back face, but Cycles renders back faces (Blender's backface culling is viewport-only), so both texts show, fighting for the same plane. Fix in `tools/blender-pano.py` (for materials the glTF marks single-sided, mix to a Transparent BSDF on `Geometry > Backfacing`, which also matches WebGL for every other one-sided surface) or in the export (`sceneGlb()`: nudge the back plane a few centimetres). Check the other station signs built with `twoSided()` too. | Done, rendered in v16 and in the Chicago/Halsted platform 360 (v8 on R2, not yet on the page) (2026-12-13): `tools/blender-pano.py` turns every material the glTF marks single-sided into a Transparent BSDF on its back faces (`cull_backfaces`, Geometry > Backfacing), as WebGL culls them; that covers every `twoSided()` sign. |
| 10 | Move the platform 360's camera a little northwest along the platform (Steven, 2026-12-13): it now opens with a catenary pole right in front of the viewer. Now `--at "15393,-7.3,2.7"` (in `tools/web-panos.sh`, `PLAT_D`, and in the Blender export); try a few metres further along the line, with quick WebGL previews (`tools/cubemap.mjs --size 512`) before the Blender render. Do it with items 7-9 so the platform view is rendered in Blender once (about 5.5 h at 8192). | Done, rendered in v16 and in the Chicago/Halsted platform 360 (v8 on R2, not yet on the page) (2026-12-13): `tools/web-panos.sh` puts it 45.5 m behind where the cab stops (d 15410, was 15393), midway between two frames (15395 and 15425); a WebGL preview (`cubemap.mjs --size 512`) shows no post in the opening view, and the PowerPack beside the camera. The local Blender script (`blender-render-8192/run.sh`, not in git) still has 15393: re-export the GLB with `cubemap.mjs --glb` at the new spot before the overnight render. |
| 11 | Clouds (Steven, 2026-12-13: "Is there an efficient way to add clouds?"; after the proposal stills, "That looks really nice"). Interview: on by default, still (they don't drift), scattered as in the proposal, and in all three 360 views. | Done, rendered in v16 and in all three 360 views (v8 on R2, not yet on the page) (2026-12-13; Steven: "clouds has been completed"). `assets/clouds.js` (`cloudAt`: a seeded noise on a flat deck 1600 m up, followed along each ray) is painted once into the sky dome's picture (`CLOUDS` in `assets/cab-ride.js`, `opts.clouds`, default on; `index.html?noclouds` turns it off; not in hq, whose Sky.js has its own). No cost per frame. The Blender platform 360 gets the same clouds without a new full render: `blender-pano.py --mask` renders where the sky shows (about 8 min a face at 8192, against an hour), and `tools/cloud-faces.mjs` lays the clouds in there. `tools/web-panos.sh` gains `VIEWS` and `PANO_OUT`, to re-render hero and erie on their own into a staging folder. |
| 12 | The time-saving cards (the trip cards: "Under 20 minutes", Foundry Park → Soldier Field, Today vs CrossTowner bars and "36 minutes faster") should be about 10% smaller and 10% more transparent (Steven, 2026-12-13, watching v16 at 4:16). In `assets/cab-ride.js`, the `card.trip` branch of the story cards (about line 5507): scale the whole card by 0.9 (its box, 470 x 192 px at K, and everything drawn in it: text, bars, the pill), keeping its left edge where it is, and its background from `rgba(8,14,18,0.88)` to about 0.79 (0.88 x 0.9). Only the trip cards; the other story cards stay as they are unless Steven says otherwise. Check in stills at the trip cards' times, then re-run `tools/place-audio.mjs` only if captions move (they shouldn't). | Done (2026-12-13), not rendered: the `card.trip` branch of `drawStory` draws the whole card at 90% about its top-left corner (box, text, bars, pill), its background `rgba(8,14,18,0.79)` (was 0.88); only the trip cards. Checked against v16 in a still at 256.5 s (Foundry Park → Soldier Field). |
| 13 | The closing card's address and the credits' should be the site's new one, explore.buildthetunnelchicago.org (Steven, 2026-12-13, from v16: the "Plan your own trip" card still said tunnel.stevevance.net). | Done (2026-12-13), not rendered: both in `assets/cab-ride.js` (the `card.cta` url and the credits under "Trip planner + video"); checked in stills at 344 and 356 s. The web cut doesn't draw the card (the page has its own button). |
| 14 | No story card should wrap to a last line with just one word on it (Steven, 2026-12-22, screenshot of the "UNION STATION" card at about 2:59: "Today, Metra trains here end their runs and / turn back. With the tunnel, they could run / through."). The same happens on the "SIX ROUTES" card at about 3:05 ("All six would use mostly existing Metra / tracks."). In `assets/cab-ride.js`, the word wrap in `drawStory` (`MAXW`, 390 px at K): when the last line is one word, let the card be a little wider if that drops the line, else balance the lines so the last has two words or more. Do it for every story card, and check each in a still. | Done (2026-12-22), not rendered: `drawStory` lets the card be up to a fifth wider if that saves the line, else narrows its lines until the last has two words. The wording of every card was read back through the whole film, one a second: none ends on one word. Seen in a still at 178 s. |

## Later

- Done: a second train, the CrossTowner double-decker (`assets/kiss-train/`, from `assets/Caltrain-KISS-project.zip`),
  four cars, redesigned; it is the train seen on the UP North, the Metra Electric and in the tunnel (see NOTES).
- Done: Bally's Chicago replaced with the model in `assets/Ballys-Chicago-Project.zip` (`assets/ballys-resort/`).
- Done 2026-12-23: the flicker (z-fighting) that `tools/scene-lint.mjs --only flicker --confirm-flicker` confirmed and that can be
  seen: see NOTES, "Flicker". What the check still confirms was looked at in stills: undersides, and the walls between
  touching buildings, which no camera sees.
- Done 2026-12-23: the Division/Elston name signs stand clear of their posts, and the hung signs' rods stop at the boards' tops.
- Done 2026-12-23: Chicago/Halsted has an island platform, in the film and in `model-library/chicago-halsted-station/` (see NOTES,
  "Chicago/Halsted: the island platform"). Still to do: the gallery's stills and GLB show the old two-platform station.
- Done 2026-12-23: the trip cards match the Trip Planner (8 AM). Evanston to the Salt Shed is 48 vs 38 (was 56 vs 38), and Foundry
  Park to Soldier Field 51 vs 22, station to station (was 51 vs the film's ride). Unchanged: 59th to Rogers Park 79 vs 49, Howard/Clark
  to the conservatory 64 vs 49. The cab ride page's transcript keeps the old numbers until a new video goes up.

## Modeling wishlist

- Halsted Pointe: modeled 2026-11-26 (`assets/halsted-pointe.js`), in the film; refined the same day from the City's Plan
  Commission deck (November 19, 2026); version 2 approved by Steven 2026-12-23.
- Foundry Park: modeled 2026-11-26 (`assets/foundry-park.js`), in the film; refined the same day from the City's full Plan
  Commission deck (January 15, 2026); version 2 (December 2026 renderings) approved by Steven 2026-12-23.
- Soldier Field: modeled 2026-11-26 (`assets/soldier-field.js`), replacing the `SF` block in `cab-ride.js`; version 2 approved by Steven 2026-12-23.
- Improve the high-rises south of Grant Park by the south portal (One Museum Park, The Grant, NEMA and their
  neighbours; now OSM extrusions).
  - Modeled 2026-11-26; version 2 approved by Steven 2026-12-23: `assets/museum-park.js`, integrated in
    `cab-ride.js`, in `tools/export-models.html`. See NOTES.md, "Shareable modules".
  - Towers: NEMA (way 509032412; parts 1333503937-46, podium 1581043622-24), One Museum Park (parts
    1267940234-44, podium 151479984), The Grant (151371817; parts 1554322545-47), Museum Tower (151477490),
    Museum Pointe (151479987), Museum Park Towers 1 and 2 (151479985, 151479986) and Sky55 (151544480). The
    Michigan Ave towers stay as OSM extrusions.
  - Heights: the 2022 LiDAR measures the podiums and mid-rises (NEMA's podium 50 and 55.5 m; Museum Park Tower 2
    69 m; Museum Pointe 81 m) and the Willis Tower (438 m), but reads near the ground on the roofs of NEMA, One
    Museum Park, The Grant, Museum Tower and Sky55 (no returns there). Use OSM `height` and published heights for
    those five. (An earlier note here said the LiDAR was useless; that was a units mistake on my part.)
- Willis (Sears) Tower: modeled 2026-11-26 (`assets/willis-tower.js`), in the film; awaiting Steven's review. The
  mechanical bands are black, not white as this item first said (every photo shows black louvers).
- Target, Division St and Larrabee St: modeled 2026-11-27 (`assets/target-division.js`, references in
  `refs/target-division/`); in the film since 2026-11-27 (replaces city-wide.js building 33096, OSM way 243831261);
  reworked the same day without Google Maps or YoChicago (Steven: "google maps is not an allowed source"): now from
  PD 1183, the 2019 NAIP aerial (the green roof's beds), the LiDAR and OSM; details with no allowed
  source are plain and marked assumed. v3 (2026-12-23): both street fronts from 2018 Mapillary views, the roof from the
  County's 2025 aerial; NBC's 2013 photo dropped as too old (Steven). v3 approved by Steven 2026-12-23.
- Solstice on the Park, 1616 E 56th St: modeled 2026-11-27 (`assets/solstice-on-the-park.js`, references in
  `refs/solstice-on-the-park/`); in the film since 2026-11-27; version 2 approved by Steven 2026-12-23.
- 875 N Michigan Ave (the old John Hancock Center): modeled and in the film 2026-11-27 (`assets/875-north-michigan.js`,
  references in `refs/875-north-michigan/`), a 20-minute model; v2 approved by Steven 2026-12-23. Replaces OSM's dark box and
  its two orange masts. The X-brace levels and the west antenna's height (424 m) were measured from two photos in v2.
- 410 N Elizabeth (PD 1528's first tower): modeled and in the film 2026-11-27 (`assets/elizabeth-410.js`), shown at
  level 7 with a crane, as Steven asked; v2 approved by Steven 2026-12-23. The crane's jib is at 60 m in the film (assumed).
- The Salt Shed, 1357 N Elston Ave: modeled and in the film 2026-11-27 (`assets/salt-shed.js`); version 4 approved by Steven 2026-12-23. If the building he pointed at was the low tan one with a curved west side between Elston and the tracks,
  that's United Container, 1350 N Elston (city-wide.js i 27467), not the shed.
- 1840 N Marcey (Sterling Bay, PD 1605, approved 2025): modeled and in the film 2026-11-27 (`assets/marcey-1840.js`);
  awaiting Steven's review. It's beyond Foundry Park from the line, so it shows from the air more than from the train.
- Halsted Landing (Onni, 700 W Chicago Ave, PD 1399): its 44-story tower at Chicago and Halsted is approved (Plan
  Commission, June 2024); not modeled. Don't model it yet (Steven, 2026-11-28): it's unclear it will be built, since a
  Universal horror attraction might go there instead.
- The Salt Shed, more (Steven, 2026-11-28): the brick building north of the shed with the "SALT SHED" name on it, and
  the outdoor stage. Model them from openly licensed photos (Wikimedia Commons, Flickr under generous licenses).
  Done in v2 (2026-11-28; see NOTES.md, Salt Shed); the stage's place and design and the sign's letters were assumed. A
  refinement searched again on the models droplet (2026-12-05) and found no open photos; unchanged.
- Queued on the models droplet (Steven, 2026-12-05): Union Station's headhouse (`union-station-chicago`; done 2026-12-05, in the film and the gallery, awaiting Steven's review), the Old Post
  Office (`old-post-office`; done 2026-12-05, in the film and the gallery, awaiting Steven's review), McCormick Place's halls with Lakeside Center done properly (`mccormick-place`; v2 done 2026-12-05: v1's LiDAR grid was misread, now fixed, with Commons photos; in the film and the gallery; v3 approved by Steven 2026-12-23), Wintrust
  Arena and the McCormick Square hotels (`mccormick-square`; done 2026-12-05, in the film and the gallery, awaiting Steven's review), Ogilvie Transportation Center and the tower above it, 500 W Madison
  (`ogilvie-500-west-madison`; done 2026-12-05, in the film (only the 360 view sees it) and the gallery, awaiting Steven's review), the Howard/Clark station's surroundings (`howard-clark-area`; done 2026-12-05 from OSM outlines and LiDAR heights, facades invented; in the film, not the gallery; v2 with researched facades approved by Steven 2026-12-23). Not the Michael Reese site
  (Steven: "that is in flux").
- The 1901 Project (United Center, 1901 W Madison St, PD 522): the United Center, the Music Hall and the West Garage
  modeled and in the film 2026-11-28 (`assets/project-1901.js`, references in `refs/project-1901/`); v3 approved by Steven
  2026-12-23. Steven's to-do of 2026-11-28, done the same day: the sidewalks and walkways between the buildings (in the
  same module), Malcolm X College (`assets/malcolm-x-college.js`) and the Damen Green Line station
  (`assets/damen-green-line.js`), all three as shareable modules that export to glTF (`tools/export-models.html`).
  They show only in the hero 360 view, to the south-west, so `tools/web-panos.sh` must be re-run for the page to
  have them. Not drawn: the South Garage and hotel, phases B to F, trees. The garage moved to the City's
  September 2026 plan in v3 (13.6 to 18.4 m from the arena). Not settled: the Damen station's heights above the rail
  (from photographs, no drawing read).

- How big the models still awaiting review get in the ride (2026-12-23; counted pixels, cards off, one frame a second over the
  358 s; largest share of the picture, when, and seconds at 0.05% or more): Amtrak and Metra yards 17.98% at 150s (21 s); Museum Park 17.74% at 114s (27 s); Fire stadium 8.59% at 140s (14 s); Foundry Park 7.14% at 246s (32 s); Halsted Pointe 6.89% at 219s (22 s); Soldier Field 6.38% at 110s (19 s); Solstice on the Park 5.78% at 26s (19 s); Roosevelt Collection 1.88% at 137s (14 s); Target at Clark 0.76% at 137s (14 s); 1010 S Wells 0.63% at 150s (14 s); Rock Island tracks and train 0.58% at 141s (14 s); Willis Tower 0.53% at 137s (23 s); Old Post Office 0.53% at 150s (14 s); Ogilvie/500 W Madison 0.45% at 225s (14 s); McCormick Square 0.44% at 84s (11 s); Union Station headhouse 0.43% at 150s (14 s); 1840 N Marcey 0.30% at 243s (16 s); Union Station Power House 0.20% at 149s (14 s). The RLE 103rd St station isn't in this film.
- The river shot's models (2026-12-04, all in the film and the gallery): the Chicago Fire stadium (`fire-stadium-78.js`, under construction), 1010 S Wells at Riverline (`wells-1010.js`),
  Roosevelt Collection (`roosevelt-collection.js`), River City (`river-city.js`), the Target at Clark and Roosevelt
  (`target-clark.js`), the Union Station Power House (`union-station-power-plant.js`), the Amtrak and Metra yards
  (`roosevelt-yards.js`), the Roosevelt Rd bridge and viaduct (`roosevelt-road-bridge.js`), and the Rock Island tracks with a
  Metra train (`rock-island-line.js`). Approved 2026-12-23: River City (version 3), Roosevelt Collection (version 2), the Roosevelt Rd bridge (version 5), the Fire stadium (version 3, December 7 state) and the yards' ground (better trains are model-library to-do #24). The others await Steven's review.
- Standalone models in the models gallery since 2026-12-04, made for Chicago Cityscape's Development Map (not in the film):
  the CREATE rail projects (Forest Hill Flyover `forest-hill-flyover.js`, 71st St GS19 `gs19-71st-street.js`, Rock Island
  Connection `rock-island-connection.js`, Archer Ave GS9 `archer-gs9.js`), 400 Lake Shore (`lake-shore-400.js`), DuSable
  Park (`dusable-park.js`), the Lake Shore Drive bridge (`lake-shore-drive-bridge.js`), the Chicago Fire stadium at The 78
  (`fire-stadium-78.js`; in the film since the river shot), the Griffin MSI (`griffin-msi.js`) and its South Portico (`griffin-msi-south-entrance.js`),
  and Hub32 with the Kedzie Green Line station (`hub32-kedzie.js`, v3, 2026-12-08; Steven: "the hub/kedzie model is good";
  sent to the models session for the Development Map; not in the film yet, only the 360 view would see it).
  Added 2026-12-10: the Chicago/Halsted station (`chicago-halsted-station.js`, the map version of the film's station at
  the real viaduct's height) and the Halsted St and Chicago Ave viaducts (`chicago-halsted-viaducts.js`).
  Added 2026-12-13 (Steven: put all of them in the gallery): the new State/Lake station (`state-lake-station.js`), the
  AbbVie Foundation Cancer Pavilion (`uchicago-cancer-pavilion.js`), 955 N Larrabee (`larrabee-955.js`), the Daley Center
  with the Chicago Picasso (`daley-center.js`) and City Hall-County Building (`city-hall.js`).
- 4160-4162 S Lake Park Ave (`lake-park-4160.js`, v2 facade): modeled 2026-12-02, standalone; not in the gallery (Steven,
  2026-12-04).
- RLE 103rd (2026-12-04, from the RLE 360 modeling session): the stationhouse moved 3.9 m east, out of S Eggleston Ave, and
  `buildRle103rd` takes `train: false`; S Eggleston Ave moved 2.4 m west (`EGG` [-22.2, -14.0]), clear of the west stair
  (Steven: "the stairs are over the road"); each guideway span slopes from pier to pier, where it was laid flat and stepped
  10-15 cm at every pier (Steven: "the elevated guideway is disjointed at several pylons"; 111th already slopes its spans,
  Michigan's and 130th's decks are level); the UP crossing's two gates stand at the right-hand curbs with their arms across
  the lanes (they ran along 103rd St); the kit's bus is now a New Flyer XD40. GLBs re-exported for the gallery
  (rle-103rd-v2, rle-111th-v2, rle-130th-v8, rle-michigan-v9). Its stills still show the old stationhouse spot, and the
  renderings matches (VIS02, the 2025 stationhouse view) haven't been re-checked.
- RLE 103rd v4 (2026-12-04; Steven, by the modeling session: "are there really 3 elevators? usually cta would put the
  elevators connected to the station house, not this far away"): the stationhouse rebuilt from CTA's January 2026 plan
  (22.0 x 28.8 m, 35.4 to 64.2 m north of 103rd St; it was 12.4 x 14.5 m on what the plan shows as the north plaza), two
  elevators, one per platform, as red towers through its north corners, an escalator pair in each north stair's enclosure,
  two low service buildings north of it; the three freestanding towers removed, so the south side is exit-only. Gallery:
  rle-103rd-v4.glb and four new stills. Not settled: the plan's piers and deck width differ from the model's (not changed);
  where the elevators and escalators sit inside (the plan has no interior). Awaiting Steven's review.
- Division/Orleans Brown Line station and tower (`assets/division-orleans.js`, v3, 2026-12-10; our design, no plan
  exists): a new station where the el crosses Division, a 30-story tower on the Near North library's lot with the CTA
  station house (and a coffee shop), the tenants' lobby and a library branch on its ground floor, platform end caps, stairs
  and elevators at Division, a podium roof deck; the el from Chicago to Sedgwick, both stations drawn simply. In the film
  for the hero 360 view only; in the gallery (division-orleans-v3.glb). Orbit videos: `v2-orbit-1080.mp4`,
  `v3-orbit-720.mp4` on the Desktop. The buildings round it and the Jewel-Osco at 424 W Division:
  `assets/division-orleans-area.js` (in the film, not the gallery). Its own to-do list (the walkthrough video, the Scott
  St stairs, the station house's site): `brag-output/2026-12-11-division-orleans/TODO.md`.

## Open questions (2026-11-27)

- The embankment north of Clybourn: between Armitage and Webster the track bed stands only 2.3-3.7 m above the ground
  24-60 m out (2017 LiDAR, which keeps the fill the 2022 classifier dropped), but the film raises "Clybourn to Rogers
  Park" 5.0 m. The streets dip under it (about 5.1 m clear at Elston, 4.6 m at Webster). Lower that stretch? Not changed.
- Done 2026-12-23: the rail bed is lowered to the measured fill from Fullerton to about Bryn Mawr, and 24 streets dip under it
  (NOTES, "Embankments"). From Hollywood to Howard the fill measures 4.7-5.0 m, so that stretch keeps its 5.0 m.

## After v21: replace v20 everywhere (Steven, 2026-12-25)

v20 has building collisions round Chicago/Halsted (the tracks ran through or too close to the ramp, a stair tower and
buildings there), so v21 replaces it once Steven approves it. In order:

1. **Film:** v21 with the Low Line redraw and the track fixes. Scene check clean, 720p preview, Steven's approval, then 1080p (and 4K
   for Vimeo).
2. **360 views:** render all three again (hero, erie, platform; `tools/web-panos.sh`). All are at Chicago/Halsted, where
   the tracks, platform and viaduct columns moved. Check the platform view's spot against the new columns and wire posts (it
   was moved once already for a post in the way), and `places.json`'s hotspots and walking times. Upload under a new `PANO_VERSION`
   (the page has v8).
3. **Page video with chapters** (`cabride/`): the page still plays `cabride-v6`, made from **v17**, not v20. Render the
   page's cut, encode and upload it as `cabride-v7` (1080 and 720), run `tools/export-web.mjs` for the chapters, cards, captions,
   train position and route, update `config.js` and `UPLOAD_DATE`, then `node cabride/build.mjs`, and remake the poster and share image.
4. **Vimeo** (1250156972) has v20 in 4K, which stays up until v21 is ready (Steven, 2026-12-25). Then replace it with v21, and update the changelog. Ask Steven first.
5. **Test the page** locally with the new video and 360s before pushing. The page goes live with the push.

## Joined ride: South Chicago to Davis St, Evanston (Steven, 2026-12-26)

One northbound X1 trip: the South Chicago film (turned round; rough v1 waiting for Steven's review), this film from 63rd St, then on to Davis St.

1. Rough extension from Howard/Clark to Main St and Davis St, with a new ending: from Davis St station the camera pans to Northwestern's campus. **Rough v1 made 2026-12-26** (`../2026-12-26-cab-ride-evanston/`, its own scene), waiting for Steven's review.
2. The campus, roughly: `northwestern-campus`, #30 in `model-library/TODO.md`.
3. More of the quantum campus at South Works, later phases as plain blocks labeled as planned.
4. Detail along the Evanston stretch, once the rough ride's pace is approved.
   - The trip card "59th St (U. of Chicago) to Davis St", 73 min today, 54 with CrossTowner, moves from the Evanston part to this film's Hyde Park stretch (Steven, 2026-12-26).
5. Join at 63rd St and at Howard/Clark (this film's ending cards and credits move to the end of the Evanston part): this film still draws the old platforms there; signs, sound, music and cards to match.
6. One full render at the end.
