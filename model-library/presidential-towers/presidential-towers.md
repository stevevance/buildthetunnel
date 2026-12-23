# Presidential Towers

Four 49-story apartment towers of 1986 at 555, 575, 605 and 625 W Madison St, Chicago (Solomon Cordwell Buenz), with their garage, podiums, glass-roofed lobby and two bridges over Jefferson St. For Chicago Cityscape's Development Map; not in a film. Module: `presidential-towers.js` (`buildPresidentialTowers`).

## Extent

Two full blocks: Madison, Desplaines, Monroe, Jefferson (towers 605 and 625, garage) and Madison, Jefferson, Monroe, Clinton (555 and 575, lobby, shops, health club). County parcels 17-16-101-022, -023, -024 and 17-16-102-026 to -029. The blocks east of Clinton and south of Monroe aren't part of it.

## Two finishes

The towers were built in tan-brown precast concrete. They were painted a warm off-white with charcoal crowns and garages and a warm gray foot (colors checked against street-level imagery, look-only, December 23, 2026, and leaned toward beige), starting in late 2021 (Chicago YIMBY, November 2021) and finished by January 2025 at the latest (photos). `finish: "today"` is the default; `finish: "tan"` is the original.

## Measured

LiDAR, Illinois State Geological Survey (Cook County DSM 2008, 2018 and 2022; DTM 2022). Feet above the sidewalk at 593.2 ft (180.8 m) NAVD88.

| | 2022 | 2018 | 2008 | Used |
|---|---|---|---|---|
| Main roof | 448.5 (605 only) | 448.5 | 448.5 | 448.5 |
| Parapet | 451.5 | 451 to 452 | 450 to 451 | 451.5 |
| Penthouse | 460.5 (605 only) | 460.5 | 460.5 | 460.5 |
| Roof well | missing | 433 | 433 | 433 |

- Published height: 461 ft (141 m), Skyscraper Center.
- The 2022 surface lost the roofs of 555, 575 and 625 and part of 605's; the 2018 one has all four.
- The tops are level. No surface or photo shows a slanted cut.
- Tower plan: an eight-sided outline fitted to the 2018 surface, 143.9 by 75.9 ft, corners cut 17.5 ft; drawn 143.2 by 75.4 ft for the grid's blur.
- The base, its roofs, ramps, the bridges' decks, the lawn and most trees: the 2022 surface (`refs/lidar-2022-base-plan.png`).

## Position

- Straight from the LiDAR's grid. The parcels give only the direction of the blocks (1.0 degree off east).
- County parcels: walls sit up to 7 ft inside the north and west lot lines and 3 to 5 ft past the south one, so the parcel lines are about 1 m north of the LiDAR. The 566 W Van Buren model found the same.
- OpenStreetMap's tower outlines are the same size within 5 ft, and centered 1.7 to 2.6 m west of the LiDAR's.
- A camera solved from ten points in Flickr photo 51720693685 lands on the corner of Madison and Desplaines at eye height, with the points 6 pixels off on average in a 1900-pixel picture (`refs/photo-camera.py`).

## Read off photographs

46 rows of windows, a taller row, then shops; 8 windows on the long sides, 3 on the ends, 2 on each cut corner; story height 8.58 ft; window size; crown louvres; garage openings; bridge windows; colors.

## Assumed

- Undersides of the bridges and canopies (17 ft and lower).
- Shopfront sizes on Clinton and Monroe, and the walls facing the inner terraces.
- Planting and paving on the terraces, shrubs, stall lines on the garage roof, a few street trees on Monroe and Madison.
- That the bridges, club and penthouses are charcoal today.
- The raised roof along the arcade has windows on its north-west side.

Left out: the "PT" logo on 625, shop signs, cars.

## Sources

| Image | Author and license | Used for |
|---|---|---|
| `refs/flickr-51720693685-madison-desplaines.jpg`, https://www.flickr.com/photos/193316968@N06/51720693685 | Chris Rycroft, CC BY 2.0 | Garage, comparison |
| `refs/commons-114847-madison-lobby.jpg`, https://commons.wikimedia.org/wiki/File:Presidential_Towers_20190515_114847.jpg | SecretName101, CC BY-SA 4.0, 2019 | Windows, joints, lobby |
| `refs/commons-114930-jefferson-bridges.jpg`, https://commons.wikimedia.org/wiki/File:Presidential_Towers_20190515_114930.jpg | SecretName101, CC BY-SA 4.0, 2019 | Bridges, window count |
| https://commons.wikimedia.org/wiki/File:Presidential_Towers.jpg (not copied) | David Wilson, CC BY 2.0, 2011 | Crowns |
| https://commons.wikimedia.org/wiki/File:Heading_east_(3370648791).jpg (not copied) | micalangelone, CC BY 2.0, 2009 | Crowns, garage |
| `private/`: https://www.flickr.com/photos/128017617@N08/19891771856 | Felipe Garcia, CC BY-NC-ND 2.0 (look-only) | Ends and corners |
| `private/`: the user's own photos, 2019 to 2025 | Look-only | Roofs from above, today's paint, row count |

Also: OpenStreetMap (ODbL); Skyscraper Center for the published height; Wikipedia. The Cook County aerial, Nearmap and Google weren't used.

Shared photos were resized, not otherwise changed. Scripts in `refs/`: `lid.py` and `lidar-fit.py` (heights and outlines), `lidar-trees.py`, `photo-camera.py`.

## Check

`--check --tier L --devmap --glb`: passes, 67,924 triangles, 8 materials. One warning: a 0.06 m² sliver where the lobby wall meets 555.
