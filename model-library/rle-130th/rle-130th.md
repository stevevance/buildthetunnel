# Reference sources: CTA Red Line Extension, 130th Street station

For `model-library/rle-130th/rle-130th.js`. Collected November 28, 2026. Everything in `private/` is gitignored, because none of it is
openly licensed (CTA and Walsh-VINCI renderings, Nearmap imagery).

## Design (CTA)

| File in `private/` | What it is | Date | Source |
|---|---|---|---|
| `20260618_130TH_STATION_VIS01.jpg` | Aerial of the station, plaza, bus canopy and park-and-ride (3840x2160) | June 18, 2026 (filename) | https://www.transitchicago.com/assets/1/6/20260618_130TH_STATION_VIS01.jpg |
| `20260618_130TH_STATION_VIS02.jpg` | Walk up the plaza to the entrance; the "ALTGELD GARDENS" panel; the red windscreen | June 18, 2026 | https://www.transitchicago.com/assets/1/6/20260618_130TH_STATION_VIS02.jpg |
| `20260618_130TH_STATION_VIS03.jpg` | The entrance and the brick seat terraces | June 18, 2026 | https://www.transitchicago.com/assets/1/6/20260618_130TH_STATION_VIS03.jpg |
| `PH_20250408_130th-Street-Main-Stationhouse_Rev0.jpg` | Earlier stationhouse rendering (superseded) | April 8, 2025 | https://www.transitchicago.com/assets/1/6/PH_20250408_130th-Street-Main-Stationhouse_Rev0.jpg |
| `PH_20250408_130th-Street-Station-Aerial-View_Rev0.jpg` | Earlier aerial (superseded) | April 8, 2025 | https://www.transitchicago.com/assets/1/6/PH_20250408_130th-Street-Station-Aerial-View_Rev0.jpg |
| `boards-20260116.pdf` | Fall station-meeting boards; pages 10-11 are 130th Street (site plan, aerial, stationhouse) | January 16, 2026 (Rev01) | https://lapi.transitchicago.com/assets/1/6/REF_20260116_RLE-Fall-Station-Meeting-Boards_Rev01.pdf |
| `130th-site-plan-20260116.png`, `130th-aerial-rendering-20260116.png`, `130th-site-inset-20260116.png`, `130th-stationhouse-rendering-20260116.png` | Crops of the boards above, page 11 at 150 dpi and page 10 at 100 dpi | January 16, 2026 | (cropped locally) |
| `pr-20250924.pdf` | September 2025 station-plaza community meeting deck (130th: parking, bike storage, bus connections, open 2030) | September 24, 2025 | https://lapi.transitchicago.com/assets/1/6/PR_20250924_RLE-Station-Plaza-Enchantment-FINAL_Rev0.pdf |

All the renderings are listed on CTA's renderings page, https://www.transitchicago.com/rle/renderings/ (checked
November 28, 2026), where the June 2026 images are the newest for 130th Street ("Check out the new station plaza designs"
on https://www.transitchicago.com/rle/whats-new/). Traded reported CTA releasing new station renderings on September 24,
2026. No newer 130th Street images were found on CTA's site, and none on chicago-l.org.

## Site

| File in `private/` | What it is | Date |
|---|---|---|
| `nearmap-20260309-vertical-z18.png` | Cook County's public Nearmap viewer, vertical, zoom 18 (0.446 m/px), centered on stations_cta gid 149 (-87.592941, 41.657425) | Survey of March 9, 2026 (the viewer's default) |
| `nearmap-osm-overlay.png` | The same with OpenStreetMap drawn over it: RLE construction tracks (red), railroads (cyan), streets (blue), buildings (orange); white circle stations_cta, green circle the RLE GTFS stop | November 28, 2026 |

- OpenStreetMap (Chicago Cityscape CLI, November 28, 2026): the RLE's `railway=construction` ways 1523188664,
  1524103136 and 1524103154 give the alignment (24.1 degrees east of south) and the bumper position near E 132nd St.
- Chicago Cityscape `stations_cta` gid 149, "130th Street (RLE, proposed)"; the repo's
  `analysis/redline_extension_gtfs/stops.txt` (41.6585, -87.5918). Both approximate.
- Ground: 2022 Cook County LiDAR, bare-earth DTM (ISGS IL_Cook_DTM_2022): 179.68 m NAVD88 at version 1's origin, 178.58 m
  at version 2's.

## Drawings (version 2, November 28, 2026)

CTA, Red Line Extension Final EIS (August 2022), Appendix F plans and profiles, sheets **CT-1029** and **CT-1030**, as read
into `../rle/DIMENSIONS.md` and `../rle/dimensions.json` (crops in `../rle/private/crops/130th-*`). What version 2 takes
from them:

| Item | Value | How it's used |
|---|---|---|
| Track spacing | yard lead, Track 1, Track 2 13'-0" (3.96 m) apart; Track 2 swings to 35'-2" (10.71 m) from Track 1, 281+00 to 286+00 | the track centre lines (Track 2's swing as a cosine reverse curve, in 7 m pieces) |
| Crossovers | 278+80 to 284+40, just south of the overpass | a double crossover Tracks 1-2 at 279+00 to 280+80 and Track 1 to the yard lead at 282+60 to 284+00 (form assumed) |
| Track ends | 293+40, no bumpers labeled; the yard lead's line ends about 293+05 | v2 and v3: bumpers there, with Tracks 1 and 2 running past the platform as tail tracks beside the stationhouse. Since v4: side platforms and a stub end, the running tracks' bumper heads at about 289+99 (t -103.8, rail ends 290+08) at the entrance block's north face and the yard lead's 6 m north of the west platform, with nothing beside the stationhouse (from the 2026 renderings; see below for the site plan's own reading) |
| Profile | TOR 12.17 ft north of 287+00, 13.11 at 290+00, 12.26 at 293+00; ground 5.3-8.3 ft | rails 1.59-1.88 m over the model's flat ground, taken as 6.95 ft (the mean from 287+00 to 293+00) |
| E 130th St overpass | 277+80 to 278+40; road 31.35 ft, 5.85 m over TOR | a deck 18.3 m wide over the three tracks, the road on fill either side (structure assumed) |
| Position | 466 m from the overpass to the track ends (278+10 to 293+40); 375 m from the diagonal road (about 281+10) | measured from OpenStreetMap's E 130th St (ways 435502180, 773670630) and road 24068369 where they cross the RLE ways; the ends fall 19-30 m north of OSM's bumpers, and the model moves them 24 m north. The line, heading and offsets still follow OSM's RLE ways |

The site plan on the January 2026 board (`private/130th-site-plan-20260116.png`) was scaled by the island's width (taken as
7.3 m): about 0.107 m per pixel of its 1954-pixel width. It gives the platform about 128 m (about 91 m under the open
canopy, the rest under the closed section), then the entrance block and an 82 m stationhouse beside the track strip, the bus
canopy across the apron (about 13 x 47 m) with the sawtooth bays on its south side. It draws no yard lead beside the
platform; version 2 keeps the drawings' yard lead and moves the buildings 4 m west for it.

Georeferenced (2026-11-28, for v5) through the same board's inset (`private/130th-site-inset-20260116.png`, which draws the
site plan's frame among the streets) against OpenStreetMap: control points Greenwood Ave / E 130th Pl (the lawn's north
leg), Greenwood Ave / E 132nd St, a node on the E 132nd St curve, Greenwood's nearest point to the tracks, and the track
centre line (across only); a similarity fit, 0.313 m per inset pixel (0.106 m per site-plan pixel, agreeing with the 0.107
above), rotation under 0.1 degree, residuals 3.4 m or less. Overlay: `~/Desktop/model-previews-2026-11-26/rle-130th/v5-05-siteplan-georef.png`.
In the model's frame it gives: the track hatching's end t -237 (285+61); the platforms' end and the building's north face
t -200 (286+83); the building's south end t -118 (289+52); the walk across Greenwood t -203 (286+73); the bus bays t -169
to -135; the site's new road parallel to the tracks at s -91. That is 100-135 m north of the model (v4/v5) and about 235 m
north of CT-1030, so it was not adopted: see NOTES.md, "RLE 130th v5".
The September 29, 2026 Cook County Nearmap survey (viewed by Steven; screenshot in the session) shows the site untouched:
the lawn, its loop road and the rail corridor, as in March 2026 (`private/nearmap-20260309-vertical-z18.png`).

The renderings were matched by camera (side-by-sides in `~/Desktop/model-previews-2026-11-26/rle-130th/v2-*`): VIS01, VIS02,
VIS03, the April 2025 aerial and the April 2025 stationhouse view.

Not used: Google Maps in any form, YoChicago, Mapillary.

## Version 8 (December 22, 2026): the finish of 103rd and 111th Streets

Nothing new was downloaded: CTA's renderings page has nothing newer than the June 18, 2026 set. Tracks, platforms, buildings
and heights are version 7's. Side by sides are in `private/compare-2026-12-22/` (cameras set by eye).

| What | From |
|---|---|
| Red brick entrance: recessed glass on both sides of its corner, piers, lit lobbies | VIS02, VIS03 |
| See-through red panels over the dark brick wall, in frames | VIS03 |
| Stationhouse windows in pairs, with frames | VIS02 (the spacing is assumed) |
| Gravel tree pits, grey discs and a winding band in the paving | VIS02 (their places are assumed) |
| Warm brick terraces, tall grasses along the wall | VIS03 |
| White ribbed roofs on the platforms, the closed section and the bus canopy | VIS01 |

- **Errors fixed:** the overpass's side slopes faced inward, so they didn't show, and its ends were open; the track fill's
  slope ran through the west wall and over the entrance's corner; grass showed between the plaza and the doors; the
  terraces hid the lower half of the white panel (steps now 0.3 m, not 0.45 m); 15 floating pieces.
- **Assumed:** the plants, roof units, cars, road markings on the overpass, the lobbies' insides.
- `parkingLot: false` leaves out the park-and-ride, for the Development Map.
- Limit for this version: 210,000 triangles, 75 materials (the user's), so the check's tier L triangle line fails.

## Version 9 (December 23, 2026): laid out again from CTA's 2026 plan

This replaces the positions above. The full list of changes is in the header of `rle-130th.js`.

- **Position:** the station moved about 104 m toward E 130th St, to fit the January 2026 plan's own street names. The old place, accepted on November 28, put the plan's bus yard over E 132nd St. The user chose the new one on December 23. `RLE_130TH_CENTRE` (the frame's origin) doesn't move, so a scene that places anything against the station must use `RLE_130TH_STATION`.
- **Layout:** the tracks stop about 37 m short of the building, with an enclosed walk on to it; one entrance, facing north by the plaza; a lower stationhouse, about 77 m long, that steps back twice; a drop-off loop; five straight bus bays under one canopy; no pylon or Divvy dock.
- **Roofs:** white, about a year old: grayed, with dirty seams, puddle marks and soot.
- **Surroundings:** the lawn stops 14 m past the bus yard, short of E 132nd St. `rle130thBuildingFootprints()` also covers a small building on the plaza's site today (OpenStreetMap way 978925553).
- **Options:** `surroundings: false` leaves out the lawn, the woods and the E 130th St overpass.
