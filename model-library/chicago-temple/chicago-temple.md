# Chicago Temple Building, 77 W Washington St

First United Methodist Church and its office tower (Holabird & Roche, 1924), as it stands, with the sidewalks to the Washington and
Clark curbs. Built 2026-12-22 for Chicago Cityscape's Development Map, from the research in
`../washington-county-temple/washington-county-temple.md`. Not in the film.

- Module: `chicago-temple.js`; `buildChicagoTemple({ THREE, origin })`. No options, and no parking or trees to turn off.
- `CHICAGO_TEMPLE_CENTRE` is the research's origin (-87.6302, 41.88286), the same as the county building's. It is about 35 m
  east of the spire, not in the building.
- y = 0 is 180.80 m NAVD88. Walls follow the LiDAR; OpenStreetMap's outline (way 137060374, the only one hidden) is about
  1.4 m west and 1 m north of them.
- **Meeting the county building:** this model's ground ends at x = -20.2, sidewalk at 0.1 m, from the same Washington curb (z -31.7).
  The east wall stands on that line and its moldings hang over the county building's court. Nothing here is drawn on the court.

## Dimensions

| What | Value | Basis |
|---|---|---|
| Walls | 25.3 x 56.3 m | LiDAR |
| Roofs | south 82.5, middle block 90.2, east block 91, light court 18.2 | LiDAR |
| Spire | axis (-34.6, -16.5), closes at 168.5, gallery about 117.5, lower gallery about 104 | LiDAR; 104 checked on two photos |
| Cross | top 173 | published |
| Pinnacles | places of the eight buttresses and eight outer piers; tops 95 to 116 | LiDAR, read at 0.3 m |
| Curbs | Clark x -49.5, Washington z -31.7 | LiDAR ground profile |
| Floors | 3.66 m; belts at 12.25 and 70.85 | calculated from the counts, not measured |

## Counts against photos

| Face | Photo | Columns | Rows |
|---|---|---|---|
| Washington | temple-5, temple-3, temple-4 | 8: pair, one, three, one, one narrow | 3 above the upper belt, 16 between belts |
| Clark | nm-east, temple-1974, temple-3 | 19: one narrow, one, three, one, pair, ten, one narrow | same |
| East, northeast corner | temple-6 | 2 | 3 above the belt, 2 below |
| East, low wall of the light court | som-5 | 5 windows | 1 |
| Crown, each of eight faces | temple-5, both-2017, nm-east | 2 windows | two stages |

The two columns under the street piers have a canopied niche in place of the top window, as in temple-4.

## Assumed

- Clark at street level south of the portal: two shopfronts, eight upper windows, and an office door at the south end. The Commons
  page calls the arched office door "Clark St Entrance", but temple-3 shows the same pair of arches at Washington's east end. It is drawn
  in both places.
- Shopfront divisions, doors, and plain stone band where the old photo had a bank's sign.
- Light court walls: buff brick, six window columns. Rooftop units on its floor, and a pipe.
- South wall: three window columns near the top, from the 1974 photo; blank below, where neighbors hide it. The 1974 fire
  escape is left out: nothing shows whether it is still there.
- Ten court arches: the number comes from a search summary; their spacing is even. Stained glass is plain colored panes.
- Depths of windows, buttresses and moldings. The raking walls from the outer piers to the tower are simplified.
- The portal's size, scaled from its windows. Its carving is small bosses.
- Middle block's panels and louvers, cooling tower with two fans, stair house and small units: places from LiDAR and an aerial
  looked at only; shapes by eye. Vents, roof patches and lamp posts are placed by eye.
- Wear: darker recesses in the crown, streaks, patched stone. Colors by eye.
- Upper floors have square corners on the north; the photos suggest slightly cut corners above the upper belt.

Left out: all signs, lettering, the awning, floodlights, people and cars.

## Sources

Every photo's page, author, license and date is in `../washington-county-temple/washington-county-temple.md`. No image is copied
into `refs/`. The `stills/ref-*.png` comparisons contain the open photos beside the model.

| Source | License | Used for |
|---|---|---|
| ISGS 2022 LiDAR (`IL_Cook_DSM_2022`, `IL_Cook_DTM_2022`) | public | walls, roofs, spire, pinnacles, curbs |
| OpenStreetMap way 137060374 | ODbL, (c) OpenStreetMap contributors | the outline to hide |
| both-2017 (seligmanwaite, CC BY 2.0) | as given | spire, gallery, upper crown |
| temple-1974 (Joe+Jeanette Archie, CC BY 2.0) | as given | Clark face, roofs, south wall, lone pinnacle |
| temple-3, temple-west, temple-clark-door (Chris Light, CC BY-SA 4.0) | as given | base, portal, office door, lanterns |
| temple-4, temple-6 (Antoine Taveneaux, CC BY-SA 3.0) | as given | crown, belts, niches, east wall |
| temple-5 (Cameron Murray, CC BY-SA 4.0), temple-2 (Sailko, public domain) | as given | Washington face, crown |
| Nearmap angled view, March 2026; SOM image (Hedrich Blessing) | all rights reserved; looked at only, with the user's OK | roof equipment, Clark columns; court arches |
