# Paper Place, 801 S. Wells St. (`paper-place`)

Made: 2027-01-02. Last changed: 2027-01-02.

For Chicago Cityscape's Real-Time Development Map (`js/models/paper-place.js` there). Standalone: not in the film.

Open sources only: yes

`groundElevationNAVD88_m`: 180.5 (the Wells St sidewalk, 2022 LiDAR bare earth; measured for the next buildings north)

## Notes

- **Walls moved from OpenStreetMap:** its outline lies about 1 m west and 1-2 m north of the LiDAR's walls. The model uses the LiDAR's, like `wells-street-printers-row` and `wells-street-tower`.
- **Year:** the City's building footprints say 1908; listings say 1906, 1912 or 1915. Listings also name Daniel Burnham as the architect, with no record to back it, so no architect is named.
- **The south side's lower windows** (floors 2-4) are left out: Wells Place now stands against them.
- **Left off:** the old painted sign on the head house.
- **Assumed:** the number of bays, the ground floor and entrance, the Polk St. and Financial Pl. fronts.
- **Photos wanted:** the ground floor and the Polk St. front.

The module's header comment:

```
Paper Place, 801 S. Wells St., Chicago: a ten-story brick loft building at Wells and Polk Sts., built in 1908 by the City's data and now
condominiums. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the red brick street fronts with their piers, pale lintels and sills and triple windows, the smaller paired windows of the top
floor, the plain common brick of the south side with its patched upper floors and tall head house, the roof; and (option `landscape`)
the sidewalks and street trees.

Coordinates: local metres about PAPER_PLACE_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.4 degrees with the
building. y = 0 is the sidewalk, about 180.5 m NAVD88.

MEASURED (2022 LiDAR, 2025 Cook County aerial): walls, main roof 40.1 m, head houses and roof units at 45 m.
FROM PHOTOS (David Wilson, 2004, for the south side; Steven Vance, 2006, for the Wells St. front): bricks, windows, lintels, floor lines.
ASSUMED: the number of bays (eight and six), the ground floor and entrance, the Polk St. and Financial Pl. fronts, drawn like Wells St.
The old painted sign on the head house is left off. Not named: an architect. Some listings say Daniel Burnham; no record was found.

Tier M: 7,524 triangles, 16 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| not saved: ["Chicago 20041009 08 north on Wells St. near Polk St."](https://commons.wikimedia.org/wiki/File:Chicago_20041009_08_north_on_Wells_St._near_Polk_St._(8593869028).jpg) | the south side: brick, windows, head house | David Wilson | CC BY 2.0 | 9 October 2004 |
| not saved: ["River City used to have cute and colorful flags on the roof deck"](https://www.flickr.com/photos/jamesbondsv/52289633060/) | the Wells St front: brick, windows, lintels, top floor | Steven Vance | CC BY-NC-SA 2.0 | 8 June 2006 |
| not saved: [Building Footprints](https://data.cityofchicago.org/d/syp8-uezg) | 1908, 10 stories | City of Chicago | public data | read January 2027 |
| not saved: 2022 Cook County LiDAR, surface and ground | walls, roofs, heights, trees | Illinois State Geological Survey | public data | spring 2022 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | roofs, recesses, decks, units, sidewalks | Cook County GIS | county public imagery | April 2025 |
| not saved: [OpenStreetMap](https://www.openstreetmap.org/) | outline, name, levels | OpenStreetMap contributors | ODbL | read January 2027 |

## Views

`node tools/model-views.mjs --model paper-place --check --tier M --devmap` (in the film's folder), plus `sw=-62,25,80@0,20,0@45` and `nw=-50,3,-45@0,18,0@60`.
