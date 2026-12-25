# Four Chicago cars

Four ordinary cars for streets and parking lots, in any color. They were drawn at random on 2026-12-25 from the 100 makes
and models most often in Chicago crash records (City of Chicago, Traffic Crashes - Vehicles, `68nd-jvt3`).

| Car | Kind | Length x width, m | Wheelbase, m | Triangles near | Triangles far |
|---|---|---|---|---|---|
| Honda Civic sedan (2016-21) | `honda-civic` | 4.63 x 1.80 | 2.70 | 11,790 | 3,553 |
| Mazda CX-5 (2017-25) | `mazda-cx-5` | 4.55 x 1.84 | 2.70 | 10,394 | 3,431 |
| Dodge Journey (2009-20) | `dodge-journey` | 4.888 x 1.834 | 2.89 | 11,303 | 3,590 |
| Jeep Patriot (2010-17) | `jeep-patriot` | 4.41 x 1.756 | 2.635 | 10,035 | 3,508 |

Widths leave out the mirrors.

## How to import it

```js
import { buildCars, buildCar, CAR_KINDS, PAINT } from "./chicago-cars.js";

// many cars, instanced; near: false draws the light version
const { group } = buildCars({ THREE, cars: [{ x: 0, z: 0, heading: 0, kind: "honda-civic", color: 0x7a1719, near: true }] });

// one car
scene.add(buildCar({ THREE, kind: "jeep-patriot", color: 0x2f4538, near: true }));
```

- **Axes:** meters; x forward, y up, z to the car's right. y = 0 is the road. `heading` is in radians, and 0 faces +x.
- **Kind:** a name from `CAR_KINDS` or its number, 0 to 3.
- **Colors:** any hex color. `PAINT` is a list weighted toward white, silver, gray and black; `buildCars` uses it when a car has no color.
- **Levels of detail:** `near` is true unless you set it to false. The far version leaves out door seams, handles, wipers and the antenna. The caller chooses; nothing switches by itself.
- **GLB:** `chicago-cars.glb` holds the four near cars side by side (`buildChicagoCars`).

- **Extra:** `honda-accord` (2018-22 sedan, 4.882 x 1.862 m, wheelbase 2.83; 11,972 triangles near, 3,772 far) was made to compare with the Civic, not drawn from the crash records. It is drawn only when asked for by name: it isn't in `CAR_KINDS`, the line-up or the GLB.

## Published and matched by eye

- **Published (Wikipedia):** length, width, height and wheelbase.
- **Matched by eye to the photos:** outlines, windows, lights, grilles, bumpers, wheels and roof rails.

## Left out

Badges and logos, plate numbers (plates are blank), and interiors (the glass is opaque).

## Known limits

The paint and black trim under the windows, lights and bumpers are cut away. The model check passes, with small flicker
warnings (each under 0.1 m²) where the windshield, rear window and their black borders overlap at the edges.
The far cars have ten-sided wheels and angular arches, and can show a hairline crack beside a lamp up close; the far Civic also shows
thin light slivers at the wheel arches' lower corners. Use `near: true` in the foreground.
The Civic was reshaped again the same day, after a viewer took it for an Optima or Sonata: a taller nose, a deep black wing between smoked
lamps, slanted tail lamps that run onto the flanks, a waist and scooped doors, two-tone wheels, and plain bright blanks where the badges go.
Then again, after they took it for an Accord: tail lamps like a C round a clear heart, deep corner pockets in the bumper, and creases along the hood and doors.
All four were refined on 2026-12-25 (rounded mirrors, lamps that wrap the corners, smooth glass). In `CARS`, `refined` turns on the
shared parts of that work, and `flare`, `clad`, `kick` and `mirror` set each car's wheel arches, sill, last side window and mirrors.
The wheels are a simplified five-spoke design on every car, and the Journey is a mix of the 2012 and 2016 cars in the photos.

## Sources

All photos are from Wikimedia Commons, kept in `refs/`.

| File | Source | Author | License |
|---|---|---|---|
| patriot-rear.jpg | File:Jeep Patriot facelift Sanming 02 2022-08-19.jpg | JamesYoung8167 | CC BY-SA 4.0 |
| patriot-front.jpg | File:2013 Jeep Patriot Sport, front left, 09-11-2022.jpg | MercurySable99 | CC BY-SA 4.0 |
| cx5-rear.jpg | File:2017 Mazda CX-5 (KF) Maxx 2WD wagon (2018-11-02) 02.jpg | EurovisionNim | CC BY-SA 4.0 |
| cx5-front.jpg | File:2017 Mazda CX-5 (KF) Maxx 2WD wagon (2018-11-02) 01.jpg | EurovisionNim | CC BY-SA 4.0 |
| journey-side.jpg | File:2012 Dodge Journey -- NHTSA 3.jpg | U.S. National Highway Traffic Safety Administration | Public domain |
| journey-front.jpg | File:2016 Dodge Journey Canada Value Package in Billet Metallic, Front Right, 05-21-2022.jpg | Elise240SX | CC BY-SA 4.0 |
| journey-rear.jpg | File:2016 Dodge Journey Canada Value Package in Billet Metallic, Rear Right, 05-21-2022.jpg | Elise240SX | CC BY-SA 4.0 |
| civic-front.jpg | File:Honda Civic Limousine 1.5 VTEC Turbo Executive CVT (X) – f 26122020.jpg | © M 93 | CC BY-SA 3.0 de |
| civic-rear.jpg | File:Honda Civic Limousine 1.5 VTEC Turbo Executive CVT (X) – h 26122020.jpg | © M 93 | CC BY-SA 3.0 de |
| accord-front.jpg | File:2018 Honda Accord front 4.1.18.jpg | Kevauto | CC BY-SA 4.0 |
| accord-rear.jpg | File:Honda Accord CV3 e-HEV EX rear.jpg | TTTNIS | CC0 |

Credit for the models: CC0.
