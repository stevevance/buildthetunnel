# RPM parts kit

Shared parts for CTA's Lawrence, Argyle, Berwyn and Bryn Mawr stations (opened July 20, 2025) and the space under the line between them.
The API is in the header of `rpm-kit.js`; dimensions and OSM geometry are in `DIMENSIONS.md`. Not in any film.

## Sources

Everything from CTA is in `private/` (gitignored).

| File | Author | What the kit took from it |
|---|---|---|
| private/osm-rail.json, and cross streets read from Overpass on 2026-12-26 | OpenStreetMap contributors, ODbL | Tracks, platforms, stationhouses, stairs, escalators, elevators, streets |
| private/pages/ident-05 to -13 (LBMM station neighborhood identifier presentation) | CTA | Girders, column caps, walls, storefronts, canopies, exit gates, screens, street furniture |
| private/pages/cab-01 to -08 (RPM Phase One presentation for CAB, May 16, 2025) | CTA | As-built canopy, platform signs, panels, tactile color, track plinths |
| private/pages/board-01 to -10 (Final Presentation Boards) | CTA | Every pier, the wall piers, Lawrence's stationhouse outline |
| model-library/rpm-*/private/pack ortho.jpg | Cook County, 2025 | Canopy ends, elevator roofs, roof units, girder width, the siding's deck |
| 2022 LiDAR, ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022 | Cook County / ISGS | Ground, Bryn Mawr's deck height |

## Notes

- The tracks are the kit's own, not rle-kit's trackPair: the light and full versions need identical surfaces at the seams.
- People, trees, trains and the rack with `bikeRack` come from `rle-kit.js` unchanged.
- The artworks are only seeded shapes in a palette. No artist's image is copied or loaded.
- Concrete and canopy metal carry a faint glow, standing in for light off the street; without it their undersides render black.

## Assumed

Deck height away from Bryn Mawr, soffit height, rail and platform heights, canopy column spacing, windbreaks, benches, screen and sign
positions, hoops, floodlights, lobby fittings, the address numbers on Argyle's and Bryn Mawr's signs (5000N, 5600N; Lawrence's 4800N and
Berwyn's 5300N are in the photos), the blue tactile strip (seen in a May 2025 track photo, not at these platforms).

**2026-12-26, from Steven's photos of July 25, 2025:** `tracks()` has no cover boards: bare third rails, walkways (`outer: [-1 | 1]` for the parapet side) and rail clips. `canopy({ name })` puts the station's sign on the H columns. Walkway widths and the third rail's height are judged by eye.
