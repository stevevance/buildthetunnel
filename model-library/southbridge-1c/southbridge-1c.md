# Southbridge Phase 1C (`southbridge-1c`)

Built on the models droplet before 2026-12-14 and committed 2026-12-16, when it went onto Chicago Cityscape's
Real-Time Development Map (`js/models/southbridge-1c.js`). Standalone: not in the film.

## Notes

The module's header comment, as written by the run that built it (what it draws, what is measured and what is assumed,
and the sources):

```
Southbridge Phase 1C, 2305 S State St (also 3 E 23rd St): an 80-unit, 13-storey mixed-income building on the former
Harold Ickes Homes site, on the south-east corner of State and 23rd, its back to the CTA Green Line embankment
(The Community Builders with McCaffery Interests; Gensler with Nia Architects; McHugh Construction; started April
2026, due June 2027). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film. Drawn as
finished, to the design shown at the January 2025 Plan Commission (plans and elevations as published by Chicago
YIMBY): a dark manganese-ironspot brick base with the corner retail storefront on 23rd and State and the lobby on
State; ten floors of white metal panels with staggered butt-glazed windows and grey panel accents (colours A, B, C);
a black metal-panel "spine" running the full height of the State and Green Line faces and wrapping the south face of
the wing; a roof deck with a glass railing on the 23rd St side of level 12; the dark mechanical level on top. The
upper floors are an L wrapped round the ComEd easement and open loading court at the south-east; nothing is drawn
there (no parking, no paving). The earlier Southbridge phases across State St are not drawn.

Coordinates: local metres, x east, y up, z south, about SOUTHBRIDGE_1C_CENTRE; correct for any origin. y = 0 is the
ground round the building, 180.60 m NAVD88 (2022 Cook County LiDAR bare earth, 180.5-180.7 across the then-empty
lot; model-library/southbridge-1c/refs/lidar-grid.csv). The walls run 0.2 m below grade. The street grid here is turned 1.35
degrees clockwise from true north (fit to the OSM footprint); the model is built in that grid frame (u east from
the State St face, w south from the 23rd St face) and turned to fit.

MEASURED
  - Position and turn: OSM way 1554050075 (2305 South State Street, building=construction, 13 levels, 80 flats),
    a 26.05 x 29.82 m rectangle whose centre is SOUTHBRIDGE_1C_CENTRE; both long edges turned 1.34-1.35 degrees.
  - Ground: 180.60 m NAVD88, the median of the DTM over the lot (LiDAR, 2022).
FROM THE DESIGN (Gensler / Nia Architects, January 2025: "Floor plans" and "Elevations" sheets, Chicago YIMBY)
  - Ground floor 86'5" x 99'0" (26.34 x 30.18 m, centred on the OSM rectangle); its east part 60'4" deep, leaving the
    open loading court 41'10" wide at the south-east. Retail 39'2" x 43'3" on the corner; lobby on State.
  - Typical floor: an L, the north bar 86'5" x 62'5" and the wing 42'5" wide reaching 94'3" (84'2" for its west
    18'11"). Upper walls are drawn 0.1 m inside the base's (no shared planes); the bar overhangs the court 0.6 m.
  - Levels: L2 17'4" (5.28 m), nine storeys of 10'0" to L11 107'4", L11 12'8" to L12 120'0" (36.58 m), L12 12'0" to
    the mechanical level 132'0" (40.23 m), upper roof 141'0" (42.98 m), matching the published 141 ft. The 13th
    storey of the permit is the mechanical level. L12 (lounge, fitness) is set back 24'5" from 23rd St behind the
    roof deck's glass railing; the mechanical level spans the bar between the deck and the wing (24'5" to 62'5").
  - Facade: the dark spine on State from 24'5" to 52' and on the east face from 24'5" to 62'5", the wing's south
    faces and the upper storeys' north wall; white panels elsewhere, with staggered windows and grey accents; brick
    base on a granite plinth, the storefront glass on the corner, a metal-panel canopy over the lobby door.
ASSUMED
  - Window sizes (1.6 m wide on the white faces, one to each 4-4.5 m pair of bays, alternating sides floor by floor;
    1.4 m in every ~2.2 m bay on the dark faces), sill 0.15 m, head 0.5 m below the next floor; grey accent panels
    beside every other window (colour B or C from a seeded hash). Railing 1.07 m. Rooftop units, sizes and places.
  - Lobby canopy 4.0 x 1.8 m at 4.2 m. Storefront mullions every ~1.5 m.

Sources: model-library/southbridge-1c/southbridge-1c.md. Counts are on the group as userData.counts (and in model-library/southbridge-1c/stills/
southbridge-1c.json).
Lint: `node tools/scene-lint.mjs --query devmap-models=southbridge-1c --station southbridge-1c`.
```

## Sources

As listed in the header above. The images in `refs/` are this model's own renders (contact sheets of its stills);
no outside image is committed. Anything not openly licensed stays in the gitignored `private/`.

Not verified when committed: this file was written from the header, not by the run that built the model.
