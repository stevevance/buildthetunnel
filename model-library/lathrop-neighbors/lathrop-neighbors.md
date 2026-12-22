# Lathrop Homes neighbors: Water's Edge, S-101 and S-03 (built 2026-12-21)

Three finished buildings beside `lathrop-1c`, drawn to match it. `lathrop-neighbors.js` builds them from `parts/plan.js`, which `refs/make_parts.py` writes (needs shapely, numpy and Pillow, and `../lathrop-1c/private/` for the LiDAR grids and OSM outlines). Edit the script, not the data.

| Building | Address | OSM way | Roofs above ground (2022 LiDAR) |
|---|---|---|---|
| Water's Edge Apartments | 2717 N Leavitt | 209884195 | 21.75 m; raised middle 24.5; end boxes 24.3; penthouse 29.5 |
| S-101 (2019, by bKL) | 2737 N Hoyne in some records; OSM 2739-2745 | 209884757 | 18.1 m; south box 20.8; stair head 20.9; wings 15.2, 12.3 and 9.4; one-story strips 3.5 |
| S-03 (1938, renovated) | 2747-2759 N Hoyne | 209884828 | 9.65 m; raised part 12.35; stair boxes about 12.4-12.6 |

- `buildLathropNeighbors({ THREE, origin, parking = true })`. The Development Map passes `parking: false`: the tower's lot and drive become lawn.
- `lathropNeighborsBuildingFootprints(origin)`: the three OSM outlines, plus S-101 and the tower as built here. `lathropNeighborsSite(origin)`: the ground drawn. Also `LATHROP_NEIGHBORS_CENTRE` and `LATHROP_NEIGHBORS_BBOX`.
- y = 0 is 179.74 m NAVD88, as in `lathrop-1c`. The ground shares its edges with that model's (198 m of shared edge, no overlap) at the same heights.
- 59,939 triangles, 20 materials (59,685 and 19 with `parking: false`).

## Outlines

OSM's outline for S-101 follows today's building, not the 1938 one, as compared with the 2025 aerial and the LiDAR. It leaves out the one-story strip along Hoyne, which the model adds. S-03 uses OSM's outline as it is; the tower is a straight 57.2 x 13.6 m slab on OSM's.

## Measured

Roof heights and how the roofs split (LiDAR, medians in `refs/measurements.json`); outlines (OSM); 39 tree places and heights (LiDAR, some nudged off walls and walks). S-101's parts were laid out by eye on the aerial and LiDAR.

## Read from photos

- Tower: eleven window columns (four-pane and two-pane), grilles, floor lines, end shafts, river-side canopy, penthouse vents, roof stains.
- S-101: window rows and columns, striped brick, projecting courses, brick screens, stone doorway, garage doors, planted roofs and paver fields.
- S-03: entrances under the stair boxes, round windows, white roofs, roof walkways with railings.

## Assumed

- **Ground is flat.** LiDAR puts it about 0.25 m lower at the tower and 0.4 m higher at S-03; heights are kept above the real ground.
- **Tower:** ground-floor windows and doors, canopy depths and posts, window and grille sizes, shades, the raised part's small windows, the penthouse door, stain shapes, fan places.
- **S-101:** window sizes, spacing on the walls no photo shows, screens' exact places, equipment sizes and counts, stepped edges of the planting.
- **S-03:** window spacing and sizes (`lathrop-1c`'s), basement windows, grime, brick repairs, vents. Its brick is `lathrop-1c`'s, a little redder than in the Nearmap views.
- **Grounds:** exact lines of walks, shrubs, flowers, the hedge, 6 young trees along Damen and up to 9 more, benches, lamps, stall lines, fence places, the flagpole's place, what stands in the walled yard. The lawn south of S-101 runs to `lathrop-1c`'s edge to leave no gap.
- **Octagon:** drawn as an open shelter with a low roof on a brick floor. OSM tags it a gazebo, LiDAR reads 2.8 m there, and it casts a shadow in the 2025 aerial. Posts are assumed.

## Sources

Nothing here is copied into the model or the repo; textures are painted in code.

| File (in `../lathrop-1c/private/` unless noted) | Author, license, date | Used for |
|---|---|---|
| osm.json, https://www.openstreetmap.org | OpenStreetMap contributors, ODbL, 2026-12-21 | Outlines (derived data in `parts/plan.js`) |
| DSM.tif, DTM.tif, https://data.isgs.illinois.edu | ISGS, Cook County LiDAR, 2022 | Heights, trees |
| o.jpg, CookOrtho2025, https://gis.cookcountyil.gov | Cook County, 2025 | Roofs, walks, garden, lot |
| nearmap-angled-n-{north,east,south,west}.png | Nearmap, 2026-03-09, not open; approved by the user for Lathrop | All sides and roofs |
| photos/2020-04-05_17-22-55.jpg | The user's photo, 2020 | The tower from the river |
| bkl-s101-neighbor-sheet.jpg | bKL's page, photos by Tom Rossiter, not open | S-101's walls |
