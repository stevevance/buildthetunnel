### randolph-east (2026-12-13, models droplet; Development Map, standalone)

- `assets/randolph-east.js`: the north side of Randolph from One Pru to Harbor Point, one building deep. Nine buildings: One and Two Pru, Aon, BCBS, 340 on the Park, the Buckingham, Outer Drive East, North Harbor Tower and Harbor Point, with their podiums. 26 OSM rings.
- Exports `buildRandolphEast`, `RANDOLPH_EAST_CENTRE`, `RANDOLPH_EAST_BBOX`, `randolphEastSite`, `randolphEastBuildingFootprints` (26 rings).
- y = 0 is 181.0 m NAVD88, the lower-level grade. Upper Randolph is a deck 9-12 m higher, and the buildings rise from y = 0.
- Heights come from a 4 m LiDAR grid, using each roof's mode. Measured: Aon 344.4 (screen 351), One Pru 179.8, BCBS 224.4/236.6, 340 on the Park 212.8, Buckingham 128.2, ODE 110.5/99.5, NHT 166.1.
- Assumed: Two Pru's crown (pyramid to 282, spire to 303 m), Harbor Point 169.5 m and One Pru's mast 278 m. The LiDAR got too few returns on these.
- 2,485 triangles, 16 materials, 109 instanced Aon piers, ten 512 px facade textures. The GLB was exported in Node with flat colours in place of the textures.
- Lint: two FLICKER pairs, both between the film city layer's "MeshBasic #ffffff textured" facades at y = 2. Neither is this model's.
- Photos show BCBS in gray-blue glass, not black. Two Pru's chevron gables are not drawn.
- 2026-12-13 streak fix: split masses are now inset before they're clipped. Clipping first let the inset open a 0.25 m see-through slot down One Pru's south face (to 164.8 m) and a 0.28 m one behind Outer Drive East's slab. Now 2,499 triangles. The GLB is `previews/randolph-east/randolph-east-streakfix.glb`; the probe is `refs/randolph-east/probe-bcbs.mjs`.
