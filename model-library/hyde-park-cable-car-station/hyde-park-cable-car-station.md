# Hyde Park Historical Society, the old cable car station (`hyde-park-cable-car-station`)

Made: 2027-01-02. Last changed: 2027-01-02.

The first building built for TODO #27 (buildings within 100 ft of the cab ride's platforms): it stands 15 m from the 55th-56th-57th stop's.
Also for Chicago Cityscape's Real-Time Development Map (`js/models/hyde-park-cable-car-station.js` there). Not placed in the film yet.

Open sources only: yes

`groundElevationNAVD88_m`: 179.7 (the Lake Park Ave sidewalk, 2017 LiDAR)

## Notes

- **Measured:** eaves at 3.5 m, ridge at 6.3 m, the flare of the eaves, the bank (4.5 m at the back of the building, 4.8 m at the track), the trees' places.
- **The roof overhangs to the east past OpenStreetMap's outline** by about 1 m; the LiDAR's edge is used.
- **From the photo:** the five bays and their sizes, scaled from its perspective; the south windows; colors.
- **Assumed:** the north side (as the south), the blank back wall and the gap behind it, the narrow north opening as a door, the chimney's make. A small raised spot in the LiDAR marks the chimney's place.
- **Date:** the Society's pages and news reports say 1893 or 1893-94, and differ on which company built it, so the text says "about 1893".
- **Photos wanted:** the north side, and the street front square on.

The module's header comment:

```
The Hyde Park Historical Society's headquarters, 5529 S Lake Park Ave, Chicago: a small brick waiting room built for the
cable cars in about 1893, tucked into the Metra Electric embankment beside the 55th-56th-57th St stop.

Its roof, eaves and the ground round it come from Cook County LiDAR flown in 2017. The street front and the south side
follow Erica Fischer's photo of January 7, 2009 (CC BY 2.0). Assumed: the north side (drawn like the south), the plain
back wall, the narrow north opening as a door, and the chimney's make. Signs are left off.

y = 0 is the Lake Park Ave sidewalk, 179.7 m NAVD88. Metres; +x east, +z south. 3,439 triangles, 13 materials.
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| `refs/from-lake-park-ave-2009.jpg`: [Hyde Park Historical Society/Cable car terminal](https://www.flickr.com/photos/walkingsf/4424500364/) | street front, south side, retaining wall, colors | Erica Fischer | CC BY 2.0 | 7 January 2009 |
| not saved: USGS 3DEP point cloud, Cook County | roof, bank, trees | USGS, Illinois State Geological Survey | public data | 2017 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | curb, sidewalk, trees | Cook County GIS | county public imagery | April 2025 |
| not saved: [OpenStreetMap way 147249816](https://www.openstreetmap.org/way/147249816) | outline, name | OpenStreetMap contributors | ODbL | read January 2027 |
| text only: [the Society's page on the building](https://www.hydeparkhistory.org/our-location) and news reports, as quoted in a web search | date and use | as named | facts only | read January 2027 |

## Views

`node tools/model-views.mjs --model hyde-park-cable-car-station --check --tier S --devmap` (in the film's folder), plus `sw=-13,4.5,13@0,2.2,0.5@42` and `west=-15,2,-3@0,2.6,0@50`.
