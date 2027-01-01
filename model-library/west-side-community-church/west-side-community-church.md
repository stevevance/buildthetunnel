# West Side Community Church, 1937 W. Adams St. (`west-side-community-church`)

Made: 2027-01-01. Last changed: 2027-01-01.

For Chicago Cityscape's Real-Time Development Map (`js/models/west-side-community-church.js` there). Standalone: not in the film.

Open sources only: yes

`groundElevationNAVD88_m`: 180.8 (Adams St. and the front lawn; the yard behind is 180.65).

## Notes

- **History.** Finished in October 1886 as St. Paul's Reformed Episcopal Church (Bishop Samuel Fallows), Gothic Revival, stone; sold to
  West Side Community Church in 1950. From Wikipedia's article "St. Paul's Reformed Episcopal Church", read only as search
  excerpts. No source found names the architect.
- **No current street photo was found** under an open license. The windows, doors and finial are the 1927 postcard's. The LiDAR
  confirms the finial, copings, dormers, porches and chimney were there in 2017, and the 2025 aerial shows the same roofs.
- **Beside Malcolm X College.** `malcolmXCollegeSite` leaves this lot alone (x -13.3 to 33.2 here, north of z 19), and its
  sidewalks skip the lot's frontage, so this model draws them. The two don't overlap.
- The closed street on the east (old Winchester Ave.) is not drawn.

The module's header comment:

```
West Side Community Church, 1937 W. Adams St., Chicago, at the old corner of Winchester Ave. (built 1886 as St. Paul's Reformed
Episcopal Church, Gothic Revival, stone; West Side Community Church since 1950; architect not found). An existing building,
as it stands. Malcolm X College (its own model) wraps the lot on three sides. Made for Chicago Cityscape's Real-Time
Development Map; standalone, not in the film.

Drawn: the nave under one steep roof with three shed dormers a side; the front gable with its rose window, coping and finial;
the lean-to front porch, its gabled doorway and the flat canopy before it; the gabled doorway on the east; the east transept;
the flat-topped block and chimney on the south-west; the apse; the flat annex behind with its roof equipment; the lawns and
walks of the lot, and one street tree (option `landscape`).

NOT DRAWN: the signs, the fence, the parked cars, the utility poles, Adams St. and the closed street on the east.

Coordinates: local metres, x east, y up, z south, about WEST_SIDE_COMMUNITY_CHURCH_CENTRE; correct for any origin. y = 0 is
Adams St. and the lawn in front, 180.8 m NAVD88. Built in the building's frame, turned 1.43 degrees:
x = u cos + w sin, z = -u sin + w cos.

MEASURED (USGS Cook County LiDAR, flown April-May 2017, about 30 points a square metre; refs/lidar-heights.png)
  - Nave: ridge 16.4 m at u -0.95, eaves 5.4 m, 8.1 m out; front wall w -17.2, rear gable w 2.5. Finial 18.3 m.
  - Dormers: faces at 6.1 m from the ridge line, 9.8 m high, 3.2 m wide, w -14.6, -10.4 and -6.1.
  - Front porch: u -5.3 to 4.0, out to w -19.2; its gable 7.6 m; the canopy 4.0 m. East doorway: to u 9.7, ridge 7.1 m at w -15.05.
  - East transept: to u 8.6, ridge 9.9 m at w -1. South-west block: 10.3 m, parapet 10.7 m; the chimney 15 m.
  - Apse roof: 12.1 m, half-cone to 5.9 m at 4.25 m. Annex: u -11 to 11.3, w 2.4 to 16.75, roof 5.85 falling to 5.2 m.
  OSM way 209829260's outline agrees within about 0.5 m.
FROM THE AERIAL (Cook County, 2025): roof colours, the annex's roof boxes, lawns and walks; one of 2017's trees on Adams is left.
FROM A PHOTO (postcard, about 1927, Wikimedia Commons, public domain; from the north-east): the stone, copings, finial, rose
  window, the doors and lancets on the front and the east, the dormers' windows.
ASSUMED: that the windows and doors are still as in 1927 (no newer open photo was found) and their exact sizes; the stone's
  colour (the photo is sepia); the west side, like the east; the plain back of the annex.

Tier S: @@TRIS@@ triangles, @@MATS@@ materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| `refs/lidar-heights.png` (ours, from the point cloud) | every wall, roof, dormer and height; [USGS_LPC_IL_4County_Cook_2017_LAS_2019](https://s3-us-west-2.amazonaws.com/usgs-lidar-public/USGS_LPC_IL_4County_Cook_2017_LAS_2019/ept.json) | U.S. Geological Survey | public domain | April-May 2017 |
| `refs/postcard-1927.jpg`: [Old St. Paul's Reformed Episcopal Church Chicago](https://commons.wikimedia.org/wiki/File:Old_St._Paul%27s_Reformed_Episcopal_Church_Chicago.jpg) | stone, copings, finial, rose window, doors, lancets, dormer windows | unknown | public domain | about 1927 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer) | roof colours and boxes, lawns, walks, the tree | Cook County GIS | county public imagery | 2025 |
| not saved: [way 209829260](https://www.openstreetmap.org/way/209829260) | outline, to check the LiDAR | OpenStreetMap contributors | ODbL | January 2027 |

## Views

`node tools/model-views.mjs --model west-side-community-church --check --tier S --devmap --expect 28.3,47.7,18.3` (in the film's
folder), plus `ne=27,6,-32@1,7,-8@42` (the postcard's side) and `sw=-26,16,34@-2,6,2@42`.
