// Lucy Gonzalez Parsons Apartments, 2614 N Emmett St, Logan Square, Chicago: 100 affordable apartments over shops on Kedzie Ave.
// Landon Bone Baker Architects for Bickerdike Redevelopment Corporation, finished 2022. An existing building, for Chicago
// Cityscape's Development Map.
//
// What it draws: the seven-story bent slab with its northwest end stepping down to six, four and two stories; the gray four-story
// wing, dark bay and white corner on Kedzie; the folded walls of the middle section; every window, with its colored panels;
// the ribbed gray town-house base, the yellow canopies, the shopfronts; green roofs, roof deck and rooftop units; the Kedzie and
// Emmett sidewalks, the garden beds on both sides and the court in the alley-side bend.
//
// Where the numbers come from (lucy-gonzalez-parsons-apartments.md has the sources):
//   Measured: the footprint (OpenStreetMap way 929412848); roofs at 23.2, 19.6, 13.4 and 7.5 m, the wing at 13.3 m and the stair
//     tower at 26 m (Cook County 2022 LiDAR); floor levels and step lengths (Planned Development 1457's drawings).
//   From photographs: colors, the order and stagger of the windows on Kedzie and the middle section, the folds, canopies,
//     shopfronts, base, and where the green roofs and units sit.
//   Assumed: exact window positions and the order of the colored panels on the long northwest walls, the folds' depth (0.5 m), door
//     positions, parapet heights, planting, furniture, the number of condensers, grime and roof stains.
//   Left out: the building's name on the canopy, house numbers, the alley parking and every neighbor.
//
// About 49,100 triangles and 31 materials (the check prints the current figures).
//
//   import { buildLucyGonzalezParsonsApartments, LUCY_GONZALEZ_PARSONS_APARTMENTS_CENTRE } from "./lucy-gonzalez-parsons-apartments.js";
//   scene.add(buildLucyGonzalezParsonsApartments({ THREE, origin: LUCY_GONZALEZ_PARSONS_APARTMENTS_CENTRE }));
//
// Local metres: x east, y up, z south, from `origin` ([lon, lat]). Needs a <canvas> for the painted textures.
export const LUCY_GONZALEZ_PARSONS_APARTMENTS_CENTRE = [-87.708249, 41.930456];
const CENTRE = LUCY_GONZALEZ_PARSONS_APARTMENTS_CENTRE;

/* ---- plan geometry: [east, north] in metres from the centre ---- */
const add = (p, d, m = 1) => [p[0] + d[0] * m, p[1] + d[1] * m], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = (a) => Math.hypot(a[0], a[1]), unit = (a) => [a[0] / len(a), a[1] / len(a)];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const left = (d) => [-d[1], d[0]];                                     // walls run clockwise, so outside is on the left

// The OSM footprint, clockwise from the north corner
const P = [[-30.34, 40.96], [4.65, 4.17], [24.02, -1.32], [42.49, -15.98], [20.88, -39.77], [13.47, -34.21], [15.4, -31.94],
  [9.34, -26.54], [16.15, -18.71], [-8.06, -10.0], [-43.64, 29.47]];
const K = unit(sub(P[4], P[3])), KO = left(K);                          // along Kedzie to the southwest; out over its sidewalk
const EM = unit(sub(P[2], P[3])), EO = [-EM[1] * -1, EM[0] * -1];       // along Emmett to the northwest; out over its sidewalk
const Kf = (t, w) => add(add(P[3], K, t), KO, w), Gf = (s, o) => add(add(P[3], EM, s), EO, o);
const UV = (u, v) => [-0.6691 * u + 0.7431 * v, 0.7431 * u + 0.6691 * v];   // the frame of refs/measurements.json
const STEP = [7.44, 18.67, 29.39];                                      // PD 1457, from the northwest end
const NWL = len(sub(P[1], P[0])), ALL = len(sub(P[9], P[10]));
const Ee = (d) => mix(P[0], P[1], d / NWL), Aa = (d) => mix(P[10], P[9], d / ALL);
const L = [0, 3.96, 7.01, 10.06, 13.11, 16.15, 19.2, 22.86];            // floor levels, PD 1457
const ROOF7 = 23.2, TOP7 = 23.85, ROOF6 = 19.6, TOP6 = 20.15, ROOF4 = 13.4, TOP4 = 13.95, ROOF2 = 7.5, TOP2 = 8.0, TOWER = 26.0;

// Kedzie: the white corner 10 m long, standing 0.3 m forward of the dark bay (7.74 m) and the wing (14.4 m)
const K1 = Kf(10, 0), K1r = Kf(10, -0.3), K2 = Kf(17.74, -0.3), P4r = Kf(32.14, -0.3);
const T1 = add(K2, KO, -9.2), T2 = add(T1, K, dot(sub(P[8], T1), K)), T4 = add(P[8], K, -8.6), T5 = add(T2, K, -8.6);

const shift = (origin) => [(CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - CENTRE[1]) * 111070];
const KERB_E = 8.4, KERB_K = 7.6;
const SITE = [Gf(94, KERB_E), Gf(-KERB_K, KERB_E), Kf(33, KERB_K), Kf(33, -20), Gf(94, -28)];

export const LUCY_GONZALEZ_PARSONS_APARTMENTS_BBOX = (() => {
  const c = Math.cos(CENTRE[1] * Math.PI / 180), r = (v) => +v.toFixed(6), es = SITE.map((p) => p[0]), ns = SITE.map((p) => p[1]);
  const lon = (e) => r(CENTRE[0] + e / 111320 / c), lat = (n) => r(CENTRE[1] + n / 111070);
  return [lon(Math.min(...es)), lat(Math.min(...ns)), lon(Math.max(...es)), lat(Math.max(...ns))];
})();
// The ground the model covers, as [x, z] points, so a city layer can clear its own trees and boxes
export function lucyGonzalezParsonsApartmentsSite(origin = CENTRE) {
  const [ox, oz] = shift(origin); return SITE.map((p) => [p[0] + ox, -p[1] + oz]);
}
// The building's own outline, as closed flat rings [x, z, x, z, ...]
export function lucyGonzalezParsonsApartmentsBuildingFootprints(origin = CENTRE) {
  const [ox, oz] = shift(origin); return [[...P, P[0]].flatMap((p) => [p[0] + ox, -p[1] + oz])];
}

// Seeded random numbers (mulberry32), so every build is the same
const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* ---- painted textures ---- */
function textures(THREE) {
  const rnd = seeded(2614);
  const make = (w, h, paint, repeat = true) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const speckle = (g, w, h, n, a, size = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = rnd() < 0.5 ? `rgba(0,0,0,${a * rnd()})` : `rgba(255,255,255,${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, size * (0.5 + rnd()), size * (0.5 + rnd())); } };
  const blob = (g, x, y, r, rgb, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(0.6, `rgba(${rgb},${a * 0.6})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  return {
    // Precast panels: 8 m wide, four floors high; a joint at every floor line and at u = 0, faint grime under each joint
    precast: make(1024, 1024, (g, w, h) => {
      g.fillStyle = "#f3f3f1"; g.fillRect(0, 0, w, h); speckle(g, w, h, 9000, 0.05);
      for (let f = 0; f < 4; f++) {
        const y = f * 256, q = g.createLinearGradient(0, y, 0, y + 70);
        q.addColorStop(0, "rgba(70,68,60,0.13)"); q.addColorStop(1, "rgba(70,68,60,0)"); g.fillStyle = q; g.fillRect(0, y, w, 70);
        for (let i = 0; i < 16; i++) { const x = rnd() * w, ll = 40 + rnd() * 170, s = g.createLinearGradient(0, y, 0, y + ll); s.addColorStop(0, `rgba(70,66,56,${0.03 + rnd() * 0.06})`); s.addColorStop(1, "rgba(70,66,56,0)"); g.fillStyle = s; g.fillRect(x, y, 2 + rnd() * 9, ll); }
        g.fillStyle = "rgba(48,48,48,0.72)"; g.fillRect(0, y, w, 2); g.fillRect(0, y + 254, w, 2);
      }
      g.fillStyle = "rgba(48,48,48,0.62)"; g.fillRect(0, 0, 2, h); g.fillRect(w - 2, 0, 2, h);
    }),
    // The base's vertical ribs, 0.3 m apart, over 7.2 m by two floors
    ribs: make(1024, 512, (g, w, h) => {
      g.fillStyle = "#efefed"; g.fillRect(0, 0, w, h);
      const n = 24, s = w / n;
      for (let i = 0; i < n; i++) {
        g.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`; g.fillRect(i * s, 0, s, h);
        g.fillStyle = "rgba(20,22,22,0.36)"; g.fillRect(i * s, 0, 4, h); g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(i * s + 5, 0, 4, h);
      }
      const q = g.createLinearGradient(0, h - 50, 0, h); q.addColorStop(0, "rgba(60,54,42,0)"); q.addColorStop(1, "rgba(60,54,42,0.22)"); g.fillStyle = q; g.fillRect(0, h - 50, w, 50);
      speckle(g, w, h, 4000, 0.05);
    }),
    // Eight panes: six with blinds at different heights, two clear
    glass: make(1024, 512, (g) => {
      for (let i = 0; i < 8; i++) {
        const x = (i % 4) * 256, y = (i >> 2) * 256, q = g.createLinearGradient(x, y, x + 60, y + 256);
        q.addColorStop(0, "#6f858f"); q.addColorStop(0.45, "#465860"); q.addColorStop(1, "#2b373c"); g.fillStyle = q; g.fillRect(x, y, 256, 256);
        if (i < 6) {
          const d = [225, 110, 165, 60, 200, 30][i]; g.fillStyle = "rgba(188,204,202,0.62)"; g.fillRect(x, y, 256, d);
          g.fillStyle = "rgba(60,76,80,0.28)"; for (let k = 0; k < d; k += 9) g.fillRect(x, y + k, 256, 3);
        } else { g.fillStyle = "rgba(200,215,220,0.13)"; g.beginPath(); g.moveTo(x + 30, y); g.lineTo(x + 130, y); g.lineTo(x + 60, y + 256); g.lineTo(x, y + 256); g.lineTo(x, y + 120); g.fill(); }
      }
    }, false),
    // Pale roof membrane, 40 m square: seams, ponding stains
    roof: make(1024, 1024, (g, w, h) => {
      g.fillStyle = "#e9e6de"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) blob(g, rnd() * w, rnd() * h, 20 + rnd() * 90, rnd() < 0.7 ? "120,108,88" : "255,255,252", 0.05 + rnd() * 0.13);
      for (let i = 0; i < 12; i++) blob(g, rnd() * w, rnd() * h, 14 + rnd() * 34, "88,80,66", 0.22 + rnd() * 0.14);
      g.fillStyle = "rgba(90,84,74,0.20)"; for (let i = 0; i < 13; i++) g.fillRect(0, i * w / 13, w, 1.5);
      speckle(g, w, h, 5000, 0.06, 3);
    }),
    // Sedum in fall: olive, rust and brown tufts, 6 m square
    sedum: make(512, 512, (g, w, h) => {
      g.fillStyle = "#6c6a40"; g.fillRect(0, 0, w, h);
      const c = ["#7c8046", "#5d6a36", "#84643f", "#8f8a55", "#54552f", "#77553a", "#6f7c40"];
      for (let i = 0; i < 3800; i++) { g.fillStyle = c[Math.floor(rnd() * c.length)]; g.globalAlpha = 0.6; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 6, 0, 7); g.fill(); }
      g.globalAlpha = 1;
    }),
    // Concrete walk, 6 m square, scored every 1.5 m
    walk: make(512, 512, (g, w, h) => {
      g.fillStyle = "#efece4"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(90,84,70,${rnd() * 0.09})`; g.fillRect(i * 128, j * 128, 128, 128); }
      speckle(g, w, h, 5000, 0.07); g.fillStyle = "rgba(80,76,68,0.5)"; for (let i = 0; i < 4; i++) { g.fillRect(i * 128, 0, 2, h); g.fillRect(0, i * 128, w, 2); }
    }),
    // Unit pavers, 2.4 m square
    pavers: make(512, 512, (g, w, h) => {
      g.fillStyle = "#8f8f8c"; g.fillRect(0, 0, w, h);
      for (let j = 0; j < 16; j++) for (let i = -1; i < 4; i++) { const v = 176 + rnd() * 50; g.fillStyle = `rgb(${v},${v},${v - 3})`; g.fillRect(i * 128 + (j % 2) * 64 + 2, j * 32 + 2, 125, 29); }
    }),
    // Mulch and ground cover, 5 m square
    bed: make(512, 512, (g, w, h) => {
      g.fillStyle = "#54432f"; g.fillRect(0, 0, w, h); speckle(g, w, h, 9000, 0.25, 5);
      const c = ["#4d6a34", "#5f7c3e", "#3f5a2d", "#728a4a"];
      for (let i = 0; i < 900; i++) { g.fillStyle = c[Math.floor(rnd() * 4)]; g.globalAlpha = 0.75; g.beginPath(); g.arc(rnd() * w, rnd() * h, 3 + rnd() * 9, 0, 7); g.fill(); }
      g.globalAlpha = 1;
    }),
    grass: make(512, 512, (g, w, h) => { g.fillStyle = "#6f8a48"; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = ["#62803e", "#7b9552", "#587337", "#889c5c"][Math.floor(rnd() * 4)]; g.fillRect(rnd() * w, rnd() * h, 2, 5); } }),
    wood: make(256, 256, (g, w, h) => { for (let i = 0; i < 16; i++) { const v = rnd() * 26; g.fillStyle = `rgb(${158 + v},${128 + v},${98 + v})`; g.fillRect(0, i * 16, w, 15); g.fillStyle = "#5d4a38"; g.fillRect(0, i * 16 + 15, w, 1); } }),
  };
}

export function buildLucyGonzalezParsonsApartments({ THREE, origin = CENTRE } = {}) {
  const group = new THREE.Group(); group.name = "Lucy Gonzalez Parsons Apartments";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  const T = textures(THREE), rnd = seeded(1457);
  const M = {}, mat = (name, color, map, rough = 0.9, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ name, color, map: map || null, roughness: rough, metalness: 0, ...extra }); };
  mat("white", 0xfcfbf7, T.precast); mat("gray", 0xb3b7b1, T.precast); mat("dark", 0x6d7270, T.precast);
  mat("ribs", 0xb7bab5, T.ribs); mat("charcoal", 0x5e6163); mat("panelGray", 0x85898a); mat("reveal", 0xa3a5a4);
  mat("yellow", 0xf0a51c, null, 0.75); mat("blue", 0x1a5fc8, null, 0.75); mat("sky", 0x6fc3dc, null, 0.75); mat("teal", 0x4fa6a6, null, 0.75);
  mat("frame", 0x26292b, null, 0.7); mat("glass", 0xffffff, T.glass, 0.55, { metalness: 0.05 }); mat("cap", 0x4d5153, null, 0.7); mat("capLight", 0xc9cac6);
  mat("roof", 0xf2efe8, T.roof); mat("sedum", 0xffffff, T.sedum); mat("wood", 0xffffff, T.wood);
  mat("walk", 0xdcd8cd, T.walk); mat("pavers", 0xc4c4c0, T.pavers); mat("concrete", 0xc9c6bc); mat("bed", 0xffffff, T.bed); mat("grass", 0xffffff, T.grass);
  mat("gravel", 0xcfc8b8); mat("metal", 0xd9dbd9, null, 0.65, { metalness: 0.1 }); mat("unit", 0x74797a); mat("fan", 0x2c3032);
  mat("black", 0x1d1f20, null, 0.7); mat("leaf", 0xffffff, null, 1); mat("crown", 0xffffff, null, 1, { vertexColors: true }); mat("bark", 0x6a5a49);

  /* ---- merged static geometry: one buffer per material ---- */
  const buf = {};
  const v3 = (p, y) => [p[0], y, -p[1]];                               // plan point and height to three.js axes
  const tri = (m, a, b, c, n, ua = [0, 0], ub = ua, uc = ua) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let k = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const l = Math.hypot(...k); if (l < 1e-7) return;
    if (k[0] * n[0] + k[1] * n[1] + k[2] * n[2] < 0) { [b, c, ub, uc] = [c, b, uc, ub]; k = k.map((q) => -q); }
    const o = buf[m] ||= { p: [], n: [], u: [] }; o.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) o.n.push(k[0] / l, k[1] / l, k[2] / l); o.u.push(...ua, ...ub, ...uc);
  };
  const quad = (m, a, b, c, d, n, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { tri(m, a, b, c, n, uv[0], uv[1], uv[2]); tri(m, a, c, d, n, uv[0], uv[2], uv[3]); };
  const UP = [0, 1, 0], DOWN = [0, -1, 0];
  // A flat polygon at height y, its texture laid out in the frame of `ax` with `size` metres to a tile
  const flat = (m, poly, y, { n = UP, size = 6, ax = EM } = {}) => {
    const pts = poly.map((p) => new THREE.Vector2(p[0], p[1])), ay = left(ax), t = (p) => [dot(p, ax) / size, dot(p, ay) / size];
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts, [])) tri(m, v3(poly[a], y), v3(poly[b], y), v3(poly[c], y), n, t(poly[a]), t(poly[b]), t(poly[c]));
  };
  const area = (poly) => poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  // A prism: top, sides, and underneath when asked
  const prism = (top, side, poly, y0, y1, o = {}) => {
    if (top) flat(top, poly, y1, o); if (o.under) flat(o.under, poly, y0, { ...o, n: DOWN });
    const cw = area(poly) < 0 ? 1 : -1;
    poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length]; if (len(sub(q, p)) < 1e-4) return; const n = left(unit(sub(q, p))), w = len(sub(q, p)); quad(side, v3(p, y0), v3(q, y0), v3(q, y1), v3(p, y1), [n[0] * cw, 0, -n[1] * cw], [[0.02, 0.05], [w / 8, 0.05], [w / 8, 0.2], [0.02, 0.2]]); });
  };
  const rect = (c, ax, l, w) => { const ay = left(ax); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(add(c, ax, i * l / 2), ay, j * w / 2)); };
  const box = (m, c, ax, l, w, y0, y1, o) => prism(m, m, rect(c, ax, l, w), y0, y1, o);

  /* ---- walls: cells with one opening each ---- */
  // An opening is { w, h, y, parts, rec, reveal }: parts are glass ("g1", "g2", "g3": the number of panes) or a color, laid out from its
  // lower left. Wall, panel, frame and glass each sit at their own depth, so nothing shares a plane.
  const cell = (m, c, n, o) => {                                        // c: corners [low a, low b, high b, high a]
    const W = Math.hypot(c[1][0] - c[0][0], c[1][2] - c[0][2]), H = c[3][1] - c[0][1], n3 = [n[0], 0, -n[1]];
    const at = (x, y, d = 0) => { const s = x / W, t = y / H; return [0, 1, 2].map((i) => (c[0][i] * (1 - s) + c[1][i] * s) * (1 - t) + (c[3][i] * (1 - s) + c[2][i] * s) * t - n3[i] * d); };
    const rowV = Math.floor(rnd() * 4) / 4, jog = o.noJoint ? 0.03 : 0;
    const uv = m === "ribs" ? (x, y) => [((o.run || 0) + x) / 7.2, (c[0][1] + y) / 7.01]
      : (x, y) => [x / 8 + jog, (c[0][1] + y - (o.fy ?? c[0][1])) / 12.2 + rowV];
    const put = (q, x0, x1, y0, y1, d, f = uv) => { if (x1 - x0 > 1e-3 && y1 - y0 > 1e-3) quad(q, at(x0, y0, d), at(x1, y0, d), at(x1, y1, d), at(x0, y1, d), n3, [f(x0, y0), f(x1, y0), f(x1, y1), f(x0, y1)]); };
    const op = o.op; if (!op) { put(m, 0, W, 0, H, 0); return; }
    const x0 = op.x, x1 = op.x + op.w, y0 = op.y, y1 = op.y + op.h, rec = op.rec ?? 0.12, back = rec + 0.05, rv = op.reveal || (m === "white" ? "reveal" : m);
    put(m, 0, x0, 0, H, 0); put(m, x1, W, 0, H, 0); put(m, x0, x1, 0, y0, 0); put(m, x0, x1, y1, H, 0);
    const side = (a, b, dir) => quad(rv, at(...a), at(...b), at(b[0], b[1], back + 0.03), at(a[0], a[1], back + 0.03), dir, [[0.1, 0.1], [0.2, 0.1], [0.2, 0.12], [0.1, 0.12]]);
    const along = [c[1][0] - c[0][0], 0, c[1][2] - c[0][2]], against = along.map((q) => -q);
    side([x0, y0], [x0, y1], along); side([x1, y0], [x1, y1], against); side([x0, y0], [x1, y0], UP); side([x0, y1], [x1, y1], DOWN);
    put("frame", x0, x1, y0, y1, back + 0.03);                          // a dark back, so no daylight shows between the depths
    for (const q of op.parts) {
      const a = x0 + q.x, b = a + q.w, e = y0 + q.y, f = e + q.h;
      if (q.t[0] !== "g" || !/^g\d/.test(q.t)) { put(q.t, a, b, e, f, rec - 0.04); continue; }
      const panes = +q.t[1], shop = q.t[2] === "s", k = shop ? 6 + Math.floor(rnd() * 2) : Math.floor(rnd() * 7.4);
      const gu = (x, y) => [((k % 4) + 0.03 + 0.94 * (x - a) / q.w) / 4, 1 - ((k >> 2) + 0.97 - 0.94 * (y - e) / q.h) / 2];
      put("glass", a, b, e, f, back, gu);
      const t = 0.075, bar = (i, j, u, v) => put("frame", i, j, u, v, rec);
      bar(a, b, e, e + t); bar(a, b, f - t, f); bar(a, a + t, e + t, f - t); bar(b - t, b, e + t, f - t);
      for (let i = 1; i < panes; i++) { const x = a + q.w * i / panes; bar(x - t / 2, x + t / 2, e + t, f - t); }
      const r = shop ? e + q.h * 0.72 : e + q.h * 0.24;                 // the lower vent, or the shopfront's transom
      put("frame", a + t, b - t, r, r + t * 0.8, rec - 0.02);
    }
  };
  // One floor of wall from a to b (outside on the left), its openings placed by their centers `c` in metres from a
  const floor = (a, b, m, y0, y1, ops = [], o = {}) => {
    const W = len(sub(b, a)), d = unit(sub(b, a)), n = left(d), cuts = [0];
    ops = [...ops].sort((p, q) => p.c - q.c); ops.forEach((p, i) => { if (i) { const q = ops[i - 1]; cuts.push((q.c + q.w / 2 + p.c - p.w / 2) / 2); } });
    cuts.push(W);
    for (let i = 0; i < cuts.length - 1; i++) {
      const list = [[cuts[i], cuts[i + 1], ops[i]]];
      if (!ops[i]) { list.length = 0; const k = Math.ceil(W / 6.5); for (let j = 0; j < k; j++) list.push([W * j / k, W * (j + 1) / k]); }
      for (const [s, e, op] of list) {
        const p = add(a, d, s), q = add(a, d, e);
        cell(m, [v3(p, y0), v3(q, y0), v3(q, y1), v3(p, y1)], n, { op: op && { ...op, x: op.c - op.w / 2 - s, y: op.y - y0 + (o.fy ?? y0) }, fy: o.fy, run: (o.run || 0) + s, noJoint: s > 0 && i % 2 === 1 });
      }
    }
  };
  // Window makers: items across, [kind, width]; optional colored strip along the sill or head
  const SILL = 0.72, HGT = 1.8;
  const win = (c, items, o = {}) => {
    let x = 0; const lo = o.sill ? 0.2 : 0, hi = o.head ? 0.3 : 0, parts = [], w = items.reduce((s, i) => s + i[1], 0);
    for (const [t, iw] of items) { parts.push({ x, w: iw, y: lo, h: HGT - lo - hi, t }); x += iw; }
    if (o.sill) parts.push({ x: 0, w, y: 0, h: 0.2, t: o.sill }); if (o.head) parts.push({ x: 0, w, y: HGT - 0.3, h: 0.3, t: o.head });
    return { c, w, y: SILL, h: HGT, parts, rec: o.rec, reveal: o.reveal };
  };
  const shop = (c, w, reveal, o = {}) => ({ c, w, y: 0.12, h: o.h || 3.25, rec: o.rec ?? 0.4, reveal, parts: [{ x: 0, w, y: 0, h: o.h || 3.25, t: `g${Math.max(1, Math.round(w / 1.35))}s` }] });

  /* ---- the northwest part: staggered windows over the ribbed base ---- */
  const KINDS = [[["g2", 1.55], ["sky", 0.75]], [["g1", 0.8]], [["blue", 0.7], ["g2", 1.5]], [["g1", 0.85], ["sky", 0.65]], [["panelGray", 0.65], ["g2", 1.55]],
    [["g3", 2.2], ["sky", 0.6]], [["g1", 0.85], ["blue", 0.6]], [["g2", 1.6]], [["sky", 0.7], ["g1", 0.85]]];
  const run = (W, seed) => {                                            // fills a floor with windows, no kind twice running
    const r = seeded(seed), out = []; let x = 0.7 + r() * 0.9, last = -1;
    for (;;) { let k; do k = Math.floor(r() * KINDS.length); while (k === last); const w = KINDS[k].reduce((s, i) => s + i[1], 0); if (x + w > W - 0.5) break; out.push([x + w / 2, k]); x += w + 0.95 + r() * 0.75; last = k; }
    const spare = (W - 0.7 - x + 1.2) / Math.max(1, out.length); return out.map(([c, k], i) => win(c + spare * i * 0.9, KINDS[k]));
  };
  const STRIP = 1.0;
  const side = (f, total, sgn, seed) => {                               // f(d): the wall line at d metres from the northwest end
    const seg = (d0, d1, m, y0, y1, ops, o) => sgn > 0 ? floor(f(d0), f(d1), m, y0, y1, ops, o) : floor(f(d1), f(d0), m, y0, y1, ops, o);
    const end = total;
    seg(0, STEP[0], "ribs", L[2], TOP2); seg(STEP[0], STEP[1], "white", L[4], TOP4); seg(STEP[1], STEP[2], "white", L[6], TOP6);
    [[2, STEP[0]], [3, STEP[0]], [4, STEP[1]], [5, STEP[1]], [6, STEP[2]]].forEach(([k, d]) => seg(d, end, "white", L[k], k === 6 ? TOP7 : L[k + 1], run(end - d, seed + k), { fy: L[k] }));
    // The base: a town house every 7.25 m, with a yellow-framed door, a wide window in a charcoal panel, and a narrow window
    const low = [], up = [], doors = [], n = 7, mod = total / n, H = 3.75;
    for (let i = 0; i < n; i++) {
      const x = i * mod, at = (q) => sgn > 0 ? x + q : total - x - q; doors.push(x + 1.75);
      low.push({ c: at(1.75), w: 1.95, y: 0.12, h: 3.0, rec: 0.12, reveal: "yellow", parts: [{ x: 0.1, w: 1.1, y: 0, h: 2.3, t: "g1s" }, { x: 1.2, w: 0.75, y: 0, h: 3, t: "yellow" }, { x: 0, w: 0.1, y: 0, h: 3, t: "yellow" }, { x: 0.1, w: 1.1, y: 2.3, h: 0.7, t: "yellow" }] });
      low.push({ c: at(3.95), w: 1.85, y: 0.12, h: H, rec: 0.1, parts: [{ x: 0, w: 1.85, y: 0, h: 0.55, t: "charcoal" }, { x: 0, w: 1.85, y: 0.55, h: 2.1, t: "g2" }, { x: 0, w: 1.85, y: 2.65, h: H - 2.65, t: "charcoal" }] });
      low.push({ c: at(6.1), w: 1.15, y: 0.75, h: 2.0, rec: 0.1, parts: [{ x: 0, w: 0.35, y: 0, h: 2, t: "blue" }, { x: 0.35, w: 0.8, y: 0, h: 2, t: "g1" }] });
      up.push({ c: at(1.75), w: 1.15, y: 0.45, h: 2.35, rec: 0.1, parts: [{ x: 0, w: 1.15, y: 1.8, h: 0.55, t: "yellow" }, { x: 0, w: 0.35, y: 0, h: 1.8, t: "blue" }, { x: 0.35, w: 0.8, y: 0, h: 1.8, t: "g1" }] });
      up.push({ c: at(3.95), w: 1.85, y: 0.06, h: 2.93, rec: 0.1, parts: [{ x: 0, w: 1.85, y: 0, h: 0.5, t: "charcoal" }, { x: 0, w: 1.85, y: 0.5, h: 1.75, t: "g2" }, { x: 0, w: 1.85, y: 2.25, h: 0.68, t: "charcoal" }] });
      if (i % 2) up.push({ c: at(6.1), w: 0.8, y: 0.55, h: 1.75, rec: 0.1, parts: [{ x: 0, w: 0.8, y: 0, h: 1.75, t: "g1" }] });
    }
    seg(0, total, "ribs", 0, L[1], low); seg(0, total, "ribs", L[1], L[2], up);
    const ax = unit(sub(f(1), f(0))), out = sgn > 0 ? left(ax) : left(ax).map((q) => -q);
    for (const d of doors) prism("yellow", "yellow", rect(add(f(d), out, 0.47), ax, 2.1, 0.9), 2.86, 2.98, { under: "yellow" });
    return { doors, ax, out, f };
  };
  const emmett = side(Ee, NWL, 1, 11), alley = side(Aa, ALL, -1, 57);
  // The end wall and the faces of the steps, each looking over the roof below
  const across = (d) => [Aa(d), Ee(d)], endW = len(sub(P[0], P[10]));
  floor(P[10], P[0], "ribs", 0, L[1], [3, 8.8, 14.5].map((c) => win(c, [["g2", 1.7]], { rec: 0.1 })));
  floor(P[10], P[0], "ribs", L[1], TOP2, [3, 8.8, 14.5].map((c, i) => win(c, i === 1 ? [["blue", 0.4], ["g1", 0.85]] : [["g2", 1.7]], { rec: 0.1 })), { fy: L[1] });
  STEP.forEach((d, s) => {
    const [a, b] = across(d), k0 = [2, 4, 6][s], base = [ROOF2, ROOF4, ROOF6][s] - 0.05, tops = [[L[3], TOP4], [L[5], TOP6], [TOP7]][s];
    tops.forEach((y1, j) => { const k = k0 + j, y0 = j ? L[k] : base; floor(a, b, "white", y0, y1 === TOP4 || y1 === TOP6 ? Math.max(y1, [TOP4, TOP6][s] ?? 0) : y1, [2.6, 8.4 + (j ? 1 : -0.6), 14.6].map((c, i) => win(c + (j ? 0.5 : 0), [[["g1", 0.85], ["sky", 0.6]], [["g2", 1.6]], [["g1", 0.85]]][(i + j + s) % 3])), { fy: L[k] }); });
  });

  /* ---- the middle section: six floors of shallow folds that shift at each floor line ---- */
  const folds = (a, b, n, amp) => {
    const W = len(sub(b, a)), d = unit(sub(b, a)), o = left(d);
    return [1, 2, 3, 4, 5, 6, 7].map((lv) => Array.from({ length: n + 1 }, (_, k) => { const edge = k === 0 || k === n; return add(add(a, d, W * k / n + (edge ? 0 : (lv + k) % 2 ? 0.16 : -0.16)), o, edge ? 0 : k % 2 ? amp : 0.05); }));
  };
  const middle = (a, b, n, kinds) => {
    const d = unit(sub(b, a)), o = left(d), sa = add(a, d, STRIP), sb = add(b, d, -STRIP), f = folds(sa, sb, n, 0.55);
    for (let k = 1; k < 7; k++) for (let i = 0; i < n; i++) {
      const lo = f[k - 1], hi = f[k], y1 = k === 6 ? TOP7 : L[k + 1], c = [v3(lo[i], L[k]), v3(lo[i + 1], L[k]), v3(hi[i + 1], y1), v3(hi[i], y1)];
      const w = win(0, ...kinds(i, k)), W = len(sub(lo[i + 1], lo[i])); w.x = (W - w.w) / 2 + ((k + i) % 2 ? 0.28 : -0.28); w.rec = 0.2;
      cell("white", c, left(unit(sub(lo[i + 1], lo[i]))), { op: w, fy: L[k], noJoint: i % 2 === 0 });
    }
    // Yellow full-height strips where it meets its neighbors, and the soffit under the folds
    floor(a, sa, "yellow", 0, TOP7); floor(sb, b, "yellow", 0, TOP7);
    for (let i = 0; i < n; i++) { const g = (k) => add(mix(sa, sb, k / n), o, -0.32); quad("panelGray", v3(f[0][i], L[1]), v3(f[0][i + 1], L[1]), v3(g(i + 1), L[1]), v3(g(i), L[1]), DOWN); }
    return { top: f[6], sa: add(sa, o, -0.3), sb: add(sb, o, -0.3) };
  };
  // Emmett side, bend to bend: singles with blue sills, doubles with yellow; alley side as photographed from Kedzie and above
  const single = (k) => [[["panelGray", 0.3], ["g1", 1.0]], { sill: "blue" }], gold = [[["g2", 1.6], ["yellow", 0.65]]], pale = [[["panelGray", 0.65], ["g2", 1.6]]];
  const midE = middle(P[1], P[2], 5, (i, k) => i === 4 ? (k % 2 ? gold : pale) : i === 2 && k % 2 ? [[["g2", 1.6]]] : single(k));
  const midA = middle(P[8], P[9], 6, (i, k) => i === 2 ? (k % 2 ? gold : [[["g2", 1.7]]]) : i === 3 ? (k % 2 ? pale : gold) : single(k));
  const charcoal = (m, ops) => {                                        // the ground floor, set back 0.3 m, with its two short returns
    floor(m.sa, m.sb, "charcoal", 0, L[1], ops); const d = unit(sub(m.sb, m.sa)), n = [d[0], 0, -d[1]];
    for (const [p, g] of [[m.sa, 1], [m.sb, -1]]) { const q = add(p, left(d), 0.31); quad("charcoal", v3(p, 0), v3(q, 0), v3(q, L[1]), v3(p, L[1]), n.map((k) => k * g)); }
  };
  charcoal(midE, [shop(2.0, 2.2, "charcoal", { rec: 0.25 }), shop(5.2, 2.6, "charcoal", { rec: 0.25 }), shop(8.6, 2.6, "charcoal", { rec: 0.25 }), shop(14.0, 5.4, "charcoal", { rec: 0.7, h: 3.0 })]);
  charcoal(midA, [shop(3.4, 3.2, "charcoal", { rec: 0.25 }), shop(8, 3.6, "charcoal", { rec: 0.25 }), shop(12.6, 3.2, "charcoal", { rec: 0.25 }), shop(18.6, 2.2, "charcoal", { rec: 0.25 })]);
  // The main entrance's canopy: its front edge carries on the line of the wall southeast of it. No lettering.
  const md = unit(sub(P[1], P[2])), canopy = [add(add(P[2], EO, 0.1), EM, -0.2), add(add(P[2], EO, 1.7), EM, -0.2), add(add(P[2], EO, 1.7), EM, 8.2), add(P[2], md, 8.2)];
  prism(null, "yellow", canopy, 3.38, 3.98, { under: "yellow" });
  prism("cap", "cap", canopy.map((p, i) => add(p, [EO, EO, EO, md][i], [0, 0.06, 0.06, 0.06][i])), 3.98, 4.16, { under: "cap" });

  /* ---- Emmett at Kedzie: white walls over shopfronts with deep blue surrounds ---- */
  const EW = len(sub(P[3], P[2]));
  floor(P[2], P[3], "white", 0, L[1], [shop(3.2, 2.5, "blue"), shop(7.6, 1.6, "blue"), shop(11.2, 2.9, "blue"), shop(15.2, 2.0, "blue"), shop(18.2, 2.0, "blue"), shop(21.6, 3.2, "blue")]);
  for (let k = 1; k < 7; k++) floor(P[2], P[3], "white", L[k], k === 6 ? TOP7 : L[k + 1], [2.0, 5.6, 9.4, 13.2, 17.2, 21.2].map((c, i) => win(c + ((i + k) % 2 ? 0.45 : -0.45), i === 5 ? [["g1", 0.95], ["panelGray", 0.3], ["g1", 0.95]] : [["g1", 1.0]], { sill: i === 5 ? null : i % 3 === 1 ? "yellow" : (i + k) % 3 ? "sky" : "blue" })), { fy: L[k] });

  /* ---- Kedzie: white corner, dark bay, gray wing; from the corner southwest ---- */
  const TOPC = TOP7 + 0.25;
  floor(P[3], K1, "white", 0, L[1], [shop(1.9, 3.2, "blue"), shop(5.6, 2.7, "blue"), shop(8.7, 1.6, "blue")]);
  for (let k = 1; k < 7; k++) {
    const s = k % 2 ? 0.35 : -0.35, top = k === 6 ? TOP7 : L[k + 1];
    floor(P[3], K1, "white", L[k], top, [win(2.3 + s, [["g1", 1.0], ["panelGray", 0.35], ["g1", 1.0]]), win(5.1 - s, [["g1", 0.95]], { sill: "sky" }), win(8.6 + s * 0.6, [["g1", 0.95]], { sill: "yellow" })], { fy: L[k] });
    floor(K1r, K2, "dark", L[k], top, [win(2.1 + s, [["panelGray", 0.25], ["g1", 0.9]], { sill: k % 2 ? "yellow" : "sky" }), win(5.4 - s, [["g1", 1.05], ["panelGray", 0.35], ["g1", 1.05], ["blue", 0.3]])], { fy: L[k] });
  }
  floor(K1, K1r, "white", 0, TOP7);
  floor(K1r, K2, "dark", 0, L[1], [shop(2.0, 2.9, "teal"), shop(5.6, 3.3, "teal")]);
  floor(K2, P4r, "gray", 0, L[1], [shop(2.0, 2.4, "blue"), shop(5.4, 2.6, "blue"), shop(8.9, 2.6, "blue"), shop(12.3, 2.4, "blue")]);
  const TOPW = 13.95, slit = [["g1", 0.85], ["yellow", 0.35]], pair = [["g1", 0.95], ["yellow", 0.4], ["g1", 0.95]];
  const wing = (a, b, cs, items, lows = []) => { floor(a, b, "gray", 0, L[1], lows); for (let k = 1; k < 4; k++) floor(a, b, "gray", L[k], k === 3 ? L[4] : L[k + 1], cs.map((c) => win(c + (k % 2 ? 0.3 : -0.3) * (items === slit ? 1 : 0), items, { head: "charcoal" })), { fy: L[k] }); floor(a, b, "gray", L[4], TOPW); };
  for (let k = 1; k < 4; k++) floor(K2, P4r, "gray", L[k], L[k + 1], [2, 5.4, 8.9, 12.3].map((c) => win(c + (k % 2 ? 0.35 : -0.35), slit, { head: "charcoal" })), { fy: L[k] });
  floor(K2, P4r, "gray", L[4], TOPW);
  wing(P4r, P[5], [2.4], pair); wing(P[5], P[6], [], pair); wing(P[6], P[7], [3.2], pair, [shop(4.6, 2.2, "charcoal", { rec: 0.2 })]); wing(P[7], P[8], [2.6, 7.4], slit, [shop(6.5, 2.6, "charcoal", { rec: 0.2 })]);
  // The dark bay's side above the wing, the yellow return, and the stair tower
  for (let k = 4; k < 7; k++) {
    const y0 = k === 4 ? 13.25 : L[k], y1 = k === 6 ? TOP7 : L[k + 1];
    floor(K2, T1, "dark", y0, y1, [win(2.4 + (k % 2 ? 0.7 : 0), [["g1", 1.0]], { sill: "sky" }), win(7.6 - (k % 2 ? 0 : 0.4), [["panelGray", 0.4], ["g1", 0.95]], { sill: k === 5 ? "sky" : null })], { fy: L[k] });
    floor(T1, T2, "yellow", y0, y1, [win(len(sub(T2, T1)) / 2, [["g1", 0.8]])], { fy: L[k] });
    floor(T2, P[8], "gray", y0, y1, [win(1.7, [["g1", 1.0]], { head: "yellow" })], { fy: L[k] });
  }
  floor(T1, T2, "gray", TOP7, TOWER); floor(T2, P[8], "gray", TOP7, TOWER);
  floor(P[8], T4, "gray", 23.1, TOWER); floor(T4, T5, "gray", 23.1, TOWER, [{ c: 3, w: 1.1, y: 0.2, h: 2.2, rec: 0.08, parts: [{ x: 0, w: 1.1, y: 0, h: 2.2, t: "cap" }] }]); floor(T5, T1, "gray", 23.1, TOWER);

  /* ---- roofs, parapets and their thin dark edges ---- */
  const inset = (poly, d) => poly.map((p, i) => {                       // offsets a clockwise outline inward by d (outward if negative)
    const a = poly[(i + poly.length - 1) % poly.length], b = poly[(i + 1) % poly.length], n1 = left(unit(sub(p, a))), n2 = left(unit(sub(b, p)));
    const m = add(n1, n2), s = Math.max(0.35, dot(m, m)); return add(p, m, -2 * d / s);
  });
  const parapet = (poly, yr, yt, inner, skip = [], trim = "cap") => {
    flat("roof", poly, yr, { size: 40, ax: UV(1, 0) });
    const i1 = inset(poly, 0.28), o1 = inset(poly, -0.05), i2 = inset(poly, 0.31);
    poly.forEach((p, i) => {
      if (skip.includes(i)) return; const j = (i + 1) % poly.length, q = poly[j]; if (len(sub(q, p)) < 0.05) return; const n = left(unit(sub(q, p))), n3 = [n[0], 0, -n[1]], w = len(sub(q, p));
      quad(inner, v3(i1[i], yr), v3(i1[j], yr), v3(i1[j], yt), v3(i1[i], yt), n3.map((k) => -k), [[0.02, 0.05], [w / 8, 0.05], [w / 8, 0.09], [0.02, 0.09]]);
      quad("capLight", v3(o1[i], yt + 0.05), v3(o1[j], yt + 0.05), v3(i2[j], yt + 0.05), v3(i2[i], yt + 0.05), UP);
      quad(trim, v3(o1[i], yt - 0.07), v3(o1[j], yt - 0.07), v3(o1[j], yt + 0.05), v3(o1[i], yt + 0.05), n3);
      quad(trim, v3(o1[i], yt - 0.07), v3(o1[j], yt - 0.07), v3(p === q ? o1[j] : q, yt - 0.07), v3(p, yt - 0.07), DOWN);
      quad(trim, v3(i2[i], yt - 0.02), v3(i2[j], yt - 0.02), v3(i2[j], yt + 0.05), v3(i2[i], yt + 0.05), n3.map((k) => -k));
    });
  };
  const main = [Ee(STEP[2]), P[1], ...midE.top, P[2], P[3], K1, K1r, K2, T1, T2, P[8], ...midA.top, P[9], Aa(STEP[2])];
  const towerEdges = [0, 1].map((i) => main.indexOf(T1) + i);
  parapet(main, ROOF7, TOP7, "white", towerEdges);
  parapet([Ee(STEP[1]), Ee(STEP[2]), Aa(STEP[2]), Aa(STEP[1])], ROOF6, TOP6, "white", [1]);
  parapet([Ee(STEP[0]), Ee(STEP[1]), Aa(STEP[1]), Aa(STEP[0])], ROOF4, TOP4, "white", [1]);
  parapet([Ee(0), Ee(STEP[0]), Aa(STEP[0]), Aa(0)], ROOF2, TOP2, "gray", [1]);
  parapet([K2, P4r, P[5], P[6], P[7], P[8], T2, T1], 13.3, TOPW, "gray", [5, 6, 7]);
  parapet([T2, P[8], T4, T5], TOWER - 0.25, TOWER, "gray");

  /* ---- on the roofs ---- */
  const sedum = (poly, y) => prism("sedum", "cap", poly, y, y + 0.14, { size: 6 });
  const NW = (d, t) => mix(Ee(d), Aa(d), t);
  const strip = (d0, d1, t0, t1, y) => sedum([NW(d0, t0), NW(d1, t0), NW(d1, t1), NW(d0, t1)], y);
  strip(0.6, 7.1, 0.03, 0.97, ROOF2);
  for (const [a, b, y] of [[8.1, 18.3, ROOF4], [19.3, 29, ROOF6]]) { strip(a, b, 0.03, 0.3, y); strip(a, b, 0.66, 0.97, y); }
  strip(37.5, 44.5, 0.03, 0.27, ROOF7);
  const ma = unit(sub(P[9], P[8])), mi = left(ma).map((q) => -q), mA = (x, y) => add(add(P[8], ma, x), mi, y);
  sedum([mA(8.5, 0.7), mA(18.5, 0.7), mA(18.5, 4.1), mA(8.5, 4.1)], ROOF7);
  sedum([Kf(18.6, -1.0), Kf(31.5, -1.0), Kf(31.5, -5.6), Kf(18.6, -5.6)], 13.3);
  const wx = unit(sub(P[7], P[6])), wy = left(wx).map((q) => -q); sedum([[2.4, 0.6], [7.5, 0.6], [7.5, 4.4], [2.4, 4.4]].map(([x, y]) => add(add(P[6], wx, x), wy, y)), 13.3);
  // The wing's deck, with tables, chairs and planters (assumed)
  const deck = Kf(25, -8.4); prism("wood", "wood", rect(deck, K, 8.6, 4.4), 13.3, 13.42, { size: 2.4, ax: KO });
  for (const s of [-2.9, 0, 2.9]) {
    const c = add(deck, K, s); box("panelGray", c, K, 1.0, 1.0, 14.1, 14.16, { under: "panelGray" }); box("black", c, K, 0.12, 0.12, 13.42, 14.1);
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const h = add(add(c, K, i * 0.85), KO, j * 0.85); box("yellow", h, K, 0.45, 0.45, 13.42, 13.88); }
  }

  /* ---- repeated parts ---- */
  const X = new THREE.Matrix4(), Qn = new THREE.Quaternion(), Yv = new THREE.Vector3(0, 1, 0), dummyC = new THREE.Color();
  const inst = (geo, m, list) => {                                      // list: { p, y, r, s: [x, y, z], c }
    if (!list.length) return; const im = new THREE.InstancedMesh(geo, M[m], list.length);
    list.forEach((q, i) => { Qn.setFromAxisAngle(Yv, q.r || 0); const s = q.s || [1, 1, 1]; im.setMatrixAt(i, X.compose(new THREE.Vector3(q.p[0], q.y || 0, -q.p[1]), Qn, new THREE.Vector3(...s))); if (q.c !== undefined) im.setColorAt(i, dummyC.set(q.c)); });
    im.name = `${m} x${list.length}`; im.instanceMatrix.needsUpdate = true; group.add(im);
  };
  const turn = (ax) => Math.atan2(ax[1], ax[0]);
  const lift = (g) => g.translate(0, 0.5, 0), cube = lift(new THREE.BoxGeometry(1, 1, 1));
  const units = [], fans = [], legs = [];
  const bank = (c, ax, nx, ny, y, sx = 1.25, sy = 1.35) => { const ay = left(ax); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const p = add(add(c, ax, (i - (nx - 1) / 2) * sx), ay, (j - (ny - 1) / 2) * sy), h = 0.78 + rnd() * 0.14; units.push({ p, y: y + 0.22, r: turn(ax), s: [0.86, h, 0.86] }); fans.push({ p, y: y + 0.22 + h + 0.03, r: rnd() }); }
    for (let j = 0; j < ny; j++) for (const s of [-0.3, 0.3]) legs.push({ p: add(c, ay, (j - (ny - 1) / 2) * sy + s), y, r: turn(ax), s: [nx * sx, 0.22, 0.1] }); };
  const na = unit(sub(P[1], P[0]));
  bank(NW(4.0 + 9.2, 0.48), na, 4, 2, ROOF4); bank(NW(24.2, 0.48), na, 4, 2, ROOF6);
  bank(NW(33, 0.3), na, 3, 2, ROOF7); bank(NW(34.5, 0.62), na, 4, 2, ROOF7); bank(NW(40.5, 0.5), na, 4, 2, ROOF7); bank(NW(41.5, 0.82), na, 4, 2, ROOF7);
  for (let i = 0; i < 4; i++) bank(mA(6.5 + i * 3.1, 9.2 + (i % 2) * 0.5), mi, 4, 2, ROOF7);
  bank(UV(-38.2, 14.5), K, 4, 2, ROOF7); bank(UV(-37.6, 8.2), K, 4, 2, ROOF7); bank(UV(-28, 12.6), EM, 3, 2, ROOF7); bank(UV(-34, 14.8), K, 3, 2, ROOF7); bank(NW(46.6, 0.45), na, 3, 2, ROOF7);
  bank(add(add(P[7], wy, 6.2), wx, -2.4), wx, 3, 1, 13.3);
  inst(cube, "unit", units); inst(cube, "metal", legs); inst(new THREE.CircleGeometry(0.36, 8).rotateX(-Math.PI / 2), "fan", fans);
  // The two long white units and their ducts
  const plant = (c, l, w, h, nf) => {
    box("metal", c, ma, l, w, ROOF7 + 0.35, ROOF7 + 0.35 + h); for (const s of [-1, 1]) box("black", add(c, left(ma), s * w * 0.4), ma, l * 0.96, 0.15, ROOF7, ROOF7 + 0.35);
    for (let i = 0; i < nf; i++) for (const s of [-1, 1]) flat("fan", Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5; return add(add(add(c, ma, -l / 2 + 0.75 + i * 1.15), left(ma), s * w * 0.24), [Math.cos(a), Math.sin(a)], 0.44); }), ROOF7 + 0.39 + h);
    for (let i = 1; i < 5; i++) for (const s of [-1, 1]) box("panelGray", add(add(c, ma, -l / 2 + l * i / 5), left(ma), s * (w / 2 + 0.02)), ma, 0.06, 0.05, ROOF7 + 0.45, ROOF7 + 0.25 + h);
  };
  const uA = mA(20.2, 9.4), uB = mA(23.4, 4.8);
  plant(uA, 7.4, 2.3, 2.2, 3); plant(uB, 6.4, 2.0, 1.7, 0);
  box("metal", add(uA, ma, 5.0), ma, 2.8, 1.0, ROOF7 + 0.5, ROOF7 + 1.5); box("metal", add(add(uA, ma, 6.0), left(ma), -2.3), left(ma), 3.8, 0.9, ROOF7 + 0.45, ROOF7 + 1.35); box("metal", add(uB, ma, 4.1), ma, 2.0, 0.8, ROOF7 + 0.4, ROOF7 + 1.2);
  box("cap", UV(-23.4, 10.8), K, 2.4, 1.8, ROOF7, ROOF7 + 1.5);          // the dark box beside the stair tower
  const vents = []; for (let i = 0; i < 26; i++) vents.push({ p: NW(31 + rnd() * 17, 0.06 + rnd() * 0.88), y: ROOF7, s: [1, 0.6 + rnd() * 0.5, 1] });
  for (let i = 0; i < 12; i++) vents.push({ p: UV(-41 + rnd() * 20, 11 + rnd() * 5.5), y: ROOF7 }); for (const d of [10, 14, 17, 21, 24, 28]) vents.push({ p: NW(d, 0.37 + rnd() * 0.25), y: d < 19 ? ROOF4 : ROOF6 });
  inst(lift(new THREE.CylinderGeometry(0.09, 0.09, 1, 6)), "metal", vents);

  /* ---- the ground ---- */
  const bez = (a, c, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => mix(mix(a, c, i / n), mix(c, b, i / n), i / n));
  const corner = (() => { const a = Gf(0, KERB_E), t = dot(sub(Kf(0, KERB_K), a), KO) / dot(EM.map((q) => -q), KO); return add(a, EM, -t); })();
  const GATE = 1.5, D1 = NWL - 0.6;                                     // the garden's street edge; where the garden stops at the bend
  const reach = (S, d, line) => (line - dot(sub(S.f(d), P[3]), EO)) / dot(S.out, EO), edge = (S, d, line) => add(S.f(d), S.out, reach(S, d, line));
  prism("walk", "concrete", [Kf(33, -0.6), Kf(0.8, -0.6), add(P[2], EO, -0.7), add(P[1], EO, -0.9), Ee(D1 - 0.1), edge(emmett, D1 - 0.1, GATE), Gf(94, GATE), Gf(94, 5), Gf(7, 5), Gf(7, KERB_E), ...bez(add(corner, EM, 5), corner, add(corner, K, 5)), Kf(33, KERB_K)], -0.05, 0.08, { size: 6 });
  prism("grass", "concrete", [Gf(7.05, 5.05), Gf(94, 5.05), Gf(94, KERB_E), Gf(7.05, KERB_E)], -0.05, 0.12, { size: 4 });
  const LINE = -27.8, shrubs = [], trees = [], cypress = [], posts = [], pickets = [], rails = [];
  const GREENS = [0x5c7a3a, 0x6d8c45, 0x49682f, 0x7c8f4d, 0x86934f, 0x557a4a, 0x8a7a44];
  const inside = (poly, p) => { let c = false; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); return c; };
  const plantUp = (poly, y, per, lo = 0.3, hi = 0.62) => {              // shrubs scattered over a bed, clear of its edges
    const pad = inset(area(poly) < 0 ? poly : [...poly].reverse(), 0.4), xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]), a = Math.min(...xs), b = Math.min(...ys), w = Math.max(...xs) - a, h = Math.max(...ys) - b;
    for (let i = 0, n = Math.round(w * h * per); i < n; i++) { const p = [a + rnd() * w, b + rnd() * h]; if (!inside(pad, p)) continue; const r = lo + rnd() * (hi - lo); shrubs.push({ p, y: y + r * 0.35, r: rnd() * 6, s: [r, r * (0.7 + rnd() * 0.5), r], c: GREENS[Math.floor(rnd() * GREENS.length)] }); }
  };
  const fence = (a, b, y = 0.08) => {
    const l = len(sub(b, a)), d = unit(sub(b, a)), r = turn(d); if (l < 0.8) return;
    for (const h of [0.2, 0.98]) rails.push({ p: mix(a, b, 0.5), y: y + h, r, s: [l, 0.045, 0.045] });
    for (const t of [0, 1]) posts.push({ p: mix(a, b, t), y, s: [0.08, 1.1, 0.08], r }); const n = Math.round(l / 0.2); for (let i = 1; i < n; i++) pickets.push({ p: mix(a, b, i / n), y: y + 0.12, r, s: [0.022, 0.88, 0.022] });
  };
  // Beds between the town houses' paths, on both long sides; a white stone strip against the wall
  const garden = (S, line, total, d1, fenced) => {
    const PW = 0.8, stops = [0.2, ...S.doors.flatMap((d) => [d - PW, d + PW]), d1];
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i], b = Math.min(stops[i + 1], d1); if (b - a < 0.3) continue; const pa = S.f(a), pb = S.f(b), ea = edge(S, a, line), eb = edge(S, b, line), ra = reach(S, a, line), rb = reach(S, b, line);
      if (i % 2) { prism("concrete", "concrete", [add(pa, S.out, -0.2), add(pb, S.out, -0.2), eb, ea], -0.05, 0.1); continue; }
      prism("gravel", "gravel", [add(pa, S.out, -0.2), add(pb, S.out, -0.2), add(pb, S.out, Math.min(0.55, rb)), add(pa, S.out, Math.min(0.55, ra))], -0.05, 0.13);
      if (Math.min(ra, rb) < 1.0) continue; const bed = [add(pa, S.out, 0.55), add(pb, S.out, 0.55), eb, ea];
      prism("bed", "concrete", bed, -0.05, 0.18, { size: 5 }); plantUp(bed, 0.18, 0.95);
      if (fenced) fence(add(ea, S.out, -0.12), add(eb, S.out, -0.12)); else fence(add(ea, S.out, -0.12), add(eb, S.out, -0.12));
      if (b - a > 3) { const h = mix(mix(pa, pb, 0.3 + rnd() * 0.4), mix(ea, eb, 0.5), 0.62); (Math.min(ra, rb) > 2 ? trees : []).push({ p: h, y: 0.15, h: 4.2 + rnd() * 2.2 }); }
    }
  };
  garden(emmett, GATE, NWL, D1 - 0.1, true); garden(alley, LINE, ALL, ALL - 0.4, true);
  // The entrance plaza's planter, with a concrete seat wall
  const seat = (poly, y = 0.5) => { const cw = area(poly) < 0 ? poly : [...poly].reverse(), i = inset(cw, 0.35); prism(null, "concrete", cw, 0.05, y); cw.forEach((p, k) => { const j = (k + 1) % cw.length; quad("concrete", v3(p, y), v3(cw[j], y), v3(i[j], y), v3(i[k], y), UP); quad("concrete", v3(i[k], y - 0.12), v3(i[j], y - 0.12), v3(i[j], y), v3(i[k], y), [0, 0.001, 0].map((_, q) => { const n = left(unit(sub(cw[j], p))); return [-n[0], 0, n[1]][q]; })); }); flat("bed", i, y - 0.12, { size: 5 }); plantUp(i, y - 0.12, 1.1, 0.28, 0.5); return i; };
  seat([Gf(33.2, 0.9), Gf(42.5, 0.9), Gf(41, -2.8), Gf(35.2, -1.2)]); trees.push({ p: Gf(39, -0.8), y: 0.4, h: 5.2 });
  // The court in the alley-side bend: pavers, a bed along the wall, benches
  const court = [add(P[9], mi, 0.6), add(P[8], mi, 0.6), add(P[7], wy, 0.6), add(P[7], EO, 0.35), Gf(dot(sub(P[9], P[3]), EM), LINE - 0.8)];
  prism("pavers", "concrete", court, -0.05, 0.09, { size: 2.4 });
  seat([mA(5.2, -1.5), mA(14, -1.5), mA(12.5, -3.6), mA(6.8, -3.9)], 0.5); trees.push({ p: mA(8.2, -2.7), y: 0.35, h: 4.8 }, { p: mA(11.8, -2.6), y: 0.35, h: 4.3 });
  const bench = (c, ax) => { box("wood", c, ax, 1.8, 0.5, 0.46, 0.54, { size: 2, under: "wood" }); for (const s of [-0.7, 0.7]) box("black", add(c, ax, s), ax, 0.08, 0.44, 0.08, 0.46); box("wood", add(c, left(ax), 0.27), ax, 1.8, 0.05, 0.62, 0.95, { size: 2, under: "wood" }); for (const s of [-0.7, 0.7]) box("black", add(add(c, left(ax), 0.32), ax, s), ax, 0.06, 0.05, 0.46, 0.9); };
  bench(mA(16.4, -2.6), ma); bench(mA(19, -2.6), ma);
  // Kedzie: beds with young trees along the curb, benches, bike racks
  for (const t of [3.5, 10.5, 17.5, 24.5, 30.4]) {
    const l = t > 30 ? 3 : 4.4, bed = rect(Kf(t, 6.1), K, l, 1.5); prism("bed", "concrete", bed, 0.05, 0.24, { size: 5 }); plantUp(bed, 0.24, 1.6, 0.22, 0.36);
    cypress.push({ p: Kf(t - 0.4, 6.1), y: 0.2, h: 4.6 + rnd() * 1.2 }); if (t < 29) bench(Kf(t + 3.5, 5.6), K);
  }
  const racks = [13, 14.1, 15.2, 16.3].map((t) => ({ p: Kf(t, 2.2), y: 0.08, r: turn(KO) })); inst(new THREE.TorusGeometry(0.4, 0.03, 4, 10, Math.PI).scale(1, 2, 1), "metal", racks);
  // Parkway trees on Emmett, where the street's older trees stand (sizes assumed)
  for (const [s, h] of [[14, 9.5], [27, 8], [41, 10], [55, 6], [68, 9], [82, 7.5], [92, 6]]) trees.push({ p: Gf(s, 6.7), y: 0.1, h });

  /* ---- plants and railings ---- */
  // Crowns: lumpy balls shaded as one round mass, darker inside and below, so they look soft from above and from the street
  const soft = (p, cy) => {
    const n = [], c = [];
    for (let i = 0; i < p.length; i += 3) { const v = [p[i], (p[i + 1] - cy) * 1.2, p[i + 2]], l = Math.hypot(...v) || 1; n.push(v[0] / l, v[1] / l, v[2] / l); const k = Math.min(1.12, 0.5 + l * 1.05 + (v[1] / l) * 0.2); c.push(k, k, k * 0.92); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); return g;
  };
  const jitter = (r2, seen) => (x, y, z, s) => { const id = [x, y, z].map((q) => q.toFixed(3)).join(); return (seen[id] ??= 1 - s / 2 + r2() * s); };
  const crown = (() => {
    const p = [], r2 = seeded(9), at = [[0, 0.62, 0, 0.23]]; for (let i = 0; i < 8; i++) { const a = i * 2.4, h = 0.42 + (i / 7) * 0.42, q = 0.25 * Math.sqrt(1 - ((h - 0.58) / 0.34) ** 2); at.push([Math.cos(a) * q, h, Math.sin(a) * q, 0.12 + r2() * 0.045]); }
    for (const [x, y, z, s] of at) { const g = new THREE.IcosahedronGeometry(1, 1).attributes.position, j = jitter(r2, {}); for (let i = 0; i < g.count; i++) { const k = [g.getX(i), g.getY(i), g.getZ(i)], f = s * j(...k, 0.4); p.push(x + k[0] * f, y + k[1] * f * 0.85, z + k[2] * f); } }
    return soft(p, 0.52);
  })();
  const spire = (() => {                                                // a young bald cypress: one ragged cone
    const R = [[0.14, 0.02], [0.17, 0.17], [0.27, 0.165], [0.38, 0.15], [0.5, 0.12], [0.62, 0.1], [0.75, 0.07], [0.88, 0.035], [1, 0.004]], n = 11, r2 = seeded(5), p = [];
    const pts = R.map(([y, q]) => Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n, f = q * (0.78 + r2() * 0.44); return [Math.cos(a) * f, y + (r2() - 0.5) * 0.035, Math.sin(a) * f]; }));
    for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.push(...pts[k][i], ...pts[k + 1][i], ...pts[k + 1][j], ...pts[k][i], ...pts[k + 1][j], ...pts[k][j]); }
    return soft(p, 0.4);
  })();
  const trunk = lift(new THREE.CylinderGeometry(0.35, 0.5, 1, 6, 1, true)), TL = [0x6f9146, 0x7b9b4c, 0x628543, 0x8a9c50];
  inst(crown, "crown", trees.map((t, i) => ({ p: t.p, y: t.y, r: i * 2.1, s: [t.h, t.h, t.h], c: TL[i % 4] })));
  inst(spire, "crown", cypress.map((t, i) => ({ p: t.p, y: t.y, r: i * 1.7, s: [t.h, t.h, t.h], c: [0x7f8f45, 0x748a44, 0x8a8c48][i % 3] })));
  inst(trunk, "bark", [...trees, ...cypress].map((t) => ({ p: t.p, y: t.y - 0.05, s: [t.h * 0.035, t.h * 0.55, t.h * 0.035] })));
  inst(new THREE.IcosahedronGeometry(1, 0), "leaf", shrubs);
  inst(cube, "black", [...posts, ...pickets, ...rails]);

  for (const [m, b] of Object.entries(buf)) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    const mesh = new THREE.Mesh(g, M[m]); mesh.name = m; group.add(mesh);
  }
  group.traverse((o) => { if (o.isMesh) { o.castShadow = !["glass", "walk", "grass"].includes(o.material.name); o.receiveShadow = true; } });
  return group;
}
