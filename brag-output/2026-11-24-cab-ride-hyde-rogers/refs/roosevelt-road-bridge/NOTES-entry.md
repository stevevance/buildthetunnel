### Roosevelt Road bridge and viaduct (`assets/roosevelt-road-bridge.js`, 2026-12-04)

- One deck, 990 m, from grade just west of Canal St (-87.63966) to grade at State St (-87.62772): fill with retaining walls to -87.6381, girders on 12 bents over the yards, the 1928 double-leaf bascule (deck trusses, two round limestone bridge houses on the south-west and north-east corners, yellow fenders), then fill with three short bridges (22 m east of the pier, 25 m over Wells St, 35 m over the Rock Island). Also Clark St's upper level (north bridge and ramp, south block and two ramps round the lower level's portal), the Lumber St ramp and the Canal St aprons.
- y = 0 is 180.66 m NAVD88 (as Roosevelt Collection and Target). Deck heights from the 2022 LiDAR DSM: +3.9 at the west abutment, +5.4 to +5.8 over the yards, +7.2 at mid-span, +7.25 at Wells St, +7.4 to +8.0 along Roosevelt Collection, +7.95 and +7.6 at the Rock Island bridge's ends, +6.8 at Clark St.
- North side, Wells St to the Rock Island: the sidewalk rises from the deck to Roosevelt Collection's 8.4 m deck at its south face and laps 0.6 m under it, so its podium wall is covered (no gap). East of the tracks an apron at deck level meets the Target model's south edge. Turn the Target's `clarkRamp` off: this model draws Clark St north of Roosevelt Rd.
- `waterY` defaults to the film's -2.44 (real river -5.07, a flat map 0); `yardY` sets where the yard bents' columns stand (the real yard is 1.6 to 2.4 m below y = 0); `previewWater` is for stills only.
- Exports for the neighbours: `rooseveltRoadDeck(origin)` ([x, z, y] along the centreline), `rooseveltRoadBents(origin)` (every support line), `rooseveltRoadSpanAt(x)`, the site rings, bbox and the bridge houses' footprints.
- Assumed, not checked against an aerial: which track gaps hold the bents, the lane layout and bike lanes, the obelisks' and lamps' positions, girder and truss sizes. No stairs are drawn.
- v2 (same day, after Steven's "the roosevelt/clark intersection needs to be improved"): Roosevelt Rd and Clark St's upper level meet in one plain slab (x 333.5 to 367) with crosswalks and stop bars on all four legs, corner sidewalks with curb radii and four signal masts, and no lane lines, median or lamp posts through it; the same at Canal St. Wells St passes under the deck, so it has no junction. Clark's lower level is real (OSM layer -1, LiDAR): a headwall and dark opening at each end, its roadway at grade between the ramps. North leg: east carriageway on a bridge then fill, west ramp on fill along Target's east wall (the Target model's figures).
- v3 (2026-12-05): concrete Roosevelt Rd, no bike lanes, Clark St's planted median (NAIP). GLB `roosevelt-road-bridge-v3.glb`.
- v4 (2026-12-08, Steven: "use the true height of the roosevelt road viaduct"): LiDAR at each bent (`measure_v4.py`, `measure-v4.csv`):
  the ground under the deck is 1.6-2.4 m below y = 0, the deck +4.7 to +5.8, so the real clearance is 5.1-5.8 m to the bent caps
  (0.3 m more to the girders; their depth assumed). The film's yard is flat, so the deck over the yards is raised by 0.15 m minus
  that ground (1.7-2.5 m, to +7.6-7.9), easing in from Canal St's junction to bent 2 and out from bent 11 to the west pier:
  clearance over the film's tracks now matches the real one within 0.05 m at bents 2-11 (bent 1 0.3 m short, bent 12 0.6 m).
  Canal St, the bascule, Lumber St ramp and everything east are unchanged. Keep `yardY` 0 with this deck. `rooseveltRoadBents`
  now gives each line's `top` and `soffit`. Yard trains can now stand under the deck (roosevelt-yards.js's 20 m rule can go).
- 12,835 triangles, 21 materials, builds in about 15 ms. GLB `previews/roosevelt-road-bridge/roosevelt-road-bridge-v4.glb`.
  Sources: `refs/roosevelt-road-bridge/SOURCES.md`.
