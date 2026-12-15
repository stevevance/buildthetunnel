### O'Hare Terminal 1 (`ohare-terminal-1`, Dev Map, droplet, 2026-12-13)

- `model-library/ohare-terminal-1/ohare-terminal-1.js`: Jahn's headhouse (one glass barrel vault, 44.6 m span, curb canopy), Concourse B (vault, stinger, B22 walkway) and Concourse C (vault, half-dome ends), with 50 retracted jet bridges (`jetBridges`, default true). 35,129 triangles, 7 materials.
- Footprints from OSM (B way 163500101, C rel 13749364, T1 rel 20666733, connector way 163500130). Heights from 16 LiDAR sections; y = 0 is the departures curb, 202.9 m NAVD88; the apron is y = -4.15.
- Boundary: T1 ends at Terminal 2's north-west wall (way 163500141); the T1-T2 connector is drawn here, stopped 0.3 m short of that wall.
- C's vault crest (y 10.3) rests on one section; four others read 2.6 m lower (likely returns through the glass). The 2018 DEM is bare earth, so it couldn't check this.
- No Chrome on the droplet: the stills come from a Node rasteriser (`model-library/ohare-terminal-1/refs/render.mjs`), the GLB from GLTFExporter in Node, without its two canvas textures. scene-lint couldn't run (no Chrome) and needs a run on the Mac.
- Not drawn: B23/B24 bridges (no structure reaching them in OSM), OSM's 100-200 m "jet_bridge" ways west of C's south end, and the B-C tunnel (nothing above ground).

# O'Hare Terminal 1 (`ohare-terminal-1`): sources

All photos are from Wikimedia Commons, saved at 1600 px on the long side (fetched 2026-12-13 with `commons.mjs`).
Nothing outside the allowed list was used (no Google Maps, Nearmap or Mapillary; nothing in `private/`).

| File | URL | Author | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| Concourse_B.jpg | https://commons.wikimedia.org/wiki/File:Concourse_B.jpg | commonsabhay | CC BY-SA 4.0 | 2021-06-12 | The headhouse's north end from the approach road | Headhouse exterior: white-ribbed glass vault over a blue-grey curtain wall with a white grid |
| ORDGateB4B5.jpg | https://commons.wikimedia.org/wiki/File:ORDGateB4B5.jpg | Yonikasz | CC BY-SA 4.0 | 2015-09-07 | Concourse B from the apron at dusk (gates B4/B5) | Concourse elevation: long low glazed wall, white mullion grid, jet bridges |
| OHareAirportAirplanes.jpg | https://commons.wikimedia.org/wiki/File:OHareAirportAirplanes.jpg | Raysonho @ Open Grid Scheduler | CC0 | 2018-10-29 | Concourse end and gates from the apron | The glazed half-dome at a concourse end (the apses), bridge colour |
| Concourse_C_from_1991.jpg | https://commons.wikimedia.org/wiki/File:Concourse_C_from_1991.jpg | PhillipC | CC BY 2.0 | 1991 | Concourse C interior | White steel ribs and lattice, glazed vault, clerestory glazing |
| Concourse_B_Chicago_O_Hare_airport.jpg | https://commons.wikimedia.org/wiki/File:Concourse_B,_Chicago_O%27Hare_airport.jpg | Dllu | CC BY-SA 4.0 | 2016-01-10 | Concourse B interior | Vault rhythm: glass panels between white ribs, opaque lower bands |
| O_Hare_Terminal_1.jpg | https://commons.wikimedia.org/wiki/File:O%27Hare_Terminal_1.jpg | (not given) | CC BY-SA 3.0 | — | Concourse interior | Colours (white steel, blue-grey glass) |
| Terminal_1_chicago.jpg | https://commons.wikimedia.org/wiki/File:Terminal_1_chicago.jpg | Vmzp85 | CC BY-SA 3.0 | 2009-05-03 | Plan diagram of Concourses B and C | Layout check against OSM (B with the stinger, C an island) |
| OHare_8759116920_.jpg | https://commons.wikimedia.org/wiki/File:OHare_(8759116920).jpg | DearEdward | CC BY 2.0 | 2013-05-20 | Vault interior | Rib spacing and section shape |
| O_Hare_Airport_in_the_morning.jpg | https://commons.wikimedia.org/wiki/File:O%27Hare_Airport_in_the_morning.jpg | Nick Navarro | CC BY-SA 4.0 | 2017-03-19 | Concourse C interior by C25 | Vault with skylight bands |
| O_Hare_airport_Terminal_1_Concourse_C.jpg | https://commons.wikimedia.org/wiki/File:O%27Hare_airport_Terminal_1_Concourse_C.jpg | Ndshankar | CC BY-SA 4.0 | 2015-08-01 | Concourse C interior | Vault framing (the lattice texture) |
| O_Hare_International_Airport_passenger_terminal_Chicago_Illinois_LCCN2011634491.tif | https://commons.wikimedia.org/wiki/File:O%27Hare_International_Airport_passenger_terminal,_Chicago,_Illinois_LCCN2011634491.tif | Carol M. Highsmith | Public domain | 1980-2006 | Concourse interior | Vault and clerestory proportions |
| O_Hare_International_Airport_passenger_terminal_Chicago_Illinois_LCCN2011634499.tif | https://commons.wikimedia.org/wiki/File:O%27Hare_International_Airport_passenger_terminal,_Chicago,_Illinois_LCCN2011634499.tif | Carol M. Highsmith | Public domain | 1980-2006 | Concourse interior | Same |
| O_Hare_International_Airport_Terminal_1_Gate_C.jpg | https://commons.wikimedia.org/wiki/File:O%27Hare_International_Airport_Terminal_1_Gate_C.jpg | 李元顥 | Public domain | 2009-07-02 | Concourse C interior | Same |
| Chicago_O_Hare_International_Airport.jpg | https://commons.wikimedia.org/wiki/File:Chicago_O%27Hare_International_Airport.jpg | flickr user 15216811@N06 | CC BY 2.0 | 2011-08-02 | Concourse interior with the Brachiosaurus | White steel and glazing |

The photos are mostly interiors; the exterior roof forms come from the LiDAR, the three exterior photos and the
interior views of the vaults' structure. No aerial or oblique photo was used.

## Data

| File | Source | What the model took |
|---|---|---|
| osm-terminals.ql, osm-rels.ql | OpenStreetMap via `sudo /usr/local/bin/overspan`, 2026-12-13 (ODbL) | Footprints: way 163500101 (B), relation 13749364 (C), relation 20666733 (Terminal 1), way 163500130 (connector); gate nodes; jet_bridge ways (headings); way 1145441815 (B22 walkway) |
| osm-t1.json, osm-plot.png | Made by `osm-t1.mjs` from the Overpass result | The outlines in local metres about [-87.9060, 41.9790], simplified to 1.5 m, and a plan plot |
| lidar-sections.csv | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022` getSamples (by `lidar.mjs`, sections in `sections.json`) | Every height in the header's MEASURED list |
| lidar-sections-2018.csv | ISGS `Elevation/IL_Cook_DEM_2018` (`sections-2018.json`) | Nothing: it is bare earth here (roofs read as ground), so it couldn't check the glass vaults' low returns |

## Scripts (generators)

- `osm-summary.mjs`, `osm-t1.mjs`: the OSM ways and outlines; `gen-gates.mjs`: the GATES table.
- `lidar.mjs`: the LiDAR sections; `commons.mjs`: the Commons list and downloads; `sheet.py`: contact sheets.
- `test-build.mjs`: builds the module in Node and checks counts, materials, NaNs and the bbox.
- `render.mjs`: the stills (a Node software rasteriser; no Chrome on the droplet); `export-glb.mjs`: the GLB and sidecar.
