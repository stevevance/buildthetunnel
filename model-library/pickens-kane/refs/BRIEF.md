Model the Pickens-Kane building at Milwaukee Ave and Kinzie St for the cab-ride film. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier M: 20 minutes, 200,000 tokens, 55 tool calls; at most 60,000 triangles and 40 materials.

What Steven said: "draw the pickens kane building at milwaukee/kinzie, too."

Where: the Pickens-Kane moving and storage building, at Milwaukee Ave and Kinzie St (River West, beside the Metra / Union Pacific embankment north of Ogilvie). Find its footprint in OpenStreetMap (name or address; about -87.6440, 41.8890) and confirm it's the building with the "PICKENS-KANE" painted sign. Measure its heights, setbacks and parapets from the 2022 Cook County LiDAR.
In view: the aerial over the north portal and Chicago/Halsted (t = 210.1-233.7 s) and the 360 view there; check whether it's in frame.
What the scene has there now: probably a generic city-layer box (city-wide.js, from OSM); find its index so the film can skip it.

What to build (`model-library/pickens-kane/pickens-kane.js`, `buildPickensKane({ THREE, origin, ...options })`):
- The building as it is: its masses and heights from LiDAR, brick walls, window rhythm, loading docks, the rooftop water tank or penthouse if any, and the large painted "PICKENS-KANE" sign(s) on the walls, from openly licensed photos.
- Export `pickensKaneSite(origin)`, `PICKENS_KANE_CENTRE`, a bbox and footprints (it may go on Chicago Cityscape's Development Map, so follow the dev-map rules).

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery (gis.cookcountyil.gov/imagery), the Cook County LiDAR, and Nearmap's Cook County imagery on nearmap.com (needs a login the droplet may not have: try at most twice, then go on; keep its images in model-library/pickens-kane/private/). Wikimedia Commons and Flickr likely have photos of the building and its sign.
Slug: pickens-kane
Running at the same time on this droplet: ogilvie-embankment (the embankment beside this building; don't draw any of it) and others (south-portal, north-portal, roosevelt-road-bridge, st-charles-air-line, damen-green-line). Don't touch their files.
Beyond the spec: nothing.
