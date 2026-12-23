# 25 S. Halsted St (Crowne Plaza Chicago West Loop)

An existing hotel in Greektown/West Loop, Chicago, between Halsted St and the Kennedy Expressway: a 14-floor slab of balconies over a one-story base. City records give 16 or 17 floors and the year 1968; the Assessor says 1973. The model draws the floors counted in photos. The hotel's name, logo and other signs are left out.

## Measured

- **Place and plan:** Cook County's 2025 aerial and the 2022 LiDAR agree within a foot: base 200 by 150 ft, tower 200 by 67 ft, turned 1.04 degrees. The County's parcel (PIN 17-16-100-048) has the same width but is drawn about 3 ft further west and north; the model follows the aerial. OpenStreetMap's outline (way 148910676) is about 4 ft west.
- **Heights (LiDAR, above 181.0 m NAVD88):** base 4.4 m, tower roof 44.7 m, rooftop enclosure 52.6 m, entrance canopy 4.4 to 5.5 m.
- **From the aerial:** rooftop units and ducts, the open service court, tree pits, the canopy's outline.

## Counted or scaled from photos

14 balcony floors (9 ft each), 8 panel piers a side with 7 double bays and 2 half bays, the blank ends' five strips, the dark squares near the top, the base's bands, storefronts and cut-back corner, floodlights.

## Assumed

What's behind the balconies, unit heights, the service court's walls, the east half of the north front, the louvers on Monroe St, pots and flowers. The ground is flat; Monroe St really climbs about 3 ft toward its bridge.

## Neighbors

- The paved drive north of the hotel is shared with 727 W. Madison and drawn by `727-w-madison`. This model stops at its south edge, matches its height, and adds only the glass canopy over it.
- Monroe St's walk stops partway along the block, where the bridge approach begins. The option `fullWalk: true` draws it to the expressway.

## Sources

| File | Source | License | Used for |
|---|---|---|---|
| `refs/tower-at-night-2021-11.jpg` | "Looking up the Crowne Plaza West Loop", Chris Rycroft, November 8, 2021, https://commons.wikimedia.org/wiki/File:Looking_up_the_Crowne_Plaza_West_Loop_(51726037535).jpg | CC BY 2.0 | South front: piers, bays, floodlights |
| `private/photos/` | The user's own photos, March 2018 and August 2019 | Private, look-only | All four sides, base, canopy, colors |
| `private/ortho.jpg`, `private/plan.jpg` | Cook County, CookOrtho2025 | Public imagery | Plan, roofs |
| `private/dsm.tif`, `private/dtm.tif` | Illinois State Geological Survey, 2022 Cook County LiDAR | Public data | Heights |

Not used: Google Maps or Street View, Nearmap.
