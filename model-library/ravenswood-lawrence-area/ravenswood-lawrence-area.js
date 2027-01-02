/*
 * Seven buildings around Lawrence and Ravenswood Aves in Chicago, within 100 ft of the cab ride's Ravenswood platforms
 * (TODO #27): Ravenswood Station (shops under a parking deck), the brick lofts at 4801-4809 and 4745 N Ravenswood, the Golden
 * Nugget Pancake House, 4747 N Ravenswood, the Chase branch and The Raven Too apartments.
 *
 * Outlines are OpenStreetMap's. Heights and roofs come from Cook County LiDAR (2017 points; the 2022 surface for Chase and The
 * Raven Too, which are newer) and the 2025 aerial. The Golden Nugget's west front follows Warren LeMay's photos (CC BY-SA 4.0).
 * ASSUMED: every other wall, as no usable photo was found, so their windows, doors, shopfronts and colors only suit each
 * building's size and kind. Shop signs are left off, and so are the cars on the roof deck.
 *
 * y = 0 is the sidewalk, about 182.3 m NAVD88 (181.9 to 182.6 m from place to place; drawn flat). Metres; +x east, +z south.
 * 30,304 triangles, 26 materials.
 */
export const RAVENSWOOD_LAWRENCE_AREA_CENTRE = [-87.6744, 41.9691];
export const RAVENSWOOD_LAWRENCE_AREA_BBOX = [-87.675545, 41.967885, -87.673409, 41.969939];

const [LON0, LAT0] = RAVENSWOOD_LAWRENCE_AREA_CENTRE, KZ = 111070;
const shift = (o) => [(LON0 - o[0]) * 111320 * Math.cos((o[1] * Math.PI) / 180), (o[1] - LAT0) * KZ];

// outlines in local metres, [x, z]
const R = {
  station: [[-92.2, 19.7], [-82.3, 19.4], [-82.5, 18.2], [-54.9, 18.1], [-54.9, 16.8], [-48, 16.6], [-45.9, 17.8], [-43.2, 18.3], [-40.1, 17.6], [-37.2, 15.8], [-35.7, 13.6], [-35, 10.1], [-35.7, 6.8], [-37.2, 4.4], [-37.5, 0], [-16.2, -0.2], [-17.5, -93.2], [-94.8, -91.7]],
  lofts4801: [[31.3, 16.4], [30.9, -1.8], [45.6, -2.1], [45.2, -16], [30.4, -15.6], [30.1, -34.1], [44.9, -34.4], [44.7, -48.1], [29.9, -47.8], [29.6, -66.5], [50.5, -67], [50.1, -81.2], [72, -81.7], [72.3, -71.4], [78.3, -71.6], [78.7, -58.8], [77.3, -58.8], [77.3, -57.3], [75.8, -57.2], [75.9, -49.1], [60.4, -48.8], [60.6, -34.9], [78.8, -35.4], [78.9, -29.6], [76.4, -29.6], [76.6, -16.8], [60.6, -16.5], [60.8, -2.4], [79.6, -2.7], [79.9, 5.5], [76.7, 5.6], [76.9, 15.5]],
  nugget: [[31.7, 59.7], [31.4, 42.8], [52.6, 42.3], [52.9, 59.4]],
  shop4747: [[50.9, 79.3], [50.7, 74.9], [32.3, 75.2], [32, 62], [50.4, 61.6], [50.2, 59.7], [56.6, 59.6], [57.1, 79.2]],
  lofts4745: [[33.6, 104.5], [33.1, 87], [81.6, 86], [82, 103.5]],
  chase: [[-63.5, 43.4], [-38.6, 43.1], [-38.3, 69.2], [-63.2, 69.6]],
  raven: [[-69.7, 89.3], [-40.7, 88.8], [-39.7, 134.2], [-69, 134.9]],
};
// sidewalks and strips of lawn, [kind, ring]
const GROUND = [
  ["walk", [[-92.3, 25.2], [-92.2, 19.7], [-82.3, 19.4], [-82.5, 18.2], [-54.9, 18.1], [-54.9, 16.8], [-48, 16.6], [-45.9, 17.8], [-43.2, 18.3], [-40.1, 17.6], [-37.2, 15.8], [-35.7, 13.6], [-35, 10.1], [-35.7, 6.8], [-37.2, 4.4], [-37.5, 0], [-32.4, -0.05], [-31.8, 16], [-34.6, 21.4], [-40, 24.8]]],
  ["walk", [[25.2, -66.5], [27.6, -66.5], [28.9, 18.6], [80, 17.4], [80.1, 21.4], [30, 22.6], [26.6, 19.6]]], ["lawn", [[27.6, -66.5], [29.6, -66.5], [29.9, -47.8], [44.7, -48.1], [44.9, -34.4], [30.1, -34.1], [30.4, -15.6], [45.2, -16], [45.6, -2.1], [30.9, -1.8], [31.3, 16.4], [76.9, 15.5], [80, 15.4], [80, 17.4], [28.9, 18.6]]],
  ["walk", [[26.8, 39.8], [29.6, 37.4], [56, 36.8], [56.1, 42.2], [52.6, 42.3], [31.4, 42.8], [31.7, 59.7], [29.2, 59.7], [30, 104.5], [27.6, 104.5]]], ["lawn", [[29.2, 59.7], [31.7, 59.7], [32, 62], [32.3, 75.2], [50.7, 74.9], [50.9, 79.3], [51, 86.6], [33.1, 87], [33.6, 104.5], [30, 104.5]]],
  ["walk", [[-66, 38.8], [-38.4, 38.5], [-34, 41.5], [-33.7, 69.1], [-38.3, 69.2], [-38.6, 43.1], [-63.5, 43.4], [-66, 43.5]]], ["walk", [[-40.7, 88.8], [-36.4, 88.7], [-35.4, 134.1], [-39.7, 134.2]]],
];
const area2 = (r) => r.reduce((s, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * z; }, 0);

export function buildRavenswoodLawrenceArea({ THREE, origin = RAVENSWOOD_LAWRENCE_AREA_CENTRE, landscape = true } = {}) {
  const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `adl-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const grey = (v) => `rgb(${v},${v},${v})`;
  const courses = canvas(512, 512, (g, w, h) => { const r = seeded(5); g.fillStyle = grey(196); g.fillRect(0, 0, w, h); for (let j = 0; j < 32; j++) for (let i = -1; i < 11; i++) { g.fillStyle = grey(214 + Math.floor(r() * 41)); g.fillRect(i * 51.2 + (j % 2) * 25.6 + 1, j * 16 + 1, 49, 14); } });
  const sash = canvas(128, 192, (g, w, h) => { g.fillStyle = "#e4e2da"; g.fillRect(0, 0, w, h); g.fillStyle = "#65767f"; g.fillRect(10, 10, 108, 80); g.fillStyle = "#566770"; g.fillRect(10, 100, 108, 82); g.fillStyle = "#c9cbc4"; g.fillRect(10, 10, 108, 26); });
  const wide = canvas(192, 192, (g, w, h) => { g.fillStyle = "#26292c"; g.fillRect(0, 0, w, h); g.fillStyle = "#6c8290"; g.fillRect(7, 7, 86, 178); g.fillRect(100, 7, 85, 118); g.fillStyle = "#5d727f"; g.fillRect(100, 132, 85, 53); });
  const door = canvas(256, 128, (g, w, h) => { g.fillStyle = "#e6e4de"; g.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { g.strokeStyle = "#bdbab2"; g.lineWidth = 2; g.strokeRect(i * 32 + 5, j * 32 + 5, 22, 22); } });
  const seam = canvas(256, 64, (g, w, h) => { g.fillStyle = "#86a895"; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = "#587a68"; g.fillRect(i * 32, 0, 5, h); g.fillStyle = "#a5c2b1"; g.fillRect(i * 32 + 5, 0, 3, h); } });
  const sedum = canvas(256, 256, (g, w, h) => { const r = seeded(3); g.fillStyle = "#77754c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { g.fillStyle = ["#6b7340", "#8a7f57", "#5d6a38", "#806a4b"][i % 4]; g.fillRect(r() * w, r() * h, 5, 5); } });
  const MATS = {
    red: mat("red-brick", 0xa0604f, { map: courses }), brown: mat("brown-brick", 0x95705f, { map: courses }), buff: mat("buff-brick", 0xc6ab8b, { map: courses }), common: mat("common-brick", 0xb59478, { map: courses }), dark: mat("charcoal-brick", 0x6b6a6c, { map: courses }), painted: mat("pale-panels", 0xd3d0c8),
    stone: mat("limestone", 0xcdc6b6), trim: mat("white-trim", 0xe6e4de), sash: mat("sash-windows", 0xffffff, { map: sash, roughness: 0.55 }), wide: mat("wide-windows", 0xffffff, { map: wide, roughness: 0.5 }), glass: mat("shop-glass", 0x566a74, { roughness: 0.5 }), frame: mat("dark-frames", 0x2b2e31), rail: mat("rails", 0x3a3d40), garage: mat("garage-doors", 0xffffff, { map: door }),
    white: mat("white-roof", 0xdedfdc), gravel: mat("gravel-roof", 0xb5ae9d), parking: mat("parking-deck", 0xc2bba9), sedum: mat("green-roof", 0xffffff, { map: sedum }), unit: mat("roof-units", 0xa4a8a9),
    seam: mat("green-metal", 0xffffff, { map: seam }), yellow: mat("yellow-band", 0xdcb95a), blue: mat("blue-canopy", 0x3f6fae), walk: mat("sidewalk", 0xcbc7bc), lawn: mat("lawn", 0x7f9057),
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
  // walls up to `top`, a coping, and the roof `deep` below it; `base` is where the walls start, one height or one per wall
  const block = (ring, top, mats, roof = "white", { deep = 0.45, base = 0, cope = "stone", t = 0.28 } = {}) => {
    const W = ring.map((_, i) => wall(ring, i)), inn = inset(ring, t), I = area2(ring) > 0;
    W.forEach((f, i) => { rect(typeof mats === "string" ? mats : mats[i] || mats.rest, f, 0, f.l, Array.isArray(base) ? base[i] : base, top, 0); const p = ring[i], q = ring[(i + 1) % ring.length], a = inn[i], b = inn[(i + 1) % ring.length]; poly(cope, [[p[0], top, p[1]], [q[0], top, q[1]], [b[0], top, b[1]], [a[0], top, a[1]]], [0, 1, 0]); poly(typeof mats === "string" ? mats : mats.rest, [[a[0], top - deep, a[1]], [b[0], top - deep, b[1]], [b[0], top, b[1]], [a[0], top, a[1]]], f.n.map((v) => -v)); });
    flat(roof, inn, top - deep); return W;
  };
  const unitBox = (x, z, y, w = 1.6, d = 1.2, h = 1) => { box("unit", x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2); box("frame", x - w * 0.3, x + w * 0.3, y + h, y + h + 0.05, z - d * 0.3, z + d * 0.3); };
  const fence = (f, a0, a1, y, o = -0.06) => { const pt = (a, h) => f.at(a, y + h, o); for (const h of [0.12, 1.02]) poly("rail", [pt(a0, h), pt(a1, h), pt(a1, h + 0.05), pt(a0, h + 0.05)], f.n), poly("rail", [pt(a0, h), pt(a1, h), pt(a1, h + 0.05), pt(a0, h + 0.05)], f.n.map((v) => -v)); const n = Math.round((a1 - a0) / 0.35); for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; for (const s of [1, -1]) poly("rail", [pt(a - 0.015, 0), pt(a + 0.015, 0), pt(a + 0.015, 1.02), pt(a - 0.015, 1.02)], f.n.map((v) => v * s)); } };

  // upper floors of evenly spaced windows
  const floors = (f, n, ys, w, h, kind = "sash", sill = "stone", a0 = 0, a1 = f.l) => { for (const y of ys) row(f, n, y, w, h, kind, sill, a0, a1); };

  // ======== Ravenswood Station: shops under a parking deck, with a round-cornered tower at Lawrence and Ravenswood ========
  {
    const TOP = 15.1, D = 13.6, yard = [[-88, -91.85], [-57, -92.45], [-57, -83.9], [-88, -83.6]];
    const main = [...R.station.slice(0, 17), yard[1], yard[2], yard[3], yard[0], R.station[17]], W = block(main, TOP, "buff", "parking", { deep: TOP - D });
    block(yard, 9.6, "buff", "gravel", { deep: 1.9 });
    // taller blocks along the deck's edges; where one stands on an outside wall it starts at the top of that wall
    const rise = (ring, top, roof, outer, deep = 0.35, m = "buff") => block(ring, top, m, roof, { deep, base: ring.map((_, i) => (outer.includes(i) ? TOP : D)) });
    const T = [[-58.2, 18.11], [-54.9, 18.1], ...R.station.slice(4, 15), [-41.5, 0], [-41.5, 2], [-58.2, 2]], t = T.map((_, i) => wall(T, i));
    rise(T, 18.7, "sedum", [...Array(13).keys()], 0.9);
    rise([[-94.8, -91.7], yard[0], yard[3], [-67, -83.8], [-67, -74], [-85.6, -74], [-85.6, -65], [-94.18, -65]], 17.1, "sedum", [0, 1, 2, 7]);
    rise([yard[1], [-47.5, -92.63], [-47.5, -83.9], yard[2]], 17.6, "white", [0, 3]); rise([[-93.08, -18], [-87.6, -18], [-87.6, -8], [-92.85, -8]], 16.7, "sedum", [3]);
    rise([[-92.2, 19.7], [-82.3, 19.4], [-82.5, 18.2], [-82.5, 11], [-92.4, 11]], 17.1, "white", [0, 1, 4]);
    box("unit", -60.4, -57, D, 16.9, -73.5, -63.5); box("painted", -22.4, -18.4, D, 16.9, -13, -3); for (const z of [-71.5, -69.5, -67.5, -65.5]) box("frame", -59.6, -57.8, 16.9, 17, z - 0.7, z + 0.7);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) unitBox(-92.6 + i * 1.7, -80 + j * 2.9 + (j > 1 ? 2 : 0), 16.75, 1.3, 1.9, 1.2);
    for (const [x, z, w, d, h] of [[-54.5, 9, 3.6, 4.2, 1.6], [-47, 7, 3.6, 3.2, 1.9], [-47, 12.4, 4.2, 3, 1.7], [-88.6, 15.6, 2.4, 3.6, 1]]) unitBox(x, z, x < -80 ? 16.75 : 17.8, w, d, h);
    for (const [x, z, w, d, h] of [[-71, -89, 4, 2.4, 1.8], [-63, -88.5, 5, 3, 2.2]]) unitBox(x, z, 7.7, w, d, h); flat("sedum", [[-87.4, -91.2], [-75, -91.4], [-75, -84.4], [-87.4, -84.2]], 7.74);
    flat("sedum", [[-93.6, -62], [-92.4, -62], [-91.5, -19.5], [-92.6, -19.5]], D + 0.04); flat("sedum", [[-44, -92], [-26, -92.4], [-26, -90], [-44, -89.6]], D + 0.04);
    // the ramp up, and the deck's painted stalls and lamps
    flat("frame", [[-66.2, -81.6], [-48, -81.6], [-48, -75], [-66.2, -75]], D + 0.03); for (const z of [-82, -78.3, -74.9]) box("stone", -66.9, -47.6, D, D + 1.05, z - 0.15, z + 0.15);
    for (const [x, z0] of [[-90.6, -60], [-79, -60], [-73.9, -60], [-63, -60], [-57.9, -60], [-43.5, -72], [-38.4, -72], [-24.4, -84]]) for (let z = z0; z < -4; z += 2.7) { if (x < -90 && z > -20 && z < -6) continue; if (x > -25 && z > -15) continue; flat("trim", [[x, z], [x + 5, z], [x + 5, z + 0.1], [x, z + 0.1]], D + 0.02); }
    for (const x of [-73.9, -57.9, -38.4]) for (const z of [-52, -34, -16]) { box("rail", x - 0.08, x + 0.08, D, D + 6, z - 0.08, z + 0.08); box("rail", x - 0.9, x + 0.9, D + 6, D + 6.12, z - 0.15, z + 0.15, ""); }
    // Lawrence Ave front
    { const f = W[2], n = 5; for (let i = 0; i < n; i++) { const a = (f.l * i) / n, b = (f.l * (i + 1)) / n, c = (a + b) / 2; shop(f, a + 0.5, b - 0.5, 4, i % 2 ? c : undefined); for (const y of [5.9, 10]) { win(f, c - 1.15, y, 2.1, 2.5, "wide", null); win(f, c + 1.15, y, 2.1, 2.5, "wide", null); slab("stone", f, a + 0.5, b - 0.5, y - 0.2, y - 0.02, 0.1); } } slab("stone", f, 0, f.l, 4.75, 5, 0.12); slab("stone", f, 0, f.l, 13.9, 14.15, 0.1); }
    { const f = W[0]; shop(f, 1, f.l - 1, 4, f.l / 2); slab("stone", f, 0, f.l, 4.75, 5, 0.12); floors(f, 3, [5.9, 10], 2.1, 2.5, "wide"); slab("stone", f, 0, f.l, 13.9, 14.15, 0.1); }
    // the tower: brick, then glass round the corner on every floor
    for (let i = 1; i < 13; i++) { const f = t[i]; if (f.l < 1.5) continue; for (const [y0, y1] of [[0.55, 4.2], [5.4, 8.8], [9.8, 13.2], [14.4, 17]]) { rect("glass", f, 0.14, f.l - 0.14, y0, y1, 0.03); const n = Math.max(1, Math.round(f.l / 1.5)); for (let k = 0; k <= n; k++) { const a = 0.14 + ((f.l - 0.28) * k) / n; slab("frame", f, Math.max(0.14, a - 0.04), Math.min(f.l - 0.14, a + 0.04), y0, y1, 0.08); } slab("stone", f, 0, f.l, y1 + 0.02, y1 + 0.22, 0.1); } slab("stone", f, 0, f.l, 18.2, 18.68, 0.14); }
    // the sides: brick piers; the drive in off Ravenswood
    { const f = W[14]; for (const c of [7, 13.5]) { rect("frame", f, c - 2.4, c + 2.4, 0.03, 4, 0.03); slab("stone", f, c - 2.7, c + 2.7, 4, 4.35, 0.12); } floors(f, 4, [6, 10], 2, 2.2, "wide"); }
    for (const [i, n] of [[15, 16], [main.length - 1, 18]]) { const f = W[i]; for (let k = 1; k < n; k++) slab("buff", f, (f.l * k) / n - 0.35, (f.l * k) / n + 0.35, 0, 14, 0.18); slab("stone", f, 0, f.l, 14.02, 14.3, 0.2); for (let k = 0; k < n; k += 2) win(f, (f.l * (k + 0.5)) / n, 10.1, 3, 1.5, "wide", "stone"); }
    { const f = W[16]; floors(f, 6, [6, 10], 2, 2, "wide"); for (const c of [6, 12]) rect("garage", f, c - 1.9, c + 1.9, 0.03, 4, 0.03, true); slab("stone", f, 0, f.l, 14.02, 14.3, 0.12); }
  }

  // ======== 4801-4809 N Ravenswood: three brick loft wings joined in a comb, with a tall chimney ========
  {
    const r = R.lofts4801, lowRing = [[50.5, -67], [50.1, -81.2], [72, -81.7], [72.3, -71.4], [78.3, -71.6], [78.43, -67.5]], high = [...r.slice(0, 11), [78.43, -67.5], ...r.slice(15)];
    const W = block(high, 17.1, "red", "gravel", { deep: 0.9 }), L = block(lowRing, 5.6, "common", "gravel", { deep: 0.8 }), Y = [1.3, 5.4, 9.4, 13.2];
    W.forEach((f, i) => { if (f.l < 7) return; const n = Math.max(2, Math.round(f.l / 4)), street = f.n[0] < -0.7 || f.n[2] > 0.7; slab("stone", f, 0, f.l, 16.3, 16.55, 0.1); if (i !== 10) slab("stone", f, 0, f.l, 4.6, 4.78, 0.07); if (street) for (let k = 0; k <= n; k++) { const a = Math.min(Math.max((f.l * k) / n, 0.4), f.l - 0.4); slab("red", f, a - 0.35, a + 0.35, 4.8, 16.3, 0.16); } for (let k = 0; k < n; k++) for (const y of Y) { if (i === 10 && y < 6) continue; const c = (f.l * (k + 0.5)) / n; win(f, c - 0.72, y, 1.3, 2.2); win(f, c + 0.72, y, 1.3, 2.2, "sash", null); } });
    { const f = W[high.length - 1]; for (const a of [9, 27, 40]) entry(f, a, "stone"); } for (const k of [2, 6]) entry(W[k], W[k].l / 2, "stone");
    for (const f of [L[1], L[2]]) floors(f, 3, [1.6], 1.4, 1.8);
    // low walls where the links meet the wings, skylights, long cooling units, and the stair and lift houses at the alley end
    for (const [x0, x1, z] of [[45.4, 60.6, -2.3], [45.1, 60.5, -16.2], [44.9, 60.5, -34.6], [44.7, 60.4, -48.4]]) box("red", x0, x1, 16.2, 17, z - 0.15, z + 0.15);
    for (const z0 of [-62, -28.5]) for (const x of [48.5, 57]) for (const z of [z0, z0 + 7]) { box("stone", x - 2.3, x + 2.3, 16.2, 16.7, z - 1.4, z + 1.4); box("frame", x - 1.9, x + 1.9, 16.7, 16.95, z - 1, z + 1); }
    for (const [x, z] of [[43.6, -62.5], [61, -62.5], [39.7, -54], [61, -54], [44.6, -29], [65, -29], [40.4, -21.5], [65.8, -21.5]]) for (const s of [-0.75, 0.75]) box("unit", x + s - 0.6, x + s + 0.6, 16.5, 18, z - 2.6, z + 2.6, ""); box("frame", 41, 54.6, 16.2, 16.24, 1, 10.5);
    for (const [x, z] of [[36.2, 7.6], [39, 10.4], [41.6, 13.2], [50.8, 7.5], [58.7, 7.5], [56, 11.6], [59.6, 11.4], [68, 13]]) for (const s of [-0.7, 0.7]) unitBox(x + s, z, 16.2, 1.1, 2, 1);
    box("red", 71.8, 75.1, 16.1, 19.2, -66.6, -53.5); box("red", 72, 77.9, 16.1, 18.7, -34.3, -30.3); box("red", 72.2, 75.5, 16.1, 18.8, -1.9, 3.4); box("white", 47.8, 53.5, 16.2, 16.8, -42, -37.4);
    { const C = [77, -65.8], H = 49.4, ring = (q, y) => Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; return [C[0] + q * Math.cos(a), y, C[1] + q * Math.sin(a)]; }), skirt = (k, a, b) => a.forEach((_, i) => { const j = (i + 1) % 16; poly(k, [a[i], a[j], b[j], b[i]], [a[i][0] + a[j][0] - 2 * C[0], 0, a[i][2] + a[j][2] - 2 * C[1]]); });
      const a = ring(1.6, 15), b = ring(1.3, H - 1.4), c = ring(1.5, H - 1.2), d = ring(1.5, H), e = ring(1.05, H); skirt("common", a, b); skirt("common", b, c); skirt("common", c, d); d.forEach((_, i) => { const j = (i + 1) % 16; poly("stone", [d[i], d[j], e[j], e[i]], [0, 1, 0]); }); poly("frame", ring(1.05, H - 0.1), [0, 1, 0]); }
  }

  // ======== The Golden Nugget: brick under a green metal awning and a yellow band (the west front is from photos) ========
  {
    const W = block(R.nugget, 5.3, "brown", "white", { deep: 0.8, cope: "trim" }), [w, n, e] = [W[0], W[1], W[2]], OUT = 0.95;
    for (const f of [w, n, e]) {
      rect("yellow", f, 0, f.l, 4.55, 5.18, 0.1); poly("trim", [f.at(0, 5.18, 0), f.at(f.l, 5.18, 0), f.at(f.l, 5.18, 0.1), f.at(0, 5.18, 0.1)], [0, 1, 0]);
      const x0 = f === w ? 0 : -OUT, x1 = f === e ? f.l : f.l + OUT; // mitred round the two street corners
      poly("seam", [f.at(x0, 3.05, OUT), f.at(x1, 3.05, OUT), f.at(f.l, 4.55, 0.1), f.at(0, 4.55, 0.1)], [f.n[0], 0.6, f.n[2]], 2.4); rect("yellow", f, x0, x1, 2.9, 3.05, OUT); poly("trim", [f.at(x0, 2.9, OUT), f.at(x1, 2.9, OUT), f.at(f.l, 2.9, 0), f.at(0, 2.9, 0)], [0, -1, 0]);
    }
    for (const [f, a, s] of [[w, 0, -1], [e, e.l, 1]]) poly("seam", [f.at(a, 2.9, 0), f.at(a, 2.9, OUT), f.at(a, 3.05, OUT), f.at(a, 4.55, 0.1), f.at(a, 4.55, 0)], f.a3.map((v) => v * s));
    slab("stone", w, 0, w.l, 0, 0.5, 0.06); slab("stone", n, 0, n.l, 0, 0.5, 0.06);
    for (const c of [5.1, 9.9, 14.5]) { rect("glass", w, c - 1.95, c + 1.95, 1.15, 2.75, 0.03); slab("stone", w, c - 2.05, c + 2.05, 1, 1.14, 0.1); for (const x of [-1.95, 0, 1.95]) slab("frame", w, c + x - 0.04, c + x + 0.04, 1.15, 2.75, 0.08); }
    for (let i = 0; i < 11; i++) { const c = (n.l * (i + 0.5)) / 11; if (i === 5) entry(n, c, "frame"); else { rect("glass", n, c - 0.55, c + 0.55, 0.9, 2.75, 0.03); slab("stone", n, c - 0.62, c + 0.62, 0.76, 0.89, 0.1); } } row(e, 4, 1.15, 1.6, 1.5, "wide", "stone");
    for (const [x, z, a, b, h] of [[41.6, 49.4, 2, 1.6, 1.3], [45, 49.2, 2, 1.8, 1.4], [37, 54, 1.8, 2.6, 1.2], [44.5, 54, 1.4, 1.4, 1], [35, 47.6, 1.4, 1.4, 0.8]]) unitBox(x, z, 4.5, a, b, h);
  }

  // ======== 4747 N Ravenswood: a low shop and a taller bar behind it ========
  {
    const front = [[50.7, 74.9], [32.3, 75.2], [32, 62], [50.4, 61.6]], back = [[50.9, 79.3], [50.2, 59.7], [56.6, 59.6], [57.1, 79.2]], F = block(front, 4.9, "brown", "white"), B = block(back, 6.7, "common", "white"), f = F[1];
    shop(f, 0.8, 5.2, 3.1, 4.2); row(f, 2, 1.2, 2.2, 1.9, "wide", "stone", 5.8, f.l); slab("stone", f, 0, f.l, 3.7, 3.9, 0.08); row(F[0], 4, 1.4, 1.4, 1.6); row(F[2], 4, 1.4, 1.4, 1.6); row(B[2], 4, 3.4, 1.4, 1.8); rect("garage", B[2], 2, 5.2, 0.03, 2.8, 0.03, true); unitBox(45, 67, 4.45, 1.4, 1.4, 0.9); unitBox(37, 71, 4.45, 1, 1, 0.6);
  }

  // ======== 4745 N Ravenswood: a long four-story brick loft ========
  {
    const W = block(R.lofts4745, 17.5, { rest: "common", 0: "red" }, "white", { deep: 0.45 }), [w, n, e, s] = W, Y = [1.3, 5.5, 9.6, 13.6];
    for (let k = 0; k <= 4; k++) slab("red", w, Math.min(Math.max((w.l * k) / 4 - 0.35, 0), w.l - 0.7), Math.min(Math.max((w.l * k) / 4 + 0.35, 0.7), w.l), 4.6, 16.4, 0.16); for (let k = 0; k < 4; k++) for (const y of Y) { const c = (w.l * (k + 0.5)) / 4; if (k === 1 && y < 2) { entry(w, c, "stone"); continue; } win(w, c, y, 2.7, 2.4, "wide"); } slab("stone", w, 0, w.l, 4.3, 4.55, 0.1); slab("stone", w, 0, w.l, 16.5, 16.8, 0.14);
    floors(n, 9, Y.slice(1), 1.5, 2); floors(s, 11, Y, 1.5, 2); floors(e, 3, Y.slice(1), 1.5, 2); rect("garage", e, 6, 10, 0.03, 3.4, 0.03, true);
    box("red", 55.5, 55.8, 17, 17.45, 86.9, 103.7); box("common", 72.6, 79, 17, 18.7, 87.4, 92.2); box("common", 76.5, 80.8, 17, 18.9, 99, 103.1); box("white", 42.5, 46, 17, 17.5, 87.3, 92.5); for (let i = 0; i < 16; i++) unitBox(38 + (i % 8) * 4.6, i < 8 ? 94 : 99, 17.05, 0.9, 0.9, 0.9);
  }

  // ======== Chase: a one-story branch with two raised corners, a green roof and a drive-up canopy ========
  {
    const W = block(R.chase, 6, "buff", "sedum", { deep: 0.75 }), [n, e, s, w] = W;
    block([[-63.3, 43.6], [-52, 43.45], [-52, 48], [-63.25, 48]], 6.9, "painted", "white", { base: 5.3, deep: 0.1, t: 0.15, cope: "trim" }); block([[-43.8, 43], [-38.45, 42.95], [-38.38, 50.5], [-43.8, 50.5]], 7, "stone", "white", { base: 0, deep: 0.1, t: 0.15, cope: "trim" });
    for (const [x0, x1, z0, z1] of [[-58, -48, 52.4, 53.8], [-49.4, -48, 53.8, 61.5], [-57, -46, 61.5, 65.4]]) flat("white", [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], 5.29); unitBox(-51.5, 54.5, 5.3, 3, 2.2, 1.4); unitBox(-51.5, 63.5, 5.3, 3, 2.2, 1.4);
    { for (let i = 0; i < 4; i++) { const c = 6.9 + i * 4.6; shop(n, c, c + 3.8, 3.9, i === 1 ? c + 1.9 : undefined); } for (let i = 0; i < 4; i++) { const c = 0.9 + i * 4.4; shop(e, c, c + 3.5, 3.9); } } for (const f of [s, w]) row(f, 5, 1.3, 2, 2.2, "wide"); for (const f of [s, w]) slab("stone", f, 0, f.l, 4.5, 4.7, 0.08);
    { const q = [[-43.8, 43], [-38.45, 42.95], [-38.38, 50.5], [-43.8, 50.5]], a = wall(q, 0), b = wall(q, 1); shop(a, 0.6, a.l - 0.6, 5, a.l / 2); shop(b, 0.6, b.l - 0.6, 5); }
    box("painted", -55.4, -47, 3.05, 3.6, 70.4, 76.2, ""); box("blue", -55.5, -46.9, 3.15, 3.5, 70.3, 76.3, "tb"); for (const x of [-54.6, -51.2, -47.8]) box("stone", x - 0.3, x + 0.3, 0, 3.05, 72.6, 74.2);
  }

  // ======== The Raven Too: four floors of apartments beside a one-story base with a planted roof ========
  {
    const lo = [[-69.7, 89.3], [-60, 89.13], [-59.3, 134.67], [-69, 134.9]], hi = [[-60, 89.13], [-40.7, 88.8], [-39.7, 134.2], [-59.3, 134.67]], L = block(lo, 4.3, "dark", "sedum", { deep: 0.5 }), H = block(hi, 14.6, { rest: "buff", 1: "dark" }, "sedum", { deep: 0.6, cope: "frame" }), Y = [0.9, 4.5, 7.8, 11], [n, e, s, w] = H;
    for (let k = 0; k < 10; k++) { const c = (e.l * (k + 0.5)) / 10, bay = k % 3 === 1; for (const y of Y) win(e, c, y, 2.6, 2.1, "wide", bay ? null : "stone"); if (bay) { slab("painted", e, c - 1.9, c - 1.5, 0, 14, 0.14); slab("painted", e, c + 1.5, c + 1.9, 0, 14, 0.14); for (const y of Y.slice(1)) { slab("frame", e, c - 1.5, c + 1.5, y - 0.35, y - 0.2, 1.2); fence(e, c - 1.5, c + 1.5, y - 0.2, 1.16); } } } slab("stone", e, 0, e.l, 3.85, 4.05, 0.1); entry(e, e.l / 2, "stone");
    floors(n, 4, Y, 1.8, 2, "wide"); floors(s, 4, Y, 1.8, 2, "wide"); floors(w, 10, Y.slice(1), 2, 2.1, "wide"); for (let k = 0; k < 11; k++) { const f = L[3]; rect("frame", f, (f.l * k) / 11 + 0.5, (f.l * (k + 1)) / 11 - 0.5, 1.3, 3, 0.03); } rect("garage", L[0], 2.4, 7.4, 0.03, 2.8, 0.03, true);
    for (const [z0, z1] of [[97, 107.5], [115, 125.5]]) flat("walk", [[-63.2, z0], [-60.1, z0], [-59.9, z1], [-63.2, z1]], 3.84);
    flat("white", [[-56.5, 92.5], [-46.5, 92.5], [-46, 127], [-53.5, 127], [-53.5, 115], [-55, 114], [-55, 105], [-53, 104], [-53, 99], [-56.5, 98.5]], 14.04); box("buff", -54.6, -52.2, 14.04, 16.1, 105.5, 111.5); for (const [x, z] of [[-50.5, 97.5], [-51, 122]]) unitBox(x, z, 14.04, 2, 4.2, 1.3); for (const [x, z] of [[-56.3, 93], [-45, 95.8], [-55.7, 100.8], [-44.8, 105.2], [-44.4, 119.2], [-55.4, 120.4], [-55, 128.8], [-45, 128.2]]) unitBox(x, z, 14.02, 1.3, 1.5, 0.9);
  }

  for (const [k, ring] of GROUND) { flat(k, ring, 0.05); ring.forEach((_, i) => { const f = wall(ring, i); rect(k, f, 0, f.l, 0, 0.05, 0); }); }

  const group = new THREE.Group(); group.name = "ravenswood-lawrence-area";
  for (const [key, b] of Object.entries(buf)) { if (!b.p.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); const m = new THREE.Mesh(g, MATS[key]); m.name = key; m.castShadow = m.receiveShadow = true; group.add(m); }
  if (landscape) {
    // street and yard trees where the LiDAR and the aerial show them, [x, z, height]
const trees = [[34, -12.5, 6.5], [38.5, -5.5, 6], [24.4, -9.5, 9], [45, 20, 3.6], [54.5, 19.8, 3.6], [65.5, 19.5, 3.6], [72.5, 19.4, 3.6], [-78, 23, 3.5], [-71, 23, 3.5], [-64, 23, 3.5], [30.9, 91, 10], [31.2, 102, 8], [36, 81, 7.5], [46, 82.5, 11]];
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
export function ravenswoodLawrenceAreaSite(origin = RAVENSWOOD_LAWRENCE_AREA_CENTRE) { return [...Object.values(R), ...GROUND.map(([, r]) => r)].map((r) => place(r, shift(origin))); }
export function ravenswoodLawrenceAreaBuildingFootprints(origin = RAVENSWOOD_LAWRENCE_AREA_CENTRE) { return Object.values(R).map((r) => place(r, shift(origin))); }
