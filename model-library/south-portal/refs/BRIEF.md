Model the CrossTowner tunnel's south portal and its ramp for the cab-ride film. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier L: 30 minutes, 300,000 tokens, 80 tool calls; at most 150,000 triangles and 60 materials.

What Steven said: "model a few things in finer detail: the north and south portals."

Where: the portal is at d = 10280 along the film's line, about -87.62008, 41.86464 (just west of the Metra Electric, north of 14th St). The ramp leaves grade at d = 10083.5 (-87.61963, 41.86300) and runs north, down, to the portal. The trains run south to north.
In view: the cab runs down the ramp and in at about t = 113.4-116.5 s (the film's shot 0, an aerial above the south portal, dissolves in and out of the cab view there; the cab passes the portal at t = 114.9). Before stills: model-library/south-portal/refs/film-before-*.jpg.

What the scene has there now (assets/cab-ride.js, block "the ramps' retaining walls and the two portals", about line 2752; grep for `boreWall`): plain concrete ribbon walls 5.65 m either side of the centreline rising to a 1.0 m parapet, a flat wall across the line with the bore cut out, and a dark torus around the bore. The track, ballast, ties, the trench floor slab and the overhead wire are drawn by cab-ride.js and stay there; the bore (R 5.3 m, centre 2.7 m above the rail, one bore for two tracks) starts at the portal.

The line's exact geometry: model-library/south-portal/refs/portal-geometry.json (made by tools/portal-geometry.mjs from the film's own alignment): constants, landmarks, and a sample every 2 m from 120 m south of the ramp's start to 80 m into the bore, with local x/y/z, lon/lat and the tangent. Bake what you need into the module (no JSON import at runtime). The film banks the track slightly in curves (at most 5.5 degrees); the json leaves bank out, so keep the module's parts tolerant of a few cm.

What to build (`model-library/south-portal/south-portal.js`, `buildSouthPortal({ THREE, origin, ...options })`), meant to replace that block's walls and portal for the south ramp:
- The portal headwall: a real cut-and-cover portal face, with coping, a reveal or formliner texture, the bore's cut edge, and a name panel ("Clinton–Roosevelt Connector" or similar; mark the wording assumed).
- The U-shaped boat section of the ramp: retaining walls that rise with the grade (their tops just above the ground, then parapets), wingwalls flaring at the portal, struts or cross-beams over the deeper part if a real cut this deep (11.5 m to the rail) would have them, expansion joints, drainage channels and a sump at the low end.
- Safety and systems: anti-climb fencing on the parapets, a walkway and handrail inside the walls, signals at the portal, portal lighting (the brighter daylight-transition lamps just inside), the overhead wire's anchor or transition at the face, emergency egress stairs up to grade, any small equipment or pump building.
- Where the ramp meets the surroundings: what's above and beside it (streets crossing, the Metra Electric's tracks to the east, Museum Park to the west; check OSM). If a street crosses the ramp, its bridge over the trench.
- Not the track, ties, ballast, trench floor or overhead wire, which cab-ride.js draws.
- Export `southPortalSite(origin)` (footprint for clearing city boxes and trees) and `SOUTH_PORTAL_CENTRE`.

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery (gis.cookcountyil.gov/imagery, e.g. CookOrtho2025, exportImage), the Cook County LiDAR, and Nearmap's Cook County imagery on nearmap.com. Nearmap needs a login the droplet may not have: try it at most twice, and if it isn't reachable, say so and go on without it; keep anything from it in model-library/south-portal/private/. There are no drawings of this portal; the design is assumed, so model it on real cut-and-cover rail portals (openly licensed Commons or Flickr photos, e.g. US or European commuter-rail tunnels) and say which ones.
Slug: south-portal
Running at the same time: one other agent on this droplet, north-portal (files: model-library/north-portal/north-portal.js, model-library/north-portal/refs/). Don't touch its files; share nothing else.
Beyond the spec:
- Stills: if Chrome stills of the film don't work on the droplet, render the module standalone with tools/model-views.mjs and say so; the coordinator will take the film frames on the Mac.
- In the report, give the exact replacement for the south half of cab-ride.js's walls-and-portal block (which lines to skip for TRENCH1 and PORTAL, and the import and scene.add line), and every place the module meets cab-ride.js's geometry (the trench floor at -0.15 m, the bore's start, the wire).
- No GLB for the Development Map is needed; do export the GLB for the models gallery.
