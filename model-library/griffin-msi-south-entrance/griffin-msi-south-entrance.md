- **Griffin MSI South Portico entrance** (`model-library/griffin-msi-south-entrance/griffin-msi-south-entrance.js`, dev map only, standalone; 2026-12-03, droplet).
  RAMSA's $22M Driehaus Foundation South Portico (broke ground 2026-10-13, due 2027-12), drawn finished in the light
  "proposed" look: 8 context columns, the entablature and pediment, a glass wall behind the columns, rebuilt steps, a +1.3 m
  terrace with a 23-table cafe on two wings, and a glass elevator from the plaza. Exports `buildGriffinMsiSouthEntrance`,
  `GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE` [-87.58291, 41.7899] and `GRIFFIN_MSI_SOUTH_ENTRANCE_BBOX`
  [-87.583175, 41.789823, -87.582645, 41.790067]. No footprints function, so the basemap's museum stays. Width and front line
  from OSM; levels from the 2022 LiDAR. The columns, glass wall, terrace layout and elevator are assumed (no renderings
  read). 3,880 triangles, 8 materials, 8 meshes. Stills: `model-library/griffin-msi-south-entrance/stills/`. No GLB yet.
  The porch, columns and glass wall sit inside the OSM footprint, so the basemap's museum box may hide them on the map.

# Griffin MSI South Portico entrance: sources

No images were saved: no openly licensed photo or rendering was fetched, and the RAMSA/Alden Studios rendering in the
Sun-Times was not viewed or stored.

| Source | URL / file | Publisher, licence, date | What it shows | What the model took |
|---|---|---|---|---|
| OpenStreetMap, way 24826230 | `osm` query `msi.ql` (via `overspan`, 2026-12-03) | OSM contributors, ODbL | The museum's outline, including the south portico's projection | The portico's width (33 m, lon -87.58311 to -87.58271) and front line (lat 41.79002); the arm's wing line (lat 41.790055) |
| Cook County 2022 LiDAR, ISGS DTM + DSM | `lidar-ns.csv` (line at lon -87.58291, lat 41.7906 to 41.7893, every 2 m) | Illinois State Geological Survey, public | Ground and surface heights through the portico, steps and basin | Plaza 178.7 m NAVD88 (y 0), landing +1.3, porch +2.4, pediment apex about +24 at the front, the basin's edge about 21 m south of the portico |
| Chicago Sun-Times, Oct. 13, 2026 | https://chicago.suntimes.com/2026/10/13/chicago-park-district-griffin-msi-welcome-hall-too-big-supporting-project | Sun-Times (news; text only) | The project: $22M, RAMSA, Driehaus Foundation South Portico, terrace, cafe, elevators, lobby; granite treads of the centre steps being removed; due December 2027 | The programme only; no dimensions |

Nothing outside MODELING.md's allowed list was used (no Google, Nearmap or Mapillary).
