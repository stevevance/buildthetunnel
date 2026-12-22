# Lurie Garden: research for redrawing it (2026-12-22)

Research only; nothing was built. Frame: the model's own (x east, z south, meters about lon -87.6226, lat 41.8826;
y 0 = 181.5 m NAVD88). To lon/lat: lon = -87.6226 + x / 82,880; lat = 41.8826 - z / 111,070.
**M** = measured, **P** = published, **A** = assumed or judged from photos.

## Files

- `refs/osm-garden-metres.json`: every OSM outline and tree in and round the garden, in model meters, with LiDAR
  ground/top heights per area (5th/50th/95th percentile) and each tree's height. **Build from this.**
- `refs/lidar-dtm-0p5m-feet.tif`, `lidar-dsm-0p5m-feet.tif`: ISGS 2022 bare earth and surface, 280 x 260 cells of
  0.5 m covering x 5..145, z 70..200. Values are feet: y = ft * 0.3048 - 181.5.
- `refs/ortho-2025-garden.jpg` (12 px per meter, x 5..145, z 70..200) and `ortho-2025-park.jpg` (4 px per meter,
  x -140..151, z -196..196): Cook County 2025, spring, mostly leaf-off. 2025 is the newest the county lists.
- `refs/plan-osm-over-ortho-2025.jpg`: the outlines over the 2025 photo. They agree to roughly half a meter by eye.
- `private/`: the designers' photos and plan (via ASLA) and the garden's 2026 plant list. Gitignored, never publish.

Trap: ask the image servers in EPSG:3857 (or 3435), not 4326. In 4326 they widen the box to keep pixels square, which
shifts everything up to about 10 m north-south. On this Mac use `/usr/bin/curl`; the `/usr/local` one lacks the root
certificate the county's server needs.

## 1. Layout

| Part | OSM way | Position and size | Heights |
|---|---|---|---|
| Whole garden | 126945427 | x 20..123, z 79..180; 8,285 m2 (M) | ground y 4.6..7.5 (M) |
| Light Plate (west) | 771241205 | x 32..83, z 101..152; 1,641 m2 (M) | y 6.0..7.7; crest about 7.8 at (44, 105..115), falling to the boardwalk and south (M) |
| Dark Plate (east) | 771241206 | x 71..106, z 101..148; 967 m2 (M) | y 6.2..7.5; highest along the Seam wall, falling east to 5.8 (M) |
| West, East Meadow (south ends) | 771241207, 771241208 | 152 and 350 m2 (M) | y 5.4..6.4 and 5.8..7.0 (M) |
| Boardwalk | 235492396 | from about (97, 82) to (58, 172), gently curved; 493 m2; width square to its run 3.6 m at z 90, 5.7 at z 120, 5.9 at z 135, 4.7 at z 160 (M) | y 5.9 at z 105, 5.7 at z 125, 5.5 at z 140, 5.2 at z 160 (M) |
| Water | 764608559 | on the boardwalk's east side, z 82..178; 1.7 m wide in OSM (M), "about 5 ft" (P) | LiDAR 5.9 to 5.2; water itself about 0.4 m under the deck (A) |
| Step along the water | none | 24 in (0.61 m) wide, the boardwalk's full length (P) | halfway down, about 0.2 m under the deck (A) |
| Seam wall | gap between water and Dark Plate | about 1 m thick (M, OSM gap) | top y 7.1 at z 110, 7.3 at z 125, 6.9 at z 140, 6.7 at z 152: 1.2 to 1.6 m over the deck (M; LiDAR blurs the face) |
| Light Plate's edge wall by the boardwalk | none | low limestone curb, seat height | 0 to 0.7 m, most at the south (M) |
| Shoulder hedge | 764608564, 764608567, 764608568; west leg 764608563, 764608561, 764608562 | main piece 1,002 m2; north arm 7 to 13 m thick, its north side follows the lawn's curve; west leg about 6 to 9 m thick (M) | 4.6 to 5.0 m over the ground, top y 10.2..11.8 (M); 15 ft (P) |
| Extrusion Plaza | 235492395 | runs past the garden's west side, x about 14..35 (M) | y 5.2..6.4 (M) |
| East walk (gray, under trees) | 126979418 | x 63..118, z 85..169 (M) | y 5.1..6.4 (M) |
| West Hedge | 764608585 | x 11..17, z 88..141 (M) | about 3 to 5 m (M) |

**Inner paths** (all visible in the 2025 photo): a stone path about 2 m wide round the Light Plate's north and west
sides; two cross paths over both plates and the boardwalk, at about z 112..118 and z 137..142, with small bridges over
the water; a short link at about x 55, z 103..111; one Dark Plate path parallel to the Seam, x 80..90, z 116..139. A
narrow gravel loop sits inside the Light Plate, about x 46..65, z 114..133, with a tail south to z 152 along x 47.
Main paths are split-faced stone set in thin courses, between pale limestone curbs. Limestone also makes the stairs and wall caps;
paving and wall faces are granite; boardwalk and benches are Ipe (P). South of the plates is a pale stone terrace,
z about 158..165, y 5.2, then lawn panels and clipped hedges down to Monroe (y 4.2 in the west, 1.6 in the east).

**Entrances:** the boardwalk's two ends; two gaps through the west hedge leg at z about 116 and 141 (steps and rails
between the hedge walls, `private/ggn-g10.jpg`); the east walk's north end, between hedge blocks; the corner bridge
and stairs at Monroe and Columbus, x 111..124, z 163..176.

**Hedge frame (the armature):** dark brown powder-coated steel, about 14 ft (4.3 m) (P). Posts in pairs, flat beams
along the top edges, sloping cross members over the Seam and thin horizontal wires (`refs/hedge-armature-2008.jpg`,
`refs/boardwalk-seam-2008.jpg`). By now the hedge hides nearly all of it except at the Seam and gaps. Post spacing about
4 to 5 m (A).

**The Seam was under repair in 2026.** The garden's site says it closed on March 2 for major repairs to the water and
boardwalk. Its pages give both July and September as the end. No evidence found of a changed design or of the reopening.
The 2025 photo also shows bare soil in both meadows and in the bed beside the Seam wall (x 71..90, z 115..138). I'd
draw them planted (A).

## 2. Planting, July to September

Light Plate: low, sunny, open prairie, no trees. Dark Plate: taller, shaded, big leaves. Drifts are irregular patches
about 2 to 6 m across (A, from photos), not dots. From above in summer the garden is soft mid-greens with straw, rust,
mauve and gray-white patches.

| Plant | Plate (P, 2026 list) | Height | Color, July to September |
|---|---|---|---|
| Meadow sages 'May Night', 'Blue Hill', 'Rugen', 'Wesuwe', 'Amethyst' | Light | 0.45..0.6 m (P) | violet-blue in late May and June (P); green with some repeat bloom later (A) |
| Purple coneflower | Light | 0.6..0.9 (P) | pink-mauve, then dark cones |
| Calamint | Light | 0.3..0.45 (P) | white haze |
| Allium 'Summer Beauty' | both | 0.4..0.5 (A) | pale mauve |
| Betony 'Hummelo' | Light | 0.5 (A) | magenta-purple |
| Russian sage 'Little Spire' | Light, plaza | 0.45..0.6 (P) | gray-lavender |
| Azure sage | both | 0.9..1.5 (P) | sky blue, late |
| Rattlesnake master | both | 1.2..1.5 (P) | gray-green, white balls |
| Prairie dropseed | both | 0.6..0.9 (P) | fine green, then straw |
| Switchgrass 'Shenandoah' | Light | 1.0..1.2 (A) | green turning wine red |
| Daylily 'Chicago Apache' | Light | 0.7 (A) | red, July |
| Joe Pye weed 'Gateway' | Dark | 1.5..2 (A) | dusty pink |
| Moor grass 'Transparent' | Dark | 1.5..2 (A) | airy straw |
| White dragon knotweed | Dark | 1.5..2 (A) | cream plumes |

**The salvia river**, on the designers' plan (`private/ggn-g07.jpg`; my reading, good to about 3 m):
- River: enters at the Light Plate's north-east by the boardwalk (79, 102), then (65, 113), (56, 124), (55, 136), ends
  near (57, 149); about 5 to 7 m wide.
- Second band: down the plate's west edge, (36, 105) to (41, 156), 4 to 7 m wide.
Photos in bloom: `refs/june-2015-031.jpg`, `refs/exelon-sw-2011.jpg` (June).

Suggested colors (A): leaf greens #6f8a45, #8aa255, #55703a; straw #b9a56a; rust #8a6248; mauve #b58aa0; white haze
#cfd3c4; salvia in June #6a4fa3 and #7f6cc0, in August #6f7a58 with a trace of #7d6f9a.

## 3. Trees

The garden's list puts these in the Dark Plate (P): Kentucky coffee tree, Hill's oak, chinquapin oak, black locust
'Chicago Blues', with smaller fringe tree, American smoke tree and dogwood 'Rutgan'. ASLA's list adds thornless honey
locust 'Skycole' and others with no location. OSM gives no species, so species per tree is assumed.

OSM maps 30 trees in the study area. LiDAR heights (2022) are in the JSON: the big ones on the Dark Plate's east side and
the east walk are 11 to 18 m, small ones 4 to 9 m. Examples (x, z, height): (99.5, 125.3, 14.9), (102.4, 142.7, 12.6),
(108.3, 123.4, 12.8), (115.3, 124.6, 14.3), (110.8, 111.1, 15.0), (113.0, 147.2, 15.5), (115.1, 161.0, 18.2),
(90.8, 129.0, 8.2). Heights use a 3 m circle, so a small tree beside a big one can read high. In leaf, the crowns join
into one canopy over the east walk and much of the Dark Plate (seen in the approved Nearmap view; nothing traced).
The 2025 photo shows a few young or shrubby plants in the East Meadow that OSM lacks.

Hedge plants (P, listed under "Hedges"): arborvitae (six kinds), European beech, fastigiate hornbeam, Cornelian cherry,
yew, boxwood. The 2025 photo shows the top mostly dark evergreen, with bright green and copper-red deciduous blocks at the
north-west corner, x 23..47, z 85..98, by the Seam and at the plates' west gaps.

## 4. Exelon pavilions

**The two black boxes beside the garden are wrong.** They're Renzo Piano's south pavilions: one story, pale buff limestone
side walls, clear glass front to Monroe with slim steel mullions, thin flat roof with a gray metal equipment box and
solar panels (16 on the south-west roof, 24 on the south-east, P).

| | South-west (126977943) | South-east (126977944) |
|---|---|---|
| Footprint with wing walls | 7.7 x 14.4 m (M) | 11.0 x 14.0 m (M) |
| Roofed part | z 170.5..180.4 | z 169.4..178.6 |
| Roof | y 7.9..8.1 (M) | y 7.9..8.1 (M) |
| Monroe sidewalk | y 3.8, so about 4.2 m of front (M) | y 1.9, so about 6.1 m of front (M) |
| Equipment box | to y 9.8, x 26..30, z 172..176 (M) | to about y 9.9, near x 102, z 172 (M, trees interfere) |

The two on Randolph are by Hammond Beeby Rupert Ainge (Thomas Beeby), three stories and two, 460 solar modules
each (P): dark glass cubes in a fine gridded curtain wall. Black is right for those; they only lack the grid.

## 5. Smooth ground edges

Today `refs/generate.py` gives each 2.5 m cell one class digit (`terrain.cls`), and `ground()` in `module.template.js`
puts whole cells in that class's mesh. That makes the steps: counted between neighbor cells, 264 cell edges round the gardens,
236 round lawns, 66 round the rink, 20 round the fountain, 528 between park and sidewalk.

**Best fit: cut the mesh along the outlines.**
1. Ship the real outlines (lawns, gardens, plates, paths, rink, fountain, park edge) in DATA instead of `cls`.
2. In `ground()`, keep the two plain triangles for a cell wholly inside one area.
3. For a cell an outline crosses, clip its two triangles against each area. `THREE.ShapeUtils.triangulateShape` (already
   used by `prism()`) splits areas, with holes, into triangles; triangle-by-triangle clipping is short and safe. Heights
   come from the terrain triangle being cut, so pieces meet and nothing flickers.
About 1,100 stepped edges, so roughly +8,000 to 10,000 triangles (estimate).

Draped polygons are second best: laid over a 2.5 m mesh they need cutting on the same grid anyway or they poke through,
and they need a lift that shows at the edges.

**The garden itself should be its own patch**, cut out as a hole along 126945427 and built from the 0.5 m LiDAR at about
1 m spacing. A 2.5 m grid can't hold the Seam wall, the step or a 0.6 m curb. Walls are vertical strips between the
upper and lower outlines.

**Elsewhere with the same stepped edge:** the Great Lawn (115914077, worst, since it's curved), Wrigley Square's lawn
(173332716), the three smaller gardens (126945430, 126945433, 126945438), the rink (764578897), the Millennium Fountain (575059867),
and the park and sidewalk line. Also, about 50 more lawns and beds already mapped in
`../refs/osm-local.json` (landuse=grass, leisure=garden; e.g. 1281821612, 1281821627, 1281821664, 764608593) are drawn
as plain paving today. The same cutting code could add them.

**Two bugs to fix while there:** `generate.py` reads `<root>/refs/millennium-park`, a folder from before the move to
`model-library/`. And the boardwalk is two strips because OSM's way is an *area*: the code runs a 3 m plank round its outline.

## Triangles

The model has 113,748 now (21 materials, 1,862 instances); its ground is 35,650. Suggested +50,000, cap 165,000: ground
cutting 10,000; plates, paths and curbs 8,000; planting as instanced clumps 20,000; hedge and frame 5,000; Seam 3,000;
pavilions 1,000; trees 3,000. Estimates, not tests.

## Sources

- OpenStreetMap contributors, ODbL 1.0 (`../refs/osm.xml`, fetched 2026-12-13).
- Cook County CookOrtho2025: https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer (2026-12-22).
- ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022: https://data.isgs.illinois.edu/arcgis/rest/services/Elevation (2026-12-22).
- Garden's own pages: https://www.luriegarden.org/about/garden-features/ , https://www.luriegarden.org/seamrenovation/ ,
  plant pages under https://www.luriegarden.org/plants/ , and the 2026 plant list PDF (`private/plant-list.pdf`).
- ASLA 2026 awards entry: https://www.asla.org/awards-events-main-landing/honors-awards/pro-student-awards/2026-professional-awards/lurie-garden-at-millennium-park
  (the 16 `private/ggn-g*.jpg` images; designers' material, photographer names not captured).
- https://en.wikipedia.org/wiki/Lurie_Garden (materials, step, water) and https://en.wikipedia.org/wiki/Exelon_Pavilions.
- MIT case study: https://web.mit.edu/nature/archive/student_projects/fmr/project_cases_lurie.htm
- Bloom timing: https://gardeninacity.com/2018/06/19/the-lurie-garden-in-june-2018/ (text only).
- Nearmap views the user approved for looking only, in `../private/lurie-nearmap/`: used to check the layout and the
  summer canopy. Nothing traced or copied.

### Photo credits (Wikimedia Commons, 1,280 px copies; also in `refs/credits.json`)

- `refs/boardwalk-seam-2008.jpg`: TonyTheTiger (t/c/bio/en:WP:CHICAGO/en:WP:LOTM), CC BY-SA 3.0, 2008-06-02. https://commons.wikimedia.org/wiki/File:20080602_Lurie_Garden_Seem_Boardwalk.JPG
- `refs/hedge-armature-2008.jpg`: TonyTheTiger (t/c/bio/WP:CHICAGO/WP:LOTM), CC BY-SA 3.0, 3 June 200. https://commons.wikimedia.org/wiki/File:20080602_Lurie_Garden_north_shoulder_hedge_armature.JPG
- `refs/modern-wing-from-garden-2008.jpg`: TonyTheTiger (t/c/bio/WP:CHICAGO/WP:LOTM), CC BY-SA 3.0, 2008-06-02. https://commons.wikimedia.org/wiki/File:20080602_Art_Institute_of_Chicago_Modern_Wing_From_Lurie_Garden.JPG
- `refs/exelon-sw-2008.jpg`: TonyTheTiger (t/c/bio/WP:CHICAGO/WP:LOTM), CC BY-SA 3.0, 2008-06-02. https://commons.wikimedia.org/wiki/File:20080602_Southwest_Exelon_Pavilion.jpg
- `refs/exelon-sw-2011.jpg`: Ruhrfisch (talk), CC BY-SA 4.0, 2011-06. https://commons.wikimedia.org/wiki/File:Southwest_Exelon_Pavilion.jpg
- `refs/exelon-south-pair-2008.jpg`: Torsodog, crop by Ruhrfisch (talk), CC BY-SA 3.0, 2008-06-12. https://commons.wikimedia.org/wiki/File:South_Pavilions,_Lurie_Garden,_New_AIC_Wing.jpg
- `refs/garden-from-bridgeway-2008.jpg`: Torsodog, CC BY-SA 3.0, 2008-06-12. https://commons.wikimedia.org/wiki/File:Lurie_garden_and_bridgeway.JPG
- `refs/garden-from-aon-2005.jpg`: Photograph:  J. Crocker, Attribution, Taken on 1. https://commons.wikimedia.org/wiki/File:2005-10-13_2880x1920_chicago_above_millennium_park.jpg
- `refs/garden-2012-10.jpg`: Diego Delso, CC BY-SA 3.0, 2012-10-21. https://commons.wikimedia.org/wiki/File:Lurie_Garden,_Chicago,_Illinois,_Estados_Unidos,_2012-10-20,_DD_02.jpg
- `refs/garden-ggn-2012.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-18. https://commons.wikimedia.org/wiki/File:Lurie_Garden_-_Millennium_Park_(Gustafson_Guthrie_Nichols_Ltd.,_Piet_Oudolf,_Robert_Israel)_-_Chicago_IL_-juli_2012-_(7833284762).jpg
- `refs/july-a.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-17. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7751098554).jpg
- `refs/july-b.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-17. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7751103078).jpg
- `refs/july-c.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-17. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7751113572).jpg
- `refs/july-d.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-18. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7833259934).jpg
- `refs/july-e.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-18. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7833291498).jpg
- `refs/july-f.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-18. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7833308160).jpg
- `refs/july-g.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-17. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7751124972).jpg
- `refs/june-2015-030.jpg`: Another Believer, CC BY-SA 4.0, 2015-06-06. https://commons.wikimedia.org/wiki/File:Chicago,_June_2015_-_030.jpg
- `refs/june-2015-031.jpg`: Another Believer, CC BY-SA 4.0, 2015-06-06. https://commons.wikimedia.org/wiki/File:Chicago,_June_2015_-_031.jpg
- `refs/july-2012-h.jpg`: bradhoc from USA, CC BY 2.0, 2012-07-10. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(7547427106).jpg
- `refs/exelon-nw-2007.jpg`: Diego Ibarra Argelery (flickr user D I 3 G O), CC BY-SA 2.0, 2007-11-10. https://commons.wikimedia.org/wiki/File:Northwest_Pavilion.jpg
- `refs/exelon-ne-2009.jpg`: Photine, CC BY 2.0, 2009-07-17. https://commons.wikimedia.org/wiki/File:Northeast_Exelon_Pavilion_2.jpg
- `refs/july-i.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-17. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7751105812).jpg
- `refs/july-j.jpg`: Esther Westerveld from Nieuwkoop, Nederland, CC BY 2.0, 2012-07-18. https://commons.wikimedia.org/wiki/File:Lurie_Garden_(Piet_Oudolf)_-_Millennium_Park_-_Chicago_IL_(7833264540).jpg
