Model the CrossTowner tunnel's north portal and its ramp for the cab-ride film. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier L: 30 minutes, 300,000 tokens, 80 tool calls; at most 150,000 triangles and 60 materials.

What Steven said: "model a few things in finer detail: the north and south portals."

Where: the portal is at d = 15022.5 along the film's line, about -87.64439, 41.89250 (near Ohio St and Des Plaines St, under the Ohio St feeder ramp). The ramp climbs north-west from the portal and reaches grade at d = 15219 (-87.64576, 41.89375); the line then runs on to Chicago/Halsted station (d = 15456). The trains run south-east to north-west, out of the portal and up the ramp.
In view: the cab comes out of the portal at about t = 211.1 s, and the film's shot 2, an aerial above the north portal, runs from t = 210.1 to 233.7 s (the train comes out, stops at Chicago/Halsted, and the camera climbs away to the north-west). So the portal and ramp are seen from above for several seconds: this is the more visible of the two portals. Before stills: model-library/north-portal/refs/film-before-*.jpg.

What the scene has there now (assets/cab-ride.js, block "the ramps' retaining walls and the two portals", about line 2752; grep for `boreWall`): plain concrete ribbon walls 5.65 m either side of the centreline rising to a 1.0 m parapet, a flat wall across the line with the bore cut out, and a dark torus around the bore. The track, ballast, ties, the trench floor slab and the overhead wire are drawn by cab-ride.js and stay there; the bore (R 5.3 m, centre 2.7 m above the rail, one bore for two tracks) ends at the portal.

Neighbours already modeled (read only their header comments and exported sites; don't edit them): model-library/ohio-feeder/ohio-feeder.js (the Ohio St feeder ramp crosses over the portal on girders, their underside 5.5 m above the ground there; see NOTES.md around line 228), model-library/low-line/low-line.js (the Low Line, Kinzie St to the north portal junction), and Bally's resort (model-library/ballys-resort/, on the Tribune site to the north and east). The portal must not collide with any of them.

The line's exact geometry: model-library/north-portal/refs/portal-geometry.json (made by tools/portal-geometry.mjs from the film's own alignment): constants, landmarks, and a sample every 2 m from 80 m into the bore to 120 m past the ramp's top, with local x/y/z, lon/lat and the tangent. Bake what you need into the module (no JSON import at runtime). The film banks the track slightly in curves (at most 5.5 degrees); the json leaves bank out, so keep the module's parts tolerant of a few cm.

What to build (`model-library/north-portal/north-portal.js`, `buildNorthPortal({ THREE, origin, ...options })`), meant to replace that block's walls and portal for the north ramp:
- The portal headwall: a real cut-and-cover portal face, with coping, a reveal or formliner texture, the bore's cut edge, and a name panel ("Clinton–Roosevelt Connector" or similar; mark the wording assumed).
- The U-shaped boat section of the ramp: retaining walls that fall with the grade (their tops just above the ground, then parapets), wingwalls flaring at the portal, struts or cross-beams over the deeper part if a real cut this deep (11.5 m to the rail) would have them, expansion joints, drainage channels and a sump at the low end.
- Safety and systems: anti-climb fencing on the parapets, a walkway and handrail inside the walls, signals at the portal, portal lighting (the brighter daylight-transition lamps just inside), the overhead wire's anchor or transition at the face, emergency egress stairs up to grade, any small equipment or pump building.
- Where the ramp meets the surroundings: the Ohio feeder above, the streets crossing or beside it, the Low Line's junction (check OSM). If a street crosses the ramp, its bridge over the trench.
- Not the track, ties, ballast, trench floor or overhead wire, which cab-ride.js draws.
- Export `northPortalSite(origin)` (footprint for clearing city boxes and trees) and `NORTH_PORTAL_CENTRE`.

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery (gis.cookcountyil.gov/imagery, e.g. CookOrtho2025, exportImage), the Cook County LiDAR, and Nearmap's Cook County imagery on nearmap.com. Nearmap needs a login the droplet may not have: try it at most twice, and if it isn't reachable, say so and go on without it; keep anything from it in model-library/north-portal/private/. There are no drawings of this portal; the design is assumed, so model it on real cut-and-cover rail portals (openly licensed Commons or Flickr photos, e.g. US or European commuter-rail tunnels) and say which ones.
Slug: north-portal
Running at the same time: one other agent on this droplet, south-portal (files: model-library/south-portal/south-portal.js, model-library/south-portal/refs/). Don't touch its files; share nothing else.
Beyond the spec:
- Stills: if Chrome stills of the film don't work on the droplet, render the module standalone with tools/model-views.mjs and say so; the coordinator will take the film frames on the Mac.
- In the report, give the exact replacement for the north half of cab-ride.js's walls-and-portal block (which lines to skip for TRENCH2 and PORTAL2, and the import and scene.add line), and every place the module meets cab-ride.js's geometry (the trench floor at -0.15 m, the bore's end, the wire, the Ohio feeder's piers).
- No GLB for the Development Map is needed; do export the GLB for the models gallery.
