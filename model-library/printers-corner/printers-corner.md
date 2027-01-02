# Printers Corner, 733 S. Wells St. (`printers-corner`)

Made: 2027-01-02. Last changed: 2027-01-02.

For Chicago Cityscape's Real-Time Development Map (`js/models/printers-corner.js` there). Standalone: not in the film.

Open sources only: yes

`groundElevationNAVD88_m`: 180.5 (the Wells St sidewalk, 2022 LiDAR bare earth; measured for the next buildings north)

## Notes

- **Walls moved from OpenStreetMap:** its outline lies about 1 m west and 1-2 m north of the LiDAR's walls. The model uses the LiDAR's, like `wells-street-printers-row` and `wells-street-tower`.
- **Photos wanted:** the six-story base from Wells and Polk Sts., first of all; then the north and east sides.
- **Assumed:** every wall below 21 m; window sizes; the north and east sides; balcony rails.
- **Year, homes and architect** come from web search results for listings and a trade article. The pages couldn't be opened.

The module's header comment:

```
Printers Corner, 733 S. Wells St., Chicago: an 88-unit condominium tower of 17 stories at Wells and Polk Sts., finished about 2008.
FitzGerald Associates, architects. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the six-story base that fills the lot, the white tower of eleven floors with its stepped-back corners, windows, balconies and
green glass strips, the corner terraces, the penthouse, the cooling units; and (option `landscape`) the sidewalks.

Coordinates: local metres about PRINTERS_CORNER_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.4 degrees with
the building. y = 0 is the sidewalk, about 180.5 m NAVD88.

MEASURED (2022 LiDAR, 2025 Cook County aerial): walls, the terraces at 21 m, roof at 57.1 m, penthouse at 61.3 m, the stepped outline.
FROM A PHOTO (Steven Vance's drone photo from the south-west, February 2022): white walls, pale penthouse, glass strips, the south balconies.
ASSUMED: the whole base below 21 m, which no photo showed; the north and east sides, drawn like the south and west; exact windows.

Tier M: 20,472 triangles, 13 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| not saved: ["River City and other South Loop developments"](https://www.flickr.com/photos/jamesbondsv/51896432993/) | white walls, penthouse, glass strips, south balconies | Steven Vance | CC BY-NC-SA 2.0 | 21 February 2022 |
| not opened (search result only): [BD+C article](https://www.bdcnetwork.com/another-condo-under-way-windy-city) | architect, stories | Building Design+Construction | facts only | 2006-2007 |
| not saved: 2022 Cook County LiDAR, surface and ground | walls, roofs, heights, trees | Illinois State Geological Survey | public data | spring 2022 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | roofs, recesses, decks, units, sidewalks | Cook County GIS | county public imagery | April 2025 |
| not saved: [OpenStreetMap](https://www.openstreetmap.org/) | outline, name, levels | OpenStreetMap contributors | ODbL | read January 2027 |

## Views

`node tools/model-views.mjs --model printers-corner --check --tier M --devmap` (in the film's folder), plus `sw=-70,45,90@0,30,0@42` and `st=-45,3,48@0,22,0@70`.
