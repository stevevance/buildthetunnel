# RPM stations and corridor: dimensions

Metres. Kit x runs north along the line and z east of its axis; x = 0 is each site pack's centre latitude. s is metres due north
of latitude 41.97765 (111,070 m to a degree). Heights are above the street unless NAVD88 is given.
"Measured" means read off a survey, map or aerial. "Scaled" means scaled off a CTA rendering or photo against a door or a person,
good to about 10-15%. "Assumed" means no source gives it.

## Heights

| Dimension | Value | Source | Status |
|---|---|---|---|
| Ground, Lawrence / Argyle / Berwyn / Bryn Mawr | 179.7 / 179.3 / 179.0 / 179.0 NAVD88 | 2022 LiDAR bare earth, site packs | Measured |
| Bare new deck, Bryn Mawr, north of the canopy's south half (s 767-900) | 7.7-8.1 above 179.0 (186.7-187.1 NAVD88) | 2022 LiDAR surface: flat, 7-8 m wide, over tracks 3 and 4 | Measured, during construction |
| The same deck farther north (s 900-1080) | falls from 7.5 to 6.0 | the same | Measured; the kit keeps it level at 8.0 |
| Deck, all four stations (`D.deck`) | 8.0 | Bryn Mawr's figure, carried to the other three | Assumed at Lawrence, Argyle and Berwyn |
| Top of rail above the deck (`D.tor`) | 0.45 | Direct fixation on plinths (May 2025 photo, cab-08) | Assumed |
| Platform above top of rail | 1.05 | rle-kit's CTA value | Assumed |
| Platform surface (`D.surface`) | 9.5 | Sum of the above. OSM's escalators are 17.4-18.9 long in plan, and 30 degrees with 1.2 m flats needs 18.9 for 9.5 | Derived; the escalators agree |
| Girder soffit (`D.soffit`) | 5.0 | Lawrence rendering (ident-05) scales to about 4.5; rounded up to give a 3 m girder | Assumed |
| Girder depth | 3.0 | Deck less soffit; 1/12 of a 36 m span | Assumed |
| Canopy: soffit / eave / ridge above the platform | 3.1 / 3.9 / 4.65 | May 2025 Berwyn and Lawrence platform photos | Scaled |

What the 2022 LiDAR actually shows, against the brief's "only the northbound half existed":

- **Bryn Mawr:** yes. The new northbound structure (tracks 3 and 4) stands from about s 660 to 1080. Readings of 10-11 m on it are
  things standing on the deck (forms or equipment), and 13-19 m around Bryn Mawr Ave are probably cranes or falsework. Don't use either as a canopy or rail height.
- **Lawrence, Argyle, Berwyn:** no new structure at all. The east half is cleared to the ground (0 m), and the west half is the **old
  embankment**, its top 4.4-5.4 m above the street (183.5-185.1 NAVD88). That is the demolished railroad, not the new deck.
- The site packs' ndsm.npy is height above the bare earth, and the bare earth includes the embankment, so it reads 0 on the old tracks.

## The line's cross-section

| Dimension | Value | Source | Status |
|---|---|---|---|
| Track order, west to east | 1, 2, platform, 3, 4 | OSM track_ref | Measured. Tracks 2 and 3, the inner pair, flank the island platform |
| Inner track spacing, Lawrence / Argyle / Berwyn / Bryn Mawr | 8.7 / 9.5 / 9.0 / 9.2 | OSM tracks, at 90 m south, 0 and 90 m north | Measured, about 0.3 |
| Inner track spacing at Ardmore | 6.0 | OSM; it narrows between s 900 and 1000 | Measured; the kit tapers it evenly from s 887 to 1058, up to 0.7 off per track |
| Tracks 1-2 and 3-4 | 3.4-4.3, kit 3.8 | OSM | Measured, averaged |
| Girder deck width (one per two tracks) | 8.6 | 2025 aerial, about 8.7 at Lawrence; Bryn Mawr LiDAR 7-8 | Measured, about 0.6 |
| Girder soffit width | 4.3 | Renderings | Scaled |
| Rows of columns, apart | 12.4-13.3 | Boards 1-10; two rows, one under each girder | Measured |
| Column | 1.75 square, chamfered | Renderings give 1.5-1.8; the boards draw 1.9-2.6 squares | Scaled |
| Column cap | 4.5 across, flaring over 1.9 | Lawrence and Argyle renderings | Scaled |
| Berwyn's round column | radius 1.0 | Rendering and May 2025 photo | Scaled |
| Wall piers on the axis | 1.4 by 5 | Boards 1-6 and 9 draw them about 1.4 by 5 | Measured in plan; their purpose is inferred (they carry the platform or the siding's deck) |
| Parapet | 1.05 high, 0.22 thick | Renderings | Assumed |

## Platforms and canopies (kit x)

| Station | Platform in OSM | Canopy in the 2025 aerial | Kit's platform | Elevator (OSM / its roof in the aerial) |
|---|---|---|---|---|
| Lawrence | -85.6 to 87.5 | -82.4 to 76.3 (158.7 long) | -85.6 to 79 | -6.9 / -11 to -7.5 |
| Argyle | -76 to 74.3 (relation bounds) | -85.3 to 73.3 (158.6) | -86 to 74.3 | 25.0 / 23.8 to 27.5 |
| Berwyn | -33.4 to 125.2 (relation bounds) | -35.1 to 126.0 (161.1) | -36 to 126.5 | 5.3 / 2.0 to 5.3 |
| Bryn Mawr | -28.8 to 151.3 (relation bounds) | -29.3 to beyond the pack's north edge (130) | -30 to 151.3 | 5.4 / 1.4 to 5.0; a second at 153.1 (Hollywood) |

Canopy width 7.8 (aerial 7.4-7.9, measured). Each roof has one small square unit: x 70.5 Lawrence, -80.3 Argyle, -32.7 Berwyn, -22.9 Bryn Mawr
(measured). Its section, from the May 2025 photos: a low gable, translucent for about 1.7 each side of the ridge, a deep grey metal
fascia beside it, and grey soffits that flare up to a thin edge, on single cream columns with Y arms (scaled). Column spacing 7.3 is assumed.
Platform width in the kit is the inner track spacing less 3.1 (5.6-6.4); OSM draws 6.2 at Lawrence, which would foul the trains.
Bryn Mawr's canopy north end (150.3) is assumed from OSM's platform.

## Stationhouses

| Dimension | Value | Source | Status |
|---|---|---|---|
| Terra-cotta panels | 0.76 by 0.27, stacked joints | Lawrence rendering; the May 2025 Bryn Mawr photo agrees within about 10% | Scaled |
| Wings / glass bay / door heads | 3.6 / 4.7 / 2.35 | Renderings | Scaled. Lawrence's own bay is about 5.9 high |
| Granite base | 0.42 | Renderings, photos | Scaled |

**Lawrence's stationhouse is not in OSM.** From board-01 (fitted to the streets, within 2 m): the main block x -20.8 to 12.8, z -8.9 to 8.7; a
narrow stair tail x 12.8 to 26.2, z -0.8 to 1.5. The exit south of Lawrence Ave has no outline in any source, only OSM's stairs at x -48 to -61.

## Everything OSM has, per station

### Lawrence

| Element | OSM id | lon,lat | kit x,z |
|---|---|---|---|
| entrance | n13524829246 | -87.658454,41.969157 | -21.4,0.3 |
| elevator | n13799904006 | -87.658463,41.969288 | -6.9,-0.2 |
| platform outline | w191630661 | -87.658483,41.968580 -87.658469,41.968580 -87.658420,41.968580 -87.658409,41.968581 -87.658443,41.970138 -87.658455,41.970138 -87.658504,41.970137 -87.658518,41.970138 -87.658483,41.968580 | -85.5,-3.2 -85.5,-2.0 -85.5,2.0 -85.5,3.0 87.5,3.1 87.5,2.0 87.5,-2.0 87.6,-3.2 -85.5,-3.2 |
| stairs level 0.5;0, down | w1509647138 | -87.658494,41.968860 -87.658479,41.968819 | -54.4,-3.6 -59.0,-2.4 |
| stairs level 0.5;0, down | w1509647139 | -87.658408,41.968859 -87.658421,41.968819 | -54.6,3.5 -59.0,2.4 |
| stairs level 0.5;1, down | w1509647143 | -87.658448,41.968799 -87.658453,41.968916 | -61.2,0.1 -48.2,-0.1 |
| stairs level 0;1, up | w1509647144 | -87.658486,41.969316 -87.658487,41.969380 | -3.8,-2.0 3.4,-2.0 |

### Argyle

| Element | OSM id | lon,lat | kit x,z |
|---|---|---|---|
| entrance | n13015671943 | -87.658554,41.973363 | -4.1,0.1 |
| elevator | n13027114661 | -87.658561,41.973625 | 25.0,0.1 |
| Argyle CTA Station | w1334571188 | -87.658688,41.973379 -87.658689,41.973422 -87.658669,41.973423 -87.658670,41.973461 -87.658644,41.973560 -87.658623,41.973644 -87.658589,41.973707 -87.658590,41.973764 -87.658479,41.973767 -87.658469,41.973383 -87.658492,41.973382 -87.658492,41.973363 -87.658554,41.973363 -87.658618,41.973362 -87.658619,41.973380 -87.658688,41.973379 | -2.1,-11.0 2.7,-11.0 2.8,-9.3 7.0,-9.3 18.0,-6.9 27.2,-5.0 34.2,-2.0 40.5,-2.0 40.6,7.2 -2.1,7.1 -2.1,5.3 -4.2,5.2 -4.1,0.1 -4.2,-5.2 -2.1,-5.3 -2.1,-11.0 |
| Argyle CTA Auxiliary Exit | w1334571189 | -87.658635,41.973178 -87.658593,41.973179 -87.658508,41.973180 -87.658470,41.973180 -87.658469,41.973098 -87.658518,41.972972 -87.658517,41.972918 -87.658568,41.972918 -87.658570,41.972971 -87.658615,41.973097 -87.658618,41.973147 -87.658635,41.973147 -87.658635,41.973165 -87.658635,41.973178 | -24.5,-7.0 -24.5,-3.6 -24.5,3.5 -24.5,6.6 -33.6,6.5 -47.6,2.1 -53.6,2.1 -53.6,-2.1 -47.7,-2.1 -33.6,-5.6 -28.0,-5.7 -28.0,-7.1 -25.9,-7.1 -24.5,-7.0 |
| stairs level 0, up | w1417601050 | -87.658590,41.973620 -87.658591,41.973652 | 24.5,-2.3 28.0,-2.3 |
| stairs level 0;1, up | w1417601052 | -87.658565,41.973739 -87.658568,41.973881 | 37.7,0.0 53.4,0.1 |
| escalator level 0;1, up | w1417601054 | -87.658558,41.973552 -87.658553,41.973382 | 16.9,0.2 -2.0,0.2 |
| stairs level 0.5;0, up | w1417601056 | -87.658591,41.973085 -87.658576,41.973044 | -34.9,-3.6 -39.5,-2.5 |
| stairs level 0.5;0, up | w1417601058 | -87.658505,41.973085 -87.658517,41.973045 | -35.1,3.5 -39.5,2.4 |
| stairs level 1;0.5, up | w1417601062 | -87.658541,41.972969 -87.658538,41.972813 | -47.9,0.2 -65.2,0.2 |
| stairs level 0;1, up | w1417601064 | -87.658545,41.973046 -87.658548,41.973180 | -39.3,0.1 -24.4,0.1 |
| Argyle Tower | w1452485331 | -87.658585,41.974100 -87.658584,41.974083 -87.658562,41.974083 -87.658563,41.974101 -87.658585,41.974100 | 77.8,-0.8 75.9,-0.8 75.9,1.0 77.8,1.0 77.8,-0.8 |

### Berwyn

| Element | OSM id | lon,lat | kit x,z |
|---|---|---|---|
| elevator | n13455398361 | -87.658676,41.977848 | 5.3,-0.2 |
| entrance | n13455398366 | -87.658712,41.978047 | 27.5,-2.7 |
| Berwyn CTA Station | w1393145072 | -87.658814,41.978034 -87.658809,41.977822 -87.658749,41.977823 -87.658701,41.977777 -87.658698,41.977692 -87.658681,41.977693 -87.658657,41.977693 -87.658655,41.977610 -87.658594,41.977609 -87.658597,41.978063 -87.658618,41.978063 -87.658619,41.978082 -87.658632,41.978082 -87.658665,41.978068 -87.658665,41.978056 -87.658712,41.978047 -87.658814,41.978034 | 26.2,-11.2 2.7,-11.2 2.7,-6.2 -2.5,-2.4 -11.9,-2.4 -11.9,-0.9 -11.9,1.0 -21.1,1.0 -21.4,6.1 29.1,6.9 29.1,5.1 31.3,5.0 31.3,4.0 29.8,1.2 28.4,1.2 27.5,-2.7 26.2,-11.2 |
| Berwyn Tower | w1452485330 | -87.658675,41.977455 -87.658675,41.977438 -87.658653,41.977438 -87.658654,41.977455 -87.658675,41.977455 | -38.3,-1.0 -40.2,-1.1 -40.2,0.7 -38.3,0.8 -38.3,-1.0 |
| Berwyn CTA Auxiliary Exit | w1466969815 | -87.658607,41.978271 -87.658748,41.978272 -87.658810,41.978271 -87.658810,41.978298 -87.658810,41.978328 -87.658717,41.978431 -87.658722,41.978468 -87.658691,41.978468 -87.658664,41.978468 -87.658659,41.978325 -87.658607,41.978325 -87.658607,41.978271 | 52.1,6.5 52.5,-5.1 52.6,-10.3 55.6,-10.2 58.9,-10.2 70.1,-2.3 74.2,-2.6 74.2,-0.0 74.1,2.2 58.3,2.3 58.2,6.6 52.1,6.5 |
| stairs, down | w1466969816 | -87.658750,41.978355 -87.658750,41.978329 | 61.8,-5.1 58.8,-5.2 |
| stairs, up | w1466969817 | -87.658689,41.978352 -87.658686,41.978243 | 61.3,-0.1 49.2,-0.1 |
| stairs, up | w1466969824 | -87.658706,41.977848 -87.658706,41.977822 | 5.4,-2.7 2.5,-2.7 |
| stairs level 0;1, up | w1466969825 | -87.658673,41.977775 -87.658667,41.977610 | -2.7,-0.1 -21.1,0.0 |
| escalator level 0;1, up | w1466969830 | -87.658678,41.977940 -87.658683,41.978096 | 15.5,-0.1 32.9,-0.2 |
| stairs, up | w1466969833 | -87.658691,41.978468 -87.658696,41.978615 | 74.2,-0.0 90.5,-0.1 |

### Bryn Mawr

| Element | OSM id | lon,lat | kit x,z |
|---|---|---|---|
| entrance | n13454429086 | -87.658839,41.983737 | -7.0,-0.1 |
| entrance | n13454429091 | -87.658860,41.983550 | -27.7,-2.3 |
| entrance | n13454435101 | -87.658888,41.985355 | 172.8,-0.2 |
| elevator | n13454435115 | -87.658879,41.985178 | 153.1,0.1 |
| elevator | n13454435145 | -87.658841,41.983849 | 5.4,0.0 |
| entrance | n13454435150 | -87.658806,41.983550 | -27.8,2.2 |
| Bryn Mawr CTA Station | w1466905805 | -87.658889,41.983776 -87.658888,41.983737 -87.658839,41.983737 -87.658793,41.983738 -87.658794,41.983778 -87.658762,41.983779 -87.658768,41.984064 -87.658824,41.984063 -87.658827,41.984151 -87.658842,41.984151 -87.658861,41.984151 -87.658875,41.984151 -87.658872,41.984063 -87.658980,41.984063 -87.658972,41.983775 -87.658889,41.983776 | -2.6,-4.1 -6.9,-4.1 -7.0,-0.1 -7.0,3.7 -2.5,3.7 -2.5,6.4 29.2,6.6 29.2,2.0 39.0,2.0 39.0,0.7 39.0,-0.9 39.0,-2.0 29.3,-2.0 29.4,-11.0 -2.5,-11.0 -2.6,-4.1 |
| Bryn Mawr CTA Auxiliary Entance | w1466905806 | -87.658913,41.983550 -87.658873,41.983550 -87.658860,41.983550 -87.658806,41.983550 -87.658789,41.983550 -87.658753,41.983550 -87.658749,41.983412 -87.658811,41.983386 -87.658845,41.983387 -87.658912,41.983410 -87.658913,41.983550 | -27.7,-6.6 -27.7,-3.3 -27.7,-2.3 -27.8,2.2 -27.8,3.6 -27.9,6.6 -43.3,6.6 -46.0,1.4 -45.8,-1.4 -43.2,-6.9 -27.7,-6.6 |
| Bryn Mawr CTA Hollywood Entance | w1466905811 | -87.658930,41.985355 -87.658929,41.985323 -87.659028,41.985322 -87.659023,41.985159 -87.659005,41.985160 -87.658959,41.985160 -87.658923,41.985123 -87.658903,41.985100 -87.658902,41.985077 -87.658877,41.985078 -87.658851,41.985078 -87.658852,41.985122 -87.658894,41.985161 -87.658879,41.985162 -87.658864,41.985162 -87.658853,41.985162 -87.658842,41.985162 -87.658804,41.985163 -87.658808,41.985326 -87.658835,41.985325 -87.658836,41.985356 -87.658888,41.985355 -87.658930,41.985355 | 172.8,-3.7 169.3,-3.7 169.3,-11.9 151.3,-11.9 151.3,-10.3 151.3,-6.5 147.0,-3.6 144.5,-2.0 141.9,-2.0 142.0,0.0 141.9,2.2 146.8,2.2 151.3,-1.2 151.3,0.1 151.3,1.4 151.3,2.2 151.3,3.2 151.3,6.3 169.4,6.4 169.3,4.1 172.8,4.1 172.8,-0.2 172.8,-3.7 |
| stairs, up | w1466905814 | -87.658877,41.985078 -87.658873,41.984935 | 142.0,0.0 126.1,0.1 |
| stairs level 0;1, up | w1466905819 | -87.658852,41.984117 -87.658853,41.984236 | 35.2,-0.2 48.5,0.0 |
| escalator, up | w1466905821 | -87.658843,41.983949 -87.658847,41.984109 | 16.6,0.1 34.3,0.1 |
| stairs, up | w1466905825 | -87.658830,41.983424 -87.658834,41.983541 | -41.8,-0.1 -28.8,-0.1 |
| stairs, up | w1466905827 | -87.658804,41.983474 -87.658802,41.983433 | -36.2,2.2 -40.8,2.3 |
| stairs | w1466905832 | -87.658891,41.984000 -87.658851,41.984060 | 22.3,-3.8 28.8,-0.2 |
| stairs level 0, up | w1466905833 | -87.658921,41.985195 -87.658920,41.985159 | 155.1,-3.3 151.0,-3.3 |
| stairs, up | w1466974425 | -87.658857,41.983472 -87.658856,41.983433 | -36.3,-2.2 -40.7,-2.2 |

## The corridor, Lawrence Ave to Ardmore Ave

The kit exports all of this: `RPM_NODES`, `RPM_SECTIONS`, `RPM_STREETS`, `RPM_PIERS`, `RPM_CENTRE_DECK`, `lineAt(s)`, `sectionFrame(id, origin)`.
The streets come from OSM. Argyle St jogs at the line, so its s is midway between its two stationhouses.

| Section | s from | s to | Length | Model |
|---|---|---|---|---|
| lawrence | -1014.5 | -799.3 | 215 | rpm-lawrence |
| gap-1 | -799.3 | -584.1 | 215 | rpm-under-l |
| argyle | -584.1 | -368.2 | 216 | rpm-argyle |
| gap-2 | -368.2 | -52 | 316 | rpm-under-l |
| berwyn | -52 | 180.8 | 233 | rpm-berwyn |
| gap-3 | 180.8 | 607.8 | 427 | rpm-under-l |
| bryn-mawr | 607.8 | 887.4 | 280 | rpm-bryn-mawr |
| gap-4 | 887.4 | 1058.2 | 171 | rpm-under-l |

Every limit is at a pier, and a pier on a seam belongs to the station.

### How each block's piers were read

Each board's plan was cropped at the street centre lines (assumed from the half crosswalks), then fitted with a straight line to the two
streets and, where there is one, to OSM's stationhouse walls. Residuals are the fit's error at each of those points.

| Block | Board | m per pixel (1500 px wide) | Residuals, m | Sure |
|---|---|---|---|---|
| Lawrence-Ainslie | board-01.jpg | 0.1887 | -1.1, -0.1, 1.1 | good |
| Ainslie-Argyle | board-02.jpg | 0.1322 | 0.2, 1.4, -0.9, -0.7 | good |
| Argyle-Winona | board-03.jpg | 0.1504 | -0.4, -1.3, 1.7 | good |
| Winona-Foster | board-04.jpg | 0.0837 | 0, 0 | fair |
| Foster-Berwyn | board-05.jpg | 0.1389 | 0.6, 2, -0.7, -1.9 | good |
| Berwyn-Balmoral | board-06.jpg | 0.1377 | -0.5, 0, 0.5 | good |
| Balmoral-Catalpa | board-07.jpg | 0.1379 | 0, 0 | fair |
| Catalpa-Bryn Mawr | board-08.jpg | 0.1375 | 0, -0.8, 1, -0.1 | good |
| Bryn Mawr-Hollywood | board-09.jpg | 0.1397 | -1.2, 2.6, 2.3, -0.2, -0.1, -3.4 | good |
| Hollywood-Ardmore | board-10.jpg | 0.1372 | 0, 0 | fair |

Good: within about 3.5 m. Fair: fitted to the streets alone, so nothing independent checks it; allow 5 m. The spans come out at 30, 33 and 36 m
almost throughout, and 38-43 across some streets; no pier is within 9.9 m of a street's centre line. Three piers are weaker than their block:
s -1014.5 and -979 (south of Lawrence Ave, on no board: assumed at the usual span), and the wall at s -16.5 (partly hidden on board-05).
The middle siding's deck runs from Argyle's platform to Berwyn's (OSM siding 1329574444 and the aerial); its crossovers aren't modeled.

| s | Type | Block | Sure | lon | lat | Drawn by |
|---|---|---|---|---|---|---|
| -1014.5 | pair | south of Lawrence | assumed | -87.658443 | 41.968516 | lawrence |
| -979 | pair | south of Lawrence | assumed | -87.658450 | 41.968836 | lawrence |
| -942.5 | pair | Lawrence-Ainslie | good | -87.658458 | 41.969164 | lawrence |
| -906.4 | pair | Lawrence-Ainslie | good | -87.658465 | 41.969489 | lawrence |
| -882.1 | wall | Lawrence-Ainslie | good | -87.658470 | 41.969708 | lawrence |
| -870.8 | pair | Lawrence-Ainslie | good | -87.658472 | 41.969810 | lawrence |
| -865.7 | wall | Lawrence-Ainslie | good | -87.658473 | 41.969856 | lawrence |
| -848.3 | wall | Lawrence-Ainslie | good | -87.658477 | 41.970012 | lawrence |
| -834.9 | pair | Lawrence-Ainslie | good | -87.658480 | 41.970133 | lawrence |
| -799.3 | pair | Lawrence-Ainslie | good | -87.658487 | 41.970454 | lawrence |
| -763.4 | pair | Lawrence-Ainslie | good | -87.658494 | 41.970777 | gap-1 |
| -730.8 | pair | Lawrence-Ainslie | good | -87.658500 | 41.971070 | gap-1 |
| -697.8 | pair | Lawrence-Ainslie | good | -87.658506 | 41.971367 | gap-1 |
| -656 | pair | Ainslie-Argyle | good | -87.658514 | 41.971744 | gap-1 |
| -619.9 | pair | Ainslie-Argyle | good | -87.658521 | 41.972069 | gap-1 |
| -584.1 | pair | Ainslie-Argyle | good | -87.658528 | 41.972391 | argyle |
| -552.9 | wall | Ainslie-Argyle | good | -87.658536 | 41.972672 | argyle |
| -548.2 | pair | Ainslie-Argyle | good | -87.658537 | 41.972714 | argyle |
| -538.6 | wall | Ainslie-Argyle | good | -87.658539 | 41.972801 | argyle |
| -512.5 | pair | Ainslie-Argyle | good | -87.658546 | 41.973036 | argyle |
| -476.1 | pair | Argyle-Winona | good | -87.658555 | 41.973364 | argyle |
| -440.7 | pair | Argyle-Winona | good | -87.658564 | 41.973682 | argyle |
| -418 | wall | Argyle-Winona | good | -87.658569 | 41.973887 | argyle |
| -404.3 | pair | Argyle-Winona | good | -87.658573 | 41.974010 | argyle |
| -404.3 | wall | Argyle-Winona | good | -87.658573 | 41.974010 | argyle |
| -368.2 | pair | Argyle-Winona | good | -87.658582 | 41.974335 | argyle |
| -368.2 | wall | Argyle-Winona | good | -87.658582 | 41.974335 | argyle |
| -331.8 | pair | Argyle-Winona | good | -87.658590 | 41.974663 | gap-2 |
| -331.8 | wall | Argyle-Winona | good | -87.658590 | 41.974663 | gap-2 |
| -295.7 | pair | Argyle-Winona | good | -87.658599 | 41.974988 | gap-2 |
| -295.7 | wall | Argyle-Winona | good | -87.658599 | 41.974988 | gap-2 |
| -253.2 | pair | Winona-Foster | fair | -87.658609 | 41.975370 | gap-2 |
| -253.2 | wall | Winona-Foster | fair | -87.658609 | 41.975370 | gap-2 |
| -220.8 | pair | Winona-Foster | fair | -87.658616 | 41.975662 | gap-2 |
| -220.8 | wall | Winona-Foster | fair | -87.658616 | 41.975662 | gap-2 |
| -191.1 | pair | Winona-Foster | fair | -87.658623 | 41.975929 | gap-2 |
| -191.1 | wall | Winona-Foster | fair | -87.658623 | 41.975929 | gap-2 |
| -161.3 | pair | Winona-Foster | fair | -87.658630 | 41.976198 | gap-2 |
| -161.3 | wall | Winona-Foster | fair | -87.658630 | 41.976198 | gap-2 |
| -123.1 | pair | Foster-Berwyn | good | -87.658639 | 41.976542 | gap-2 |
| -123.1 | wall | Foster-Berwyn | good | -87.658639 | 41.976542 | gap-2 |
| -87.7 | pair | Foster-Berwyn | good | -87.658647 | 41.976860 | gap-2 |
| -87.7 | wall | Foster-Berwyn | good | -87.658647 | 41.976860 | gap-2 |
| -52 | pair | Foster-Berwyn | good | -87.658655 | 41.977182 | berwyn |
| -52 | wall | Foster-Berwyn | good | -87.658655 | 41.977182 | berwyn |
| -16.5 | pair | Foster-Berwyn | good | -87.658664 | 41.977501 | berwyn |
| -16.5 | wall | Foster-Berwyn | good | -87.658664 | 41.977501 | berwyn |
| -4.5 | wall | Foster-Berwyn | good | -87.658667 | 41.977609 | berwyn |
| 13.5 | pair | Foster-Berwyn | good | -87.658672 | 41.977772 | berwyn |
| 46.6 | pair | Foster-Berwyn | good | -87.658680 | 41.978070 | berwyn |
| 84.8 | pair | Berwyn-Balmoral | good | -87.658689 | 41.978413 | berwyn |
| 108.7 | wall | Berwyn-Balmoral | good | -87.658695 | 41.978629 | berwyn |
| 114.8 | pair | Berwyn-Balmoral | good | -87.658697 | 41.978684 | berwyn |
| 123.7 | wall | Berwyn-Balmoral | good | -87.658699 | 41.978764 | berwyn |
| 141.8 | wall | Berwyn-Balmoral | good | -87.658704 | 41.978927 | berwyn |
| 150.7 | pair | Berwyn-Balmoral | good | -87.658706 | 41.979007 | berwyn |
| 180.8 | pair | Berwyn-Balmoral | good | -87.658713 | 41.979278 | berwyn |
| 213.8 | pair | Berwyn-Balmoral | good | -87.658722 | 41.979575 | gap-3 |
| 243.8 | pair | Berwyn-Balmoral | good | -87.658729 | 41.979845 | gap-3 |
| 280 | pair | Balmoral-Catalpa | fair | -87.658738 | 41.980171 | gap-3 |
| 316.3 | pair | Balmoral-Catalpa | fair | -87.658747 | 41.980498 | gap-3 |
| 346.3 | pair | Balmoral-Catalpa | fair | -87.658755 | 41.980768 | gap-3 |
| 379.5 | pair | Balmoral-Catalpa | fair | -87.658763 | 41.981067 | gap-3 |
| 415.6 | pair | Balmoral-Catalpa | fair | -87.658772 | 41.981392 | gap-3 |
| 445.8 | pair | Balmoral-Catalpa | fair | -87.658780 | 41.981664 | gap-3 |
| 480.9 | pair | Catalpa-Bryn Mawr | good | -87.658789 | 41.981980 | gap-3 |
| 514 | pair | Catalpa-Bryn Mawr | good | -87.658797 | 41.982278 | gap-3 |
| 544.3 | pair | Catalpa-Bryn Mawr | good | -87.658804 | 41.982551 | gap-3 |
| 577.6 | pair | Catalpa-Bryn Mawr | good | -87.658813 | 41.982850 | gap-3 |
| 607.8 | pair | Catalpa-Bryn Mawr | good | -87.658820 | 41.983122 | bryn-mawr |
| 641.1 | pair | Catalpa-Bryn Mawr | good | -87.658829 | 41.983422 | bryn-mawr |
| 679 | pair | Bryn Mawr-Hollywood | good | -87.658839 | 41.983763 | bryn-mawr |
| 715.3 | pair | Bryn Mawr-Hollywood | good | -87.658849 | 41.984090 | bryn-mawr |
| 734 | wall | Bryn Mawr-Hollywood | good | -87.658854 | 41.984258 | bryn-mawr |
| 749.5 | wall | Bryn Mawr-Hollywood | good | -87.658858 | 41.984398 | bryn-mawr |
| 751.6 | pair | Bryn Mawr-Hollywood | good | -87.658858 | 41.984417 | bryn-mawr |
| 767.6 | wall | Bryn Mawr-Hollywood | good | -87.658862 | 41.984561 | bryn-mawr |
| 782.9 | wall | Bryn Mawr-Hollywood | good | -87.658867 | 41.984699 | bryn-mawr |
| 785.2 | pair | Bryn Mawr-Hollywood | good | -87.658867 | 41.984719 | bryn-mawr |
| 801.4 | wall | Bryn Mawr-Hollywood | good | -87.658871 | 41.984865 | bryn-mawr |
| 818.8 | pair | Bryn Mawr-Hollywood | good | -87.658876 | 41.985022 | bryn-mawr |
| 855.4 | pair | Bryn Mawr-Hollywood | good | -87.658886 | 41.985351 | bryn-mawr |
| 887.4 | pair | Hollywood-Ardmore | fair | -87.658894 | 41.985640 | bryn-mawr |
| 923.2 | pair | Hollywood-Ardmore | fair | -87.658909 | 41.985962 | gap-4 |
| 956.4 | pair | Hollywood-Ardmore | fair | -87.658922 | 41.986261 | gap-4 |
| 992.4 | pair | Hollywood-Ardmore | fair | -87.658937 | 41.986585 | gap-4 |
| 1028.3 | pair | Hollywood-Ardmore | fair | -87.658951 | 41.986908 | gap-4 |
| 1058.2 | bent | Hollywood-Ardmore | fair | -87.658963 | 41.987177 | gap-4 |
