# Grant Park (south)

Balbo Dr to Roosevelt Rd, Michigan Ave to the west curb of DuSable Lake Shore Drive, without the streets and the rail trench: Hutchison Field and
the gardens south of it, the ball fields, courts and park office west of Columbus Dr, the formal gardens, the Logan monument, Agora, the skate park and the
11th St footbridge. For the Development Map; continues `../grant-park/`. 53,535 triangles, 28 materials, no textures.
y = 0 is about 182.2 m NAVD88 (the northern half's is 181.2 m; both are drawn at the map's ground).

To change it: edit `refs/prep.py` (plan) or `refs/module.template.js` (shapes), run `python -I refs/prep.py <this folder> <preview.png>`
(shapely, numpy, scipy, Pillow), then `node refs/make.mjs '["triangles","materials"]'`. Never edit `grant-park-south.js` itself. prep.py reads `private/`.

## Measured
- OpenStreetMap: kerbs, walks' center lines, gardens, hedges, walls, infields, courts, building outlines, 1,176 trees and 7 evergreen cones.
- 2022 LiDAR: tree heights; 491 more trees where it shows canopy OSM lacks (exact trunks are a guess); the Logan mound's profile (4.4 m high);
  the footbridge's deck; the office (3.9 m), the garage's wings (medians 5.9 and 3.4 m; walls drawn 5.0 and 3.2 m under low gables) and the comfort station (3.8 m).

## Counted
- Twelve diamonds on Hutchison Field, in both OSM and the aerial (the brief said ten); four more to the west; 16 pickleball and 6 tennis courts.
- Agora's 106 figures: the number comes from the brief. Their places are the darkest spots on its paving in the aerial, so single figures may be off.

## Read off the Cook County aerial (about 1 m)
Walk widths, each infield's tone, the skate park's ledges and banks, the footbridge's width, the round garden's paving and ring, the garage's roofs.

## Assumed
- Level ground. LiDAR puts Hutchison Field about 179.7 m, 1.5 to 3.5 m below the walks round it; here it's flush, because the map's ground is flat.
- The footbridge's ramps' even slopes and grassy banks, its piers, parapets and slab; the landing's height.
- Heights of hedges, walls, fences (3 m) and backstops (4.5 m); the skate park's heights; court markings' widths; planting and colors.
- The 8th Street and Rosenberg fountains' shapes; the horse and rider, their base, height and direction; the figures' shapes and headings.
- Doors, windows, rooftop units, wall pillars; two small buildings' heights (LiDAR shows nothing there).
- The bounding box is 6 m wider than the kerbs, for crowns that overhang them. Small trees are rounder than in the northern half.

## Left out
Streets, tracks, people, vehicles, stages, signs, lamps, benches, field lights, other artwork. The office's yard is plain paving, and its open bays at the
southwest are part of the outline replaced but not drawn. Pink-flowering trees are green.

## Sources
- OpenStreetMap contributors, ODbL 1.0, December 25, 2026: `private/pack-lidar/osm.json`, and one Overpass request, `private/osm-extra.json`.
- Cook County 2022 LiDAR (Illinois State Geological Survey), with one request for ground heights at 76 points, and the Cook County orthophoto from the site pack.
- Photos from Wikimedia Commons, looked at for shapes and colors; all stay in `private/photos/`, with pages in `sources.json`:
  p1 and p2, TonyTheTiger, 2022, CC BY-SA 4.0; p3, Nflood247365, 2015, CC BY-SA 4.0; p4, Paul R. Burley, 2020, CC BY-SA 4.0;
  p6, Marlin Keesler, 2013, CC BY 2.0; p7, Ken Lund, 2014, CC BY-SA 2.0.
- p5: "Formal Gardens - Grant Park, Chicago, Illinois, USA - October 8, 2023", Giorgio Galeotti, CC BY-SA 4.0,
  https://commons.wikimedia.org/wiki/File:Formal_Gardens_-_Grant_Park,_Chicago,_Illinois,_USA_-_October_8,_2023.jpg
  `stills/ref-1.png` shows it beside the model, so that still is under the same license.
- Agora's sculptor and year: general knowledge, not checked for this model.
