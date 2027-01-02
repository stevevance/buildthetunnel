# Pullman Artspace Lofts, 11127-11149 S. Langley Ave. (`pullman-artspace-lofts`)

Made: 2027-01-02. Last changed: 2027-01-02.

For Chicago Cityscape's Real-Time Development Map (`js/models/pullman-artspace-lofts.js` there). Standalone: not in the film.

Open sources only: no (Artspace's floor plans and photos, all rights reserved, were used as a reference; they are not in this repo)

`groundElevationNAVD88_m`: 179.75 (the lawn on Langley; the parking side is 180.1).

## Notes

- **Which is which.** The two old buildings are the short ones at the ends, lying east-west. The long one between them is new.
- **The height grid** the state's server returned was stretched north to south; positions were corrected against the aerial and the plans.
- **Assumed:** the north block house matches the south one; the block houses' east ends match their west ends; the upper windows on every
  north and east side; the new building's rear openings in detail; tree species.
- **Left out:** the parking lot, signs, the house numbers, lamps other than the two globes at the entrance, the streets.

The module's header comment:

```
Pullman Artspace Lofts, 11127-11149 S. Langley Ave., Pullman, Chicago: 38 homes for artists, by Stantec for Artspace, Chicago
Neighborhood Initiatives and PullmanArts, opened in 2021. Two three-story brick block houses of the 1880s, restored, at the north
and south ends, and a new three-story building between them. Made for Chicago Cityscape's Real-Time Development Map; standalone,
not in the film.

Drawn: the block houses' stepped parapets, piers, slate-look mansards with wide dormers, arched sash windows, dark brick courses,
basement windows and wooden porches; the new building's four brick bays and the mansards between them, its arched entrance, stoops,
rear oriels and roof machinery; and (option `landscape`) the lawns, walks and trees up to the curbs.

NOT DRAWN: the parking lot behind, signs, lamps, the streets.

Coordinates: local metres about PULLMAN_ARTSPACE_LOFTS_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 0.65
degrees with the buildings. y = 0 is 179.75 m NAVD88, the lawn on Langley; the ground behind is 0.4 m higher and drawn flat.

MEASURED (Cook County LiDAR, spring 2022, Illinois State Geological Survey's 2022 surface model)
  - North block house: u 15.6 to 39.9, w 6.7 to 17.0; roof 11.0, piers 12.1 m. South: u 15.8 to 40.1, w 83.7 to 94.1; the same heights.
  - New building: u 16.55 to 35.0 and w 23.0 to 77.6; roof 11.45, parapets 11.8, lift house 13.0 m. Porch decks 1.3 and 1.5 m.
FROM THE PLANS (Artspace's leasing plans): bays, oriels, stoops, notches, doors, and where each window is on the ground floors.
FROM PHOTOS (Artspace's, all rights reserved, for reference only): the south block house's south and west sides; the new building's
  west front; colours and materials.
FROM THE AERIALS (Cook County, 2021 to 2025): roofs, machinery, walks, trees.
ASSUMED: the north block house is taken to match the south one; the upper windows of every north and east side; the new building's
  rear openings in detail; the block houses' east ends, like their west ends.

Tier M: 17,519 triangles, 21 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| not saved: 2022 Cook County LiDAR surface and ground models | heights, outlines, trees | Illinois State Geological Survey | public data | spring 2022 |
| not saved: [Cook County aerials](https://gis.cookcountyil.gov/imagery/rest/services) | roofs, machinery, bays, walks, trees | Cook County GIS | county public imagery | 2021-2025 |
| not saved: ways [210693202](https://www.openstreetmap.org/way/210693202), [1120282368](https://www.openstreetmap.org/way/1120282368), [210695199](https://www.openstreetmap.org/way/210695199) | outlines, to check the LiDAR | OpenStreetMap contributors | ODbL | January 2027 |
| `private/` (not committed): photos and floor plans from [Artspace's project page](https://www.artspace.org/pullman) and its leasing material | bays, doors, stoops, windows, walls, colors | Artspace | all rights reserved; reference only | read January 2027 |
| not saved: [project overview](https://www.artspace.org/sites/default/files/downloads/10157-IL-chicago-pullman-overview-v03.pdf) | architect, buildings, homes | Artspace | all rights reserved; facts only | read January 2027 |

## Views

`node tools/model-views.mjs --model pullman-artspace-lofts --check --tier M --devmap` (in the film's folder), plus
`front=-14,3,46@20,5.5,50@62`, `sw=5,3,108@26,6,86@58`, `entry=3,2.2,55@18,4,50@50` and `air=-25,40,125@24,2,50@45`.
