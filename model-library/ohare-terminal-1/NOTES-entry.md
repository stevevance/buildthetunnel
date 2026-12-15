### O'Hare Terminal 1 (`ohare-terminal-1`, Dev Map, droplet, 2026-12-13)

- `assets/ohare-terminal-1.js`: Jahn's headhouse (one glass barrel vault, 44.6 m span, curb canopy), Concourse B (vault, stinger, B22 walkway) and Concourse C (vault, half-dome ends), with 50 retracted jet bridges (`jetBridges`, default true). 35,129 triangles, 7 materials.
- Footprints from OSM (B way 163500101, C rel 13749364, T1 rel 20666733, connector way 163500130). Heights from 16 LiDAR sections; y = 0 is the departures curb, 202.9 m NAVD88; the apron is y = -4.15.
- Boundary: T1 ends at Terminal 2's north-west wall (way 163500141); the T1-T2 connector is drawn here, stopped 0.3 m short of that wall.
- C's vault crest (y 10.3) rests on one section; four others read 2.6 m lower (likely returns through the glass). The 2018 DEM is bare earth, so it couldn't check this.
- No Chrome on the droplet: the stills come from a Node rasteriser (`refs/ohare-terminal-1/render.mjs`), the GLB from GLTFExporter in Node, without its two canvas textures. scene-lint couldn't run (no Chrome) and needs a run on the Mac.
- Not drawn: B23/B24 bridges (no structure reaching them in OSM), OSM's 100-200 m "jet_bridge" ways west of C's south end, and the B-C tunnel (nothing above ground).
