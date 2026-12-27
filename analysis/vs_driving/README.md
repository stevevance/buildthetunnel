# Faster than driving

Builds the data behind [driving.html](https://explore.buildthetunnelchicago.org/driving.html): the CrossTowner trips that beat driving to work at 8 AM by the widest margin, and how many people make each commute today.

Run from the repo root, in order. Steps 2 and 3 call Mapbox and need `MAPBOX_ACCESS_TOKEN` in `.env`. Responses are cached in `work/drive_cache.json`, so a rerun only pays for new pairs.

| Step | Command | Makes |
|------|---------|-------|
| 1 | `node analysis/vs_driving/pairs.mjs` | `work/pairs.csv`: every station pair in the planner's 8 AM matrix, today and CrossTowner minutes |
| 2 | `node analysis/vs_driving/shortlist.mjs` | `work/check.csv`: a seeded random sample of 150 X-route pairs 3+ miles apart, driven to fit a drive-time estimate, plus the 1,000 pairs it ranks most promising |
| 3 | `node analysis/vs_driving/drive_times.mjs` | `work/drives.csv`: Mapbox `driving-traffic` time for each pair, plus 3 minutes to park |
| 4 | `node --max-old-space-size=12000 analysis/vs_driving/commuters.mjs` | `work/commuters.csv`: LODES 2023 workers living within a 20-minute walk of the origin and working within a 10-minute walk of the destination |
| 5 | `node analysis/vs_driving/results.mjs` | `analysis/results/x_vs_driving.csv` and `x_vs_driving_summary.json` (committed) |
| page | `node analysis/build_vs_driving.js` | `driving.html`, `data/driving-trips.json` (the full table) and `data/crosstowner-vs-driving-trips.csv` (its download) |

Notes:

- **Departure time:** `drive.mjs` sets `DEPART` (`2027-01-12T08:00`, a Tuesday). Mapbox accepts only future departures, so move it forward before that date passes. The cache is keyed by it.
- **Drive endpoints:** drives start and end at each station's first walk access point in `planner/data/walk/index.json`, which is on a street. Union Station and Ogilvie use their street addresses, because a point inside a station made Mapbox detour (Arlington Heights to the Union Station point came back 84 minutes instead of 74).
- **Google Maps checks:** `google_checks.json` holds the ranges looked up manually on the Google Maps website (2026-12-27). The page compares them with Mapbox, and `build_vs_driving.js` stops if its sentences about them stop being true.
- **Detour flag:** `drive_times.mjs` flags a route more than 1.8 times the straight-line distance. Check flagged rows by hand.
- **LODES downloads:** the files go to `analysis/data/lodes/` (gitignored) on first run.
