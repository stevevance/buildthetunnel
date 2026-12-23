## Version 3 (December 22, 2026): realism and finish

Platforms, tracks, stairs, stationhouse, towers and piers are where version 2 had them.

**The finish** comes from the kit: `rleKit({ THREE, finish: "fine" })` (listed in `rle-kit.js`'s header). It is off by default, so
Michigan and 130th keep their looks until their own upgrade. Repeated pieces are InstancedMesh. The perforated red metal is a
low-opacity texture with no alpha test, so it settles to an even see-through red at a distance.

**Errors fixed:** the blue roundels faced along the line and were half buried in the deck's taper (now facing out, 4 m farther south,
with a casing); the deck widened to the station in six steps (now one smooth taper at each end); many surfaces shared a plane.
Each pier is turned half round so its new drainpipe is on the north face (VIS03); no pier moved.

**Options** (each keeps the full model by default):

| Option | Default | What it does |
|---|---|---|
| `train` | true | false leaves out the stopped train |
| `makeTrain` | null | a function that builds the train instead of the kit's |
| `parkingLot` | true | false leaves out the lot south of 111th St and its trees |
| `street` | true | false leaves out 111th St: pavement, paint, curbs, sidewalks, bus shelter |
| `upTracks` | true | false leaves out the Union Pacific's tracks |

`street` and `upTracks` come from Chicago Cityscape's 360-page copy, which now needs to differ only in import paths.
New exports: `RLE_111TH_BBOX`, `rle111thBuildingFootprints(origin)`.

The sidecar's ground elevation, 184.7 m NAVD88, is worked out from the drawings' 26.33 ft above Chicago City Datum, not measured.

**Assumed (no source shows them):** roof plant, lobby interior, cable trays' size, bracing, the pipes' route, 111th St's paint, bus stop box and
shelter, the crossing's tactile plates, plant species, light staining. No crosswalk or bus lane: no source shows one here.

Sources: the CTA renderings already listed here (VIS01 to VIS04B, April 2025 aerial), looked at only. CTA's renderings page had
nothing newer than June 18, 2026 on December 22, 2026. Side-by-sides: `private/compare-2026-12-22/`. Stills in the
Development Map's light: `stills/`.

# Sources: CTA Red Line Extension, 111th Street station (model-library/rle-111th/rle-111th.js)

Everything in `private/` is not openly licensed (CTA renderings and documents, Nearmap screenshots). The folder is
gitignored. Downloaded November 28, 2026.

## CTA renderings and documents (newest first)

| Date | What | Where | File in private/ |
|------|------|-------|------------------|
| 2026-06-18 | Plaza views: walk with seating under the tracks, path through green space, farmers' market, community run (VIS02, VIS03, VIS04A, VIS04B) | transitchicago.com/rle/renderings/ | `img/20260618_111TH_STATION_VIS0*.jpg` |
| 2026-05-22 | Stationhouse on 111th Street: brown-grey brick, "111th Station" signs, red east tower, guideway over 111th with CTA roundel, walkway beside the Agape Center (VIS01, "Elevated platform with striking red tower") | transitchicago.com/rle/renderings/ | `img/20260522_111TH_STATION_VIS01.jpg` |
| 2026-03-10 | Exhibit boards and construction brochure: alignment map, schedule (station construction winter 2027 to spring 2029, opening 2030) | transitchicago.com/assets/1/6/ | `20260310_RLE-Exhibit-Boards.pdf`, `20260310_RLE-Construction-Brochure.pdf` |
| 2026-01-16 | Station meeting boards (fall 2025 meetings): street view of the stationhouse, plan enlargement (stationhouse west of the Agape Center, plaza north to 110th Place), aerial of the enhancement areas | transitchicago.com/assets/1/6/ | `REF_20260116_RLE-Fall-Station-Meeting-Boards_Rev01.pdf`, `img/fall-boards-2026-01-p3-*.png`, `img/fall-boards-2026-01-p4-*.png` |
| 2025-08-20 | Fall newsletter: an earlier version of the street view | transitchicago.com/assets/1/6/ | `REF_20250820_RLE-Fall_Newsletter_Rev13.pdf`, `img/newsletter-2025-08-111th.jpg` |
| 2025-04-08 | Aerial view: side platforms with two canopies, red towers at the south end, red enclosed stairs, the exit-only auxiliary stairs at the north end, the plaza and the 110th Place cul-de-sac | transitchicago.com/rle/renderings/ | `img/PH_20250408_111th-Street-Station-Aerial-View_Rev0.jpg` |

The September 2025 community meeting text (quoted in search results: "elevators and escalators in main stationhouse
on north side of 111th St.", "exit-only auxiliary station at approximately 110th Place") agrees with these.

CTA's site had no 111th Street rendering newer than June 18, 2026 on November 28, 2026 (the renderings page, What's New
and the documents pages were checked). Steven saw renderings from the last 60 days on chicago-l.org and news sites; the
station page there couldn't be found (chicago-l.org/stations/111th.html gives 404), so none of those were used. If they
differ from the June 2026 set, the model needs a check against them.

## CTA's drawings (version 2 of the model, November 28, 2026)

Read into `../rle/DIMENSIONS.md` and `../rle/dimensions.json` (crops in `../rle/private/crops/111th-*`): CTA's 2022 Final EIS
plan-and-profile sheets CT-1011 to CT-1013 (`CTA_RLE_FEIS_20220805_AppF_PlansAndProfiles_1of2.pdf`) and the 2015 Draft EIS
typical sections (`..._2of2.pdf` p49, p52). Used in the model:

| What | Value | Source |
|------|-------|--------|
| Top of rail above the ground | 8.40 to 8.88 m through the station, 8.9 m over 111th St (the profile every 100 ft, TOR minus the station zone's mean ground of 26.33 ft) | CT-1012, CT-1013 (labeled profile) |
| Stationing at the origin | 117+59 (puts the stationhouse's south end, 117+23, on the sidewalk; the drawings put 111th St at about 117+60 to 118+40, ±50 ft) | CT-1013, fitted to the renderings |
| Track centres | 3.96 m (13 ft, the between-station value), kept through the station for side platforms | CT-1006/1008/1016 (measured) |
| Deck width | 16.0 m at the station, 9.24 m between stations | CT-1012 (measured); 2015 p52 labels 52'-0" |
| Scissors crossover | 108+31 to 110+75 (74 m), north of the platforms | CT-1012 (measured) |
| Platforms | between the entrances at 111+89 and 117+23; the model's run 112+00 to 117+12 (156 m) | CT-1012/1013 (inferred; ends not drawn) |
| Span over 111th St | 75 ft (22.9 m); other spans 85 ft (25.9 m) | 2015 DEIS p49 (labeled) |
| TOR to soffit | 7'-6" (2.29 m), so about 6.4 m clear over 111th | 2015 DEIS p49 (labeled) |
| Parking | 147 x 70 m lot at 119+00 to 123+80, under and east of the structure (cut off where the model's guideway ends, about 123+50) | CT-1013 (measured) |

Not in any drawing, so assumed: the platform height (1.07 m above the rails, the 7000-series floor), the platform ends, the pier
positions for the 2022 design, the curve's radius (the curve follows OpenStreetMap).

**Platform layout: side platforms, from the renderings.** The 2022 drawings spread the tracks to 10.71 m (35'-2") for an island
platform. The renderings show side platforms: in the April 2025 aerial, two separate canopies with the tracks between them, a red
tower at each side of the south end, and a red stair down from each side at the north end; in the June 2026 VIS02, the near
platform sits at the deck's edge with its railing and canopy columns on the outer edge, the track beyond it, and the far
platform with its own tactile edge, signs and canopy; VIS01 shows the east tower beside the east edge of the deck. The
renderings are the newer design (2025-26 against 2022), so the model follows them, with the drawings' 3.96 m between-station
spacing, which fits two 4.4 m platforms on the drawings' same 16.0 m deck.

## Position and ground

- Chicago Cityscape `stations_cta`: gid 151, "111th Street (RLE, proposed)", -87.632524, 41.692470 (the model's origin).
  The repo's RLE GTFS (`analysis/redline_extension_gtfs/stops.txt`): 41.69239, -87.632732.
- OpenStreetMap (November 28, 2026, through the Chicago Cityscape CLI): RLE `railway=construction` ways 1125364745
  (track 1) and 1524103124 (track 2), crossovers 1524103128 and 1524103129 north of 110th Street; UP Villa Grove
  Subdivision ways 58060389 and 58064707. No OSM buildings lie in the model's footprint (`rle111thSite`).
- Nearmap vertical survey, March 2026 (Cook County's public viewer): `nearmap-2026-03-vertical-z19.png`,
  `nearmap-2026-03-vertical-z18.png`, and `nearmap-2026-03-z18-osm-overlay.png` (OSM rail in cyan and red, buildings in
  yellow, drawn over it). The strip east of the UP is cleared; the stationhouse site is a parking lot; nothing is built yet.
- Cook County 2022 LiDAR (ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022): ground 184.4 to 184.7 m NAVD88 along the line,
  111th Street 184.9 m, UP track bed 185.4 m; the Agape Center's roof 193.6 m (9 m tall).

Not used: Google Maps (any), YoChicago, Mapillary.
