# Skybridge

A 39-story, 237-home condo tower at 737 W. Washington Blvd (1 N. Halsted St), West Loop, Chicago, finished in 2003 to a design by Perkins+Will (Ralph Johnson), with the garage and grocery podium it stands on. For Chicago Cityscape's Development Map; not in a film. Module: `skybridge.js` (`buildSkybridge`).

## Which state

As it stands: the 2025 County aerial and photos from 2002 to 2025. The newest permits (garage wall repairs in May 2025; roof covering on the 34th, 36th and 40th floors in June 2026) change nothing that shows in a photo, so they aren't drawn.

## Position

- Laid out on Cook County's 2025 aerial in the building's own frame, turned 1.25 degrees like its lot (parcels 17-09-337-020 and up). `refs/plan-vs-aerial-2025.jpg`: yellow, lot; pink, this model's walls; blue, slot and trellis. The outlines fall on the aerial's roof edges within about 0.3 m. The whole building stays inside the east lot line; the walks along Halsted and Madison Sts are the public ones.
- The architect's floor plan, scaled to the slot and the end walls, gives the walls between; across the building its scale is about 8 percent off the aerial's, so the aerial's 22.75 m width is used.
- OpenStreetMap's outline (ways 131998285 and 131998284) puts the south part of the tower too far east, over the garage. Its north end matches.
- y = 0 is the sidewalk, 180.8 m NAVD88 (2022 LiDAR).

## Measured, scaled, assumed

- **Measured (LiDAR, 2018 and 2022):** main roof 128.3 m, west roof 113.4, corner terraces 106.6, slot's floor 44.6, garage deck 15.4, its lower bay 12.6 to 14, Halsted St canopy 18.3, stair heads 16.8.
- **Measured (aerial):** outlines, slot (9.1 m wide), trellis (15 by 20.5 m, one beam, six ribs a side between its edges), the roof's two arms over the slot, cooling tower, vents, deck, stripes, street trees.
- **Counted:** 32 rows of windows, 24 above the slot's floor and 8 below. At 3.1 m a floor they fit both measured levels; the top 9.3 m is blank wall and machine rooms.
- **Scaled from photos, about 0.3 m either way:** widths of window columns and panels, balcony depths, the four-floor open terraces (4th to 7th rows), the notch over the drive, the tall column (0.6 m radius), garage louvers, Halsted St glass.
- **From photos:** colors, the red terrace wall, the yellow and blue-gray panels, louvers, rails.
- **Assumed:** shades behind the glass, the lobby and the notch's inside, the entrance canopies, planters on the terraces, tree shapes, faint streaks on the concrete. The Madison St front is known only from a distance: pale glass over a glazed ground floor.
- **Sides:** photos show all four. The weakest are the tower's foot on the north-west and the podium's Madison St front.
- **Left out:** store signs, cars, the small parking lot and planting at Halsted and Washington, the planted slope east of the lot line.

Window bars, wall joints and louvers are painted, not modeled, so they don't shimmer from a distance.

## Sources

Files in `private/` are look-only. No Google imagery, Nearmap or news photographers' photos were used.

| What | Where | Date | Used for |
|---|---|---|---|
| `refs/skybridge-from-south-east-2006.jpg` and three more (see `refs/credits.txt`) | Wikimedia Commons: Jarred Trost, CC BY 2.5; AlphaBeta135, CC BY 4.0; Arvell Dorsey Jr., CC BY 2.0; Dough4872, CC BY-SA 4.0 | 2006 to 2025 | East, south and north-east sides, podium's corner |
| The user's own photos, nine (`private/photos`) | From the north-west, straight on from the south, and from Washington Blvd | 2015 to 2022 | West, north and south sides, colors, floor count, roof |
| Architect's typical floor plan and four finished-building photos (`private/web`) | Perkins+Will, published by Architect Magazine, https://www.architectmagazine.com/?p=150867 | 2003 to 2004 | Plan, west and north-east sides, Halsted St front, terrace |
| Aerial | Cook County, CookOrtho2025 (`refs/plan_vs_aerial.py`) | 2025 | Position, roofs |
| Parcels | Cook County | 2025 | Lot line |
| LiDAR surface and bare earth | Illinois State Geological Survey, Cook County | 2018, 2022 | Heights |
| Outlines, floors | OpenStreetMap contributors, ODbL | 2026-12 | Check |
| Permits 200423580, 200473510 | City of Chicago | 2025, 2026 | Changes |
