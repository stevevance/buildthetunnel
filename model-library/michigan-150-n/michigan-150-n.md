# 150 N Michigan Ave, Chicago

The office tower with the sliced diamond top, by Sheldon Schlegman of A. Epstein and Sons, 1983-84, as it stands. Built 2026-12-22
for Chicago Cityscape's Development Map. The research, with every measurement, is in `../millennium-park-towers/`.

- Module: `michigan-150-n.js`. Builder `buildMichigan150N({ THREE, origin })`; also `MICHIGAN_150_N_CENTRE`, `MICHIGAN_150_N_BBOX`,
  `michigan150NSite(origin)` and `michigan150NBuildingFootprints(origin)`.
- Replaces OpenStreetMap ways 210671717, 284816227, 284816228 and 284816229.
- y = 0 is 181.24 m NAVD88 (Randolph's sidewalk). 27,258 triangles, 15 materials.

## How the shape is made

One diagonal line, from the sharp Randolph corner to the west corner of the northwest notch, cuts the plan into two halves. Each half has one
flat roof plane. Wall tops, roof edges, glass panes and window bands are all cut from those two planes and the plan's shared corner
points. OpenStreetMap's diagonal has a kink of about 0.5 m, which is straightened here.

## Measured

| What | Value | From |
|---|---|---|
| Roof planes | Southwest half 177.4 / 141.9 / 104.1 m at its corners; northeast half 177.4 / 140.7 / 111.2 | 2018 LiDAR planes, set to the published top |
| Flat roof | 150 m | 2018 LiDAR |
| Slot | 5.4 m wide, 13 m long | OpenStreetMap |
| Floor to floor | 3.556 m (11 ft 8 in), not the 3.85 in the research notes | Rows on n150-from-southeast-2015 |
| Window band | 1.56 m of glass, 2.0 m of white panel; windows on a 5 ft module | Scaled from photos |
| Lobby | Glass 7.4 m tall on Michigan and the notch | Scaled from n150-corner-ground-2022, n150-from-southeast-2015 |
| Roof grid, open panes | Rows 1.43 m apart in height; four open rows near each tip | n150-split-top-from-east-2020-crop |

**Floor count.** The southeast notch's face has 29 window bands on the 2015 photo and 29 in the model. Projected into that photo, the model's rows
land within 3 pixels of the photo's on a 1,000-pixel-tall copy (a floor is about 19), and within 5 for the 17 rows checked down Randolph's west corner. Counting the lobby
as floor 1, the band under Randolph's west corner is floor 39, which matches the 39 tenant floors; two more bands fit under the flat
roof, which matches CTBUH's 41. A third band (row 39) at 148.6 m on the west, north and northwest faces is assumed.

`n150-west-side-2020.jpg` is misnamed: it looks up at the building's southeast corner, not its west side.

## Assumed

- The west, north and northwest faces: no photo shows them. They repeat the bands of the faces that are photographed.
- The walls above the flat roof on the west and north: white strips with open bands between them, so sky shows through the open panes, as it does
  in the photos. The real frame behind the slopes is not known.
- Which exact panes are open, the struts in them, and the openings in the slot's glass sides.
- Randolph's arcade (its height, depth, columns), column spacing on Michigan, doors, and the service doors on Garland Court.
- Curbs away from the Randolph crossing (OpenStreetMap has the curb only there); slab sizes; granite carried over the whole of both sidewalks. The
  2022 photo shows red granite in the notch and tan paving on Randolph.
- Six street trees and four twin-globe lamps: the photos show a lamp on Randolph, but no tree clearly at this building.
- The roof units in the slot, roof stains, rain streaks, and the tones of single panes.
- The clouds and sky in the glass are painted, because the map removes real shine.

Left out: signs and names, the window-washing rig in the 2020 photo, the rods at the tips.

## Sources

| Source | License | Taken from it |
|---|---|---|
| OpenStreetMap (buildings, kerbs, crossings) | ODbL | Outline, slot, curb points |
| ISGS 2018 and 2022 Cook County LiDAR | Public | Roof planes, ground |
| n150-diamond-2011.jpg, Beyond My Ken, Wikimedia Commons, 2011 | CC BY-SA 4.0 | Slopes, bands, open panes |
| n150-from-southeast-2015.jpg, Potro, Wikimedia Commons, 2015 | CC BY-SA 4.0 | Floor count, pitch, base |
| n150-split-top-from-east-2020(-crop).jpg and n150-west-side-2020.jpg, Paul R. Burley, Wikimedia Commons, 2020 | CC BY-SA 4.0 | Slip, roof grid, notch, glass side walls |
| n150-corner-ground-2022.jpg, Chris Rycroft, Wikimedia Commons, 2022 | CC BY 2.0 | Lobby, sharp corner, paving |
| n150-from-south-michigan.jpg, Tony Hisgett, Wikimedia Commons, 2014 | CC BY 2.0 | Colors, outline |

The photos and their links are in `../millennium-park-towers/refs/`. No Nearmap picture of this tower was there during the build. The Cook
County orthophoto server failed its certificate check, so it wasn't used.

`refs/` holds the scripts that found each photo's camera (`camera-from-photo.mjs`), re-aimed the photos for `--ref` (`reaim-photos.py`) and
compared the window rows (`band-rows-2015.mjs`).
