# Modeling budget log

What each modeling run used, for picking tiers and spotting overruns. The rules are in `MODELING.md`; agents don't need this file.

## From 2026-12-21 (Opus 5.6)

One row per run, printed by `python3 tools/agent-cost.py row <run folder or transcript>` (`models-pull` prints them for a droplet run).
A split model has a row per job. "Peak context" is what a tier's token cap means.

| Date | Run | Model, effort | Minutes | Tool calls | Peak context | Cost | Result |
|---|---|---|---|---|---|---|---|
| 2026-12-21 | Ore walls, one agent (tier M) | claude-opus-5-6, medium | 12.9 | 48 | 256k | $3.18 | passes |
| 2026-12-21 | Ore walls split: structure, and its fixes | claude-opus-5-6, medium | 9.7 | 36 | 250k | $4.09 | passes |
| 2026-12-21 | Ore walls split: facade, and its fixes | claude-opus-5-6, medium | 4.7 | 18 | 171k | $1.66 | passes |
| 2026-12-21 | Ore walls split: grounds, and its fixes | claude-opus-5-6, medium | 6.9 | 26 | 203k | $2.31 | passes |
| 2026-12-21 | Ore walls split: checker | claude-opus-5-6, medium | 1.8 | 17 | 175k | $1.14 | 10 fixes found |
| 2026-12-26 | RPM kit (guideway, stations' shared parts, corridor table) (tier L) | claude-opus-5-6, medium | 15.9 | 204 | 298k | $4.28 | passes |
| 2026-12-26 | RPM Lawrence (tier L) | claude-opus-5-6, medium | 9.1 | 155 | 277k | $3.03 | passes |
| 2026-12-26 | RPM Argyle (tier L) | claude-opus-5-6, medium | 7.0 | 88 | 212k | $2.22 | passes |
| 2026-12-26 | RPM Berwyn (tier L) | claude-opus-5-6, medium | 7.4 | 117 | 222k | $2.34 | passes; bike rack raised after |
| 2026-12-26 | RPM Bryn Mawr (tier L) | claude-opus-5-6, medium | 11.4 | 157 | 237k | $2.77 | passes; lifted 0.12 m after |
| 2026-12-26 | RPM under-L trail and plazas (tier L) | claude-opus-5-6, medium | 31.7 | 186 | 306k | $5.90 | passes; over the time and call caps |
| 2027-01-01 | Fifth Third Arena's grounds (tier M) | medium | 11.7 | 46 | 272k | $3.48 | passes; over tokens, cloud session |
| 2027-01-01 | Southgate Market (tier M) | medium | 21.3 | 45 | 251k | $4.08 | passes; over time, tokens, cloud session |
| 2027-01-01 | CTA 3200-series (tier M) | medium | 33.0 | 51 | 238k | $3.51 | passes; over time (Commons rate limits), tokens, cloud session |
| 2027-01-01 | Northwestern campus (tier L) | medium | 21.3 | 48 | 318k | $4.62 | passes; over tokens, cloud session |

**The trial:** one agent $3.18; split $9.20. Steven, shown both without labels, liked the split one slightly better and decided
it isn't worth three times the cost. The two agreed closely on the walls' length, height and thickness. Not a pure test of
splitting: the split version's agent also used Park District and WTTW photos, which the single agent left out, reading them as
outside the allowed sources, and it had a round of fixes. (Split runs' minutes leave out the wait between rounds.)

## Library scan, 2026-12-21

Every model through `model-views.mjs --check`, with no tier: 102 scanned, 54 pass, 46 flicker. Nothing was fixed (Steven: list only).
The other two aren't defects: `rle-kit` is parts, not a model, and `kiss-train` imports a three.js file on purpose (its flicker
wasn't checked; it's too big for the linter). The areas are for ranking, not measurements: the 8 biggest pairs per model, as
seen from one direction each. Scanned with each builder's default options, so a part the Development Map turns off may count.
Looked at by eye and real: `museum-park`, `mccormick-square`, `roosevelt-collection`, `old-post-office`.

| Model | Flicker shown, m² | Pairs | On the Development Map | Worst place (x, y, z) |
|---|---|---|---|---|
| `museum-park` | 3490.2 | 21 | yes | 59, 20.5, 118.73 (fixed 2026-12-21) |
| `mccormick-square` | 702.2 | 8 | yes | 131.5, 2, 37.57 (fixed 2026-12-21) |
| `rle-michigan` | 266.8 | 34 | yes | 27.41, -0.04, -28.82 |
| `howard-clark` | 115.4 | 4 |  | 28.14, 5, 155.34 |
| `crosstowner-train` | 93.6 | 46 |  | -0.13, 3.918, 2.55 |
| `rle-111th` | 69.0 | 36 | yes | 8.25, 11.08, -136.94 |
| `north-ave-yard` | 64.3 | 13 | yes | -3415.93, 4.338, -4890.92 |
| `roosevelt-collection` | 63.6 | 4 | yes | 57, 18.6, 96.33 |
| `rle-103rd` | 63.4 | 27 | yes | -0.07, 11.645, 30.91 |
| `rle-130th` | 38.1 | 20 | yes | -61.3, 2.848, -141.14 |
| `target-clark` | 21.7 | 2 | yes | 36.31, 3.683, -101.24 |
| `roosevelt-road-bridge` | 18.7 | 5 | yes | 261.9, 7.6, -21.71 |
| `chicago-halsted-area` | 17.4 | 15 | yes | -160.25, 1.9, -56.66 |
| `old-post-office` | 14.9 | 3 | yes | 54.8, 25.367, 61.7 |
| `amtrak-cardinal` | 12.1 | 10 |  | -13.6, 2.333, 1.52 |
| `clybourn-station-house` | 11.7 | 4 | yes | 9.89, 6.017, -26.21 |
| `roosevelt-yards` | 11.0 | 8 | yes | 23.42, 2.783, 151.37 |
| `willis-tower` | 10.8 | 4 | yes | -34.42, 4.451, 27.68 |
| `union-station-chicago` | 10.0 | 2 | yes | -17.22, 17.4, -18.83 |
| `south-portal` | 8.7 | 3 | yes | -17.08, -0.564, -59.78 |
| `ogilvie-embankment` | 7.9 | 1 | yes | -20.3, 4.44, 25.8 |
| `fire-stadium-78` | 7.7 | 4 | yes | -22.67, 2.367, -10.1 |
| `st-charles-air-line` | 6.9 | 4 | yes | 580.37, 6.33, -7.99 |
| `mccormick-place` | 6.8 | 3 | yes | -480.5, 32.4, 172 |
| `river-city` | 6.5 | 1 | yes | -38.27, -1.843, 23.6 |
| `ballys-resort` | 5.9 | 23 | yes | -2159.83, 2.533, -3531.1 |
| `station-63rd` | 5.2 | 1 | yes | 9.7, 5.4, -14.48 |
| `division-orleans` | 4.6 | 5 |  | -0.77, 17.62, -45.78 |
| `howard-clark-area` | 4.1 | 3 | yes | 248.7, 6.367, 192.57 |
| `soldier-field` | 3.8 | 3 | yes | -99.2, 4.5, -5.92 |
| `foundry-park` | 3.8 | 1 | yes | 49.35, 20.25, -100.69 |
| `chicago-halsted-station` | 2.4 | 5 | yes | -15.83, 0.8, -43.24 |
| `lake-park-4160` | 2.1 | 2 | yes | 7.03, 2.5, -2.64 |
| `griffin-msi` | 1.8 | 1 | yes | 8.33, 10.4, -48.5 |
| `fifth-third-arena` | 1.6 | 1 | yes | 110.97, 6.867, 17.69 |
| `chicago-blue-entrance` | 1.5 | 4 | yes | -1.94, 3.333, 0.22 |
| `woodlawn-central` | 1.4 | 1 | yes | 79.05, 48.768, -90.95 |
| `rock-island-connection` | 1.3 | 2 | yes | -136.04, 4.544, 135.39 |
| `hobson-school-playscape` | 1.1 | 3 |  | -0.65, 0.809, -8.15 |
| `damen-green-line` | 0.7 | 1 | yes | 12.89, 6.283, 19.55 |
| `hub32-kedzie` | 0.6 | 2 | yes | 31.87, 9.567, 9.15 |
| `north-portal` | 0.6 | 1 | yes | 50.64, 0.742, 62.5 |
| `chicago-halsted-viaducts` | 0.5 | 1 | yes | 7.79, 13.725, 3.86 |
| `obama-center` | 0.4 | 1 | yes | 2.16, 3.4, 122.18 |
| `forest-hill-flyover` | 0.3 | 1 | yes | -2.51, 1.716, -651.82 |
| `lake-shore-drive-bridge` | 0.3 | 1 | yes | 16.58, 5.8, -18.96 |

Worth a look:

- `auburn-park`: reaches 44.5 m past its bbox
- `chicago-halsted-area`: 94 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)
- `division-orleans-area`: 1026 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)
- `division-orleans`: 70 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)
- `hobson-school-playscape`: reaches 5.4 m past its bbox
- `hobson-school-playscape`: stair-stepped ground edges (27 steps, first near x -58, z -116)
- `maggie-daley-park`: 79 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)
- `millennium-park`: stair-stepped ground edges (109 steps, first near x -84.5, z -191)
- `north-ave-yard`: 69 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)
- `ohare-global-terminal`: 244 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)
- `project-1901`: reaches 5.1 m past its bbox
- `roosevelt-yards`: 191 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)
- `roosevelt-yards`: reaches 41.1 m past its bbox
- `shedd-aquarium`: reaches 20.2 m past its bbox
- `woodlawn-central`: 55 pieces with nothing holding them up (may be right: overhead wires, or parts whose support is left out)

## Before 2026-12-21 (Opus 5.5)

Context tokens and wall time per run, as the runs reported them. "Rule" is the cap the brief gave.

| Date | Model | Rule | Minutes | Tool calls | Tokens | Over |
|---|---|---|---|---|---|---|
| 2026-11-27 | UP North Ave yard | 20 min / 200k | 24.5 | 90 | 267k | +34% |
| 2026-11-27 | NewCity | 20 / 200k | 15.4 | 63 | 209k | +4% |
| 2026-11-27 | McCormick Place station | 20 / 200k | 15.9 | 81 | 229k | +15% |
| 2026-11-28 | Low Line | 20 / 200k | 13.0 | 63 | 204k | +2% |
| 2026-11-28 | Ohio St feeder ramp | 20 / 200k | 13.4 | 58 | 210k | +5% |
| 2026-11-28 | Chicago Blue Line entrance | 12 / 120k | 14.9 | 64 | 169k | +41% |
| 2026-11-28 | RLE 103rd (v1) | 20 / 200k | 13.8 | 55 | 201k | 0% |
| 2026-11-28 | RLE parts kit | 20 / 200k | 12.7 | 28 | 197k | 0% |
| 2026-11-28 | RLE 103rd (v2, on the kit) | 20 / 200k | 18.7 | 55 | 257k | +29% |
| 2026-11-28 | Howard/Clark station | 20 / 200k | 19.2 | 70 | 259k | +30% |
| 2026-11-28 | RLE parts kit v3 (polish) | 30 / 300k | 18.9 | 67 | 249k | under |
| 2026-11-28 | The film's ending at Howard/Clark (not a model) | 20 / 200k | 13.2 | 71 | 195k | under |
| 2026-11-28 | RLE 103rd v3 (kit v3, camera match) | 20 / 200k | 17.6 | 37 | 232k | +16% |
| 2026-11-28 | Fifth Third Arena (Blackhawks Ice Center) | 20 / 200k | 18.1 | 46 | 216k | +8% |
| 2026-11-28 | RLE 111th v3 (kit v3, plaza rebuilt) | 20 / 200k | 17.2 | 24 | 219k | +10% |
| 2026-11-28 | RLE Michigan and 130th v3 (together) | 20 / 200k | 14.9 | 46 | 202k | +1% |
| 2026-11-28 | Salt Shed v2 (the named building, the stage) | 20 / 200k | 23.3 | 54 | 223k | +17% (+17% time) |
| 2026-11-28 | RLE kit v4 (piers from photos) | 20 / 200k | 11.7 | 45 | 183k | under |
| 2026-11-28 | RLE kit v5 (station piers to the renderings) | 10 / 120k (S) | 7.1 | 30 | 145k | +21% |
| 2026-11-28 | RLE kit v6 (crossbeam hammerheads, after interviewing Steven) | 10 / 120k (S) | 7.1 | 28 | 147k | +23% |
| 2026-11-28 | 63rd St station (Metra Electric, as it is today) | 20 / 200k | 14.3 | 50 | 203k | +2% |
| 2026-11-28 | Woodlawn Central (Phase 1 detailed, later phases as massing) | 30 / 300k (L) | 20.5 | 62 | 223k | under |
| 2026-11-28 | The film's start at 63rd (not a model) | 30 / 300k (L) | 20.7 | 81 | 225k | +1% (calls) |
| 2026-11-28 | The opening chase, 63rd to 59th (not a model) | 30 / 300k (L) | 28.6 | 89 | 219k | +11% (calls) |
| 2026-11-28 | Models gallery (site page, not a model) | 25 / 250k | 11.6 | 34 | 238k | under |
| 2026-11-28 | v10 code review (read-only) | 20 / 200k | 14.2 | 60 | 197k | +9% (calls) |
| 2026-11-28 | v10 visual sweep (read-only stills) | 20 / 200k | 15.4 | 53 | 160k | under |
| 2026-11-28 | Bally's landscape check against HKS (read-only) | 10 / 120k (S) | 8.7 | 25 | 127k | +6% |
| 2026-11-28 | Double-decker GLB fix (cars stacked in the export) | 15 / 150k | 7.9 | 41 | 134k | under |
| 2026-11-28 | Bally's landscape to HKS Phase 1 | 20 / 200k | 20.0 | 48 | 232k | +16% |
| 2026-12-02 | Archer GS9 (CREATE underpass) | 20 / 200k | 11.4 | 22 | 188k | under |
| 2026-12-02 | Archer GS9 v2 (23 neighboring buildings, conflict check) | 20 / 200k | 14.3 | 32 | 223k | +11% |
| 2026-12-02 | 4160 S Lake Park house (standalone) | 10 / 120k (S) | 8.9 | 34 | 138k | +15% |
| 2026-12-02 | 4160 S Lake Park v2 (facade from Apple Look Around) | 10 / 120k (S) | 6.0 | 21 | 140k | +17% |
| 2026-12-03 | Forest Hill Flyover (CREATE P3, as built; for the dev map) | 30 / 300k (L) | 14.1 | 52 | 183k | under |
| 2026-12-03 | Rock Island Connection (CREATE P2, proposed; for the dev map) | 20 / 200k | 15.8 | 39 | 199k | under |
| 2026-12-04 | 1010 S Wells (river shot) | 10 / 120k (S) | 7.1 | 26 | 148k | +23% |
| 2026-12-04 | Roosevelt Collection (river shot) | 20 / 200k | 15.0 | 36 | 193k | under |
| 2026-12-04 | River City (river shot) | 30 / 300k (L) | 17.3 | 53 | 208k | under |
| 2026-12-04 | Target, Clark and Roosevelt (river shot) | 20 / 200k | 15.2 | 22 | 214k | +7% |
| 2026-12-04 | Union Station Power House (river shot) | 20 / 200k | 16.8 | 29 | 183k | under |
| 2026-12-04 | Amtrak and Metra yards at Roosevelt Rd (river shot) | 30 / 300k (L) | 20.1 | 25 | 209k | under |
| 2026-12-04 | Roosevelt Rd bridge and viaduct, with the v2 junctions (river shot) | 30 / 300k (L) | 23.3 | 29 | 257k | under |
| 2026-12-04 | River City v2 (Wells St side from photos and Goldberg's elevation) | 20 / 200k | 19.0 | 39 | 233k | +17% |
| 2026-12-04 | Rock Island tracks and a Metra train (river shot) | 20 / 200k | 16.6 | 24 | 204k | +2% |
| 2026-12-04 | RLE 103rd v4 (stationhouse from the January 2026 plan; elevators and escalators with it) | 30 / 300k (L) | 18.2 | 30 | 235k | under |
| 2026-12-10 | Cortland Street bridge (for the Foundry Park map view) | 20 / 200k | 12.4 | 46 | 173k | under |
| 2026-12-10 | Clybourn station house, UP-NW embankment, viaducts under both lines | 30 / 300k (L) | 21.7 | 77 | 253k | under (calls at 96%) |
| 2026-12-10 | Division/Orleans Brown Line station and tower (v1; 360 view and Dev Map) | 30 / 300k (L) | 20.4 | 51 | 231k | under |
| 2026-12-10 | Division/Orleans v2 (end caps, stairs and elevators at Division, roof deck) | 20 / 200k | 10.3 | 32 | 181k | under |
| 2026-12-10 | Division/Orleans v3 (el extended Chicago to Sedgwick, both stations) | 20 / 200k | 12.6 | 34 | 186k | under |
| 2026-12-10 | Division/Orleans area (244 buildings within 300 m, Jewel-Osco center and lots) | 30 / 300k (L) | 16.2 | 64 | 230k | under |

What these runs really cost, from their transcripts (`tools/agent-cost.py`, at Opus 5.5 API rates):

| Run | Tokens processed | Cost |
|---|---|---|
| Howard/Clark station | 10.0M | $5.93 |
| RLE parts kit v3 | 11.8M | $5.76 |
| The film's ending | 8.6M | $4.01 |
| RLE 103rd v3 | 5.2M | $4.54 |
| Fifth Third Arena | 5.9M | $4.39 |
| RLE 111th v3 | 3.3M | $4.11 |
| RLE Michigan and 130th v3 | 6.4M | $3.99 |
| Salt Shed v2 | 8.0M | $4.62 |
| RLE kit v4 (piers) | 5.5M | $3.51 |
| RLE kit v5 (station piers) | 3.2M | $2.32 |
| RLE kit v6 (crossbeam piers) | 2.0M | $2.12 |
| 63rd St station | 6.4M | $4.31 |
| Woodlawn Central | 8.9M | $5.49 |
| The start at 63rd | 10.4M | $5.09 |
| The opening chase | 12.0M | $5.67 |
| Models gallery | 5.1M | $4.13 |
| v10 code review | 8.0M | $3.79 |
| v10 visual sweep | 4.4M | $2.86 |
| Bally's landscape check | 2.4M | $1.93 |
| Double-decker GLB fix | 4.0M | $2.20 |
| Bally's landscape update | 6.4M | $4.95 |
| 2026-11-28 | The 1901 Project (United Center, Music Hall, West Garage), built in the coordinating session | 30 min | 37 | not counted | not known | +23% (time) |
| 2026-11-28 | Malcolm X College (a fork of the coordinating session) | 20 / 200k | 15.7 | 38 | 318k | +59% |
| 2026-11-28 | Damen Green Line station (a fork of the coordinating session) | 20 / 200k | 13.6 | 30 | 322k | +61% |
| 2026-12-05 | Old Main Post Office (droplet) | 30 min / 300k, $15 | 15 | 90 | ? ($3.75) | no; film stills timed out on the droplet, checked on the Mac |
| 2026-12-05 | McCormick Place halls (droplet) | 30 min / 300k, $15 | 18 | 87 | ? ($3.98) | no; no photos (Commons HTTP 429), no Chrome for stills |
| 2026-12-05 | Union Station headhouse (droplet) | 30 min / 300k, $15 | 19 | 60 | ? ($2.70) | no |
| 2026-12-05 | Wintrust Arena and McCormick Square hotels (droplet) | 20 min / 200k, $10 | ? | ? | ? ($2.94) | no; tower heights assumed (no LiDAR returns on the glass) |
| 2026-12-05 | Ogilvie and 500 W Madison (droplet) | 20 min / 200k, $10 | 15 | 65 | ? ($3.95) | no |
| 2026-12-05 | Howard/Clark surroundings (droplet) | 20 min / 200k, $10 | ? | ? | ? ($1.93) | no; no OSM tags or photos (Overpass refused) |
| 2026-12-05 | Salt Shed stage and sign, v3 search (droplet) | 10 min / 120k, $5 | 10.5 | 37 | ? ($1.20) | no; nothing found, model unchanged |
| 2026-12-05 | McCormick Place v2, grid fix and photos (droplet) | 30 min / 300k, $15 | 13 | 55 | ? ($2.82) | no |
| 2026-12-12 | Millennium Park (droplet, Dev Map) | 30 min / 300k, $15 | 19 | ? | ? ($3.51) | no; lint timed out on the droplet, linted on the Mac |
| 2026-12-12 | Millennium Park flicker fix (droplet) | 10 min, $5 | ? | ? | ? ($0.45) | no |
| 2026-12-12 | Maggie Daley Park (droplet, Dev Map) | 20 min / 200k, $10 | ? | ? | ? ($2.59) | no |
| 2026-12-12 | Randolph St east of Michigan (droplet, Dev Map) | 30 min / 300k, $15 | ? | ? | ? ($2.75) | no |
| 2026-12-12 | Michigan Ave run 1, Randolph–Monroe (droplet) | 30 min / 300k, $15 | 15.7 | ? | ? ($3.08) | no |
| 2026-12-12 | Michigan Ave run 2, Monroe–Congress and the Art Institute (droplet) | 30 min / 300k, $15 | ? | ? | ? ($3.26) | no |
| 2026-12-12 | Michigan Ave kit flicker fix 1 (droplet) | 20 min, $8 | ? | ? | ? ($1.75) | no; ran out of lint runs |
| 2026-12-12 | Michigan Ave run 3, two failed starts (sudo overspan with redirects refused by the allow-list) | $15 | 2 | 9-10 | ? ($0.75) | no; OSM then fetched on the Mac |
| 2026-12-12 | Michigan Ave run 3, Congress–Roosevelt (droplet, OSM supplied) | 30 min / 300k, $15 | ? | ? | ? ($3.16) | no |
| 2026-12-12 | Michigan Ave final flicker pass (droplet) | 20 min, $8 | ? | ? | ? ($2.92) | no; 18 tiny spots left |
| 2026-12-13 | Project 1901: lighter ground, landscaping, bake script (droplet) | ? | ? | ? | ? ($6.18) | no; Blender refused on the droplet, baked on the Mac |
| 2026-12-13 | Randolph East streak fix (droplet) | ? | ? | ? | ? ($1.68) | no |
| 2026-12-13 | JW Marriott, 208 S LaSalle (droplet, Dev Map) | ? | ? | ? | ? ($3.70) | no |
| 2026-12-13 | Michigan Ave flicker pass 2 (droplet) | ? | ? | ? | ? ($3.55) | no |
| 2026-12-13 | O'Hare Terminal 3 (droplet, Dev Map) | 30 min / 300k, $15 | ? | ? | ? ($4.13) | no; y = 0 at the curb, lifted on the Mac |
| 2026-12-13 | O'Hare Terminal 1 (droplet, Dev Map) | 30 min / 300k, $15 | ? | ? | ? ($4.70) | no; no Chrome, linted on the Mac |
| 2026-12-13 | O'Hare 21: Concourses D and E, Global Terminal (droplet, Dev Map) | 30 min / 300k, $15 | ? | ? | ? ($5.98) | no |
| 2026-12-13 | O'Hare Terminal 5 (droplet, Dev Map) | 30 min / 300k, $15 | ? | ? | ? ($5.53) | no |
| 2026-12-13 | O'Hare Terminal 2 (droplet, Dev Map) | 20 min / 200k, $10 | ? | ? | ? ($3.34) | no |
| 2026-12-13 | Hilton Chicago O'Hare (droplet, Dev Map) | 20 min / 200k, $10 | ? | ? | ? ($2.28) | no |
| 2026-12-15 | Field Museum (droplet, Dev Map) | 30 min / 300k, $15 | ? | ? | ? ($3.22) | no |
| 2026-12-15 | Shedd Aquarium (droplet, Dev Map) | 20 min / 200k, $10 | ? | ? | ? ($3.03) | no; not linted (the droplet's loader looks only in assets/) |
| 2026-12-15 | Adler Planetarium (droplet, Dev Map) | 20 min / 200k, $10 | ? | ? | ? ($2.40) | no |
| 2026-12-23 | Research Target Division update | research only | 5.4 | 69 | 127k ($1.24) | no |
| 2026-12-23 | Research Salt Shed update | research only | 4.3 | 90 | 129k ($1.19) | no |
| 2026-12-23 | Research Roosevelt/Clark update | research only | 4.8 | 94 | 158k ($1.52) | no |
| 2026-12-23 | Research River City update | research only | 5.9 | 104 | 148k ($1.32) | no |
| 2026-12-23 | Research McCormick Place update | research only | 8.5 | 166 | 163k ($1.44) | no |
| 2026-12-23 | Research Howard/Clark area update | research only | 6.9 | 185 | 143k ($1.61) | no |
| 2026-12-23 | Research 875 N Michigan update | research only | 5.6 | 78 | 142k ($1.47) | no |
| 2026-12-23 | Research 410 N Elizabeth update | research only | 2.9 | 65 | 121k ($1.06) | no |
| 2026-12-23 | Research 1901 Project update | research only | 4.7 | 67 | 134k ($1.40) | no |
| 2026-12-23 | Rebuild RLE flyover film | ? | 19.4 | 527 | 348k ($5.12) | no |
| 2026-12-23 | Build Target Division update | 20 min / 200k | 19.8 | 163 | 247k ($3.72) | no |
| 2026-12-23 | Build Salt Shed update | 20 min / 200k | 10.5 | 108 | 226k ($2.87) | no |
| 2026-12-23 | Build Roosevelt/Clark update | 20 min / 200k | 16.1 | 129 | 255k ($3.49) | no |
| 2026-12-23 | Build River City update | 20 min / 200k | 13.8 | 141 | 247k ($3.54) | no |
| 2026-12-23 | Build McCormick Place update | 20 min / 200k | 17.9 | 181 | 291k ($4.00) | no |
| 2026-12-23 | Build Howard/Clark update | 20 min / 200k | 12.6 | 226 | 234k ($2.97) | no |
| 2026-12-23 | Build 875 N Michigan update | 20 min / 200k | 19.3 | 192 | 212k ($3.06) | no |
| 2026-12-23 | Build 410 N Elizabeth update | 20 min / 200k | 17.7 | 146 | 238k ($3.02) | no |
| 2026-12-23 | Build 1901 Project update | 30 min / 300k | 16.0 | 182 | 267k ($3.86) | no |
| 2026-12-23 | Research Museum Park update, with its build plan | research only | 13.3 | 100 | 158k ($2.57) | no |
| 2026-12-23 | Build Museum Park update (first with the faster method) | 30 min / 300k | 11.4 | 146 | 223k ($3.44) | no |
| 2026-12-23 | Research Roosevelt yards update, with its build plan | research only | 21.1 | 135 | 215k ($3.08) | no |
| 2026-12-23 | Build Roosevelt yards update (second with the faster method) | 30 min / 300k | 9.7 | 110 | 220k ($2.38) | no |
| 2026-12-23 | Fire stadium update, research and build in one run from the site pack (first with that method) | 30 min / 300k | 11.1 | 167 | 221k ($2.83) | calls |
| 2026-12-23 | Foundry Park update, research and build in one run (second) | 30 min / 300k | 12.0 | 147 | 257k ($3.44) | calls |
| 2026-12-23 | Soldier Field update, research and build in one run (third) | 30 min / 300k | 14.4 | 140 | 251k ($3.09) | calls |
| 2026-12-23 | Halsted Pointe update, research and build in one run (fourth) | 30 min / 300k | 15.5 | 159 | 257k ($3.40) | calls |
| 2026-12-23 | Fire stadium, December 7 state (an update of a finished model, from a downloaded video) | 30 min / 300k | 9.4 | 128 | 208k ($2.57) | calls |
| 2026-12-23 | Solstice on the Park update, research and build in one run (fifth) | 20 min / 200k | 10.0 | 173 | 235k ($2.62) | calls, tokens |
| 2026-12-23 | Roosevelt Collection update, research and build in one run (sixth) | 20 min / 200k | 9.3 | 185 | 215k | calls, tokens |

The two forks began with the coordinating session's whole context, which is why their tokens are high for so few tool
calls. Launch a fresh agent with a brief instead: it starts small.

The 2026-12-23 minutes were corrected that day: `agent-cost.py` had counted time from before each agent was launched, so other rows it printed
may read high too. The nine updates averaged 5.4 minutes of research and 16.0 of building, 21.4 together; the faster method in `MODELING.md`
aims for 17 or less. Its first trial (Museum Park and the yards) built in 10.6 minutes on average, but research and a separate build plan took 17.2: 27.8
together. So from 2026-12-23 a script gathers the site data first and one agent researches and builds.

Before the caps (2026-11-26 and 27), whole models ran 30–60 minutes and 470,000–835,000 tokens each (e.g. Foundry
Park, Halsted Pointe, Soldier Field, the salt shed).
