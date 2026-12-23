- **Daley Center: the Chicago Picasso added** (2026-12-14, models droplet, Dev Map; `model-library/daley-center/daley-center.js`, option
  `picasso`, default true). Public domain in the U.S. (Letter Edged in Black Press, 1970), so drawn from 12 Commons
  photos: the face, the neck and bell, the spine, two crescent wings splayed 31 degrees, and the saddle-shaped shoulders, all
  as 10 cm extrusions of their outlines in the tower's `corten` material; 26 instanced rods across the wings' openings;
  a granite base 13.5 by 10.5 m, 0.45 m above the plaza. Position from OSM way 124865476, moved 0.75 m east to where
  the 2022 LiDAR sees the base and steel; height the published 15.2 m (the DSM's best return is 11.8 m on thin plates).
  +1,960 triangles (10,744 in all), no new materials; footprints, site and other exports unchanged. No Chrome on the
  droplet: built and exported in Node (`model-library/daley-center/refs/node-build.mjs`, paving untextured in that GLB), stills from
  a PIL renderer (`render.py`), and **scene-lint didn't run** (it stalled without Chrome), so lint it on the Mac. OSM puts
  the Eternal Flame at local [48.6, 43.9], not the model's assumed [-2, 52]; moved there on 2026-12-23, with its square
  fence, after the County's 2025 aerial (CookOrtho2025, looked at only) showed it at [49.5, 43.9].
- **Daley Center: Picasso and plaza revised** (2026-12-13, Mac, Steven's review of the droplet stills). From 18 more
  Commons photos (`model-library/daley-center/refs/more/`): the shoulders plate is also the slide, its low edge on the granite base
  3.3 m in front of the spine, rising north at 38 degrees, its top edge two tall rounded lobes 4.95 m high, with
  straight edges flaring to the base's corners (`PIC_SLIDE`, `PIC.shoulders`); the wings lean forward, their tops near
  the spine meeting above the face, their feet at the back on the lobes, splayed 36 degrees (was 31); the face redrawn
  (a flat-topped brow with pointed ends, a straight nose 1.2 m wide, a rounded tip), and the eye (an almond ridge with
  two pupils) and the nostrils are raised attachments, not holes. Granite now looks like granite: a speckled texture,
  UVs in metres on every block (`Batch.box`). Benches: rough slabs on two blocks with the gap under. The pedway stairs'
  well is drawn facing in only (`Batch.quad`), so nothing below the plaza can show outside the opening. 11,932
  triangles, 21 materials (GLB export in Chrome, paving textured). Stills and GLB in `model-library/daley-center/stills/v2/`.

# Daley Center and Daley Plaza: sources

Model: `model-library/daley-center/daley-center.js` (slug `daley-center`), made 2026-12-12 for Chicago Cityscape's Real-Time Development Map.
Nothing outside MODELING.md's allowed list was used (no Google Maps in any form, no Nearmap, no Mapillary).

## Data

| File | Source | License | What the model took |
|---|---|---|---|
| `osm.json` | OpenStreetMap via `cli/overpass.php --json` (bbox 41.8830,-87.6316 to 41.8849,-87.6290; building, highway, leisure, landuse, fountain, water, natural=tree) | ODbL, (c) OpenStreetMap contributors | Tower footprint (way 64888389), curbs (block outline 1053110466, street centrelines), fountain (132454529), planting beds, 18 trees, pedway stairs |
| `lidar-grid.csv`, `lidar-grid.py`, `lidar-heights.png` | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DTM_2022` and `Elevation/IL_Cook_DSM_2022` image services, 2 m grid | public | Street grade 180.75 m NAVD88; plaza +0.1-0.15 m; main roof 192.7 m; rooftop blocks +5.1 m; tree heights; 4 extra trees |
| `commons.json` | Wikimedia Commons API search "Daley Center plaza Chicago" | - | The list the photos were picked from |

## Photos (about 1600 px on the long side)

| File | URL | Author | License | Date | Shows | Took |
|---|---|---|---|---|---|---|
| `wm-1.jpg` | https://commons.wikimedia.org/wiki/File:20110713_08_Daley_Center_Plaza_(6346581782).jpg | David Wilson | CC BY 2.0 | 2011-07-13 | The fountain in use, granite benches, plaza trees | Pool with low granite rim and jets in a grid |
| `wm-2.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Daley_Center_(960426572).jpg | Upsilon Andromedae | CC BY 2.0 | 2007-06-06 | South face from the plaza | Three bays on the long side, columns full height, dark top floors |
| `wm-3.jpg` | https://commons.wikimedia.org/wiki/File:Daley_Center_Chicago.jpg | TonyTheTiger (en.wikipedia) | Public domain | - | Whole tower from the south-east | Proportions, dark mechanical floors at the top, bronze glass |
| `wm-4.jpg` | https://commons.wikimedia.org/wiki/File:Richard_J._Daley_Center,_Chicago_Loop,_Chicago,_Illinois_(9181641122).jpg | Ken Lund | CC BY-SA 2.0 | 2013-06-27 | Clark St looking north, the tower's west end at right | Column taper and colour |
| `wm-5.jpg` | https://commons.wikimedia.org/wiki/File:Richard_J._Daley_Plaza.jpg | Daniel Schwen | CC BY-SA 4.0 | 2009-04-18 | Panorama of the south face from Washington St | Lobby height (1.45 floors), spandrel 42% of a floor, 8 panes per bay, lobby mullions, planters and benches, paving |
| `wm-6.jpg` | https://commons.wikimedia.org/wiki/File:View_from_Washington_St._showing_portion_of_Richard_J._Daley_Civic_Center_and_plaza,City_Hall_to_left_-_Chicago_City_Hall,_121_North_LaSalle_Street,_Chicago,_Cook_County,_IL_HABS_ILL,16-CHIG,94-3.tif | HABS (Library of Congress) | Public domain | 1960s-70s | West end and plaza from Washington St | Recessed lobby under the frame, fountain jets |

## The Chicago Picasso (added 2026-12-14)

The sculpture (untitled, Pablo Picasso, 1967) is in the public domain in the U.S. (Letter Edged in Black Press v. Public
Building Commission, N.D. Ill. 1970), so it is drawn as faithfully as the photos allow. Nothing outside MODELING.md's
allowed list was used.

| File | Source | License | What the model took |
|---|---|---|---|
| `picasso.ql` | Overpass QL for `sudo /usr/local/bin/overspan` (tourism=artwork and historic=memorial, bbox 41.8830,-87.6312 to 41.8846,-87.6292) | ODbL, (c) OpenStreetMap contributors | Way 124865476 "Chicago Picasso" (10.4 m by 6.4 m, centre local [26.6, 41.9]); also seen: node 13196100903 (its braille model), way 145625872 (Miró's Chicago, across Washington St), way 1175466045 (Eternal Flame, centre local [48.6, 43.9]) |
| `picasso-lidar.py`, `picasso-lidar.json` | 2022 Cook County LiDAR, ISGS `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022`, plus `IL_Cook_DEM_2018`, 1.5 m grid round the OSM centre | public | Granite base 13.5 m by 10.5 m, 0.6 m above the street, 0.75 m east of the OSM centre; steel 0.75 m east; highest DSM return 11.8 m (thin plates missed; the height is the published 15.2 m) |
| `picasso-commons.py`, `picasso-commons.json` | Wikimedia Commons API search "Chicago Picasso Daley Plaza sculpture", openly licensed JPEGs only | - | The list below |
| `sheet.py` | contact sheets for viewing photos and stills | - | - |

| File | URL | Author | License | Date | Shows | Took |
|---|---|---|---|---|---|---|
| `picasso-1.jpg` | https://commons.wikimedia.org/wiki/File:The_Chicago_Picasso_sculpture_at_Daley_Plaza,_Chicago.jpg | Frank Buchalski | CC BY 2.0 | 2004-02-17 | Side view (from the east) | Wing crescent, its depth, the spine, the face's offset in front, the base plate |
| `picasso-2.jpg` | https://commons.wikimedia.org/wiki/File:Chicago-_Picasso_sculpture,_Richard_J_Daley_Ctr_(1068546281).jpg | jetzenpolis | CC BY 2.0 | 2004-10-11 | Close view of the rods and a wing | Rods parallel across the opening |
| `picasso-3.jpg` | https://commons.wikimedia.org/wiki/File:Downtown-chicago-picasso-sculpture_(6360678643).jpg | Dan DeLuca | CC BY 2.0 | 2011-09-12 | Front from Washington St | Face, neck, shoulders |
| `picasso-4.jpg` | https://commons.wikimedia.org/wiki/File:Daley_Plaza_060716.jpg | JeremyA | CC BY-SA 2.5 | 2006-07-16 | The plaza looking west toward City Hall, the sculpture at right | Position on the plaza, base |
| `picasso-5.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Daley_Center_(960426572).jpg | Upsilon Andromedae | CC BY 2.0 | 2007-06-06 | The tower, the sculpture small at its foot | Scale against the tower (same photo as wm-2) |
| `picasso-6.jpg` | https://commons.wikimedia.org/wiki/File:Washington_Street,_Daley_Plaza,_Picasso_szobra._Fortepan_58107.jpg | Fortepan 58107 | CC BY-SA 3.0 | 1973 | The sculpture from Washington St, early | Base plate (unchanged since) |
| `picasso-7.jpg` | https://commons.wikimedia.org/wiki/File:031508_-_Daley_Plaza_-_Chicago_(2336620104).jpg | southie3 | Public domain | 2008-03-15 | Close front view | Face outline, eyes, nostrils, neck knobs |
| `picasso-8.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Picasso_Night.jpg | Bait30 | Public domain | 2017-08-13 | Front at night | Wings and shoulders in silhouette |
| `picasso-9.jpg` | https://commons.wikimedia.org/wiki/File:Picasso_Chicago_060409-2.jpg | JeremyA | CC BY-SA 2.5 | 2006-04-09 | Three-quarter view from the front | Wing splay, the rod lattice where both wings overlap, shoulders |
| `picasso-10.jpg` | https://commons.wikimedia.org/wiki/File:Picasso_Chicago.jpg | Bruce Marlin | Public domain | 2006-04-19 | Three-quarter view | Side profile of the base plate |
| `picasso-11.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Picasso_(September_2024)_2_(54285583332).jpg | Nairn McWilliams | CC BY-SA 2.0 | 2024-09-27 | Side view | Wings' outline, the base today |
| `picasso-12.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Blackhawks_-_Chicago_Picaso_(4838269639).jpg | Jeramey Jannene | Public domain | 2010-04-14 | Straight front (with a Blackhawks helmet, 2010) | All front-view widths and heights, scaled to 15.2 m; the helmet ignored |

Some photos were saved at their original size where Commons gave no 1600 px thumbnail (up to 1920 px).

## More photos (2026-12-13, Mac; for the slide, the face, the wings, the benches and the granite)

Saved in `more/` at 1280 px from Wikimedia Commons (`more/commons-more.json` has every file's page, author, license and date).

| File | URL | Author | License | Date | What the model took |
|---|---|---|---|---|---|
| `more/m-01.jpg` | https://commons.wikimedia.org/wiki/File:20071027_Chicago_Picasso_with_kids.JPG | TonyTheTiger at English Wikipedia | Public domain | 2007-10-27 | The slide and lobes from the front, children climbing |
| `more/m-02.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_MG_4128_(6176191689).jpg | EightySixFilms from Chicago, USA | CC BY 2.0 | 2011-07-11 03:02 | Granite benches: rough slabs on two blocks |
| `more/m-03.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Picasso_(September_2024)_3_(54286467021).jpg | Nairn McWilliams | CC BY-SA 2.0 | 2024-09-27 17:23 | Looked at; nothing taken |
| `more/m-04.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Picasso_(September_2024)_4_(54285583397).jpg | Nairn McWilliams | CC BY-SA 2.0 | 2024-09-27 17:25 | From behind: a wing's top near the spine, its foot on the shoulders; the shoulders plate |
| `more/m-05.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Picasso_at_Daley_Plaza,_July_2011_(6176191387).jpg | EightySixFilms from Chicago, USA | CC BY 2.0 | 2011-07-11 03:00 | From the south-west: the slide rising north to the shoulders, the wing |
| `more/m-06.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Picasso,_Loop,_Chicago,_IL.jpg | Bait30 | Public domain | 2017-08-13 21:25:46 | Front, at night: the face (brow, one almond eye, nose, nostrils), lobes and flaring skirt, wing tops meeting |
| `more/m-07.jpg` | https://commons.wikimedia.org/wiki/File:DSC1919_(26731994423).jpg | Boris Kasimov from Toronto, Canada | CC BY 2.0 | 2016-05-21 11:54 | Looked at; nothing taken |
| `more/m-08.jpg` | https://commons.wikimedia.org/wiki/File:DSC1929_(27338413475).jpg | Boris Kasimov from Toronto, Canada | CC BY 2.0 | 2016-05-21 11:56 | Looked at; nothing taken |
| `more/m-09.jpg` | https://commons.wikimedia.org/wiki/File:DSC1938_(27338412135).jpg | Boris Kasimov from Toronto, Canada | CC BY 2.0 | 2016-05-21 11:59 | Looked at; nothing taken |
| `more/m-10.jpg` | https://commons.wikimedia.org/wiki/File:DSC1944_(26731975133).jpg | Boris Kasimov from Toronto, Canada | CC BY 2.0 | 2016-05-21 12:01 | Looked at; nothing taken |
| `more/m-11.jpg` | https://commons.wikimedia.org/wiki/File:Daley_Plaza_20241014_135703_(54069227735).jpg | David B. Gleason from Chicago, IL | CC BY-SA 2.0 | 2024-10-14 13:57 | Side: the slide and the gap under its back |
| `more/m-12.jpg` | https://commons.wikimedia.org/wiki/File:Picasso_(7101354103).jpg | Marlin Keesler from Streamwood, IL | CC BY 2.0 | 2012-04-21 09:24 | Front-east: the slide's low edge on the base, children on it |
| `more/m-13.jpg` | https://commons.wikimedia.org/wiki/File:Picasso_(7101354241).jpg | Marlin Keesler from Streamwood, IL | CC BY 2.0 | 2012-04-21 09:24 | South-east: the slide, the base |
| `more/m-14.jpg` | https://commons.wikimedia.org/wiki/File:Picasso_in_the_Snow.jpg | Dforgue | CC BY-SA 3.0 | 2013-02-04 08:50:31 | Looked at; nothing taken |
| `more/m-15.jpg` | https://commons.wikimedia.org/wiki/File:Picasso_sculpture_(7186062493).jpg | Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China | Public domain | 2012-05-30 06:28 | Looked at; nothing taken |
| `more/m-16.jpg` | https://commons.wikimedia.org/wiki/File:Picasso_sculpture_(7371294844).jpg | Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China | CC BY-SA 2.0 | 2012-05-30 06:40 | Front: the face |
| `more/m-17.jpg` | https://commons.wikimedia.org/wiki/File:Playing_at_the_Picasso_(20019317169).jpg | Marlin Keesler from Streamwood, IL | CC BY 2.0 | 2015-07-31 21:56 | Looked at; nothing taken |
| `more/m-18.jpg` | https://commons.wikimedia.org/wiki/File:Stairs_down_to_Pedway,_Chicago_(52730318979).jpg | Aaron Volkening | CC BY 2.0 | 2022-08-12 15:30 | Pedway stair: speckled granite walls |
