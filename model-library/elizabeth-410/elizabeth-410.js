// 410 N Elizabeth St (filed as 400 N Elizabeth), Fulton Market: the first of the two apartment towers of Residential-Business
// Planned Development 1528, the one on the corner of Kinzie St and Elizabeth St, drawn UNDER CONSTRUCTION, with its tower
// crane. Developers Tree Street Group (formerly Weldon Development Group) and Mark Goodman & Associates, with Magellan
// Development Group; architect Archeo Design Studio; general contractor Clark Construction, concrete Adjustable Forms. 33
// stories, 383 apartments (77 affordable), 150 parking spaces in a five-level podium, all-electric with geothermal wells; the
// PD amendment passed the Plan Commission on May 16, 2024 and the City Council on May 22, 2024; ground broken July 28, 2026.
// The second (west) tower, 341 apartments in Subarea B, is not drawn: its half of the site is the contractor's yard. For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like museum-park.js and willis-tower.js.
//
// What it draws (the state Steven asked for: "floors up to level 7, with windows on levels 1-4"). This is a FUTURE STAGE: on
// November 10, 2026 the core was at level 2 and the rest at level 1. Version 2, 2026-12-23 (refs/DETAILS-2026-12-23.md):
//   - Levels 1 to 4 finished outside, in the PD's design: the glass storefront of level 1 (charcoal panels and the garage and
//     loading doors on the north face); levels 2 to 4, the bottom of the parking podium, behind the screen of champagne fins
//     perforated in a tree-branch pattern, each fin modelled (south, the east face's southern 25 m, the west face's southern
//     9 m), or behind fritted glass between charcoal fins (the rest), in the projecting charcoal frame; the south corners are
//     open recesses with the frame's bands carried round them. Under level 5 some bays aren't closed in yet: weather wrap,
//     studs and brackets.
//   - Levels 5 to 7 bare: the slabs, the columns, guardrails with orange netting, edge forms on level 7, blue shoring under
//     it. The deck: a bay of fresh concrete, a bay of plywood forms under a rebar mat, column steel and forms. The core, open
//     on top: shaft walls, bars, ladders and platforms inside blue climbing forms (to 28.2 m).
//   - The tower crane, a red Potain MD 485 B: a 2.45 m mast with ladders inside and its climbing frame low on it, a 60 m jib
//     2.0 m deep, a 24.3 m counter-jib with four separate counterweights hung under it, and a concrete bucket on the hook.
//   - A two-car hoist on the west face. The yard: a haul road, containers, a trailer, a dumpster, rebar, form panels, shoring,
//     a mixer and a pump truck, inside Jersey barriers and plain black screened fence with a gate on Elizabeth St.
//   - The streets' edges: Elizabeth St's sidewalk with a covered walkway, the concrete strip on the south, its retaining wall
//     (the film's city layer draws only Elizabeth St's roadway here).
// 30,724 triangles, 33 materials, one mesh each; no signs, banners or names.
//
// Where the numbers come from:
//   - Plan, heights and design: the PD's exhibits (Archeo Design Studio, November 17, 2023, as published in the City
//     Council's Journal of May 22, 2024, pages 12179-12197, in the City's PD 1528 file, gisapps.chicago.gov), and the
//     Plan Commission deck's slides as Urbanize Chicago published them (May 2024). The elevations: ground floor 15'-7",
//     top of the parking podium 71'-1", the amenities deck 333'-3", the main roof 348'-5" (106.2 m; CTBUH lists 114 m /
//     374 ft, unexplained; the PD allows 380 ft). The subarea map: Subarea A (the east parcel) 166.00' along the south
//     (vacated Kinzie) line, 206.20' along Elizabeth, 98.55' then 70.25' along the Union Pacific line. The typical
//     parking plan and the level 8 plan (scaled from the subarea map): the plate 113 x 126 ft, its south corners notched
//     12 x 6.3 ft at the podium, 6.5 ft west of the Elizabeth St line and 21.7 ft south of the north line; the column grid
//     (perimeter columns about 10.9 ft in from the slab edge) and the core (29.6 x 45.5 ft). Each face's facade zones, the
//     bays and the screen's mid-height line: the four elevations of the east building (exhibits 07, 09, 11, 13), the base
//     detail (exhibit 17) and the rendering of the base at Kinzie and Elizabeth (Urbanize's slide 4).
//   - Floors: the ground floor 4.75 m; levels 2 to 6 parking, 3.383 m each (the podium's 55'-6" over five levels; 150
//     spaces at about 30 a level); level 7 at 71'-1"; levels 7 to 32 residential at 10'-1" (3.073 m), level 33 the
//     amenity floor at 333'-3". The foundation permit covers the superstructure "through level 7" (Urbanize, June 25,
//     2026).
//   - Site: OpenStreetMap way 1308334948 (landuse=construction, "400 N Elizabeth"), November 2026, through the Chicago
//     Cityscape CLI; the PD's north-east corner put on its north-east corner and the plate squared to Elizabeth St's
//     centre line (way 24082322; the grid turns 1.0 degree), which puts the PD's south line 2.5 m south of Kinzie St's
//     centre line, as its "south line of vacated West Kinzie Street" should be. No building of city-wide.js or
//     city-corridor.js stands on the site (the nearest are across Elizabeth St and north of the tracks).
//   - Crane: the City's permits (Potain MD485B, freestanding; a Tornborgs FC8000 hoist with two cars) and the MD 485 B M20
//     data sheet (mast, jib options and depth, counter-jib radius, apex 9.6 m over the jib, slewing ring 4.1 m under it,
//     ballast slabs 0.51 m thick). Its place: Chicago YIMBY's construction photographs by Daniel Schell (July 30, October 21
//     and November 10, 2026), private reference, against the south slab edge toward Elizabeth St; also from them, the core's
//     blue forms with timber walers and orange steel, the plywood hoardings, the edge forms, the shoring, the fence, the gate
//     near the Kinzie corner and the trailer.
//   - The strip and wall on the south: the 2025 Cook County aerial (about 8 m wide); the ground behind the wall 3.2 m higher
//     than the strip, and the site at 181.3 m NAVD88 (one section through the 2022 Cook County LiDAR).
//   Assumed: the crane's height (jib at 63.1 m by default, Steven, 2026-11-28: "make the tower crane half as tall"; 60 m in the
//   film; pass jibHeight), the 60 m jib, the longer counter-jib and four slabs, the slabs' width and depth; the mast's exact
//   place (9.5 m in from the east face), its slew (pass jibBearing), footing and climbing frame's height; the hoist's place and
//   its cars' size; the slab thickness (0.23 m), the column size (0.6 x 0.9 m), the core's lead and its inner walls; which bays
//   are open under level 5; the fins' pitch (0.28 m), the pattern of the perforations and the frit; everything on the deck and
//   in the yard; the netting's color; the gate's size; the covered walkway.
//   Reference images: model-library/elizabeth-410/elizabeth-410.md
//
//   import * as THREE from "three";
//   import { buildElizabeth410, elizabeth410Site } from "./elizabeth-410.js";
//   scene.add(buildElizabeth410({ THREE }));          // or { THREE, jibHeight: 60, jibBearing: 200 }
//
// Coordinates are local metres, x east, z south, y up (0 at grade), from `origin` ([lon, lat]; by default the film's,
// Roosevelt Rd at the lakefront). Pass { origin: ELIZABETH_410_CENTRE } to have the tower round (0, 0, 0). It needs a
// browser (or another DOM with <canvas>): the facades are painted on canvas textures.
export const ELIZABETH_410_CENTRE = [-87.659319, 41.88923];        // the centre of the tower's plate
const FILM_ORIGIN = [-87.620063, 41.863968];
const TURN = 0.0173;                                                // the plate's turn from true north (rad), clockwise from above
// OpenStreetMap way 1308334948, landuse=construction "400 N Elizabeth" (the closing node left off)
const SITE = [[-87.6601859, 41.8892924], [-87.6603965, 41.8889857], [-87.6603533, 41.888964], [-87.6590752, 41.8889794],
  [-87.6590923, 41.8894649], [-87.6591062, 41.8894646], [-87.6594308, 41.8894576], [-87.659446, 41.8894573]];

// Floor levels (top of slab, m above grade), by level number: the ground floor 15'-7", five parking levels to 71'-1",
// then 10'-1" a floor
const LV = [0, 0, 4.75, 8.133, 11.516, 14.899, 18.282, 21.666, 24.739];
const SLAB = 0.23;
// The tower's frame: u east, v south, metres from the plate's centre (turned TURN with the street grid)
const W2 = 17.25, D2 = 19.185;                                      // half the plate: 113.2 x 125.9 ft
const NOTCH_U = 13.59, NOTCH_V = 17.265;                            // the podium's south corners, notched 12 x 6.3 ft
const PODIUM = [[-W2, -D2], [W2, -D2], [W2, NOTCH_V], [NOTCH_U, NOTCH_V], [NOTCH_U, D2], [-NOTCH_U, D2], [-NOTCH_U, NOTCH_V], [-W2, NOTCH_V]];
const PLATE = [[-W2, -D2], [W2, -D2], [W2, D2], [-W2, D2]];
// the columns (the parking plan's grid; the middle rows have only their perimeter columns)
const CU = [-13.93, -5.15, 4.63, 13.81], CV = [-15.86, -10.59, -1.87, 6.91, 15.62];
const COLUMNS = [];
for (const v of CV) for (const u of CU) if (v === CV[0] || v === CV[4] || u === CU[0] || u === CU[3]) COLUMNS.push([u, v]);
const CORE = [-4.51, 4.51, -6.96, 6.91];                            // u0, u1, v0, v1
// The crane: the mast's centre (frame), and its defaults
const MAST = [W2 - 9.5, D2 + 2.2], MAST_W = 2.45;                    // (2.45 m square: the MD 485 B M20 data sheet)
const FINAL_ROOF = 106.2;                                           // 348'-5"
const JIB_LEN = 60, JIB_H = 2.0, CJ_R = 24.3, HEAD = 9.6, SLEW = 4.1;   // the data sheet: jib 197 ft and 6.5 ft deep, counter-jib radius 79.6 ft, apex and slewing ring above and below the jib

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The site (OpenStreetMap's construction area) as a closed ring of local metres [x, z, x, z, ...], for clearing the city
export function elizabeth410Site(origin = FILM_ORIGIN) {
  const L = local(origin), r = SITE.flatMap(([lon, lat]) => L(lon, lat));
  return [[...r, r[0], r[1]]];
}

export function buildElizabeth410({ THREE, origin = FILM_ORIGIN, jibHeight = (FINAL_ROOF + 20) / 2, jibBearing = 290 }) {
  const L = local(origin), [cx, cz] = L(...ELIZABETH_410_CENTRE), g = new THREE.Group();
  g.position.set(cx, 0, cz);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)

  // ---- geometry, gathered per material and merged: points are [u, y, v] in the current frame (the tower's, turned
  //      TURN, or the site's, unturned); each face is turned so its normal points along `hint` ----
  let rot = TURN;
  const T = ([u, y, v]) => { const c = Math.cos(rot), s = Math.sin(rot); return [u * c + v * s, y, -u * s + v * c]; };
  const BUF = {};
  const tri = (k, a, b, c, ta, tb, tc, hint) => {
    const A = T(a); let B = T(b), C = T(c);
    const e1 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], e2 = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const H = T(hint);
    if (n[0] * H[0] + n[1] * H[1] + n[2] * H[2] < 0) { [B, C] = [C, B]; [tb, tc] = [tc, tb]; n = n.map((x) => -x); }
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    const o = BUF[k] || (BUF[k] = { p: [], n: [], t: [] });
    for (const [P, t] of [[A, ta], [B, tb], [C, tc]]) { o.p.push(...P); o.n.push(...n); o.t.push(...t); }
  };
  const quad = (k, a, b, c, d, ta, tb, tc, td, hint) => { tri(k, a, b, c, ta, tb, tc, hint); tri(k, a, c, d, ta, tc, td, hint); };
  // a wall over edge p -> q ([u, v]) facing n, from y0 to y1; u runs s0 -> s1 along it, v = (y - vy) / tileH
  const wall = (k, p, q, n, y0, y1, s0, s1, vy, tileH) => quad(k, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]],
    [s0, (y0 - vy) / tileH], [s1, (y0 - vy) / tileH], [s1, (y1 - vy) / tileH], [s0, (y1 - vy) / tileH], [n[0], 0, n[1]]);
  // a box: centre (cu, cv), from y0 to y1, `lf` long along unit vector f = [fu, fv] and `lr` across it; uv in metres / tile
  const obox = (k, cu, cv, y0, y1, lf, lr, f = [1, 0], tile = 1, bottom = false) => {
    const r = [-f[1], f[0]], P = (a, b) => [cu + f[0] * a * lf / 2 + r[0] * b * lr / 2, cv + f[1] * a * lf / 2 + r[1] * b * lr / 2];
    const c = [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)], h = (y1 - y0) / tile;
    const side = (i, j, len, n) => quad(k, [c[i][0], y0, c[i][1]], [c[j][0], y0, c[j][1]], [c[j][0], y1, c[j][1]], [c[i][0], y1, c[i][1]],
      [0, 0], [len / tile, 0], [len / tile, h], [0, h], n);
    side(0, 1, lf, [-r[0], 0, -r[1]]); side(1, 2, lr, [f[0], 0, f[1]]); side(2, 3, lf, [r[0], 0, r[1]]); side(3, 0, lr, [-f[0], 0, -f[1]]);
    const cap = (y, up) => quad(k, [c[0][0], y, c[0][1]], [c[1][0], y, c[1][1]], [c[2][0], y, c[2][1]], [c[3][0], y, c[3][1]],
      [0, 0], [lf / tile, 0], [lf / tile, lr / tile], [0, lr / tile], [0, up, 0]);
    cap(y1, 1); if (bottom) cap(y0, -1);
  };
  const abox = (k, u0, u1, y0, y1, v0, v1, tile, bottom) => obox(k, (u0 + u1) / 2, (v0 + v1) / 2, y0, y1, u1 - u0, v1 - v0, [1, 0], tile, bottom);
  // a beam between points a and b ([u, y, v]), w x h in section
  const beam = (k, a, b, w, h = w, caps = true) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = Math.hypot(...d), D = d.map((x) => x / len);
    const up = Math.abs(D[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let s = [D[1] * up[2] - D[2] * up[1], D[2] * up[0] - D[0] * up[2], D[0] * up[1] - D[1] * up[0]];
    const sl = Math.hypot(...s); s = s.map((x) => x / sl);
    const t = [s[1] * D[2] - s[2] * D[1], s[2] * D[0] - s[0] * D[2], s[0] * D[1] - s[1] * D[0]];
    const C = (p, i, j) => [p[0] + s[0] * i * w / 2 + t[0] * j * h / 2, p[1] + s[1] * i * w / 2 + t[1] * j * h / 2, p[2] + s[2] * i * w / 2 + t[2] * j * h / 2];
    const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]], sd = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    for (let i = 0; i < 4; i++) {
      const [i0, j0] = ring[i], [i1, j1] = ring[(i + 1) % 4], n = [s[0] * sd[i][0] + t[0] * sd[i][1], s[1] * sd[i][0] + t[1] * sd[i][1], s[2] * sd[i][0] + t[2] * sd[i][1]];
      quad(k, C(a, i0, j0), C(a, i1, j1), C(b, i1, j1), C(b, i0, j0), [0, 0], [1, 0], [1, len], [0, len], n);
    }
    if (caps) for (const [p, sg] of [[a, -1], [b, 1]]) quad(k, C(p, -1, -1), C(p, 1, -1), C(p, 1, 1), C(p, -1, 1), [0, 0], [1, 0], [1, 1], [0, 1], D.map((x) => x * sg));
  };
  const rod = (k, a, b, w) => (w < 0.07 ? cone(k, a, b, w * 0.6, w * 0.6, 3, false) : beam(k, a, b, w, w, false));   // (a thin bar, its ends left open; the thinnest have three sides)
  // a round bar, drum or cone from a to b ([u, y, v]), radius ra to rb, with `m` sides and its ends closed
  const cone = (k, a, b, ra, rb, m = 10, caps = true) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = Math.hypot(...d), D = d.map((x) => x / len);
    const up = Math.abs(D[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let s = [D[1] * up[2] - D[2] * up[1], D[2] * up[0] - D[0] * up[2], D[0] * up[1] - D[1] * up[0]];
    const sl = Math.hypot(...s); s = s.map((x) => x / sl);
    const t = [s[1] * D[2] - s[2] * D[1], s[2] * D[0] - s[0] * D[2], s[0] * D[1] - s[1] * D[0]];
    const dir = (i) => { const w = i / m * 2 * Math.PI; return [0, 1, 2].map((q) => s[q] * Math.cos(w) + t[q] * Math.sin(w)); };
    for (let i = 0; i < m; i++) {
      const e0 = dir(i), e1 = dir(i + 1), P = (p, e, r) => [p[0] + e[0] * r, p[1] + e[1] * r, p[2] + e[2] * r];
      quad(k, P(a, e0, ra), P(a, e1, ra), P(b, e1, rb), P(b, e0, rb), [0, 0], [1, 0], [1, 1], [0, 1], dir(i + 0.5));
      if (caps && ra > 0) tri(k, a, P(a, e0, ra), P(a, e1, ra), [0, 0], [0, 1], [1, 1], D.map((x) => -x));
      if (caps && rb > 0) tri(k, b, P(b, e0, rb), P(b, e1, rb), [0, 0], [0, 1], [1, 1], D);
    }
  };
  // a flat polygon ([u, v] points) at height y, facing up or down; uv in metres / tile
  const flat = (k, pts, y, up, tile = 1) => {
    const idx = THREE.ShapeUtils.triangulateShape(pts.map(([u, v]) => new THREE.Vector2(u, v)), []);
    for (const [a, b, c] of idx) tri(k, [pts[a][0], y, pts[a][1]], [pts[b][0], y, pts[b][1]], [pts[c][0], y, pts[c][1]],
      [pts[a][0] / tile, pts[a][1] / tile], [pts[b][0] / tile, pts[b][1] / tile], [pts[c][0] / tile, pts[c][1] / tile], [0, up, 0]);
  };
  // a ring's edges with their outward normals (any winding)
  const edges = (pts) => {
    let a = 0;
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
    return pts.map((p, i) => {
      const q = pts[(i + 1) % pts.length], du = q[0] - p[0], dv = q[1] - p[1], l = Math.hypot(du, dv), sg = a > 0 ? 1 : -1;
      return { p, q, len: l, f: [du / l, dv / l], n: [sg * dv / l, -sg * du / l] };
    });
  };
  // the ring moved `d` inward (right-angled corners)
  const inset = (pts, d) => {
    const E = edges(pts);
    return pts.map((p, i) => { const a = E[(i + E.length - 1) % E.length].n, b = E[i].n; return [p[0] - d * (a[0] + b[0]), p[1] - d * (a[1] + b[1])]; });
  };
  const slab = (k, pts, top, th = SLAB) => {
    flat(k, pts, top, 1, 4); flat(k, pts, top - th, -1, 4);
    for (const e of edges(pts)) wall(k, e.p, e.q, e.n, top - th, top, 0, e.len / 4, 0, 4);
  };
  // points every `step` m or less along an edge: fn(point, distance along, index)
  const along = (e, step, fn, ends = true) => {
    const m = Math.max(1, Math.ceil(e.len / step - 1e-6));
    for (let i = ends ? 0 : 0.5; i <= (ends ? m : m - 0.5) + 1e-6; i++) { const s = e.len * i / m; fn([e.p[0] + e.f[0] * s, e.p[1] + e.f[1] * s], s, i); }
  };
  // zigzag bracing in the plane between two chords: a0 -> a1 and b0 -> b1, in `m` panels
  const lace = (k, a0, a1, b0, b1, m, w, rungs = false) => {
    const at = (p, q, t) => [0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * t);
    for (let i = 0; i < m; i++) {
      const lo = i % 2 ? [b0, b1] : [a0, a1], hi = i % 2 ? [a0, a1] : [b0, b1];
      rod(k, at(...lo, i / m), at(...hi, (i + 1) / m), w);
      if (rungs) rod(k, at(a0, a1, (i + 1) / m), at(b0, b1, (i + 1) / m), w * 0.8);
    }
  };
  const ladder = (k, a, b, side, gap = 0.4) => {                       // from a to b, its rails `gap` apart along `side`
    const P = (p, sg) => [p[0] + side[0] * sg * gap / 2, p[1], p[2] + side[1] * sg * gap / 2], m = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 0.6);
    for (const sg of [-1, 1]) rod(k, P(a, sg), P(b, sg), 0.06);
    for (let i = 1; i < m; i++) { const c = [0, 1, 2].map((q) => a[q] + (b[q] - a[q]) * i / m); rod(k, P(c, -1), P(c, 1), 0.045); }
  };

  // ---- the textures, each painted once on a canvas ----
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const CHAR = "#323538";                                             // the charcoal of the frame, fins and slab covers
  // level 1's glass: a tile 6 m wide, 4.55 m tall: four 1.5 m panes in charcoal mullions, a transom, the shop's lights
  const storeTex = canvas(256, 256, (c) => {
    for (let k = 0; k < 4; k++) {
      const x = k * 64, gr = c.createLinearGradient(0, 0, 0, 256);
      gr.addColorStop(0, "#8b9fae"); gr.addColorStop(0.3, "#3e4c57"); gr.addColorStop(1, "#28323a");
      c.fillStyle = gr; c.fillRect(x, 0, 64, 256);
      c.fillStyle = "rgba(222,178,118,0.28)"; c.fillRect(x + 6 + rnd() * 20, 120 + rnd() * 40, 20 + rnd() * 24, 60 + rnd() * 50);
      c.fillStyle = "rgba(240,220,180,0.35)"; c.fillRect(x + 10 + rnd() * 30, 86, 10, 4);
    }
    c.fillStyle = CHAR; for (let k = 0; k < 4; k++) c.fillRect(k * 64, 0, 4, 256);
    c.fillRect(0, 70, 256, 4); c.fillRect(0, 248, 256, 8);
  });
  // levels 2-4, the screen: champagne fins (one tile 17.92 m wide, 0.28 m a fin, the screen's tier 8.435 m tall), perforated so a pattern of
  // branches shows light through them (the pattern wraps round the tile's sides)
  const meshTex = canvas(512, 512, (c) => {
    const mc = document.createElement("canvas"); mc.width = mc.height = 512;
    const m = mc.getContext("2d"); m.strokeStyle = "#fff"; m.lineCap = "round";
    const branch = (x, y, a, len, w, depth) => {
      const x1 = x + Math.cos(a) * len, y1 = y - Math.sin(a) * len, bx = x + Math.cos(a) * len * 0.5 + (rnd() - 0.5) * len * 0.3;
      for (const o of [-512, 0, 512]) { m.lineWidth = w; m.beginPath(); m.moveTo(x + o, y); m.quadraticCurveTo(bx + o, (y + y1) / 2, x1 + o, y1); m.stroke(); }
      if (depth > 0) for (const da of [0.35 + rnd() * 0.35, -0.35 - rnd() * 0.35]) branch(x1, y1, a + da, len * (0.62 + rnd() * 0.18), w * 0.68, depth - 1);
    };
    for (const x0 of [40, 150, 290, 410]) branch(x0 + rnd() * 50, 530, Math.PI / 2 + (rnd() - 0.5) * 0.6, 130 + rnd() * 50, 20 + rnd() * 6, 5);
    const mask = m.getImageData(0, 0, 512, 512).data;
    c.fillStyle = "#4b3d2d"; c.fillRect(0, 0, 512, 512);
    for (let k = 0; k < 64; k++) {
      const t = rnd() * 14, gr = c.createLinearGradient(k * 8, 0, k * 8 + 6, 0);
      gr.addColorStop(0, `rgb(${207 - t},${174 - t},${125 - t})`); gr.addColorStop(1, `rgb(${156 - t},${124 - t},${82 - t})`);
      c.fillStyle = gr; c.fillRect(k * 8, 0, 6, 512);
      // the perforations: broken dashes along the branches, a few strays
      for (let r = 0; r < 128; r++) {
        const on = mask[((r * 4 + 2) * 512 + k * 8 + 3) * 4] > 128 ? rnd() < 0.85 : rnd() < 0.02;
        if (on) { c.fillStyle = rnd() < 0.6 ? "#ece6d8" : "#d9cfba"; c.fillRect(k * 8, r * 4, 6, 3 + Math.floor(rnd() * 3)); }
      }
    }
  });
  // levels 2-4, the fritted glass: one tile 6 m wide, one parking floor (3.383 m) tall: 0.75 m panes, light (fritted) or
  // dark, between charcoal fins, and the floor's charcoal slab cover
  const fritTex = canvas(256, 256, (c) => {
    const lit = [1, 0, 1, 1, 0, 1, 0, 0];
    for (let k = 0; k < 8; k++) {
      const gr = c.createLinearGradient(0, 0, 0, 230);
      if (lit[k]) { gr.addColorStop(0, "#c3ccd1"); gr.addColorStop(1, "#97a5ad"); } else { gr.addColorStop(0, "#7f909c"); gr.addColorStop(0.35, "#465560"); gr.addColorStop(1, "#38444d"); }
      c.fillStyle = gr; c.fillRect(k * 32, 0, 32, 256);
      if (lit[k]) { c.fillStyle = "rgba(235,232,222,0.5)"; for (let y = 2; y < 230; y += 5) for (let x = 2; x < 30; x += 5) c.fillRect(k * 32 + x, y, 2, 2); }
    }
    c.fillStyle = CHAR; for (let k = 0; k < 8; k++) c.fillRect(k * 32, 0, 4, 256);
    c.fillRect(0, 232, 256, 24);
  });
  // level 1's north face, once across its 34.5 m: charcoal panels, the garage door and the loading door near its west end,
  // and fritted glass at its east end
  const northTex = canvas(512, 128, (c) => {
    const px = 512 / 34.5;
    c.fillStyle = "#3a3d40"; c.fillRect(0, 0, 512, 128);
    c.fillStyle = "#2c2f31"; for (let x = 0; x < 512; x += 1.2 * px) c.fillRect(x, 0, 1.5, 128);
    const door = (s, w, h) => {
      c.fillStyle = "#55595c"; c.fillRect((s - w / 2) * px, 128 - h / 4.55 * 128, w * px, h / 4.55 * 128);
      c.fillStyle = "#44484b"; for (let y = 128 - h / 4.55 * 128; y < 128; y += 5) c.fillRect((s - w / 2) * px, y, w * px, 1.5);
    };
    door(7.6, 6.4, 3.9); door(16.2, 4.6, 4.3);
    for (let s = 24; s < 34.2; s += 0.75) { c.fillStyle = (Math.floor(s * 4) % 3) ? "#a8b4bb" : "#4a5862"; c.fillRect(s * px, 6, 0.75 * px, 116); }
    c.fillStyle = CHAR; for (let s = 24; s < 34.4; s += 1.5) c.fillRect(s * px, 0, 3, 128);
    c.fillRect(0, 0, 512, 6);
  });
  // concrete: a 4 m tile
  const concTex = canvas(128, 128, (c) => {
    c.fillStyle = "#bdbab2"; c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 900; i++) { const v = 150 + rnd() * 60; c.fillStyle = `rgba(${v},${v - 2},${v - 8},0.35)`; c.fillRect(rnd() * 128, rnd() * 128, 2, 2); }
    for (let i = 0; i < 6; i++) { c.fillStyle = "rgba(120,115,105,0.08)"; c.fillRect(rnd() * 128, rnd() * 128, 30 + rnd() * 40, 20 + rnd() * 30); }
  });
  // the core: concrete with the forms' joints and tie holes, a tile 4.8 x 3.6 m
  const coreTex = canvas(256, 256, (c) => {
    c.fillStyle = "#b5b2aa"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1200; i++) { const v = 150 + rnd() * 60; c.fillStyle = `rgba(${v},${v},${v - 6},0.3)`; c.fillRect(rnd() * 256, rnd() * 256, 2, 2); }
    c.fillStyle = "rgba(80,80,76,0.45)"; for (let x = 0; x < 256; x += 64) c.fillRect(x, 0, 1.5, 256);
    for (let y = 0; y < 256; y += 85.3) c.fillRect(0, y, 256, 1.5);
    c.fillStyle = "rgba(60,60,58,0.6)"; for (let x = 16; x < 256; x += 32) for (let y = 21; y < 256; y += 42.7) c.fillRect(x, y, 2.5, 2.5);
  });
  // plywood sheets, 2.4 x 1.2 m, a tile 4.8 m; and the same under a rebar mat
  const plySheet = (c, w) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 2; x++) { const v = rnd() * 22; c.fillStyle = `rgb(${206 - v},${166 - v},${108 - v})`; c.fillRect(x * w / 2, y * w / 4, w / 2 - 1, w / 4 - 1); }
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(120,82,40,${0.05 + rnd() * 0.1})`; c.fillRect(rnd() * w, rnd() * w, 14 + rnd() * 40, 1); }
  };
  const plyTex = canvas(256, 256, (c, w) => { c.fillStyle = "#8a6a40"; c.fillRect(0, 0, w, w); plySheet(c, w); });
  const matTex = canvas(512, 512, (c, w) => {
    c.fillStyle = "#8a6a40"; c.fillRect(0, 0, w, w); plySheet(c, w);
    for (let i = 0; i < 16; i++) { c.fillStyle = "rgba(50,34,20,0.35)"; c.fillRect(i * 32 + 4, 0, 4, w); c.fillRect(0, i * 32 + 4, w, 4); }
    c.fillStyle = "#6e3f26"; for (let i = 0; i < 16; i++) { c.fillRect(i * 32, 0, 4, w); c.fillRect(0, i * 32, w, 4); }
  });
  // debris netting, orange, see-through: a tile 1 m
  const netTex = canvas(64, 64, (c) => {
    c.clearRect(0, 0, 64, 64); c.fillStyle = "rgba(222,98,34,0.55)"; c.fillRect(0, 0, 64, 64);
    c.fillStyle = "rgba(232,112,44,0.9)"; for (let i = 0; i < 64; i += 8) { c.fillRect(i, 0, 2, 64); c.fillRect(0, i, 64, 2); }
  });
  // the yard's compacted dirt and the grass, a tile 24 m; and the haul road, 4.4 m across with its wheel tracks, 9 m along
  const speck = (c, w, h, m, a) => { for (let i = 0; i < m; i++) { const v = 95 + rnd() * 110; c.fillStyle = `rgba(${v},${v - 8},${v - 20},${a})`; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); } };
  const ground = (base, dk, lt) => canvas(512, 512, (c, w) => {
    c.fillStyle = base; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w, y = rnd() * w, r = 20 + rnd() * 60, dark = rnd() < 0.5;
      for (const ox of [-w, 0, w]) for (const oy of [-w, 0, w]) {
        const gr = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        gr.addColorStop(0, dark ? `rgba(${dk},0.22)` : `rgba(${lt},0.22)`); gr.addColorStop(1, `rgba(${dark ? dk : lt},0)`);
        c.fillStyle = gr; c.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r);
      }
    }
    speck(c, w, w, 5000, 0.3);
  });
  const dirtTex = ground("#998c79", "92,78,60", "190,180,160"), grassTex = ground("#87966a", "96,104,70", "160,170,124");
  const roadTex = canvas(256, 512, (c, w, h) => {
    c.fillStyle = "#aaa498"; c.fillRect(0, 0, w, h); speck(c, w, h, 5000, 0.5);
    for (const x of [52, 78, 160, 186]) for (let y = 0; y < h; y += 8) { c.fillStyle = `rgba(84,74,60,${0.3 + rnd() * 0.2})`; c.fillRect(x + Math.sin(y / h * 2 * Math.PI) * 4, y, 18, 6); }
  });
  // the crane's cab: white with its windows
  const cabTex = canvas(128, 128, (c) => {
    c.fillStyle = "#e7e9e8"; c.fillRect(0, 0, 128, 128);
    const gr = c.createLinearGradient(0, 14, 0, 84); gr.addColorStop(0, "#7d93a3"); gr.addColorStop(1, "#253139");
    c.fillStyle = gr; c.fillRect(12, 14, 104, 70);
    c.fillStyle = "#c8cbca"; c.fillRect(0, 118, 128, 10);
  });
  // the fence: black screen on the chain link, plain
  const fenceTex = canvas(128, 64, (c) => {
    c.fillStyle = "#1f2122"; c.fillRect(0, 0, 128, 64);
    c.fillStyle = "rgba(255,255,255,0.05)"; for (let x = 0; x < 128; x += 4) c.fillRect(x, 0, 1, 64);
    for (let i = 0; i < 5; i++) { c.fillStyle = "rgba(150,140,125,0.09)"; c.fillRect(0, 44 + i * 4, 128, 20 - i * 4); }
  });
  // ribbed steel (containers), white so each material colours it
  const ribTex = canvas(64, 64, (c) => {
    for (let x = 0; x < 64; x += 8) { c.fillStyle = "#f2f2f2"; c.fillRect(x, 0, 5, 64); c.fillStyle = "#c4c4c4"; c.fillRect(x + 5, 0, 3, 64); }
  });

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const MATS = {
    store: std({ map: storeTex, roughness: 0.25, metalness: 0.3 }),
    mesh: std({ map: meshTex, roughness: 0.6, metalness: 0.2 }),
    champ: std({ color: 0xa98a60, roughness: 0.6, metalness: 0.2 }),
    back: std({ color: 0x3b3229, roughness: 0.9 }),
    wrap: std({ color: 0xaebbb4, roughness: 0.75 }),
    frit: std({ map: fritTex, roughness: 0.3, metalness: 0.2 }),
    north: std({ map: northTex, roughness: 0.55, metalness: 0.3 }),
    frame: std({ color: 0x35383b, roughness: 0.5, metalness: 0.4 }),
    conc: std({ map: concTex, roughness: 0.95 }),
    core: std({ map: coreTex, roughness: 0.95 }),
    form: std({ color: 0x2752a0, roughness: 0.65 }),
    orange: std({ color: 0xcf6426, roughness: 0.65 }),
    ply: std({ map: plyTex, roughness: 0.9 }),
    mat: std({ map: matTex, roughness: 0.95 }),
    fresh: std({ map: concTex, color: 0x9a9c9c, roughness: 0.6 }),
    rebar: std({ color: 0x74452c, roughness: 0.9 }),
    net: std({ map: netTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.9 }),
    red: std({ color: 0xc41f29, roughness: 0.55, metalness: 0.2 }),
    grey: std({ color: 0x8e9396, roughness: 0.6, metalness: 0.3 }),
    cab: std({ map: cabTex, roughness: 0.4 }),
    weight: std({ map: concTex, color: 0xb8b8b8, roughness: 0.95 }),
    yellow: std({ color: 0xe5b01e, roughness: 0.5 }),
    rope: std({ color: 0x2a2a2a, roughness: 0.6, metalness: 0.4 }),
    fence: std({ map: fenceTex, roughness: 0.9, side: THREE.DoubleSide }),
    barrier: std({ color: 0xcfcdc5, roughness: 0.95 }),
    walk: std({ map: concTex, color: 0xcfccc4, roughness: 0.95 }),
    dirt: std({ map: dirtTex, roughness: 1 }),
    road: std({ map: roadTex, roughness: 1 }),
    dark: std({ color: 0x1c1e20, roughness: 0.9 }),
    grass: std({ map: grassTex, roughness: 1 }),
    contRed: std({ map: ribTex, color: 0x93402f, roughness: 0.7 }),
    contBlue: std({ map: ribTex, color: 0x305f92, roughness: 0.7 }),
    contWhite: std({ map: ribTex, color: 0xe6e6e1, roughness: 0.7 }),
  };

  // ======== the tower (its own frame) ========
  rot = TURN;
  const TOP4 = LV[5] - SLAB;                                          // the finished facade stops under level 5's slab
  const BAND0 = 4.55, TIER = [4.775, 13.21];                          // level 2's band; the screen's tiers
  const PE = edges(PODIUM);                                           // N, E, notch S, notch E, S, notch W, notch S, W
  // each face's zones above level 1: [from, to (m along the edge), texture]
  const ZONES = [[[0, 34.5, "frit"]], [[0, 11, "frit"], [11, 36.45, "mesh"]], [[0, 3.66, "mesh"]], [[0, 1.92, "mesh"]],
    [[0, 27.18, "mesh"]], [[0, 1.92, "mesh"]], [[0, 3.66, "mesh"]], [[0, 9.2, "mesh"], [9.2, 36.45, "frit"]]];
  // the frame's verticals (m along each edge)
  const BAYS = [[0, 6.9, 13.8, 20.7, 27.6, 34.5], [0, 5.5, 11, 17.36, 23.73, 30.09, 36.45], [3.66], [], [0, 6.795, 13.59, 20.385, 27.18],
    [], [0], [0, 4.6, 9.2, 16.01, 22.83, 29.64, 36.45]];
  const FIN = 17.92 / 64, FRIT4 = LV[4];                              // the fins' pitch; the last floor of fritted glass
  PE.forEach((e, i) => {
    const at = (s, o = 0) => [e.p[0] + e.f[0] * s + e.n[0] * o, e.p[1] + e.f[1] * s + e.n[1] * o];
    // level 1: the north face's panels and doors, the shop glass elsewhere
    if (i === 0) wall("north", e.p, e.q, e.n, 0, BAND0, 0, 1, 0, BAND0);
    else wall("store", e.p, e.q, e.n, 0, BAND0, 0, e.len / 6, 0, BAND0);
    // levels 2-4, bay by bay. The top of some bays isn't closed in yet: weather wrap, studs and the panels' brackets
    const stops = [...new Set([0, ...BAYS[i], +e.len.toFixed(3)])].sort((a, b) => a - b);
    for (let q = 0; q + 1 < stops.length; q++) {
      const s0 = stops[q], s1 = Math.min(stops[q + 1], e.len), k = ZONES[i].find(([a, b]) => (s0 + s1) / 2 >= a && (s0 + s1) / 2 <= b)[2];
      const open = e.len > 5 && [0.5, 0, 1, 0, 0.45, 1, 0][(q * 3 + i * 2) % 7], cutAt = s0 + (s1 - s0) * (1 - open);   // the bay's last part is open
      const yOpen = k === "mesh" ? TIER[1] : FRIT4;
      if (k === "mesh") {
        wall("back", at(s0), at(s1), e.n, BAND0, yOpen, 0, 1, 0, 1);
        if (cutAt > s0) wall("back", at(s0), at(cutAt), e.n, yOpen, TOP4, 0, 1, 0, 1);
        // the fins, 0.28 m apart, 0.2 m wide and 0.22 m proud, the branches' perforations on their faces
        for (let j = Math.ceil((s0 + 0.2) / FIN); (j + 0.78) * FIN < s1 - 0.18; j++) {
          const a = j * FIN, b = a + 0.2, top = b < cutAt ? TOP4 - 0.04 : TIER[1];
          wall("mesh", at(a, 0.22), at(b, 0.22), e.n, 4.9, top, j / 64 + 0.001, (j + 0.72) / 64, TIER[0], TIER[1] - TIER[0]);
          wall("champ", at(a, 0), at(a, 0.22), [-e.f[0], -e.f[1]], 4.9, top, 0, 1, 0, 1);
          wall("champ", at(b, 0), at(b, 0.22), e.f, 4.9, top, 0, 1, 0, 1);
          if (top > TIER[1]) { const [A, B, C, D] = [at(a, 0), at(b, 0), at(b, 0.22), at(a, 0.22)]; flat("champ", [A, B, C, D], top, 1); }
        }
      } else {
        wall("frit", at(s0), at(s1), e.n, BAND0, yOpen, s0 / 6, s1 / 6, LV[2], LV[3] - LV[2]);
        if (cutAt > s0) wall("frit", at(s0), at(cutAt), e.n, yOpen, TOP4, s0 / 6, cutAt / 6, LV[2], LV[3] - LV[2]);
        for (let j = Math.ceil((s0 + 0.25) / 0.75); j * 0.75 < s1 - 0.25; j++) {   // the charcoal fins between the panes, the floors' covers
          const [u, v] = at(j * 0.75, 0.1); obox("frame", u, v, 4.9, j * 0.75 < cutAt ? TOP4 : yOpen, 0.07, 0.2, e.f);
        }
        for (const y of [LV[3], LV[4]]) { const [u, v] = at((s0 + s1) / 2, 0.06); obox("frame", u, v, y - 0.3, y - 0.02, s1 - s0, 0.12, e.f, 1, true); }
      }
      if (open) {
        wall("wrap", at(cutAt), at(s1), e.n, yOpen, TOP4, 0, 1, 0, 1);
        for (let s = cutAt + 0.3; s < s1 - 0.3; s += 0.9) {
          const [u, v] = at(s, 0.04); obox("grey", u, v, yOpen + 0.2, TOP4 - 0.05, 0.06, 0.07, e.f);
          const [u1, v1] = at(s, 0.13); obox("grey", u1, v1, TOP4 - 0.42, TOP4 - 0.24, 0.14, 0.26, e.f, 1, true);
        }
      }
    }
    // the charcoal frame, standing 0.3 m proud: verticals at the bays, the band at level 2, the line between the tiers
    BAYS[i].forEach((s, q) => { const [u, v] = at(s); obox("frame", u + e.n[0] * 0.15, v + e.n[1] * 0.15, 0, (q * 3 + i) % 4 === 1 ? TIER[1] + 0.4 : TOP4, 0.4, 0.3, e.f); });
    const [mu, mv] = at(e.len / 2);
    obox("frame", mu + e.n[0] * 0.15, mv + e.n[1] * 0.15, BAND0, 5.0, e.len + 0.3, 0.3, e.f, 1, true);
    obox("frame", mu + e.n[0] * 0.15, mv + e.n[1] * 0.15, TIER[1] - 0.17, TIER[1] + 0.17, e.len + 0.3, 0.3, e.f, 1, true);
  });
  // the notched corners: open recesses, the frame's bands carried round the plate's corner in front of them
  for (const sg of [-1, 1]) for (const [y0, y1] of [[BAND0 + 0.05, 4.95], [TIER[1] - 0.12, TIER[1] + 0.12]]) {
    const a = sg * (NOTCH_U + 0.1), b = sg * (W2 + 0.26);
    abox("frame", Math.min(a, b), Math.max(a, b), y0, y1, NOTCH_V + 0.1, D2 + 0.26, 1, true);
  }
  // the canopy over the lobby's door on Elizabeth St (the ground floor plan's main entrance, the base rendering's canopy)
  abox("frame", W2 + 0.3, W2 + 2.7, 3.9, 4.2, -1.5, 4.5, 1, true);
  // levels 5-7: the slabs (level 7's is the tower's whole plate) and the columns between them
  slab("conc", PODIUM, LV[5]); slab("conc", PODIUM, LV[6]); slab("conc", PLATE, LV[7]);
  for (const [y0, y1] of [[LV[5], LV[6] - SLAB], [LV[6], LV[7] - SLAB]])
    for (const [u, v] of COLUMNS) abox("conc", u - 0.3, u + 0.3, y0, y1, v - 0.45, v + 0.45, 4);
  const [c0, c1, d0, d1] = CORE;
  // the working deck on level 7: a bay of fresh concrete along the north, the east bay still plywood forms under a rebar
  // mat, the timber stop between them, the rest poured; stacks of sheets and bars
  const DK = LV[7];
  abox("fresh", -W2 + 0.3, 5.6, DK, DK + 0.05, -D2 + 0.3, d0 - 2.6, 4);
  abox("mat", 5.75, W2 - 0.3, DK, DK + 0.06, -D2 + 0.3, D2 - 6.2, 4.8);
  abox("ply", 5.6, 5.75, DK, DK + 0.25, -D2 + 0.3, D2 - 6.2, 4.8);
  abox("ply", 5.75, W2 - 0.3, DK, DK + 0.25, D2 - 6.2, D2 - 6.05, 4.8);
  abox("ply", -W2 + 0.3, 5.6, DK, DK + 0.25, d0 - 2.6, d0 - 2.45, 4.8);
  for (let i = 0; i < 11; i++) rod("rebar", [6.3 + i * 1.0, DK + 0.16, -D2 + 1.0], [6.3 + i * 1.0, DK + 0.16, D2 - 6.8], 0.05);
  for (let i = 0; i < 16; i++) rod("rebar", [6.0, DK + 0.21, -D2 + 1.6 + i * 1.9], [W2 - 0.6, DK + 0.21, -D2 + 1.6 + i * 1.9], 0.05);
  for (const [u, v, h, a] of [[-11.5, 2, 0.6, 0.06], [-11.2, 5.4, 0.35, -0.1], [2.5, 14.6, 0.5, 0.03]]) obox("ply", u, v, DK, DK + h, 2.4, 1.25, [Math.cos(a), Math.sin(a)], 4.8);
  for (let i = 0; i < 7; i++) rod("rebar", [-10 + i * 0.16, DK + 0.08 + (i % 2) * 0.1, 9.5], [-9.2 + i * 0.16, DK + 0.08 + (i % 2) * 0.1, 16.5], 0.09);
  // level 7's columns: the western ones poured, two of them still in their forms, the eastern ones only their steel; bars out of all
  COLUMNS.forEach(([u, v], i) => {
    const poured = u < 5, top = poured ? LV[8] - SLAB - 0.15 : DK, form = poured && i % 5 === 2;
    if (form) { abox("ply", u - 0.42, u + 0.42, DK, top + 0.1, v - 0.57, v + 0.57, 4.8); for (const y of [0.4, 1.1, 1.8, 2.5]) abox("orange", u - 0.5, u + 0.5, DK + y, DK + y + 0.12, v - 0.65, v + 0.65, 1, true); }
    else if (poured) abox("conc", u - 0.3, u + 0.3, DK, top, v - 0.45, v + 0.45, 4);
    const bars = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]], h = poured ? 1.0 : 3.4 - (i % 3) * 0.5;
    for (const [a, b] of bars) rod("rebar", [u + a * 0.22, top, v + b * 0.36], [u + a * 0.22, top + h, v + b * 0.36], 0.045);
    if (!poured) for (let y = 0.4; y < h; y += 0.6) for (const e of edges([[u - 0.25, v - 0.39], [u + 0.25, v - 0.39], [u + 0.25, v + 0.39], [u - 0.25, v + 0.39]])) rod("rebar", [e.p[0], DK + y, e.p[1]], [e.q[0], DK + y, e.q[1]], 0.035);
  });

  // the core: its walls to the forms, a doorway a level; then the climbing forms (blue panels, timber walers, orange steel), open on top
  const FORM0 = LV[8] - 0.74, FORM1 = 28.2, PLAT = 26.95;
  const grow = (d) => [[c0 - d, d0 - d], [c1 + d, d0 - d], [c1 + d, d1 + d], [c0 - d, d1 + d]];
  for (const e of edges(grow(0))) {
    wall("core", e.p, e.q, e.n, TOP4, FORM0 + 0.3, 0, e.len / 4.8, 0, 3.6);
    if (Math.abs(e.n[0]) > 0.5) for (const y of [LV[5], LV[6], LV[7]]) obox("dark", (e.p[0] + e.q[0]) / 2, (e.p[1] + e.q[1]) / 2 + 2.2, y, y + 2.2, 1.2, 0.08, e.f);
  }
  const ringBox = (k, out, inn, y0, y1, tile) => {                     // a flat ring round the core, from `inn` to `out` m off its walls
    abox(k, c0 - out, c1 + out, y0, y1, d0 - out, d0 - inn, tile, true); abox(k, c0 - out, c1 + out, y0, y1, d1 + inn, d1 + out, tile, true);
    abox(k, c0 - out, c0 - inn, y0, y1, d0 - inn, d1 + inn, tile, true); abox(k, c1 + inn, c1 + out, y0, y1, d0 - inn, d1 + inn, tile, true);
  };
  for (const e of edges(grow(0.16))) wall("form", e.p, e.q, e.n, FORM0, PLAT, 0, 1, 0, 1);
  for (const e of edges(grow(0.22))) {
    const [u, v] = [(e.p[0] + e.q[0]) / 2, (e.p[1] + e.q[1]) / 2];
    for (let y = FORM0 + 0.35; y < PLAT - 0.2; y += 0.5) obox("ply", u, v, y, y + 0.1, e.len, 0.1, e.f, 4.8, true);
    along(e, 1.6, ([a, b]) => obox("orange", a + e.n[0] * 0.16, b + e.n[1] * 0.16, FORM0 - 0.25, PLAT, 0.14, 0.2, e.f, 1, true), false);
  }
  ringBox("ply", 1.35, 0.1, FORM0 - 0.35, FORM0 - 0.25, 4.8);          // the platform hung under the forms, its rail
  ringBox("ply", 1.45, 0.0, PLAT, PLAT + 0.1, 4.8);                    // the working platform on top, its hoarding
  for (const [d, y, h] of [[1.3, FORM0 - 0.25, 1.05], [1.4, PLAT + 0.1, FORM1 - PLAT - 0.1]]) for (const e of edges(grow(d))) {
    const [u, v] = [(e.p[0] + e.q[0]) / 2, (e.p[1] + e.q[1]) / 2];
    if (y > PLAT) obox("ply", u, v, y, y + h, e.len, 0.05, e.f, 4.8);
    else { for (const k of [0.5, 1]) obox("ply", u, v, y + h * k - 0.12, y + h * k, e.len, 0.05, e.f, 4.8, true); }
    along(e, 2.0, ([a, b], s) => { if (s < e.len - 0.1) obox("orange", a + e.n[0] * 0.09, b + e.n[1] * 0.09, y - 0.2, y + h + 0.25, 0.09, 0.09, e.f); });
    if (y > PLAT) along(e, 2.0, ([a, b]) => beam("orange", [a - e.n[0] * 1.2, PLAT - 0.1, b - e.n[1] * 1.2], [a + e.n[0] * 0.25, PLAT - 0.1, b + e.n[1] * 0.25], 0.12, 0.18), false);
  }
  // looking down into it: the shaft walls' tops and faces, dark shafts, bars standing out of the walls, a platform and ladders
  const WT = 26.6, TH = 0.35, cu = (c0 + c1) / 2, SH = [d0 + 4.4, d0 + 9.2];
  const WALLS = [[c0, c1, d0, d0 + TH], [c0, c1, d1 - TH, d1], [c0, c0 + TH, d0 + TH, d1 - TH], [c1 - TH, c1, d0 + TH, d1 - TH],
    ...SH.map((v) => [c0 + TH, c1 - TH, v, v + TH]), [cu - TH / 2, cu + TH / 2, d0 + TH, SH[0]]];
  for (const [a, b, p, q] of WALLS) {
    abox("core", a, b, FORM0 - 3, WT, p, q, 4.8);
    const lu = b - a > q - p, m = Math.round((lu ? b - a : q - p) / 0.45);
    for (let i = 0; i <= m; i++) { const t = 0.05 + 0.9 * i / m, h = WT + 0.9 + ((i * 7) % 5) * 0.07; const P = lu ? [a + (b - a) * t, (p + q) / 2] : [(a + b) / 2, p + (q - p) * t]; rod("rebar", [P[0], WT, P[1]], [P[0], h, P[1]], 0.045); }
  }
  flat("dark", inset(grow(0), TH / 2), FORM0 - 2.5, 1);
  abox("ply", c0 + TH, c1 - TH, WT - 1.1, WT - 1.0, SH[0] + TH, SH[1] - 1.7, 4.8, true);
  ladder("yellow", [c0 + 1.4, WT - 1.0, SH[0] + 1.7], [c0 + 1.4, WT + 1.3, SH[0] + 0.5], [1, 0]);
  ladder("yellow", [c1 + 2.6, DK, d0 + 3], [c1 + 1.42, FORM0 + 1.1, d0 + 3], [0, 1]);
  ladder("yellow", [c1 + 1.0, FORM0 - 0.25, d1 - 3], [c1 + 0.7, PLAT + 0.9, d1 - 3], [0, 1]);

  // the open edges. Levels 5 and 6: posts, two rails, a toe board and orange netting; level 7: the edge forms' planks
  // outside black posts, on beams that stand out under the slab
  const HV = -8;                                                       // (the hoist's place along the west face, below)
  for (const y of [LV[5], LV[6]]) for (const e of edges(inset(PODIUM, 0.12))) {
    along(e, 2.3, ([a, b], s) => { if (s < e.len - 0.1) rod("dark", [a, y, b], [a, y + 1.15, b], 0.06); });
    for (const h of [0.6, 1.1]) rod("dark", [e.p[0], y + h, e.p[1]], [e.q[0], y + h, e.q[1]], 0.045);
    obox("ply", (e.p[0] + e.q[0]) / 2 + e.n[0] * 0.06, (e.p[1] + e.q[1]) / 2 + e.n[1] * 0.06, y + 0.01, y + 0.15, e.len - 0.12, 0.04, e.f, 4.8);
    const o = 0.095, P = (p) => [p[0] + e.n[0] * o, p[1] + e.n[1] * o]; wall("net", P(e.p), P(e.q), e.n, y + 0.17, y + 1.08, 0, e.len, 0, 1);
  }
  for (const e of edges(inset(PLATE, -0.05))) {
    obox("ply", (e.p[0] + e.q[0]) / 2, (e.p[1] + e.q[1]) / 2, DK - 0.32, DK + 0.85, e.len, 0.07, e.f, 4.8, true);
    along(e, 2.3, ([a, b], s) => {
      const hoist = e.n[0] < -0.5 && Math.abs(b - HV) < 3.2;
      rod("dark", [a + e.n[0] * 0.08, DK - 0.3, b + e.n[1] * 0.08], [a + e.n[0] * 0.08, DK + 1.35, b + e.n[1] * 0.08], 0.06);
      if (!hoist) beam("orange", [a - e.n[0] * 1.6, DK - 0.46, b - e.n[1] * 1.6], [a + e.n[0] * 0.5, DK - 0.46, b + e.n[1] * 0.5], 0.1, 0.18);
      if (!hoist) rod("ply", [a + e.n[0] * 0.45, DK - 0.34, b + e.n[1] * 0.45], [a + e.n[0] * 0.05, DK + 0.7, b + e.n[1] * 0.05], 0.09);
    }, false);
    const o = 0.08, P = (p) => [p[0] + e.n[0] * o, DK + 1.3, p[1] + e.n[1] * o]; rod("dark", P(e.p), P(e.q), 0.045);
  }
  // the shoring under level 7: blue posts on a 2.3 m grid, braced in frames, stringers under the slab; a few reshores a level down
  const inCore = (u, v, d = 0.6) => u > c0 - d && u < c1 + d && v > d0 - d && v < d1 + d;
  const GU = Array.from({ length: 14 }, (_, i) => -14.95 + i * 2.3), GV = Array.from({ length: 15 }, (_, i) => -16.8 + i * 2.35);
  const clear = (u, v) => !inCore(u, v) && !COLUMNS.some(([a, b]) => Math.abs(a - u) < 0.5 && Math.abs(b - v) < 0.6);
  GV.forEach((v, j) => {
    const y0 = LV[6], y1 = DK - SLAB - 0.2;
    for (const [a, b] of inCore(0, v) ? [[-16.2, c0 - 0.7], [c1 + 0.7, 16.2]] : [[-16.2, 16.2]]) abox("orange", a, b, y1, DK - SLAB - 0.01, v - 0.06, v + 0.06, 1, true);
    GU.forEach((u, i) => {
      if (!clear(u, v)) return;
      rod("form", [u, y0, v], [u, y1, v], 0.08);
      const rim = i === 0 || i === 13 || j === 0 || j === 14;
      if (rim && i < 13 && i % 2 === 0 && (j === 0 || j === 14) && clear(GU[i + 1], v)) { rod("form", [u, y0 + 0.3, v], [GU[i + 1], y1 - 0.3, v], 0.045); rod("form", [u, y1 - 0.3, v], [GU[i + 1], y0 + 0.3, v], 0.045); }
      if (rim && j < 14 && j % 2 === 0 && (i === 0 || i === 13) && clear(u, GV[j + 1])) { rod("form", [u, y0 + 0.3, v], [u, y1 - 0.3, GV[j + 1]], 0.045); rod("form", [u, y1 - 0.3, v], [u, y0 + 0.3, GV[j + 1]], 0.045); }
      if ((i + j) % 3 === 0) rod("grey", [u, LV[5], v], [u, LV[6] - SLAB, v], 0.08);
    });
  });

  // ======== the tower crane: a Potain MD 485 B (its data sheet's sizes) ========
  const H = jibHeight, MT = H - SLEW, [mu, mv] = MAST, hw = MAST_W / 2, b = jibBearing * Math.PI / 180;
  const f = [Math.sin(b), -Math.cos(b)], r = [-f[1], f[0]];
  const J = (s, l, y) => [mu + f[0] * s + r[0] * l, y, mv + f[1] * s + r[1] * l];  // along the jib s, across it l
  const jbox = (k, s, l, y0, y1, ls, ll, tile = 1) => { const [u, , v] = J(s, l, 0); obox(k, u, v, y0, y1, ls, ll, f, tile, true); };
  const SQ = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  // a square lattice tower round (cu, cv): chords and bracing
  const tower = (k, u, v, w, y0, y1, ch, br, panel, skip) => {
    const m = Math.max(2, Math.round((y1 - y0) / panel)), q = w / 2 - ch / 2, P = (c, y) => [u + c[0] * q, y, v + c[1] * q];
    for (const c of SQ) beam(k, P(c, y0), P(c, y1), ch);
    SQ.forEach((c, i) => { if (i !== skip) lace(k, P(c, y0 + 0.1), P(c, y1 - 0.1), P(SQ[(i + 1) % 4], y0 + 0.1), P(SQ[(i + 1) % 4], y1 - 0.1), m, br, true); });
  };
  // the footing, the mast, the ladders and rest platforms inside it
  abox("barrier", mu - 3.2, mu + 3.2, 0, 0.6, mv - 1.75, mv + 2.2, 1);
  for (const [i, j] of SQ) abox("red", mu + i * (hw - 0.13) - 0.3, mu + i * (hw - 0.13) + 0.3, 0.6, 0.75, mv + j * (hw - 0.13) - 0.3, mv + j * (hw - 0.13) + 0.3, 1);
  tower("red", mu, mv, MAST_W, 0.6, MT, 0.26, 0.12, 1.85);
  for (let y = 0.7, i = 0; y + 5.6 < MT; y += 5.55, i++) {
    const sg = i % 2 ? 1 : -1;
    ladder("grey", [mu - 0.5 * sg, y, mv + 0.5 * sg], [mu + 0.45 * sg, y + 5.55, mv + 0.5 * sg], [0, 1]);
    abox("grey", mu - 0.95, mu + 0.95, y + 5.5, y + 5.56, sg > 0 ? mv - 0.1 : mv - 0.95, sg > 0 ? mv + 0.95 : mv + 0.1, 1, true);
  }
  // the climbing frame, resting low on the mast: a cage round it, platforms on the three sides clear of the building
  const CF = [4.2, 11.2], CW = 3.2;
  tower("red", mu, mv, CW, CF[0], CF[1], 0.18, 0.1, 2.3);
  for (const y of CF) for (const [i, j] of SQ) beam("red", [mu + i * (hw - 0.2), y + 0.1, mv + j * (hw - 0.2)], [mu + i * (CW / 2 - 0.1), y + 0.1, mv + j * (CW / 2 - 0.1)], 0.16);
  for (const y of [CF[0] + 0.3, CF[1] - 1.6]) {
    const R = [[mu - CW / 2, mv - CW / 2], [mu - CW / 2 - 0.7, mv - CW / 2], [mu - CW / 2 - 0.7, mv + CW / 2 + 0.7], [mu + CW / 2 + 0.7, mv + CW / 2 + 0.7], [mu + CW / 2 + 0.7, mv - CW / 2], [mu + CW / 2, mv - CW / 2]];
    abox("grey", mu - CW / 2 - 0.7, mu + CW / 2 + 0.7, y, y + 0.07, mv + CW / 2, mv + CW / 2 + 0.7, 1, true);
    for (const sg of [-1, 1]) abox("grey", Math.min(mu + sg * CW / 2, mu + sg * (CW / 2 + 0.7)), Math.max(mu + sg * CW / 2, mu + sg * (CW / 2 + 0.7)), y, y + 0.07, mv - CW / 2, mv + CW / 2, 1, true);
    for (let i = 0; i + 1 < R.length; i++) for (const h of [0.55, 1.1]) rod("yellow", [R[i][0], y + h, R[i][1]], [R[i + 1][0], y + h, R[i + 1][1]], 0.05);
    for (const [u, v] of R.slice(1, 5)) rod("yellow", [u, y, v], [u, y + 1.1, v], 0.05);
  }
  // the slewing ring and its platform, the cab's mast (turning with the jib), the cab beside the jib's root
  cone("red", [mu, MT, mv], [mu, MT + 0.35, mv], 1.55, 1.55, 16); cone("grey", [mu, MT + 0.35, mv], [mu, MT + 0.6, mv], 1.35, 1.35, 16);
  jbox("red", 0, 0, MT + 0.6, MT + 1.2, 2.5, 2.5);
  for (const [i, j] of SQ) beam("red", J(i * 1.0, j * 1.0, MT + 1.2), J(i * 1.0, j * 1.0, H + 0.6), 0.24);
  SQ.forEach(([i, j], q) => { const [k, l] = SQ[(q + 1) % 4]; lace("red", J(i, j, MT + 1.2), J(i, j, H + 0.5), J(k, l, MT + 1.2), J(k, l, H + 0.5), 2, 0.12, true); });
  jbox("cab", 1.9, -2.15, H - 2.9, H - 0.5, 2.2, 1.6, 2.4); jbox("grey", 1.2, -1.9, H - 3.05, H - 2.92, 3.8, 2.0);
  // the tower head: four legs narrowing to the apex, laced, the sheaves on top
  const APY = H + HEAD, HB = 1.0, HT0 = 0.38;
  SQ.forEach(([i, j], q) => {
    const [k, l] = SQ[(q + 1) % 4], lo = J(i * HB, j * HB, H + 0.6), hi = J(i * HT0, j * HT0, APY - 0.4);
    beam("red", lo, hi, 0.2); lace("red", lo, hi, J(k * HB, l * HB, H + 0.6), J(k * HT0, l * HT0, APY - 0.4), 5, 0.1, true);
  });
  jbox("red", 0, 0, APY - 0.4, APY, 1.1, 1.0); jbox("grey", 0, 0, APY - 0.75, APY - 0.68, 1.9, 1.9);
  // the jib, a triangle in section: two bottom chords 1.7 m apart, the top chord 2.0 m up, laced on all three sides
  const S0 = 1.0, S1 = JIB_LEN, JW = 0.85, m = 32;
  for (const l of [-JW, JW]) { beam("red", J(S0, l, H + 0.1), J(S1, l, H + 0.1), 0.2); lace("red", J(S0, l, H + 0.1), J(S1, l, H + 0.1), J(S0, 0, H + JIB_H - 0.1), J(S1, 0, H + JIB_H - 0.1), m, 0.1); }
  beam("red", J(S0, 0, H + JIB_H - 0.1), J(S1, 0, H + JIB_H - 0.1), 0.2);
  lace("red", J(S0, -JW, H + 0.1), J(S1, -JW, H + 0.1), J(S0, JW, H + 0.1), J(S1, JW, H + 0.1), m, 0.08, true);
  // the counter-jib: two girders, the walkway and its rails, the electrics, the hoist winch at the tail
  const C1 = -CJ_R;
  for (const l of [-1.05, 1.05]) {
    beam("red", J(-1.0, l, H + 0.35), J(C1, l, H + 0.35), 0.24, 0.6);
    for (const h of [1.25, 1.75]) rod("grey", J(-1.3, l * 1.16, H + h), J(C1 + 0.1, l * 1.16, H + h), 0.05);
    for (let s = -1.4; s > C1; s -= 2.28) rod("grey", J(s, l * 1.16, H + 0.5), J(s, l * 1.16, H + 1.75), 0.05);
  }
  jbox("grey", (C1 - 1.2) / 2, 0, H + 0.68, H + 0.75, CJ_R - 1.4, 1.8);
  jbox("grey", -9.5, 0.3, H + 0.75, H + 2.0, 2.4, 0.8); jbox("weight", -13.2, 0.3, H + 0.75, H + 1.8, 1.6, 0.8, 4);
  jbox("red", C1 + 1.6, 0, H + 0.75, H + 1.1, 2.6, 1.7); cone("grey", J(C1 + 1.6, -0.7, H + 1.6), J(C1 + 1.6, 0.7, H + 1.6), 0.55, 0.55, 12);
  jbox("grey", C1 + 2.6, 0.2, H + 1.1, H + 1.9, 0.7, 0.9);
  // the counterweights: four separate slabs, 0.51 m thick, hung below the counter-jib between its girders
  for (let i = 0; i < 4; i++) {
    const s = -18.6 - i * 0.68;
    jbox("weight", s, 0, H - 2.55, H - 0.05, 0.51, 1.75, 4);
    for (const l of [-0.6, 0.6]) beam("grey", J(s, l, H - 0.2), J(s, l, H + 0.7), 0.1);
  }
  // the tie bars from the apex to the jib and the counter-jib
  for (const s of [22.5, 45]) beam("red", J(0.3, 0, APY - 0.2), J(s, 0, H + JIB_H), 0.11);
  for (const l of [-1.05, 1.05]) beam("red", J(-0.3, l * 0.35, APY - 0.2), J(-17.5, l, H + 0.66), 0.11);
  // the trolley, the hoist ropes, the hook block and the concrete bucket it carries over the deck
  const TS = 16, HOOK = DK + 5.4;
  jbox("grey", TS, 0, H - 0.45, H - 0.06, 1.8, 2.0);
  for (const s of [-0.35, 0.35]) for (const l of [-0.25, 0.25]) rod("rope", J(TS + s, l, H - 0.45), J(TS + s, l, HOOK + 0.8), 0.045);
  rod("rope", J(1.2, 0, H + 0.45), J(S1 - 0.5, 0, H + 0.45), 0.04);
  jbox("yellow", TS, 0, HOOK, HOOK + 0.85, 0.95, 0.6); { const [u, , v] = J(TS, 0, 0);
    rod("rope", [u, HOOK - 0.9, v], [u, HOOK, v], 0.12);
    for (const [i, j] of SQ) rod("rope", [u, HOOK - 0.85, v], [u + i * 0.5, HOOK - 1.6, v + j * 0.5], 0.04);
    cone("grey", [u, HOOK - 2.5, v], [u, HOOK - 1.6, v], 0.75, 0.75, 12); cone("grey", [u, HOOK - 3.3, v], [u, HOOK - 2.5, v], 0.22, 0.75, 12); }

  // ======== the hoist on the west face: one mast, a car each side of it ========
  const HU = -W2 - 2.45, HT = LV[8] + 2.6, CAR = 1.5, CL = 3.9;
  abox("barrier", HU - 2.3, HU + 2.0, 0, 0.3, HV - 2.4, HV + 2.4, 1);
  tower("grey", HU, HV, 0.75, 0.3, HT, 0.09, 0.05, 1.5);
  for (const y of [LV[5] - 0.12, LV[6] - 0.12, DK - 0.5]) for (const sg of [-1, 1]) beam("grey", [HU + 0.33, y, HV + sg * 0.3], [-W2 - 0.02, y, HV + sg * 0.9], 0.1);
  for (const [sg, y] of [[-1, LV[5]], [1, 0.45]]) {                     // the cars: one at level 5, one at the ground
    const v0 = HV + sg * (0.5 + CAR / 2), a = HU - CL / 2, z = HU + CL / 2;
    abox("grey", a, z, y, y + 0.15, v0 - CAR / 2, v0 + CAR / 2, 1, true); abox("grey", a, z, y + 2.45, y + 2.55, v0 - CAR / 2, v0 + CAR / 2, 1, true);
    for (const s of [-1, 1]) abox("contWhite", a + 0.05, z - 0.05, y + 0.15, y + 2.45, v0 + s * (CAR / 2 - 0.05) - 0.03, v0 + s * (CAR / 2 - 0.05) + 0.03, 1.2);
    for (const u of [a + 0.06, z - 0.06]) { abox("yellow", u - 0.04, u + 0.04, y + 0.15, y + 1.3, v0 - CAR / 2 + 0.1, v0 + CAR / 2 - 0.1, 1); }
    for (const e of edges([[a + 0.1, v0 - 0.65], [z - 0.1, v0 - 0.65], [z - 0.1, v0 + 0.65], [a + 0.1, v0 + 0.65]])) { rod("yellow", [e.p[0], y + 3.55, e.p[1]], [e.q[0], y + 3.55, e.q[1]], 0.05); rod("yellow", [e.p[0], y + 2.55, e.p[1]], [e.p[0], y + 3.55, e.p[1]], 0.05); }
    // a gate at each open landing, its sill out to the car
    for (const [Y, w] of [[LV[5], 0], [LV[6], 0], [DK, 0.12]]) {
      abox("grey", -W2 - 0.44, -W2 + 0.25, Y + 0.01 + w, Y + 0.07 + w, v0 - 0.7, v0 + 0.7, 1, true);
      for (const s of [-1, 1]) rod("yellow", [-W2 - 0.16, Y + w, v0 + s * 0.72], [-W2 - 0.16, Y + 2.1 + w, v0 + s * 0.72], 0.08);
      for (const h of [0.5, 1.2, 2.1]) rod("yellow", [-W2 - 0.16, Y + h + w, v0 - 0.72], [-W2 - 0.16, Y + h + w, v0 + 0.72], 0.06);
    }
  }

  // ======== the yard, west of the tower ========
  // the haul road from the gate, along the south side, round to the hoist
  const strip = (a, b, w) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), q = [-d[1] / l * w / 2, d[0] / l * w / 2];
    quad("road", [a[0] - q[0], 0.12, a[1] - q[1]], [a[0] + q[0], 0.12, a[1] + q[1]], [b[0] + q[0], 0.12, b[1] + q[1]], [b[0] - q[0], 0.12, b[1] - q[1]], [0, 0], [1, 0], [1, l / 9], [0, l / 9], [0, 1, 0]);
  };
  strip([18.9, 25.9], [-62, 25.9], 4.4); strip([-59.8, 23.7], [-59.8, -7.4], 4.4); strip([-57.6, -5.2], [-22.2, -5.2], 4.4);
  // the containers, the trailer (windows, a door, its steps), the dumpster (open, some timber in it)
  abox("contRed", -37.1, -24.9, 0, 2.6, 7, 9.44, 2.6, false);
  abox("contBlue", -37.1, -24.9, 0, 2.6, 10.2, 12.64, 2.6, false);
  for (const v of [7.6, 8.84, 10.8, 12.04]) abox("grey", -24.9, -24.86, 0.2, 2.4, v - 0.03, v + 0.03, 1);
  abox("contWhite", -53.3, -38.7, 0.35, 3.1, 0, 3.6, 3.1, true); abox("grey", -53.5, -38.5, 3.1, 3.22, -0.2, 3.8, 1, true);
  for (const u of [-52, -46, -40]) for (const v of [0.5, 3.1]) abox("barrier", u - 0.2, u + 0.2, 0, 0.35, v - 0.2, v + 0.2, 1);
  for (const u of [-51.4, -48.4, -42.2]) abox("dark", u - 0.6, u + 0.6, 1.5, 2.4, 3.58, 3.64, 1, true);
  abox("grey", -45.9, -45, 0.45, 2.45, 3.58, 3.65, 1, true); abox("ply", -46.2, -44.7, 0, 0.4, 3.6, 4.8, 4.8);
  for (const [a, z, p, q] of [[-27, -21, 20.3, 20.4], [-27, -21, 22.5, 22.6], [-27, -26.9, 20.4, 22.5], [-21.1, -21, 20.4, 22.5]]) abox("contBlue", a, z, 0, 1.8, p, q, 1.8, false);
  abox("dark", -26.9, -21.1, 0, 1.1, 20.4, 22.5, 1);
  for (let i = 0; i < 6; i++) beam("ply", [-26.4 + i * 0.7, 1.15, 20.7 + rnd()], [-24.6 + i * 0.6, 1.7 + rnd() * 0.3, 21 + rnd() * 1.2], 0.12, 0.2);
  // bundles of rebar on timbers, stacks of form panels, racks of shoring
  for (let i = 0; i < 5; i++) {
    const v = 13.5 + i * 1.15;
    for (const [dv, dy] of [[-0.18, 0.2], [0, 0.2], [0.18, 0.2], [-0.09, 0.36], [0.09, 0.36]]) beam("rebar", [-52 + (i % 2) * 0.6, dy, v + dv], [-41 + (i % 3) * 0.5, dy, v + dv], 0.15);
  }
  for (const u of [-50, -46.5, -43]) abox("ply", u - 0.1, u + 0.1, 0, 0.13, 13, 18.6, 4.8);
  for (const [u, v, h, a, k] of [[-34, 16, 1.1, 0.05, "ply"], [-31, 16.3, 0.7, -0.04, "ply"], [-28, 15.9, 1.3, 0.02, "form"], [-34.2, 18.4, 0.6, -0.06, "form"], [-30.8, 18.6, 0.9, 0.08, "ply"], [-21.5, 4, 0.9, 1.6, "ply"], [-21.6, 8, 1.2, 1.55, "form"]])
    for (let y = 0; y < h - 0.05; y += 0.22) obox(k, u + (rnd() - 0.5) * 0.12, v + (rnd() - 0.5) * 0.12, 0.05 + y, 0.05 + y + 0.17, 2.4, 1.3, [Math.cos(a), Math.sin(a)], 4.8, true);
  for (let i = 0; i < 4; i++) for (let q = 0; q < 6; q++) rod(i % 2 ? "yellow" : "form", [-57 + (q % 3) * 0.14 + i * 1.1, 0.12 + Math.floor(q / 3) * 0.14, 7.5], [-57 + (q % 3) * 0.14 + i * 1.1, 0.12 + Math.floor(q / 3) * 0.14, 11], 0.09);
  // a concrete mixer backed up to a pump truck, its boom folded, on the haul road
  const wheels = (us, v, R = 0.52) => { for (const u of us) for (const s of [-1, 1]) cone("rope", [u, R + 0.12, v + s * 0.85], [u, R + 0.12, v + s * 1.24], R, R, 12); };
  const TV = 25.9;
  { const u = -45;                                                     // the mixer, facing west
    wheels([u - 3.4, u + 1.4, u + 2.8], TV); abox("dark", u - 4.2, u + 3.9, 0.85, 1.15, TV - 0.5, TV + 0.5, 1, true);
    abox("contWhite", u - 4.5, u - 2.5, 0.75, 2.9, TV - 1.2, TV + 1.2, 6, true); abox("dark", u - 4.55, u - 4.45, 1.85, 2.65, TV - 1.05, TV + 1.05, 1, true);
    for (const s of [-1, 1]) abox("dark", u - 4.1, u - 3.1, 1.85, 2.6, TV + s * 1.2 - 0.03, TV + s * 1.2 + 0.03, 1, true);
    cone("weight", [u - 2.1, 2.0, TV], [u - 0.6, 2.25, TV], 0.7, 1.2, 14); cone("contWhite", [u - 0.6, 2.25, TV], [u + 1.2, 2.55, TV], 1.2, 1.2, 14); cone("weight", [u + 1.2, 2.55, TV], [u + 3.4, 3.0, TV], 1.2, 0.5, 14);
    beam("grey", [u + 3.3, 1.15, TV], [u + 3.3, 2.6, TV], 0.25); beam("grey", [u + 3.5, 2.5, TV], [u + 4.6, 1.4, TV], 0.45, 0.12); }
  { const u = -33;                                                     // the pump
    wheels([u - 3.9, u - 2.5, u + 2.6, u + 4.0], TV); abox("dark", u - 5.4, u + 5.0, 0.85, 1.25, TV - 0.6, TV + 0.6, 1, true);
    abox("contWhite", u + 3.3, u + 5.4, 0.75, 3.0, TV - 1.2, TV + 1.2, 6, true); abox("dark", u + 5.35, u + 5.45, 1.9, 2.75, TV - 1.05, TV + 1.05, 1, true);
    for (const s of [-1, 1]) { abox("dark", u + 3.9, u + 4.9, 1.9, 2.7, TV + s * 1.2 - 0.03, TV + s * 1.2 + 0.03, 1, true); beam("yellow", [u + 1.9, 1.05, TV + s * 0.6], [u + 1.9, 1.05, TV + s * 1.9], 0.25); beam("yellow", [u + 1.9, 0.12, TV + s * 1.9], [u + 1.9, 1.1, TV + s * 1.9], 0.18); }
    abox("grey", u - 5.6, u - 4.5, 0.6, 1.7, TV - 0.9, TV + 0.9, 1, true); abox("yellow", u - 4.4, u + 1.3, 1.25, 1.75, TV - 1.1, TV + 1.1, 1);
    cone("yellow", [u + 2.0, 1.25, TV], [u + 2.0, 3.0, TV], 0.5, 0.4, 10);
    for (const [y, l, x] of [[3.1, 0.22, 0], [2.7, -0.22, 0.3], [2.3, 0.22, 0.6]]) beam("yellow", [u - 4.9 + x, y, TV + l], [u + 2.3, y, TV + l], 0.26, 0.32);
    beam("grey", [u - 4.0, 1.75, TV], [u - 4.0, 2.2, TV], 0.8, 0.2); }

  // ======== the site (unturned): the dirt, Jersey barriers with the screened fence on them, the gate ========
  rot = 0;
  const site = SITE.map(([lon, lat]) => { const [x, z] = L(lon, lat); return [x - cx, z - cz]; });
  flat("dirt", site, 0.03, 1, 24);
  const SE = edges(site), EAST = 3, GATE = [1.2, 6.6];                 // Elizabeth St's edge runs south to north; the gate at its south end
  const jersey = (e, s0, s1) => {                                      // one barrier: its foot, its sloped sides, its ends
    const P = (s, o, y) => [e.p[0] + e.f[0] * s - e.n[0] * (0.3 + o), y, e.p[1] + e.f[1] * s - e.n[1] * (0.3 + o)], pr = [[-0.3, 0], [-0.3, 0.2], [-0.12, 0.45], [-0.08, 0.81], [0.08, 0.81], [0.12, 0.45], [0.3, 0.2], [0.3, 0]];
    for (let i = 0; i < 7; i++) {
      const [o0, y0] = pr[i], [o1, y1] = pr[i + 1], out = -(y1 - y0), up = o1 - o0;
      quad("barrier", P(s0, o0, y0), P(s1, o0, y0), P(s1, o1, y1), P(s0, o1, y1), [0, 0], [1, 0], [1, 1], [0, 1], [e.n[0] * -out, up, e.n[1] * -out]);
    }
    for (const [s, sg] of [[s0, -1], [s1, 1]]) for (const [i, j, k, l] of [[0, 1, 6, 7], [1, 2, 5, 6], [2, 3, 4, 5]]) quad("barrier", P(s, ...pr[i]), P(s, ...pr[j]), P(s, ...pr[k]), P(s, ...pr[l]), [0, 0], [0, 1], [1, 1], [1, 0], [e.f[0] * sg, 0, e.f[1] * sg]);
  };
  SE.forEach((e, i) => {
    const P = (s, o, y) => [e.p[0] + e.f[0] * s - e.n[0] * o, y, e.p[1] + e.f[1] * s - e.n[1] * o];
    for (const [a, z] of i === EAST ? [[0.3, GATE[0]], [GATE[1], e.len - 0.3]] : [[0.3, e.len - 0.3]]) {
      const m = Math.max(1, Math.round((z - a) / 3.05)), w = (z - a) / m;
      for (let q = 0; q < m; q++) {                                    // a barrier and a fence panel: its posts, rails and screen, a foot over the barrier
        const s = a + q * w; jersey(e, s + 0.02, s + w - 0.02);
        wall("fence", P(s + 0.05, 0.3, 0).filter((_, k) => k !== 1), P(s + w - 0.05, 0.3, 0).filter((_, k) => k !== 1), e.n, 0.9, 2.55, 0, w / 3, 0.9, 1.65);
        rod("grey", P(s + 0.03, 0.3, 0.81), P(s + 0.03, 0.3, 2.65), 0.06);
        beam("grey", P(s + 0.03, 0.02, 0.86), P(s + 0.03, 0.58, 0.86), 0.12, 0.07);
      }
      rod("grey", P(z, 0.3, 0.81), P(z, 0.3, 2.65), 0.06); rod("grey", P(a, 0.3, 2.6), P(z, 0.3, 2.6), 0.05);
    }
    if (i === EAST) {                                                  // the gate: two leaves, wheels, a lock chain
      const mid = (GATE[0] + GATE[1]) / 2;
      for (const s of [GATE[0] + 0.1, GATE[1] - 0.1]) rod("grey", P(s, 0.3, 0), P(s, 0.3, 2.9), 0.12);
      for (const [a, z] of [[GATE[0] + 0.2, mid - 0.04], [mid + 0.04, GATE[1] - 0.2]]) {
        wall("fence", P(a, 0.3, 0).filter((_, k) => k !== 1), P(z, 0.3, 0).filter((_, k) => k !== 1), e.n, 0.35, 2.4, 0, (z - a) / 3, 0.35, 2.05);
        for (const s of [a, z]) rod("grey", P(s, 0.3, 0.2), P(s, 0.3, 2.45), 0.07);
        for (const y of [0.28, 1.35, 2.45]) rod("grey", P(a, 0.24, y), P(z, 0.24, y), 0.06);
      }
    }
  });

  // ======== the edges of the streets (the film's city layer draws no sidewalk, paving or wall here) ========
  const EE = SE[EAST], X = (s, o) => [EE.p[0] + EE.f[0] * s + EE.n[0] * o, EE.p[1] + EE.f[1] * s + EE.n[1] * o];
  const lane = (k, s0, s1, o0, o1, y0, y1, tile) => { const [u, v] = X((s0 + s1) / 2, (o0 + o1) / 2); obox(k, u, v, y0, y1, s1 - s0, Math.abs(o1 - o0), EE.f, tile); };
  // Elizabeth St's sidewalk, its slabs' joints, the driveway at the gate, the grass between it and the curb
  for (let s = 0; s < EE.len - 0.5; s += 1.8) lane("barrier", s, Math.min(s + 1.77, EE.len), 0.08, 3.2, 0, 0.12, 1);
  lane("barrier", GATE[0], GATE[1], 3.23, 6.4, 0, 0.1, 1); lane("grass", 0, GATE[0] - 0.03, 3.23, 6.4, 0, 0.09, 24); lane("grass", GATE[1] + 0.03, EE.len, 3.23, 6.4, 0, 0.09, 24);
  // the covered walkway beside the tower: timber posts, headers, a plywood roof with its edge boards
  const W0 = 9, W1 = 47, WO = [0.35, 2.75];
  for (const o of WO) {
    for (let s = W0; s <= W1 + 0.01; s += 2.375) { const a = X(s, o); beam("ply", [a[0], 0.12, a[1]], [a[0], 2.55, a[1]], 0.14); }
    lane("ply", W0 - 0.2, W1 + 0.2, o - 0.08, o + 0.08, 2.55, 2.8, 4.8);
    lane("ply", W0 - 0.3, W1 + 0.3, o - (o < 1 ? 0.2 : -0.14), o - (o < 1 ? 0.14 : -0.2), 2.6, 3.7, 4.8);
  }
  lane("ply", W0 - 0.3, W1 + 0.3, WO[0] - 0.13, WO[1] + 0.13, 2.8, 2.95, 4.8);
  // the concrete strip along the south (the vacated Kinzie St), its retaining wall. The higher ground behind the wall isn't drawn: on the film's flat ground it was a strip that ended abruptly (Steven, 2026-12-23)
  const sw = site[2], se = site[3], WZ = 36.5, WX = [sw[0] + 0.3, se[0] - 1];
  flat("walk", [[WX[0], sw[1] + 0.08], [se[0], se[1] + 0.08], [se[0], WZ], [WX[0], WZ]], 0.05, 1, 6);
  for (let x = WX[0], w = (WX[1] - WX[0]) / 18; x < WX[1] - 0.1; x += w) abox("walk", x + 0.02, x + w - 0.02, 0, 3.2, WZ, WZ + 0.45, 6);

  // ---- merge: one mesh per material ----
  for (const [k, o] of Object.entries(BUF)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(o.t, 2));
    const mesh = new THREE.Mesh(geo, MATS[k]); mesh.name = `elizabeth-410:${k}`;
    mesh.castShadow = !MATS[k].transparent; mesh.receiveShadow = true;
    g.add(mesh);
  }
  return g;
}
