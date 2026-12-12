# Division/Orleans: to-do

The Division/Orleans Brown Line station and tower, apart from the cab-ride film. The model lives in the film's folder
(`brag-output/2026-11-24-cab-ride-hyde-rogers/assets/division-orleans.js`, the buildings round it in
`division-orleans-area.js`, references in `refs/division-orleans/`); this folder is for its own video and follow-ups.

## Walkthrough video (Steven, 2026-12-11)

"start with a partial orbit and then pan and zoom to the sidewalk level and walk in to the station house and head to the
southbound platform"

| # | Shot | Notes |
|---|---|---|
| 1 | Partial orbit | The orbit's framing (270 m out, 230 m up, round -87.6368, 41.9040), about a third of a turn, ending looking at the tower and station from the south-west, over Division |
| 2 | Pan and zoom down to the sidewalk | Ease from the orbit's height down to eye level (about 1.6 m) on Division's north sidewalk, turning to face the ground floor's three doors |
| 3 | Walk in to the station house | Through the CTA door at the podium's west end, past the coffee shop and the Ventra machines, through the fare gates |
| 4 | Head to the southbound platform | Southbound is the west platform: along the paid passage under the el deck to the west stair and elevator at Division, then up onto the platform, ending looking south along it |

v3 (Steven's review of v2, 2026-12-11): done in the model and script (division-orleans.js v6), checked with stills.
- [x] The Ventra readers on the fare gates face the wrong way (they tilt west, toward the paid side; riders come from the east).
- [x] The first caption: say there's a tower over the library.
- [x] The platform canopy's supports at the platform's outside edge, not in from it.
- [x] Less glass on the stair's railings.
- [x] The last caption's subheading: "Mockup" instead of "Our design: no plan for this station exists".
- [x] A sign at the west elevator, and a call button (and brushed-steel doors, top and bottom).

v3, more (Steven, 2026-12-12), done in the model (division-orleans.js v8-v9), checked with stills and scene-lint:
- [x] The library's entrance visible from the station house and café: the library now beside the station house (glass
  between, with doors), its street door at its west end; the tenants' lobby moved to the east end.
- [x] The tactile edge blue, along the platform's edge (0.6 m wide), not behind a granite band.
- [x] A wall between the track and the platform, under each platform's edge.
- [x] The platforms moved south across Division (z +15..-111), with stairs off their south ends to Division's south side,
  each with a high-barrier turnstile (an auxiliary entrance; no elevator there).
- [x] The landscaping refined: the street trees (forked trunks, lobed crowns, two species) in planted pits, planters at the
  doors, beds beside the south stairs.
- [x] Decking between the two tracks for maintenance workers: steel grating on the ties, between the third rails, the whole
  length of the L drawn (division-orleans.js v9).
- [x] Check the walkthrough's ending view now that the platforms run on south over Division (it looks south along them,
  to the south stair).

v3 rendered (2026-12-12): `division-orleans-walkthrough-v3-720.mp4` (75 s, 720p), then at Steven's word
`division-orleans-walkthrough-v3-1080.mp4` (1920 x 1080, 101 MB); both on the Desktop.

Scene check (2026-12-11, Steven: "extend it to cover Division/Orleans"): `tools/scene-lint.mjs` now checks areas that models
declare (`userData.lintArea`); run `node tools/scene-lint.mjs --station Division/Orleans --query walkthrough
--confirm-flicker` in the film's folder. 73 issues at first, 3 left (division-orleans.js v7 fixed the rest):
- [ ] An 11 cm lip where the south sidewalk meets Atrium Village's parking lot (division-orleans-area.js's asphalt), 38 m
  long. Not in the walkthrough.
- [ ] A roof-deck planter flickers against the paver bands (seen from 15 m). Not in the walkthrough.
- [ ] A street tree's leaves graze the library's sign (3% of it). Harmless.
- [ ] Port to github.com/ChicagoCityscape/scene-linter: done in ~/Sites/scene-linter (declared areas, `at.local`, a test, the
  README), tests pass; not committed or pushed yet.

v2 (2026-12-11, Steven's review of v1): `division-orleans-walkthrough-v2-720.mp4` (75 s, on the Desktop), awaiting review.
Changed: the west stair's foot given a hall with room for two-way traffic, away from the elevator, no divider, and the
passage moved nearer Division St; the blade sign refined; "L" for "el" in the captions; sped up to 1:15; the fare gates,
Ventra machines and coffee bar refined, with Chicago/Halsted's menu and prices (division-orleans.js v5).

Done, v1 (2026-12-11): `division-orleans-walkthrough-v1-720.mp4` (92.5 s, 720p, also on the Desktop), awaiting Steven's
review. How it's made: `NOTES.md`.
- [x] A camera-path renderer: `walkthrough.mjs` (keys in the site's frame, eased with a monotone cubic).
- [x] The station house at eye level: fixed in the model (division-orleans.js v4): the doorway and the passage's end were
  glass, the Ventra machines stood behind the coffee bar, a table and a person blocked the door, the U stair lacked inner
  guards, and every ceiling and soffit rendered black.
- [x] People, seeded, but standing: `assets/people.js` has no walk cycle, so nobody walks.
- [ ] Optional: a Brown Line train at the southbound platform. There's no CTA car model yet (a 5000-series car would be new).
- [x] Music: "reNovation" by airtone (CC BY 3.0, credited on screen at the end); captions naming each stop.
- [x] Render 1080p only after Steven approves (`--size 1920x1080`, then the same ffmpeg line, the credit at 24 px).

Ideas for v2 (not done): the elevator car is an opaque gray box (glass sides would read better); the stair's canopy and
the el's deck are dark from below; the fare gates are plain boxes.

## Model follow-ups (moved from the cab ride's TODO.md)

- [ ] Auxiliary stairs at the platforms' north end, to Scott St (Steven, 2026-12-10). Scott St dead-ends at the el's east
  side 1.5 m south of the platforms' north end (41.90505), on CTA land (parcel 17-04-220-060): the east platform gets a
  stair to Scott's dead end with high-barrier turnstiles and a Ventra reader, like CTA's unstaffed auxiliary entrances.
  West platform: tight, the stair would land in the alley under the el's west edge, about 7 m from the 1241-1249 N Orleans
  apartments, joining the footpath west to Orleans Ct and Sedgwick. Ask Steven: entrance or exit-only?
- [ ] Where the station house goes. Planned Development 136 (SO2019-5519, 2019, Onni's Atrium Village) has Onni grant the
  CTA a permanent 30 x 100 ft "Future Transit Station" easement at Atrium Village's north-west corner (south side of
  Division, against the el), to be recorded before Onni's Part II approval (Statement 18; the map is
  `refs/division-orleans/pd136-cta-easement-map.png`). The model puts the house north of Division, in the tower. Steven to
  choose: move it onto the easement, keep it, or both. Not checked: whether the easement was ever recorded. Steven
  (2026-12-11): keep it in the tower for the walkthrough.
- [ ] Re-render the 1080p orbit once the above are settled.
