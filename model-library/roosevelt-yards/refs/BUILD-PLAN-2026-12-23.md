# Roosevelt Rd yards: build plan, 2026-12-23

For a fresh builder. The user approved all 12 details in `DETAILS-2026-12-23.md`, with two choices: the Metra yard stays full as the
2025 orthophoto shows, and a plain instanced train replaces the detailed `amtrak-cardinal` copy. Follow `MODELING.md` (tier L).
Research is done. The model is not squeezed: don't re-measure it.

## Conventions
- **Coordinates here and in `build-data-2026-12-23.json` ("the JSON")** are metres from `ROOSEVELT_YARDS_CENTRE` (-87.6371, 41.866):
  x east, z south. Heights are above the yard ground, `Y` (`level`). The film uses `FILM_ORIGIN`, so convert every point:
  `const cm = (x, z) => L(C0 + x / 82906, C1 - z / 111070);` (add after `const L`, line 104).
- **Line numbers** are `refs/module-src.js` as of today. Edit from the bottom up, or search for the quoted names.
- **Evidence:** positions were read off CookOrtho2025 and drawn back over it. Good to about 1 m; the outlines of roof units and stacks to about 1-2 m.
- **Data:** `generate-data.py` needs no change and need not be rerun. Paste the JSON's arrays into a new `refs/data-extra.js`
  as `const METRA_RUNS = ...;` etc., and have `build-module.sh` append it to `data-block.js`. Don't import JSON at run time.

## First: the source is behind the module
Commit 98c308c (2026-12-21) lightened `roosevelt-yards.js` on purpose, "so they don't read as dark holes on a light map", without
updating `refs/module-src.js`; a rebuild would silently undo it. Detail 1 darkens the ground for the film, which conflicts with that. So add a
builder option, `lightGround = false`: the film uses the new colors, and `true` uses the four light ones below on every ground zone and bed.
Tell the coordinator that the Development Map's export must pass `true`. The assembled file differs from the source in only:
- ground 0xcbc6bc (source 0x7b756b), service roads 0xa9a69f (0x56544f), ballast #bdb8ae (#6f6a62), ties #857d72 (#3d3832);
- the `amtrak-cardinal` import, whose path in the source is broken. Detail 12 deletes that line.

## Colors: calibrate first
The film's light (ACES, exposure 1.2) and haze lift mid-tones. Measured at 143 s, with the colors in the assembled file:

| Hex in the module | Surface | Shows in the film as |
|---|---|---|
| 0xcbc6bc | ground | 212,207,201 |
| 0xbdb8ae with 0x857d72 ties | track beds | 191,187,178 |
| 0xe2e0da | Car Shop roof | 219,218,214 |
| 0xecebe6 | shed roof | 223,222,218 |

Below, "ortho" is the measured color to aim for and "start" is an **estimated** hex to try, darker than the ortho by about 20 in the
mid-tones. Take one 143 s still, compare, adjust once.

## The 12 details

### 1. Ground in zones (lines 141-146 ground, 162-177 tracks)
- Base yard ground, line 145: ortho #aab5a8 (Amtrak) and #868d78 (Metra). Start 0x8a877e.
- Track beds: split `strip`/`stripUv` (160-165) by `ln.cls` into two meshes and two tie textures (`tieTex`, 172-175):
  - class 0, main line and throat: ortho #a2aa9e and #9ea595, browner in the 2018 photo. Start ballast 0x8a8076, ties 0x4e463e;
  - classes 1 and 2, yards: start ballast 0x918e86, ties 0x5a544c.
- New `aprons` layer (polygons through `cap`, at Y + 0.03, `lifted(1.5)`), worn concrete, ortho #bec0af, start 0xaeaca0:
  - Metra shops: (-165,240) (-88,240) (-100,300) (-84,370) (-84,455) (-97,505) (-150,505) (-165,400);
  - west lot by Canal St: (-160,-100) (-92,-62) (-128,10) (-160,10), asphalt, ortho #9aa598, start 0x84877f;
  - Amtrak Car Shop, east side: (62,145) (80,145) (95,215) (95,262) (80,262) (80,360) (90,360) (70,420) (60,420).
- White road through the Amtrak yard: `WHITE_ROAD` in the JSON, 4 m wide `ribbon` at Y + 0.06; ortho #f8fbf9, start 0xf4f2ec.
- Service roads (146) stay, start 0x7d7b75. Assumed: apron outlines simplified; oil stains as a darker center band in the class 0 texture.

### 2. Pale silver train roofs (lines 88-101)
- `ROOF` 0x8b8f91 to 0xe0e5e6 (ortho #dae3e5, #e3ebe6). Widen the gallery roof box from half width 1.15 to 1.45 and the
  Superliner and single-level ones to 1.45: from above, the narrow roof and the dark window bands make trains read dark.
- Locomotive roofs stay dark: 0x3a3d40, plus three round fans (short cylinders, radius 0.55, 0.1 high, on the centerline).
- Car-to-car variation: `im.setColorAt` with a seeded gray of 0.90-1.04 per instance, a little darker for the car next to a locomotive.
- Roof vents: two boxes 0.9 x 0.12 x 0.6 per gallery car, start 0x8c9194. Size and count assumed.

### 3. Full Metra yard (lines 252-263)
- Draw `RUNS` only where `TRACKS[r[0]][0] === 1` (Amtrak, 36 runs). This drops all 25 class 2 runs, LiDAR and assumed.
- Draw `METRA_RUNS` instead: `[track, s0, s1, locomotives, cars, end, pitch]`. `track` indexes `TRACKS`; s0 and s1 are metres along it;
  `end` = 1 if the locomotives stand at s1, 0 if at s0 (always the south end); `pitch` is the car spacing.
- Place cars at `pitch` from the end away from the locomotives, then the locomotives at 17.6 m spacing. Don't use the `nl`/`nc` guess.
- One entry has `[103, 75]` as its track: join those two lines (103's end meets 75's start exactly) before measuring along them.
- The strings, for checking against the still (z north end to south end):

| Track | x north / south | z | Cars + locomotives |
|---|---|---|---|
| 78 | -78 / -76 | -19 to 266 | 11 |
| 116 | -77 / -72 | 34 to 259 | 8 + 1 |
| 123 | -72 / -68 | 3 to 227 | 8 + 1 |
| 124 | -66 / -64 | 3 to 227 | 8 + 1 |
| 122 | -63 / -60 | 33 to 205 | 6 + 1 |
| 127 | -59 / -56 | 42 to 197 | 6 |
| 129 | -54 / -50 | 53 to 226 | 6 + 1 |
| 1 | -49 / -46 | 7 to 162 | 6 |
| 2 | -45 / -40 | -54 to 187 | 8 + 2 |
| 120 | -35 / -32 | -47 to 109 | 6 |
| 126 | -30 / -27 | -47 to 109 | 6 |
| 118 | -24 / -22 | 42 to 121 | 3 |
| 108 | -65 / -69 | 372 to 476 | 4 |
| 103 + 75 | -59 / -122 | 384 to 572 | 8 |
| 74 | -55 / -111 | 384 to 575 | 8 |
| 73 | -33 / about -67 | 307 to about 550 | 9 + 1 |
| 109 | -24 / -26 | 279 to 476 | 7 + 1 |
| 110 | -19 / -21 | 268 to 476 | 8 |
| 105 | -15 / -24 | 236 to 502 | 10 |
| 216 | -10 / -11 | 200 to 484 | 11 |

- Locomotives alone: two each on tracks 114, 117 and 119; one each on 206, 115, 113 and 3.
- Assumed: car joints hidden under the 16th St viaducts, and the liveries.

### 4. Service platforms (new block after the tracks, line 177)
- `PLATFORMS`: 139 strips, 3.4 km, `[width, kind, x, z, x, z, ...]`. Draw each as a `ribbon` at Y + 0.32 with sides down to Y.
- Kind 1, Metra, worn yellow: ortho #e6c891, brightest #f5e28d. Start 0xdcb878.
- Kind 2, Amtrak, tan concrete: ortho #cfc49f. Start 0xc4b78f.
- Points that sat too near a track were pushed off it, so trains clear them. Height assumed. Vary the tone a little per strip (seeded).

### 5. White riverside strip (new, beside the ground)
- `RIVER_STRIP`: two polygons, south and north of the Roosevelt Rd bridge. Use `cap` at Y + 0.04. Ortho #dbd9d4. Start 0xd8d5cf.
- A brighter curb 1.5 m wide along the river edge: ortho #fefefe. Start 0xf6f4ef, top Y + 0.35.
- It runs 8-15 m past `SITE`'s east edge, onto the bank the film draws. **Check in the still** that it doesn't cover the water or flicker
  against the bank; if it does, pull the east edge in. North piece is good to about 2 m. South of z 340 it narrows to 6 m.

### 6. Roof equipment (new, after the roofs, line 203)
Set each unit's base on its building's roof: Y + the building's height.
- `SKYLIGHTS` [x, z, width, length, building]: 0.6 high, glass-gray, ortho about #8fa9b8, start 0x768f9f. Car Shop roof is 9.7, diesel shop 13.2.
  At (81.3, 625) and (75, 307) the LiDAR shows higher roof (16.8 and 26.8): the second is the existing tower, the first is unmodeled.
- `CURBS` (Car Shop): 1.7 m square, 0.8 high, 0x9a9d9c. Join them with 0.3 m pipes along x or z, 0x4a4d4e.
- `FANS` (diesel shop): cylinders radius 0.9, 0.9 high, 0x7f8486.
- `METRA_ROOF_UNITS`: 1.8 high, 0xa8a89e, on the 13.8 m Metra Car Shop roof. LiDAR shows 18.0 at the first one, so 4 m is possible there.
- `SHED_VENTS`: 3 x 2.5 m, 1.0 high, 0x9ea3a5, on the south inspection shed (7.4).
- `ROOFC` (199): 1 and 3 stay; 2 (Metra) to 0xa8a698, ortho #b9bcaa. All unit heights assumed.

### 7. Parked vehicles (new `parkedCars`, instanced)
- `CAR_ROWS`: `[lot, x0, z0, x1, z1, count, angle]`: count vehicles evenly from end to end; angle is the nose's degrees from east. 245 in all.
- Car: body 4.5 x 1.8 x 0.8 and cabin 2.4 x 1.6 x 0.6, two instanced meshes sharing one white material with `setColorAt`.
- Seeded colors: 30% 0xb9bbbb, 25% 0x2a2c2e, 20% 0x6d7072, 10% 0xd9d9d6, 8% 0x7a2420, 7% 0x2f4a6b. Mix assumed.
- `carShopTrucks`: 11 white trucks, 6.5 x 2.3 x 2.6, 0xd4d4d0.
- The lots east of the diesel shop (x 121-174, z 580-705) are outside `SITE`. Leave them out.

### 8. Dark crossovers (new layer over the track beds)
- `CROSSOVERS`: 21 boxes [x0, z0, x1, z1], from the photo's dark patches. Best drawn as a dark `ribbon` 2.6 m wide on each track,
  only for the stretch inside a box, at the bed's height + 0.01 with `lifted(3.5)`. Ortho #3b493c. Start 0x2e322c.
- The pairs that matter are x -49 to -28, z -361 to -269. The others are smaller.

### 9. Skybridge and footbridges (lines 209-217)
- The skybridge is already in the right place: `FOOTBRIDGES` entry (80, 342) to (119, 370), 48 m long. **Its height is wrong:** the top is
  drawn at 9.1, and the LiDAR gives 7.5-8.1. Change `Y + 7.9` to `Y + 6.7` (top 7.9), and the end posts to 5.5 high centered at `Y + 2.75`.
- For this one entry: width 4.0 instead of 2.4, and its own roof color, ortho #b6cad3, start 0xa3b8c2.
- Give the other footbridges the same height: the ones at z 82 and z 409 also measure 7.9.

### 10. Yard clutter (new)
- `STACKS`: [what, x0, z0, x1, z1, height, hex]. Draw as rows of thin instanced boxes, not one block. Wheelsets: 18 rows of axles with two wheels.
- `TANKS`: two cylinders [x, z, diameter, height], 0xc9cac6. Height 7.6 from the LiDAR; diameter from the photo.
- Weeds: low green-gray patches, 0x5d6647, near (-20, 552), (-38, 582) and (2, 495), each about 4 x 12 m. Assumed shapes.
- Leave out the scrub by Canal St (x -148 to -112, z 513-572): it is outside `SITE`. Fences: assumed, optional, west edge only.

### 11. Signal and pipe bridges (new)
- `GANTRIES`: [kind, x0, z0, x1, z1, height]. Two legs 0.4 square and a truss 1.0 deep and 1.2 wide: two chords, posts every 3 m.
- Signal bridges: weathered gray 0x5b5f60. Pipe bridges at z 67.6 and z 381: rusted, 0x5e4a3e; the z 67.6 one is two parallel lines 3 m apart.
- Heights are the LiDAR's highest returns nearby, so they may include signal masts. **Put no legs on a track:** shift a leg sideways to
  1.8 m from the nearest line. Long spans need middle legs. Signal heads are assumed: small dark boxes, no lit colors.

### 12. Plain train instead of the detailed copy (lines 55 and 282-288)
- Delete the `buildAmtrakCardinal` import (55) and the `CARDINALS` loop (282-288). `CARDINALS` in the data can stay unused.
- Add `AMTRAK_EXTRA_RUNS` `[16, 273, 451]` to the Amtrak runs: x 25 to 22, z 317 to 139, through the existing run code.
- This removes all the reported flicker. Update the header comment: lines 16-17, 38, 41 and 44.

## The two warnings
- **191 unsupported pieces: probably the standing trains.** Their truck boxes start 0.1 above `RAIL_TOP` (`running()`, line 89, and each
  type's list), and the check allows exactly 10 cm, so rounding decides which pass. Lower the truck boxes' bottom from 0.1 to 0. Not tested.
- **41.1 m past the bbox: the 16th Street Diesel Shop.** It runs to z 741 and `SITE` stops at z 700. `ROOSEVELT_YARDS_BBOX` (76-80) is
  taken from `SITE` alone: also loop over every `BUILDINGS` ring (`b[4]`) and the river strip.
- `rooseveltYardsSite` has the same gap. If a city box shows through the shop's south end, return its footprint as a second ring.

## Reassemble and check
1. From `brag-output/2026-11-24-cab-ride-hyde-rogers`: `sh model-library/roosevelt-yards/refs/build-module.sh` (after adding `data-extra.js` to it).
2. `node tools/model-views.mjs --model roosevelt-yards --check --tier L`. Caps: 150,000 triangles, 60 materials; 55,575 and 29 before.
3. `PARAMS=nocards node tools/stills.mjs <out-dir> 143`: the main test frame. Add 138 for the approach. At 150 the film is already
   fading into the tunnel, so it shows little.
4. Then `--glb`, the notes and the stills, as in `MODELING.md`.

## Leave untouched
- `TRACKS`, `BUILDINGS` (footprints, heights), `FOOTBRIDGES` positions, `ROADS`, `LIGHTS`, `SITE`, the 36 Amtrak runs, walls and doors.
- The separate models: `roosevelt-road-bridge`, the Union Station Power House, `amtrak-cardinal`, and `st-charles-air-line`, which already
  draws both 16th St viaducts. Keep everything new 20 m clear of Roosevelt Rd's centerline (z -145), except ground and tracks.
- The export names and the `trains` and `level` options. No signs, names or artwork.
