# South Works shoreline and grounds: sources

The open land between South Lake Shore Drive and Lake Michigan, 79th St to the Calumet River, as it stands, made for Chicago
Cityscape's Development Map (2026-12-26) from the ground in this repo's South Chicago cab ride film, whose own files are unchanged.

| Source | Publisher | License | Taken from it |
|---|---|---|---|
| The film's `assets/southworks-data.js` and `cache/southworks.json` | OpenStreetMap contributors | ODbL | Shore, slips, streets, tracks and paths |
| CookOrtho2025 image service | Cook County | Public data | Ground cover in 4 m cells, bushes, what each stretch of shore is made of |

- `node refs/build-data.mjs` writes the DATA line. It skips paths and bushes on the ore walls' and the quantum park's sites.
- **Differs from the film:** the lake side of Steelworkers Park is loose rock, as in the aerial; the film has a dock wall there.
- **Water:** the map draws it at y = 0, so the shore drops to 1.6 m below that, on faces drawn from the water's side only. Really about 2.4 m.
- **Assumed:** each rock, the walls' look, the bushes' heights, the breakwater between OpenStreetMap's two pieces.
- **Left out:** barges, sheds, fences, rail tracks, and all land west of the Drive.
- Copy at `js/models/south-works-ground.js` in the Cityscape repo: keep the two the same, then bake the map's ready-made file again.
