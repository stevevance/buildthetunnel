# R+D659, 659 W. Randolph St

A 17-story condominium building at the south-west corner of Randolph and Desplaines Sts, West Loop, Chicago, built 2008-2009. Architect: Brininstool + Lynch. For Chicago Cityscape's Development Map; not in a film. Module: `rd659-w-randolph.js` (`buildRd659WRandolph`).

## Version

As it stands, from photos of 2021 to 2023, the 2022 LiDAR and the 2025 aerial. It matches permit 100200024 (issued 2007-09-14: "17-story residential building with two levels of parking above garage"): a three-story podium and 14 floors of homes above it, counted on the photos. The permit gives no number of homes or parking spaces, and none is claimed here.

## Position

- Outline 198 by 151 ft, centered on the LiDAR's and the 2025 aerial's walls, which agree to about 1 ft. Turned 0.44 degree from true east, as Randolph St's lot line is.
- `refs/plan-vs-aerial-2025.jpg`: yellow, County parcel 17-09-329-020; pink, this model's walls. The parcel lines sit about 3.4 ft west and 3.2 ft north of the building. Two separate surveys put the walls where the model has them, so the model follows the walls, not the parcel.
- OpenStreetMap's outline (way 210270709) has its middle within about 1 m of the model's.
- West side: nothing is drawn beyond the wall, which stands about 6 ft inside the parcel's west line. The service drive there is left to the map.
- y = 0 is grade, 180.8 m NAVD88 (593.0 ft).

## Measured, scaled, assumed

- **Measured (LiDAR):** pool deck 41.5 ft, main roof 181 ft, west slab's top 191 ft (58.2 m), stair pavilion 51.5 ft, the slabs' and the glass wing's outlines.
- **Measured (2025 aerial):** roof garden, chiller well and its units, pool, terraces, lawn, planted beds and street trees on both streets.
- **Scaled from photos** squared up on those sizes, about 0.5 ft either way: floors 9.75 ft apart; window bands and spandrels; the number of panes in each Randolph St bay; recessed balconies; the white frame with its dark red inner faces; the podium's glass, gray band and eight aluminum courses. The staggered balconies' places come from the aerial and the expressway photo, about 2 ft either way.
- **Assumed:** which panes have shades drawn; the entry's doors and canopy at the north-west corner; how far the shop windows run along Desplaines St; the size of the garage and service doors at the south and west sides' foot (seen only from far away); the lower part of the tall window band on the west side; furniture, small plants and roof vents; lamp posts' exact places; light streaks on the concrete. The link between the two slabs in the courtyard's corner is mostly hidden in every source.
- **Left out:** the car dealer's signs seen in 2013 (not known to be current), cars, the planters in the middle of Randolph St.
- **Sides:** all four are in photos. North and south are clear; the west side is seen at an angle, the east side at a steep angle.

Window bars and panel joints are painted, not modeled, so they don't shimmer from a distance.

## Sources

| What | Where | Date | Used for |
|---|---|---|---|
| `refs/view-north-from-madison-east-side-2021-09.jpg` | AlphaBeta135, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Madison_St_north_view_at_I-90_%26_I-94_EB_-_JBI_project_-_25_Sep_2021.jpg (resized) | 2021-09-25 | South and west sides, colors |
| `refs/rd659-from-the-expressway-2022-01.jpg` | AlphaBeta135, CC BY 4.0, https://commons.wikimedia.org/wiki/File:I-90_%26_I-94_WB_at_Washington_Blvd_-_JBI_project_-_22_Jan_2022.jpg (resized) | 2022-01-22 | South and west sides |
| The user's own photos (private) | - | 2011-07, 2013-09, 2023-04 | North side, podium, east end, lamps |
| One courtyard photo from the architect's project page (private) | Brininstool + Lynch, https://web.archive.org/web/20190104020049/http://www.brininstool-lynch.com/selected-work/rd-659 | read 2026-12 | Balconies, glass |
| Permits 100200024, 100185039 | City of Chicago | 2007 | Floors |
| Aerial (`refs/ortho.py`) | Cook County, CookOrtho2025 | 2025 | Position, roofs, deck, trees |
| Surface and bare earth (`refs/lidar.py`) | Illinois State Geological Survey, 2022 | 2022 | Heights, outline |
| Parcel | Cook County | 2025 | Position check |
| Outline | OpenStreetMap contributors, ODbL | 2026-12 | Position check |

No Google imagery, Nearmap or news photographers' photos were used.
