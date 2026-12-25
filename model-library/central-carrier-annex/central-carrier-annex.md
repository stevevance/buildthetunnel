# Chicago Central Carrier Annex (the "Sugar House")

The red-brick postal building at 358 W Harrison St, Chicago, between the Old Post Office and the South Branch of the river. Made for Chicago Cityscape's Development Map. It replaces OpenStreetMap way 149730606: one connected building, a five-story U on Harrison St with a lower wing running north to Ida B. Wells Dr. It stands in the 2025 county aerial and in a photo of 2026-09-24.

17,125 triangles, 16 materials.

## Facts

- Name and use: OpenStreetMap tags it as a USPS post depot, "Chicago Central Carrier Annex", five levels. The University of Illinois Chicago's engineering expo page and the Old Post Office's tenant handbook call it the Sugar House; the handbook lists a Sugar House Parking Garage at 350 W Harrison St. How much of the building the Postal Service still uses wasn't confirmed.
- Original use: the UIC page says it was designed for offices and storage. The nickname suggests a sugar warehouse, but no source found says so.
- Size: about 250,000 square feet (City Community Development Commission staff report on the Old Post Office site).
- Architect and construction date: not found.

## Ground level

y = 0 is Harrison St beside the building, 184.0 m NAVD88. Harrison is on a viaduct: the river yard to the east is 6 m lower (178 m), and Ida B. Wells Dr is 2.2 m higher along the north wall. The old-post-office model's street is 183.5 m. The option `yard: false` leaves out everything below y = 0 (docks, canopy, undercroft).

## Measured

- Outline: OpenStreetMap. The LiDAR and the aerial sit about 1.6 m east and 1.3 m south of it, so everything taken from them was moved back to fit.
- Heights over Harrison St, from the Cook County 2022 LiDAR: five-story roof 23.1 m, lower roof 10 m, monitors about 13.2 m, the lower wing's penthouses about 15 m, the tall part's 25.9 to 27.4 m. The LiDAR's ground surface slopes between the yard and the viaduct, so its raw heights read from 23 to 29 m on one flat roof; absolute elevations settled it.
- Roof layout, courtyard and stair tower: 2025 county aerial.

## Counted or scaled from photos

- Harrison St wall (14 windows a floor, piers, ornaments), east wall (six bays), north wall of the east wing, courtyard's south wall, the lower wing's river side, cut corner and Ida B. Wells Dr wall.
- Floor heights (about 4.1 m) and window sizes are scaled from the 2022 photo.

## Assumed

- The lower wing's whole west wall, facing the Old Post Office and the track.
- The west wing's north wall, and its west wall beyond the south end that a photo shows.
- The door on Harrison St, the ground-floor windows partly hidden in the photos, the spacing of the last bays on Ida B. Wells Dr.
- Dock door count and sizes, the undercroft's depth and inside columns, small roof vents.
- Not drawn: the parking deck east of the building, the railroad track, cars, lights, signs.

## Sources

| File | What it is | License |
|---|---|---|
| refs/annex-from-east-2022.jpg | "Old Post Office Chicago 2022.jpg", Sea Cow, 2022-10-22, https://commons.wikimedia.org/wiki/File:Old_Post_Office_Chicago_2022.jpg . East side, roofs, yard, colors | CC BY-SA 4.0 |
| refs/annex-from-north-2022.jpg | "Congress Parkway Bridge Oct 2022.jpg", Sea Cow, 2022-10-22, https://commons.wikimedia.org/wiki/File:Congress_Parkway_Bridge_Oct_2022.jpg . North wall, courtyard, roofs | CC BY-SA 4.0 |
| refs/annex-harrison-st-2026.jpg | "Chicago, Illinois (2026) - 111.jpg", Another Believer, 2026-09-24, https://commons.wikimedia.org/wiki/File:Chicago,_Illinois_(2026)_-_111.jpg . East and south walls | CC BY-SA 4.0 |
| refs/annex-south-west-corner-2024.jpg | "Sears Tower, Wacker Drive and Jackson Boulevard ... 54189600986.jpg", w_lemay, 2024-06-14, https://commons.wikimedia.org/wiki/File:Sears_Tower,_Wacker_Drive_and_Jackson_Boulevard,_Chicago,_IL_-_54189600986.jpg . Brick, terra cotta, glass block | CC BY-SA 2.0 |
| refs/annex-haer-137-4.jpg, annex-haer-137-5.jpg | Historic American Engineering Record IL-111, photos 4 and 5, Jet Lowe, undated, https://commons.wikimedia.org/wiki/File:South_branch_looking_NW._Harrison_Street_Bridge_in_foreground,_then_Congress._-_Chicago_River_Bascule_Bridges,_Spanning_Chicago_River_and_its_north_and_south_branches,_Chicago_HAER_ILL,_16-CHIG,_137-4.tif and https://commons.wikimedia.org/wiki/File:South_looking_north_towards_loop._Harrison_Street_Bridge_in_foreground_then_Congress._-_Chicago_River_Bascule_Bridges,_Spanning_Chicago_River_and_its_north_and_south_branches,_HAER_ILL,_16-CHIG,_137-5.tif . Whole Harrison St wall, massing | Public domain |
| private/pack-lidar/ | OpenStreetMap (ODbL); Cook County 2022 LiDAR from the Illinois State Geological Survey; Cook County 2025 aerial | Aerial kept private |

The photos in refs/ were made smaller. Absolute elevations are from old-post-office/refs/lidar-grid.json and lidar-text.txt (same LiDAR).

Facts: https://engineeringexpo.uic.edu/news-stories/cme-01-chicagoland-transit-museum/ ; http://post433.com/wp-content/uploads/2021/11/TOPO_TenantHandbook_November2021.pdf ; https://www.scribd.com/document/303298315/Old-Post-Office-Request-for-Proposals-CDC-Staff-Report-FINAL .

Not opened, because they need permission: the Mapillary images of 2020-01-27 along Ida B. Wells Dr (user juvie96, on Commons) and Yelp's photos.
