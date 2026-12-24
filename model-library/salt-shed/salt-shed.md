### Salt Shed v3 (2026-12-06): stage and sign, searched again, unchanged

- Searched again for openly licensed photos of the Fairgrounds stage and the "SALT SHED" sign on the Packaging Building.
  Commons (a 600 m geosearch and a "Salt Shed" text search) and Flickr (CC BY, BY-SA, CC0, PDM) had none. Openverse
  now needs an API key (401).
- Cook County's CookOrtho2025 failed again (HTTP 500, then a timeout), so the stage's position and footprint are still
  unmeasured.
- `model-library/salt-shed/salt-shed.js` is unchanged: the stage's place, size and design, and the sign's letters, stay assumed as in v2.
  Counts unchanged.
- Standalone stills: `model-library/salt-shed/stills/1-4`. The film stills made with `tools/stills.mjs` on the droplet came out
  blank (t = 228 and 233 black, 231.5 white), so the film frame wasn't checked.
- Next sources: a newer NAIP (2023 or later) or a working CookOrtho2025 for the stage. For the sign, a photo needs
  Steven's OK (news photos go in `private/`).

### Salt Shed v4 (2026-12-23): rebuilt on the corrected plan

- **Built:** all 12 approved details (`refs/DETAILS-2026-12-23.md`). 26,324 triangles, 32 materials. The check passes at tier M with no
  flicker and no floating pieces.
- **Plan:** `refs/osm-outline-over-v4-plan.png` is the model from above with OpenStreetMap's outlines (magenta) over it. By eye they
  agree to about 1 m. The kept East Shed frame, the conveyor and the pavilion aren't in OpenStreetMap as buildings; NAIP 2023 places them.
- **Changed from the list:**
  - The name is 13.4 m long, not about 15 m: worked out from the perspective of the WBEZ photo, with the four posts 4.2 m apart. Its
    frame bends up about 1.2 m at the middle.
  - The conveyor pier is 15 m tall, read from the 2026 PD's east elevation (the list had it assumed).
  - The Girl was redrawn (yellow hair, the umbrella behind her, a white canister) after Chicago YIMBY's photo 9443. The slope's top edge
    stops 6.5 m short of the south gable, and the monitor's bare bay is 5.8 m long, both estimated from the same photo and NAIP.
  - v3's made-up murals on the west wall are gone; soft washes of color stand for the real ones.
- **Assumed:** the stage's clear height (12.5 m), wings and equipment; the bridge's height and slope; the garage's height (6.2 m eaves,
  8.8 m ridge); the porch's floor, ramp and steps; the exact places of windows and doors; the gallery's details; roof units' heights;
  plants, tents, tables and crates; the letterforms.
- **Left out:** the 2026 PD changes that may not be built, vehicles, and the flag on the tall block.
- **Film:** `saltShedSite` is now one ring round the whole property, from Elston's planted islands to the dock. Every OpenStreetMap building
  in `city-wide.js` and `city-additions.js` that touches it is dropped by the film's existing hook, so none cuts into the model. Best
  seen at about t = 241.3.
- **Private photos:** WBEZ, Chicago YIMBY and GBD Magazine photos were looked at only. The side-by-sides that contain them are in
  `private/ref-views/`.

### osm-outline-over-v4-plan.png
- **Source / license:** my own render of the model with OpenStreetMap's outlines, (c) OpenStreetMap contributors, ODbL.

## v4 research (2026-12-23): the shed is 88 m long, and the grounds from the air

Research only; `salt-shed.js` is unchanged. All coordinates are meters from `SALT_SHED_CENTRE`, x east, z south.

**The north-south error in v1-v2.** The ISGS image server widens a box asked for in degrees so that its pixels are square
in degrees. A raster laid over the box that was asked for is then squeezed north-south by cos(latitude), about 0.745.
Asked again and placed by the GeoTIFF's own extent, the 2022 LiDAR agrees with OpenStreetMap and with NAIP 2019, 2021, 2023
and 2025. Heights are unaffected. That the earlier plot was made this way is inferred from the numbers (68.4 / 0.745 = 92 m;
tan 10.16 degrees x 0.745 = tan 7.6 degrees), not checked in the old script. `lidar-plan-shed-frame.png`,
`lidar-section-along.png` and `lidar-2022-north-buildings.png` shouldn't be used for north-south positions.

| Part | Model v3 | Measured (NAIP 2023, OSM, LiDAR 2022) |
|---|---|---|
| Shed's ends (z) | -33.7 to 33.6 | about -22 to 66.5 |
| Shed's axis, east of south | 10.16 degrees | about 7.6 degrees |
| "MORTON SALT" (z) | from the north end, 0.8 to 54.3 m along | about -17 to 46 |
| The motto; the Girl (z) | as above | about 15 to 48; about 51 to 60 |
| Stage canopy | s 36, t 15-28 | x 28 to 48, z 37 to 51 (OSM "Stage": 20 x 13.5 m) |
| Kept East Shed trusses | two, at t 31 and 35.5 | a frame over x 22 to 46, z 53 to 66, up to 12.6 m |
| Tall block | x -22.4 to 5.4, z -62.5 to -47.8 | west bay x -22.5 to -16.7, z -62 to -42; the rest x -16.7 to 5.4, z -58 to -42 |
| Fairgrounds | a lawn | concrete paving |

Also from NAIP 2023: ductwork and units on the low roof (x -17 to 5, z -39 to -22), the dark roof deck (x 5 to 27, z -41 to -23),
the conveyor pier (x 20 to 28, z -28 to -23) and its bridge east to x 48, the ribbed-roof pavilion (about x 46 to 60,
z -23 to -9, turned about 25 degrees), the garage (x 42 to 63, z -93 to -72, and x 50 to 61, z -72 to -60), the dock edge
(about x 70 at z -10 to x 61 at z 66).

### naip-2023-07-10-salt-shed.jpg
- **Source / license:** USDA NAIP, item il_m_4108703_se_16_030_20230710_20240209 (0.3 m), through Microsoft's Planetary Computer; public domain.
- **What it shows:** the venue as rebuilt, 190 x 210 m centered on `SALT_SHED_CENTRE`, north up, 0.1 m a pixel (resampled).
- **Taken for the list:** the positions above.

### naip-2025-08-03-salt-shed.jpg
- **Source / license:** as above, item il_m_4108703_se_16_060_20250803 (0.6 m); public domain. Same frame, 0.15 m a pixel.
- **What it shows:** the stage in the same place two years later, and a dark enclosure or shade on the east wing's roof.

### private/pd1493-2026-*.jpg and private/pd1493-2021-*.jpg
- **Source:** City of Chicago, Planned Development 1493, https://gisapps.chicago.gov/gisimages/zoning_pds/PD1493.pdf: pages 12-14
  (minor change of July 2, 2026: site plan revised June 26, 2026; Packaging Building elevations) and 53-54 (shed elevations, R2 and
  Lamar Johnson Collaborative, City Council Journal, February 26, 2021). No open license stated.
- **What they show:** the site plan with the riverwalk, the river trees and the viewing platform; the tall block's brick west bay with
  almost no openings above a band of paired windows, its other walls marked "existing CMU"; the canopies; the shed's four sides.

### Checked and not used
- Cook County's `CookOrtho2025`: the certificate check failed, and it was not bypassed.
- Commons "Postalservicesaltshed.jpg" and "...1.jpg" (September 2023, CC BY-SA 4.0): close-ups of a performer, nothing of the stage's structure.
- Flickr under open licenses: only untitled event photos by number (November 5, 2025), not opened.

# The Salt Shed: reference images

The images behind `model-library/salt-shed/salt-shed.js`: the Morton Salt Company's West Shed Building, 1357 N Elston Ave (Graham, Anderson,
Probst & White, 1929-30), now the indoor venue of The Salt Shed. The module's coordinates are meters from `SALT_SHED_CENTRE`
(-87.659204, 41.90618): x east, z south. The plots below use the shed's own frame instead: s across it (east-north-east) and
t along it (south-south-east, 10.16 degrees east of south).

Only two photographs turned up under open licenses: one on Wikimedia Commons, from 2004, before the venue, and the 2019
NAIP aerial. Commons has no photograph of the shed since the 2021-22 re-roofing (a geosearch within 600 m, and the
categories "Morton Salt" and "Salt storage buildings in the United States"). So every photograph of the building as it is
now is in `private/` (gitignored), with the landmark designation report, which carries no open license.

## Openly licensed, and my own plots (in this folder)

### morton-salt-from-elston-2004-cosmo1976.jpg
- **Source:** Wikimedia Commons, "File:Morton Salt.jpg", https://commons.wikimedia.org/wiki/File:Morton_Salt.jpg
  (original 2304 x 1728, reduced to 1600 px).
- **Author / license:** Cosmo1976; CC BY-SA 3.0.
- **Date:** May 1, 2004 (per the description; the file's camera date says 2013).
- **What it shows:** the shed's west side from across Elston, looking north-east: the sign as painted in the 1980s (script
  "Morton Salt", the motto, the Girl at the south end), the monitor with its row of small windows and ventilators, the
  brick wall over the concrete, the tall brick south end.
- **Taken for the model:** the monitor's proportions against the roof; the walls' split, concrete below and brick above;
  the south end in brick. (Not the sign: it was repainted in 2021-22.)

### naip-2019-08-02-morton-salt.jpg
- **Source:** USGS, The National Map, NAIP Plus image service,
  https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer (tile m_4108703_se_16_060_20190802),
  exported at 0.5 m and enlarged 3 times; north up.
- **Author / license:** USDA Farm Service Agency, National Agriculture Imagery Program; public domain (US government).
- **Date:** August 2, 2019.
- **What it shows:** the whole complex from above: the Packaging Buildings at the north, the West Shed (white roof, the
  dark monitor with its skylights down the middle) and the East Shed beside it, the dock, the parking lot and the
  dealership's flat roof south of the sheds.
- **Taken for the model:** a check of the footprint. The shed's ends are where the LiDAR puts them (its south end at the
  parking lot's north edge); OpenStreetMap's way 1316824002 runs on over the parking lot.

### lidar-plan-shed-frame.png
- **Source:** Cook County 2022 LiDAR (ISGS image services `Elevation/IL_Cook_DSM_2022` and `Elevation/IL_Cook_DTM_2022`,
  https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/) and the 2017 flight (`Elevation/IL_Cook_DSM_2018`),
  fetched with `exportImage` at 0.5 m over the block on November 27, 2026, resampled at 0.2 m into the shed's frame.
  Outlines: OpenStreetMap through the Chicago Cityscape CLI, November 2026.
- **Author / license:** my own plot of public data; the OpenStreetMap data is (c) OpenStreetMap contributors, ODbL.
- **What it shows:** the surface model less the street grade (179.8 m NAVD88), spring 2022 beside 2017, with the model's
  roof edges, ends and monitor walls (black) and OpenStreetMap's buildings (white; way 1316824002 in magenta). In 2017 the
  East Shed stands beside the West Shed; in spring 2022 the West Shed's east slope is stripped to its purlins and only the
  East Shed's south end is left.
- **Taken for the model:** the footprint: the long sides, the ends (east-west, 33.7 m north and 33.6 m south of the
  center), the monitor's line; the place of the kept East Shed trusses (t = 29 to 37). It also shows that OpenStreetMap's
  "The Shed" has its west wall right but its ends 10 m (north) and 30 m (south) too far south.

### lidar-section-across.png
- **Source / license:** as above; my own plot.
- **What it shows:** the median of the surface model across the shed (t = -28 to 28), 2017 and 2022, against the model's
  section.
- **Taken for the model:** every height: eaves 5.45 m at the roof's edge, the slope (0.868 rise to 1, 41.0 degrees; the
  2022 west slope within 0.03 m of the model), the monitor 7.0 m wide meeting the roof at 15.9 m, its eaves at 18.25 m and
  ridge at 19.65 m (2017; in spring 2022 its roof was being rebuilt), and the roof's edges 31.1 m apart.

### lidar-section-along.png
- **Source / license:** as above; my own plot.
- **What it shows:** the surface model along the shed (s = -10, -6 and 0), 2017 and 2022.
- **Taken for the model:** the ends: the north end where the roof meets the Packaging Buildings' 5.4 m roof, the south
  end at the parking lot; the monitor stopping short of the south end in 2017 (the bare bay).

## Private (in `private/`, not committed)

### private/ccl-2021-morton-salt-designation-report.pdf
- **Source:** City of Chicago, Commission on Chicago Landmarks, "Morton Salt Company Warehouse Complex, 1357 North Elston
  Avenue", Landmark Designation Report (final recommendation adopted April 1, 2021),
  https://www.chicago.gov/content/dam/city/depts/zlup/Historic_Preservation/Publications/Morton_Salt_Company_Warehouse_Complex.pdf
  (chicago.gov refused the request, so it came through the Internet Archive's copy of August 25, 2026).
- **Author / license:** City of Chicago, Department of Planning and Development; no open license stated.
- **What it shows:** the complex's history, description and photographs (2018-2020), the architects (Graham, Anderson,
  Probst & White), dates (permits April 1929, completed 1930, contractor J. B. French & Co.), the structure (steel trusses,
  concrete lower walls clad in brick above, a raised monitor with clerestory windows, Johns-Manville Transite roofing), the
  sign's history (on the west side of the roof since 1930; "Morton's Salt" to "Morton Salt" in the late 1960s, the Girl
  added in the 1980s), the East Shed and conveyor torn down in 2020, and the protected features (all exterior elevations
  and rooflines, the West Shed's interior, the painted sign on its west elevation, the East Shed's remaining trusses, the
  conveyor's steel supports). Designated June 25, 2021.
- **Taken for the model:** which building it is and its names; the dates, architects and structure; that the sign is on
  the west slope; that East Shed trusses remain.

### private/ccl-2021-site-plan-on-1938-sanborn.jpg
- **Source:** the report above, page 4: the complex drawn over the 1938 Sanborn fire insurance map.
- **Author / license:** City of Chicago (the map, Sanborn Map Co.); no open license stated.
- **What it shows:** the buildings by number: No. 7, the West Shed, "102 x 2?6" (the length's middle digit is illegible),
  No. 8, the East Shed, 82 ft wide, with "Remaining East Shed Trusses" marked at its south end; the Packaging Buildings and
  the garage; the conveyor supports; the rail spur along Elston.
- **Taken for the model:** the width (102 ft; the LiDAR gives 31.1 m over the eaves); the ends drawn square to the street
  grid, which the LiDAR confirms; where the kept trusses stand. (The LiDAR makes the shed 68.4 m, 224 ft, long.)

### private/ccl-2021-gapw-1929-shed-section.jpg
- **Source:** the report above, page 9: Graham, Anderson, Probst & White's cross-section of the shed, 1929 (trusses T-11 and
  T-12).
- **Author / license:** as above.
- **What it shows:** the concrete walls, the steep steel trusses up to the raised monitor (vertical walls, a low gable,
  the conveyor gallery inside).
- **Taken for the model:** the form of the section (fitted to the LiDAR for the numbers); the trusses' triangulated webs,
  as the pattern for the kept East Shed trusses.

### private/yimby-crawford-2022-01-dscf9436.jpg, -9439.jpg, -9442.jpg, -9443.jpg, -9444.jpg
- **Source:** Chicago YIMBY, "Morton Salt Logo Reappears at Former Factory Grounds in West Town", January 23, 2022,
  https://chicagoyimby.com/2022/01/morton-salt-logo-reappears-at-former-factory-grounds-in-west-town.html
  (images https://chicagoyimby.com/wp-content/uploads/2022/01/DSCF9436.png, DSCF9439.png, DSCF9442-1.png, DSCF9443-1.png,
  DSCF9444-1.png), reduced to 1600 px.
- **Author / license:** Jack Crawford for Chicago YIMBY; all rights reserved.
- **Date:** January 2022, just after the new roof and sign went up.
- **What they show:** 9436 and 9439, the Packaging Buildings on Elston with the shed's north end and new roof beyond;
  9442, the whole west slope straight on from across Elston; 9443, the south end close up (the Girl, the stepped brick
  parapet, the monitor ending at a bare rusted frame); 9444, the south part of the slope from the south-west.
- **Taken for the model:** the roof's color (white panels) and the sign's colors (navy letters, the Girl in yellow under a
  lavender umbrella); the sign's layout, read from 9442 with its perspective worked out (camera about 40 m from the eaves):
  "MORTON" 0.8-35.5 m and "SALT" 38.2-54.3 m from the north end, 6.7-14.2 m up the slope; the motto 28.1-54.7 m, 3.3-5.9 m
  up; the Girl 57-67 m, 1.2-14.8 m up; the letterforms (heavy, oblique capitals); the white monitor face; the parapet's steps
  and the open bay; the corrugations.

### private/yimby-crawford-2021-09-drone-from-north.jpg
- **Source:** Chicago YIMBY (the same article and "New Roof Takes Shape At Former Morton Salt Factory in West Town",
  November 8, 2021), image
  https://chicagoyimby.com/wp-content/uploads/2021/09/Photo_1080296018_DJI_594_jpg_9110224_0_202195155224_photo_original.jpeg,
  reduced to 1600 px.
- **Author / license:** Jack Crawford for Chicago YIMBY (drone); all rights reserved.
- **Date:** September 5, 2021 (from the file name).
- **What it shows:** the complex from above the north, looking south-south-east: the West Shed with its old sign on the west
  slope and its east slope stripped, the monitor down its whole length, the Packaging Buildings, the garage, the dock, the
  river, and the dealership's flat roof beyond the shed.
- **Taken for the model:** the shed's length against the Packaging Buildings; the monitor running to the north end.

### private/gbd-steinbrecher-2021-west-roof-from-elston.jpg and gbd-steinbrecher-2021-roof-panels-removed.jpg
- **Source:** GBD Magazine, "The Salt Shed..." (October 2023), https://gbdmagazine.com/salt-shed-adaptive-reuse/ (images
  https://gbdmagazine.com/wp-content/uploads/2023/10/salt-shed-Steinbrecher_Morton_11.jpg and _10.jpg), reduced to 1600 px.
- **Author / license:** Sandra Steinbrecher; all rights reserved.
- **Date:** fall 2021, during the re-roofing.
- **What they show:** the west slope from high up across Elston, with the old sign still on and the east slope down to its
  rusted frame, the low concrete and brick walls end to end; and the old corrugated Transite panels coming off.
- **Taken for the model:** the walls (concrete with joints, a brick band, the eave line); the steel frame's rusted color
  (for the bare bay and the East Shed trusses). The article also names Kingspan for the new roof and HBRA Architects (Aric
  Lasher) as the renovation's architect.

### private/gbd-druding-fairgrounds-east-gallery.jpg
- **Source:** GBD Magazine, as above (image .../salt-shed-Josh-Druding-05.jpg), reduced to 1600 px.
- **Author / license:** Josh Druding; all rights reserved.
- **What it shows:** the Fairgrounds during a concert, looking south from the north end: the gallery along the shed's east
  side (dark steel, two levels, a canopy with lights), the stage, the skyline.
- **Taken for the model:** the gallery's form: columns, an upper deck with a railing, a canopy, running nearly the shed's
  length.

### private/gbd-de-la-piedra-east-shed-trusses.jpg
- **Source:** GBD Magazine, as above (image .../salt-shed-courtesy-venue-Elizabeth-De-La-Piedra-01.jpg), reduced to 1600 px.
- **Author / license:** Elizabeth De La Piedra, courtesy of the venue; all rights reserved.
- **What it shows:** from the gallery looking south: a rusted conveyor pier carrying the new black steel bridge, the
  Fairgrounds and the stage, and beyond it, to the right, a kept East Shed truss (an A-frame with a monitor on top) over a
  brick wall; the gallery's pale canopy at the right edge.
- **Taken for the model:** the kept trusses' shape and color and the brick stub under them; the canopy's color.

### private/cac-druding-fairgrounds-gallery-night.jpg
- **Source:** Chicago Architecture Center, "The Salt Shed",
  https://www.architecture.org/learn/resources/buildings-of-chicago/building/the-salt-shed/ (1600 px from its image CDN).
- **Author / license:** Josh Druding; all rights reserved.
- **What it shows:** the Fairgrounds at dusk from the north end, the gallery at the right (the upper deck, its railing,
  the canopy, the pale roof slope above).
- **Taken for the model:** the gallery's railing and canopy; that the east slope is pale like the west.

### private/wbez-jackson-2024-06-01-from-elston-nw.jpg and wbez-jackson-2024-06-06-fairgrounds.jpg
- **Source:** WBEZ, "What's that building? The Salt Shed", June 24, 2024,
  https://www.wbez.org/architecture/2024/06/24/whats-that-building-the-salt-shed (images 20240601-wbez-saltshed-kj-001.jpg and
  20240606-wbez-saltshed-kj-002.jpg), reduced to 1600 px.
- **Author / license:** K'Von Jackson for WBEZ; all rights reserved.
- **Date:** June 1 and June 6, 2024 (from the files' metadata).
- **What they show:** the venue's entrance in the Packaging Buildings and the shed's west side looking south along
  Elston (the white roof with its navy letters, the white monitor face, the north gable in white panels, the concrete wall
  with murals and doors); and the Fairgrounds from the gallery, looking south to the stage.
- **Taken for the model:** that the roof is still white with navy letters in 2024 (not white letters on a dark roof); the
  murals and doors along Elston; the north gable's white panels; the stage south of the shed.

### private/wbez-morton-salt-west-side-pre-2015.jpg
- **Source:** the WBEZ article above (image .../98c9e7292c1f20c2959a1af21b110cd0, 1200 x 900).
- **Author / license:** credited to WBEZ, undated (Morton still at work, so before 2015); all rights reserved.
- **What it shows:** the west side with the 1980s sign, the monitor with its windows and ventilators, the brick south end.
- **Taken for the model:** a check of the monitor's height against the roof and of the south end.

## v2 (November 28, 2026): the brick block with the name, and the Fairgrounds' stage

Steven's two screenshots (`private/steven-id-north-building-aerial.png`, `private/steven-id-outdoor-stage.png`, license
unknown) were used only to identify which building and which stage he meant, and which face of the building carries the
sign (the north one). Nothing was measured or copied from them.

Openverse (Flickr and Wikimedia Commons, licenses CC0, PDM, CC BY, CC BY-SA; queries "salt shed chicago", "saltshed",
"morton salt chicago", "salt shed fairgrounds", "the salt shed", "salt shed stage", "salt shed concert", "salt shed
wintrust", "morton salt building", tags "saltshed", November 28, 2026) and a Commons search turned up no openly licensed
photograph of the "SALT SHED" / "WINTRUST" sign or of the Fairgrounds' stage from outside; the openly licensed Salt Shed
photos are concert shots indoors (Ryan Dickey, CC BY 2.0) and one of the shed from Elston (Joseph Blewitt, July 5, 2023,
CC BY 2.0, https://www.flickr.com/photos/94352294@N07/53074352364; not saved, nothing new taken from it). Post-2022 aerials:
Cook County's `CookOrtho2025` image server timed out twice; USGS NAIP Plus serves only 2019 here; USDA's NAIP service
refused the connection. So the stage's position is assumed.

### flickr-senor-codo-2007-north-building-billboard.jpg
- **Source:** Flickr, "Morton's Ghost In The Machine", https://www.flickr.com/photos/21787159@N00/351441618 (the 1024 px
  size, https://live.staticflickr.com/157/351441618_477b1d1177_b.jpg).
- **Author / license:** Señor Codo; CC BY-SA 2.0.
- **Date:** about January 2007 (from the photo's Flickr id; the page wasn't checked for the exact date).
- **What it shows:** the Packaging Buildings' four-story brick block from Elston, looking east over the rail spur: dark
  red-brown brick with pilasters and metal downspouts, a light coping, few windows up high, a billboard on a steel frame on
  the roof (Morton's "See all her changes" campaign), the conveyor gallery to the shed at the right.
- **Taken for the model:** the brick and the pilasters, the coping, and that a sign stands on a steel frame on the roof.

### lidar-2022-north-buildings.png
- **Source / license:** the 2022 LiDAR grid above (ISGS `IL_Cook_DSM_2022`, 0.5 m), less the street grade (179.8 m), my own
  plot at 0.25 m in meters from `SALT_SHED_CENTRE` (x east, z south; 1 m color bands, 2 m blue to 22 m red), with the film's
  OpenStreetMap building outlines (magenta).
- **Taken for the model:** the brick block's footprint (x -22.4 to 5.4, z -62.5 to -47.8) and heights (roof 15.4 m median,
  parapet 16.0 m, the west bay 16.2-16.9 m), the wings (north 8.8 m, east 8.7 m, the one-story wing 5.5 m to the shed).

## v3 search (2026-12-06): the Fairgrounds stage and the "SALT SHED" sign

Nothing new found, so nothing was added and the model was not changed. Searched:
- Wikimedia Commons: a geosearch within 600 m of `SALT_SHED_CENTRE` (32 files; the only one of the venue is still
  "File:Morton Salt.jpg", 2004), and a full-text search for "Salt Shed" (82 hits: New York's DSNY Spring Street shed and
  others, none in Chicago). The Wikipedia article "The Salt Shed" uses only Morton_Salt.jpg.
- Flickr, limited to CC BY, CC BY-SA, CC0 and Public Domain Mark: "salt shed chicago" (one unrelated hit),
  "\"salt shed\" elston" (none). The concert photos the venue's name turns up (Andy Eclov's, July 2024, and others) are
  all rights reserved, close-ups of performers.
- Openverse's API now answers 401 (it needs a key), so it couldn't be searched again.
- Cook County `CookOrtho2025` exportImage: HTTP 500, then a 90 s timeout. Not tried a third time.

## Decisions (Steven, 2026-12-23)

- The next build may use the saved WBEZ, Chicago YIMBY and GBD Magazine photos in `private/` as private reference. Never publish them.
- Mapillary is allowed for this review round, facts only (the film's `refs/MAPILLARY.md`).

## Approved for the build (Steven, 2026-12-23)

Approved: all 12 details. Leave out the 2026 PD changes that may not be built. The sign goes on the Elston side. If the budget runs short, drop 12, then simplify 11. The full list is `refs/DETAILS-2026-12-23.md`.

## Version 4 approved (Steven, 2026-12-23)

Steven looked at the before-and-after sheet and approved it. Ready for the models gallery update (`model-library/TODO.md` item 23).
