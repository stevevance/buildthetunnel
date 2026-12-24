# Wells-Wentworth Connector and the land beside it

South Wentworth Avenue at 18th St, South Wells Street at Roosevelt Rd: the new road, its two railroad underpasses and the empty land beside it, as in 2025-2026, for Chicago Cityscape's Development Map. Module `wells-wentworth-connector.js`, builder `buildWellsWentworthConnector`. Not in the cab-ride film.

## Notes

- **Heights:** y = 0 is 179.05 m NAVD88, the st-charles-air-line model's datum. The pavement is at y = 0.10 on the straight runs (really 0.8 to 1.4 m) and follows its LiDAR profile from about 41.8615 to 41.8591: -1.65 m under the Air Line, -1.2 m between the bridges, -2.98 m just past the freight bridge.
- **The trench:** the map draws model parts below y = 0 and its flat ground hides nothing, so this model's own land must stay opaque and unbroken from the wall tops outward. The ground beside it is 14-33 m wide.
- **Clearances, measured by casting rays between the meshes:** Air Line 4.6 m at least over the roadway, 4.9 m typical; freight bridge 4.7 m at the lowest floor beam, 5.4 m typical; 18th Street viaduct 3.9 m at least over the freight ballast.
- **Road lines:** curbs, bikeway middles and sidewalk edges are each one traced line from Roosevelt Rd to 18th St (`TR` in `refs/prep.py`), smoothed. Beds, joints and sidewalks are fitted between them. South of 41.8590 the bikeways are painted lanes in the roadway, as on the aerial.
- **Freight line:** OSM's Freeport Subdivision, at LiDAR height: 0.42-0.5 m at the south end and 18th St, 3.5 m over Wentworth, 4.2 m at the Rock Island. Ballast 9.3 m wide with two tracks south of the park's lawn. The west track (disused in OSM) joins the active one there; the siding over Wentworth rejoins it at about x = 150 (assumed, the aerial shows it stopping there).
- **The junction at Clark St (2026-12-24):** the freight line crosses the Rock Island at grade, then Clark St on its own girder span, and becomes the Air Line embankment's south track by x = 289. This replaced an invented girder bridge. It fits `rock-island-line` with `raised: true` and `st-charles-air-line` with `atGrade: true`; with those options off, the levels don't meet.
- **Levels there:** top of rail 4.40 m for all three lines at the crossings (LiDAR ground 4.2-4.4) and 4.70 over Clark St (LiDAR 4.6-4.7). The freight ballast went up about 0.1 m at the Rock Island and 0.35 m at Clark St. Ballast tops at the crossings: Rock Island 4.19, Air Line 4.15, freight 4.12, so none flickers; the diamonds have the Rock Island's ties.
- **Clearance over Clark St:** 3.97 m at least from y = 0. The real street is about 0.4 m lower there (LiDAR 178.65 m), so about 4.4 m in reality, if the assumed 0.7 m from rail to underside is right.
- **The yard:** `refs/yard.py` makes it, after `prep.py`: gravel 0.62 m under the rails, gray stone areas and edges from the 2025 aerial, slope to Clark St's west sidewalk (1 up in 1.4), concrete end walls and wings, and a wall at z = 141.6. Two plain buildings stand where the aerial and LiDAR show them (`wellsWentworthConnectorBuildingFootprints` clears the basemap's own).
- **Differs from the aerial:** the 2025 train track runs over the north span, and the south span has track panels stored on it. Here the Air Line has the north span and the freight line the south one, up to about 5 m south of its real place.
- **By the fieldhouse:** the ground stopped below the foot of the freight ballast, so the map showed under it; its edge now reaches the ballast.
- **Ground:** grass, bare ground and concrete are separate meshes, outlined from the 2025 aerial's greenness and smoothed. Only the last 0.9 m fades, on a ragged edge with weeds, and only where the land meets open map ground.
- **Park path:** Ping Tom Park's path meets the sidewalk at about 41.8603, -87.6326. That model draws it at y = 0.1; the sidewalk is 1.3 m lower there, so a low wall and rail stand between them. Really they meet at grade.
- **The lot:** from the LiDAR, down to about -1.2 m by the road, rising to the park's and the bank's edges.
- **The concrete apron** west of the road, 41.8593-41.8599, slopes from -1.45 m at the bridge to street level (assumed from the 2024 photos). Plain concrete, no stalls or cars.
- **Stadium:** its fence takes the road's east sidewalk. The December 7, 2026 video shows it at the curb; the fire-stadium-78 model sets it about 5 m farther east, so the bikeway is drawn and the sidewalk isn't.
- **Aerial:** the site packs' aerials are turned 0.47 degrees from true north (state plane grid), 2.2 m off at their north and south ends; `refs/survey.py` corrects that.
- **Assumed:** wall joints, copings and rails; lamp positions and height; tree sizes, and a tree in nearly every bed; weeds; girder and floor beam depths; the Clark St spans' girders and floors; the yard buildings' colors and plain walls; the trees on the Clark St slope.
- **Left out:** rail frames, stacks, sheds and screens on the lot; hatched buffers, arrows and bike symbols; two pairs of pickleball courts painted over the tennis courts; vehicles, signs, signals; the Orange Line beside the freight line; Wentworth south of 18th St.

## Sources

| Source | License | Used for |
|---|---|---|
| OpenStreetMap, in the site packs (ways 1496820512, 1483965131-1483965139, 1350146599, 294844162, 1243008248; rails 1392246800, 1392246807, 1392246808, 1448100394; courts 1483965100, 1483965109, 1485577401-1485577410) | ODbL | road and freight centrelines, courts |
| ISGS 2022 Cook County LiDAR (`IL_Cook_DTM_2022`, `IL_Cook_DSM_2022`) | public | road and land heights, walls, 27 trees |
| Cook County orthophoto `CookOrtho2025` (site packs, and one more square round -87.6347, 41.8567) | public | the junction's tracks, spans, yard edges and buildings; curbs, bikeways, beds, crosswalks, walls, bridge corners, land colors |
| The user's drone photos, 2022-11-24, 2024-03-10, 2024-10-14 (`private/`, not published) | used with permission | walls, girders, slopes, lamps, what was temporary on the lot |
| Frames of Omni's December 7, 2026 video (`fire-stadium-78/private/`) | facts only | the north half as it is now: fence at the curb, planting, crosswalks, turf |

Nothing outside the allowed list was used.

- **Diamonds at the Rock Island (2026-12-24):** the crossing lines keep their ties across it, longer and closer, with guard rails; each line draws its own. `raised` on the rock-island-line model turns off its polygon offset, which hid them.
