/*
 * The west side of Union Park, Chicago: Ashland Avenue from Warren Boulevard to Lake Street, as it stood in 2026.
 * South to north: First Baptist Congregational Church (1869-71) and Carpenter Chapel (1869), the Rudolph school,
 * 140 N Ashland (1928) and 150 N Ashland (2024).
 *
 * y = 0 is about 181.6 m NAVD88 (the ground beside the buildings is 181.5 to 181.8). Metres: x east, y up, z south.
 *
 * Measured: outlines (OpenStreetMap, checked against Cook County's 2025 orthophoto); nave ridge 31, chapel 20.2 and 17,
 * school 11.6 and 16.8, 140 N Ashland 19 and 23.3 (2022 LiDAR, ISGS); 150 N Ashland 46.9 (published).
 * Scaled from photos: the spire's tip (64, give or take 3), the tower's and facades' details.
 * Assumed: see "Assumed" in union-park-west.md, which also lists the sources.
 *
 * Weight: about 79,000 triangles, 32 materials, about 4,000 instances
 */
export const UNION_PARK_WEST_CENTRE = [-87.6676, 41.8839];
const KZ = 111070, C0 = UNION_PARK_WEST_CENTRE;
const shift = (o) => [(C0[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - C0[1]) * KZ];

// OpenStreetMap outlines this model replaces, as local x, z round the centre
const OSM = {
  w209830049: [[44.3, 109.6], [5.9, 110.5], [1.5, 110.6], [1.6, 116.2], [-10.1, 116.4], [-10.4, 101.3], [-11.8, 101.3], [-11.9, 96.5], [1.2, 96.1], [1, 82.4], [8.6, 82.4], [9.8, 80.9], [9.8, 79.2], [24.6, 78.9], [24.6, 80.4], [26.2, 82], [38, 81.7], [38, 78.4], [44.8, 78.3], [45.4, 107.6], [44.2, 107.6]],
  w210281222: [[44.3, 109.6], [44.3, 112.7], [44.5, 124.9], [6.7, 125.9], [6.1, 113.4], [5.9, 110.5]],
  w209828566: [[5.9, -48.9], [5, -79.6], [13.8, -79.8], [34.9, -80.5], [35, -78.7], [42.6, -78.9], [43.4, -50], [30.5, -49.6], [30.5, -50.6], [27.7, -50.5], [27.6, -51.4], [22, -51.3], [22, -50.5], [19.2, -50.4], [19.2, -49.3]],
  w1243567408: [[42.2, -81.7], [34.9, -81.5], [34.9, -80.5], [13.8, -79.8], [12.9, -142], [38, -142.4], [39.9, -97], [41.9, -97]],
  r2817279: [[-130.3, 59.1], [-134.8, 54.3], [-135, 48.4], [-132.1, 45.3], [-134.6, 43], [-111.7, 19.3], [-111.8, 15.1], [-101.2, 14.8], [-93.8, 7.5], [-94.5, -15.6], [-64.7, -16.5], [-64.9, -20.9], [-57.5, -21.1], [-57.7, -27.2], [-19.1, -28.3], [-19, -22], [-6.1, -22.4], [-6, -17.4], [-3.8, -17.4], [-3.4, -7], [1.4, -2.4], [23.8, -25.6], [25.6, -23.9], [27.7, -26.1], [35.8, -26.1], [41.6, -21.1], [41.8, -13.5], [39.2, -10.8], [40.6, -9.4], [19.7, 12.1], [19.9, 16.9], [41.5, 38], [40.2, 39.4], [43, 42.1], [43, 50.3], [37.5, 55.5], [29.4, 55.4], [27.1, 53.2], [25.4, 54.9], [3.1, 32.9], [0.4, 35.6], [0.5, 40.8], [-2, 40.9], [-2, 44.1], [-21.7, 44.3], [-21.8, 42.1], [-24, 42.1], [-24, 41.3], [-29, 41.3], [-28.8, 58.2], [-53.5, 58.5], [-53.6, 43.4], [-58.8, 43.5], [-58.7, 52.1], [-82.6, 52.4], [-82.7, 44.4], [-94.5, 32.9], [-119, 58], [-121.3, 55.8], [-124.2, 58.8]],
};
// The ground the model covers: the 140-150 N Ashland lot, the school's block, the church's lot
const SITES = [
  [[0.8, -46.2], [47.2, -46.2], [47, -138], [38, -142.6], [11, -142.6], [11, -80.2], [0.8, -79.8]],
  [[-136, 62.4], [48.8, 60.6], [48.4, -31.6], [-97, -28.6], [-97, 14], [-113, 14], [-136, 40]],
  [[-12, 74.2], [49.8, 72.6], [49.9, 158.5], [45, 158.5], [44.8, 126.2], [6, 126.6], [5.6, 117], [-12, 117]],
];
// [west, south, east, north]
export const UNION_PARK_WEST_BBOX = (() => {
  const p = SITES.flat(), k = 111320 * Math.cos(C0[1] * Math.PI / 180), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
  return [C0[0] + Math.min(...xs) / k, C0[1] - Math.max(...zs) / KZ, C0[0] + Math.max(...xs) / k, C0[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();
// Flat closed rings [x0, z0, x1, z1, ..., x0, z0] round origin
const rings = (list, origin) => { const [ox, oz] = shift(origin); return list.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz])); };
export function unionParkWestSite(origin = C0) { return rings(SITES, origin); }
// For the map's `replaces`: the OpenStreetMap buildings this model stands for
export function unionParkWestBuildingFootprints(origin = C0) { return rings(Object.values(OSM), origin); }

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// ---------- textures ----------
const canvas = (THREE, size, draw) => {
  const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const css = (rgb, k = 1, a = 1) => `rgba(${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v * k)))).join(",")},${a})`;
// Soft-edged stains
const stains = (g, S, n, seed, rgb, a, r0, r1) => {
  for (let i = 0; i < n; i++) {
    const x = rnd(i, 1, seed) * S, y = rnd(i, 2, seed) * S, r = r0 + rnd(i, 3, seed) * (r1 - r0);
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
      if (x + dx + r < 0 || x + dx - r > S || y + dy + r < 0 || y + dy - r > S) continue;
      const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); q.addColorStop(0, css(rgb, 1, a)); q.addColorStop(1, css(rgb, 1, 0)); g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
    }
  }
};
/*
 * Lemont limestone, 8 x 8 m a tile: rock-faced blocks in uneven courses, buff to gray, some darkened by soot and a few
 * cut in new and paler (the 2026 patches).
 */
const stoneTexture = (THREE) => canvas(THREE, 1024, (g, S) => {
  g.fillStyle = "#cfc6ae"; g.fillRect(0, 0, S, S);
  let y = 0, row = 0;
  while (y < S) {
    let h = 30 + Math.floor(rnd(row, 1) * 26); if (S - y - h < 26) h = S - y;
    let x = 0, i = 0; const off = Math.floor(rnd(row, 2) * 70);
    while (x < S) {
      let w = 52 + Math.floor(rnd(row, i, 3) * 96); if (S - x - w < 46) w = S - x;
      const q = rnd(row, i, 4), base = q < 0.07 ? [250, 245, 230] : q < 0.17 ? [208, 197, 172] : q < 0.4 ? [240, 226, 192] : q < 0.72 ? [244, 235, 209] : [234, 222, 193], k = 0.95 + rnd(row, i, 5) * 0.1;
      const X = (x + off) % S, put = (a) => {
        g.fillStyle = css(base, k); g.fillRect(a + 1, y + 1, w - 2, h - 2);
        g.fillStyle = css(base, k * 1.09); g.fillRect(a + 2, y + 2, w - 5, 4);
        g.fillStyle = css(base, k * 0.8); g.fillRect(a + 2, y + h - 6, w - 4, 4); g.fillRect(a + w - 5, y + 3, 3, h - 7);
        for (let j = 0; j < 4; j++) { g.fillStyle = css(base, k * (rnd(row * 9 + j, i, 6) > 0.5 ? 1.06 : 0.92)); g.fillRect(a + 5 + rnd(row + j, i, 7) * (w - 30), y + 7 + rnd(row + j, i, 8) * (h - 20), 8 + rnd(row + j, i, 9) * 16, 4 + rnd(j, i, row) * 5); }
      };
      put(X); if (X + w > S) put(X - S);
      x += w; i++;
    }
    y += h; row++;
  }
  stains(g, S, 14, 21, [84, 76, 62], 0.12, 60, 190);
});
// Brick: 4 x 4 m a tile, faint courses, patches of tone and a little grime
const brickTexture = (THREE, rgb, wear, seed) => canvas(THREE, 512, (g, S) => {
  g.fillStyle = css(rgb, 0.93); g.fillRect(0, 0, S, S);
  for (let r = 0; r < 64; r++) for (let i = 0; i < 20; i++) { g.fillStyle = css(rgb, 1 + (rnd(i, r, seed) - 0.5) * wear); g.fillRect(((i + (r % 2) / 2) * 25.6) % S, r * 8, 24.6, 7.2); }
  stains(g, S, 9, seed, [30, 24, 20], 0.05 + wear * 0.12, 40, 130);
});
// Slate: 4 x 4 m a tile, staggered shingles in close grays
const slateTexture = (THREE) => canvas(THREE, 512, (g, S) => {
  g.fillStyle = "#3a3d41"; g.fillRect(0, 0, S, S);
  for (let r = 0; r < 20; r++) for (let i = 0; i < 16; i++) {
    const q = rnd(i, r, 31), k = 0.88 + q * 0.26, x = ((i + (r % 2) / 2) * 32) % S; g.fillStyle = q > 0.95 ? "#74787d" : css([88, 91, 95], k); g.fillRect(x, r * 25.6, 30.6, 23.8); if (x + 30.6 > S) g.fillRect(x - S, r * 25.6, 30.6, 23.8);
  }
});
// Green standing-seam metal, 4 m a tile: a seam every half metre, streaked
const seamTexture = (THREE) => canvas(THREE, 512, (g, S) => {
  g.fillStyle = "#8dbda8"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 8; i++) { g.fillStyle = css([141, 189, 168], 0.95 + rnd(i, 41) * 0.1); g.fillRect(i * 64, 0, 64, S); g.fillStyle = "#6c9a87"; g.fillRect(i * 64, 0, 4, S); g.fillStyle = "#a9d1bf"; g.fillRect(i * 64 + 4, 0, 3, S); }
  stains(g, S, 10, 43, [96, 116, 96], 0.2, 30, 110);
});
// White roof membrane, 16 m a tile: sheet laps and ponding stains
const roofTexture = (THREE) => canvas(THREE, 512, (g, S) => {
  g.fillStyle = "#dedcd6"; g.fillRect(0, 0, S, S); g.fillStyle = "rgba(120,118,110,0.22)"; for (let i = 0; i < 8; i++) g.fillRect(0, i * 64, S, 1.5);
  stains(g, S, 22, 51, [120, 108, 88], 0.08, 14, 80);
});
// Leaded glass, 3 m a tile: dark, muted quarries with lead lines, no pictures
const leadedTexture = (THREE) => canvas(THREE, 512, (g, S) => {
  const tones = [[46, 66, 62], [58, 78, 74], [44, 56, 72], [64, 72, 84], [74, 70, 52], [82, 60, 48], [52, 70, 56], [70, 84, 82]];
  g.fillStyle = "#24282a"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 22; j++) { g.fillStyle = css(tones[Math.floor(rnd(i >> 1, j >> 2, 61) * 4) + Math.floor(rnd(i, j, 62) * 4.99)], 1.5 + rnd(i, j, 63) * 0.55); g.fillRect(i * 32 + 2, j * 23.27 + 2, 28, 19.5); }
});
// Flat metal panels: 6 m a tile, a joint every 0.6 m
const panelTexture = (THREE) => canvas(THREE, 256, (g, S) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, S, S); for (let i = 0; i < 10; i++) { g.fillStyle = css([246, 246, 247], 0.98 + rnd(i, 71) * 0.03); g.fillRect(0, i * 25.6, S, 25.6); g.fillStyle = "rgba(90,95,102,0.17)"; g.fillRect(0, i * 25.6, S, 1.3); } });

export function buildUnionParkWest({ THREE, origin = C0 } = {}) {
  const root = new THREE.Group(); root.name = "union-park-west";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);

  // ---------- materials: one per look; tile = metres a texture covers ----------
  const mats = {}, tile = {}; let bags = {};
  const mat = (name, color, map = null, size = 4, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, map, roughness: 0.94, metalness: 0, vertexColors: true, ...o }); m.name = `upw-${name}`; mats[name] = m; tile[name] = size; };
  mat("stone", 0xffffff, stoneTexture(THREE), 8); mat("trim", 0xeee7d2); mat("slate", 0xffffff, slateTexture(THREE), 4); mat("copper", 0x6fa893);
  mat("seam", 0xffffff, seamTexture(THREE), 4); mat("leaded", 0xffffff, leadedTexture(THREE), 3); mat("tracery", 0x6b6458); mat("void", 0x2b2e30);
  mat("door", 0x6e4a34); mat("buff", 0xffffff, brickTexture(THREE, [200, 172, 138], 0.3, 7)); mat("rust", 0xffffff, brickTexture(THREE, [158, 120, 104], 0.34, 9));
  mat("brick", 0xffffff, brickTexture(THREE, [172, 128, 108], 0.26, 11)); mat("lime", 0xc6bda8); mat("school", 0xffffff, brickTexture(THREE, [182, 140, 115], 0.2, 13));
  mat("white", 0xdcd9cf); mat("roof", 0xffffff, roofTexture(THREE), 16); mat("coping", 0xb9b7b0); mat("darkroof", 0x57534d);
  const panels = panelTexture(THREE); mat("panel", 0xeeeef0, panels, 6); mat("gray", 0x868890, panels, 6); mat("dark", 0x3d4248); mat("green", 0x3f6b58);
  mat("unit", 0xa9aaa5); mat("unitdark", 0x5f6365); mat("tan", 0xa59b84); mat("pavers", 0xcac6bb); mat("turf", 0x5f8547); mat("lawn", 0x7b8f58); mat("walk", 0xbfbbb0); mat("soil", 0x6d5c47);

  // How each old material darkens: soot near the ground and high on the stone, a little on the brick
  const age = {
    stone: ([x, y, z]) => 1 - 0.13 * Math.exp(-y / 2.6) - 0.07 * Math.max(0, Math.min(1, (y - 20) / 11)) - 0.05 * rnd(Math.round(x), Math.round(y), Math.round(z)),
    trim: ([x, y, z]) => 1 - 0.2 * Math.exp(-y / 2.2) - 0.1 * rnd(Math.round(x * 2), Math.round(y), Math.round(z * 2)),
    copper: ([x, y, z]) => 1 - 0.14 * rnd(Math.round(x), Math.round(y / 3), Math.round(z)),
    brick: ([, y]) => 1 - 0.08 * Math.exp(-y / 3), lime: ([x, y, z]) => 1 - 0.13 * Math.exp(-y / 2) - 0.06 * rnd(Math.round(x), Math.round(y), Math.round(z)),
    school: ([, y]) => 1 - 0.07 * Math.exp(-y / 2), buff: ([, y]) => 1 - 0.1 * Math.exp(-y / 3), rust: ([, y]) => 1 - 0.1 * Math.exp(-y / 3),
  };

  // ---------- geometry helpers: every triangle goes in its material's bag ----------
  const tri = (m, a, b, c, n) => {
    const T = Math.abs(n.y) > 0.999 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0).cross(n).normalize(), B = Math.abs(n.y) > 0.999 ? new THREE.Vector3(0, 0, -1) : n.clone().cross(T), k = tile[m];
    for (const p of [a, b, c]) { const f = age[m] ? age[m](p) : 1; (bags[m] ||= []).push(p[0], p[1], p[2], n.x, n.y, n.z, (p[0] * T.x + p[1] * T.y + p[2] * T.z) / k, (p[0] * B.x + p[1] * B.y + p[2] * B.z) / k, f, f, f); }
  };
  // Three or more points in one plane, turned to face `to`
  const poly = (m, pts, to) => {
    const n = new THREE.Vector3(); for (let i = 1; i < pts.length - 1; i++) n.add(V(pts[i]).sub(V(pts[0])).cross(V(pts[i + 1]).sub(V(pts[0]))));
    if (n.lengthSq() < 1e-10) return; n.normalize();
    const flip = n.x * to[0] + n.y * to[1] + n.z * to[2] < 0; if (flip) n.negate();
    for (let i = 1; i < pts.length - 1; i++) flip ? tri(m, pts[0], pts[i + 1], pts[i], n) : tri(m, pts[0], pts[i], pts[i + 1], n);
  };
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]]; return { L, e, n, to: [n[0], 0, n[1]], at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], id: Math.round(Math.abs(p[0] * 31 + p[1] * 17 + q[0] * 7)) }; };
  // An outline on a wall, [s, y] points, with holes cut out
  const sheet = (m, w, out, holes = [], d = 0) => {
    const v = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = out.concat(...holes);
    for (const t of THREE.ShapeUtils.triangulateShape(v(out), holes.map(v))) poly(m, t.map((i) => w.at(all[i][0], all[i][1], d)), w.to);
  };
  // The sides of an outline between depths d0 and d1, facing in (a window's reveal) or out (a slab's edge)
  const edge = (m, w, out, d0, d1, inward) => {
    let area = 0; out.forEach(([a, b], i) => { const [c, e] = out[(i + 1) % out.length]; area += a * e - c * b; });
    out.forEach(([a, b], i) => { const [c, e] = out[(i + 1) % out.length], k = (area > 0) === inward ? 1 : -1, ns = -(e - b) * k, ny = (c - a) * k; poly(m, [w.at(a, b, d0), w.at(c, e, d0), w.at(c, e, d1), w.at(a, b, d1)], [w.e[0] * ns, ny, w.e[1] * ns]); });
  };
  const slab = (m, w, out, d0, d1, back = false) => { sheet(m, w, out, [], d1); edge(m, w, out, d0, d1, false); if (back) { const b = { ...w, to: [-w.to[0], 0, -w.to[2]] }; sheet(m, b, out, [], d0); } };
  const rect = (a, b, y0, y1) => [[a, y0], [b, y0], [b, y1], [a, y1]];
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "") => {      // skip: faces left out (b back, d bottom, t top, l, r)
    const P = w.at, E = w.e, up = [0, 1, 0];
    poly(m, [P(s0, y0, d1), P(s1, y0, d1), P(s1, y1, d1), P(s0, y1, d1)], w.to);
    if (!skip.includes("b")) poly(m, [P(s0, y0, d0), P(s1, y0, d0), P(s1, y1, d0), P(s0, y1, d0)], [-w.to[0], 0, -w.to[2]]);
    if (!skip.includes("l")) poly(m, [P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0)], [-E[0], 0, -E[1]]);
    if (!skip.includes("r")) poly(m, [P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0)], [E[0], 0, E[1]]);
    if (!skip.includes("t")) poly(m, [P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1)], up);
    if (!skip.includes("d")) poly(m, [P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1)], [0, -1, 0]);
  };
  const X = wall([0, 0], [1, 0]);                                 // free boxes: s is x, d is z
  const block = (m, x0, x1, z0, z1, y0, y1, skip = "d") => box(m, X, x0, x1, y0, y1, z0, z1, skip);
  // A roof or floor drawn in plan, [x, z] points, lifted to y = f(x, z)
  const lift = (m, pts, f, holes = []) => { const fy = typeof f === "number" ? () => f : f, v = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = pts.concat(...holes); for (const t of THREE.ShapeUtils.triangulateShape(v(pts), holes.map(v))) poly(m, t.map((i) => [all[i][0], fy(...all[i]), all[i][1]]), [0, 1, 0]); };
  // A square bar from a to b, `h` half its width
  const bar = (m, a, b, h, lay = [0, 1, 0]) => {
    const A = V(a), B = V(b), D = B.clone().sub(A).normalize(), S = D.clone().cross(V(lay)); if (S.lengthSq() < 1e-6) S.set(1, 0, 0); S.normalize(); const U = S.clone().cross(D), at = (P, i, j) => { const q = P.clone().addScaledVector(S, i * h).addScaledVector(U, j * h); return [q.x, q.y, q.z]; }, ds = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (let i = 0; i < 4; i++) { const p = ds[i], q = ds[(i + 1) % 4], n = S.clone().multiplyScalar(p[0] + q[0]).addScaledVector(U, p[1] + q[1]); poly(m, [at(A, ...p), at(A, ...q), at(B, ...q), at(B, ...p)], [n.x, n.y, n.z]); }
    poly(m, ds.map((p) => at(A, ...p)), [-D.x, -D.y, -D.z]); poly(m, ds.map((p) => at(B, ...p)), [D.x, D.y, D.z]);
  };
  // Regular rings of points round a centre, and the faces between two of them
  const ring = (cx, cz, y, apothem, n = 8) => Array.from({ length: n }, (_, i) => { const a = (i + 0.5) * 2 * Math.PI / n, r = apothem / Math.cos(Math.PI / n); return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]; });
  const loft = (m, a, b) => { const n = a.length, cx = a.reduce((s, p) => s + p[0], 0) / n, cz = a.reduce((s, p) => s + p[2], 0) / n, h = a[0][1] <= b[0][1] ? 0.001 : -0.001; a.forEach((p, i) => { const j = (i + 1) % n, mx = (p[0] + a[j][0] + b[i][0] + b[j][0]) / 4 - cx, mz = (p[2] + a[j][2] + b[i][2] + b[j][2]) / 4 - cz; poly(m, [p, a[j], b[j], b[i]], [mx, h, mz]); }); };
  const ccw = (p) => { let a = 0; p.forEach(([x, z], i) => { const [u, v] = p[(i + 1) % p.length]; a += x * v - u * z; }); return a < 0 ? p : [...p].reverse(); };   // so wall(p[i], p[i+1]) faces out
  // The outline moved out by d, corners mitred
  const grow = (p, d) => p.map((q, i) => { const a = wall(p[(i + p.length - 1) % p.length], q), b = wall(q, p[(i + 1) % p.length]), k = 1 + a.n[0] * b.n[0] + a.n[1] * b.n[1]; return [q[0] + (a.n[0] + b.n[0]) * d / k, q[1] + (a.n[1] + b.n[1]) * d / k]; });
  // A flat roof behind a parapet: roof, the parapet's inner face, and its coping
  const flatRoof = (p0, yRoof, yTop, { m = "roof", inner = "coping", cap = "coping", t = 0.35, out = 0.07, holes = [] } = {}) => {
    const p = ccw(p0), a = grow(p, out), b = grow(p, -t); lift(m, b, yRoof, holes);
    p.forEach((_, i) => { const j = (i + 1) % p.length, w = wall(p[i], p[j]), A = (q, y) => [q[0], y, q[1]]; poly(inner, [A(b[i], yRoof), A(b[j], yRoof), A(b[j], yTop), A(b[i], yTop)], [-w.to[0], 0, -w.to[2]]); poly(cap, [A(a[i], yTop), A(a[j], yTop), A(b[j], yTop), A(b[i], yTop)], [0, 1, 0]); poly(cap, [A(a[i], yTop - 0.18), A(a[j], yTop - 0.18), A(a[j], yTop), A(a[i], yTop)], w.to); poly(cap, [A(a[i], yTop - 0.18), A(a[j], yTop - 0.18), A(p[j], yTop - 0.18), A(p[i], yTop - 0.18)], [0, -1, 0]); });
  };

  // ---------- repeated parts: drawn once at a wall's origin, then instanced ----------
  const protos = {}, uses = {};
  const proto = (name, draw) => { const keep = bags; bags = {}; draw(X); protos[name] = bags; uses[name] = []; bags = keep; };
  const put = (name, w, s, y, d = 0, sx = 1, sy = 1, sd = 1) => uses[name].push([w.at(s, y, d), Math.atan2(-w.e[1], w.e[0]), [sx, sy, sd]]);
  const panes = [], leaves = [], shrubs = [], trunks = [];
  // Glass: calm, in close tones, with a painted sky that pales with height and has soft clouds (as in avenir-730-n-milwaukee)
  const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
  const DEEP = new THREE.Color(0x49575f), LOW = new THREE.Color(0x66808d), HIGH = new THREE.Color(0xa6c0cc), CLOUD = new THREE.Color(0xd6dfe2);
  const calm = (w, s, y, seed) => { const c = 0.65 * soft(s / 11 + y / 40, y / 10, 201 + w.id % 97) + 0.35 * soft(s / 4, y / 4, 231), sky = LOW.clone().lerp(HIGH, Math.min(1, y / 48)).lerp(CLOUD, 0.6 * Math.min(1, Math.max(0, (c - 0.48) / 0.25))); return DEEP.clone().lerp(new THREE.Color(seed > 0.8 ? 0x9c9a90 : seed > 0.5 ? 0x5b676c : 0x414d55), 0.45).lerp(sky, 0.26); };
  const pane = (w, s0, s1, y0, y1, d) => { const s = (s0 + s1) / 2, y = (y0 + y1) / 2; panes.push([w.at(s, y, d), Math.atan2(-w.e[1], w.e[0]), [s1 - s0, y1 - y0, 1], calm(w, s, y, rnd(Math.round(s * 3) + w.id, Math.round(y)))]); };

  // ---------- pointed openings ----------
  // The arch's height above its springing at s from the centre: two arcs meeting at a point
  const arc = (a, r) => { const x0 = (a * a - r * r) / (2 * a), R = a - x0; return (s) => Math.sqrt(Math.max(0, R * R - (Math.abs(s) - x0) ** 2)); };
  const pointed = (c, y0, spring, W, top, n = 6) => { const a = W / 2, f = arc(a, top - spring), x0 = (a * a - (top - spring) ** 2) / (2 * a), R = a - x0, end = Math.atan2(top - spring, -x0), p = [[c - a, y0], [c + a, y0]]; for (let i = 0; i <= n; i++) { const t = end * i / n; p.push([c + x0 + R * Math.cos(t), spring + R * Math.sin(t)]); } for (let i = n - 1; i >= 0; i--) { const t = end * i / n; p.push([c - x0 - R * Math.cos(t), spring + R * Math.sin(t)]); } p.top = f; return p; };
  const circle = (c, y, r, n = 16) => Array.from({ length: n }, (_, i) => [c + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n)]);
  // A flat band between two outlines with the same number of points
  const band = (m, w, a, b, d0, d1, open = false) => { const n = a.length; for (let i = 0; i < (open ? n - 1 : n); i++) { const j = (i + 1) % n, P = (q, d) => w.at(q[0], q[1], d); poly(m, [P(a[i], d1), P(a[j], d1), P(b[j], d1), P(b[i], d1)], w.to); const cs = (b[i][0] + b[j][0] - a[i][0] - a[j][0]) / 2, cy = (b[i][1] + b[j][1] - a[i][1] - a[j][1]) / 2; poly(m, [P(b[i], d0), P(b[j], d0), P(b[j], d1), P(b[i], d1)], [w.e[0] * cs, cy, w.e[1] * cs]); poly(m, [P(a[i], d0), P(a[j], d0), P(a[j], d1), P(a[i], d1)], [-w.e[0] * cs, -cy, -w.e[1] * cs]); } };
  /*
   * A pointed window: cuts its hole (returned for the wall), and draws the reveal, the glass or louvers, bars and a
   * raised stone hood.
   */
  const gothic = (w, c, y0, spring, W, top, { lights = 1, fill = "leaded", deep = 0.42, hood = 0.26, bars = "tracery", reveal = "trim", roses = false, n = 6 } = {}) => {
    const p = pointed(c, y0, spring, W, top, n), f = (s) => spring + p.top(s - c);
    edge(reveal, w, p, -deep, 0, true); sheet(fill, w, p, [], -deep);
    if (hood) { const o = pointed(c, y0, spring, W + 2 * hood, top + hood * 1.25, n); band("trim", w, p.slice(1), o.slice(1), 0, 0.13, true); box("trim", w, c - W / 2 - hood, c + W / 2 + hood, y0 - 0.3, y0, 0, 0.18, "b"); }
    if (fill === "void") for (let y = y0 + 0.25; y < top - 0.5; y += 0.55) { const h = y < spring ? W / 2 : (() => { let a = W / 2; while (a > 0.1 && f(c + a) < y + 0.3) a -= 0.05; return a; })(); poly("lime", [w.at(c - h, y, -0.08), w.at(c + h, y, -0.08), w.at(c + h, y + 0.3, -0.36), w.at(c - h, y + 0.3, -0.36)], [w.to[0], 1, w.to[2]]); }
    const t = W > 4 ? 0.09 : 0.06, step = W / lights;
    for (let i = 1; i < lights; i++) { const s = c - W / 2 + i * step; box(bars, w, s - t, s + t, y0, roses ? spring + 0.4 : f(s), -deep, -deep + 0.2, "bdt"); }
    if (fill === "leaded") for (let y = y0 + 1.5; y < spring; y += 1.5) box(bars, w, c - W / 2, c + W / 2, y - 0.04, y + 0.04, -deep, -deep + 0.1, "blr");
    if (roses) {                                                  // the big windows' heads: small arches under circles
      for (let i = 0; i < lights; i++) { const s = c - W / 2 + (i + 0.5) * step; band(bars, w, pointed(s, spring - 0.2, spring - 0.2, step - 0.24, spring + 0.75, 3).slice(1), pointed(s, spring - 0.2, spring - 0.2, step, spring + 0.95, 3).slice(1), -deep, -deep + 0.2, true); }
      const R = W * 0.155; for (const [a, b, r] of [[-W * 0.2, spring + 0.95 + R, R], [W * 0.2, spring + 0.95 + R, R], [0, spring + 0.95 + R * 2.75, R * 0.98]]) { band(bars, w, circle(c + a, b, r - 0.13, 14), circle(c + a, b, r, 14), -deep, -deep + 0.2); for (let k = 0; k < 3; k++) { const q = k * Math.PI / 3 + 0.5; bar(bars, w.at(c + a + Math.cos(q) * r, b + Math.sin(q) * r, -deep + 0.08), w.at(c + a - Math.cos(q) * r, b - Math.sin(q) * r, -deep + 0.08), 0.04, w.to); } }
    }
    return p;
  };
  const roundel = (w, c, y, r, fill = "leaded") => { const p = circle(c, y, r); edge("trim", w, p, -0.35, 0, true); sheet(fill, w, p, [], -0.35); band("trim", w, p, circle(c, y, r + 0.24), 0, 0.12); return p; };

  church(); chapel(); school(); ashland140(); ashland150(); grounds();

  // ================= First Baptist Congregational Church =================
  function church() {
    const x0 = 8.6, xE = 44.2, zN = 82.4, zS = 106, zr = 94.2, EAVE = 14.6, RIDGE = 31, k = (RIDGE - EAVE) / (zr - zN), nave = (x, z) => RIDGE - Math.abs(z - zr) * k;
    const TX = 18, TH = 7.8, TR = 26, kt = (TR - EAVE) / TH, tn = 79, ts = 109.2, cross = (x) => TR - Math.abs(x - TX) * kt, reach = (RIDGE - TR) / k;   // the cross gables
    // Buttresses, drawn 1 m wide and stepped back twice under sloping caps
    const steps = (w, a, b, prof) => { const P = [[0, prof[0][0]]]; let y = prof[0][0]; prof.forEach(([, top, d], i) => { P.push([d, y]); P.push([d, top]); y = top + (d - (prof[i + 1]?.[2] ?? 0)) * 1.3; }); P.push([0, y]);
      for (let i = 1; i < P.length - 1; i++) { const [d0, ya] = P[i], [d1, yb] = P[i + 1], slope = Math.abs(d0 - d1) > 0.01; poly(slope ? "trim" : "stone", [w.at(a, ya, d0), w.at(b, ya, d0), w.at(b, yb, d1), w.at(a, yb, d1)], [w.to[0], slope ? 0.8 : 0, w.to[2]]); }
      for (const [s, g] of [[a, -1], [b, 1]]) { const t = THREE.ShapeUtils.triangulateShape(P.map(([d, y1]) => new THREE.Vector2(d, y1)), []); for (const q of t) poly("stone", q.map((i) => w.at(s, P[i][1], P[i][0])), [w.e[0] * g, 0, w.e[1] * g]); } };
    proto("buttress", (w) => steps(w, -0.6, 0.6, [[0, 6, 1.3], [0, 14.6, 0.95], [0, 21.6, 0.6], [0, 28.4, 0.32]]));
    proto("pier", (w) => steps(w, -0.45, 0.45, [[0, 5.5, 1], [0, 11, 0.6]]));

    // The Ashland gable; the tower hides its north end
    const E = wall([xE, zS], [xE, zN]), mid = 11.8, cut = zS - 85.6, H = [];
    H.push(gothic(E, mid - 0.3, 9, 13.3, 6.2, 18.6, { lights: 4, roses: true, hood: 0.42, deep: 0.55, n: 9 }), roundel(E, mid, 22.8, 0.8));
    for (const s of [6.2, 17.4]) { const r = rect(s - 0.5, s + 0.5, 1.3, 3.6); H.push(r); edge("trim", E, r, -0.35, 0, true); sheet("leaded", E, r, [], -0.35); }
    sheet("stone", E, [[2.3, 0], [cut, 0], [cut, nave(0, 85.6)], [mid, RIDGE], [2.3, nave(0, zS - 2.3)]], H);
    box("trim", E, 2.3, cut, 0, 0.9, 0, 0.22, "bd"); box("trim", E, 2.3, cut, 7.6, 7.85, 0, 0.16, "blr");
    const rake = (w, a, b, d = 0.05, m = "trim", h = 0.24) => bar(m, w.at(a[0], a[1] + 0.12, d), w.at(b[0], b[1] + 0.12, d), h, w.to);
    rake(E, [2.3, nave(0, zS - 2.3)], [mid, RIDGE]); rake(E, [mid, RIDGE], [cut, nave(0, 85.6)]);
    box("trim", E, mid - 0.35, mid + 0.35, 28.6, 30.4, 0, 0.45, "b"); box("trim", E, mid - 0.45, mid + 0.45, 30.6, 31.9, -0.5, 0.4); box("trim", E, mid - 0.22, mid + 0.22, 31.9, 32.5, -0.27, 0.17);
    box("trim", E, mid - 0.13, mid + 0.13, 32.5, 34.9, -0.18, 0.08); box("trim", E, mid - 0.8, mid + 0.8, 33.7, 33.97, -0.17, 0.07);   // the cross
    for (const [s, y] of [[-0.8, 33.83], [0.8, 33.83], [0, 34.95]]) box("trim", E, mid + s - 0.2, mid + s + 0.2, y - 0.2, y + 0.2, -0.2, 0.1);
    // The gabled entrance
    const ps = mid - 0.5, pw = 3.1, D = 2.4, F = { ...E, at: (s, y, d = 0) => E.at(s, y, d + D) }, out = [[ps - pw, 0], [ps + pw, 0], [ps + pw, 4.6], [ps, 10], [ps - pw, 4.6]], arch = pointed(ps, 0.55, 3.4, 3.7, 6.6, 7), mouth = [[ps - 1.85, 0.55], ...arch.slice(1)]; mouth[0] = arch[0];
    sheet("stone", F, out, [arch]); band("trim", F, arch.slice(1), pointed(ps, 0.55, 3.4, 4.5, 7.15, 7).slice(1), 0, 0.12, true); edge("trim", F, arch, -1.3, 0, true);
    band("trim", F, pointed(ps, 0.55, 3.4, 3, 6.05, 7).slice(1), arch.slice(1), -0.7, -0.5, true);
    sheet("trim", F, arch, [], -1.3); for (const s of [-1.25, 0.1]) { box("door", F, ps + s, ps + s + 1.15, 0.55, 3.1, -1.3, -1.2, "bd"); box("tracery", F, ps + s + 0.54, ps + s + 0.61, 0.6, 3.1, -1.2, -1.16, "bd"); }
    { const c = circle(ps, 4.75, 0.72, 14); sheet("leaded", F, c, [], -1.26); band("trim", F, c, circle(ps, 4.75, 0.9, 14), -1.3, -1.14); }
    for (const g of [-1, 1]) { poly("stone", [E.at(ps + g * pw, 0, 0), E.at(ps + g * pw, 0, D), E.at(ps + g * pw, 4.6, D), E.at(ps + g * pw, 4.6, 0)], [0, 0, -g]); poly("slate", [E.at(ps + g * pw, 4.6, 0), E.at(ps + g * pw, 4.6, D), E.at(ps, 10, D), E.at(ps, 10, 0)], [0, 1, -g]); rake(F, [ps + g * (pw + 0.12), 4.5], [ps, 10.05], -0.05); box("trim", F, ps + g * pw - 0.45, ps + g * pw + 0.45, 0, 4.7, -0.3, 0.35); poly("trim", [F.at(ps + g * pw - 0.45, 4.7, 0.35), F.at(ps + g * pw + 0.45, 4.7, 0.35), F.at(ps + g * pw, 6.3, 0)], [1, 0.4, 0]); }
    box("trim", F, ps - 0.18, ps + 0.18, 10, 11, -0.35, 0.05); for (let i = 0; i < 3; i++) box("walk", F, ps - 2.6 - i * 0.35, ps + 2.6 + i * 0.35, 0.1, 0.52 - i * 0.14, i ? 0.35 + i * 0.35 - 0.35 : -1.3, 0.35 + i * 0.35, "bd");

    // The small southeast spire: shaft, eight-sided belfry, pinnacles, stone cone
    const sx = 44.1, sz = 104.8;
    box("stone", E, 0.05, 2.35, 0, EAVE, 0, 1.1, "bdt"); for (const [y0, y1, h] of [[EAVE, 22.6, 1.18]]) block("stone", sx - h, sx + h, sz - h, sz + h, y0, y1);
    for (const y of [7.6, 14.5, 18.6, 22.5]) block("trim", sx - 1.28, sx + 1.28, sz - 1.28, sz + 1.28, y === 22.5 ? y : y, y + 0.3, y > 14 ? "" : "l");
    put("pier", E, 1.2, 0, 1.1, 1.1, 1.15, 0.8); put("pier", wall([42.9, zS], [45.3, zS]), 1.2, 0, 0, 1.1, 1.15, 0.8);
    { let a = ring(sx, sz, 22.8, 1.1); const b = ring(sx, sz, 27.6, 0.98); loft("stone", a, b); lift("trim", ccw([[sx - 1.2, sz - 1.2], [sx + 1.2, sz - 1.2], [sx + 1.2, sz + 1.2], [sx - 1.2, sz + 1.2]]), 22.82);
      loft("trim", ring(sx, sz, 27.4, 1.22), ring(sx, sz, 27.8, 1.22)); lift("trim", ring(sx, sz, 0, 1.22).map((p) => [p[0], p[2]]), 27.8); loft("trim", ring(sx, sz, 27.8, 1.02), ring(sx, sz, 33.4, 0.07)); block("trim", sx - 0.16, sx + 0.16, sz - 0.16, sz + 0.16, 33.3, 33.8);
      for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, c = [sx + Math.cos(t) * 1.06, sz + Math.sin(t) * 1.06], q = [-Math.sin(t), Math.cos(t)], w = wall([c[0] + q[0], c[1] + q[1]], [c[0] - q[0], c[1] - q[1]]); sheet("void", w, pointed(1, 24, 26, 0.5, 26.8, 3), [], 0.02); band("trim", w, pointed(1, 24, 26, 0.5, 26.8, 3).slice(1), pointed(1, 24, 26, 0.72, 27, 3).slice(1), -0.05, 0.08, true); poly("trim", [w.at(0.5, 27.6, 0.18), w.at(1.5, 27.6, 0.18), w.at(1, 29.2, 0)], [w.to[0], 0.3, w.to[2]]); }
      for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const px = sx + i * 1.02, pz = sz + j * 1.02; loft("trim", ring(px, pz, 22.8, 0.17, 4), ring(px, pz, 24.2, 0.17, 4)); loft("trim", ring(px, pz, 24.2, 0.22, 4), ring(px, pz, 25.6, 0.02, 4)); } }

    // The low stone bay south of it
    const B = wall([xE, 109.6], [xE, zS]), bh = [gothic(B, 1.7, 5.6, 8.4, 0.95, 9.4, { hood: 0.18 }), roundel(B, 1.7, 12.2, 0.42)]; sheet("stone", B, [[0, 0], [B.L, 0], [B.L, 16.6], [0, 14.2]], bh); box("trim", B, 0, B.L, 0, 0.9, 0, 0.2, "bd"); rake(B, [-0.1, 14.2], [B.L, 16.6]);
    sheet("stone", wall([36.5, 109.6], [xE, 109.6]), rect(0, 7.7, 0, 14.2)); sheet("stone", wall([36.5, zS], [36.5, 109.6]), [[0, 0], [3.6, 0], [3.6, 14.2], [0, 16.6]]); lift("roof", [[36.5, 109.6], [xE - 0.1, 109.6], [xE - 0.1, zS], [36.5, zS]], (x, z) => 16.6 - (z - zS) * 0.667); put("pier", wall([42, 109.6], [xE, 109.6]), 1.6, 0);

    // Long walls, the cross gables and the west gable
    const side = (w, a, b, y0, holes) => { sheet("stone", w, rect(a, b, y0, EAVE), holes); if (y0 < 1) box("trim", w, a, b, 0, 0.9, 0, 0.2, "bd"); box("trim", w, a, b, EAVE - 0.35, EAVE + 0.05, 0, 0.4, "b"); };
    const N = wall([38.3, zN], [25.8, zN]); side(N, 0, N.L, 0, [2.6, 6.3, 10].map((s) => gothic(N, s, 5.4, 10, 1.7, 11.9))); put("pier", N, 4.45, 0); put("pier", N, 8.15, 0); side(wall([10.2, zN], [x0, zN]), 0, 1.6, 0, []);
    const S = wall([25.8, zS], [36.5, zS]); side(S, 0, S.L, 0, [4.2, 6.8, 9.4].map((s) => gothic(S, s, 7, 11, 1.5, 12.7))); side(wall([x0, zS], [10.2, zS]), 0, 1.6, 0, []);
    const gable = (w, holes, y0 = 0) => { sheet("stone", w, [[0, y0], [2 * TH, y0], [2 * TH, EAVE], [TH, TR], [0, EAVE]], holes); rake(w, [-0.15, EAVE - 0.1], [TH, TR]); rake(w, [TH, TR], [2 * TH + 0.15, EAVE - 0.1]); box("trim", w, TH - 0.25, TH + 0.25, TR - 0.1, TR + 1, -0.35, 0.25); box("trim", w, 0, 2 * TH, 0, 0.9, 0, 0.2, "bd"); box("trim", w, 0, 2 * TH, 4.3, 4.55, 0, 0.15, "b"); for (const s of [-0.1, 2 * TH + 0.1]) { put("pier", w, s, 0); box("trim", w, s - 0.5, s + 0.5, EAVE - 0.7, EAVE + 0.4, -0.5, 0.35); } };
    const GN = wall([TX + TH, tn], [TX - TH, tn]), gh = [gothic(GN, TH, 5.4, 10.6, 5.2, 15.8, { lights: 4, roses: true, hood: 0.4, deep: 0.5, n: 9 }), roundel(GN, TH, 20.6, 0.75)];
    for (const s of [3.2, 6.3, 9.3, 12.4]) { const r = rect(s - 0.5, s + 0.5, 1.4, 3.4); gh.push(r); edge("trim", GN, r, -0.35, 0, true); sheet("leaded", GN, r, [], -0.35); } gable(GN, gh);
    const GS = wall([TX - TH, ts], [TX + TH, ts]); gable(GS, [gothic(GS, TH, 7, 11.4, 4.6, 16, { lights: 3, roses: true, hood: 0.4, deep: 0.5, n: 8 }), roundel(GS, TH, 20.6, 0.75)]);
    for (const [z, y, g] of [[tn, zN, 1], [ts, zS, -1]]) { const e = g > 0 ? wall([TX + TH, zN], [TX + TH, tn]) : wall([TX + TH, ts], [TX + TH, zS]), q = g > 0 ? wall([TX - TH, tn], [TX - TH, zN]) : wall([TX - TH, zS], [TX - TH, ts]); side(e, 0, e.L, 0, g > 0 ? [gothic(e, 1.75, 5.4, 10, 1.4, 11.7)] : []); side(q, 0, q.L, 0, []);
      const zi = zr - g * reach; for (const h of [1, -1]) lift("slate", [[TX, z - g * 0.05], [TX, zi], [TX + h * TH, y], [TX + h * TH, z - g * 0.05]], (x) => cross(x) + 0.12); bar("copper", [TX, TR + 0.16, z], [TX, TR + 0.16, zi], 0.12); for (const h of [1, -1]) bar("copper", [TX, TR + 0.1, zi], [TX + h * TH, EAVE + 0.12, y], 0.1); }
    const W = wall([x0, zN], [x0, zS]); sheet("stone", W, [[0, 12.3], [23.6, 12.3], [23.6, EAVE], [mid, RIDGE], [0, EAVE]], [roundel(W, mid, 23.4, 1), gothic(W, 7.4, 13.6, 15.6, 1.3, 16.6, { hood: 0.2 }), roundel(W, mid + 4, 18.6, 0.4)]); rake(W, [0, EAVE], [mid, RIDGE]); rake(W, [mid, RIDGE], [23.6, EAVE]);
    // The nave's roof, cut round the cross gables and the tower
    const lay = (p) => lift("slate", p, (x, z) => nave(x, z) + 0.1);
    lay([[x0, zN], [TX - TH, zN], [TX, zr - reach], [TX + TH, zN], [38.3, zN], [38.3, 85.6], [xE, 85.6], [xE, zr], [x0, zr]]); lay([[x0, zr], [xE, zr], [xE, zS], [TX + TH, zS], [TX, zr + reach], [TX - TH, zS], [x0, zS]]);
    block("copper", x0 + 0.3, xE - 0.4, zr - 0.13, zr + 0.13, RIDGE - 0.02, RIDGE + 0.28); block("slate", 21, 34, zr - 0.45, zr + 0.45, RIDGE - 0.35, RIDGE + 0.36);
    block("trim", 11.3, 13.2, 107.4, 109.15, 12, 24.2); block("trim", 11.15, 13.35, 107.25, 109.3, 24.2, 24.6, ""); block("void", 11.7, 12.8, 107.8, 108.8, 24.6, 24.63);      // the south side's two stacks
    block("stone", 26, 28.4, 106.1, 108.6, 0, 20.4); block("trim", 25.85, 28.55, 106, 108.75, 20.4, 20.8, ""); loft("trim", ring(27.2, 107.4, 20.8, 1.2, 4), ring(27.2, 107.4, 22.2, 0.1, 4));

    // ---- the tower ----
    const cx = 41.75, cz = 82.1, T = 3.5, TOP = 31, x1 = cx - T, x2 = cx + T, z1 = cz - T, z2 = cz + T;
    const te = wall([x2, z2], [x2, z1]), tnw = wall([x2, z1], [x1, z1]), tw = wall([x1, z1], [x1, z2]), tsw = wall([x1, z2], [x2, z2]);
    const louvers = (w) => [2.45, 4.55].map((s) => gothic(w, s, 23.4, 26.7, 1.2, 28.5, { fill: "void", hood: 0.2 }));
    sheet("stone", te, rect(0, 7, 0, TOP), [...louvers(te), roundel(te, 3.5, 18.2, 0.95), gothic(te, 3.5, 7, 11, 1.8, 13, { lights: 2 }), rect(1.6, 2.6, 1.2, 3.4), rect(4.4, 5.4, 1.2, 3.4)]);
    for (const s of [1.6, 4.4]) { edge("trim", te, rect(s, s + 1, 1.2, 3.4), -0.35, 0, true); sheet("leaded", te, rect(s, s + 1, 1.2, 3.4), [], -0.35); }
    const td = pointed(3.5, 0.3, 3, 1.7, 4.8, 6); sheet("stone", tnw, rect(0, 7, 0, TOP), [...louvers(tnw), roundel(tnw, 3.5, 18.2, 0.95), gothic(tnw, 3.5, 8.4, 11.2, 1.5, 12.9), td]);
    edge("trim", tnw, td, -0.6, 0, true); sheet("door", tnw, td, [], -0.6); band("trim", tnw, td.slice(1), pointed(3.5, 0.3, 3, 2.3, 5.3, 6).slice(1), 0, 0.3, true); for (const g of [-1, 1]) bar("trim", tnw.at(3.5 + g * 1.7, 4.4, 0.25), tnw.at(3.5, 7, 0.25), 0.17, tnw.to);
    sheet("stone", tw, [[0, 0], [zN - z1, 0], [zN - z1, EAVE], [7, nave(0, z2)], [7, TOP], [0, TOP]], louvers(tw)); sheet("stone", tsw, [[0, nave(0, z2)], [xE - x1, nave(0, z2)], [xE - x1, 0], [7, 0], [7, TOP], [0, TOP]], louvers(tsw));
    for (const [w, lo] of [[te, 0], [tnw, 0], [tw, 20], [tsw, 20]]) {
      for (const [y, h, d] of [[0, 0.9, 0.24], [6.1, 0.28, 0.18], [15, 0.3, 0.2], [22.2, 0.34, 0.24], [30.55, 0.45, 0.42]]) if (y >= lo) box("trim", w, -d + 0.02, 7 + d - 0.02, y, y + h, 0, d, "b");
      box("trim", w, 1.2, 5.8, 22.9, 23.15, 0, 0.3, "b"); for (let i = 0; i < 9; i++) box("trim", w, 1.25 + i * 0.52, 1.5 + i * 0.52, 29.7, 30.2, 0, 0.26, "b"); box("trim", w, 1, 6, 30.2, 30.55, 0, 0.3, "b");
      if (!lo) for (let i = 0; i < 9; i++) box("trim", w, 1.3 + i * 0.5, 1.55 + i * 0.5, 21.75, 22.2, 0, 0.18, "b");
      for (const s of [0.6, 6.4]) if (!lo || (w === tw && s < 3) ) put("buttress", w, s, 0); else { box("stone", w, s - 0.6, s + 0.6, 20, 28.4, 0, 0.45, "b"); poly("trim", [w.at(s - 0.6, 28.4, 0.45), w.at(s + 0.6, 28.4, 0.45), w.at(s + 0.6, 29.2, 0), w.at(s - 0.6, 29.2, 0)], [w.to[0], 0.6, w.to[2]]); }
    }
    // ---- the spire: a flared square eave, then eight sides, with broaches filling the corners ----
    const TIP = 63.2, a = (y) => (TIP - y) * 0.1185, sq = (y, h) => [[cx + h, y, cz + h], [cx - h, y, cz + h], [cx - h, y, cz - h], [cx + h, y, cz - h]], y0 = 32.5;
    lift("trim", sq(0, 4.2).map((p) => [p[0], p[2]]), TOP + 0.02); poly("trim", sq(TOP, 4.2), [0, -1, 0]); loft("copper", sq(TOP, 4.2), sq(TOP + 0.16, 4.2)); loft("slate", sq(TOP + 0.16, 4.2), sq(y0, 3.68));
    const o0 = ring(cx, cz, y0, a(y0)), o1 = ring(cx, cz, 62.4, a(62.4)); loft("slate", o0, o1);
    for (const [i, j] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { const t = Math.tan(Math.PI / 8), A = a(y0), top = 39.5, r = a(top) * Math.SQRT1_2, P = [cx + i * 3.68, y0, cz + j * 3.68], Q = [cx + i * r, top, cz + j * r]; poly("slate", [P, [cx + i * A, y0, cz + j * A * t], Q], [i, 0.2, 0]); poly("slate", [P, [cx + i * A * t, y0, cz + j * A], Q], [0, 0.2, j]); bar("copper", P, Q, 0.07); }
    o0.forEach((p, i) => { const q = o1[i], f = (39.2 - y0) / (62.4 - y0); bar("copper", [p[0] + (q[0] - p[0]) * f * 0.5, y0 + (62.4 - y0) * f * 0.5, p[2] + (q[2] - p[2]) * f * 0.5], q, 0.065); });
    for (const y of [47.6, 56.6, 57.3]) loft("copper", ring(cx, cz, y, a(y) + 0.09), ring(cx, cz, y + 0.26, a(y) + 0.09));
    loft("copper", ring(cx, cz, 62.2, 0.2), ring(cx, cz, 63.3, 0.1)); loft("copper", ring(cx, cz, 63.3, 0.12), ring(cx, cz, 63.55, 0.27)); loft("copper", ring(cx, cz, 63.55, 0.27), ring(cx, cz, 64, 0.02));
    for (let i = 0; i < 4; i++) {
      const t = i * Math.PI / 2, n = [Math.cos(t), Math.sin(t)], e = [n[1], -n[0]], at = (r) => wall([cx + n[0] * r - e[0], cz + n[1] * r - e[1]], [cx + n[0] * r + e[0], cz + n[1] * r + e[1]]), w = at(3.22), O = [[0.05, 35.6], [1.95, 35.6], [1.95, 41.2], [1, 44.7], [0.05, 41.2]], h = pointed(1, 36.6, 40.6, 0.95, 42.2, 5);   // a tall dormer on each face
      sheet("slate", w, O, [h]); band("copper", w, h.slice(1), pointed(1, 36.6, 40.6, 1.2, 42.6, 5).slice(1), 0, 0.06, true); edge("copper", w, h, -0.3, 0, true); sheet("void", w, h, [], -0.3); for (let y = 36.9; y < 41; y += 0.6) poly("copper", [w.at(0.55, y, -0.05), w.at(1.45, y, -0.05), w.at(1.45, y + 0.3, -0.26), w.at(0.55, y + 0.3, -0.26)], [w.to[0], 1, w.to[2]]);
      for (const g of [-1, 1]) { const s = 1 + g * 0.95; poly("slate", [w.at(s, 35.6, 0), w.at(s, 41.2, 0), w.at(s, 41.2, -1.4), w.at(s, 35.6, -0.75)], [w.e[0] * g, 0, w.e[1] * g]); poly("slate", [w.at(1 + g * 1.12, 40.6, 0.1), w.at(1, 44.8, 0.1), w.at(1, 44.8, -1.6), w.at(1 + g * 1.12, 40.6, -1.4)], [w.e[0] * g, 0.5, w.e[1] * g]); bar("copper", w.at(1 + g * 1.14, 40.4, 0.06), w.at(1, 44.85, 0.06), 0.1, w.to); bar("copper", w.at(s, 34.4, 0.02), w.at(s, 41.2, 0.02), 0.085, w.to); }
      poly("slate", [w.at(0.05, 35.6, 0), w.at(1.95, 35.6, 0), w.at(1.95, 34.2, -0.06), w.at(0.05, 34.2, -0.06)], w.to); box("copper", w, 0, 2, 35.5, 35.7, -0.4, 0.12); bar("copper", w.at(1, 44.7, 0.06), w.at(1, 45.8, 0.06), 0.06);
      const L = (y) => at(a(y) + 0.05), P = (s, y) => L(y).at(1 + s, y, 0.02); poly("void", [P(-0.36, 48.6), P(0.36, 48.6), P(0.36, 50.4), P(0, 51.8), P(-0.36, 50.4)], [n[0], 0.1, n[1]]); for (const g of [-1, 1]) { bar("copper", P(g * 0.4, 48.4), P(g * 0.4, 50.5), 0.07); bar("copper", P(g * 0.55, 50.1), P(0, 52.4), 0.08); }
    }

    // ---- the low rear wings ----
    const strip = [[1.25, 82.45], [x0, 82.45], [x0, 110.3], [1.5, 110.5]], w1 = wall([x0, 82.45], [1.25, 82.45]), hs = []; for (const y of [2, 6.4]) for (const s of [2, 5.4]) { const r = rect(s - 0.6, s + 0.6, y, y + 2.3); hs.push(r); edge("trim", w1, r, -0.25, 0, true); pane(w1, s - 0.6, s + 0.6, y, y + 2.3, -0.24); } sheet("stone", w1, rect(0, w1.L, 0, 12.3), hs);
    sheet("buff", wall([1.5, 110.5], [x0, 110.3]), rect(0, 7.1, 0, 12.3)); sheet("stone", wall([x0, 110.3], [x0, zS]), rect(0, 4.3, 0, 12.3)); sheet("rust", wall([1.25, 82.45], [1.5, 110.5]), [[0, 0], [14, 0], [14, 11], [28.05, 11], [28.05, 12.3], [0, 12.3]]); flatRoof(strip, 11.7, 12.35, { t: 0.25 });
    const rear = [[-10.3, 96.6], [1.2, 96.5], [1.5, 116.2], [-10.1, 116.4]], rw = wall([-10.3, 96.6], [-10.1, 116.4]), rs = wall([-10.1, 116.4], [1.5, 116.2]);
    for (const [w, ss] of [[rw, [3, 7.6, 12.2, 16.8]], [rs, [2.4, 5.8, 9.2]]]) { const q = []; for (const y of [2, 6.6]) for (const s of ss) { q.push(rect(s - 0.55, s + 0.55, y, y + 2)); edge("rust", w, rect(s - 0.55, s + 0.55, y, y + 2), -0.2, 0, true); pane(w, s - 0.55, s + 0.55, y, y + 2, -0.19); box("lime", w, s - 0.7, s + 0.7, y - 0.2, y, 0, 0.12, "b"); } sheet("rust", w, rect(0, w.L, 0, 11.2), q); }
    sheet("rust", wall([1.45, 116.2], [1.4, 110.5]), rect(0, 5.7, 0, 11.2)); sheet("rust", wall([1.2, 96.5], [-10.3, 96.6]), rect(0, 11.5, 0, 11.2)); flatRoof(rear, 10.7, 11.25, { m: "darkroof", t: 0.25 }); for (let x = -9.3; x < 1; x += 0.9) block("unitdark", x, x + 0.06, 97, 115.8, 10.7, 10.76, "dlr");
  }

  // ================= Carpenter Chapel =================
  function chapel() {
    const xE = 44.4, xm = 33, zN = 112.7, zS = 125, zr = 118.85, EAVE = 13.5, RIDGE = 20.2, k = (RIDGE - EAVE) / 6.15, roof = (z) => RIDGE - Math.abs(z - zr) * k;
    const E = wall([xE, zS], [xE, zN]), c = 6.15, h = [gothic(E, c, 4.8, 8.6, 2.5, 11, { lights: 2 }), gothic(E, c - 0.65, 13, 14.9, 0.7, 15.8, { hood: 0.14, fill: "void" }), gothic(E, c + 0.65, 13, 14.9, 0.7, 15.8, { hood: 0.14, fill: "void" }), roundel(E, c, 17.4, 0.32)], dr = pointed(c, 0.2, 2.1, 1.5, 3.2, 5);
    h.push(dr); edge("trim", E, dr, -0.4, 0, true); sheet("door", E, dr, [], -0.4); band("trim", E, dr.slice(1), pointed(c, 0.2, 2.1, 2, 3.6, 5).slice(1), 0, 0.14, true);
    sheet("stone", E, [[0, 0], [12.3, 0], [12.3, EAVE], [c, RIDGE], [0, EAVE]], h); box("trim", E, 0, 12.3, 0, 0.8, 0, 0.2, "bd"); box("trim", E, 0, 12.3, 12.1, 12.3, 0, 0.13, "b");
    for (const g of [-1, 1]) { bar("copper", E.at(c + g * 6.5, EAVE - 0.35, 0.22), E.at(c, RIDGE + 0.15, 0.22), 0.17, E.to); lift("slate", g > 0 ? [[xm, zN - 0.35], [xE + 0.25, zN - 0.35], [xE + 0.25, zr], [xm, zr]] : [[xm, zr], [xE + 0.25, zr], [xE + 0.25, zS + 0.35], [xm, zS + 0.35]], (x, z) => roof(z) + 0.08); }
    block("copper", xm, xE + 0.2, zr - 0.1, zr + 0.1, RIDGE, RIDGE + 0.26); bar("copper", [xE + 0.22, RIDGE, zr], [xE + 0.22, RIDGE + 1.3, zr], 0.07);
    for (const s of [2.5, 9.8]) put("pier", E, s, 0, 0, 0.9, 0.95, 0.8);
    const S = wall([xm, zS], [xE, zS]); sheet("buff", S, rect(0, 11.4, 0, EAVE)); for (const s of [0.6, 4, 7.4, 10.8]) put("pier", S, s, 0, 0, 0.85, 1, 0.7); box("copper", S, 0, 11.5, EAVE - 0.25, EAVE + 0.02, 0, 0.38, "b");
    for (const s of [2.3, 5.7, 9.1]) for (const y of [3, 8]) box("lime", S, s - 0.9, s + 0.9, y, y + 0.16, 0, 0.07, "b");
    const N = wall([xE, zN], [xm, zN]); sheet("buff", N, rect(0, 11.4, 0, EAVE), [gothic(N, 3.6, 5, 8.4, 1.5, 9.8), gothic(N, 8, 5, 8.4, 1.5, 9.8)]); box("copper", N, 0, 11.4, EAVE - 0.25, EAVE + 0.02, 0, 0.38, "b");
    // The slim corner turret
    const tx = 44.6, tz = 112.6; loft("stone", ring(tx, tz, 0, 1), ring(tx, tz, 13.6, 0.92)); for (const y of [0, 7, 13.4]) loft("trim", ring(tx, tz, y, 1.12), ring(tx, tz, y + 0.35, 1.12)); for (const y of [7.35, 13.75]) lift("trim", ring(tx, tz, 0, 1.12).map((p) => [p[0], p[2]]), y);
    loft("trim", ring(tx, tz, 13.75, 0.75), ring(tx, tz, 15.2, 0.75)); for (let i = 0; i < 8; i += 2) { const t = i * Math.PI / 4, q = [Math.cos(t), Math.sin(t)]; poly("trim", [[tx + q[0] * 0.95 - q[1] * 0.45, 14.6, tz + q[1] * 0.95 + q[0] * 0.45], [tx + q[0] * 0.95 + q[1] * 0.45, 14.6, tz + q[1] * 0.95 - q[0] * 0.45], [tx + q[0] * 0.6, 16.6, tz + q[1] * 0.6]], [q[0], 0.2, q[1]]); }
    loft("coping", ring(tx, tz, 15.2, 1), ring(tx, tz, 22, 0.05)); bar("tracery", [tx, 21.9, tz], [tx, 23, tz], 0.04);
    block("rust", 38.7, 39.9, 122.4, 123.7, 14, 20.8); block("lime", 38.55, 40.05, 122.25, 123.85, 20.8, 21.1, "");
    // The long rear block under its green metal roof: hipped at the west
    const x0 = 6.4, z0 = 113.1, z1 = 125.7, m = 119.4, e = 17, R = 18.8, hip = 12.4, grid = (w, m2, xs, ys, W, H) => { const q = []; for (const y of ys) for (const s of xs) { const r = rect(s - W / 2, s + W / 2, y, y + H); q.push(r); edge(m2, w, r, -0.2, 0, true); pane(w, s - W / 2, s + W / 2, y, y + H, -0.19); box("lime", w, s - W / 2 - 0.12, s + W / 2 + 0.12, y - 0.16, y, 0, 0.1, "b"); } sheet(m2, w, rect(0, w.L, 0, e), q); };
    const ten = Array.from({ length: 10 }, (_, i) => 1.8 + i * 2.55); grid(wall([x0, z1], [xm, z1]), "buff", ten, [1, 4.3, 7.6, 10.9, 14.1], 0.85, 1.5); grid(wall([x0, z0], [x0, z1]), "buff", [2.4, 6.3, 10.2], [1, 4.3, 7.6, 10.9, 14.1], 0.85, 1.5); grid(wall([xm, z0], [x0, z0]), "buff", ten.filter((_, i) => i % 2), [4.3, 7.6, 10.9, 14.1], 0.85, 1.5);
    const o = 0.55, fe = e - 0.12; lift("seam", [[x0 - o, z1 + o], [xm, z1 + o], [xm, m], [hip, m]], (x, z) => fe + (R - fe) * (z1 + o - z) / (z1 + o - m)); lift("seam", [[x0 - o, z0 - o], [hip, m], [xm, m], [xm, z0 - o]], (x, z) => fe + (R - fe) * (z - z0 + o) / (m - z0 + o)); lift("seam", [[x0 - o, z0 - o], [x0 - o, z1 + o], [hip, m]], (x) => fe + (R - fe) * (x - x0 + o) / (hip - x0 + o));
    for (const w of [wall([x0 - o, z1 + o], [xm, z1 + o]), wall([x0 - o, z0 - o], [x0 - o, z1 + o]), wall([xm, z0 - o], [x0 - o, z0 - o])]) { sheet("copper", w, rect(0, w.L, fe - 0.3, fe)); } lift("copper", [[x0 - o, z0 - o], [xm, z0 - o], [xm, z1 + o], [x0 - o, z1 + o]], fe - 0.3); poly("copper", [[x0 - o, fe - 0.3, z0 - o], [xm, fe - 0.3, z0 - o], [xm, fe - 0.3, z1 + o], [x0 - o, fe - 0.3, z1 + o]].map((p) => [p[0], p[1] - 0.02, p[2]]), [0, -1, 0]);
    bar("copper", [hip, R + 0.05, m], [xm, R + 0.05, m], 0.1); for (const z of [z0 - o, z1 + o]) bar("copper", [x0 - o, fe + 0.05, z], [hip, R + 0.05, m], 0.09);
    const east = wall([xm, z1], [xm, z0]), g2 = (z) => z1 - z; sheet("buff", east, [[0, 0], [0.7, 0], [0.7, roof(zS)], [g2(120.9), roof(120.9)], [g2(120.9), 18.2], [0, e]].slice(0, 6)); sheet("buff", east, [[g2(116.8), roof(116.8)], [g2(zN), EAVE], [12.6, EAVE], [12.6, e], [g2(116.8), 18.1]]);
    sheet("buff", wall([xm, zr - 2.6], [xm, zr + 2.6]), [[0, 17.4], [5.2, 17.4], [2.6, RIDGE]]);
    loft("darkroof", ring(20, 115.6, 17.4, 0.85, 12), ring(20, 115.6, 19.2, 0.85, 12)); loft("rust", ring(20, 115.6, 19.2, 1, 12), ring(20, 115.6, 19.9, 0.15, 12)); block("unitdark", 18.2, 19.2, 119.5, 120.4, 18.3, 19.3); block("copper", 24.4, 26.8, 119.7, 122.2, 17.6, 18.9);
  }

  // ================= Rudolph school =================
  function school() {
    const main = ccw([[-130.3, 59.1], [-134.8, 54.3], [-135, 48.4], [-132.1, 45.3], [-134.6, 43], [-111.7, 19.3], [-111.8, 15.1], [-101.2, 14.8], [-93.8, 7.5], [-94.5, -15.6], [-64.7, -16.5], [-64.9, -20.9], [-57.5, -21.1], [-19, -22], [-6.1, -22.4], [-6, -17.4], [-3.8, -17.4], [-3.4, -7], [1.4, -2.4], [23.8, -25.6], [25.6, -23.9], [27.7, -26.1], [35.8, -26.1], [41.6, -21.1], [41.8, -13.5], [39.2, -10.8], [40.6, -9.4], [19.7, 12.1], [19.9, 16.9], [41.5, 38], [40.2, 39.4], [43, 42.1], [43, 50.3], [37.5, 55.5], [29.4, 55.4], [27.1, 53.2], [25.4, 54.9], [3.1, 32.9], [1.4, 34.6], [-21.7, 14.2], [-21.7, 42.1], [-24, 42.1], [-24, 41.3], [-29, 41.3], [-28.8, 58.2], [-53.5, 58.5], [-53.6, 43.4], [-58.8, 43.5], [-82.7, 44.4], [-94.5, 32.9], [-119, 58], [-121.3, 55.8], [-124.2, 58.8]]);
    const court = [[-59.2, 38.4], [-53.1, 38.5], [-53.8, 9.7], [-89.3, 10.6], [-89.4, 13.7], [-75.5, 27.6], [-75.4, 30.5], [-59.3, 30.4]], TOP = 11.6;
    // A band of four tall sashes in a white frame, 1 x 1, scaled to fit
    proto("band", (w) => { box("white", w, -0.52, 0.52, -0.05, 0, -0.2, 0.1, "b"); box("white", w, -0.52, 0.52, 1, 1.06, -0.2, 0.07, "b"); for (const s of [-0.49, -0.25, 0, 0.25, 0.49]) box("white", w, s - 0.012, s + 0.012, 0, 1, -0.2, -0.04, "bdt"); box("white", w, -0.5, 0.5, 0.66, 0.69, -0.2, -0.06, "blr"); });
    proto("quoin", (w) => { for (let i = 0; i < 12; i++) box("white", w, -0.32 + (i % 2) * 0.12, 0.32 - (i % 2) * 0.12, 0.9 + i * 0.78, 0.9 + i * 0.78 + 0.76, 0, 0.05, "bdt"); });
    const windows = (w, y0, top, rows, H) => {                    // window bands evenly along a wall
      const q = [], n = w.L < 3.4 ? 0 : Math.max(1, Math.round((w.L - 1.2) / 6.9)), step = w.L / Math.max(n, 1), W = Math.min(5.4, step - 1.5);
      for (const y of rows) for (let i = 0; i < n; i++) { const s = (i + 0.5) * step, r = rect(s - W / 2, s + W / 2, y, y + H); q.push(r); edge("white", w, r, -0.2, 0, true); put("band", w, s, y, 0, W, H); for (let j = 0; j < 4; j++) { const a = s - W / 2 + j * W / 4 + 0.05; pane(w, a, a + W / 4 - 0.1, y + 0.02, y + H * 0.665, -0.17); pane(w, a, a + W / 4 - 0.1, y + H * 0.69, y + H - 0.02, -0.17); } }
      sheet("school", w, rect(0, w.L, y0, top), q); if (y0 < 1) box("lime", w, 0, w.L, 0, 0.7, 0, 0.09, "bd"); box("white", w, 0, w.L, top - 1.3, top - 1.08, 0, 0.08, "b");
    };
    const inside = (a, b) => { const x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; return (x > -21.9 && x < 0 && z > 14 && z < 42) || (x > -57 && x < -20 && z < -20) || (x < -60 && x > -82 && z > 43 && z < 45); };   // above the one-story parts
    main.forEach((p, i) => { const q = main[(i + 1) % main.length], w = wall(p, q); if (inside(p, q)) windows(w, 5.5, TOP, [6.7], 2.7); else windows(w, 0, TOP, [1.5, 6.3], 3.1); });
    ccw(court).reverse().forEach((p, i, r) => windows(wall(p, r[(i + 1) % r.length]), 0, TOP, [1.5, 6.3], 3.1));
    const n = grow(ccw(court), 0.35); flatRoof(main, 10.95, TOP, { holes: [n] }); { const r = ccw(court); r.forEach((p, i) => { const j = (i + 1) % r.length, A = (q, y) => [q[0], y, q[1]], w = wall(p, r[j]); poly("coping", [A(p, TOP), A(r[j], TOP), A(n[j], TOP), A(n[i], TOP)], [0, 1, 0]); poly("coping", [A(n[i], 10.95), A(n[j], 10.95), A(n[j], TOP), A(n[i], TOP)], w.to); }); }
    // White stone quoins where the wings turn
    for (const [x, z] of [[43, 42.1], [43, 50.3], [37.5, 55.5], [29.4, 55.4], [35.8, -26.1], [41.6, -21.1], [41.8, -13.5], [27.7, -26.1], [-130.3, 59.1], [-134.8, 54.3], [-135, 48.4], [-6.1, -22.4], [-28.8, 58.2], [-53.5, 58.5]]) { const i = main.findIndex((p) => p[0] === x && p[1] === z), a = wall(main[(i + main.length - 1) % main.length], main[i]), b = wall(main[i], main[(i + 1) % main.length]); put("quoin", a, a.L - 0.33, 0); put("quoin", b, 0.33, 0); }
    // The taller hub, and the one-story parts
    const hub = ccw([[-21.4, 13.4], [1.5, 34], [19.6, 16.6], [19.4, 11.9], [1, -4.6], [-3.6, -0.8], [-11.5, -0.8], [-11.5, 3], [-21.4, 6]]); hub.forEach((p, i) => { const w = wall(p, hub[(i + 1) % hub.length]); windows(w, 10.95, 16.8, w.L > 9 ? [12.7] : [], 2.1); }); flatRoof(hub, 16.2, 16.8);
    const low = (p, H, skip, rows = [1.4]) => { const r = ccw(p); r.forEach((q, i) => { const w = wall(q, r[(i + 1) % r.length]); if (!skip(w.at(w.L / 2, 0))) windows(w, 0, H, rows, 2.7); }); flatRoof(r, H - 0.5, H); };
    low([[-57.5, -21.2], [-19.1, -22.1], [-19.1, -28.3], [-57.7, -27.2]], 5.8, (c) => c[2] > -23); low([[1.3, 34.7], [0.4, 35.6], [0.5, 40.8], [-2, 40.9], [-2, 44.1], [-21.6, 44.3], [-21.6, 14.4]], 5.8, (c) => c[0] < -21 || (c[2] < 30)); low([[-82.6, 44.5], [-58.8, 43.6], [-58.7, 52.1], [-82.6, 52.4]], 5.8, (c) => c[2] < 45);
    // The recessed entrance between the east wings
    const en = wall([19.9, 16.9], [19.7, 12.1]); box("white", en, 0.4, 4.4, 3.4, 3.8, 0.02, 1.8); for (const s of [0.55, 4.05]) box("white", en, s, s + 0.2, 0.1, 3.4, 1.5, 1.7);
    // Stair heads with sloped tops, along each wing
    const head = (x, z, deg, L, D, h, base = 10.95) => { const t = deg * Math.PI / 180, e = [Math.cos(t), Math.sin(t)], w = wall([x - e[0] * L / 2, z - e[1] * L / 2], [x + e[0] * L / 2, z + e[1] * L / 2]); const p = [[0, base], [L, base], [L, base + h], [L * 0.3, base + h], [0, base + h - 1.1]]; slab("school", w, p, -D / 2, D / 2, true); for (const [a, b] of [[p[3], p[2]], [p[4], p[3]]]) poly("roof", [w.at(a[0] - 0.1, a[1] + 0.06, -D / 2 - 0.1), w.at(b[0] + 0.1, b[1] + 0.06, -D / 2 - 0.1), w.at(b[0] + 0.1, b[1] + 0.06, D / 2 + 0.1), w.at(a[0] - 0.1, a[1] + 0.06, D / 2 + 0.1)], [0, 1, 0]); };
    head(27.5, 46.8, -45, 6.4, 3.4, 3.1); head(25, -19.8, 45, 6.4, 3.4, 3.1); head(-39.8, 53, 90, 9, 3.6, 3); head(-88.5, 19.5, 135, 7, 3.6, 3); head(-49, 12, 0, 6, 3, 2.6); head(-36, 7, 0, 4.4, 3.4, 4); head(-19, 1.5, 0, 4.6, 4.4, 6.6); head(-16.5, 11.6, 0, 7.4, 3, 1.9, 16.2);
    // Roof units and gray paver paths
    for (const [x, z, a, b, y] of [[-46, -9.5, 1.8, 1.8], [-70, -11, 3, 2], [-67, -6.5, 1.6, 2.4], [-26, -4, 2, 1.6], [-5.5, -7, 2.4, 2], [-49, 18, 1.6, 1.2], [-34, 33, 2.8, 2], [-31, 39.5, 2.2, 1.6], [-104, 21, 2.6, 1.6], [-102, 34, 2.6, 2], [-106, 40, 1.8, 1.5], [-74, 36, 1.6, 1.2], [-5, 24, 2.6, 1.8, 16.2], [4, 22.5, 2.8, 2.2, 16.2], [1.5, 15.5, 1.7, 1.4, 16.2], [8, 2, 3, 2.4, 16.2], [2.5, 6.5, 2, 1.6, 16.2], [14, 12, 2, 1.4, 16.2], [14, 17, 2, 1.4, 16.2]]) { const r = y || 10.95; block("tan", x - a / 2, x + a / 2, z - b / 2, z + b / 2, r + 0.25, r + 1.5, ""); block("unitdark", x - a / 2 - 0.12, x + a / 2 + 0.12, z - b / 2 - 0.12, z + b / 2 + 0.12, r, r + 0.25); }
    for (const [ax, az, bx, bz, y] of [[-66, -12, -66, 7], [-90, 1, -24.5, 1], [-24.5, 1, -24.5, 38], [-45, 1, -45, 40], [-45, 22, -24.5, 22], [-117, 47, -96, 25], [-96, 25, -90, 30], [21, 21, 36, 36], [14, -8, 32, -22.5], [4, -1.5, 14, 10, 16.2], [-14, 10, 2, 24, 16.2]]) { const w = wall([ax, az], [bx, bz]); box("unit", w, 0, w.L, (y || 10.95) + 0.02, (y || 10.95) + 0.09, -0.35, 0.35, "bd"); }
  }

  // ================= 140 N Ashland =================
  function ashland140() {
    const p = ccw([[5.9, -49], [19.3, -49.3], [19.3, -67.5], [30.5, -67.5], [30.5, -49.8], [43.4, -50], [42.7, -79.2], [5, -79.6]]), TOP = 19, Y = [5.5, 8.6, 11.7, 14.6], W = 1.15, Hh = 1.85;
    // A double-hung window: dark sashes, stone sill
    proto("sash", (w) => { box("lime", w, -0.68, 0.68, -0.17, 0, 0, 0.12, "b"); for (const s of [-0.54, 0.54]) box("dark", w, s - 0.035, s + 0.035, 0, 1.85, -0.22, -0.12, "bdt"); box("dark", w, -0.5, 0.5, 0.89, 0.97, -0.22, -0.1, "blr"); for (const y of [0, 1.79]) box("dark", w, -0.5, 0.5, y, y + 0.06, -0.22, -0.13, "blr"); });
    const hole = (w, s, y) => { const r = rect(s - W / 2, s + W / 2, y, y + Hh); edge("brick", w, r, -0.22, 0, true); pane(w, s - W / 2, s + W / 2, y, y + Hh, -0.21); put("sash", w, s, y); return r; };
    const front = (w, ss, piers, extra = [], y2 = Y) => {         // brick between stone piers, on a stone base, under a stone cornice
      sheet("brick", w, rect(0, w.L, 0, TOP), [...y2.flatMap((y) => ss.map((s) => hole(w, s, y))), ...extra]);
      for (const s of piers) { box("lime", w, s - 0.34, s + 0.34, 1.25, 17, 0, 0.13, "bdt"); }
      for (const [y, h, d] of [[4.75, 0.32, 0.17], [17, 0.35, 0.3], [17.35, 0.22, 0.48]]) box("lime", w, -d + 0.02, w.L + d - 0.02, y, y + h, 0, d, "b");
    };
    const E = wall([43.4, -50], [42.7, -79.2]), m = E.L / 2, door = pointed(m, 0.15, 3, 2, 4.001, 8), sy = [];
    front(E, [-12.7, -9.7, -5.9, -3.8, 0, 3.8, 5.9, 9.7, 12.7].map((s) => m + s), [0.3, m - 7.8, m - 2, m + 2, m + 7.8, E.L - 0.3], [door, ...sy]);
    // The green arched entrance, the only opening in the ground floor
    edge("lime", E, door, -0.45, 0, true); sheet("green", E, door, [], -0.45); band("lime", E, door.slice(1), pointed(m, 0.15, 3, 2.7, 4.36, 8).slice(1), 0, 0.2, true); box("copper", E, m - 0.05, m + 0.05, 0.15, 3.95, -0.45, -0.36, "bd"); box("copper", E, m - 1, m + 1, 2.55, 2.68, -0.45, -0.36, "blr"); for (const s of [-0.55, 0.5]) for (const y of [0.6, 1.6]) box("copper", E, m + s - 0.28, m + s + 0.32, y, y + 0.75, -0.45, -0.4, "b"); box("lime", E, m - 1.6, m + 1.6, 0.05, 0.16, 0, 0.9, "bd");
    for (const [a, b] of [[0, m - 1.36], [m + 1.36, E.L]]) box("lime", E, a - (a ? 0 : 0.16), b + (b === E.L ? 0.16 : 0), 0, 1.25, 0, 0.18, "bd"); for (const s of [-9.4, -6.3, 6.3, 9.4]) box("dark", E, m + s - 0.5, m + s + 0.5, 0.35, 0.95, 0.18, 0.2, "b");
    // The curved parapet, a plain oval where the carving is, and an urn over each end
    const seg = (r, y0, h, n = 14) => { const R = (r * r + h * h) / (2 * h); return Array.from({ length: n + 1 }, (_, i) => { const s = -r + 2 * r * i / n; return [m + s, y0 + Math.sqrt(R * R - s * s) - (R - h)]; }); };
    const ar = seg(7.4, 17.6, 2.65), ao = seg(7.75, 17.62, 3); slab("brick", E, [...ar].reverse().concat([[m - 7.4, 17.58]]).slice(0, -1), -0.55, 0.06, true); band("lime", E, ar, ao, -0.6, 0.42, true); { const b = { ...E, to: [-E.to[0], 0, -E.to[2]] }; for (let i = 0; i < 14; i++) poly("lime", [ar[i], ar[i + 1], ao[i + 1], ao[i]].map((q) => b.at(q[0], q[1], -0.6)), b.to); }
    const oval = (a, b) => Array.from({ length: 18 }, (_, i) => [m + a * Math.cos(i * Math.PI / 9), 18.85 + b * Math.sin(i * Math.PI / 9)]); band("lime", E, oval(0.62, 0.85), oval(0.85, 1.08), 0.06, 0.24); sheet("lime", E, oval(0.62, 0.85), [], 0.12);
    for (const s of [m - 8.1, m + 8.1]) { box("lime", E, s - 0.38, s + 0.38, 17.5, 19.5, -0.5, 0.2); const [ux, , uz] = E.at(s, 0, -0.15); for (const [y0, r0, y1, r1] of [[19.5, 0.16, 19.75, 0.14], [19.75, 0.14, 20.2, 0.36], [20.2, 0.36, 20.4, 0.3], [20.4, 0.3, 20.75, 0.04]]) loft("lime", ring(ux, uz, y0, r0), ring(ux, uz, y1, r1)); }
    // The Randolph fronts: two blocks either side of the court
    for (const w of [wall([30.5, -49.8], [43.4, -50]), wall([5.9, -49], [19.3, -49.3])]) { const c = w.L / 2; front(w, [-4.9, -3, 0, 3, 4.9].map((s) => c + s), [0.3, c - 1.65, c + 1.65, w.L - 0.3]); box("lime", w, -0.1, w.L + 0.1, 0, 1.25, 0, 0.18, "bd"); box("lime", w, c - 1.3, c + 1.3, 18, 18.5, 0, 0.06, "b"); }
    const plain = (w, ss, ys = Y) => { sheet("brick", w, rect(0, w.L, 0, TOP), ys.flatMap((y) => ss.map((s) => hole(w, s, y)))); box("lime", w, 0, w.L, 17, 17.35, 0, 0.15, "b"); };
    const every = (w, n) => Array.from({ length: n }, (_, i) => (i + 0.5) * w.L / n), WW = wall([5, -79.6], [5.9, -49]); plain(WW, every(WW, 9), [2.2, ...Y]); plain(wall([42.7, -79.2], [5, -79.6]), []);
    for (const [a, b, n] of [[[19.3, -49.3], [19.3, -67.5], 5], [[19.3, -67.5], [30.5, -67.5], 4], [[30.5, -67.5], [30.5, -49.8], 5]]) { const w = wall(a, b); plain(w, every(w, n), [2.2, ...Y]); }
    flatRoof(p, 18.2, TOP, { inner: "brick", cap: "lime" });
    // The rebuilt top story, set back: dark metal, paired windows
    const top = ccw([[13.5, -56.4], [18.7, -56.4], [18.7, -68.1], [31.1, -68.1], [31.1, -56.4], [34.4, -56.4], [34.4, -77.8], [13.5, -77.8]]); top.forEach((a, i) => { const w = wall(a, top[(i + 1) % top.length]), k = Math.floor(w.L / 3.6), q = []; for (let j = 0; j < k; j++) for (const g of [-0.62, 0.62]) { const s = (j + 0.5) * w.L / k + g, r = rect(s - 0.5, s + 0.5, 19.3, 21.5); q.push(r); edge("dark", w, r, -0.15, 0, true); pane(w, s - 0.5, s + 0.5, 19.3, 21.5, -0.14); } sheet("gray", w, rect(0, w.L, 18.2, 23.3), q); }); flatRoof(top, 22.8, 23.3, { t: 0.25 });
    const nw = [[5.3, -79.3], [18.4, -79.3], [18.4, -73], [5.45, -73]]; ccw(nw).forEach((a, i, r) => sheet("brick", wall(a, r[(i + 1) % 4]), rect(0, wall(a, r[(i + 1) % 4]).L, 18.2, 24.2))); flatRoof(nw, 23.6, 24.2, { inner: "brick", cap: "lime" });
    for (const [x, z, a, b, y] of [[38, -53.5, 5, 1.4, 18.2], [39.6, -66, 1.2, 2.4, 18.2], [12, -52.6, 4.6, 1.4, 18.2], [24, -73, 5, 1.6, 22.8], [15.8, -62, 1.5, 3, 22.8], [32.7, -72, 1.5, 2.2, 22.8]]) { block("unit", x - a / 2, x + a / 2, z - b / 2, z + b / 2, y + 0.2, y + 1.35); block("unitdark", x - a / 2 + 0.2, x + a / 2 - 0.2, z - b / 2 + 0.2, z + b / 2 - 0.2, y + 1.35, y + 1.45); }
    // The low entrance in the mouth of the court
    const L = wall([19.35, -50.9], [30.45, -50.9]), lh = rect(3.8, 7.3, 0.12, 3); sheet("brick", L, rect(0, L.L, 0, 4.7), [lh]); edge("lime", L, lh, -0.3, 0, true); pane(L, 3.8, 5.5, 0.12, 3, -0.29); pane(L, 5.6, 7.3, 0.12, 3, -0.29); sheet("dark", L, lh, [], -0.31); box("lime", L, 2.9, 8.2, 3.2, 3.6, 0, 1.2, "b"); box("lime", L, 0, 11.1, 0, 0.9, 0, 0.12, "bd"); sheet("brick", wall([30.45, -58], [19.35, -58]), rect(0, 11.1, 0, 4.7)); for (const [a, b, m] of [[19.35, 22.4, "roof"], [22.4, 27.8, "darkroof"], [27.8, 30.45, "roof"]]) flatRoof([[a, -50.9], [b, -50.9], [b, -58], [a, -58]], 4.2, 4.72, { cap: "lime", inner: "brick", m, t: 0.25, out: 0.03 });
  }

  // ================= 150 N Ashland =================
  function ashland150() {
    const x0 = 13.2, x1 = 34, zS = -80.5, zN = -141.3, POD = 5.8, F = 3.45, y = (k) => POD + F * k, MAIN = 41.2, TOP = 46.9, xh = 18, zh = -101;
    // A balcony: slab, dark railing in panels, posts at the wall
    proto("balcony", (w) => { box("gray", w, -2.7, 2.7, -0.2, 0, 0, 1.6, "b"); box("dark", w, -2.7, 2.7, 0.08, 1.02, 1.52, 1.58); for (const s of [-2.7, 2.64]) box("dark", w, s, s + 0.06, 0.08, 1.02, 0, 1.52, "b"); box("dark", w, -2.74, 2.74, 1.05, 1.13, 1.48, 1.62); for (const s of [-1.35, 0, 1.35]) box("unitdark", w, s - 0.03, s + 0.03, 0, 1.05, 1.58, 1.62, "b"); });
    // A dark column of windows, one floor apart, let into the pale wall
    const column = (w, a, b, k0, k1) => { const r = rect(a, b, y(k0) + 0.12, y(k1) - 0.32); edge("dark", w, r, -0.24, 0, true); sheet("dark", w, r, [], -0.24); const n = b - a > 1.8 ? 2 : 1, W = (b - a) / n; for (let k = k0; k < k1; k++) for (let i = 0; i < n; i++) { pane(w, a + i * W + 0.08, a + (i + 1) * W - 0.08, y(k) + 0.3, y(k) + 0.95, -0.2); pane(w, a + i * W + 0.08, a + (i + 1) * W - 0.08, y(k) + 1.03, y(k) + 2.85, -0.2); } return r; };
    const deck = (w, a, b, k0, k1) => { const r = rect(a, b, y(k0) + 0.12, y(k1) - 0.32), c = (a + b) / 2, h = (b - a) / 2; edge("dark", w, r, -0.24, 0, true); sheet("dark", w, r, [], -0.24); for (let k = k0; k < k1; k++) { box("panel", w, c - h * 0.32, c + h * 0.32, y(k) + 0.1, y(k) + 2.85, -0.24, -0.1, "b"); for (const g of [-1, 1]) { const s = c + g * h * 0.655, q = h * 0.29; pane(w, s - q, s + q, y(k) + 0.12, y(k) + 2.85, -0.2); } put("balcony", w, c, y(k) + 0.08, 0, (b - a + 0.5) / 5.4); } return r; };
    // Ashland side, south to north: four bays of gray, then pale bands
    const E = wall([x1, zS], [x1, zN]), wins = [[16.6, 17.7], [20.9, 22], [32.5, 33.6], [36.8, 37.9], [48, 49.1], [52.2, 53.3]], decks = [[24.4, 30], [40.1, 45.7], [56, 59.9]], g0 = 13.9;
    sheet("panel", E, rect(g0, E.L, y(1), MAIN), [...wins.map(([a, b]) => column(E, a, b, 1, 10)), ...decks.map(([a, b]) => deck(E, a, b, 1, 10))]);
    sheet("gray", E, rect(g0, E.L, POD, y(1)), [...wins, ...decks.map(([a, b]) => [a + 0.4, a + 2]), ...decks.map(([a, b]) => [b - 2, b - 0.4])].map(([a, b]) => column(E, a, b, 0, 1)));
    const upper = [[1.3, 3.3], [4.9, 6.9], [8.5, 10.5], [12.1, 14.1], [15.7, 17.7]].map(([a, b]) => { const r = rect(a, b, 41.6, 44.9); edge("dark", E, r, -0.24, 0, true); sheet("dark", E, r, [], -0.24); pane(E, a + 0.08, (a + b) / 2 - 0.05, 41.7, 44.8, -0.2); pane(E, (a + b) / 2 + 0.05, b - 0.08, 41.7, 44.8, -0.2); return r; });
    sheet("gray", E, [[0, POD], [g0, POD], [g0, MAIN], [zS - zh, MAIN], [zS - zh, TOP], [0, TOP]], [...[[1.1, 3.4], [4.4, 6.7], [7.7, 10], [11, 13.2]].map(([a, b]) => column(E, a, b, 0, 10)), ...upper]);
    // The rear, north and south walls
    const W = wall([x0, zN], [x0, zS]), base = (w, bays) => { sheet("gray", w, rect(0, w.L, 0, POD), bays.map(([a, b, h]) => { const r = rect(a, b, 0.1, h); edge("dark", w, r, -0.2, 0, true); sheet("unitdark", w, r, [], -0.2); return r; })); };
    base(W, [[4, 9, 4], [14, 19, 4], [24, 29, 4], [34, 39, 4], [46, 47.2, 2.6]]); sheet("panel", W, rect(0, W.L, POD, MAIN), [...[[9, 10.1], [13.3, 14.4], [26, 27.1], [29.8, 30.9], [42, 43.1], [46.2, 47.3], [50.5, 51.6], [54.8, 55.9]].map(([a, b]) => column(W, a, b, 0, 10)), ...[[1.9, 6], [17.3, 22.9], [33, 38.6]].map(([a, b]) => deck(W, a, b, 0, 10))]);
    const N = wall([x1, zN], [x0, zN]); base(N, [[13, 15.4, 3]]); sheet("panel", N, rect(0, N.L, POD, MAIN), [[4.2, 6.6], [8.9, 12], [14.4, 16.8]].map(([a, b]) => column(N, a, b, 0, 10)));
    const S = wall([x0, zS], [x1, zS]), d5 = [[8.9, 11.1], [15.6, 19.4]]; sheet("panel", S, [[0, 0], [S.L, 0], [S.L, TOP], [xh - x0, TOP], [xh - x0, MAIN], [0, MAIN]], d5.map(([a, b]) => column(S, a, b, 5, 10)));
    const hn = wall([x1, zh], [xh, zh]), hw = wall([xh, zh], [xh, zS]); sheet("gray", hn, rect(0, 16, 40.5, TOP)); sheet("gray", hw, rect(0, hw.L, 40.5, TOP), [[3, 5], [9, 11], [15, 17]].map(([a, b]) => { const r = rect(a, b, 41.6, 44.4); edge("dark", hw, r, -0.2, 0, true); pane(hw, a, b, 41.6, 44.4, -0.19); return r; }));
    flatRoof([[x0, zS], [xh, zS], [xh, zh], [x1, zh], [x1, zN], [x0, zN]], 40.5, MAIN); flatRoof([[xh, zS], [x1, zS], [x1, zh], [xh, zh]], 45.9, TOP);
    // On the white roof: rows of condensers, a long duct down the middle, the stair head, and the south block's screened plant
    proto("cond", (w) => { box("unit", w, -0.42, 0.42, 0.25, 1.7, -0.4, 0.4, "d"); box("unitdark", w, -0.34, 0.34, 0.45, 1.5, 0.4, 0.43, "b"); box("unitdark", w, -0.3, 0.3, 1.7, 1.78, -0.28, 0.28, "d"); });
    for (const [x, z] of [[17.6, -127], [28.8, -127], [17.6, -110], [28.8, -110]]) { const w = wall([x, z + 3], [x, z - 3]); for (let i = 0; i < 6; i++) put("cond", w, 0.5 + i, 40.5); box("unitdark", w, -0.2, 6.2, 40.55, 40.72, -0.5, 0.5, "d"); }
    block("unit", 22.8, 24.6, -131, -102.4, 40.9, 41.9, ""); for (let z = -130; z < -103; z += 4.4) block("unitdark", 22.9, 24.5, z, z + 0.2, 40.5, 40.9); block("panel", 16.6, 20.8, -135.6, -131.6, 40.5, 44.1); block("coping", 16.5, 20.9, -135.7, -131.5, 44.1, 44.25, ""); block("dark", 20.8, 20.84, -134.4, -133.4, 40.55, 42.7, "l");
    block("tan", 20, 23, -98.4, -88, 45.9, 48.4); for (let z = -98.2; z < -88; z += 0.6) block("unitdark", 23, 23.04, z, z + 0.12, 46.1, 48.2, "dl"); block("unitdark", 20.3, 22.7, -87.6, -84.6, 45.9, 47.4); for (let i = 0; i < 4; i++) loft("coping", ring(20.9 + (i % 2) * 1.2, -86.8 + Math.floor(i / 2) * 1.4, 47.4, 0.45, 10), ring(20.9 + (i % 2) * 1.2, -86.8 + Math.floor(i / 2) * 1.4, 47.65, 0.45, 10)); block("roof", 25.6, 28.2, -88.6, -82.8, 45.9, 46.7); block("unit", 26.4, 27.6, -96.6, -95.2, 45.9, 46.9);
    // The one-story base on Ashland, and the terraces on it
    const pod = ccw([[x1, zN], [38, zN], [39.9, -97], [41.9, -97], [42.2, zS - 0.6], [x1, zS - 0.6]]), bays = [];
    pod.forEach((p, i) => { const w = wall(p, pod[(i + 1) % pod.length]); if (Math.abs(w.at(w.L / 2, 0)[0] - x1) < 0.1) return; const n = Math.max(1, Math.round(w.L / 5.2)), st = w.L / n, q = []; if (w.L > 3) for (let j = 0; j < n; j++) { const r = rect(j * st + 0.35, (j + 1) * st - 0.35, 0.3, 4.4); q.push(r); edge("dark", w, r, -0.3, 0, true); const c = Math.max(2, Math.round((st - 0.7) / 1.5)), W2 = (st - 0.7) / c; sheet("dark", w, r, [], -0.3); for (let t = 0; t < c; t++) { pane(w, r[0][0] + t * W2 + 0.05, r[0][0] + (t + 1) * W2 - 0.05, 0.38, 3.3, -0.26); pane(w, r[0][0] + t * W2 + 0.05, r[0][0] + (t + 1) * W2 - 0.05, 3.4, 4.32, -0.26); } } sheet("gray", w, rect(0, w.L, 0, 6.5), q); if (w.L > 10) box("dark", w, 0.2, w.L - 0.2, 4.5, 4.7, 0, 1.1, "b"); });
    { const b = grow(pod, -0.3), T = 5.86; pod.forEach((p, i) => { const j = (i + 1) % pod.length, w = wall(p, pod[j]), A = (q, h) => [q[0], h, q[1]]; if (Math.abs(w.at(w.L / 2, 0)[0] - x1) < 0.1) return; poly("dark", [A(p, 6.5), A(pod[j], 6.5), A(b[j], 6.5), A(b[i], 6.5)], [0, 1, 0]); poly("gray", [A(b[i], T), A(b[j], T), A(b[j], 6.5), A(b[i], 6.5)], [-w.to[0], 0, -w.to[2]]); });
      const xe = (z) => (z < -97 ? 38 + (z - zN) / (-97 - zN) * 1.9 : 42) - 0.32, cuts = [[-141, -136, 0], [-136, -127.5, 1], [-127.5, -124, 0], [-124, -121, 1], [-121, -118.5, 0], [-118.5, -111.5, 1], [-111.5, -108.5, 0], [-108.5, -105.5, 1], [-105.5, -102.5, 0], [-102.5, -99.5, 1], [-99.5, -97.02, 0], [-96.98, -89.6, 0], [-89.6, -84.8, 1], [-84.8, -81.4, 0]];   // paving and turf, from the 2025 aerial
      for (const [a, c, green] of cuts) { lift(green ? "turf" : "pavers", [[x1 + 0.02, a], [xe(a + 0.01), a], [xe(c - 0.01), c], [x1 + 0.02, c]], green ? T + 0.06 : T); if (c < -84 && c !== -97.02) { block("gray", x1 + 0.02, xe(c - 0.01) - 0.1, c - 0.05, c + 0.05, T, T + 1.5, "d"); } if (green) for (let i = 0; i < 3; i++) shrubs.push([xe(a + 0.5) - 0.5, T + 0.35, a + (i + 0.5) * (c - a) / 3, 0.38, i + a]); } }
  }

  // ================= walks, lawns and trees =================
  function grounds() {
    const G = 0.05, K = 0.12, raised = (m, p) => { lift(m, p, K); const r = ccw(p); r.forEach((a, i) => { const w = wall(a, r[(i + 1) % r.length]); sheet(m, w, rect(0, w.L, 0.01, K)); }); };
    lift("lawn", [[-135.9, 58.7], [43.6, 57.2], [43.6, -28.6], [-96.6, -25.4], [-96.6, 14], [-113, 14.4], [-135.9, 40]], G);
    raised("walk", [[43.6, 57.2], [48.7, 57.2], [48.4, -31.5], [-96.6, -28.5], [-96.6, -25.4], [43.6, -28.6]]); raised("walk", [[-135.9, 58.7], [43.6, 57.2], [48.7, 57.2], [48.7, 60.5], [-135.9, 62.3]]);
    lift("walk", [[20, 12.6], [43.6, 11.6], [43.6, 17], [20, 16.4]], G + 0.04); lift("pavers", [[-24, 44.4], [0, 44.2], [0, 57.55], [-24, 57.75]], G + 0.04); lift("pavers", [[-82, 52.5], [-54, 52.5], [-54, 58], [-82, 58.2]], G + 0.04); lift("pavers", [[-18.5, -27.4], [6, -27.8], [6, -8], [-3, -8], [-3, -17], [-5.6, -17], [-5.6, -22], [-18.5, -21.6]], G + 0.04);
    lift("pavers", [[-78, 14], [-60, 13], [-60, 17], [-78, 17]], G + 0.04);
    raised("walk", [[0.9, -46.3], [47.1, -46.3], [46.9, -138], [38, -138], [42.4, -79], [43.4, -50], [30.5, -49.5], [0.9, -48.9]]); lift("pavers", [[19, -49.6], [30.8, -49.6], [30.8, -67.8], [19, -67.8]], 0.08); lift("lawn", [[1, -48.95], [5.9, -48.95], [5.1, -79.6], [1, -79.6]], G);
    raised("walk", [[-11.9, 74.2], [49.7, 72.7], [49.9, 126], [49.9, 158.4], [45.2, 158.4], [45, 126], [44.4, 126], [44.4, 78], [-11.9, 78.6]]); lift("pavers", [[1.3, 78.3], [44.5, 78], [44.5, 126], [6, 126.4], [6, 117], [1.3, 117]], G);
    for (const [a, b, c, d] of [[27, 36.5, 78.8, 81.9], [2, 9, 79, 82]]) lift("lawn", [[a, c], [b, c], [b, d], [a, d]], G + 0.05);
    for (const [a, b] of [[88.6, 92], [99.4, 103], [113.6, 123]]) { lift("lawn", [[47.6, a], [49.2, a], [49.2, b], [47.6, b]], K + 0.03); }
    // Street trees and the school's shade trees: [x, z, height, crown]
    const trees = [[48.4, 90.3, 7, 2], [48.4, 101.2, 6, 1.7], [48.3, 118, 7, 2.1], [48.4, 134, 6.5, 1.9], [48.4, 147, 7, 2], [32, 75, 7.5, 2.3], [21, 75.2, 8, 2.4], [8, 75.6, 7.5, 2.2], [45.3, -91.5, 4.6, 1.2], [45.2, -118, 5, 1.3], [45.2, -127, 5, 1.3], [45.4, -57, 5.4, 1.5], [45.4, -70, 5.4, 1.5],
      [34, 3.5, 9, 3.4], [36, 22, 9, 3.5], [30.5, 16.8, 7, 2.6], [38.5, 28.5, 8, 2.8], [41.2, 0, 8, 2.8], [4.6, 44, 8.5, 3], [13, 52, 7.5, 2.8], [46.6, -8, 7, 2.2], [46.8, 14, 7, 2.2], [46.8, 34, 7, 2.2], [-90, 46, 9, 3.4], [-97, 49.5, 9.5, 3.8], [-106, 54.5, 8.5, 3.2], [-83.5, 55, 7.5, 2.7], [-64, 15.5, 7.5, 2.7], [-79, 14.2, 6, 2.1], [-66, 26, 6, 2.2], [-129, 34, 8, 2.8], [-122, 23, 8, 2.8], [-11, 53.5, 7.5, 2.7], [16.5, -24, 8, 2.8], [-38, 60, 7, 2.2]];
    trees.forEach(([x, z, h, r], i) => { trunks.push([x, h * 0.3, z, h * 0.6]); for (let k = 0; k < 6; k++) { const a = k * 2.51 + i, q = k ? 0.52 * r : 0, s = (k ? 0.56 : 0.72) * r * (0.88 + 0.24 * rnd(i, k)); leaves.push([x + Math.cos(a) * q, h - r * 0.85 + (k ? (rnd(i, k, 2) - 0.55) * r * 0.75 : r * 0.2), z + Math.sin(a) * q, s, i * 7 + k]); } });
    for (let i = 0; i < 14; i++) shrubs.push([i < 7 ? 27.6 + i * 1.3 : 29 + (i - 7) * 1.5, 0.4, i < 7 ? 81.2 : 57.2 - 0.4, 0.62, i + 40]);
  }

  // ---------- put it together ----------
  const geo = (b) => { const n = b.length / 11, g = new THREE.BufferGeometry(), parts = { position: [0, 3], normal: [3, 3], uv: [6, 2], color: [8, 3] }; for (const [name, [at, size]] of Object.entries(parts)) { const a = new Float32Array(n * size); for (let i = 0; i < n; i++) for (let j = 0; j < size; j++) a[i * size + j] = b[i * 11 + at + j]; g.setAttribute(name, new THREE.BufferAttribute(a, size)); } return g; };
  for (const [name, b] of Object.entries(bags)) { const mesh = new THREE.Mesh(geo(b), mats[name]); mesh.name = `upw-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh); }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  const instances = (name, g, m, list, cast = true) => { if (!list.length) return; const mesh = new THREE.InstancedMesh(g, m, list.length); mesh.name = `upw-${name}`; list.forEach(([p, turn, size, color], i) => { mesh.setMatrixAt(i, M.compose(V(p), Q.setFromAxisAngle(UP, turn), V(size))); if (color) mesh.setColorAt(i, color); }); mesh.castShadow = cast; mesh.receiveShadow = true; mesh.computeBoundingSphere(); root.add(mesh); };
  for (const [name, parts] of Object.entries(protos)) for (const [m, b] of Object.entries(parts)) instances(`${name}-${m}`, geo(b), mats[m], uses[name]);
  const tinted = (name) => { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0 }); m.name = `upw-${name}`; return m; };
  instances("panes", new THREE.PlaneGeometry(1, 1), tinted("panes"), panes, false);
  const leaf = tinted("leaf"), tone = (i) => new THREE.Color([0x64813f, 0x6f8d49, 0x587538, 0x7b9654][Math.floor(rnd(i, 5) * 4)]), crown = new THREE.IcosahedronGeometry(1, 1);
  instances("leaves", crown, leaf, leaves.map(([x, y, z, s, i]) => [[x, y, z], i, [s, s * 0.9, s], tone(i)])); instances("shrubs", new THREE.IcosahedronGeometry(1, 0), leaf, shrubs.map(([x, y, z, s, i]) => [[x, y, z], i, [s, s * 0.85, s], tone(Math.round(Math.abs(i)) + 90)]));
  const bark = tinted("trunk"); bark.color.set(0x67594b); instances("trunks", new THREE.CylinderGeometry(0.1, 0.17, 1, 7), bark, trunks.map(([x, y, z, h]) => [[x, y, z], 0, [1, h, 1]]));
  return root;
}
