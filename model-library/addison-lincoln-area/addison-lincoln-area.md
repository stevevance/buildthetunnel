# Addison, Lincoln and Ravenswood (`addison-lincoln-area`)

Made: 2027-01-02. Last changed: 2027-01-02.

The 16 buildings within 100 ft of the cab ride's Addison/Lincoln platforms (TODO #27; the list is `docs/2027-01-02-buildings-near-platforms.md`).
Also for Chicago Cityscape's Real-Time Development Map (`js/models/addison-lincoln-area.js` there). Not placed in the film yet.

Open sources only: yes

`groundElevationNAVD88_m`: 181.6 (drawn flat; the sidewalks run from 180.6 m at 3604 N Lincoln to 182.2 m at 3631 N Ravenswood, 2017 LiDAR)

## Notes

- **Every wall is assumed.** No usable photo of these buildings was found on Flickr, and Wikimedia Commons refused requests (rate limit). Each front is a
  plausible one for a building of its size and kind. Replace them as photos turn up.
- **Measured** (each above its own sidewalk): eaves, ridges, parapets and roof levels; the turret's place and height; skylights, units, the roof court and its pergola.
- **3605 N Ravenswood** was under construction in the April 2025 aerial, and the 2017 LiDAR shows what stood there before. Its outline is OpenStreetMap's; its height
  (18.6 m, 21.4 m with the roof deck's room) is worked out from five stories and a sixth-floor deck, as published. The homes' number and the architect (Hirsch MPG) are published too.
- **Left out:** the streets, the tracks and the viaduct over the crossing, which the film draws; parking lots; the houses' rear garages, which are farther than 100 ft; signs.
- **Options:** `landscape: false` takes off the trees.
- **Photos wanted:** 3605 N Ravenswood and 1801 W Addison from the crossing, first of all; then Lincoln's west side from Addison to 3618, and the houses from Ravenswood.

The module's header comment:

```
The 16 buildings within 100 ft of the cab ride's Addison/Lincoln platforms, where Addison St, Lincoln Ave and Ravenswood
Ave meet under the Union Pacific North tracks in Chicago (TODO #27).

Outlines are OpenStreetMap's. Heights, roof shapes and roof equipment come from Cook County LiDAR flown in 2017 and the
2025 aerial. ASSUMED: every wall. No usable photo of them was found, so windows, doors, shopfronts, brick and siding
colors only suit each building's size and kind. 3605 N Ravenswood was still going up in the 2025 aerial: its height is
worked out from its published five stories and roof deck. Shop signs are left off.

y = 0 is the sidewalk, about 181.6 m NAVD88 (180.6 to 182.2 m from place to place; drawn flat). Metres; +x east, +z south.
24,461 triangles, 31 materials.
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| not saved: USGS 3DEP point cloud, Cook County | heights, roof shapes, trees | USGS, Illinois State Geological Survey | public data | 2017 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | roof colors and equipment, sidewalks, yards | Cook County GIS | county public imagery | April 2025 |
| not saved: [OpenStreetMap](https://www.openstreetmap.org/) | outlines, addresses, levels | OpenStreetMap contributors | ODbL | read January 2027 |
| text only, as quoted in a web search: [3605 North Ravenswood Continues Its Steady Rise In Lake View](https://chicagoyimby.com/2025/08/3605-north-ravenswood-continues-its-steady-rise-in-lake-view.html) | stories, homes, architect | Chicago YIMBY | facts only | August 2025 |

## Views

`node tools/model-views.mjs --model addison-lincoln-area --check --tier M --devmap` (in the film's folder), plus `sw=10,35,0@-45,4,35@62`, `houses=-2,10,-62@34,4,-68@70` and `corner=5,10,15@45,8,-22@62`.
