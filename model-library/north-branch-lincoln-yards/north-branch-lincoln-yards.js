// The North Branch of the Chicago River from the Cortland St bridge to North Ave, Chicago, by the former Lincoln Yards site: the
// water at its true level, and both banks as they stand in 2025-2026 (steel sheet pile, old docks, wooded slopes, the turned-aside
// railroad swing span and its trestle stub). About 1 km long, 60 m wide.
//
// Measured (north-branch-lincoln-yards.md, refs/bank-segments.json, refs/bank-profiles.json):
//   - the river's outline, from OpenStreetMap (ways 494496772 and 406711326), its smallest jogs (under 1.5 m) smoothed;
//   - the height of each of the 25 bank segments above the water, from the 2022 Cook County LiDAR;
//   - the water, 3.7 m below y = 0 (175.59 and 179.3 m NAVD88);
//   - the swing span's place and length (53 m), the trestle, dolphins and 1229 W Concord's walls: OSM and the 2025 orthophoto.
// Assumed: pile and rail sizes, the span's girder depth, every single tree and shrub, stones, ground colors, the ground strip 5 to
//   13 m behind the edge (the map's ground is flat, so it is brought to y = 0 there), and the fade at North Ave. All in the .md.
//
// About 99,000 triangles, 11 materials. y = 0 is the stadium's ground, 179.3 m NAVD88. Matte throughout.
//
//   scene.add(buildNorthBranchLincolnYards({ THREE, origin: NORTH_BRANCH_LINCOLN_YARDS_CENTRE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]). Every number below is in the research's frame,
// meters from REF. Needs a <canvas> for its small painted textures.
export const NORTH_BRANCH_LINCOLN_YARDS_CENTRE = [-87.6602, 41.9150];                   // near the bend
export const NORTH_BRANCH_LINCOLN_YARDS_BBOX = [-87.66475, 41.91085, -87.65625, 41.91712];   // west, south, east, north
const REF = [-87.66, 41.9132], KX = 111320 * Math.cos(REF[1] * Math.PI / 180), KZ = 111070;
const WATER = -3.7, SOUTH = 255.4;                                   // the water's height; North Ave's north face

// The river's edge, north to south, starting under the Cortland St bridge
const WEST = [[-375.2, -417.5], [-371.6, -402], [-357.3, -338.2], [-335.5, -266], [-331.3, -261], [-325.2, -256.6], [-317.5, -256.5], [-311, -250.4],
  [-278.5, -236.1], [-250.8, -238.4], [-237.2, -233.8], [-216.7, -235.7], [-207.2, -239.2], [-154.6, -266.1], [-128.5, -282.4], [-122, -290], [-114.5, -294.4],
  [-107.6, -294.2], [-99, -291.7], [-75.4, -276.6], [-68.7, -274.8], [-44.1, -259.8], [39.7, -198.4], [108.2, -118.8], [121.9, -99.5], [143.2, -57.7],
  [147.1, -46.2], [150, -36.3], [154.4, -20.3], [156.5, -9.6], [158.65, 1.9], [159.1, 6.2], [165.2, 41], [166.6, 45.7], [183.6, 105.7], [197.7, 155.3],
  [208.9, 196], [224.6, 251.5], [225.8, SOUTH]];
const EAST = [[-338.6, -425], [-334, -412], [-329.3, -398.8], [-321.7, -367.1], [-314.8, -338.6], [-308.4, -313.6], [-304.5, -304.9], [-277, -283.7],
  [-271.6, -278.6], [-266, -277.8], [-259.2, -277.6], [-254.1, -282], [-233.7, -288.8], [-217.4, -294.5], [-212.2, -297.3], [-177.2, -323.3], [-168.1, -331.3],
  [-126, -353.3], [-110.7, -359.8], [-97, -362], [-82.2, -359.8], [-69.4, -354.6], [-25.7, -317.9], [18.8, -282.2], [60, -248], [79, -235.2], [127.7, -186.6],
  [149.6, -161.6], [157.7, -154.3], [186.2, -109.7], [196, -89.1], [196.6, -82.8], [200.9, -67.8], [204.5, -46.4], [218.1, -8.3], [230, 38.4], [236.9, 56.7],
  [254.6, 123], [281.3, 217.1], [291.3, SOUTH]];
// Matching points on the two banks, to lay the water between them
const PAIRS = [[-371.6, -402, -334, -412], [-335.5, -266, -304.5, -304.9], [-311, -250.4, -268, -278], [-245, -236, -233.7, -288.8], [-154.6, -266.1, -177.2, -323.3],
  [-111, -294.4, -97, -362], [-68.7, -274.8, -45, -334], [39.7, -198.4, 79, -235.2], [108.2, -118.8, 149.6, -161.6], [143.2, -57.7, 200.9, -67.8], [165.2, 41, 230, 38.4]];

/*
 * The bank segments, north to south: [id, where it ends (x, z), the profile]. A profile is the wall's top above the water (below 0: no wall, a slope
 * that starts under the water) and eight ground points [meters back from the edge, meters above the water, color]; the last two fade out.
 */
const G = { dirt: 0xb9ae98, pale: 0xd9d4c8, yard: 0xc9c2b4, grass: 0x86a262, scrub: 0x8c9364, wood: 0x59633f, mud: 0x6d6450, conc: 0xb8b3a8, map: 0xe8e6e1, stone: 0xc4c0b6 };
const flat = (h, a, b) => [[0.56, h, a], [1.4, h, a], [2.8, h + (3.72 - h) * 0.35, a], [4.4, h + (3.72 - h) * 0.75, b], [6.4, 3.72, b], [8.4, 3.73, "pale"], [10.4, 3.73, "map"], [13, 3.73, "map"]];
const slope = (hs, a, b) => [[0.56, hs[0], "mud"], [1.2, hs[1], a], [2.6, hs[2], a], [4.4, hs[3], a], [6.4, hs[4], b], [8.6, 3.74, b], [10.6, 3.73, "map"], [13, 3.73, "map"]];
const UNDER = [3.3, [[0.56, 3.3, "conc"], [0.6, 3.3, "conc"], [0.8, 3.3, "conc"], [1, 3.3, "conc"], [1.2, 3.3, "conc"], [1.4, 3.3, "conc"], [1.6, 3.3, "conc"], [1.8, 3.3, "conc"]]];
const W_SEG = [["bridge", -372, -403.4, ...UNDER], ["W1", -335, -264, 3.4, flat(3.4, "scrub", "dirt")],
  ["W2", -313.5, -253, -0.4, slope([0.2, 0.7, 1.8, 3.0, 3.9], "wood", "scrub")], ["W3", -245.5, -236, 2.3, [[0.56, 2.2, "grass"], [1.4, 2.4, "grass"], [2.8, 2.9, "grass"], [4.4, 3.4, "scrub"], [6.4, 3.72, "scrub"], [8.4, 3.73, "grass"], [10.4, 3.73, "map"], [13, 3.73, "map"]]],
  ["W4", -202, -241.5, 3.5, slope([3.4, 3.9, 4.2, 4.3, 4.0], "wood", "scrub")], ["W5", -144.4, -272.5, 4.2, [[0.56, 4.1, "scrub"], [1.4, 4.2, "scrub"], [2.8, 4.2, "scrub"], [4.4, 4.1, "dirt"], [6.4, 3.9, "dirt"], [8.4, 3.73, "pale"], [10.4, 3.73, "map"], [13, 3.73, "map"]]],
  ["W6", -72.3, -276, -0.4, slope([0.3, 0.9, 1.6, 2.5, 3.5], "scrub", "scrub")],
  ["W7", 113.2, -112, 3.35, [[0.56, 3.3, "scrub"], [1.4, 3.35, "scrub"], [2.6, 3.45, "scrub"], [3.5, 3.5, "dirt"], [4.1, 3.72, "dirt"], [7.4, 3.73, "scrub"], [9.4, 3.73, "map"], [12, 3.73, "map"]]],
  ["W8", 147.3, -45.4, -0.4, [[0.56, 0.1, "mud"], [1.2, 0.7, "grass"], [2.6, 1.3, "grass"], [4.4, 2.3, "grass"], [6.4, 3.3, "grass"], [8.4, 3.72, "scrub"], [10.2, 3.73, "map"], [12, 3.73, "map"]]],
  // by 1229 W Concord the ground ends at the riverwalk's outer edge (WALK, below): model-library/concord-1229 draws everything behind it,
  // and the overlook with its concrete beam over W11, where only the piles and some bare ground under the deck are drawn here
  ["W9", 154, -21.4, 1.7, [[0.56, 1.6, "stone"], [1, 1.62, "grass"], [1.8, 1.7, "grass"], [2.6, 1.8, "grass"], [3.3, 1.9, "grass"], [3.9, 1.95, "grass"], [4.3, 1.95, "grass"], [4.7, 1.95, "grass"]]],
  ["W10", 156.5, -9.6, -0.4, [[0.56, 0.15, "stone"], [1, 0.6, "stone"], [1.8, 0.95, "grass"], [2.6, 1.35, "grass"], [3.3, 1.7, "grass"], [3.7, 1.85, "grass"], [4.1, 1.95, "grass"], [4.3, 1.95, "grass"]]],
  ["W11", 158.9, 4.4, 1.6, [0.56, 1.2, 2.4, 3.6, 4.8, 6, 7, 8].map((d) => [d, 1.5, "mud"])],
  ["W12", 168, 50.6, -0.4, slope([0.6, 1.7, 2.6, 3.3, 3.9], "wood", "scrub")],
  ["W13", 194, 142, 2.6, [[0.56, 2.55, "conc"], [2.0, 2.6, "conc"], [2.2, 4.45, "conc"], [5.2, 4.45, "pale"], [6.4, 4.4, "pale"], [8.4, 3.74, "pale"], [10.4, 3.73, "map"], [12.5, 3.73, "map"]]],
  ["W14", 223.6, 247.8, 2.7, [[0.56, 2.6, "conc"], [1.4, 2.8, "scrub"], [2.8, 3.3, "wood"], [4.4, 3.8, "wood"], [6.4, 3.9, "scrub"], [8.4, 3.74, "pale"], [10.4, 3.73, "map"], [12.5, 3.73, "map"]]],
  ["W15", 0, 999, 2.8, flat(2.8, "conc", "pale")]];
const E_SEG = [["bridge", -332.6, -408.6, ...UNDER], ["E1", -314.4, -336.4, 3.8, flat(3.75, "scrub", "dirt")],
  ["E2", -254.6, -281.6, 1.5, [[0.56, 1.35, "conc"], [1.2, 1.3, "grass"], [2.4, 1.3, "grass"], [4, 1.3, "scrub"], [4.3, 3.74, "conc"], [6, 3.73, "pale"], [8, 3.73, "map"], [10, 3.73, "map"]]],
  ["E3", -74, -355.6, -0.4, slope([0.3, 1.1, 2.3, 3.5, 4.1], "wood", "scrub")],
  ["E4", 131.4, -182.4, 3.35, flat(3.3, "yard", "yard")],
  ["E5", 155.2, -156.6, 1.7, [[0.56, 1.7, "scrub"], [1.4, 1.75, "wood"], [2.8, 1.9, "wood"], [4.2, 2.1, "wood"], [4.5, 3.75, "dirt"], [7, 3.73, "pale"], [9.4, 3.73, "map"], [12, 3.73, "map"]]],
  ["E6", 196.4, -83.8, 2.6, slope([2.5, 3.2, 3.9, 4.2, 4.0], "wood", "scrub")],
  ["E7", 218.4, -7.2, -0.4, slope([0.3, 0.9, 1.7, 2.8, 3.7], "wood", "scrub")],
  ["E8", 237.8, 60, 2.45, [[0.56, 2.4, "conc"], [1.4, 2.5, "yard"], [2.8, 2.6, "yard"], [4.4, 3.0, "yard"], [6.4, 3.72, "yard"], [8.4, 3.73, "pale"], [10.4, 3.73, "map"], [13, 3.73, "map"]]],
  ["E9", 287, 238.3, 2.5, [[0.56, 2.4, "mud"], [1.4, 2.6, "wood"], [2.8, 2.8, "wood"], [4.4, 3.2, "wood"], [6.4, 3.7, "scrub"], [8.4, 3.74, "scrub"], [10.6, 3.73, "map"], [13, 3.73, "map"]]],
  ["E10", 0, 999, 2.7, flat(2.7, "conc", "pale")]];

const WALK = [[144.9, -34.01], [152.88, -9.09]];                     // the riverwalk's outer edge (../concord-1229/refs/river-edge.json)
const SPAN = [[-302.2, -304.4], [-254.6, -282.4]];                    // the swing span's axis, from its ends in the 2025 orthophoto
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (v, k = 0) => { const i = Math.floor(v), t = v - i; return lerp(hash(i, k), hash(i + 1, k), t * t * (3 - 2 * t)); };   // 0 to 1, smooth

/*
 * A bank as evenly spaced stations: each has its place, the direction inland, and how far back the ground strip may reach. Corners are
 * eased by up to 2.5 m, and the inland directions are evened out until the strip's back edge never folds over itself.
 */
function makeBank(pts, segs, side) {
  let p = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]], la = Math.hypot(b[0] - a[0], b[1] - a[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const ka = Math.min(2.5, la * 0.4) / la, kc = Math.min(2.5, lc * 0.4) / lc;
    const A = [lerp(b[0], a[0], ka), lerp(b[1], a[1], ka)], C = [lerp(b[0], c[0], kc), lerp(b[1], c[1], kc)];
    for (const t of [0, 0.33, 0.67, 1]) p.push([0, 1].map((k) => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * b[k] + t * t * C[k]));
  }
  p.push(pts[pts.length - 1]);
  const cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const len = cum[cum.length - 1], n = Math.round(len / 3.7), step = len / n;
  const on = (s) => { let i = 1; while (i < p.length - 1 && cum[i] < s) i++; const t = clamp((s - cum[i - 1]) / (cum[i] - cum[i - 1])); return [lerp(p[i - 1][0], p[i][0], t), lerp(p[i - 1][1], p[i][1], t)]; };
  const near = (x, z) => { let best = 1e9, bs = 0; for (let s = 0; s <= len; s += 0.5) { const q = on(s), d = Math.hypot(q[0] - x, q[1] - z); if (d < best) { best = d; bs = s; } } return bs; };
  const st = [];
  for (let i = 0; i <= n; i++) { const s = i * step, a = on(Math.max(0, s - 2)), b = on(Math.min(len, s + 2)), l = Math.hypot(b[0] - a[0], b[1] - a[1]); st.push({ s, p: on(s), n: [-side * (b[1] - a[1]) / l, side * (b[0] - a[0]) / l], reach: 1 }); }
  for (let round = 0; round < 400; round++) {
    let bad = 0; const next = st.map((q) => [...q.n]);
    for (let i = 0; i < n; i++) {
      const a = st[i], b = st[i + 1], dx = b.p[0] - a.p[0], dz = b.p[1] - a.p[1], D = 13.5;
      if ((dx + D * (b.n[0] - a.n[0])) * dx + (dz + D * (b.n[1] - a.n[1])) * dz > 0.25 * (dx * dx + dz * dz)) continue;
      bad++;
      for (let j = Math.max(1, i - 3); j <= Math.min(n - 1, i + 4); j++) { const v = [0, 1].map((k) => st[j - 1].n[k] + st[j].n[k] + st[j + 1].n[k]), l = Math.hypot(...v); next[j] = v.map((c) => c / l); }
    }
    st.forEach((q, i) => { q.n = next[i]; }); if (!bad) break;
  }
  // which segment each station is in, eased over about 5 m
  let s0 = 0; const range = {}; segs.forEach(([id, x, z], i) => { const s1 = i === segs.length - 1 ? len : near(x, z); range[id] = [s0, s1]; s0 = s1; });
  const profile = (seg, q) => {
    let pr = seg[4];
    if (seg[0] === "E2") {                                             // the low ground reaches back to a line 3 m behind the swing span
      const [a, b] = SPAN, l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m = [u[1], -u[0]];
      const gap = (a[0] - q.p[0]) * m[0] + (a[1] - q.p[1]) * m[1] + 3, back = clamp(gap / Math.max(0.3, q.n[0] * m[0] + q.n[1] * m[1]), 3, 11.5);
      pr = pr.map(([d, h, c], i) => [i < 4 ? 0.56 + (back - 0.3 - 0.56) * [0, 0.25, 0.6, 1][i] : back + [0, 1.5, 3, 5][i - 4], h, c]);
    }
    if (seg[0] === "W9" || seg[0] === "W10") {                         // and by 1229, to just under the riverwalk's edge
      const [a, b] = WALK, l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], gap = (a[0] - q.p[0]) * m[0] + (a[1] - q.p[1]) * m[1], cosine = q.n[0] * m[0] + q.n[1] * m[1];
      const k = (clamp(gap / (Math.abs(cosine) > 0.3 ? cosine : 1), 2.5, 6.5) + 0.12 - 0.56) / (pr[7][0] - 0.56); pr = pr.map(([d, h, c]) => [0.56 + (d - 0.56) * k, h, c]);
    }
    return pr;
  };
  for (const q of st) {
    let k = segs.findIndex(([id]) => q.s <= range[id][1] + 1e-6); if (k < 0) k = segs.length - 1;
    const [a, b] = range[segs[k][0]]; let o = k, t = 0;
    if (b - q.s < 2.4 && k < segs.length - 1) { o = k + 1; t = 0.5 - (b - q.s) / 4.8; } else if (q.s - a < 2.4 && k > 0) { o = k - 1; t = 0.5 - (q.s - a) / 4.8; }
    const A = profile(segs[k], q), B = profile(segs[o], q);
    q.id = segs[k][0]; q.top = lerp(segs[k][3], segs[o][3], t);
    q.pr = A.map((v, i) => ({ d: lerp(v[0], B[i][0], t), h: lerp(v[1], B[i][1], t), c: v[2], c2: B[i][2], t }));
  }
  const find = (s) => { const i = clamp(Math.floor(s / step), 0, n - 1); return [st[i], st[i + 1], clamp(s / step - i)]; };
  const at = (s, d) => { const [a, b, t] = find(s), q = on(s); return [q[0] + d * lerp(a.n[0], b.n[0], t), q[1] + d * lerp(a.n[1], b.n[1], t)]; };
  const hOf = (q, d) => { if (d <= q.pr[0].d) return q.pr[0].h; for (let i = 1; i < 8; i++) if (d <= q.pr[i].d) return lerp(q.pr[i - 1].h, q.pr[i].h, (d - q.pr[i - 1].d) / Math.max(0.01, q.pr[i].d - q.pr[i - 1].d)); return q.pr[7].h; };
  const ground = (s, d) => { const [a, b, t] = find(s); return WATER + lerp(hOf(a, d), hOf(b, d), t); };
  const top = (s) => { const [a, b, t] = find(s); return WATER + lerp(a.top, b.top, t); };
  return { st, len, range, near, at, ground, top, side, on };
}

let cache = null;
const banks = () => (cache ||= { W: makeBank(WEST, W_SEG, 1), E: makeBank(EAST, E_SEG, -1) });
const place = (origin) => [(REF[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - REF[1]) * KZ];

// The ground this model covers (the river and about 9 m of each bank), for clearing other trees. One closed ring [x, z, ...]
export function northBranchLincolnYardsSite(origin = NORTH_BRANCH_LINCOLN_YARDS_CENTRE) {
  const { W, E } = banks(), [ox, oz] = place(origin), edge = (b) => b.st.filter((q, i) => i % 3 === 0 || i === b.st.length - 1).map((q) => { const d = Math.min(9, q.pr[7].d); return [q.p[0] + q.n[0] * d, q.p[1] + q.n[1] * d]; });
  const r = [...edge(W), ...edge(E).reverse()]; r.push(r[0]);
  return [r.flatMap(([x, z]) => [x + ox, z + oz])];
}
// No buildings stand here, so there is nothing for the Development Map to replace
export function northBranchLincolnYardsBuildingFootprints() { return []; }

export function buildNorthBranchLincolnYards({ THREE, origin = NORTH_BRANCH_LINCOLN_YARDS_CENTRE }) {
  const root = new THREE.Group(); root.name = "north-branch-lincoln-yards";
  const [ox, oz] = place(origin); root.position.set(ox, 0, oz);
  let seed = 1917; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, rr = (a, b) => a + (b - a) * rnd();
  const { W, E } = banks();
  const rgb = (hex, k = 1) => { const c = new THREE.Color(hex); return [c.r * k, c.g * k, c.b * k]; }, mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

  // ---- small painted textures, all repeating without a seam ----
  const paint = (n, m, draw, repeat = true) => {
    const c = document.createElement("canvas"); c.width = n; c.height = m; draw(c.getContext("2d"), n, m);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  };
  const wrap = (n, m, x, z, f) => { for (const i of [-n, 0, n]) for (const j of [-m, 0, m]) if (x + i > -90 && x + i < n + 90 && z + j > -90 && z + j < m + 90) f(x + i, z + j); };
  const T = {
    // soft ripples: short, slightly bent strokes, a little lighter or darker than the water
    ripple: paint(1024, 1024, (g, n) => {
      g.fillStyle = "#ececec"; g.fillRect(0, 0, n, n); g.lineCap = "round";
      for (let i = 0; i < 2600; i++) {
        const x = rnd() * n, y = rnd() * n, l = rr(7, 26), b = rr(-7, 7), t = rr(-0.4, 0.4) * l, up = rnd() < 0.5; g.lineWidth = rr(2, 6); g.strokeStyle = up ? `rgba(255,255,255,${rr(0.06, 0.24)})` : `rgba(168,180,184,${rr(0.06, 0.2)})`;
        wrap(n, n, x, y, (X, Y) => { g.beginPath(); g.moveTo(X - l, Y - t); g.quadraticCurveTo(X, Y + b, X + l, Y + t); g.stroke(); });
      }
    }),
    ground: paint(512, 512, (g, n) => {
      g.fillStyle = "#f1f1f1"; g.fillRect(0, 0, n, n);
      for (let i = 0; i < 260; i++) { const x = rnd() * n, y = rnd() * n, r = rr(8, 42), k = rnd() < 0.5 ? 255 : 196; wrap(n, n, x, y, (X, Y) => { const q = g.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, `rgba(${k},${k},${k},.3)`); q.addColorStop(1, `rgba(${k},${k},${k},0)`); g.fillStyle = q; g.fillRect(X - r, Y - r, 2 * r, 2 * r); }); }
      for (let i = 0; i < 5200; i++) { const k = rnd() < 0.6 ? 170 : 255; g.fillStyle = `rgba(${k},${k},${k - 8},${rr(0.15, 0.5)})`; g.fillRect(rnd() * n, rnd() * n, rr(1, 4), rr(1, 4)); }
    }),
    // rust: vertical runs and blotches, near white so each pile's own color shows
    rust: paint(512, 256, (g, n, m) => {
      g.fillStyle = "#e6dfda"; g.fillRect(0, 0, n, m);
      for (let i = 0; i < 520; i++) { const x = rnd() * n, y = rnd() * m * 0.8, w = rr(1, 7), h = rr(20, 170); g.fillStyle = ["rgba(255,214,176,.24)", "rgba(96,66,56,.2)", "rgba(255,255,255,.22)", "rgba(190,112,72,.22)"][Math.floor(rnd() * 4)]; g.fillRect(x, y, w, h); }
      for (let i = 0; i < 900; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(80,52,44,.28)" : "rgba(255,226,196,.26)"; g.fillRect(rnd() * n, rnd() * m, rr(1, 5), rr(1, 5)); }
      const q = g.createLinearGradient(0, m * 0.8, 0, m); q.addColorStop(0, "rgba(58,54,42,0)"); q.addColorStop(0.35, "rgba(58,54,42,.7)"); q.addColorStop(1, "rgba(44,46,36,.85)"); g.fillStyle = q; g.fillRect(0, m * 0.8, n, m * 0.2);   // wet, dark and mossy at the waterline
    }),
    // the swing span's girders: old pale paint peeling to rust between riveted stiffeners
    girder: paint(1024, 128, (g, n, m) => {
      g.fillStyle = "#cfc5b8"; g.fillRect(0, 0, n, m);
      for (let i = 0; i < 560; i++) { const x = rnd() * n; g.fillStyle = ["rgba(122,62,38,.34)", "rgba(92,48,34,.3)", "rgba(228,220,210,.4)", "rgba(156,84,48,.3)"][Math.floor(rnd() * 4)]; g.fillRect(x, rnd() * m * 0.8, rr(2, 14), rr(12, 90)); }
      g.fillStyle = "rgba(88,44,30,.75)"; g.fillRect(0, 0, n, 9); g.fillRect(0, m - 12, n, 12);
      for (let x = 0; x < n; x += 32) { g.fillStyle = "rgba(70,38,28,.55)"; g.fillRect(x, 0, 4, m); g.fillStyle = "rgba(235,225,212,.3)"; g.fillRect(x + 4, 0, 2, m); }
    }),
    leaf: paint(256, 256, (g, n) => {
      g.clearRect(0, 0, n, n);
      for (let i = 0; i < 1500; i++) {
        const x = rnd() * n, y = rnd() * n, a = rnd() * 6.3, k = Math.round(rr(178, 255)), r = rr(5, 10); g.fillStyle = `rgb(${k - 8},${k},${k - 26})`;
        wrap(n, n, x, y, (X, Y) => { g.beginPath(); g.ellipse(X, Y, r, r * 0.55, a, 0, 6.3); g.fill(); });
      }
      g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 150; i++) { const x = rnd() * n, y = rnd() * n, r = rr(3, 9); wrap(n, n, x, y, (X, Y) => { g.beginPath(); g.ellipse(X, Y, r, r * 0.6, r, 0, 6.3); g.fill(); }); }
    }),
  };

  const mat = (name, o) => new THREE.MeshStandardMaterial({ name, roughness: 0.95, metalness: 0, vertexColors: true, ...o });
  const M = {
    water: mat("water", { map: T.ripple, roughness: 0.9 }), waterFade: mat("waterFade", { map: T.ripple, roughness: 0.9, transparent: true, depthWrite: false }),
    ground: mat("ground", { map: T.ground }), groundFade: mat("groundFade", { map: T.ground, transparent: true, depthWrite: false }),
    steel: mat("steel", { map: T.rust, side: THREE.DoubleSide }), girder: mat("girder", { map: T.girder }), plain: mat("plain", { map: T.ground }),
    leaf: mat("leaf", { map: T.leaf, alphaTest: 0.5, side: THREE.DoubleSide }), wood: mat("treeWood", {}), stone: mat("stone", { flatShading: true }),
    curtain: new THREE.MeshBasicMaterial({ name: "curtain", color: 0xe9e7e2 }),
  };

  // ---- flat-faced pieces, gathered per material and merged at the end ----
  const buf = {};
  const quad = (m, p, col, to, uv) => {                                // four corners in order, turned to face `to`; col: one color or one per corner
    const b = (buf[m] ||= { p: [], c: [], u: [] }), e = [0, 1, 2].map((k) => p[1][k] - p[0][k]), f = [0, 1, 2].map((k) => p[2][k] - p[0][k]);
    const nn = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], ord = nn[0] * to[0] + nn[1] * to[1] + nn[2] * to[2] < 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];
    const flatTop = Math.abs(nn[1]) > Math.hypot(nn[0], nn[2]);
    for (const i of ord) { b.p.push(...p[i]); b.c.push(...(Array.isArray(col[0]) ? col[i] : col)); b.u.push(...(uv ? uv[i] : flatTop ? [p[i][0] / 5, p[i][2] / 5] : [(p[i][0] + p[i][2]) / 5, p[i][1] / 5])); }
  };
  // a box standing on y0: center, along-size w, height h, across-size d, turned so w runs along (cos a, sin a)
  const box = (m, x, y0, z, w, h, d, a, col, bottom = false, topCol = col) => {
    const c = Math.cos(a), s = Math.sin(a), r = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + i * w / 2 * c - j * d / 2 * s, z + i * w / 2 * s + j * d / 2 * c]);
    for (let i = 0; i < 4; i++) { const p = r[i], q = r[(i + 1) % 4]; quad(m, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y0 + h, q[1]], [p[0], y0 + h, p[1]]], col, [(p[0] + q[0]) / 2 - x, 0, (p[1] + q[1]) / 2 - z]); }
    quad(m, r.map((p) => [p[0], y0 + h, p[1]]), topCol, [0, 1, 0]); if (bottom) quad(m, r.map((p) => [p[0], y0, p[1]]), col, [0, -1, 0]);
  };
  // a beam that follows the bank from s0 to s1, d0 to d1 back from the edge; y: its bottom, a number or a function of s
  const rail = (b, s0, s1, d0, d1, y, h, m, hex, vary = 0.12, gaps = 0) => {
    const n = Math.max(1, Math.round((s1 - s0) / 3)), Y = typeof y === "function" ? y : () => y;
    for (let i = 0; i < n; i++) {
      if (gaps && hash(i, s0 + 5) < gaps) continue;                     // a piece rotted or knocked away
      const a = lerp(s0, s1, i / n), c = lerp(s0, s1, (i + 1) / n), [p, q, r, t] = [b.at(a, d0), b.at(c, d0), b.at(c, d1), b.at(a, d1)], ya = Y(a), yc = Y(c), col = rgb(hex, 1 - vary * hash(i, s0));
      const inl = [t[0] - p[0], 0, t[1] - p[1]], out = inl.map((v) => -v);
      quad(m, [[p[0], ya, p[1]], [q[0], yc, q[1]], [q[0], yc + h, q[1]], [p[0], ya + h, p[1]]], col, out);
      quad(m, [[t[0], ya, t[1]], [r[0], yc, r[1]], [r[0], yc + h, r[1]], [t[0], ya + h, t[1]]], col, inl);
      quad(m, [[p[0], ya + h, p[1]], [q[0], yc + h, q[1]], [r[0], yc + h, r[1]], [t[0], ya + h, t[1]]], col.map((v) => v * 1.06), [0, 1, 0]);
      if (i === 0 || gaps) quad(m, [[p[0], ya, p[1]], [t[0], ya, t[1]], [t[0], ya + h, t[1]], [p[0], ya + h, p[1]]], col, [p[0] - q[0], 0, p[1] - q[1]]);
      if (i === n - 1 || gaps) quad(m, [[q[0], yc, q[1]], [r[0], yc, r[1]], [r[0], yc + h, r[1]], [q[0], yc + h, q[1]]], col, [q[0] - p[0], 0, q[1] - p[1]]);
    }
  };
  // steel sheet pile: real folds, 1.4 to 1.7 m to a pair, each pair its own rust, darker and greener at the waterline; `ragged` moves the tops
  const pile = (b, s0, s1, hex, { ragged = 0, top = b.top, d = 0, depth = 0.42, pitch = 1.7, foot = WATER - 0.4 } = {}) => {
    const n = Math.round((s1 - s0) / pitch), w = (s1 - s0) / n, F = [[0, 0], [0.34, 0], [0.5, 1], [0.84, 1], [1, 0]], slime = rgb(0x3f3a30);
    for (let i = 0; i < n; i++) {
      const base = rgb(hex, 0.82 + 0.34 * hash(i, s0)), lift = ragged * (hash(i, s0 + 9) - 0.6);
      for (let k = 0; k < 4; k++) {
        const a = s0 + (i + F[k][0]) * w, c = s0 + (i + F[k + 1][0]) * w, p = b.at(a, d + F[k][1] * depth), q = b.at(c, d + F[k + 1][1] * depth), ya = top(a) + lift, yc = top(c) + lift, col = base.map((v) => v * [1.16, 0.74, 0.62, 0.92][k]);
        const o = b.at((a + c) / 2, 5), to = [p[0] - o[0], 0, p[1] - o[1]];
        const lo = foot < WATER ? WATER - 0.35 : foot, v0 = foot < WATER ? 0 : 0.3, V = (y) => v0 + (y - lo) / 5;
        quad("steel", [[p[0], lo, p[1]], [q[0], lo, q[1]], [q[0], yc, q[1]], [p[0], ya, p[1]]], [mix(slime, col, 0.72), mix(slime, col, 0.72), col, col], to, [[a / 9, v0], [c / 9, v0], [c / 9, V(yc)], [a / 9, V(ya)]]);
      }
    }
  };
  const drum = (m, x, y0, z, r, h, n, col, topCol, folds = 0) => {      // a round pier; folds: ribbed like sheet pile
    const R = (i) => r - (folds && (i % 4 > 1) ? folds : 0), P = (i, y) => { const a = (i % n) / n * 2 * Math.PI; return [x + R(i % n) * Math.cos(a), y, z + R(i % n) * Math.sin(a)]; };
    for (let i = 0; i < n; i++) { const a = P(i, y0), b = P(i + 1, y0), to = [a[0] + b[0] - 2 * x, 0, a[2] + b[2] - 2 * z]; quad(m, [a, b, P(i + 1, y0 + h), P(i, y0 + h)], col.map((v) => v * (0.85 + 0.25 * hash(i, r))), to); quad(m, [[x, y0 + h, z], P(i, y0 + h), P(i + 1, y0 + h), [x, y0 + h, z]], topCol, [0, 1, 0]); }
  };

  // ---- indexed grids (the water and the ground), split into a solid part and a fading part ----
  const grid = (rows, cols, vert, solid, fade, flip, nm) => {
    const V = []; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) V.push(vert(i, j));   // { p, c, a, u }
    const idx = [[], []];
    for (let i = 0; i < rows - 1; i++) for (let j = 0; j < cols - 1; j++) {
      const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1, q = flip ? [a, b, c, b, d, c] : [a, c, b, b, c, d];
      if (Math.hypot(...[0, 1, 2].map((k) => V[a].p[k] - V[b].p[k])) < 0.004 && Math.hypot(...[0, 1, 2].map((k) => V[c].p[k] - V[d].p[k])) < 0.004) continue;
      idx[Math.min(V[a].a, V[b].a, V[c].a, V[d].a) < 0.999 ? 1 : 0].push(...q);
    }
    const all = new THREE.BufferGeometry(); all.setAttribute("position", new THREE.Float32BufferAttribute(V.flatMap((v) => v.p), 3)); all.setIndex([...idx[0], ...idx[1]]); all.computeVertexNormals();
    const N = all.getAttribute("normal");
    idx.forEach((ix, k) => {
      if (!ix.length) return;
      const map = new Map(), P = [], C = [], U = [], NN = [], I = ix.map((v) => { if (!map.has(v)) { map.set(v, map.size); P.push(...V[v].p); C.push(...V[v].c, ...(k ? [V[v].a] : [])); U.push(...V[v].u); NN.push(N.getX(v), N.getY(v), N.getZ(v)); } return map.get(v); });
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(NN, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, k ? 4 : 3)); g.setIndex(I);
      const o = new THREE.Mesh(g, k ? fade : solid); o.name = nm + (k ? "-fade" : ""); o.renderOrder = k ? 1 : 0; root.add(o);
    });
  };

  // ---- 1. the water ----
  const wooded = { W2: 1, W4: 1, W6: 0.7, W12: 1, W14: 0.8, E3: 1, E5: 1, E6: 1, E7: 1, E9: 1 };
  {
    const key = [[0, 0], ...PAIRS.map(([a, b, c, d]) => [W.near(a, b), E.near(c, d)]), [W.len, E.len]], line = [];
    for (let k = 1; k < key.length; k++) { const n = Math.max(2, Math.round(Math.max(key[k][0] - key[k - 1][0], key[k][1] - key[k - 1][1]) / 4.6)); for (let i = k === 1 ? 0 : 1; i <= n; i++) line.push([lerp(key[k - 1][0], key[k][0], i / n), lerp(key[k - 1][1], key[k][1], i / n)]); }
    const ACROSS = [0, 0.04, 0.1, 0.19, 0.34, 0.66, 0.81, 0.9, 0.96, 1], deep = rgb(0x6d9294), dark = rgb(0x4e6c6c), leafy = rgb(0x4f705e), blue = rgb(0xa0bcf8);
    const kind = (b, s) => { const [a, c, t] = [b.st[Math.floor(clamp(s / b.len) * (b.st.length - 1))], null, 0]; return a.id; };
    grid(line.length, ACROSS.length, (i, j) => {
      const [sw, se] = line[i], tuck = (b, v) => b.at(v, 1 - smooth(228, 246, b.on(v)[1])), a = tuck(W, sw), b = tuck(E, se), t = ACROSS[j], x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t), wide = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const dw = t * wide, de = (1 - t) * wide, tw = wooded[kind(W, sw)], te = wooded[kind(E, se)];
      let c = deep.map((v) => v * (0.965 + 0.07 * noise(x / 23 + z / 31, 3)));
      c = mix(c, tw ? leafy : dark, (tw ? 0.85 : 0.75) * (1 - smooth(0.5, tw ? 9 : 6, dw))); c = mix(c, te ? leafy : dark, (te ? 0.85 : 0.75) * (1 - smooth(0.5, te ? 9 : 6, de)));
      const up = smooth(230, 254, z); c = mix(c, blue, smooth(222, 250, z));
      return { p: [x, lerp(WATER, 0.05, up), z], c, a: 1 - smooth(233, SOUTH - 0.6, z), u: [(x * 0.8 + z * 0.6) / 30, (z * 0.8 - x * 0.6) / 22] };
    }, M.water, M.waterFade, false, "water");
  }

  // ---- 2. the ground behind both edges, its last meters fading into the map ----
  for (const b of [W, E]) {
    const pale = rgb(G.map), woodsy = rgb(0x4c5636);
    grid(b.st.length, 10, (i, j) => {
      const q = b.st[i], r = j < 2 ? null : q.pr[j - 2], keep = /^W(9|10|11)$|bridge/.test(q.id);
      const outer = j >= 8 && !keep ? 1 + (noise(q.s / 5.5, b.side + 4) - 0.5) * (j === 8 ? 0.28 : 0.42) : 1, d = r ? (j >= 8 ? q.pr[5].d + (r.d - q.pr[5].d) * outer : r.d) : 0.56;
      const rough = r && j > 2 && j < 7 && !keep && q.pr[j - 2].c !== "yard" ? (noise(q.s / 3.1, j * 7 + b.side) - 0.5) * 0.35 : 0, wob = wooded[q.id] && j < 5 && r ? (noise(q.s / 6, 21) - 0.5) * 0.7 * clamp(-q.top / 0.4) : 0;
      const x = q.p[0] + q.n[0] * (d + wob), z = q.p[1] + q.n[1] * (d + wob), h = j === 0 ? -0.6 : j === 1 ? q.top - 0.03 : r.h + rough;
      const up = smooth(230, 254, q.p[1]), y = j === 0 ? WATER + h : lerp(WATER + h, 0.12, up);
      let c = r ? mix(rgb(G[r.c]), rgb(G[r.c2]), r.t) : rgb(j ? 0x5a4a3e : 0x3a3730);
      if (r && j < 8) { const n = noise(q.s / 4.3, j + 30 + b.side) * 0.6 + noise(q.s / 1.9, j + 60) * 0.4; c = c.map((v) => v * (0.86 + 0.26 * n)); if (r.c === "scrub" || r.c === "dirt" || r.c === "yard") c = mix(c, rgb(r.c === "scrub" ? G.dirt : G.scrub), 0.55 * smooth(0.55, 0.85, noise(q.s / 6.5, j * 3 + b.side))); if (wooded[q.id] && r.c !== "scrub") c = mix(c, woodsy, 0.25); }
      if (j === 8) c = mix(c, pale, 0.6); c = mix(c, pale, up * (j < 2 ? 1 : 0.6));
      const south = 1 - smooth(238, SOUTH - 0.4, q.p[1]), north = q.id === "bridge" || keep ? 1 : smooth(0, 5, q.s - b.range.bridge[1] + 1.5);
      const a = (keep ? 1 : j === 9 ? 0 : j === 8 ? 0.55 : 1) * south * (j > 3 ? north : 1);
      return { p: [x, y, z], c, a, u: [x / 9, z / 9 + (j < 3 ? y / 9 : 0)] };
    }, M.ground, M.groundFade, b.side > 0, b.side > 0 ? "west-bank" : "east-bank");
  }

  /*
   * A hidden curtain under the ground strip's back edge, facing inland, in the basemap's own pale color and unlit. The map doesn't hide what is
   * below y = 0, so from inland at a low angle the water would show through the land beyond the strip; it shows this instead.
   */
  for (const b of [W, E]) {
    const p = []; for (let i = 0; i < b.st.length - 1; i++) {
      const [q, r] = [b.st[i], b.st[i + 1]]; if ([q, r].some((v) => /^W(9|10|11)$|bridge/.test(v.id) || v.p[1] > 236)) continue;
      const [A, B] = [q, r].map((v) => [v.p[0] + v.n[0] * v.pr[5].d, v.p[1] + v.n[1] * v.pr[5].d, WATER + v.pr[5].h - 0.12]), v = [[A[0], WATER - 0.4, A[1]], [B[0], WATER - 0.4, B[1]], [B[0], B[2], B[1]], [A[0], A[2], A[1]]];
      for (const k of b.side > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) p.push(...v[k]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
    const o = new THREE.Mesh(g, M.curtain); o.name = "curtain"; root.add(o);
  }

  // ---- 3. walls ----
  const R = (id) => (W.range[id] ? [W, ...W.range[id]] : [E, ...E.range[id]]), RUST = 0x9c6852, OLD = 0x74584a, NEW = 0x7d5444, TAN = 0xc3a67c, TIMBER = 0x5d5046, PALE = 0xd2cdc1;
  const STOP = 243;                                                    // walls end where the water has risen to the map's level
  const wall = (id, hex, o = {}) => { const [b, s0, s1] = R(id); pile(b, s0 + 0.2, Math.min(s1 - 0.2, o.until ? b.near(...o.until) : s1), hex, o); return [b, s0, s1]; };
  {
    const under = (b, k) => (s) => b.top(s) - k;
    // E4, the former scrap yard: rust-red piles, a tan cap beam and two rub rails
    { const [b, s0, s1] = wall("E4", RUST, { pitch: 1.4 }); rail(b, s0, s1, -0.16, 0.66, under(b, 0.08), 0.36, "plain", TAN); rail(b, s0, s1, -0.14, 0.02, under(b, 1.15), 0.24, "plain", 0x9b7a58, 0.25, 0.04); rail(b, s0, s1, -0.14, 0.02, under(b, 2.25), 0.24, "plain", 0x7a5a44, 0.25, 0.08); }
    // E1: tall old piles with two weathered timber rub rails, a leaning iron fence on top
    { const [b, s0, s1] = wall("E1", OLD, { ragged: 0.22 }); rail(b, s0 + 1, s1 - 3, -0.3, 0.02, under(b, 1.25), 0.3, "plain", TIMBER, 0.35, 0.05); rail(b, s0 + 1, s1 - 3, -0.3, 0.02, under(b, 2.75), 0.32, "plain", 0x51463d, 0.35, 0.05); }
    // E2: the low piles round the swing span's pier, with a timber waler
    { const [b, s0, s1] = wall("E2", OLD, { ragged: 0.2 }); rail(b, s0 + 1, s1 - 1, -0.2, 0.02, under(b, 0.6), 0.22, "plain", 0x6a4a3a, 0.3, 0.1); }
    { const [b, s0, s1] = wall("W1", OLD, { ragged: 0.18 }); rail(b, s0 + 1, s1 - 3, -0.28, 0.02, under(b, 1.3), 0.3, "plain", TIMBER, 0.35, 0.12); }
    { const [b, s0, s1] = wall("W3", OLD, { ragged: 0.2 }); rail(b, s0 + 1, s1 - 1, -0.2, 0.02, under(b, 0.8), 0.24, "plain", TIMBER, 0.35, 0.18); }
    wall("W4", OLD, { ragged: 0.25 });
    wall("W5", 0x774634, { ragged: 0.06 });
    // W7, along the stadium: piles with a light cap, then a second rusty line 3.5 m behind the scrub
    { const [b, s0, s1] = wall("W7", 0x84503a); rail(b, s0, s1, -0.12, 0.66, under(b, 0.06), 0.24, "plain", 0xcdbb9c); pile(b, s0 + 3, s1 - 2, 0xa0603c, { d: 3.62, depth: 0.22, foot: WATER + 3.1, top: () => WATER + 4.02, ragged: 0.12 }); }
    // W9 and W11, new piles by 1229 W Concord: W9 with a pale concrete cap, W11 under the overlook's own concrete beam
    { const [b, s0, s1] = wall("W9", NEW); rail(b, s0, s1, -0.12, 0.66, under(b, 0.05), 0.28, "plain", PALE, 0.05); }
    { const [b, s0, s1] = wall("W11", NEW); const p = b.at((s0 + s1) / 2, -0.06); drum("plain", p[0], WATER + 0.95, p[1], 0.16, 0.08, 8, rgb(0x2b2b2b), rgb(0x2b2b2b)); }
    // W13, behind Home Depot: low piles, a shelf, then a concrete wall (in the ground grid) with a pale coping
    { const [b, s0, s1] = wall("W13", OLD, { ragged: 0.12 }); rail(b, s0, s1, -0.08, 0.64, under(b, 0.05), 0.16, "plain", 0x9c9488); rail(b, s0 + 2.5, s1 - 2.5, 2.06, 2.5, WATER + 4.42, 0.16, "plain", PALE, 0.08); }
    { const [b, s0, s1] = wall("W14", OLD, { ragged: 0.25, until: [223, STOP] }); rail(b, s0, Math.min(s1, b.near(223, STOP)), -0.2, 0.02, under(b, 0.75), 0.26, "plain", TIMBER, 0.35, 0.25); }
    wall("E5", OLD, { ragged: 0.25 }); wall("E6", OLD, { ragged: 0.3 });
    { const [b, s0, s1] = wall("E8", OLD, { ragged: 0.08 }); rail(b, s0, s1, -0.14, 0.66, under(b, 0.06), 0.26, "plain", 0xa79d8c, 0.2, 0.06); }
    { const [b, s0, s1] = wall("E9", OLD, { ragged: 0.3, until: [288, STOP] }); rail(b, s0, b.near(287, 236), -0.24, 0.02, under(b, 0.8), 0.26, "plain", TIMBER, 0.35, 0.3); }
  }

  // ---- 4. the swing span, turned aside on its low pier ----
  {
    const [a, b] = SPAN, L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = [-u[1], u[0]], ang = Math.atan2(u[1], u[0]);   // v: toward the river
    const at = (s, k) => [a[0] + u[0] * s + v[0] * k, a[1] + u[1] * s + v[1] * k], bot = WATER + 2.15, top = bot + 2.2, rust = rgb(0x7a4630), tie = [0x7a6657, 0x8a7666, 0x6a5749, 0x988677];
    for (const k of [-1.55, 1.55]) {                                   // two riveted plate girders with wide flanges
      for (const f of [-0.09, 0.09]) for (let i = 0; i < 4; i++) { const p = at(L * i / 4, k + f), q = at(L * (i + 1) / 4, k + f); quad("girder", [[p[0], bot, p[1]], [q[0], bot, q[1]], [q[0], top, q[1]], [p[0], top, p[1]]], [1, 1, 1], [v[0] * f, 0, v[1] * f], [[i / 2, 0], [(i + 1) / 2, 0], [(i + 1) / 2, 1], [i / 2, 1]]); }
      const c = at(L / 2, k); box("plain", c[0], bot - 0.05, c[1], L, 0.1, 0.62, ang, rust, true); box("plain", c[0], top - 0.05, c[1], L, 0.1, 0.62, ang, rust, true);
      for (let s = 0.2; s < L; s += 2.65) { const e = at(s, k + Math.sign(k) * 0.2); box("plain", e[0], bot + 0.05, e[1], 0.1, 2.1, 0.22, ang, rgb(0x8d6a56)); }
    }
    for (let s = 0.4; s < L; s += 6.6) { const c = at(s, 0); box("plain", c[0], bot + 0.25, c[1], 0.2, 1.7, 2.92, ang, rgb(0x5b382b), true); }          // cross frames
    for (let i = 0, s = 0.3; s < L; i++, s += 0.62) { if (hash(i, 77) < 0.04) continue; const c = at(s, (hash(i, 5) - 0.5) * 0.14); box("plain", c[0], top + 0.05, c[1], 0.27, 0.2, 4.1, ang, rgb(tie[i % 4], 0.85 + 0.3 * hash(i, 6))); }
    for (const k of [-0.72, 0.72, -1.75, 1.75]) { const c = at(L / 2, k); box("plain", c[0], top + 0.25, c[1], L - 0.6, Math.abs(k) < 1 ? 0.15 : 0.12, Math.abs(k) < 1 ? 0.09 : 0.2, ang, rgb(Math.abs(k) < 1 ? 0x7d4a33 : 0x6b5a4c)); }
    // the pivot's concrete drum, its rusty rack, and the rest blocks at both ends
    const c = at(L * 0.6, 0); drum("plain", c[0], WATER + 1.1, c[1], 2.7, 1.0, 20, rgb(0xa8a193), rgb(0xb5ae9f));
    for (let i = 0; i < 12; i++) { const t = (i / 12) * 2.5 + ang + 0.32, x = c[0] + 5.2 * Math.cos(t), z = c[1] + 5.2 * Math.sin(t); box("plain", x, WATER + 1.2, z, 1.16, 0.42, 0.34, t + Math.PI / 2, rgb(0x74432f, 0.9 + 0.2 * hash(i, 8))); }
    for (const s of [1.2, L - 1.2]) { const e = at(s, 0); box("plain", e[0], WATER + 1.0, e[1], 1.3, 1.1, 4.2, ang, rgb(0x9f988b)); }
    const j = [-271.9, -280.3]; box("plain", j[0], WATER - 0.4, j[1], 7.6, 2.15, 4.4, 0.42, rgb(0xa39c8e), false, rgb(0xbab3a5));                              // the concrete nose at the river's edge
    // the bridge tender's white shack, on the yard behind
    const h = at(23.5, -5.2), wht = rgb(0xdcd8cc), drk = rgb(0x3b3f40); box("plain", h[0], 0, h[1], 3.4, 2.5, 2.4, ang, wht); box("plain", h[0], 2.5, h[1], 3.9, 0.16, 2.9, ang, rgb(0x5e5a54), true);
    for (const [s, k, w, d] of [[-0.85, 1.21, 0.95, 0.07], [0.85, 1.21, 0.95, 0.07], [1.71, 0, 0.07, 1.1], [-1.71, 0, 0.07, 1.1]]) box("plain", h[0] + u[0] * s + v[0] * k, 1.15, h[1] + u[1] * s + v[1] * k, w, 0.95, d, ang, drk, true);
  }

  // ---- 5. the trestle stub and its two dolphins ----
  {
    const a = [-326.5, -250.7], b = [-301.9, -265.4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = [-u[1], u[0]], ang = Math.atan2(u[1], u[0]);
    const at = (s, k) => [a[0] + u[0] * s + v[0] * k, a[1] + u[1] * s + v[1] * k], deck = WATER + 4.3, rust = rgb(0x6d4333), conc = rgb(0x9a9385), foot = WATER - 0.4;
    for (const k of [-1.9, -0.7, 0.7, 1.9]) { const c = at(L / 2, k); box("plain", c[0], deck - 0.95, c[1], L, 0.95, 0.28, ang, rust, true); }
    for (let i = 0, s = 0.3; s < L; i++, s += 0.6) { const c = at(s, 0.35 * (hash(i, 3) - 0.3)); box("plain", c[0], deck, c[1], 0.3, 0.2, 5, ang, rgb([0x6f6256, 0x5f5348, 0x7d7064][i % 3], 0.85 + 0.25 * hash(i, 4))); }
    for (const k of [-1.85, 1.85]) { const c = at(L / 2, k); box("plain", c[0], deck + 0.2, c[1], L - 0.4, 0.08, 1.15, ang, rgb(0x857868)); }   // plank walks beside the track
    for (const k of [-0.72, 0.72]) { const c = at(L / 2, k); box("plain", c[0], deck + 0.2, c[1], L - 0.4, 0.15, 0.09, ang, rgb(0x7d4a33)); }
    { const c = at(0.8, 0); box("plain", c[0], -0.9, c[1], 1.5, deck - 0.95 + 0.9, 5.2, ang, conc); }                                              // the abutment on the bank
    const tip = at(L - 2.9, 0); drum("plain", tip[0], foot, tip[1], 2.75, 3.75, 16, conc, rgb(0xaaa292));                                          // the masonry rest pier
    for (const s of [10.5, 17]) { for (const k of [-2, -0.7, 0.7, 2]) { const c = at(s, k); drum("plain", c[0], foot, c[1], 0.2, deck - 1.25 - foot, 7, rgb(0x51453b), rgb(0x51453b)); } const c = at(s, 0); box("plain", c[0], deck - 1.25, c[1], 0.36, 0.3, 4.8, ang, rgb(0x51453b), true); }
    for (const [x, z] of [[-307.4, -268.2], [-297.2, -260.9]]) { drum("steel", x, foot, z, 1.65, 3.35, 32, rgb(0x7d4b38), rgb(0xa9a294), 0.12); drum("plain", x, foot + 3.35, z, 1.34, 0.12, 20, rgb(0xa9a294), rgb(0xb7b0a1)); }
    // the curved timber-faced fender wall that joins them round the tip
    const F = [[-306, -269.6], [-303.4, -269.4], [-300.8, -268.4], [-299.1, -266.9], [-297.7, -264.7], [-296.7, -262.6]];
    for (let i = 1; i < F.length; i++) { const [p, q] = [F[i - 1], F[i]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.atan2(q[1] - p[1], q[0] - p[0]), n = Math.round(l / 0.42); for (let k = 0; k < n; k++) box("steel", lerp(p[0], q[0], (k + 0.5) / n), foot, lerp(p[1], q[1], (k + 0.5) / n), l / n * 0.98, 3.4 + 0.3 * hash(k, i), 0.3, t, rgb(0x6f4a39, 0.75 + 0.4 * hash(k, i + 20))); }
  }

  // ---- 6. small repeated things ----
  const inst = (nm, geo, m, list) => {                                 // list: [x, y, z, turn, sx, sy, sz, color, lean x, lean z]
    if (!list.length) return; const o = new THREE.InstancedMesh(geo, m, list.length), t = new THREE.Object3D(), c = new THREE.Color(); o.name = nm;
    list.forEach(([x, y, z, r, sx, sy, sz, col, lx = 0, lz = 0], i) => { t.position.set(x, y, z); t.rotation.set(lz, r, -lx, "ZXY"); t.scale.set(sx, sy, sz); t.updateMatrix(); o.setMatrixAt(i, t.matrix); if (col !== undefined) o.setColorAt(i, c.set(col)); });
    o.instanceMatrix.needsUpdate = true; o.computeBoundingBox(); o.computeBoundingSphere(); root.add(o);
  };
  const tinted = (g, f) => { g = g.index ? g.toNonIndexed() : g; const p = g.getAttribute("position"), c = []; for (let i = 0; i < p.count; i++) c.push(...f(p.getX(i), p.getY(i), p.getZ(i))); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); return g; };
  const join = (gs) => { const o = new THREE.BufferGeometry(); for (const [k, n] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) o.setAttribute(k, new THREE.Float32BufferAttribute(gs.flatMap((g) => [...g.getAttribute(k).array]), n)); return o; };
  const unit = tinted(new THREE.CylinderGeometry(0.62, 0.62, 1, 4, 1, true).translate(0, 0.5, 0), () => [1, 1, 1]);
  { // fences: E1's leaning iron pickets, W5's bare posts, W13's black fence
    const iron = 0x2c2d2e, post = [], put = (b, s, d, w, h, lean = 0) => { const p = b.at(s, d), q = b.at(s, d + 1), y = b.ground(s, d) - 0.12; post.push([p[0], y, p[1], 0, w, h, w, iron, (q[0] - p[0]) * lean, (q[1] - p[1]) * lean]); };
    const run = (id, d, h, gap, lean) => { const [b, s0, s1] = R(id); for (let s = s0 + 3, i = 0; s < s1 - 3; s += gap, i++) put(b, s, d, i % 6 ? 0.045 : 0.1, i % 6 ? h : h + 0.15, lean ? lean * noise(s / 12, 9) : 0); if (!lean) for (const k of [0.25, h - 0.15]) rail(b, s0 + 3, s1 - 3, d - 0.03, d + 0.03, (s) => b.ground(s, d) + k, 0.05, "plain", iron, 0); };
    run("W13", 2.9, 1.2, 0.5, 0); run("E1", 0.75, 1.9, 0.5, -0.32);
    { const [b, s0, s1] = R("E1"); for (const k of [0.4, 1.45]) rail(b, s0 + 3, s1 - 3, 0.72, 0.78, (s) => b.ground(s, 0.75) + k, 0.05, "plain", iron, 0); }
    { const [b, s0, s1] = R("W5"); for (let s = s0 + 2; s < s1 - 1; s += 2.9) put(b, s, 1.1, 0.11, rr(1.7, 2.2), rr(-0.05, 0.05)); }
    inst("fence", unit, M.wood, post);
  }
  const rock = new THREE.IcosahedronGeometry(1, 0); { const p = rock.getAttribute("position"); for (let i = 0; i < p.count; i++) { const k = 0.8 + 0.4 * hash(Math.round(p.getX(i) * 9), Math.round(p.getZ(i) * 9)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * 0.7 * k, p.getZ(i) * k); } rock.computeVertexNormals(); }
  tinted(rock, () => [1, 1, 1]);
  { // pale stones along 1229's slope, a few at the grass slope, broken concrete at the ruined dock
    const L = [], strew = (id, n, d0, d1, r0, r1, cols) => { const [b, s0, s1] = R(id); for (let i = 0; i < n; i++) { const s = s0 + (s1 - s0) * (i + rnd()) / n, d = rr(d0, d1), p = b.at(s, d), r = rr(r0, r1); L.push([p[0], Math.max(b.ground(s, Math.max(0.56, d)), WATER - 0.1) + r * 0.15, p[1], rnd() * 6, r * rr(0.8, 1.4), r, r, cols[i % cols.length]]); } };
    strew("W10", 60, 0.1, 1.9, 0.25, 0.5, [0xd8d4c9, 0xc9c5ba, 0xe0ddd4]); strew("W8", 26, 0.2, 1.1, 0.2, 0.45, [0xc2bdb1, 0xaaa598]); strew("W12", 36, 0.1, 2.4, 0.3, 0.75, [0xb5afa3, 0x9c968a, 0xc4beb2]); strew("W6", 28, 0.1, 1.6, 0.25, 0.6, [0x9c968a, 0x847d70]); strew("E7", 14, 0.1, 1.1, 0.25, 0.5, [0x8f897c, 0x7b7568]); strew("E3", 16, 0.1, 1.1, 0.25, 0.5, [0x8f897c, 0x7b7568]);
    inst("stones", rock, M.stone, L);
    const [b, s0, s1] = R("W12"); for (let i = 0; i < 13; i++) { const s = s0 + 2 + (s1 - s0 - 4) * i / 12, p = b.at(s, rr(0.4, 1.7)); box("plain", p[0], WATER - 0.3 + rr(0, 0.7), p[1], rr(1.2, 2.7), rr(0.8, 1.5), rr(0.8, 1.4), rnd() * 3, rgb(0xaaa497, rr(0.8, 1.1)), true); }
    const [c, t0, t1] = R("W13"); for (let s = t0 + 5; s < t1 - 4; s += 7.4) { const p = c.at(s, 4.3); drum("plain", p[0], WATER + 4.4, p[1], 0.62, 0.62, 12, rgb(0xbdb7ab), rgb(0x5d5240)); }
  }

  // ---- 7. trees and scrub ----
  const blob = (r, x, y, z, k, detail = 1) => {                        // a lumpy ball of leaves, lit from above, with a leafy see-through edge
    const g = detail ? new THREE.IcosahedronGeometry(1, 1) : new THREE.OctahedronGeometry(1, 1), p = g.getAttribute("position"), uv = [];
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], q = 0.84 + 0.3 * hash(Math.round(v[0] * 50) + Math.round(v[2] * 50) * 7, Math.round(v[1] * 50) + k); p.setXYZ(i, x + v[0] * r * q, y + v[1] * r * q * 0.86, z + v[2] * r * q); }
    for (let i = 0; i < p.count; i += 3) {                             // the leaf picture lies flat on each face, along its main direction, so it never stretches
      const P = [0, 1, 2].map((j) => [p.getX(i + j), p.getY(i + j), p.getZ(i + j)]), m = [0, 1, 2].map((a) => Math.abs((P[0][a] + P[1][a] + P[2][a]) / 3 - [x, y, z][a])), a = m.indexOf(Math.max(...m)), [b, c] = [[2, 1], [0, 2], [0, 1]][a];
      for (const q of P) uv.push(q[b] * 0.34 + a * 0.3, q[c] * 0.34);
    }
    const N = []; for (let i = 0; i < p.count; i++) { const n = new THREE.Vector3(p.getX(i) - x, p.getY(i) - y + 0.25 * r, p.getZ(i) - z).normalize(); N.push(n.x, n.y, n.z); }
    g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return g;
  };
  const shade = (lo, hi) => (x, y, z) => { const t = clamp((y - lo) / (hi - lo)); const k = 0.5 + 0.55 * t; return [k, k, k]; };
  const crown = (list, lo, hi) => join(list.map(([r, x, y, z], i) => tinted(blob(r, x, y, z, i * 3 + 1, i ? 0 : 1), shade(lo, hi))));
  const trunk = (th) => tinted(new THREE.CylinderGeometry(0.11, 0.2, th, 5, 1, true).translate(0, th / 2 - 0.3, 0), () => [0.16, 0.12, 0.085]);
  // crowns, leaning a little to -x, which is turned toward the water; about 8 m tall at scale 1
  const BIG = [[2.6, -0.5, 5.4, 0.1], [2.0, 1.2, 4.3, -1.4], [1.9, -1.7, 3.9, 1.4], [1.7, 0.5, 4.6, 2.0]], MID = [[2.1, -0.4, 3.0, 0], [1.6, 0.6, 1.9, 1.1]], TALL = [[2.5, 0, 6.1, 0], [1.9, 0.6, 4.2, -1.1], [1.8, -0.9, 4.0, 0.9]];
  const LEAF = [0x86b45a, 0x74a453, 0x97bd62, 0x6a984d, 0xa3bf6a, 0x7fa964], tr = { big: [], mid: [], tall: [], bush: [] };
  const clearOf = (x, z) => { for (const [a, b, m] of [[SPAN[0], SPAN[1], 4.6], [[-330, -248.6], [-301, -266], 4.9], [[-283, -304], [-279, -300], 4.5]]) { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); if (Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < m) return false; } return z < 238; };
  const plant = (kind, id, gap, d0, d1, k0, k1, from = 0, to = 1) => {
    const [b, a0, a1] = R(id), s0 = lerp(a0, a1, from), s1 = lerp(a0, a1, to), n = Math.round((s1 - s0) / gap);
    for (let i = 0; i < n; i++) {
      const s = s0 + (s1 - s0) * (i + 0.15 + 0.7 * rnd()) / n, d = rr(d0, d1), p = b.at(s, d), q = b.at(s, d + 1), k = rr(k0, k1), col = LEAF[Math.floor(rnd() * 6)];
      if (!clearOf(...p)) continue;
      const face = Math.atan2(-(q[1] - p[1]), q[0] - p[0]) + rr(-0.6, 0.6), up = smooth(228, 245, p[1]), y = Math.max(WATER + 0.05, lerp(b.ground(s, d), 0.05, up)) - 0.12, l = kind === "bush" ? 0 : -rr(0.02, 0.2) * (d < 4 ? 1 : 0.4);
      const wide = kind === "bush" ? 1.2 : 1.32;
      tr[kind].push([p[0], y, p[1], face, wide * k * rr(0.9, 1.15), k * rr(0.88, 1.12), wide * k * rr(0.9, 1.15), col, (q[0] - p[0]) * l, (q[1] - p[1]) * l]);
    }
  };
  // the continuous wooded banks: a front row over the water, taller trees behind, scrub at the toe
  for (const [id, gap, k] of [["E3", 5.7, 1.12], ["E5", 5.5, 0.95], ["E6", 6, 1.08], ["E7", 5.6, 1.12], ["E9", 6.4, 1.08], ["W14", 7.6, 0.8], ["W12", 6.6, 0.85], ["W4", 5.6, 1.05], ["W2", 3.3, 1.12]]) {
    plant("big", id, gap * 1.4, 1.2, 3.8, k * 0.82, k * 1.12); plant("mid", id, gap * 1.5, 0.7, 2.2, k * 0.75, k * 1.15); plant("tall", id, gap * 2.5, 4.2, 6.2, k * 0.85, k * 1.1); plant("bush", id, gap * 0.8, 2.5, 6.6, 0.8, 1.6); plant("bush", id, 2.3, 0.3, 1.9, 1.3, 2.3);
  }
  plant("big", "W6", 15, 2, 5, 0.6, 0.85); plant("mid", "W6", 8, 1, 4.5, 0.6, 0.95); plant("bush", "W6", 2.4, 0.6, 6, 0.6, 1.4);
  plant("bush", "W7", 3.1, 0.9, 3, 0.45, 1.05); plant("mid", "W7", 27, 1.4, 2.4, 0.5, 0.72);
  plant("mid", "E1", 11, 1.8, 4, 0.55, 0.9); plant("bush", "E1", 4.2, 1.2, 4, 0.5, 1.1); plant("big", "W1", 7, 1.6, 4, 0.6, 0.9, 0.72, 1); plant("mid", "W1", 21, 1.6, 3.5, 0.5, 0.85); plant("bush", "W1", 3.6, 0.7, 4, 0.5, 1.1);
  plant("bush", "E2", 3.2, 1, 3, 0.4, 0.9); plant("bush", "W3", 4.4, 3.5, 7, 0.7, 1.4); plant("mid", "W3", 17, 4, 7, 0.6, 0.9); plant("bush", "W5", 5, 0.7, 3, 0.4, 0.9);
  plant("bush", "W8", 2.2, 0.8, 4, 0.5, 1.1, 0, 0.4); plant("bush", "W8", 9, 1, 5, 0.35, 0.6, 0.4, 1); plant("bush", "W10", 0.75, 1.8, 3.7, 0.4, 0.75); plant("bush", "W9", 1.4, 1.2, 3.7, 0.35, 0.6);
  plant("bush", "E8", 9, 1.2, 5, 0.4, 0.8); plant("bush", "E4", 26, 1, 4, 0.3, 0.55);
  { const [b, s0, s1] = R("W13"); for (let s = s0 + 5; s < s1 - 4; s += 7.4) { const p = b.at(s, 4.3); tr.bush.push([p[0], WATER + 4.95, p[1], rnd() * 6, 0.5, 0.75, 0.5, LEAF[Math.floor(rnd() * 6)]]); } plant("bush", "W13", 5, 0.7, 1.7, 0.35, 0.7); }
  for (const [nm, list, h, lo, hi] of [["big", BIG, 4.6, 2.2, 7.4], ["mid", MID, 2.6, 0.6, 4.8], ["tall", TALL, 5.6, 2.2, 8.6]]) { inst(`trees-${nm}`, crown(list, lo, hi), M.leaf, tr[nm]); inst(`trees-${nm}-trunks`, trunk(h), M.wood, tr[nm].map((v) => { const q = [...v]; q[7] = undefined; return q; })); }
  { const g = tinted(blob(1.08, 0, 0.35, 0, 5, 0), shade(-0.5, 1.1)), p = g.getAttribute("position"), keep = []; for (let i = 0; i < p.count; i += 3) if (p.getY(i) + p.getY(i + 1) + p.getY(i + 2) > 0.45) keep.push(i, i + 1, i + 2);
    const o = new THREE.BufferGeometry(); for (const [k, n] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) { const s = g.getAttribute(k).array; o.setAttribute(k, new THREE.Float32BufferAttribute(keep.flatMap((i) => [...s.slice(i * n, i * n + n)]), n)); } inst("scrub", o, M.leaf, tr.bush); }

  for (const [m, b] of Object.entries(buf)) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); g.computeVertexNormals(); const o = new THREE.Mesh(g, M[m]); o.name = m; root.add(o); }
  return root;
}
