# East-West University Student Life Center, 825 S. Wabash Ave.

A 17-story university building in the South Loop: library, gym, auditorium, food court and classrooms below, ten floors of student housing above, and a multipurpose room with a terrace on the 17th floor. Designed by Holabird & Root, built by Madison Construction in 2012-13. The OpenStreetMap outline is one building.

## Where sources disagree or are silent

| Fact | Sources |
|---|---|
| Address | 825 (OpenStreetMap, SkyscraperPage), 829 (the concrete contractor, a Wikimedia Commons caption), 819 and 829 (Wikipedia) |
| Housing floors | 7-16 (the university's catalog), 8-16 (the builder, in a search summary), "10 floors, 220 beds" (the concrete contractor). The photo shows ten equal floors, which fits 7-16 |
| Height in feet | None published that we found. LiDAR gives 64.4 m (211 ft) to the roof and 65.2 m (214 ft) to the parapet |
| Dates | Started 2012, finished 2013 (SkyscraperPage); 2013 (the concrete contractor) |
| Present use | The university's catalog still describes the student housing, "The Flats at East-West University", 70 apartments. Read December 2026; the page's own date is not known |

## Measured

- Outline: OpenStreetMap. The LiDAR and the aerials sit about 1 m east and south of it here; the parts were shifted to fit the outline, so the model meets the Loftrium's wall.
- Heights: 2022 LiDAR, about 0.3 m either way. Roof 64.4 m, parapet 65.2, east wing 59.8, planted roof 32.2, the south-east notch 32. The roof returns are complete, and 64.4 m fits 17 floors.
- North wall steps, skylight, roof wells, low roof boxes, terrace planter: Cook County aerials of 2017, 2021, 2023 and 2025, corrected for lean; about 0.4 m either way.

## Scaled from the photo

- Every window of the Wabash front, the glass bay, its floor lines and panes, the 17th floor's setback and the ground floor's opening: by solving the 2015 photo's camera on known points, then flattening the front (private/scripts/solve.py). About 0.4 m either way; the solved camera came out below the sidewalk, so heights near the ground were raised by up to 0.6 m.

## Assumed

- The alley (east) wall: windows, loading door, service doors, louvers.
- The north housing wall's exact window spacing: the photo shows only its west end.
- The south wall is plain because no window shows on it in the 2017 and 2021 aerials. No street photo shows it.
- The narrow wall north of the glass bay is set back 0.5 m; recess depths; doors; planter height; fan and vent sizes; the wells' louvers.
- Left out: artwork behind the second floor's wide windows, signs, rooftop stains.

## Sources

| File | Source | Author, license, date | Used for |
|---|---|---|---|
| refs/inwood-wabash-2015.jpg | https://commons.wikimedia.org/wiki/File:East-West_University_Wabash_Ave.JPG | JoelDInwood, CC BY-SA 4.0, March 26, 2015 | Wabash front, glass bay, north wall, colors |
| private/pack-lidar/ | Illinois State Geological Survey, 2022 LiDAR; OpenStreetMap (ODbL) | | Heights, outline |
| private/o-CookOrtho2017, 2021, 2023, 2025.jpg | gis.cookcountyil.gov orthophotos | Cook County | Roof, north steps |
| Reading only | holabird.com, cecoconcrete.com, skyscraperpage.com, eastwest.edu catalog | | Architect, floors, dates, uses |

Not opened, because they need permission: nine pictures on Holabird & Root's project page (https://www.holabird.com/eastwest-university-student-life-center), which carry no credit and look like photos by their file names, and one on the concrete contractor's page. They would likely settle the north and alley walls.

## Check

`node tools/model-views.mjs --model east-west-student-life-center --check --tier M --devmap --glb --expect 54.7,25.5,65.2`. Replaces OpenStreetMap way 181842577.
