# Michigan Avenue station (RLE), sources

Model: `model-library/rle-michigan/rle-michigan.js` (`buildRleMichigan`, `RLE_MICHIGAN_CENTRE`, `rleMichiganSite`).

The CTA's renderings and boards aren't openly licensed, and neither are the Nearmap screenshots, so they are kept in
`private/` (gitignored). Downloaded November 28, 2026.

## CTA renderings and documents (newest first)

| File in `private/` | What it is | Date | From |
|---|---|---|---|
| `cta-20260618_MICHIGAN_STATION_VIS01.jpg` | Aerial view: plaza, station house, red elevator and stair, platforms, bus bays | June 18, 2026 (file name); posted on the renderings page in fall 2026 | https://www.transitchicago.com/assets/1/6/20260618_MICHIGAN_STATION_VIS01.jpg (linked from https://www.transitchicago.com/rle/renderings/) |
| `cta-20260618_MICHIGAN_STATION_VIS02.jpg` | The plaza from the street, under the guideway (market tents) | June 18, 2026 | same page, `..._VIS02.jpg` |
| `cta-20260618_MICHIGAN_STATION_VIS03.jpg` | The station house entrance, "Roseland" sign, elevator | June 18, 2026 | same page, `..._VIS03.jpg` |
| `20260310_RLE-Exhibit-Boards.pdf`, `cta-2026-03-michigan-rendering.jpg` (its p. 5 image) | Construction meeting boards; station house and elevator rendering | March 10, 2026 | https://lapi.transitchicago.com/assets/1/6/20260310_RLE-Exhibit-Boards.pdf |
| `REF_20260116_RLE-Fall-Station-Meeting-Boards_Rev01.pdf`, `cta-2026-01-michigan-plan-enhancement.jpg`, `cta-2026-01-michigan-aerial-enhancement.jpg` (its p. 6 images) | Station plaza meeting boards: the plaza plan ("S Michigan Avenue enhancement areas", drawn with south at the top) and an aerial view | January 16, 2026 | https://lapi.transitchicago.com/assets/1/6/REF_20260116_RLE-Fall-Station-Meeting-Boards_Rev01.pdf |
| `cta-PH_20250408_Michigan-Avenue-Station-Aerial-View_Rev0.jpg` | First aerial rendering (used to scale the platform against Michigan Avenue) | April 8, 2025 | https://www.transitchicago.com/assets/1/6/PH_20250408_Michigan-Avenue-Station-Aerial-View_Rev0.jpg |
| `cta-PH_20250408_Michigan-Avenue-Station-Main-Stationhouse_Rev0.jpg` | First station house rendering | April 8, 2025 | https://www.transitchicago.com/assets/1/6/PH_20250408_Michigan-Avenue-Station-Main-Stationhouse_Rev0.jpg |
| `REF_20250820_RLE-Fall_Newsletter_Rev13.pdf` | Newsletter; its renderings are the 2025 ones | August 20, 2025 | https://www.transitchicago.com/assets/1/6/REF_20250820_RLE-Fall_Newsletter_Rev13.pdf |

All of these are from the CTA's own site; no news-site or chicago-l.org copies were needed. The renderings page has no
Michigan Avenue images newer than the June 18, 2026 set. The 2026 renderings agree with the 2025 ones on the station
(elevated, two side platforms under one canopy, station house under the guideway west of Michigan Avenue, red
elevator towers and red stair enclosures); the 2026 ones add the plaza design (pavers, planters, seating, "Roseland"
sign) and the bus shelters.

## Site

| File | What | Date |
|---|---|---|
| `private/nearmap-vertical-z19.png` | Nearmap vertical, Cook County's public viewer (maps.cookcountyil.gov/nearmapOpenlayers), centred on stations_cta gid 150. The viewer draws in plain lon/lat, so the picture is stretched 1.34 times east-west | the default (newest) survey, 2026-03-09 or later; the date was not read off the screen |

- OpenStreetMap, November 28, 2026, through the Chicago Cityscape CLI (`cli/overpass.php`): the RLE as
  `railway=construction` way 1524103124 (the guideway's centre line here; ways 1125364745 and 1524103130-34 are parallel
  lines southeast of Michigan Avenue), the UP Villa Grove Subdivision (ways 58060389, 58064707 and the bridges over
  Michigan Avenue), South Michigan Avenue (way 33834704, 1323985093-95), East Kensington Avenue (way 24094436). No
  OpenStreetMap building lies inside `rleMichiganSite()`.
- Chicago Cityscape `stations_cta` gid 150, "Michigan Avenue (RLE, proposed)", -87.620691, 41.683118 (on the UP, 45 m
  south-southwest of the model's centre); the repo's RLE GTFS stop "Michigan (116th)", -87.620805, 41.683017.
- Ground: 2022 Cook County LiDAR, ISGS IL_Cook_DTM_2022 (bare earth): 184.0 m NAVD88 at the centre, 183.3 m on Michigan
  Avenue under the guideway, 184.5 m at the bus bays, 182.5 m east of Michigan Avenue by the UP.

## Version 2 (November 28, 2026): rebuilt from the RLE parts kit and CTA's drawings

The model is now built from `model-library/rle-kit/rle-kit.js` (guideway, piers, track, platforms, double canopy, towers, stairs,
stationhouse, furniture, trees, people, buses, a 7000-series train) with the dimensions below. The site (streets, the
new street, the plaza and its paving, the "Roseland" sign, the utility building, the fascia roundel) is still the module's
own.

### Dimensions

| What | Value used | Source |
|---|---|---|
| Top of rail above the ground | 8.45 m, flat (the model stands on flat ground) | FEIS (Aug. 2022) App. F, CT-1017/CT-1018 profile: 8.02-8.96 m across the station, 8.44 m over Michigan Ave (`../rle/dimensions.json`) |
| Girder depth, clearance | 2.29 m from top of rail to soffit, so 6.16 m clear | 2015 DEIS typical section (+-7'-6"), FEIS App. F part 2 p49 |
| Span over Michigan Ave | 85 ft (25.9 m), centred on the street at the track centre line; every station and approach pier at the same spacing | 2015 DEIS p49 |
| Track centres | 3.96 m (13 ft) through the station | FEIS between-station spacing; used because the renderings show side platforms (the drawings' 10.71 m spread is for an island) |
| Station deck | 15.9 m wide (two 4.2 m platforms 1.55 m from track centre); approaches 9.2 m | fits the FEIS's ~16 m deck at stations and 30'-0" (9.2 m) between |
| Stationhouse | 41.5 x 15 x 5 m | length: FEIS CT-1017, 136 ft (160 ft in the 2021 SEA); depth and height assumed |
| Platform height | 1.1 m above top of rail | assumed; no drawing gives it |
| Platforms | 120 m (holds 8 cars), from 67.5 m NW to 52.5 m SE of the centre | assumed length; ends placed from the 2025 aerial (the auxiliary stair lands at the SE end) |
| Canopy | 102 m long, 4.2 m clear over the platforms, one roof over both platforms and tracks | from the renderings (VIS02 for the height) |

The FEIS puts the stationhouse at 163+89 to 165+25 and Michigan Avenue at about 165+35, i.e. ending at the street, and the
auxiliary entrance 38-73 m southeast of it. The renderings put the stationhouse's southeast end about 25 m short of
Michigan Avenue, with the red tower near its northwest end, and the auxiliary stair just east of the street; the model
follows the renderings.

### Platform layout: side platforms under one canopy

- April 2025 aerial: people stand on the near platform right behind the railing at the deck's edge, with a train
  behind them; one blue-grey roof, a single plane with one fascia line, covers both platforms and the train; the far
  tower's top shows above it.
- VIS01 (June 2026): the near railing sits on the deck's edge, with the canopy columns just inside it; "Michigan Ave"
  signs and the far tower's top on the far side; one roof.
- VIS02: from the plaza the roof's underside runs back unbroken from the near fascia over both tracks (no sky between
  two roofs).
- March 2026 board: the near platform's railing and canopy columns on the deck's edge, over the stationhouse.
- So, unlike 103rd (two canopies at different heights), Michigan has side platforms under one double canopy.

### Camera matches (scratchpad `rle/michigan-v2/views.json`, station frame [X, Z, y])

| Rendering | Camera | Target | Vertical FOV |
|---|---|---|---|
| April 2025 aerial | [-2, -140, 36] | [2, 0, 4] | 34 |
| VIS01 | [-6, -60, 18] | [-25, -5, 3] | 40 |
| VIS02 | [-25, -36, 1.7] | [-25, 0, 7.5] | 52 |
| VIS03 | [2, -18, 1.6] | [-24, -8, 4] | 50 |
| March 2026 board | [-2, -24, 1.8] | [-20, -6, 7.5] | 58 |

What moved because of them: the tower and main stair 16 m northwest (the stair's foot is beside the tower and it rises
to the northwest, the reverse of version 1), the stationhouse to the tower's southeast, the canopy 6 m northwest.

Not resolved: VIS02 shows open space under the deck southeast of the tower (version 2 has the stationhouse there, as
VIS01, VIS03 and the board show); the renderings' stairs have intermediate landings (the kit's stair has one flight);
the plaza is deeper in the model than in VIS01; the canopy's red accent lines (VIS02) aren't drawn.

## Version 9 (December 22, 2026): the finish of 103rd and 111th Streets

Nothing new was downloaded: CTA's renderings page has nothing newer than the June 18, 2026 set. Tracks, piers, platforms,
canopy, towers, stairs and stationhouse stand where version 8 had them. Side by sides are in `private/compare-2026-12-22/`
(cameras set by eye).

| What | From |
|---|---|
| See-through red stairs, picket railings, blue-and-white platform edges, flared piers with drainpipes, form joints | the kit's `finish: "fine"`; VIS01, VIS02 |
| Stationhouse: fine brick, recessed glass front, lit lobby, metal coping | VIS03, the March 2026 board |
| Plaza in broad diagonal bands of grey and taupe stone, one brick walk from the corner, brick panels by the curb | VIS01, VIS02 |
| Bus shelters: two folded standing-seam wings on paired posts | VIS01 |
| Red zigzag fence behind the station | VIS01, VIS02 (its place, at the plaza's back edge, is assumed) |
| Plain asphalt on Michigan Avenue | VIS01; the April 2025 aerial's red bus lanes are gone |

- **Moved or enlarged:** the planter by the brick walk, 2.6 m northwest; the plaza's back edge, 3.5 m toward the
  railroad to reach the fence; the paving east of Michigan Avenue, on to the auxiliary stair's foot, which stood off it.
- **Assumed:** the plants, the roof units, the utility building's doors and louvres, the lobby's inside, the windbreaks.
- **Not drawn:** the market tents (VIS02), the second station sign and window on the March 2026 board.
- Limit for this version: 210,000 triangles, 75 materials (the user's), so the check's tier L triangle line fails.

## Version 10 (December 23, 2026): two auxiliary stairs

- CTA's April 2025 aerial and January 2026 plan show two auxiliary stairs east of Michigan Avenue, one per platform. The model had only the near one.
- Both now stand where those show them, with their tops at the canopy's southeast end (about 22 m nearer the street than before), feet away from the street, and an enclosed bottom landing 13.4 m long (it was 5 m). The landing is scaled from the flight, whose 20 m run is assumed.
- The paving east of the street runs 4.5 m past both feet.

## Version 11 (December 31, 2026): one lane each way, and the corner

- Steven: "it should just be 1 lane each direction, total of 2 lanes." The dashed white lane lines on Michigan Avenue are gone, leaving the double yellow line.
- The curbs stay 13.1 m apart, from the March 2026 Nearmap vertical. No parking lane is marked.
- The bus road's corner follows VIS01, after Steven circled the old one: both curbs curve into Michigan Avenue's (6 m radius, by eye), the walk wraps round the corner with a brick panel in it, the brick walk stops at the plaza's edge behind a row of bollards, and both crosswalks stand past the curve. VIS01 shows only part of the north side, so its curve mirrors the south one.
- A walk now runs between the plaza and the bus road's curb, under the shelters, as in VIS01. The plaza ran to the curb before.
- The curbs run on through the crosswalks, let down to 4.5 cm. They stopped short before, and the ground under the model showed through a slot 10 to 16 cm wide.
- The brick walk now runs from the corner to the near elevator tower's foot, where VIS01 ends it, at three benches in front of a planting bed. It stopped by the main stair's foot before, where VIS01 has none. It leads to no door in VIS01 either; the doors are round the corner, facing Michigan Avenue.
  - From VIS01: both ends, the brick, the bed along the tower and the wall beside it, the benches, the bollards across the corner end.
  - Ours: its width (3.5 m).
  - That bed takes the place of two that stood off the tower and the wall, one of them on the walk's new line.
- Nobody stands inside anything: ten people stood in beds, a bench, a bollard or each other, and whoever would is moved to the nearest clear spot.

## Version 12 (December 31, 2026): the station house set back, and the plaza's layout from the plan

Steven, comparing the model with VIS01: "the rendering shows the brick path being diagonal relative to the intersection, and also the station house is set back further from Michigan Avenue than our model is showing. And then their rendering shows a bus shelter canopy."

- **Station house, near tower and main stair:** 21.5 m further northwest along the tracks. The door wall is 30.6 m from Michigan Avenue's centre line at the tracks (it was 15.6 m, from version 7's sketch). Two sources agree: the January 2026 plan, scaled by the 201 m from State Street to Michigan Avenue, gives 31 m, and VIS01's camera, solved from the tower's corners, gives about 31 m.
- **The door wall** runs on to the deck's far edge, 19 m long (it was 11.4 m), with a second, narrower glass front at its far end. The plan gives about 22 m; VIS01 shows the second front.
- **The bus road** turns at X -58 (it was -36), so its curb runs 17 m from the tracks' centre line along the station, not 33 m. The plan and VIS01 agree; the plaza was about twice as deep as theirs. Its junction with Michigan Avenue is where it was.
- **The brick walk** now runs diagonally from the corner to the tower, about 55 degrees off Michigan Avenue.
- **Bus shelters:** one on the corner's walk beside the crosswalk, one on the straight leg, as VIS01 places them.
- **Beds and benches** follow VIS01's places: along Michigan Avenue, along the bus road's walk, at the tower's foot and by the stair. Their sizes are by eye.
- **Piers** west of Michigan Avenue stand 8.2 m further west, where the plan puts the one in front of the doors; one is inside the station house, as in VIS01.
- **Not from the CTA:** the exact setback is good to about 2 m, and the plan is a small, blurry image.
- 176,387 triangles, 54 materials. The film's own copy (`site-michigan.js` in the cab ride's assets) is unchanged.
