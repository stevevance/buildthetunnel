# The joined ride: 93rd St to Davis St

One northbound X1 trip made of three films, joined 2026-12-26 (rough cut). Steven's choices are from that day's questions.

| Part | Film | With `?joined` |
|---|---|---|
| 93rd St to 63rd St | `2026-12-24-cab-ride-south-chicago` | ends standing at 63rd: no rising shot, Woodlawn Central card or credits |
| 63rd St to Howard/Clark | `2026-11-24-cab-ride-hyde-rogers` | the X1 30 minutes later; Howard/Clark a short stop with no cards; the newer films' dashboard, plain map, station plates, card places and colors; no captions; a 59th St to Davis St trip card |
| Howard/Clark to Davis St | `2026-12-26-cab-ride-evanston` | adds "Plan your own trip" and the one set of credits (all three films') |

Without `?joined` (`--joined` for the renderer) the Rogers Park film is the published one, unchanged. The other two films changed for
every cut: the battery train (BEMU_CONSIST) in both, and no overhead wire in Evanston.

**Rough cut v2 (2026-12-27, 10:03, not reviewed yet):** 6x speed throughout; captions and green street signs on for the whole ride; at 63rd
the camera climbs out of the cab and meets the Rogers Park film's opening shot (dissolve at 159.6 s); Howard/Clark has one sun, tie color and
camera on both sides (dissolve at 523 s) and an "A new stop" card; "direct" on the no-transfer card; the Ryan Hall label fades with the bus
labels; the refined Woodlawn Central. The Union Station announcement is shorter (no lettered Metra lines or O'Hare Flyer), and the South
Shore stop is 1.5 s longer. Left: buildings at 63rd turn paler in the dissolve.

**Rough cut v5 (2026-12-28, not reviewed yet):** the change of film at 63rd St showed (Steven). The Rogers Park film now draws the whole climb out of the cab
(`riseCam` in its scene, the 7.9 s before its 0:00: `parts/rise.mp4`) and runs on into its opening shot, so the films change in an ordinary cab-to-air dissolve
at 151.7 s. Before, a 1.2 s dissolve in mid-view showed two slightly different neighborhoods, the cameras drifting apart: `opening-path.js` was written without the
film's eased camera. The South Chicago film still has its own climb; the joined ride cuts it. Same length and sound as v4.

**Rough cut v9 (2026-12-28, not reviewed yet), new since v8:**
- **Trains (Star:Line):** at 27th a double-decker now expresses past; at McCormick Place the single-level train makes the local stop.
- **Trees (Star:Line):** `tools/line-trees.py` finds the crowns within 100 m of the UP North, Clybourn to Davis St, in Cook County's 2022 LiDAR
  (heights and widths measured, kinds and colors assumed) and writes `assets/line-trees.js` into both films.
- **Gravel (Steven):** the top of the UP North's fill stays gravel, with tufts of grass that thicken at its edges: `assets/verge.js`, the same file in
  both films. After Nearmap's survey of March 9, 2026 (Cook County's viewer; captures in the gitignored `private/nearmap-2026-03-09/`); the patches are made up.
- **Embankment walls (Steven):** `tools/bank-north.py` measures the UP North's sides every 5 m from the river to Howard/Clark in the 2022 LiDAR
  (bare earth) into the Rogers Park film's `assets/bank-north.js`: upright or stepped walls, mostly on the west, longer planted slopes on the east.
  Steeper than 0.85 to 1 counts as a wall. Apple's Look Around agreed near Wilson Ave (looked at only; captures in `private/lookaround/`). `?nobank` turns it off.
- **Kennedy buildings (Steven):** 14 more library models in the Rogers Park film's `DISTANT` table. Not the Kennedy cap or the casino's 2024 lots.
- **Howard/Clark:** both films now have the same camera, dashboard, track (5.80 m up, 4.30 m apart), ties, embankment and kinds of tree there,
  so the dissolve moves nothing nearby. After a change near the station, re-read `info:lastCam` of the Rogers Park film into the Evanston scene's `LAST_CAM`.
- **Linter:** run on all three films; nothing new but one small road color change by 63rd St and a 0.7 m² overlap on Union Tower's roof.

**Rough cut v8 (2026-12-28, not reviewed yet):** v7 with the aerial view at 63rd St 1.5 s shorter (Steven: "1 to 2 seconds shorter"): the train stands there 1 s after
the climb, not 2.5 (OPEN_STAND in the Rogers Park film, joined only), and the Woodlawn Central card comes up 1.5 s sooner. All after it is 1.5 s earlier; 601.83 s in all.

**Rough cut v7 (2026-12-28, not reviewed yet):** v6 and another gap Steven found: a side track's wires stopped 2 m short of ours south of 67th St; they now run
into ours. The scene linter has a wires check since (`--only wires`); it passes on the South Chicago and Rogers Park films (Evanston has no wires).

**Rough cut v6 (2026-12-28, not reviewed yet):** v5 with two fixes Steven found: a southbound train that showed for a second at 63rd during the climb is gone, and the
overhead wires run unbroken past 67th St (over our two tracks and the main line's others; make-main63's long pieces had been dropped at the cutoff).

- **Render:** `sh tools/render-parts.sh` (720p drafts into `parts/`, one at a time), then `node tools/join.mjs <name>.mp4`.
- **Clock:** 7:52 at 93rd, 8:10 at 63rd (the timetable has the train there about 2 minutes early; the clock runs on during the stop),
  8:49 at Howard/Clark. Davis St then reads about 2 minutes earlier than the timetable's 8:56. The films hand the time on as numbers
  written into the South Chicago scene (29399.75) and the Evanston scene (31747.2): both come from `info:clock` of the Rogers Park film.
- **Howard/Clark:** the Evanston cab stands where the Rogers Park film leaves it (`info:lastEye`).
- **Music:** "Warm Vacuum Tube" to 63rd St, then "This Time With Soul!", crossfaded; both dip under announcements.
- **Trip cards** were checked against the planner's data on 2026-12-26: every time matches. Two text cards were corrected: 59th St to Rogers
  Park has 20 minutes of walking today, not a 10-minute walk (joined ride only; the published film and page still say 10), and the
  South Chicago "no transfer" card now says "train trips" (the J14 and #28 buses go downtown from there without a transfer).
