### Old Main Post Office (model-library/old-post-office/old-post-office.js), 2026-12-06

- The 1932 GAPW building, Canal St to the river, Van Buren to Harrison: the 12-storey main block (roof 55.5 m), four
  corner towers (67.5 m), the river wing (32.5 m) with two small towers, the central east pavilion, the north light court.
  Heights from the 2022 LiDAR over a 183.5 m NAVD88 street; footprint from OSM's building parts.
- The Congress Pkwy / Eisenhower passage is open (32 m wide, 7.5 m clear) on the film's two carriageways; the track
  undercroft (x -11..34 m from Canal, 6.5 m clear, columns) is open at Van Buren and Harrison. The film draws the tracks
  at street level, so the undercroft is too (the real tracks are 6 m lower).
- Rooftop park (lawn, ring and cross paths, planters, ~90 trees as InstancedMesh) and nine penthouses; layout assumed.
- Window grid is a canvas texture (bay 3.05 m, floor 4.36 m) with pier relief as instances.
- 13,486 triangles, 14 materials, 525 instances; builds in ~45 ms. GLB: model-library/old-post-office/stills/old-post-office.glb.
- Not modeled: the structures south of Harrison (another block), interiors, signage, the riverwalk.

# Old Main Post Office: sources

Model: `model-library/old-post-office/old-post-office.js`. Everything below is from the allowed list in MODELING.md; nothing else was used.

## Photos (Wikimedia Commons, saved at 1600 px)

| File | URL | Author | License | Date | Shows | Taken for the model |
|---|---|---|---|---|---|---|
| commons-ibw-2022.jpg | https://commons.wikimedia.org/wiki/File:Ida_B._Wells_Dr_entering_Old_Post_Office_-_Chicago,_IL_-_April_2022.jpg | AlphaBeta135 | CC BY 4.0 | 2022-04-21 | West face over the expressway portal | Pier/window-strip rhythm, plain base, portal |
| commons-seacow-2022.jpg | https://commons.wikimedia.org/wiki/File:Old_Post_Office_Chicago_2022.jpg | Sea Cow | CC BY-SA 4.0 | 2022-10-22 | East side from the Congress Pkwy bridge | Corner towers, central east pavilion, lower river wing |
| commons-willis-2010.jpg | https://commons.wikimedia.org/wiki/File:Old_Chicago_Main_Post_Office_viewed_from_the_Willis_Tower_in_2010.jpg | vincent desjardins | CC BY 2.0 | 2010-06-09 | Roof from Willis Tower (before the park) | Roof layout, tower penthouses, wing |
| commons-river-2014.jpg | https://commons.wikimedia.org/wiki/File:Chicago_-_Chicago_River_-_United_States_Post_Office.jpg | HaSt | CC BY-SA 4.0 | 2014-09-11 | South-east corner from the river | South tower, river wing and its small towers |
| commons-conkis-0462.jpg | https://commons.wikimedia.org/wiki/File:Old_Chicago_Main_Post_Office_0462.jpg | James W. Conkis | CC BY-SA 4.0 | 2018-10-03 | Ground-floor detail during renovation | Not used (detail of hoardings) |
| commons-night-2025.jpg | https://commons.wikimedia.org/wiki/File:Old_Chicago_Main_Post_Office,_Winter_at_night.jpg | Spatms | CC BY-SA 4.0 | 2025-11-10 | West face at night from the Eisenhower | Window grid (11 floors over the base), portal width and height |

Credits fetched by `fetch_commons.py`. `private/sheet-refs.jpg` is a contact sheet of these.

## Measurement

- **2022 Cook County LiDAR**, ISGS `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022` image services, sampled
  on a 4 m grid by `lidar_grid.py` → `lidar-grid.json`; text raster `lidar-text.txt` (by `city_probe.py`).
- **OpenStreetMap** (© OpenStreetMap contributors, ODbL), through the film's own city layer (`assets/city.js`,
  `assets/city-wide.js`, built by `tools/build-city.mjs`): the post office's building parts, Congress Pkwy's two
  carriageways, Van Buren, Canal and Harrison. `city-near.json` (by `city_probe.py`, `city_probe2.py`). Overpass
  itself (`overspan`) could not be run from this session.

## Not used

The Chicago Landmarks designation report and the Plan Commission / PD documents for the 601W renovation were not
fetched (time); the park's layout is therefore assumed, not drawn from a plan.
