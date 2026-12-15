### State/Lake station, rebuilt (2026-12-14, droplet, Dev Map)

- `model-library/state-lake-station/state-lake-station.js`: SOM's design (TranSystems; CDOT for the CTA; opening 2029), built to the June 2021 renderings. Exports `buildStateLakeStation`, `STATE_LAKE_STATION_CENTRE` [-87.627944, 41.88576], `STATE_LAKE_STATION_BBOX`, `stateLakeStationSite`, `stateLakeStationBuildingFootprints`; option `approaches` (the el 30 m past each canopy end, on by default).
- A 146 m glass vault on both platforms, with a bowl over State St on balconies; stairs and escalators on the State St sidewalks, four corner elevators, a flyover bridge, turnstiles and a kiosk; the Loop structure from x -103.5 to +103.5.
- Measured: deck top 6.5 m and grade 180.85 m NAVD88 (2022 LiDAR); Lake St 23.3 m between faces; State St faces at the corners (the bowl kept 1.2 m inside them).
- Assumed: track centres, girder depths, bent spacing (50 ft), platform 7.3 m wide at 7.45 m, canopy heights, stair, escalator and elevator positions. SOM's drawings weren't found.
- 34,580 triangles, 11 materials. Lint: no state-lake-station issues. Stills and GLB in model-library/state-lake-station/stills/.
- Not drawn: trains, sidewalks, the Lake Red Line entrances (where they join isn't shown in any source found).

# State/Lake station (rebuilt): sources

Model: `model-library/state-lake-station/state-lake-station.js`. Everything below comes from the allowed sources in MODELING.md. Nothing else was
used: no Google, Nearmap, Mapillary or YoChicago.

## Measurements (open data, kept here)

| File | URL | Author, license | Date | What it shows | What the model took |
|---|---|---|---|---|---|
| `osm.ql`, query only (the JSON was read from the tool output, not saved) | Overpass via `sudo /usr/local/bin/overspan` | OpenStreetMap contributors, ODbL | fetched 2026-12-14 | Loop 'L' tracks 1 and 2 on Lake St; State, Dearborn, Wabash and Lake centrelines; State St `maxheight` 13'4"; Lake Red Line subway entrances; `building=roof` ways | The el's line (lat 41.88575-41.88578), the curve east of x +106 (so the drawn el stops at +103.5), State St's clearance, the three old stair canopies in `stateLakeStationBuildingFootprints()` |
| `lidar-along.csv` | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServer getSamples | Illinois State Geological Survey / Cook County, public | 2022 flight, sampled 2026-12-14 | DSM - DTM along the el's middle line, Dearborn to Wabash, 2 m steps | Deck top 6.5 m above grade; grade 180.7-181.0 m NAVD88 (y = 0 at 180.85) |
| `lidar-cross-west.csv`, `lidar-cross-east.csv` | same | same | same | Lake St cross-sections at x -55 and +77 | Building faces at z -11.8 and +11.5; el deck about 8 m wide |
| `lidar-cross-state-s.csv`, `lidar-cross-state-n.csv`, `lidar-corner-s.csv`, `lidar-corner-n.csv` | same | same | same | State St cross-sections 50 m north and south, and along x at z = +-14 m | State St building faces at the four corners (the bowl kept 1.2 m inside them), curbs about +-10 m, CENTRE set midway between the faces |

## Design (not openly licensed: `private/`, used only for shape, pattern and materials)

| File | URL | Author | Date | What it shows | What the model took |
|---|---|---|---|---|---|
| `private/StateLake_Images_062021_4.jpg` | https://www.transitchicago.com/assets/1/6/MainFCKEditorDimension/StateLake_Images_062021_4.jpg | CTA / CDOT / SOM rendering | June 2021 | Aerial: the glass vault along Lake St and the bowl over State St | Vault and bowl in plan, the rib grid, the bowl's place over the intersection |
| `private/StateLake_Images__062021_1.jpg` | .../StateLake_Images__062021_1.jpg | same | June 2021 | Street view up State St (Chicago Theatre on the right) | The bowl's thin white rim, no columns in State St, stairs at the corners |
| `private/StateLake_Images_062021_2.jpg` | .../StateLake_Images_062021_2.jpg | same | June 2021 | Night street view: the vault's end, stairs rising along the sidewalk | Street stairs along the State St sidewalk with glass sides |
| `private/StateLake_Images_062021_3.jpg` | .../StateLake_Images_062021_3.jpg | same | June 2021 | Platform view across the tracks | Vault section, white eave tube, glass rails, open-tie deck |
| `private/StateLake_Images_062021_5.jpg` | .../StateLake_Images_062021_5.jpg | same | June 2021 | Balcony over State St | Balcony deck, glass rail, the bowl's edge |
| `private/StateLake_Images_062021_6.jpg` | .../StateLake_Images_062021_6.jpg | same | June 2021 | Platform interior: turnstiles, kiosk, vault ribs | Fare control on the balconies, the kiosk |

## Texts (facts only, not saved)

- CTA, "Mayor Lightfoot, CDOT and CTA unveil design..." (June 2021),
  https://www.transitchicago.com/mayor-lightfoot-cdot-and-cta-unveil-design-for-state-of-the-art-fully-accessible-new-state-and-lake-cta-station/ :
  platforms double the old width, balconies facing north and south over State St, four elevators at the corners of
  State and Lake, a walkway between the platforms, a full-coverage glass canopy.
- CTA, "Construction to begin in January..." (Dec 2025),
  https://www.transitchicago.com/construction-to-begin-in-january-on-new-fully-accessible-statelake-cta-station/ :
  closing 5 January 2026, opening 2029, columns removed from the intersection.
- ASCE Civil Engineering, "Chicago to rebuild 1895 elevated transit station..." (Aug 2021),
  https://www.asce.org/publications-and-news/civil-engineering-source/civil-engineering-magazine/article/2021/08/chicago-to-rebuild-1895-elevated-transit-station-in-central-business-district :
  480 ft canopy, bowl at State St, 10 ft prefabricated sections, the bowl carried on framing round the elevator shafts.
- ENR, "Advance work underway on $440M rebuild..." https://www.enr.com/articles/61304-advance-work-underway-on-440m-rebuild-of-chicagos-state-lake-l-station :
  eight-car platform, four elevators and two escalators, F.H. Paschen, TranSystems/SOM.
- Streetsblog Chicago (June 2021), https://chi.streetsblog.org/2021/06/28/new-state-lake-l-station-will-be-a-sleek-new-portal-to-the-loop :
  confirms the four corner elevators and the walkway.
- Not reachable: Block Club Chicago's article (HTTP 429), Dezeen (403), SOM's project page (404).

## Generator scripts (kept here)

- `views.mjs`: the stills (a copy of `model-library/city-hall/refs/views.mjs`, which is `tools/model-views.mjs` for the droplet).
- `export-glb.mjs`: the GLB, with counts before and after loading it back.
- `sheet.py`: 2x2 contact sheets for checking the stills.
- The LiDAR CSVs were made with the `cook-county-lidar` skill's `lidar_profile.py`.
