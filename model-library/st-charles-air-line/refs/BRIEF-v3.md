Refine the two bascule bridges in the St. Charles Air Line model (v3) so their trusses match the photographs. Follow brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md, including "On the models droplet".
Tier L: 30 minutes, 300,000 tokens, 80 tool calls; at most 200,000 triangles and 30 materials for the whole module (v2: 149,762 and 22). Use instancing for repeated lacing.

What Steven said: "the bridges: notice the shapes of the latticework on the photo compared to the model. refine the model." Earlier: "the two bridges that cross the river ... are identical and both bascule."
His two images: model-library/st-charles-air-line/refs/steven-photo-crop-2026-12-08.png (a crop of commons-2014-05-25-4500x3000-chicago-st-charles-air-line-bridge.jpg, the raised bridge from the river) and model-library/st-charles-air-line/refs/steven-model-crop-2026-12-08.png (v2 from about the same angle). Look at both before anything else, then at the full photo and the HAER photos (portal view, counterweights) in model-library/st-charles-air-line/refs/commons/.

Work only on the bascules (the `bascule()` builder and what it calls) in model-library/st-charles-air-line/st-charles-air-line.js. Keep the viaducts, alignments, heights, exports and `southUp`/`northUp`.

What's wrong in v2, from comparing the two images (check each against the photos yourself):
- Member sizes. In the photo the primary members (the counterweight truss's chords and diagonals, the link, the tower's legs, the leaf's chords, end posts and main diagonals) are massive built-up box members, roughly 0.8-1.2 m deep, with visible gusset plates at the joints. v2 draws every member as the same thin stick.
- Lattice. The secondary members (the leaf's verticals and light diagonals, the tower's bracing, the counterweight truss's sub-panels and the sway bracing between the two trusses) are open laced members: two light flanges with a zig-zag or double-X lacing between them, so they read as fine latticework against the sky. v2 has plain bars. Draw laced members as two thin flanges with instanced lacing bars.
- The counterweight truss's shape. In the photo it is a big frame of heavy triangles: a straight top chord from the counterweight end to above the trunnion, a heavy diagonal from the counterweight end's top down to the tower, and a second big triangle toward the leaf, with laced sub-diagonals inside each triangle. v2's is a thin horizontal boom with a light Warren web.
- The link: a heavy straight member from the counterweight truss down to the leaf's heel, part of the parallelogram (Strauss heel-trunnion: the leaf and the counterweight frame each pivot on the tower, joined by the link). Find it in the photo and make the four pivots and the link line up so the leaf's angle and the counterweight's angle stay coupled when `southUp`/`northUp` change.
- The counterweight. In the photo it is two tall concrete blocks side by side hanging below the counterweight truss's end, each an irregular faceted shape (vertical sides, a sloped and chamfered bottom, deeper than wide), with rows of small square pockets, stained grey to tan. v2's are two flat rectangular slabs.
- The tower. In the photo it is heavier and more open: big legs, a steep inclined leg, and laced bracing. Compare with the HAER portal view.
- The leaf (raised and lowered): heavy end posts and chords, its main diagonals heavy, its verticals laced, the portal bracing at its ends as in the HAER portal view.
- Paint: near black (a very dark brown-black, slightly rusty), not v2's red-brown.
- Both bridges are identical (Steven): build both from one design. v2 gave the B&OCT a different 6-panel flat-chord leaf; use the same leaf, tower, counterweight frame and counterweight for both, mirrored or placed as each stands.
- Scale: in v2's photo-match still (model-library/st-charles-air-line/stills/v2-6-*) the bridge looks smaller than in the photo. Check the tower's and the raised leaf's heights against the 2022 LiDAR DSM (the raised leaf's tip and the counterweight frame show in the DSM) and fix the size if it's off, or fix the camera match if the size is right; say which.

Re-export the GLB as model-library/st-charles-air-line/stills/st-charles-air-line-v3.glb.

Sources: model-library/st-charles-air-line/refs/ and its commons/ folder (licences in commons.json), the Cook County LiDAR, MODELING.md's allowed list. No Google Maps sources.
Slug: st-charles-air-line
Running at the same time on this droplet: the portals agent (writes south-portal and north-portal). Don't touch their files.
Beyond the spec:
- Stills: v3-1... in model-library/st-charles-air-line/stills/ (never overwrite v1 or v2): the same view as Steven's crop beside the photo crop, the three photo matches v2 made (v3 beside each photo), a close view of the counterweight and link, the lowered bridge from the river, and both bridges together from Roosevelt Rd.
- In the report: what changed for each item above, the measured heights, before and after counts.
