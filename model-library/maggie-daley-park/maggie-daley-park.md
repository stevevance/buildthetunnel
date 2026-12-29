# Maggie Daley Park

## Fourteenth pass (2026-12-29): the two pines, from Steven's photos

Steven: "I approve the light mass, but the pines need to be refined." The 44 light masts, 8 m apart, are approved as they are.

- **Himalayan pine:** a dense, soft, broad pyramid nearly to the ground, olive green: 82 needle clumps round a solid middle.
- **Blue Japanese white pine:** upright, uneven, billowing masses round a leaning trunk, grayish blue-green: 60 clumps. Its height is unchanged (0.7 of the LiDAR height, at most 7 m).
- **Each clump** is a flat square with the ragged edge cut out of a shared 512 px needle texture (`pineTexture`, browser builds
  only). In Node builds, without the texture, the clumps show as plain squares, so use the Chrome export for pictures and GLBs.
- **Leafy trees** (Steven, the same day, with a picture of the faceted balls circled: "Refine or replace this tree type"): the 757
  summer crowns are now 28 leaf clumps each round a solid middle, in two forms, about 60% broad and 40% upright (`leafTexture`,
  512 px). Crowns start about 0.3 of the way up. The forms, colors and shares are assumed: no source for the species. Trunks now
  reach the crowns; some crowns floated just above them. In winter these trees are Norway spruces (below).
- **Shading:** clumps show only their outward faces, except near the top, where both sides show.
- **Species are inferred.** The photos show a green, soft pine and a bluer, tufted one, which fit the two species in the 2014
  report. Which tree stands where is still assumed. Counts and positions are unchanged.
- **Counts:** summer 142,883 triangles, winter 108,061, both 26 materials; now tier L (150,000), before M. About 7,000 are left in summer.
- **Seen in the photos, not drawn:** the ribbon's white railing and concrete curb; the many tall, dark, narrow arborvitae-like
  evergreens beside it (the model's are fewer and blunter); low bushy pines; bare red-brown shrubs.

- **Spruces and arborvitae** (Steven, the same day, both circled in the winter picture: "These two tree types also need to be
  refined"): rebuilt as clumps round a solid cone, like the pines, after the tall, dark, narrow evergreens beside the ribbon in
  Steven's photos of December 2026. Norway spruce (winter only): 31 drooping clumps of the pines' needles, dark blue-green, lightly
  dusted with snow. Arborvitae: 40 clumps of upswept sprays (`arborvitaeTexture`), dark green, bronzed in winter. Both species
  are still assumed. Now summer 148,499 triangles and winter 146,985, close to tier L's 150,000. Approved by Steven 2026-12-29.
- **Gallery cameras** (`tools/model-views.mjs`, `--centre MAGGIE_DALEY_PARK_CENTRE`): 01-aerial=300,190,260@50,0,-30@40;
  02-climbing-wall=-3,4.4,-102@-28,7,-88@55; 03-coffee-stand=24,3.9,-80@13,3,-64@60; in winter, 04-winter-aerial as 01;
  05-winter-lights=-6,4.4,-97@-33,8.5,-103@65; 06-winter-evergreens=-41,7.3,-153@-42.5,10,-168@55.
- **Steven approved** the masts, both pines and the leafy trees on 2026-12-29, and asked for nothing more in the park.

| Source | URL | Publisher | License | Date | Shows | What the model took from it |
|---|---|---|---|---|---|---|
| Steven Vance's photos and videos from the ribbon (`private/ribbon-2026-12/`) | not published | Steven Vance | private | 2026-12-14, 2026-12-18 and 2026-12-22 | The evergreens beside the ribbon | Both pines' form, density and color |

## Thirteenth pass (2026-12-15): the arborvitae's foliage

Steven: the arborvitae read as a smooth green obelisk. A real one is soft and feathery: dense, flattened fans of
scale-like sprays, a fuzzy edge, darker gaps between the sprays and lighter tips.

- **Foliage texture:** one shared seeded canvas texture, **512 px**.
  - About 1,100 overlapping fan-shaped sprays, each of 5-8 blades darker at the base and lighter at the tips, with a
    dark gap under each spray and 4,000 specks of fine speckle.
  - Every spray is also drawn wrapped, so the texture is seamless. It repeats twice around the tree and three times up.
  - It is painted in near-neutral, slightly yellow greens, so the vertex colours still tint it: yellowish to olive
    green in summer; in winter the coordinator's olive with a bronze tinge (0x4b5a2b to 0x707a3f), with snow on the
    upward bulges.
  - The tint is lifted by 1.45 when the texture is present, to keep the overall brightness.
  - **Browser builds only:** the function returns null without a DOM, like the ground's plan. check.mjs and its Node
    GLBs build untextured. The Chrome GLBs from scripts/export-glb.mjs embed it: both have 2 images (the ground plan
    and the arborvitae sprays, PNG).
- **Edge:** six sides instead of five, and stronger seeded radial (+-25%) and angular (+-0.17 of a side) noise on
  every ring, for an irregular silhouette. The seam column is duplicated for the texture, with its normals averaged.
  42 triangles per tree, up from 35.
- **Unchanged:** the shape (narrow, broadest near the base, blunt top, foliage to the ground), the counts, the
  positions and everything else.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 56,115 | 27 | 3,204 |
  | Winter | 57,629 | 27 | 2,447 |

## Twelfth pass (2026-12-15): the assumed spruce and arborvitae drawn as the real trees

Steven: "draw the assumed trees better according to what those species look like." The two pines are unchanged. Tree
counts, positions and species assignments are unchanged.

- **Norway spruce** (Picea abies), the common Chicago park spruce, **ASSUMED** (winter only, on the 757 broadleaved
  trees):
  - a tall, narrow, dense cone, 2.5-3.5 times as tall as wide (from the seed), with a slight seeded lean and a sharp
    leader;
  - branches to nearly the ground, and no trunk is drawn;
  - six shallow, overlapping, drooping whorls, each an open four-sided cone turned 45 degrees from the one below, so
    the outline is jagged and scalloped rather than four flat steps;
  - smooth-shaded and double-sided, dark slightly blue green, with snow on each whorl's upper side and a dark
    underside.
  - **28 triangles.** The brief suggested 40-60, but at 757 trees that would push winter past 60,000.
- **American arborvitae** (Thuja occidentalis), **ASSUMED** (117 trees, both seasons):
  - a dense, soft, narrow pyramid to column, 2.4-3.2 times as tall as wide, broadest near the base and rounding to a
    blunt top;
  - foliage to the ground, and no trunk is drawn;
  - five-sided with four rings, indexed for smooth normals, its sides made lumpy and uneven by seeded vertex noise;
  - yellowish to olive green in summer and bronzed in winter, with snow only on its upward-facing bulges. It is built
    at its true proportions so the snow lands right.
  - **35 triangles.**
- **Where the room came from:** the arborvitae (both seasons) and the winter spruces have no trunks now, since their
  foliage reaches the ground. That saves 702 triangles in summer and 5,244 in winter: winter has 366 trunks, summer
  1,123.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 54,009 -> 55,296 | 27 | 3,204 |
  | Winter | 57,037 -> 56,810 | 27 | 2,447 |

| Source | URL | Publisher | Date | What the model took from it |
|---|---|---|---|---|
| (none: assumed) | | | | Norway spruce and American arborvitae: species and their general form (habit, colour, winter bronzing) from common knowledge of the species; nothing about these trees is sourced |

## Eleventh pass (2026-12-15): a fourth evergreen, American arborvitae

From Steven, after pass 10 (committed as a2f9ed4).

- **American arborvitae** (Thuja occidentalis) is **ASSUMED**, like the spruce: it is not in the 2014 report, and OSM
  has no species tags.
- **Which trees:** about a quarter of the seeded conifer share, taken from the middle heights (the 30th-80th
  percentile of the conifers' LiDAR heights, half of those from the seed). They are evergreen in both seasons. These
  trees come off the two pines; the summer broadleaf count (757) and the winter spruces are unchanged.
- **Look:** a narrow, dense column about 3.6 times as tall as wide, tapering to a soft blunt top, mid-to-dark
  yellowish green (#4f6a2a to #6e8a38). It is six-sided and indexed, so its normals are smooth, with a light snow
  dusting on its upper faces in winter.
- **Triangles:** 18 each, as cheap as a white pine and 7 fewer than a Himalayan pine. Its open foot, 0.1 of the height
  up, sits just above the trunk and can't be seen from skater height. Winter fell from 57,471 to 57,037 triangles.
- **Species counts:**

  | Species | Count | Seasons | Source |
  |---|---|---|---|
  | Himalayan pine | 176 | both | documented |
  | Blue Japanese white pine | 190 | both | documented |
  | American arborvitae | 117 | both | assumed |
  | Tiered spruce | 757 | winter (leafy crowns in summer) | assumed |

- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 54,009 | 27 | 3,321 |
  | Winter | 57,037 | 27 | 3,321 |

| Source | URL | Publisher | Date | What the model took from it |
|---|---|---|---|---|
| (none: assumed) | | | | American arborvitae and the tiered spruce are assumed species, not in the 2014 DNAinfo report; nothing about them (positions, shares, size) is sourced |

## Tenth pass (2026-12-15): real bulbs, lamps on their wires, simpler mast tops

From Steven: the bulb must look like a light bulb; each pendant must attach to the wires; and there was too much on
top of the masts.

- **Bulb:** an A19 (pear-shaped) globe, lathed from a smooth six-point profile: 0.12 m across about two-thirds of the
  way down from the neck, 0.19 m from tip to neck.
  - Smooth normals, a lighter tint toward the tip (vertex colours), and the same warm #ffe79a with a small emissive
    (0.5) on the bulb material only. No light objects.
  - A matte brass screw base (metalness 0.2) between the neck and the shade.
  - Bulb and base are 72 triangles together (60 + 12).
- **Hanging:** each lamp hangs from the lowest of the three cables, at that cable's own position along the span. In
  order: a dark clamp on the cable, a 0.3 m stem (0.016 m thick), a socket cap, the dark dome shade (wholly below every
  cable, its rim 0.64 m below the clamp), then the base and bulb, whose globe hangs just below the rim.
  - The clamp, stem and cap are 10, 8 and 12 triangles, InstancedMesh and matte.
  - Each lamp, shade included, is 126 triangles.
- **Mast tops:** a slim crossbar 0.9 m long, square to the pole and along the ribbon. At each end is one round, shallow
  flood head, 0.35 m across and 0.15 m deep, facing down and tilted 20 degrees out over the ice. The old plate and the
  four heads are gone. This frees about 3,500 triangles for the lamps.
- **Independent check** (scratchpad check-lights.mjs):
  - 0 cable samples off the ice beyond the mast runs;
  - 0 pendants off the ice;
  - 0 same-side neighbours;
  - 0 cable samples within 0.25 m of any shade's or bulb's centre (the nearest is 0.52 m);
  - all 44 clamps on the lowest cable's line.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 54,443 | 26 | 3,321 |
  | Winter | 57,471 | 26 | 3,321 |

## Ninth pass (2026-12-15): bulbs in the pendants

Steven wants white-yellow light bulbs visible in the hung lights, as in his photo (a warm bulb under a dark shade).

- **Bulbs:** each of the 44 pendants now shows a 0.2 m bulb (a 20-triangle icosahedron) hanging with its centre 8 cm
  below the shade's rim, visible from skater height and from below. All share one InstancedMesh and one material,
  mdp-light-bulbs: warm white-yellow #ffe79a.
- **Lighting:** the only emissive in the model is a small one (#ffd66e at 0.5) on that material, so the bulbs read as
  bulbs in daylight. There are no light objects, and nothing else is lit.
- **Replaced:** the pass 5-8 flat diffuser discs.
- **Unchanged:** pass 8's zigzag. The independent lights check still finds 0 cable samples off the ice beyond the mast
  runs, 0 pendants off the ice and 0 same-side neighbours.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 52,243 | 24 | 3,233 |
  | Winter | 55,271 | 24 | 3,233 |

## Eighth pass (2026-12-15): the lights as a zigzag over the ice

Steven rejected pass 7's short perpendicular crossings, and pass 5's spans crossed the landscaping. He wants a zigzag
of cables along the ribbon, evenly spaced, where every span crosses the ice from one side to the other and every
pendant hangs over the ice.

- **Layout:**
  - The masts alternate sides strictly, 3.4 m from the centre line, so just off the model's 6 m ice.
  - They are spaced at one even step of arc length, set so the closed 351 m loop divides into an even number of
    masts.
  - Each span runs from one mast to the next, so it crosses the ice diagonally.
- **The check:** each cable of each span is sampled every 0.5 m. Between the first and last samples over the ice,
  every sample must be over it, and the runs from the masts to the near ice edge must each be under 1.5 m.
- **Step search:** the step was searched from 18 m down in 0.5 m steps. Long steps fail on the ribbon's bends (radii
  of roughly 10-15 m, with the ice only 6 m wide): at 12 m, 14 of 30 spans fail, and at 10 m, 2 of 36. The largest step
  at which every span passes is **8 m (7.99 m of arc)**.
- **Obstacles:** a mast blocked by a wall (within 1 m of a wall's footprint), a dome, a bench, the coffee stand or a
  tree's trunk (1.2 m) would be nudged up to 25% of the step, or kept and listed in userData.lights.trouble. At 8 m
  none was blocked: **no trouble spots**.
- **Pendants:** one per span, at its centre-line crossing. A second would hang on spans of 12 m or more where that
  point is also over the ice; none qualified.
- **Result:** 44 masts, 44 spans, 44 pendants, 176 flood heads. The masts keep the pass 5-7 look.
- **Independent check** (scratchpad check-lights.mjs, outside the module):
  - 2,910 cable samples, 0 off the ice beyond the mast runs; the longest mast run is 1.5 m;
  - 0 pendants off the ice (at most 0.09 m from the centre line);
  - 0 same-side neighbours;
  - spans 9.3-12 m long.
- **Simplified, for the triangle cap:** the spruce tiers and flood heads are now 6-sided, and the pendants have two
  rows.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 51,715 | 24 | 3,233 |
  | Winter | 54,743 | 24 | 3,233 |

## Seventh pass (2026-12-15): every light over the ice

Steven: "some of the hung lights are not hanging over the ice path". Pass 5's masts alternated sides about 28 m apart,
so on the bends their straight cables cut across lawn and trees.

- **Layout:** the masts now stand in opposite pairs, 4 m either side of the centre line (the ice is 6 m wide), square
  to the ribbon about every 20 m. The three taut cables cross the ice between each pair, as in Steven's photo, with
  one dark dome pendant over the centre line.
- **The check:** each cable is sampled every 1 m. Every sample must be over the ice (within 2.7 m of the centre line)
  or on the short run from its mast to the ice's edge (about 1.3 m). Each pendant must be over the ice.
- **Placement:** a pair whose span fails, or whose masts would stand on the ice or near a wall, dome, bench, the
  coffee stand or a tree's trunk (1.2 m), slides up to 4 m along the ribbon or is left out.
- **Result:**
  - 16 spans on 32 masts, with 128 flood heads and 16 pendants, 2 of the 18 planned span slots (one per 20 m of the 351 m ribbon) were left out by the checks.
  - An independent check (outside the module) found every pendant 0.0 m from the centre line and the masts at least
    3.78 m from it.
  - No cable sample is off the ice beyond its mast run.
- **Simplified, for the triangle cap:** the flood heads are now 7-sided and the pendants 8-sided.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 49,787 | 24 | 3,117 |
  | Winter | 55,843 | 24 | 3,117 |

## Sixth pass (2026-12-15): three evergreen species

From Steven. No planting plan for the park is published. A 2014 DNAinfo construction report names the planned trees,
including two evergreens: Himalayan pine (Pinus wallichiana) and blue Japanese white pine (Pinus parviflora 'Glauca').
OSM has no species tags, so **the species, their shares and which tree is which are all assumed**.

- **Pines in both seasons:** the 40% seeded conifer share (483 trees) is now pines in summer as well as winter, since
  evergreens don't change; pass 5 gave them leafy crowns in summer. The share is split at the median LiDAR height
  (give or take 2 m from the seed):
  - 238 **Himalayan pines** (documented), the taller: a broad, open, loosely pyramidal crown of five gapped, drooping
    five-sided whorls, gray-green to soft blue-green, scaled to the LiDAR height.
  - 245 **blue Japanese white pines** (documented), the shorter: 0.7 of the LiDAR height (at most 7 m), wide-spreading,
    three flat, staggered, blue-green "cloud" pads on a trunk leaning up to 0.2 rad (trunk and crown lean together).
- **The other 757 trees:** a leafy crown in summer and, in winter, the tiered **spruce** from pass 5, an **assumed**
  third evergreen that is not in the report (Steven asked for evergreens rather than bare trees). It is now
  seven-sided, to stay under the triangle cap.
- **Snow:** a light dusting on the tiers' upper faces in winter (vertex colours).
- **Meshes:** one InstancedMesh per species, plus the shared trunks.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 48,605 | 24 | 3,044 |
  | Winter | 54,661 | 24 | 3,044 |

| Source | URL | Publisher | Date | What the model took from it |
|---|---|---|---|---|
| "Maggie Daley Park development update: tree planting to follow geofoam" | https://www.dnainfo.com/chicago/20140401/downtown/maggie-daley-park-development-update-tree-planting-follow-geofoam | DNAinfo Chicago | 2014-04-01 | The two evergreen species (Himalayan pine, blue Japanese white pine); not their positions or numbers |

## Fifth pass (2026-12-15): overhangs that show, winter spruces, lights over the ribbon

From Steven.

- **Overhangs:** each slab's climbing face (the west mass's toward its domes, the others' toward the ribbon) and its
  open faces within about 50 degrees of it now lean out 25 degrees past vertical. Each foot is pulled back under the
  LiDAR top by h * tan 25 (up to 6 m), at most the slab's depth less 2 m. Where two leaning faces meet, the corner is
  mitred, and a foot that would fold is shrunk. The back stays plumb. The lean reads in silhouette from the ribbon and
  in profile. The hollow shells, tops, heights, bands and domes are unchanged; 360 holds.
- **Winter trees:** the 757 trees that were bare branches are now tiered spruces: four stacked 8-sided bough cones,
  dark green with snow on each tier's upper slope (vertex colours), in one InstancedMesh. They read apart from the 483
  plain snow-dusted cones. They are the same individuals (OSM positions) as summer's leafy crowns, and summer is left
  as it was at Steven's request.
- **Lights over the ribbon** (Steven Vance's photo, 2026-12-14 (private), and video; not lit, matte, no emissive and
  no light objects):
  - 13 dark steel masts, 9.5 m tall, about every 28 m along the ribbon, alternating sides 4.8 m off the centre line.
    A mast moves to the other side or 6 m out to clear the ice, walls, domes, benches and coffee stand, or is left out.
  - Each mast has a crossbar and four round flood heads facing four ways.
  - Three taut, straight cables at 6.3, 6.65 and 7.0 m run between masts and cross over the ice.
  - A dark dome pendant 0.5 m across, open below with a pale diffuser, hangs every 8 m just under the middle cable:
    27 in all.
  - Assumed: the heights, the spacing and the head count (four, from the photo).
- **Counts** (Node and Chrome exports load back the same):

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 47,905 | 22 | 3,044 |
  | Winter | 50,710 | 23 | 3,044 |

| Source | Date | What the model took from it |
|---|---|---|
| Steven Vance's photo, 2026-12-14 (private) | 2026-12-14 | The masts with flood heads, the taut cables and the dome pendants over the ribbon |

## Fourth pass (2026-12-15): hollow walls and a coffee stand

Requested by Steven, from the montage.

- **Hollow walls:** the real climbing walls are open-topped shells, so each slab is now a thin shell with no roof.
  - Every panel is 0.3 m thick (mitred at the corners), with a plain light-gray inner skin and a rim along its top edge.
  - A floor inside lets the overhead camera look down into the open interior.
  - In winter, snow lies on the rims and the interior floors; the faces stay clear.
  - The leans, footprints, heights, bands, holds and domes are as in pass 3.
- **Coffee stand** in the south rest area (assumed; OSM, in data/osm-rest.json and osm.json, has no kiosk, cafe or
  similar there):
  - placed at the pad's T junction, 4 m along from the connector footway and 6.6 m out from the rink edge, just past
    the pad's back so it is clear of the benches;
  - 3.0 m wide, 2.4 m deep and 2.6 m to the eaves, on a paved apron;
  - a counter window, a wooden counter and a red awning facing the benches and the ice;
  - a roof that is white in winter;
  - new materials: mdp-coffee-stand and mdp-coffee-awning.
- **Exports:** check.mjs writes the Node GLBs (*-node.glb); scripts/export-glb.mjs writes the gallery GLBs from
  Chrome, summer and winter.
- **Counts** (load-back matches):

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 43,763 | 18 | 2,938 |
  | Winter | 32,185 | 19 | 2,938 |

## Third pass (2026-12-14): the climbing wall as leaning wedges

Steven chose this direction after pass 2's side-by-side with the footage.

- **Slabs:** each group of LiDAR cells is cut into 12 m slabs along its long axis only, so each keeps the group's
  full depth. Pass 2 cut across the depth too, which left 2.8 m slivers.
- **Top:** flat, at the 80th-percentile DSM. The cells' hull is the top's footprint, since the LiDAR sees the
  overhang from above.
- **Climbing face:** for the tallest (west) group, the face toward its domes, which stand in front of the wall in the
  video; for the others, the face toward the nearest ribbon. A face never points into a neighbouring slab.
- **Lean:** the climbing face leans outward 17 degrees. Its foot is pulled back under the top by h * tan 17, at most
  the slab's depth less 2.5 m, so about 4 m on the 13 m west slab. The back and ends stand plumb.
- **Panels:** 2-4 broad corner-to-corner diagonal bands per face, never the same tone twice in a row: about half light
  gray, a third mid-gray, the rest charcoal. Holds stay sparse (373). Snow lies on the flat tops in winter only.
- **Unchanged:** the domes' placement rule, the deck and the winter paths. The third dome moved about 5 m, because the
  slabs' footprints changed.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 43,517 | 16 | 2,938 |
  | Winter | 31,939 | 17 | 2,938 |

## Second pass (2026-12-14), from Steven's review of the winter render

- **Winter paths plowed:** cool gray (#9aa3ab) with a darker kerb line (#6f7880, 3.5 m under the 3.0 m path), and the
  rest pads the same gray, so the path network reads from the montage camera (about 225 m out, 235 m up). The ice is
  now a paler blue (#bcd3e3), so it stands apart from the paths. Summer is unchanged.
- **Climbing wall rebuilt as joined monolithic masses:**
  - the cells are joined across 4 m gaps and cut into 10 m tiles;
  - each tile is a flat-topped block at its 80th-percentile DSM top, whose faces flare outward to the top (1.12) and
    lean 4%;
  - faces are large irregular triangles and trapezoids in charcoal, mid-gray and light gray;
  - holds are sparse (553), in red, yellow, black and white;
  - snow lies only on the flat tops in winter;
  - three translucent geodesic domes (3.8 m across) stand in a touching row on a low deck beside the west mass, at the
    ribbon's inner edge.
- **The southwest-lobe cluster is kept:**
  - it is in OSM, as the Climbing Park relation's outer way 318279745;
  - the LiDAR shows 37 contiguous cells 10-13 m tall with a near-flat top, the tallest and most monolithic part of the
    wall: the ~12 m wall with the domes in the video;
  - the central/east mass, inside outer way 764227080, is lower (about 6-7 m) and fits the lighter wall seen with the
    Lakeshore East towers behind.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 44,787 | 16 | 3,118 |
  | Winter | 33,209 | 17 | 3,118 |

## Revision (2026-12-14): climbing wall, rest areas, winter

Requested by Steven.

- **Climbing wall:** the plain cones are replaced by faceted, leaning towers over OSM's Climbing Park (relation
  5813084). Footprints and tops come from the LiDAR cells more than 3 m tall inside it (lidar-wall.csv plus the new
  lidar-wall2.csv, which covers the park's south part and west piece): 147 cells in three groups, up to 12.7 m above
  their ground.
  - Each group, split into 8 m tiles, is one tower over the cells' hull (at most 7 sides).
  - Assumed: the top ring 0.7 of the base, a 15% lean, the top sloping 25%.
  - Dark-charcoal and light-gray diagonal panels as vertex colours (so they survive the GLB); 818 holds in one
    InstancedMesh.
  - Three geodesic igloo domes (assumed 4.2 m across and 2.3 m tall) at the tallest tower's base, off the ice. They
    appear in both seasons.
  - No tower comes within 4 m of the ribbon's centre line.
- **Rest areas:** where OSM's connector footways (north way 1278682511, south way 1278682510) reach the rink's outer
  edge (relation 5514581), a paved pad 22 m by 5 m (assumed) with seven benches facing the ice. OSM maps no benches,
  shelters or plaza outlines there, and no canopy is there to measure.
- **`season: "winter"`** (the default is `"summer"`, unchanged apart from the two changes above):
  - white lawns, meadows and beds; off-white paths; the ribbon pale blue-gray ice with wider snow edges;
  - white roofs, green roof and play-tower caps;
  - conifers (40% from the seed, since no tree has OSM's leaf_type) as snow-dusted dark-green cones; the other trees
    bare branches;
  - the towers' sides unchanged (snow only on their tops).
- **Data:** prep.py now also reads data/osm-rinks.json and emits `D.climb` and `D.rest`; the existing data came out
  byte-identical.
- **check.mjs:** exports maggie-daley-park.glb and maggie-daley-park-winter.glb, each with its sidecar, and
  software stills 01-07 for both seasons.
- **Counts:**

  | Season | Triangles | Materials | Instances |
  |---|---|---|---|
  | Summer | 46,125 | 16 | 3,383 |
  | Winter | 34,547 | 17 | 3,383 |

## Notes (2026-12-13)

Development Map model, standalone (not in the film).

- `maggie-daley-park.js`: `buildMaggieDaleyPark`, `MAGGIE_DALEY_PARK_CENTRE`, `MAGGIE_DALEY_PARK_BBOX`,
  `maggieDaleyParkSite`, `maggieDaleyParkBuildingFootprints` (29 OSM footprints). Option `trees` (default true).
- Ground: the 2022 LiDAR DTM every 6 m, clipped to OSM's park outline (way 224231352), with one 1024 px canvas
  texture painting paths, the skating ribbon, beds, meadows, playgrounds and the tennis courts. y = 0 is street grade,
  185.95 m NAVD88. A curb wall drops the edge to 1 m below grade.
- Climbing wall and play towers come from DSM-DTM clusters (2 m grid) and are drawn plainly as equipment.
- 1,240 OSM trees, LiDAR heights, InstancedMesh. About 41,000 triangles, 12 materials.
- The data block is generated by `scripts/prep.py`; don't edit it by hand.
- The GLB was exported in Node (no Chrome for the export script), so it has no ground texture; stills are software-rendered.
- The BP Bridge is left to the Millennium Park model.

## Sources

Everything the model uses is open data. No photos were fetched in this run (time budget); nothing outside the allowed
list (no Google Maps, Nearmap or Mapillary) was used.

| File | URL | Author / publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| data/osm.json (trimmed), data/osm.ql | https://www.openstreetmap.org/way/224231352 (via Overpass, `overspan`) | OpenStreetMap contributors | ODbL | 2026-12-13 | The park outline, 176 paths, the skating ribbon (way 524270342), 69 beds, 15 meadows, 8 playgrounds, 3 tennis courts, 29 buildings (fieldhouse way 764227071), 1,240 trees | Every outline, path, surface, footprint and tree position |
| data/lidar-grid.csv (scripts/lidar-grid.py) | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer and .../IL_Cook_DSM_2022/ImageServer | Illinois State Geological Survey, 2022 Cook County LiDAR | public data | spring 2022 | DTM and DSM every 6 m over the park | The ground (hills to +8.0 m), street grade 185.95 m NAVD88 |
| data/lidar-trees.csv | same | ISGS | public data | 2022 | DTM/DSM at each OSM tree and 1.5 m round it | Tree heights (median 5.5 m, 90th percentile 9.1 m) |
| data/lidar-wall.csv, data/lidar-play.csv | same | ISGS | public data | 2022 | DTM/DSM every 2 m over the climbing wall/fieldhouse and the play garden | Climbing-tower and play-tower extents and tops; building heights |

| data/osm-rinks.json, data/osm-rinks.ql | https://www.openstreetmap.org/relation/5813084, https://www.openstreetmap.org/relation/5514581 (via overpass.php) | OpenStreetMap contributors | ODbL | 2026-12-14 | The Climbing Park's two outlines; the ice rink's outer and inner edges | The climbing wall's extent; the rest areas' edge |
| data/osm-rest.json, data/osm-rest.ql | Overpass (overpass.php), the ribbon's surroundings | OpenStreetMap contributors | ODbL | 2026-12-14 | Amenities, leisure, barriers, areas round the ribbon: no benches, shelters or plaza outlines | That OSM has no seating there (so the pads and benches are assumed) |
| data/lidar-wall2.csv | ISGS DTM/DSM image services (as above) | ISGS | public data | 2022 | DTM/DSM every 2 m over x -44..52, z -96..-72 | The climbing towers' extents and tops south of lidar-wall.csv |
| Steven Vance's video, 2026-12-14 (private) | not published | Steven Vance | private, not copied | 2026-12-14 | The wall and igloo domes from the skating ribbon, in fresh snow | The towers' faceted, leaning shape and stripes; the domes; the winter look |

Generators, in `scripts/`: prep.py (OSM + LiDAR into the module's data block), check.mjs (Node build, GLB, sidecar, software-rendered
stills), sheet.py (contact sheet), osm-summary.py.

## Edge fix (2026-12-14)

The curb wall now follows the outline clipped to the DTM grid, as the ground does. OSM's outline (way 224231352) has a
tail east of DuSable Lake Shore Dr, out to x = 409 m, that the grid doesn't cover; the wall there stood over nothing and
stretched the model's bounding box, so the gallery's viewer framed the park small. 86 fewer triangles.
`MAGGIE_DALEY_PARK_BBOX` is unchanged (it still spans the whole OSM outline).

The gallery GLB is exported in Chrome with `scripts/export-glb.mjs`, so the ground keeps its painted plan texture.
