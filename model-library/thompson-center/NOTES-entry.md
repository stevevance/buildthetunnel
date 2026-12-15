- **Thompson Center** (`assets/thompson-center.js`, 2026-12-12, standalone for the Development Map). Built as it
  stands (Google's renovation keeps the form). Footprint from OSM way 230926922: its south-east face is a true arc,
  radius 114.1 m about a point 4 m east of the NW corner, and the LiDAR shows the sloped face is a cone about the
  same point (114.1 m at the 11.5 m colonnade top to 90.7 m at the 72.5 m roof, terraces at 30.5/49.5/68.5 m), so
  the model is the block's box cut by that cone. Rotunda 50 m across, cut by a plane falling SE from 93 to 76 m.
  Built in a block frame turned 1.15 degrees. Exports `THOMPSON_CENTER_BBOX` and
  `thompsonCenterBuildingFootprints()` (returns [lon, lat] rings, not local metres like lake-shore-400's). No
  Dubuffet, no parking. 2,886 triangles, 12 materials. Curb lines assumed (roadway widths).
