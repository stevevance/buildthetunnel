/*
 * The 16 buildings within 100 ft of the cab ride's Addison/Lincoln platforms, where Addison St, Lincoln Ave and Ravenswood
 * Ave meet under the Union Pacific North tracks in Chicago (TODO #27).
 *
 * Outlines are OpenStreetMap's. Heights, roof shapes and roof equipment come from Cook County LiDAR flown in 2017 and the
 * 2025 aerial. ASSUMED: every wall. No usable photo of them was found, so windows, doors, shopfronts, brick and siding
 * colors only suit each building's size and kind. 3605 N Ravenswood was still going up in the 2025 aerial: its height is
 * worked out from its published five stories and roof deck. Shop signs are left off.
 *
 * y = 0 is the sidewalk, about 181.6 m NAVD88 (180.6 to 182.2 m from place to place; drawn flat). Metres; +x east, +z south.
 * 24,461 triangles, 31 materials.
 */
export const ADDISON_LINCOLN_AREA_CENTRE = [-87.6738, 41.947];
export const ADDISON_LINCOLN_AREA_BBOX = [-87.674667, 41.946095, -87.673052, 41.947908];

const [LON0, LAT0] = ADDISON_LINCOLN_AREA_CENTRE, KZ = 111070;
const shift = (o) => [(LON0 - o[0]) * 111320 * Math.cos((o[1] * Math.PI) / 180), (o[1] - LAT0) * KZ];

// outlines in local metres, [x, z]
const R = {
  addison1801: [[-70.3, 22.4], [-48.9, 22], [-48.9, 21.2], [-44.2, 21.1], [-44.2, 22], [-23.7, 21.6], [-23.3, 46.4], [-28.2, 46.5], [-28.3, 39.8], [-70, 40.8]],
  garages: [[-66.8, 52.1], [-22.7, 51.7], [-22.7, 57.4], [-66.8, 58.2]],
  garage: [[-44, 63.3], [-37.6, 63.3], [-37.6, 69.8], [-44, 69.8]],
  ravenswood3540: [[-37.1, 63.4], [-22.2, 63.2], [-22, 100.5], [-36.3, 100.5]],
  addison1800: [[-59.5, -4], [-59.7, -14.3], [-62.8, -19.7], [-57.6, -22.3], [-49.1, -22.4], [-49.1, -29.3], [-43.2, -29.4], [-42.9, -17.4], [-29.7, -17.4], [-29.7, -19.8], [-25.1, -19.8], [-24.7, -5.2], [-25.2, -4.6]],
  lincoln3604: [[-42.1, -19.6], [-42.3, -26.2], [-40.3, -29.9], [-44, -36.9], [-32.1, -43.2], [-25.3, -29.9], [-25.1, -19.8], [-29.7, -19.8]],
  lincoln3614: [[-65.7, -25.5], [-71.4, -37.1], [-71.5, -41.4], [-69.5, -42.4], [-39.7, -58], [-32.1, -43.2], [-44, -36.9]],
  lincoln3618: [[-69.5, -42.4], [-71.7, -47.1], [-70.1, -47.9], [-71.8, -51.5], [-70, -52.4], [-43.9, -66.2], [-39.7, -58]],
  ravenswood3605: [[61.3, -28.1], [61.8, -7.2], [26.1, -6.4], [25.3, -42.4], [38.7, -42.7], [39, -27.6]],
  house3615: [[28.1, -54.6], [43, -54.9], [43.1, -47.5], [28.1, -47.2]],
  house3619: [[29.2, -62.6], [47.1, -62.9], [47.2, -57.1], [29.3, -56.7]],
  flat3621: [[28.9, -63.7], [27.9, -64.7], [28, -66.3], [28.8, -67.3], [28.8, -69.5], [32, -69.4], [33.9, -70.5], [39.9, -70.6], [40.1, -69.4], [43.9, -69.5], [44, -64]],
  flat3623: [[28.7, -71.3], [27.6, -72.4], [27.6, -74], [28.7, -75.2], [28.7, -76.9], [32.1, -76.9], [33.3, -77.8], [39.8, -78.1], [39.8, -77], [43.6, -77.1], [43.8, -71.6]],
  house3625: [[27, -85.3], [41.3, -85.7], [41.5, -78.8], [27, -78.4]],
  house3629: [[26.3, -92.8], [41.6, -93.1], [41.7, -86.7], [26.4, -86.5]],
  house3631: [[26.3, -100.4], [41.4, -100.8], [41.7, -94.7], [26.4, -94.3]],
};
// sidewalks and front yards, [kind, ring]
const GROUND = [
  ["walk", [[-70.3, 18], [-20, 17.2], [-19.6, 46.5], [-23.3, 46.4], [-23.7, 21.6], [-70.3, 22.4]]], ["walk", [[-22.2, 61.5], [-19.3, 61.5], [-19, 100.5], [-22, 100.5]]],
  ["walk", [[-63.5, -4], [-25.2, -4.6], [-24.7, -5.2], [-25.1, -19.8], [-25.3, -29.9], [-43.9, -66.2], [-41, -67.8], [-21.9, -30.6], [-21, -19.8], [-20.6, -3.5], [-22.6, 0], [-63.5, 0.6]]],
  ["walk", [[26.1, -6.4], [61.8, -7.2], [61.9, -2.6], [25.5, -1.8], [21.6, -6], [21, -42.3], [25.3, -42.4]]],
  ["walk", [[19.6, -100.4], [21.3, -100.4], [22.5, -47.2], [20.8, -47.2]]], ["lawn", [[21.3, -100.4], [26.3, -100.4], [28.1, -47.2], [22.5, -47.2]]],
];
const area2 = (r) => r.reduce((s, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * z; }, 0);

export function buildAddisonLincolnArea({ THREE, origin = ADDISON_LINCOLN_AREA_CENTRE, landscape = true } = {}) {
  const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `adl-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const grey = (v) => `rgb(${v},${v},${v})`;
  const courses = canvas(512, 512, (g, w, h) => { const r = seeded(5); g.fillStyle = grey(196); g.fillRect(0, 0, w, h); for (let j = 0; j < 32; j++) for (let i = -1; i < 11; i++) { g.fillStyle = grey(214 + Math.floor(r() * 41)); g.fillRect(i * 51.2 + (j % 2) * 25.6 + 1, j * 16 + 1, 49, 14); } });
  const boards = canvas(64, 512, (g, w, h) => { for (let j = 0; j < 20; j++) { g.fillStyle = grey(244 + (j % 3) * 4); g.fillRect(0, j * 25.6, w, 26); g.fillStyle = grey(188); g.fillRect(0, j * 25.6 + 22.5, w, 3); } });
  const tabs = canvas(512, 512, (g, w, h) => { const r = seeded(9); for (let j = 0; j < 20; j++) { for (let i = 0; i < 16; i++) { g.fillStyle = grey(200 + Math.floor(r() * 50)); g.fillRect(i * 32, j * 25.6, 32, 26); } g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(0, j * 25.6 + 23, w, 3); } });
  const sash = canvas(128, 192, (g, w, h) => { g.fillStyle = "#e4e2da"; g.fillRect(0, 0, w, h); g.fillStyle = "#65767f"; g.fillRect(10, 10, 108, 80); g.fillStyle = "#566770"; g.fillRect(10, 100, 108, 82); g.fillStyle = "#c9cbc4"; g.fillRect(10, 10, 108, 26); });
  const wide = canvas(192, 192, (g, w, h) => { g.fillStyle = "#26292c"; g.fillRect(0, 0, w, h); g.fillStyle = "#6c8290"; g.fillRect(7, 7, 86, 178); g.fillRect(100, 7, 85, 118); g.fillStyle = "#5d727f"; g.fillRect(100, 132, 85, 53); });
  const door = canvas(256, 128, (g, w, h) => { g.fillStyle = "#e6e4de"; g.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { g.strokeStyle = "#bdbab2"; g.lineWidth = 2; g.strokeRect(i * 32 + 5, j * 32 + 5, 22, 22); } });
  const court = canvas(256, 384, (g, w, h) => { g.fillStyle = "#8f9dc0"; g.fillRect(0, 0, w, h); g.fillStyle = "#5a666b"; g.fillRect(16, 16, 224, 352); g.strokeStyle = "#e8ecee"; g.lineWidth = 3; g.strokeRect(24, 24, 208, 336); g.strokeRect(88, 24, 80, 110); g.beginPath(); g.arc(128, 134, 40, 0, Math.PI); g.stroke(); g.beginPath(); g.arc(128, 60, 96, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(24, 250); g.lineTo(232, 250); g.stroke(); });
  const MATS = {
    red: mat("red-brick", 0xa8604e, { map: courses }), brown: mat("brown-brick", 0x8b6553, { map: courses }), buff: mat("buff-brick", 0xc3a887, { map: courses }), common: mat("common-brick", 0xb08d77, { map: courses }), dark: mat("charcoal-brick", 0x6d6c6e, { map: courses }), painted: mat("painted-brick", 0xcfcac0, { map: courses }),
    cream: mat("cream-siding", 0xe2dac5, { map: boards }), blue: mat("blue-gray-siding", 0xa3b0b8, { map: boards }), sage: mat("sage-siding", 0xb2b99f, { map: boards }),
    stone: mat("limestone", 0xcdc6b6), trim: mat("white-trim", 0xe6e4de), sash: mat("sash-windows", 0xffffff, { map: sash, roughness: 0.55 }), wide: mat("wide-windows", 0xffffff, { map: wide, roughness: 0.5 }), glass: mat("shop-glass", 0x566a74, { roughness: 0.5 }), frame: mat("dark-frames", 0x2b2e31), rail: mat("rails", 0x3a3d40),
    white: mat("white-roof", 0xdedfdc), silver: mat("silver-roof", 0xbfc5ca), shingle: mat("gray-shingles", 0x77797b, { map: tabs }), tan: mat("tan-shingles", 0xb39871, { map: tabs }), green: mat("pale-green-shingles", 0xa9b5a5, { map: tabs }), copper: mat("green-copper", 0x7fa392), deck: mat("decks", 0x9a7c61),
    unit: mat("roof-units", 0xa4a8a9), garage: mat("garage-doors", 0xffffff, { map: door }), court: mat("roof-court", 0xffffff, { map: court }), panel: mat("bay-panels", 0xb7794f), walk: mat("sidewalk", 0xcbc7bc), lawn: mat("lawn", 0x7f9057),
  };
  const buf = Object.fromEntries(Object.keys(MATS).map((k) => [k, { p: [], n: [], t: [] }]));
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  const tri = (k, q, N, t) => { const B = buf[k]; q.forEach((v, i) => { B.p.push(...v); B.n.push(...N); B.t.push(...t[i]); }); };
  // a flat convex polygon wound to face `n`; brick and boards run in metres / `s`, or `uv` gives each corner's place in a picture
  const poly = (k, pts, n, s = 2.4, uv) => {
    let N = [0, 0, 0]; for (let i = 1; i < pts.length - 1; i++) { const c = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0])); N = N.map((v, j) => v + c[j]); } N = unit(N);
    if (dot(N, n) < 0) { pts = [...pts].reverse(); uv = uv && [...uv].reverse(); N = N.map((v) => -v); }
    let a = cross([0, 1, 0], N); a = Math.hypot(...a) < 1e-3 ? [1, 0, 0] : unit(a); const b = cross(N, a), T = uv || pts.map((q) => [dot(q, a) / s, dot(q, b) / s]);
    for (let i = 1; i < pts.length - 1; i++) tri(k, [pts[0], pts[i], pts[i + 1]], N, [T[0], T[i], T[i + 1]]);
  };
  const flat = (k, ring, y) => { const t = THREE.ShapeUtils.triangulateShape(ring.map(([x, z]) => new THREE.Vector2(x, z)), []); for (const [a, b, c] of t) poly(k, [a, b, c].map((i) => [ring[i][0], y, ring[i][1]]), [0, 1, 0]); };
  const box = (k, x0, x1, y0, y1, z0, z1, skip = "b") => { const P = (x, y, z) => [x, y, z]; const F = { w: [P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0), [-1, 0, 0]], e: [P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), [1, 0, 0]], n: [P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0), [0, 0, -1]], s: [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1), [0, 0, 1]], t: [P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1), [0, 1, 0]], b: [P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1), [0, -1, 0]] }; for (const c of "wenstb") if (!skip.includes(c)) poly(k, F[c].slice(0, 4), F[c][4]); };

  // wall i of an outline seen square on: `a` metres from its left end as you face it, `o` metres out
  const wall = (ring, i) => { let p = ring[i], q = ring[(i + 1) % ring.length]; if (area2(ring) > 0) [p, q] = [q, p]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-d[1], 0, d[0]]; return facing({ l, d, n, p }); };
  const facing = (f) => { f.n = [-f.d[1], 0, f.d[0]]; f.at = (a, y, o = 0) => [f.p[0] + f.d[0] * a + f.n[0] * o, y, f.p[1] + f.d[1] * a + f.n[2] * o]; f.a3 = [f.d[0], 0, f.d[1]]; return f; };
  const line = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return facing({ l, p, d: [(q[0] - p[0]) / l, (q[1] - p[1]) / l] }); };
  const rect = (k, f, a0, a1, y0, y1, o, pic) => poly(k, [f.at(a0, y0, o), f.at(a1, y0, o), f.at(a1, y1, o), f.at(a0, y1, o)], f.n, 2.4, pic && [[0, 0], [1, 0], [1, 1], [0, 1]]);
  const slab = (k, f, a0, a1, y0, y1, o, from = 0) => { rect(k, f, a0, a1, y0, y1, o); poly(k, [f.at(a0, y1, from), f.at(a1, y1, from), f.at(a1, y1, o), f.at(a0, y1, o)], [0, 1, 0]); if (y0 > 0.1) poly(k, [f.at(a0, y0, from), f.at(a1, y0, from), f.at(a1, y0, o), f.at(a0, y0, o)], [0, -1, 0]); for (const [a, s] of [[a0, -1], [a1, 1]]) poly(k, [f.at(a, y0, from), f.at(a, y0, o), f.at(a, y1, o), f.at(a, y1, from)], f.a3.map((v) => v * s)); };
  const win = (f, c, y0, w, h, kind = "sash", sill = "stone") => { rect(kind, f, c - w / 2, c + w / 2, y0, y0 + h, 0.03, true); if (sill) { slab(sill, f, c - w / 2 - 0.1, c + w / 2 + 0.1, y0 - 0.14, y0 - 0.01, 0.09); slab(sill, f, c - w / 2 - 0.1, c + w / 2 + 0.1, y0 + h + 0.01, y0 + h + 0.2, 0.06); } };
  const row = (f, n, y0, w, h, kind, sill, a0 = 0, a1 = f.l) => { for (let i = 0; i < n; i++) win(f, a0 + ((a1 - a0) * (i + 0.5)) / n, y0, w, h, kind, sill); };
  // a shopfront: glass over a low bulkhead, in dark bars
  const shop = (f, a0, a1, top, doorAt) => { rect("glass", f, a0, a1, 0.5, top, 0.03); slab("frame", f, a0, a1, 0.05, 0.5, 0.07); slab("frame", f, a0, a1, top, top + 0.12, 0.08); slab("frame", f, a0, a1, top - 0.75, top - 0.68, 0.07); const n = Math.max(1, Math.round((a1 - a0) / 1.5)); for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; slab("frame", f, Math.max(a - 0.035, a0), Math.min(a + 0.035, a1), 0.5, top, 0.085); } if (doorAt !== undefined) { slab("frame", f, doorAt - 0.55, doorAt + 0.55, 0.05, 2.35, 0.1); rect("glass", f, doorAt - 0.42, doorAt + 0.42, 0.25, 2.2, 0.12); } };
  const entry = (f, c, color = "trim", y = 0.05) => { slab(color, f, c - 0.65, c + 0.65, y, y + 2.45, 0.08); rect("frame", f, c - 0.47, c + 0.47, y + 0.02, y + 2.1, 0.1); rect("glass", f, c - 0.3, c + 0.3, y + 1, y + 1.9, 0.115); };
  // the outline moved in by d (mitred corners)
  const inset = (ring, d) => { const s = Math.sign(area2(ring)), n = ring.length; return ring.map((p, i) => { const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], u = (v, w) => { const l = Math.hypot(w[0] - v[0], w[1] - v[1]); return [(w[0] - v[0]) / l, (w[1] - v[1]) / l]; }, e = u(a, p), g = u(p, b), n1 = [-e[1] * s, e[0] * s], n2 = [-g[1] * s, g[0] * s], k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k]; }); };
  // walls up to `top`, a coping, and the roof `deep` below it
  const block = (ring, top, mats, roof = "white", { deep = 0.45, base = 0, cope = "stone", t = 0.28 } = {}) => {
    const W = ring.map((_, i) => wall(ring, i)), inn = inset(ring, t), I = area2(ring) > 0;
    W.forEach((f, i) => { rect(typeof mats === "string" ? mats : mats[i] || mats.rest, f, 0, f.l, base, top, 0); const p = ring[i], q = ring[(i + 1) % ring.length], a = inn[i], b = inn[(i + 1) % ring.length]; poly(cope, [[p[0], top, p[1]], [q[0], top, q[1]], [b[0], top, b[1]], [a[0], top, a[1]]], [0, 1, 0]); poly(typeof mats === "string" ? mats : mats.rest, [[a[0], top - deep, a[1]], [b[0], top - deep, b[1]], [b[0], top, b[1]], [a[0], top, a[1]]], f.n.map((v) => -v)); });
    flat(roof, inn, top - deep); return W;
  };
  const unitBox = (x, z, y, w = 1.6, d = 1.2, h = 1) => { box("unit", x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2); box("frame", x - w * 0.3, x + w * 0.3, y + h, y + h + 0.05, z - d * 0.3, z + d * 0.3); };
  const fence = (f, a0, a1, y, o = -0.06) => { const pt = (a, h) => f.at(a, y + h, o); for (const h of [0.12, 1.02]) poly("rail", [pt(a0, h), pt(a1, h), pt(a1, h + 0.05), pt(a0, h + 0.05)], f.n), poly("rail", [pt(a0, h), pt(a1, h), pt(a1, h + 0.05), pt(a0, h + 0.05)], f.n.map((v) => -v)); const n = Math.round((a1 - a0) / 0.35); for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; for (const s of [1, -1]) poly("rail", [pt(a - 0.015, 0), pt(a + 0.015, 0), pt(a + 0.015, 1.02), pt(a - 0.015, 1.02)], f.n.map((v) => v * s)); } };

  // ======== 1801-1811 W Addison: four floors of brick, a fifth set back behind terraces, and a corner turret ========
  {
    const r = R.addison1801, T = 13.4, W = block(r, T, { rest: "red", 6: "common", 7: "common", 8: "common", 9: "common" }, "deck", { deep: 0.5 }), Y = [0, 3.5, 6.75, 10];
    for (const i of [0, 4]) { const f = W[i]; slab("stone", f, 0, f.l, 0, 0.75, 0.07); slab("stone", f, 0, f.l, 3.02, 3.2, 0.09); slab("stone", f, 0, f.l, 12.75, 13, 0.12); const n = i ? 6 : 7; for (const y of Y) row(f, n, y + 0.95, 1.5, 1.75, "sash", "stone", i ? 2.8 : 0); }
    { const f = W[2]; entry(f, f.l / 2, "stone"); for (const y of Y.slice(1)) win(f, f.l / 2, y + 0.8, 2.6, 1.95, "wide"); slab("stone", f, 0, f.l, 3.02, 3.2, 0.09); slab("stone", f, 0, f.l, 12.75, 13, 0.12); }
    { const f = W[5]; slab("stone", f, 0, f.l, 0, 0.75, 0.07); slab("stone", f, 0, f.l, 12.75, 13, 0.1); for (const y of Y) row(f, 5, y + 0.95, 1.3, 1.75, "sash", "stone", 0, f.l - 3.6); }
    row(W[9], 3, 4.45, 0.9, 1.5); row(W[9], 3, 7.7, 0.9, 1.5); row(W[9], 3, 10.95, 0.9, 1.5);
    { const f = W[8]; for (const y of Y.slice(1)) for (let i = 0; i < 6; i++) { const c = (f.l * (i + 0.5)) / 6; win(f, c - 1.9, y + 0.1, 1.7, 2.15, "wide", null); win(f, c + 1.4, y + 0.95, 1.2, 1.5, "sash", "stone"); slab("deck", f, c - 3.1, c - 0.4, y - 0.12, y, 1.5); fence(f, c - 3.1, c - 0.4, y, 1.46); } }
    const P = [[-70.2, 24.5], [-27.6, 23.9], [-24.6, 26.4], [-24.4, 34.1], [-70, 34.6]], V = block(P, 16.75, "painted", "white", { base: T - 0.5, deep: 0.35, cope: "trim" }); row(V[0], 14, T + 0.1, 1.6, 2.2, "wide", null); row(V[3], 14, T + 0.1, 1.6, 2.2, "wide", null);
    for (const x of [-62, -55.5, -40, -33]) box("red", x - 0.15, x + 0.15, T - 0.5, T + 1, 22.4, 24.2);
    fence(W[8], 0.3, W[8].l - 0.3, T, -0.15); for (let i = 0; i < 12; i++) unitBox(-66 + i * 3.3, 27 + (i % 3) * 2, 16.4, 0.9, 0.9, 0.8);
    // the turret: eight sides from the second floor up, under a green pointed cap
    const C = [-24.9, 23.1], N8 = Array.from({ length: 8 }, (_, i) => { const t = ((i + 0.5) * Math.PI) / 4; return [C[0] + 2.35 * Math.cos(t), C[1] + 2.35 * Math.sin(t)]; }), base = 3.3;
    for (let i = 0; i < 8; i++) { const f = wall(N8, i); rect("red", f, 0, f.l, base, 14, 0); if ([3, 4, 5, 6, 7].includes(i) && !(i === 3)) for (const y of Y.slice(1)) win(f, f.l / 2, y + 0.95, 1, 1.75); slab("stone", f, 0, f.l, 13.6, 14, 0.12); const p = N8[i], q = N8[(i + 1) % 8], e = (v, k) => [C[0] + (v[0] - C[0]) * k, C[1] + (v[1] - C[1]) * k], a = e(p, 1.16), b = e(q, 1.16); poly("copper", [[a[0], 14, a[1]], [b[0], 14, b[1]], [C[0], 17.4, C[1]]], [f.n[0], 0.9, f.n[2]]); poly("trim", [[a[0], 14, a[1]], [b[0], 14, b[1]], [C[0], 14, C[1]]], [0, -1, 0]); poly("stone", [[p[0], base, p[1]], [q[0], base, q[1]], [C[0], base, C[1]]], [0, -1, 0]); }
  }
  // the garages behind it (their doors are assumed to face the yard), and a house's garage across the alley
  { const W = block(R.garages, 3.45, "buff", "white", { deep: 0.12, cope: "trim", t: 0.15 }), f = W[0]; for (let i = 0; i < 6; i++) { const c = (f.l * (i + 0.5)) / 6; rect("garage", f, c - 2.45, c + 2.45, 0.02, 2.3, 0.03, true); slab("trim", f, c - 2.6, c + 2.6, 2.3, 2.45, 0.06); if (i) slab("buff", f, (f.l * i) / 6 - 0.15, (f.l * i) / 6 + 0.15, 0, 3.2, 0.1); } }

  // ======== gabled houses: ridge along x ========
  const gable = (r, eave, ridge, wallMat, roofMat, over = 0.3) => {
    const x0 = (r[0][0] + r[3][0]) / 2, x1 = (r[1][0] + r[2][0]) / 2, zn = (r[0][1] + r[1][1]) / 2, zs = (r[2][1] + r[3][1]) / 2, m = (zn + zs) / 2, k = (ridge - eave) / (zs - zn) * 2;
    const q = [[x0, zn], [x1, zn], [x1, zs], [x0, zs]], W = q.map((_, i) => wall(q, i)); W.forEach((f) => rect(wallMat, f, 0, f.l, 0, eave, 0));
    for (const [x, s] of [[x0, -1], [x1, 1]]) poly(wallMat, [[x, eave, zn], [x, eave, zs], [x, ridge - 0.02, m]], [s, 0, 0]);
    const a = x0 - over, b = x1 + over, e = eave - k * over, th = 0.14;
    for (const [z, s] of [[zn - over, -1], [zs + over, 1]]) { poly(roofMat, [[a, e + th, z], [b, e + th, z], [b, ridge + th, m], [a, ridge + th, m]], [0, 1, s * k], 3); poly("trim", [[a, e, z], [b, e, z], [b, ridge, m], [a, ridge, m]], [0, -1, -s * k]); poly("trim", [[a, e, z], [b, e, z], [b, e + th, z], [a, e + th, z]], [0, 0, s]); for (const [x, d] of [[a, -1], [b, 1]]) poly("trim", [[x, e, z], [x, e + th, z], [x, ridge + th, m], [x, ridge, m]], [d, 0, 0]); }
    return { N: W[0], E: W[1], S: W[2], W: W[3], x0, x1, zn, zs, m, roofY: (z) => ridge + th - k * Math.abs(z - m) };
  };
  // steps and a small porch on a west front; `c` is measured along the front from its left end (the north)
  const stoop = (f, c, h, roofed) => { for (let i = 0; i < 4; i++) slab("stone", f, c - 0.75, c + 0.75, 0, h * (1 - i / 4), 1.3 + 0.3 * i, i ? 1 + 0.3 * i : 0); entry(f, c, "trim", h); if (roofed) { slab("trim", f, c - 1, c + 1, h + 2.65, h + 2.85, 1.35); for (const s of [-0.9, 0.9]) slab("trim", f, c + s - 0.06, c + s + 0.06, h, h + 2.65, 1.25, 1.13); } };
  const house = (r, eave, ridge, w, roof, door, n) => { const g = gable(r, eave, ridge, w, roof), L = g.W.l, far = door < L / 2 ? L - 1.75 : 1.75; stoop(g.W, door, 0.85, true); win(g.W, far, 1.55, 1.9, 1.6, "sash", "trim"); win(g.W, far, 4.15, 1.1, 1.5, "sash", "trim"); win(g.W, door, 4.15, 1.1, 1.5, "sash", "trim"); win(g.W, L / 2, Math.min(eave + 0.35, ridge - 1.9), 0.8, 1, "sash", "trim"); for (const f of [g.N, g.S]) { row(f, n, 1.6, 0.9, 1.4, "sash", "trim"); row(f, n, 4, 0.9, 1.35, "sash", "trim"); } row(g.E, 2, 1.55, 1, 1.4, "sash", "trim"); row(g.E, 2, 4.1, 1, 1.4, "sash", "trim"); return g; };
  const skylight = (g, x, z, w = 0.7) => { const s = Math.sign(z - g.m), y = (q) => g.roofY(q) + 0.05, d = 0.45; poly("frame", [[x - w / 2, y(z - d), z - d], [x + w / 2, y(z - d), z - d], [x + w / 2, y(z + d), z + d], [x - w / 2, y(z + d), z + d]], [0, 1, s * 0.5]); };
  const stack = (g, x, z, h = 0.9) => box("red", x - 0.25, x + 0.25, g.roofY(z) - 0.5, g.roofY(z) + h, z - 0.25, z + 0.25);
  const h15 = house(R.house3615, 6, 8.9, "cream", "green", 1.6, 4); stack(h15, 33.4, -52.4);
  const h19 = house(R.house3619, 6.3, 9.05, "blue", "shingle", 4.3, 5); skylight(h19, 39.9, -58.4); skylight(h19, 41.9, -58.4); skylight(h19, 36.8, -62); stack(h19, 34.5, -61.3, 0.6);
  const h25 = house(R.house3625, 5.5, 8.5, "sage", "shingle", 1.6, 4); for (const x of [30.5, 38.4]) { skylight(h25, x, -84.2); skylight(h25, x, -80.3); } stack(h25, 34.9, -83.2, 0.6);
  const h29 = house(R.house3629, 5.2, 8.35, "cream", "tan", 4.8, 4); stack(h29, 32.7, -91, 0.7);
  const h31 = house(R.house3631, 6.1, 8.2, "red", "tan", 1.6, 4); stack(h31, 36, -99.2, 0.7);
  { const g = gable(R.garage, 2.5, 3.5, "cream", "shingle", 0.2); rect("garage", g.N, 0.9, g.N.l - 0.9, 0.02, 2.15, 0.03, true); win(g.S, 2, 1.2, 0.8, 0.8, "sash", "trim"); }

  // ======== 3621 and 3623 N Ravenswood: brick two-flats with bays ========
  for (const [r, w] of [[R.flat3621, "brown"], [R.flat3623, "buff"]]) {
    const W = block(r, 8.35, { 0: w, 1: w, 2: w, 3: w, rest: "common" }, "silver", { deep: 0.35, t: 0.22 });
    for (const i of [0, 1, 2]) for (const y of [1.75, 4.95]) { win(W[i], W[i].l / 2, y, i === 1 ? 1.2 : 0.8, 1.75); }
    for (const i of [0, 1, 2, 3]) { slab("stone", W[i], 0, W[i].l, 0.8, 0.95, 0.05); slab("stone", W[i], 0, W[i].l, 7.35, 7.55, 0.08); }
    stoop(W[3], W[3].l / 2, 1, false); win(W[3], W[3].l / 2, 4.95, 0.9, 1.75);
    for (let i = 4; i < W.length; i++) { const f = W[i]; if (f.l < 2) continue; for (const y of [1.75, 4.95]) row(f, Math.max(1, Math.round(f.l / 3.2)), y, 0.9, 1.5, "sash", "stone"); }
    unitBox(38, (r[0][1] + r[4][1]) / 2, 8, 1, 0.9, 0.8);
  }

  // ======== 1800-1808 W Addison and 3604 N Lincoln: one-story shops round the corner ========
  {
    const r = R.addison1800, W = block(r, 5.05, { rest: "common", 12: "brown", 11: "brown", 10: "brown" }, "white"), f = W[12], e = W[10];
    for (let i = 0; i < 6; i++) { const a = (f.l * i) / 6 + 0.35, b = (f.l * (i + 1)) / 6 - 0.35; shop(f, a, b, 3.3, (a + b) / 2); } slab("stone", f, 0, f.l, 3.75, 3.95, 0.08); slab("stone", f, 0, f.l, 4.75, 4.9, 0.1);
    for (const [a, b] of [[0.4, 4.6], [5.2, 9.4]]) shop(e, a, b, 3.3); win(e, 12.1, 1.3, 1.6, 1.8, "wide"); slab("stone", e, 0, e.l, 3.75, 3.95, 0.08); slab("stone", e, 0, e.l, 4.75, 4.9, 0.1); shop(W[11], 0.05, W[11].l - 0.05, 3.3);
    box("common", -40.2, -39.9, 4.6, 5.15, -17, -4.7); for (const [x, z, w, d] of [[-47.5, -12.4, 3.6, 1.7], [-45, -8.6, 2, 1.4], [-49.6, -8.5, 1.6, 1.4], [-29.5, -11.5, 2.2, 2], [-53, -16, 1, 1]]) unitBox(x, z, 4.6, w, d, 1.1); box("frame", -34.5, -30, 4.6, 4.95, -7.6, -5.8);
    const q = R.lincoln3604, V = block(q, 4.6, { rest: "common", 4: "buff", 5: "buff" }, "white"); shop(V[4], 0.5, 4.8, 3.2, 1.4); shop(V[4], 5.5, 9.4, 3.2, 8.5); shop(V[4], 10.1, V[4].l - 0.5, 3.2); shop(V[5], 0.5, 4.6, 3.2, 3.8); shop(V[5], 5.3, V[5].l - 0.4, 3.2); for (const g of [V[4], V[5]]) slab("stone", g, 0, g.l, 3.7, 3.9, 0.08); for (const [x, z] of [[-34, -35], [-31, -27.5], [-32, -22], [-39, -22.5]]) unitBox(x, z, 4.15, 1.7, 1.3, 1);
  }

  // ======== 3614-3616 N Lincoln: a shop-width shed under a low pitched roof with a long skylight ========
  {
    const r = R.lincoln3614, F = [-39.7, -58], G = [-32.1, -43.2], A = [-71.5, -41.4], B = [-65.7, -25.5];
    const W = r.map((_, i) => wall(r, i)); W.forEach((f, i) => rect(i === 4 ? "painted" : "common", f, 0, f.l, 0, i === 4 ? 7 : 5.85, 0));
    const mid = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], m0 = mid(F, G), m1 = mid(A, B), v3 = (p, y) => [p[0], y, p[1]], RY = 6.85, front = 0.02, f0 = mid(F, A, front), g0 = mid(G, B, front), mf = mid(m0, m1, front);
    poly("silver", [v3(f0, 5.85), v3([-69.5, -42.4], 5.85), v3(m1, RY), v3(mf, RY)], [0, 1, 0], 3); poly("silver", [v3([-69.5, -42.4], 5.85), v3(A, 5.85), v3([-71.4, -37.1], 5.85), v3(m1, RY)], [0, 1, 0], 3);
    poly("silver", [v3(g0, 5.85), v3([-44, -36.9], 5.85), v3(m1, RY), v3(mf, RY)], [0, 1, 0], 3); poly("silver", [v3([-44, -36.9], 5.85), v3(B, 5.85), v3(m1, RY)], [0, 1, 0], 3);
    poly("common", [v3(A, 5.85), v3([-71.4, -37.1], 5.85), v3(m1, RY)], [-1, 0, 0]); poly("common", [v3([-71.4, -37.1], 5.85), v3(B, 5.85), v3(m1, RY)], [-1, 0, 0.5]);
    const f = W[4]; poly("common", [v3(G, 5.8), v3(F, 5.8), v3(F, 7), v3(G, 7)].map((p) => [p[0] - f.n[0] * 0.5, p[1], p[2] - f.n[2] * 0.5]), f.n.map((v) => -v));
    poly("stone", [f.at(0, 7, 0), f.at(f.l, 7, 0), f.at(f.l, 7, -0.5), f.at(0, 7, -0.5)], [0, 1, 0]); for (const a of [0, f.l]) poly("painted", [f.at(a, 5.8, 0), f.at(a, 7, 0), f.at(a, 7, -0.5), f.at(a, 5.8, -0.5)], f.a3.map((v) => (a ? v : -v)));
    shop(f, 0.6, 5.6, 3.6, 4.6); shop(f, 6.2, 10.4, 3.6); rect("garage", f, 11.2, 15.6, 0.05, 3.6, 0.03, true); slab("stone", f, 0, f.l, 4.2, 4.4, 0.08); slab("stone", f, 0, f.l, 6.7, 6.88, 0.1); for (const a of [0.3, 5.9, 10.8, 16.1]) slab("painted", f, a - 0.22, a + 0.22, 0, 4.2, 0.12);
    const s0 = mid(m0, m1, 0.42), s1 = mid(m0, m1, 0.82), d = f.a3; for (const s of [-1, 1]) poly("glass", [v3(s0, RY + 0.75), v3(s1, RY + 0.75), [s1[0] + d[0] * s, RY - 0.03, s1[1] + d[2] * s], [s0[0] + d[0] * s, RY - 0.03, s0[1] + d[2] * s]], [d[0] * s, 1, d[2] * s]);
    for (const [s, k] of [[s0, 1], [s1, -1]]) poly("frame", [v3(s, RY + 0.75), [s[0] + d[0], RY - 0.14, s[1] + d[2]], [s[0] - d[0], RY - 0.14, s[1] - d[2]]], f.n.map((v) => v * k)); unitBox(-66.5, -32.5, 6.4, 1.3, 1.6, 0.9);
  }
  // ======== 3618 N Lincoln: two floors over a shop ========
  {
    const W = block(R.lincoln3618, 8.5, { rest: "common", 5: "red" }, "white"), f = W[5]; shop(f, 0.4, 6.2, 3.2, 3.3); entry(f, 7.6, "stone"); slab("stone", f, 0, f.l, 3.6, 3.85, 0.1); row(f, 3, 4.8, 1.5, 1.9); slab("stone", f, 0, f.l, 7.5, 7.7, 0.1); slab("stone", f, 0, f.l, 8.2, 8.38, 0.16);
    for (const i of [4, 6]) row(W[i], 7, 5, 0.9, 1.5); const h = [[-61.5, -51.8], [-59.4, -48], [-64, -45.6], [-66, -49.4]]; block(h, 10.55, "common", "white", { base: 8, deep: 0.15, t: 0.15 }); unitBox(-54, -55.6, 8.05, 1.4, 2.6, 0.9); unitBox(-49, -58, 8.05, 2, 1.4, 1);
  }

  // ======== 3540 N Ravenswood: a two-story block, with a ball court on the low roof behind ========
  {
    const lo = [[-37, 73.6], [-22.1, 73.4], [-22, 100.5], [-36.3, 100.5]], hi = [[-37.1, 63.4], [-22.2, 63.2], [-22.1, 73.4], [-37, 73.6]], L = block(lo, 4.25, "buff", "white", { deep: 0.4 }), H = block(hi, 8.1, "buff", "white");
    const e = L[1], t = H[1]; for (let i = 0; i < 5; i++) { const c = (e.l * (i + 0.5)) / 5; if (i === 1) { rect("garage", e, c - 1.9, c + 1.9, 0.05, 3, 0.03, true); } else win(e, c, 1.15, 3.2, 1.9, "wide"); } slab("stone", e, 0, e.l, 3.6, 3.78, 0.07);
    entry(t, 1.6, "stone"); win(t, 6.3, 1.1, 4.4, 2, "wide"); row(t, 3, 4.9, 2.2, 1.8, "wide"); slab("stone", t, 0, t.l, 3.6, 3.78, 0.07); slab("stone", t, 0, t.l, 7.4, 7.55, 0.07); row(H[0], 4, 4.9, 1.6, 1.6, "wide"); row(H[3], 3, 4.9, 1.6, 1.6, "wide"); row(H[2], 2, 5.2, 1.6, 1.6, "wide");
    box("painted", -32.4, -27, 3.85, 7, 73.65, 78.4); box("deck", -35.5, -26.3, 3.85, 3.98, 78.6, 82); poly("court", [[-35.5, 3.9, 82.4], [-25, 3.9, 82.4], [-25, 3.9, 99.8], [-35.5, 3.9, 99.8]], [0, 1, 0], 1, [[0, 1], [1, 1], [1, 0], [0, 0]]);
    for (const x of [-24.4, -22.6]) for (let z = 75; z < 100; z += 3.5) box("frame", x - 0.06, x + 0.06, 3.85, 6.5, z - 0.06, z + 0.06); for (const x of [-24.4, -22.6]) box("frame", x - 0.08, x + 0.08, 6.5, 6.65, 74.5, 99.8, ""); for (let z = 75; z < 100; z += 1.2) box("frame", -24.9, -22.2, 6.66, 6.76, z - 0.04, z + 0.04, "");
    for (const [x, z] of [[-27, 65.2], [-24, 65.2], [-27, 67.2], [-24, 67.2], [-30, 67.4]]) unitBox(x, z, 7.65, 1, 1, 0.9); box("glass", -28.3, -25.5, 7.65, 7.95, 70.9, 72);
  }

  // ======== 3605 N Ravenswood: shops under four floors of apartments, and a roof deck ========
  {
    const r = R.ravenswood3605, W = block(r, 18.6, { rest: "dark", 0: "common", 3: "common", 4: "common", 5: "common" }, "white", { deep: 1, cope: "frame" }), Y = [5, 8.2, 11.4, 14.6];
    for (const [i, n] of [[1, 9], [2, 9]]) {
      const f = W[i], s = f.l / n; slab("stone", f, 0, f.l, 4.3, 4.65, 0.14);
      for (let j = 0; j < n; j++) { const c = s * (j + 0.5); shop(f, c - s / 2 + 0.4, c + s / 2 - 0.4, 3.7, j % 3 === 1 ? c : undefined); for (const y of Y) { const bay = j % 2; win(f, c, y + 0.45, 2.5, 2.25, "wide", bay ? null : "stone"); if (bay) { slab("panel", f, c - 1.62, c - 1.28, y, y + 3.2, 0.12); slab("panel", f, c + 1.28, c + 1.62, y, y + 3.2, 0.12); rect("panel", f, c - 1.28, c + 1.28, y, y + 0.43, 0.05); fence(f, c - 1.27, c + 1.27, y + 0.4, 0.14); } } }
      slab("stone", f, 0, f.l, 17.9, 18.1, 0.1);
    }
    for (const i of [0, 3, 4, 5]) for (const y of Y) row(W[i], Math.round(W[i].l / 4), y + 0.6, 1.8, 1.9, "wide", "stone"); rect("garage", W[5], 2, 6, 0.05, 2.9, 0.03, true); rect("garage", W[3], 5, 9, 0.05, 2.9, 0.03, true);
    const P = [[33.5, -25], [51, -25.4], [51.3, -15.5], [33.7, -15.1]], V = block(P, 21.4, "painted", "white", { base: 17.6, deep: 0.3, cope: "frame" }); row(V[2], 5, 17.9, 2.4, 2.4, "wide", null); row(V[3], 3, 17.9, 2.2, 2.4, "wide", null);
    flat("deck", [[28, -14.6], [55, -15], [55.1, -8.8], [28.2, -8.2]], 17.66); for (let i = 0; i < 12; i++) unitBox(28.6 + (i % 3) * 3, -40 + Math.floor(i / 3) * 3.2, 17.6, 1, 1, 0.9);
  }

  for (const [k, ring] of GROUND) { flat(k, ring, 0.05); ring.forEach((_, i) => { const f = wall(ring, i); rect(k, f, 0, f.l, 0, 0.05, 0); }); }
  for (const [g, a] of [[h15, 1.6], [h19, 4.3], [h25, 1.6], [h29, 4.8], [h31, 1.6]]) { const p = g.W.at(a, 0, 2.2); box("walk", 21.4, p[0], 0.051, 0.075, p[2] - 0.6, p[2] + 0.6); } for (const z of [-68.4, -76]) box("walk", 21.9, 26.5, 0.051, 0.075, z - 0.6, z + 0.6);

  const group = new THREE.Group(); group.name = "addison-lincoln-area";
  for (const [key, b] of Object.entries(buf)) { if (!b.p.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); const m = new THREE.Mesh(g, MATS[key]); m.name = key; m.castShadow = m.receiveShadow = true; group.add(m); }
  if (landscape) {
    // street and yard trees where the LiDAR and the aerial show them, [x, z, height]
    const trees = [[-46.5, -1.2, 6.5], [-39.8, -1.2, 6], [-57, 19.4, 6.5], [-49.5, 19.4, 7], [-43.5, 19.4, 6], [-38.5, 19.4, 5.8], [-33.8, 19.4, 6], [23.9, -49.5, 4.5], [24.3, -59.5, 4.5], [23.4, -85, 10.5], [23.2, -78, 7], [23.5, -92, 9]];
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), yAxis = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.12, 1, 6, 1, true), mat("bark", 0x5b4d3e), trees.length), crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), mat("leaves", 0xffffff, { flatShading: true }), trees.length * 5);
    trees.forEach(([x, z, h], i) => { trunks.setMatrixAt(i, m4.compose(v.set(x, h * 0.32, z), q.identity(), s.set(1, h * 0.64, 1))); for (let j = 0; j < 5; j++) { const a = i + j * 1.7, r = h * (j ? 0.19 : 0.25), d = j ? r * 0.85 : 0; crowns.setMatrixAt(i * 5 + j, m4.compose(v.set(x + d * Math.cos(a), h - r * (j ? 1.7 : 1), z + d * Math.sin(a)), q.setFromAxisAngle(yAxis, a), s.set(r, r, r))); crowns.setColorAt(i * 5 + j, c.set((i + j) % 2 ? "#5f7d3d" : "#6f8846")); } });
    trunks.name = "trunks"; crowns.name = "crowns"; for (const t of [trunks, crowns]) { t.castShadow = t.receiveShadow = true; group.add(t); }
  }
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap(([x, z]) => [x + ox, z + oz]);
/** The buildings with their sidewalks and front yards. The streets, the tracks and the viaduct between them aren't included. */
export function addisonLincolnAreaSite(origin = ADDISON_LINCOLN_AREA_CENTRE) { return [...Object.values(R), ...GROUND.map(([, r]) => r)].map((r) => place(r, shift(origin))); }
export function addisonLincolnAreaBuildingFootprints(origin = ADDISON_LINCOLN_AREA_CENTRE) { return Object.values(R).map((r) => place(r, shift(origin))); }
