# Ping Tom Memorial Park

The whole park, both sides of the freight tracks, as it stood in 2025. Module `ping-tom-park.js`; standalone, not in the film.

## Notes

- **Ground:** one flat partition, so no layer lies on another. `refs/prep.py` cuts it from OpenStreetMap and hand tracing, triangulates it, drapes it on the LiDAR relief and writes `DATA` into the module. `refs/prep-fetch.py` and `refs/prep-transform.py` get and place its aerial and LiDAR (it reads them from `/tmp/ptp`).
- **Relief:** real shape at 55%, 0.07 m high along streets and railroads. The river edge stands 0.8 m over the map's water; really about 1.5 m.
- **18th Street:** the map draws the street on the ground, viaduct included, so nothing is drawn between latitudes 41.85761 and 41.85785. Straight edges follow OSM's viaduct (way 1279170864), the ground comes down to 0.07 m there, and paths end at the opening. The east part stays 2 m from the sidewalk center lines.
- **Railroads:** at least 5.5 m from every mapped track centerline.
- **Left out:** the fieldhouse parking lot, cars, 18th St bridge, railroads, CTA, river water, townhouses, and OSM's bulge onto the new Wells-Wentworth road (east of x = 178.7).
- **Trees:** 211 at OSM's points and the rest at LiDAR high points, each at its 2022 LiDAR height and spread; purple where the aerial is.

## Assumed

Window sizes and rhythm by eye, and all of the fieldhouse's west and north sides; council ring wall; play equipment layout; lamps, benches, trash cans, field lights, backstop size; boulder sizes; shrubs, grasses and their colors; boats on the racks; light mottling for age. Carved columns have plain rings, not the real carving. The only lettering is the fieldhouse's real sign (CPD photo).

## Sources

OpenStreetMap (ODbL), fetched 2026-12-24, in `refs/osm-park.json`: outline, paths, gardens, buildings, trees, benches, columns, bust. ISGS 2022 Cook County LiDAR: heights, relief. Cook County orthophoto `CookOrtho2025`: plazas, stairs, river terraces, dock, fieldhouse roofs, ball field.

Commons, `refs/c*.jpg`, at `https://commons.wikimedia.org/wiki/File:<name>`:

| File | Name | Author, license, date | Used for |
|---|---|---|---|
| c1 | Ping Tom Memorial Park pano.jpg | Torsodog, CC BY-SA 3.0, 2009 | planting, seawall |
| c2 | Ping tom park playground.jpg | same | playground |
| c3 | Ping Tom Park pavilion north.jpg | same | pavilion |
| c4 | Ping Tom Park pillars.jpg | same | columns |
| c5 | Ping tom phase 2 riverside.jpg | same | not used |
| c6 | Ping Tom bust.jpg | same | bust |
| c7 | PingTomMemorialPark.jpg | TravelforWordPeace, CC BY-SA 4.0, 2014 | pavilion |
| c8 | Ping tom baseball field.jpg | Torsodog, CC BY-SA 3.0, 2009 | ball field |
| c9 | Ping Tom Park (5419853519).jpg | artistmac, CC BY-SA 2.0, 2008 | lamps, purple trees |
| c10 | Ping Tom Memorial Park Riverfront Pavillion.jpg | Local hero, public domain, 2008 | pavilion |
| c11 | Pavilion, Ping Tom Memorial Park, ... (54839597359).jpg | Warren LeMay, CC BY-SA 4.0, 2024 | pavilion |
| c12-c15 | Ping Tom Memorial Park, 19th Street, ... (54838505522, 54839691340, 54839595629, 54839614558).jpg | same | 19th St plaza, pavilion |
| c16 | The 78 from Ping Tom Park (July 2021).jpg | AlphaBeta135, CC BY 4.0, 2021 | not used |

Flickr, `refs/f*.jpg` (https://www.flickr.com/photos/...):

| File | Page | Author, license | Used for |
|---|---|---|---|
| f1 | 89639755@N07/8160093162 | Frank S. Malawski, CC BY | pavilion front |
| f3 | 26329029@N06/36173447952 | artistmac, CC BY-SA | fieldhouse |
| f4 | 37128948@N06/7041027343 | Nicole Yeary, CC BY | bust |
| f7 | 71861129@N00/1324413791 | mindfrieze, CC BY-SA | planting |
| f9 | 12216515@N00/46536538915 | mackensen42, CC BY | boathouse, boardwalk |
| f13 | 26329029@N06/8717551571 | artistmac, CC BY-SA | columns |
| f14 | 13577845@N05/24024088890 | Paul Comstock, CC BY | not used |

Chicago Park District, `private/cpd/` (URLs in its `map` file): boathouse, fieldhouse sign corner, natural area, pavilion from the river, Leonard Louie bust.

Facts: Wight & Co. as fieldhouse architect, from a search summary of ENR and other pages. The boathouse's architect isn't named: no solid source found. Not used: Scott Shigley's, Tom Rossiter's and Andrew Bruah's photos for Site Design Group, which need permission first.
