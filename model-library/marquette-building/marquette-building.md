# Marquette Building sources and notes

Model: `model-library/marquette-building/marquette-building.js`, for Chicago Cityscape's Development Map. 140 S. Dearborn St.
(56 W. Adams St.), Chicago. Holabird & Roche, architects; George A. Fuller Company, builder. Shown as it stands today.

## What the sources say

- **Dates:** designed 1894 (HABS); the City's report says it opened in 1893-94, and the owner's brochure says it was completed in 1895.
- **1905 addition:** one bay, 16 stories, the west 26 feet of the Adams Street front, slightly set back (City landmark report).
- **Floors:** 16 stories, and a 17th behind the cornice. The City's report says the cornice came off around 1950 and a 17th floor went up in its place.
- **Cornice:** restored in glass fiber reinforced concrete, finished April 9, 2003 (McClier; T. Gunny Harboe, lead architect). About 8 ft tall, reaching about 6.5 ft over the sidewalk (MacArthur Foundation).
- **Landmarks:** Chicago Landmark, 1975; National Historic Landmark, 1976.
- **Light court:** finished in white enameled brick, inside an E-shaped plan (City landmark report).

## Dimensions

| What | Value | How |
|---|---|---|
| Lot | 42.3 x 57.3 m | OpenStreetMap way 124865455; HABS gives 188 ft on Dearborn |
| Bays | 7.09 m on Dearborn, 6.76 m on Adams | HABS typical floor plan, 1965 |
| Court | 21.4 m between the wings; the south wing 17.4 m deep, the north 15.4 m | HABS plan |
| Main roof | 63.5 m | 2022 LiDAR |
| Cornice top | 64.4 m | LiDAR returns along the edge (64-65 m) and the documented 8 ft height |
| Elevator penthouse | 70 m | LiDAR |
| Court floor, alley wing | 12.2 m, 9.2 m | LiDAR |
| Floor to floor, 4th to 14th | 3.82 m | Fitted to window sills in d1.jpg, tied to the roof and to the bay width; +-0.4 m |
| Entrance and lower floors | see the code | Scaled from d2.jpg by the documented bay width |

The LiDAR grid sits about 1 m east and south of the OpenStreetMap outline here. The model keeps the outline. The street is y = 0 (180.81 m
NAVD88, from the State's 2022 ground model), the same convention as federal-plaza, whose bounding box ends 13 m south of this one.

## Assumed

- The alley walls: buff common brick, two sash windows to a bay. No open photo shows them.
- The alley front of the front block carries the street design round the corner; its short west return is banded and blind.
- The light court's windows and the elevator hall's; the court floor's skylights and duct are simplified from the orthophoto.
- The walls against the National Building are blind. Its light court lines up with this one.
- The rooms on the roof are plain boxes. The aging (soot, slightly uneven brick) is generic.
- The four bronze reliefs are plain panels. There is no lettering, and the lobby isn't modeled.

## Photos and drawings (Wikimedia Commons, in refs/)

| File | URL | Author | License | Date | Taken from it |
|---|---|---|---|---|---|
| b1.jpg (cropped) | https://commons.wikimedia.org/wiki/File:Marquette_Building_(6039062516).jpg | Teemu008 from Palatine, Illinois | CC BY-SA 2.0 | 2010-08-12 10:34 | the top floors, banding, the 1905 bay, sunlit color |
| c2.jpg (cropped) | https://commons.wikimedia.org/wiki/File:Marquette_Building_-_Chicago_IL_(7833792256).jpg | Esther Westerveld from Nieuwkoop, Nederland | CC BY 2.0 | 2012-07-18 16:18 | belts, pier moldings, the lower floors |
| c3.jpg | https://commons.wikimedia.org/wiki/File:Marquette_Building_-_Chicago_IL_(7833799858).jpg | Esther Westerveld from Nieuwkoop, Nederland | CC BY 2.0 | 2012-07-18 16:19 | cornice brackets, Chicago windows |
| d1.jpg | https://commons.wikimedia.org/wiki/File:Marquette_Building_exterior_overview_-_Chicago_Illinois.jpg | en:User:TonyTheTiger) | CC BY-SA 3.0 | 2006-12-10 (uploaded) | floor heights, proportions, overcast color |
| d2.jpg | https://commons.wikimedia.org/wiki/File:Marquette_Building_exterior_entry_detail_-_Chicago_Illinois.jpg | en:User:TonyTheTiger) | CC BY-SA 3.0 | 2006-12-10 (uploaded) | the entrance |
| habs-plan.png | https://commons.wikimedia.org/wiki/File:Marquette_Building,_140_South_Dearborn_Street,_Chicago,_Cook_County,_IL_HABS_ILL,16-CHIG,70-_(sheet_2_of_3).png | see file page | Public domain | Documentation compiled after 1933 | plan and bays |
| habs-site.png | https://commons.wikimedia.org/wiki/File:Marquette_Building,_140_South_Dearborn_Street,_Chicago,_Cook_County,_IL_HABS_ILL,16-CHIG,70-_(sheet_1_of_3).png | see file page | Public domain | Documentation compiled after 1933 | the 1905 bay, the alley |

`private/commons.json` lists everything the search found.

## Other sources

- City of Chicago landmark designation report, "Marquette Building" (archive.org, CityOfChicagoLandmarkDesignationReports).
- MacArthur Foundation: press release of April 9, 2003, and the Marquette Building brochure (marquette.macfound.org).
- OpenStreetMap (ODbL). 2022 Cook County LiDAR from the Illinois State Geological Survey, and Cook County's 2025 orthophoto, both in `private/pack-lidar/`.
- Not used: Mapillary, Google Maps, Nearmap. The National Historic Landmark nomination itself wasn't opened.
