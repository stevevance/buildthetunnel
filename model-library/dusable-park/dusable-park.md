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
| private/r7.jpg | same | same | private | 2025-04 | Stone steps up the planted hill to the arched white bridge onto the flyover; mural wall | Steps, bridge, mural wall; v3: the bridge's direction (west from the stair top to the flyover beside the drive) and the arch |
| (2026-12-17) fly.json, not kept | Overpass via `cli/overpass.php` | OpenStreetMap contributors | ODbL | 2026-12-17 | Flyover ways 756335277 and 267163766, outlines 927021733, 751520464, 751729630 | The flyover's centreline and edge beside the park |
| (2026-12-17) LiDAR samples, not kept | ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022 ImageServer | Illinois State Geological Survey | public | 2022 | Flyover deck 183.9 m; Ogden Slip water 175.7 m | The flyover's deck height; where the old bridge ended |

Text facts: Urbanize Chicago (May 2025; designers, entry plaza, promenade, east boardwalk, trio of hills, wetlands,
prairie, flyover connection; $15 M with $10 M from Related Midwest); the brief (Park District: boardwalk, two pavilions,
statue; groundbreaking 2026-10-27, opening summer 2028); permits 101077431 and 101082662 at 451 N Lake Shore Dr.

Not used: Block Club Chicago's article (HTTP 429 on fetch); Chicago Park District documents (not searched, budget);
Cook County LiDAR (not run in v1; used in v3 for the flyover only, not the park's grade). Nothing outside the allowed list was used (no Google, Nearmap or Mapillary).

## Notes

- **v3, 2026-12-17 (bridge fix, bollards removed).** The pedestrian bridge (permit 101082662) ran due north from the
  hill to z -78 at an assumed 6.5 m and stopped over Ogden Slip; LiDAR shows water there and the nearest flyover deck
  42 m further north. It now runs W 13 deg N from the stair top (13, -29) to the flyover's east edge beside the drive
  (-43.45, -42), 57.9 m, the deck rising from the hilltop (~3.3 m) to the flyover's measured 4.55 m, with posts, top
  and mid rails; the arch springs from a footing at the flyover's foot and from the hill's west flank. Option
  `flyoverLanding` (default true) adds an 18 m piece of flyover deck, a column and railings for it to land on, since
  the map's Lake Shore Drive bridge copy (v1) has no flyover; set it false when that copy is updated to v2.
  BRIDGE_N is gone; the bbox is now the outline's (north 41.89024). Moved one hill-flank tree off the bridge line and
  dropped one drive-bed tree under the landing; shrubs within 3.2 m of the bridge line are skipped.
- Removed the 26-post ring of 1 m black "bollards" (`mat.dark`, filtered to the oval lawn's rim): they read as stray
  posts on the Dev Map. Benches kept.
- Still open: the other drive-bed trees (x -45 to -43) stand under the flyover's line and would pierce it once the
  map draws the v2 flyover.
- Stills 09-14 (2026-12-17): bridge aerial, from the plaza, from the slip, the oval lawn from above, the joint, from
  the north-west.
