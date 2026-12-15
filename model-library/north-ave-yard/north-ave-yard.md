# North Ave yard: sources

Reference images for `model-library/north-ave-yard/north-ave-yard.js`, Union Pacific's yard on the east side of the UP North (Harvard
Subdivision) between Division St and North Ave. Fetched November 27, 2026. Steven's Apple Maps screenshot was used
only to know which site he meant, not for details. No Google Maps or YoChicago imagery was used.

### naip-2019-north-ave-yard.jpg
- **Source:** USGS, The National Map, NAIP Plus image service,
  https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer, `exportImage` in Web Mercator
  (EPSG:3857) at about 0.6 m a pixel; north up. The service didn't report the tile's date here. The Salt Shed next door
  comes from tile m_4108703_se_16_060_20190802 in the same service (model-library/salt-shed/salt-shed.md), so this is probably
  the same August 2, 2019 flight (unverified).
- **Author / license:** USDA Farm Service Agency, National Agriculture Imagery Program; public domain (US government).
- **What it shows:** the Kennedy Expressway, the UP's four main tracks, and the yard fanning out east of them from
  North Ave (top) toward Division St, with Elston Ave on its east side. A string of dark cars stands on a middle track
  and rust-colored work equipment on the easternmost. A billboard on a pole (dark, with a long shadow) and a light tower
  stand at the yard's north-east corner. A sign bridge crosses the Kennedy about 260 m south of North Ave. No signal
  bridge crosses the tracks.
- **Taken for the model:** the yard's outline (it matches the LiDAR's edge), where the cars stand, and their colors.

### naip-2019-north-ave-yard-osm-tracks.jpg
- **Source:** the same aerial with OpenStreetMap's Union Pacific tracks drawn over it (red: main tracks; yellow: yard,
  siding and spur tracks), queried through the Chicago Cityscape CLI (`cli/overpass.php`) on November 27, 2026.
- **Author / license:** aerial as above; track data © OpenStreetMap contributors, ODbL.
- **What it shows:** that OSM's yard tracks line up with the aerial. These ways are the ones in `NORTH_AVE_YARD_TRACKS`.

### lidar-2022-height-north-ave-yard.png
- **Source:** Cook County's 2022 LiDAR, Illinois State Geological Survey image services
  https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer and
  `Elevation/IL_Cook_DSM_2022`, fetched with `exportImage` (32-bit float, US survey feet x 0.3048006096) at 0.5 m over
  the yard. It's drawn as the bare earth in gray (179-184.5 m NAVD88, lighter is higher), with the surface's height above it in
  red (up to 6 m) and yellow (above 6 m). Tracks from OSM (cyan: main; yellow: yard), roads (magenta: the Kennedy;
  green: streets).
- **Author / license:** Cook County / ISGS, public data.
- **What it shows:** the yard is level with the main line, 2.3-2.6 m above Elston Ave, and its east edge drops steeply
  to the street. Red streaks of 3-5 m on the middle tracks are standing cars. The structure at the north-east corner
  rises 10-21 m (the billboard and the light tower). The streak across the Kennedy is its sign bridge (7-9 m).
- **Taken for the model:** the yard's height against the main line (182.5-182.9 m against 182.9-183.1 m, so 0.3-0.5 m
  lower), the street beside it (179.6-180.3 m), and the east edge (`OUTER`, where the bare earth falls 1 m below the main
  line, traced every 28 m). Cross-sections were also sampled with `~/.claude/skills/cook-county-lidar/scripts/lidar_profile.py`
  at 41.9050, 41.9068, 41.9082 and 41.9095 N.
