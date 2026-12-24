### Rock Island line and Metra train (`model-library/rock-island-line/rock-island-line.js`, 2026-12-04)
- `buildRockIslandLine` draws Metra's Rock Island main line from Polk St (lat 41.8720) to 18th St (41.8567): a ballast bed, painted ties and rails; three tracks to 180 m south of Roosevelt Rd, two from there. 6,840 triangles, 3 materials.
- `rockIslandTrack(origin, "southbound")` is the west track every 5 m at top of rail (y = 0.35), north to south; OSM's `railway:preferred_direction` shows right-hand running. Also "northbound" and "east".
- `buildMetraTrain({ THREE, cars: 6 })`: an MP36PH-3S and gallery cars, the last a cab car; 176.2 m, 2,092 triangles, 10 materials. Children and `userData.from`/`len` as `buildCrossTowner`, so `placeTrain` works; `layout: true` strings it along -z.
- Fitted to the neighbours, not to the ground: nudged up to 2.5 m west at Roosevelt Rd (the viaduct model's pier is square to the road) and up to 3.9 m west near 14th St, and the third track ends 440 m early, both for the bridge model's Clark St ramp site. Trim that ramp rectangle's south-west corner and both can go back to OSM (`nudge`, `Z3A`, `Z3B`).
- The real bed is at grade at Roosevelt Rd (180.3-180.8 m NAVD88), +3.9 m at Polk St and +2.8 m at 16th-18th St; the model is flat at y = 0.14.
- Clearances: `model-library/rock-island-line/refs/clearances.txt`. Stills and GLBs: `node model-library/rock-island-line/refs/views.mjs <out-dir> --glb`.
- **Option `raised` (2026-12-24, default off; the film leaves it off):** `buildRockIslandLine({ ..., raised: true })` puts the line on its real fill for a map whose streets are at y = 0 (179.05 m NAVD88). Ballast rises from 0.14 m at lat 41.8638 to 4.19 at the St. Charles Air Line and the freight line, and 4.40 from 41.8593 south. The ramp's first 110 m are lower than the real ground (1.4-1.7 m). Steepest grade about 1.7%.
  - Slopes 1 up in 1.5; retaining walls on the east side by Clark St north of the junction and along the lots south of it (LiDAR); a wall across the south end. The girder bridge over 18th St opens 20 m (LiDAR) and clears y = 0 by 3.86 m; its girders and 0.75 m floor are assumed.
  - `rockIslandTrack(origin, which, { raised: true })` follows it. 9,410 triangles, 7 materials. Stills `stills/raised-*.png`; GLB `rock-island-line-raised.glb`.

# Rock Island line and Metra train: sources

| File | Source | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| `osm-rail.json` | OpenStreetMap via Overpass, `railway=rail` in 41.8555,-87.6345,41.8735,-87.6290 | OpenStreetMap contributors | ODbL | fetched 2026-12-04 | The Metra "Joliet Sub District" main tracks, crossovers, LaSalle's throat | The west track's centreline, the 4.1 m track spacing, three tracks north of 16th St and two south, `railway:preferred_direction` (right-hand running) |
| `lidar-west-track.csv` | ISGS `IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` image services, sampled every 25 m along the west track | Illinois State Geological Survey / Cook County | public | spring 2022 | Bed elevation, Polk St to 18th St | 184.6 m at Polk St, 180.3-180.8 m at Roosevelt Rd (at grade), 183.1-183.5 m from 15th St to 18th St |
| `metx-204-16th-street-tower-2010.jpg` | https://commons.wikimedia.org/wiki/File:METX_204_at_16th_Street_Tower_(4561884211).jpg | vxla | CC BY 2.0 | 2010-04-28 | An F40PH leading gallery cars on the Rock Island at 16th St | The cars' proportions and two window rows; that F40PHs also ran here (not modeled) |
| `metra-train-209-rock-island-2011.jpg` | https://commons.wikimedia.org/wiki/File:Metra_Train_No._209_on_the_Rock_Island_District_Mainline_(5587132960).jpg | vxla | CC BY 2.0 | 2011-04-03 | A cab car's end on the Rock Island main line | The red and white diagonal stripes, end door, cab windows and lights of the cab car |
| `blue-island-vermont-st-2018.jpg` | https://commons.wikimedia.org/wiki/File:18.09.26_Blue_Island-Vermont_Street,_IL_407.jpg | Phil Richards | CC BY-SA 4.0 | 2018-09-26 | MP36PH-3S 407 and a gallery car at Blue Island (Rock Island District) | The locomotive's type and livery (dark blue, red-orange stripe dropping to the nose, thin light stripes, white "Metra"); the car's flutes, centre doors and blue Metra plate |
| `metra-lasalle-street-station-2009.jpg` | https://commons.wikimedia.org/wiki/File:Metra_LaSalle_Street_Station.jpg | Zol87 | CC BY-SA 4.0 | 2009-02-25 | Cab cars at LaSalle Street Station's bumpers | Cab cars face the station, so the locomotive leads outbound |

Scripts: `analyse.mjs` and `polys.mjs` (where OSM's tracks and the neighbours' sites cross each east-west line), `views.mjs` and
`views.html` (clearances, stills, counts, GLBs); `clearances.txt` is the last run's clearances.
Nothing outside MODELING.md's allowed list was used (no Google Maps, YoChicago, Mapillary, Nearmap or Apple Look Around).
