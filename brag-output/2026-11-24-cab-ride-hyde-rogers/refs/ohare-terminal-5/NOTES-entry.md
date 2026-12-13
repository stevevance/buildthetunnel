### O'Hare Terminal 5 (`assets/ohare-terminal-5.js`, Dev Map, standalone) — 2026-12-13, droplet

- Concourse M as it stands today: the headhouse, its departures hall, the NW leg, the original south concourse and the 2022 East Concourse extension (the L's bar and north pier), all inside OSM relation 20178000. It does not include the T5 garage, ATS, roadways, the curb canopy, the towers, the Hyatt Place or aircraft.
- y = 0 is the departures curb deck, 202.72 m NAVD88; apron at y -4.53 (198.19 m). Walls run down to y -10.9 for the sunken landside road.
- Heights come from the 2022 LiDAR: side roofs 8.5-8.7 m, glazed-vault spines 13.3 m, headhouse 13.5 m, hall 13.5-22 m along its length, expansion 10-15.7 m (above the apron). The pier's north end was still under construction in the 2022 DSM, so it's drawn from the outline and the 2024 aerials.
- 25 retracted jet bridges (InstancedMesh, one per OSM gate position, MARS pairs merged; `jetBridges` option, default true), 63 rooftop units (`rooftopUnits`), 146 hall mullion fins.
- 7,698 triangles, 10 materials; lint: no issues. GLB and sidecar are in previews/ohare-terminal-5/.
- Exports: buildOhareTerminal5, OHARE_TERMINAL_5_CENTRE, OHARE_TERMINAL_5_BBOX, ohareTerminal5Site, ohareTerminal5BuildingFootprints(origin, { jetBridges }).
- Open: the expansion's white swept roof is simplified to a two-pitch white roof. No CDA renderings were available to check it.
