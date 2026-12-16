# Illinois Quantum and Microelectronics Park at South Works (`quantum-park-south-works`)

Built on the models droplet before 2026-12-14 and committed 2026-12-16, when it went onto Chicago Cityscape's
Real-Time Development Map (`js/models/quantum-park-south-works.js`). Standalone: not in the film.

## Notes

The module's header comment, as written by the run that built it (what it draws, what is measured and what is assumed,
and the sources):

```
The Illinois Quantum and Microelectronics Park (IQMP) on the former U.S. Steel South Works site, 8080 S. DuSable
Lake Shore Dr: its first phase, PsiQuantum's anchor facility (an 80,700 sq ft building with offices, a computing
hall and a cryoplant; permits at 3733 E. 87th St), as it will look when finished (due 2027). Architect Lamar Johnson
Collaborative; general contractor Clayco; developers Related Midwest and CRG. Made for Chicago Cityscape's
Real-Time Development Map; standalone, not in the film. Drawn: the computing hall (a tall box in ribbed precast
panels, on the river side), the one-storey office pavilion wrapped round its north side (glass behind a deep Corten
fascia and Corten wall panels and fins, a green roof, two Corten clerestory peaks), the cryoplant north-east of it
(a metal-clad box with liquid nitrogen and helium tanks on a pad, and a pipe bridge to the hall), rooftop units,
and round them the prairie meadow, the drop-off loop, the access drive to E. 87th St, walks and trees.

NOT DRAWN: the rest of the 128-acre master plan (later PsiQuantum halls, IBM, Infleqtion, Diraq and other
buildings: not started), PsiQuantum's two-storey Phase Two office (rendered, not started), the Advocate hospital
at 8000 S. DuSable Lake Shore Dr (its own model, advocate-south-works-hospital), Steelworkers Park, the Army Corps
of Engineers dock east of the building, the slip and river walls, two small OSM buildings west and north of the site
(ways 1567192088 and 1567192098, apparently construction-site structures) and the staging roads beside them. No
surface parking (none is drawn, so there is nothing for a parking option to hide). No people or cars.

Coordinates: local metres, x east, y up, z south, about QUANTUM_PARK_SOUTH_WORKS_CENTRE; correct for any origin.
y = 0 is the ground round the building, 181.7 m NAVD88 (2022 Cook County LiDAR bare earth, 181.6-181.8 along two
lines across the site; model-library/quantum-park-south-works/refs/lidar-ew.csv, lidar-ns.csv). The building is set out in its own
frame, turned 30.1 degrees from east to fit OSM's construction footprint: u along the long side (east-north-east),
v across it (south-south-east, towards the river).

MEASURED
  - Footprint: OSM way 1567192087 (building=construction, construction=industrial), traced from 2026 imagery: a
    main block u -47.4 to 46.0 (93.4 m) by v -4.6 to 58.7 (63.3 m), a strip on its north side v -17.3 to -4.6 from
    u -18 to 30 with a chamfer to the north-east corner, the north-west corner notched, and a 14 m wide arm running
    north 40 m from the north-east corner (drawn as the cryoplant).
  - Ground: 181.7 m NAVD88, flat to within 0.1 m round the building; a 1 m swale 150 m north (the roads cross it
    at y = 0.1, so they float up to 1.2 m there: the swale is assumed regraded).
  - Roads: OSM ways 1567192092 (the drive along the west side), 1567192091 and 1545608574 (on to E. 87th St),
    1567192093 and 1567192094 (the drop-off loop west of the building) and 1567192096 (a spur to the south-west).
FROM THE DESIGN (Lamar Johnson Collaborative renderings, October 2025, "PsiQuantum Phase One", "PsiQuantum Campus"
and the campus aerials; model-library/quantum-park-south-works/quantum-park-south-works.md)
  - The split: a tall grey computing hall in horizontally ribbed panels behind a long one-storey glass pavilion
    with a deep Corten fascia, Corten wall panels between the glass, runs of Corten fins, a planted roof and two
    glazed Corten clerestory peaks. Materials: Corten steel, bird-friendly glass, textured precast (Plan Commission,
    2024). The cryoplant as a plain box beside the hall's east end (campus aerial). Prairie meadow round it all.
ASSUMED
  - The hall is the main block from v 10 to the south wall (92.2 x 48.7 m, about 48,300 sq ft), 15.0 m to the roof
    (from the renderings: about three times the pavilion), coping to 15.8 m; three 4 x 5 m doors in its east wall.
  - The pavilion is the rest of the footprint (about 1,950 m2 under the roof): glass 1.0 m inside the fascia line,
    0 to 3.95 m; the roof slab 3.9 to 5.2 m with a Corten fascia and soffit; a Corten upstand to 5.5 m; mullions
    every 1.5 m; 3 m Corten wall panels every 13 m; fins at 0.9 m on the west end. Clerestory peaks to 8.2 m.
  - Cryoplant: x 24-37, z -66 to -32 (inside OSM's arm), 10 m high; three LN2 tanks (3.2 m across, 13 m) and two
    horizontal helium tanks on a pad east of it; a pipe bridge at 6.5 m to the hall. Rooftop units placed by a seed.
  - Roads 7.3 m wide (the loop 6 m), walks 3 m; trees along the drive and in groups in the meadow (seeded).

Sources: model-library/quantum-park-south-works/quantum-park-south-works.md. Counts are on the group as userData.counts (and in
model-library/quantum-park-south-works/stills/quantum-park-south-works.json): 15,142 triangles (407 instances), 13 materials, two
canvas textures (256 px precast ribs, 512 px meadow; none in Node). Options: `landscape` (meadow, roads, walks, trees)
and `rooftop` (both on). Lint: `node tools/scene-lint.mjs --query devmap-models=quantum-park-south-works
--station quantum-park-south-works`.
```

## Sources

As listed in the header above. The images in `refs/` are this model's own renders (contact sheets of its stills);
no outside image is committed. Anything not openly licensed stays in the gitignored `private/`.

Not verified when committed: this file was written from the header, not by the run that built the model.
