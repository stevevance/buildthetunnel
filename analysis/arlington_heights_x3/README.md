# Arlington Heights to the Sears Tower

Source for the private artifact page https://claude.ai/artifact/1cjVBcaYsvSq33vZ34V8X4 (made 2026-12-10). It shows a weekday 8 AM commute from a house a 10-minute walk from Arlington Heights station to the Sears Tower:
- **X3:** 68 minutes.
- **Metra today:** 83 minutes.
- **Driving:** 77 minutes, including 3 minutes to park.

It also has a 10-minute walkshed map at each end, with residents, workers and commuters. This folder isn't deployed to the site.

## Rebuild the page

```
node analysis/arlington_heights_x3/build.mjs
```

That inlines `data.js` into `template.html` and writes `arlington-heights-x3.html` (gitignored). To update the artifact, publish that file to the URL above with the Artifact tool. Text and numbers live in `template.html`; map layers live in `data.js`.

## Regenerate the inputs

Each script takes this folder as its first argument. `lodes` links to `analysis/data/lodes/`; run `analysis/vs_driving/commuters.mjs` once to download the LODES files there.

| Script | Reads | Makes |
|--------|-------|-------|
| `scripts/x_jobs_walk10.mjs <lodes> <out.csv>` with `ONLY="Arlington Heights" ALLBLOCKS=1 GEO=ah_walk738.geojson BLOCKS=ah_blocks738.json` (and the same for `"Chicago Union Station"` → `us_*`) | planner walk tiles, LODES | 10-minute walksheds and the blocks inside them |
| `scripts/ah10_numbers.mjs <this folder>` | the two `*_blocks738.json`, LODES, Census API (`CENSUS_API_KEY` in `.env`) | residents, workers, commuters, and the share in 1–4 unit buildings |
| `scripts/walk_parcels.mjs <this folder>` | `parcels/sf.json` (Cook County Assessor single-family parcels near the station) | `parcels/sf_walk.json`, each house's walk to the station; the house was picked from these |
| `scripts/ah_map_data.mjs <this folder>` | `ah_drive_house.json` (Mapbox route), the walksheds, planner lines and walk tiles | `data.js` |

## Choices worth knowing

- **The house:** 234 S. Dunton Ave. (PIN 03321010360000, class 203), a 9.9-minute walk on the planner's network. The page names only the 200 block.
- **Transit times:** from the live trip planner. **Drive times:** Mapbox `driving-traffic`, departing 8 AM Tuesday, January 12, 2027, checked against Google Maps by hand.
- **The lake:** `data.js` carries a `hydro` layer that the page doesn't draw. `ah_map_data.mjs` kept only single polygons, and Lake Michigan is a MultiPolygon in `analysis/data/hydro.geojson`, so the lake would need that fixed before it can be shown.
