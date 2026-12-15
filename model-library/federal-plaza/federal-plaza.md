- **Federal Plaza** (`model-library/federal-plaza/federal-plaza.js`, 2026-12-12, standalone for the Development Map). Mies's Federal
  Center: Kluczynski (45 storeys, roof 167 m from sparse LiDAR returns, published 166 m), Dirksen (30 storeys, roof
  116.6 m, penthouse 121.5 m, LiDAR), the Loop Station post office (roof 9.9 m, LiDAR) and the granite plaza. OSM
  footprints are whole 8.534 m (28 ft) bays plus 0.38 m of curtain wall; the grid is turned 1.25 degrees. Black
  spandrel bands, I-beam mullions every sixth of a bay (InstancedMesh), lobbies recessed half a bay (assumed).
  Calder's Flamingo is drawn as a simplified massing of five matte red arches (copyrighted sculpture; Steven's
  exception), option `flamingo` (default true). Exports `FEDERAL_PLAZA_CENTRE`, `FEDERAL_PLAZA_BBOX`,
  `federalPlazaSite()`, `federalPlazaBuildingFootprints()` (local-metre rings, like lake-shore-400's). No parking.
  15,110 triangles, 7 materials. Curbs assumed (roadway widths).

# Federal Plaza (Federal Center) sources

Model: `model-library/federal-plaza/federal-plaza.js`. Only allowed sources were used (OSM, the 2022 Cook County LiDAR, openly licensed
Wikimedia Commons photos). No Google Maps in any form, no Nearmap, no Mapillary.

**Calder's "Flamingo" (1974) is a copyrighted sculpture.** Steven asked for it by name, so it is the one exception to
the no-artwork rule for this model. It is drawn only as a simplified massing (five flat matte vermilion arches at the
sculpture's measured size and place), with no Calder imagery, texture or text, behind the builder option `flamingo`.
The two photos of it are kept in `private/` (gitignored) and were used only to judge the arches' layout.

## Data

| File | Source | License | What the model took from it |
|---|---|---|---|
| osm.json | OpenStreetMap via Overpass (`cli/overpass.php`), bbox 41.8774,-87.6316,41.8800,-87.6284: building, highway and artwork tags | ODbL | Footprints (ways 64391487 Kluczynski, 73693773 Dirksen, 73743541 Chicago Loop Post Office); street centrelines (Clark, Dearborn, Adams, Jackson); the Flamingo node 1299823016 |
| lidar-kluczynski.csv/.png, lidar-dirksen.csv/.png, lidar-postoffice.csv/.png, lidar-flamingo.csv | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServers (`cook-county-lidar` skill) | public | Dirksen roof 116.6 m, penthouse 121.5 m; post office roof 9.9 m; ground 180.8 m NAVD88 |
| lidar-grid.py, lidar-grid.csv | same, a 2 m grid over Kluczynski and a 1 m grid round the Flamingo | public | Kluczynski roof 167 m (sparse returns on the black glass); the Flamingo's spread (about 16 x 13 m) and top return (15.0 m) |
| export-glb.mjs | this run's GLB exporter, adapted from model-library/thompson-center/refs/export-glb.mjs | - | - |

## Photos (Wikimedia Commons)

| File | URL | Author | License | Date | Shows | Taken |
|---|---|---|---|---|---|---|
| wm-1.jpg | https://commons.wikimedia.org/wiki/File:Chicago_December_2023_10_(Federal_Plaza_and_Kluczynski_Federal_Building).jpg | Michael Barera | CC BY-SA 4.0 | 2023-12 | Kluczynski and the plaza at night | lobby glass lit, black curtain wall |
| wm-2.jpg | https://commons.wikimedia.org/wiki/File:Kluczynski_Federal_Building,_Chicago_Loop,_Chicago,_Illinois_(9179342135).jpg | Flickr user via Commons (author on the file page) | CC BY-SA 2.0 | 2013-06-27 | Kluczynski from Jackson | mullion rhythm, lobby columns, spandrel bands |
| wm-3.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Federal_Center.jpg | US General Services Administration | Public domain | historic | aerial of Dirksen, Kluczynski and the post office | post office roof and fascia, the three masses |
| wm-4.jpg | https://commons.wikimedia.org/wiki/File:Dirksen_United_States_Courthouse,_Chicago_Loop,_Chicago,_Illinois_(11004248426).jpg | Flickr user via Commons (author on the file page) | CC BY-SA 2.0 | 2013-11-22 | Dirksen lobby from the plaza | recessed two-storey lobby, exposed columns, light soffit |
| wm-5.jpg | https://commons.wikimedia.org/wiki/File:Federal_Plaza,_Kluczynski_Federal_Building_and_Dirksen_United_States_Courthouse,_Chicago,_Illinois_(9181625390).jpg | Flickr user via Commons (author on the file page) | CC BY-SA 2.0 | 2013 | plaza and both towers | massing, paving |
| wm-6.jpg | https://commons.wikimedia.org/wiki/File:Federal_Center_Plaza_(Ludwig_Mies_van_der_Rohe)_-_Chicago_IL_(7833811462).jpg | Flickr user via Commons (author on the file page) | CC BY 2.0 | 2012-07-18 | Kluczynski from the plaza | top mechanical band, glass tint |
| wm-7.jpg | https://commons.wikimedia.org/wiki/File:Federal_Center_Plaza_(Ludwig_Mies_van_der_Rohe)_-_Chicago_IL_(7833812998).jpg | Flickr user via Commons (author on the file page) | CC BY 2.0 | 2012-07-18 | Dirksen past the post office | post office fascia depth, full-height glass |
| private/wm-flamingo-1.jpg | https://commons.wikimedia.org/wiki/File:Flamingo,_Federal_Plaza,_Kluczynski_Federal_Building,_Chicago,_Illinois_(9179411899).jpg | Flickr user via Commons (author on the file page) | CC BY-SA 2.0 | 2013-06-27 | the Flamingo with the post office behind | arch layout only (copyrighted sculpture; kept private) |
| private/wm-flamingo-2.jpg | https://commons.wikimedia.org/wiki/File:Supports_of_Alexander_Calder%27s_Flamingo_sculpture_on_the_Federal_Plaza_(52041613219).jpg | Flickr user via Commons (author on the file page) | CC BY 2.0 | 2022-03-19 | the Flamingo's feet | plate legs flaring from narrow feet (kept private) |

`commons.json` holds the search results and each file's metadata.
