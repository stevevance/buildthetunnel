Refine the Damen Green Line station's heights from the LiDAR, for the cab-ride film. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier S: 10 minutes, 120,000 tokens, 35 tool calls; the model's current triangle and material counts are the cap.

What Steven said: "damen green line heights from lidar."

The problem (TODO.md): "Not settled: ... the Damen station's heights above the rail (from photographs, no drawing read)." The module (model-library/damen-green-line/damen-green-line.js; its header lists every height) has: top of rail 6.5 m above the street, platforms 7.6 m, the station house 10.2 m tall, the lift tower's fins 18.9 m, the bridge's floor about 12.4 m, the north tower 20.6 m, the canopies, the deep girders over Damen Ave.

What to do:
- Measure each of those from the 2022 Cook County LiDAR (the `cook-county-lidar` skill's method: DSM minus DTM, cross-sections across the structure every few metres; the station opened in August 2024, after the 2022 flight, so the station house, towers and bridge are NOT in the 2022 LiDAR: measure the Lake St "L" structure, rail and street from it, and for the new station parts, check whether Cook County's later imagery or elevation services show them (CookOrtho2025, and any newer elevation service on gis.cookcountyil.gov/imagery); if nothing does, keep them scaled from photos, now relative to the measured rail height, and say so).
- Update the module's dimensions and its header (each marked measured or assumed), keeping everything else.
- Re-export the GLB as damen-green-line-v2.glb.

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery and LiDAR, and Nearmap's Cook County imagery on nearmap.com (needs a login the droplet may not have: try at most twice, then go on; Nearmap's 2025-26 surveys would show the new station: keep its images in model-library/damen-green-line/private/).
Slug: damen-green-line
Where: Lake St and Damen Ave, about -87.6767, 41.8851. In view: only in the 360 view over Chicago/Halsted, far to the south-west.
Running at the same time on this droplet: other agents (south-portal, north-portal, ogilvie-embankment, roosevelt-road-bridge, st-charles-air-line, pickens-kane). Don't touch their files.
Beyond the spec: a before/after table of every height in the report.
