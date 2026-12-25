# Clinton station, CTA Green and Pink Lines (540 W Lake St)

Built 2026-12-24 for Chicago Cityscape's Development Map: the station as it stands in 2026, x -111.5 to 21.9 (133 m), the length of the platforms.

## History

- Opened October 16, 1909, replacing Canal station, a block east. Rebuilt in 1970 (the Northwest Passage to the C&NW terminal, closed 1989 and since removed).
- Closed January 9, 1994 and reopened May 12, 1996 after the Green Line rebuild (design: Skidmore, Owings & Merrill). That is the mezzanine, stairs, elevator, ramps and western canopies seen today; the 1909 canopies at the east ends were kept.
- Two side platforms, two tracks, no transfer bridge. The elevator joins the street and the mezzanine only; the two long ramps join the mezzanine to the platforms.
- Way in: a stair (southwest) and an up escalator and elevator (southeast). The northwest stair is exit only.

Sources: chicago-l.org, "Clinton/Lake" (https://www.chicago-l.org/stations/clinton-lake.html) and Wikipedia, both read 2026-12-24, facts only.

## What OpenStreetMap maps

13663061 is a relation, not a way (outer way 1020403499). It outlines the mezzanine under the tracks and the elevator's landing. Platforms (193683942, 193683943), canopies (1501510107, 1501510108), elevator (1501510084), stairs, escalator and ramps are mapped separately. `clintonLakeStationBuildingFootprints` returns the mezzanine relation's outline and nothing else, so the canopies (building=roof) and the elevator (building=yes) stay on the basemap if it draws them.

## Position: a known offset

OpenStreetMap's outlines here lie about 1.5 m north and 1 m west of the 2022 LiDAR and the 2025 aerial (five neighboring buildings and the canopies agree on it). The model follows OpenStreetMap, as the basemap, `ogilvie-500-west-madison`'s walls and `lake-street-l-kennedy` do; at the true spot the elevator would cut into Ogilvie's wall as that model draws it. Heights were read from the LiDAR with the offset taken into account.

## Heights (metres over the street)

| Part | Height | From |
|---|---|---|
| Top of rail | 10.9 at the west end, 11.6 at the east | LiDAR |
| Platforms | 1.0 over the rail | LiDAR, 0.9 to 1.1 |
| Canopies | 15.3 to 15.7 | LiDAR |
| Elevator | 16.3 | LiDAR |
| Ramp roofs | about 15.6 down to 9.6 | LiDAR, straightened to one slope |
| Glass stair boxes | 15.75 at the crest | LiDAR |
| Mezzanine floor | 5.95 | the street stairs' roofs (LiDAR) less headroom scaled from photos |

y = 0 is about 181.0 m NAVD88 (Ogilvie's models use 180.6). Metra's rails are 5.42 m up in those models, and the LiDAR agrees, so the 'L' runs about 6.1 m over them.

## Neighbors

- Neither `ogilvie-500-west-madison` nor `ogilvie-embankment` draws any of this station. The stair at Clinton seen in the film is a plain box in the film's own city layer (city-wide.js, i = 37740).
- Drawn together with both (`private/joint.js`), nothing overlaps. This model stops at x 21.9, where the girder bridge over Metra's tracks starts; that bridge is left out, and `lake-street-l-kennedy` ends at about x -230, so the map has gaps in the 'L' on both sides unless another model fills them.

## Assumed or simplified

- Columns' distance from the tracks (6.45 m each side); the two end bents (x -109.5 and 18.6); arms under the ramps. The other eight bents are the cross girders' marks in the 2025 aerial, about 1 m.
- Girder depths, truss spacings, stair landings: scaled from photos, about 10%.
- One even slope on the ramps (the real ones have level landings). Inside the mezzanine: a booth, six turnstiles.
- Windbreaks' and bins' places. The wear, except the rust on the south ramp.
- The rail's height reads the top of what the LiDAR saw between the platforms; good to about 0.1 m.
- Left out: signs, lettering, heaters, cables, signals.

## Sources

| Source | Terms | Used for |
|---|---|---|
| OpenStreetMap, 2026-12-24 (Overspan) | ODbL | the plan |
| ISGS IL_Cook_DSM_2022, IL_Cook_DTM_2022 (`private/pack-lidar`) | public | heights |
| Cook County CookOrtho2025 (`private/pack-lidar`) | County's public service | roofs, bents |

Photos in `refs/commons/` (1600 to 1920 px copies):

| File | Photo | Author | License | Date |
|---|---|---|---|---|
| `clinton-and-ogilvie-stations-chicago-il-october-2026.jpg` | [Clinton and Ogilvie stations - Chicago, IL - October 2026](https://commons.wikimedia.org/wiki/File:Clinton_and_Ogilvie_stations_-_Chicago,_IL_-_October_2026.jpg) | AlphaBeta135 | CC BY 4.0 | 2026-10-13 11:17 |
| `clinton-station-july-2019-2.jpg` | [Clinton station July 2019 (2)](https://commons.wikimedia.org/wiki/File:Clinton_station_July_2019_(2).jpg) | Cards84664 | CC BY-SA 4.0 | 2019-07-10 10:54 |
| `clinton-station-july-2019.jpg` | [Clinton station July 2019](https://commons.wikimedia.org/wiki/File:Clinton_station_July_2019.jpg) | Cards84664 | CC BY-SA 4.0 | 2019-07-10 09:49 |
| `clinton-cta-070729.jpg` | [Clinton CTA 070729](https://commons.wikimedia.org/wiki/File:Clinton_CTA_070729.JPG) | User:JeremyA | CC BY-SA 2.5 | 2007-07-29 |
| `green-line-clinton.jpg` | [Green Line @ Clinton](https://commons.wikimedia.org/wiki/File:Green_Line_@_Clinton.jpg) | Eric Allix Rogers from Chicago, USA | CC BY-SA 2.0 | 2010-02-06 14:44 |
| `20040329-01-cta-clinton-st-green-line-station.jpg` | [20040329 01 CTA Clinton St. Green Line Station](https://commons.wikimedia.org/wiki/File:20040329_01_CTA_Clinton_St._Green_Line_Station.jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2004-03-29 08:44 |
| `20040329-03-cta-green-line-clinton-st-station.jpg` | [20040329 03 CTA Green Line Clinton St. station](https://commons.wikimedia.org/wiki/File:20040329_03_CTA_Green_Line_Clinton_St._station.jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2004-03-29 08:45 |
| `20040329-04-cta-green-line-clinton-st-station-7191051098.jpg` | [20040329 04 CTA Green Line Clinton St. station (7191051098)](https://commons.wikimedia.org/wiki/File:20040329_04_CTA_Green_Line_Clinton_St._station_(7191051098).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2004-03-29 00:00 |
| `20040329-06-cta-green-line-clinton-st-station-7191049546.jpg` | [20040329 06 CTA Green Line Clinton St. station (7191049546)](https://commons.wikimedia.org/wiki/File:20040329_06_CTA_Green_Line_Clinton_St._station_(7191049546).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2004-03-29 00:00 |
| `20110201-14-cta-l-clinton.jpg` | [20110201 14 CTA L @ Clinton](https://commons.wikimedia.org/wiki/File:20110201_14_CTA_L_@_Clinton.jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2011-02-01 17:15 |
| `20130305-36-cta-green-line-l-clinton-8582961176.jpg` | [20130305 36 CTA Green Line L @ Clinton (8582961176)](https://commons.wikimedia.org/wiki/File:20130305_36_CTA_Green_Line_L_@_Clinton_(8582961176).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2013-03-05 00:00 |
| `cta-green-line-crossing-over-metra-ogilvie-tracks.jpg` | [CTA Green Line crossing over Metra Ogilvie tracks](https://commons.wikimedia.org/wiki/File:CTA_Green_Line_crossing_over_Metra_Ogilvie_tracks.jpg) | AlphaBeta135 | CC BY 4.0 | 2024-05-11 08:14 |
| `20120604-02-cta-l-clinton-8370921339.jpg` | [20120604 02 CTA L @ Clinton (8370921339)](https://commons.wikimedia.org/wiki/File:20120604_02_CTA_L_@_Clinton_(8370921339).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2012-06-04 00:00 |
| `lines-at-clinton-street-l-station-5703406218.jpg` | [Lines at Clinton Street L Station (5703406218)](https://commons.wikimedia.org/wiki/File:Lines_at_Clinton_Street_L_Station_(5703406218).jpg) | vxla from Chicago, US | CC BY 2.0 | 2011-05-07 13:34 |
| `20110819-01-cta-pink-line-l-clinton-6728229189.jpg` | [20110819 01 CTA Pink Line L @ Clinton (6728229189)](https://commons.wikimedia.org/wiki/File:20110819_01_CTA_Pink_Line_L_@_Clinton_(6728229189).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 19 August 2011 |
| `20160728-07-metra-ogilvie-center-33179187044.jpg` | [20160728 07 Metra, Ogilvie Center (33179187044)](https://commons.wikimedia.org/wiki/File:20160728_07_Metra,_Ogilvie_Center_(33179187044).jpg) | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2016-07-28 09:38 |

Not used: Mapillary (none searched or opened), chicago-l.org's photos (no open license), Google Maps, Nearmap, news photos. Flickr was not searched directly: Openverse's search refused the request (rate limit). Many of the Commons photos came from Flickr.

## The check

Tier M, `--devmap --glb`: passed, 40,260 triangles, 23 materials, 133.4 x 54.7 m, top 16.3 m. Seven flicker warnings, each 0.12 m² or less, at joints between frames.
