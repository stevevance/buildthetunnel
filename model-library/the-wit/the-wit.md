# theWit

The hotel at 201 N State St, at Lake St in the Loop, for Chicago Cityscape's Development Map (beside `state-lake-station`,
`chicago-theatre` and `harold-washington-college`). Not in a film. Module: `the-wit.js`.

| Export | Value |
|---|---|
| `THE_WIT_CENTRE` | [-87.627623, 41.886064] |
| `THE_WIT_BBOX` | [-87.627786, 41.885868, -87.627469, 41.886253] |
| `buildTheWit({ THREE, origin, entranceCanopy = true })` | a `THREE.Group` |
| `theWitSite(origin)` | one ring of [x, z] |
| `theWitBuildingFootprints(origin)` | [flat ring] of OSM way 144846553, for `replaces` |

y = 0 is the street, about 181.36 m NAVD88 (the median bare earth of the LiDAR pack). 12,100 triangles, 27 materials, 6 canvas textures
(largest 1024 px).

## The building

- **Architect:** Koo and Associates (Architect Magazine, WTTW), now KOO LLC (Skyscraper Center). Developer: ECD Company.
- **Dates:** construction from 2007, completed 2009 (Skyscraper Center).
- **Height:** 94.8 m (311 ft) and a top occupied floor at 84.7 m (Skyscraper Center). OpenStreetMap says 91 m.
- **Floors:** 26 (Skyscraper Center, OpenStreetMap). Architect Magazine and others say 27. The photos show 20 room floors, a five-story
  foot and the bar, which makes 26.

## Measured, scaled, assumed

- **Measured:** the outline (OSM). Roof heights (Cook County LiDAR, 2022, read from harold-washington-college's site pack and moved 1.2 m
  west and 1 m north to fit the outline): parapet and concrete frame 94.2 m, rooftop houses 95.6-96.7 m, bar roof 89.3-92.7 m, glazed roof
  91.7 m at the west eave and 93.1 m at the ridge, small terrace 85.0 m, slot roof 88.3 m, canopy 4.3 m. What stands on the roofs: 2025
  orthophoto (+-0.5 m).
- **Scaled from photos:** room floors of 2.865 m from 27.4 m up, by fitting the State St photos' perspective to the published 84.7 m;
  the bolt's corners at 41.7 m and 67.5 m (+-0.5 m); the divisions of the State St, Lake St and east walls (+-0.4 m).
- **Assumed:** the alley side; the glass at the foot of the white north half; the east side below the Harold Washington College roof; the
  0.7 m step between the two planes of glass; the service door; the terrace's tables and parasols' heights; light grime.
- **Differs from the real one on purpose:** the entrance canopy stops 1.5 m short of OSM's outline, to clear the stair drawn by
  `state-lake-station`, which also already replaces the canopy's OSM way (1177936133). Without the station on the map, replace that way too.
  No name, logo or flags. The clock-like sculpture on the State St sidewalk is left out as artwork.

## Sources

| File | URL | Author | License | Date | Used for |
|---|---|---|---|---|---|
| `refs/wit-west-a.jpg` | https://www.flickr.com/photos/warrenlemay/52901368599/ | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | the white north half, the slot |
| `refs/wit-west-b.jpg` | https://www.flickr.com/photos/warrenlemay/52901655183/ | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | floors, the bolt |
| `refs/wit-west-c.jpg` | https://www.flickr.com/photos/warrenlemay/52901207056/ | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | the foot, the entrance |
| `refs/wit-southwest.jpg` | https://www.flickr.com/photos/warrenlemay/52901597960/ | Warren LeMay | CC BY-SA 2.0 | 2022-11-07 | the bolt's fold, the open frame |
| `refs/wit-east-a.jpg` | https://www.flickr.com/photos/orijinal/6541534133/ | orijinal | CC BY 2.0 | 2011-10-16 | the east side |
| `refs/wit-east-b.jpg` | https://www.flickr.com/photos/orijinal/14807037380/ | orijinal | CC BY 2.0 | 2013-10-20 | the east side |
| `../harold-washington-college/refs/flickr-6541557467.jpg` | https://www.flickr.com/photos/orijinal/6541557467/ | orijinal | CC BY 2.0 | 2011-10-16 | the east side, lower down |
| `../joffrey-tower/refs/` (chicago-20240928-004, state-street-chicago-il) | see joffrey-tower.md | see there | see there | 2024, 2022 | the Lake St side |

Also: OpenStreetMap (ODbL); Cook County's 2022 LiDAR and 2025 orthophoto; https://www.skyscrapercenter.com/building/thewit-hotel/9078 and
https://www.architectmagazine.com/design/buildings/the-wit_o/ (read for facts only). WTTW's page refused the request; its architect and date
came from a search summary.
