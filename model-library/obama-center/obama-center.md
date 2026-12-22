# The Obama Presidential Center: reference images

The sources behind `model-library/obama-center/obama-center.js`: the Obama Presidential Center in Jackson Park, 6001-6121 S Stony Island Ave
(Tod Williams Billie Tsien Architects with Interactive Design Architects; opened June 19, 2026). The module's coordinates
are meters from the film's origin, or from `OBAMA_CENTRE` (-87.585879, 41.786262, the Museum tower) when that is passed:
x east, z south.

The module was written before the reference-folder rule, and nothing it used was saved. This folder was put together
afterward, on November 27, 2026, from the sources its header names. **Which Commons photographs the original modeler
looked at is not recorded.** The header says "photographs of the finished tower on Wikimedia Commons (April-June 2026)".
Commons has eight exterior photos from that window (searched: "Category:Barack Obama Presidential Center" and its
subcategories "Construction of..." and "Grand opening of...", and a geosearch within 500 m of `OBAMA_CENTRE`): two by
Claire Fridkin (April 18) and six by AlphaBeta135 (June 19). The six that show the tower are saved here; the other two
show the parking-garage entrances, not the tower. Commons also has photos from outside that window: Kidfly182's two of
the shell under construction (February 18, 2026), and Another Believer's series "Chicago, Illinois (2026) - 409" to
"- 465" (September 26, 2026). They aren't saved here, since they fall outside the header's April-June window.

Everything without an open license (the PD ordinance file and the ASCE article's photographs and diagram) is in
`private/` (gitignored).

## Notes: the tower and plaza rebuilt (December 22, 2026)

Only the Museum tower, the plaza and the trees are new. The Forum, the Library, the terrace, the garden pavilion and Home Court
keep their shapes; they now take the scene's light (they used to be painted with fixed light), and the terrace moved 5 cm off the
Library's wall, which it flickered against. The older notes below say what the first version took from each source.

**From the drawings** (PD-07.2 to 07.5, scaled at 0.25 ft to a pixel): 118 ft square at the crease, 84 ft up; 3.4 m of lean to the
roof (219 ft) and 1 m to the ground; the south-west facet (its peak 105 ft up; 19 ft and 37 ft along the crease) and the wall across
the corner under it; the north-west facet; the south-east cut and ledge; the north-east notch; every window, the tall south glass,
the art-glass window, the ribbed panels, the west entrance panel, the ground-floor glass; the berm's height at the east face (23 ft).

**Checked against photos.** `refs/fit_photos.py` works out a photo's camera from corners of the tower. Root-mean-square misfit, in photos
1125-1500 px wide: from the south-west plaza 3 px, from the south 5, from the north-east 9, from the west 17, from the east 17 (866 px
wide; read off a small copy). From the photos rather than the drawings: the notch's rim, 1.4 m lower (44.6 m); the ribs running the
full height of their panels; the north entrance as a glass box standing out from the wall; the lower part's stone close in tone.

**The letters** are the 19 lines in `WORDS`, 24 capitals drawn from strokes and stretched to fill each line, 34 cm deep, over a recess
1.7 m deep. Real words are an exception the user approved, because the letters are the architecture.

**Assumed:** how deep the openings are; the bronze doors' divisions; the roof's plant boxes and hatch path (the skylight is on the
drawings, its panes aren't); dim panes behind the letters; the exact places and sizes of planters, trees, tables, chairs, benches,
lamp posts, bollards, low walls and paving slabs (a few metres either way); the beds west and north of the tower; the stair and bank
beside the Library, simplified; the berm's slope, walls and kerb away from the tower; the shrubs. The art glass is a plain abstract
of soft patches, not the artwork. The ground's elevation in the sidecar (179.0 m NAVD88) comes from "+8'-0\" CCD" on the drawings.

**Left out:** the sunken courtyards, a small door and a louvre on the drawings' north and east faces, signs, the paths in the park.

**The user's own photos** (May 25 to November 8, 2026), in `private/photos/`, were for looking only: o1, o3, o7-o10, o18, o19, o24-o26,
o32, o33, o36, o38. Nothing from them is copied here.

**Stills:** the file names in `stills/` date from the first version, and the views changed: 01 from the north-west, 02 the notch, 03
a planter and the arch, 04 the plaza from the tower's top, 05 the letters and the facet, 06 the south face from the plaza, 07 the
aerial from the south-west, 08 the south-east side. The `in-film-*`, `export-preview`, `obama-center` and `sheet` pictures show the old model.

## Notes: the berm and the planted roofs (December 22, 2026, second pass)

- **The berm** now comes down to the map's flat ground (y = 0) by itself on every open side, on a wavering outline; its green pales to
  the Development Map's park colour (#d3e5c5) and fades out (a second, transparent grass material). Two walls remain: one running east
  from the north entrance, as in o18 and o19, which ends where the lawn outside has climbed to its top, and one along the plaza, from
  the south elevation. Neither stands above the ground it holds. A flat lawn lies before the north entrance.
- **The roofs** of the Forum, the Library and the garden are painted as plans: muted sedum and grasses, pale paths, paved terraces, a
  pale stone rim, a few low stone-edged beds with shrubs. **Assumed:** where each path, terrace and bed lies; o32 and o33 show the look,
  and the model's simple roof shapes can't hold the real layout. Shapes unchanged.
- **The low buildings' glass** is a calm blue-grey with a soft painted sky, close to the tower's.
- To stay under the triangle cap: rounder parts of the planters, bollards and arch have fewer sides, and the planters fewer shrubs.
- Stills: 09 the berm from the northeast, 10 the roofs from above, 11 the whole from the southwest.

## Openly licensed (in this folder)

All six are Wikimedia Commons originals reduced to 1600 px on the long side (from Commons' 1920 px thumbnails).

### fridkin-2026-04-18-west-face-from-stony-island.jpg
- **Source:** Wikimedia Commons, "File:Barack Obama Presidential Center April 2026 01.jpg",
  https://commons.wikimedia.org/wiki/File:Barack_Obama_Presidential_Center_April_2026_01.jpg (original 4525 x 6237;
  uploaded April 20, 2026 by Veggiegalaxy).
- **Author / license:** Claire Fridkin ("own work"); CC BY-SA 4.0.
- **Date:** April 18, 2026 (camera date), two months before the opening, with construction fencing still up.
- **What it shows:** the Museum's west face from Stony Island Ave, looking east: the face widest part way up and leaning
  in toward both the roof and the ground; the big triangular facet at the south-west corner under the letter screen; the
  letter screen across the upper south (right) end of the west face; one punched window at the upper north end; the tall
  recessed panel with the west entrance at its north end at the ground.
- **Taken for the model:** a check of the lean and the corner facet against the PD elevations; where the screen sits on
  the west face; the punched window. (It may have been the "April" in the header's "April-June".)

### alphabeta135-2026-06-19-west-elevation.jpg
- **Source:** Wikimedia Commons, "File:Obama Center west elevation - Chicago, IL - June 2026.jpg",
  https://commons.wikimedia.org/wiki/File:Obama_Center_west_elevation_-_Chicago,_IL_-_June_2026.jpg (original 4467 x 6700;
  uploaded June 20, 2026).
- **Author / license:** AlphaBeta135; CC BY 4.0.
- **Date:** June 19, 2026 (opening day).
- **What it shows:** the same west face from Stony Island Ave, finished: the letter screen sharp enough to read, starting
  "YOU ARE AMERICA" and ending "IMPROVE THIS GREAT" in 19 lines; the punched window; the south-west facet; the recessed
  ground-floor panel; the figured grey granite in tall courses.
- **Taken for the model:** the 19 lines of the letter screen and how the words break on the west face (the first half of
  each entry in `WORDS`; checked line by line against this photo on November 27, 2026); the punched window's place; the
  lean and the facet; the granite's figure.

### alphabeta135-2026-06-19-south-elevation-opening-day.jpg
- **Source:** Wikimedia Commons, "File:Obama Center south elevation (opening day) - Chicago, IL - June 2026.jpg",
  https://commons.wikimedia.org/wiki/File:Obama_Center_south_elevation_(opening_day)_-_Chicago,_IL_-_June_2026.jpg
  (original 4428 x 6641).
- **Author / license:** AlphaBeta135; CC0 (public domain dedication).
- **Date:** June 19, 2026 (opening day).
- **What it shows:** the south face from above the plaza, looking north: the letter screen across the upper west part of
  the face, 19 lines from "UNCONSTRAIN" to "NATION OF OURS"; the tall frosted-glass light-box slot over the plaza entrance
  (the "MUSEUM" sign beside the doors); the south-west facet at the left; the ribbed bas-relief running up the south-east
  corner at the right; the stepped top at the north-east behind; the Forum's roof terrace at the right.
- **Taken for the model:** the second half of each line of `WORDS` (checked line by line on November 27, 2026); the
  light-box slot's place and proportions over the entrance; the bas-relief's place at the south-east corner.

### alphabeta135-2026-06-19-south-elevation-opening-day-2.jpg
- **Source:** Wikimedia Commons, "File:Obama Center south elevation 2 (opening day) - Chicago, IL - June 2026.jpg",
  https://commons.wikimedia.org/wiki/File:Obama_Center_south_elevation_2_(opening_day)_-_Chicago,_IL_-_June_2026.jpg
  (original 4592 x 6887).
- **Author / license:** AlphaBeta135; CC0.
- **Date:** June 19, 2026.
- **What it shows:** nearly the same view as the one above, a little farther back and to the west, so the south-west
  facet is seen more nearly edge-on and the Forum's terrace and the plaza show more fully.
- **Taken for the model:** a second check of the facet, the slot and the bas-relief; the plaza between the Museum and the
  Forum.

### alphabeta135-2026-06-19-south-elevation-plaza-view.jpg
- **Source:** Wikimedia Commons, "File:Obama Center south elevation, plaza view - Chicago, IL - June 2026.jpg",
  https://commons.wikimedia.org/wiki/File:Obama_Center_south_elevation,_plaza_view_-_Chicago,_IL_-_June_2026.jpg
  (original 2253 x 3380).
- **Author / license:** AlphaBeta135; CC BY 4.0.
- **Date:** June 19, 2026.
- **What it shows:** the south face from the ground in the John Lewis Plaza: the same features, plus the plaza's paving
  (light granite with darker bands) and the Forum's edge at the right.
- **Taken for the model:** the slot and the entrance at eye level; the plaza's paving.

### alphabeta135-2026-06-19-east-elevation.jpg
- **Source:** Wikimedia Commons, "File:Obama Center east elevation - Chicago, IL - June 2026.jpg",
  https://commons.wikimedia.org/wiki/File:Obama_Center_east_elevation_-_Chicago,_IL_-_June_2026.jpg (original 4592 x 6888).
- **Author / license:** AlphaBeta135; CC BY 4.0.
- **Date:** June 19, 2026.
- **What it shows:** the east face from the park, looking west up the slope: the ribbed bas-relief over the south (left)
  part of the face; four punched windows of different sizes; the stepped volume at the north-east corner at the top
  right; the lean; the granite.
- **Taken for the model:** the bas-relief's extent at the south-east corner; the punched windows' places; the stepped
  volume (added December 2026).

### fridkin-2026-04-18-from-japanese-garden.jpg
- **Source:** Wikimedia Commons, "File:Barack Obama Presidential Center from a distance.jpg",
  https://commons.wikimedia.org/wiki/File:Barack_Obama_Presidential_Center_from_a_distance.jpg (original 4586 x 6731).
- **Author / license:** Claire Fridkin ("own work"); CC BY-SA 4.0.
- **Date:** April 18, 2026.
- **What it shows:** the top of the tower through bare trees from the Japanese Garden (Garden of the Phoenix) on Wooded
  Island, to the south-east: the letter screen at the left, the stepped top at the right.
- **Taken for the model:** at most a check of the silhouette from a distance. Listed for completeness, as one of the two
  April photos.

## Private (in `private/`, not committed)

### private/PD1409.pdf and private/pd1409-2021-02-10-sheets-pd-07.1-to-07.8.pdf
- **Source:** City of Chicago, Department of Planning and Development, Planned Development No. 1409 file,
  https://gisapps.chicago.gov/gisimages/zoning_pds/PD1409.pdf (130 pages, scanned; downloaded November 27, 2026). Its
  table of contents: the site plan approval of August 21, 2023 (pages 2-32), the minor change of May 10, 2023 (33-63),
  the minor change and site plan approval of April 29, 2021 (64-100), and the ordinance adopted May 23, 2018 (101-130).
  The second file is pages 81-88 cut out of the first.
- **Author / license:** City of Chicago; sheets by Tod Williams Billie Tsien Architects | Partners and Interactive Design
  Architects (IDEA) for the Barack Obama Foundation; no open license stated.
- **Date:** sheets PD-07.1 to PD-07.8 are stamped "Revised February 10, 2021" (introduced January 17, 2018; Plan
  Commission May 17, 2018).
- **What it shows:** PD-07.1, the whole campus from Stony Island looking east (west elevation), the Museum marked "219'
  building height"; PD-07.2 to 07.5, the Museum's north, west, south and east elevations, each marked "219' building
  height" (scale bars 0-25-50-100 ft; 07.3 marked 1" = 50'), labeled stone, window, ornamental screen, skylight and
  entrance; PD-07.6 and 07.7, the Forum's four elevations; PD-07.8, the Library's north and west elevations, marked "36'
  building height". The 2021 refinements table (pages 71-72) says the Forum went from 38 ft to 22 ft and the Library
  from 38 ft to 36 ft. The 2023 site plan (page 5) gives the Program, Athletic and Activity Center a maximum height of
  50 ft. The 2018 ordinance (pages 118-121) shows the Museum at 235 ft, and its sheet PD-08.1 (page 128) has the
  "Representative Museum Building Tower Level Plan".
- **Taken for the model:** every height (the Museum 219 ft to its roof, the Forum 22 ft, the Library 36 ft, Home Court
  50 ft at most) and the Museum's shape (widest about 83 ft up, leaning in to about 97 ft at the roof and 105-109 ft at
  the ground; the facets).
- **Notes:** the header puts these sheets "in the 2023 minor-change file", but they're in the April 29, 2021 section of
  the combined PD file (PDF pages 81-88). The 2023 sections carry a re-revised PD-07.1 (May 8 and July 28, 2023, by
  Moody Nolan, for the athletic center) but not PD-07.2 to 07.8. The tower level plan's dimension strings are too faint
  in the scan to confirm the header's "120 ft square", and the measurements off the elevations (83, 97, 105-109 ft) weren't
  re-taken for this file.

### private/asce-bird-2025-12-30-tower.jpg, asce-bird-2025-12-30-letters-close.jpg
- **Source:** ASCE Civil Engineering Source, T.R. Witcher, "Concrete and historic words shape the soon-to-open Obama
  Presidential Center", June 8, 2026,
  https://www.asce.org/publications-and-news/civil-engineering-source/article/2026/06/08/concrete-and-historic-words-shape-the-soon-to-open-obama-presidential-center
  (images `obama-center-20251230_132123208_ios-resized.jpg` and `obama-presidential-center-20251230_141932776_ios-resized.jpg`
  in the article's image folder; 2100 x 2618 and 1500 x 2291, kept as published).
- **Author / license:** Chris Bird, TYLin; (c) 2026 American Society of Civil Engineers; all rights reserved.
- **Date:** December 30, 2025 (from the file names).
- **What they show:** the tower with its letter screen from below; the letters close up.
- **Taken for the model:** nothing directly. Saved because the article is a source.

### private/asce-fine-concrete-corner-letter-screen.jpg and asce-fine-concrete-letter-panel-diagram.png
- **Source:** the ASCE article above (images `obama-presidential-center-img_7623-resized.jpg` and
  `obama-presidential-center-letter-screen-diagram-resized.png`).
- **Author / license:** courtesy of Fine Concrete LLC; all rights reserved.
- **What they show:** the letter screen at the corner; a diagram of the screen's 39 panels in color.
- **Taken for the model:** nothing directly. The panel diagram shows how the screen wraps the corner.

## Not images, but sources for the text

- **OpenStreetMap,** through the Chicago Cityscape CLI (`cli/overpass.php`); (c) OpenStreetMap contributors, ODbL.
  Checked November 27, 2026; the versions then current (all edited June 20 to July 3, 2026):

  | Way | Name in OSM | Tags | Version |
  |-----|-------------|------|---------|
  | 1434240394 | Obama Presidential Center Museum | building, 9 levels, 1 underground; 6001 S Stony Island | v19, 2026-07-03 |
  | 1434240395 | The Forum | amenity=community_centre, building=no; 6011 S Stony Island | v26, 2026-06-23 |
  | 1531754627 | Chicago Public Library Obama Presidential Center Branch | amenity=library, location=underground; 6021 S Stony Island | v4, 2026-06-23 |
  | 1528631087 | The Eleanor Roosevelt Fruit & Vegetable Garden | leisure=garden, layer 1 (the Library's roof garden) | v3, 2026-06-22 |
  | 1510607941 | Nancy Pelosi Garden Pavilion (alt. Garden Classroom) | building=pavilion, layer 1 | v8, 2026-06-22 |
  | 1463249421 | Home Court | building, leisure=sports_centre; 6121 S Stony Island | v12, 2026-06-23 |
  | 1531768697 | Main Court | leisure=sports_hall, basketball | v1, 2026-06-23 |
  | 1530944181 | Woman's Garden | leisure=park | v2, 2026-06-20 |
  | 1510670285 | Great Lawn | landuse=grass, leisure=park | v2, 2026-06-20 |

  Taken for the model: every footprint and position; the plaza as the space left between the Museum, the Forum, the
  Library and the street.
- **Pentagram,** "The Obama Presidential Center", https://www.pentagram.com/work/the-obama-presidential-center (Michael
  Bierut, partner; with Britt Cobb, Martin Azambuja, Tamara McKenna; architects Tod Williams Billie Tsien; undated;
  (c) Pentagram). The installation is titled *Words of Hope*: 103 words in 458 letters 4 ft 4 in tall (the equivalent of
  5,350-point Gotham Bold), cast in concrete in 39 panels a foot deep, wrapping the tower's upper south- and west-facing
  corners. Taken: the word and letter counts, the letter height, the typeface's weight, which corner it wraps. (Pentagram
  calls the stone New Hampshire granite; ASCE says Canadian. The model doesn't depend on it.)
- **ASCE Civil Engineering Source,** June 8, 2026 (above). The screen's two elevations "approximately 84 feet tall and 67
  feet wide"; 39 panels 20-30 ft tall and 9-13 ft wide; letters about 1 ft deep, 52 molds from 24 letters (no X or Q);
  the "225-foot main tower"; the cladding Tapestry and Kitledge granites from A. Lacroix Granit in Canada, most pieces
  "about 9 feet, 4 inches tall and 3 inches thick" in widths from 2 ft to 4 ft 6 in. Taken: the screen's size, the 225 ft
  figure, the 9 ft 4 in courses.
- **The Obama Foundation,** "The Power of 'We'", https://www.obama.org/visit/museum/exterior/ ((c) 2026 The Barack Obama
  Foundation). The full text on the tower, from the 2015 "You Are America" speech at Selma ("You are America.
  Unconstrained by habit and convention. ..." to "... to continually try to improve this great nation of ours"); letters
  5 ft tall, in ultra-high-performance concrete from 52 molds. Taken: the words in `WORDS`, and the 5 ft figure the header
  sets against Pentagram's 4 ft 4 in.
- **Cook County's 2022 LiDAR** (ISGS image services `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022`,
  https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/; public data, flown in spring 2022). Sampled with
  `identify` on November 27, 2026: the surface model reads 566.6 ft (NAVD88) at `OBAMA_CENTRE`, against 589.5 ft at the
  Home Court site, so the tower's site was a pit about 23 ft deep and nothing stood there yet. That's why no height in
  the module is measured. (The construction photos on Commons from 2022, e.g. TonyTheTiger's "22021105 Barack Obama
  Presidential Center.jpg" of November 5, 2022, show the same: foundations, no tower.)
