# Low Line references

For `model-library/low-line/low-line.js` (the old C&NW industrial track from the north portal junction to Kinzie St).

| File | What it is | Source | License |
|------|------------|--------|---------|
| `lidar-profile-kinzie-to-feeder.png` / `.csv` | Bare earth (DTM) and surface (DSM) every 4 m along OSM way 56629618 and on to the Ohio St feeder ramp, Kinzie St to 470 m north | Cook County 2022 LiDAR, ISGS `Elevation/IL_Cook_DTM_2022` and `Elevation/IL_Cook_DSM_2022` ImageServers, sampled with the `cook-county-lidar` skill's `lidar_profile.py`, 2026-11-27 | Public data (ISGS / Cook County) |

OpenStreetMap ways used (queried 2026-11-27 through the Chicago Cityscape CLI, `cli/overpass.php`; (c) OpenStreetMap
contributors, ODbL):

| Way | Tags | Use |
|-----|------|-----|
| 56629618 | railway=disused, service=spur, usage=industrial, operator Union Pacific Railroad, electrified=no | Kinzie St to Grand Ave |
| 1018700022, 1567709421 | railway=disused, spur | Grand Ave north (on the film's own line, within 1 m) |
| 59196062 | railway=abandoned, spur | north of that, to the feeder ramp |
| 1567709422, 1567709425 | disused / abandoned spurs | the west leg at the junction (10 m west) |
| 1567709424, 1567709427, 1567709431 | disused / abandoned spurs | the east leg at the junction (11-15 m east) |
| 56629638, 685618719, 1017228279-86, ... | Geneva and UP Harvard Subdivisions, bridge=yes, layer=1 | Metra's bridges over the track north of Kinzie (not drawn) |
| 26297152, 1216093427 | West Grand Avenue (secondary) | the level crossing |
| 952707034 | West Hubbard Street | dead-ends at the track, under Metra's bridges |
| 56629623, 1286236043 | West Kinzie Street, North Jefferson Street | the south end |

No photographs were used (none needed for a plain track; Google Maps, YoChicago, Mapillary and Nearmap not consulted).

## One freight track (December 25, 2026)

The model now draws one track, on the route Steven approved: inside railroad parcel 17-09-112-019 (Cook County GIS, 2025 tax
parcels, class RR) from Kinzie St to Grand Ave, after OSM way 56630662, then to the right of the CrossTowner's north portal,
where the film's own freight track takes over. Points: `LOW_LINE_FREIGHT` in the film's `assets/low-line-route.js`. It starts about
75 m north of Kinzie St, because nearer the street the parcel lies inside the embankment model's fill (assumed, not surveyed). The old
route (way 56629618, along Jefferson St) and the west leg are gone.
