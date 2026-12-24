# Target at Division and Larrabee: reference images

The images behind `model-library/target-division/target-division.js`: Target store T-2613, "Chicago Division", 1200 N Larrabee St (600 W Division St).
The module's own coordinates are meters from `TARGET_DIVISION_CENTRE` (-87.64424, 41.90427), x east and z south.

**Removed on 2026-11-27.** The first version also used eight Google Street View captures (August 2026), a Google Maps
satellite capture and two Google Maps 3D captures, and a YoChicago construction photograph (July 8, 2013). They were removed
under Steven's rules that Google Maps is not an allowed source and that YoChicago's photographs are not; the files are in
`~/.Trash/target-division-google-captures-2026-11-27/`. Everything read from them (the sedum beds, the roof's color, the
facade colors, signs, window positions, the screening's and piers' rhythm, the red strips) was re-sourced from the files
below or is listed as assumed in the module's header.

No openly licensed photo of this store turned up. Wikimedia Commons had none (a geosearch within 400 m of the store, and the
"Target stores in Illinois" category), and neither did KartaView. No photograph of the store by Daniel Schell turned up
either: Chicago YIMBY's media library (searched for "Target", "Larrabee", "Division Street", "Cabrini" and his name) has his
Halsted Pointe construction photographs of August and October 2026, which don't show the store, and web searches for his
Flickr found nothing of it.

## Own work and public-domain data (in this folder)

### lidar-heights.png
- **Source:** Cook County 2022 LiDAR, ISGS image services `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022`
  (https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/), sampled with `getSamples` on a 1 m grid
  (199 x 167 points) on November 26, 2026.
- **Author / license:** my own plot (made for this project) of public data.
- **What it shows:** the DSM less the street grade (180.5 m NAVD88, the DTM along Division and Larrabee) over the block,
  north up, with the model's outline in white (walls, north block, bays, pylon). The dashed beds are the first version's
  (since replaced from NAIP, below).
- **Taken for the model:** every height and edge. Main roof 13.3-14.0 m (falling north), parapets 14.4-15.3 m, north block
  20.0 m with a 1.2-1.8 m parapet, ledge and north-east roof 13.3 m, brick bays 10.7 m, Division canopy 4.2 m, pylon 20.9 m;
  the corners of the walls (+-0.5 m); the setback of the north block; the 25 rooftop units.

### osm-outline.png
- **Source:** OpenStreetMap through the Chicago Cityscape CLI (`cli/overpass.php`), November 26, 2026: way 243831261
  (Target), landuse 1168444261, driveways 830804366 and 830804367, the streets and neighbors.
- **Author / license:** my own plot. The data is (c) OpenStreetMap contributors, ODbL.
- **What it shows:** OSM's Target outline (red) against the model's LiDAR outline (black), the first version's sedum beds
  (dashed), the two garage driveways (blue), and the `targetDivisionSite()` ring (green), north up.
- **Taken for the model:** a cross-check of the footprint. OSM's jogs on Division match the bays and recesses. The driveways
  place the garage entrances (Division at Howe St, x = -54; Larrabee at z = -42). It also shows that the site ring covers the
  OSM building, which the film draws as city-wide.js building i = 36023.

### cook2025-roof.jpg, cook2025-outlines.jpg
- **Source:** Cook County's 2025 orthophoto, `CookOrtho2025` image service
  (https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer), `exportImage` in EPSG:3435, extent
  1171564.1, 1908220.9 to 1172132.9, 1908684.7 (returned exactly as asked), 1734 x 1414 px, 0.1 m a pixel; fetched
  December 23, 2026. The second file adds OpenStreetMap's outline (red) and the model's four wall corners (cyan).
- **Author / license:** Cook County GIS; public imagery. The outline is (c) OpenStreetMap contributors, ODbL.
- **What it shows:** the roof, the canopies' tops, the sidewalks, planters, trees and driveways in 2025, north up.
- **Taken for the model (version 2):** the beds' true sizes, the rooftop units' fans, pads and pipes, the canopies'
  dark tops, the planting. No gray patch shows east of the north block, unlike NAIP 2019.

### survey_2026-12.py
- **Source / license:** my own script (December 23, 2026) over ISGS's `IL_Cook_DSM_2022`, requested in EPSG:3435 and placed by
  the extent returned.
- **What it shows:** the model isn't squeezed: about 99 x 138 m in the LiDAR against 98 x 138 m on the west and north sides,
  and the same shape as OpenStreetMap. The LiDAR sits up to about 1 m south and 0.4 m east of the model, a shift of the whole
  building, probably the datum.

### naip-2019-08-02-roof.jpg
- **Source:** USDA National Agriculture Imagery Program, tile m_4108703_se_16_060_20190802 (0.6 m), through USGS's
  `USGSNAIPPlus` image service, `exportImage` with bbox -87.6453,41.9036,-87.6432,41.9049 (returned extent -87.6453 to
  -87.6432, 41.90338 to 41.90512), 1400 x 1160 px, WGS84; fetched November 27, 2026:
  https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer
- **Author / license:** USDA Farm Production and Conservation Business Center; public domain.
- **Date:** acquired August 2, 2019.
- **What it shows:** the store's roof from above, north up: the six sedum beds, the light gray membrane, the rooftop units,
  and a gray patch around the units east of the north block.
- **Taken for the model:** the beds (traced by color at the half-maximum edges, then registered to the LiDAR by matching 15
  rooftop units: shift 3.1 m east and 0.2 m south, residual 0.4 m; the north block's beds shifted 4.5 m, the same building
  lean scaled to its 20 m roof), including the strip beside the eastern bed; the gray patch; the membrane's color (median
  227/223/220) and the sedum's (153/143/116).
- **Not used:** Cook County's `CookOrtho2025` was allowed too, but the county's image server returned errors (HTTP 500,
  then timeouts) on November 27, 2026, so no crop was taken from it.

## Private (in `private/`, not committed)

### private/nbc-2013-store-opening.jpg
- **Source:** NBC News photo gallery "Infamous Chicago housing project reborn",
  https://www.nbcnews.com/news/photo/infamous-chicago-housing-project-reborn-flna8C11362073
  (image: https://media-cldnry.s-nbcnews.com/image/upload/t_fit-760w,f_jpg,q_auto:best/streams/2013/October/131009/8C9317464-131009-cabrini-target.jpg)
- **Author / license:** NBC Chicago; all rights reserved.
- **Date:** published October 9, 2013 (the week the store opened).
- **What it shows:** the corner of Division and Larrabee from across the intersection (from the south-east, looking
  north-west): the red box, the two-story curtain wall, the red canopy over the corner entrance, the pylon, gray ribbed
  panels on Larrabee; down Division, the tan brick bays and the canopy.
- **Not used since December 23, 2026** (Steven: too old). Everything the first version took from it now comes from Mapillary's
  2018 street photos (below) or is marked assumed in the module's header.

### private/pd1183-ordinance-and-exhibits.pdf
- **Source:** City of Chicago, Business Planned Development 1183, https://gisapps.chicago.gov/gisimages/zoning_pds/PD1183.pdf
  (25 pages: the May 21, 2012 minor change, and the City Council journal of July 28, 2011, pages 5484-5505, with the
  statements, bulk table and exhibits); fetched November 27, 2026.
- **Author / license:** City of Chicago (Department of Housing and Economic Development; the drawings by Applied Engineering
  Services, Ltd., McHenry, Illinois, April 27, 2011, revised July 21, 2011); a public record, no license stated.
- **Taken for the model:** statement 11 (a green roof on 50% of the net roof area, about 49,296 sq ft; LEED); the bulk table
  (157,339 sq ft site, FAR 1.7, at least 312 parking spaces; the minor change: 361); the minor change's list (the corner
  lobby reconfigured, the corner canopy lowered, the "tower/sign holder" thinned, a stair near the south-west corner, the
  Division driveway moved about 3 ft east).

### private/pd1183-roof-plan.png
- **Source:** page 18 of the PDF above (journal page 5498, "Roof Plan"), rendered at 110 dpi.
- **What it shows:** three green-roof beds of 80 x 134 ft (10,720 sq ft each) on the sales roof and two of 126 x 68 ft
  (8,568 sq ft each) on the stock roof; total 49,296 sq ft.
- **Taken for the model:** that the roof is green and roughly how much of it; the beds as built (NAIP) differ in number and
  size (about 53,800 sq ft).

### private/pd1183-elevation-south.png, private/pd1183-elevation-west.png, private/pd1183-elevation-north.png
- **Source:** pages 19-21 of the PDF above (journal pages 5499-5501: front/south, left/west, rear/north elevations), rendered
  at 300 dpi and cropped to the drawings.
- **What they show:** the materials by name: metal screening (C-1, C-20) at the garage level; metal panel (C-20); Brick-1
  and Brick-2; precast concrete (C-10, C-13, C-14, C-40); EIFS (C-1, C-10) with a "T.O. paint transition" at 135'-8"; storefront
  glazing; metal canopy; "EIFS blade" (the pylon); a bullseye on the north face near the north-east corner. Levels:
  first floor 100'-0", second floor 116'-6" to 118'-6", top of face brick 133'-4" to 135'-8", top of parapet 149'-6" and
  170'-0".
- **Taken for the model:** the garage screening; the metal panel above the bays on Division; the bays and the north-east
  corner in two bricks; EIFS over a precast base (to the second floor, 5.6 m) on the north and west, in two shades split at
  10.9 m; the north face's bullseye about 5 m from the corner. The color codes are not explained, so the colors are assumed.

### private/pd1183-elevation-east.png
- **Source:** page 22 of the PDF above (journal page 5502, "Right/East Elevation"), rendered at 130 dpi, December 23, 2026.
- **What it shows:** Larrabee's front: the brick bay's three windows, unevenly spaced (two near its south end, one near its north
  end), the screening north of it, the garage opening at the north end. In the model since version 2, but for the screening:
  the 2018 photos show ribbed metal with a dark slot there.

## Not images, but sources for the text
- Target press release, October 18, 2012: https://corporate.target.com/press/release/2012/10/target-to-open-new-store-in-chicago (about 190,000 sq ft, opening October 2013).
- DNAinfo, October 8, 2013: https://www.dnainfo.com/chicago/20131008/old-town/new-target-store-unveiled-as-anchor-near-old-cabrini-green ("three-story", 1200 N Larrabee).
- City Council journal for PD 1183, July 28, 2011 (applicant Target Corporation; 1200-1232 N Larrabee St and 600-646 W Division St), and the Plan Commission agenda of July 21, 2011. The ordinance PDF is now in `private/` (above).

## Decisions (Steven, 2026-12-23)

- Don't use the 2013 NBC photo: it is too old. Take the colors, the red entrance box, the glass above it, the canopy edges and the pylon's face
  from newer sources (Mapillary is allowed for this round, facts only), and mark as assumed whatever they don't show.

## Mapillary, both street fronts (2026-12-23)

Looked at in the public viewer, not saved: a run by lvl5 east along Division St (August 23, 2018) and one by cscafeord for Clark Street
Coffee south along Larrabee St (November 15, 2018), https://www.mapillary.com/app/?lat=41.9042&lng=-87.6433&z=18. Check each image's
license; facts only (the film's `refs/MAPILLARY.md`). Credit: Street-level reference: Mapillary contributors (CC BY-SA). These replace the NBC photo.

- Corner of Division and Larrabee: a two-story glass wall on Division, tall narrow panes between silver mullions with a pale green spandrel
  band, on a low red-brown brick base with a pale stone cap. Above it a plain bright red box, which also comes down the Larrabee side and
  overhangs the entrance there with a tan soffit.
- Canopies: a silver-gray metal edge with a bright red underside and small downlights, not a red edge. One wraps the corner; another runs the
  length of the Division front west of the glass, on broad gray piers with round concrete feet.
- West of the glass on Division: a tall cream paneled pylon with horizontal joints and the store's own bullseye and name near its top;
  a red strip at its foot. Then the brick bay: light tan brick above the canopy, darker red-brown brick below, narrow full-height
  windows, a horizontally ribbed gray metal band along the top with the pharmacy's red sign, and ribbed metal between the bays.
- Larrabee, south to north: the entrance under the red box (address numerals on the glass, bollards, brick plinths); ribbed gray metal,
  full height; then a long brick wall, tan above and red-brown below, with two full-height windows at its south end, their lowest panes
  covered with red and white graphics.
- Sidewalk: young street trees in grates on Division, trees in planted beds on Larrabee, tall black street lamps.
- Not seen: the garage entrances, and the west and north walls.
- The module's header also cites YoChicago for a fact. It isn't an allowed source: drop it, or find the fact elsewhere.

## Approved for the build (Steven, 2026-12-23)

Approved: all 12 details, with colors and fronts from the Mapillary notes above. If the budget runs short, drop 11's planting. The full list is `refs/DETAILS-2026-12-23.md`.

## Version 2 (built December 23, 2026)

31,349 triangles, 12 materials, 210 instances (version 1: 511 and 5). The painted 4096 px atlas is gone: fronts are now real geometry
with recessed windows, screening and garages, over small tiled textures. All 12 approved details are in.

- **Beds, units, pipes, pads, hatches, canopy tops, planting, cabinets, aprons:** placed from `refs/cook2025-roof.jpg`; NAIP 2019 is no
  longer used, and its gray patch is gone.
- **Mapillary, looked at again (not saved; licenses of the single images not checked):** mly_ord01 west along Division St (July 3, 2018), and
  lvl5 on Division St and north along Larrabee St (August 23, 2018). New facts: Division's ribbon window and 4 broad piers are there as built;
  the garage level on Larrabee north of the brick bay is ribbed metal with a dark slot under a gray beam (not PD 1183's screening); a
  narrow red strip runs up the wall south of the garage entrance; the brick at the north-east corner has a red base; the pylon's
  joints are horizontal.
- **Left out:** the pharmacy's sign, the garage's own signs on Larrabee (a hanging bullseye and parking sign, letters over the entrance),
  the window graphics (plain red panes instead), street lamps.
- **Assumed:** colors of the west and north walls and the block above; all recess depths; doors; the piers' exact places and the two east
  of the second bay; the staining's pattern and grime; pipe heights; units' sides; cabinets' height and color; plant species and
  sizes; five trees in Division's six grates (the 2025 image shows about four); bollards.
- **Exports** are unchanged. `targetDivisionSite()` now reaches the curbs (about x -71 to 77.5, z -56 to 57), so the film's own trees don't stand
  among the model's.

## Version 3 approved (Steven, 2026-12-23)
