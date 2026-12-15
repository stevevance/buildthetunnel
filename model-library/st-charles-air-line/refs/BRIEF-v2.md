Make the St. Charles Air Line model better (v2) for the cab-ride film, from photographs. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier L: 30 minutes, 300,000 tokens, 80 tool calls; at most 180,000 triangles and 60 materials (v1 is 97,430 triangles, 9 materials).

What Steven said: "st. charles air line needs to be better - look for wikimedia photos of it." Earlier: "the south bascule bridge of the st charles air line should be shown as lowered, not both of them."

Start from v1: model-library/st-charles-air-line/st-charles-air-line.js, its header, model-library/st-charles-air-line/refs/ (BRIEF.md, NOTES-entry.md, SOURCES.md) and its stills in model-library/st-charles-air-line/stills/. Keep its alignments, LiDAR heights, centre, exports and the `southUp`/`northUp` options.
New sources, already downloaded (licences and authors in model-library/st-charles-air-line/refs/commons/commons.json): 18 Wikimedia Commons photos in model-library/st-charles-air-line/refs/commons/, among them four public-domain HAER photos (the portal view looking east, the counterweights, the abandoned B&OCT viaduct looking east, and "the B&O railroad's lift bridge (near) and the adjacent St. Charles Air Line's bascule bridge (beyond)"), and photos from Canal St, Roosevelt Rd and the river. Look at every one before modelling and say in the report what each one changed. More are on Commons and in HAER ILL-154 and ILL-112 at the Library of Congress (public domain) if you need them.

What to fix and improve:
- Steven, 2026-12-08 (supersedes the first version of this line): "the two bridges that cross the river ... are identical and both bascule. they are not lift bridges." Draw both as the same bascule design (HAER's "lift bridge" caption is wrong), the south one (the Air Line's) lowered and the north one (the B&OCT's) raised.
- The St. Charles Air Line bascule, lowered: its real type and proportions (the through-truss leaf, its panel count and depth, the counterweight's shape and its concrete, the trunnion tower or frame, the machinery house and operator's house), its approach spans and the pier, at the right colours (photos show the paint).
- The steel viaducts east of the river and over the yards: real girder depths, the bents' shape and spacing, bracing, the deck and track; the B&OCT viaduct's girders and its abandoned state (no track, or rusted rails, as the photos show).
- v1 has only 9 materials: give the steel, concrete, ballast, rails and houses their own colours and roughness from the photos.
- Re-check the clash v1 reported with the Rock Island and say how v2 handles it.
- Re-export the GLB as model-library/st-charles-air-line/stills/st-charles-air-line-v2.glb.

Sources: allowed per MODELING.md, plus, for this task only (Steven, 2026-12-08): the Cook County ArcGIS imagery, the Cook County LiDAR, and Nearmap (likely needs a login: try at most twice). No Google Maps sources.
Slug: st-charles-air-line
Running at the same time on this droplet: hub32-kedzie (v2). Don't touch its files.
Beyond the spec:
- Stills are required: the standard set from MODELING.md, about 1400 px wide, in model-library/st-charles-air-line/stills/ named v2-1-..., v2-2-... in viewing order (never overwrite v1's), including the same views as v1's five so they can be compared, and three views that match three of the Commons photos (same viewpoint), each saved beside a copy of the photo.
- In the report: what each photo showed and what changed, each bridge's type and name, before and after counts, and anything still assumed.
