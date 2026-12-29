# U.S. Custom House (Customs House), 610 S Canal St

Made: 2026-12-28. Last changed: 2026-12-28.

**Above grade:** Canal St in front is 183.85 m, Harrison St falls from 183.8 m at Canal St to 180.75 m at Clinton St, and Clinton St is about 180.8 m (2022 LiDAR, NAVD88). So y = 0 here is 3.0 m above the surrounding ground: on a flat map, or in the film, lift the model by that much and draw the raised street with it.

Module: `us-customs-house.js` (`buildUsCustomsHouse`). The building as it stands, for the cab-ride film's aerial shots and Chicago Cityscape's Development Map.

Built in 1933 as the Appraisers' Stores Building, seven stories, by Burnham Brothers and Nimmons, Carr & Wright. Four floors and a penthouse followed in 1940. National Register 16000492, listed August 4, 2016.

## Options

| Option | Default | What it does |
|---|---|---|
| `parking` | true | The west and south lots with their drives, beds and cars; false leaves them out |
| `sunken` | true | The grounds at their real depth; false draws them level at y = 0, for a scene whose own ground hides what is below it (the film) |

## Measured, scaled, assumed

- y = 0 is the Canal St sidewalk, 183.85 m NAVD88 (2022 LiDAR bare earth).
- **Measured:** outline and turn (OpenStreetMap way 149730605). Roof 45.65 m, penthouse 51.6, upper block 58.0, cooling tower 50.2; lawn -2.7, west lot and south apron -5.1, south lot -2.65 (LiDAR). Roof units, beds, stalls, planters (2025 aerial).
- **Scaled from the 2016 photo, about 0.2 m:** floor heights, window columns, parapets, water table, entrance.
- **Counted in photos:** 9 and 15 window columns; end pairs on floors 2-11 (the nomination's text says 3-11, its photos show 2-11).
- **Assumed:** penthouse wall material and louvers; west entrance, ramp and loading door sizes; exact places of the canopies, playhouse, fence and evergreen; planting species; play surfaces; which stalls are full; small roof units and pipes; street lamps; grime under the parapet where photos don't reach.
- **Changed on purpose:** Harrison and Clinton Sts fall up to 2.7 m below Canal St. Their sidewalks are drawn level with Canal, so the west lot looks deeper from Clinton than it is, and its drive steeper.
- **Left out:** the small building at the Clinton St edge of the block (not in the nomination's count), and the stars in the frieze blocks (plain diamonds).

## Sources

| File | Source | License | Used for |
|---|---|---|---|
| `refs/commons-2016.jpg` | [The United States Customs House.jpg](https://commons.wikimedia.org/wiki/File:The_United_States_Customs_House.jpg), Jim Roberts, 2016-12-14 | CC BY-SA 4.0 | East front, heights, colors |
| `private/nomination-16000492.pdf`, `private/nrhp-000*.jpg` | [National Register nomination](https://npgallery.nps.gov/pdfhost/docs/NRHP/Text/16000492.pdf), Andrew J. Schmidt for GSA; photos November 2007 | Public document; kept private | Architects, dates, materials, all four sides, eagles, frieze, entrance |
| `private/steven-photos/` | Steven Vance's own photos, mainly two of 2025-12-01 | Private, not to be published | North front, basement windows, balustrade, playground, colors |
| (page) | [GSA building page](https://www.gsa.gov/real-estate/historic-preservation/explore-historic-buildings/find-a-building/us-custom-house-chicago-il) | Public | Architects; it gives 1932 as the construction date |
| `private/pack/` | OpenStreetMap (ODbL); 2022 Cook County LiDAR (ISGS); Cook County 2025 orthophoto | | Outline, heights, grounds, roof |

Open sources only: yes (public records and data, one openly licensed photo, Steven Vance's own photos).

## Notes

- Run the check with `--ground -6`: the tool's own ground would otherwise hide the sunken grounds.
