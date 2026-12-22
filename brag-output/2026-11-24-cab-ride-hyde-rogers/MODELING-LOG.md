# Modeling budget log

What each modeling run used, for picking tiers and spotting overruns. The rules are in `MODELING.md`; agents don't need this file.

## From 2026-12-21 (Opus 5.6)

One row per run, printed by `python3 tools/agent-cost.py row <run folder or transcript>` (`models-pull` prints them for a droplet run).
A split model has a row per job. "Peak context" is what a tier's token cap means.

| Date | Run | Model, effort | Minutes | Tool calls | Peak context | Cost | Result |
|---|---|---|---|---|---|---|---|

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

The two forks began with the coordinating session's whole context, which is why their tokens are high for so few tool
calls. Launch a fresh agent with a brief instead: it starts small.

Before the caps (2026-11-26 and 27), whole models ran 30–60 minutes and 470,000–835,000 tokens each (e.g. Foundry
Park, Halsted Pointe, Soldier Field, the salt shed).
