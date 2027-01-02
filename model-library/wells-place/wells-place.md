# Wells Place, 837-839 S. Wells St. (`wells-place`)

Made: 2027-01-02. Last changed: 2027-01-02.

For Chicago Cityscape's Real-Time Development Map (`js/models/wells-place.js` there). Standalone: not in the film.

Open sources only: yes

`groundElevationNAVD88_m`: 180.5 (the Wells St sidewalk, 2022 LiDAR bare earth; measured for the next buildings north)

## Notes

- **Walls moved from OpenStreetMap:** its outline lies about 1 m west and 1-2 m north of the LiDAR's walls. The model uses the LiDAR's, like `wells-street-printers-row` and `wells-street-tower`.
- **Recesses, decks and light wells** were read off the aerial for the north block. The south block's recesses are in the mirrored order, which the drone photos support; its decks are only assumed to mirror.
- **Opening and homes** come from web search results for listings; no architect was found.
- **Left off:** signs.
- **Assumed:** the ground floor and entrances, the east side, furniture and planting.
- **Photos wanted:** the entrances, the east side on Financial Pl.

The module's header comment:

```
Wells Place, 837-839 S. Wells St., Chicago: 84 apartments in two four-story blocks joined in the middle, opened about 2017.
Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the red and tan brick walls with pale bands, the cream walls of the recessed balconies, windows, the two courts at the middle, the
roof decks with their walks, light wells and condensers, the stair and lift houses; and (option `landscape`) the sidewalks and trees.

Coordinates: local metres about WELLS_PLACE_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.45 degrees with the
building. y = 0 is the sidewalk, about 180.5 m NAVD88.

MEASURED (2022 LiDAR, 2025 Cook County aerial): walls, courts, balcony recesses, roof 15.2 m, lift house 19.3 m; the north block's decks.
FROM PHOTOS (Steven Vance's drone photos from the south-west, February 2022): the order of red, tan and cream, the bands, the south end.
ASSUMED: the ground floor and entrances; the east side, drawn like the west; the south block's decks, drawn as a mirror of the north's.
Signs are left off. Not named: an architect, who wasn't found.

Tier M: 23,884 triangles, 17 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| not saved: ["River City and other South Loop developments"](https://www.flickr.com/photos/jamesbondsv/51896432993/) | colors, order of the brick and balconies | Steven Vance | CC BY-NC-SA 2.0 | 21 February 2022 |
| not saved: ["River City Sun Deck"](https://www.flickr.com/photos/jamesbondsv/52289146126/) | west side and roof from above | Steven Vance | CC BY-NC-SA 2.0 | 21 February 2022 |
| not saved: ["River City, framed between two stacks"](https://www.flickr.com/photos/jamesbondsv/51895462417/) | south end | Steven Vance | CC BY-NC-SA 2.0 | 21 February 2022 |
| not saved: 2022 Cook County LiDAR, surface and ground | walls, roofs, heights, trees | Illinois State Geological Survey | public data | spring 2022 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | roofs, recesses, decks, units, sidewalks | Cook County GIS | county public imagery | April 2025 |
| not saved: [OpenStreetMap](https://www.openstreetmap.org/) | outline, name, levels | OpenStreetMap contributors | ODbL | read January 2027 |

## Views

`node tools/model-views.mjs --model wells-place --check --tier M --devmap` (in the film's folder), plus `sw=-75,35,95@0,5,15@42` and `top=-50,80,-60@0,8,0@50`.
