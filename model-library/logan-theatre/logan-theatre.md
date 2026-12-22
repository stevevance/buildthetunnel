# Logan Theatre block

2636-2656 N Milwaukee Ave, Logan Square, Chicago. Walter W. Ahlschlager, 1915. For the Development Map; tier M, built 2026-12-22.
Module `logan-theatre.js`: `buildLoganTheatre({ THREE, origin, trees, sidewalk })`, `LOGAN_THEATRE_CENTRE`, `LOGAN_THEATRE_BBOX` (west, south, east, north),
`loganTheatreSite(origin)`, `loganTheatreBuildingFootprints(origin)`. Research: `../logan-square-milwaukee/logan-square-milwaukee.md`.

## Measured

- Outline: OpenStreetMap way 163892883. It's one way that includes the lobby link and the auditorium, so it's the only one to hide.
- Roofs: front block 10.6 m (LiDAR 10.7), auditorium 7.9 m (LiDAR about 8). Parapet 11.0 m, gable about 12.9 m, urn tops 13.8 m.
- Front layout: positions along the 61.1 m front solved from marks on four photos at once (`refs/solve-front.py`), 1.5 pixels average error.
  The solved heights came out about 12% low against the LiDAR roof, so all heights are scaled by 1.14. Their accuracy is about 0.3 m.
- Openings per upper floor: 9 single windows, 6 triples, 6 small ones beside the pilasters. All but the last single at the northwest end can be seen in the photos.
- Sign: 11.7 m tall, bottom 8.35 m, top 20.05 m (about 1.8 times the wings' parapet height). Letters 1.7 x 1.5 m, every 2.45 m. Two faces 0.84 m apart, square to the front, over
  the marquee. Position solved from both front photos; the letter proportions from the drone photo L316.
- y = 0 is the sidewalk, 181.91 m NAVD88 (`measurements.json`, "Milwaukee at theater").

## Assumed

- Rear and court windows, the low rear parts (4.6 to 4.9 m, from the LiDAR's low returns), chimneys, vents, exact roof units and skylight sizes.
- The auditorium's five bowed trusses: count and place by eye from the aerials; height (2.3 m over the roof) by eye from L316.
- The two arms from the sign into the gable, the feet of its truss, the rods holding the marquee.
- Shopfront divisions and doors, and the entrance recess's depth (2.4 m). The ticket booth is a simplified reading of theatre-front-1.
- Sidewalk 3.6 m wide; tree sizes. Trees stand about where the 2023 photos show them.
- Aging: soot under the coping, string course and sills; weathering on the roofs.
- The frames beside the entrance are blank. The shop sign next door, the painted circle, posters and all other lettering are left out.

## Notes

- Built in the front's own frame (along, up, out), then baked into the geometry and instances.
- The block keeps to its OSM outline. Copings reach 5 cm past it, and the front's trim, sign and marquee stand over the sidewalk.
- The southeast wall follows the outline's slight slant.

## Sources

| File | Author, license, date | Shows | Used for |
|---|---|---|---|
| `refs/theatre-front-1.jpg` | Warren LeMay, CC BY-SA 2.0, 2023-08-22, https://www.flickr.com/photos/warrenlemay/54510986784/ | Lobby bay | Layout, ornament, marquee, colors |
| `refs/theatre-front-2.jpg` | Warren LeMay, CC BY-SA 2.0, 2023-11-19, https://www.flickr.com/photos/warrenlemay/54511004104/ | Front and sign | Sign, layout, doorways |
| `refs/theatre-block-wing.jpg` | Warren LeMay, CC BY-SA 2.0, 2023-08-22, https://www.flickr.com/photos/warrenlemay/54510986849/ | Southeast wing | Windows, parapet |
| `../logan-square-milwaukee/refs/theatre-block-south-end.jpg` | Warren LeMay, CC BY-SA 2.0, 2023-08-22, https://www.flickr.com/photos/warrenlemay/54511154200/ | Southeast end | Windows, pilaster |
| `../logan-square-milwaukee/refs/cook-ortho-2025.jpg` | Cook County, CookOrtho2025 | Aerial | Roofs |

Data: OpenStreetMap contributors (ODbL); Illinois State Geological Survey 2022 Cook LiDAR.
Looked at only: the user's drone photos (L250, L281, L312, L316) and Nearmap angled views, both in the research folder's `private/`. Nothing from them is copied in or
traced; `private/` here (not committed) has a crop of L316 and the side-by-side comparisons.

## Changed 2026-12-22

- The marquee names two films, one a side, as the user asked: Jurassic Park, and Hitchhiker's Guide to the Galaxy. They aren't what was playing; the photos show others.
