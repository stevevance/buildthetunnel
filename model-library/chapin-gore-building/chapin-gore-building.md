# Chapin & Gore Building, 63 E. Adams St., Chicago

An eight-story brick building of 1904 by Richard E. Schmidt with Hugh M. G. Garden, built for the liquor dealers Chapin & Gore: a bar and shop below, storage on floors 2-3, offices on floors 4-8. Listed on the National Register (June 27, 1979) and a Chicago Landmark (January 21, 1982). The Chicago Symphony Orchestra Association acquired it in 1994, and SOM's Orchestra Hall renovation (1997-98) made it part of Symphony Center, with the orchestra's offices upstairs. The name today is still the Chapin and Gore Building. OpenStreetMap says nine levels; the survey drawings show eight.

**Cornice and capitals:** removed in the 1950s. The survey's 1964 elevation says "now removed" and draws them as a reconstruction. One blog says they were restored in 1998, but photos from 2012 and 2014 show a plain brick band, so the model leaves them out.

## Measured, scaled and assumed

| What | How |
|---|---|
| Front: 24.69 m wide, floors, bays, windows, belts, panels, shopfront and portals | Measured: HABS sheets 2 and 3 (1964), read to about 5 cm |
| Alley windows, in plan | Measured: HABS sheet 2; the northern ones checked in the 2014 photo |
| Position and bearing | OpenStreetMap way 145493033 and its neighbors' fronts, to about 0.3 m |
| Depth, 24.2 m | HABS says 24.42 m; cut 0.2 m to clear the Symphony Center hall |
| Parapet 31.9 m, rear walls 31.5 m, rooftop box 36.1 m, its louver | Scaled: the camera of the 2012 photo, solved from HABS points; within about 0.5 m |
| Rooftop box in plan (the back 10 m, full width), awnings, vents, fan, hatch, stains | Scaled: Cook County aerials, 2020-2025 |
| Light court at the southwest (5 m deep in 1964) | Closed today: newer brick in the 2012 photo, one roof across it in the aerials |
| Assumed | Recess depths; alley windows' heights and divisions; roof level (31.0 m); doors in the west shop bay (the 1964 arched entrance there couldn't be confirmed); plain south wall; blank alley ground floor; the alley-side roof unit's shape; the box's south side; aging |

The State's 2022 LiDAR timed out twice and no neighbor's pack was near enough, so no height here comes from LiDAR. The sidecar's ground elevation (181.06 m) is copied from a neighboring model.

Not drawn: signs, banners, the lettering on the awnings, the one-story restaurant pavilion to the west (way 510011094), the hall behind.

## Sources

| File | Source | Author, license, date | Used for |
|---|---|---|---|
| refs/habs-sheet1.png, habs-sheet2.png, habs-sheet3.png | Historic American Buildings Survey ILL-1039, loc.gov/pictures/item/il0328, copies on Wikimedia Commons | J. Rex Poggenpohl and Robert E. Felin, public domain, 1964 | History, plan, front elevation |
| refs/habs-front-1971.jpg, habs-window-1971.jpg, habs-ornament-1971.jpg | HABS ILL,16-CHIG,42-1, -2, -3, Wikimedia Commons | HABS, public domain, 1971 | Front without its cornice; window panels, lions' heads |
| refs/teemu008-2012.jpg | commons.wikimedia.org/wiki/File:Chapin_and_Gore_Building_(7415086460).jpg | Teemu008, CC BY-SA 2.0, June 20, 2012 | West wall, rooftop box, colors, heights |
| refs/sknuteson-2014.jpg | commons.wikimedia.org/wiki/File:Chapin_and_Gore_Building.jpg | Sknuteson, CC BY-SA 4.0, November 12, 2014 | Shopfront, alley windows |
| private/CookOrtho2020.jpg to CookOrtho2025.jpg | gis.cookcountyil.gov orthophotos | Cook County | Roofs, awnings |
| private/pack-lidar/ | OpenStreetMap (ODbL), 2025 aerial | | Outlines |
| Reading only | Wikipedia, Clio, SOM's project page, Newcity (March 8, 2023), City landmark list | | Dates, architects, owner, alterations |

## Notes

- 9,636 triangles, 10 materials. Replaces way 145493033 only.
- Its south wall stands about 0.1 m from the Symphony Center block in michigan-avenue.
- Check: `node tools/model-views.mjs --model chapin-gore-building --check --tier M --devmap`.
