- **Thompson Center** (`model-library/thompson-center/thompson-center.js`, 2026-12-12, standalone for the Development Map). Built as it
  stands (Google's renovation keeps the form). Footprint from OSM way 230926922: its south-east face is a true arc,
  radius 114.1 m about a point 4 m east of the NW corner, and the LiDAR shows the sloped face is a cone about the
  same point (114.1 m at the 11.5 m colonnade top to 90.7 m at the 72.5 m roof, terraces at 30.5/49.5/68.5 m), so
  the model is the block's box cut by that cone. Rotunda 50 m across, cut by a plane falling SE from 93 to 76 m.
  Built in a block frame turned 1.15 degrees. Exports `THOMPSON_CENTER_BBOX` and
  `thompsonCenterBuildingFootprints()` (returns [lon, lat] rings, not local metres like lake-shore-400's). No
  Dubuffet, no parking. 2,886 triangles, 12 materials. Curb lines assumed (roadway widths).

# Thompson Center: sources

James R. Thompson Center, 100 W Randolph St (model: `model-library/thompson-center/thompson-center.js`). Nothing outside MODELING.md's
allowed list was used: no Google Maps in any form, no Nearmap, no Mapillary.

## Photos (Wikimedia Commons, about 1600 px)

| File | URL | Author | License | Date | What it shows / what the model took |
|---|---|---|---|---|---|
| wm-1.jpg | https://commons.wikimedia.org/wiki/File:Chicago_in_2022_James_R._Thompson_Center_(52064234518).jpg | Chris Rycroft from Madison, Wisconsin, United States | CC BY 2.0 | 2022-03-25 | Plaza and the sloped SE face (B&W): the tiers, the colonnade band, planters on the plaza |
| wm-2.jpg | https://commons.wikimedia.org/wiki/File:Chicago_in_2022_Red_pillars_outside_the_James_R._Thompson_Center_(52059548552).jpg | Chris Rycroft from Madison, Wisconsin, United States | CC BY 2.0 | 2022-03-23 | The colonnade: round salmon-red columns, the sloped glass behind, salmon storefront frames |
| wm-3.jpg | https://commons.wikimedia.org/wiki/File:Chicago_-_James_R._Thompson_Center_(2654042072).jpg | Filippo Diotalevi from London, United KIngdom | CC BY 2.0 | 2008-07-02 | The atrium looking up to the skylight: rings and radial ribs (skylight texture) |
| wm-4.jpg | https://commons.wikimedia.org/wiki/File:1_D4C6804_(19425391115).jpg | Scott L from Los Angeles, United States of America | CC BY-SA 2.0 | 2015-06-09 | The colonnade on Clark St: the salmon-and-white checkered band on top, column spacing |
| wm-6.jpg | https://commons.wikimedia.org/wiki/File:DSC1901_(27338427225).jpg | Boris Kasimov from Toronto, Canada | CC BY 2.0 | 2016-05-21 | The SE face in colour: blue-grey glass, white floor bands, the base's salmon and white panels |

## Data (the agent's own)

| File | Source | What it gave |
|---|---|---|
| osm.json, osm-streets.json | OpenStreetMap via `cli/overpass.php` (ODbL): way 230926922 and the street centrelines | Footprint (the arc fits a circle of 114.1 m, residual < 0.1 m), wall lengths, street centrelines |
| lidar-grid.csv, lidar-heights.png | 2022 Cook County LiDAR, ISGS `IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` image services, 2.5 m grid (`lidar-grid.py`) | Ground 180.8 m NAVD88; roof 72.5 m; rotunda 50 m across, 76-93 m |
| lidar-radial.csv | Same services, 0.75 m steps along bearings 30/45/60 degrees from the arc centre | The sloped face's profile and the terraces at 30.5, 49.5 and 68.5 m |
| export-glb.mjs | Adapted from model-library/division-orleans/refs/export-glb.mjs | GLB export and load-back count |

The Dubuffet sculpture in several photos is left out of the model (artwork).
