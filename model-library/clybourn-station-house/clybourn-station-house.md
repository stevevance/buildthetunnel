# Clybourn station house, UP-NW embankment and viaducts: sources

Steven's contributions are CC0. Nothing outside MODELING.md's allowed list was used (no Google Maps, no YoChicago, no
Mapillary or Nearmap).

| File | Source | Author / publisher | License | Date | Shows | Used for |
|---|---|---|---|---|---|---|
| osm.json | OpenStreetMap via Overpass (cli/overpass.php), bbox 41.909,-87.684,41.926,-87.660 | OSM contributors | ODbL | 2026-12-10 | railways (UP Kenosha = UP-N, UP Harvard = UP-NW), streets, footways, steps, Metra platforms | the UP-NW's line (its two main tracks), streets under the embankments, sidewalks (the house's street face), platforms |
| osm-shelters.json | OpenStreetMap (ways 1000388122, -125..-128, 1017222051, 1329482278, -282..-284) | OSM contributors | ODbL | 2026-12-10 | platform shelters (building=roof), the covered bike rack | the shelters the city layer drew as 6 m boxes: cleared by the Site, redrawn as low glass shelters |
| osm-upnw-chains.json, osm-upnw-chain.py | made from osm.json | this model | CC0 | 2026-12-10 | the UP-NW main tracks chained into lines | the centreline (mean of the two main tracks) |
| lidar-upnw.csv, lidar-upnw.png | ISGS IL_Cook_DTM_2022 / IL_Cook_DSM_2022 image services (cook-county-lidar skill) | Illinois State Geological Survey | public | 2022 | profile along the UP-NW, Webster Ave to Cortland St | the bed's height (182.8-184.0 m); streets under it: Webster 4.8 m, Armitage 4.6 m, Ashland/Cortland 5.2 m below the bed (56 m long) |
| x-upnw-*.csv | the same services, cross-sections | ISGS | public | 2022 | the UP-NW's fill at two points between streets | fill 3.4-3.8 m above the ground beside it, top about 18 m wide, sloped sides |
| film-probe.mjs, film-probe.json | the film (assets/cab-ride.js) in headless Chrome | this model | CC0 | 2026-12-10 | CLY's numbers, the GAPS near it, the line every 2 m | placing everything on the film's alignment and bed |
| make-data.py | | this model | CC0 | | | builds model-library/clybourn-station-house/parts/data.js |
| commons-clybourn-2007-jeremya.jpg | https://commons.wikimedia.org/wiki/File:Clybourn_Metra_070923.jpg | JeremyA | CC BY-SA 2.5 | 2007-09-23 | UP-N platform, gabled wooden shelters, the Deering Bridge beyond | platform look (low, yellow edge) |
| commons-clybourn-2016-moss.jpg | https://commons.wikimedia.org/wiki/File:Clybourn_Station.jpg | Adam Moss | CC BY-SA 2.0 | 2016-09-24 | side platforms, brown-roofed shelters, light poles | lights, shelters |
| commons-clybourn-2026-rainy.jpg | https://commons.wikimedia.org/wiki/File:Clyborn_Metra_Station_(Rainy_April_4_2026_morning).jpg | ItsNotRSnUN | CC BY 4.0 | 2026-04-04 | platform edge and poles | (context) |
| commons-clybourn-upnw-platform-2020.jpg | https://commons.wikimedia.org/wiki/File:Inbound_Northwest_Line_platform_at_Clybourn_(50255916061).jpg | Jacob G. | CC BY-SA 2.0 | 2020-08-22 | UP-NW inbound platform: glass shelters with green hipped roofs, gabled huts | the UP-NW platforms' shelters (glass, green roofs), low platforms |
| export-glb.mjs | adapted from model-library/chicago-halsted-viaducts/refs/export-glb.mjs | | | | | the GLB and its sidecar |

The station house itself is a design (no renderings exist): brick and glass to sit with Foundry Park, CrossTowner's teal
signs (the film's station-name colour, #0B7285).
