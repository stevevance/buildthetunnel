# Division/Orleans area: sources

`model-library/division-orleans-area/division-orleans-area.js` draws the buildings round the proposed Division/Orleans station (`model-library/division-orleans/division-orleans.js`)
and the Jewel-Osco shopping centre at Division and Sedgwick, as they stand (2022 LiDAR), with Onni's towers from PD 136.
Files here are our own analysis of public data. `private/` (gitignored) holds the LiDAR rasters and working crops.

| File | Source | Author | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `osm.ql`, `osm.json`, `footprints.json` (`prep.py`) | OpenStreetMap via Overpass (Chicago Cityscape CLI `cli/overpass.php --json`) | © OpenStreetMap contributors | ODbL | 2026-12-10 | Buildings and parking lots within 320 m of Division St at the el; shop and amenity nodes (Wells Fargo, Pearle Vision, Starbucks at 424 W Division) | Every footprint; names and addresses; OSM levels where the LiDAR has holes (1212 N LaSalle, 27); the Jewel-Osco (way 210717496) and its lot (149480260) |
| `private/raster/DSM.tif`, `DTM.tif`; `heights.py`, `heights.json`, `ndsm.png` | Cook County 2022 LiDAR, ISGS `IL_Cook_DSM_2022`, `IL_Cook_DTM_2022` exportImage (EPSG:3435, 2 ft pixels, 720 m square) | Data ISGS / Cook County; analysis ours | Public data | Flown spring 2022; fetched 2026-12-10 | Surface minus bare earth over the whole area | Every building's height (median of roof pixels over 2 m) and ground; tower plates over podiums; the holes where towers over about 68 m lose their returns (the DSM holds nothing higher here) |
| `naip.jpg` | USDA NAIP (imagery.nationalmap.gov USGSNAIPImagery, tile m_4108703_se_16_060_20190802) | USDA FSA | Public domain | 2019-08-02 | The aerial over the same extent | Roof colours (median inside each footprint, darkened 18%); the lots' layout; that Onni's phase 2 and 3 sites were under construction in 2019 |
| `parcels.json` | Cook County parcels, datacatalog.cookcountyil.gov 77tz-riq7 (`within_box`) | Cook County | Public data | Fetched 2026-12-10 | Parcels round the site | The library's lot (17-04-220-050) and the CTA right of way (17-04-500-*) kept clear; PD 136's parcel 17-04-451-009 (its north-west corner places the CTA easement) |
| `overlay.py`, `overlay-330.png`, `private/onni.png`, `private/jewel.png`, `private/onni-east.png` | Ours: NAIP and the nDSM side by side, with OSM footprints, parcels and a 50 m grid | BuildTheTunnel | | 2026-12-10 | Checks | Onni's tower plates (the LiDAR holes): phase 1 x 114-179, z 49-70; phase 2 = OSM way 656606802; phase 3 x 46-99, z 145-168; the Jewel's raised spine (x -239 to -220) |
| PD 136 ordinance SO2019-5519 (session scratchpad `pd136/`, pages 16-17) | City of Chicago, Plan Commission 2018-12-20, applicant Onni Atrium Apartments LP, Hartshorne Plunkard | City of Chicago | Public record | 2019 | Site plan; CTA easement areas | Atrium Village 9 stories, 79'-6"; phase 1 32 stories, 341'-8" (complete); phase 2 39 stories, 430'-0" (under construction); phase 3 41 stories, 447'-2" (proposed); the 30 x 100 ft "Future Transit Station" easement at the north-west corner |
| `make-footprints.py` | Ours | BuildTheTunnel | | 2026-12-10 | Generator | Writes `model-library/division-orleans-area/parts/footprints.js` |
| `export-glb.mjs` | Ours, after `model-library/division-orleans/refs/export-glb.mjs` | BuildTheTunnel | | 2026-12-10 | GLB exporter | |

Not used: no photographs (none searched for, for time), Google Maps in any form, YoChicago, Nearmap, Mapillary.

Not found or not checked: whether Onni's phase 3 tower has topped out (the 2022 LiDAR shows a hole the size of its plate over a
19 m podium, so it was rising or built; drawn at PD 136's 447'-2", option `phase3`); the towers' real facades; the Jewel's
real entrance position (taken from the LiDAR's raised spine) and sign; 1212 N LaSalle's tower plate (the LiDAR hole was too
small to trust, so the building is drawn at its LiDAR height). Skinner North (640 W Scott) and most of Parkside of Old Town
are 450-650 m west, outside the 300 m area.
