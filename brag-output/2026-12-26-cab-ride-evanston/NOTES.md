# Cab ride: Howard St to Davis St, Evanston (rough)

The last part of the joined northbound ride (93rd St to Davis St; plan in `../2026-11-24-cab-ride-hyde-rogers/TODO.md`). It is its own light
scene, on the South Chicago film's engine, and picks up where the Rogers Park film stops, at Howard/Clark. That film is unchanged.

**Status, 2026-12-26:** rough v6, for judging pace and shots. v6 (57 s): the 93rd St to Davis St card comes last (after Northwestern and INQUIRE), and
Northwestern's Intercampus Shuttle comes down Sheridan Rd past the #201 (both now 3.8 times life size; its purple is assumed; route confirmed on the university's page, `assets/bus.js`). v5 (57 s) ends 5 s sooner and higher up, not close to
Ryan Hall, which has a leader line and label (`assets/labels.js`); CTA's #201 bus, 4.5 times life size, goes up Sheridan Rd (`assets/bus.js`, path from CTA's GTFS). v4 (62 s) flies the last shot like a drone, as Steven asked (`assets/flight.js`): straight up,
then off to the right toward Ryan Hall still facing up the tracks, then turning to face it; no zoom. v3 ended at Ryan Hall, with new cards and Purple Line trains. v2 straightened the tracks (Steven: they jerked to one side and back): OpenStreetMap's
line is straight pieces with small corners, so `fair()` in `tools/build-data.py` fits the smoothest line near it (median 8 cm away, at most 1.6 m, at the curve into
Davis St), and positions are kept to 0.1 mm, since rounding to the centimeter alone shook the camera at 8x. 55 s: 5 s at Howard/Clark, Main St at 17.2, Davis St at 33.5, then a 21.5 s
flight from the train over downtown Evanston to Northwestern's campus and lagoon. 8x speed, as that film runs after Rogers Park; top speed 67 mph.

| Real | Assumed |
|---|---|
| Both UP North tracks, the Purple Line's, the bridges, streets, parks, shore and building outlines (OpenStreetMap) | The CrossTowner platforms and canopies at Main St and Davis St: their places are Metra's own platforms, made long enough for the train |
| Heights of buildings and embankments (Cook County's 2022 LiDAR, above the ground beside them; the film's ground is flat) | The overhead wires, wall colors, windows, roofs, most trees, parked cars |

- The campus is plain volumes (200 buildings inside Northwestern's boundary). Its full build-out is #30 in `model-library/TODO.md`, to be planned later.
- The trip card: 93rd St to Davis St, 97 min and 2 transfers today, 82 on the X1 (Trip Planner, 8 AM, station to station; Steven asked for the line about transfers). The 59th St card (73 and 54)
  moves to the Rogers Park film's Hyde Park stretch when the films are joined.
- The last flight ends at Ryan Hall (`model-library/ryan-hall`), home of INQUIRE, Northwestern's quantum institute (its own contact page gives Ryan Hall as its address).
- The clock is set back from the X1 that leaves 93rd at 7:52 and is at Davis St at 8:56 (crosstowner-xroutes-gtfs).
- Two Purple Line trains (`model-library/cta-trains`, 5000-series, 6 cars), one each way, right-hand running at 45 mph: assumed timing, not a schedule.
- No music or credits yet: those come when the parts are joined. The card wording is new and unreviewed.
- OpenStreetMap is missing many houses west of the tracks and near the lake in south Evanston, so those blocks look thin.

| Task | Command |
|---|---|
| Map data | the queries in `cache/*.ql` (Chicago Cityscape CLI), `tools/fetch-lidar.py cache/lidar.npz`, then `tools/build-data.py` |
| Stills | `node tools/stills.mjs <out-dir> 2 15 42` |
| Sound | `node tools/place-audio.mjs` after any timing change |
| Preview | `node tools/direct-render.mjs --size 720 --draft --output <name>.mp4` |
