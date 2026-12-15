### randolph-east (2026-12-13, models droplet; Development Map, standalone)

- `model-library/randolph-east/randolph-east.js`: the north side of Randolph from One Pru to Harbor Point, one building deep. Nine buildings: One and Two Pru, Aon, BCBS, 340 on the Park, the Buckingham, Outer Drive East, North Harbor Tower and Harbor Point, with their podiums. 26 OSM rings.
- Exports `buildRandolphEast`, `RANDOLPH_EAST_CENTRE`, `RANDOLPH_EAST_BBOX`, `randolphEastSite`, `randolphEastBuildingFootprints` (26 rings).
- y = 0 is 181.0 m NAVD88, the lower-level grade. Upper Randolph is a deck 9-12 m higher, and the buildings rise from y = 0.
- Heights come from a 4 m LiDAR grid, using each roof's mode. Measured: Aon 344.4 (screen 351), One Pru 179.8, BCBS 224.4/236.6, 340 on the Park 212.8, Buckingham 128.2, ODE 110.5/99.5, NHT 166.1.
- Assumed: Two Pru's crown (pyramid to 282, spire to 303 m), Harbor Point 169.5 m and One Pru's mast 278 m. The LiDAR got too few returns on these.
- 2,485 triangles, 16 materials, 109 instanced Aon piers, ten 512 px facade textures. The GLB was exported in Node with flat colours in place of the textures.
- Lint: two FLICKER pairs, both between the film city layer's "MeshBasic #ffffff textured" facades at y = 2. Neither is this model's.
- Photos show BCBS in gray-blue glass, not black. Two Pru's chevron gables are not drawn.
- 2026-12-13 streak fix: split masses are now inset before they're clipped. Clipping first let the inset open a 0.25 m see-through slot down One Pru's south face (to 164.8 m) and a 0.28 m one behind Outer Drive East's slab. Now 2,499 triangles. The GLB is `model-library/randolph-east/stills/randolph-east-streakfix.glb`; the probe is `model-library/randolph-east/refs/probe-bcbs.mjs`.

# randolph-east: sources

Model: `model-library/randolph-east/randolph-east.js`, the north side of Randolph St from One Prudential Plaza to Harbor Point. Fetched
2026-12-13. Nothing came from Google Maps, Nearmap, Mapillary or any source outside MODELING.md's allowed list.

## Data

| File | Source | Licence | What the model took from it |
|---|---|---|---|
| `osm.ql`, `osm-buildings.json` | OpenStreetMap via Overpass (`sudo /usr/local/bin/overspan`), 2026-12-13 base | ODbL, © OpenStreetMap contributors | All 26 footprint rings (outlines and building:parts; way ids in the module's `R`), building names and addresses, the choice of buildings facing Randolph |
| `lidar-grid.csv` | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServer `getSamples`, a 4 m grid from -87.6241 to -87.6142, 41.88440 to 41.88595 (8,000+ points) | Public (Illinois State Geological Survey) | Every measured roof height, the grade datum (181.0 m NAVD88) and the Randolph deck (190-193 m) |
| `lidar-heights.txt` | The grid reduced per OSM way by `lidar_grid.py`: ground, percentiles and 3 m modes of DSM minus DTM | as above | The roof modes in the module header |
| `lidar-ascii.txt` | The grid printed in 10 m bands above 181.0 m by `lidar_ascii.py` | as above | Where roofs step: One Pru's lower east end (cut at lon -87.62306), Outer Drive East's taller Randolph slab and lower north wing (cut at lat 41.88485), Aon's central screen |

## Photos (Wikimedia Commons, saved at 1600 px; `commons.json` has the full metadata)

| File | URL | Author | Licence | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `wm-aon.jpg` | https://commons.wikimedia.org/wiki/File:%22CSO%22_on_the_AON_Tower_(5007815195).jpg | vxla | CC BY 2.0 | 2010-09-18 | Aon Center and Two Prudential Plaza from the south | Aon's white cladding with dark vertical recesses between the piers; Two Pru's gray granite, setbacks and spire |
| `wm-pru1.jpg` | https://commons.wikimedia.org/wiki/File:-prayforparis_(23754036559).jpg | Eric Lee | CC BY 2.0 | 2015-11-14 | One Pru at night, lit | Nothing (night lighting); the vertical window strips only |
| `wm-bcbs.jpg` | https://commons.wikimedia.org/wiki/File:-Untitled-_(E-M1_LUMIX_G_VARIO_100-300-F4.0-5.6_1-500_sec_at_f_-_4.7_ISO_640)_R%3D4_File%3D2015-03-14_08.05.47_St_Patrick%27s_Day_Parade_P3140034_(34889366020).jpg | atramos | CC BY 2.0 | 2015-03-14 | Filed under BCBS, but shows Aqua's balconies beside a blue-glass curtain wall | Nothing |
| `wm-p340.jpg` | https://commons.wikimedia.org/wiki/File:-i---i-_(9989571025).jpg | Wagner Tamanaha | CC BY-SA 2.0 | 2013-09 | 340 on the Park and BCBS from Millennium Park | 340's blue glass |
| `wm-buck.jpg` | https://commons.wikimedia.org/wiki/File:20080409_Grant_Park_North.JPG | TonyTheTiger | CC BY-SA 3.0 | 2008-04-09 | Skyline north of Grant Park: Two Pru, Aon, BCBS (before its addition), 340 on the Park | BCBS's gray-blue glass (not black); relative heights |
| `wm-nht.jpg` | https://commons.wikimedia.org/wiki/File:20080602_Lurie_Garden_north_shoulder_hedge_armature.JPG | TonyTheTiger | CC BY-SA 3.0 | 2008-06-03 | BCBS with its vertical addition under way, and 340 on the Park | BCBS's glass colour and white floor lines |

Not found as open photos (first 8 files in each Commons category, open-licence JPEGs only): Two Prudential Plaza
(its own category), Outer Drive East, Harbor Point. Commons returned no HTTP 429 this run. No Flickr search was made.

## Generator scripts (all here)

- `generate.py`: writes the OSM rings into the module and saves `osm-buildings.json`.
- `lidar_grid.py`, `lidar_ascii.py`: LiDAR sampling and reduction.
- `commons.py`: photo fetch.
- `views.mjs`: `tools/model-views.mjs` with Linux Chrome (SwiftShader), for the stills.
- `export-glb.mjs`, `three-hooks.mjs`: Node build, counts, checks and the GLB export.
