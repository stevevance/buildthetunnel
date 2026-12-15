- **Chicago/Halsted area** (2026-12-08, droplet, tier L): `model-library/chicago-halsted-area/chicago-halsted-area.js` (+ `chicago-halsted-area/footprints.js`)
  draws 157 buildings within about 430 m of the Chicago/Halsted stop for the two 360 views. WaterSaver Faucet Co.'s HQ
  (OSM way 210307938, 701 W Erie; city-layer i 4807 + its west wing i 7936) in detail: LiDAR 13.6 m main block, 15.2 m
  wing with an 18.5 m strip, 41 rooftop-unit cells, grey panels, ribbon glazing, entrance, canopy and sign from the
  company's photo. The rest: city-layer OSM footprints, 2022 LiDAR heights (the layer had most at 6 m), type-based
  facades with instanced windows. 31,441 triangles, 24 materials, about 150-650 ms. Not yet hooked into the film: it
  needs the import, scene.add with `film: true`, a MODEL_SITES entry and a city-layer skip on `chicagoHalstedAreaSite`.
  Generators and LiDAR scripts in model-library/chicago-halsted-area/refs/; GLB in model-library/chicago-halsted-area/stills/.

# Chicago/Halsted area: sources

| File | URL | Author / publisher | License | Date | Shows | Used for |
|---|---|---|---|---|---|---|
| osm-city.json (from extract.mjs) | assets/city-wide.js, assets/city-corridor.js | OpenStreetMap contributors, via the film's city layer | ODbL | Nov 2026 | building footprints and the layer's heights | every footprint; city-layer index `i` for clearing |
| (Nominatim lookups) | https://nominatim.openstreetmap.org/lookup?osm_ids=W210307938 | OpenStreetMap contributors | ODbL | 2026-12-08 | way 210307938: "WaterSaver Faucet Co.", 701 W Erie St, building=office, chicago:building_id 344697 | confirming WaterSaver's building, its outline (matches city-layer i 4807) |
| heights.json, wsgrid.json (lidar_heights.py) | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer and IL_Cook_DTM_2022 | ISGS / Cook County | public | spring 2022 | roof and ground elevations | every height; WaterSaver's roof levels and rooftop units |
| ortho-core.jpg (ortho.py) | https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer | USDA NAIP | public domain | (NAIP vintage before the Freedom Center's demolition) | aerial, with the city layer's footprints drawn on | locating Chicago Ave, Halsted, Huron, Erie, Union; checking footprints |
| private/wsflab/contact.png | https://wsflab.com/wp-content/uploads/2025/08/Section-Contact-Us-Image.png | WaterSaver Faucet Co. | company website (kept private) | 2025 | the HQ's entrance front | facade: grey horizontal metal panels, charcoal base, the wing's ribbon glazing, recessed glass entrance and canopy, the sign's look |
| private/wsflab/history.png | https://wsflab.com/wp-content/uploads/2025/08/Section-History-Image.png | WaterSaver Faucet Co. | company website (kept private) | historic | a 1910s Kersten plumbing truck | nothing |

Tried and not used: Cook County imagery (gis.cookcountyil.gov/imagery) returned HTTP 500 twice (server down); Overpass on the
droplet (`sudo overspan`) was refused by the session's permissions; Wikimedia Commons search found no photo of the
building; Openverse (Flickr) found only CC BY-NC-SA photos of the area, outside the allowed licences. Nearmap was not tried
(time). No Google source was used.
