# McCormick Place halls: sources

Model: `assets/mccormick-place.js` (North, South, West buildings, Lakeside Center, Grand Concourse, Sky Bridge).

## Measured

- **Cook County 2022 LiDAR**, Illinois State Geological Survey image services `Elevation/IL_Cook_DSM_2022` and
  `Elevation/IL_Cook_DTM_2022` (exportImage, 1 m grids over -87.6245..-87.6080, 41.8460..41.8575). Scripts:
  `lidar_grid.py` (fetch, `lidar-ndsm.png`), `lidar_stats.py` (roof percentiles per OSM outline, `lidar-halls.png`),
  `lidar_more.py` (mast peaks, sections). Raw grids are in `private/` (not shared).
  - `lidar-ndsm.png`: height over 181.1 m NAVD88, 0-50 m grey, the city files' OSM outlines in red, a 100 m tick grid
    round (-87.6155, 41.8524). Taken from it: every hall's extent and roof height.
  - `lidar-halls.png`: the same, in 2 m colour bands. Taken from it: the North's masts, wing and side strips, the
    South's clerestory band, the West's spine, ridge and band, the Concourse's ridge.
- **OpenStreetMap** (© OpenStreetMap contributors, ODbL), fetched December 2026 from the public Overpass API
  (`osm.ql`, `osm_fetch.py`, `osm.json`) and from the film's city files (`extract.mjs`, `footprints.json`): the
  outlines and railways listed in the module's header. `gen_data.py` writes the module's data block from them.

## Not used

- Wikimedia Commons photographs: the API refused the downloads (HTTP 429, twice), so no photo was used and no image is
  stored here. `commons.py` is kept to fetch them later. Candidates: "North Building, McCormick Place.jpg",
  "McCormick Place exterior.jpg", "2014 Chicago Loop aerial 02.jpg", "Lake Shore Drive S.jpg", and the November 2023
  set "McCormick Place North and South Buildings, Martin Luther King Drive, ..." (Category:McCormick Place North
  Building).
- Steven Vance's undercroft photos (`refs/mccormick-place-station/private/`) were not in this checkout; the corridor
  rule comes from the film's code (`COVER_UP`, `OVER_TRACKS`).

Nothing outside MODELING.md's allowed list was used.
