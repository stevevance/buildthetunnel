# Trip planner: bike options (plan)

Status: approved by Steven 2026-11-29 (15-minute limit, 2-minute parking, CTA note); implemented locally, not yet
committed or deployed. See "Decisions" below.

## Goal

Let a rider say they'll bike to the station, so the planner can reach stations a walk can't. Two options, both off by
default, beside the 25-minute walk toggle (planned separately):

| Option | Start of the trip | End of the trip | Who it's for |
|---|---|---|---|
| **I will bike there** | bike to the station, park, board | walk, as now | bike-and-ride: lock up at the station |
| **I will bring my bike with me** | bike to the station, board with the bike | bike from the station | riders who take the bike on the train |

The two are one choice with three states (walk, bike there, bring the bike), so they're radio buttons or a select, not
two independent checkboxes: "bring my bike" already includes biking to the station.

Why: the Hyde Park example (5311 S Maryland Ave to Evanston) shows the walk limit hiding a faster trip (about 83 min
on the X1 vs 95 min shown). A bike puts several times as many stations in reach.

## Decisions (Steven, 2026-11-29)

| Question | Decision |
|---|---|
| Bike limit | **15 minutes** (a ride under 16 counts), about 4.0 km of streets |
| Park and lock | **+2 min** at the start, "bike there" only |
| CTA trains in the rush | **A note, not hidden trips.** For "bring my bike", a trip with a CTA rail leg says "CTA's rules don't allow bikes on 'L' trains weekdays 7-9 AM". CTA's own page (transitchicago.com/bikeandride, checked 2026-11-29) still says no bikes on 'L' trains weekdays 7-9 AM and 4-6 PM; Steven believes CTA now allows bikes at all times, so the note is easy to drop if he confirms |
| Metra, CrossTowner | Metra allows bikes on all trains (per CTA's page); CrossTowner assumed to |
| Walk tiles | `KEEP_TILE_M` **4200** (4.0 km + margin), uploaded as walk version `2026-11-29` |
| Divvy | not in this change |

The sections below are the original proposal, updated to these decisions.

## The model

| Setting | Value | Notes |
|---|---|---|
| Bike speed | 10 mph (16.09 km/h) | Steven's figure; an average with stops, on the walking network |
| Bike limit at each biked end | 15 min (under 16, like the walk) | about 4.0 km of streets |
| Park and lock | +2 min at the start, "bike there" only | none when the bike comes along |
| Walk speed and limit | unchanged (2.75 mph, under 21 min; 26 with the 25-minute toggle) | applies to every walked end |
| Today vs CrossTowner | same setting for both | keeps the comparison fair |
| Transfers inside a trip | unchanged | those walks are in the matrix (R5's own), not the planner's |

The bike uses the same OpenStreetMap network as the walk, at the bike speed. That network already leaves out
expressways; it keeps a few pedestrian-only paths and stairs, so bike times will be slightly optimistic. Say so on the
methodology page rather than build a separate bike network now.

## Data: the walking map has to grow

The walk tiles keep only tiles within 2 km of a station (`KEEP_TILE_M = 2000` in `planner/tools/build-walk-tiles.mjs`),
enough for a 26-minute walk (1.92 km) but not for 15 minutes of biking (4.0 km).

| Keep radius | Tiles | Size |
|---|---|---|
| 2.0 km (walk version 2026-11-27) | 2,725 | 37.8 MB |
| **4.2 km (walk version 2026-11-29)** | 4,739 | 52.1 MB |

Station access is unchanged by the rebuild (140 by entrance, 7 by platform, 252 snapped, 0 far, 5 with none), and
every old tile is still in the new set. The tiles live on R2 behind the
`buildthetunnel-media` Worker, not in git or on Pages, so size is a cost per search, not a repo problem.

Per search, a biked end loads the tiles within about 4.3 km: 60-80 tiles (a walked end loads about 15). They load
only when a bike option is chosen.

Steps:
1. Set `KEEP_TILE_M` to 4200 (4.0 km plus a margin) and re-run `node planner/tools/build-walk-tiles.mjs` (about a
   minute, ~3 GB of memory).
2. Check its stats: tile count, bytes, and that station access (`entrance`, `snap`, `far`, `none`) is unchanged.
3. Upload under a new version with `planner/tools/upload-walk-tiles.sh <version>`, and set `walkBase` and `walkVersion`
   in `planner/config.js`. The old version stays on R2, so a rollback is a config change.

The trip matrix is not rebuilt.

## Planner changes (`planner/app.js`, `planner/config.js`)

1. **Config:** `bikeSpeedKmh: 16.09`, `maxBikeMin: 15`, `bikeParkMin: 2`.
2. **Per-end speed and limit:** today `walkMPerMin()` and `walkCapM()` are global. Make them take the end's mode
   (`walk` or `bike`), and pass it through the Dijkstra in `walkBase` (the street walk), the straight-line fallback
   (`walkMinutes`, line ~584), `candidateStations`/`nearestStations`, and the tile loader (`walkTilesAround` radius).
   The cache of routed ends must key on the mode too, or a walk result gets reused for a bike.
3. **Which end is biked:** "bike there" bikes the start only; "bring my bike" bikes both. The 2-minute park-and-lock
   is added to the start's access time for "bike there".
4. **Trip text:** "Bike 12 min to 51st/53rd St. (Hyde Park), park and lock (2 min)" / "Bike 9 min to your
   destination"; the map draws biked legs in their own style.
5. **No-route message:** "more than a 15-minute bike ride from any station" when the end was biked.
6. **Bikes aboard (bring my bike):** the planner can't reroute around lines that refuse bikes (that would mean a
   new matrix), so it flags them; trips are never hidden. For the 8 AM slice, a trip with a CTA rail leg (`mode`
   `SUBWAY` in the matrix, which includes the Red Line Extension) gets the note "CTA's rules don't allow bikes on 'L'
   trains weekdays 7-9 AM". Metra and CrossTowner legs are assumed to allow bikes. Bus racks (2-3 bikes) are
   mentioned on the methodology page only.
7. **Share links:** `&bike=there` or `&bike=bring`; read it back on load, like `sl`.
8. **Combined with the 25-minute walk toggle:** that toggle applies to every walked end; a biked end uses the bike
   limit.

## Logging (Worker and D1)

- New column `access_mode` (`walk`, `bike_there`, `bring_bike`) in `trips`: `ALTER TABLE trips ADD COLUMN access_mode
  TEXT;` on the remote `planner_emails` database, and the Worker's insert (`worker/src`, the `trips` INSERT near
  line 194) accepts it. Deploy the Worker before the planner starts sending it.
- The same column will carry the 25-minute walk toggle (`walk25`), so both options share one migration.
- Update the `trips` row in the repo's CLAUDE.md table.

## Methodology page

A short section, "Biking to the station": the two options, 10 mph on the walking network, the 15-minute limit,
the 2-minute park-and-lock, the bike-rules caveat, and that times are slightly optimistic for the reasons above.

## Testing (local, port 8891, never the live site)

1. Point `walkBase` at the local build (`data/walk`) and run `python3 -m http.server 8891`.
2. Trips:
   - 5311 S Maryland Ave to Evanston: with "bike there", it should board the X1 at 51st/53rd (or 55th-56th-57th).
   - An address 3-5 km from any station, in the suburbs: walk finds nothing, bike finds a trip.
   - "Bring my bike" on a trip that uses the Red Line: the CTA warning shows.
   - The same trips with no bike option: the results match today's live planner exactly.
3. Speed: time the street routing for a biked end on a phone-class device (the Dijkstra covers ~7 times the area of a
   walk). Target under 300 ms after the tiles load.
4. Share links reproduce each option; the logged row has the right `access_mode`. The Worker only accepts the live
   origin, so local tests don't write rows; test the insert with a direct request instead.

## Rollout

1. Rebuild and upload the tiles (nothing changes for riders yet: config still points at the old version).
2. D1 migration, Worker deploy.
3. Planner changes and methodology, tested locally, then config switched to the new tiles, committed and pushed
   together.

Estimated effort: about half a day, most of it the per-end mode change in `app.js` and testing.

## Open questions (answered 2026-11-29)

1. **Bike limit:** 15 minutes.
2. **Park-and-lock time:** 2 minutes.
3. **CTA trains during rush hour:** a note; trips aren't hidden.
4. **Metra's bike rules:** bikes allowed on all trains (per CTA's bike page; worth a check against Metra's own
   policy). CrossTowner: assumed allowed, and the methodology says so.
5. **Divvy:** not in this plan.
