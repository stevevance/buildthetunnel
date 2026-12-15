## City Hall-County Building see-through fix (`assets/city-hall.js`, 2026-12-14; Development Map)

- Steven saw through the north light court to the Randolph St colonnade and the street (refs/city-hall/steven-see-through-2026-12-13.png).
- Cause: the light-court walls faced into the solid, so back-face culling hid them. `prism()` maps the shape as (u, -w), which makes rect() a clockwise outline. ExtrudeGeometry reverses the holes only when it reverses the outline, and the OSM court rings were clockwise too, so they kept the wrong winding. The roof caps and the court-floor prisms (`clipU`) were fine.
- Fix: `prism()` now sets the winding itself (outline counter-clockwise, holes clockwise in shape space). Geometry only; no DoubleSide materials.
- Before and after at Steven's view: previews/city-hall/fix-before-1-steven.png, fix-after-1-steven.png; both courts from all four sides (fix-after-2..4, 06-09), and the four streets (02-05).
- Unchanged: exports, options, footprints, bbox; 30,530 triangles, 14 materials (GLB reloads with the same counts).
- Lint (droplet, Chrome): no city-hall issues. The two left are "(between stations)" in the film's facades.
- refs/city-hall/views.mjs: a droplet copy of tools/model-views.mjs (Linux Chrome). export-glb.mjs now finds Linux Chrome too.
