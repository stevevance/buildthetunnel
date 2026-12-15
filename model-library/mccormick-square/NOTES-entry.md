### McCormick Square (Wintrust Arena, Marriott Marquis, Hyatt Regency McCormick Place), 2026-12-06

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
