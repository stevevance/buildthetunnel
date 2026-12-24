# Museum Park: build plan, 2026-12-23

For the 12 approved details in `DETAILS-2026-12-23.md`. Line numbers are `museum-park.js` as of today (328 lines): work from the bottom up, or search by name.

**Axes.** Metres in the module's own group: origin `MUSEUM_PARK_CENTRE` [-87.6222, 41.8662], x east, z south, y up, y = 0 the street. `ring(id)`
returns these. In the film the group sits at (-177.2, 0, -247.9). Boxes are written `x a..b, z c..d, y e..f`.
**Marks.** [L] 2022 LiDAR, [O] 2025 orthophoto read on a 10 m grid (about ±0.7 m), [P] estimated from a photo, [A] assumed.
**Colors** are medians of photo or orthophoto patches: "light" is the brightest fifth. Orthophoto whites are overexposed, so they are toned down here.

## Set up first

- **`steps` (268) is keyed by way id**, so never list one id twice in `PARTS`. Draw every added volume after line 324 (after The Grant's crown,
  before `g.traverse` at 325) with new helpers, not as extra `PARTS`.
- Add helpers there: `box(key, x0, x1, z0, z1, y0, y1)` and `poly(key, pts, y)` that push into one buffer per color key, merged into one mesh each
  at the end; `parapet(pts, y, h, t, key)` (a thin wall round a ring); `inst(geo, key, list)` for an `InstancedMesh`.
- Lift every deck, path and pool 5 cm or more above what it lies on, and set boxes 5 cm into walls, never flush: the check fails on flicker.
- New flat colors (one matte material each, roughness 0.9 unless said):

| Key | Hex | For |
|---|---|---|
| cap | #e3e0de | white caps, parapets, crown frames (Sky55's cap [P]) |
| stone | #ded8cc | mid-rise piers and cornices (light patches #f6f2ee, #cdc8c5) |
| gravel | #c6c7b7 | Tower 2 roof; Tower 1 roof #d8d5c6 |
| paver | #dcdad2 | decks (NEMA podium paving #deddd7) |
| darkroof | #546b5f | Museum Pointe barrel, roughness 0.6; its west light in 2008 was #5b4e53, so use #56605c |
| shade | #32443f | wells and recesses |
| steel | #a9b1a5 | plant, fans, trusses |
| hedge | #547628 | hedges; lawn #899f52; sedum #a3ae6b and #a4a389 |
| water | #5fb3c4 | pools [A]: they were covered in white in the orthophoto |

## The 12 details

**1. Tower 2 roof.** `PARTS` line 113: `151479986` top 69 -> **62**, facade "precast" -> "bays" (detail 3), roof "gravel" (new `ROOFS` key, line 214).
- Raised middle: x 115.6..140.8, z 148.9..188.3, y 62..68.6 [L]. Parapet to 69.6, 0.4 thick, stone [A]. Ends stay at 62 [L] with a 1.0 parapet [A].
- Plant room: x 124..134.5, z 162.5..173.5 [O], y 68.6..71.7 (71.7 is the highest return [L]; which object it is [A]).
- Condensers, steel, 1.4 x 0.9 x 1.2 high [A]: two rows of 8 at x 117.7 and 119.2 for z 157.5..166, and again for z 169.5..180 [O].
- Small units 2.4 x 2.8 x 1.8 at (123, 156.6), (136.4, 157.2), (136.4, 179.5) [O]; vent domes r 0.9 at (130, 154), (128, 179.5), (132, 176.5) [O].
- This roof fills the film at 114-115.5 s: put stains and roofing seams on it (`canvas` texture, 512 px, tones #b2b4a6 to #eeeedf).

**2. Tower 1.** Line 112: `151479985` 61.5 -> **8.2**, facade "podium", dark roof #32443f [L, O]; `151479983` 66 -> **61.7**, "bays", roof #d8d5c6 [L].
- Raised middle: x 35.7..57.5, z 91..127, y 61.7..65.4 [L], parapet 0.8 [A].
- Open plant court in it: x 41..52, z 99..118 [O], walls to 68 [A]; rows of 6 fans at z 101.5 and 116.5, x 42.5..50.5 [O].
- Dome: centre (46.6, 109); square base 7 x 6.5, y 65.4..74.5, then a half sphere r 3.3 to **77.8** [L, O; the split is A]. Color #81938e.

**3. Mid-rise facades.** Add `bays()` beside `punched` (187-196) and a `FACADES.bays` entry (200): one tile = two bays, 10 m wide x 12.8 m high (4 floors).
- 5 m bay [P, about 9 piers across Tower 2's west face]: pier 1.3 m in stone, dark glass 3.7 m (#1c1b1f, some panes #3a4046), thin floor lines #6e6864.
- In every fourth bay, balconies: slab 1.4 deep, 0.18 thick, stone, rail #2a2d30, real `InstancedMesh` boxes on the south and trackside faces only [A].
- Use "bays" for `151479986`, `151479983` and `151479987` (lines 111-113). `151479984` and `1267940234` (103) are decks, not mid-rises: "podium".
- Cornice: stone band 1.2 high standing out 0.6 at each roof edge. Tower 2's raised middle: under its cornice a row of 1.2 x 1.2 m windows every 2.5 m [P].

**4. Museum Pointe roof.** Line 111: `151479987` 82 -> **77.6** (LiDAR's shoulder level, 77 in the approved list), "bays". Podium `151543012` stays 12.7.
- Barrel: a U open to the east, outer x 76..115, z 54..71, rounded at the west (r 8.5 about (84.5, 62.5)); inner well x 82.3..113, z 58.4..66.4, west end
  rounded r 4 [O]. Section: quarter ellipse from y 77.6 at the outer edge to **84** at the inner edge [L, 83-85]; about 24 segments round the end, 6 up. darkroof, thin ribs every 1.2 m.
- Well floor at y 79, paver, with a white plant box x 96..107, z 58.8..66, 2 m high [O; height A].
- East block: x 116.6..131, z 49..75, bowed east side (the ring has it), roof #c5cbc0 at 78.5, two rows of 7 fans at x 121 and 126, z 57..66 [O; height A].

**5. One Museum Park's crown.** Replace the two `screen` calls and `turned` in the block at 293-312; keep `finTex`, `bandTex`, `finMat`, `bandMat`.
- `screen` (277) takes top(s) with a fixed base. Give it an optional `base(s)`, or write `crown(pts, base, top)` with heights by position.
- Let f = (z + 123.6) / 34.5, clamped 0..1: 0 at the north tip (72, -123.6), 1 at the south-west end (53.9, -89.1).
- Fins: base 205, top **206 + 7f**. Bands: base = fin top, top **221 - 5f** [P, from the 2021 photo; about ±2 m]. No jump anywhere round the ring.
- Colors: bands #8fa0ac with #6b7f90 lines (shaded patch #496074); fins #879eaf. bandMat stays opaque and double-sided.
- Plant well: in line 106 end `1267940240` at 203, roof `shade`; steel clutter: 6 boxes 2-4 m wide, 1.5-3 high, inside the ellipse shrunk by 4 m [O; sizes A].

**6. Museum Tower and Sky55.** Facades per edge: extend `prism` (221) with an optional `pick(midX, midZ)` that returns a `FACADES` key, and build one
geometry per key; or split the ring into two open walls. Keep one roof.
- `mt` glass: #3b484c, #667178, #26343d, spandrel #55636a; grid: white #eceeee piers 0.6 wide at 3 m, glass #1b1d22.
  Museum Tower glass on edges with midZ < -17 (the north end) and on the east side, x > 78; grid elsewhere. The north and west are seen in the 2008 photo; south and east [A].
- Museum Tower's crown: open white frame y 118..124, posts 0.5 every 3 m, top beam 0.8; roof slab lowered to 118, so line 110's top becomes 118 [A].
  Main roof #dbddd9, x 53..82, z -11..22; lower end steps at z -19.8..-12 and 22..29.3, 3 m down [O; height A]; plant x 61..75, z -5..16, two fan blocks.
- `sky` glass: #1d2b3c, #2e4657, #576779; grid as above. Glass on the north face from x -126 east and round the bow to (-90.9, 21.4); grid on the rest.
- Sky55's cap: solid cap band, y 123..129, over the glass part [P, height A]. West part x < -130 and south strip z > 30.5 stop at 123 [O, height A], white roof.
  Main roof #afb4b0; plant x -124..-114, z 9..19, y to 132; two fans r 1.6 at (-111, 6) and (-111, 13) [O].

**7. Balconies.** Set `balc: 0` in `FACADES.omp` (204) and `grant` (205). New `balconies(pts, y0, y1, floorH, depth)`: slab 0.2 thick #cdd2d4, rail 1.05 high,
one translucent material (rgba 205,215,220 at 0.45, `depthWrite: false`), merged; depth 1.5 [A].
- One Museum Park, stacks 4.5 m long either side of a corner: (36.4, -117.6) to 49 levels; (80.8, -68.8) and (86.2, -71.1) to 29; (81.6, -84.4) to 53. Floor height `OMP`, from y 22 [P that corners have them; which ones A].
- The Grant, continuous bands every 3.22 m, y 18..161: along ring `1554322546` from (25.8, -104.5) clockwise by (18.5, -86.7) to (7.7, -79.9), and the middle
  two thirds of the north face, x -3..17, z -121.6..-118 [P; exact ends A].
- Glass: One Museum Park #2b4a66, #192c3a, #405366, slab lines #6f8794; The Grant #33565c, #2d4e53, #1b3136, slab lines #668688. Budget 25,000 triangles.

**8. Podium decks.** Raise lines 103's two 14.4 tops to **15.6** and 1267940235 to **19.6** [L]. All positions [O]; furniture [A].
- Pool deck: paver over x 61..96, z -67..-31, clipped to ring `1267940234`. Pool: corners (72, -44.6), (83, -44.6), (85.3, -37.2), (72, -37.2), with a white rim.
  Hedge x 60.5..67, z -59..-30; hedge 3 m wide along the east edge; hedge z -32.5..-31. Loungers 1.9 x 0.7: 3 rows x 3 pairs at x 74..83, z -59..-51; 12 along the east hedge.
- Museum Tower's podium (15.5): white roof x 61..104, z -30..-11, with a skylight x 83.6..98.2, z -23.8..-17.7. Lawn x 84..118, z -10..22, clipped to ring
  `151477513`. Ring path about (95, 4.7), radii 2..4.8, planted centre; paths 2 m wide north to z -10, east to the edge, and south to a round pad r 2.6 at (93.4, 20.5).
- Tower 2's podium (13.5 kept): white deck x 128..140, z 88..128, clipped to ring `151543013`; pools x 131..137, z 93..100 and x 135..140, z 118..128.
- The Grant's base (15): paver x 14..37, z -100..-80 outside the tower, hedge x 35..38, z -100..-80, 20 loungers.

**9. NEMA's open floors.** For squares 180 m and taller: dark band y **152.5..160** [P]; for all ten: y **50.5..57** [P]. Scaled at 10.5 px/m from
`nema-2022.jpg` (about ±3 m). On outer faces only, a shade panel #13333a, 5 cm proud of the wall, with the piers of detail 10 passing in front.

**10. NEMA.** Line 100: 277.2 -> **273.1** [published]. The neighbouring 255 stays.
- Relief: for each exposed 12 m face, corner piers 0.8 wide x 0.3 deep and slab edges 0.25 high x 0.15 deep every 3.35 m, #d6d7d6, instanced or merged [A depth]. Only above a lower neighbour's roof: skip shared edges.
- Lighten the glass in `nema` (170) to about #2f4f5c, #41636f, #5d8899: the photo's #0b3347 is through tinted glass, and the model reads black in the film [A].
- Roofs: each setback gets a 1.5 m paver border [O] round sedum: olive #a4a389 on the south steps (81, 108, 135), green #a3ae6b on the rest. 0.9 parapet.
- Top square x -73.5..-61.8, z -96.5..-84.6 is an open plant well, not a pale roof [O]: shade floor at 269, a diagonal steel truss, 3 fans on the south side.
- Podium roof x -84..-62, z -84..-52 (50 m): paver #deddd7, trellis x -83..-75, z -72..-64, 3 high; pool x -70..-66, z -56..-54; hedges on the west side. Wing (55.5): lawn #899f52 with a path.

**11. The Grant's roof.** Line 108: `1554322547` top 176, roof -> shade floor at 172 (draw it with a new low disc and end the walls at 176).
- Well x -9..12, z -109..-90. Two fans r 1.9 at (-3.4, -104) and (-3.4, -99); plant block x 1..9, z -104..-91, 3 high [O; heights A]. Steel truss along the straight north edge, z -111.5.
- Keep the 5 m screen (314-324). Lower roof at 164.5: #e6eaec, a 1.1 parapet, 4 vents.

**12. Street level and aging.**
- Glazed base between One Museum Park and The Grant, on the Roosevelt side: x 26..42, z -121..-117, two floors, y 0..15 behind posts every 4 m;
  glass #434e51, frame #777f7c [P: 2011 photo; exact position A]. Check the rings first: build only where OSM shows the bases `1554322545` and `151479984`.
- Lobbies: glass y 0..5 with a 2 m canopy at NEMA's east face (x -49.7, z -90), The Grant's south (10, -78), Museum Tower's west (51.3, 5), Tower 2's west (114.2, 170), Tower 1's east (59.4, 109), Museum Pointe's south, Sky55's east [all A]. No signs or names.
- Streaks: in `bays` and `punched`, seeded vertical streaks at 4-7% darkness under sills, plus ±3% vertex tint per part through `col` in `prism`. NEMA stays clean.
- About 20 low shrubs in planters at the lobbies [A]. No street trees: the city layer has them.

## Leave untouched

`MUSEUM_PARK_CENTRE`, `FILM_ORIGIN`, `RINGS` (44-88), `SITE_IDS`, `local`, `museumParkSite` (117-129), `outward`, the seed, `canvas`, `proud`, `share`, `steps`
(255-272), `fins`, NEMA's other heights and every other footprint. The film hook in `cab-ride.js` needs no change. Update the header comment, and keep its sources.

## Order and budget

Tier L: 150,000 triangles, 60 materials; now 1,711 and 15. Aim for 70,000 and 35. Order: 1, 2, 4, 3 (they fill the film), then 5, 10, 9, 6, 8, 7, 11, 12. Drop 12, then 11, if time runs short.

## Checks

- Film seconds: **114** and **115.5** (roof and trackside wall in the foreground: Tower 2 by position), **112.5** (south faces near), **108** (skyline). `PARAMS=nocards`, as before.
- Photo to view, as `--ref <photo>=cx,cy,cz@lx,ly,lz@fov` (viewpoints estimated; adjust once):

| Photo in refs/ | View | Judge |
|---|---|---|
| from-sears-2008.jpg | -1137,400,-1410@60,60,20@20 | 1-4, 6, and crown 5 |
| omp-grant-from-nema.jpg | -68,250,-92@45,175,-104@55 | 5, 7, 11 |
| omp-2011.jpg | 30,2,-420@20,95,-90@45 | 7, 6 (Sky55), 12 |
| nema-2022.jpg | -330,150,-560@-68,130,-88@32 | 9, 10; its color is tinted by window glass |

- From above, beside `private/ortho-2025-osm.jpg`: `south=128,190,150@128,62,165@50`, `north=20,330,-60@20,15,-59@45`.

Not known: roof heights of the five tall towers (no LiDAR returns), entrances, and the mid-rises' true bay widths.
