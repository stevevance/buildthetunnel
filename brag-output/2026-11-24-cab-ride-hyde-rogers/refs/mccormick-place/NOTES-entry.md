- **McCormick Place halls v2** (2026-12-06, `assets/mccormick-place.js`, `buildMccormickPlace`): v1 read its LiDAR grid
  against the requested bbox, but exportImage (imageSR 4326, mismatched aspect) had widened the extent north-south, so
  every grid-placed feature was squeezed ~0.75 about z = 72. `refs/mccormick-place/lidar_grid.py` now reads against the
  returned extent (`ij()`); everything re-measured (`measure_v2.py`, `maps_v2.py`) and checked with getSamples. The
  North's 12 masts are now 36.5 m apart (they match the coordinator's points to 1 m), its hall is 144 x 280 m in the masts' frame. The
  South gained its 40 m wide 34.3 m east strip, the West its 43 m plant block and 34.4 m strip, and the Concourse
  roof is one slope (39.1 to 32.2 m), not a gable. From Commons photos (fetched politely): the South's King Dr stone
  fins, base and curved canopy, and the West north block's deep canopy. Undercroft rule, options and exports unchanged.
  17,157 triangles, 13 materials. Stills (tools/model-views.mjs) in `previews/mccormick-place/v2/`, GLB beside them.
