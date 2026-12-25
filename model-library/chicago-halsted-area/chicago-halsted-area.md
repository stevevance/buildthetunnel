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

## The Halsted lofts in detail (December 23, 2026)

`parts/halsted-lofts.js` replaces nine of the plain buildings (city layer i 4795, 4804, 4817, 4843, 4845, 4853, 4859, 4864, 4877) with six modeled ones:
734 and 700-702 N Halsted, 825 W Chicago, 810-824 and 811-823 W Superior, 681-695 N Green. 23,380 triangles.

| Source | Used for |
|---|---|
| Steven Vance's photos: drone, June 27, 2021 (DJI_0449, DJI_0450); August 20, 2025 (IMG_4577); November 27, 2026 (IMG_4549 to IMG_4553, IMG_4561) | 825 W Chicago's east and north faces, tower and painted name; 734's east and south faces; 700's east and north faces; the hall's boarded wall |
| 2022 Cook County LiDAR (ISGS) | heights, the monitor and tower, the barrel roof |
| Cook County 2025 aerial | roof plant, decks, skylights, the townhouses' divisions, the bridge between 734 and 825 |
| OpenStreetMap (ODbL) | outlines, addresses |

Assumed: every wall of 810-824 and 811-823 W Superior (no photo), the west and rear faces, the number of bays. Not drawn: the advertisement on 700's
south wall and the murals on the hall's Halsted wall. The GLB (December 8) and the counts at the top of the module predate this.

## 734 N Halsted's short neighbor and 825 W Chicago's outdoor stair (December 25, 2026)

From the 2022 LiDAR, while refitting the Low Line: the pointed corner north-east of 734 N Halsted is a short building of its own, roof 603.8 ft,
12 ft over the patio (591.8 ft) and about 8 ft below the Halsted deck beside it (611.7 ft, all NAVD88). It is drawn 4.2 m over the
tracks, true to the ground; the film's deck is about 1.8 m higher over the tracks than the LiDAR's (which predates the
viaduct's rebuild), so on screen the roof is about 14 ft below the deck. At 825 W Chicago's north-east corner stands an outdoor stair,
19 x 21 ft, its top 607 ft. Its place and height are measured; its frame, flights and rails are assumed.
