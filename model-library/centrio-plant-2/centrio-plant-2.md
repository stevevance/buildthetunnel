# Centrio's district cooling plant no. 2, 400 S. Franklin St. (`centrio-plant-2`)

Made: 2026-12-31. Last changed: 2026-12-31.

For Chicago Cityscape's Real-Time Development Map (`js/models/centrio-plant-2.js` there). Standalone: not in the film.

Open sources only: yes

`groundElevationNAVD88_m`: 180.7. Franklin St. in front is 180.65, the lot behind 180.8; lower Franklin St., 40 m south-east, 179.3.

## Notes

- **Names.** Permits at the address name Enwave (2015, 2018) and "CENTRIO PLANT 2" (100932734, July 26, 2021), which confirms the
  plant number. OpenStreetMap still says Thermal Chicago. Built for Unicom Thermal.
- **Year: not settled.** Emporis gives 1999 and AIA Chicago gave it an award in 1999; a Centrio summary reportedly gives 1996.
  Read from search excerpts, not from the pages, so the model and its page give no year.
- **The condensers changed.** Ten stood here in the March 2020 photo and the county's 2020 aerial. Since its 2021 aerial the south
  row has had three new twin-fan ones, five capped pipes in the middle place and nothing in the east one; the north row still
  has the five old ones. The same in the 2022, 2023 and 2025 aerials. Drawn as in 2025. No permit for it was found at 400 S.
  Franklin. If two more go in, add them to `NEW_U`.
- The owner's sign (Enwave's in January 2020) isn't drawn: what is there now wasn't seen.

The module's header comment:

```
Centrio's district cooling plant no. 2, 400 S. Franklin St., Chicago, between Wacker Dr. and Franklin St. just north of
Ida B. Wells Dr. (built for Unicom Thermal; later Thermal Chicago, Enwave and Centrio; architect Eckenhoff Saunders
Architects). It makes ice at night and sends chilled water to Loop buildings. An existing building, as it stands. Made
for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the concrete base with its buttressed bays (four south, four north, three east); the green glass west end, round on
the south-west and running out to a point on the north-west; the galvanized screen that leans out over the base, with its
X-braced trusses, perforated panels and louvers; the condensers on the roof as they stood in 2025 (five
old ones on the north; three new ones, five capped pipes and an empty place on the south), the pipes and the bracing in
the open round end; the tree and shrubs on the south (option `landscape`).

NOT DRAWN: the owner's sign on the south wall (Enwave's in the photos; not known what is there under Centrio), the parking
lot on the north, the dog run and the streets, the fences, people and cars.

Coordinates: local metres, x east, y up, z south, about CENTRIO_PLANT_2_CENTRE; correct for any origin. y = 0 is the ground
at the building, 180.7 m NAVD88 (Franklin St. 180.65, the lot on the north 180.8, the south yard 180.5; lower Franklin St.,
40 m south-east, is 179.3). Built in the building's frame, turned 0.66 degrees: x = u cos + w sin, z = -u sin + w cos.

MEASURED (USGS Cook County LiDAR, flown April-May 2017, about 30 points a square metre; refs/lidar-elevations.png)
  - Walls to 0.1 m: base rim 12.45 m, north wall w -13.35, south wall w 16.45, east wall u 36.15; the round end's radius
    14.2 m (glass) and 14.9 m (screen); the wedge's point at u -41. OSM way 148788179 agrees within about 1.5 m.
  - Bays: joints every 8.75 m from u 0.5; east bays 9.3 m; panels to 9.3 m, set back 0.35 m and sloping.
  - Glass bands every 1.24 m from 2.7 m; screen panels 16.4-20.0 m, leaning out 0.8 m; top beam 20.05-20.7 m; the beam with
    oval holes at 15.7-16.1 m; the trusses' joints and crossings; the decks at 14.5 and 15.9 m.
  - The old condensers: 7.9 x 11.4 m, box to 20.2 m, hoods to 22.6 m.
FROM THE AERIAL (Cook County, 2025, shifted 0.3-0.5 m to sit on the LiDAR): which condensers stand there; the new ones' places,
  footprint (8.6 x 7.3 m) and fans; the capped pipes; the roof hatch; the tree and shrubs.
FROM PHOTOS (Wikimedia Commons, in centrio-plant-2.md): materials and colours, holes, louvers, the blue stripe (January 2020);
  the round end's pipes and bracing (March 2020); the newer condensers (September 2021).
FROM THE 2022 LIDAR (Illinois State Geological Survey, refs/condenser-heights.py): the new condensers' tops, 22.4 m, and their fan
  cowls, about 23 m; the capped pipes, 1.2 m; the deck, 15.9 m.
ASSUMED: the new condensers' guardrail height and north side (like the south); the number of trusses round the end; the
  exact pattern in the pale band.

Tier S: 9,489 triangles, 15 materials. Options: `landscape`, `rooftop` (both on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| `refs/lidar-elevations.png`, `refs/lidar-heights.png` (ours, drawn by `refs/elevations.py`) | every wall, bay, screen and deck dimension; [USGS_LPC_IL_4County_Cook_2017_LAS_2019](https://s3-us-west-2.amazonaws.com/usgs-lidar-public/USGS_LPC_IL_4County_Cook_2017_LAS_2019/ept.json) | U.S. Geological Survey | public domain | April-May 2017 |
| `refs/county-aerial-2025.png` | the condensers as they stand, capped pipes, hatch, tree and shrubs; [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer) (2020-2023 looked at too, not saved) | Cook County GIS | county public imagery | 2025 |
| not saved (`refs/condenser-heights.py`) | heights of the new condensers, the capped pipes and the deck; ISGS IL_Cook_DSM_2022 | Illinois State Geological Survey | public data | 2022 |
| not saved: [way 148788179](https://www.openstreetmap.org/way/148788179) | outline, to check the LiDAR | OpenStreetMap contributors | ODbL | December 2026 |
| not saved: [20H53M49S145](https://commons.wikimedia.org/wiki/File:Mapillary_(axsp625aggffk7ui9blesp)_(juvie96)_2020-01-27_20H53M49S145.jpg), [20H53M50S128](https://commons.wikimedia.org/wiki/File:Mapillary_(axsp625aggffk7ui9blesp)_(juvie96)_2020-01-27_20H53M50S128.jpg) | south front: concrete, bays, stripe, trusses, holes, louvers, glass | juvie96 | CC BY-SA 4.0 | 2020-01-27 |
| not saved: [Shelter In Place - Day 1](https://commons.wikimedia.org/wiki/File:Shelter_In_Place_-_Day_1.jpg) | roof from the south-west: round end, pipes, bracing, the old condensers' hoods | Nickjamison | CC BY-SA 4.0 | 2020-03-22 |
| not saved: [Expressway beginning at Ida B. Wells Dr](https://commons.wikimedia.org/wiki/File:Expressway_beginning_at_Ida_B._Wells_Dr_-_September_2021.jpg) | the new condensers; plain panels at the south-east corner | AlphaBeta135 | CC BY 4.0 | 2021-09-12 |
| not used: [Eckenhoff Saunders' page](https://esadesign.com/portfolio/franklin-van-buren-district-cooling-plant/) | read only as a search excerpt (concrete, buttresses, green glass, galvanized screen); the site wasn't reachable | the architect | all rights reserved | |

## Views

`node tools/model-views.mjs --model centrio-plant-2 --check --tier S --devmap --expect 78,40,23.5` (in the film's folder), plus
`ida=75,3,55@10,13,8@32` (the 2021 photo's side) and `sip=-75,75,35@2,10,2@32` (the 2020 roof photo's side).
