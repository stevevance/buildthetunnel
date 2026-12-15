### South portal and ramp (assets/south-portal.js), 2026-12-08, droplet

- Replaces the south half of cab-ride.js's "ramps' retaining walls and the two portals" block: the U-section walls with a
  formliner, parapets and anti-climb fence, walkways with handrails, drains, wingwalls flaring 2 m over the last 14 m, two
  struts at grade, a sump, pump house and egress stairs, signals, a collared headwall with a "CLINTON–ROOSEVELT
  CONNECTOR" panel (wording assumed), the daylight-transition lamps in the bore and the wire's transition at the face.
- The line is baked from refs/south-portal/portal-geometry.json every 4 m; bank is left out (a few cm off in curves).
- The design is assumed (no drawings). Grade from the 2022 LiDAR is 179.1 m NAVD88. No street crosses the ramp.
- 11,340 triangles, 22 materials. Stills: previews/south-portal/ (standalone, tools/model-views-linux.mjs on the droplet).
- With the flare on, cab-ride.js's ground hole (trenchOutline for TRENCH1) has to widen by the same amount near the
  portal, or the ground's lid covers the apron there.
