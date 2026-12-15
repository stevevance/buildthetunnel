## South portal v2 (2026-12-08, droplet, run "portals")

Refined from 19 photos of real portals (refs/portals/commons/, licences in commons.json; contact sheets
model-library/south-portal/refs/v2-photos-{a,b,c}.jpg). The north portal got the same treatment (model-library/north-portal/refs/NOTES-entry-v2.md).

What each photo gave:
- SF Central Subway, 4th St (June 2017 north side, June 2021 x2, Nov 2022 x2, the "4th Street portal" under the Bay
  Bridge approach): plain cast concrete U walls with vertical joints, a low parapet carrying a welded-mesh / chain-link
  fence, the parapet stepping down where the U meets the street, slab track with no ballast, the wire on cantilevers off
  the wall face in the deep part and on poles beside the walls at the shallow end, a plain headwall over the opening.
- Seattle Beacon Hill west: the headwall's coping level with the walls, a railing on top, equipment cabinets beside the
  portal (supports keeping a pump house / equipment building).
- DSTT south portal (Seattle Blvd): overhead gantries spanning the open cut (cab-ride.js's frames already do this).
- Westlake (DSTT): circular openings with a reveal band round each: the v2 reveal ring with a chamfered lip.
- Maple Leaf (three, construction): chain-link and jersey barriers only; confirms the fence type, nothing else used.
- VTA Diridon, San Jose: the signal heads on a mast at the mouth, a raised walkway along the wall, a brick-pier picket
  fence at the street edge (used on the north portal's resort side).
- LA Regional Connector, 1st St (construction): road decking and K-rail only; nothing used.
- Tel Aviv Red Line Kiryat Arie: twin bores with reveal rings, conductor rail at the face; Green Line Nordau (two, inside
  the bore): cables on brackets along the wall, walkway with handrail, slab track: the v2 cables and cable-trough lids.
- Crossrail Royal Oak (construction): the U's parapet and coping profile, plain concrete.
- DLR Woolwich south portal: deep U with struts across at the top near the face (v1's struts kept), slab track, a walkway
  along the wall, vertical joints in the walls.

Dropped: v1's egress stair head houses (no photo shows any; `{ egress: true }` restores them). Flare now 0 by default.
Counts: 16,924 triangles, 23 materials (v1 11,340 / 22). GLB: model-library/south-portal/stills/south-portal-v2.glb (+ .json).
Stills: model-library/south-portal/stills/v2-1-aerial ... v2-8-ramp-cab (v2-7 close headwall, v2-8 along the ramp at cab height;
v2-4, -6, -7, -8 with `{ standins: true }` and the harness's ground at -12 m).

The film's hole (cab-ride.js trenchOutline(TRENCH1), exactly 5.65 m each side): v2's walls stay inside it. With
`{ flare: 2 }` the hole's half-width must follow the walls' inner face: 5.65 at d 10266, 5.76 at 10268, 6.10 at 10270,
6.49 at 10272, 6.81 at 10274, 7.20 at 10276, 7.54 at 10278, 7.65 at 10280.

Still assumed: every dimension of the walls, parapet, coping, fence, walkway, headwall and reveal (typical, not measured);
the name panel's wording; the pump house; where the cantilevers and masts stand (mid-way between cab-ride.js's frames).
cab-ride.js already lays slab track on plinths between the ramps' tops (no ballast in the U), so nothing to change there.
