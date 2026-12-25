# Grant Park (center)

Monroe St to Balbo Dr, from the Metra rail trench to DuSable Lake Shore Drive: Butler Field and the Petrillo Music Shell, the rose gardens,
Buckingham Fountain and its plaza, the two President's Courts and the Ida B. Wells Dr median garden. For the Development Map.
59,310 triangles, 24 materials, no textures. y = 0 is the plaza's grade (about 181.2 m NAVD88).

To change it: edit `refs/prep.py` (plan) or `refs/module.template.js` (shapes), run `python -I refs/prep.py <this folder> <preview.png>`
(shapely, numpy, scipy, Pillow), then `node refs/make.mjs`. Never edit `grant-park.js` itself. prep.py reads files in `private/`.

## Measured or counted
- OpenStreetMap: the kerbs, walks' center lines, hedges, gardens, flower beds, pools, basins' radii, building outlines, 1,696 trees.
- 2022 LiDAR: tree heights; 308 more trees where it shows canopy that OSM lacks (their exact trunks are a guess); the basins' rims
  (about 1.8, 3.6 and 5.5 m); the pavilions (about 4.1 m); the shell's roof (about 12 m at its front, falling toward the back).
- Counted: four pairs of sea horses, four reed clumps and four pool jets between them, four pavilions, four small fountains.

## Read off the Cook County aerial (about 1 m)
The plaza's notched edge, Butler Field's paved seating and corner terraces, the paving round the small fountains, the half-round terrace in
the North President's Court, walk widths, stairs' places, the four ring beds.

## Assumed
- Level ground. The real park steps up and down at the plaza's stairs; those stairs are flat strips here.
- Surfaces are drawn 2 to 22 cm above grade, in layers 5 cm apart, so nothing flickers.
- Hedges 1.0 m high and 1.1 m wide; crown shapes and greens; planting and its colors; walks nobody mapped under the trees.
- The jets: the central one tops out about 19 m up, far under its full height. The sea horses are simplified, about 6 m a pair.
- The shell's open front, stage, walls and back doors; the pavilions' window bays; the shed's and sound booth's walls.
- The bounding box is 6 m wider than the kerbs, for crowns that overhang them.

## Left out
The streets, Lincoln's statue and other artwork, lamps, benches, signs, people, tents and event stages.

## Sources
- OpenStreetMap contributors, ODbL 1.0, December 25, 2026: `private/pack-lidar/osm.json`, and one Overpass request, `private/osm-extra.json`.
- Cook County 2022 LiDAR (Illinois State Geological Survey) and the Cook County orthophoto, from the site pack.
- Photos, looked at for the fountain's shape and colors only; both stay in `private/photos/`:
  - p3: "Buckingham Fountain & skyline 2010", IK's World Trip, October 7, 2010, CC BY 2.0,
    https://commons.wikimedia.org/wiki/File:Buckingham_Fountain_%26_skyline_2010.jpg
  - p6: "Buckingham Fountain & close Chicago skyline, Aug 10", An Errant Knight, August 27, 2010, CC BY-SA 4.0,
    https://commons.wikimedia.org/wiki/File:Buckingham_Fountain_%26_close_Chicago_skyline,_Aug_10.jpg
    `stills/ref-1.png` shows it beside the model, so that still is under the same license.
- Fountain's date and designers: general knowledge, not checked for this model.
