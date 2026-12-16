**Field Museum (`field-museum`, Dev Map, droplet, 2026-12-16).** `model-library/field-museum/field-museum.js`:
`buildFieldMuseum`, `FIELD_MUSEUM_CENTRE` [-87.61704, 41.86621], `FIELD_MUSEUM_BBOX`, `fieldMuseumSite`,
`fieldMuseumBuildingFootprints` (OSM way 24825537). The 1921 Graham, Anderson, Probst & White building (Burnham and
Pierce Anderson's design): colonnaded wings, corner pavilions, north and south six-column porticos, Stanley Field Hall's
gable roof with its skylight (ridge 31.1 m), terraces, forecourts and grand stairs. Heights from the 2022 LiDAR
(y = 0 at 186.6 m NAVD88), details from Commons photos. 46,844 triangles, 12 materials, 3 canvas textures after the 2026-12-15 facade refinement (fluted Ionic columns, real entablatures, window reveals, baked shading and marble wear); builds in Node untextured
(`refs/check.mjs`: GLB, sidecar, stills). Not linted: scene-lint loads Dev Map models only from `assets/<slug>.js`;
lint it on the Mac. Light courts and the perimeter galleries' low skylit roofs are simplified (not drawn / flat).
