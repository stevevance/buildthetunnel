### Union Station Power House (assets/union-station-power-plant.js), 2026-12-04

- The former Union Station Power House, 301 W. Taylor St. (Graham, Anderson, Probst & White, 1931), for the river shot (t = 136.6-150.1 s). Modeled as it stands: no source found says it has been demolished (latest dated one, Preservation Chicago, January 2021: threatened).
- One block 26.5 x 33.1 m turned 6.8 degrees to the river wall (OpenStreetMap), roof 31.0 m, attic 33.6 m, raised middle 33.0 m, stacks to 54 m and 56.6 m (2022 LiDAR). Strips of windows from two Commons photos: nine on the east and west walls, six on the south; the north wall is assumed to match the south.
- Also: two flues on the north wall, the rust-coloured stack on the west wall, a lean-to, the dock, the river wall and fender piles (the last three assumed). `pad: false` leaves out the dock's surface.
- `unionStationPowerPlantSite()` is the plant's parcel only (3 m west of the west wall to the river wall) and clears city-wide.js i = 10349 and 10350, the two stacks. Also exports `UNION_STATION_POWER_PLANT_BBOX` and `unionStationPowerPlantFootprints()`.
- 9,728 triangles, 14 materials. The river wall goes down to y = -3.2 (the river is 3 m below the dock): it shows only where the film draws the water below the ground.
- Left out: the "301 TAYLOR" letters, the steam pipe bridge to the yard, whatever stands 3-7 m high along the river north of the building.
- Stills and the GLB: ~/Desktop/model-previews-2026-11-26/union-station-power-plant/. Sources: refs/union-station-power-plant/SOURCES.md.
