# Lakeside on the Park, 1250 S. Indiana Ave.

A brick condominium building in the Central Station area of the Near South Side: a 14-story slab along Indiana Avenue and, behind it, a six-story garage with a garden on its roof. OpenStreetMap maps both as way 151543014, with one address. The LiDAR and aerial show two joined parts under that outline, and the condominium association calls the garage "attached". The base with the pool to the west (way 151544481) is Sky55's and isn't included.

## Facts

| Fact | Sources |
|---|---|
| Name, address, 168 homes, 14 stories, 6-story attached garage, 7th-floor terrace | Condominium association (lakeside1250.com); OpenStreetMap also has 14 levels. One listing, quoted in a search summary, says 15 |
| Date | 2005 (Dream Town; homes.com, from a search summary); construction 2003-2005 (another listing, from a search summary) |
| Architect | Warman Olsen Warman, from Apartments.com as quoted in a search summary. **Not confirmed**: the page refused to open and no second source was found |
| Height | No published figure found. 2022 LiDAR: main roof 45.4 m, top of the metal roof 52.9 m |

## Measured

- Every roof and setback height, balcony positions, the two slots on Indiana Avenue and their canopies: 2022 LiDAR.
- Roofs, terraces, patios, condensers and the garden walk in plan: Cook County's 2025 aerial. It agrees with the LiDAR within about 0.5 m.
- The slab's east wall is about 3 m inside OpenStreetMap's line, which includes the ground-floor patios.

## Scaled from photos

- The north front: window columns, belts, stone base, top floors. Floor height is 3.13 m, which fits the LiDAR steps and the photo's floor count.
- The garage's north wall; balcony slabs and rails; brick and stone colors.

## Assumed

- The south front (no open photo): a mirror of the north.
- Window columns on the east and west fronts, between the measured balconies. No photo shows the west front.
- The garage's south wall, west wall, vehicle door and its place on the north wall.
- Entrance doors, patio walls, planting beds, terrace furniture, heights of small rooftop units, light aging.
- The garden's trees are left out.

## Sources

| File | Source | Author, license, date | Used for |
|---|---|---|---|
| refs/alvesgaspar-2016.jpg, and a crop | commons.wikimedia.org/wiki/File:Chicago_September_2016-31.jpg | Alvesgaspar, CC BY-SA 4.0, September 15, 2016 | North front |
| refs/chicago-architecture-today-2012.jpg | flickr.com/photos/chicagoarchitecturetoday/7187040463 | Chicago Architecture Today, CC BY 2.0, 2012 | North front, base, garage wall, metal roof, colors |
| refs/kestreltail-2022.jpg, and a crop | commons.wikimedia.org/wiki/File:NEMA_Chicago_from_NE.jpg | Percival Kestreltail, CC BY-SA 4.0, August 26, 2022 | North end of the Indiana front, balconies |
| refs/idej-elixe-2011.jpg | commons.wikimedia.org/wiki/File:One_Museum_Park_and_One_Museum_Park_West_in_2011.JPG | Idej Elixe, CC BY-SA 3.0, August 24, 2011 | North front, garage wall |
| private/pack-lidar/ | Illinois State Geological Survey LiDAR, 2022; Cook County aerial, 2025; OpenStreetMap (ODbL) | | Outline, heights, roofs |
| Reading only | lakeside1250.com; dreamtown.com/buildings/lakeside-on-the-park | | Facts |

## Check

`node tools/model-views.mjs --model lakeside-on-the-park --check --tier M --devmap --glb --expect 43,75,53`
