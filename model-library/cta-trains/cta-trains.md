# CTA trains

CTA 'L' trains, 3200-, 5000- and 7000-series, for any of the eight lines. The 3200-series is the Brown Line's, built from open photos. The 5000-series starts from the user's own Green Line train
(`filmTrain()` in Chicago Cityscape's Kennedy Cap bike ride video) and the 7000-series from the user's own model for the 111th Street
360 view. Neither original was changed.

## Use

```js
import { buildCta3200Train, buildCta5000Train, buildCta7000Train, placeCtaTrain, CTA_LINES } from "../model-library/cta-trains/cta-trains.js";
const train = buildCta5000Train({ THREE, line: "Purple", number: 5405, dest: "Loop", run: "515", detail: "near" });
const brown = buildCta3200Train({ THREE, line: "Brown", number: 3433, dest: "Kimball", run: "414", detail: "near" });
```

- `line` is a key of `CTA_LINES`. Leave out `cars`, `dest` or `run` to get the line's usual ones. `cars` must be even.
- Metres, y up, y = 0 at the top of rail, centred on x = 0, facing +x. `userData.length` is 14.63 m a car.
- `userData.cars` lists the car groups, front first. Each has `userData.offset`, its centre's place along the train.
- `detail: "far"` is for trains in the distance; `"near"` for any train the camera passes.
- `buildCtaTrains` is only the sheet of five pairs that the check draws.

## On a curved track

`placeCtaTrain(train, at, s)` does it. Give it a function that returns the top of rail, `{ x, y, z }`, at a distance in metres along the
track, and where the train's middle is. Call it every frame:

```js
scene.add(train);                                              // leave the train's own position and rotation at zero
placeCtaTrain(train, (s) => track.pointAt(s), speed * t);      // the front points toward larger s
```

- Each car sits on its two trucks, 10.2 m apart, so its middle cuts inside the curve as a real car's does. It also pitches on a grade.
- To run the other way, pass `(s) => track.pointAt(total - s)`.
- To place cars yourself, use each car's `userData.offset` and set that car's position and rotation.
- The track function must reach `userData.length / 2` past the train's middle both ways. There is no tilt for banked track.

## Lines

| Line | Usual cars | Longest | 5000-series | 7000-series |
|---|---|---|---|---|
| Red | 8 | 8 | Yes (Commons photo) | No source found |
| Blue | 8 | 8 | Rush hours only, by Wikipedia; no CTA or Commons source | Yes (CTA: 124 of its 136 cars in service were on the Blue Line, September 2024) |
| Brown | 8 (4 off-peak) | 8 | No: use `buildCta3200Train` (Steven, 2026-12-29; Commons photos of 2009, 2024 and 2026) | No: 3200-series |
| Green | 6 | 8 | Yes (Commons photo) | One test train photographed January 2022 (Commons) |
| Orange | 8 | 8 | No source found | No source found |
| Pink | 4 | 8 | Yes (Commons photo, cited in the bike ride's README; not viewed again) | No source found |
| Purple | 6 | 6 | Yes (Commons photo) | No source found |
| Yellow | 2 | 4 | By Wikipedia; no CTA or Commons source | No source found |

- **Car counts are assumed.** They are from Wikipedia's page on each line. The CTA pages searched don't give them. For Purple, Wikipedia
  says 6 is also the longest, so the default is 6; `cars: 8` still builds.
- The Brown Line runs 3200-series cars: `buildCta3200Train`. Commons photos of 2006 and 2007 show them on the Orange Line too; whether they
  still run there wasn't checked. A Brown Line train from the 5000 or 7000 builders is a guess about the future.
- CTA tested the 7000-series on all eight lines in 2021-22.

## Notes

**Size.** Published: 48 ft a car (eight are 384 ft), 9 ft 4 in wide, 12 ft tall. The rest is by eye from photos.

**Fixed from the 5000-series original**

- The tail now shows red lamps. Before, both ends had white headlights.
- The marker lamps' order now runs clear, green, amber, red from the sign outward.
- The roof's arch is fuller, and the door window, chains, lamps and ribs match the photos' sizes.
- Cars no longer touch: each body is 14.33 m, with 0.30 m to the next.

- 2026-12-29: grime, rust and a duller steel door on the cab end, after the photo of no. 5096; brackets now hold the third-rail shoes
  (both series), which looked as if they floated.

**Fixed from the 7000-series original**

- Every car has a cab, and cars run in pairs. Before, only the train's two ends had cabs.
- The sides curve in at the top and bottom instead of standing flat.
- The marker lamps sit inside the black surrounds, the lamp pods have their lit ring, and the coupler cover is yellow-green.
- The roof is pale metal with low hoods, without the two air-conditioning boxes.

**The 3200-series** (2027-01-01)

- Not a repaint: its own side picture, cab end, lamps, speakers, steps and under-floor boxes, and a body that narrows over its last metre.
- From the cab back: the cab's narrow window in two halves, a window, a grille, door lamps, a pair of sliding doors, a speaker, three windows
  (the middle one holds the sign), a grille, a speaker, doors, lamps, a grille, a window, and a tall fixed pane at the blind end.
- The passenger windows flip open at the top, except the one with the sign. Eleven bold ribs run under the windows only.
- The cab end is plain gray fiberglass with black window gaskets. No photo shows a dark mask across it.
- The kit gained three style options: `taper`, `extras` and `sideNumber2`. The 5000 and 7000 don't use them, and their triangle counts and
  pictures (and `metra-up-train`'s pictures) are the same as before, pixel for pixel, in the eleven views compared.
- **Keep to numbers under 3441.** Photos of 3452 and 3455 show walkways along the roof, which aren't modeled; 3433, 3263 and 3230 have none.
  The cutoff at 3441 is from general knowledge, not a source opened here.
- Assumed: how much the body narrows (9 cm a side), the sign's brown, the blind end's pale edge, the positions under the floor, the roof hoods.

**Weight**

| | Near | Far |
|---|---|---|
| Triangles, a two-car 5000-series | 5,032 | 888 |
| Triangles, a two-car 7000-series | 5,192 | 960 |
| Triangles, a two-car 3200-series | 6,472 | 1,208 |
| Widest picture | 2048 px | 1024 px |

- A train has 8 materials. All cars share shapes and pictures; only the car numbers differ. Trains of the same series also share.
- The near pictures go over MODELING.md's 1024 px because films pass close to the train.
- The GLBs exported here (Green Line, 6 cars; Blue Line, 8 cars) are 1.3 and 1.1 MB, pictures as PNG. The gallery's, from 2026-12-26, are 0.6 MB each, pictures as JPEG.
- `cta-3200-train.glb` (Brown Line, 8 cars) is 1.5 MB. To remake it, run the check with `--builder buildCta3200Train --opts '{"cars":8,"dest":"Kimball"}' --glb`
  and rename the `cta-trains.glb` and `.json` it writes.
- A train isn't a place, so there is no `_CENTRE`, `Site` or ground elevation.

**Assumed**

- The gap between cars, truck spacing, wheels and everything under the floor.
- Sign colors for Blue, Brown, Orange, Pink and Yellow as lit; the line colors themselves are CTA's.
- Sign wording other than "Loop", "95th" and "Ashland/63". Yellow's dark lettering.
- Which marker lamps are lit at the front: seen as clear on the Purple Line Express. Green on the others is a guess.
- The interiors aren't modeled; windows are pictures. The 7000-series between-car barriers and small decals are left out.
- Car numbers and most run numbers are examples, not a real train's.

## Sources

Made: 2026-12-26. Last changed: 2027-01-01.

| File in refs/ | Commons title | URL | Author | License | Date | Used for |
|---|---|---|---|---|---|---|
| 5000-green-washington-wabash.jpg | CTA Green Line 5000-Series Arriving at Washington-Wabash (July 2026 View 1).jpg | https://commons.wikimedia.org/wiki/File:CTA_Green_Line_5000-Series_Arriving_at_Washington-Wabash_(July_2026_View_1).jpg | RailTypes | CC BY-SA 4.0 | 2026-07-28 12:53:55 | The 5000-series cab end, sign, markers, chains |
| 5000-purple-express-loop.jpg | Argyle and Bryn Mawr.jpg | https://commons.wikimedia.org/wiki/File:Argyle_and_Bryn_Mawr.jpg | Jonathan Lee from Chicago, IL, USA | CC BY 2.0 | 2014-11-17 16:29 | Purple sign, lit clear markers, sides |
| 5000-red-grand-tail.jpg | CTA Red Line 5000-Series Departing Grand (July 2026).jpg | https://commons.wikimedia.org/wiki/File:CTA_Red_Line_5000-Series_Departing_Grand_(July_2026).jpg | RailTypes | CC BY 4.0 | 2026-07-28 09:50:59 | Red sign, tail lamps |
| 7000-blue-ohare-tail.jpg | CTA 7000-Series at O'Hare (July 2026).jpg | https://commons.wikimedia.org/wiki/File:CTA_7000-Series_at_O%27Hare_(July_2026).jpg | RailTypes | CC BY 4.0 | 2026-07-26 12:04:51 | The 7000-series cab end |
| 7000-side-ohare.jpg | Chicago Transit Authority 7000-Series at O'Hare.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Transit_Authority_7000-Series_at_O%27Hare.jpg | AAPRM | CC BY-SA 4.0 | 2024-07-21 | The 7000-series side |
| 3200-brown-3433.jpg | Chicago subway 3200 series (n°3433).jpg | https://commons.wikimedia.org/wiki/File:Chicago_subway_3200_series_(n%C2%B03433).jpg | Kyah117 | CC BY 4.0 | 2024-07-06 | The 3200-series cab end, colors, side windows, roof (cropped from 180-n-wabash/refs/cta-3200-series.jpg) |
| 3200-brown-washington-wabash.jpg | CTA 2600, 3200-Series at Washington-Wabash (July 2026).jpg | https://commons.wikimedia.org/wiki/File:CTA_2600,_3200-Series_at_Washington-Wabash_(July_2026).jpg | RailTypes | CC BY-SA 4.0 | 2026-07-28 12:51:37 | Measuring the cab end: windows, lamps, latches, chains, number |
| 3200-orange-side.jpg | CTA Orange Line Train Chicago (19386339015).jpg | https://commons.wikimedia.org/wiki/File:CTA_Orange_Line_Train_Chicago_(19386339015).jpg | Tony Webster | CC BY 2.0 | 2006-11-18 07:44 | The side: ribs, flip windows, doors, grilles, speakers, number, sign, steps |
| 3200-brown-kimball.jpg | CTA MM Kimball brown.jpg | https://commons.wikimedia.org/wiki/File:CTA_MM_Kimball_brown.jpg | Daniel Schwen | CC BY-SA 4.0 | 2009-04-18 | The order of windows and doors, the blind end's tall pane, roof walkways |
| 3200-orange-tail.jpg | CTA orange line midway.jpg | https://commons.wikimedia.org/wiki/File:CTA_orange_line_midway.jpg | Daniel Schwen | CC BY-SA 4.0 | 2007-11-10 | Tail lamps, ribs, narrowing ends |
| 3200-brown-ravenswood.jpg | CTA Brown Line Train in Ravenswood.jpg | https://commons.wikimedia.org/wiki/File:CTA_Brown_Line_Train_in_Ravenswood.jpg | vxla | CC BY 2.0 | 2010-10-02 17:25 | Lit head lamps, roundel, under the floor |
| 3200-sedgwick-side.jpg | 20130305 10 CTA North Side L @ Sedgwick (8579272568).jpg | https://commons.wikimedia.org/wiki/File:20130305_10_CTA_North_Side_L_@_Sedgwick_(8579272568).jpg | David Wilson | CC BY 2.0 | 2013-03-05 | Speakers, door lamps and car ends up close |

Open sources only: yes. Every photo is openly licensed, and the 5000- and 7000-series started from the user's own models and video.

The photos were made smaller, to 1600 px or less. Seen but not saved here:

- 20220113 03a CTA Green Line L near Congress St.jpg, David Wilson, CC BY 2.0: https://commons.wikimedia.org/wiki/File:20220113_03a_CTA_Green_Line_L_near_Congress_St.jpg
- CTA Blue Line train at Addison station - August 2025.jpg, AlphaBeta135, CC BY 4.0: https://commons.wikimedia.org/wiki/File:CTA_Blue_Line_train_at_Addison_station_-_August_2025.jpg
- CTA Green Line 5000-Series Entering Harlem-Lake (July 2026 View 1).jpg, RailTypes, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:CTA_Green_Line_5000-Series_Entering_Harlem-Lake_(July_2026_View_1).jpg
- 5000-series train at Damen station (CTA Green Line) - August 2024.jpg, AlphaBeta135, CC BY 4.0: https://commons.wikimedia.org/wiki/File:5000-series_train_at_Damen_station_(CTA_Green_Line)_-_August_2024.jpg

Facts:

- CTA, FY2025 budget book (7000-series on the Blue Line, tests on all lines): https://www.transitchicago.com/assets/1/6/FY2025_Budget_Book_ADA_Accesible_Text.pdf
- CTA, branding page for developers (line colors): https://www.transitchicago.com/developers/branding/
- 3200-series sizes, makers and years: search summaries of Wikipedia's 3200-series (CTA) page and https://www.chicago-l.org/trains/roster/3200.html;
  neither page could be opened here
- Wikipedia, 5000-series (CTA), 7000-series (CTA), and the page on each line (sizes, car counts, terminals)

The user's own video was the basis for the original model. Neither it nor any frame of it is in this repo.
