- **Chicago/Halsted area** (2026-12-08, droplet, tier L): `assets/chicago-halsted-area.js` (+ `chicago-halsted-area/footprints.js`)
  draws 157 buildings within about 430 m of the Chicago/Halsted stop for the two 360 views. WaterSaver Faucet Co.'s HQ
  (OSM way 210307938, 701 W Erie; city-layer i 4807 + its west wing i 7936) in detail: LiDAR 13.6 m main block, 15.2 m
  wing with an 18.5 m strip, 41 rooftop-unit cells, grey panels, ribbon glazing, entrance, canopy and sign from the
  company's photo. The rest: city-layer OSM footprints, 2022 LiDAR heights (the layer had most at 6 m), type-based
  facades with instanced windows. 31,441 triangles, 24 materials, about 150-650 ms. Not yet hooked into the film: it
  needs the import, scene.add with `film: true`, a MODEL_SITES entry and a city-layer skip on `chicagoHalstedAreaSite`.
  Generators and LiDAR scripts in refs/chicago-halsted-area/; GLB in previews/chicago-halsted-area/.
