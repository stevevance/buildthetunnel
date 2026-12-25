# The Casino Club, 195 E Delaware Pl, Chicago

A one-story private clubhouse in Streeterville, beside the former John Hancock Center (875 N Michigan Ave). Architect: Walter
Frazier; 1928. It replaced the club's 1914 building nearby. Module: `casino-club.js` (16,152 triangles, 7 materials).

## Measured

- **Plan, roof outlines, skylights, chimneys, ducts, canopy, garden, trees:** Cook County's 2025 orthophoto, about +-0.3 m,
  compared with 2017, 2019, 2021 and 2023. The clubhouse is about 35 x 33 m.
- OpenStreetMap draws the clubhouse about 1.3 m west of where all five orthophotos show it. The model follows the orthophotos.

## Scaled from a photograph

- **Copings:** 6.2 m (front wing), 9.2 m (ballroom), 5.9 m (south-west wing), all +-0.8 m. `refs/solve.py` and
  `refs/solve2.py` find the 2008 photograph's camera from the measured plan. The first gives 5.4, 8.3 and 5.4 m; the second,
  which also holds the west door to 2.1 m, gives 6.9, 10.0 and 6.3 m. The model uses the middle.
- Shadow lengths in the 2025 orthophoto give the same ratios between the three heights, within 7%.
- **West wall:** its windows, door and blind panels, from the same photograph.

## Not measured

- **LiDAR:** the Illinois State Geological Survey's server timed out twice on December 24, 2026. Check the heights when it answers.

## Assumed

- The Delaware Pl and Mies van der Rohe Way fronts: windows, doors, green band and plinth. No openly licensed photo of them was
  found. They repeat the west wall's window types.
- The south wall; the service wing's height (6.5 m) and the equipment deck's (4.3 m).
- Heights of the chimneys (tall one 3.6 m over the ballroom), ducts, units, canopy (crown 3.4 m), porch and trees.
- The fence, garden planting at the ground, grime and seams. No signs are drawn.

## Sources

| Source | License, date | Used for |
|---|---|---|
| `refs/casino-club-west-wall-2008-golbez.jpg`: "John Hancock Center June 6 08 parking ramp.jpg", Golbez, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:John_Hancock_Center_June_6_08_parking_ramp.jpg | CC BY-SA 3.0, June 2008 | West wall, colors, heights |
| `refs/casino-club-roof-from-hancock-2008-golbez.jpg`: "John Hancock Center view June 6 08 east 1.jpg", Wikimedia Commons, https://commons.wikimedia.org/wiki/File:John_Hancock_Center_view_June_6_08_east_1.jpg | CC BY-SA 3.0, June 2008 | The east roofs, looked at only |
| `private/ortho-2025-3.6cm.png`, `private/orthos-2023-2021-2019-2017.jpg`: Cook County orthophotos | Cook County GIS, 2017-2025 | Plan and roofs |
| OpenStreetMap ways 143756598 and 1282265472 | ODbL, December 2026 | The basemap outlines replaced |
| Chicagology, https://chicagology.com/skyscrapers/skyscrapers118/ | Read for facts | 1928 move; "one-story little black and green building" |
| WTTW, "Ask Geoffrey", May 23, 2018 (search summary only; the page refused the request) | Read for facts | Walter Frazier, 1928 |
| Flickr, chicagogeek, photo 8620002855 (caption only) | All rights reserved; the photo wasn't used | Walter Frazier; one story, green and black |
