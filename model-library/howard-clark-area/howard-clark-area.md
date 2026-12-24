- **Howard/Clark area** (`model-library/howard-clark-area/howard-clark-area.js`, 2026-12-06): the 119 buildings round the Howard/Clark stop for the
  film's ending, from OSM footprints (via the city layer) and 2022 Cook County LiDAR heights per building. Types inferred
  from size, height and frontage: courtyard flats and three-flats (brick, limestone base and coping, sills), gabled
  houses, garages, shopfronts on Howard and Clark/Chicago Ave, the shopping centre's three big boxes, the 51 m tower at
  Chicago Ave in Evanston. 60,961 triangles, 14 materials, windows instanced. Facades assumed (no photos used); no
  building names (Overpass was unreachable from the droplet). `{ film: true }` sets every building on y = 0.
  Site = the building footprints only; howardClarkSite()'s area is excluded. GLB in model-library/howard-clark-area/stills/.

# Howard/Clark area: sources

| File | Source | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| osm-corridor.json | OpenStreetMap, as stored in the film's city layer (assets/city-corridor.js, built by tools/build-corridor.mjs from Overpass) | OpenStreetMap contributors | ODbL | November 2026 | 147 building footprints within 280 m of the station, with OSM's heights | The footprints (119 kept) |
| heights.json (lidar_heights.py) | ISGS `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022` ImageServer getSamples | Illinois State Geological Survey / Cook County | public | 2022 survey, sampled 2026-12-06 | Roof (DSM median of up to 9 interior points) and ground (lowest DTM point 3 m outside) per footprint | Every building's height and ground level |
| osm.ql | Overpass query for names and tags | — | — | — | Not used: the droplet's `overspan` needs sudo, which this run's permissions refused; overpass-api.de answered 406 then "at capacity", overpass.kumi.systems returned no JSON | Nothing |
| refs/cook2025-osm-model-overlay.jpg | CookOrtho2025 ImageServer exportImage, EPSG:3435, 1640 x 1640 ft; the extent returned is the extent asked for | Cook County | public | 2025; fetched 2026-12-23 | The area from above, with OSM's outlines (yellow) and the model's (red, numbered by index in parts/footprints.js) | Research only so far: roof colors and positions |
| refs/415-howard-from-howard-station-2007-schumin.jpg | https://commons.wikimedia.org/wiki/File:Skokie_Swift_at_Howard_(50287104953).png | Ben Schumin | CC BY-SA 2.0 | 2007-12-27 | At top left, a corner of 415 Howard: white grid, wide blue-green windows, gray panel strips, balconies | Research only so far |
| refs/cta-howard-yard-2005-tower.jpg | https://commons.wikimedia.org/wiki/File:20050513_31_CTA_Howard_St._yard_(10196740264).jpg | David Wilson | CC BY 2.0 | 2005-05-13 | CTA's Howard Tower, a tan block building in the yard (not in the model) | Research only so far |
| private/evanston-gateway-rendering-2018.jpg, private/evanston-gateway-aerial-rendering-2018.jpg | Developer's renderings, as published at https://evanstonnow.com/100-chicago-project-approved-by-city-panel/ | Harrington Brown / Level Architecture | not open | March 2018 | 100 Chicago Ave from the south-east, and the site from above; at the right edge, the corner of a red brick building with stone bands | Research only so far. An earlier design than the one built |
| private/evanston-gateway-elevations-level.jpg | https://levelincorporated.com/images/uploads/work/_lbox/1005_elevations.jpg (from the page above) | Level Architecture | not open | 2021 | The Chicago Ave elevation | Every opening on that face, the parapets, the ribbed band, the penthouse; storeys fitted to LiDAR |
| private/evanston-gateway-finished-level-0085r.jpg | https://levelincorporated.com/images/uploads/work/_lbox/20230802_level_gateway_0085r.jpg | Level Architecture (photographer not named there) | not open; private reference allowed by Steven | August 2023, from the file name | The finished roof terrace | Pale gray-green metal on the penthouse, wood-look wall under its eave, pavers, planting, white parapet |
| (nothing saved) | Mapillary, sequence along Howard St, westbound | mly_ord02 | CC BY-SA unless marked otherwise (not checked per image) | 2018-08-12 | The fronts of 7, 29, 34, 35, 39, 53, 415's podium, the canopy at 57 | Materials and layout only, looked at once in Chrome (allowed by Steven for this task). Street-level reference: Mapillary contributors |
| refs/roofs.json (roof_colors.py) | cook2025-osm-model-overlay.jpg, above | Cook County | public | 2025 | The median color inside each outline | Roof colors |
| private/evanston-gateway-site-plan-level.jpg | https://levelincorporated.com/work/view/evanston-gateway | Level Architecture | not open | building completed 2023 | Site plan: the stepped Chicago Ave side, the row of trees between it and the track | Research only so far |

## Research, 2026-12-23 (built the same day: see the end)

- Outlines: all 119 match current OSM buildings. North to south the model is 1.000 of OSM, east to west 1.005: `lidar_heights.py`
  multiplies x by KF/KS where it should multiply by KS/KF. That is 0.7 m at 415 Howard and about 1.4 m at the shopping center.
- LiDAR (DSM less DTM at each point, metres): Evanston Gateway (#14) roof 14.4-15.2, higher parts 16-18.6; 415 Howard (#3) podium 11-14,
  tower roof 50, penthouse 53-54; Renaissance Lofts (#7) roof 21, penthouse 26-28, a strip at 8 on the south; #6 11.7; #11 12.1; #29 9.7.
- 415 Howard's tower is about 74 x 22 m on an 86 x 31 m podium, measured off the 2025 orthophoto.


In the 2026-12-06 build, no photos were used: no Wikimedia Commons or Flickr photo was fetched in this run, so facades are assumed. Nothing outside
MODELING.md's allowed list was used (no Google Maps, YoChicago, Mapillary or Nearmap).

Generators: `lidar_heights.py` (heights), `make-footprints.mjs` (writes model-library/howard-clark-area/parts/footprints.js),
`export-glb.mjs` (the GLB and its sidecar).

## Approved for the build (Steven, 2026-12-23)

Approved: all 11 details. The architect's photo of the finished Evanston Gateway may be used as private reference, never published. Don't add the trackside trees: keep the view open. If the budget runs short, drop 10's small items. The full list is `refs/DETAILS-2026-12-23.md`.

## Version 2, 2026-12-23: the approved details, built

40,233 triangles (from 60,961), 10 materials; the tier M check passes with no flicker. The older notes above describe version 1 where they differ.

- **Width:** `lidar_heights.py` now multiplies x by KS/KF. `heights.json` was recomputed from `osm-corridor.json`, not sampled again; type and height corrections are in `make-footprints.mjs`.
- **Double buildings fixed:** `howardClarkAreaSite()` now adds a 10 m square per courtyard (14 rings). The film drops a city box when its centre is inside a ring, and 14 courtyard buildings' centres weren't, so they were drawn twice.
- **Evanston Gateway (14):** the elevation's proportions give about 20 m to the parapet at the footprint's length, against LiDAR's 15 m roof; the model follows LiDAR.
- **415 Howard (3):** the 2018 street photos show a red-brown brick podium with stone bands, light screens and a metal canopy, so the podium is brick, not white.
- **523-525 Howard (35):** the dark green shopfront cornice comes from the 2018 rendering; the street photos show gray shopfronts.
- **Assumed:** see the module's header. Main ones: Gateway's track side, Howard openings and north end; the tower's bay count and balconies; the rears of 6, 11 and 54; doors, stoops, pumps, vents, chimneys, grime.
- **Not drawn:** signs, brands, artwork, trackside trees (Steven wants the view open), Gateway's second roof canopy, the bank's pitched roof.

## Version 2 approved (Steven, 2026-12-23)

Steven looked at the before-and-after sheet and the closing shot and approved it. Ready for the models gallery update (`model-library/TODO.md` item 23). Still open: a photo of Evanston Gateway's track side would settle its facade and its height (15 m by LiDAR, about 20 m on the drawing).
