### O'Hare Terminal 3 (`ohare-terminal-3`, Dev Map, droplet, 2026-12-13)

- `assets/ohare-terminal-3.js` is generated: edit `refs/ohare-terminal-3/template.js`, then re-run `gen_module.py` (it fills the OSM rings, gates and bbox).
- Covers the headhouse, the Rotunda (#6), Central ATAC, Hall of Flags, the H/K Link and hall, and Concourses G, H, K, L and the L stinger. It stops at the Rotunda's west side, where T2 (Building #4) begins.
- y = 0 is the departures curb (upper roadway deck), 202.9 m NAVD88, so the apron is at y -3.7 and the lower roadway at -5.1. On the map, place the model at 202.9 m, or lift it by 3.7 m over the apron.
- Heights come from the 2022 DSM (median) minus the DTM. Concourse roofs y 4.7-5.2 with glazed barrel-vault spines to about 8.5; headhouse 8.5 with a ridge to 13.1; H/K hall apex 16.6.
- 81 jet bridges, one per OSM gate node, as two InstancedMeshes placed on the nearest wall of 8 m or longer and swung back 55 degrees. `jetBridges: false` drops them, and drops the 73 small gate buildings from the footprints.
- Walls stand 0.15 m inside each roof edge so that parts sharing OSM edges don't flicker.
- Not verified: a strip of headhouse near Concourse L that reads as ground in the 2022 DSM is drawn roofed. There were no close exterior photos of the headhouse or the stinger, so their finishes are assumed.
- Counts: 14,985 triangles, 9 materials, 230 instances.
