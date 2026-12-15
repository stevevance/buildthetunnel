- **Auburn Park station (Metra Rock Island, 79th St and Lowe Ave), 2026-12-13, for the Development Map.** `model-library/auburn-park/auburn-park.js`
  (`buildAuburnPark`, `AUBURN_PARK_CENTRE` [-87.63929, 41.75080], `AUBURN_PARK_BBOX`, `auburnParkSite`, `auburnParkBuildingFootprints`;
  options `trains` false, `beltRailway` true, `plaza` true). 480 ft island platform spanning 79th St, yellow wave canopy,
  two shelters, headhouse with two elevators, street entrance, vendor building, plaza, green wall; the Rock Island 250 m
  past each end with the 80th, 79th and 78th St bridges as they stand, and the BRC/NS fill it crosses over 79th St.
  Track positions OSM, heights 2022 LiDAR (bed 9.1-10.8 m; one 142 m span over 79th and the BRC/NS fill); station from
  published descriptions and Metra's rendering; platform position along the line, widths and plaza layout ASSUMED.
  Not drawn: the north entrance, the 2027 78th St bridge replacement, the parking lot and kiss-n-ride. 45,754 triangles,
  21 materials. Lint clean (run 2). The slug's export names are camelCase (`auburnParkSite`), since `auburn-parkSite`
  isn't a JS identifier. Refs: model-library/auburn-park/auburn-park.md; stills and GLB in model-library/auburn-park/stills/.

# Auburn Park station (Metra Rock Island, 79th St and Lowe Ave): sources

Every source used for `model-library/auburn-park/auburn-park.js`. Nothing outside MODELING.md's allowed list was used: no Google Maps in
any form, no Nearmap, no Mapillary.

## Data (open)

| File | URL / service | Author or publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `osm.json` (query `osm.ql`) | Overpass, via Chicago Cityscape's `cli/overpass.php` | OpenStreetMap contributors | ODbL | fetched 2026-12-13 | Rock Island ways 56237807, 57781902, 57782139, 57782143, 918535962-3; Belt Railway 340721459, 996157141, 996157143; NS 57680198; 79th St, Lowe Ave, 78th and 80th St | The line's bearing (15.02 deg) and the two tracks' centreline (1.1 m west of the LiDAR line); the BRC/NS tracks under the bridge; 79th St and Lowe Ave positions |
| `lidar-ri-centre.csv`, `.png` | ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` ImageServers (getSamples) | Illinois State Geological Survey / Cook County | public | flown spring 2022 | Bare earth and surface along the Rock Island, 1 km | Track-bed heights (9.1-10.8 m above grade); the street openings at 80th (s = -225) and 78th (s = +191); the 142 m span over 79th St and the BRC/NS fill (DTM gap 510-652 m) |
| `cross-350/460/580/700.csv`, `.png` | same | same | public | 2022 | Cross-sections of the embankment | Embankment slopes (about 1.3:1); the BRC/NS fill top at 183.4 m (3.0 m above grade) and its width; grade 180.1-180.4 m |
| `lidar-79th.csv`, `.png` | same | same | public | 2022 | 79th St from Halsted east | Street grade 180.4 m NAVD88 (the model's y = 0); the underpass dips to 178.0 m; the BRC deck at 183.6 m |
| `gen-data.py` -> `gen-data.json` | (script) | this run | - | 2026-12-13 | - | The constants pasted into the module |

Not obtained: Cook County `CookOrtho2025` (the County's server answered with an error page, `ortho-2025.png` is that
HTML, not an image). No openly licensed photos of the station were looked for on Commons or Flickr in this run (see the
report); the July 2024 Wikipedia photo's license wasn't checked.

## Text sources (facts, no images)

| URL | Publisher | Date | What the model took |
|---|---|---|---|
| https://en.wikipedia.org/wiki/Auburn_Park_station | Wikipedia | read 2026-12-13 | SE corner of 79th and Lowe; 2 tracks; opening expected 2027 |
| https://www.progressiverailroading.com/passenger_rail/news/Metra-breaks-ground-on-new-Auburn-Park-Station--66864 | Progressive Railroading | 2022 | 480 ft platform, polycarbonate canopy, two shelters, one stair and two elevators, plaza, vendor building, living green wall on the retaining wall, 84-space lot |
| https://chi.streetsblog.org/2021/07/28/its-getting-real-metra-awards-construction-contract-for-auburn-park-station | Streetsblog Chicago | 2021-07-28 | Island platform spanning 79th St; plaza with benches, trees and a canopy; kiss-n-ride; covered bike parking |
| Metra 2026 construction program (as summarised by masstransitmag.com, rtands.com) | Metra | 2026 | Rehab of Bridge 86 over 78th St (not drawn) |

## Private references (`private/`, not openly licensed; shape and materials only)

| File | URL | Author | License | What it shows | What the model took |
|---|---|---|---|---|---|
| `private/streetsblog-rendering-east.jpg` | https://chi.streetsblog.org/wp-content/uploads/sites/15/2021/07/Auburn-Park-Rendering.jpg | Metra (rendering, Ross Barney Architects per Chicago YIMBY) | all rights reserved | The station looking east from over Lowe Ave | Yellow wavy platform-length canopy; the headhouse at the platform's south end; the retaining wall with a green wall; the white-roofed vendor building and flat plaza canopy; the "Metra Auburn Park" name on the 79th St bridge; lawns and trees |
| `private/streetsblog-photo-79th-bridge.jpg` | https://chi.streetsblog.org/wp-content/uploads/sites/15/2021/07/IMG_9039.jpeg | Igor Studenkov | all rights reserved | 79th St bridges and the site's retaining wall, April 2021 | The concrete retaining wall along the site; plate-girder bridges over 79th St |
