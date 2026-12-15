Model the buildings around Chicago/Halsted for the cab-ride film's two 360 views there, starting with WaterSaver's headquarters. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier L: 30 minutes, 300,000 tokens, 80 tool calls; at most 150,000 triangles and 50 materials.

What Steven said: "remake the chicago/halsted 360 to include the revised north portal ... refine the buildings near there as well, like the watersense hq." (He means WaterSaver Faucet Co.'s headquarters: Apple Maps labels "WaterSaver" on the block north of Erie St between Halsted St and Union Ave; find it in OpenStreetMap and confirm.)

Where: Chicago Ave and Halsted St, River West (about -87.6474, 41.8966); the CrossTowner's Chicago/Halsted stop, the north portal (assets/north-portal.js, about -87.6450, 41.8931) and the Ohio feeder are just south-east.
In view: the page's two 360 views at Chicago/Halsted (tools/web-panos.sh, tools/cubemap.mjs): "hero", 380 m up over the station at the top of the hero shot's pull-up (about t = 222 s), and "platform", at eye height on the west platform (about t = 209.6 s). Check what each sees with still frames (tools/stills.mjs; if Chrome stills of the film fail on the droplet, use tools/cubemap.mjs at a small size, or say so).
What the scene has there now: generic city-layer boxes (assets/city-wide.js / city-corridor.js, from OSM) for most buildings; modelled already, so leave alone (read their headers only, don't edit them): north-portal.js, ohio-feeder.js, ballys-resort/, low-line.js, pickens-kane.js (Milwaukee and Kinzie), ogilvie-embankment.js, target-division.js, salt-shed.js, chicago-700w.js, 410 N Elizabeth, Halsted Pointe, Foundry Park, Prairie Material, and assets/chicago-halsted-viaducts.js (made by another session, not yet in the film: read its header, don't touch it). cab-ride.js's MODEL_SITES lists every modelled site.

What to build (`assets/chicago-halsted-area.js`, `buildChicagoHalstedArea({ THREE, origin, ...options })`, like assets/howard-clark-area.js):
- WaterSaver's headquarters in detail: its masses and heights from the 2022 Cook County LiDAR, its facade materials, windows, entrances, signage and rooftop equipment from openly licensed photos (Wikimedia Commons, Flickr CC), the company's own public pages, and Cook County imagery.
- Then the other buildings that read in the two 360 views, within about 400 m of the station, the biggest and nearest first: real footprints from OSM, heights from the LiDAR (DSM minus DTM, as howard-clark-area did), roof shapes and setbacks where the LiDAR shows them, facade materials and window rhythm by building type, and names and uses from OSM tags where present. Instance repeated windows. Skip anything another module already draws.
- Export `chicagoHalstedAreaSite(origin)` (the footprints it replaces, for clearing the city layer), `CHICAGO_HALSTED_AREA_CENTRE`, a bbox and a list of the buildings with their source heights.
- Re-export a GLB as previews/chicago-halsted-area/chicago-halsted-area.glb.

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery (gis.cookcountyil.gov/imagery), the Cook County LiDAR, and Nearmap (likely needs a login: try at most twice). For OpenStreetMap use the city layer's data in assets/ if Overpass is refused. Use a descriptive User-Agent and wait between Wikimedia requests. No Google Maps sources.
Slug: chicago-halsted-area
Running at the same time on this droplet: nothing else; the coordinator is changing assets/cab-ride.js on the Mac (adding the north portal), so don't edit cab-ride.js.
Beyond the spec:
- Stills: the standard set from MODELING.md, about 1400 px wide, in previews/chicago-halsted-area/ numbered in viewing order: an aerial from the hero view's direction, WaterSaver from the street (two sides), a close view of its entrance, and street views along Chicago Ave and Halsted St.
- In the report: the film hook (import, scene.add, MODEL_SITES entry), the city-layer buildings it replaces (how cab-ride.js should skip them), every building with its source height, and what's still assumed.
