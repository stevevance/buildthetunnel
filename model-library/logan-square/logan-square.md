# Logan Square and the Illinois Centennial Monument

Built 2026-12-23. The square, its monument, the streets and bikeway round it. 104,000 triangles, 23 materials. Shared helpers: `../_lib/logan-square-kit.js`.
Coordinates inside are metres east and north of -87.7080, 41.9295, as in `la-placita`. y = 0 is 181.96 m NAVD88.

## Which street layout this is

The finished one, as in the second half of 2026. The City closed Milwaukee Avenue through the square and rebuilt the streets round it as two-way: work began May 2024, the streets reopened in
November 2025, the ribbon was cut June 22, 2026. The newest county aerial we can open (spring 2025) shows it half built, so it isn't the source for the streets; the 2026 one needs a token.

- Curbs, islands, medians, crossings, paths, trees, benches: OpenStreetMap, edited May to December 2026.
- North curb, lanes and bikeway there (north of about -88 m): a fall 2026 vertical view, by eye, within about 1 m. Nothing was fetched for it; it was already saved for la-placita.
- Lane counts, arrows, hatching elsewhere: the City's two-way plan (`private/cdot/bikes.png` and `drive.png`), checked against OpenStreetMap's lane tags. The drawing sits about 5 m east and 3 m north of the real
  place on the west side, 1 to 2 m east on the east side, and about 3 m south along Logan Boulevard; corrected by eye.
- The plank-pattern walk, lamps, benches, bikeway's asphalt and green: the user's photos of June 8, 2026.

## Lanes and crossings, redrawn 2026-12-23 after the user's review

The first version's markings were traced by hand and had kinks, off-center arrows and thin lanes. Now each roadway has one smooth center line (`LOGAN_SQUARE_LEGS`); every other line and arrow is placed from it.
`node refs/check-markings.mjs` fails on a lane under 2.7 m, an arrow within 0.8 m of a line or against traffic, a bend over 12 degrees, crossing lines, or a bikeway crossing with no paint.

| Leg | Lanes | Arrows |
|---|---|---|
| West (Wrightwood to Kedzie) | 2 south, 1 north; a short left-turn pocket at Wrightwood | South: left, through. North: left, through |
| Northwest (Milwaukee to Wrightwood) | 2 south and parking, 2 north and parking | South: through, through or right. North: left, right |
| North (Milwaukee to Troy) | 1 east, 2 west and parking; hatched median | West: left, through |
| Northeast (Troy to Logan) | 1 then 2 south, 1 north and parking; hatched nose | South: right, through. North: through |
| Logan Blvd | 2 east; 2 west plus the right-turn lane | West: through, through; right |
| Milwaukee, southeast | 1 south, 2 north, a bike lane each side | North: left, through |
| Logan, south side | 2 east and parking, 3 at the lights; 2 west | East: through, through, right. West: left, through |
| Kedzie Blvd | 2 south, 3 north (two go to the turn road) | North: through, right, right |

- The red curve the user drew on the west side agrees with the plan: the yellow starts at the refuge island's nose and ends mid-crosswalk.
- The square's north curb moved up to 1 m south, to match the fall 2026 view; the lane beside it was too thin.
- Assumed: green paint on every bike crossing (OpenStreetMap says "zebra" or "yes", a photo shows green on some); the south, west and Kedzie arrows' exact spots; Milwaukee's lane widths southeast of the square; no "ONLY" words; the bikeway's strip across the Kedzie island.

## Monument

Published: base 15 ft 3 in, column 42 ft 6 in in 13 drums, eagle 10 ft: 20.8 m over the terrace. LiDAR 2022: top 22.1 m over y = 0, terrace at 1.53 m, so 20.5 m. Built to 20.6 m. (Wikipedia's 70 ft and WTTW's 68 ft are rounded.)
Radii, steps and drum read from photos and the LiDAR. The eagle faces east. The relief figures stand and sit in a plausible order, not the real one.

## Assumed

Lane lines away from the north side (about 1 m); that the shared path is concrete; the walk's lamp spacing; the paver crossings on the west, south and north sides (from the plan, not seen in a photo); planted strips along the outer walks; flagpole
height (12 m); green crossings where OpenStreetMap has bikeway crossings; Milwaukee Avenue's bike lane widths southeast of the square.

## Left out

Traffic signals and signs, bollards and barriers, bike racks, the vent posts in the east lawn, parked cars and stall lines, the strip between the church's neighbor and the Grace building, the history sign's words.

## Sources

Open, in `refs/`: `monument-2018-morales.jpg` (Roberto Morales, CC BY-SA 4.0), `monument-loganresident.jpg` (Loganresident, CC BY 2.5), both Wikimedia Commons; `cook-ortho-2025.jpg` (Cook County, CookOrtho2025).
Data: OpenStreetMap contributors (ODbL); 2022 Cook County LiDAR (Illinois State Geological Survey).
Look only, in `private/`: the City's plans (`cdot/`, published by Streetsblog Chicago, 2025-12-24 and 2026-05-29); the user's photos (`photos/`).
Read for facts: chi.streetsblog.org 2025-12-24, 2026-05-29 and 2026-06-24; ward35.org; Waymarking WM76AG and pillarsandporticos.org (monument sizes). chicago.gov refused its PDF.
