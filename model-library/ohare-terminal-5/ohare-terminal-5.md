### O'Hare Terminal 5 (`model-library/ohare-terminal-5/ohare-terminal-5.js`, Dev Map, standalone) — 2026-12-13, droplet

- Concourse M as it stands today: the headhouse, its departures hall, the NW leg, the original south concourse and the 2022 East Concourse extension (the L's bar and north pier), all inside OSM relation 20178000. It does not include the T5 garage, ATS, roadways, the curb canopy, the towers, the Hyatt Place or aircraft.
- y = 0 is the departures curb deck, 202.72 m NAVD88; apron at y -4.53 (198.19 m). Walls run down to y -10.9 for the sunken landside road.
- Heights come from the 2022 LiDAR: side roofs 8.5-8.7 m, glazed-vault spines 13.3 m, headhouse 13.5 m, hall 13.5-22 m along its length, expansion 10-15.7 m (above the apron). The pier's north end was still under construction in the 2022 DSM, so it's drawn from the outline and the 2024 aerials.
- 25 retracted jet bridges (InstancedMesh, one per OSM gate position, MARS pairs merged; `jetBridges` option, default true), 63 rooftop units (`rooftopUnits`), 146 hall mullion fins.
- 7,698 triangles, 10 materials; lint: no issues. GLB and sidecar are in model-library/ohare-terminal-5/stills/.
- Exports: buildOhareTerminal5, OHARE_TERMINAL_5_CENTRE, OHARE_TERMINAL_5_BBOX, ohareTerminal5Site, ohareTerminal5BuildingFootprints(origin, { jetBridges }).
- Open: the expansion's white swept roof is simplified to a two-pitch white roof. No CDA renderings were available to check it.

# O'Hare Terminal 5: sources

Model: `model-library/ohare-terminal-5/ohare-terminal-5.js` (generated: `python3 -I model-library/ohare-terminal-5/refs/gen_module.py refs/ohare-terminal-5
model-library/ohare-terminal-5/refs/template.js model-library/ohare-terminal-5/ohare-terminal-5.js`). Nothing outside the allowed sources was used: no Google
Maps in any form, no Nearmap, no Mapillary. No Chicago Department of Aviation renderings were supplied (`private/` is
empty) and none were fetched.

## Data

| File | Source | License | Date | What the model took from it |
|---|---|---|---|---|
| `osm.json` (query `osm.ql`), `rings.json` | OpenStreetMap via Overpass (`sudo /usr/local/bin/overspan`) | ODbL | 2026-12-13 | Relation 20178000 "Terminal 5 - International" (stitched outer ring, the footprint); the M gate nodes (33, merged to 25 positions); the T5 garage (relation 17707833) only to check it's excluded |
| `lidar-grid.csv`, `lidar-heights.png` (`lidar_grid.py`) | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServers (getSamples) | public | spring 2022 | 8 m grid of roof heights over the outline; apron datum 198.19 m NAVD88 (DTM median outside) |
| `lidar-cross.csv`, `lidar-frontage.csv` (`lidar_cross.py`) | same | public | spring 2022 | 1.5-2 m sections across the concourses, pier, headhouse and the frontage: side roofs, spines, hall, curb deck (202.72 m) |

## Photos (Wikimedia Commons; saved at no more than 1600 px)

| File | URL | Author | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| wm-1.jpg | https://commons.wikimedia.org/wiki/File:Ohareterminal5.jpg | Mcshadypl (en.wikipedia) | Public domain | 2000s | Concourse M interior: the central corridor under a glazed barrel vault on white trusses | The spine: clerestory and glazed vault |
| wm-2.jpg | https://commons.wikimedia.org/wiki/File:Terminal_5_chicago.jpg | Vmzp85 | CC BY-SA 3.0 | 2009-05-03 | Schematic plan of Terminal 5 (pre-expansion) | Plan logic only (headhouse at the point, two legs) |
| wm-3.jpg | https://commons.wikimedia.org/wiki/File:ORD_as_seen_from_AA1984_5-17-2023.jpg | Mahargg | CC BY-SA 4.0 | 2023-05-17 | O'Hare from the air, too far to use | Nothing |
| wm-4.jpg (crops `crop4*.jpg`) | https://commons.wikimedia.org/wiki/File:At_Chicago_2024_107.jpg | Mike Peel (www.mikepeel.net) | CC BY-SA 4.0 | 2024-07-25 | Aerial from the northwest: the headhouse, the departures hall's long glazed front and rising roof, the NW leg with its light central ridge, the new T5 garage | Hall form and glazing, the spine reading as a light ridge, flat side roofs with equipment |
| wm-5.jpg (crops `crop5*.jpg`) | https://commons.wikimedia.org/wiki/File:At_Chicago_2024_108.jpg | Mike Peel (www.mikepeel.net) | CC BY-SA 4.0 | 2024-07-25 | Aerial from the north: the whole of T5 with the 2022 East Concourse extension | The expansion's white swept pier roof and tan lower walls; the bar's flat roof; that the pier is complete (2024) |
| wm-6.jpg | https://commons.wikimedia.org/wiki/File:Terminal_5_Concourse,_Chicago_O%27Hare_International_Airport,_Chicago,_IL_(54599542592).jpg | Warren LeMay | CC BY-SA 4.0 | 2025-05-17 | New concourse interior (white sculpted columns, full-height apron glazing) | Expansion walls: glazing band (texture) |
| wm-7.jpg | https://commons.wikimedia.org/wiki/File:Terminal_5_Entrance_Hall,_Chicago_O%27Hare_International_Airport,_Chicago,_IL_(54600736135).jpg | Warren LeMay | CC BY-SA 4.0 | 2025-05-17 | The departures (entrance) hall: tall gridded glass wall to the curb, trussed roof with two long skylights | Hall curtain wall, mullion spacing (about 1.5 m, assumed from the photo), the two skylight strips |
| wm-8.jpg, wm-9.jpg | https://commons.wikimedia.org/wiki/File:Terminal_5_Concourse,_Chicago_O%27Hare_International_Airport,_Chicago,_IL_-_54600735990.jpg ; https://commons.wikimedia.org/wiki/File:Terminal_5_Concourse,_Chicago_O%27Hare_International_Airport,_Chicago,_IL_-_54599542307.jpg | Warren LeMay | CC BY-SA 4.0 | 2025-05-17 | Concourse interiors after the renovation | Nothing measurable (context) |
| wm-10.jpg, wm-11.jpg | https://commons.wikimedia.org/wiki/File:Terminal_5,_O%27Hare_International_Airport_(ORD),_Chicago,_Illinois_(USA)_(48867913747).jpg ; https://commons.wikimedia.org/wiki/File:Chicago_O%27Hare_International_Airport_(KORD)_-_Terminal_5_(48867913602).jpg | Charles from Port Chester, New York | CC BY 2.0 | 2019-07-06 | Concourse M from the apron (pre-expansion): light panels with a glazing band | Concourse wall colour and banding (texture) |

`photos-sheet.jpg`, `photos-sheet-2.jpg`, `crops-a.jpg`, `crops-b.jpg` are contact sheets of the above (same licenses).

## Text sources (facts only)

- City of Chicago / CDA press release, 31 January 2023, as reprinted by AviationPros
  (https://www.aviationpros.com/airports/press-release/21294194/...): the L-shaped East Concourse extension, ten new
  wide-body gates (nine MARS), about 350,000 sq ft added and 750,000 renovated, HOK and Muller & Muller, opened in
  phases June 2022 to January 2023. Used for scope and dates only.

## Not obtained

- CDA Terminal 5 expansion renderings: none were in `private/`, and none were fetched.
- No openly licensed close photo of the expansion's exterior was found, so the pier's roof is shaped from the LiDAR
  plus the 2024 aerials (wm-4, wm-5). Flickr wasn't searched (no API key here). Commons did not return HTTP 429.
