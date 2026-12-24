- **McCormick Place halls v2** (2026-12-06, `model-library/mccormick-place/mccormick-place.js`, `buildMccormickPlace`): v1 read its LiDAR grid
  against the requested bbox, but exportImage (imageSR 4326, mismatched aspect) had widened the extent north-south, so
  every grid-placed feature was squeezed ~0.75 about z = 72. `model-library/mccormick-place/refs/lidar_grid.py` now reads against the
  returned extent (`ij()`); everything re-measured (`measure_v2.py`, `maps_v2.py`) and checked with getSamples. The
  North's 12 masts are now 36.5 m apart (they match the coordinator's points to 1 m), its hall is 144 x 280 m in the masts' frame. The
  South gained its 40 m wide 34.3 m east strip, the West its 43 m plant block and 34.4 m strip, and the Concourse
  roof is one slope (39.1 to 32.2 m), not a gable. From Commons photos (fetched politely): the South's King Dr stone
  fins, base and curved canopy, and the West north block's deep canopy. Undercroft rule, options and exports unchanged.
  17,157 triangles, 13 materials. Stills (tools/model-views.mjs) in `model-library/mccormick-place/stills/v2/`, GLB beside them.

# McCormick Place halls: sources

Model: `model-library/mccormick-place/mccormick-place.js` (North, South, West buildings, Lakeside Center, Grand Concourse, Sky Bridge).

## Measured

- **Cook County 2022 LiDAR**, Illinois State Geological Survey image services `Elevation/IL_Cook_DSM_2022` and
  `Elevation/IL_Cook_DTM_2022` (exportImage, 1 m grids over -87.6245..-87.6080, 41.8460..41.8575). Scripts:
  `lidar_grid.py` (fetch, `lidar-ndsm.png`), `lidar_stats.py` (roof percentiles per OSM outline, `lidar-halls.png`),
  `lidar_more.py` (mast peaks, sections). Raw grids are in `private/` (not shared).
  - `lidar-ndsm.png`: height over 181.1 m NAVD88, 0-50 m grey, the city files' OSM outlines in red, a 100 m tick grid
    round (-87.6155, 41.8524). Taken from it: every hall's extent and roof height.
  - `lidar-halls.png`: the same, in 2 m colour bands. Taken from it: the North's masts, wing and side strips, the
    South's clerestory band, the West's spine, ridge and band, the Concourse's ridge.
- **OpenStreetMap** (© OpenStreetMap contributors, ODbL), fetched December 2026 from the public Overpass API
  (`osm.ql`, `osm_fetch.py`, `osm.json`) and from the film's city files (`extract.mjs`, `footprints.json`): the
  outlines and railways listed in the module's header. `gen_data.py` writes the module's data block from them.

## v2 (2026-12-06): the grid fix

v1 read the grids against the requested bbox (41.8460..41.8575), but the server, asked for imageSR 4326 at 1370 x 1277,
kept square pixels in degrees and returned 41.84406..41.85944. `lidar_grid.py` now saves the returned extent
(`private/<svc>.extent.json`) and `ij()` reads against it; `lidar_stats.py` and `lidar_more.py` use it.
`measure_v2.py` (feature extents per height window, line fits, `samples` = direct getSamples points) and `maps_v2.py`
(character height maps and sections) did the re-measurement. getSamples agreed with the grid at every point checked
(penthouse 42.5, band 36.1, spine 34.9, plant block 44.9, South east strip 34.2, South band 34.3, Concourse 39.1/32.2,
mast A1 48.1, wing 19.3, strip 11.3).

## Photos (v2), `photos/`, 1600 px thumbnails from Wikimedia Commons (API, descriptive User-Agent, 4 s apart)

| File | Commons page | Author | Licence | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| north-1.jpg | File:North Building, McCormick Place.jpg | Sea Cow | CC BY-SA 4.0 | 2022-07-02 | the halls from the north, high up | North's light grey walls, white roof |
| north-lsd.jpg | File:Lake Shore Drive S.jpg | Sea Cow | CC BY-SA 4.0 | 2022-07-02 | aerial south along LSD | the halls' roof tones |
| south-1.jpg | File:McCormick Place exterior.jpg | Patrick Bray / USACE | Public domain | 2020-03-23 | South Building, King Dr frontage | glass between tan stone fins, stone base, curved canopy |
| south-2.jpg | File:McCormick place south (1333257681).jpg | Rob Jacob | CC BY 2.0 | 2007-08-03 | South Building interior concourse | (context only) |
| south-king.jpg | File:King Dr south at McCormick Sq - Chicago, IL - October 2026.jpg | AlphaBeta135 | CC BY 4.0 | 2026-10-06 | King Dr, the bridge over it | (mccormick-square's bridge; context only) |
| south-3.jpg | File:20070110 McCormick Place (1).JPG | TonyTheTiger | CC BY-SA 3.0 | 2007-01-10 | South from Lake Shore Dr | the low glass along the east side |
| west-1.jpg | File:McCormick Place - West Building, Cermak Road, ... (52907567457).jpg | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | West Building at Cermak and King | the north block's deep canopy, soffit beams, glass, silver panels |
| west-2.jpg | File:20070110 McCormick Place (3).JPG | TonyTheTiger | CC BY-SA 3.0 | 2007-01-10 | West Building | the same canopy |
| lakeside-1.jpg | File:McCormick lakeside center (1334148798).jpg | Rob Jacob | CC BY 2.0 | 2007-08-04 | Lakeside interior | (interior only) |
| lakeside-2.jpg | File:Lakeside1 (1012123793).jpg | Ofer Inbar | CC BY 2.0 | 2007-08-04 | Lakeside interior | (interior only) |
| concourse-1.jpg | File:McCormick Place Grand Concourse 27Nov07.JPG | Игорь Феденко | CC BY-SA 3.0 | 2007-11-27 | Grand Concourse interior | white frame, glass |
| skybridge-1.jpg | File:McCormick Place Pedestrian Bridge 02Dec08.JPG | Игорь Феденко | CC BY 3.0 | 2008-12-02 | Sky Bridge deck, the South's canopy | the canopy's curve |

Full URLs and metadata: `commons.json`. Contact sheets (`private/sheet-*.jpg`) are not shared.

## v3 research (2026-12-23): sources only, nothing built yet

- `refs/survey_v3.py` fetches the 2025 Cook County orthophoto (`CookOrtho2025`) and the 2022 LiDAR, places both by the
  extent the server returned, and lays the module's outlines over them: `refs/cook2025-outlines.jpg`,
  `refs/lidar2022-outlines.png`; crops in `refs/cook2025-details.jpg`, heights in `refs/survey_v3_sections.txt`
  (metres over 181.1 m NAVD88). The main halls' outlines and roof heights hold.
- **v2 errors found:** the Sky Bridge's roof is 21 m, not 9.6 m; `south-1.jpg` shows the Grand Concourse (stone fins, curved
  roof), which v2 put on the South Building; the Concourse roof is a curve and about 13 m longer at each end; Lakeside's and the
  North's roofs are tan-grey, not black and white.

Photos added to `refs/photos/` (1280 px, Wikimedia Commons). They were taken as evidence for the proposed detail list.

| File | Commons page | Author | Licence | Date | Shows |
|---|---|---|---|---|---|
| lakeside-terrace-2007.jpg | [McCormick Place (1324468107).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_%281324468107%29.jpg) | David B. Gleason from Chicago, IL | CC BY-SA 2.0 | 2007-08-26 11:18 | open black roof trusses, columns, concrete terrace, planters |
| lakeside-from-west-2014.jpg | [McCormick Place (14594083963).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_%2814594083963%29.jpg) | Jessica Sheridan from NYC, USA | CC BY 2.0 | 2014-06-27 15:12 | west side: open truss edge, pale penthouse, terrace wall |
| lakeside-lakefront-stairs-2024.jpg | [McCormick Place Lakeside Center East Building, Lake Shore Drive, Near South Side, Chicago, IL (54215493827).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_Lakeside_Center_East_Building,_Lake_Shore_Drive,_Near_South_Side,_Chicago,_IL_%2854215493827%29.jpg) | Warren LeMay from Chicago, IL, United States | CC BY-SA 2.0 | 2024-02-20 12:45 | lake side: glass, white stairs and two white pylons |
| lakeside-lakefront-south-2024.jpg | [McCormick Place Lakeside Center East Building, Lake Shore Drive, Near South Side, Chicago, IL (54216626109).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_Lakeside_Center_East_Building,_Lake_Shore_Drive,_Near_South_Side,_Chicago,_IL_%2854216626109%29.jpg) | Warren LeMay from Chicago, IL, United States | CC BY-SA 2.0 | 2024-02-20 12:48 | lake side, south end of the overhang |
| lakeside-roof-aerial-1974.jpg | [1974-GM050-884 (4158368268).jpg](https://commons.wikimedia.org/wiki/File:1974-GM050-884_%284158368268%29.jpg) | Joe+Jeanette Archie | CC BY 2.0 | 2009-12-04 11:02 | pale roof with a grid, from the air (date is the title's) |
| west-king-dr-2007.jpg | [20070110 McCormick Place (4).JPG](https://commons.wikimedia.org/wiki/File:20070110_McCormick_Place_%284%29.JPG) | User:TonyTheTiger | CC BY-SA 3.0 | 2007-01-10 | a long glass wall, stone panels, clerestory and eave |
| concourse-pylons-2023.jpg | [McCormick Place North and South Buildings, Martin Luther King Drive, Near South Side, Chicago, IL (54202818457).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_North_and_South_Buildings,_Martin_Luther_King_Drive,_Near_South_Side,_Chicago,_IL_%2854202818457%29.jpg) | Warren LeMay from Chicago, IL, United States | CC BY-SA 2.0 | 2023-11-04 12:04 | Concourse north wall with stone fins, curved roof, five pylons |
| mccormick-place-sign-2023.jpg | [McCormick Place North and South Buildings, Martin Luther King Drive, Near South Side, Chicago, IL; November 2023 (; November 2023 (54204005794).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_North_and_South_Buildings,_Martin_Luther_King_Drive,_Near_South_Side,_Chicago,_IL;_November_2023_%28;_November_2023_%2854204005794%29.jpg) | Warren LeMay | CC BY-SA 2.0 | 2023-11-04 | McCORMICK PLACE sign on a viaduct, clerestory and eave brackets (corner not settled) |
| king-dr-bridge-2023.jpg | [McCormick Place North and South Buildings, Martin Luther King Drive, Near South Side, Chicago, IL; November 2023 (; November 2023 (54202825027).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_North_and_South_Buildings,_Martin_Luther_King_Drive,_Near_South_Side,_Chicago,_IL;_November_2023_%28;_November_2023_%2854202825027%29.jpg) | Warren LeMay | CC BY-SA 2.0 | 2023-11-04 | curved glass bridge over King Dr, stone pier |
| concourse-south-entrance-2023.jpg | [McCormick Place North and South Buildings, Martin Luther King Drive, Near South Side, Chicago, IL; November 2023 (; November 2023 (54203997183).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_North_and_South_Buildings,_Martin_Luther_King_Drive,_Near_South_Side,_Chicago,_IL;_November_2023_%28;_November_2023_%2854203997183%29.jpg) | Warren LeMay | CC BY-SA 2.0 | 2023-11-04 | Concourse end, glass link, the South's concave glass and stone podium |
| pylons-2023.jpg | [McCormick Place North and South Buildings, Martin Luther King Drive, Near South Side, Chicago, IL; November 2023 (; November 2023 (54203717666).jpg](https://commons.wikimedia.org/wiki/File:McCormick_Place_North_and_South_Buildings,_Martin_Luther_King_Drive,_Near_South_Side,_Chicago,_IL;_November_2023_%28;_November_2023_%2854203717666%29.jpg) | Warren LeMay | CC BY-SA 2.0 | 2023-11-04 | stone and glass pylons, Concourse, South frontage |

## Not used

- (v2; exterior photos were found for v3, above.) No exterior photo of Lakeside Center turned up in the categories fetched; its look is still v1's (dark glass, black
  roof and trusses). Flickr was not searched.
- Steven Vance's undercroft photos (`refs/mccormick-place-station/private/`) were not in this checkout; the corridor
  rule comes from the film's code (`COVER_UP`, `OVER_TRACKS`).

Nothing outside MODELING.md's allowed list was used.

## Approved for the build (Steven, 2026-12-23)

Approved: all 12 details, including the five gateway pylons and the King Drive bridge, and the flicker fixes. Check first that the film's own footbridges (cab-ride.js) don't double items 1 and 12. If the budget runs short, drop 11's trailers, then 8's planting. The full list is `refs/DETAILS-2026-12-23.md`.

## v3 (2026-12-23): the 12 approved details, built

- **Result:** 57,311 triangles, 21 materials (v2: 17,157 and 13); `--check --tier M` passes. Exports and options are unchanged, plus
  `king` (pylons, footbridge, sign) and `trailers`. `mccormickPlaceSite()` now also returns the five bays, the Concourse's west
  canopy, the Sky Bridge's deck and pavilion, and the pylons, so the city layer's boxes there go without a change to the film.
- **No doubled bridges:** the film's own footbridge code (`skybridge(b)`, floor at 8 m) draws nothing here: both OSM Sky Bridge
  boxes are inside this model's site, and the city files have no box for the King Drive bridge.
- **South Building:** the photos (south-1, king-dr-bridge-2023) show the near-black banded glass only on the concave north-west
  corner. Along King Drive it's pale panels under a dark clerestory, so it's built that way.
- **The McCORMICK PLACE sign** hangs on the south side of the Stevenson Expressway's overpass over King Drive at 25th St, facing
  south, on a tube between two pylons. Settled on Mapillary (image by glendachagas, 2019-12-14; facts only, nothing saved) with
  mccormick-place-sign-2023.jpg. Its size, height and exact place are by eye. The overpass itself isn't drawn.
- **Lakeside's truss** is 5.5 m deep, scaled roughly from two photos (v2 assumed 3.2 m).
- **A v2 bug fixed:** `bar()` wound its faces inside out, so masts, mullions and bands showed their far sides.
- **Simplified:** the North roof's white end is flat at 29.6 m (LiDAR: a dip to 28.6 m, then up to 29.7 m).
- **Assumed:** fin, mullion, column, bracket and truss spacings; the Sky Bridge's side glazing; the footbridge's floor (11.6 m); the
  thickness and columns of every deck; the podium's openings; the cooling plant's height (39 m; the LiDAR there reads 39-45 m);
  planting, planters, small rooftop units; skylight counts; which docks have trailers; light grime on walls and roofs.

## Version 3 approved (Steven, 2026-12-23)

Steven looked at the before-and-after sheets and approved it. Ready for the models gallery update (`model-library/TODO.md` item 23).
