# Hobson School Natural Playscape (proposed)

Hobson School, 800 S Hobson Rd, Naperville, Illinois (DuPage County): a parents' co-op school since the 1960s in a 1920s
brick schoolhouse inside the Goodrich Woods Forest Preserve. The model draws the proposed Natural Playscape (concept plan
and rendering, designer unknown) round the existing school, on the LiDAR ground, ringed by the forest preserve's trees.
Standalone: not in any film. Built to the Development Map rules but not copied into Chicago Cityscape.

- Module: `hobson-school-playscape.js` (`buildHobsonSchoolPlayscape`, `HOBSON_SCHOOL_PLAYSCAPE_CENTRE`,
  `HOBSON_SCHOOL_PLAYSCAPE_BBOX`, `hobsonSchoolPlayscapeSite(origin)`, `hobsonSchoolPlayscapeBuildingFootprints()`).
  Options: `parking`, `road` and `context` (houses) (default true; the Development Map turns them off), `forest` (default true), `seed`.
- Data: `parts/lidar-grid.js` (2 m ground and canopy grid), written by `refs/prep.py` from `refs/DTM.tif` and `refs/DSM.tif`.
- Export: `node model-library/hobson-school-playscape/refs/export-glb.mjs <film root> <out.glb>` (builds, counts, exports,
  loads back, counts again).
- Counts (v4, 2026-12-18): 94,739 triangles, 40 materials, 641 trees, 5 houses, 1,555 instances; builds in about 250 ms.
  (v3: 94,837 triangles, 374 trees.)
  (v2: 100,654 triangles, 290 trees.)
  (v1: 94,594 triangles, 273 trees.) No canvas
  textures, so it also builds in Node.

## Sources

| File / URL | Author or publisher | License | Date | Shows | What the model took |
|---|---|---|---|---|---|
| `private/plan-and-rendering.png` | Hobson School playscape concept drawing, designer unknown | not openly licensed (kept in `private/`) | 2026 | Hand-drawn aerial rendering (top) and labeled site plan (bottom) | Every playscape item, its place and plan size; the surfaces (mulch, sand, lawn, gravel pad, dry creek) |
| `private/photo-1-playhouse-sand-table.jpeg` .. `photo-5-school-building.jpeg` | Steven Vance site visit, 2026-12-18 | not openly licensed (kept in `private/`) | 2026-12-18 | Red playhouse, sand tables, potting bench, swing frame, music deck ring, rules sign, the school | The red playhouse's look, the ring deck, the green steel swing frame, the school's materials (tan brick, red quoins and bands, parapet, two chimneys, vent, arched windows), the side deck and the red lean-to shed |
| OpenStreetMap ways 395804323 (Hobson School, building=school), 395804322 (Hobson School Parking), 723174181 (driveway, highway=service), 1068861031 / 1068861032 / 1068861033 / 1091667737 / 1068861034 (Hobson Road, secondary, lanes 2 / 3 / 4 / 4 / 5, no width tag); 878972137, 878972138, 22106986 (Johnson Drive); 1089944021, 1089944022, 22108183 (Hobson Oaks Drive); 1091667735, 1091667736 (Southern DuPage Regional Trail, cycleway); relation 11842272 (Goodrich Woods Forest Preserve) | OpenStreetMap contributors | ODbL | fetched 2026-12-18 | Building footprint, parking lot, preserve boundary | Footprint and axis (bearing 344 degrees), parking lot polygon. No fence (`barrier`) is mapped round the yard, so none is drawn |
| `https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_DuPage_DTM_2022/ImageServer` and `.../IL_DuPage_DSM_2022/ImageServer` (exportImage, 200 x 240 px over lon -88.12114..-88.11914, lat 41.75132..41.75312); `refs/DTM.tif`, `refs/DSM.tif` | Illinois State Geological Survey, DuPage County 2022 LiDAR | public data | fetched 2026-12-18 | Bare earth and first return | Ground grades, the roof height, every tree height |
| `refs/lidar-osm.png` | this run | - | 2026-12-18 | Relief, canopy and OSM overlay | Orientation check |

Nothing outside the spec's allowed list was used (no Google, Nearmap or Mapillary). NAIP was not needed.

## Notes

- **Fitting the plan.** The plan's school block was matched to the OSM footprint: plan up = bearing 344 degrees (the
  building's long axis) and 0.05 m per pixel of the 2x plan crop, which makes the yard about 50 x 40 m round a
  10 x 13 m school. The plan's north arrow ("N" pointing up-right) would turn it about 30 degrees further and put the
  right lawn's far end on the parking lot, so it was taken as drawn loosely. With this fit the LiDAR agrees with the
  plan: the right lawn rises about 1.4 m from the willow hut to the plateau deck. **Assumed**; Steven may know the real
  orientation.
- **Measured:** building footprint and parking (OSM); ground (LiDAR DTM: datum 213.56 m NAVD88 at the centre; north side
  +0.5 to +1.5 m, left yard about -0.5 to -1.5 m, right lawn -2.0 m at its near end to -0.6 m at the plateau); roof 5.9 m
  (LiDAR DSM lower quartile over the footprint, 5.6-6.1 m; the rest of the returns hit overhanging trees); tree heights
  (LiDAR canopy near each tree, clamped 9-22 m for the plan's ring trees, up to 24 m in the forest).
- **Assumed:** every playscape item's height and detail (typical play-equipment sizes); the Extra Hill Bump (0.9 m) and
  the plateau (0.6 m); the school's parapet (0.6 m), window sizes and rows, bands and chimneys; the existing deck on the
  west wall and the red lean-to shed on the north wall (photo 5 doesn't show which walls; put where the plan has
  nothing); the playhouse at the plan's box by the gravel pad (3 x 2.4 m, smaller than the plan's box); tree crown
  shapes; the forest's tree spacing (a 5.5 m jittered grid wherever the LiDAR canopy is over 5 m).
- **Left out:** the children (optional; budget), the "grass mats" patch, the AC unit itself (only its screen), the lawn's
  mown paths, the Goodrich Woods trail to the west, the potting bench and sand-and-water tables from the photos (the plan
  replaces them).
- Dev-map rules: matte materials (roughness 0.9; steel 0.6 / metalness 0.2), one mesh per material, trees and stones as
  instances, the parking lot behind an option, centre, bbox and footprints exported. The ground surfaces are separate
  smooth outlines draped over the woods floor (see v2).

## v2 (2026-12-18, after Steven's review)

- **No jagged edges.** The 0.5 m cell surfaces are gone. Each surface (mulch, sand, lawn, gravel pad, creek bed, parking,
  driveway, road) is now a smooth outline: the plan polygons get two Chaikin passes, keeping the corners that meet the
  school; the creek and the driveway are ribbons round smoothed centrelines; the gravel pad is an ellipse. Each outline
  is cut into 1 m squares (Sutherland-Hodgman) only to drape it, triangulated with `THREE.ShapeUtils`, every vertex at
  the ground's height, and lifted 4-10 cm (higher for surfaces that sit on others). The woods floor is one clean
  rectangle on a 1 m grid (x -60..60, z -80..55), no longer cut round the yard.
- **Hobson Road and the driveway.** The school's driveway (OSM way 723174181) runs north from the parking lot and joins
  Hobson Road at node 6783097825, on way 1068861032. Hobson Road is drawn from x -52 to +52 m, 3 lanes (10.95 m) west of
  the driveway widening to 4 lanes (14.6 m) east of it, at an assumed 3.65 m a lane (OSM has lanes but no width). The
  driveway is 6 m (assumed). Both are draped on the LiDAR; the road sits about 3-4 m above the yard (measured).
- The LiDAR grid in `parts/lidar-grid.js` now reaches z -82 (to cover the road), from the same `refs/DTM.tif` and
  `refs/DSM.tif`; the forest leaves the road and driveway clear.
- Still 1 is pulled back to show the road, the driveway and the whole yard.

## v3 (2026-12-18, after Steven's second review)

- **Streets run off the edge.** Every street and the trail is now drawn from OSM past the model and clipped exactly to
  the ground's rectangle, so it reads as continuing (`STREETS` in the module; all under the `road` option except the
  school's driveway):
  - Hobson Road: 2 lanes west of x -88 (way 1068861031), 3 (1068861032), 4 (1068861033, 1091667737), 5 east of x 107
    (1068861034); 3.65 m a lane (assumed).
  - Johnson Drive, north of Hobson Road at x 30-40 m (not quite opposite the driveway, which is at x -6): its divided
    entry, ways 878972137 and 878972138 (one way each, 5.5 m assumed), then way 22106986 (2 lanes, 9 m assumed), about
    45 m shown north of Hobson Road.
  - Hobson Oaks Drive, about 110 m east, on the **south** side of Hobson Road (OSM puts it there, not the north): its
    one-way pair, ways 1089944021 and 1089944022 (lanes=1, 6 m assumed), then way 22108183 (7.3 m assumed), cut by the
    model's east edge.
  - The Southern DuPage Regional Trail (ways 1091667735, 1091667736), 3 m (assumed), in a tan grey (`trail`), along the
    south side of Hobson Road and across the school's driveway.
  - Not drawn: the service drive west of the school (way 395804324) lies at x -63 to -68, just outside the model.
- **Ground.** The woods floor is one rectangle, x -60..120, z -110..54, on a 2 m grid laid on the LiDAR grid's own
  nodes (to pay for the bigger area). The LiDAR grid was refetched over lon -88.12114..-88.11864, lat 41.750875..41.754445.
- **A fix to the LiDAR.** The image server keeps its pixels square in degrees, so it widens the latitude span it was
  asked for. v1 and v2 used the requested span, which squeezed the ground grid's z scale by 25% (x was right). `prep.py`
  now uses the true extent from the server; the datum still checks at 213.56 m and the roof's lower quartile is now
  5.0-6.0 m (5.9 m kept). The grades in the v1/v2 notes are close but not exact; `refs/lidar-osm.png` has the same
  z squeeze.
- Trees stay off the streets, the trail and three OSM buildings north of Hobson Road (houses not drawn). Beyond 55 m
  from the school the forest is thinned by about half and has one crown per tree, for the triangle budget.
- Stills re-rendered: 1 (pulled back to show Johnson Drive and Hobson Oaks Drive) and 6. Stills 2-4 are from v2.

## v4 (2026-12-18, after Steven's third review)

- **Woods filled back in.** The forest is back to full density wherever the LiDAR canopy is over 5 m (a 5.5 m jittered
  grid, seeded). Trees more than 55 m from the school are cheaper: a 5-sided open trunk (10 triangles) and an
  icosahedron crown (20 triangles), widened 45% so the far woods read as woods. Trees stay off the streets, the trail,
  the driveway, the parking lot and every house.
- **Houses** (`parts/houses.js`, written by `refs/prep.py` from `refs/osm-buildings.json`, Overpass
  `way[building](41.75173,-88.12087,41.75321,-88.11869)`): the five OSM buildings other than the school, ways
  1454191610, 1454191625, 1454191626, 1454191632, 1454191633, all north of Hobson Road. Walls extruded from the OSM
  footprint to the eave; the roof sits on the footprint's oriented box with 0.4 m eaves, hipped (three) or gabled where
  the box is more than 1.5 times as long as wide (two). Heights are all **measured** from the LiDAR over the middle of
  each footprint (ridge = 90th percentile, eave = 20th percentile, at least 2.7 m): ridges 5.8-10.2 m, eaves 2.7-5.4 m.
  The roofs on the boxes overhang the L-shaped footprints a little (assumed shape). Two matte wall colours and one roof
  colour. Under the new `context` option (on by default; the Development Map turns it off).
- **Ground** widened to x -82..120, z -132..54 so every house sits wholly on it; the LiDAR grid grew to match (x -82..122,
  z -136..58). `refs/lidar-osm.png` is redrawn with the corrected extent.
- All stills re-rendered on the corrected ground (1, 2, 3, 4, 6). Still 1 keeps the v3 camera, so the widened ground
  pushes the yard a little further down the frame.
