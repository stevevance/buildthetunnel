- **McCormick Place halls v2** (2026-12-06, `model-library/mccormick-place/mccormick-place.js`, `buildMccormickPlace`): v1 read its LiDAR grid
  against the requested bbox, but exportImage (imageSR 4326, mismatched aspect) had widened the extent north-south, so
  every grid-placed feature was squeezed ~0.75 about z = 72. `model-library/mccormick-place/refs/lidar_grid.py` now reads against the
  returned extent (`ij()`); everything re-measured (`measure_v2.py`, `maps_v2.py`) and checked with getSamples. The
  North's 12 masts are now 36.5 m apart (they match the coordinator's points to 1 m), its hall is 144 x 280 m in the masts' frame. The
  South gained its 40 m wide 34.3 m east strip, the West its 43 m plant block and 34.4 m strip, and the Concourse
  roof is one slope (39.1 to 32.2 m), not a gable. From Commons photos (fetched politely): the South's King Dr stone
  fins, base and curved canopy, and the West north block's deep canopy. Undercroft rule, options and exports unchanged.
  17,157 triangles, 13 materials. Stills (tools/model-views.mjs) in `model-library/mccormick-place/stills/v2/`, GLB beside them.

# McCormick Place halls: sources

Model: `model-library/mccormick-place/mccormick-place.js` (North, South, West buildings, Lakeside Center, Grand Concourse, Sky Bridge).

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

## v2 (2026-12-06): the grid fix

v1 read the grids against the requested bbox (41.8460..41.8575), but the server, asked for imageSR 4326 at 1370 x 1277,
kept square pixels in degrees and returned 41.84406..41.85944. `lidar_grid.py` now saves the returned extent
(`private/<svc>.extent.json`) and `ij()` reads against it; `lidar_stats.py` and `lidar_more.py` use it.
`measure_v2.py` (feature extents per height window, line fits, `samples` = direct getSamples points) and `maps_v2.py`
(character height maps and sections) did the re-measurement. getSamples agreed with the grid at every point checked
(penthouse 42.5, band 36.1, spine 34.9, plant block 44.9, South east strip 34.2, South band 34.3, Concourse 39.1/32.2,
mast A1 48.1, wing 19.3, strip 11.3).

## Photos (v2), `photos/`, 1600 px thumbnails from Wikimedia Commons (API, descriptive User-Agent, 4 s apart)

| File | Commons page | Author | Licence | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| north-1.jpg | File:North Building, McCormick Place.jpg | Sea Cow | CC BY-SA 4.0 | 2022-07-02 | the halls from the north, high up | North's light grey walls, white roof |
| north-lsd.jpg | File:Lake Shore Drive S.jpg | Sea Cow | CC BY-SA 4.0 | 2022-07-02 | aerial south along LSD | the halls' roof tones |
| south-1.jpg | File:McCormick Place exterior.jpg | Patrick Bray / USACE | Public domain | 2020-03-23 | South Building, King Dr frontage | glass between tan stone fins, stone base, curved canopy |
| south-2.jpg | File:McCormick place south (1333257681).jpg | Rob Jacob | CC BY 2.0 | 2007-08-03 | South Building interior concourse | (context only) |
| south-king.jpg | File:King Dr south at McCormick Sq - Chicago, IL - October 2026.jpg | AlphaBeta135 | CC BY 4.0 | 2026-10-06 | King Dr, the bridge over it | (mccormick-square's bridge; context only) |
| south-3.jpg | File:20070110 McCormick Place (1).JPG | TonyTheTiger | CC BY-SA 3.0 | 2007-01-10 | South from Lake Shore Dr | the low glass along the east side |
| west-1.jpg | File:McCormick Place - West Building, Cermak Road, ... (52907567457).jpg | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | West Building at Cermak and King | the north block's deep canopy, soffit beams, glass, silver panels |
| west-2.jpg | File:20070110 McCormick Place (3).JPG | TonyTheTiger | CC BY-SA 3.0 | 2007-01-10 | West Building | the same canopy |
| lakeside-1.jpg | File:McCormick lakeside center (1334148798).jpg | Rob Jacob | CC BY 2.0 | 2007-08-04 | Lakeside interior | (interior only) |
| lakeside-2.jpg | File:Lakeside1 (1012123793).jpg | Ofer Inbar | CC BY 2.0 | 2007-08-04 | Lakeside interior | (interior only) |
| concourse-1.jpg | File:McCormick Place Grand Concourse 27Nov07.JPG | Игорь Феденко | CC BY-SA 3.0 | 2007-11-27 | Grand Concourse interior | white frame, glass |
| skybridge-1.jpg | File:McCormick Place Pedestrian Bridge 02Dec08.JPG | Игорь Феденко | CC BY 3.0 | 2008-12-02 | Sky Bridge deck, the South's canopy | the canopy's curve |

Full URLs and metadata: `commons.json`. Contact sheets (`private/sheet-*.jpg`) are not shared.

## Not used

- No exterior photo of Lakeside Center turned up in the categories fetched; its look is still v1's (dark glass, black
  roof and trusses). Flickr was not searched.
- Steven Vance's undercroft photos (`refs/mccormick-place-station/private/`) were not in this checkout; the corridor
  rule comes from the film's code (`COVER_UP`, `OVER_TRACKS`).

Nothing outside MODELING.md's allowed list was used.
