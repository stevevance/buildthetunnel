### Michigan Avenue streetwall, run 1 of 3: Randolph to Monroe, west side (2026-12-13, models droplet; Dev Map, standalone)
- `model-library/michigan-avenue/michigan-avenue.js`: 12 buildings, from the Cultural Center (domes as glass skylight hips) to the Monroe
  Building, on OSM footprints, every height from the 2022 LiDAR (3 m grid inside each footprint). 30,112 triangles,
  2,101 instances, 17 materials. Exports buildMichiganAvenue({ THREE, origin, segments }), MICHIGAN_AVENUE_CENTRE,
  MICHIGAN_AVENUE_BBOX, MICHIGAN_AVENUE_SEGMENTS, michiganAvenueSite, michiganAvenueBuildingFootprints.
- A data-driven kit for runs 2 and 3: append entries to BUILDINGS (ring, parts with tops, style). Party walls,
  cornice corners and stacked tiers are worked out from the parts, so neighbours share OSM edges without z-fighting.
- No Chrome on the droplet: the stills come from a Node software rasteriser (model-library/michigan-avenue/refs/render.mjs) and the
  GLB from GLTFExporter in Node. scene-lint couldn't run here; lint it on the Mac.
- Assumed: storeys, bays, materials (no photos for 6 N, 20 N, 30 N, Ascher); gable roofs of University Club and Monroe.

### Michigan Avenue streetwall, run 2 of 3: Monroe to Congress, west side, and the Art Institute (2026-12-13, droplet)
- Segment `monroe-congress`: 15 entries (112 S to the Auditorium and its Congress tower, the Straus Building, and the Art
  Institute's Allerton Building, Gunsaulus Hall over the tracks, east wings, Modern Wing with its flying carpet, and the
  Columbus Drive building). Heights from the 2022 LiDAR. The module is now 27 buildings, 99,438 triangles, 18 materials.
- Kit additions: `style.front: "west"` (the museum faces west), extras `pin` (the Straus beehive) and `carpet`.
  The site ring now steps across Michigan between Monroe and Jackson.
- OSM has no Straus Building (310 S Michigan): ring and parts assumed from the LiDAR. 104 S (Monroe Building) is run 1's.
- GLB: model-library/michigan-avenue/stills/michigan-avenue-run2.glb/.json. scene-lint timed out here (280 s): lint it on the Mac.

### Michigan Avenue streetwall, run 3 of 3: Congress to Roosevelt, west side (2026-12-13, droplet)
- Segment `congress-roosevelt`: 20 entries, Congress Plaza Hotel to the Columbian, incl. the Hilton (light-court comb
  from a 4 m LiDAR map), the Blackstone (copper mansard), and the Standard Oil Building (no OSM way; outline from LiDAR).
  Module: 47 buildings, 163,585 triangles, 12,215 instances, 19 materials. Site ring steps out ~8 m south of Congress.
- The LiDAR has no returns on the glass towers: Essex on the Park, 1000M, the Columbian (OSM height tags), 1130 S (CTBUH).
- scene-lint ran here (384 s): 54 issues, mostly FLICKER between neighbours' boxes at y 5-8 m in all three runs. Cause:
  OSM rings overlap their neighbours by 1-1.5 m, so facades run into each other. Kit fix to make: trim each facade run
  where the wall line lies inside another building's ring (exact end, not per metre). Not fixed or re-linted (time).
- GLB: model-library/michigan-avenue/stills/michigan-avenue-run3.glb/.json; stills run3-01..05.

### Michigan Avenue flicker pass 2 (2026-12-13, droplet)
- Kit rules in buildPart: one owner per wall stretch (where a wall lies inside a taller part's ring, or an as-tall
  earlier one, it's cut exactly at that ring and its ends count as party ends); corner blocks reach 0.5 m into the
  building (their inner faces met band/spandrel back planes within 5 mm); no bands on runs whose end piers meet;
  mullions start 15 cm above the ground storey. 153,305 triangles, 19 materials. GLB michigan-avenue-flicker-pass2.
- model-library/michigan-avenue/refs/pair-detail.mjs prints the boxes behind each pair from flicker-diag.mjs.

# Sources: michigan-avenue (run 1, Randolph St to Monroe St, west side)

Fetched 2026-12-13 on the models droplet. Nothing outside MODELING.md's allowed list was used (no Google Maps, Nearmap,
Mapillary or news photos). The City of Chicago landmark designation reports were not fetched in this run.

## Data

| File | Source | License | What the model took |
|---|---|---|---|
| osm.ql, osm-rel.ql, osm-ccc.ql | OpenStreetMap via Overpass (`overspan`), 2026-12-13 | ODbL | Footprint rings (ways 126982631, 126982634, 126982630, 124873939, 147476152, 147476156, 124865450, 126982636, 126982639, 126982632, 145498713; Cultural Center relation 15899437 = ways 115914788 + 1175466106), names, addresses, street lines |
| footprints.json | the rings above, copied | ODbL | The `ring` of every BUILDINGS entry |
| lidar-buildings.py, lidar-grid.csv | 2022 Cook County LiDAR, ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServer getSamples | public (ISGS) | Every `top`: DSM on a 3 m grid inside each footprint, minus the DTM on the sidewalk 4 m east of the facade |
| lidar-map.py | (prints lidar-grid.csv as one text height map per building, 3 m cells, 3 m steps) | | The outlines of the stepped parts (6 N tower, Willoughby tower and setback, 20 N rear block, 30 N light court, CAA front bay, the Cultural Center's dome housings) |

LiDAR roof medians above the sidewalk (m; p50 / p90 / max): Cultural Center 27.0 / 29.1 / 33.8; 6 N 73.8 / 83.3 / 86.1;
20 N 32.2 / 36.7 / 38.8; 30 N 82.2 / 86.2 / 91.0; Willoughby 84.3 / 130.5 / 133.9; CAA 51.4 / 53.5 / 77.2; CAA annex
74.8 / 83.1 / 83.5; Gage 51.1 / 55.7 / 56.3; Keith 32.2 / 35.0 / 51.4; Ascher 37.8 / 38.1 / 51.7; University Club 57.9 /
65.5 / 66.0; Monroe Building 62.9 / 65.3 / 69.2. Sidewalk 181.06-181.29 m NAVD88. (matplotlib isn't installed here, so
there are no LiDAR plots; lidar-map.py prints the same grid as text.)

## Photos (Wikimedia Commons, saved at 1600 px)

| File | URL | Author | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| wm-1.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Cultural_Center_(Former_Chicago_Public_Library_Central_Building),_Michigan_Avenue,_Chicago,_IL.jpg | w_lemay | CC BY-SA 2.0 | 2022-11-07 | Cultural Center from Michigan and Randolph | Limestone; arched ground storey, tall columned upper storeys, attic and heavy cornice; bay rhythm |
| wm-2.jpg | https://commons.wikimedia.org/wiki/File:Peristyle_at_Randolph_Street_and_the_Michigan_Avenue_streetwall_buildings,_including_the_Montgomery_Ward_Building,_at_center.jpg | Alice Willits Donaldson | Public domain | 1920 | The streetwall from Grant Park, the Ward tower | Not viewed (kept for run 2/3 and the tower's history) |
| wm-3.jpg | https://commons.wikimedia.org/wiki/File:Willoughby-Tower-Chicago-2014.jpg | Acediscovery | CC BY 4.0 | 2014-09-12 | Willoughby Tower's upper shaft and crown | Buff limestone, narrow piers, Gothic crown with corner pinnacles |
| wm-4.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Athletic_Association_Building_12_South_Michigan_Avenue.jpg | Beyond My Ken | CC BY-SA 4.0 | 2011-10-15 | CAA's Michigan facade | Red brick sides framing a white marble centre, Venetian Gothic arched windows, grey stone base |
| wm-5.jpg | https://commons.wikimedia.org/wiki/File:Louis_H._Sullivan_-_Gage_Building_(1),_Chicago,_IL.jpg | Bmzuckerman | CC BY 4.0 | 1999-12 | Gage group: Keith (red), Gage (cream), CAA edge | Materials and three-part Chicago windows of Gage and Keith |
| wm-6.jpg | https://commons.wikimedia.org/wiki/File:University_Club_of_Chicago_Building_1909.jpg | unknown | Public domain | 1909 | University Club | Grey stone Gothic, steep gable east-west, pinnacles, arched top storeys |
| wm-7.jpg | https://commons.wikimedia.org/wiki/File:Calle_E_Monroe_St,_Chicago,_Illinois,_Estados_Unidos,_2012-10-20,_DD_04.jpg | Diego Delso | CC BY-SA 3.0 | 2012-10-21 | Monroe St towards Michigan, the Monroe Building and University Club in the distance | The Monroe Building's brown brick and pitched roof (far, approximate) |
| wm-8.jpg | (a Lansing, Michigan street; the search for "Michigan Boulevard Building" missed) | Tim Kiser | CC BY-SA 4.0 | 2019-05-05 | Not this place | Nothing. Delete it; the droplet refused the `rm` |

No photo was found for 6 N, 20 N, 30 N or the Ascher Building in this run; their materials are assumed (cream / grey /
white terra cotta, brown terra cotta). Commons did not return HTTP 429.

## Generator scripts (all in this folder)

osm*.ql, lidar-buildings.py, lidar-map.py, commons.py, check.mjs (builds in Node, prints counts), render.mjs (the stills:
a software rasteriser, since the droplet has no Chrome), export-glb.mjs (GLB, sidecar, reload check; run 2 added an
optional output name).

# Run 2 (Monroe St to Congress Pkwy, west side, and the Art Institute), 2026-12-13

Fetched on the models droplet. Again nothing outside MODELING.md's allowed list (no Google Maps, Nearmap, Mapillary or
news photos). Commons did not return HTTP 429.

## Data

| File | Source | License | What the model took |
|---|---|---|---|
| osm-run2.ql, osm-run2-rel.ql | OpenStreetMap via Overpass (`overspan`), 2026-12-13 | ODbL | Rings of ways 145498712, 145498711, 124873918, 145493030, 124873931, 145493037, 124873926, 124873940, 145204660, 124873922, 124873917, 1425661250; relations 15953438 (Peoples Gas) and 1870546 (the Art Institute, outer way 23891004); names, addresses |
| osm-run2.py, footprints-run2.json, footprints-run2-rel.json | (the rings above, filtered to the Michigan frontage and the museum block) | ODbL | The `ring` of every run 2 entry. The Straus Building (310 S Michigan) has no OSM outline: its ring is assumed from the LiDAR |
| lidar-run2.py, lidar-grid-run2.csv | 2022 Cook County LiDAR, ISGS DSM and DTM getSamples | public (ISGS) | Every run 2 `top` (DSM on a 3-5 m grid minus the DTM on the sidewalk 4 m off the Michigan facade); text height maps that placed the Auditorium tower, Orchestra Hall, the Straus light court and tower, and every Art Institute part, including the flying carpet at 24-27 m |
| add-run2.py | (splices the run 2 entries, rings and styles into BUILDINGS) | | |

LiDAR roofs above the sidewalk (m; p50 / p90 / max): 112 S 68.9 / 73.4 / 77.4; Lake View 68.5 / 71.9 / 73.1; Peoples Gas
82.7 / 89.4 / 92.2; Borg-Warner 79.9 / 83.7 / 85.7; Symphony Center 32.5 / 36.6 / 41.1 (Orchestra Hall front 36-39);
Railway Exchange 73.6 / 76.8 / 79.5; Straus 89.6 / 118.9 / 137.1; 316 S 25.9 / 36.3 / 85.6 (edge cells on the Straus);
McCormick 80.6 / 85.2 / 87.3; Chicago Club 39.1 / 47.0 / 49.5; Fine Arts annex 25.0 / 27.9 / 40.2; Fine Arts 46.8 / 47.6
/ 50.4; Auditorium 43.2 / 47.5 / 74.6 (tower 69-75); Art Institute 15.1 / 22.7 / 25.1 (Allerton 20.1 median); Columbus
Drive building 16.2 / 20.0 / 22.1 above its own grade (179.8 m, the Columbus Dr side). Sidewalks 181.06-181.33 m west,
181.49 m in front of the Art Institute.

## Photos (Wikimedia Commons, 1600 px; commons-run2.py, commons-run2.json)

| File | URL | Author | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| wm2-1.jpg | https://commons.wikimedia.org/wiki/File:2014_Chicago_Art_Institute_02.jpg | Nicholas Hartmann | CC BY-SA 4.0 | 2014-11-08 | The Allerton Building's Michigan front, entrance pavilion and a lion | Limestone, rusticated ground storey, arched upper windows, pedimented entrance pavilion (the lions are artwork: left out) |
| wm2-2.jpg | "Art Institute of Chicago, Illinois, Estados Unidos, 2012-10-20, DD …" (full URL in commons-run2.json) | Diego Delso | CC BY-SA 3.0 | 2012-10-22 | The Modern Wing from Monroe and Columbus at dusk | The flying carpet over the east pavilion, its overhang, the glass and white-aluminium walls |
| wm2-3.jpg | https://commons.wikimedia.org/wiki/File:Peoples_Gas_Company_Building_122_South_Michigan_Avenue.jpg | Beyond My Ken | CC BY-SA 4.0 | 2011-10-14 | Peoples Gas | Granite colonnade over the ground storeys, cream shaft, deep cornice |
| wm2-4.jpg | https://commons.wikimedia.org/wiki/File:Railway_Exchange_Building_-_Chicago_(51575329179).jpg | ajay_suresh | CC BY 2.0 | 2021-09-30 | Railway Exchange | White terra cotta, bay rhythm |
| wm2-5.jpg | (Auditorium Building, Nov. 2023; see commons-run2.json) | Warren LeMay | CC BY-SA 2.0 | 2023-11-04 | The Auditorium on Michigan (the Orchestra Hall search returned it) | Not viewed; granite base and limestone above, as assumed |
| wm2-6.jpg | https://commons.wikimedia.org/wiki/File:Auditorium_Building,_Michigan_Avenue,_Chicago,_IL.jpg | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | The Auditorium | Not viewed (kept) |
| wm2-7.jpg | https://commons.wikimedia.org/wiki/File:Fine_Arts_Building_410_South_Michigan_Avenue.jpg | Beyond My Ken | CC BY-SA 4.0 | 2011-10-14 | Fine Arts Building | Grey/brown granite base with arches and columns, grey stone above |
| wm2-8.jpg | (Historic Michigan Boulevard District, the Santa Fe building; see commons-run2.json) | vincent desjardins | CC BY 2.0 | 2010-06-09 | Railway Exchange (the Straus search returned it) | Not viewed |
| wm2-9.jpg | https://commons.wikimedia.org/wiki/File:2016_Chicago_Riverwalk_at_Michigan_Avenue_IMG_5817.jpg | SecretName101 | CC BY-SA 4.0 | 2016-08-20 | The Riverwalk (the McCormick search missed) | Nothing; not this place |

No photo of Orchestra Hall, the Straus Building, McCormick, the Chicago Club, 112 S or Lake View this run: their
materials are assumed (red brick and limestone; limestone; buff brick; brown stone; limestone; red brick).
Run 2 scripts: osm-run2.py, lidar-run2.py, add-run2.py, commons-run2.py; the stills with render.mjs, the GLB with
`node model-library/michigan-avenue/refs/export-glb.mjs previews/michigan-avenue michigan-avenue-run2`.

## Run 3: Congress Pkwy to Roosevelt Rd, west side (2026-12-13)

| File | URL | Author / publisher | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| osm-run3.json | Overpass, query osm-run3.ql (run by the coordinator on the Mac) | OpenStreetMap contributors | ODbL | 2026-12-13 | Every building in the strip, tags and geometry | 19 Michigan-front rings (footprints-run3.json, via osm-run3.py); names, addresses; height tags of Essex on the Park (189), 1000M (240), the Columbian (158) |
| lidar-grid-run3.csv | ISGS IL_Cook_DSM_2022 / DTM_2022 ImageServer getSamples | Illinois State Geological Survey | public | 2022 flight | DSM 3-4 m grid in every footprint, DTM on the sidewalk | Every masonry building's tops; 4 m height maps for the Hilton, the Congress and the probes (via lidar-run3.py); the unmapped Standard Oil Building's outline |
| — | https://www.skyscrapercenter.com/building/1130-south-michigan/9960 and https://structurae.net/en/structures/1130-south-michigan (search snippets only) | CTBUH; Structurae | facts | — | 1130 S Michigan: 131.4 m, 43 floors, 1967 | Its tower height and storeys |
| wm3-1.jpg | https://commons.wikimedia.org/wiki/File:New_Michigan_Avenue,_Chicago_(60801).jpg | Tichnor Brothers, publisher | Public domain | 1930-45 postcard | Michigan from the south: the Standard Oil Building (labelled), the Stevens | The Standard Oil Building's name and white terracotta front; the Stevens' red brick |
| wm3-2.jpg | https://commons.wikimedia.org/wiki/File:20080409_Blackstone_Hotel_Exterior.JPG | TonyTheTiger | CC BY-SA 3.0 | 2008-04-09 | The Blackstone | Red brick, white terracotta base and arched ground storey, green copper mansard |
| wm3-3.jpg | https://commons.wikimedia.org/wiki/File:Congress_Plaza_Hotel_-_Chicago_-_October_2012.JPG | IvoShandor | CC BY-SA 3.0 | 2012-10-14 | The Congress Plaza Hotel | Grey stone, bay rhythm, the two blocks' cornices |
| wm3-4.jpg | https://commons.wikimedia.org/wiki/File:Spertus_Institute_building.jpg | Yk Yk Yk | CC BY-SA 3.0 | 2011-05-24 | Spertus Institute | Not viewed (kept) |
| wm3-5.jpg | https://commons.wikimedia.org/wiki/File:Essex_on_the_Park_Chicago_2020-0446.jpg | Paul R. Burley | CC BY-SA 4.0 | 2020-07-25 | Essex on the Park | Not viewed (kept) |
| wm3-6.jpg | https://commons.wikimedia.org/wiki/File:20231024_1000M_from_Roosevelt_near_Columbus_02.jpg | TonyTheTiger | CC BY-SA 4.0 | 2023-10-24 | 1000M, Essex on the Park, the Columbian | Blue glass towers on low podiums |
| wm3-7.jpg | https://commons.wikimedia.org/wiki/File:Johnson_Publishing_Building--820_South_Michigan_Avenue_Chicago_2020-0447.jpg | Paul R. Burley | CC BY-SA 4.0 | 2020-07-25 | Johnson Publishing Building | Not viewed (kept) |
| wm3-8.jpg | https://commons.wikimedia.org/wiki/File:1014-1016_South_Michigan_Avenue-Columbia_College_Music_Department_Chicago_2020-0436.jpg | Paul R. Burley | CC BY-SA 4.0 | 2020-07-25 | Columbia College Music Center | Not viewed (kept) |
| wm3-9.jpg | https://commons.wikimedia.org/wiki/File:Auditorium_Building,_Michigan_Avenue,_Chicago,_IL;_Nov._2023_(54191615293).jpg | Warren LeMay | CC BY-SA 2.0 | 2023-11-04 | The Auditorium (the Columbian search missed) | Nothing; run 2's building |

A YoChicago page came up in the web search for 1130 S Michigan; it was not opened or used. Nothing outside the
allowed sources was used. Run 3 scripts: osm-run3.py, lidar-run3.py, add-run3.py, commons-run3.py; stills with
render.mjs (ground now reaches Roosevelt), the GLB with
`node model-library/michigan-avenue/refs/export-glb.mjs previews/michigan-avenue michigan-avenue-run3`.
