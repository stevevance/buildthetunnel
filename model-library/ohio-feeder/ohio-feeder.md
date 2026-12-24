# Ohio St feeder: sources

| File | What | Source | License |
|------|------|--------|---------|
| `osm-2026-11-27.json` | The feeder's roadways (motorway_link ways), the bridge outlines (man_made=bridge 952531424, 1076443034), the UP North and the old yard's tracks, nearby streets | OpenStreetMap via Overpass (Chicago Cityscape CLI), 2026-11-27 | ODbL, (c) OpenStreetMap contributors |
| `lidar-eastbound.csv`, `lidar-westbound.csv` | Profiles every 4 m along each roadway: `dist_m, lon, lat, dtm_m, dsm_m` (m NAVD88) | Cook County 2022 LiDAR, ISGS `Elevation/IL_Cook_DTM_2022` and `Elevation/IL_Cook_DSM_2022` ImageServers, sampled with the cook-county-lidar skill | Public (ISGS) |
| `lidar-cross-87.6455.csv`, `lidar-cross-87.6435.csv`, `lidar-cross-87.6400.csv` | North-south cross-sections every 1 m at those longitudes (the west fill, the bridge west of the river, east of it): the deck's width | Same | Public (ISGS) |
| `lidar-xr.csv` | Across the river span at mid-river (-87.6420), every 1 m: the deck and the water | Same | Public (ISGS) |
| `lidar-x7474.csv`, `lidar-x7482.csv`, `lidar-x7490.csv`, `lidar-x7500.csv` | Across the cut west of the UP North at those longitudes (-87.6474 etc.): its walls, bottom and the ground beside | Same | Public (ISGS) |
| `lidar-hal.csv`, `lidar-mil.csv` | Along Halsted St and Milwaukee Ave over the cut: their bridge decks and the ground under them | Same | Public (ISGS) |

Milwaukee Ave's bridge (rebuilt 2026-12-24, after Steven's note that it was poor and has an arc):

| What | Source | License |
|------|--------|---------|
| Its outline, skew, lanes, bike lanes and sidewalks | Cook County 2025 orthophoto (`CookOrtho2025`), measured, not copied here | Cook County |
| Its outline and the cut's walls | OpenStreetMap ways 992397457, 992397454, 992397455, 1491644994, 952531427, read 2026-12-24 | ODbL |
| Its arc (crest about 2 m over the street, north-west of the middle) | `refs/lidar-mil.csv` | Public (ISGS) |
| Steel girders, concrete deck, 3 main spans and 1 approach span, 92 m long, 22.4 m wide, 56 degrees of skew, 1959, rebuilt 1998 | National Bridge Inventory, structure 016109400000000 (USDOT NTAD) | Public domain |
| The parapet and its mesh fence | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Milwaukee_Ave_at_Ohio_St_feeder_ramp_-_August_2025.jpg), AlphaBeta135 (`../chicago-blue-highrises/refs/`) | CC BY 4.0 |

The deck is drawn in the street's asphalt color to match the rest of Milwaukee Ave (Steven, 2026-12-24); the real one is bare concrete.

The white posts in that photo start past the bridge's north-west end, so there are none on the deck. The inventory's 20.4 m
longest span doesn't fit three spans on the two walls seen in the aerial, so there may be another pier.

No photographs were used for the rest: the pier positions, the columns, the girders' depth and colour, the parapets and the lane
paint are assumed.
