Refine the Roosevelt Rd bridge and viaduct (v4) for the cab-ride film: use its true height over the yards. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier M: 20 minutes, 200,000 tokens, 55 tool calls; at most 60,000 triangles and 40 materials (the model is now 12,597 triangles, 21 materials).

What Steven said: "use the true height of the roosevelt road viaduct."

The problem (NOTES.md, the river shot, "Not settled"): "the viaduct's soffit is 3.5-3.9 m over the yards' flat ground (really 5.9 m: the yards are 1.5-2.5 m below Roosevelt's datum, the film's ground is flat), so no train stands within 20 m of it." The deck heights came from the 2022 LiDAR DSM relative to y = 0 = 180.66 m NAVD88 (+5.4 to +5.8 over the yards); the module already has a `yardY` option for where the yard bents' columns stand (the real yard is 1.6 to 2.4 m below y = 0).

What to do (`model-library/roosevelt-road-bridge/roosevelt-road-bridge.js`; its notes are in NOTES.md "Roosevelt Road bridge and viaduct" and model-library/roosevelt-road-bridge/refs/):
- Re-measure with the LiDAR: the deck's top and the girders' underside over each yard track gap, and the yard's ground under it (DTM), so the real clearance (about 5.9 m) is known at each bent.
- Make the clearance over the film's flat yard ground (y = 0, where model-library/roosevelt-yards/roosevelt-yards.js lays its tracks, at `level` 0.15) equal the true clearance. Pick the fix with the fewest side effects and say why: raise the deck over the yards (easing back to the measured heights at the river bascule, at Canal St's grade, and wherever it meets Roosevelt Collection, the Target and Clark St, which must not move), or give the module an option that lowers its yard bents' footing to match a lowered yard. Keep every joint with the neighbours as it is now (Roosevelt Collection's deck at 8.4 m, the Target's south edge, Clark St's ramps, the bascule).
- Keep `rooseveltRoadDeck`, `rooseveltRoadBents`, `rooseveltRoadSpanAt` and the sites in step with the change; other modules (rock-island-line.js) read them.
- Re-export the GLB as roosevelt-road-bridge-v4.glb.

Sources: as in model-library/roosevelt-road-bridge/roosevelt-road-bridge.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery, the Cook County LiDAR, and Nearmap's Cook County imagery on nearmap.com (needs a login the droplet may not have: try at most twice, then go on; keep its images in model-library/roosevelt-road-bridge/private/).
Slug: roosevelt-road-bridge
In view: the river shot, t = 136.6-150.1 s.
Running at the same time on this droplet: st-charles-air-line and others (south-portal, north-portal, ogilvie-embankment, damen-green-line, pickens-kane). Don't touch their files; don't edit roosevelt-yards.js (it won't come back from the droplet): if the yards need a change, put it in the report.
Beyond the spec:
- In the report: before and after clearance at each bent, and whether any yard train can now stand under the deck (model-library/roosevelt-yards/roosevelt-yards.js keeps trains 20 m clear of Roosevelt's centreline; say what that rule should become).
