# 1111 South Wabash, 1111 S. Wabash Ave.

A condominium tower in the South Loop, on a five-level brick base with parking, shops and a pool deck. OpenStreetMap maps the tower (way 150720471) and base (way 150720478) separately; they are one building, and the model replaces both. The hotel at 55 E. 11th St. (way 150720485) is a separate building and isn't included.

## Where sources disagree

| Fact | Sources |
|---|---|
| Floors | 34 (CTBUH, the property manager); 36 (OpenStreetMap; the KTGY firm's page, as quoted by a search summary) |
| Date | 2004 (CTBUH, HighRises.com); 2003 (Apartments.com); 2005 (another listing). A December 2003 photo shows it standing with a construction hoist |
| Architect | Fujikawa Johnson & Associates, and PPKS (CTBUH). KTGY also claims it in its portfolio; that page now returns 404 |
| Homes | 247 (property manager); 250 (KTGY); 297 (Compass) |

Developer: The Gammonley Group (CTBUH). Only the CTBUH page was read in full; the listing figures come from search summaries.

## Published and measured

- Top: 111.9 m (367 ft), CTBUH. LiDAR misses the crown.
- Base outline: OpenStreetMap. Its deck, 16.5 m, and the two lower east roofs, 74.1 and 89.9 m: 2022 LiDAR.
- Setbacks, roofs and pool deck in plan: the 2025 aerial, shifted about 1.5 m west to match OpenStreetMap.

## Scaled from photos

- Floors: 28 stories over the deck, 2.88 m each up to 74.1 m and 3.16 m above, from counts of balconies between the LiDAR roofs.
- Crown windows and louvers, balconies, window columns, the Wabash front, the south wall.

## Assumed

- The third east roof (96.2 m) and the south wing's roof (99.4 m): floor counts carried up from LiDAR, about 1 to 2 m either way.
- The south wing's east wall, the base's north and alley walls, and the main block's narrow windows on Wabash.
- Exact shopfronts and the lobby entrance and canopy; the 2024 photo shows them only at a sharp angle.
- Screens between the curved balconies, rooftop unit heights, terrace walls, planters, furniture, light aging.

## Sources

| File | Source | Author, license, date | Used for |
|---|---|---|---|
| refs/grant-park-2015.jpg, and a crop | commons.wikimedia.org/wiki/File:South_Loop_Chicago_June_2015_002.jpg | King of Hearts, CC BY-SA 4.0, June 28, 2015 | East and north walls, crown |
| refs/lemay-wabash-2024.jpg | flickr.com/photos/warrenlemay/54509195135 | Warren LeMay, CC BY-SA 2.0, January 10, 2024 | West and south walls, base |
| refs/creager-garage-2025.jpg | flickr.com/photo.gne?id=54756985670 | Keith Creager, CC BY 4.0, August 23, 2025 | The base's corner and south wall |
| refs/wilson-wabash-2003.jpg | commons.wikimedia.org/wiki/File:Chicago_20031231_47_Wabash_Ave._@_Roosevelt_Rd._(6816992141).jpg | David Wilson, CC BY 2.0, December 31, 2003 | Construction date |
| private/pack-lidar/ | Illinois State Geological Survey LiDAR, 2022; Cook County aerial, 2025; OpenStreetMap (ODbL) | | Outlines, heights, roofs |
| Reading only | skyscrapercenter.com/building/1111-south-wabash/11102 | CTBUH | Height, floors, date, architects |

## Check

`node tools/model-views.mjs --model 1111-s-wabash --check --tier M --devmap --glb --expect 52,50,112`
