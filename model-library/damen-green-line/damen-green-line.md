- **Damen Green Line v2 (2026-12-08, droplet): heights from the LiDAR.** Re-measured the Lake St "L" from Cook County's
  2022 LiDAR (ISGS DSM less DTM, 55 sections every 6 m and both tracks every 3 m; `model-library/damen-green-line/refs/lidar-v2.py`
  and its output in the run's report): the top of rail is 6.45 m above Lake St (was 6.5), the ties 6.30 m, and the
  deep girders over Damen Ave top out at 7.3 m (was 7.5, assumed). The station (opened August 2024) isn't in the 2022
  flight. Cook County's imagery services (CookOrtho2025) timed out twice from the droplet, and Nearmap needs a login.
  So the platforms, canopies, hall, fins, bridge and north tower stay photo-scaled, now stacked on the measured rail
  (each 0.05 m lower). Still 1,876 triangles and 21 materials. GLB: `model-library/damen-green-line/stills/damen-green-line-v2.glb`.
  To do: add the v2 lines to `model-library/damen-green-line/damen-green-line.md`, and re-render still 3, which an exit stair blocks.

# Damen Green Line station: reference images and sources

`model-library/damen-green-line/damen-green-line.js` draws the CTA's Damen station on the Green Line (154 N Damen Ave, at Lake St; opened August 5, 2024) with 332 m of the Lake St elevated structure, as it stands. The plan is OpenStreetMap's; the structure's height is from Cook County's 2022 LiDAR; the station's own heights and its look are from the photographs below.

Files in this folder are committed to the public repository: openly licensed photographs and our own analysis. `private/` (gitignored) is for anything not openly licensed; it is empty, since nothing of that kind was saved.

## Open

The photographs are 1,600 px wide copies from Wikimedia Commons (the Kidfly182 one is full size).

| File | Source | Author | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `commons-damen-exterior-2024-08.jpg` | https://commons.wikimedia.org/wiki/File:Exterior_of_Damen_station_(CTA_Green_Line)_-_Chicago,_IL_-_August_2024.jpg | AlphaBeta135 | CC BY 4.0 | 2024-08-05 | The plaza from the south on opening day: the concrete portal, the glass hall, the lift tower, the green bridge, the north tower. | The parts and how they stand to each other; the hall's glass on slim columns under a wood soffit; the lift's two concrete fins; the bridge cantilevering south of them; the tan structure; the pale plaza. |
| `commons-damen-south-view-2024-08.jpg` | https://commons.wikimedia.org/wiki/File:Damen_CTA_Green_Line_station_south_view_(pre-opening).jpg | AlphaBeta135 | CC BY 4.0 | 2024-08-04 | The station from Damen Ave's west sidewalk, looking north. | The heights in proportion: the hall's roof below the bridge, the fins above it, the north tower's green cap highest; the plate girders over Damen Ave. |
| `commons-damen-north-view-2024-08.jpg` | https://commons.wikimedia.org/wiki/File:Damen_CTA_Green_Line_station_north_view_(pre-opening).jpg | AlphaBeta135 | CC BY 4.0 | 2024-08-04 | The span over Damen Ave and the north tower, from the north-east. | The deep tan girders over Damen Ave; the north tower's translucent cladding and green cap, the bridge's end standing out of its north side; the canopy frames and "Damen" signs. |
| `commons-damen-from-lake-st-2024-08.jpg` | https://commons.wikimedia.org/wiki/File:Damen_(CTA_Green_Line)_station_from_Lake_St_-_August_2024.jpg | AlphaBeta135 | CC BY 4.0 | 2024-08-04 | The east end from Lake St: the old structure's columns and girders, the exit stair and its canopy. | The structure's color and build (laced columns at the curbs, a cross girder, plate girders); the exit stairs under their own canopies. |
| `commons-damen-station-house-2024-08.jpg` | https://commons.wikimedia.org/wiki/File:Damen_CTA_Green_Line_station_house_(pre-opening).jpg | AlphaBeta135 | CC BY 4.0 | 2024-08-04 | The bridge from below, on its concrete pier. | The truss (green chords, posts and diagonals round a glass box, a metal soffit) and the pier under it. |
| `commons-damen-skybridge-above-tracks-2024-08.jpg` | https://commons.wikimedia.org/wiki/File:CTA_Damen_Green_Line_station_skybridge_above_tracks.jpg | AlphaBeta135 | CC BY 4.0 | 2024-08-20 | The bridge over the tracks from a platform, the stair enclosure beside it. | The translucent stair enclosures with green steel showing through; the canopy's white frames and glass; the blue tactile edge; the tan platform fascia. |
| `commons-damen-kidfly182-2026-02.jpg` | https://commons.wikimedia.org/wiki/File:Damen_Station_Green_Line.jpg | Kidfly182 | CC BY 4.0 | 2026-02-17 | A station sign and the mesh guardrail. | The signs (charcoal, green ends, "Damen" in white) and the guardrail's mesh. |
| `lidar-lake-st-structure.txt` | Our analysis: Cook County 2022 LiDAR, ISGS image services `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` (https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/) | BuildTheTunnel (our analysis); data Illinois State Geological Survey / Cook County | Our work; public data | Flown spring 2022; sampled 2026-11-28 | Heights above the ground on seven sections across the Lake St structure and along its south track, before the station was built. | The top of rail (6.5 m above the street), the deck's width (7 m), the cross girders' reach. |

Also used, with nothing saved: OpenStreetMap (November 2026, through the Chicago Cityscape CLI, `cli/overpass.php --json`; © OpenStreetMap contributors, ODbL): the tracks (ways 860253745, 860253746), the platforms (1305844249, 1305844250), their canopies (1305844251, 1305844252), the station house (relation 17911266, way 1305844243), the lifts (1305844247, 1305844246), the bridge (1305844248), the stairs to it (1305844271, 1305844266), the exit stairs (1305844253 to 1305844256), the plaza (1305844906), the portal (1305844274), the sidewalks, and the center lines of Lake St and Damen Ave.

## Private (not committed)

None.

## Read, nothing saved

Other photographs in Wikimedia Commons' category "Damen (CTA Green Line)" were listed but not opened.

For the credits and the opening date only (read as search results; the pages themselves were not opened):
- WTTW, August 5, 2024, "Newly Built Damen Green Line CTA Station, Located Half-Mile From United Center, Begins Service": https://news.wttw.com/2024/08/05/newly-built-damen-green-line-cta-station-located-half-mile-united-center-begins-service
- CTA, "Damen Green Line station": https://www.transitchicago.com/damen-green/
- Perkins&Will, January 14, 2026, project spotlight: https://perkinswill.com/insights/damen-green-line-station-design-architecture-chicago/

## Not checked

- No City, CDOT, CTA or Perkins&Will drawing was read: every height above the rail is stacked from CTA's standard platform height and the photographs' proportions (see the module's header).
- The credits (a CDOT project with the CTA, designed by Perkins&Will, built by F.H. Paschen, about $80 million of TIF money, a three-story station house of 8,700 sq ft) are from search results for the three pages above, not from the pages themselves; the opening date is also in the Commons photographs of the ribbon cutting.

Not used: Google Maps in any form, YoChicago, Mapillary, Nearmap.
