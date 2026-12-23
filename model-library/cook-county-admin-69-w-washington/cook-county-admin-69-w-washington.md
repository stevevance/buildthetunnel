# Cook County Administration Building, 69 W Washington St

The former Brunswick Building (Skidmore, Owings & Merrill, completed 1965), as it stands, with the open court on its west and
the sidewalks to the Washington and Dearborn curbs. Built 2026-12-22 for Chicago Cityscape's Development Map, from the research
in `../washington-county-temple/washington-county-temple.md`. Not in the film.

- Module: `cook-county-admin-69-w-washington.js`; `buildCookCountyAdmin({ THREE, origin, court, trees })`.
- `COOK_COUNTY_ADMIN_CENTRE` is the research's origin (-87.6302, 41.88286), at the tower's west end, not its middle.
- y = 0 is 180.80 m NAVD88. Walls follow the LiDAR; OpenStreetMap's outline (way 124865434, the only one hidden) is about
  1.4 m west and 1 m north of them.
- `refs/edges.json` has the edges the neighbors meet. The Chicago Temple's model starts at x = -20.2, at sidewalk height 0.1 m
  and court height 0.2 m.

## Dimensions

| What | Value | Basis |
|---|---|---|
| Tower | 52.8 x 35.8 m, roof 144.7, parapet 145.3 | LiDAR |
| Band | 55.6 x 38.8 m, top 15.5, underside 7.9 | LiDAR; underside scaled from a photo. Set even round the tower, 0.3 m east of the LiDAR's reading |
| Grid | 18 x 12 bays of 2.845 m, 31 rows of 3.84 m | counted; spacing calculated |
| Column flare | 1.3 m out over 12.4 m | shape by eye from photos |
| Annex | x 1.8 to 42.3, south to z 28.6, roof 38.6; 6 rows, 5 bays on the east | LiDAR; counted |
| Neck to the annex | x 5 to 39 | LiDAR |
| Fan well | x -3 to 7.4, z -23.8 to 8, floor 137.5, fan deck about 144.4 | LiDAR; four fans, 6 m apart |
| Court | 14.6 m wide at 0.2 m; structure 6.0 m, canopy 3.9 m | LiDAR |
| Curbs | Washington z -31.7, Dearborn x 57 | LiDAR ground profile |
| Street trees | six on Washington, three on Dearborn | places and rough heights from LiDAR |

## Counts against photos

| Face | Photo | Bays | Rows |
|---|---|---|---|
| Washington (north) | county-ken1, straightened | 18 | 31 |
| Dearborn (east) | county-4, nm-west | 12 | 31 (as on Washington) |
| West | nm-east | 12 crown panels | not countable: the Temple is in front |
| South | nm-north | about 15 crown panels visible, the rest hidden by a neighbor; spacing matches 18 | not countable |
| Annex, east | county-3 | 5 | 6 |

## Assumed

- Window recess 0.9 m; window variety (curtains, blinds, lights) is random from a seed.
- Beams stay in the tower's plane while the columns curve out past them (seen in county-4 and county-1; amount by eye).
- Lobby: glass 3.5 m behind the band's face (3.9 m on the east and west), post spacing 2.1 m, rail at 3.1 m, door places,
  the stone core's outline, ceiling lights.
- Piers: 3.3 m square at the corners, 2.6 m wide between; one between the corners on the west as on Dearborn.
- Annex: 13 bays on the south, 5 on the west, its tall panels' lower end, the row of dark openings at the ground, a blank
  north wall in the slot, and the slot's color. No photo shows these. Mapillary was approved but no token is configured.
- Court structure: its use, glazed front, roof edge and roof box. Court trees, planters, benches and paving pattern.
- Lamp posts: the type is in the photos, their exact places are not measured.
- Wear: faint streaks on the band and corner columns, darker sills, roof stains (the stains' places roughly follow the
  Nearmap views, looked at only). Colors by eye.
- Small roof items (drains, vents, rigging sockets) are placed by eye; sidewalks are drawn level.

Left out: the Miro (OpenStreetMap way 145625872), and all signs, plaques, seals and the bus shelter.

Flags added 2026-12-23: four on the Washington St front, from OpenStreetMap (nodes 9337890809 to 9337890812: Chicago, Cook
County, U.S., Chicago, east to west). The 2008 and 2010 photos (`both-2008.jpg`, `county-1.jpg`) show angled poles; where they
meet the building, their length and their angle are assumed. The flags are the shared `_lib/flags.js`.

## Sources

Every photo's page, author, license and date is in `../washington-county-temple/washington-county-temple.md`. No image is copied
into this folder.

| Source | License | Used for |
|---|---|---|
| ISGS 2022 LiDAR (`IL_Cook_DSM_2022`, `IL_Cook_DTM_2022`) | public | sizes, heights, curbs, trees |
| OpenStreetMap way 124865434 | ODbL, (c) OpenStreetMap contributors | the outline to hide |
| both-2024 (David B. Gleason, CC BY-SA 2.0), county-1, -2, -3, -4 (Chicago Architecture Today, CC BY 2.0), county-ken1 (Ken Lund, CC BY-SA 2.0), county-2024 (Nairn McWilliams, CC BY-SA 2.0), both-2008 (southie3, CC BY 2.0), temple-1974 (Joe+Jeanette Archie, CC BY 2.0) | as given | grid, flare, band, piers, lobby, annex, crown |
| USDA NAIP | public domain | roof |
| Nearmap angled views, March 2026; SOM images (Richard Nickel, Hedrich Blessing) | all rights reserved; looked at only, with the user's OK | roof layout, crown count; piers and lobby |
