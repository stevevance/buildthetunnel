# Shedd Aquarium (`shedd-aquarium`)

John G. Shedd Aquarium, 1200 S DuSable Lake Shore Dr, Museum Campus. Standalone model for Chicago Cityscape's
Development Map (not in the film). Built 2026-12-16 on the models droplet, tier M.

- Module: `shedd-aquarium.js`, exports `buildSheddAquarium({ THREE, origin, stairs, garden, welcomeGarden })`, `SHEDD_AQUARIUM_CENTRE`
  `[-87.6137, 41.8676]`, `SHEDD_AQUARIUM_BBOX` `[-87.61494, 41.86630, -87.61271, 41.86825]` (south edge moved from 41.86698 on 2026-12-16 for the Welcome Garden), `sheddAquariumSite(origin)`,
  `sheddAquariumBuildingFootprints(origin)`.
- y = 0 is 186.0 m NAVD88: the plaza west of the stairs (185.7) and the north wall (186.3).
- 19,365 triangles (30 instances), 18 materials, 3 canvas textures (256 px). `garden: false`: 7,849 and 16;
  `welcomeGarden: false`: 13,583 and 17; both off: 2,067 and 11.

## Notes

- **1930 building** (Graham, Anderson, Probst & White): the OSM part outline (way 766506552), walls to 12.0 m with
  a cornice band 0.5 m proud at 10.8–11.6 m. Windows are painted on, one every 6 m. The west wing is a gabled temple
  form, its ridge at 19.6 m from LiDAR. The portico has four Doric columns between antae on a floor at 4.8 m, which
  is the LiDAR's top of the stairs. The pediment is plain, with no sculpture.
- **Rotunda**: the OSM octagon (way 766511382) has a lower stage at 15.6 m and a drum to 24.2 m with a cornice. Its
  eight-sided pyramid roof rises to 30.4 m (the LiDAR peak is 30.6 m), and a finial goes to 32 m (assumed).
- **West stairs**: from the LiDAR's bare earth, a first flight (0 to 2.2 m), a 10 m landing and a second flight
  to 4.8 m. The widths are assumed. The photo also shows side stairs and balustrades; neither is drawn.
- **Oceanarium** (1991, Lohan Associates): the OSM outline (way 766511383). Until 2026-12-16 the roof was flat at
  12.4 m; it is now stepped (see the 2026-12-16 notes). Glass on the edges east of x = 45 m runs from -5 to 10.8 m, with a stone band
  above. It is opaque matte glass (roughness 0.55, metalness 0.1) with painted mullions.
- **Phelps Theater** (way 766511381): 8.0 m. **Link and north lobe**: the rest of relation 17430414's outer ring,
  at 11.4 m (the LiDAR reads about 12 m). **The small south-west drum** in the relation is 2.0 m.
- **Flicker**: no two parts share a plane. The rest mass sits 0.4 m inside the old building and the Oceanarium
  where it runs along them, and 0.5 m into the Phelps Theater. The Phelps Theater sits 0.3 m into the Oceanarium.
  The south-west drum sits 0.4 m into the old building. The wing, entablature, antae and abaci overlap by 0.1–0.4 m.
  Stair treads are one box each, with no back faces.
- **Ground**: it isn't flat. The south terrace is at +2.4 m and the lake side falls to -2 to -4 m, so every wall
  starts at y = -5.
- **Lake-side garden** (option `garden`, on; added 2026-12-15 after Steven's "for shedd, draw the garden on this side",
  `private/steven-2026-12-15-east-side.png`): the OSM garden beds round the Oceanarium. The east bed (way 766505857)
  wraps the glass wall, about 18 m deep, out to the retaining walls at the lakefront walk; it is native planting
  with a meandering gravel path (ways 766499179, 766499180), as the 2025 orthophoto shows. The north-east bed
  (766505858) is lawn. The south-east beds (766505883 lawn with sparse planting, 766505884 planted) run down beside
  the Phelps Theater. The beds are drawn 0.3 m inside their outlines as tops on the LiDAR grade with skirts, and
  the planting as about 600 seeded low five-sided clumps (9,090 triangles) in one vertex-coloured material (greens and prairie
  tans, a few darker shrubs). Also drawn: two paved landings at the stairs down to the walk, the footways to them,
  low retaining walls (0.4 m, 0.15 m above the beds) and 4 trees from LiDAR (2.2-4.6 m; trunks and three crown
  shapes, instanced). The garden adds 11,516 triangles and 6 materials. The walls and landings use `shedd-steps`.
- **Garden grade**: the 2022 DTM puts the beds 4-5 m below y = 0 (181-182 m NAVD88 by the glass, 180.2-181.0 on
  the walk). Drawn at that grade they would sit under the map's ground, so the garden is drawn from the walk's
  level (180.8 m) up. Each bed keeps its measured slope, its lowest edge 8 cm above y = 0, its rise capped at 1 m.
  The east bed's real fall, about 1 m from the glass to the walk, is kept. The south-east beds climb 2-2.5 m to the
  plaza in reality and are drawn as 1 m berms. Paths, clumps, walls and trees sit on the beds' own triangles. The
  surfaces are 5 cm or more apart: beds 8 cm, paths 16 cm and landings 26 cm above the grade.
- **Garden trees**: the LiDAR shows few (DSM - DTM is mostly under 1.5 m in the east bed). The 4 drawn are the
  local maxima of 1.8 m or more in the beds, away from the roof edge. The bigger trees on the south-east bed's
  edge are OSM `natural=tree` nodes, which the map's city layer draws, so they are left out. sheddAquariumSite
  is unchanged, so the city layer's trees there stay.
- **Not drawn**: the lakefront walk, the west and north terraces (and the north terrace's beds, way 766505860),
  the garden's steps, the water, the south terrace's small building (OSM way
  766396221, untagged, about 8 m) and the round structure to the west (relation 18999713). Neither of those two is
  part of the Shedd's relation.
- **Lint**: on the droplet the lint ran but loaded no model ("triangles 0, No issues found"). On the Mac on
  2026-12-15 it did the same: the film has no `devmap-models` loader in `assets/` or `tools/` (grep finds none), so
  `--query devmap-models=shedd-aquarium` loads nothing. That is not a pass. The garden's stills show no flicker.
- **Brief vs. sources**: the brief's dates and architects agree with the Commons captions. Nothing found contradicts
  them, but they were not checked against a primary source. The brief said the Oceanarium "sits lower". It does
  sit on lower ground (182–184 m against 186–188 m), but its roof (about 196–199 m) is level with the old wings'
  (197–199 m), and only the rotunda (216.6 m) and the west wing (205.6 m) stand higher.

### 2026-12-16 fixes (Steven: "weird light thing emanating from the roof", bluer see-through glass, check the roof, the Welcome Garden)

- **The light on the roof**: not in the materials' roughness alone. The Development Map's three.js layer draws with a
  plain `THREE.Camera` whose view matrix is the identity (the map's matrix goes into `projectionMatrix`,
  `js/map.maplibre.place-src.js` about line 3684), so the shader places the eye at the model's origin: on the ground
  under the old building's flat roof. The roof right above it was lit as if seen from below, and the specular term
  flared into a cone round the point over the origin (`tools/model-views.mjs` uses a normal camera, so it can't show
  it). Fix: every material is `MeshPhysicalMaterial` with `specularIntensity: 0`, still matte (roughness 0.5-0.95,
  metalness <= 0.2); the roofs are roughness 0.9 with a canvas membrane texture (1.5 m sheets, seams, patches) in
  plan UVs. The same eye position is why the east-facing glass read near-black. A map-side fix (a camera with the
  real eye position) would help every model; that is Cityscape's code, not changed here.
- **Glass**: blue-green panes and light mullions, opacity 0.5, `depthWrite: false`, `renderOrder` 2, roughness 0.5,
  metalness 0.1. Behind it, 5 m in, a dark interior wall (`shedd-oceanarium-interior`) to 9.0 m and the pool's water
  at 0.2 m, so it reads as glass with depth. The glass now runs to 9.2 m, the stone band to 10.2 m.
- **Roof check** (3 m resample, `refs/lidar-roofs-3m.csv`, `refs/lidar_box.py`, compared by `refs/roof-check.mjs`;
  DSM minus 186.0 m):

  | Part | LiDAR | Model before | Model now |
  |---|---|---|---|
  | Old wings' flat roofs | p10 10.9, median 12.0, p90 13.1 | 12.0 | 12.0 |
  | Rooftop blocks, old building east end | 16.3-17.5 (two blocks about 12 x 3-4 m) | none | 16.5, 17.5 |
  | Smaller rooftop units | 14.4-15 | none | 14.4, 14.8 (3 boxes) |
  | West wing ridge | 20 along z = 0, max 20.4 | 19.6 | 20.0 |
  | West wing eaves (at z = 6) | 18 | 17.4 | 17.6 |
  | Rotunda pyramid peak | 30.6-30.9 | 30.4 | 30.8 (finial 32, assumed) |
  | Rotunda eaves (r about 12-13 m) | 24-26 | 24.6 | 24.6 |
  | Rotunda lower stage (r 13-16 m) | median 15.5 | 15.6 | 15.6 |
  | Oceanarium lower band (11.5 m along the glass, the north end) | 10 | 12.4 (flat) | 10.2 |
  | Oceanarium main roof | 11-12 (median 11.4 over the whole roof) | 12.4 | 12.0 |
  | Oceanarium raised curved bands (30-33 m, 39.5-44 m in from the glass) | 13 | none | 13.0 |
  | Phelps Theater | median 7.8 | 8.0 | 8.0 |
  | Link and north lobe | median 12.1 | 11.4 | 11.9 |

  The Oceanarium's roof is stepped, not flat: a low band along the glass, the main roof a step up, and two raised
  bands concentric with the glass wall (drawn as skylights in a dark grey; what they are is assumed). The rest mass
  now leaves the Oceanarium out (it used to fill it under the flat roof) and is roofed in the roofing material.
- **The Welcome Garden** (option `welcomeGarden`, on; data written by `refs/welcome-gen.mjs`): OSM way 502757049,
  `leisure=garden`, "Welcome Garden", inside the loop of Solidarity Drive (way 114820767) south of the building,
  about 100-140 m south of the centre, not north-west as the brief said (the brief's bbox misses it; Steven's
  screenshot, looking north with the Shedd at the top, agrees with OSM). It is a planted rock garden round a pond:
  the pond is relation 10625048 (`natural=water`, outer way 766396248, two islands 766396249 and 766396250), with a
  waterfall node (7157830413) on its west side. The 2022 DTM (`refs/lidar-welcome.csv`, 2 m, kept on 4 m in
  `WELCOME_DTM`) shows a rock mound up to 1.9 m above y = 0 with the upper pool on it, the edges level with the
  sidewalk (-1 to +0.4 m). The 2025 orthophoto (`private/cookortho2025-welcome.jpg`) shows dense planting, a few
  small trees and pale limestone round the water. Drawn: the bed on the real grade (at least 8 cm above y = 0),
  as scaled rings so the mound has inside vertices; the water 5 cm above the grade (matte blue `shedd-water`, the
  bed 15 cm lower under it); the islands as low rock mounds; boulders round the pond; seeded planting clumps in the
  lake-side garden's palette and material; the 9 OSM tree nodes in the garden, heights from DSM - DTM within 3 m
  (2.5-5.2 m), instanced with the lake-side trees. OSM has no paths inside it and the orthophoto shows none, so no
  paths are drawn. It adds 5,782 triangles and 2 materials (the water is shared with the pool; the bronze is new).
- **The plaque stone**: Steven says a stone with a plaque sits on the ground in front of the garden by the sidewalk.
  No openly licensed photo of it was found (Commons' search was "too busy"; its Shedd Aquarium categories hold no
  garden photos; Flickr's public feed showed only insect close-ups, licenses unknown) and OSM has no memorial or
  plaque node there. It is placed at (-19.2, 126.5), at the garden's south edge facing the sidewalk (OSM pedestrian
  area 766536493), on a small pale block in the 2025 orthophoto: assumed. A low natural stone 1.4 x 0.7 x 0.85 m with
  a sloping face, and a plain dark bronze panel 0.7 x 0.45 m 5 cm proud of it (`shedd-plaque-bronze`), no text.
- **Lint** (2026-12-16, on the Mac): the module path `../model-library/shedd-aquarium/shedd-aquarium` loads it.
  Three runs each found one flicker (pond water against an island's rock wall, 149 cm2). Zero-area and steep water
  slivers along the islands' shores are now dropped, and a Node check finds no steep water triangle left, but there
  was no fourth lint run to confirm the fix.
- **Stills** (2026-12-16, `tools/model-views.mjs`): `stills/fix-01-aerial-east.png` (Steven's aerial),
  `fix-02-roof-light.png` (Steven's roof view), `fix-03-glass-lake.png` (the glass from the lake at eye level),
  `fix-04-welcome-garden.png` (the Welcome Garden at about 45 degrees), `fix-00-contact-sheet.jpg`. They were rendered
  before the link's roof colour, the boulders and the water slivers changed.

### 2026-12-16, later (Steven, on the coordinating session; edited there, not by an agent)
- The plaque reads "Hey Husain" (Steven's request): light bronze serif letters on the dark bronze panel, in a border, sized to fit; a 512 x 330 canvas texture (`paintPlaque`).
- The Welcome Garden's relief: its grade is measured from the median of its own edge, not from y = 0, so the real 0.3-1.8 m of rise shows (it had been clamped flat).
- Apple Maps Look Around (Steven's suggestion; used only to look, nothing saved or traced) has no view into the garden: the nearest capture, at the Shedd's entrance plaza, shows it behind green construction fencing. The CookOrtho2025 orthophoto (exportImage, private/ not kept) showed the pond is a limestone cascade: pale stacked ledges with narrow pools between, not open water round two islands.
- So the two OSM islands and the strip between them are one outcrop (their convex hull) of stacked limestone slabs (`slab()`, one per 0.32 m of DTM rise), the water is one flat surface round it at the lowest shore + 13 cm (it had followed the DTM and had gaps), and a three-step waterfall runs into the pond at OSM's waterfall node 7157830413. The round boulders round the pond are low limestone slabs now. Earlier tries this day (radial rock mounds, then round boulder heaps) were replaced; a copy before the cascade is private/shedd-aquarium.before-cascade.js.
- Stills: stills/fix-05-plaque.png to fix-10-welcome-garden-waterfall.png.
- Not checked: the linter (not run after these changes) and the GLB (not re-exported since the agent's run).

## Sources

| File | URL | Author / publisher | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| queries `refs/osm.ql`, `refs/osm-rel.ql` (the JSON wasn't saved: the droplet refuses redirects on `sudo overspan`; the coordinates are copied into the module) | https://www.openstreetmap.org/relation/17430414 (and ways 766506552, 766511383, 766511381, 766511382) | OpenStreetMap contributors | ODbL | fetched 2026-12-16 | building and part outlines | every outline, footprints |
| refs/lidar-ew.csv, refs/lidar-ns.csv, refs/lidar-grid.csv (`refs/lidar_grid.py`) | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer and …/IL_Cook_DTM_2022/ImageServer | Illinois State Geological Survey, Cook County 2022 LiDAR | public | flown spring 2022, sampled 2026-12-16 | surface and bare-earth heights | all heights, grade, stairs |
| refs/commons-shedd-exterior-2014-djngsf.jpg | https://commons.wikimedia.org/wiki/File:Shedd_Aquarium_Exterior_May_2014_Chicago_Illinois.jpg | Djngsf | CC BY-SA 4.0 | 2014-05-04 | west portico and wings from the south-west | four Doric columns in antis, pediment, window rhythm, dome form |
| refs/commons-shedd-nby-415384.jpg | https://commons.wikimedia.org/wiki/File:Shedd_Aquarium_(NBY_415384).jpg | unknown (Newberry Library postcard) | public domain | about 1930s | the 1930 building from the west | portico, gabled west wing, octagonal drum and pyramid roof with finial, flat-roofed wings |
| refs/osm-garden.ql, refs/osm-garden.json, refs/garden-gen.mjs | https://www.openstreetmap.org/way/766505857 (and the ways named in Notes) | OpenStreetMap contributors | ODbL | fetched 2026-12-15 | garden beds, paths, landings, retaining walls, trees (natural=tree) | the garden's outlines, paths and walls (GARDEN_* in the module) |
| refs/lidar-garden.csv (refs/lidar_garden.py, 3 m grid over x 20-110, z -95 to 95) | the ISGS DSM and DTM image services above | Illinois State Geological Survey, Cook County 2022 LiDAR | public | flown spring 2022, sampled 2026-12-15 | the garden's grade and canopy heights | GARDEN_DTM (grade), GARDEN_TREES |
| private/cookortho2025-garden.jpg | https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer (exportImage, bbox -87.6137,41.8664,-87.6115,41.8690) | Cook County | Cook County GIS terms (kept private) | 2025 | the garden from above | native planting vs lawn, the path's colour, few trees |
| private/steven-2026-12-15-east-side.png | (screenshot) | Steven Vance | private | 2026-12-15 | the model from the east, no garden | the view to match (stills/garden-01-east.png) |
| refs/sheet-refs.jpg | (the two photos above side by side) | | as above | | | |
| refs/osm-welcome.ql, refs/osm-welcome2.ql, refs/osm-welcome.json, refs/welcome-scan.mjs, refs/welcome-gen.mjs | https://www.openstreetmap.org/way/502757049 (and relation 10625048, ways 766396248-50, 766536493, tree nodes 7159048514-22) | OpenStreetMap contributors | ODbL | fetched 2026-12-16 | the Welcome Garden, its pond and islands, the sidewalk, trees | WELCOME_* in the module |
| refs/lidar-welcome.csv, refs/lidar-roofs-3m.csv (refs/lidar_box.py), refs/roof-check.mjs, refs/welcome-plot.mjs | the ISGS DSM and DTM image services above | Illinois State Geological Survey, Cook County 2022 LiDAR | public | flown spring 2022, sampled 2026-12-16 | the roofs on a 3 m grid; the Welcome Garden's grade and trees on 2 m | the roof check and fixes, WELCOME_DTM, tree heights |
| private/cookortho2025-welcome.jpg, private/welcome-overlay.jpg | https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer (exportImage, bbox -87.61448,41.86618,-87.61360,41.86686) | Cook County | Cook County GIS terms (kept private) | 2025 | the Welcome Garden from above, OSM drawn over it | planting, rocks, no paths, the plaque stone's likely spot |
| private/steven-2026-12-16-roof-light.png, -aerial-east.png, -welcome-garden.png | (screenshots) | Steven Vance | private | 2026-12-16 | the roof glow, the dark glass, the empty Welcome Garden | the views to match (stills/fix-*) |

No openly licensed photo of the Welcome Garden or its plaque was found (2026-12-16: Commons search busy, Commons categories
without garden photos, Flickr feed unlicensed close-ups); none is saved.

Nothing outside MODELING.md's allowed sources was used. There was no Google, Nearmap or Mapillary.

Garden stills (2026-12-15): `stills/garden-01-east.png` (Steven's view), `garden-02-ne-aerial.png`,
`garden-03-east-close.png`, `garden-04-se.png`, and `garden-00-contact-sheet.jpg`.

Stills in `stills/` (01 is the south-west overview, 02 the west portico, 03 the Oceanarium from the east, 04 the
rotunda from the north-west, 00 the contact sheet). They are rendered with `tools/model-views.mjs` and include the
canvas textures. `refs/check.mjs` builds the model in Node. `refs/export-glb.mjs` writes the GLB and sidecar and
checks the counts after loading it back.
