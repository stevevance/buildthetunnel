# High-rises around the Chicago Blue Line station

Research only (2026-12-22); nothing is built. The user approved all five models, in the order under "Split". Heights are metres above the ground beside each building. Numbers and outlines are in `refs/measurements.json`; roof heights are drawn in `refs/lidar2022-roof-heights-core.png` and `-west.png`.

## Buildings of about 8 stories or more

Distance is from the station point (-87.6551, 41.8961) to the nearest wall.

| Building | OSM way | Distance | Stories | Main roof / top | Ground (NAVD88) | Year, architect |
|---|---|---|---|---|---|---|
| Westerly, 740 N Aberdeen St | 791826141 | 81 m | 11 (OSM, builder); permit says 12 | 35.8 / 41.9 LiDAR | 180.69 | Permits 2019, opened 2020; FitzGerald |
| Avenir, 730 N Milwaukee Ave | 548876546 | about 130 m | 23 (permit) | 76.2 / 79.6 drawings; **missing from the 2022 LiDAR surface** | 180.59 | Permits 2018, opened 2020; Antunovich |
| Spoke north, 738 N Morgan St | 477700750 and part 1443435051 | 136 m | 12 (permit) | 42 / 46 LiDAR | 180.56 | Permits 2016, opened 2018; FitzGerald |
| Spoke south, 728 N Morgan St | 477700749 | 156 m | 15 (permit) | 51.7 / 57 LiDAR | 180.60 | as above |
| Northwest Tower, 1140 W Erie St in OSM, 1170 in listings | 1286900332 | 248 m | 16 rows of windows counted; one listing says 17 | 42.6 / 47.8 LiDAR | 180.87 | 1970 (listings); architect not found |
| Inspire West Town, 670 N May St | 210307153 | 282 m | 8 (permit) | 28.5 / 32 LiDAR | 180.74 | Permits 2021; FitzGerald (OSM; permit names Michael De Rouin) |

Just outside 300 m: The Mondial, 900-910 W Huron (way 210308544, 346 m, 14-15 stories, 49 / 55 m, 2009) and 950 W Erie (way 210308468, 361 m, 9 stories, 29 / 34 m).

Below the cutoff: Nevele22, 1122 W Chicago (7 stories, 24.6 m); 691 N Milwaukee (5); 930 W Huron (6, approved 2025). St. John Cantius Church's tower reaches about 51 m. The permits database shows no new building of 8 stories or more within 380 m since 2021.

## TODO's three descriptions

- "Tall tower, CVS and U.S. Bank at its base": those are separate one-story buildings (ways 210308122, 771 N Ogden; 210308073, 745 N Milwaukee). The tower is probably Avenir, behind their labels. Inferred, not checked against the screenshot.
- "Big block between Milwaukee, Ogden and Aberdeen": Westerly.
- "Tower between Carpenter and Morgan": Spoke, which is two towers on linked podiums.

## Form and appearance

**Avenir.** Tall ground floor to 10.7; dark reddish brown brick box to about 30, topped by a glass band to 32.5 that looks like a terrace screen rather than a full floor; an open brick frame projects at its south end; blue glass tower above, chamfered at Milwaukee and Carpenter, with a pale glass screen to about 79.4. A glass slot cuts the brick on Milwaukee. Balconies on the south and southwest sides. Parking podium 15.3 on the west. The old three-story brick building (13.5, LiDAR) is joined on the south, with a part-green roof. Heights without "LiDAR" here are scaled from the elevations, except the written 76.2 roof and 79.6 mechanical top. The PD text says 82.6 for the mechanical top; Skyscraper Center says 81.1.

**Spoke.** Banded tan and red-brown brick with punched windows, blue-green glass corners, teal channel-glass podium walls, podium deck at 13.7-14.4 with lawn, pool and planting, two-level bridge over the drive, round columns, black circular sign on the corner pier. South tower steps down to about 47 at its southeast end.

**Westerly.** A glass corner tower with a pale metal grid stands at the north corner. L-shaped, red-brown brick with dark full-height window strips, white-edged balconies stacked at the corners, 8 m podium in the angle with a long mural wall, rooftop sign.

**Avenir's grid** (scaled from the city elevations; full list in `refs/measurements.json`): six rows of brick floors and 14 glass floors at 3.07 m, the top one 3.84; glass panels about 1 m wide; brick pilasters every 5.9 m with two pairs of windows between; two balcony stacks on the south face, 13 high on the tower and 4 high on the brick box. Terrace level is unresolved: about 30 in the drawings, 34-35 in a small LiDAR patch.

**Northwest Tower.** The square concrete-grid building at Erie beside the Kennedy. 16 rows including the ground floor (2.66 m each); 15 pale vertical fins a face, 1.75 m apart, with thin pale floor edges, dark recessed glazing and some reddish panels low in the openings; thin red-brown roof edge; plain pale penthouse; entrance canopy on the south; play area to the southeast.

**Inspire.** The white V-shaped one across Ogden. White panels with scattered dark windows, seven rows on the courtyard faces; dark gray panel groups in a checkerboard on the Ogden face; dark full-height strips near both tips; balcony stacks at the tips and on the curved northeast face; dark brick base; courtyard deck facing Erie; dark mechanical units on the roof and a small roof deck at the east tip.

## Gray map buildings to hide

- Avenir: 548876546, plus 210307023 (the old brick building).
- Spoke: 477700749, 477700750, 1443435051. Leave 477700748 (727 N Milwaukee) unless it is modeled.
- Westerly: 791826141. Northwest Tower: 1286900332. Inspire: 210307153.
- Leave CVS, U.S. Bank and 740-756 N Milwaukee alone.

## Split (approved order)

1. `avenir-730-milwaukee`, M, 45,000 triangles
2. `spoke-1001-chicago`, M, 60,000
3. `westerly-740-aberdeen`, M, 35,000
4. `northwest-tower`, S, 10,000
5. `inspire-west-town`, S, 15,000

## Sources

Used for facts and measurements:
- ISGS `IL_Cook_DTM_2022` and `IL_Cook_DSM_2022`; OpenStreetMap (ODbL); Chicago building permits in the Chicago Cityscape database (100747337, 100767756, 100629831, 100629833, 100646212, 100646216, 100802130, 100811939, 100860505, 100903318).
- City Clerk filings, from `occprodstoragev1.blob.core.usgovcloudapi.net/matterattachmentspublic/`: Avenir PD 1396, O2024-0008416 (`792cd352-49e9-469d-a754-28db11409439.pdf`, `private/avenir-pd-plans.pdf`; ordinance `58581229-ed21-4b97-9e97-fecc2c458e52.pdf`); Spoke PD 1263, O2025-0015282 (`36d1005b-2cc1-4a8c-acf2-0aa3eb56bf2c.pdf`, `private/spoke-pd-plans.pdf`; ordinance `5ceaa283-c999-48b1-83f6-b16db8906156.pdf`).
- Search-result summaries, pages not opened: opening dates, Avenir's architect, Northwest Tower's year and stories, The Mondial's year.

Images approved for use:

| File | Shows | Source, author, license |
|---|---|---|
| private/nm-avenir-spoke-*.png, nm-nw-*.png | All five towers from four sides, 2026-03-09 | Nearmap, through Cook County's viewer; approved by the user for these towers. Reference only |
| private/nm-crop-*.jpg | Brightened crops of those | as above |
| refs/commons-milwaukee-ohio-feeder-2025-08.jpg, commons-avenir-crop-2025-08.jpg | Avenir's southeast side in daylight | [Commons](https://commons.wikimedia.org/wiki/File:Milwaukee_Ave_at_Ohio_St_feeder_ramp_-_August_2025.jpg), AlphaBeta135, CC BY 4.0 |
| refs/commons-kennedy-ohio-feeder-2021-03.jpg | Tops of Northwest Tower (left edge) and Westerly (right edge) | [Commons](https://commons.wikimedia.org/wiki/File:I-90_%26_I-94_WB_at_Ohio_St_feeder_ramp_-_Chicago,_IL_-_March_2021.jpg), AlphaBeta135, CC BY 4.0 |

Not approved, in `private/not-approved/`; don't use: photos from baseengr.com, eea-ltd.com and hydrotechusa.com, and the aeworldmap.com rendering. The appearance notes for Avenir, Spoke and Westerly were first written from them; the points in the detail lists were checked again against the approved images.

Searched on 2026-12-22:
- Commons, by coordinates (264 files within 1.1 km) and by name (some name searches failed, server busy): the two photos above.
- Antunovich's own Avenir page (antunovich.com/avenir): one interior photo. It gives 23 stories, 196 units, completed 2020, terraces on floors 5 and 11.
- FitzGerald Associates: no working site found. fgaarch.com didn't answer, fitzgerald.us is a parked page, and fitzgeraldarchitects.com is an unrelated Maryland firm.
- Northwest Tower: architect still unknown, so no page to check.
- Flickr: searched by script, nothing usable read from the pages; not a reliable no.
- Openverse: refused further requests (rate limit) with no results read. KartaView: its API didn't answer. Mapillary: no token is configured, so not searched.

## Not verified

- Cook County's 2025 aerial and ISGS's 2018 surface returned no file (two tries and one), so roof plans rest on LiDAR, drawings and photos.
- Whether Avenir's approved conversion to 228 apartments changed anything outside.
