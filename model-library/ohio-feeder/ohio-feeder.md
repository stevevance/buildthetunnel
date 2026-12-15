# Ohio St feeder: sources

| File | What | Source | License |
|------|------|--------|---------|
| `osm-2026-11-27.json` | The feeder's roadways (motorway_link ways), the bridge outlines (man_made=bridge 952531424, 1076443034), the UP North and the old yard's tracks, nearby streets | OpenStreetMap via Overpass (Chicago Cityscape CLI), 2026-11-27 | ODbL, (c) OpenStreetMap contributors |
| `lidar-eastbound.csv`, `lidar-westbound.csv` | Profiles every 4 m along each roadway: `dist_m, lon, lat, dtm_m, dsm_m` (m NAVD88) | Cook County 2022 LiDAR, ISGS `Elevation/IL_Cook_DTM_2022` and `Elevation/IL_Cook_DSM_2022` ImageServers, sampled with the cook-county-lidar skill | Public (ISGS) |
| `lidar-cross-87.6455.csv`, `lidar-cross-87.6435.csv`, `lidar-cross-87.6400.csv` | North-south cross-sections every 1 m at those longitudes (the west fill, the bridge west of the river, east of it): the deck's width | Same | Public (ISGS) |
| `lidar-xr.csv` | Across the river span at mid-river (-87.6420), every 1 m: the deck and the water | Same | Public (ISGS) |
| `lidar-x7474.csv`, `lidar-x7482.csv`, `lidar-x7490.csv`, `lidar-x7500.csv` | Across the cut west of the UP North at those longitudes (-87.6474 etc.): its walls, bottom and the ground beside | Same | Public (ISGS) |
| `lidar-hal.csv`, `lidar-mil.csv` | Along Halsted St and Milwaukee Ave over the cut: their bridge decks and the ground under them | Same | Public (ISGS) |

No photographs were used: the pier positions, the columns, the girders' depth and colour, the parapets and the lane
paint are assumed.
