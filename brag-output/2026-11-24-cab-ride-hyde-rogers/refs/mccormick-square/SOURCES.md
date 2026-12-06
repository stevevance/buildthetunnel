# McCormick Square: sources

Wintrust Arena, the Marriott Marquis Chicago and the Hyatt Regency McCormick Place (`assets/mccormick-square.js`).
Only sources on MODELING.md's allowed list were used. No Google Maps, YoChicago, Mapillary or Nearmap.

## Photos (Wikimedia Commons, in `photos/`, 1600 px)

| File | URL | Author | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| photos/wintrust-exterior.jpg | https://commons.wikimedia.org/wiki/File:Wintrust-arena-exterior.jpg | Swinterroth | CC BY-SA 4.0 | 2018-05-15 | the arena's Cermak Rd front, the glazed south-east corner under the white cantilevered roof, the rounded white panel volume with the name, the Marriott behind | the glazed corner and canopy, the white volumes, their order along Cermak |
| photos/wintrust-2018.jpg | https://commons.wikimedia.org/wiki/File:20180522_Wintrust_Arena_(2).jpg | TonyTheTiger | CC BY-SA 4.0 | 2018-05-22 | the Cermak front from the south-west, low white volumes at the west end | the stepping white volumes at the west end, the canopy's reach over the corner |
| photos/marriott-2021.jpg | https://commons.wikimedia.org/wiki/File:Marriott_Marquis_Chicago_in_2021.jpg | see the Commons page (no author in the file's metadata) | CC BY-SA 4.0 | 2021 | the Marriott tower from the north-west, from high up | the dark blue glass box, the low white podium on the west |
| photos/hyatt-2022.jpg | https://commons.wikimedia.org/wiki/File:Hyatt_Regency_McCormick_Place_(52908531190)_(1).jpg | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | the Hyatt's north slab with its flat cantilevered roof, the taller tower behind, the glazed bridge over the street | the beige pier-and-spandrel grid over dark glass, the flat overhanging roofs |

## Measurements and plots

- **2022 Cook County LiDAR** (ISGS `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022` image services), with
  the `cook-county-lidar` skill's profile script: `sections.py` (runs and prints the sections), `lidar-*.csv` (the
  samples), `marriott-ew.csv`, `arena-ns.csv`. Every height marked measured in the module's header comes from these.
- `survey.py`, `plot.py`, `lidar-ndsm.png`: a first look using the 1 m grids that refs/mccormick-place/lidar_grid.py
  saved. That grid sits about 36 m off north-south against OSM (the direct sections agree with OSM), so its
  per-footprint numbers in `survey.py`'s output were **not** used for the model; only the direct sections were.
- **OpenStreetMap** (© OpenStreetMap contributors, ODbL): the outlines, from refs/mccormick-place/osm.json (Overpass,
  2026-12-06), filtered by `survey.py` into `footprints.json`, written into the module by `gen_data.py`. Way ids are
  beside each ring in the module's data block.
- `commons.py`: the Commons search and download script; `commons-meta.json`: its metadata log.
- `views.mjs`: the Node renderer and GLB writer (adapted from refs/mccormick-place/views.mjs).
