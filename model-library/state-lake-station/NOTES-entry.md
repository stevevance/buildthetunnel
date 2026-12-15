### State/Lake station, rebuilt (2026-12-14, droplet, Dev Map)

- `assets/state-lake-station.js`: SOM's design (TranSystems; CDOT for the CTA; opening 2029), built to the June 2021 renderings. Exports `buildStateLakeStation`, `STATE_LAKE_STATION_CENTRE` [-87.627944, 41.88576], `STATE_LAKE_STATION_BBOX`, `stateLakeStationSite`, `stateLakeStationBuildingFootprints`; option `approaches` (the el 30 m past each canopy end, on by default).
- A 146 m glass vault on both platforms, with a bowl over State St on balconies; stairs and escalators on the State St sidewalks, four corner elevators, a flyover bridge, turnstiles and a kiosk; the Loop structure from x -103.5 to +103.5.
- Measured: deck top 6.5 m and grade 180.85 m NAVD88 (2022 LiDAR); Lake St 23.3 m between faces; State St faces at the corners (the bowl kept 1.2 m inside them).
- Assumed: track centres, girder depths, bent spacing (50 ft), platform 7.3 m wide at 7.45 m, canopy heights, stair, escalator and elevator positions. SOM's drawings weren't found.
- 34,580 triangles, 11 materials. Lint: no state-lake-station issues. Stills and GLB in previews/state-lake-station/.
- Not drawn: trains, sidewalks, the Lake Red Line entrances (where they join isn't shown in any source found).
