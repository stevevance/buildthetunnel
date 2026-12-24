# Harold Washington College

The City Colleges of Chicago building at 30 E Lake St, at Wabash Ave in the Loop, for Chicago Cityscape's Development Map (beside
`state-lake-station` and `chicago-theatre`). Not in a film. Module: `harold-washington-college.js`.

| Export | Value |
|---|---|
| `HAROLD_WASHINGTON_COLLEGE_CENTRE` | [-87.626868, 41.886065] |
| `HAROLD_WASHINGTON_COLLEGE_BBOX` | [-87.627235, 41.885871, -87.626493, 41.886256] |
| `buildHaroldWashingtonCollege({ THREE, origin, entranceCanopy = false })` | a `THREE.Group` |
| `haroldWashingtonCollegeSite(origin)` | one ring of [x, z] |
| `haroldWashingtonCollegeBuildingFootprints(origin)` | [flat ring] of OSM way 124865486, for `replaces` |

y = 0 is the street at 181.5 m NAVD88. 22,418 triangles, 20 materials, 2 canvas textures (largest 1024 px).

## The building

- **Floors:** 11, counted on the 2008 photo (two in the base, eight with windows, one blank mechanical floor) and listed by Emporis.
  OpenStreetMap says 10.
- **Date:** the sources disagree: Emporis says 1982, SPC (the facade engineers) says 1983. Opened as Loop College, renamed in 1987.
- **Architect:** not confirmed. A search summary of Emporis's page names Lowenstein & Lowenstein, and Holabird & Root for the
  renovation finished in 2005; the page itself wasn't opened and no second source was found.
- **Later work:** interior renovation (Public Building Commission contract C1308, 2003); facade repairs from fall 2021, when the old
  name letters came off. No open photo shows the walls after that.

## Measured, scaled, assumed

- **Measured:** the outline (OSM); main roof 41.0 m, penthouse roof 48.5 m, the penthouse's plan (46.4 x 26.2 m), the cooling tower's
  depth and the exhaust stack (Cook County LiDAR, 2022); what stands on the roofs and the white membrane (2025 orthophoto, +-0.5 m).
  The LiDAR sits 1.7 m east and 0.9 m south of OSM's outline here, and was moved to fit it.
- **Scaled, +-0.3 m:** the bands, windows, base and piers, from a camera solved on the 2008 photo (outline known, eye height taken as
  1.6 m, about 5 px of error). Its parapet came out at 41.5 m, against the LiDAR's 41.0 m roof.
- **From photos:** colors, panes, spandrels, and the penthouse's door, louvers and vents.
- **Assumed:** the west and north walls (the bands continue; plain base; two dock doors and a service door on the alley), the
  entrance doors, the depth of bands and glass, heights of small roof units, the low rails south of the penthouse, lit windows, the
  walls' color after the 2021-22 repairs.

## Notes

- **No corner entrance.** The 2012 photo shows storefront glass at Lake and Wabash. The entrance is mid-block on Lake St, under a glass
  canopy.
- **The canopy is off by default** (`entranceCanopy: true` draws it). It is OSM's roof at -87.62686, 41.88586, which
  `state-lake-station` exports as one of its own footprints, as a station stair canopy. The 2025 orthophoto shows a
  15 x 3.5 m green glass canopy against this building.
- The sign band over the base is plain: no name or logo. The 'L', sidewalks, trees and flagpoles aren't drawn.

## Sources

| File | Source | Author | License | Date | Used for |
|---|---|---|---|---|---|
| `refs/HaroldWashingtonCollege.jpg` | https://commons.wikimedia.org/wiki/File:HaroldWashingtonCollege.jpg | Zol87 | CC BY-SA 2.0 | 2008-10-01 | heights, bays, colors |
| `refs/Harold_Washington_College_2012.jpg` | https://commons.wikimedia.org/wiki/File:Harold_Washington_College_2012.jpg | Daniel X. O'Neil | CC BY 2.0 | 2012-09-20 | the base, the corner |
| `refs/flickr-6541557467.jpg` | https://www.flickr.com/photos/orijinal/6541557467/ | orijinal (Flickr) | CC BY 2.0 | 2011-10-16 | the roof and penthouse |
| `private/pack/ortho.jpg` | Cook County CookOrtho2025 | Cook County | public | 2025 | the roof's plan, the canopy |
| `private/pack-lidar/` | ISGS IL_Cook_DSM_2022 and IL_Cook_DTM_2022 | Illinois State Geological Survey | public | 2022 | heights, the penthouse |
| `private/pack/osm.json` | OpenStreetMap way 124865486 | OSM contributors | ODbL | 2026-12-24 | the outline |

Facts only: emporis.com/buildings/1217232 (through a search summary), spc-inc.com (facade repairs), events.ccc.edu (2022-02-08),
pbcchicago.com/contracts/c1308, fourfourdesign.com/projects/hwc (a sign at the Lake St entrance), Wikipedia. Photos on SPC's and Four
Four Design's pages may show the walls after 2022; they aren't openly licensed and weren't used. Three Flickr photos under CC BY-NC-SA
came up in the search as thumbnails and weren't used either.
