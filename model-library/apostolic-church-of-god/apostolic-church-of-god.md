# Apostolic Church of God

6320 S Dorchester Ave, Woodlawn, Chicago. A detailed model of the church as it stands today, for Chicago Cityscape's Development Map and the
cab-ride film on the Metra Electric. It replaces OpenStreetMap way 183374137 and refines `church()` in `woodlawn-central`.

**Using it with woodlawn-central:** both use y = 0 at the ground beside the church. Hide the group named `apostolic-church-of-god` in
`woodlawn-central` or the church is drawn twice. This model's own group is `apostolic-church-of-god-refined`, so the names don't collide. It
doesn't reach the other sub areas or `station-63rd`.

## What was built when

| Part (named group) | Year | Evidence |
|---|---|---|
| `sanctuary-1992`: 3,000-seat sanctuary, classrooms, offices, TV control room; tower | 1992 | Church history page; the 1998 aerial |
| `banquet-wing-1998`: 37,000 sq ft wing with a banquet hall, and the glass-topped lobby | 1998 | Church history page; the 1998 aerial shows it finished with work still going on beside it |
| `family-center-2007`: youth and family center (basketball court, nursery, music and dance rooms) | October 2007 | Church history page; a parking lot in the 2003 aerial, built by the 2009 one |
| Not drawn: the 1977 church, 6301 S Kenwood Ave (way 183374129), joined by a low passage that is drawn | 1977 | Church history page |

**Architects: not found.** No source checked names one for any part. Gensler is the architect of Woodlawn Central, not of the church.

## Measured, scaled, assumed

- **Measured (2022 LiDAR, checked against the 2025 aerial):** all roof outlines and heights. Sanctuary roof 9.6 to 17.95 m, wall tops 18.3 m;
  west block 9.3 m; narthex 10.05 m; low blocks 4.6 to 5.1 m; banquet wing 10.75 m; family center 10.6 and 11.65 m; glass slope 6.7 to
  14.6 m; tower 20.6 to 24.3 m. Rooftop units, ducts, vents and stains by position. Ground 179.28 m NAVD88 (median of the site).
- OpenStreetMap's outline sits about 1.5 m north-west of the LiDAR and the aerial. The model follows those two; the footprints function
  returns OpenStreetMap's outline unchanged.
- **Scaled from the platform photo (camera solved from four wall corners, 3 px off at most, about 0.3 m on the wall):** the family center's
  windows, sills, entrance width and height, low wall height, ramp wall; the brick's color and pattern, by eye.
- **Inferred:** four of the eight upper east windows (behind the station sign in the photo); the narthex's two entrances, placed at the narrow
  ends of the brick forecourts in the aerials; the 64th St windows, from the 2021 master-plan rendering.
- **Assumed:** plain brick on the north and west sides and on the banquet wing; every door; the lobby's glazed front; the last two windows on the low wing
  and its three on the south-east; the brick sides of the glass slope; wall and coping thicknesses; the web between the tower's slabs.
- **Left out:** lettering, paving, parking, planting. No cross is drawn, because no source shows one on the building.

## Sources

| Source | Author | License | Date | Used for |
|---|---|---|---|---|
| [63rd Street Metra Station.jpg](https://commons.wikimedia.org/wiki/File:63rd_Street_Metra_Station.jpg), saved in `../station-63rd/refs/` | Zol87 | CC BY-SA 2.0 | undated, winter; after October 2007 | The whole track side |
| IL_Cook_DSM_2022 and DTM_2022 (`private/pack-lidar/`) | ISGS, Cook County | public | 2022 | Heights, outlines, slopes |
| CookOrthoPan1998, CookOrthoPan2003, CookOrtho2009, 2016 to 2025 | Cook County | public | 1998 to 2025 | Building years, roof colors, units, tower, forecourts |
| Way 183374137 and neighbors | OpenStreetMap contributors | ODbL | December 2026 | The outline returned by the footprints function |
| Woodlawn Central master-plan rendering, 2021 (`../woodlawn-central/private/`) | Sherwood Design Engineers | designer's rendering, private | 2021 | 64th St windows |
| https://acog-chicago.org/our-story | Apostolic Church of God | facts only | read 2026-12-24 | Years, seats, sizes |
| https://en.wikipedia.org/wiki/Arthur_M._Brazier | Wikipedia | facts only | read 2026-12-24 | The same years, seats |

**Mapillary:** allowed as look-only, but no image was looked at. Its map shows no street photos on Dorchester, Kenwood, 63rd or 64th beside
the church; the nearest runs are on Stony Island Ave, and on 63rd St west of University Ave.
**Flickr:** no openly licensed photo by name; the ones taken nearby show other buildings. **Wikimedia Commons:** the photo above only.
Nothing came from Google Maps, YoChicago or Nearmap.
