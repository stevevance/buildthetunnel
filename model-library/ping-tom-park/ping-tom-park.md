# Ping Tom Memorial Park

The whole park, both sides of the freight tracks, as it stood in 2025. Module `ping-tom-park.js`; standalone, not in the film.

## Notes

- **Ground:** one flat partition, so no layer lies on another. `refs/prep.py` cuts it from OpenStreetMap and hand tracing, triangulates it, drapes it on the LiDAR relief and writes `DATA` into the module. `refs/prep-fetch.py` and `refs/prep-transform.py` get and place its aerial and LiDAR (it reads them from `/tmp/ptp`).
- **Relief:** real shape at 55%, 0.07 m high along streets and railroads. The river edge stands 0.8 m over the map's water; really about 1.5 m.
- **18th Street:** the park runs on under the viaduct, from the river wall to the railroad, and covers the map's street line there. `under18th: false` leaves that strip out (latitudes 41.85761-41.85785, along OSM's viaduct, way 1279170864), for use without the bridge model. East of the railroad the park still stays 2 m from the sidewalk center lines.
- **Under the viaduct:** paths, the ring and the lawns' outlines are OSM's; surfaces are from the photos below. Blue-gray scored plaza from the river to the ring, a band of rough stone at its south edge, a round plaza of the same blue-gray in a concrete ring, a wide gray path with a concrete apron east of the solid pier, worn bare ground elsewhere, boulder groups, and a chain-link fence on a low curb round the bridge's equipment. No plants under the deck.
- **Level there:** 0.36 m inland, rising to 0.72 m at the river wall. The bridge's y = 0 is about 1.1 m above the park's real ground, so headroom under the deck reads short.
- **Railroads:** at least 5.5 m from every mapped track centerline.
- **Left out:** the fieldhouse parking lot, cars, 18th St bridge, railroads, CTA, river water, townhouses, and graffiti and murals, OSM's bulge onto the new Wells-Wentworth road (east of x = 178.7).
- **Trees:** 211 at OSM's points and the rest at LiDAR high points, each at its 2022 LiDAR height and spread; purple where the aerial is.

## Assumed

Under the viaduct: the worn ground's exact edges and everything east of the path; the paving joints' size; the fence's line (within about 2 m) and height; the ground inside it; each boulder's exact place and size.

Window sizes and rhythm by eye, and all of the fieldhouse's west and north sides; council ring wall; play equipment layout; lamps, benches, trash cans, field lights, backstop size; boulder sizes; shrubs, grasses and their colors; boats on the racks; light mottling for age. Carved columns have plain rings, not the real carving. The only lettering is the fieldhouse's real sign (CPD photo).

## Sources

The user's photos, used with permission as reference only, kept in `private/user-photos/` and not published:

| Date | Used for |
|---|---|
| 2011-11-21 (two) | wide path and apron by the solid pier, boulders, lawns up to the deck's edge |
| 2012-03-17, 2023-04-23, 2025-08-08 | river wall and lawn south of the bridge (already matched) |
| 2022-03-21 | plaza, boulders, fence and river pier from the north |
| 2023-06-04 | fence and ladder on the river pier |
| 2023-07-11 | north plaza's blue-gray color and joints, boulders along the walk |
| 2024-11-10 | blue-gray surface, stone band, boulder groups, fence, curb and the lower fence at the river wall |

Also `18th-street-bridge/private/park-bent-2026.jpg` and `mural-pier-2026.jpg` (Another Believer, CC BY-SA 4.0, 2026-09-24): the round plaza and its ring, lawn strips, bare ground and boulders by the pier.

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
