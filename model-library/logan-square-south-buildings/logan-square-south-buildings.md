# Buildings on the south side of Logan Square

Built 2026-12-23. 49,700 triangles, 8 materials. Shared parts are in `../logan-square-buildings-kit/`. It draws only front yards, side walks and thin strips of pavement where `logan-square` stops short of the walls; keep the two together.

| Address (OSM way) | Floors | Roof / highest point | Front | Source |
|---|---|---|---|---|
| 2535-2547 N Kedzie, Gilbert Building (163892517, west part) | 3 | 15.3 / 18.2 m | Seen | gilbert-corner, gilbert-north |
| Its annex on Logan (same way, east part) | 2 | 8.1 / 9.3 m | Seen | gilbert-annex |
| 3131 W Logan (163895669) | 5 | 17.5 / 21.6 m | Seen; the middle windows' order from a drone photo | gilbert-annex, 3129-logan, private |
| 3129 W Logan (163895636) | 3 | 10.95 / 12.7 m | Seen | 3129-logan |
| 2555-2569 N Milwaukee, first bank (163892641) | 2 | 8.15 / 10.6 m | Seen on both streets; exact window spacing by eye | first-bank-corner, first-bank-logan-side |
| 2551-2553 N Milwaukee, second bank (163892633) | 2 | 9.6 to 10.8 / 12.95 m | Milwaukee seen; Logan seen only at an angle, drawn the same | second-bank, first-bank-logan-side |

Left out: 2549 and 2545 N Milwaukee and 3059 W Logan (past the second bank, they face the avenue and the boulevard, not the square); the garage behind 3129; the low building by the tracks (in `blue-line-portal-logan-square`).

## Measured

Outlines: OpenStreetMap, checked against the 2025 county aerial (`refs/outlines-on-cook-ortho-2025.jpg`); they agree within about half a metre. Roofs: the middle value of the 2022 LiDAR inside each
outline (`refs/roof-heights-lidar-2022.jpg`). Roofs slope 0.5 to 1 m to the back; they are drawn flat. Heights below are over y = 0 (181.96 m NAVD88). Parapets are read from photos.

## Assumed

Back and alley walls, roof units (their rough places are from the aerial), the roof terrace's furniture, the podium's garage door, the small rear part behind the annex (4.1 m by LiDAR), soot and grime. The corner crest's eagle and the
shields are plain shapes. All signs and lettering are left out; sign panels are blank.

## Sources

Open, in `refs/`, by Warren LeMay, CC BY-SA 2.0, taken November 19, 2023 unless noted:

- `gilbert-corner.jpg`: https://www.flickr.com/photos/warrenlemay/54511159470/
- `gilbert-north.jpg`: https://www.flickr.com/photos/warrenlemay/54510991989/
- `gilbert-annex.jpg`: https://www.flickr.com/photos/warrenlemay/54510804406/
- `3129-logan.jpg`: https://www.flickr.com/photos/warrenlemay/54511158745/
- `first-bank-corner.jpg`: https://www.flickr.com/photos/warrenlemay/54511064528/
- `first-bank-logan-side.jpg`: https://www.flickr.com/photos/warrenlemay/54510817841/
- `second-bank.jpg`: https://www.flickr.com/photos/warrenlemay/54510990894/
- `outlines-on-cook-ortho-2025.jpg`: Cook County, CookOrtho2025.
- Data: OpenStreetMap contributors (ODbL); 2022 Cook County LiDAR (Illinois State Geological Survey).

Look only, in `private/`: one crop of the user's drone photo of May 28, 2018. No Google imagery, Street View or new Nearmap was used. No trustworthy building years were found, so none are given.
