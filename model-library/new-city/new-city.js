// NewCity: the shopping center and apartment tower on the old Lincoln Park shopping center site, in the triangle of
// Halsted St (west), Clybourn Ave (north-east) and Schiller St (south), Lincoln Park (1457 N Halsted St, opened 2014-15;
// architect and planner OKW Architects). For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a
// shareable module like salt-shed.js. Reworked 2026-12-24 from the architect's photos and the aerial.
/*
 * What it draws:
 *   - The Residences at NewCity: 19 storeys, three in the podium, a set-back amenity floor on round columns, and 15 of deep
 *     blue glass over it. White slab edges, a white cornice, a rounded all-glass north prow, separate stacks of balconies, a
 *     wide bay of open loggias on the east side, an open corner bay on the west, a long white penthouse.
 *   - The podium: silver panels in random greys facing the plaza, darker ones on Halsted St, dark shopfronts, a ribbon window and
 *     louvres over part of it, the plain projecting panel over the apartments' entrance; planted roof edges, terrace, pool deck.
 *   - The north building: the green roof with its walks and equipment, the curved glass entrance bay at Halsted and Clybourn,
 *     brick at the plaza end.
 *   - The main block: a two-story curved front with brick piers and a green roof, the cinema's tall panel-clad box behind it, a
 *     glass atrium corner, the chillers' green roof, a panel-clad stair tower, rooftop units, a round corner tower.
 *   - The garage: spandrels and piers in front of dark decks, a parapet, light poles, stair housings, two courts.
 *   - The plaza: pinkish paving, the oval drive, the boulder fountain, planted beds, trees, light poles, bollards.
 *   No cars, people, signs, names or logos. No surface parking (the garage's top deck is striped).
 *
 * Measured:
 *   - Footprints: OpenStreetMap (November 2026, through the Chicago Cityscape CLI): ways 325764478 (north building),
 *     325764477 (main block; the garage, way 1004593498, cut out of it), 325764476 and 381783835 (podium), 1004593499
 *     (tower), 1313371511 and 1313371512 (the courts on the garage), 1435154637 (the pool); the site is the landuse way
 *     325764479 ("New City").
 *   - Heights: Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 minus IL_Cook_DTM_2022; a 4 m grid over the block and a 2 m
 *     grid over the tower; ground 180.4-180.8 m NAVD88): tower roof 66 m, penthouse 72 m, cinema box 24 m, garage top deck
 *     21.6 m, podium 16.6 m (its south part 15.6 m), north building 12.4 m. Read off the plot's colors, so within about 1 m:
 *     the low front 12 m, the stair tower by the garage and the garage's south-east housing 26.6 m, its west one 25.4 m.
 *   - Plan of what OpenStreetMap leaves out: the USGS NAIP aerial laid under the footprints, allowing for the way its roofs lean:
 *     the edge between low front and tall box, the green roofs, walks and pads, rooftop units, penthouse, planting,
 *     fountain and drive; good to about 1-2 m.
 *   - Faces: counted or scaled from OKW Architects' photos (Defined Space, 2015-16): the 15 glass floors, the east side's
 *     four full stacks of balconies, its loggia bay (above the fourth floor) and the two short stacks under it, the lobby panel.
 * Assumed: the atrium's and corner tower's heights, the west side's balcony positions to within 2 m, all of Clybourn Ave's and
 *   Schiller St's window rhythm, the garage's bay width there, panel lengths and colors, terrace furniture, which plants go
 *   where, and the exact places of poles, bollards, benches and umbrellas.
 * About 59,000 triangles, 37 materials. Reference images and notes: model-library/new-city/new-city.md.
 */
//
//   import * as THREE from "three";
//   import { buildNewCity, newCitySite } from "./new-city.js";
//   scene.add(buildNewCity({ THREE, origin }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). It needs a browser (or another DOM with <canvas>): the facades are painted on canvas textures.
const FILM_ORIGIN = [-87.620063, 41.863968];
export const NEW_CITY_CENTRE = [-87.6470, 41.9082];

// ---- the footprints (OpenStreetMap), [lon, lat] ----
const NORTH = [[-87.648111, 41.909492], [-87.648087, 41.9087], [-87.647788, 41.908702], [-87.647757, 41.908913], [-87.647724, 41.908916],
  [-87.647692, 41.908925], [-87.647661, 41.908938], [-87.647637, 41.908954], [-87.647634, 41.908978], [-87.647607, 41.908989],
  [-87.647582, 41.908995], [-87.64755, 41.908995], [-87.647255, 41.908792], [-87.647023, 41.908965], [-87.647862, 41.909573],
  [-87.647915, 41.909534], [-87.647952, 41.90954], [-87.64799, 41.909533], [-87.648022, 41.909518], [-87.648039, 41.909496]];
// the main block without the garage; its edges from vertex PLAZA_FROM on face the plaza (glass)
const MAIN = [[-87.64688, 41.908871], [-87.645749, 41.908065], [-87.645732, 41.908045], [-87.64574, 41.908022], [-87.645761, 41.908004],
  [-87.645781, 41.907999], [-87.645805, 41.907997], [-87.645826, 41.908004], [-87.645954, 41.907906], [-87.646053, 41.907828],
  [-87.646139, 41.907762], [-87.646163, 41.907744], [-87.646182, 41.907728], [-87.646197, 41.907716], [-87.646282, 41.907776],
  [-87.646737, 41.908094], [-87.64727, 41.908085], [-87.647275, 41.908322], [-87.647326, 41.908371], [-87.64726, 41.908421],
  [-87.647198, 41.908371], [-87.647142, 41.908433], [-87.647106, 41.90852], [-87.647101, 41.908593], [-87.647101, 41.908665],
  [-87.647126, 41.908696]];
const PLAZA_FROM = 16;
const GARAGE = [[-87.646737, 41.908094], [-87.646282, 41.907776], [-87.646197, 41.907716], [-87.646237, 41.907683], [-87.646265, 41.907661],
  [-87.64629, 41.90764], [-87.646307, 41.907627], [-87.646328, 41.907626], [-87.64635, 41.907613], [-87.646351, 41.907605],
  [-87.646368, 41.907605], [-87.647573, 41.907585], [-87.647581, 41.907989], [-87.647583, 41.908081], [-87.647413, 41.908084],
  [-87.64727, 41.908085]];
const PODIUM_N = [[-87.648073, 41.908477], [-87.647783, 41.908488], [-87.647735, 41.908421], [-87.647669, 41.908366], [-87.647583, 41.908332],
  [-87.647583, 41.908081], [-87.647581, 41.907989], [-87.647678, 41.907991], [-87.647685, 41.907868], [-87.647873, 41.9077], [-87.648058, 41.9077]];
const PODIUM_S = [[-87.647573, 41.907585], [-87.648046, 41.907581], [-87.648058, 41.9077], [-87.647873, 41.9077], [-87.647685, 41.907868],
  [-87.647678, 41.907991], [-87.647581, 41.907989]];
// the tower: north tip, east side, the south-east chamfer (a curve here), south tip, west side, the north-west chamfer (a curve)
const TOWER = { n0: [-87.647796, 41.908357], n1: [-87.647733, 41.908338], e1: [-87.647711, 41.907996], se0: [-87.647714, 41.907875],
  se1: [-87.647901, 41.907733], s: [[-87.647945, 41.907743], [-87.647965, 41.907764]], sw: [-87.647978, 41.907782], nw0: [-87.647992, 41.908217] };
const COURTS = [[[-87.646864, 41.907754], [-87.646495, 41.907761], [-87.646491, 41.907617], [-87.64686, 41.90761]],
  [[-87.647248, 41.907756], [-87.646879, 41.907762], [-87.646874, 41.907618], [-87.647243, 41.907612]]];
const POOL = [[-87.647868, 41.90772], [-87.647722, 41.907722], [-87.647718, 41.907645], [-87.647866, 41.907643]];
const SITE = [[-87.648154, 41.909724], [-87.648095, 41.907538], [-87.648044, 41.907539], [-87.648042, 41.907473], [-87.646121, 41.907506],
  [-87.646125, 41.907564], [-87.645998, 41.907569], [-87.6459, 41.90762], [-87.645634, 41.907991], [-87.645636, 41.908023],
  [-87.645658, 41.908046], [-87.648046, 41.909732]];

// ---- heights (2022 LiDAR, above the street), meters ----
const H = { tower: 66.0, penthouse: 72.0, main: 24.0, garage: 21.6, podiumN: 16.6, podiumS: 15.6, north: 12.4,
  front: 12.0, atrium: 19.4, chiller: 21.2, stair: 26.6, corner: 16.8 };
const BASE = 20.4;                                             // the underside of the tower's glass, over the recessed amenity floor
const CORNICE = 64.7;                                          // the underside of the white cornice
const FLOORS = 15, FLOOR = (CORNICE - BASE) / FLOORS;          // 15 glass floors (counted in the plaza photo), 2.95 m each

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}

// The ground the model stands on, as closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing
// OpenStreetMap's buildings (and keeping trees off): the whole NewCity block, OSM's landuse way 325764479.
export function newCitySite(origin = FILM_ORIGIN) {
  const L = local(origin), r = SITE.flatMap(([lon, lat]) => L(lon, lat));
  return [[...r, r[0], r[1]]];
}

export function buildNewCity({ THREE, origin = FILM_ORIGIN }) {
  const L0 = local(origin), [cx, cz] = L0(...NEW_CITY_CENTRE), g = new THREE.Group();
  g.name = "new-city";
  g.position.set(cx, 0, cz);
  const L = (p) => { const [x, z] = L0(p[0], p[1]); return [x - cx, z - cz]; };
  const ring = (pts) => pts.map(L);
  // a repeatable stand-in for Math.random, so the panels and plants are the same on every load
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /*
   * ======== the geometry, collected a material at a time ========
   * TILE gives each material's texture size in meters [across, up, the height its bottom edge sits at]; a tile with "fit"
   * stretches once over the height of whatever it is put on (shopfronts, windows).
   */
  const TILE = { tower: [18, FLOOR * 4, BASE], recess: [18, FLOOR * 4, BASE], silver: [36, 18, 0], cinema: [36, 18, 0], slate: [24, 12, 0], plain: [12, 12, 0],
    brick: [6, 6, 0], shop: [6, "fit"], win: [6, "fit"], grid: [4, "fit"], louvre: [4, "fit"], curtain: [12, 9, 0], precast: [16, 16, 0],
    green: [30, 30], membrane: [24, 24], deck: [15.6, 18], pink: [24, 24], drive: [20, 20], concrete: [20, 20] };
  const B = {};
  const bin = (k) => B[k] || (B[k] = { p: [], n: [], t: [] });
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  // one triangle, turned to face "out"
  const tri = (k, a, b, c, ua, ub, uc, out) => {
    let n = unit(cross(sub(b, a), sub(c, a)));
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; n = n.map((v) => -v); }
    const q = bin(k);
    for (const [p, u] of [[a, ua], [b, ub], [c, uc]]) { q.p.push(p[0], p[1], p[2]); q.n.push(n[0], n[1], n[2]); q.t.push(u[0], u[1]); }
  };
  const quad = (k, a, b, c, d, uv, out) => { tri(k, a, b, c, uv[0], uv[1], uv[2], out); tri(k, a, c, d, uv[0], uv[2], uv[3], out); };
  const area = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return a; };
  // texture coordinates on a wall: s meters along it, y up
  const wallUV = (k, s0, s1, y0, y1) => {
    const [tw, th, base = 0] = TILE[k] || [1, 1], fit = th === "fit";
    const v0 = fit ? 0 : (y0 - base) / th, v1 = fit ? 1 : (y1 - base) / th;
    return [[s0 / tw, v0], [s1 / tw, v0], [s1 / tw, v1], [s0 / tw, v1]];
  };
  // a flat polygon at y, facing up (or down)
  const flat = (k, r, y, up = 1) => {
    const [tw, th] = TILE[k] || [1, 1];
    const P = (i) => [r[i][0], y, r[i][1]], U = (i) => [r[i][0] / tw, -r[i][1] / th];
    for (const [i, j, l] of THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), [])) tri(k, P(i), P(j), P(l), U(i), U(j), U(l), [0, up, 0]);
  };

  /*
   * A run of wall along the points pts (closed = a whole ring), its outside on the side of the point "out" (for a ring,
   * simply the outside). Everything on it is placed by s, meters along it from the first point, y, and d, meters out from
   * the wall (negative = set in). Corners are mitered, so bands and curves join with no gaps.
   */
  const path = (pts, out = null, closed = false) => {
    const n = pts.length, segs = [], m = closed ? n : n - 1; let len = 0;
    for (let i = 0; i < m; i++) {
      const a = pts[i], b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l < 0.02) continue;
      segs.push({ a, b, l, s: len, dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l }); len += l;
    }
    const f = segs[0];
    const sg = closed ? Math.sign(area(pts)) : Math.sign((out[0] - f.a[0]) * f.dz - (out[1] - f.a[1]) * f.dx);
    for (const e of segs) { e.nx = e.dz * sg; e.nz = -e.dx * sg; }
    const miter = (p, q) => { const x = p.nx + q.nx, z = p.nz + q.nz, k = 2 / Math.max(0.35, x * x + z * z); return [x * k, z * k]; };
    segs.forEach((e, i) => {
      const p = i ? segs[i - 1] : closed ? segs[segs.length - 1] : null, q = i < segs.length - 1 ? segs[i + 1] : closed ? segs[0] : null;
      e.m0 = p ? miter(p, e) : [e.nx, e.nz]; e.m1 = q ? miter(e, q) : [e.nx, e.nz];
    });
    // the ground position at s, d on one segment
    const on = (e, s, d) => {
      const t = s - e.s, m = t < 0.01 ? e.m0 : t > e.l - 0.01 ? e.m1 : [e.nx, e.nz];
      return [e.a[0] + e.dx * t + m[0] * d, e.a[1] + e.dz * t + m[1] * d];
    };
    const at = (s, d = 0) => on(segs.find((e) => s <= e.s + e.l + 1e-6) || segs[segs.length - 1], s, d);
    const each = (s0, s1, fn) => { for (const e of segs) { const a = Math.max(s0, e.s), b = Math.min(s1, e.s + e.l); if (b - a > 0.01) fn(e, a, b); } };
    const W = {
      len, at, segs,
      ring: (d) => segs.map((e) => on(e, e.s, d)).concat(closed ? [] : [on(segs[segs.length - 1], len, d)]),
      normal: (s) => { const e = segs.find((q) => s <= q.s + q.l + 1e-6) || segs[segs.length - 1]; return [e.nx, e.nz]; },
      // an upright panel facing out (or in, face = -1)
      q: (k, s0, s1, y0, y1, d = 0, face = 1) => {
        each(s0, s1, (e, a, b) => {
          const p = on(e, a, d), r = on(e, b, d);
          quad(k, [p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], wallUV(k, a, b, y0, y1), [e.nx * face, 0, e.nz * face]);
        });
        return W;
      },
      // a level strip between d0 and d1, facing up or down
      strip: (k, s0, s1, y, d0, d1, up = 1) => {
        each(s0, s1, (e, a, b) => {
          const p = on(e, a, d0), q = on(e, b, d0), r = on(e, b, d1), t = on(e, a, d1);
          quad(k, [p[0], y, p[1]], [q[0], y, q[1]], [r[0], y, r[1]], [t[0], y, t[1]], [[a, d0], [b, d0], [b, d1], [a, d1]].map(([u, v]) => [u / 6, v / 6]), [0, up, 0]);
        });
        return W;
      },
      // an upright end wall across the thickness d0..d1 at s, facing along the wall (dir = 1 toward larger s)
      cap: (k, s, y0, y1, d0, d1, dir) => {
        const p = at(s, d0), q = at(s, d1), e = segs.find((x) => s <= x.s + x.l + 1e-6) || segs[segs.length - 1];
        quad(k, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], wallUV(k, 0, Math.abs(d1 - d0), y0, y1), [e.dx * dir, 0, e.dz * dir]);
        return W;
      },
      // a box on the wall from d0 out to d1: its front, top, underside and (on an open run) both ends
      box: (k, s0, s1, y0, y1, d0, d1) => {
        W.q(k, s0, s1, y0, y1, d1).strip(k, s0, s1, y1, d0, d1, 1).strip(k, s0, s1, y0, d0, d1, -1);
        if (!closed) W.cap(k, s0, y0, y1, d0, d1, -1).cap(k, s1, y0, y1, d0, d1, 1);
        return W;
      },
      // a parapet or curb: a box with its inner face too
      curb: (k, y0, y1, d0, d1) => W.box(k, 0, len, y0, y1, d0, d1).q(k, 0, len, y0, y1, d0, -1),
      // a window: the glass just off the wall, inside a thin projecting frame
      win: (k, s0, s1, y0, y1, frame = "white") => {
        W.q(k, s0, s1, y0, y1, 0.07);
        W.box(frame, s0 - 0.12, s1 + 0.12, y1, y1 + 0.14, 0, 0.18).box(frame, s0 - 0.12, s1 + 0.12, y0 - 0.14, y0, 0, 0.18);
        W.box(frame, s0 - 0.12, s0, y0, y1, 0, 0.18).box(frame, s1, s1 + 0.12, y0, y1, 0, 0.18);
        return W;
      },
    };
    return W;
  };
  const loop = (r) => path(r, null, true);
  // walls and a roof over a ring
  const prism = (kw, kr, r, y0, y1) => { const W = loop(r); W.q(kw, 0, W.len, y0, y1); flat(kr, r, y1); return W; };
  // a box standing at (x, z), w along its own x, dp along its own z, turned by "a" radians; its underside is left out
  const rect = (x, z, w, dp, a = 0) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const u = i * w / 2, v = j * dp / 2; return [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)]; });
  const block = (k, x, z, w, dp, y0, y1, a = 0, kTop = k) => prism(k, kTop, rect(x, z, w, dp, a), y0, y1);
  // a round post (or cone, with r1 = 0)
  const post = (k, x, z, y0, y1, r0, r1 = r0, n = 10) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, m = (a + b) / 2;
      const p = (t, r, y) => [x + Math.cos(t) * r, y, z + Math.sin(t) * r];
      quad(k, p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1), [[0, 0], [1, 0], [1, 1], [0, 1]], [Math.cos(m), (r0 - r1) / (y1 - y0), Math.sin(m)]);
      if (r1 > 0) tri(k, [x, y1, z], p(a, r1, y1), p(b, r1, y1), [0, 0], [1, 0], [1, 1], [0, 1, 0]);
    }
  };
  // a flat ribbon of the given width along a line of points, its corners mitered (roof walks, paving bands)
  const ribbon = (k, pts, w, y) => {
    const P = path(pts, [pts[0][0] + (pts[1][1] - pts[0][1]), pts[0][1] - (pts[1][0] - pts[0][0])]);
    flat(k, [...P.ring(w / 2), ...P.ring(-w / 2).reverse()], y);
  };
  // points along a quadratic curve from a to b, bent toward c (a and b left out)
  const bend = (a, c, b, steps) => Array.from({ length: steps - 1 }, (_, i) => {
    const t = (i + 1) / steps, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; });
  // points on a circle through three points, from the first to the last, moved "grow" meters out from its center
  const arc3 = (a, b, c, steps, grow = 0) => {
    const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), q = (p) => p[0] * p[0] + p[1] * p[1];
    const x = (q(a) * (b[1] - c[1]) + q(b) * (c[1] - a[1]) + q(c) * (a[1] - b[1])) / d, z = (q(a) * (c[0] - b[0]) + q(b) * (a[0] - c[0]) + q(c) * (b[0] - a[0])) / d;
    const r = Math.hypot(a[0] - x, a[1] - z) + grow, t0 = Math.atan2(a[1] - z, a[0] - x); let t1 = Math.atan2(c[1] - z, c[0] - x);
    while (t1 - t0 > Math.PI) t1 -= 2 * Math.PI; while (t1 - t0 < -Math.PI) t1 += 2 * Math.PI;
    return Array.from({ length: steps + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / steps; return [x + r * Math.cos(t), z + r * Math.sin(t)]; });
  };
  const ellipse = (x, z, rx, rz, n = 56, a = 0) => Array.from({ length: n }, (_, i) => {
    const t = i / n * 2 * Math.PI, u = rx * Math.cos(t), v = rz * Math.sin(t); return [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)]; });

  // ======== the textures ========
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const speckle = (c, w, h, n, size, colors, alpha) => { c.globalAlpha = alpha; for (let i = 0; i < n; i++) { c.fillStyle = colors[i % colors.length]; c.fillRect(rnd() * w, rnd() * h, size, size); } c.globalAlpha = 1; };
  // metal panels in level courses, each course cut into lengths and each length one of the greys at random
  const panels = (tw, th, course, lengths, colors, joint) => canvas(1024, 512, (c, w, h) => {
    const rows = Math.round(th / course), ph = h / rows, px = w / tw;
    for (let r = 0; r < rows; r++) for (let x = 0; x < w;) {
      const l = Math.min(w - x, lengths[Math.floor(rnd() * lengths.length)] * px);
      c.fillStyle = colors[Math.floor(rnd() * colors.length)]; c.fillRect(x, r * ph, l + 1, ph + 1);
      c.fillStyle = joint; c.fillRect(x, r * ph, 1, ph); c.fillRect(x, r * ph, l, 1);
      x += l;
    }
  });
  const glass = (c, x, y, w, h, top, bottom) => { const gr = c.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, top); gr.addColorStop(1, bottom); c.fillStyle = gr; c.fillRect(x, y, w, h); };
  const TEX = {
    // the tower's glass, 12 panes of 1.5 m by four floors: deep blues that differ pane to pane, some with an opening sash
    tower: canvas(1024, 672, (c, w, h) => {
      const pw = w / 12, ph = h / 4, tops = ["#6f9fd4", "#5f90c8", "#7cabdc", "#5686bf"], lows = ["#2f5f9c", "#28558f", "#3a6ba8", "#244d84"];
      for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) {
        const k = Math.floor(rnd() * 4), x = i * pw, y = r * ph;
        glass(c, x, y, pw, ph, tops[k], lows[k]);
        if (rnd() < 0.3) { c.fillStyle = "rgba(225,235,245,0.28)"; c.fillRect(x, y, pw, ph * (0.15 + 0.25 * rnd())); }   // a shade drawn down
        c.fillStyle = "#1f3450"; c.fillRect(x, y, 3, ph);
        if (i % 4 === 1) { c.fillRect(x, y + ph * 0.3, pw, 3); c.fillRect(x, y + ph * 0.72, pw, 3); }
      }
    }),
    silver: panels(36, 18, 0.6, [1.5, 2.4, 3, 3, 4.5], ["#dcdcd9", "#cfd0ce", "#c3c5c5", "#b7babb"], "rgba(70,75,80,0.35)"),
    cinema: panels(36, 18, 0.6, [1.5, 3, 3, 4.5, 6], ["#d3d0c9", "#c2c0ba", "#aeada8", "#98989a", "#bdbbb4"], "rgba(60,62,66,0.25)"),
    slate: panels(24, 12, 1.2, [3], ["#7f858c", "#787e85", "#858b92"], "rgba(35,38,42,0.5)"),
    plain: canvas(256, 256, (c, w, h) => {                       // large plain fiber-cement panels, 2 m by 3 m
      c.fillStyle = "#c9c2b6"; c.fillRect(0, 0, w, h); speckle(c, w, h, 300, 5, ["#bdb6aa", "#d2ccc1"], 0.35);
      c.fillStyle = "rgba(60,55,48,0.45)"; for (let i = 0; i < 6; i++) c.fillRect(i * w / 6, 0, 1.5, h); for (let i = 0; i < 4; i++) c.fillRect(0, i * h / 4, w, 1.5);
    }),
    brick: canvas(512, 512, (c, w, h) => {                       // red-brown brick, courses 0.1 m, with a soldier line every 2 m
      c.fillStyle = "#8f5a47"; c.fillRect(0, 0, w, h);
      const cols = ["#955c48", "#85503f", "#a0674f", "#8b5443", "#7b4a3c"], bh = h / 60, bw = w / 20;
      for (let r = 0; r < 60; r++) for (let i = -1; i < 20; i++) { c.fillStyle = cols[Math.floor(rnd() * 5)]; c.fillRect((i + (r % 2) * 0.5) * bw + 1, r * bh + 1, bw - 1.5, bh - 1.5); }
      c.fillStyle = "rgba(50,30,24,0.35)"; for (let r = 0; r < 3; r++) c.fillRect(0, r * h / 3, w, 3);
    }),
    shop: canvas(512, 384, (c, w, h) => {                        // a dark shopfront: a black fascia, 1.5 m panes, warm inside, a low sill
      glass(c, 0, 0, w, h, "#3a4147", "#59534b");
      for (let i = 0; i < 4; i++) { c.fillStyle = ["rgba(230,205,160,0.22)", "rgba(20,24,28,0.3)", "rgba(230,205,160,0.12)", "rgba(110,130,145,0.25)"][i]; c.fillRect(i * w / 4, h * 0.25, w / 4, h * 0.7); }
      c.fillStyle = "#1d2023"; c.fillRect(0, 0, w, h * 0.17); c.fillRect(0, h * 0.95, w, h * 0.05); c.fillRect(0, h * 0.36, w, 5);
      for (let i = 0; i < 4; i++) c.fillRect(i * w / 4, 0, 7, h);
    }),
    win: canvas(512, 256, (c, w, h) => {                         // a ribbon window: dark blue-grey glass, light mullions, a transom line
      for (let i = 0; i < 4; i++) glass(c, i * w / 4, 0, w / 4, h, ["#7f95a8", "#71879b", "#8aa0b2", "#6b8094"][i], ["#33424f", "#2c3a47", "#3a4a58", "#303e4b"][i]);
      c.fillStyle = "#b9bec1"; for (let i = 0; i < 4; i++) c.fillRect(i * w / 4, 0, 7, h); c.fillRect(0, h * 0.24, w, 6);
    }),
    grid: canvas(256, 256, (c, w, h) => {                        // the many-paned windows in the brick front, like factory sash
      glass(c, 0, 0, w, h, "#6d7f8d", "#39444d");
      c.fillStyle = "#c4c7c7"; for (let i = 0; i < 6; i++) { c.fillRect(i * w / 6, 0, 4, h); c.fillRect(0, i * h / 6, w, 4); }
    }),
    louvre: canvas(64, 128, (c, w, h) => { c.fillStyle = "#6f7477"; c.fillRect(0, 0, w, h); c.fillStyle = "#3c4043"; for (let i = 0; i < 8; i++) c.fillRect(0, i * h / 8, w, h / 16); }),
    // the atrium's curtain wall: 1.5 m panes, pale mullions, a dark green-blue band at each floor, 4.5 m apart
    curtain: canvas(512, 384, (c, w, h) => {
      for (let r = 0; r < 6; r++) for (let i = 0; i < 8; i++) {
        const spandrel = r % 3 === 2, t = rnd();
        glass(c, i * w / 8, r * h / 6, w / 8, h / 6, spandrel ? "#33505a" : t < 0.5 ? "#8fb0b8" : "#7c9fab", spandrel ? "#2b444e" : t < 0.5 ? "#54757f" : "#466772");
      }
      c.fillStyle = "#c6d0d0"; for (let i = 0; i < 8; i++) c.fillRect(i * w / 8, 0, 3, h); for (let r = 0; r < 6; r++) c.fillRect(0, r * h / 6, w, 3);
    }),
    precast: canvas(256, 256, (c, w, h) => {                     // the garage's off-white precast concrete, lightly weathered
      c.fillStyle = "#d6d3ca"; c.fillRect(0, 0, w, h); speckle(c, w, h, 500, 9, ["#cbc8be", "#dedbd3"], 0.3);
      c.fillStyle = "rgba(90,86,78,0.18)"; for (let i = 0; i < 26; i++) c.fillRect(0, i * h / 26, w, 1);
    }),
    green: canvas(512, 512, (c, w, h) => {                       // the sedum roofs: yellow-green, mottled
      c.fillStyle = "#87994a"; c.fillRect(0, 0, w, h);
      speckle(c, w, h, 9000, 6, ["#74893c", "#9aa650", "#69803a", "#aab057", "#7f9446"], 0.45);
    }),
    membrane: canvas(256, 256, (c, w, h) => {                    // white roofing in 3 m sheets, a little grime
      c.fillStyle = "#e6e6e2"; c.fillRect(0, 0, w, h); speckle(c, w, h, 120, 22, ["#d8d8d2", "#eeeeea"], 0.25);
      c.fillStyle = "rgba(0,0,0,0.07)"; for (let i = 0; i < 8; i++) c.fillRect(i * w / 8, 0, 1.5, h);
    }),
    deck: canvas(512, 512, (c, w, h) => {                        // the top deck, one bay 15.6 m wide and 18 m deep: stalls each side of an aisle
      c.fillStyle = "#c9c6bd"; c.fillRect(0, 0, w, h); speckle(c, w, h, 260, 16, ["#beb9ae", "#d1cec6"], 0.3);
      c.fillStyle = "rgba(70,66,60,0.05)"; c.fillRect(0, h * 0.34, w, h * 0.32);
      c.fillStyle = "#efeee8"; for (let i = 0; i < 6; i++) { c.fillRect(i * w / 6, 0, 3, h * 0.31); c.fillRect(i * w / 6, h * 0.69, 3, h * 0.31); }
    }),
    court: canvas(256, 128, (c, w, h) => {                       // a sports court
      c.fillStyle = "#3f7d6a"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#3a6b9a"; c.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76);
      c.strokeStyle = "#f2f2ee"; c.lineWidth = 2; c.strokeRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76);
      c.beginPath(); c.moveTo(w / 2, h * 0.12); c.lineTo(w / 2, h * 0.88); c.moveTo(w * 0.08, h / 2); c.lineTo(w * 0.92, h / 2); c.stroke();
    }),
    pink: canvas(1024, 1024, (c, w, h) => {                      // the plaza's pinkish concrete: scored on the diagonal
      c.fillStyle = "#c9aca1"; c.fillRect(0, 0, w, h); speckle(c, w, h, 1500, 18, ["#c1a298", "#d1b6ab", "#c6a89f"], 0.3);
      c.strokeStyle = "rgba(105,78,70,0.55)"; c.lineWidth = 2; c.beginPath();
      for (let i = -8; i <= 16; i++) { c.moveTo(i * w / 8, 0); c.lineTo(i * w / 8 + w, h); c.moveTo(i * w / 8, h); c.lineTo(i * w / 8 + w, 0); } c.stroke();
    }),
    drive: canvas(512, 512, (c, w, h) => {                       // the drive's light concrete, 5 m slabs
      c.fillStyle = "#d3cfc6"; c.fillRect(0, 0, w, h); speckle(c, w, h, 260, 24, ["#c9c5bb", "#dad7cf"], 0.3);
      c.fillStyle = "rgba(90,86,80,0.4)"; for (let i = 0; i < 4; i++) { c.fillRect(i * w / 4, 0, 2, h); c.fillRect(0, i * h / 4, w, 2); }
    }),
    concrete: canvas(512, 512, (c, w, h) => {                    // the sidewalks around the block, 1.67 m squares
      c.fillStyle = "#cbc8c0"; c.fillRect(0, 0, w, h); speckle(c, w, h, 260, 24, ["#c1beb6", "#d2cfc8"], 0.3);
      c.fillStyle = "rgba(90,88,82,0.28)"; for (let i = 0; i < 12; i++) { c.fillRect(i * w / 12, 0, 1, h); c.fillRect(0, i * h / 12, w, 1); }
    }),
  };
  // matte everywhere: the map's light turns anything glossier into white streaks
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
  const MAT = {};
  for (const k of Object.keys(TEX)) MAT[k] = std({ map: TEX[k], roughness: ["tower", "curtain", "win", "shop"].includes(k) ? 0.55 : 0.85 });
  // the map's shade is deep: the pale walls give back a little of their own color, so silver panels stay silver on the shady side
  for (const [k, a] of [["silver", 0.3], ["cinema", 0.26], ["precast", 0.2], ["plain", 0.2], ["brick", 0.12], ["curtain", 0.25], ["tower", 0.12], ["win", 0.15], ["shop", 0.2], ["pink", 0.06]]) Object.assign(MAT[k], { emissive: new THREE.Color(1, 1, 1), emissiveMap: TEX[k], emissiveIntensity: a });
  Object.assign(MAT, {
    recess: std({ map: TEX.tower, color: 0x6f7780 }),            // the tower's glass where it stands back in the shade of the loggias
    slab: std({ color: 0xc6c8c7, emissive: 0x3d3f3f }),
    white: std({ color: 0xeceeee, emissive: 0x343636 }), pale: std({ color: 0xb9bcbd }), dark: std({ color: 0x26292c }), void: std({ color: 0x34373a, roughness: 1 }),
    mech: std({ color: 0xaeb4b8 }), yellow: std({ color: 0xe0ad2f }), pool: std({ color: 0x5fb6d6, roughness: 0.5 }), water: std({ color: 0x4d6470, roughness: 0.5 }),
    mulch: std({ color: 0x5b4a3c, roughness: 1 }), curb: std({ color: 0xc8c5bd }), granite: std({ color: 0x9c7f77 }), band: std({ color: 0xa58d85, roughness: 1 }),
    red: std({ color: 0xb8433a }), jet: std({ color: 0xf6fafc }),
    rail: std({ color: 0xb4d0e0, roughness: 0.5, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }),
  });

  // ======== repeated parts, drawn as instances ========
  const trees = [], shrubs = [], rocks = [], balconies = [];
  const tree = (x, z, y = 0, s = 1) => trees.push([x, z, y, s * (0.88 + rnd() * 0.28)]);
  const LEAVES = [0x6f8f45, 0x5f8240, 0x7d9a4c, 0x567a3c], GRASS = [0x7c8f4a, 0x92984f, 0x647d3e], FLOWERS = [0xa8443c, 0xc2603f, 0x8f3540, 0x7c8f4a];
  // scatter n plants over a polygon at height y
  const scatter = (r, y, n, size, colors) => {
    const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    const inside = (x, z) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
    for (let i = 0, t = 0; i < n && t < n * 12; t++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0); if (inside(x, z)) { shrubs.push([x, z, y, size * (0.7 + rnd() * 0.6), colors[Math.floor(rnd() * colors.length)]]); i++; } }
  };
  // a raised bed: a concrete curb, soil, and plants
  const bed = (r, y, h, n, size, colors, k = "curb") => {
    const P = loop(r); P.curb(k, y, y + h, -0.35, 0);
    flat("mulch", P.ring(-0.35), y + h - 0.1); scatter(P.ring(-0.7), y + h - 0.05, n, size, colors);
  };

  // ======== the outlines ========
  const north = ring(NORTH), main = ring(MAIN), garage = ring(GARAGE), podN = ring(PODIUM_N), podS = ring(PODIUM_S);

  /*
   * ======== the tower ========
   * Its outline: the long east and west sides, the north-west and south-east chamfers bowed out a little, and the north and
   * south tips rounded (the plaza photo shows the round north prow). The west corner stays sharp, as in the aerial.
   */
  const T = {}; for (const k of ["n0", "n1", "e1", "se0", "se1", "sw", "nw0"]) T[k] = L(TOWER[k]);
  const NWC = bend(T.nw0, [(T.nw0[0] + T.n0[0]) / 2 - 1.2, (T.nw0[1] + T.n0[1]) / 2 - 1.2], T.n0, 8);
  const TIP = bend(T.n0, [T.n1[0] - 0.4, T.n0[1] - 4.2], T.n1, 12);
  const SEC = bend(T.se0, [(T.se0[0] + T.se1[0]) / 2 + 1.2, (T.se0[1] + T.se1[1]) / 2 + 1.2], T.se1, 8);
  const STIP = bend(T.se1, [T.sw[0] + 0.6, T.se1[1] + 2.2], T.sw, 12);
  const mid = [(T.nw0[0] + T.se0[0]) / 2, (T.nw0[1] + T.se0[1]) / 2];
  const far = (p) => [p[0] * 4 - mid[0] * 3, p[1] * 4 - mid[1] * 3];                                  // a point well outside, past p
  const towerRing = [T.n1, T.e1, T.se0, ...SEC, T.se1, ...STIP, T.sw, T.nw0, ...NWC, T.n0, ...TIP];
  const RING = loop(towerRing);
  const EAST = path([T.n1, T.e1, T.se0], [T.e1[0] + 60, T.e1[1]]), WEST = path([T.nw0, T.sw], [T.nw0[0] - 60, 0]);
  const SOUTH = path([T.se0, ...SEC, T.se1, ...STIP, T.sw], [T.se0[0] + 40, T.se0[1] + 40]), PROW = path([T.nw0, ...NWC, T.n0, ...TIP, T.n1], [T.nw0[0] - 40, T.nw0[1] - 40]);
  const yOf = (k) => BASE + k * FLOOR;                           // the slab of glass floor k (0 = the lowest)

  // glass: whole height on the south and prow, broken for the two sets of loggias
  const LOG0 = 11.9, LOG1 = 23.6, LOGF = 4, CORNER = 5.6;        // the wide loggia bay on the east side starts above four floors
  SOUTH.q("tower", 0, SOUTH.len, BASE, CORNICE);
  PROW.q("tower", CORNER, PROW.len, BASE, CORNICE);
  WEST.q("tower", 0.9, WEST.len, BASE, CORNICE);
  EAST.q("tower", 0, LOG0, BASE, CORNICE).q("tower", LOG1, EAST.len, BASE, CORNICE).q("tower", LOG0, LOG1, BASE, yOf(LOGF));
  // the wide bay on the east side: a glass wall 2.2 m back, side walls, open floors, glass rails and round columns
  EAST.q("recess", LOG0, LOG1, yOf(LOGF), CORNICE, -2.2).cap("recess", LOG0, yOf(LOGF), CORNICE, -2.2, 0, 1).cap("recess", LOG1, yOf(LOGF), CORNICE, -2.2, 0, -1);
  for (let k = LOGF; k <= FLOORS; k++) {
    if (k < FLOORS) EAST.strip("pale", LOG0, LOG1, yOf(k) + 0.2, -2.2, 0, 1).q("rail", LOG0, LOG1, yOf(k) + 0.25, yOf(k) + 1.25, -0.02).box("pale", LOG0, LOG1, yOf(k) + 1.25, yOf(k) + 1.31, -0.05, 0.01);
    if (k > LOGF) EAST.strip("pale", LOG0, LOG1, yOf(k) - 0.18, -2.2, 0, -1);
  }
  for (const s of [LOG0 + 1.4, (LOG0 + LOG1) / 2, LOG1 - 1.4]) { const p = EAST.at(s, -0.75); post("white", p[0], p[1], yOf(LOGF), CORNICE, 0.36); }
  // the open corner bay where the prow meets the Halsted side: the same, on every floor, round one column
  {
    const A = PROW.at(CORNER), Q = PROW.at(CORNER, -2.2), R = WEST.at(0.9), P1 = path([A, Q, R], [T.nw0[0] - 5, T.nw0[1] - 5]), bay = [T.nw0, A, Q, R];
    P1.q("recess", 0, P1.len, BASE, CORNICE);
    for (let k = 0; k <= FLOORS; k++) {
      if (k < FLOORS) { flat("pale", bay, yOf(k) + 0.2); PROW.q("rail", 0, CORNER, yOf(k) + 0.25, yOf(k) + 1.25, -0.02); WEST.q("rail", 0, 0.9, yOf(k) + 0.25, yOf(k) + 1.25, -0.02); }
      if (k > 0) flat("pale", bay, yOf(k) - 0.18, -1);
    }
    const c = PROW.at(1.0, -0.8); post("white", c[0], c[1], BASE, CORNICE, 0.36);
  }
  // the white slab edge at every floor, and the flat white cornice
  for (let k = 0; k < FLOORS; k++) RING.curb("white", yOf(k) - 0.18, yOf(k) + 0.2, -0.3, 0.14);
  RING.curb("white", CORNICE, H.tower + 0.5, -0.4, 0.32);
  flat("membrane", RING.ring(-0.3), H.tower);
  // the recessed amenity floor under the tower: its soffit, set-back glass, and the round columns that hold the overhang
  flat("white", towerRing, BASE - 0.18, -1);
  { const I = loop(RING.ring(-2.6)); I.q("curtain", 0, I.len, H.podiumS, BASE - 0.18); I.box("dark", 0, I.len, H.podiumS, H.podiumN + 0.35, 0, 0.06); }
  for (let s = 3; s < RING.len - 2; s += 6.9) { const p = RING.at(s, -0.9); post("white", p[0], p[1], H.podiumS, BASE - 0.18, 0.34); }

  /*
   * Balconies: separate stacks, a white slab with glass rails on three sides at each of the 15 floors. East side positions
   * are measured from the plaza photo, west side ones from the aerial and the Halsted St photo. Where the wide loggia bay
   * stops, four floors up, two more stacks take its place below.
   */
  const stack = (P, s, k0, k1) => { for (let k = k0; k < k1; k++) { const p = P.at(s, 0.14 + 0.85), n = P.normal(s); balconies.push([p[0], yOf(k), p[1], Math.atan2(n[0], n[1])]); } };
  for (const s of [5, 27.4, 38, 47.6]) stack(EAST, s, 0, FLOORS);
  for (const s of [14.4, 20.8]) stack(EAST, s, 0, LOGF);
  for (const s of [4, 11.6, 24.6, 31.8, 44.6]) stack(WEST, s, 0, FLOORS);
  // the penthouse: a long white box with an open well for the cooling plant toward its south end
  const PH = [-78, -63.6, 0.5, 34];
  {
    const [x0, x1, z0, z1] = PH, r = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], w = [[-75.6, 22.5], [-66, 22.5], [-66, 30], [-75.6, 30]], P = loop(r), Y = H.penthouse;
    P.q("white", 0, P.len, H.tower, Y); P.curb("white", Y, Y + 0.35, -0.35, 0.08);
    for (let s = 2; s < P.len; s += 2.4) P.q("pale", s, s + 0.07, H.tower + 0.3, Y - 0.1, 0.06);        // panel joints
    for (const q of [[[x0, z0], [x1, z0], [x1, 22.5], [x0, 22.5]], [[x0, 30], [x1, 30], [x1, z1], [x0, z1]], [[x0, 22.5], [-75.6, 22.5], [-75.6, 30], [x0, 30]], [[-66, 22.5], [x1, 22.5], [x1, 30], [-66, 30]]]) flat("membrane", q, Y);
    const I = loop(w); I.q("pale", 0, I.len, Y - 3, Y, 0, -1); flat("void", w, Y - 3);
    for (const x of [-73.4, -70.7, -68]) block("mech", x, 26.2, 2, 5.4, Y - 3, Y - 0.6);
    block("membrane", -72.5, 14, 7, 9, Y, Y + 0.7); block("mech", -67, 8, 1.6, 1.6, Y, Y + 1.1); block("mech", -74, 5, 1.2, 2, Y, Y + 0.9);
  }

  /*
   * ======== the podium ========
   * Three retail floors: silver panels in random greys on the plaza side, darker panels on Halsted St, dark shopfronts at the
   * street, and a set-back bay on Halsted with the plain projecting panel over the apartments' entrance.
   */
  const xH = (z) => podN[0][0] + (podN[10][0] - podN[0][0]) * (z - podN[0][1]) / (podN[10][1] - podN[0][1]);     // Halsted's face at z
  const NZ0 = 3, NZ1 = 15.6, IN = 1.5;                           // the set-back bay
  const HN = path([podN[0], [xH(NZ0), NZ0]], [-150, 0]), HS = path([[xH(NZ1), NZ1], podN[10], podS[1]], [-150, 40]);
  const NOTCH = path([[xH(NZ0) + IN, NZ0], [xH(NZ1) + IN, NZ1]], [-150, 9]);
  const PF = path([podN[0], podN[1]], [-77, -80]), PC = path([podN[1], podN[2], podN[3], podN[4]], [-40, -50]), PE = path([podN[4], podN[5]], [0, 0]);
  const PS = path([podS[1], podS[0]], [-60, 120]);
  const podRoof = [...podN.slice(0, 11), [xH(NZ1), NZ1], [xH(NZ1) + IN, NZ1], [xH(NZ0) + IN, NZ0], [xH(NZ0), NZ0]];
  const yP = H.podiumN, SH = 5.0;                                // the podium's top, and the shopfronts' height
  HN.q("slate", 0, HN.len, 0, yP); HS.q("slate", 0, HS.len - 13.3, 0, yP).q("silver", HS.len - 13.3, HS.len, 0, H.podiumS);
  NOTCH.q("silver", 0, NOTCH.len, 0, yP); HN.cap("slate", HN.len, 0, yP, -IN, 0, 1); HS.cap("slate", 0, 0, yP, -IN, 0, -1);
  PF.q("silver", 0, PF.len, 0, yP); PC.q("silver", 0, PC.len, 0, yP); PE.q("silver", 0, PE.len, 0, yP); PS.q("silver", 0, PS.len, 0, H.podiumS);
  // Halsted St: shopfront bays between piers, louvres over them, a window high in each bay
  const halstedBay = (P, s0, s1) => { P.q("shop", s0, s1, 0.5, SH, 0.07).box("dark", s0 - 0.1, s1 + 0.1, SH, SH + 0.5, 0, 0.3).q("louvre", s0 + 0.5, s1 - 0.5, 8.5, 9.4, 0.07).win("win", s0 + 0.5, s1 - 0.5, 11.2, 14.4, "pale"); };
  for (const s of [1.2, 9.6, 18, 26.2]) halstedBay(HN, s, s + 6.6);
  for (const s of [1.4, 10, 18.6, 27.2]) halstedBay(HS, s, s + 6.6);
  HN.box("void", 0, HN.len, 0, 0.5, 0, 0.12); HS.box("void", 0, HS.len, 0, 0.5, 0, 0.12);
  HS.win("win", HS.len - 11, HS.len - 3, 9.6, 13.2, "pale");
  // the lobby: glass under the plain panel, which stands 1.5 m out from the bay and a little above the roof
  NOTCH.q("shop", 0.6, NOTCH.len - 0.4, 0.05, 4.4, 0.07).box("plain", 5.4, 11.8, 4.5, yP + 0.9, 0, IN + 0.15).box("white", 6.6, 10.6, 3.1, 3.5, 0, 2.6);
  { const P = path([NOTCH.at(5.4, 0), NOTCH.at(11.8, 0)], [0, 9]); P.q("plain", 0, P.len, yP, yP + 0.9); }           // the panel's back, above the roof
  // the side facing the drive from Halsted: a ribbon window over part of it, wrapping the corner, louvres under it
  PF.q("shop", 1.2, PF.len - 1, 0.05, SH - 0.4, 0.07).box("dark", 1.2, PF.len - 1, SH - 0.4, SH + 0.3, 0, 0.3).win("win", 0.4, 5.6, 11.2, 14.2).q("louvre", 6.6, PF.len, 9.2, 9.9, 0.07).win("win", 9.5, PF.len, 11.2, 14.2);
  // the curved side facing the fountain: the ribbon and louvres run on, then plain panels; round columns at the shopfront
  const c1 = Math.hypot(podN[2][0] - podN[1][0], podN[2][1] - podN[1][1]);
  PC.win("win", 0, c1 + 3.4, 11.2, 14.2).q("louvre", 0, c1 + 3.4, 9.2, 9.9, 0.07).q("shop", 0, PC.len, 0.05, SH - 0.7, 0.07).box("dark", c1 + 4, PC.len, SH - 0.7, SH + 0.3, 0, 0.35).box("silver", 0, c1 + 4, SH - 0.7, SH + 0.1, 0, 0.5);
  for (const s of [0.8, 5, c1, c1 + 3.8]) { const p = PC.at(s, 0.35); post("white", p[0], p[1], 0, SH - 0.7, 0.38, 0.38, 14); }
  // the long wall along the drive to the garage: the shop turns the corner, one window high up near it
  PE.q("shop", 0, 6.4, 0.05, SH - 0.7, 0.07).box("dark", 0, 6.4, SH - 0.7, SH + 0.3, 0, 0.35).win("win", 4.6, 11.4, 11.2, 14.2, "dark").q("void", 14, 15.2, 0, 2.4, 0.06).q("void", 20, 23.5, 0, 3.4, 0.06);
  // Schiller St
  PS.q("shop", 1.5, 14, 0.4, SH - 0.4, 0.07).box("dark", 1.5, 14, SH - 0.4, SH + 0.1, 0, 0.3).win("win", 3, 13, 9.6, 13.2, "pale").q("louvre", 17, 27, 1.2, 3.8, 0.07).q("void", 30, 36, 0, 4.2, 0.07);

  // the podium's roofs: a paved terrace, planted edges with railings, the pool deck a meter lower to the south
  flat("pink", podRoof, yP); flat("pink", podS, H.podiumS);
  loop(podRoof).curb("white", yP, yP + 0.55, -0.35, 0.06);
  path([podS[2], podS[1], podS[0]], [-150, 160]).curb("white", H.podiumS, H.podiumS + 0.9, -0.35, 0.06);
  const DECK = path([podN[7], podN[8], podN[9], podN[10]], [-50, 60]); DECK.q("silver", 0, DECK.len, H.podiumS, yP);   // the step between them
  const edge = (r, y, n, size) => { const P = loop(r); P.curb("curb", y, y + 0.45, -0.25, 0); flat("green", P.ring(-0.25), y + 0.4); scatter(P.ring(-1), y + 0.4, n, size, LEAVES); };
  edge([[-88.1, -29.7], [-77.6, -30.4], [-75.6, -15.5], [-85, -6.4], [-87.8, 1.6]], yP, 16, 0.9);
  edge([[-56.6, -12.4], [-48.9, -12.4], [-48.9, 12.6], [-56.2, 12.6]], yP, 14, 0.9);
  edge([[-87.4, 17.4], [-83.6, 17.4], [-83, 46], [-79.6, 54.6], [-87.1, 54.6]], yP, 26, 0.9);
  edge([[-86.6, 57], [-80.6, 57], [-79.4, 67], [-86.2, 67.4]], H.podiumS, 26, 1.1);
  edge([[-57.4, 44.5], [-49, 44.5], [-49, 54.5], [-57.4, 54.5]], H.podiumS, 14, 1);
  edge([[-73, 65.6], [-50, 65.2], [-50, 67.2], [-73, 67.4]], H.podiumS, 24, 0.6);
  for (const [x, z] of [[-70, -24], [-61.5, -21]]) { bed(ellipse(x, z, 2.6, 1.9, 24, 0.5), yP, 0.6, 7, 0.7, GRASS); tree(x, z, yP + 0.5, 0.6); }
  for (const [x, z] of [[-72.4, -28.4], [-66.6, -27], [-65.6, -20.6], [-74, -21]]) { post("white", x, z, yP, yP + 0.75, 0.6, 0.6, 12); }   // terrace tables
  for (const [x, z] of [[-83, 59.5], [-82.5, 64.5], [-53.5, 48]]) tree(x, z, H.podiumS + 0.4, 0.7);
  { const P = loop(ring(POOL)); P.curb("white", H.podiumS, H.podiumS + 0.25, 0, 0.9); flat("pool", ring(POOL), H.podiumS + 0.12); }
  for (let i = 0; i < 6; i++) { block("white", -70.6 + i * 2, 64, 0.8, 1.7, H.podiumS, H.podiumS + 0.4); block("white", -56.6 + (i % 2) * 2.4, 57.4 + Math.floor(i / 2) * 2.6, 1.7, 0.8, H.podiumS, H.podiumS + 0.4); }

  /*
   * ======== the north building ========
   * Two tall retail floors under the green roof. Halsted St's side runs, from the north: grey panels with a long inset field of
   * light ones, a full-height glass slot, dark panels round another light field, a second slot, then brick.
   */
  const yN = H.north, NH = path([north[0], north[1]], [-150, -100]), NS = path([north[1], north[2]], [-77, 0]), NC = path([north[2], north[3]], [0, -65]);
  const NCURVE = [north[3], ...bend(north[3], [-55.6, -79.6], [-51.6, -85], 8), [-51.6, -85], ...bend([-51.6, -85], [-49.6, -88], north[11], 6), north[11]];
  const NU = path(NCURVE, [-45, -60]), NP = path([north[11], north[12]], [-45, -60]), NE = path([north[12], north[13]], [0, -60]), NK = path([north[13], north[14]], [0, -150]);
  const NW1 = path([north[14], north[15]], [-85, -170]), NW2 = path([north[19], north[0]], [-88, -170]);
  const northRing = [north[0], north[1], north[2], ...NCURVE, north[12], north[13], north[14], north[15], north[19]];   // straight across behind the entrance bay
  flat("green", northRing, yN); loop(northRing).curb("white", yN - 0.1, yN + 0.65, -0.55, 0.1);
  NH.q("slate", 0, 76, 0, yN).q("brick", 76, NH.len, 0, yN);
  NH.win("win", 0.4, 9.4, 5.9, 9.8).box("silver", 11.5, 35, 5.9, 11.2, 0, 0.14).box("white", 1, 34.6, 0, 5, 0, 0.1).q("shop", 2.4, 8, 0.3, 4, 0.17).q("shop", 11, 23, 0.3, 4.4, 0.17).q("shop", 26, 33.4, 0.3, 4.2, 0.17);
  NH.win("curtain", 36.4, 42.4, 4.8, 11.4, "pale").q("shop", 35.6, 44, 0.3, 4.4, 0.07).box("slate", 45.6, 69, 6.1, 6.3, 0, 0.1).box("silver", 47.6, 67, 6.3, 10.9, 0, 0.14).win("win", 56, 59.4, 6.8, 10.4, "slate").q("win", 56, 59.4, 6.8, 10.4, 0.2);
  for (let i = 0; i < 4; i++) NH.q("shop", 45 + i * 6.2, 50.6 + i * 6.2, 0.3, 4.6, 0.07);
  NH.win("curtain", 70, 75.2, 4.8, 11.4, "pale").q("shop", 70, 75.2, 0.3, 4.4, 0.07).box("white", 76.6, NH.len - 0.4, 0, 4.9, 0, 0.12).q("shop", 77.6, 81.8, 0.3, 4.2, 0.19).q("shop", 82.6, 87, 0.3, 4.2, 0.19).win("win", 84, NH.len - 0.3, 6.6, 10.4, "pale");
  // the south end and the court: brick over shopfronts with a dark canopy
  for (const P of [NS, NC]) { P.q("brick", 0, P.len, 0, yN).q("shop", 1.2, P.len - 1.2, 0.05, 4.3, 0.07).box("dark", 0.8, P.len - 0.8, 4.4, 4.75, 0, 1.6); for (let s = 1.6; s + 6 < P.len; s += 7.6) P.win("win", s, s + 5.8, 6.4, 10.4, "pale"); }
  NU.q("silver", 0, NU.len, 0, yN).q("shop", 0, NU.len, 0.05, 4.3, 0.07).box("dark", 0, NU.len, 4.4, 4.75, 0, 1.2).q("win", 0.5, NU.len - 0.5, 6.4, 10.2, 0.07);
  NP.q("silver", 0, 12, 0, yN).q("brick", 12, NP.len, 0, yN).q("shop", 1, NP.len - 0.8, 0.05, 4.3, 0.07).box("dark", 0.6, NP.len - 0.5, 4.4, 4.75, 0, 1.6).win("win", 1.4, 10.4, 6.4, 10.4, "pale").win("grid", 14, 21, 6.2, 10.6, "pale").win("grid", 23.5, 30.5, 6.2, 10.6, "pale");
  NE.q("brick", 0, NE.len, 0, yN).q("shop", 1, NE.len - 1, 0.05, 4.3, 0.07).box("dark", 0.6, NE.len - 0.6, 4.4, 4.75, 0, 1.2).win("grid", 2, 9, 6.2, 10.6, "pale").win("grid", 16, 24, 6.2, 10.6, "pale");
  // Clybourn Ave: brick at the plaza end, then grey panels with light fields and glass slots
  NK.q("brick", 0, 20, 0, yN).q("slate", 20, NK.len, 0, yN).win("grid", 2, 9, 6.2, 10.6, "pale").win("grid", 11, 18, 6.2, 10.6, "pale");
  for (let s = 1.4; s + 7 < NK.len; s += 8.2) NK.q("shop", s, s + 7, 0.3, 4.5, 0.07);
  NK.win("curtain", 21.4, 26.6, 5, 11.4, "pale").box("silver", 28.4, 54, 6.1, 10.9, 0, 0.14).win("curtain", 56, 61, 5, 11.4, "pale").box("silver", 63, 84, 6.1, 10.9, 0, 0.14).win("win", 86, NK.len - 0.5, 5.9, 9.8);
  for (const P of [NW1, NW2]) P.q("slate", 0, P.len, 0, yN).box("white", 0, P.len, 0, 4.9, 0, 0.1).q("shop", P.len * 0.2, P.len * 0.8, 0.3, 4, 0.17).win("win", 0.4, P.len - 0.4, 5.9, 9.8);
  // the curved glass entrance bay at Halsted and Clybourn: taller than the roof, a white crescent cap, a canopy over the doors
  {
    const a = north[15], b = north[19], bow = arc3(a, north[17], b, 16), P = path(bow, [-95, -175]), top = 14.6;
    P.q("curtain", 0, P.len, 0, top).box("dark", 0, P.len, 9.4, 9.8, 0, 0.12).box("dark", 0, P.len, 12.2, 14.4, 0, 0.1).box("pale", 0, P.len, 4.6, 5.1, 0, 2.2);
    for (const s of [0.5, P.len * 0.33, P.len * 0.67, P.len - 0.5]) { const p = P.at(s, 1.7); post("brick", p[0], p[1], 0, 4.6, 0.45, 0.45, 12); }
    const cap = [...P.ring(1.3), [b[0] + 2, b[1] + 3.4], [a[0] - 1, a[1] + 3.2]], back = path([b, [b[0] + 2, b[1] + 3], [a[0] - 1, a[1] + 2.8], a], [-75, -120]);
    back.q("slate", 0, back.len, yN, top); const C = loop(cap); C.q("white", 0, C.len, top, top + 0.55); flat("white", cap, top + 0.55); flat("white", cap, top, -1);
  }
  // the green roof's walks and equipment pads, traced from the 2019 aerial (moved 1.5 m east for its lean)
  const up = (pts) => pts.map(([x, z]) => [x + 1.5, z]), yW = yN + 0.08;
  for (const p of [[[-65, -122.4], [-60, -128], [-53.6, -121.4], [-58.2, -116.8]], [[-41, -96.4], [-33, -104], [-26.2, -95.6], [-32.2, -88.4]], [[-69, -98.2], [-60.2, -100], [-59, -91], [-69, -91]], [[-73.6, -70], [-64.6, -70], [-65.6, -59.2], [-73.6, -59.2]]]) flat("concrete", up(p), yW + 0.06);
  for (const [p, w] of [[[[-55, -120], [-35, -102]], 1.9], [[[-33, -90], [-19, -76.6], [-17.6, -73.4], [-22, -68.4]], 1.9], [[[-91, -103.4], [-78, -104], [-71, -106], [-65, -108.3], [-55, -113], [-50.6, -117.6], [-46.5, -123.2]], 0.9],
    [[[-65, -108.3], [-62.6, -99]], 0.9], [[[-41, -108], [-54.6, -93], [-59, -92]], 1.9], [[[-68.6, -92], [-72.4, -91.4], [-72.6, -69]], 2], [[[-90, -64.2], [-73, -64.2]], 1], [[[-20, -80], [-10, -89.6]], 0.9], [[[-22.6, -76.6], [-29, -71]], 0.9]]) ribbon("concrete", up(p), w, yW);
  const rtu = (x, z, w, d, y, h = 1.7, a = 0) => { block("mech", x, z, w, d, y + 0.3, y + h, a, "pale"); block("void", x, z, w * 0.8, d * 0.8, y, y + 0.3, a); block("void", x, z, w * 0.45, d * 0.55, y + h, y + h + 0.12, a); };
  for (const [x, z, w, d, a] of [[-27, -93, 5.6, 2.8, 0.75], [-32, -92, 1.8, 1.6, 0.75], [-30, -99.6, 1.6, 1.6, 0.75], [-57.6, -121, 2.6, 1.6, 0.75], [-55.8, -119.6, 1.2, 1.2, 0.75], [-63.6, -94.6, 1.4, 4, 0.2], [-59.4, -96.6, 1.2, 1.8, 0], [-67.6, -64, 2, 2.4, 0], [-68, -67.4, 1.2, 1.2, 0]]) rtu(x, z, w, d, yN + 0.14, 1.7, a);
  for (const [x, z] of [[-76, -133.6], [-76.6, -113.4], [-76, -88.4], [-49, -124.4]]) block("white", x, z, 1.3, 1.6, yN, yN + 0.35);      // skylights / hatches

  /*
   * ======== the main block ========
   * A lower two-story front (green roof, 12 m) round the plaza corner and down two sides, and the cinema's tall box (24 m) set
   * back behind it. The box's edges are the step in the 2022 LiDAR and the 2019 aerial.
   */
  const yF = H.front, yM = H.main;
  const CUT0 = main[25], CUT1 = main[20], curve = arc3(CUT0, [-8.3, -42], CUT1, 24), inner = arc3(CUT0, [-8.3, -42], CUT1, 24, 2).filter((p) => p[1] > -37.4);
  const K = inner[0], J = inner[inner.length - 1], on01 = (x) => [x, main[0][1] + (x - main[0][0]) * (main[1][1] - main[0][1]) / (main[1][0] - main[0][0])];
  const boxA = on01(22.6), boxB = on01(67), boxC = [61, -13.4], boxD = [90.6, 15.8], boxE = [63.6, 43.6], boxF = main[14], boxG = main[15];
  // the lower front and the low roofs along Clybourn and the south-east side
  const MK = path([main[0], main[1]], [150, -100]), MN = path([main[0], main[25]], [-40, -120]), MC = path(curve, [-60, -42]), MS = path([main[7], main[13]], [130, 80]);
  const cornerAt = [100.2, 17.4];
  flat("green", [main[0], boxA, K, ...curve.filter((p) => p[1] < -37.4).reverse()], yF);
  flat("membrane", [K, ...inner, ...curve.filter((p) => p[1] > -37.4).reverse()], yF);
  flat("membrane", [boxB, main[1], main[7], main[13], boxF, boxE, boxD, boxC], yF);
  MN.q("brick", 0, MN.len, 0, yF).curb("white", yF, yF + 0.7, -0.45, 0.08);
  MC.q("silver", 0, MC.len, 0, yF).curb("white", yF, yF + 0.7, -0.45, 0.12);
  MK.q("cinema", 0, MK.len, 0, yF);
  for (const p of [[main[0], boxA], [boxB, main[1]]]) path(p, [150, -100]).curb("white", yF, yF + 0.9, -0.4, 0.06);         // (the tall box stands flush between them)
  MS.q("cinema", 0, MS.len, 0, yF).curb("white", yF, yF + 0.9, -0.4, 0.06);
  // the brick side facing the passage: three many-paned windows between grey piers, shopfronts and a canopy under them
  MN.box("pale", 0.6, MN.len - 0.6, 5.2, 5.6, 0, 0.16);
  for (let i = 0; i < 3; i++) { const s = 2 + i * 8.6; MN.win("grid", s, s + 7, 6, 9.8, "pale").q("shop", s, s + 7, 0.05, 4.5, 0.07); }
  MN.box("dark", 1, MN.len - 1, 4.6, 4.9, 0, 1.5);
  // the curved front: seven bays of second-floor windows, brick piers below and light ones above
  const nb = 7, bw = MC.len / nb;
  for (let i = 0; i < nb; i++) {
    const s = i * bw;
    MC.q("shop", s + 0.7, s + bw - 0.7, 0.05, 4.9, 0.07).q("win", s + 0.7, s + bw - 0.7, 6.6, 9.8, 0.07).box("white", s + 0.7, s + bw - 0.7, 9.8, 10, 0, 0.2).box("white", s + 0.7, s + bw - 0.7, 6.4, 6.6, 0, 0.2);
  }
  for (let i = 0; i <= nb; i++) { const a = Math.max(0, i * bw - 0.6), b = Math.min(MC.len, i * bw + 0.6); MC.box("brick", a, b, 0, 6, 0, 0.45).box("silver", a, b, 6, 10.4, 0, 0.35); }
  // Clybourn Ave: the grocery's shopfronts and second-floor windows, in long bays
  for (let i = 0; i < 13; i++) { const s = 2 + i * 9.8; if (s + 8 > MK.len - 7) break; MK.q("shop", s, s + 8, 0.3, 4.9, 0.07).box("dark", s, s + 8, 4.9, 5.2, 0, 0.9); if (i % 3 !== 2) MK.win("win", s, s + 8, 6.6, 9.6, "pale"); else MK.q("slate", s, s + 8, 6, 10.4, 0.06); }
  for (let i = 0; i < 4; i++) { const s = 7 + i * 9.4; MS.q("shop", s, s + 7.6, 0.3, 4.9, 0.07).box("dark", s, s + 7.6, 4.9, 5.2, 0, 1.2).win("win", s, s + 7.6, 6.6, 9.6, "pale"); }
  // the round corner tower at Clybourn's south-east end
  { const r = ellipse(...cornerAt, 5.2, 5.2, 40), P = loop(r); P.q("silver", 0, P.len, 0, H.corner).q("shop", 0, P.len, 0.3, 4.6, 0.08).q("win", 0, P.len, 6.6, 10, 0.08).box("dark", 0, P.len, 4.7, 5.1, 0, 0.7).q("win", 0, P.len, 12.4, 15.2, 0.08); P.curb("white", H.corner, H.corner + 0.6, -0.4, 0.2); flat("membrane", r, H.corner); }

  // the cinema's box: panels in random greys, a plain slate wall bowed round the plaza with one tall window
  const boxRing = [boxA, boxB, boxC, boxD, boxE, boxF, boxG, J, ...inner.slice(0, -1).reverse()], BOX = loop(boxRing);
  flat("membrane", boxRing, yM); BOX.curb("white", yM, yM + 0.5, -0.4, 0.07);
  path([K, boxA], [-40, -90]).q("cinema", 0, 99, yF, yM).box("pale", 0, 38, 15.2, 15.45, 0, 0.12).q("slate", 32, 38.4, yF, 16, 0.08);
  path([boxA, boxB], [150, -100]).q("cinema", 0, 99, yF, yM); path([boxB, boxC, boxD, boxE, boxF], [150, 0]).q("cinema", 0, 200, yF, yM);
  path([boxF, boxG], [-20, 60]).q("cinema", 0, 99, H.garage, yM); path([boxG, J], [-20, 10]).q("cinema", 0, 99, yF, yM);
  const BW = path(inner, [-60, -30]); BW.q("slate", 0, BW.len, yF, yM + 0.9).win("win", 5, BW.len - 1.2, 13.4, 18.8, "pale").curb("pale", yM + 0.9, yM + 1.1, -0.5, 0.08); BW.q("slate", 0, BW.len, yM, yM + 0.9, -0.5, -1);
  for (const s of [9.5, 14]) if (s < BW.len - 2) BW.box("pale", s, s + 0.25, 13.4, 18.8, 0, 0.22);
  // rooftop units, placed from the 2019 aerial, and the pair on the green roof
  for (const [x, z, w, d, h] of [[17, -40, 3.4, 2.4, 1.8], [22, -42, 1.6, 1.6, 1.2], [1, -26, 2.4, 3.6, 2], [2, -17.4, 3, 2.4, 1.8], [8.6, -10, 4, 3, 2], [26, -17, 2.8, 2.8, 1.8], [38, -11, 2.4, 3.6, 1.6], [18, -6, 2, 2, 1.3], [62.5, 13.4, 9, 3.6, 2.8], [78, 23, 4.6, 2.6, 1.8], [83, 21, 2, 2, 1.4], [58, 24.6, 2.4, 1.8, 1.2], [29, -28, 1.4, 1.4, 1], [45, 1, 1.4, 1.4, 1]]) rtu(x, z, w, d, yM, h, 0.76);
  rtu(7.6, -59.4, 4.4, 1.8, yF, 1.8, 0.76); rtu(4.4, -53.6, 3.4, 1.8, yF, 1.6, 0.76);
  for (const [x, z] of [[68, -9.4], [75, -2.6], [82, 4]]) rtu(x, z, 4, 2.6, yF, 1.8, 0.76);

  /*
   * The glass atrium beside the drive: a faceted corner lantern with a white cornice, a long glass wall behind it, a green roof;
   * behind that a second green roof with the chillers, up to the panel-clad stair tower along the garage.
   */
  {
    const yA = H.atrium, a = main[17], b = main[18], c = main[19], d = main[20], zS = 3.4, w0 = [main[17][0] + 0.05, zS], mid0 = [-14.4, zS];
    const G = path([w0, a], [-60, -5]), F = path([a, b, c, d], [-60, -14]), body = [w0, a, b, c, d, [-14.4, -17.4], mid0];
    G.q("curtain", 0, G.len, 0, yA).box("pale", 0, G.len, yA - 0.3, yA + 0.5, -0.4, 0.15); flat("green", body, yA);
    F.q("curtain", 0, F.len, 0, yA + 0.4).box("white", 0, F.len, yA + 0.4, yA + 1.5, -0.4, 0.55).q("white", 0, F.len, yA, yA + 1.5, -0.4, -1);
    for (const y of [4.5, 9, 13.5]) { F.box("pale", 0, F.len, y - 0.12, y + 0.12, 0, 0.14); G.box("pale", 0, G.len, y - 0.12, y + 0.12, 0, 0.14); }
    for (const s of F.segs.map((e) => e.s).concat(F.len)) { const p = F.at(Math.min(s, F.len - 0.05), 0.02); post("white", p[0], p[1], 0, yA + 0.4, 0.16); }
    const D = path([b, c], [-40, -40]); D.box("white", -0, D.len, 4.1, 4.8, 0, 2.2).q("shop", 0.6, D.len - 0.6, 0.05, 3.4, 0.08);
    // the chillers' roof, behind a slate parapet
    const yC = H.chiller, X = path([mid0, [-14.4, -17.4]], [-60, -5]); X.q("slate", 0, X.len, yA, yC + 1.3).q("slate", 0, X.len, yC, yC + 1.3, -0.3, -1).strip("pale", 0, X.len, yC + 1.3, -0.3, 0);
    flat("green", [mid0, [-14.4, -17.4], [11.2, zS]], yC); block("concrete", -4.6, -1.6, 9, 5.4, yC, yC + 0.1);
    for (const x of [-7.4, -4.4, -1.4]) block("mech", x, -1.6, 2.4, 4.6, yC + 0.3, yC + 3, 0, "void");
    // the stair tower: a long bar of panels with a column of windows on both sides of its corner, and a green roof
    const yT = H.stair, r = [[-23.6, zS], [11.2, zS], [21.6, 11.7], [21.4, 12.7], [-23.6, 12.9]], S = loop(r);
    S.q("cinema", 0, S.len, 0, yT).curb("white", yT, yT + 0.6, -0.4, 0.06); flat("green", r, yT); block("pale", -6, 8.4, 3, 1.4, yT, yT + 0.5);
    const N = path([r[0], r[1]], [0, -40]), W = path([r[0], r[4]], [-60, 8]);
    for (let y = 1.2; y < yT - 3; y += 3.75) { W.win("win", 1.2, 3.8, y, y + 2.6, "pale"); if (y > yA - 2) N.win("win", 1.4, 4, y, y + 2.6, "pale"); }
  }

  /*
   * ======== the garage ========
   * Off-white precast: solid spandrels and piers standing in front of the dark decks, a parapet round the striped top deck.
   */
  {
    const yG = H.garage, dk = yG / 6;
    const GN = path([[-48.3, 13.1], [-23.6, 12.9]], [-36, -40]), GS = path([garage[11], garage[10]], [0, 120]), GW = path([garage[11], garage[12], [-48.3, 13.1]], [-90, 40]), GE = path(garage.slice(2, 11), [90, 90]);
    flat("deck", garage, yG);
    // openings 7.6 m wide between piers, as in the plaza photo; "from" skips the floors hidden behind the podium
    const decks = (P, from = 0, solid = []) => {
      const n = Math.max(1, Math.round(P.len / 9.6)), w = P.len / n;
      P.q("void", 0, P.len, from * dk, yG, -0.45);
      for (let k = from; k < 6; k++) P.box("precast", 0, P.len, k ? k * dk - 0.55 : 0, k * dk + 1.35, -0.45, 0);
      for (let i = 0; i <= n; i++) P.box("precast", Math.max(0, i * w - 1), Math.min(P.len, i * w + 1), from * dk, yG, -0.45, 0.03);
      for (const [a, b] of solid) P.box("precast", a, b, 0, yG, -0.45, 0.05);
      P.box("precast", 0, P.len, yG - 0.75, yG + 1.15, -0.45, 0.02).q("precast", 0, P.len, yG, yG + 1.15, -0.45, -1);
    };
    decks(GN); decks(GS); decks(GW, 4);
    GE.q("cinema", 0, GE.len, 0, yG + 0.5);
    // the way in from the drive, and the two on Schiller St where OpenStreetMap's driveways meet it
    GN.q("void", 3.2, 14.4, 0.05, 4.4, 0.09).box("dark", 3, 14.6, 4.4, 4.75, 0, 0.5); for (const s of [3.4, 18.6]) GS.q("void", s, s + 6.4, 0.05, 4, 0.09).box("dark", s - 0.2, s + 6.6, 4, 4.35, 0, 0.5);
    // the courts, the deck's light poles, and the elevator and stair housings (the south-east one is yellow in the aerial)
    for (const c of COURTS) { const r = ring(c); quad("court", ...r.map((p) => [p[0], yG + 0.08, p[1]]), [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 0]); }
    for (const [x, z] of [[-26, 24], [2, 24], [26, 32], [-26, 44], [2, 44], [44, 46.6]]) { block("curb", x, z, 0.8, 0.8, yG, yG + 0.7); post("dark", x, z, yG + 0.7, yG + 8, 0.12, 0.09, 8); block("dark", x, z, 2.4, 0.35, yG + 8, yG + 8.2); }
    const h1 = prism("silver", "membrane", [[-41, 31], [-35.4, 31], [-35.4, 50.6], [-41, 50.6]], yG, 25.4); h1.curb("white", 25.4, 25.7, -0.3, 0.06); h1.q("win", 2, 3.6, yG + 0.1, yG + 2.4, 0.07).q("void", 26, 28, yG + 0.1, yG + 2.4, 0.07);
    const yr = [[50.4, 57], [59.4, 47.6], [66.4, 53.9], [57.4, 63.5], [53.8, 66], [50.4, 66]], Y = loop(yr);
    Y.q("yellow", 0, Y.len, yG + 0.5, 26.6).curb("white", 26.6, 26.9, -0.3, 0.06); flat("membrane", yr, 26.6); Y.q("void", 1.5, 3.4, yG + 0.5, yG + 2.7, 0.07);
  }

  /*
   * ======== the plaza and the ground ========
   * Layers, each at least 5 cm over the last: the block's sidewalks, the pinkish paving, darker bands, the pale oval drive.
   */
  flat("concrete", ring(SITE), 0.05);
  const Y1 = 0.12, Y2 = 0.18, Y3 = 0.25;
  flat("pink", [[-91, -55.6], north[1], north[2], ...NCURVE, north[12], north[13], main[0], ...curve, main[19], main[18], main[17], [-23.5, 12.9], [-48.3, 13.1], podN[4], podN[3], podN[2], podN[1], podN[0], [-90.4, -30.8]], Y1);
  flat("pink", [[-94.2, -164], [-93.2, -143.6], north[0], north[19], north[18], north[17], north[16], north[15], north[14], [-74.6, -157.4]], Y1);
  for (const p of [[[-32, -58], [-9.6, -54]], [[-30, -48], [-9, -45]], [[-31, -36], [-10, -31]], [[-39, -61], [-24, -69]], [[-49, -61], [-50, -86]], [[-90, -146], [-78, -158]]]) ribbon("band", p, 1.5, Y2);
  // the drive: in from Halsted St, round the fountain, and south between the podium and the atrium to the garage
  const FX = -47, FZ = -42.5;
  flat("drive", ellipse(FX, FZ, 14.5, 16.6, 72), Y3); flat("drive", [[-93.4, -49.4], [-67, -49.4], ...bend([-67, -49.4], [-61, -49.4], [-58, -53.3], 10), [-58, -53.3], [-50, -42.5], [-58, -31.7], ...bend([-58, -31.7], [-61, -36.4], [-67, -36.4], 10), [-67, -36.4], [-93, -36.4]], Y3);
  flat("drive", [[-56, -29.5], [-47, -34], [-38, -29.5], ...bend([-38, -29.5], [-34, -26], [-34, -16], 10), [-34, -16], [-34, 13], [-45.6, 13], [-45.6, -14], ...bend([-45.6, -14], [-45.6, -25], [-56, -29.5], 10)], Y3);
  for (let i = 0; i < 5; i++) ribbon("band", [[-45 + i * 2.4, -19], [-45 + i * 2.4, -15.6]], 1.1, Y3 + 0.06);                  // the crossing at the drive's neck
  // the fountain: a low granite curb round dark water, a ridge of boulders and white jets
  {
    const P = loop(ellipse(FX, FZ, 4.4, 10.4, 64)); P.curb("granite", 0.1, 0.75, -0.55, 0); flat("water", P.ring(-0.55), 0.55);
    for (let i = 0; i < 34; i++) { const t = (i % 17) / 16 * 2 - 1, side = i < 17 ? -1 : 1, x = side * (0.5 + rnd() * 0.9) * (1 - t * t * 0.5), s = 0.6 + rnd() * 0.75 + (1 - Math.abs(t)) * 0.65; rocks.push([FX + x, 0.5 + s * 0.3, FZ + t * 8, s, rnd() * 6, rnd() * 6]); }
    for (let i = 0; i < 26; i++) { const t = i / 26 * 2 * Math.PI; post("jet", FX + Math.cos(t) * 3, FZ + Math.sin(t) * 8.8, 0.5, 1.7 + rnd() * 0.9, 0.17, 0.05, 6); }
  }
  // planted beds, placed from the aerials: [points, trees]
  const beds = [
    [[[-25, -54.6], [-20, -58.2], [-12.6, -53.4], [-17.4, -49.2]], [[-21, -54.6], [-16.6, -53]]],
    [[[-26, -36], [-22, -39.8], [-14, -37.4], [-15.4, -31.6], [-23, -31]], [[-22.6, -35.4], [-17.6, -35]]],
    [[[-52.6, -77.6], [-46, -80.6], [-43.4, -74.6], [-48.6, -71]], [[-49.6, -76.6], [-46.2, -75.8]]],
    [[[-54, -69], [-51, -69], [-50.6, -61], [-54, -61]], [[-52.4, -67], [-52.4, -63]]],
    [[[-39.6, -72.4], [-34, -73.6], [-30.6, -69], [-36, -66.6]], [[-36.6, -70.6]]],
    [[[-32.6, -31.4], [-29, -28.6], [-30, -21.6], [-33, -20]], [[-31, -26]]],
    [[[-32.6, -15.6], [-29.6, -15.6], [-24.4, -9.6], [-24.4, 11.6], [-32.6, 11.6]], [[-29.6, -11], [-28.4, -5], [-28.6, 1], [-28.2, 7.4]]],
    [[[-89, -54.8], [-67, -54.6], [-65, -52], [-67, -50.4], [-89, -50.4]], [[-85.6, -52.6], [-80.4, -52.6], [-75.4, -52.6], [-70.4, -52.6]]],
    [[[-88, -35.2], [-67.6, -35.4], [-64, -33.4], [-66, -32.6], [-88, -31.6]], [[-85, -33.6], [-80, -33.6], [-75, -33.8], [-69.8, -34]]],
    [[[-92.4, -160], [-88, -153.4], [-92, -149.6]], [[-90.8, -154.4]]], [[[-84.6, -159.6], [-78.6, -156], [-83, -152.6]], [[-82, -156]]]];
  beds.forEach(([r, t], i) => { bed(r, 0.1, 0.55, i === 6 ? 40 : 14, 0.55, i > 6 ? FLOWERS : i % 2 ? FLOWERS : GRASS); for (const [x, z] of t) tree(x, z, 0.55, i === 6 ? 1.05 : 0.95); });
  bed([[-72, -42.8], [-68, -44.6], [-63.6, -45], [-62.8, -42.8], [-63.6, -40.8], [-68, -41]], Y3, 0.3, 34, 0.4, FLOWERS);     // the flower bed in the middle of the way in
  tree(-10.8, -43.6, 0.1, 0.9);
  // street trees along the block's edges, in the sidewalk
  for (let x = -72; x < 40; x += 9.5) tree(x, 71.6, 0.05, 0.85);
  for (let i = 0; i < 8; i++) tree(12 + i * 11.2, -76.4 + i * 10.7, 0.05, 0.85);
  for (let i = 0; i < 6; i++) tree(-64 + i * 10.6, -149.4 + i * 10.3, 0.05, 0.85);
  // the little garden at Schiller and Ogden: OpenStreetMap's planted patches
  for (const r of [[[88.7, 40.6], [98.2, 33.7], [99.1, 39.9], [95.6, 47.2]], [[82.5, 55.3], [84.6, 47.7], [88.2, 47.2], [91.6, 55.3], [86.8, 62.6], [82.7, 58.9]], [[65.8, 65.2], [72.3, 58.5], [80.9, 65.1]], [[100, 29.6], [103.3, 24.9], [106.7, 25.2], [102.9, 33.8]]]) {
    bed(r, 0.05, 0.3, 14, 0.7, GRASS); const c = [0, 1].map((i) => r.reduce((s, p) => s + p[i], 0) / r.length); tree(c[0] - 1.4, c[1], 0.3, 1.05); tree(c[0] + 1.8, c[1] + 0.8, 0.3, 0.9);
  }
  // black light poles with one arm, bollards along the drive, benches, a slatted canopy by the court, red umbrellas
  for (const [x, z, a] of [[-33, -52, 2.8], [-31, -40, 2.9], [-38, -62, 2.2], [-56.6, -58.6, 1], [-61.8, -36, -0.6], [-47, -17, 0], [-33.4, -9, 3.1], [-74, -49.8, 1.5], [-13.4, -47.4, 3.1], [-20, -62.6, 2.4]]) {
    post("dark", x, z, 0.1, 5.4, 0.1, 0.08, 8); const r = path([[x, z], [x + Math.cos(a) * 1.4, z + Math.sin(a) * 1.4]], [x - Math.sin(a) * 9, z + Math.cos(a) * 9]); flat("dark", [...r.ring(0.14), ...r.ring(-0.14).reverse()], 5.4); flat("dark", [...r.ring(0.14), ...r.ring(-0.14).reverse()], 5.28, -1); r.q("dark", 0, r.len, 5.28, 5.4, 0.14).q("dark", 0, r.len, 5.28, 5.4, -0.14, -1);
  }
  for (let i = 0; i < 26; i++) { const t = i / 26 * 2 * Math.PI, x = FX + Math.cos(t) * 15.2, z = FZ + Math.sin(t) * 17.3; if (x < -56.5 && z > -55 && z < -30) continue; if (z > -31 && x > -57.5 && x < -34) continue; /* none across the drive's mouths */ post("dark", x, z, 0.1, 1.05, 0.11, 0.11, 8); }
  for (const [x, z, a] of [[-27, -46, 1.5], [-13, -48, 0.4], [-42, -70, 0.9], [-28, -60, 0.6]]) { block("pale", x, z, 2.4, 0.5, 0.42, 0.52, a); block("dark", x, z, 1.8, 0.2, 0.1, 0.42, a); }
  { const c = [-60, -69, 4.2, 15]; for (let i = 0; i < 12; i++) block("white", c[0], c[1] - 7 + i * 1.27, c[2], 0.7, 3.5, 3.62); for (const x of [-61.8, -58.2]) { block("dark", x, c[1], 0.16, 15, 3.32, 3.5); for (const z of [-76, -69, -62]) block("dark", x, z, 0.16, 0.16, 0.1, 3.32); } }
  for (const [x, z] of [[-41.4, -67.6], [-39, -64.4], [-31.6, -62.4], [-31, -57.6], [-88.6, -147], [-73.6, -154.8]]) { post("dark", x, z, 0.1, 2.3, 0.04, 0.04, 6); post("red", x, z, 2.1, 2.75, 1.5, 0.05, 8); }

  // ======== the meshes, one for each material ========
  for (const k of Object.keys(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(B[k].p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(B[k].n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(B[k].t, 2));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, MAT[k]);
    mesh.name = "new-city-" + k;
    g.add(mesh);
  }
  // the repeated parts: one geometry each, placed by a matrix (and tinted by a color)
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), eu = new THREE.Euler(), v3 = (x, y, z) => new THREE.Vector3(x, y, z), col = new THREE.Color();
  const instances = (name, geo, mat, list, place, tint = null) => {
    const mesh = new THREE.InstancedMesh(geo, mat, list.length); mesh.name = "new-city-" + name;
    list.forEach((o, i) => { const [p, r, s] = place(o, i); mesh.setMatrixAt(i, m4.compose(v3(...p), q4.setFromEuler(eu.set(...r)), v3(...s))); if (tint) mesh.setColorAt(i, col.set(tint(o, i))); });
    mesh.computeBoundingSphere(); g.add(mesh);
  };
  // a balcony: the slab, then its rail (glass on three sides under a thin top rail), both 3.9 m wide and 1.7 m deep
  const boxes = (list) => {
    const p = [], n = [], idx = [];
    for (const [w, h, d, x, y, z] of list) { const b = new THREE.BoxGeometry(w, h, d), o = p.length / 3; b.translate(x, y, z); p.push(...b.attributes.position.array); n.push(...b.attributes.normal.array); idx.push(...Array.from(b.index.array, (i) => i + o)); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); geo.setIndex(idx); return geo;
  };
  const BWD = 3.9, BD = 1.7, onSlab = (o) => [[o[0], o[1], o[2]], [0, o[3], 0], [1, 1, 1]];
  instances("balconies", boxes([[BWD, 0.24, BD, 0, 0.02, 0], [BWD, 0.06, 0.06, 0, 1.2, BD / 2 - 0.05], [0.06, 0.06, BD, -BWD / 2 + 0.05, 1.2, 0], [0.06, 0.06, BD, BWD / 2 - 0.05, 1.2, 0]]), MAT.slab, balconies, onSlab);
  const sheet = new THREE.BufferGeometry(), gx = BWD / 2 - 0.05, gz = BD / 2 - 0.05;
  sheet.setAttribute("position", new THREE.Float32BufferAttribute([[-gx, gz, gx, gz], [-gx, -BD / 2, -gx, gz], [gx, gz, gx, -BD / 2]].flatMap(([a, b, c, d]) => [a, 0.14, b, c, 0.14, d, c, 1.18, d, a, 0.14, b, c, 1.18, d, a, 1.18, b]), 3)); sheet.computeVertexNormals();
  instances("rails", sheet, MAT.rail, balconies, onSlab);
  // trees: a thin trunk under three leafy blobs; the shrubs and the fountain's boulders are rougher blobs
  const plant = std({ color: 0xffffff, roughness: 1, flatShading: true });
  const blobs = [[0, 4.5, 0, 1.75], [0.85, 3.7, 0.5, 1.25], [-0.75, 3.9, -0.6, 1.3], [-0.1, 5.7, 0.2, 1.15]];
  instances("trunks", new THREE.CylinderGeometry(0.07, 0.13, 4, 6).translate(0, 2, 0), MAT.mulch, trees, ([x, z, y, s]) => [[x, y, z], [0, 0, 0], [s, s, s]]);
  instances("leaves", new THREE.IcosahedronGeometry(1, 1), plant, trees.flatMap((t, i) => blobs.map((b, j) => [t, b, i * 1.7, i + j])),
    ([[x, z, y, s], b, a, i]) => [[x + (b[0] * Math.cos(a) - b[2] * Math.sin(a)) * s, y + b[1] * s, z + (b[0] * Math.sin(a) + b[2] * Math.cos(a)) * s], [i, a, 0], [b[3] * s, b[3] * s * 0.92, b[3] * s]], (o) => LEAVES[o[3] % 4]);
  instances("shrubs", new THREE.IcosahedronGeometry(1, 0), plant, shrubs, ([x, z, y, s], i) => [[x, y + s * 0.35, z], [i, i * 2, 0], [s, s * 0.75, s]], (o) => o[4]);
  instances("boulders", new THREE.IcosahedronGeometry(1, 0), plant, rocks, ([x, y, z, s, a, b]) => [[x, y, z], [a, b, 0], [s, s * 0.95, s * 1.15]], (o, i) => [0x5c6262, 0x6d7370, 0x4f5657][i % 3]);
  return g;
}
