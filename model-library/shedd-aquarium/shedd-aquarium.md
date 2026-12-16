# Shedd Aquarium (`shedd-aquarium`)

John G. Shedd Aquarium, 1200 S DuSable Lake Shore Dr, Museum Campus. Standalone model for Chicago Cityscape's
Development Map (not in the film). Built 2026-12-16 on the models droplet, tier M.

- Module: `shedd-aquarium.js`, exports `buildSheddAquarium({ THREE, origin, stairs, garden })`, `SHEDD_AQUARIUM_CENTRE`
  `[-87.6137, 41.8676]`, `SHEDD_AQUARIUM_BBOX` `[-87.61494, 41.86698, -87.61271, 41.86825]`, `sheddAquariumSite(origin)`,
  `sheddAquariumBuildingFootprints(origin)`.
- y = 0 is 186.0 m NAVD88: the plaza west of the stairs (185.7) and the north wall (186.3).
- 12,739 triangles (12 instances), 13 materials, 2 canvas textures (256 px). Without the garden (`garden: false`),
  1,223 triangles (4 instanced columns) and 7 materials, as before.

## Notes

- **1930 building** (Graham, Anderson, Probst & White): the OSM part outline (way 766506552), walls to 12.0 m with
  a cornice band 0.5 m proud at 10.8–11.6 m. Windows are painted on, one every 6 m. The west wing is a gabled temple
  form, its ridge at 19.6 m from LiDAR. The portico has four Doric columns between antae on a floor at 4.8 m, which
  is the LiDAR's top of the stairs. The pediment is plain, with no sculpture.
- **Rotunda**: the OSM octagon (way 766511382) has a lower stage at 15.6 m and a drum to 24.2 m with a cornice. Its
  eight-sided pyramid roof rises to 30.4 m (the LiDAR peak is 30.6 m), and a finial goes to 32 m (assumed).
- **West stairs**: from the LiDAR's bare earth, a first flight (0 to 2.2 m), a 10 m landing and a second flight
  to 4.8 m. The widths are assumed. The photo also shows side stairs and balustrades; neither is drawn.
- **Oceanarium** (1991, Lohan Associates): the OSM outline (way 766511383), roof flat at 12.4 m (the LiDAR reads
  9.8–13.3 m; the lake end is lowest). Glass on the edges east of x = 45 m runs from -5 to 10.8 m, with a stone band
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

Nothing outside MODELING.md's allowed sources was used. There was no Google, Nearmap or Mapillary.

Garden stills (2026-12-15): `stills/garden-01-east.png` (Steven's view), `garden-02-ne-aerial.png`,
`garden-03-east-close.png`, `garden-04-se.png`, and `garden-00-contact-sheet.jpg`.

Stills in `stills/` (01 is the south-west overview, 02 the west portico, 03 the Oceanarium from the east, 04 the
rotunda from the north-west, 00 the contact sheet). They are rendered with `tools/model-views.mjs` and include the
canvas textures. `refs/check.mjs` builds the model in Node. `refs/export-glb.mjs` writes the GLB and sidecar and
checks the counts after loading it back.
