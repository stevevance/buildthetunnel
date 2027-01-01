# Canal Street and Harrison Street, raised roadways

Made: 2026-12-28. Last changed: 2027-01-01.

Canal St from Van Buren St to Roosevelt Rd, Harrison St from Clinton St to its bridge, and the ramps down Van Buren, Polk and Taylor Sts to Clinton St. Canal St runs about 3 m above the ground around it, so the buildings along it must be lifted onto it on a flat map. `y = 0` is that ground, 180.8 m NAVD88.

## Heights above the ground

| Building | Lift (m) | Its street, NAVD88 (m) |
|---|---|---|
| Serverfarm CH1, 840 S Canal St | 3.4 | 184.2 |
| Canal Station | 3.4 | 184.2 |
| U.S. Customs House | 3.05 | 183.85 |
| Southgate Market (`taylor: false`: this model draws Taylor St) | 1.8 | 182.6 |
| USPS Chicago P&DC, 433 W Harrison St | 2.76 | 183.56 |
| Old Main Post Office | 2.7 | 183.5 |

They are `LIFTS` in the module. `scripts/canal-street-scene.js` draws all six on the streets, with the Harrison St bridge.

## Measured and assumed

- **Measured:** every street's elevation, on the 2022 LiDAR's bare earth along its center line, each 12 m or less (±0.1 m); center lines (OpenStreetMap); curbs and edges, read off the 2025 aerial (±0.7 m).
- **Harrison St from Canal St to the bridge** (redrawn 2027-01-01): both sidewalks are this model's, whole, between the curbs and the building lines read off the 2025 aerial laid out in EPSG:3435 (±0.3 m). The street was being rebuilt then, so the curbs west of x = 60 and the sidewalks are the best evidence. Over the last 27 m the walks rise 0.44 m and the road 0.14 m, to the bridge's own. `usps-chicago-pdc` leaves its strip of this walk out when it is given `depth` 3 or less.
- **Assumed:** what the walls look like, their openings, railings, lamps and lane lines. No photo was used for them.
- **Simplified:** the last 25 m at Roosevelt Rd is eased down 0.6 m to meet the ground.
- **Finished state:** the 2025 aerial shows Canal St north of Harrison St torn up for rebuilding; it's drawn as if finished.
- **Left out:** the Congress Pkwy ramps that cross over Canal St, the Harrison St bridge, the rail yards, and Canal St north of Van Buren St. It stays up there past Union Station, whose model still stands on the flat ground.

## Sources

Open sources only: yes

| Source | Author / publisher | License | Date | Used for |
|---|---|---|---|---|
| [IL_Cook_DTM_2022 elevation service](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022, read 2026-12-28 | Street elevations |
| Cook County 2025 orthophoto (the imagery service in `tools/site-pack.py`) | Cook County GIS | Public data | 2025, read 2026-12-28 | Curbs, walls, crosswalk places |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | OpenStreetMap contributors | ODbL | Read 2026-12-28 | Center lines; outlines of the two buildings whose lower walls are drawn |
