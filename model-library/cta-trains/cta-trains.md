# CTA trains

CTA 'L' trains, 5000- and 7000-series, for any of the eight lines. The 5000-series starts from the user's own Green Line train
(`filmTrain()` in Chicago Cityscape's Kennedy Cap bike ride video) and the 7000-series from the user's own model for the 111th Street
360 view. Neither original was changed.

## Use

```js
import { buildCta5000Train, buildCta7000Train, placeCtaTrain, CTA_LINES } from "../model-library/cta-trains/cta-trains.js";
const train = buildCta5000Train({ THREE, line: "Purple", number: 5405, dest: "Loop", run: "515", detail: "near" });
```

- `line` is a key of `CTA_LINES`. Leave out `cars`, `dest` or `run` to get the line's usual ones. `cars` must be even.
- Metres, y up, y = 0 at the top of rail, centred on x = 0, facing +x. `userData.length` is 14.63 m a car.
- `userData.cars` lists the car groups, front first. Each has `userData.offset`, its centre's place along the train.
- `detail: "far"` is for trains in the distance; `"near"` for any train the camera passes.
- `buildCtaTrains` is only the sheet of four pairs that the check draws.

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
| Brown | 8 (4 off-peak) | 8 | No: it runs 3200-series cars (Steven, 2026-12-29) | No: 3200-series |
| Green | 6 | 8 | Yes (Commons photo) | One test train photographed January 2022 (Commons) |
| Orange | 8 | 8 | No source found | No source found |
| Pink | 4 | 8 | Yes (Commons photo, cited in the bike ride's README; not viewed again) | No source found |
| Purple | 6 | 6 | Yes (Commons photo) | No source found |
| Yellow | 2 | 4 | By Wikipedia; no CTA or Commons source | No source found |

- **Car counts are assumed.** They are from Wikipedia's page on each line. The CTA pages searched don't give them. For Purple, Wikipedia
  says 6 is also the longest, so the default is 6; `cars: 8` still builds.
- The Brown Line runs 3200-series cars (Steven, 2026-12-29), which this set doesn't have yet (TODO.md #36). Wikipedia says Orange runs
  older cars too. A Brown or Orange train from these builders is a stand-in, or a guess about the future.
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

**Weight**

| | Near | Far |
|---|---|---|
| Triangles, a two-car 5000-series | 4,936 | 888 |
| Triangles, a two-car 7000-series | 5,096 | 960 |
| Widest picture | 2048 px | 1024 px |

- A train has 8 materials. All cars share shapes and pictures; only the car numbers differ. Trains of the same series also share.
- The near pictures go over MODELING.md's 1024 px because films pass close to the train.
- The GLBs exported here (Green Line, 6 cars; Blue Line, 8 cars) are 1.3 and 1.1 MB, pictures as PNG. The gallery's, from 2026-12-26, are 0.6 MB each, pictures as JPEG.
- A train isn't a place, so there is no `_CENTRE`, `Site` or ground elevation.

**Assumed**

- The gap between cars, truck spacing, wheels and everything under the floor.
- Sign colors for Blue, Brown, Orange, Pink and Yellow as lit; the line colors themselves are CTA's.
- Sign wording other than "Loop", "95th" and "Ashland/63". Yellow's dark lettering.
- Which marker lamps are lit at the front: seen as clear on the Purple Line Express. Green on the others is a guess.
- The interiors aren't modeled; windows are pictures. The 7000-series between-car barriers and small decals are left out.
- Car numbers and most run numbers are examples, not a real train's.

## Sources

Made: 2026-12-26. Last changed: 2026-12-29.

| File in refs/ | Commons title | URL | Author | License | Date | Used for |
|---|---|---|---|---|---|---|
| 5000-green-washington-wabash.jpg | CTA Green Line 5000-Series Arriving at Washington-Wabash (July 2026 View 1).jpg | https://commons.wikimedia.org/wiki/File:CTA_Green_Line_5000-Series_Arriving_at_Washington-Wabash_(July_2026_View_1).jpg | RailTypes | CC BY-SA 4.0 | 2026-07-28 12:53:55 | The 5000-series cab end, sign, markers, chains |
| 5000-purple-express-loop.jpg | Argyle and Bryn Mawr.jpg | https://commons.wikimedia.org/wiki/File:Argyle_and_Bryn_Mawr.jpg | Jonathan Lee from Chicago, IL, USA | CC BY 2.0 | 2014-11-17 16:29 | Purple sign, lit clear markers, sides |
| 5000-red-grand-tail.jpg | CTA Red Line 5000-Series Departing Grand (July 2026).jpg | https://commons.wikimedia.org/wiki/File:CTA_Red_Line_5000-Series_Departing_Grand_(July_2026).jpg | RailTypes | CC BY 4.0 | 2026-07-28 09:50:59 | Red sign, tail lamps |
| 7000-blue-ohare-tail.jpg | CTA 7000-Series at O'Hare (July 2026).jpg | https://commons.wikimedia.org/wiki/File:CTA_7000-Series_at_O%27Hare_(July_2026).jpg | RailTypes | CC BY 4.0 | 2026-07-26 12:04:51 | The 7000-series cab end |
| 7000-side-ohare.jpg | Chicago Transit Authority 7000-Series at O'Hare.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Transit_Authority_7000-Series_at_O%27Hare.jpg | AAPRM | CC BY-SA 4.0 | 2024-07-21 | The 7000-series side |

The photos were made smaller, to 1600 px. Seen but not saved here:

- 20220113 03a CTA Green Line L near Congress St.jpg, David Wilson, CC BY 2.0: https://commons.wikimedia.org/wiki/File:20220113_03a_CTA_Green_Line_L_near_Congress_St.jpg
- CTA Blue Line train at Addison station - August 2025.jpg, AlphaBeta135, CC BY 4.0: https://commons.wikimedia.org/wiki/File:CTA_Blue_Line_train_at_Addison_station_-_August_2025.jpg
- CTA Green Line 5000-Series Entering Harlem-Lake (July 2026 View 1).jpg, RailTypes, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:CTA_Green_Line_5000-Series_Entering_Harlem-Lake_(July_2026_View_1).jpg
- 5000-series train at Damen station (CTA Green Line) - August 2024.jpg, AlphaBeta135, CC BY 4.0: https://commons.wikimedia.org/wiki/File:5000-series_train_at_Damen_station_(CTA_Green_Line)_-_August_2024.jpg

Facts:

- CTA, FY2025 budget book (7000-series on the Blue Line, tests on all lines): https://www.transitchicago.com/assets/1/6/FY2025_Budget_Book_ADA_Accesible_Text.pdf
- CTA, branding page for developers (line colors): https://www.transitchicago.com/developers/branding/
- Wikipedia, 5000-series (CTA), 7000-series (CTA), and the page on each line (sizes, car counts, terminals)

The user's own video was the basis for the original model. Neither it nor any frame of it is in this repo.
