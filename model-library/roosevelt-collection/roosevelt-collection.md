- **Roosevelt Collection** (`model-library/roosevelt-collection/roosevelt-collection.js`, model-library/roosevelt-collection/refs/): 150 W Roosevelt Rd, for the
  planned aerial over Roosevelt Rd (t about 136-150 s). Footprints from OSM, heights from a 6 m grid of the 2022 LiDAR
  (y = 0 at 180.66 m NAVD88): parking podium to the deck at 8.4 m (level with the Roosevelt Rd viaduct), the two shop
  wings (outer ranges 20 m), the north block 25 m with the AMC cinema's box 28 m, Lofts West and East 40 m with a 45.5 m
  section each, Delano Court's loop, the lawn, gardens, playground, two pavilions and about 64 trees. Only Phase 1 exists;
  the proposed towers were never built. 3,203 triangles, 15 materials. Its site removes city boxes 1082, 10351, 10700,
  7979, 7980 and 10352-10374. Facades assumed from 2008 renderings (no aerial: the Cook County orthos failed). In the
  film the deck's podium shows as a wall along Roosevelt Rd, because the film's Roosevelt Rd is flat, not a viaduct.

# Roosevelt Collection: sources

Everything here is from the allowed list in MODELING.md. Nothing from Google Maps, YoChicago, Mapillary or Nearmap.

| File | Source / URL | Author or publisher | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| `osm.json` | OpenStreetMap via Overpass (`cli/overpass.php`), bbox 41.8668,-87.6352,41.8712,-87.6298 | OpenStreetMap contributors | ODbL | 2026-12-04 | buildings, gardens, Delano Court, streets | every footprint (ways 185528583, 1483956902, 401086004, 401086007; relation 20270753), the drive loop, gardens, playground |
| `osm-and-city-boxes.png` | own plot (`generator/survey.mjs`) of OSM and `assets/city-wide.js` | this model | CC0 | 2026-12-04 | which city boxes stand on the site | the boxes to remove (1082, 10351, 10700, 7979, 7980, 10352-10374) |
| `lidar-grid.txt`, `lidar-grid.csv` | ISGS Cook County 2022 LiDAR, DSM and DTM image services (`Elevation/IL_Cook_DSM_2022`, `IL_Cook_DTM_2022`), 6 m grid (`generator/lidar_grid.py`) | Illinois State Geological Survey | public | spring 2022 | heights above 180.66 m NAVD88 | deck 8.4 m, north block 25, cinema 28, outer shops 20, lofts 40, taller sections 45.5 |
| `commons-chicago-20080406-19-artists-rendering-...jpg` | https://commons.wikimedia.org/wiki/File:Chicago_20080406_19_Artists_Rendering_of_Roosevelt_Collection_development_(31167605381).jpg | David Wilson | CC BY 2.0 | 2008-04-06 | rendering, north from Roosevelt Rd over the drop-off loop | brick lofts, storefronts, trees along the loop |
| `commons-chicago-20080406-21-artists-rendering-...jpg` | https://commons.wikimedia.org/wiki/File:Chicago_20080406_21_Artists_Rendering_of_Roosevelt_Collection_Development_(31282599215).jpg | David Wilson | CC BY 2.0 | 2008-04-06 | rendering, the lawn and the red north end | terracotta-red north block with vertical slots |
| `commons-chicago-20080406-20-roosevelt-collection-development-3.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_20080406_20_Roosevelt_Collection_Development_(31138091232).jpg | David Wilson | CC BY 2.0 | 2008-04-06 | construction: the concrete frame, the deck on columns | parking podium under the deck |

Tried and failed: Cook County orthophotos (`CookOrtho2025` exportImage returned HTTP 500; `CookOrtho2024` timed out). No
roof colours or deck layout from an aerial, so those are assumed.
