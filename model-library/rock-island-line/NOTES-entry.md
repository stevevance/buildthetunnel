### Rock Island line and Metra train (`assets/rock-island-line.js`, 2026-12-04)
- `buildRockIslandLine` draws Metra's Rock Island main line from Polk St (lat 41.8720) to 18th St (41.8567): a ballast bed, painted ties and rails; three tracks to 180 m south of Roosevelt Rd, two from there. 6,840 triangles, 3 materials.
- `rockIslandTrack(origin, "southbound")` is the west track every 5 m at top of rail (y = 0.35), north to south; OSM's `railway:preferred_direction` shows right-hand running. Also "northbound" and "east".
- `buildMetraTrain({ THREE, cars: 6 })`: an MP36PH-3S and gallery cars, the last a cab car; 176.2 m, 2,092 triangles, 10 materials. Children and `userData.from`/`len` as `buildCrossTowner`, so `placeTrain` works; `layout: true` strings it along -z.
- Fitted to the neighbours, not to the ground: nudged up to 2.5 m west at Roosevelt Rd (the viaduct model's pier is square to the road) and up to 3.9 m west near 14th St, and the third track ends 440 m early, both for the bridge model's Clark St ramp site. Trim that ramp rectangle's south-west corner and both can go back to OSM (`nudge`, `Z3A`, `Z3B`).
- The real bed is at grade at Roosevelt Rd (180.3-180.8 m NAVD88), +3.9 m at Polk St and +2.8 m at 16th-18th St; the model is flat at y = 0.14.
- Clearances: `refs/rock-island-line/clearances.txt`. Stills and GLBs: `node refs/rock-island-line/views.mjs <out-dir> --glb`.
