Model the St. Charles Air Line and the B&OCT viaducts at 16th St for the cab-ride film. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier L: 30 minutes, 300,000 tokens, 80 tool calls; at most 150,000 triangles and 60 materials.

What Steven said: "st. charles air line. show it with the one bridge down., and draw the B&OCT viaducts at 16th St."
Steven, clarifying (2026-12-08): "the south bascule bridge of the st charles air line should be shown as lowered, not both of them." So there are two bascule bridges over the South Branch there: draw the south one lowered (down, carrying its track across the river) and the other one raised, as it stands today. Identify which is which from OSM and photos, and name both in the report.

Where: the St. Charles Air Line runs east-west along about 16th St, on an embankment and viaducts, from the river (its bascule bridge, about -87.634, 41.859) east over the Amtrak/Metra yards' south end, the Rock Island, Clark St and State St, to the Metra Electric / Lakefront near the CrossTowner's south ramp (which starts at about -87.6196, 41.8630; model-library/south-portal/refs/portal-geometry.json has the film's line there). The B&OCT (Baltimore & Ohio Chicago Terminal) viaducts cross the yards' south end at 16th St too. Find the exact alignments in OSM (railway=rail, abandoned/disused tags too, bridge=yes, the bascule's way) and measure every height from the 2022 LiDAR.
In view: the river shot (t = 136.6-150.1 s; the camera south-east to south-west of the river crossing, looking north over the yards) sees the yards' south end; the south portal shot (t = 113.4-116.5 s) may see the Air Line's east end. Check with stills.

What the scene has there now: nothing (NOTES.md, Roosevelt Rd yards: "Not drawn: the St. Charles Air Line and B&OCT viaducts over the yard's south end at 16th St"). Neighbours modeled (read only their header comments; don't edit them): model-library/roosevelt-yards/roosevelt-yards.js (the yards, Polk St to 16th St), model-library/rock-island-line/rock-island-line.js (the Rock Island tracks to 18th St), model-library/fire-stadium-78/fire-stadium-78.js (The 78), model-library/roosevelt-road-bridge/roosevelt-road-bridge.js, model-library/museum-park/museum-park.js, and the south portal (being built at the same time, model-library/south-portal/south-portal.js).

What to build (`model-library/st-charles-air-line/st-charles-air-line.js`, `buildStCharlesAirLine({ THREE, origin, ...options })`):
- The Air Line from the river to its junction with the Metra Electric/Lakefront: embankment or retaining walls, steel viaducts over the yards, streets and the Rock Island with their measured clearances, the tracks on top, signals if seen.
- The two bascule bridges over the South Branch, with their counterweights, trusses and machinery houses as in photos: the south one lowered, the other raised (see above). Options `southUp` (default false) and `northUp` (default true) set each leaf.
- The B&OCT viaducts at 16th St over the yards: spans, bents, decks, tracks, at their measured heights.
- Export `stCharlesAirLineSite(origin)`, `ST_CHARLES_AIR_LINE_CENTRE`, a bbox and footprints (dev-map rules apply).

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery (gis.cookcountyil.gov/imagery), the Cook County LiDAR, and Nearmap's Cook County imagery on nearmap.com (needs a login the droplet may not have: try at most twice, then go on; keep its images in model-library/st-charles-air-line/private/). The bascule bridge is well photographed on Wikimedia Commons and in HAER (Library of Congress, public domain); use those.
Slug: st-charles-air-line
Running at the same time on this droplet: other agents for south-portal, north-portal, ogilvie-embankment, roosevelt-road-bridge, damen-green-line and pickens-kane. Don't touch their files.
Beyond the spec:
- Stills: if Chrome stills of the film don't work on the droplet, render the module standalone with tools/model-views.mjs and say so.
- In the report: the film hook (import, scene.add, MODEL_SITES entry), the city-layer boxes and tracks it replaces, and any clash with the neighbours' modules.
