- **DuSable Park (dusable-park, 2026-12-03; dev map, standalone).** `model-library/dusable-park/dusable-park.js`: `buildDusablePark({ THREE, origin, previewWater })`,
  `DUSABLE_PARK_CENTRE` [-87.6132, 41.88954], `DUSABLE_PARK_BBOX` [-87.613908, 41.888773, -87.612539, 41.890402], `dusableParkSite(origin)`.
  The outline is OSM way 30503627; the layout is placed by eye from the Ross Barney/Brook axonometric (Urbanize, 2025-04):
  entry plaza with statue (assumed design) and DUSABLE pylon, a trio of low hills (to 3.4 m), stone steps and an arched bridge
  to the flyover (permit 101082662; its end at 6.5 m is assumed), two corten lattice portal pavilions 6.1 m high (permit 101077431),
  prairie with a stone-stump ring, timber boardwalk with a rock strip and white seawall cap on the river and lake, a mural wall, instanced trees.
  13,910 triangles, 24 materials. Stays east of the drive (400 Lake Shore's bbox ends at -87.61431). No footprints function (no OSM buildings on the site).
  Previews and GLB: `model-library/dusable-park/stills/`; droplet harness `model-library/dusable-park/refs/views.mjs` (Linux Chrome, `--glb`).

# DuSable Park: sources

| File | URL | Author / publisher | License | Date | Shows | Taken |
|---|---|---|---|---|---|---|
| osm.json (osm.ql, osm_summary.py) | Overpass via `overspan` | OpenStreetMap contributors | ODbL | 2026-12-03 | Way 30503627 (landuse=construction, DuSable Park); LSD bridge 59427920 / 751520462-464; Navy Pier Flyover 267163766 | The park outline (measured); the drive and flyover positions |
| private/r1.jpg | https://chicago.urbanize.city/post/renderings-emerge-long-awaited-dusable-park | Ross Barney Architects and Brook Architecture, via Urbanize Chicago | news rendering, private | 2025-04 | Prairie, stone stumps, corten portals, timber boardwalk rail | Prairie and stump ring, rail, portal look |
| private/r2.jpg | same | same | private | 2025-04 | Context axonometric of downtown | Location check only |
| private/r3.jpg | same | same | private | 2025-04 | Axonometric plan of the park from the south-west | The whole layout (placed by eye) |
| private/r4.jpg | same | same | private | 2025-04 | Entry plaza looking east, DUSABLE pylon, pavilion | Plaza, pylon |
| private/r5.jpg | same | same | private | 2025-04 | The two corten "word" portal groups either side of a path | The two pavilions |
| private/r6.jpg | same | same | private | 2025-04 | Boardwalk, rock strip, white seawall cap on the lake | Boardwalk section |
| private/r7.jpg | same | same | private | 2025-04 | Stone steps up the planted hill to the arched white bridge onto the flyover; mural wall | Steps, bridge, mural wall |

Text facts: Urbanize Chicago (May 2025; designers, entry plaza, promenade, east boardwalk, trio of hills, wetlands,
prairie, flyover connection; $15 M with $10 M from Related Midwest); the brief (Park District: boardwalk, two pavilions,
statue; groundbreaking 2026-10-27, opening summer 2028); permits 101077431 and 101082662 at 451 N Lake Shore Dr.

Not used: Block Club Chicago's article (HTTP 429 on fetch); Chicago Park District documents (not searched, budget);
Cook County LiDAR (not run, budget). Nothing outside the allowed list was used (no Google, Nearmap or Mapillary).
