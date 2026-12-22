### Ogilvie Transportation Center and 500 W Madison (model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.js), 2026-12-06

- Replaces the OSM boxes on the Clinton-Canal block from Madison St to 10 m short of Lake St (`ogilvie500WestMadisonSite`);
  the Lake St "L"'s stair at Clinton (city-wide.js i = 37740) stays.
- 500 W Madison: 15 m granite podium, an 81 x 37 m slab to 160 m with a 170 m crown, the curved glass cascade over Madison
  St, a central glass bay, an arched entrance, stepped terraces down the north side. Heights from the 2022 LiDAR (glass
  gives sparse returns: the main roof is the 90th percentile; the published 179 m wasn't reached).
- The train shed: see "The shed's true angle and its roof" below.
- Not checked against any photograph: the tower's facade and its colors. Its roofs' colors are from the 2025 aerial.
- 115,140 triangles, 41 materials (114,878 before the joint was redrawn, 94,342 and 32 before the shed's new roof; 5,022 and 16 before the base). Generator scripts and the LiDAR grid in model-library/ogilvie-500-west-madison/refs/.

## The base: walls, clock fronts and passages (2026-12-22)

Drawn by `buildViaduct` in the module, in place of a plain dark wall.

- **Clock fronts over Washington Blvd**, 42.5 m long, both sides: nine single engaged columns, eight blind windows filled with
  tan brick, cornice at 13.5 m, balustrade to 15.7 m, arched clock frame to 18.1 m, a 2.3 m clock with Roman numerals as
  shapes, hands at 10:09. The photos show single columns throughout, so none are paired.
- **Lower story.** Canal St: five arches, three wide (8.3 m apart) over the carriageways and a narrower one over each
  sidewalk. Clinton St: three flat steel spans between an arch at each side.
- **No signs or lettering.** The real Clinton St front carries a large advertising board under the clock; it's left off. The
  builder's `sign` option takes a painter, `(context, width, height)`, and hangs a 14.6 x 5.5 m board there.
- **Side walls**: bays of about 4.1 m (26 between Washington and Randolph on each side), an arched opening under each.
- **Randolph St**: panelled steel lintel on three posts (two carriageways, two sidewalks), brick story carried across.
- **Under the tracks**: rows of H posts, girders, cross beams, lamps, shaded walls, sidewalks. No road surface.
- **Lake St**: posts and girders under the viaduct, and an end wall. **Madison St** has none of the old wall: the tower's
  podium stands there.

Measured: wall lines, carriageways, canopies (OpenStreetMap); tops (2022 LiDAR: clock frame up to 18.5 m, balustrade
16.2-16.5, side walls 13-14.7). Bay widths, arches and windows are scaled from the user's photos.

Assumed: everything about the walls north of Randolph (a one-story wall with a parapet once the roof ends), the Lake St end
wall, which openings are windows, doors or shopfronts, the arches' exact heights (crown 4.85 m), the posts' spacing (4.6 m) and
shape, beams, lamps, service doors, both canopies' heights and look, the soot. The
street rises about 1 m from Washington to Randolph (LiDAR); the model stays flat at y = 0. Left out: the murals on Clinton St
south of Washington (artwork), the banners, all signs and advertising boards.

## The shed's true angle and its roof (2026-12-22)

- **Angle.** The walls, deck, roof, platforms, tracks, posts and girders lean west going north, about 2 m per 100 m. Everything
  inside is placed by `at(s, z)`: s metres (of 97) across from the Clinton St wall, between the two real wall lines at that z. All
  wall lines are within 0.21 m of OpenStreetMap's outlines; the one exception is a 0.5 m jog OSM draws in the Canal St line at
  z -2295, which the model runs straight through. The tower and its podium didn't move.
- **Roof.** White membrane with sixteen long recessed slots, one over each track: a single one beside each wall and seven pairs.
  They run from 14 m north of the clock fronts to the roof's two north ends (z -2349.6 for the west nine, -2304.2 for the east
  seven); the last five curve west by up to 1.8 m. Nine rows of white frames, two dark expansion joints, small vents on the
  ridges, soiling in the valleys; south of the slots, plain with vents, then a flat older strip beside the tower.
  Counted and placed on `refs/ortho-2025.jpg`, straightened between the walls; the numbers are in the module's `SHED` table.
- **North of the roof.** Five platforms' ends with yellow edges, the long white canopy over the third, the coach yard's canopies
  and three small buildings, and the tracks' way out, all off the aerial.
- **What the old roof was based on:** only its shape was measured (LiDAR heights, a ridge every 12 m). The blue-gray, the pale
  skylight stripes and their places were guessed. The tower's roofs had guessed colors too: its main roof was mid-gray and is
  off-white in the aerial, and the north terraces were gray and are blue glass there. Only those colors changed.
- **The joint with `ogilvie-embankment`** (z -2442.6). That model's south end was corrected on 2026-12-22 (it stood up to 11.6 m
  too far west), so the blend that eased this model's tracks over to it is gone. The ten tracks over Lake St run straight
  on, two of them split north of it, and all twelve meet the embankment's within 0.05 m in the film's frame, rails at
  5.42 m and fill at 5.17 m on both sides. The ten tracks' places at Lake St were read again off the aerial, up to 3 m from
  before. The eastmost is 1.9 m west of the aerial's at z -2410, because the deck here is narrower than the real one.
  On an origin other than the film's, this whole model lands slightly west of its true spot (0.55 m on its own centre,
  from the way `shift()` scales the film frame), so there the two tracks miss by that much. Not changed.
- **Assumed:** the slots' depth (0.7 m from curb to glass) and glass, the frames' and vents' heights, where each soil patch lies, the
  platforms' width in the shed (4.4 m) and posts, how eleven tracks merge into five south of Lake St (the switches aren't drawn), the canopies'
  posts, the yard buildings' looks. The coach yard's own tracks and its parked trains are left out.

# Sources: Ogilvie Transportation Center and 500 W Madison St

| File | Source | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| `lidar_grid.csv` (from `lidar_grid.py`) | ISGS image services `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022`, `getSamples`, a 3 m grid over x -1772..-1622, z -2440..-1984 (film frame) | Illinois State Geological Survey / Cook County | public data | LiDAR flown spring 2022; sampled 2026-12-06 | surface and bare-earth heights, NAVD88 | street level, street positions, the block's edges, the podium, slab, crown, terraces and cascade heights, the shed roof's height, ridge spacing and north ends, the track level, the Lake St viaduct's width |
| `city_boxes.mjs` output (not saved) | `assets/city-wide.js`, the film's city layer, built from OpenStreetMap via Overpass by `tools/build-city.mjs` | OpenStreetMap contributors | ODbL | as built into the film | the OSM building boxes on the block | which boxes the site clears (i = 19850, 38413, 37743, 37744, 37739, 35062, 35064-35068, 36844) and which it keeps (the Lake St "L"'s at Clinton) |
| `osm-walls.ql` (query; result not saved) | Overpass, 2026-12-22 | OpenStreetMap contributors | ODbL | 2026-12-22 | building outlines, street centerlines, tunnels, canopies | the wall lines, the crossings' widths, the post rows, the canopies |
| `canal-wall-from-overpass-2017.jpg` | [Wikimedia Commons, "View from 2 North Riverside overpass 20171122 162732.jpg"](https://commons.wikimedia.org/wiki/File:View_from_2_North_Riverside_overpass_20171122_162732.jpg) | SecretName101 | CC BY-SA 4.0 (resized) | 2017-11-22 | the Canal St wall and clock front from the south-east | a check on the side wall's story heights |
| `private/viaduct/` (not in the repo) | the user's own photos | the user | private, look only | 2017-2026 | both clock fronts, the side walls, Randolph St, the passage | the design, proportions and colors of the base |
| `ortho-2025.jpg` (from `ortho.py`) | CookOrtho2025, Cook County's image server | Cook County | public data | 2025 | the block from straight above | the roof, slots, frames, vents, platforms' ends, canopies, tracks, roof colors |
| `osm-walls.json` | Overpass, 2026-12-22 | OpenStreetMap contributors | ODbL | 2026-12-22 | building and roof outlines | the wall lines, the coach yard's buildings |

Scripts here: `lidar_grid.py` (sampling), `lidar_read.py` (ASCII map and box medians), `city_boxes.mjs`, `export-glb.html`
and `export-glb.mjs` (the GLB and its sidecar), `osm.ql` (an Overpass query that could not be run: `sudo overspan` was
refused in this session).

For the tower, no photographs were saved: its look (the curved cascade, the curtain wall's colours, the granite) is from
general knowledge of the building, not checked against an image. Wikimedia Commons photos of the tower and of the train
shed, and Metra's station documents, are the next things to look at. Nothing outside MODELING.md's allowed list was
used (no Google Maps, Street View, YoChicago, Mapillary or Nearmap).

**2026-12-22:** `shift()` now corrects for the film frame's scale, so on the map the station stands on its true spot (it was 0.55 m too far west) and meets `ogilvie-embankment`. Nothing changes in the film.
