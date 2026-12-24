**St. Charles Air Line and B&OCT at 16th St, v2** (`model-library/st-charles-air-line/st-charles-air-line.js`, 2026-12-08, droplet). Rebuilt from 18
Commons photos (4 HAER). Both river bridges are drawn as the same type, Strauss heel-trunnion bascules: the St. Charles Air
Line Bridge (south, two tracks, a 7-panel Warren leaf with its top chord falling 12 m to 8 m) lowered, and the B&OCT
Railroad Bridge (north, a 6-panel parallel-chord leaf) raised. HAER's "lift bridge" caption is wrong. Each has a braced
steel tower, a counterweight truss on links and two pale pocked concrete slabs; brick operator's house and machinery house
on the Air Line. Viaducts: Air Line deck girders on haunched portal bents, B&OCT on wall piers with no rails and a weedy deck.
Alignments, LiDAR heights, centre, exports and `southUp`/`northUp` are as in v1. Rock Island: a 66 m through-girder span with
one bent carries the Air Line over it and Clark St (in reality a flat crossing on one fill). 149,762 triangles, 22
materials (v1: 97,430 and 9). Stills v2-1 to v2-8 (v2-6 to v2-8 beside Commons photos); GLB st-charles-air-line-v2.glb.

**v3** (2026-12-08, droplet): both bascules rebuilt from one design to the 2014 photo (Steven: "notice the shapes of the
latticework"; "identical"). Heavy built-up members with gusset plates, laced secondary members (instanced lacing bars), a
counterweight frame of two big triangles over two faceted grey/tan blocks, the link in a true parallelogram with the leaf,
near-black paint. Viaducts, alignments, exports and `southUp`/`northUp` unchanged; B&OCT leaf stays 53 m (OSM). Size was
about right per the 2022 DSM; v2's photo-match camera was wrong. 163,330 triangles, 21 materials. Stills v3-1 to v3-8;
GLB st-charles-air-line-v3.glb.
- v3b (same day, on the Mac; Steven: "the sculta counterweights look nice, let's incorporate them into the v3"): `scultaSlab()` replaces `slab()` for the blocks: the Sculta trial's 9 x 15 m profile scaled to each block, 0.12 m chamfers round both faces, and 55 square pockets 0.42 m across and 0.25 m deep, really recessed, as in the Sculta script (Desktop, model-previews-2026-11-26/st-charles-air-line/sculta-trial/). Still hung and swung as v3. Stills v3b-*; GLB st-charles-air-line-v3b.glb.

# St. Charles Air Line and B&OCT at 16th St: sources

| File | URL | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| commons-air-line-2014.jpg | https://commons.wikimedia.org/wiki/File:2014-05-25_4500x3000_chicago_st_charles_air_line_bridge.jpg | Wikimedia Commons contributor (see file page) | CC BY-SA (see file page) | 2014-05-25 | The Air Line bascule lowered, from the south-east: through-truss leaf, A-frame tower, counterweight arm and concrete block on the west bank | Leaf truss form (top chord falling to a sloped end), tower and counterweight layout, colours |
| commons-air-line-2022.jpg | https://commons.wikimedia.org/wiki/File:St._Charles_Air_Line_Bridge_May-2022.jpg | Wikimedia Commons contributor (see file page) | CC BY-SA (see file page) | 2022-05 | Both leaves raised, seen east from the yards, with both viaducts | Raised angle (near vertical), viaducts: deck plate girders, pipe railings, concrete portal bents; Air Line higher and south |
| osm-ways.json (from osm-extract.py) | openstreetmap.org (copies saved by the roosevelt-yards, rock-island-line, rock-island-connection and roosevelt-road-bridge runs) | OpenStreetMap contributors | ODbL | Dec 2026 | Air Line ways, the two bascules (705676123 south, 1025324121 north) and bridgehouses, Freeport Sub, Rock Island | Alignments west of -87.629, which bascule is which |
| lidar-grid.csv, lidar-east.csv/png, lidar-west.csv/png, lidar-airline.csv, lidar-boct.csv | data.isgs.illinois.edu ImageServer IL_Cook_DTM_2022 and IL_Cook_DSM_2022 | Illinois State Geological Survey / Cook County | public | spring 2022 | Bare earth and surface on grids and along both lines | Every height; the Air Line east of -87.629 and the whole B&OCT viaduct (not in OSM); both leaves raised in 2022 |
| en.wikipedia.org/wiki/St._Charles_Air_Line_Bridge (text only) | | Wikipedia | CC BY-SA | read 2026-12-08 | Strauss trunnion bascule, 1919, shortened to 220 ft in 1930, two tracks, CN | Span check, two tracks |

## v2 (2026-12-08): the 18 Commons photos in `commons/` (metadata in `commons/commons.json`; contact sheets v2-sheetA/B/C.jpg)

All from commons.wikimedia.org (`File:` pages listed in commons.json). HAER = Historic American Engineering Record, IL-157 / IL-67 (public domain).

| File (commons/) | Author | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|
| commons-20030314-28-st--charles-air-line---5623452892.jpg | David Wilson | CC BY 2.0 | 2003-03-14 | A hopper train on the Air Line's fill, looking west, low buildings beside | Fill with open slopes and ballast, two tracks on grey ballast (no change to geometry) |
| commons-2014-05-25-4500x3000-chicago-st-charles-air-line-bridge.jpg | J. Crocker | Attribution | 2014-05-25 | Air Line leaf lowered from the river to the south, B&OCT raised behind | Leaf: 7 panels, Warren with verticals, top chord falling toward the toe (v2 now 12 m to 8 m), sloped end post; counterweight high at the truss's west end; paint dark rust-brown; matched in still v2-6 |
| commons-amtrak-s-saluki-on-the-st--charles-air-line.jpg | vxla (Eric Pancer) | CC BY 2.0 | 2010-05-01 | Train on the Air Line east of the river near Clark St | Through plate girders at the short street spans, dark paint |
| commons-b-oct-and-st--charles-air-line-bridges-from-canal-street--march-2019.jpg | Charles Fulton | CC BY 2.0 | 2019-03-23 | Both viaducts east from Canal St over the yard, both leaves' towers ahead | Air Line: deep dark deck girders, concrete portal bents with haunched caps, pipe railing; B&OCT lower, to the north; matched in still v2-8 |
| commons-b-oct-and-st-charles-air-line-bridges-from-roosevelt-road--december-20.jpg | Pi.1415926535 | CC BY-SA 3.0 | 2018-12-20 | Both bascules from Roosevelt Rd, looking south up the river | B&OCT raised, Air Line lowered: both Strauss heel-trunnion bascules of the same make-up; B&OCT leaf parallel-chord with crossed diagonals |
| commons-looking-east-along-abandoned-baltimore-and-ohio-chicago-terminal-railr.jpg | HAER IL-157-6 | Public domain | after 1968 | The abandoned B&OCT deck looking east: no rails, grass, through plate girders, old signal masts, both towers ahead | B&OCT: no track, a weedy deck, 2.8 m through girders on its last 50 m (signal masts not modelled) |
| commons-oblique-view-of-concrete-counterweights--looking-ese----st--charles-ai.jpg | HAER IL-157-12 | Public domain | after 1968 | The Air Line's tower and its two counterweight slabs from the WNW, the B&OCT's tower beside | Two slabs hang outside the frame, one each side, from the counterweight truss; a lower corner cut off; rows of small recesses; the tower's braced sides |
| commons-portal-view--looking-east----st--charles-air-line-bridge--spanning-sou.jpg | HAER IL-157-11 | Public domain | after 1968 | Looking east along the two Air Line tracks into the tower, leaf lowered, slabs either side | The track passes between the slabs; X-braced portal; matched in still v2-7 (leaf lowered; the slabs sit a little higher in the model) |
| commons-saint-charles-air-line.jpg | Sknuteson | CC BY-SA 4.0 | 2014-10-16 | Air Line leaf lowered from the east bank, Willis Tower behind | Leaf profile and colour confirmed |
| commons-st--charles-air-line-and-b-oct-bridges---october-2021.jpg | AlphaBeta135 | CC BY 4.0 | 2021-10-11 | The Air Line viaduct over the yard and both towers, from the west | Deck-girder viaduct on round concrete columns/portal bents, rust-brown girders, pale deck edge |
| commons-st--charles-air-line-bridge---union-station.jpg | Sea Cow | CC BY-SA 4.0 | 2022-06-17 | Aerial from the south-east, both leaves raised | Raised counterweights swing down low and tilt beside the heel pier (kept as drawn); pier and bank layout |
| commons-st--charles-air-line-bridge-2022.jpg | Sea Cow | CC BY-SA 4.0 | 2022-06-17 | Aerial from the north-east, both raised | Same; grassed fill west of the heel |
| commons-st--charles-air-line-bridge-may-2022.jpg | Johnson.Xia | CC BY-SA 4.0 | 2022-05-16 | Both viaducts from the yard, looking east; both raised | Bent shape and spacing; B&OCT on wall piers, Air Line on portal bents |
| commons-st--charles-air-line-bridge-and-ex-b-o-bridge-with-chicago-skyline.jpg | Eric Pancer | CC BY 2.0 | 2010-06-19 | Both from the river to the south, Air Line lowered, B&OCT raised | Leaf's falling top chord and the B&OCT's parallel-chord leaf |
| commons-st--charles-air-line-bridge-close-up--2012.jpg | Jaysin Trevino | CC BY 2.0 | 2012-09-08 | Close-up of the Air Line tower, slabs and lowered leaf from the river | Slab recesses, colours (dark rust steel, pale concrete); the top chord's fall toward the toe |
| commons-st--charles-air-line-bridge.jpg | Heroeswithmetaphors | CC0 | 2026-11-20 | Both towers in silhouette at sunset | Nothing new (silhouette only) |
| commons-the-illini-on-the-st--charles-air-line--march-2019.jpg | Charles Fulton | CC BY 2.0 | 2019-03-23 | A train on the Air Line's fill east of the river | Ballasted fill with open slopes (as drawn) |
| commons-view-of-the-b-and-o-railraod-s-lift-bridge--near--and-the-adjacent-st.jpg | HAER IL-67-2 | Public domain | after 1968 | B&OCT bascule raised (near), Air Line's (beyond), looking south-east | The B&OCT's is a Strauss heel-trunnion bascule too, not a vertical lift (the caption's "lift bridge"); counterweight shape and pockets |

v2 not used: Nearmap and the Cook County ArcGIS imagery (not needed: the photos and v1's LiDAR covered it), HAER drawings
and other Library of Congress pages (not fetched).

Not used: Overpass (the droplet refused `sudo overspan` in this session; I used the neighbours' saved OSM instead),
Nearmap and the Cook County ArcGIS imagery (not tried, for lack of tool calls), HAER drawings (not fetched).
Nothing outside MODELING.md's allowed list and this brief's additions was used.

v3 (2026-12-08) used: steven-photo-crop-2026-12-08.png and steven-model-crop-2026-12-08.png (Steven's crops of the 2014
photo and of v2: member sizes, laced members, the counterweight frame's triangles, the link, the blocks' shape and stains,
near-black paint), the 2014 photo (matched in v3-2, cropped like Steven's in v3-1), HAER IL-157-11 (the portal: blocks
outside the tower under the frame's trusses; matched in v3-3), HAER IL-157-12 (block facets, pockets), the Canal St 2019
photo (v3-4), and v2's saved 2022 DSM samples (lidar-west.csv, lidar-airline.csv, lidar-boct.csv, lidar-grid.csv) for the
heights. A fresh, finer DSM grid was not fetched (the network call was refused in this session). Nothing outside
MODELING.md's allowed list was used; no Google Maps sources.

Scripts here: v3-count.mjs (counts with instances), v3-stills.sh (how the v3 stills were composed), osm-extract.py, lidar-grid.py, lidar-strips.py, lidar-ridge.py, lidar-decks.py, lidar-png.py, export-glb.mjs/.html.

### Option `atGrade` (2026-12-24, default off; the film leaves it off)
- `buildStCharlesAirLine({ ..., atGrade: true })` replaces the long bridge over the Rock Island and Clark St with fill, a level crossing of the Rock Island and a 26 m girder span over Clark St alone. Use it with `rock-island-line` `raised: true` and `wells-wentworth-connector`, which draws the yard round it and the freight line beside it.
- The two tracks become one west of the crossing, as the 2025 aerial's single diamond shows, and it takes the north span; east of Clark St the freight line comes in as the south track.
- Top of rail 4.40 m at the Rock Island (was 4.15) and 4.70 over Clark St (was 4.45); LiDAR 4.3-4.4 and 4.6-4.7. Underside 4.00 m over y = 0. Assumed: girder depth, the 0.7 m from rail to underside, abutments.
- 168,744 triangles, 22 materials. Stills `stills/at-grade-*.png`; GLB `st-charles-air-line-at-grade.glb`.
