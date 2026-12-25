# Harold Washington Library-State/Van Buren station

CTA Loop elevated station over Van Buren St, Chicago, between State and Federal Streets, as it stands in 2026. It opened on June 22, 1997. The search did not name the station's designer.

Module: `library-van-buren-station.js` (`buildLibraryVanBurenStation`, `libraryVanBurenStationBuildingFootprints`). GLB saved beside it. Tier M: 58,000 triangles, 26 materials.

## Joining

| | Value |
|---|---|
| Top of rail | 7.15 m over Van Buren St, level throughout (the same as Quincy and LaSalle/Van Buren) |
| Track centers | 1.8 m each side of the middle; gauge 1.505 m between rail centers (as Quincy) |
| West end, middle of the tracks | x -136.0, z 1.35 |
| East end, middle of the tracks | x 8.0, z -1.46 |
| Direction | 1.1 degrees north of due east: z falls 0.0195 m per metre east |

Local metres round LIBRARY_VAN_BUREN_STATION_CENTRE (-87.6282, 41.8769), x east, z south. Both ends are cut square to the line. The model keeps OpenStreetMap's frame, about 2 m west and 0.7 m north of the LiDAR and the aerial, as the neighbors do.

**With LaSalle/Van Buren:** its east end is at x -200.4, z 0.94 in this frame, so 64 m of track between the two models is not built. Rail level, gauge, track centers and direction match, but the lines are offset sideways: LaSalle's, carried straight on, would reach this west end at z -0.3, about 1.7 m north of it. A connecting piece needs a slight S-curve. This model's line is set from the LiDAR of its platforms and canopies.

## Measured, scaled, assumed

- **Measured (2022 LiDAR):** platforms 8.4 to 8.5 m; main canopy 49 m long, eaves 12.3 to 13.1, ridge 15.1; west canopy 13.4 m long, ridge about 14.8; elevator towers 16.0 (north) and 14.45 (south); street canopies 4.4 to 8.6.
- **Measured (plan):** platform ends x -133.5 and 5.3, canopies, towers and stairs, from OpenStreetMap, LiDAR and the aerial.
- **Scaled from photos:** truss arches and webs, the raised skylight, lamp posts, railings, teal girders, the through girder between the tracks.
- **Assumed:** rail level (LiDAR reads 7.2 to 7.4, so the 7.15 convention was kept); bents and columns; truss spacing (about 6 m); mezzanine floor at 4.6 m (step counts) and its walls; the towers' street sides; lamp spacing; benches; wear.
- **Left out:** signs, lettering, trains, people, interiors. The escalator is drawn as a plain stair.

## Replaces on the basemap

OpenStreetMap ways 1176837073, 1176837074, 1176837075, 1176837080, 1176837096, 1426399655, 1268612585: the station's canopies, elevator and street roofs. The last is a small roof under the west canopy, beside 400 S Dearborn.

## Sources

- OpenStreetMap contributors, ODbL. Cook County 2022 LiDAR and aerial.
- Photos, Wikimedia Commons: "View towards the canopy at Harold Washington Library Station..." by Jacob G., March 10, 2019, CC BY-SA 2.0 (`refs/canopy-2019.jpg`, cropped; `stills/ref-1.png`, figures blurred); "Harold Washington Library-State-Van Buren" by Graham Garfield, February 24, 2011, CC BY-SA 2.0 (`refs/canopy-2011.jpg`, cropped).
- Also consulted, Commons: AlphaBeta135, July 2025, CC BY 4.0; Raed Mansour, 2020, CC BY 2.0; Tripp, 2009, CC BY 2.0.
- Opening date: chicago-l.org, from a web search.
