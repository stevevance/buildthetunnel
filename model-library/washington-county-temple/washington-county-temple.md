# Cook County Administration Building and Chicago Temple: research

Research only, 2026-12-22. Nothing is built. Numbers are in `refs/measurements.json` (local metres about -87.63020, 41.88286;
y = 0 at 180.80 m NAVD88). No Google Maps, listing photos, news photos, Nearmap, Mapillary or Photos-library pictures were used.

## Facts

| | County building, 69 W Washington | Chicago Temple, 77 W Washington |
|---|---|---|
| OSM way | 124865434 | 137060374 |
| Stories | 35 (SOM, OSM) | 23 (OSM, Wikipedia; another site says 29) |
| Height | 144.7 m roof (LiDAR); 475 ft published | 173 m / 568 ft published; LiDAR sees 164.45 m (2018), 160.1 m (2022) |
| Designer, date | Skidmore, Owings & Merrill, completed 1965 | Holabird & Roche, completed 1924; Sky Chapel 1952 |
| Shape | 52.8 x 35.8 m tower on a 55.6 x 38.8 m girder band; 38.6 m annex on the south | 25.3 x 56.3 m shaft; roofs at 82.5 and 90.2 m; spire over the north end |

- **County grid (counted):** 18 bays on Washington, 12 on Dearborn, 31 window rows, then a black louvered crown one
  panel per bay. Bays are 2.85 m (about 9 ft 4 in), floors about 3.84 m. Calculated, not published.
- **County base:** the girder band's top is 15.5 m up (LiDAR). It is about 7.5 m deep, scaled from a photo, on four piers across
  Washington about 17 m apart. Lobby glass is set back behind the piers.
- **Temple spire:** the LiDAR's cone narrows evenly and would close at 168.5 m; the cross takes it to 173 m.
- **Light court:** open to the east above 18.2 m, from z -6.8 to 12.8.
- **Court between them:** 14.3 m wide, level, 0.2 m above the street. A 6 m high structure closes its south end; no photo shows
  it. Miro's Chicago (1981) stands near Washington St. Leave it out.
- **Temple's court wall:** blank limestone with shallow pointed arches and small stained-glass windows low down. A marker site's
  search summary says ten; the page itself refused us.
- **Neighbors' ground:** daley-center (y = 0 at 180.75 m) stops at Washington's north curb, city-hall (180.81 m) at Clark's west curb.
  No overlap if this ground stops at its own curbs.
- **OSM offset:** outlines are about 1.4 m west and 1 m north of the LiDAR walls.

## Not verified

- Temple's Clark St bays below the crown, its south wall since 1974, and today's storefronts (photos of them show Harris, about 2010).
- The county building's annex on the west and south, and the court link.
- Colors: judged by eye from photos.
- Cook County's 2025 aerial: its server's security certificate failed, so it was skipped rather than bypassed.
- HABS: its search returned nothing readable. No landmark or National Register paper was found.

## Sources

| Data | Source | License |
|---|---|---|
| `refs/osm.json`, `osm.ql` | OpenStreetMap, through `cli/overpass.php` | ODbL, (c) OpenStreetMap contributors |
| `refs/IL_Cook_*.tif`, `lidar-heights.png`, `lidar_grid.py`, `measure.py`, `measure2.py` | ISGS `IL_Cook_DTM_2022`, `IL_Cook_DSM_2022`, `IL_Cook_DSM_2018` | public |
| `refs/naip.jpg` | USGS/USDA NAIP, `USGSNAIPImagery` service; date not checked | public domain |
| facts | https://www.som.com/projects/brunswick_building ; https://en.wikipedia.org/wiki/Cook_County_Administration_Building ; https://en.wikipedia.org/wiki/Chicago_Temple_Building | read only |
| `private/som-1.jpg` (Richard Nickel), `som-2.jpg`, `som-5.jpg` (Hedrich Blessing) | https://www.som.com/projects/brunswick_building , credits from the file names | all rights reserved; private reference |

### Photos (Wikimedia Commons, about 1600-1900 px)

| File | Commons page | Author | License | Date | Shows |
|---|---|---|---|---|---|
| `temple-lobby-model.jpg` | [Lobby PC160186.jpg](https://commons.wikimedia.org/wiki/File:Lobby_PC160186.jpg) | Chris Light | CC BY-SA 4.0 | 2011-12-16 15:08:24 | The church's own model in its lobby: massing of crown and shaft |
| `temple-atop.jpg` | [Atop Chicago (5394336267).jpg](https://commons.wikimedia.org/wiki/File:Atop_Chicago_(5394336267).jpg) | edward stojakovic from Portland, OR, Uni | CC BY 2.0 | Taken on 21 May 200 | Parsonage terrace, foot of a pinnacle |
| `temple-bars.jpg` | [Bars and Buildings (16726884230).jpg](https://commons.wikimedia.org/wiki/File:Bars_and_Buildings_(16726884230).jpg) | Amaury Laporte | CC BY 2.0 | 2006-07-22 19:05 | Temple and county building behind the Picasso |
| `temple-1974.jpg` | [1974-GM050-905 (4158375232).jpg](https://commons.wikimedia.org/wiki/File:1974-GM050-905_(4158375232).jpg) | Joe+Jeanette Archie | CC BY 2.0 | 2009-12-04 11:05 | BEST AERIAL: Clark face, crown, both roofs, south wall |
| `temple-1941.jpg` | [Chicago Temple Building, Chicago, Clark and Washington Sts, ](https://commons.wikimedia.org/wiki/File:Chicago_Temple_Building,_Chicago,_Clark_and_Washington_Sts,_known_as_the_%27Skyscraper_Church%27_of..._(NBY_415204).jpg) | Unknown authorUnknown author | Public domain | 1941 | Postcard before the county building |
| `temple-public.jpg` | [ChicagoTemple.jpg](https://commons.wikimedia.org/wiki/File:ChicagoTemple.jpg) | No machine-readable author provided. Jrp | Public domain | 24 March 2007 (acco | Crown from below |
| `both-2010b.jpg` | [Chicago (ILL) Downtown, North Clark St. " Richard Daley Cent](https://commons.wikimedia.org/wiki/File:Chicago_(ILL)_Downtown,_North_Clark_St._%22_Richard_Daley_Center_%22_1965_%26_%22_Chicago_Temple_Building_%22_1924_(4824212241).jpg) | (vincent desjardins) from Paris, France | CC BY 2.0 | 2010-06-09 22:24 | Both down Clark St |
| `temple-clark-lobby.jpg` | [Entrance PC160279.jpg](https://commons.wikimedia.org/wiki/File:Entrance_PC160279.jpg) | Chris Light | CC BY-SA 4.0 | 2011-12-16 16:06:54 | Clark lobby from inside |
| `temple-sky2024.jpg` | [Chicago Picasso (September 2024) 4 (54285583397).jpg](https://commons.wikimedia.org/wiki/File:Chicago_Picasso_(September_2024)_4_(54285583397).jpg) | Nairn McWilliams | CC BY-SA 2.0 | 2024-09-27 17:25 | Crown corner and top of the blank east wall, 2024 |
| `both-2008.jpg` | [031508 - Daley Plaza - Chicago (2336617394).jpg](https://commons.wikimedia.org/wiki/File:031508_-_Daley_Plaza_-_Chicago_(2336617394).jpg) | southie3 | CC BY 2.0 | 2008-03-15 15:36 | Girder panels and a pier |
| `temple-1.jpg` | [Chicago - Temple - 01.jpg](https://commons.wikimedia.org/wiki/File:Chicago_-_Temple_-_01.jpg) | HaSt | CC BY-SA 4.0 | 2014-09-08 22:45:19 | Aerial: spire, crown, county roof edge and crown panels |
| `temple-2.jpg` | [Chicago Temple Building 01.jpg](https://commons.wikimedia.org/wiki/File:Chicago_Temple_Building_01.jpg) | Sailko | Public domain | 2016-10-26 15:14:33 | Temple from Clark St, north and west faces |
| `temple-3.jpg` | [Methodist Temple (Chicago).jpg](https://commons.wikimedia.org/wiki/File:Methodist_Temple_(Chicago).jpg) | Chris Light | CC BY-SA 4.0 | 2018-04-15 | Corner of Clark and Washington: base, belt course, arched portal, signs |
| `temple-4.jpg` | [Chicago Temple Building2.jpg](https://commons.wikimedia.org/wiki/File:Chicago_Temple_Building2.jpg) | Antoine Taveneaux | CC BY-SA 3.0 | not given | Crown and spire from Daley Plaza, close |
| `temple-5.jpg` | [Chicago Temple Building (First United Methodist Church).jpg](https://commons.wikimedia.org/wiki/File:Chicago_Temple_Building_(First_United_Methodist_Church).jpg) | Cameron Murray | CC BY-SA 4.0 | 19 October 2024 (ac | North face head on, 2nd belt to spire tip (window grid) |
| `temple-6.jpg` | [Chicago Temple Building3.jpg](https://commons.wikimedia.org/wiki/File:Chicago_Temple_Building3.jpg) | Antoine Taveneaux | CC BY-SA 3.0 | not given | North face and the blank east wall |
| `temple-clark-door.jpg` | [Clark St Entrance PA170077.jpg](https://commons.wikimedia.org/wiki/File:Clark_St_Entrance_PA170077.jpg) | Chris Light | CC BY-SA 4.0 | 2008-10-17 14:38:09 | 31 N Clark lobby door |
| `temple-west.jpg` | [First Methodist PC160284.jpg](https://commons.wikimedia.org/wiki/File:First_Methodist_PC160284.jpg) | Chris Light | CC BY-SA 4.0 | 2011-12-16 16:10:14 | Clark St church portal with rose window |
| `temple-skychapel.jpg` | [Sky Chapel (exterior) PC160259.jpg](https://commons.wikimedia.org/wiki/File:Sky_Chapel_(exterior)_PC160259.jpg) | Chris Light | CC BY-SA 4.0 | 2011-12-16 15:51:31 | Sky chapel windows, gallery and floodlights |
| `temple-2639.jpg` | [Chicago Temple (2639627898).jpg](https://commons.wikimedia.org/wiki/File:Chicago_Temple_(2639627898).jpg) | Reading Tom from Reading, UK | CC BY 2.0 | 2006-01-14 21:24 | Temple down Clark St |
| `county-1.jpg` | [Cook County Adm. Building - Exterior 1 (8401383640).jpg](https://commons.wikimedia.org/wiki/File:Cook_County_Adm._Building_-_Exterior_1_(8401383640).jpg) | Chicago Architecture Today | CC BY 2.0 | 2012-10-29 23:18 | Dearborn/Washington corner: piers, girder, flare |
| `county-2.jpg` | [Cook County Adm. Building - Exterior 2 (8401384086).jpg](https://commons.wikimedia.org/wiki/File:Cook_County_Adm._Building_-_Exterior_2_(8401384086).jpg) | Chicago Architecture Today | CC BY 2.0 | 2012-10-29 23:17 | North and east faces, black crown |
| `county-3.jpg` | [Cook County Adm. Building - Exterior 3 (8401381552).jpg](https://commons.wikimedia.org/wiki/File:Cook_County_Adm._Building_-_Exterior_3_(8401381552).jpg) | Chicago Architecture Today | CC BY 2.0 | 2012-10-29 22:17 | South annex and tower from the east |
| `county-4.jpg` | [Cook County Adm. Building - Exterior 4 (8400292097).jpg](https://commons.wikimedia.org/wiki/File:Cook_County_Adm._Building_-_Exterior_4_(8400292097).jpg) | Chicago Architecture Today | CC BY 2.0 | 2012-10-29 22:16 | Dearborn face: 12 crown panels, annex joint |
| `county-2024.jpg` | [Chicago-20240927-109 (54286896620) closeup Cook County build](https://commons.wikimedia.org/wiki/File:Chicago-20240927-109_(54286896620)_closeup_Cook_County_building.jpg) | Nairn McWilliams | CC BY-SA 2.0 | 2024-09-27 17:41 | Girder panels, soffit, lobby glass, travertine core, from the court |
| `county-ken1.jpg` | [Cook County Administration Building (9181641122) (1).jpg](https://commons.wikimedia.org/wiki/File:Cook_County_Administration_Building_(9181641122)_(1).jpg) | Ken Lund from Reno, Nevada, USA | CC BY-SA 2.0 | 2013-06-27 02:05 | Washington face head on: 18 bays by 31 window rows |
| `county-ken2.jpg` | [Cook County Administration Building (9181641122) (2).jpg](https://commons.wikimedia.org/wiki/File:Cook_County_Administration_Building_(9181641122)_(2).jpg) | Ken Lund from Reno, Nevada, USA | CC BY-SA 2.0 | 2013-06-27 02:05 | The same, wider |
| `both-2024.jpg` | [Daley Plaza 20241014 135703 (54069227735).jpg](https://commons.wikimedia.org/wiki/File:Daley_Plaza_20241014_135703_(54069227735).jpg) | David B. Gleason from Chicago, IL | CC BY-SA 2.0 | 2024-10-14 13:57 | Washington face, piers, lobby (cropped by us to leave out a child) |
| `both-2010.jpg` | [Harris Bank Ticker Taped (4691888440).jpg](https://commons.wikimedia.org/wiki/File:Harris_Bank_Ticker_Taped_(4691888440).jpg) | vxla from Chicago, US | CC BY 2.0 | 2010-06-11 11:27 | Temple corner storefront and church sign |
| `both-2017.jpg` | [First United Methodist Church (34656645943).jpg](https://commons.wikimedia.org/wiki/File:First_United_Methodist_Church_(34656645943).jpg) | seligmanwaite | CC BY 2.0 | 2017-04-06 17:04 | Spire, gallery and crown at eye level |

## Decisions (the user, 2026-12-22)

- Two models: `cook-county-admin-69-w-washington` (tier M, 40,000 triangles; owns the court) and `chicago-temple` (tier M, 60,000). All 12 details approved.
- The Miró is left out completely. No storefront signs. The Temple's cross stays.
- Nearmap angled views (`private/nm-{north,east,south,west}.png`, March 2026) and Mapillary are approved as look-only references for these two buildings.
