# The Loftrium (Munn Building), 819 S. Wabash Ave.

An eight-story loft building in the South Loop, 815-823 S. Wabash. Completed in 1909 as the Munn Building; renovated in 1986 round an eight-story atrium; bought by East-West University in 1999, which called it its West Building. Current listings (December 2026) offer office suites there.

## Where sources disagree or are silent

| Fact | Sources |
|---|---|
| Date | 1909 (Wikimedia Commons, Chicago Reader 2008, a Flickr caption); listings say 1900 |
| Architect | Christian A. Eckstrom, in a Flickr caption and on Wikimedia Commons, which marks it "(??)". No primary source found |
| Name | Commissioned by Carrie Munn, says a real estate firm's blog (Willard Jones, 2023) |
| Original use | Not settled. The same blog says S. Karpen & Bros., which made furniture, took a 99-year lease after Carrie Munn's death, and that a coffin factory was once there |
| Height | No published figure found. The State's LiDAR server timed out, and no saved LiDAR nearby reaches the site |
| Owner now | University purchase in 1999 is sourced; whether it still owns the building was not checked |

## Measured

- Outline and footbridge line: OpenStreetMap.
- Skylights, penthouses, cooling tower and paths in plan: Cook County's 2025 aerial, corrected for the building's lean (1.3 m east, 1.0 m south); about 0.5 m either way.

## Scaled from photos

- Floors, sills, piers, belt course, cornice (31.4 m) and the first three columns of bricked-up windows: by solving the camera of the 2011 photo on the front's known width; about 0.4 m either way. The camera came out 2.1 m above the sidewalk, which is plausible.
- Penthouses: 3.4 to 4.4 m above the roof, from their shadows in the 2025 aerial against the shadow of the whole building; about 0.7 m either way. The 2003 photo agrees for the one near Wabash.

## Assumed

- The whole back (alley) wall: its windows and doors.
- The south wall: plain brick. No photo shows it; the building at 825 stands against it.
- North wall: the columns of bricked-up windows east of about 20 m, and which lower floors have them.
- Roof level (30.1 m) and side parapets; the penthouses' materials, doors and copings; the cooling tower's frame and heights; small vents.
- The footbridge's height (8.3 to 11.3 m), width and glazing. It stops 5 cm or so short of 816 S. Michigan, which is in the michigan-avenue model.
- Window recesses, blinds, door layout, light wear.
- Left out: signs, the garage's colored brick pier at the north corner, the lobby work a 2026 listing mentions.

## Sources

| File | Source | Author, license, date | Used for |
|---|---|---|---|
| refs/bmk-front-2011.jpg | https://commons.wikimedia.org/wiki/File:East-West_University_815-819_South_Wabash_Avenue.jpg | Beyond My Ken, CC BY-SA 4.0, October 14, 2011 | Front, north wall, heights, colors |
| refs/bmk-top-2011.jpg | https://commons.wikimedia.org/wiki/File:East-West_University_815-819_South_Wabash_Avenue_top_detail.jpg | same | Cornice, capitals, panels |
| refs/bmk-entrance-2011.jpg | https://commons.wikimedia.org/wiki/File:East-West_University_819_South_Wabash_Avenue_entrance.jpg | same | Doorway, cast iron, belt course |
| refs/bmk-entrance-detail-2011.jpg | https://commons.wikimedia.org/wiki/File:East-West_University_815_South_Wabash_entrance_detail.jpg | same | Cast-iron pattern |
| refs/inwood-wabash-2015.jpg | https://commons.wikimedia.org/wiki/File:East-West_University_Wabash_Ave.JPG | JoelDInwood, CC BY-SA 4.0, March 26, 2015 | North wall, colors |
| refs/wilson-wabash-2003.jpg | https://commons.wikimedia.org/wiki/File:Chicago_20031231_52_Wabash_Ave._near_9th_St._(6816992609).jpg | David Wilson, CC BY 2.0, December 31, 2003 | Penthouse near Wabash |
| private/o-CookOrtho2009, 2017, 2025.jpg | gis.cookcountyil.gov orthophotos | Cook County | Roof |
| private/pack-lidar/ | OpenStreetMap (ODbL) and the 2025 aerial | | Outlines |
| Reading only | willardjones.com (July 2023), Chicago Reader (March 13, 2008), tenantbase.com, a Flickr caption (photo not used) | | Dates, names, use |

## Check

`node tools/model-views.mjs --model loftrium --check --tier M --devmap --glb --expect 60,29.4,34.9` (the width includes the footbridge). Replaces OpenStreetMap way 150184526; the footbridge is way 150184504.
