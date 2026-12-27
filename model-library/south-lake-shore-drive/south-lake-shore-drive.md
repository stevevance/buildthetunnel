# South Lake Shore Drive (US 41) at South Works: sources

An existing road, from 79th St to near 91st St, made for Chicago Cityscape's Development Map (2026-12-26) from the road
in this repo's South Chicago cab ride film. The film keeps its own copy (`assets/southworks.js`), with moving cars.

| Source | Publisher | License | Taken from it |
|---|---|---|---|
| `brag-output/2026-12-24-cab-ride-south-chicago/assets/southworks-data.js` | OpenStreetMap contributors | ODbL | Both roadways' lines, lane counts, junctions; the medians run between them |
| CookOrtho2025 image service | Cook County | Public data | Parking lanes, bike lanes and buffer, sidewalks, lamps' side and spacing |

- `node refs/build-data.mjs` writes the DATA line from the film's data. Points under other models' ground (the hospital, the ore walls) get no sidewalk.
- North of 87th St: parking lanes, a buffered bike lane, a sidewalk on both sides. South of it: a sidewalk on the west side only.
- **Simplified:** the medians don't shift to make turn lanes, and the hatched paint beside them is left out.
- **Assumed:** each tree's place and size, the lamps' height and design. No cars.
- Everything is flat, from y = 0. About 61,000 triangles, 22 ms to build in Node.
- Copy at `js/models/south-lake-shore-drive.js` in the Cityscape repo: keep the two the same.
