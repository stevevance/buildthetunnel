### AbbVie Foundation Cancer Pavilion, UChicago Medicine (`model-library/uchicago-cancer-pavilion/uchicago-cancer-pavilion.js`, Dev Map, 2026-12-14)
- Standalone Dev Map model of CannonDesign's 575,000 sq ft cancer hospital north of E 57th St between Maryland and
  Drexel (finished 2026, opening April 2027). The brief's pin (-87.60434, 41.78875) is on Chicago Lying-In; the model
  sits on OSM way 1283036770, centre [-87.60441, 41.79192].
- Footprint from OSM; height 52.4 m (172 ft, YIMBY) and the storeys from the design; y = 0 = 180.45 m NAVD88
  (2022 DTM; the 2022 DSM shows the old parking lot, so no measured height).
- Glass block in white fins rising to a screen whose top sweeps down to an SW terrace; rounded SE corner over a
  drop-off court and canopy off Drexel; waving floor edges over the 57th St entrance; a skybridge stub to the parcel
  line (towards the CCD; position guessed from a rendering).
- 10,796 triangles, 13 materials, 399 instances. Lint: 0 issues. Options: canopy, skybridge, landscape, sidewalks, trees.
- Open: the skybridge's real floor and position, the drop-off layout, the terrace floors; no photo of the finished building.

# Sources: uchicago-cancer-pavilion (AbbVie Foundation Cancer Pavilion, UChicago Medicine)

Gathered 2026-12-14. Everything in `private/` isn't openly licensed: it's kept out of the repo and used only for the
shape, the facade pattern and materials. Nothing outside MODELING.md's allowed list was used (no Google, Nearmap,
Mapillary or YoChicago). Wikimedia Commons had no photos of the building (search on 2026-12-14).

| File | URL | Author / publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| osm.json (osm.ql) | Overpass, bbox 41.7905,-87.6072,41.7935,-87.6032 | OpenStreetMap contributors | ODbL | 2026-12-14 | Way 1283036770 (building=construction, 5644, 9 levels), way 1213139373 (the parcel, "UChicago Cancer Center"), streets, the CCD, Parking B, the existing 57th St bridges | The footprint (66.4 x 95.7 m, turned 0.9 degrees), the SE corner cut, the parcel line, the street centrelines |
| lidar-ns.csv, lidar-57th-north-walk.csv | ISGS IL_Cook_DTM_2022 / IL_Cook_DSM_2022 ImageServer getSamples | Illinois State Geological Survey / Cook County | public | flown spring 2022 | Bare earth and surface across the site (then a parking lot) | y = 0 = 180.45 m NAVD88 on 57th St; the 0.45 m rise to the north line. No building height (the DSM shows the lot) |
| — | https://www.uchicagomedicine.org/cancer/new-cancer-center/facts-about-our-new-cancer-center | UChicago Medicine | © | 2026 | Facts: 575,000 sq ft, seven floors incl. a mechanical penthouse and a lower-level support floor; E 57th St between Maryland and Drexel; pocket park, three terraces, garden; CannonDesign | Location, floor count, terraces and gardens |
| — | https://www.uchicagomedicine.org/forefront/cancer-articles/cancer-pavilion-qa | UChicago Medicine | © | 2025 | "Curved exterior at East 57th Street and South Drexel Avenue", "distinctive vertical lines" | The rounded SE corner, the vertical fins |
| — | https://chicagoyimby.com/2024/11/steel-structure-rises-for-the-abbvie-foundation-cancer-pavilion-in-hyde-park.html (and the 2023 groundbreaking story) | Chicago YIMBY | © | 2023-11, 2024-11 | "Eight-story", "172 feet" (2023), twin concrete cores | The 52.4 m height to the top of the screen |
| private/UCHI-Cancer-01.png | https://chicagoyimby.com/wp-content/uploads/2023/03/UCHI-Cancer-01.png | CannonDesign (via Chicago YIMBY) | © | 2023-03 | Rendering: the glazed entrance front with waving white floor edges, set-back ground floor, lawns | The waving floor edges over the entrance, the set-back glazed lobby, the lawns |
| private/UCHI-Cancer-02.png | https://chicagoyimby.com/wp-content/uploads/2023/03/UCHI-Cancer-02.png | UChicago Medicine / CannonDesign (via YIMBY) | © | 2023-03 | Aerial site diagram: the site north of 57th between Maryland and Drexel, beside the CCD, Knapp and Parking B | Confirms the site (the brief's pin is on Chicago Lying-In) |
| private/UCHI-Cancer-03.png | https://chicagoyimby.com/wp-content/uploads/2023/03/UCHI-Cancer-03.png | CannonDesign (via YIMBY) | © | 2023-03 | Rendering: the block in white fins, the top sweeping down in a curve to a lower part, a rounded corner | The fin screen and its curved top, the step down to the terrace |
| private/UCHI-Cancer-04.png | https://chicagoyimby.com/wp-content/uploads/2023/03/UCHI-Cancer-04.png | CannonDesign (via YIMBY) | © | 2023-03 | Rendering: the long front, a curved recess and canopy, a skybridge at the left at about the third floor | The skybridge (its position is a guess), the canopy |
| private/ucm-cancer-pavilion8.jpg | https://edge.sitecorecloud.io/unichicagomc-81nbqnb3/media/images/ucmc/forefront/channel-pages/news/in-page/cancer-pavillion-2025/cancer-pavilion8.jpg | UChicago Medicine / CannonDesign | © | 2025 | Rendering (same view as UCHI-Cancer-01) | As UCHI-Cancer-01 |
| private/yimby-2025-05-01.jpg, -03.jpg, -10.jpg | https://chicagoyimby.com/wp-content/uploads/2025/05/abbvie-foundation-cancer-pavilion-01.jpg (-03, -10) | Daniel Schell (Chicago YIMBY) | © (Daniel Schell's photos are on the allowed list) | 2025-05-16 | Construction: the curved glass corner, the fins going on, the recessed upper corner, the deep recess at the lower floors | The curved SE corner reaching the top, the stepped upper corner, fin spacing and colour |
| private/sheet-*.jpg | — | (contact sheets of the above, by sheet.py) | — | 2026-12-14 | — | — |

Scripts here: `osm.ql`, `osm_summary.py`, `osm_local.py` (OSM in local metres), `fetch.sh` (the downloads; on the
droplet each `curl` was run on its own), `sheet.py` (contact sheets), `test-build.mjs` (build in Node, counts),
`views.mjs` (stills; JW Marriott's droplet copy of tools/model-views.mjs), `make_export.py` and `export-glb.mjs` (GLB
and sidecar).
