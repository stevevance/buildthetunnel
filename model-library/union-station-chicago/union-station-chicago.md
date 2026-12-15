- **Chicago Union Station** (2026-12-06, `model-library/union-station-chicago/union-station-chicago.js`, droplet run): the headhouse between Canal,
  Clinton, Adams and Jackson (OSM footprint, LiDAR heights: 18 m base with 21 m corners, 40 m office block round a light
  well, the Great Hall's barrel skylight springing at 26 m, crown 33 m), the Canal St colonnade, the low concourse
  building along Jackson east of Canal (22 m), six platform canopies Jackson to Van Buren over dark track pits, and
  (option `towers`, on) plain massings of 222 and 300 S. Riverside Plaza, which the city layer lacks. 19,488 triangles,
  17 materials. `unionStationChicagoSite()` clears the headhouse block and Canal's east curb to the river, Adams to 10 m
  short of Van Buren. Window rhythm, column count and canopy layout assumed from four CC BY Commons photos.
  Not checked in a film frame: film stills render blank on the droplet (SwiftShader).

# Chicago Union Station (headhouse, concourse, south canopies): sources

Everything used is on MODELING.md's allowed list. Nothing from Google Maps, YoChicago, Mapillary or Nearmap.

| File | URL | Author / publisher | License | Date | Shows | Taken for the model |
|---|---|---|---|---|---|---|
| commons/desjardins-2010-canal-st.jpg | https://commons.wikimedia.org/wiki/File:Chicago_(ILL)_Near_West_Side,_South_Canal_St._%22_Union_Station_%22_(4825612731).jpg | Vincent Desjardins | CC BY 2.0 | 2010-06-09 | Canal St looking north, the colonnade at left | the colonnade under its entablature, column spacing |
| commons/jannene-2011-union-station.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Union_Station.jpg | Jeramey Jannene | CC BY 2.0 | 2011-07-31 | the headhouse from Clinton and Jackson | base with pilasters and two tiers of windows, arched corner door, setback office block (arched row, four rows, attic) |
| commons/cat-2012-exterior-1.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Union_Station_Exterior_1_(7171384963).jpg | Chicago Architecture Today | CC BY 2.0 | 2012-06-09 | the Canal St colonnade, close | giant columns on a podium, entablature with the lettering (left out) |
| commons/cat-2012-exterior-2.jpg | https://commons.wikimedia.org/wiki/File:Chicago_Union_Station_Exterior_2_(7356600840).jpg | Chicago Architecture Today | CC BY 2.0 | 2012-06-09 | the Jackson side | the base's bays and window tiers |
| lidar-grid.json, lidar-area.png, lidar-head.png (lidar-grid.py) | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer and .../IL_Cook_DTM_2022/ImageServer | Illinois State Geological Survey, 2022 Cook County LiDAR | public | spring 2022 | DSM and DTM on a 4 m grid (Canal to the river, Madison to Harrison) and a 1.5 m grid (the headhouse) | every height and the light well, vault, concourse, canopies and tower outlines |
| (city-boxes.mjs, reading assets/city-wide.js) | https://www.openstreetmap.org | OpenStreetMap contributors | ODbL | 2026 | the headhouse's footprint ("Chicago Union Station", i = 1250) and the boxes round it | the footprint, its 1.35 degree turn, what the site clears |

Not used: Amtrak's master-plan documents and the City's landmark report (not fetched within the time budget). The film
frames themselves could not be drawn on the droplet (`tools/stills.mjs` at film times rendered blank with SwiftShader),
so the film's view of the station was not checked.
