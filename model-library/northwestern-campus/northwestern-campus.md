# Northwestern University, Evanston campus (roughly)

Made: 2027-01-01. Last changed: 2027-01-01.

Every university building at its real outline and height, with better shapes for the ones people know, for the last shot of the Evanston cab ride.
It is made to be seen from the air. Ryan Hall isn't in it (`ryan-hall` is its model), nor is downtown Evanston.

## Notes

- **Size:** 133,842 triangles, 24 materials, 3,129 instances (trees and rocks); about 70,000 triangles without the trees.
- **Measured:** outlines, walks, drives, courts, shore (OpenStreetMap); roof levels, eaves, ridges, tree places and heights (2022 LiDAR); flat roof colors and the
  field house's letter (2025 aerial). A building is stepped where its LiDAR heights are at least 2.1 m apart.
- **Assumed:** all windows outside the landmarks (drawn on, one per 3.2 m or so), most wall materials (only the photographed buildings were checked), roof units,
  dormers, chimneys, tree crowns, rocks, floor pattern of the Ryan Center for the Musical Arts, Deering's 11 bays, hidden sides of the landmarks.
- **Left plain:** the two sites under construction in the 2025 aerial, at the lagoon's north-west and beside Norris, are lawn. The stand and the white tent by the fields in that
  aerial are left out: they aren't in the 2022 LiDAR or OpenStreetMap. The turf field south of them is drawn from the aerial.
- **Names:** OpenStreetMap maps the campus, so 1801 Maple and Engelhart Hall, downtown, are here without ground around them.
- **Ground:** y = 0 everywhere. The real ground (2022 LiDAR bare earth, NAVD88) is 183.4 to 184.0 m at University Hall and Sheridan Rd/Chicago Ave, 181.4 to 182.3 m at Deering
  Meadow, Tech and the sororities, 180.0 m at Ryan Hall, 180.6 m at the Kellogg Hub and 179.6 m on the lakefill: 4 m of fall toward the lake. Every height is above the ground beside it.
  The water is at -1.5 m to suit the film's -1.6; the real lagoon was 177.3 m, 2 to 4 m below the land round it.
- **Options:** `ground`, `water`, `trees`, `gaps` (public streets and Ryan Hall's plaza). `northwesternCampusTrees(origin)` gives the trees to a film that draws its own.
- **Rebuild the data:** `python refs/build-data.py` (queries in `refs/queries.ql`; needs the site pack in `private/`).
- **Check:** run it with `--ground -1.7`, or the tool's own ground hides the water.

## Sources

| File | Link | Author | License | Date | Shows | Used for |
|---|---|---|---|---|---|---|
| `private/osm-*.json`, `private/pack/osm.json` | [OpenStreetMap](https://www.openstreetmap.org/relation/2105485) | OpenStreetMap contributors | ODbL | 2027-01-01 | Buildings, paths, fields, shore, campus boundary | outlines and ground |
| `private/pack/ndsm.npy` | [Illinois Height Modernization](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer) | Cook County, Illinois State Geological Survey | public data | spring 2022 | Heights | roofs, trees, ground levels |
| `private/pack/ortho.jpg` | Cook County orthophoto (CookOrtho2025) | Cook County | public data | 2025 | Campus from above | roof colors, field house, turf |
| `refs/kellogg-hub-1.jpg` | [Flickr](https://www.flickr.com/photos/27519540@N04/48829535271/) | Marit & Toomas Hinnosaar | CC BY 2.0 | October 1, 2019 | Kellogg Hub over the lagoon | not used |
| `refs/kellogg-hub-2.jpg` | [Flickr](https://www.flickr.com/photos/181920661@N03/51266870386/) | Joseph Gage | CC BY-SA 2.0 | June 22, 2021 | Kellogg Hub from the south | glass, floor bands, roof edge |
| `refs/university-hall-1.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922563043/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | University Hall, west front | gables, tower, clock |
| `refs/university-hall-2.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54921492367/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | University Hall, rear | chimneys, stone |
| `refs/swift-hall.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922612224/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Swift Hall | limestone and window pattern |
| `refs/seabury-hall.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922357501/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Seabury Hall | not used |
| `refs/lunt-hall.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922564958/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Lunt Hall | not used |
| `refs/deering-library-1.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54921493502/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Deering Library, end and side | turrets, buttresses |
| `refs/deering-library-2.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922611134/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Deering Library, west front | windows, portals, steps |
| `refs/university-library-1.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54921492862/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | University Library | ribs, recessed floors, columns |
| `refs/millar-chapel-1.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922561893/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Millar Chapel | nave, spire |
| `refs/millar-chapel-2.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922562083/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Millar Chapel, north front | window, buttresses, spire |
| `refs/tech-1.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922566963/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Tech | limestone |
| `refs/tech-2.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54922613834/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Tech | stepped massing, windows |
| `refs/crown-center.jpg` | [Flickr](https://www.flickr.com/photos/59081381@N03/54921487852/) | Warren LeMay | CC BY-SA 4.0 | November 18, 2023 | Rebecca Crown clock tower | piers, square faces |
| `refs/norris-2.jpg` | [Flickr](https://www.flickr.com/photos/10485077@N06/51297913747/) | Eden | CC BY 2.0 | July 6, 2021 | Norris over the lagoon | concrete walls |
| `refs/aerial.jpg` | [Flickr](https://www.flickr.com/photos/14812197@N00/5458317089/) | vxla | CC BY 2.0 | February 18, 2011 | Campus from the north-west, before the Kellogg Hub | overall look |
| `refs/lakefill.jpg` | [Flickr](https://www.flickr.com/photos/27519540@N04/3684816485/) | Marit & Toomas Hinnosaar | CC BY 2.0 | July 3, 2009 | Lakefill shore | pale boulders |

Open sources only: yes

The LiDAR is from spring 2022; every building drawn stood then.
