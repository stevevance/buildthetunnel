### O'Hare Terminal 2 (today), `assets/ohare-terminal-2.js` (2026-12-13, droplet, Dev Map)

- Headhouse, E/F link and junction, Concourses E and F from OSM ways 163500141/105/104/106; 36 retracted jet bridges at
  the OSM gate nodes (F24/F25 are apron-boarded, no bridge). Nothing of T2 is demolished yet; all drawn.
- `phase: "today"` (default) or `"built"` (nothing: the Global Terminal replaces it); footprints honour it.
  `jetBridges: true` by default. No surface parking exists.
- Heights all from the 2022 LiDAR: headhouse 12.3 m with a 17.0 m central monitor, canopy 11.1 m, concourses 8.1 m,
  junction block 12.3 m, Concourse E spine 10.1 m. y = 0 is the apron, 199.0 m NAVD88 (landside curb at y -1.2).
- 16,996 triangles, 7 materials, 1,179 instances. Lint clean (0 issues) on the droplet.
- T1's module owns the curved T1-T2 connector (way 163500130); control towers and the upper roadway are not drawn.
- Facade bands, mullion spacing, skylights and rooftop-unit placement are assumed (photos for character only).
