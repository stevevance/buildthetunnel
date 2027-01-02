# Lawrence and Ravenswood (`ravenswood-lawrence-area`)

Made: 2027-01-02. Last changed: 2027-01-02.

The seven buildings within 100 ft of the cab ride's Ravenswood platforms (TODO #27; the list is `docs/2027-01-02-buildings-near-platforms.md`).
Also for Chicago Cityscape's Real-Time Development Map (`js/models/ravenswood-lawrence-area.js` there). Not placed in the film yet.

Open sources only: yes

`groundElevationNAVD88_m`: 182.3 (drawn flat; the ground runs from 181.9 m at Chase to 182.6 m at 4745 N Ravenswood, 2017 LiDAR)

## Notes

- **From photos:** only the Golden Nugget's west front: awning, yellow band, brick and the first two windows from Lawrence. Its third window, and its north side
  past the narrow windows seen at an angle, are assumed.
- **Every other wall is assumed.** The photos found of Ravenswood Station were all rights reserved and weren't used. Replace these fronts as photos turn up.
- **Measured from 2017 LiDAR:** the Station's deck (13.6 m), edges and raised parts (16.7 to 20 m), the lofts' roofs (16.2 and 17.1 m), the chimney (49.4 m), the
  Golden Nugget and 4747. The round corner's four rows of glass are assumed.
- **Chase and The Raven Too** are newer than the 2017 flight. Their roofs (5.2 m; 3.8 and 14.0 m) come from the State's 2022 surface model, their parapets are estimated.
- **Left out:** streets, tracks, embankment and the Metra station, which the film draws; parking lots; cars on the deck; the small shed in the lofts' court
  (OSM way 209940252, not on the list); signs.
- **Options:** `landscape: false` takes off the trees.
- **Photos wanted:** Ravenswood Station from Lawrence, and the Ravenswood fronts of 4801-4809, 4745 and The Raven Too.

The module's header comment:

```
Seven buildings around Lawrence and Ravenswood Aves in Chicago, within 100 ft of the cab ride's Ravenswood platforms
(TODO #27): Ravenswood Station (shops under a parking deck), the brick lofts at 4801-4809 and 4745 N Ravenswood, the Golden
Nugget Pancake House, 4747 N Ravenswood, the Chase branch and The Raven Too apartments.

Outlines are OpenStreetMap's. Heights and roofs come from Cook County LiDAR (2017 points; the 2022 surface for Chase and The
Raven Too, which are newer) and the 2025 aerial. The Golden Nugget's west front follows Warren LeMay's photos (CC BY-SA 4.0).
ASSUMED: every other wall, as no usable photo was found, so their windows, doors, shopfronts and colors only suit each
building's size and kind. Shop signs are left off, and so are the cars on the roof deck.

y = 0 is the sidewalk, about 182.3 m NAVD88 (181.9 to 182.6 m from place to place; drawn flat). Metres; +x east, +z south.
30,304 triangles, 26 materials.
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| not saved: Flickr [54892881988](https://www.flickr.com/photos/warrenlemay/54892881988/), [54892881968](https://www.flickr.com/photos/warrenlemay/54892881968/), [54892660216](https://www.flickr.com/photos/warrenlemay/54892660216/) | the Golden Nugget's west front | Warren LeMay | CC BY-SA 4.0 | August 25, 2025 |
| not saved: USGS 3DEP point cloud, Cook County | heights, roof shapes, trees | USGS, Illinois State Geological Survey | public data | 2017 |
| not saved: [IL_Cook_DSM_2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer) and its ground model | Chase and The Raven Too | Illinois State Geological Survey | public data | 2022 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | roof colors and equipment, sidewalks, lawns | Cook County GIS | county public imagery | April 2025 |
| not saved: [OpenStreetMap](https://www.openstreetmap.org/) | outlines, names, addresses, levels | OpenStreetMap contributors | ODbL | read January 2027 |

## Views

`node tools/model-views.mjs --model ravenswood-lawrence-area --check --tier M --devmap` (in the film's folder), plus `sw=-150,95,110@-45,0,0@50`, `cross=-5,14,60@-50,8,5@65` and `nugget=8,4,36@40,3,52@60`.
