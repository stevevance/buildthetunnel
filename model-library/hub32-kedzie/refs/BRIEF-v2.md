Raise the quality of the Hub32 and Kedzie Green Line model (v2) for the cab-ride film. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier L: 30 minutes, 300,000 tokens, 80 tool calls; at most 120,000 triangles and 50 materials (v1 is 3,324 triangles, 17 materials).

What Steven said: "increase the model quality of hub32 and kedzie green line station."

Start from v1: model-library/hub32-kedzie/hub32-kedzie.js, its header, model-library/hub32-kedzie/hub32-kedzie.md and NOTES-entry.md, and its stills in model-library/hub32-kedzie/stills/. Keep its measured heights, its centre and its exports; raise the detail.
New sources, already downloaded (openly licensed, Wikimedia Commons; licences and authors in model-library/hub32-kedzie/refs/commons/commons.json): seven photos of the Kedzie station in model-library/hub32-kedzie/refs/commons/. Look at every one before modelling and say in the report what each one changed. v1's developer rendering (Chicago YIMBY, 2025-11, `Hub32-01`) didn't come back from the droplet: fetch it again into model-library/hub32-kedzie/private/ (news rendering, private), plus any other renderings and the site plan in the same articles.

What to improve:
- The Kedzie station as in the photos: the station house's real shape, materials and colours, the platforms' canopies (their profile, columns and roofs), windbreaks, railings, benches, signs and lamps, the stairs and lifts, the fare house at street level and its glazing.
- The Lake St "L" structure: the real steel bents (columns, cross girders, bracing) at their real spacing, the longitudinal girders, ties, running rails and third rail on their insulators, the walkway; repeat with instancing.
- Hub32 as in the rendering: its masses, the white-brick base, the dark metal upper floors, window rhythm and depth (recessed glazing, not flat panes), the wood shutters, the ground-floor glazing and entrances, balconies or terraces if shown, the roof's parapet and equipment. Fix v1's blank black west wall: draw what the rendering or site plan shows there, or a plain brick party wall if nothing does.
- Textures or vertex colours for brick and steel where they read in the 360 view; keep the triangle cap.
- Re-export the GLB as model-library/hub32-kedzie/stills/hub32-kedzie-v2.glb. If Node three.js isn't there, export from headless Chrome as model-library/south-portal/refs/export-glb.mjs does.

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery (gis.cookcountyil.gov/imagery), the Cook County LiDAR, and Nearmap's Cook County imagery (likely needs a login: try at most twice). No Google Maps sources.
Slug: hub32-kedzie
Running at the same time on this droplet: st-charles-air-line (v2). Don't touch its files.
Beyond the spec:
- Stills are required: the standard set from MODELING.md, about 1400 px wide, in model-library/hub32-kedzie/stills/ named v2-1-..., v2-2-... in viewing order (never overwrite v1's), including the same views as v1's four so they can be compared, and one close view of the station house and one of Hub32's Kedzie front. Render standalone with tools/model-views.mjs if film stills don't work.
- In the report: what each photo showed and what changed, before and after triangle and material counts, and anything still assumed.
