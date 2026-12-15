# Malcolm X College: reference images and sources

`model-library/malcolm-x-college/malcolm-x-college.js` draws Malcolm X College (City Colleges of Chicago, 1900 W Jackson Blvd; design architect CannonDesign, architect of record Moody Nolan; opened January 2016) as built: the tower, the bars and wings around its roof terrace, the podium, the parking garage and the walks on the college's block. It is a massing model: footprints from OpenStreetMap, every height from the 2022 LiDAR, roofs from the NAIP aerial, facades and colors from two photographs.

Every file in this folder is openly licensed or our own analysis, so all of it is committed to the public repository. There is no `private/` folder: nothing that is not openly licensed was saved.

## Open

| File | Source | Author or publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `commons-malcolm-x-college-jackson-blvd-2016.jpg` | https://commons.wikimedia.org/wiki/File:Malcolm_X_College.jpg | Daniel X. O'Neil | CC BY 2.0 | 2016-06-20 | The tower and the podium from Jackson Blvd's sidewalk, looking north-west. | The tower's long glass side with rows of sunshade fins, its ochre-brown stone end with a strip of glass by the corner and the name near the top, the louvered penthouse, the tan stone podium, the brown entrance canopy. |
| `commons-damen-ave-at-jackson-blvd-2024.jpg` | https://commons.wikimedia.org/wiki/File:2024_DNC_security_gate_on_Damen_Ave_at_Jackson_Blvd.jpg | AlphaBeta135 | CC BY 4.0 | 2024-08-20 | Damen Ave looking north from Jackson Blvd; the college's west end on the right. | The Jackson Blvd bar's west end: glass with horizontal fins in a dark brown stone frame; the tan stone wing with rows of windows beyond it. |
| `naip-malcolm-x-college.jpg` | USGS, The National Map, NAIP Plus image service, https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer, `exportImage` over -87.6769, 41.8773 to -87.6720, 41.8790 (1400 x 650 px) | USDA Farm Service Agency NAIP, via USGS | Public domain | The service's current Cook County mosaic (in leaf; fetched 2026-11-28) | The whole block from above, north up, about 0.29 m a pixel (0.6 m imagery). Tall roofs lean east of their footprints. | Which roofs are white membrane, planted or a paved terrace; the garage's two decks; the plaza between the college and the garage and its planting beds; the entrance plaza; the sidewalks; the church in the notch on Adams St (not the college's). |
| `lidar-malcolm-x-college-4m-grid.txt` | Our analysis: Cook County 2022 LiDAR, ISGS image services `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` (https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/) | BuildTheTunnel (our analysis); data Illinois State Geological Survey / Cook County | Our work; public data | Flown spring 2022; sampled 2026-11-28 | Heights above the ground on a 4 m grid over the college and a 7 m grid over the whole block. | Every height and the split of OpenStreetMap's one outline into parts: the tower 40.0 m (penthouse 44 m), the bars 20.0 m, the west wing 16.0 m, the base 11.0 m, the lantern 15 m, the podium 7.0 m, the low wing 5.0 m, the garage 17.3 m (its lower part 7.0 m, its stair towers 21.5 m). |

Also used, with nothing saved: OpenStreetMap (November 2026, through the Chicago Cityscape CLI, `cli/overpass.php --json`; © OpenStreetMap contributors, ODbL): the college's outline (way 388287815), the garage (way 398847067), the grounds (way 218662509), the church that is left alone (way 209829260) and the center lines of Jackson Blvd, Adams St and Damen Ave.

## Read, nothing saved

For the credits and the figures in the module's header (read as search results; the pages themselves were not opened):
- City Colleges of Chicago, project factsheet (January 2016 opening, $251 million, 544,000 sq ft, a 1,200-car parking structure): https://www.ccc.edu/?p=31184
- Moody Nolan, "Malcolm X College & School of Health Sciences": https://moodynolan.com/projects/malcolm-x-college-health-sciences/
- The Architect's Newspaper, March 2014: https://www.archpaper.com/2014/03/higher-ed-2/

Looked at on Wikimedia Commons and not used (they do not show the college): "Jackson Blvd at Damen Ave - 2024 DNC - 20 Aug 2024", "Pace DNC shuttle bus at Jackson Blvd bike lane", "Inbound platform at Illinois Medical District, looking west", "The 1901 Project construction site (1) - Chicago, IL - October 2026".

Not used: Google Maps in any form, YoChicago, Mapillary, Nearmap. No City or Public Building Commission drawing was found or used; no photograph of the garage or of the north sides was found, so those facades are assumed (the module's header says which).
