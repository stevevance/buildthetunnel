### Michigan Avenue streetwall, run 1 of 3: Randolph to Monroe, west side (2026-12-13, models droplet; Dev Map, standalone)
- `assets/michigan-avenue.js`: 12 buildings, from the Cultural Center (domes as glass skylight hips) to the Monroe
  Building, on OSM footprints, every height from the 2022 LiDAR (3 m grid inside each footprint). 30,112 triangles,
  2,101 instances, 17 materials. Exports buildMichiganAvenue({ THREE, origin, segments }), MICHIGAN_AVENUE_CENTRE,
  MICHIGAN_AVENUE_BBOX, MICHIGAN_AVENUE_SEGMENTS, michiganAvenueSite, michiganAvenueBuildingFootprints.
- A data-driven kit for runs 2 and 3: append entries to BUILDINGS (ring, parts with tops, style). Party walls,
  cornice corners and stacked tiers are worked out from the parts, so neighbours share OSM edges without z-fighting.
- No Chrome on the droplet: the stills come from a Node software rasteriser (refs/michigan-avenue/render.mjs) and the
  GLB from GLTFExporter in Node. scene-lint couldn't run here; lint it on the Mac.
- Assumed: storeys, bays, materials (no photos for 6 N, 20 N, 30 N, Ascher); gable roofs of University Club and Monroe.

### Michigan Avenue streetwall, run 2 of 3: Monroe to Congress, west side, and the Art Institute (2026-12-13, droplet)
- Segment `monroe-congress`: 15 entries (112 S to the Auditorium and its Congress tower, the Straus Building, and the Art
  Institute's Allerton Building, Gunsaulus Hall over the tracks, east wings, Modern Wing with its flying carpet, and the
  Columbus Drive building). Heights from the 2022 LiDAR. The module is now 27 buildings, 99,438 triangles, 18 materials.
- Kit additions: `style.front: "west"` (the museum faces west), extras `pin` (the Straus beehive) and `carpet`.
  The site ring now steps across Michigan between Monroe and Jackson.
- OSM has no Straus Building (310 S Michigan): ring and parts assumed from the LiDAR. 104 S (Monroe Building) is run 1's.
- GLB: previews/michigan-avenue/michigan-avenue-run2.glb/.json. scene-lint timed out here (280 s): lint it on the Mac.

### Michigan Avenue streetwall, run 3 of 3: Congress to Roosevelt, west side (2026-12-13, droplet)
- Segment `congress-roosevelt`: 20 entries, Congress Plaza Hotel to the Columbian, incl. the Hilton (light-court comb
  from a 4 m LiDAR map), the Blackstone (copper mansard), and the Standard Oil Building (no OSM way; outline from LiDAR).
  Module: 47 buildings, 163,585 triangles, 12,215 instances, 19 materials. Site ring steps out ~8 m south of Congress.
- The LiDAR has no returns on the glass towers: Essex on the Park, 1000M, the Columbian (OSM height tags), 1130 S (CTBUH).
- scene-lint ran here (384 s): 54 issues, mostly FLICKER between neighbours' boxes at y 5-8 m in all three runs. Cause:
  OSM rings overlap their neighbours by 1-1.5 m, so facades run into each other. Kit fix to make: trim each facade run
  where the wall line lies inside another building's ring (exact end, not per metre). Not fixed or re-linted (time).
- GLB: previews/michigan-avenue/michigan-avenue-run3.glb/.json; stills run3-01..05.

### Michigan Avenue flicker pass 2 (2026-12-13, droplet)
- Kit rules in buildPart: one owner per wall stretch (where a wall lies inside a taller part's ring, or an as-tall
  earlier one, it's cut exactly at that ring and its ends count as party ends); corner blocks reach 0.5 m into the
  building (their inner faces met band/spandrel back planes within 5 mm); no bands on runs whose end piers meet;
  mullions start 15 cm above the ground storey. 153,305 triangles, 19 materials. GLB michigan-avenue-flicker-pass2.
- refs/michigan-avenue/pair-detail.mjs prints the boxes behind each pair from flicker-diag.mjs.
