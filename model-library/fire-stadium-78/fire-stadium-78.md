# fire-stadium-78: sources

The Chicago Fire FC stadium (McDonald's Park) at The 78, 1331 S. Wells St. Module: `model-library/fire-stadium-78/fire-stadium-78.js`.
Counts: construction state (default, December 7, 2026) 101,646 triangles, 133 instances, 33 materials; designed state 10,318 triangles, 16
materials. Build time about 50 ms and 15 ms.

Everything in `private/` is gitignored (news photos, renderings, the PD PDF).

| File | URL | Author / publisher | License | Date | Shows | Taken for the model |
|---|---|---|---|---|---|---|
| private/data/osm.json | Overpass via `cli/overpass.php` | OpenStreetMap contributors | ODbL | fetched 2026-12-03 | Way 1392247399 "Chicago Fire Stadium" (landuse=construction), Wells St (1483965131), Clark, 13th, LaSalle; no buildings on the site | The fence line / site ring, Wells' line and its 1.12 degree skew, the west face's position |
| private/pd/final-plans.pdf | https://occprodstoragev1.blob.core.usgovcloudapi.net/matterattachmentspublic/95fbe652-558a-4ec0-a4ae-132e27ad710f.pdf | City Clerk eLMS, SO2025-0018863 Final Statements and Plans (Roosevelt/Clark Partners LLC; Plan Commission 2025-09-18) | Public City document | 2025 | Exhibits 10-1 site plan, 10-2 ground level plan north, 12-2 elevations, 12-3 axonometrics, 12-4 materials | Footprint and position (169.6 x 183 m; see Notes), grade 12'-0" CCD, parapet 87'-6", canopy top 113'-6", truss + PVC canopy, square canopy ring, pitch north-south, brick frames with curtain wall / masonry infill |
| private/render-1.img .. render-6.img | chicago.urbanize.city 2026-05 article images ("McDonald's Park - 1..8 - Chicago Fire FC and Gensler") | Chicago Fire FC / Gensler | News rendering (private) | 2026-05 | West facade over the riverfront lawn, aerial from the west, interior views, north gate | Facade look (glazed and brick bays, red display panels), north gate, roof underside, seat colour; stills 06-08 |
| private/render-7.img | chicago.urbanize.city 2025-06 ("Chicago Fire at The 78 Chicago - 4 - Related Midwest & Gensler") | Related Midwest / Gensler | News rendering (private) | 2025-06 | "Opening Day 2028" site aerial | Stadium position next to Wells and the river; what Phase 1 includes |
| private/schell-oct-01..08.jpg | https://chicagoyimby.com/2026/10/the-west-tower-crane-is-already-gone-from-mcdonalds-park.html | Daniel Schell / Chicago YIMBY | Daniel Schell's photos (allowed) | 2026-10-09 | Two-level concrete frame, deck with yellow rails, shoring towers, boom pumps, east tower crane, west crawler crane, red fence | The construction state, October to November 2026 (refs/DETAILS-2026-12-23.md) |
| private/video-2026-12-07/ | https://www.youtube.com/watch?v=8AmHh4o79ik | Omni (@omni-time), "Chicago Fire FC Stadium (2026) \| The 78 \| Construction Progress" | All rights reserved; private copy, for facts only | 2026-12-07 | Drone circuit of the site, 4:06 | The construction state as it stands: steel, decking, southeast corner, cranes, rows, block walls, climbers, yards (refs/DETAILS-2026-12-07-state.md). No texture, frame, name or logo is used |

Facts without images: Chicago YIMBY's McDonald's Park category (Aug-Oct 2026: bowl forming on the west, south end and
northwest corner; east crane up in September; west crane down by October 9); the club's update via footballgroundguide.com
(updated 2026-11-05: foundations done, nearly the whole lower bowl poured, structural steel "expected to begin soon");
Urbanize Chicago 2026-06-08 (superstructure permit; Pepper, GMA and All Construction).

Not used: Google in any form, Nearmap, Mapillary. The site pack's 2022 LiDAR and 2025 aerial predate the stadium and were used only for its surroundings (ground taken as
flat at the PD's 12'-0" CCD).

## Notes (2026-12-23 update)

- **Position and size corrected, both states.** PD Exhibit 10-2 was registered on the long buildings east of Clark Street (OSM
  outlines in private/pack/buildings.json); its scale bar agrees (0.297 m per plan pixel). The stadium is 169.6 x 183 m, its middle 4.3 m west and
  32.5 m north of `FIRE_STADIUM_78_CENTRE`. It had been 175 x 200 m on that point. The exported centre didn't change; the bbox did.
  The PD's east elevation scales to about 191 m, so the length is good to about 8 m. The fence's west side moved out 2-4 m to clear the wall.
- **Designed state:** the bowl's field is 114 m long instead of 120, the upper bowl has 14 rows instead of 16, so both fit the shorter
  walls; one row of plaza trees moved to the south yard; two flickering surfaces fixed. Its look is otherwise as before.
- **State shown:** October to November 2026. The club's November update (mlssoccer.com) says nearly the whole lower bowl is poured,
  foundations are in and structural steel starts soon. Chicago YIMBY (September 23 and October 9) has the east side being
  built toward the south end and names the tower crane a Liebherr 316 EC-H 12. No published text found for December.
- **Assumed:** the pour pattern; how far the southeast corner had got; the deck at 9.6 m (photos scale to 8-10 m); the jib's direction;
  stock, crews, vehicles, mounds, tracks and puddles; the whole south yard (offices, parking, laydown, toilets, skips); navy
  screens on the south fence. The 4.5 m steps in the north corners (PD 10-2) are left out.
- Fence screens, cranes and trucks carry no names or signs; the real ones do.

## Version 2 approved (Steven, 2026-12-23)

"The Fire Stadium looks great." Steven asked for newer drone video of the site to show later progress. Ready for the models gallery update.

## The site on December 7, 2026 (for the next version)

Watched on YouTube on 2026-12-23, facts only: "Chicago Fire FC Stadium (2026) | The 78 | Construction Progress" by Omni (@omni-time),
https://www.youtube.com/watch?v=8AmHh4o79ik, filmed December 7, 2026, 4:06, all rights reserved. A reference
copy is in `private/video-2026-12-07/` (0m50 below means the video's time). Nothing from it is used as a texture or published. It replaces
Devodare_Chicago's December 1 video (https://www.youtube.com/watch?v=_lbkK5IEt50) as the newest found.

**Credit both creators wherever the model is shown** (Steven, 2026-12-23): Omni (@omni-time) and Devodare_Chicago, on YouTube. In the film's
end credits, and in the gallery's sources line.

- **Structural steel** stands on the concourse deck along the whole west side, wrapping a bay or two round both corners: brown columns about
  two storeys tall, one level of beams, blue-gray metal decking on the southern half of that level, sloping raker beams at the
  north-west corner (2m29, 2m54, 3m18, 3m43). None on the north, east or south sides.
- **The south-east corner is decked** and stepped in plan, still on dense shoring with yellow formwork beams under its edge (0m26, 0m50).
- **Cranes:** two red lattice crawler cranes with long, near-vertical booms on the field, one toward the south-west and one toward the
  north-east, and a yellow mobile crane with a telescopic boom outside the south side (0m50, 1m40, 3m43). No tower crane, and no
  yellow crawler crane, in any view seen.
- **Seating:** west and north lower bowls have their precast rows; the east side has bare sloping raker beams, with rows only at its north end
  (0m26, 2m04, 3m18). The south side has none yet.
- **Walls:** gray masonry between the columns at the north-east corner, on both faces, with mast-climbing work platforms along the north and
  east (1m40, 2m04, 2m29). No blue wraps.
- **Ground:** wet gray mud with puddles; a white fence on the north, red printed screens on Wells St, navy on the east; stacked pipe, precast
  and steel at the south; bare trees on Wells St.

## Notes (version 3, the December 7 state, built 2026-12-23)

- **The default state now shows December 7, 2026.** Position, size, field, deck height, bowl, yards, exports, options and site outline are as in
  version 2; the designed state wasn't touched.
- **Read from the video:** the 2:28, 3:19 and 3:43 views on YouTube, then the contact sheet and the frames at 26, 50, 100, 124 and 161 s of the private copy.
- **Corrections to the list above:** the south side has no raker beams either, only the deck. The rough-terrain crane stands about 6 m east of the
  middle of the south face. The north line's screens are red outside and white inside. The southeast corner is notched by one bay, and one bay
  of the south face stands out about 4.5 m.
- **North corners stepped (version 3b, same day):** read from the frames at 87, 100, 112, 149, 161 and 174 s in half column bays. Northwest: the
  north edge's west end is set back half a bay from j 2 to j 1, and the west edge starts one bay in down to i 2.5. Northeast: the east face is set
  back half a bay down to i 1.5. Columns, rails, steel, block walls and climbers follow. The designed state keeps square corners.
- **Assumed:** boom lengths (56 m and 39 m), the northwest raker beams' slope, the step depths to about a quarter of a bay, the columns respaced beside the steps, the notch's exact depth, the east
  climbers' reach, stock, crews, vehicles and most of the south yard (offices, parking and toilets are from version 2), navy screens on the south.
- **Not modeled:** the bare trees on Wells Street, the crawler cranes' jibs, the ramp through the north face.

## Approved (Steven, 2026-12-23)

Version 3, the December 7, 2026 state with the stepped north corners, was approved from its before-and-after pictures. Ready for the models gallery update.
