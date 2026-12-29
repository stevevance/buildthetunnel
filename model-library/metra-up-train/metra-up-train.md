# Metra UP train

A Metra diesel train of the Union Pacific lines (UP-N, UP-NW, UP-W): an F40PH-3 locomotive, gallery coaches and a gallery cab car.

## Use

```js
import { buildMetraUpTrain, placeMetraTrain } from "../model-library/metra-up-train/metra-up-train.js";
const train = buildMetraUpTrain({ THREE, cars: 6, lead: "cab", livery: "current", number: 125, detail: "near" });
scene.add(train);
placeMetraTrain(train, (s) => track.pointAt(s), s);            // every frame; the front points toward larger s
```

- `cars` counts the passenger cars, the cab car included. `lead: "cab"` is a train to the Loop (the locomotive pushes, nose outward), `"loco"` one from it.
- `livery`: `"current"` (black over blue, as no. 125) or `"blue"` (as nos. 133 and 161). `number` is the locomotive's.
- Metres, y = 0 at the top of rail, centered on x = 0, facing +x. `userData.length` is 17.12 + 25.908 m a car; `userData.cars` lists the vehicles, front first, each with `userData.offset`.
- `buildMetraF40`, `buildMetraCoach` and `buildMetraCabCar` build one vehicle, facing +x.
- `placeMetraTrain` is `placeCtaTrain`: each vehicle sits on its two trucks, so long cars cut inside a curve. The track function must reach half the train's length past its middle both ways.
- The leading end shows white lamps and the other end red markers. Lamps and windows need no light source.

## Weight

| | Near | Far |
|---|---|---|
| Triangles, locomotive + 5 coaches + cab car | 46,490 | 3,526 |
| Materials | 8 | 8 |
| Widest picture | 2048 px | 1024 px |

The near side picture of the cars is over MODELING.md's 1024 px, as in cta-trains, because films pass close to the train.

## Measured

- Published: gallery car 25.908 x 2.992 x 4.836 m; F40PH 17.12 x 3.23 x 4.76 m (sources in `../chicago-trains/chicago-trains.md`).
- Worked out from photos by perspective, so good to about 0.1-0.2 m: windows 1.39 m wide every 1.80 m, four and six a deck; the blue panel 3.74 m long; the door; the locomotive's sill at 1.58 m, red band 2.94-3.20 m, roof edge, grilles, handrails and lettering.

## Assumed

- Truck centers: 18.14 m for the cars (Superliner's figure) and 10.06 m for the locomotive (derived). Wheelbases, wheel sizes, body length between couplers.
- The cars' right side mirrors the left: the photos of cab cars show only the left. Which way each coach faces.
- Order of steel-framed and rubber-framed windows beyond the ones seen; positions of roof vents and of most equipment under the floor.
- The locomotive's fan sizes and roof hatches (from one photo of no. 211, an F40PHM-2 with similar roof equipment, in an older livery); its rear face; the red marker lamps at the trailing end.
- Dirt and streaks: placed by eye after the photos.

## Notes

- **Locomotive trucks (rebuilt 2026-12-27):** EMD's Blomberg truck after the photo of no. 173: layout from the photo, sizes by eye. An air tank that hung in mid-air behind the rear truck was a mistake and is gone; corner steps and an end plate were added at the rear.

- 2026-12-29: the locomotive's blue is brighter, by eye after the photo of no. 173.
- **The cab car is no. 8532, not 8247.** 8247 (Main St, 2026) has another body: six windows each way and the panel below the windows. The photos used for the cab car show 8532, whose body matches the cab cars seen at Davis St.
- Coaches 6149, 6190 and 6057 were read in photos on the UP lines; further coaches count up from 6060 and are only examples.
- No. 125's cab is blue. No. 173 has a gray cab side and a blue that fades in; that version isn't built. Its "Look, Listen, Live" sign and village name are left out.
- The Metra wordmark is redrawn in a system font, so it's close but not exact.
- The cab car's horn reaches about 5.0 m, over the published car height, and its mirrors past the published width.
- `kit.js` passes on the CTA cars' drawing helpers, which `cta-trains.js` now also exports.
- A train isn't a place: no `_CENTRE`, `Site` or ground elevation. The GLB is a locomotive, two coaches and a cab car.

## Sources

Made: 2026-12-27. Last changed: 2026-12-29.

| File in refs/ | Commons page | Author | License | Date | Used for |
|---|---|---|---|---|---|
| metra-125-barrington-2025.jpg | https://commons.wikimedia.org/wiki/File:Metra_125_at_Barrington.jpg | Railfan 124 | CC0 | 2025-07-25 | Nose, number boards, lamps, plow |
| metra-125-2025.jpg | https://commons.wikimedia.org/wiki/File:METX125.jpg | Railfan 124 | CC0 | 2025-07-21 | Right side of no. 125, cab car's side |
| metra-133-2025.jpg | https://commons.wikimedia.org/wiki/File:Metra_F40PH-3_133.jpg | Railfan 124 | CC0 | 2025-07-21 | Blue livery's nose |
| metra-173-2025.jpg | https://commons.wikimedia.org/wiki/File:METX_173_%E2%80%9CVillage_of_Lake_Bluff%E2%80%9D.jpg | Railfan 124 | CC0 | 2025-06-06 | Proportions, left side, second door, horn |
| metra-f40ph3-wheaton-2025.jpg | https://commons.wikimedia.org/wiki/File:Metra_F40PH-3_at_Wheaton_August_2025.jpg | G Pei | Public domain | 2025-08-15 | Blue livery, coaches, dirt |

The user's own photos (kept in private/, not in this repo) gave the gallery cars: sides, windows, doors, cab end, roofs, trucks and numbers, and the locomotive's roof.
Dimensions: Nippon Sharyo's product page and Wikipedia, by way of `../chicago-trains/chicago-trains.md`. Nothing outside the allowed sources was used.
