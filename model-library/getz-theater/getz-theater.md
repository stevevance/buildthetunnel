# Getz Theater Center

72 E 11th St, South Loop, Chicago. Columbia College Chicago's theater building, built for the Chicago Woman's Club. Six floors and a basement, limestone front, Art Deco. Drawn as it stood in 2020-2025.

- **Name and owner:** Getz Theater Center, Columbia College Chicago, which bought it in 1980 from the Board of Jewish Education (the college's archive and theater pages). A web search on December 24, 2026 found no report of a sale; deeds weren't checked. The theater department's site still lists it as its address for the 2026-27 season.
- **Built:** 1928 to 1929; dedicated in April 1929 (Chicago Tribune, April 16, 1929, on Chicagology).
- **Architects:** Holabird & Roche, which became Holabird & Root in 1928; Columbia credits Holabird & Root. Engineer Frank E. Brown.
- **Changes:** Spertus College was here from 1946 to 1974. Theater restored in 1985; renovated by Gensler, reopened in 2018, when the marquee moved from the west door to the east one.

## Measured, scaled and assumed

| What | How |
|---|---|
| Outline, 31.35 by 36 m, and the marquee's | Measured: OpenStreetMap ways 150720481 and 1302109987 |
| Front: parapet 26.2 m, belts at 18.8 and 4.3 m, every window | Scaled: the camera of the 2011 photo, solved on the outline (fits within about 4 pixels). About 0.7 m uncertain at the top. The 2020 photo gives 25 to 29 m, depending on its lens correction |
| West side to 15.2 m back: brick 25.6 m, metal 26.4 m, windows, doors, upper fire escape | Scaled from the same photo |
| Rooftop boxes, equipment, low northeast roof, in plan | Scaled from the 2021-2025 aerials, moved about 1 m for the roof's lean |
| Rooftop boxes' heights (27.8, 28.9 and 30.3 m), northeast low roofs (22 and 13 m) | Assumed, guided by shadows and lean in the aerials |
| North wall, east wall behind the stone, court walls | Assumed plain: no source shows them. The metal cladding is seen only at its south end |
| West entrance | Its place is from the 2011 photo; its stone and bronze are copied from the east one |
| Fire escape below the fourth floor | Assumed, behind a tree in the photo. The latest photo of it is from 2011 |
| Aging, carved panels' patterns | Light aging assumed; carvings simplified |

The State's 2022 LiDAR timed out twice and no neighbor's pack was near enough, so no height comes from LiDAR. The sidecar's ground elevation (181.07 m) is copied from a neighboring model.

Not drawn: the vertical sign, the marquee's display, lettering, flags, the poster cases, the painted part of the west wall.

## Sources

| File | Source | Author, license, date | Used for |
|---|---|---|---|
| refs/bmk-2011.jpg | commons.wikimedia.org/wiki/File:Columbia_College_Getz_Theater_Center.jpg | Beyond My Ken, CC BY-SA 4.0, October 15, 2011 | Heights, front, west side |
| refs/burley-0428.jpg | Wikimedia Commons, Chicago Women's Club Building-Columbia College Chicago Getz Theater Center 2020-0428.jpg | Paul R. Burley, CC BY-SA 4.0, July 25, 2020 | Front, colors, marquee, east return |
| refs/burley-0427.jpg | Same series, Entrance 2020-0427.jpg | Same | East entrance, marquee |
| refs/burley-0425.jpg, -0429.jpg, -0430.jpg, -0431.jpg | Same series | Same | Carvings, fluted piers, spandrels |
| private/CookOrtho2021.jpg to CookOrtho2025.jpg | gis.cookcountyil.gov orthophotos | Cook County | Roofs |
| private/pack-lidar/, pack-lidar2/ | OpenStreetMap (ODbL), 2025 aerial | | Outlines |
| Reading only | library.colum.edu (72 East 11th St.), theatre.colum.edu, chicagology.com (skyscrapers011), Wikipedia (Chicago Woman's Club) | | Names, dates, architects |

## Notes

- About 16,000 triangles, 23 materials. Replaces ways 150720481 and 1302109987.
- Check: `node tools/model-views.mjs --model getz-theater --check --tier M --devmap --glb --expect 32,40,30.4`.
