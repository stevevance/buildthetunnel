# Maggie Daley Park

## Third pass (2026-12-14): the climbing wall as leaning wedges

Steven chose this direction after pass 2's side-by-side with the footage.

- **Slabs:** each group of LiDAR cells is cut into 12 m slabs along its long axis only, so each keeps the group's
  full depth. Pass 2 cut across the depth too, which left 2.8 m slivers.
- **Top:** flat, at the 80th-percentile DSM. The cells' hull is the top's footprint, since the LiDAR sees the
  overhang from above.
- **Climbing face:** for the tallest (west) group, the face toward its domes, which stand in front of the wall in the
  video; for the others, the face toward the nearest ribbon. A face never points into a neighbouring slab.
- **Lean:** the climbing face leans outward 17 degrees. Its foot is pulled back under the top by h * tan 17, at most
  the slab's depth less 2.5 m, so about 4 m on the 13 m west slab. The back and ends stand plumb.
- **Panels:** 2-4 broad corner-to-corner diagonal bands per face, never the same tone twice in a row: about half light
  gray, a third mid-gray, the rest charcoal. Holds stay sparse (373). Snow lies on the flat tops in winter only.
- **Unchanged:** the domes' placement rule, the deck and the winter paths. The third dome moved about 5 m, because the
  slabs' footprints changed.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 43,517 | 16 | 2,938 |
  | Winter | 31,939 | 17 | 2,938 |

## Second pass (2026-12-14), from Steven's review of the winter render

- **Winter paths plowed:** cool gray (#9aa3ab) with a darker kerb line (#6f7880, 3.5 m under the 3.0 m path), and the
  rest pads the same gray, so the path network reads from the montage camera (about 225 m out, 235 m up). The ice is
  now a paler blue (#bcd3e3), so it stands apart from the paths. Summer is unchanged.
- **Climbing wall rebuilt as joined monolithic masses:**
  - the cells are joined across 4 m gaps and cut into 10 m tiles;
  - each tile is a flat-topped block at its 80th-percentile DSM top, whose faces flare outward to the top (1.12) and
    lean 4%;
  - faces are large irregular triangles and trapezoids in charcoal, mid-gray and light gray;
  - holds are sparse (553), in red, yellow, black and white;
  - snow lies only on the flat tops in winter;
  - three translucent geodesic domes (3.8 m across) stand in a touching row on a low deck beside the west mass, at the
    ribbon's inner edge.
- **The southwest-lobe cluster is kept:**
  - it is in OSM, as the Climbing Park relation's outer way 318279745;
  - the LiDAR shows 37 contiguous cells 10-13 m tall with a near-flat top, the tallest and most monolithic part of the
    wall: the ~12 m wall with the domes in the video;
  - the central/east mass, inside outer way 764227080, is lower (about 6-7 m) and fits the lighter wall seen with the
    Lakeshore East towers behind.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 44,787 | 16 | 3,118 |
  | Winter | 33,209 | 17 | 3,118 |

## Revision (2026-12-14): climbing wall, rest areas, winter

Requested by Steven.

- **Climbing wall:** the plain cones are replaced by faceted, leaning towers over OSM's Climbing Park (relation
  5813084). Footprints and tops come from the LiDAR cells more than 3 m tall inside it (lidar-wall.csv plus the new
  lidar-wall2.csv, which covers the park's south part and west piece): 147 cells in three groups, up to 12.7 m above
  their ground.
  - Each group, split into 8 m tiles, is one tower over the cells' hull (at most 7 sides).
  - Assumed: the top ring 0.7 of the base, a 15% lean, the top sloping 25%.
  - Dark-charcoal and light-gray diagonal panels as vertex colours (so they survive the GLB); 818 holds in one
    InstancedMesh.
  - Three geodesic igloo domes (assumed 4.2 m across and 2.3 m tall) at the tallest tower's base, off the ice. They
    appear in both seasons.
  - No tower comes within 4 m of the ribbon's centre line.
- **Rest areas:** where OSM's connector footways (north way 1278682511, south way 1278682510) reach the rink's outer
  edge (relation 5514581), a paved pad 22 m by 5 m (assumed) with seven benches facing the ice. OSM maps no benches,
  shelters or plaza outlines there, and no canopy is there to measure.
- **`season: "winter"`** (the default is `"summer"`, unchanged apart from the two changes above):
  - white lawns, meadows and beds; off-white paths; the ribbon pale blue-gray ice with wider snow edges;
  - white roofs, green roof and play-tower caps;
  - conifers (40% from the seed, since no tree has OSM's leaf_type) as snow-dusted dark-green cones; the other trees
    bare branches;
  - the towers' sides unchanged (snow only on their tops).
- **Data:** prep.py now also reads data/osm-rinks.json and emits `D.climb` and `D.rest`; the existing data came out
  byte-identical.
- **check.mjs:** exports maggie-daley-park.glb and maggie-daley-park-winter.glb, each with its sidecar, and
  software stills 01-07 for both seasons.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 46,125 | 16 | 3,383 |
  | Winter | 34,547 | 17 | 3,383 |

## Notes (2026-12-13)

Development Map model, standalone (not in the film).

- `maggie-daley-park.js`: `buildMaggieDaleyPark`, `MAGGIE_DALEY_PARK_CENTRE`, `MAGGIE_DALEY_PARK_BBOX`,
  `maggieDaleyParkSite`, `maggieDaleyParkBuildingFootprints` (29 OSM footprints). Option `trees` (default true).
- Ground: the 2022 LiDAR DTM every 6 m, clipped to OSM's park outline (way 224231352), with one 1024 px canvas
  texture painting paths, the skating ribbon, beds, meadows, playgrounds and the tennis courts. y = 0 is street grade,
  185.95 m NAVD88. A curb wall drops the edge to 1 m below grade.
- Climbing wall and play towers come from DSM-DTM clusters (2 m grid) and are drawn plainly as equipment.
- 1,240 OSM trees, LiDAR heights, InstancedMesh. About 41,000 triangles, 12 materials.
- The data block is generated by `scripts/prep.py`; don't edit it by hand.
- The GLB was exported in Node (no Chrome for the export script), so it has no ground texture; stills are software-rendered.
- The BP Bridge is left to the Millennium Park model.

## Sources

Everything the model uses is open data. No photos were fetched in this run (time budget); nothing outside the allowed
list (no Google Maps, Nearmap or Mapillary) was used.

| File | URL | Author / publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| data/osm.json (trimmed), data/osm.ql | https://www.openstreetmap.org/way/224231352 (via Overpass, `overspan`) | OpenStreetMap contributors | ODbL | 2026-12-13 | The park outline, 176 paths, the skating ribbon (way 524270342), 69 beds, 15 meadows, 8 playgrounds, 3 tennis courts, 29 buildings (fieldhouse way 764227071), 1,240 trees | Every outline, path, surface, footprint and tree position |
| data/lidar-grid.csv (scripts/lidar-grid.py) | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer and .../IL_Cook_DSM_2022/ImageServer | Illinois State Geological Survey, 2022 Cook County LiDAR | public data | spring 2022 | DTM and DSM every 6 m over the park | The ground (hills to +8.0 m), street grade 185.95 m NAVD88 |
| data/lidar-trees.csv | same | ISGS | public data | 2022 | DTM/DSM at each OSM tree and 1.5 m round it | Tree heights (median 5.5 m, 90th percentile 9.1 m) |
| data/lidar-wall.csv, data/lidar-play.csv | same | ISGS | public data | 2022 | DTM/DSM every 2 m over the climbing wall/fieldhouse and the play garden | Climbing-tower and play-tower extents and tops; building heights |

| data/osm-rinks.json, data/osm-rinks.ql | https://www.openstreetmap.org/relation/5813084, https://www.openstreetmap.org/relation/5514581 (via overpass.php) | OpenStreetMap contributors | ODbL | 2026-12-14 | The Climbing Park's two outlines; the ice rink's outer and inner edges | The climbing wall's extent; the rest areas' edge |
| data/osm-rest.json, data/osm-rest.ql | Overpass (overpass.php), the ribbon's surroundings | OpenStreetMap contributors | ODbL | 2026-12-14 | Amenities, leisure, barriers, areas round the ribbon: no benches, shelters or plaza outlines | That OSM has no seating there (so the pads and benches are assumed) |
| data/lidar-wall2.csv | ISGS DTM/DSM image services (as above) | ISGS | public data | 2022 | DTM/DSM every 2 m over x -44..52, z -96..-72 | The climbing towers' extents and tops south of lidar-wall.csv |
| Steven Vance's video, 2026-12-14 (private) | not published | Steven Vance | private, not copied | 2026-12-14 | The wall and igloo domes from the skating ribbon, in fresh snow | The towers' faceted, leaning shape and stripes; the domes; the winter look |

Generators, in `scripts/`: prep.py (OSM + LiDAR into the module's data block), check.mjs (Node build, GLB, sidecar, software-rendered
stills), sheet.py (contact sheet), osm-summary.py.

## Edge fix (2026-12-14)

The curb wall now follows the outline clipped to the DTM grid, as the ground does. OSM's outline (way 224231352) has a
tail east of DuSable Lake Shore Dr, out to x = 409 m, that the grid doesn't cover; the wall there stood over nothing and
stretched the model's bounding box, so the gallery's viewer framed the park small. 86 fewer triangles.
`MAGGIE_DALEY_PARK_BBOX` is unchanged (it still spans the whole OSM outline).

The gallery GLB is exported in Chrome with `scripts/export-glb.mjs`, so the ground keeps its painted plan texture.
