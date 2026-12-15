## North portal v2 (2026-12-08, droplet, run "portals")

Same sources and the same refinements as the south portal's v2 (what each photo gave: model-library/south-portal/refs/NOTES-entry-v2.md),
fitted to this site:
- Plain cast concrete, 12 m expansion joints, the parapet stepping to the shelf in three 8 m steps at the ramp's top,
  cable-trough lids and cables, overhead cantilevers / masts between cab-ride.js's frames (PORTAL2 + 27, every 30 m),
  base plates under the frames' posts.
- Egress headhouses off (`{ egress: true }` restores them). The pump house lost its roof units; the signal bungalow and
  the fenced compound stay (Beacon Hill's portal has equipment buildings and cabinets beside it).
- New `{ boundary: true }` (default): a 1.8 m black steel picket fence on brick piers every 7.5 m, 13.2 m east of the line,
  with a hedge on the resort's side, from 22 m behind the face to the ramp's top (VTA Diridon's street-edge fence).
- New export `northPortalTrench(origin)`: the film's ground hole (TRENCH2) as a ring, for model-library/north-portal/refs/context.js.

Clearances (model-library/north-portal/refs/clearance.mjs, measured on the modules as built, 2 m x 0.5 m grid, 9 m either side):
- Ohio feeder: over the cover behind the face its girders' soffit is 5.14-6.06 m above grade (5.27 m at d 15018.5);
  over the open trench, d 15022.5-15040.5, 5.09 m falling to 4.68 m at d 15038.5 (the girder 9 m west of the line). The
  rail there is 8.4-7.9 m under grade, so the wire (5.3-5.4 m over the rail) is 7+ m under the girders. The highest
  thing of the portal's within 20 m of the face is the pump house's roof at 3.76 m (1.4 m under the girders); the
  headwall's floodlights 3.2 m. No feeder bent or abutment stands within 9 m of the line along the ramp.
- Bally's: nothing at all within 30 m west of the line. East: the nearest ground is the Jefferson St sidewalk 14 m off
  (at d 15170.5; 14.5-28 m along the ramp); the nearest thing standing over 0.3 m is a tree at 27 m, and the podium 23 m
  off at d 15222 (past the ramp's top). The ramp's walls reach 6.7 m and its fences 8.5 m, so no clash with the lawn,
  drives or podium; the boundary fence and hedge fill 13.2-13.95 m.

Counts: 17,774 triangles, 25 materials (v1 12,574 / 21); GLB with the apron 18,198 / 27:
model-library/north-portal/stills/north-portal-v2.glb (+ .json, + v2-glb-preview.png).
Stills: model-library/north-portal/stills/v2-1-aerial ... v2-8-ramp-cab (v2-7 close headwall, v2-8 along the ramp at cab height), and
the context views v2-9-context-aerial-se, v2-10-context-feeder-deck, v2-11-context-resort-grounds
(context.js with `{ ground: true }`, harness ground at -12 m; that ground covers the feeder's own cut 40 m west).

Still assumed: all of the portal's dimensions; the boundary fence's line and type (no drawing of the resort's edge
here); the feeder's girder depth and bents are its own module's assumptions.
