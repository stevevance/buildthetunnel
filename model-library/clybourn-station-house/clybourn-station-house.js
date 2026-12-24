/*
 * Clybourn station (Metra UP-N / UP-NW, and the future CrossTowner stop), Ashland Ave, Cortland St and Clybourn Ave,
 * Chicago: a new station house, the UP Northwest's embankment and platforms, and the railroad viaducts round it, for the
 * cab-ride film and the Development Map. Steven (2026-12-10): "make a new station house at clybourn so it easier for people
 * to imagine the future" and "Both of the railroad viaducts also need to be rendered so I can see both of the embankments."
 *
 *   - The station house (a design: there are no renderings): on the east side of the embankment, between its wall and
 *     Ashland Ave's west sidewalk, beside today's north tunnel. A glazed two-storey lobby between brick piers, its street
 *     face parallel to Ashland; a brick tower with the elevator up to the east platform (a short glazed bridge through the
 *     platform's parapet) and CrossTowner's "Clybourn" signs; a stair up inside the glass; an entrance canopy at the south
 *     end; north of it a small plaza with a covered bike shelter, trees in planters, benches and lights. A glass elevator
 *     on the west platform goes down to the film's tunnel (CLY.bridge), whose west portal gets a canopy, and a stair and
 *     elevator tower climb from there to the UP-NW platforms.
 *   - The UP Northwest: its two main tracks (OSM's, their mean as the centreline, 4.6 m apart) on their own fill, from where
 *     the film's own UP-NW stops (UPNW_END = CLY.d - 240, assets/cab-ride.js) out past Webster Ave, easing over the first
 *     170 m from the film's lat -12.5 onto OSM's line (never inside the film's platforms). The bed's height from the 2022
 *     LiDAR along the track (DSM on the bridges, DTM on the fill), set so that the station's 183.73 m is the film's 5.0 m.
 *     Sides at 1:1.5 (LiDAR cross-sections at two points: the fill is 3.4-3.8 m over the ground beside it, slopes on the
 *     west). Two side platforms (Metra's low ones, 0.3 m) where OSM has today's, with glass shelters under green roofs (the
 *     Commons photos), standing in for the city layer's 6 m boxes (OSM building=roof shelters).
 *   - The viaducts: wherever a street passes under either embankment (the film's GAPS on the UP-N, OSM's streets on the
 *     UP-NW: Cortland, Ashland, Armitage, Elston and Webster on the UP-N; Cortland/Ashland, Armitage and Webster on the
 *     UP-NW), painted steel fascia girders with stiffeners and a railing, stringers under the deck, concrete bridge seats
 *     on the abutments, and bents of steel columns with cap beams at each curb (and Ashland's median), square to the
 *     street. Clearances follow the beds (about 3 m under the girders; ASSUMED depth 1.75 m bed to girder bottom).
 *
 * Coordinates: built in the film's frame (x east, z south, metres from FILM_ORIGIN; y up, 0 the film's ground, taken as
 * 178.7 m NAVD88 so that the bed at the station, 183.73 m, is the film's 5.0 m) and shifted so the group's origin is
 * CLYBOURN_STATION_HOUSE_CENTRE; the builder places it at the centre's offset from `origin`. The film's alignment, the UP-NW
 * centreline, the street crossings, OSM's platforms and shelters: model-library/clybourn-station-house/parts/data.js, made by
 * model-library/clybourn-station-house/refs/make-data.py from the film (film-probe.mjs), OSM and the LiDAR.
 * Measured: the UP-NW's line (OSM), bed (LiDAR, 4.5-5.3 m over the film's ground), streets under it (OSM; under-bed depths
 * 4.6-5.2 m, LiDAR), the platforms' places (OSM). Assumed: the station house and everything on it, the fill's slopes, the
 * girders, bents and their spacing, street widths (as the film's GAPS), platform shelters' size.
 * Sources: model-library/clybourn-station-house/clybourn-station-house.md. Counts: 75,174 triangles (4,294 instances), 24 materials; builds in about 25 ms (userData.counts).
 */
import { DATA } from "./parts/data.js";

export const CLYBOURN_STATION_HOUSE_CENTRE = [-87.668152, 41.917096];   // the CrossTowner GTFS stop
export const CLYBOURN_STATION_HOUSE_GROUND_NAVD88 = 178.7;

const FILM_ORIGIN = DATA.origin, KZ = 111070, FKX = 111320 * Math.cos(FILM_ORIGIN[1] * Math.PI / 180);
const C0 = CLYBOURN_STATION_HOUSE_CENTRE, CX = (C0[0] - FILM_ORIGIN[0]) * FKX, CZ = (FILM_ORIGIN[1] - C0[1]) * KZ;
const CD = DATA.cly.d, LINE = DATA.line, NW = DATA.nw, HALF = DATA.half, NW_STEP = 4;
const smooth = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };

// ---------- the film's line: at(d, lat) -> [x, y (the bed), z], and the UP-NW's: nwAt(s, off) ----------
const at = (d, lat = 0) => {
  const i = Math.max(0, Math.min(LINE.length - 2, Math.floor((d - LINE[0][0]) / (LINE[1][0] - LINE[0][0]))));
  const a = LINE[i], b = LINE[i + 1], t = (d - a[0]) / (b[0] - a[0]);
  const rx = a[4] + (b[4] - a[4]) * t, rz = a[5] + (b[5] - a[5]) * t, n = Math.hypot(rx, rz);
  return [a[1] + (b[1] - a[1]) * t + rx / n * lat, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t + rz / n * lat];
};
const NW_LEN = (NW.length - 1) * NW_STEP;
const nwAt = (s, off = 0) => {
  const i = Math.max(0, Math.min(NW.length - 2, Math.floor(s / NW_STEP))), a = NW[i], b = NW[i + 1], t = s / NW_STEP - i;
  const j0 = NW[Math.max(0, i - 1)], j1 = NW[Math.min(NW.length - 1, i + 2)];
  let tx = j1[0] - j0[0], tz = j1[1] - j0[1]; const n = Math.hypot(tx, tz); tx /= n; tz /= n;
  return [a[0] + (b[0] - a[0]) * t - tz * off, a[2] + (b[2] - a[2]) * t, a[1] + (b[1] - a[1]) * t + tx * off];
};
const nwDir = (s) => { const a = nwAt(s - 1), b = nwAt(s + 1); return Math.atan2(b[2] - a[2], b[0] - a[0]); };

// ---------- the streets under the UP-NW: a gap [s0, s1] with each end's skew k (along per metre right), and its bents ----------
const NW_GAPS = (() => {
  const xs = DATA.nwCross.map((c) => ({ ...c, s: c.j * NW_STEP, half: c.w / 2 / c.sin + 2.5 }));
  const g = [];
  for (const c of xs) {
    const a = c.s - c.half, b = c.s + c.half, l = g[g.length - 1];
    const bents = [c.s - c.w / 2 / c.sin, c.s + c.w / 2 / c.sin, ...(c.w > 18 ? [c.s] : [])].map((u) => [u, c.k]);
    if (l && a <= l.b + 6) { l.b = Math.max(l.b, b); l.kb = c.k; l.bents.push(...bents); }
    else g.push({ a, b, ka: c.k, kb: c.k, bents });
  }
  return g;
})();

export function clybournStationHouseSite(origin = CLYBOURN_STATION_HOUSE_CENTRE) {
  const ox = (C0[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), oz = (origin[1] - C0[1]) * KZ;
  const P = ([x, , z]) => [x - CX + ox, z - CZ + oz];
  const quad = (d0, d1, l0, l1) => [at(d0, l0), at(d1, l0), at(d1, l1), at(d0, l1)].map(P).flat();
  const rings = [quad(CD - 130, CD + 70, -45, 10.4), quad(CD - 10, CD + 72, 10.4, 26)];
  // the UP-NW's fill, 9 m each side of its centre, in 80 m pieces
  for (let s = 0; s < NW_LEN; s += 80) {
    const e = Math.min(NW_LEN, s + 84), r = [];
    for (let u = s; u <= e; u += 8) r.push(P(nwAt(u, 9)));
    for (let u = e; u >= s; u -= 8) r.push(P(nwAt(u, -9)));
    rings.push(r.flat());
  }
  return rings;
}

export function buildClybournStationHouse({ THREE, origin = CLYBOURN_STATION_HOUSE_CENTRE, viaducts = true, upnw = true, house = true, platforms = true, signs = true } = {}) {
  const group = new THREE.Group(); group.name = "clybourn-station-house";
  const inner = new THREE.Group(); inner.position.set(-CX, 0, -CZ); group.add(inner);
  group.position.set((C0[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C0[1]) * KZ);
  const mats = {}, bufs = {};
  const M = (name, o) => (mats[name] ||= new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9, metalness: 0, ...o }));
  // materials: one per look (matte glass and metal for the map: roughness >= 0.5, metalness <= 0.2)
  M("grass", { color: 0x76805a, roughness: 1 }); M("conc", { color: 0x9d9e97, roughness: 0.95 }); M("coping", { color: 0xd2cfc5 });
  M("ballast", { color: 0xb0aaa0, roughness: 1 }); M("girder", { color: 0x44545e, roughness: 0.6, metalness: 0.2 });
  M("soffit", { color: 0x8d8f89, emissive: 0x2a2b28, roughness: 1 }); M("rail", { color: 0xcfd6da, roughness: 0.5, metalness: 0.2 });
  M("tie", { color: 0x3a3632, roughness: 1 }); M("brick", { color: 0x8e4632, roughness: 0.9 }); M("brickDark", { color: 0x5f3024, roughness: 0.9 });
  M("glass", { color: 0x8fb3c2, roughness: 0.5, metalness: 0.1, transparent: true, opacity: 0.5, depthWrite: false });
  M("frame", { color: 0x2b3034, roughness: 0.6, metalness: 0.2 }); M("roof", { color: 0xd9dbd8, roughness: 0.85 });
  M("wood", { color: 0xb98a5a, roughness: 0.8 }); M("paving", { color: 0xa7aaa4 }); M("tactile", { color: 0xe2b923 });
  M("plaza", { color: 0xcbc3b3 }); M("light", { color: 0xfff1d6, emissive: 0xffe2b0, emissiveIntensity: 1.2 });
  M("green", { color: 0x3f6b4c, roughness: 0.8 }); M("leaf", { color: 0x5d8a45, roughness: 1 }); M("trunk", { color: 0x4a3a2c, roughness: 1 });
  M("teal", { color: 0x0b7285, roughness: 0.7 }); M("steel", { color: 0x7d858a, roughness: 0.55, metalness: 0.2 });
  const push = (m, ...ps) => { const b = (bufs[m] ||= []); for (const p of ps) b.push(p[0], p[1], p[2]); };
  const tri = (m, a, b, c) => push(m, a, b, c);
  const quad = (m, a, b, c, d) => { push(m, a, b, c, a, c, d); };
  // a prism on a footprint [[x, z], ...] (convex), from y0 to y1 (numbers, or one per corner)
  const prism = (m, fp, y0, y1, top = true, bottom = false) => {
    const n = fp.length, Y0 = (i) => (Array.isArray(y0) ? y0[i] : y0), Y1 = (i) => (Array.isArray(y1) ? y1[i] : y1);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(m, [fp[i][0], Y0(i), fp[i][1]], [fp[j][0], Y0(j), fp[j][1]], [fp[j][0], Y1(j), fp[j][1]], [fp[i][0], Y1(i), fp[i][1]]); }
    for (let i = 1; i + 1 < n; i++) {
      if (top) tri(m, [fp[0][0], Y1(0), fp[0][1]], [fp[i][0], Y1(i), fp[i][1]], [fp[i + 1][0], Y1(i + 1), fp[i + 1][1]]);
      if (bottom) tri(m, [fp[0][0], Y0(0), fp[0][1]], [fp[i][0], Y0(i), fp[i][1]], [fp[i + 1][0], Y0(i + 1), fp[i + 1][1]]);
    }
  };
  const xz = (p) => [p[0], p[2]];
  const inst = [];                                                  // [material, geometry, [matrix...]]
  const dummy = new THREE.Object3D();
  const place = (list, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1) => { dummy.position.set(x, y, z); dummy.rotation.set(0, ry, 0); dummy.scale.set(sx, sy, sz); dummy.updateMatrix(); list.push(dummy.matrix.clone()); };
  const kit = (m, geom) => { const l = []; inst.push([m, geom, l]); return l; };
  const TIES = kit("tie", new THREE.BoxGeometry(0.24, 0.14, 2.5)), STIFF = kit("girder", new THREE.BoxGeometry(0.14, 1, 0.14));
  const POSTS = kit("frame", new THREE.BoxGeometry(0.06, 1.05, 0.06)), COLS = kit("girder", new THREE.BoxGeometry(0.42, 1, 0.42));
  const RACKS = kit("steel", new THREE.TorusGeometry(0.42, 0.03, 4, 10, Math.PI)), BENCH = kit("wood", new THREE.BoxGeometry(1.8, 0.08, 0.5));
  const POLES = kit("frame", new THREE.CylinderGeometry(0.07, 0.09, 1, 6)), LAMPS = kit("light", new THREE.BoxGeometry(0.7, 0.12, 0.3));
  const TRUNKS = kit("trunk", new THREE.CylinderGeometry(0.12, 0.16, 1, 5)), CROWNS = kit("leaf", new THREE.IcosahedronGeometry(1, 0));
  const STEPS = kit("conc", new THREE.BoxGeometry(1, 0.17, 0.3));

  // ---------- a viaduct over a street: u along the line (P(u, v) -> [x, y, z]), ends u = a + ka v and b + kb v, deck from
  // vL to vR, bents [[u, k]], Y(u) the bed ----------
  const DEPTH = 1.75, DECK = 1.3;
  const viaduct = (P, Y, a, b, ka, kb, vL, vR, bents, sides = [-1, 1]) => {   // sides: which edges get a girder and railing
    const endA = (v) => a + ka * v, endB = (v) => b + kb * v;
    // fascia girders, a little outboard of the fill's edges, on 1 m of bearing at each end
    for (const [v, s] of [[vL - 0.2, -1], [vR + 0.2, 1]].filter(([, s]) => sides.includes(s))) {
      const u0 = endA(v) - 1, u1 = endB(v) + 1, n = Math.max(1, Math.ceil((u1 - u0) / 3));
      for (let i = 0; i < n; i++) {
        const ua = u0 + (u1 - u0) * i / n, ub = u0 + (u1 - u0) * (i + 1) / n;
        const fp = [P(ua, v), P(ub, v), P(ub, v + s * 0.35), P(ua, v + s * 0.35)].map(xz);
        prism("girder", fp, [Y(ua), Y(ub), Y(ub), Y(ua)].map((y) => y - DEPTH), [Y(ua), Y(ub), Y(ub), Y(ua)].map((y) => y + 0.75), true, true);
      }
      for (let u = u0 + 0.9; u < u1 - 0.5; u += 1.8) { const p = P(u, v + s * 0.42); place(STIFF, p[0], Y(u) - DEPTH / 2 + 0.35, p[2], 0, 1, DEPTH + 1.0, 1); }
      // the railing on top
      for (let u = u0 + 0.5; u < u1; u += 2) { const p = P(u, v + s * 0.17); place(POSTS, p[0], Y(u) + 0.75 + 0.52, p[2]); }
      const r0 = P(u0, v + s * 0.17), r1 = P(u1, v + s * 0.17), rr = (p, u, o) => [p[0], Y(u) + 1.28 + o, p[2]];
      const rs = [];
      for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n; rs.push(P(u, v + s * 0.17)); }
      for (let i = 0; i < n; i++) { const ua = u0 + (u1 - u0) * i / n, ub = u0 + (u1 - u0) * (i + 1) / n; quad("frame", rr(rs[i], ua, 0), rr(rs[i + 1], ub, 0), rr(rs[i + 1], ub, 0.07), rr(rs[i], ua, 0.07)); }
      void r0; void r1;
    }
    // stringers under the deck, every 2.4 m across
    for (let v = vL + 1.2; v < vR - 0.6; v += 2.4) {
      const u0 = endA(v), u1 = endB(v), n = Math.max(1, Math.ceil((u1 - u0) / 4));
      for (let i = 0; i < n; i++) {
        const ua = u0 + (u1 - u0) * i / n, ub = u0 + (u1 - u0) * (i + 1) / n;
        prism("girder", [P(ua, v - 0.18), P(ub, v - 0.18), P(ub, v + 0.18), P(ua, v + 0.18)].map(xz), [Y(ua), Y(ub), Y(ub), Y(ua)].map((y) => y - DEPTH + 0.05), [Y(ua), Y(ub), Y(ub), Y(ua)].map((y) => y - DECK), false, true);
      }
    }
    // the bridge seats: a light concrete ledge along each abutment's face
    for (const [e, k, s] of [[a, ka, 1], [b, kb, -1]]) {
      const fp = [P(e + k * (vL - 0.6), vL - 0.6), P(e + k * (vR + 0.6), vR + 0.6), P(e + k * (vR + 0.6) + s * 0.7, vR + 0.6), P(e + k * (vL - 0.6) + s * 0.7, vL - 0.6)].map(xz);
      prism("coping", fp, Y(e) - DEPTH - 0.55, Y(e) - DEPTH, true, true);
    }
    // bents: steel columns at each curb (square to the street) on a cap beam
    for (const [c, k] of bents) {
      if (c < a + 1 || c > b - 1) continue;
      const cu = (v) => c + k * v, n = Math.max(2, Math.round((vR - vL) / 3.6) + 1);
      for (let i = 0; i < n; i++) { const v = vL + 0.6 + (vR - vL - 1.2) * i / (n - 1), p = P(cu(v), v), h = Y(cu(v)) - DEPTH - 0.45; place(COLS, p[0], h / 2, p[2], 0, 1, h, 1); }
      const fp = [P(cu(vL) - 0.35, vL - 0.2), P(cu(vR) - 0.35, vR + 0.2), P(cu(vR) + 0.35, vR + 0.2), P(cu(vL) + 0.35, vL - 0.2)].map(xz);
      prism("girder", fp, Y(c) - DEPTH - 0.45, Y(c) - DEPTH + 0.05, true, true);
    }
  };

  // South of here the two lines' decks touch over Cortland and Ashland, so neither has a girder on the side between them
  const JOINED = CD;

  // ---------- 1. the viaducts under the film's UP-N (its GAPS; the fill and abutments are the film's) ----------
  if (viaducts) {
    const P = (u, v) => at(u, v), Y = (u) => at(u)[1];
    const vL = (u) => Math.min(-15 + 0.9 * Y(u), -10.2);              // (the film's fill edges: assets/cab-ride.js, "the embankments")
    for (const [a, b, k] of DATA.gaps) {
      const c = (a + b) / 2, half = (b - a) / 2 - 2.5;                // (the street's half width along the line, its curbs)
      viaduct(P, Y, a, b, k, k, vL(c), 10, [[c - half, k], [c + half, k], ...(half * 2 / Math.hypot(1, k) > 18 ? [[c, k]] : [])], b < JOINED ? [1] : [-1, 1]);
    }
  }

  // ---------- 2. the UP Northwest: fill, tracks, viaducts ----------
  if (upnw) {
    const TOP = HALF + 3.5, SL = 1.5, Y = (s) => nwAt(s)[1];
    const inGap = (s, v) => NW_GAPS.find((g) => s > g.a + g.ka * v && s < g.b + g.kb * v);
    const runs = []; let s0 = 0;
    for (const g of NW_GAPS) { runs.push([s0, g.a, g]); s0 = g.b; }
    runs.push([s0, NW_LEN, null]);
    for (let r = 0; r < runs.length; r++) {
      const [ra, rb] = runs[r], gA = r > 0 ? runs[r - 1][2] : null, gB = runs[r][2];
      // each edge's own ends, cut on the street's skew
      const ends = (v) => [gA ? gA.b + gA.kb * v : ra, gB ? gB.a + gB.ka * v : rb];
      const strip = (vA, yA, vB, yB, m) => {                         // a strip from (vA, yA(s)) to (vB, yB(s)) between the ends
        const [a0, a1] = ends(vA), [b0, b1] = ends(vB), n = Math.max(1, Math.ceil(Math.max(a1 - a0, b1 - b0) / 4));
        for (let i = 0; i < n; i++) {
          const sa = (t) => a0 + (a1 - a0) * t, sb = (t) => b0 + (b1 - b0) * t, t0 = i / n, t1 = (i + 1) / n;
          const p = (s, v, y) => { const q = nwAt(s, v); return [q[0], y, q[2]]; };
          quad(m, p(sa(t0), vA, yA(sa(t0))), p(sa(t1), vA, yA(sa(t1))), p(sb(t1), vB, yB(sb(t1))), p(sb(t0), vB, yB(sb(t0))));
        }
      };
      const top = (s) => Y(s) - 0.19, foot = (s) => TOP + SL * Y(s);
      strip(-TOP, top, TOP, top, "ballast");
      for (const sg of [-1, 1]) {
        // (near the junction the east side is inside the film's fill: a wall there, so nothing pokes through its top)
        const [e0, e1] = ends(sg * TOP), n = Math.max(1, Math.ceil((e1 - e0) / 4));
        for (let i = 0; i < n; i++) {
          const sa = e0 + (e1 - e0) * i / n, sb = e0 + (e1 - e0) * (i + 1) / n, f = (s) => sg * (TOP + SL * Y(s) * (sg > 0 ? smooth((s - 60) / 120) : 1));
          // (the foot has its own ends, since a street cuts it at another place than the top)
          const foot0 = ends(f(e0))[0], foot1 = Math.max(foot0, ends(f(e1))[1]), fa = foot0 + (foot1 - foot0) * i / n, fb = foot0 + (foot1 - foot0) * (i + 1) / n;
          const A = nwAt(sa, sg * TOP), B = nwAt(sb, sg * TOP), Af = nwAt(fa, f(fa)), Bf = nwAt(fb, f(fb));
          quad(sg > 0 && sa < 150 ? "conc" : "grass", [A[0], top(sa), A[2]], [B[0], top(sb), B[2]], [Bf[0], -0.05, Bf[2]], [Af[0], -0.05, Af[2]]);
        }
      }
      // the abutments facing each street: a concrete face across the fill, from foot to foot
      for (const [g, end, k] of [[gA, "b", gA?.kb], [gB, "a", gB?.ka]]) {
        if (!g) continue;
        const e = g[end], vs = [-foot(e) - 0.5, -TOP, TOP, foot(e) + 0.5], ys = [-0.05, top(e), top(e), -0.05];
        for (let i = 0; i < 3; i++) {
          const pa = nwAt(e + k * vs[i], vs[i]), pb = nwAt(e + k * vs[i + 1], vs[i + 1]);
          quad("conc", [pa[0], -0.05, pa[2]], [pb[0], -0.05, pb[2]], [pb[0], ys[i + 1], pb[2]], [pa[0], ys[i], pa[2]]);
        }
      }
    }
    // the decks over the streets: the soffit and the ballast across
    for (const g of NW_GAPS) {
      const n = Math.ceil((g.b - g.a) / 3);
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n, s = (t, v) => (g.a + g.ka * v) + ((g.b + g.kb * v) - (g.a + g.ka * v)) * t;
        const q = (t, v, dy) => { const p = nwAt(s(t, v), v); return [p[0], Y(s(t, v)) + dy, p[2]]; };
        quad("soffit", q(t0, -TOP, -DECK), q(t1, -TOP, -DECK), q(t1, TOP, -DECK), q(t0, TOP, -DECK));
        quad("ballast", q(t0, -TOP, -0.19), q(t1, -TOP, -0.19), q(t1, TOP, -0.19), q(t0, TOP, -0.19));
      }
      if (viaducts) viaduct((u, v) => nwAt(u, v), Y, g.a, g.b, g.ka, g.kb, -TOP, TOP, g.bents, g.b < JOINED - DATA.D0 ? [-1] : [-1, 1]);
    }
    // the tracks: two, HALF either side of the centre (rails as thin boxes, ties every 0.65 m)
    for (const off of [-HALF, HALF]) {
      for (const r of [-0.7175, 0.7175]) {
        const n = Math.ceil(NW_LEN / 4);
        for (let i = 0; i < n; i++) {
          const sa = NW_LEN * i / n, sb = NW_LEN * (i + 1) / n, A = nwAt(sa, off + r), B = nwAt(sb, off + r), A2 = nwAt(sa, off + r + 0.07), B2 = nwAt(sb, off + r + 0.07);
          prism("rail", [[A[0], A[2]], [B[0], B[2]], [B2[0], B2[2]], [A2[0], A2[2]]], [A[1], B[1], B[1], A[1]].map((y) => y + 0.0), [A[1], B[1], B[1], A[1]].map((y) => y + 0.16));
        }
      }
      for (let s = 0.3; s < NW_LEN; s += 0.65) { const p = nwAt(s, off); place(TIES, p[0], p[1] - 0.04, p[2], -nwDir(s)); }
    }
  }

  // ---------- 3. the UP-NW's platforms, where OSM has today's (s from the film's d: s ~ d - D0), with shelters ----------
  const SP0 = CD - 58 - DATA.D0, SP1 = CD + 40 - DATA.D0;           // (between the Ashland and Armitage bridges)
  if (upnw && platforms) {
    for (const sg of [1, -1]) {
      const v0 = sg * (HALF + 1.6), v1 = sg * (HALF + 1.6 + (sg > 0 ? 5 : 4)), n = Math.ceil((SP1 - SP0) / 4);
      for (let i = 0; i < n; i++) {
        const sa = SP0 + (SP1 - SP0) * i / n, sb = SP0 + (SP1 - SP0) * (i + 1) / n;
        const fp = [nwAt(sa, v0), nwAt(sb, v0), nwAt(sb, v1), nwAt(sa, v1)];
        prism("paving", fp.map(xz), fp.map((p) => p[1] - 0.2), fp.map((p) => p[1] + 0.3));
        const ed = [nwAt(sa, v0), nwAt(sb, v0), nwAt(sb, v0 + sg * 0.6), nwAt(sa, v0 + sg * 0.6)];
        prism("tactile", ed.map(xz), ed.map((p) => p[1] + 0.3), ed.map((p) => p[1] + 0.31));
      }
      // glass shelters with green hipped roofs, and lights
      for (const s of [SP0 + 30, SP0 + 62]) {
        const vA = v1 - sg * 0.4, vB = vA - sg * 2.3, y0 = nwAt(s)[1] + 0.3;
        const fp = [nwAt(s - 3, vA), nwAt(s + 3, vA), nwAt(s + 3, vB), nwAt(s - 3, vB)].map(xz);
        prism("glass", fp, y0, y0 + 2.4, false);
        for (const p of fp) place(POLES, p[0], y0 + 1.25, p[1], 0, 0.8, 2.5, 0.8);
        const ro = [nwAt(s - 3.3, vA + sg * 0.3), nwAt(s + 3.3, vA + sg * 0.3), nwAt(s + 3.3, vB - sg * 0.5), nwAt(s - 3.3, vB - sg * 0.5)].map(xz);
        const rc = [nwAt(s - 1.8, (vA + vB) / 2), nwAt(s + 1.8, (vA + vB) / 2)].map(xz);
        const R = (p, y) => [p[0], y, p[1]], yr = y0 + 2.5, yt = y0 + 3.3;
        quad("green", R(ro[0], yr), R(ro[1], yr), R(rc[1], yt), R(rc[0], yt)); quad("green", R(ro[2], yr), R(ro[3], yr), R(rc[0], yt), R(rc[1], yt));
        tri("green", R(ro[1], yr), R(ro[2], yr), R(rc[1], yt)); tri("green", R(ro[3], yr), R(ro[0], yr), R(rc[0], yt));
        const b = nwAt(s, (vA + vB) / 2); place(BENCH, b[0], y0 + 0.45, b[2], -nwDir(s), 1.6, 1, 1);
      }
      for (let s = SP0 + 6; s < SP1; s += 18) { const p = nwAt(s, v1 - sg * 0.5); place(POLES, p[0], p[1] + 0.3 + 2.6, p[2], 0, 1, 5.2, 1); place(LAMPS, p[0], p[1] + 5.55, p[2], -nwDir(s)); }
    }
  }

  // ---------- 4. the station house, on Ashland's side (a local square frame at the elevator) ----------
  if (house) {
    const D_LIFT = CD + 20.5, o = at(D_LIFT), o2 = at(D_LIFT + 1), tx = o2[0] - o[0], tz = o2[2] - o[2], tn = Math.hypot(tx, tz);
    const T = [tx / tn, tz / tn], Rv = [-T[1], T[0]];                 // (along the line; to its right, east)
    const L = (u, v) => [o[0] + T[0] * u + Rv[0] * v, o[2] + T[1] * u + Rv[1] * v];   // u from the elevator, v from the line's centre
    const ry = -Math.atan2(T[1], T[0]);
    const PLAT_Y = at(D_LIFT)[1] + 1.1;                               // the film's platforms (PLAT_UP)
    // Ashland Ave's west sidewalk (OSM way 769465866) less 1.2 m: the house's street face
    const face = (u) => { const d = u + 20.5; return (d < 17 ? 15.3 + (d - 6) * 0.245 : 18 + (d - 17) * 0.115) - 1.2; };
    const W0 = 10.35, U0 = -12.5, U1 = 15.5;                          // (the fill's wall is at 10; the lobby from d+8 to d+36)
    const box = (m, u0, u1, v0, v1, y0, y1, top = true) => prism(m, [L(u0, v0), L(u1, v0), L(u1, v1), L(u0, v1)], y0, y1, top);
    const H = 7.2;
    // the lobby: brick plinth, piers and parapet, glass between, a roof slab overhanging the street
    const fpL = [L(U0, W0), L(U1, W0), L(U1, face(U1)), L(U0, face(U0))];
    prism("glass", fpL, 0.6, H - 0.5, false);
    prism("brick", fpL, 0, 0.6);
    prism("roof", [L(U0 - 0.3, W0), L(U1 + 1.2, W0), L(U1 + 1.2, face(U1 + 1.2) + 1.6), L(U0 - 0.3, face(U0 - 0.3) + 1.6)], H - 0.5, H);
    prism("brickDark", [L(U0 - 0.3, W0), L(U1 + 1.2, W0), L(U1 + 1.2, face(U1 + 1.2) + 1.6), L(U0 - 0.3, face(U0 - 0.3) + 1.6)], H, H + 0.45, true);
    for (let u = U0; u <= U1 + 0.01; u += 4) box("brick", u - 0.3, u + 0.3, face(u) - 0.5, face(u) + 0.05, 0, H - 0.5);
    for (let v = W0 + 2; v < face(U1) - 0.5; v += 2.5) box("brick", U1 - 0.5, U1 + 0.05, v - 0.25, v + 0.25, 0, H - 0.5);
    box("light", U0 + 0.5, U1 - 0.5, W0 + 0.4, face(U1) - 1.6, H - 0.62, H - 0.55);   // (a lit ceiling, seen through the glass)
    // the stair up inside the glass, along the fill's wall: from the street at the north end to the platform's level by the tower
    const NST = Math.ceil(PLAT_Y / 0.17);
    for (let i = 0; i < NST; i++) { const u = U1 - 1.2 - i * 0.29, p = L(u, W0 + 1.0); place(STEPS, p[0], (i + 0.5) * PLAT_Y / NST, p[1], ry + Math.PI / 2, 1.5, 1, 1); }
    // the tower: brick, with the elevator; its top above the platform
    box("brick", -3.6, 1.6, W0 - 0.05, 13.8, 0, PLAT_Y + 4.6);        // (5 cm proud of the roof's back edge: in one plane they flickered)
    box("glass", -2.6, 0.6, 13.84, 14.0, 1.0, PLAT_Y + 3.4, false);
    // the bridge onto the east platform through its parapet (the film's PLAT_OUT, 8.6): a glazed vestibule
    box("paving", -1.1, 1.1, 8.3, W0, PLAT_Y - 0.25, PLAT_Y);
    box("glass", -1.1, 1.1, 8.3, W0, PLAT_Y, PLAT_Y + 2.6, false);
    box("roof", -1.4, 1.4, 8.1, W0, PLAT_Y + 2.6, PLAT_Y + 2.85);
    // the entrance canopy at the south end, on slender posts, lit underneath
    const CU0 = U0 - 9;
    prism("roof", [L(CU0, W0), L(U0, W0), L(U0, face(U0) + 2.2), L(CU0, face(CU0) + 2.2)], 4.3, 4.55, true);
    prism("light", [L(CU0 + 0.5, W0 + 0.6), L(U0, W0 + 0.6), L(U0, face(U0) + 1.6), L(CU0 + 0.5, face(CU0) + 1.6)], 4.27, 4.29, true);
    for (const u of [CU0 + 0.6, CU0 + 4.8]) { const p = L(u, face(u) + 1.6); place(POLES, p[0], 2.15, p[1], 0, 1.2, 4.3, 1.2); }
    prism("plaza", [L(CU0 - 2, W0), L(U1 + 30, W0), L(U1 + 30, face(U1 + 30) + 1.25), L(CU0 - 2, face(CU0 - 2) + 1.25)], -0.02, 0.04, true);
    // the plaza north of it: a covered bike shelter, trees in planters, benches, lights
    const BU0 = U1 + 4, BU1 = U1 + 16;
    box("roof", BU0, BU1, W0 + 0.2, W0 + 3.2, 2.6, 2.75); box("green", BU0, BU1, W0 + 0.2, W0 + 3.2, 2.75, 2.8);
    for (const u of [BU0 + 0.3, (BU0 + BU1) / 2, BU1 - 0.3]) { const p = L(u, W0 + 3.0); place(POLES, p[0], 1.3, p[1], 0, 0.8, 2.6, 0.8); }
    for (let u = BU0 + 0.8; u < BU1 - 0.5; u += 0.9) { const p = L(u, W0 + 1.6); place(RACKS, p[0], 0.05, p[1], ry + Math.PI / 2, 1, 1.6, 1); }
    for (const [u, dv] of [[U1 + 19, 1.4], [U1 + 24, 1.8], [U1 + 28.5, 2.3]]) {
      const v = W0 + dv + 1.2, p = L(u, v);
      box("conc", u - 0.9, u + 0.9, v - 0.9, v + 0.9, 0, 0.5);
      place(TRUNKS, p[0], 1.6, p[1], 0, 1, 2.2, 1); place(CROWNS, p[0], 3.6, p[1], 0, 1.9, 1.6, 1.9);
      const b = L(u - 2.2, v); place(BENCH, b[0], 0.45, b[1], ry, 1, 1, 1);
    }
    for (const u of [CU0 - 1, U1 + 21.5, U1 + 27]) { const p = L(u, face(u) + 0.9); place(POLES, p[0], 2.5, p[1], 0, 1, 5, 1); place(LAMPS, p[0], 5.05, p[1], ry); }
    // the west platform's glass elevator, down to the tunnel (the film's CLY.bridge at d + 18), and the tunnel's west portal
    {
      const fp = [at(CD + 18.8, -4.3), at(CD + 21.2, -4.3), at(CD + 21.2, -6.9), at(CD + 18.8, -6.9)].map(xz);
      prism("glass", fp, PLAT_Y, PLAT_Y + 3.2, false); prism("frame", fp, PLAT_Y + 3.2, PLAT_Y + 3.45);
      const pp = [at(CD + 14, -15.2), at(CD + 22, -15.2), at(CD + 22, -19.5), at(CD + 14, -19.5)].map(xz);
      prism("brick", [at(CD + 14, -14.9), at(CD + 22, -14.9), at(CD + 22, -15.3), at(CD + 14, -15.3)].map(xz), 0, 3.4);
      prism("roof", pp, 3.0, 3.25);
      prism("light", [at(CD + 14.5, -15.4), at(CD + 21.5, -15.4), at(CD + 21.5, -19), at(CD + 14.5, -19)].map(xz), 2.97, 2.99);
      for (const d of [CD + 14.4, CD + 21.6]) { const p = at(d, -19.3); place(POLES, p[0], 1.5, p[2], 0, 1, 3, 1); }
      // to the UP-NW's east platform: a stair along the fill and a glass elevator tower
      if (upnw && platforms) {
        const s = CD + 18 - DATA.D0, v = HALF + 1.6 + 5 + 0.2, y = nwAt(s)[1] + 0.3;
        const fp2 = [nwAt(s - 1.5, v), nwAt(s + 1.5, v), nwAt(s + 1.5, v + 2.8), nwAt(s - 1.5, v + 2.8)].map(xz);
        prism("brick", fp2, 0, y + 3.6); prism("glass", [nwAt(s - 1.2, v + 2.8), nwAt(s + 1.2, v + 2.8), nwAt(s + 1.2, v + 3.0), nwAt(s - 1.2, v + 3.0)].map(xz), 0.8, y + 3, false);
        for (let i = 0; i < 30; i++) { const p = nwAt(s + 2.4 + i * 0.29, v + 1.0); place(STEPS, p[0], y - (i + 0.5) * y / 30, p[2], -nwDir(s) + Math.PI / 2, 1.6, 1, 1); }
      }
    }
    // signs: CrossTowner's teal, "Clybourn" on the tower (east and south) and over the entrance
    if (signs && typeof document !== "undefined") {
      const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 256;
      const c = cv.getContext("2d"); c.fillStyle = "#0B7285"; c.fillRect(0, 0, 1024, 256);
      c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 150px Helvetica, Arial, sans-serif"; c.fillText("Clybourn", 512, 112);
      c.font = "500 44px Helvetica, Arial, sans-serif"; c.fillText("CrossTowner  ·  Metra UP-N  ·  UP-NW", 512, 214);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const sm = (mats.sign = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.25 }));
      const plane = (w, h, p, rot, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), sm); m.position.set(p[0], y, p[1]); m.rotation.y = rot; inner.add(m); };
      plane(4.6, 1.15, L(-1, 13.86), ry + Math.PI / 2, PLAT_Y + 3.6);          // (facing Ashland)
      plane(2.6, 0.65, L(-3.66, 12.0), ry + Math.PI, PLAT_Y + 3.6);             // (facing south)
      plane(5.2, 1.3, L(CU0 - 0.02, (W0 + face(CU0) + 2.2) / 2), ry + Math.PI, 4.95);   // (over the entrance canopy, facing Cortland)
      const pole = L(CU0 - 0.02, (W0 + face(CU0) + 2.2) / 2); void pole;
      box("teal", CU0 - 0.06, CU0 + 0.02, W0 + 1.2, face(CU0) + 1.0, 4.55, 5.65);
    }
  }

  // ---------- the meshes: one per material, and the instanced parts ----------
  let tris = 0;
  for (const [name, arr] of Object.entries(bufs)) {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(arr);
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mats[name]); m.name = `clybourn-${name}`; inner.add(m); tris += arr.length / 9;
  }
  for (const [name, geom, list] of inst) {
    if (!list.length) continue;
    const im = new THREE.InstancedMesh(geom, mats[name], list.length);
    list.forEach((mx, i) => im.setMatrixAt(i, mx)); im.instanceMatrix.needsUpdate = true; im.name = `clybourn-${name}-inst`;
    inner.add(im); tris += list.length * (geom.index ? geom.index.count : geom.attributes.position.count) / 3;
  }
  const used = new Set(inner.children.map((m) => m.material));
  group.userData.counts = { triangles: Math.round(tris), materials: used.size };
  return group;
}
