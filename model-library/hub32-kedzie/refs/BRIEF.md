Model "Hub32" at Lake St and Kedzie Ave, and the CTA's Kedzie station on the Green Line beside it, for the cab-ride film. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier M: 20 minutes, 200,000 tokens, 55 tool calls; at most 60,000 triangles and 40 materials (both together).

What Steven said: "model "hub32" which is at lake and kedzie, as well as the adjacent kedzie green line station."

Where: Lake St and Kedzie Ave, East Garfield Park, about -87.7063, 41.8847. In view: probably only in the 360 view over Chicago/Halsted (about 5 km west); check with a still, and say if it isn't in frame.
What the scene has there now: probably generic city-layer boxes (city-wide.js, from OSM) and the city layer's Green Line; find their indices so the film can skip them. model-library/damen-green-line/damen-green-line.js (read its header only, don't edit it) models the Damen station and 332 m of the Lake St elevated; follow its parts and style for the Kedzie station so the two match.

What to build:
- Hub32: first find out what it is and its state (built, under construction or proposed): search the web, the City's Plan Commission and Community Development Commission decks, Chicago Cityscape's pages, Block Club and Urbanize Chicago. Model it from its renderings and drawings if it isn't built (place it on its OSM footprint or construction area), or from the LiDAR and photos if it is. Say which in the report. If you can't identify it with confidence, stop after 5 minutes of searching and report what you found instead of guessing.
- The Kedzie Green Line station (Lake St, rebuilt in the 1990s): the elevated structure about 150 m each side of it, the platforms, canopies, station house and stairs, at heights measured from the 2022 Cook County LiDAR (the `cook-county-lidar` skill's method).
- `model-library/hub32-kedzie/hub32-kedzie.js`: `buildHub32Kedzie({ THREE, origin, ...options })`, exporting `hub32KedzieSite(origin)`, `HUB32_KEDZIE_CENTRE`, a bbox and footprints (dev-map rules apply to Hub32).
- GLB: hub32-kedzie.glb.

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery (gis.cookcountyil.gov/imagery), the Cook County LiDAR, and Nearmap's Cook County imagery on nearmap.com (needs a login the droplet may not have: try at most twice, then go on; keep its images in model-library/hub32-kedzie/private/). Developer renderings go in model-library/hub32-kedzie/private/ unless openly licensed. No Google Maps sources.
Slug: hub32-kedzie
Running at the same time on this droplet: other agents (south-portal, north-portal, ogilvie-embankment, st-charles-air-line, roosevelt-road-bridge, damen-green-line, pickens-kane). Don't touch their files; damen-green-line is being re-measured at the same time, so read its header for style only.
Beyond the spec:
- In the report: the film hook (import, scene.add, MODEL_SITES entry) and the city-layer boxes and Green Line segment it replaces.
- Stills are required (Steven, 2026-12-08): the standard set from MODELING.md, about 1400 px wide, in previews/<slug>/ with the GLB, numbered in viewing order. If Chrome stills of the film fail on the droplet, render the module standalone with tools/model-views.mjs; never finish without stills.
