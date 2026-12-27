// CTA's rebuilt Berwyn station on the Red Line (5300 N, 1200 W), opened July 20, 2025: the main stationhouse on the south side of
// Berwyn Ave, with its round column under a dark corner canopy, the auxiliary exit across the street, and the platform above.
// Built on rpm-kit (its sections, platform, canopy, stairs and materials); everything below is in the kit's metres, x north along
// the line and z east of its axis, y = 0 the street. Sources and notes: rpm-berwyn.md.
//
// MEASURED: the plan of both houses (CTA's plan boards 5 and 6, checked against OpenStreetMap's outlines), the stairs, escalator and
//   elevator (OpenStreetMap), the canopy's ends (2025 aerial), curbs and crosswalk (plan boards).
// SCALED off CTA's renderings, 10-15%: the round column's radius, the canopy's height and depth, walls, doors, gates.
// ASSUMED: deck height (the kit's), the interiors, where the two mosaics hang, the yard fence, street furniture, people.
// The round column stands in for one pier only, the west one at s 46.6 (kit x 30, z -6.4). Its east twin is a normal pier.
// COUNTS: 49,569 triangles with people (26,949 without), 28 materials.

import { rpmKit, sectionFrame, crossDims, RPM_STATIONS, RPM_PIERS } from "../rpm-kit/rpm-kit.js";

export const RPM_BERWYN_CENTRE = RPM_STATIONS.berwyn.centre;
export const RPM_BERWYN_BBOX = [-87.65895, 41.97717, -87.65845, 41.97929];   // [west, south, east, north]

// the two houses' outlines, [x, z]
const HOUSE = [[31.2, 4.3], [31.2, 3.4], [29.9, -1.2], [27.6, -1.2], [25.6, -10], [17.2, -10], [17.2, -11.1], [2.7, -11.1], [2.7, -5.4], [0.6, -4.3], [-2.2, -2.6], [-5.6, -1.6],
  [-11.9, -1.5], [-11.9, 0.95], [-20.4, 0.95], [-20.4, 6.9], [28.4, 6.9], [28.4, 4.3]];
const EXIT = [[52.9, -11.1], [58.9, -11.1], [66.5, -4.6], [70.3, -4.6], [74.2, -0.95], [81.7, -0.95], [81.7, 6.9], [52.2, 6.9], [52.9, -1.4], [54, -1.4], [54, -10.2], [52.9, -10.2]];
const CANOPY = [[31.35, 3.35], [34.6, -11.1], [25.35, -11.1], [25.6, -10], [27.6, -1.2], [29.9, -1.2], [31.2, 3.4]];
const COLUMN_S = 46.6, SW = 0.14, H = 4.25, HX = 4.1, CEIL = 3.4;                // sidewalk, wall heights, the corner canopy's ceiling

const toScene = (origin) => { const f = sectionFrame("berwyn", origin), c = Math.cos(f.rotationY), s = Math.sin(f.rotationY); return ([x, z]) => [f.position[0] + x * c + z * s, f.position[2] - x * s + z * c]; };
export function rpmBerwynSite(origin = RPM_BERWYN_CENTRE) { return [[-68.7, -11.3], [164.2, -11.3], [164.2, 11.3], [-68.7, 11.3]].map(toScene(origin)); }
export function rpmBerwynBuildingFootprints(origin = RPM_BERWYN_CENTRE) { const P = toScene(origin); return [HOUSE, EXIT].map((r) => [...r, r[0]].flatMap(P)); }   // closed rings, [x0, z0, x1, z1, ...]

export function buildRpmBerwyn({ THREE, origin = RPM_BERWYN_CENTRE, ground = false, people = true }) {
  const K = rpmKit({ THREE, seed: 53 }), { D, M, place } = K, f = sectionFrame("berwyn", origin), st = RPM_STATIONS.berwyn, c = crossDims("berwyn"), S = new THREE.Group();
  const V = (p) => new THREE.Vector2(p[0], p[1]), xc = f.x(COLUMN_S), zc = c.zc, add = (g, x, y, z, r) => S.add(place(g, x, y, z, r));

  // in the shade of the line the white panels and ceilings would go grey: a little of the light that bounces off the pavement (this kit's own copy)
  Object.assign(M.white, { emissive: new THREE.Color("#ffffff"), emissiveMap: M.white.map, emissiveIntensity: 0.16 });
  const ceiling = M.soffitWhite.clone(); ceiling.name = "rpm-ceiling"; ceiling.emissiveIntensity = 0.42;

  // ---- the line, less the pair with the round column ----
  S.add(K.section("berwyn", { ground, skipPiers: [COLUMN_S] }));
  add(K.pier(), xc, 0, zc);

  // ======== helpers ========
  // a flat or sloping sheet over an outline, with holes; y a number or a function of (x, z)
  function sheet(b, k, ring, y, tile = 2, holes = []) {
    const flip = THREE.ShapeUtils.isClockWise(ring.map(V)) ? ring.slice().reverse() : ring, hs = holes.map((h) => (THREE.ShapeUtils.isClockWise(h.map(V)) ? h : h.slice().reverse()));
    const pts = [flip, ...hs].flat(), at = (i) => [pts[i][0], typeof y === "function" ? y(pts[i][0], pts[i][1]) : y, pts[i][1]], uv = (i) => [pts[i][0] / tile, pts[i][1] / tile];
    for (const [p, q, r] of THREE.ShapeUtils.triangulateShape(flip.map(V), hs.map((h) => h.map(V)))) b.tri(k, at(r), at(q), at(p), [uv(r), uv(q), uv(p)]);
  }
  const circle = (x, z, r, n = 40) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 2 * Math.PI) * r, z + Math.sin(i / n * 2 * Math.PI) * r]);
  function offset(ring, d) {                                      // moved d outwards, corners mitred
    const n = ring.length, sg = THREE.ShapeUtils.area(ring.map(V)) > 0 ? 1 : -1;
    const N = ring.map((p, i) => { const q = ring[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [sg * (q[1] - p[1]) / l, -sg * (q[0] - p[0]) / l]; });
    return ring.map((p, i) => { const a = N[(i + n - 1) % n], e = N[i], k = d / (1 + a[0] * e[0] + a[1] * e[1]); return [p[0] + (a[0] + e[0]) * k, p[1] + (a[1] + e[1]) * k]; });
  }
  const strip = (b, k, p, q, y0, y1, tu = 1, tv = 1, v0 = 0) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); b.quad(k, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 1, [[0, (y0 - v0) / tv], [L / tu, (y0 - v0) / tv], [L / tu, (y1 - v0) / tv], [0, (y1 - v0) / tv]]); };
  // where something with its front on z = 0 goes, to stand on the line p to q facing the side given by out
  const front = (p, q, out) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); let n = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; if (n[0] * out[0] + n[1] * out[1] < 0) n = [-n[0], -n[1]]; return { x: (p[0] + q[0]) / 2, z: (p[1] + q[1]) / 2, r: Math.atan2(n[0], n[1]), l, n }; };
  // a house of glazed panels: open: { edge: the height its opening reaches }
  function house(name, ring, h, open = {}) {
    const b = K.builder(name), n = ring.length, g = SW + 0.42, top = h - 0.16, tw = D.panelW * 4, th = D.panelH * 8, o = offset(ring, 0.03), i2 = offset(ring, -0.3), roof = h - 0.36;
    for (let i = 0; i < n; i++) {
      const p = ring[i], q = ring[(i + 1) % n], j = (i + 1) % n;
      if (open[i] === undefined) { strip(b, M.granite, p, q, 0, g); strip(b, M.white, p, q, g, top, tw, th, g); } else strip(b, M.white, p, q, open[i], top, tw, th, g);
      strip(b, M.black, o[i], o[j], top, h); strip(b, M.black, i2[i], i2[j], roof, h);
      b.quad(M.black, [o[i][0], h, o[i][1]], [o[j][0], h, o[j][1]], [i2[j][0], h, i2[j][1]], [i2[i][0], h, i2[i][1]]); b.quad(M.black, [o[i][0], top, o[i][1]], [o[j][0], top, o[j][1]], [q[0], top, q[1]], [p[0], top, p[1]]);
    }
    sheet(b, M.roof, i2, roof, 2.4); sheet(b, M.terrazzo, offset(ring, -0.04), SW + 0.01, 2); sheet(b, ceiling, offset(ring, -0.04), CEIL + 0.02, 2);
    return b;
  }
  // white panels in black frames under a flight or an escalator, over the street
  function underside(x0, y0, x1, y1, half, pitch = 2.3) {
    const b = K.builder("underside"), n = Math.max(1, Math.round(Math.abs(x1 - x0) / pitch)), at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    for (let i = 0; i < n; i++) { const p = at((i + 0.05) / n), q = at((i + 0.95) / n), e = 0.12;
      b.quad(M.soffitWhite, [p[0], p[1], -half], [q[0], q[1], -half], [q[0], q[1], half], [p[0], p[1], half]);
      for (const s of [-1, 1]) b.quad(M.black, [p[0], p[1] - 0.02, s * half], [q[0], q[1] - 0.02, s * half], [q[0], q[1] + e, s * half], [p[0], p[1] + e, s * half]);
      for (const r of [p, q]) b.quad(M.black, [r[0], r[1] - 0.02, -half], [r[0], r[1] - 0.02, half], [r[0], r[1] + e, half], [r[0], r[1] + e, -half]); }
    for (const s of [-1, 1]) { const p = at(0), q = at(1); b.rod(M.black, [p[0], p[1] + 0.2, s * (half - 0.25)], [q[0], q[1] + 0.2, s * (half - 0.25)], 0.07, 4); }
    return b.done();
  }

  // ======== the platform and its canopy ========
  const [pa, pb] = st.platform, pm = (pa + pb) / 2, [ca, cb] = st.canopy, cm = (ca + cb) / 2, el = st.elevator;
  const wells = [[-20.9, -11.5, "x-"], [23.4, 32.9, "x+"], [49, 58, "x-"], [81.5, 90.3, "x+"]];
  const canopy = K.canopy({ name: "Berwyn", length: cb - ca, split: [...wells, [el - 2.6, el + 2.6]].map(([a, e]) => [a - 0.4 - cm, e + 0.4 - cm]), units: [-32.7 - cm] }), cols = canopy.userData.columns.map((x) => x + cm);
  const clear = (x, r) => !wells.some(([a, e]) => x > a - r && x < e + r) && Math.abs(x - el) > 2.2 + r, mids = cols.slice(1).map((x, i) => (x + cols[i]) / 2).filter((x) => clear(x, 2.4));
  const pick = (want) => [...new Set(want.map((w) => mids.reduce((p, q) => (Math.abs(q - w) < Math.abs(p - w) ? q : p))))];
  const wind = pick([-28, 40, 70, 100, 118]), seats = pick([-5, 14, 45, 65, 75, 107]).filter((x) => !wind.includes(x));
  add(K.platform({ length: pb - pa, width: c.platformWidth, gap: c.gap, name: st.name, address: st.address, openings: wells.map(([a, e, o]) => [a - pm, e - pm, -1.02, 1.02, o]),
    windbreaks: wind.map((x) => x - pm), benches: seats.map((x) => x - pm), signs: [-27, -5, 14, 42, 66, 100, 119].map((x) => x - pm), trackers: [-8, 44, 97].map((x) => x - pm) }), pm, D.deck, 0);
  add(canopy, cm, D.surface, 0);
  const cap = D.surface - 0.32;
  add(K.stairs({ walls: 2.6, cap }), -3, SW, 0, Math.PI).scale.y = (D.surface - SW) / D.surface;
  add(K.escalator({ walls: 2.7, cap }), 14, SW, 0).scale.y = (D.surface - SW) / D.surface;
  add(K.stairs({ walls: 2.6, cap, slope: 0.72, landing: 1.2 }), 63.4, SW, 0, Math.PI).scale.y = (D.surface - SW) / D.surface;
  add(K.stairs({ walls: 2.6, cap, slope: 0.645, landing: 1.5 }), 74.1, SW, 0).scale.y = (D.surface - SW) / D.surface;
  add(K.elevator({ doors: ["x+", "x+"] }), el, 0, 0);
  add(underside(24.8, 4.58, 31.6, 8.45, 1.25), 0, 0, 0); add(underside(55, 4.62, 49.4, 8.62, 1.25), 0, 0, 0);

  // ======== the main stationhouse ========
  const doors = front(HOUSE[3], HOUSE[4], [1, -0.2]);
  { const b = house("house", HOUSE, H, { 3: CEIL }), x = 9.5;
    b.box(M.white, x - 0.12, x, SW, CEIL, -10.9, -2.4, 2.2, "y-y+");                                            // the corridor wall that carries the mosaic
    for (const [lx, z0, z1] of [[12.5, -9, -3], [16, -9, -3], [19.5, -8.5, -2.5], [23, -8, -2.5]]) b.box(M.light, lx - 0.06, lx + 0.06, CEIL - 0.04, CEIL + 0.01, z0, z1, 1, "y+");
    S.add(b.done());
    add(K.artPanel({ key: "lozano-1", width: 4.6, height: 1.7, motif: "shards", palette: ["#1f6f8b", "#e2a63a", "#c8452f", "#5c8d4e", "#f0e3c4", "#4b3b73"], seed: 11 }), x + 0.01, 1.25, -6.6, Math.PI / 2);
    add(K.turnstiles({ n: 5 }), 18.4, SW, -5.8, Math.PI / 2); add(K.kiosk(), 21.4, SW, 2.6); add(K.farecardMachines({ n: 3 }), 21.6, SW, -9.5);
  }
  add(K.storefront({ bays: [{ w: 0.42 }, { w: 2.1, door: true }, { w: 0.8, solid: true }, { w: 2.1, door: true }, { w: 0.8, solid: true }, { w: 2.1, door: true }, { w: doors.l - 8.32 }], height: CEIL - SW }), doors.x, SW + 0.012, doors.z, doors.r);
  { const t = [Math.cos(doors.r), -Math.sin(doors.r)], u = -0.1; add(K.nameSign({ name: st.name, width: 1.6 }), doors.x + t[0] * u + doors.n[0] * 0.12, SW + 2.98, doors.z + t[1] * u + doors.n[1] * 0.12, doors.r); }

  // ======== the corner canopy and the round column ========
  { const b = K.builder("corner-canopy"), hole = circle(xc, -zc, 1.36), top = (x, z) => 4.0 + 0.24 * (3.4 - z) / 14.5, lip = CEIL - 0.1, C = CANOPY;
    sheet(b, ceiling, C, CEIL, 2, [hole]); sheet(b, M.black, C, top, 2, [circle(xc, -zc, 1.04)]);
    for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) { const [p, q] = [C[i], C[j]]; b.quad(M.black, [p[0], lip, p[1]], [q[0], lip, q[1]], [q[0], top(...q), q[1]], [p[0], top(...p), p[1]]); }
    const inn = offset(C, -0.16); for (const [i, j] of [[0, 1], [1, 2]]) { strip(b, M.black, inn[i], inn[j], lip, CEIL); b.quad(M.black, [C[i][0], lip, C[i][1]], [C[j][0], lip, C[j][1]], [inn[j][0], lip, inn[j][1]], [inn[i][0], lip, inn[i][1]]); }
    for (let i = 0; i < 40; i++) { const [p, q] = [hole[i], hole[(i + 1) % 40]]; strip(b, M.under, p, q, CEIL, CEIL + 0.35); } sheet(b, M.under, hole, CEIL + 0.35, 1);       // the ceiling's round opening
    for (let i = 0; i < 40; i++) { const a = (r, k) => { const t = k / 40 * 2 * Math.PI; return [xc + Math.cos(t) * r, CEIL - 0.015, -zc + Math.sin(t) * r]; }; b.quad(M.stainless, a(1.36, i), a(1.36, i + 1), a(1.42, i + 1), a(1.42, i)); }
    // linear lights, each on a ray from the column out to half a metre short of the edge
    for (let i = 0; i < 18; i++) { const t = (i + 0.5) / 18 * 2 * Math.PI, d = [Math.cos(t), Math.sin(t)]; let far = 1e9;
      for (let e = 0; e < C.length; e++) { const p = C[e], q = C[(e + 1) % C.length], ex = q[0] - p[0], ez = q[1] - p[1], det = d[0] * ez - d[1] * ex; if (Math.abs(det) < 1e-9) continue;
        const wx = p[0] - xc, wz = p[1] + zc, r = (wx * ez - wz * ex) / det, u = (wx * d[1] - wz * d[0]) / det; if (r > 0 && u >= 0 && u <= 1) far = Math.min(far, r); }
      const r0 = i % 2 ? 1.75 : 2.05, r1 = Math.min(far - 0.5, r0 + 5.2); if (r1 - r0 < 0.5) continue; const w = 0.055, y = CEIL - 0.03, at = (r, s) => [xc + d[0] * r - d[1] * s * w, y, -zc + d[1] * r + d[0] * s * w];
      b.quad(M.light, at(r0, 1), at(r1, 1), at(r1, -1), at(r0, -1)); for (const s of [-1, 1]) { const p = at(r0, s), q = at(r1, s); b.quad(M.light, p, q, [q[0], CEIL, q[2]], [p[0], CEIL, p[2]]); } }
    S.add(b.done());
    // the shaft runs straight up through the opening; over the canopy it flares into a cap across the girder
    const shaft = 4.08; add(K.roundPier({ height: shaft, flare: 0 }), xc, 0, -zc);
    const cb2 = K.builder("round-cap"), n = 32, y1 = D.soffit - 0.12, ring = (k) => Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n * 2 * Math.PI, cx = Math.cos(t), cz = Math.sin(t), hx = D.column / 2 + 0.35, hz = D.capWidth / 2, r = Math.min(hx / Math.abs(cx), hz / Math.abs(cz)); return [cx + (cx * r - cx) * k, cz + (cz * r - cz) * k]; });
    const A = ring(0), Z = ring(1), lay = [[A, shaft - 0.05], [Z, y1 - 0.2], [Z, y1]]; for (let l = 0; l < 2; l++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, [R, y] = lay[l], [T, Y] = lay[l + 1]; cb2.quad(M.pier, [R[j][0], y, R[j][1]], [R[i][0], y, R[i][1]], [T[i][0], Y, T[i][1]], [T[j][0], Y, T[j][1]], 4); }
    sheet(cb2, M.pier, Z, y1, 4); for (const s of [-1, 1]) cb2.box(M.under, -0.4, 0.4, y1 - 0.001, D.soffit, s * 1.2 - 0.35, s * 1.2 + 0.35, 1, "y-y+");
    add(cb2.done(), xc, 0, -zc);
  }

  // ======== the auxiliary exit, across Berwyn Ave ========
  const gate = front(EXIT[9], EXIT[10], [-1, 0]), GH = 3.0;
  { const b = house("exit", EXIT, HX, { 9: GH + SW });
    b.box(M.white, 60, 60.12, SW, CEIL, 1.5, 6.8, 2.2, "y-y+"); for (const x of [56, 59]) b.box(M.light, x - 0.06, x + 0.06, CEIL - 0.04, CEIL + 0.01, -7.5, -1.5, 1, "y+");
    // its dark canopy: from the fin over the gates and along the white wall
    const C = [[52, -10.15], [51.35, 5], [52.33, 5], [52.9, -1.4], [54, -1.4], [54, -10.15]], y0 = GH + SW, y1 = 3.88; sheet(b, ceiling, C, y0, 2); sheet(b, M.black, C, y1, 2);
    for (const [i, j] of [[0, 1], [1, 2], [5, 0]]) strip(b, M.black, C[i], C[j], y0 - 0.06, y1); for (const z of [-8.6, -5.8, -3]) b.box(M.light, 52.75, 52.87, y0 - 0.03, y0 + 0.005, z - 0.5, z + 0.5, 1, "y+");
    S.add(b.done());
    for (const [u, o] of [[0, { width: 3.6, rotogates: [-0.88, 0.88], door: false }], [-3.1, { width: 2.6, rotogates: [] }], [3.1, { width: 2.6, rotogates: [] }]]) add(K.exitGates({ height: GH, ...o }), gate.x, SW, gate.z - u, gate.r);
    add(K.artPanel({ key: "lozano-2", width: 4.2, height: 1.6, motif: "shards", palette: ["#c8452f", "#2f5d8a", "#e2a63a", "#7fae8e", "#f0e3c4", "#8a3b5c"], seed: 23 }), 59.99, 1.25, 4.1, -Math.PI / 2);
  }

  // ======== over the street: folded white panels between the girders, black trusses, the CTA roundel, and the lit art panels (Steven Vance's photos, July 25, 2025) ========
  // Each panel spans from girder to girder and is level but for its southwest corner, which is pulled up, so it folds along a diagonal;
  // the black truss in the wedge that opens to the next panel shows. (Photos taken looking southeast and east from Berwyn Ave.)
  { const b = K.builder("over-street"), n = 7, xa = 32.3, dx = 2.4, y0 = D.soffit + 0.03, up = 0.95, W = -(zc - D.soffitWidth / 2 - 0.55), E = zc - D.soffitWidth / 2 - 0.12, g = 0.03;
    for (let i = 0; i < n; i++) { const s = xa + i * dx + g, e = xa + (i + 1) * dx - g, NW = [e, y0, W], NE = [e, y0, E], SE = [s, y0, E], SW2 = [s, y0 + up, W], at = (k) => [s, y0 + up * (1 - k), W + (E - W) * k];
      b.tri(ceiling, NW, NE, SE); b.tri(ceiling, NW, SE, SW2); b.rod(M.stainless, [NW[0], NW[1] - 0.004, NW[2]], [SE[0], SE[1] - 0.004, SE[2]], 0.012, 4);     // the fold's seam
      b.box(M.black, e, e + 0.05, y0 - 0.03, y0 + 0.13, W, E); b.rod(M.black, at(0), at(1), 0.045, 4); b.rod(M.black, SW2, NW, 0.045, 4);                                   // the level edge's fascia, the raised edges
      if (i === 0) b.box(M.black, s - 0.08, s - 0.03, y0 - 0.03, y0 + 0.13, W, E);
      for (let j = 0; j < 7; j++) { const p = at(j / 8), q = at((j + 1) / 8), x = s - 0.055, f = y0 + 0.13; b.rod(M.black, [x, f, p[2]], [x, p[1], p[2]], 0.035, 4); b.rod(M.black, j % 2 ? [x, f, p[2]] : [x, p[1], p[2]], j % 2 ? [x, q[1], q[2]] : [x, f, q[2]], 0.028, 4); } }
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = "#d8232f"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#fff"; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.fill(); x.fillStyle = "#0a6cc4"; x.beginPath(); x.arc(128, 128, 101, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.font = "italic bold 84px Helvetica, Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("cta", 126, 124); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const disc = new THREE.MeshStandardMaterial({ name: "berwyn-roundel", map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.35, roughness: 0.6, side: THREE.DoubleSide }), z = -(zc + 3.0);
    b.geo(disc, new THREE.CircleGeometry(0.72, 40), [41.7, 6.15, z], [0, Math.PI, 0]); b.geo(M.black, new THREE.CylinderGeometry(0.72, 0.72, 0.16, 40), [41.7, 6.15, z + 0.1], [Math.PI / 2, 0, 0]); b.box(M.black, 40.2, 43.2, 6.1, 6.2, z + 0.17, z + 0.23);
    for (const s of [-1, 1]) b.box(M.soffitWhite, 41.7 + s * 1.25 - 0.2, 41.7 + s * 1.25 + 0.2, 5.95, 6.35, z, z + 0.16);
    const id = (seed) => K.labels.art("berwyn-id-" + seed, { palette: ["#1a1712", "#f3ead0", "#fff8e4", "#d9cba6"], motif: "shards", seed, w: 256, h: 112 }), p = front(HOUSE[1], HOUSE[2], [1, 0]), q = front(EXIT[7], EXIT[8], [-1, 0]);
    K.board(b, id(61), [p.x + p.n[0] * 0.05, SW + 1.75, p.z + p.n[1] * 0.05], 1.9, 0.85, p.r, { thick: 0.08 }); K.board(b, id(62), [q.x + q.n[0] * 0.05, SW + 1.75, q.z + q.n[1] * 0.05], 1.9, 0.85, q.r, { thick: 0.08 });
    S.add(b.done()); }

  // ======== Berwyn Ave and its corners ========
  { const b = K.builder("street"), xs = 37.6, xn = 45.8, zw = -11.3, ze = 7.2, R = 2.2;
    const arc = (x, z, a0, a1) => Array.from({ length: 7 }, (_, i) => { const t = a0 + (a1 - a0) * i / 6; return [x + Math.cos(t) * R, z + Math.sin(t) * R]; });
    const south = [[HOUSE[4][0] - 0.1, zw], ...arc(xs - R, zw + R, -Math.PI / 2, 0), ...arc(xs - R, ze - R, 0, Math.PI / 2), [28.2, ze], [28.2, 4.2], [31.1, 4.2], [31.1, 3.4], [29.8, -1.1], [27.5, -1.1], [25.5, -10]];
    const north = [[54.1, zw], [54.1, -1.3], [53, -1.3], [52.3, ze], ...arc(xn + R, ze - R, Math.PI / 2, Math.PI), ...arc(xn + R, zw + R, Math.PI, Math.PI * 1.5)];
    for (const r of [south, north]) { sheet(b, M.platform, r, SW, 1.5); for (let i = 0; i < r.length; i++) strip(b, M.pier, r[i], r[(i + 1) % r.length], 0, SW, 4, 4); }
    b.box(M.under, xs - 0.3, xn + 0.3, -0.02, 0.012, -14, 14, 1, "y-");
    for (let x = xs + 0.65; x < xn - 0.5; x += 1.05) b.quad(M.soffitWhite, [x, 0.03, 1.4], [x + 0.55, 0.03, 1.4], [x + 0.55, 0.03, 4.2], [x, 0.03, 4.2]);
    for (const [x0, x1] of [[xs - 1.5, xs - 0.2], [xn + 0.2, xn + 1.5]]) b.quad(M.red, [x0, SW + 0.012, 1.9], [x1, SW + 0.012, 1.9], [x1, SW + 0.012, 3.7], [x0, SW + 0.012, 3.7], 0.6);
    b.box(M.black, 33.4, 34.3, SW, SW + 0.012, -3.4, -2.5, 1, "y-");                                            // a drain cover
    // the fenced yard west of the main house
    for (const [p, q] of [[[-20.4, -11.1], [2.7, -11.1]], [[-20.4, -11.1], [-20.4, 0.9]]]) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 0.3); for (const y of [0.3, 1.75]) b.rod(M.black, [p[0], y, p[1]], [q[0], y, q[1]], 0.03, 4);
      for (let i = 0; i <= n; i++) { const x = p[0] + (q[0] - p[0]) * i / n, z = p[1] + (q[1] - p[1]) * i / n, w = i % 8 ? 0.012 : 0.035; b.box(M.black, x - w, x + w, 0, 1.9, z - w, z + w, 1, "y-"); } }
    S.add(b.done());
    add(K.bikeRack({ n: 5 }), 34.6, SW + 0.02, 5.4, Math.PI / 2 * 0.12); add(K.hoops({ n: 4 }), 49.2, SW, 5.2, 0); add(K.binPair(), 32.6, SW, 1.9, 1.3);
    add(K.signPost({ text: "No smoking" }), 28.5, SW, -1.5, Math.PI); for (const x of [29.5, 32, 34.5]) add(K.bollard(), x, SW, -10.75); add(K.bollard(), 47.8, SW, -9.4); add(K.bollard(), 47.8, SW, -7.6);
    for (const z of [-zc, zc]) { add(K.hangingScreens({}), 36, D.soffit, z, Math.PI / 2); add(K.hangingScreens({}), 47.6, D.soffit, z, -Math.PI / 2); for (const x of [39, 44.6]) add(K.floodlight(), x, D.soffit, z, Math.PI / 2); }
  }
  { const bikes = (x, z, r, tone) => { const b = K.builder("bike"), tube = (p, q) => b.rod(tone, [...p, 0], [...q, 0], 0.018, 5);         // bicycles, at the hoops
      for (const s of [-0.52, 0.52]) b.geo(M.black, new THREE.TorusGeometry(0.33, 0.02, 5, 18), [s, 0.35, 0]);
      for (const [p, q] of [[[-0.52, 0.35], [-0.17, 0.82]], [[-0.52, 0.35], [-0.06, 0.32]], [[-0.06, 0.32], [-0.19, 0.92]], [[-0.17, 0.8], [0.36, 0.84]], [[-0.06, 0.32], [0.37, 0.76]], [[0.52, 0.35], [0.34, 0.98]]]) tube(p, q);
      b.box(M.black, -0.32, -0.08, 0.92, 0.97, -0.06, 0.06); b.rod(M.black, [0.34, 0.98, -0.24], [0.34, 0.98, 0.24], 0.018, 5); add(b.done(), x, SW, z, r); };
    [[33.0, 5.0], [33.9, 5.2], [35.6, 5.7]].forEach(([x, z], i) => bikes(x, z, Math.PI / 2 + 0.19 + i * 0.04, [M.red, M.stainless, M.tactile][i])); [[48.8, 5.15], [50.8, 5.25]].forEach(([x, z], i) => bikes(x, z, -Math.PI / 2 + i * 0.1, [M.stainless, M.cream][i])); }
  // the small cabin at the platform's south end ("Berwyn Tower" in OpenStreetMap), on the siding's deck
  { const b = K.builder("tower"), y = D.deck - 0.01; b.box(M.metal, -40.2, -38.3, y, y + 2.7, -1, 0.8, 9, "y-"); b.box(M.roof, -40.35, -38.15, y + 2.7, y + 2.82, -1.15, 0.95, 2.4); b.box(M.black, -38.31, -38.26, y + 0.05, y + 2.1, -0.55, 0.35); S.add(b.done()); }

  if (people) {
    const who = (list, y) => list.forEach(([x, z, r, walking], i) => { add(K.person({ seed: Math.round(x * 7 + i * 13 + 900), walking }), x, y, z, r); });
    who([[33.3, -8.6, 2.2, false], [29.1, -4.0, -1.6, true], [32.6, -1.2, 0.4, true], [33.4, 0.2, 0.5, true], [35.1, 1.2, 1.5, true], [50, 1, -1.6, true], [50.6, -6.4, -1.5, true]], SW + 0.02);
    who([[-24, 1.9, 0.2, false], [12, -1.8, 3, false], [19, 2, 0.1, false], [38, -2, 1.5, true], [62, 1.9, 0, false], [73, -1.8, 3.1, false], [101, 1.9, 0.3, false]], D.surface + 0.02);
  }
  const g = K.bake(S, "rpm-berwyn"); g.position.set(...f.position); g.rotation.y = f.rotationY; return g;
}
