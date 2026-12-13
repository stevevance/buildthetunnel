## City Hall-County Building (`assets/city-hall.js`, 2026-12-12; standalone, for the Development Map)

- The whole block Randolph-Clark-Washington-LaSalle: City Hall (LaSalle half) and the Cook County Building (Clark half), Holabird & Roche, 1907-1911.
- LiDAR (2 m grid): walls 93.4 x 111.9 m, turned 1.1 degrees; roof 61.8 (County) / 62.7 (City Hall, on the plants); attics round the courts 66.7; penthouse 73.5; courts' floors 6.7 (County) and 10.2 (City Hall). Ground 180.81 m NAVD88.
- Two light courts (north and south) running through both halves, outlines from the OSM rings. Curbs from OSM sidewalks and crossings.
- Assumed from photos: 75 ft fluted columns (58: 16 per long face, 13 per short) between 8.6 m corner pavilions, base to 20.5 m, entablature, two attic storeys, modillioned cornice. Green roof as seeded planted beds on the City Hall half.
- 30,530 triangles, 14 materials, InstancedMesh for columns, windows, modillions and lamps. Options: greenRoof, sidewalks, lamps.
- Exports CITY_HALL_CENTRE, CITY_HALL_BBOX, buildCityHall, cityHallSite, cityHallBuildingFootprints (outer walls only; courts aren't holes).
- Not verified: column count per face and the short faces' layout; the court outlines (OSM, 2-3 m); the attic blocks' exact edges.
