- **Howard/Clark area** (`assets/howard-clark-area.js`, 2026-12-06): the 119 buildings round the Howard/Clark stop for the
  film's ending, from OSM footprints (via the city layer) and 2022 Cook County LiDAR heights per building. Types inferred
  from size, height and frontage: courtyard flats and three-flats (brick, limestone base and coping, sills), gabled
  houses, garages, shopfronts on Howard and Clark/Chicago Ave, the shopping centre's three big boxes, the 51 m tower at
  Chicago Ave in Evanston. 60,961 triangles, 14 materials, windows instanced. Facades assumed (no photos used); no
  building names (Overpass was unreachable from the droplet). `{ film: true }` sets every building on y = 0.
  Site = the building footprints only; howardClarkSite()'s area is excluded. GLB in previews/howard-clark-area/.
