/*
 * Millennium Park (2004), Chicago: the park on the deck over the Grant Park North and Millennium garages and the
 * Metra Electric / South Shore tracks, between Michigan Ave (its east curb), Randolph St (south curb), Columbus Dr
 * (west curb) and Monroe St (north curb). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in
 * the film. Drawn: the Jay Pritzker Pavilion (Frank Gehry; the bandshell's stainless-steel ribbons, its stage house,
 * the trellis of steel pipes over the Great Lawn and the fixed seating), the BP Bridge (Gehry) over Columbus Dr to its
 * east landing (Maggie Daley Park, another model, starts there), the Harris Theater's glass entry on Randolph (the
 * rest is below grade), the four Exelon pavilions, Wrigley Square and its peristyle (the Millennium Monument), the
 * Boeing galleries' trees, the Chase Promenade, McCormick Tribune Plaza and its ice rink (with the Park Grill's glass
 * front), the Lurie Garden with its planting, boardwalk and hedges, the Nichols Bridgeway (Renzo Piano) over Monroe St to the Art
 * Institute's Modern Wing (stopped at its wall; the Art Institute is the michigan-avenue model), the McDonald's Cycle
 * Center, the trees, lawns and paving, all on the park's grade as the LiDAR has it. There is no surface parking.
 *
 * Two copyrighted artworks are drawn, at Steven's request, only as simplified massings, each a separate part behind
 * a builder option: Cloud Gate (Anish Kapoor, 2006), option `cloudGate` (default true), a smooth matte silver form at
 * its real size (about 20 x 13 x 10 m) with its omphalos arch, no reflections or textures; and the Crown Fountain
 * (Jaume Plensa, 2004), option `crownFountain` (default true), two plain pale glass-block towers 15.2 m tall, with
 * no faces or images, and the shallow black granite reflecting pool between them.
 *
 * Coordinates: local metres, x east, y up, z south, about MILLENNIUM_PARK_CENTRE; correct for any origin. y = 0 is
 * 181.5 m NAVD88, Michigan Ave's sidewalk by the park (2022 Cook County LiDAR bare earth, 181.3-182.6). The park is
 * not flat: the ground model is the LiDAR bare earth (a 4 m grid; 0.5 m round the Lurie Garden), cut along the real
 * outlines of every lawn, bed, plaza and path by refs/garden.py, so no edge is stepped (y -3.6 to +14.3: Wrigley Square and the rink
 * at Michigan's grade, the Chase Promenade and Cloud Gate's plaza about 5.5-6 m up, the pavilion's plaza and Randolph
 * St's upper level 9-14 m up), with a skirt down to y = -1 at the site's edge.
 *
 * MEASURED
 *   - Outlines, OSM: the park 23888253; Great Lawn 115914077; Wrigley Square lawn 173332716; Lurie Garden 126945427
 *     and the gardens 126945430/33/38; the rink 764578897; the Millennium Fountain 575059867; the pavilion 126978545;
 *     the Exelon pavilions 234847963 (NW), 234847961 (NE), 126977943 (SW), 126977944 (SE); the Harris Theater
 *     234847962; the peristyle 231253695; the Crown Fountain towers 126945440, 126945441; the Cycle Center 234847842;
 *     the Park Grill 210671718; Cloud Gate 137060274 (its centre and long axis); the BP Bridge centreline 25026666;
 *     the Nichols Bridgeway 90707301; the Boardwalk 235492396; 631 mapped trees (natural=tree).
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM and DTM on a 4 m grid, model-library/millennium-park/refs/lidar-grid.csv;
 *     summary in measured.txt): the ground everywhere; the bandshell's crest y 30.9 (the highest return on the grid;
 *     the stage house about y 22.5, the 90th percentile); Exelon roofs NW y 18.8, NE 20.9, SW 8.8, SE 8.4; the
 *     Harris entry y 22.1 (the run of x 44-72 m where the surface stands 3 m or more over Randolph's sidewalk); the
 *     Cycle Center y 17.8; the peristyle's top y 12.4; the Crown towers 13.1-15.0 m over the pool (OSM: 15.24 m,
 *     used); Cloud Gate's top y 15.3 on a plaza at y 5.9 (so 9.5-10 m tall); the BP Bridge's deck (the surface less
 *     1.0 m of cladding, smoothed), y 6.1 at the lawn, 9.9 over Columbus, 5.4 at the east landing; the Nichols
 *     Bridgeway y 13.1-13.5 over Monroe St; the trellis 11 m over the lawn (99th percentile); each tree's height
 *     (the highest surface within 4 m less the ground; 622 of 631, median 12.7 m, the others 10 m assumed).
 * ASSUMED (photos in model-library/millennium-park/refs/ and published descriptions; see SOURCES.md)
 *   - Sidewalks 4 m from the park's outline to each curb. The pavilion: a stage house 30 x 12 m behind a proscenium
 *     opening 26 m wide, the stage at y 7.2; 18 ribbons in three layers, their shapes drawn from a seed, not surveyed.
 *     The trellis: a diagonal lattice of 0.56 m pipes 12 m apart, 8-11 m over the lawn, on 1.2 m concrete pylons
 *     every 15 m along its long sides. The fixed seating: rows 0.9 m apart from the stage to the lawn, an aisle in
 *     the middle, dark grey.
 *   - The BP Bridge: a 3.9 m plank deck between steel cladding panels from 1.7 m below to 1.1 m above it, flaring.
 *   - The Nichols Bridgeway: rising straight from the lawn's grade to y 13.2 over Monroe and y 14.6 at the Modern
 *     Wing's north wall (z 218, where the LiDAR steps up to the roof), 3.4-4.8 m wide, a blade-shaped white steel hull
 *     1.3 m deep, white rails 1.07 m, three piers.
 *   - The peristyle: 12 pairs of Doric columns 0.9 m across on an 11.5 m radius, a 1.2 m plinth and a 1.6 m
 *     entablature. The
 *     rink's boards 1.1 m. The Crown Fountain's pool 14.6 m wide. Cloud Gate's arch 3.7 m high at its middle.
 *
 * THE LURIE GARDEN (Kathryn Gustafson / GGN with Piet Oudolf and Robert Israel, 2004), shown in June with the salvia in
 * bloom and as before the 2026 repairs. Measured (OSM outlines, 2022 LiDAR): the Light and Dark Plates and meadows as
 * raised, sloping ground, the boardwalk (3.6-5.9 m) and water, the Seam wall's height, the hedges, trees (4-18 m), terrace,
 * Extrusion Plaza and the sunken court at the corner. Published: the 0.61 m step along the water. Assumed: drifts and plant
 * mix, the water 0.42 m under the deck, curbs 0.3-0.45 m wide, the hedge frame's spacing, the corner bridge's steps, the
 * seats in the plaza, planting in beds that were bare in 2025. Full list in lurie/lurie-garden.md and millennium-park.md.
 *
 * Sources: model-library/millennium-park/millennium-park.md. Counts are on the group as userData.counts (and in the
 * millennium-park.json sidecar): 145,913 triangles (3178 instances: 631 trees, 1,276 clumps of planting, 98 seat rows, the
 * trellis pipes, 24 columns), 27 materials, no textures. Generated by model-library/millennium-park/refs/generate.py
 * (with garden.py) from module.template.js; edit the template, not this file.
 */
const DATA = /*DATA*/;

export const MILLENNIUM_PARK_CENTRE = [-87.6226, 41.8826];
// [west, south, east, north]: the park from curb to curb, with the BP Bridge to its east landing and the Nichols
// Bridgeway to the Modern Wing's wall
export const MILLENNIUM_PARK_BBOX = [-87.62425, 41.88063, -87.61956, 41.88437];

const COL = {
  sidewalk: 0xc4c0b8, paving: 0xd3ccbe, lawn: 0x5f8a3c, rink: 0xdde6ea, water: 0x6c7c82,
  steel: 0xc2c6c9, stage: 0xb9b3a8, pv: 0x222a33, glass: 0x9db1ba, stone: 0xe2dac8, seats: 0x34373b, frame: 0x4a3a30, mullion: 0x4b4f52, clear: 0x8fa3a8, inside: 0xd9d6cc, equip: 0x9a9c9b, joint: 0xb9ad93,
  wood: 0x9a7650, nichols: 0xeef0ee, concrete: 0xb8b2a6, granite: 0x1d1e20, crown: 0xdbe6e5, bean: 0xc4c8cc,
  trunk: 0x5a4535, leaves: 0xffffff,
};
const BASEY = DATA.base;

// Deterministic variation (no Math.random)
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

// The centre's offset from origin, local metres
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(MILLENNIUM_PARK_CENTRE[0] - origin[0]) * k, (origin[1] - MILLENNIUM_PARK_CENTRE[1]) * 111070];
}

// ---- The ground: LiDAR bare earth on a 2.5 m grid (centimetres over y = 0, Int16), one class per cell
const T = DATA.terrain;
// Whole numbers packed as text by ints() in refs/garden.py
function ints(s) {
  const out = []; let n = 0, f = 1;
  for (let i = 0; i < s.length; i++) { let c = s.charCodeAt(i); c -= c > 92 ? 36 : 35; if (c >= 45) { n += (c - 45) * f; f *= 45; } else { n += c * f; out.push(n % 2 ? -(n + 1) / 2 : n / 2); n = 0; f = 1; } }
  return out;
}
const HGT = (() => {                                   // each height is stored as its difference from what its neighbours suggest
  const d = ints(T.h), w = T.nx + 1;
  for (let k = 0; k < d.length; k++) d[k] += (k % w ? d[k - 1] : 0) + (k >= w ? d[k - w] : 0) - (k >= w && k % w ? d[k - w - 1] : 0);
  return Float32Array.from(d, (v) => v / 100);
})();
const hv = (i, j) => HGT[Math.max(0, Math.min(T.nz, j)) * (T.nx + 1) + Math.max(0, Math.min(T.nx, i))];
// The ground's height at (x, z), bilinear
function hAt(x, z) {
  const fx = (x - T.x0) / T.step, fz = (z - T.z0) / T.step, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, w = fz - j;
  return (hv(i, j) * (1 - u) + hv(i + 1, j) * u) * (1 - w) + (hv(i, j + 1) * (1 - u) + hv(i + 1, j + 1) * u) * w;
}
const minH = (pts) => Math.min(...pts.map(([x, z]) => hAt(x, z)));

// ---- A triangle soup per material: positions, normals, uvs
function soup() { return { p: [], n: [], t: [] }; }
const uvW = (x, y, z) => [x / 6, -z / 6];
function tri(s, a, b, c, uv = uvW) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
  for (const v of [a, b, c]) { s.p.push(...v); s.n.push(...n); s.t.push(...uv(...v)); }
}
// A quad facing away from point `o` (or as given, if o is null)
function quad(s, a, b, c, d, o = null) {
  if (o) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const m = [0, 1, 2].map((k) => (a[k] + c[k]) / 2 - o[k]);
    if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) [b, d] = [d, b];
  }
  tri(s, a, b, c); tri(s, a, c, d);
}
// A closed hexahedron from 8 corners: bottom ring b0..b3 and top ring t0..t3 in the same order
function hexa(s, b, t) {
  const o = [0, 1, 2].map((k) => [...b, ...t].reduce((q, v) => q + v[k], 0) / 8);
  for (let i = 0; i < 4; i++) quad(s, b[i], b[(i + 1) % 4], t[(i + 1) % 4], t[i], o);
  quad(s, t[0], t[1], t[2], t[3], o); quad(s, b[0], b[1], b[2], b[3], o);
}
// A slab from p1 to p2 (plan), width w, bottom and top heights at each end
function slab(s, [x1, z1], [x2, z2], w, yb1, yt1, yb2, yt2) {
  const l = Math.hypot(x2 - x1, z2 - z1) || 1, nx = -(z2 - z1) / l * w / 2, nz = (x2 - x1) / l * w / 2;
  const P = (x, z, dx, dz, y) => [x + dx, y, z + dz];
  hexa(s, [P(x1, z1, nx, nz, yb1), P(x2, z2, nx, nz, yb2), P(x2, z2, -nx, -nz, yb2), P(x1, z1, -nx, -nz, yb1)],
    [P(x1, z1, nx, nz, yt1), P(x2, z2, nx, nz, yt2), P(x2, z2, -nx, -nz, yt2), P(x1, z1, -nx, -nz, yt1)]);
}
// An axis-aligned box
function box(s, x0, x1, y0, y1, z0, z1) { slab(s, [x0, (z0 + z1) / 2], [x1, (z0 + z1) / 2], z1 - z0, y0, y1, y0, y1); }
// A polygon (plan [[x, z], ...]) extruded from y0 to y1: walls and a flat top
function prism(THREE, s, pts, y0, y1, top = true) {
  const area = pts.reduce((a, [x, z], i) => { const [x2, z2] = pts[(i + 1) % pts.length]; return a + x * z2 - x2 * z; }, 0);
  const P = area > 0 ? [...pts].reverse() : pts;
  const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cz = P.reduce((a, p) => a + p[1], 0) / P.length;
  for (let i = 0; i < P.length; i++) {
    const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length];
    quad(s, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [cx, (y0 + y1) / 2, cz]);
  }
  if (!top) return;
  const v2 = P.map(([x, z]) => new THREE.Vector2(x, z));
  for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v2, [])) {
    const A = [P[a][0], y1, P[a][1]], B = [P[b][0], y1, P[b][1]], C = [P[c][0], y1, P[c][1]];
    const up = (B[0] - A[0]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[0] - A[0]);   // the normal's y is minus this
    if (up > 0) tri(s, A, C, B); else tri(s, A, B, C);
  }
}
function toGeometry(THREE, s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
  return g;
}

// ---- The ground, cut along the real outlines by refs/garden.py. The data holds only the pieces seen from above; the rest
// is worked out here: heights and normals outside the garden (from the terrain above), every wall between two pieces at
// different heights (the Seam wall, curbs, the boardwalk's edge, the site's skirt), the hedges' sides, and the shades.
const hash3 = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, z, c) {
  const i = Math.floor(x), j = Math.floor(z); let u = x - i, v = z - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return (hash3(i, j, c) * (1 - u) + hash3(i + 1, j, c) * u) * (1 - v) + (hash3(i, j + 1, c) * (1 - u) + hash3(i + 1, j + 1, c) * u) * v;
}
const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), tone = (c, f) => c.map((v) => Math.min(255, v * f));
function slope(f, x, z) { const e = 0.6, dx = f(x + e, z) - f(x - e, z), dz = f(x, z + e) - f(x, z - e), l = Math.hypot(dx, 2 * e, dz); return [-dx / l, 2 * e / l, -dz / l]; }
// Reads back pack() in refs/garden.py: points in cm, and triangles as [a, b, c, attribute]
function unpack(d) {
  const op = ints(d.op), vt = ints(d.v), dx = ints(d.x), dz = ints(d.z), runs = ints(d.runs), P = [], tris = [], cache = [];
  let iv = 0, r = 0, left = runs[1], prev = [0, 0];
  const point = (gx, gz) => { const b = vt[iv++]; if (b) return P.length - b; const n = P.length; P.push([gx + dx[n], gz + dz[n]]); return n; };
  for (const o of op) {
    let t, fresh;
    if (!o) { const a = point(...prev), b = point(...P[a]), c = point(...P[b]); t = [a, b, c]; fresh = [[a, b, c], [b, c, a], [c, a, b]]; }
    else { const [a, b, q] = cache.splice(cache.length - o, 1)[0], c = point(P[a][0] + P[b][0] - P[q][0], P[a][1] + P[b][1] - P[q][1]); t = [b, a, c]; fresh = [[a, c, b], [c, b, a]]; }
    prev = P[t[2]];
    while (!left) { r += 2; left = runs[r + 1]; }
    left--; tris.push([...t, runs[r]]);
    for (const e of fresh) { let j = cache.length - 1; while (j >= 0 && !(cache[j][0] === e[1] && cache[j][1] === e[0])) j--; if (j >= 0) cache.splice(j, 1); else cache.push(e); }
    if (cache.length > 250) cache.splice(0, cache.length - 250);
  }
  return { P, tris };
}
// An indexed mesh in the making: positions, normals, colours (0-255, sRGB), indices; vertices with the same key are shared
const surface = () => ({ p: [], n: [], c: [], i: [], keys: new Map() });
function vert(s, p, n, c, key) {
  let i = key === undefined ? undefined : s.keys.get(key);
  if (i === undefined) { i = s.p.length / 3; s.p.push(p[0], p[1], p[2]); s.n.push(n[0], n[1], n[2]); s.c.push(c[0], c[1], c[2]); if (key !== undefined) s.keys.set(key, i); }
  return i;
}
// A vertical quad over a-b (plan), from heights lo to hi at each end, facing towards `side`
function wall(s, a, b, lo, hi, c, side) {
  let n = [b[1] - a[1], a[0] - b[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
  if (n[0] * side[0] + n[1] * side[1] < 0) { n = [-n[0], -n[1]]; [a, b, lo, hi] = [b, a, [lo[1], lo[0]], [hi[1], hi[0]]]; }
  const N = [n[0], 0, n[1]], [A, B, C, D] = [[a, lo[0]], [b, lo[1]], [b, hi[1]], [a, hi[0]]].map(([p, y]) => vert(s, [p[0], y, p[1]], N, c));
  if (hi[1] - lo[1] > 0.001) s.i.push(A, C, B);
  if (hi[0] - lo[0] > 0.001) s.i.push(A, D, C);
}
function groundSurfaces() {
  const L = DATA.garden.land, { P, tris } = unpack(L), Y = ints(L.y), NN = ints(L.n), out = {}, top = new Map(), last = {}, edges = new Map(), N = P.length;
  const X = P.map(([x, z]) => [x / 100, z / 100]), A = L.attr.map(([r, m, g, c, toned, kind]) => ({ r, m, g, c: c ? rgb(c) : [255, 255, 255], toned, kind }));
  let iy = 0;
  const at = (g, q) => {                                // the height and normal of height group g at point q
    const k = g * N + q; let v = top.get(k); if (v) return v;
    const [x, z] = P[q];
    if (!g && !(x > 650 && x < 13400 && z > 7600 && z < 18800)) v = { y: Math.round(hAt(...X[q]) * 100) / 100, n: slope(hAt, ...X[q]) };
    else {
      const o = last[g] || [550, 0, 0], w = [o[0] + Y[iy], o[1] + NN[2 * iy], o[2] + NN[2 * iy + 1]]; iy++; last[g] = w;
      const a = w[1] / 64, b = w[2] / 64; v = { y: w[0] / 100, n: [a, Math.sqrt(Math.max(0, 1 - a * a - b * b)), b] };
    }
    top.set(k, v); return v;
  };
  for (const t of tris) {
    const a = A[t[3]], s = out[a.m] ||= surface();
    for (let e = 0; e < 3; e++) {
      const q = t[e], u = t[(e + 1) % 3], v = at(a.g, q), k = Math.min(q, u) * N + Math.max(q, u);
      s.i.push(vert(s, [X[q][0], v.y, X[q][1]], v.n, a.toned ? tone(a.c, 0.975 + 0.05 * noise(X[q][0] / 3, X[q][1] / 3, 6)) : a.c, (a.g * 1024 + t[3]) * N + q));
      const E = edges.get(k); if (E) E.push([a, q, u]); else edges.set(k, [[a, q, u]]);
    }
  }
  const x0 = T.x0, z0 = T.z0, x1 = x0 + T.nx * T.step, z1 = z0 + T.nz * T.step, WOOD = rgb("7d6d5a"), STONE = rgb("e0cda3"), COURT = rgb("bdb7aa");
  for (const [[a, p, q], other] of edges.values()) {
    const A0 = X[p], B0 = X[q], mx = (A0[0] + B0[0]) / 2, mz = (A0[1] + B0[1]) / 2, h = (g) => [at(g, p).y, at(g, q).y], ha = h(a.g);
    if (!other) { if (Math.min(Math.abs(mx - x0), Math.abs(mx - x1), Math.abs(mz - z0), Math.abs(mz - z1)) < 0.05) skirt(out.sidewalk, A0, B0, ha, [mx - 7, mz + 2]); continue; }
    const b = other[0]; if (a.r === b.r) continue;
    const hb = h(b.g), d = [ha[0] - hb[0], ha[1] - hb[1]]; if (Math.abs(d[0]) < 0.006 && Math.abs(d[1]) < 0.006) continue;
    const away = [A0[1] - B0[1], B0[0] - A0[0]];        // away from a's piece: triangles run counter-clockwise seen from above
    const piece = (p0, p1, ya, yb, up) => {
      const hi = up ? a : b, cx = (p0[0] + p1[0]) / 2, cz = (p0[1] + p1[1]) / 2;
      const c = hi.kind === 1 ? WOOD : hi.kind === 2 ? COURT : tone(STONE, 0.93 + 0.1 * hash3(Math.round(cx / 1.4), Math.round(cz / 1.4), 0));
      wall(out.garden, p0, p1, up ? yb : ya, up ? ya : yb, c, up ? away : away.map((v) => -v));
    };
    if (d[0] * d[1] < 0) {
      const t = d[0] / (d[0] - d[1]), m = [A0[0] + (B0[0] - A0[0]) * t, A0[1] + (B0[1] - A0[1]) * t], y = ha[0] + (ha[1] - ha[0]) * t;
      piece(A0, m, [ha[0], y], [hb[0], y], d[0] > 0); piece(m, B0, [y, ha[1]], [y, hb[1]], d[1] > 0);
    } else piece(A0, B0, ha, hb, d[0] + d[1] > 0);
  }
  hedges(out.garden);
  for (const [px, pz, qx, qz, w, y0, y1, c] of DATA.garden.blocks) {      // benches, stone seats and the corner bridge
    const l = Math.hypot(qx - px, qz - pz), a = -(qz - pz) / l * w / 2, b = (qx - px) / l * w / 2, K = [[px + a, pz + b], [qx + a, qz + b], [qx - a, qz - b], [px - a, pz - b]], C = rgb(c), s = out.garden;
    for (let i = 0; i < 4; i++) { const u = K[i], v = K[(i + 1) % 4]; wall(s, u, v, [y0, y0], [y1, y1], tone(C, 0.9), [u[0] + v[0] - px - qx, u[1] + v[1] - pz - qz]); }
    for (const [y, n] of [[y1, 1], [y0, -1]]) { const I = K.map((k) => vert(s, [k[0], y, k[1]], [0, n, 0], C)); if (n > 0) s.i.push(I[0], I[1], I[2], I[0], I[2], I[3]); else s.i.push(I[0], I[2], I[1], I[0], I[3], I[2]); }
  }
  return out;
}
// The site's edge, down (or, where the ground is lower, up) to y = -1
function skirt(s, a, b, y, side) {
  let n = [b[1] - a[1], a[0] - b[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
  if (n[0] * side[0] + n[1] * side[1] < 0) { n = [-n[0], -n[1]]; [a, b, y] = [b, a, [y[1], y[0]]]; }
  const I = [[a, -1], [b, -1], [b, y[1]], [a, y[0]]].map(([p, h]) => vert(s, [p[0], h, p[1]], [n[0], 0, n[1]], [255, 255, 255]));
  s.i.push(I[0], I[2], I[1], I[0], I[3], I[2]);
}
// Clipped hedges: the tops as packed, mostly dark evergreen with green and copper blocks; the sides from their outlines
function hedges(s) {
  const D = DATA.garden.hedges, { P, tris } = unpack(D), Y = ints(D.y), X = P.map(([x, z]) => [x / 100, z / 100]), tops = new Map(), EV = rgb("4d6236"), LG = rgb("73894b"), CU = rgb("70533f");
  let iy = 0, last = 1000;
  const shade = (x, z, blocks) => {
    const m = noise(x / 3.4, z / 3.4, 11), w = blocks && ((z < 99 && x < 47) || x > 78 || z > 108) ? Math.min(1, Math.max(0, (m - 0.5) / 0.1)) : 0; let c = mix(EV, LG, w);
    if (w && (x < 47 || x > 95)) c = mix(c, CU, Math.min(1, Math.max(0, (m - 0.68) / 0.06)));
    return tone(c, 0.88 + 0.24 * noise(x / 1.2, z / 1.2, 12));
  };
  for (const t of tris) for (let e = 0; e < 3; e++) {
    const q = t[e], k = t[3] * P.length + q, [x, z] = X[q]; if (!tops.has(k)) { last += Y[iy++]; tops.set(k, last / 100); }
    s.i.push(vert(s, [x, tops.get(k), z], slope((u, w) => 0.5 * noise(u / 1.1, w / 1.1, 13), x, z), shade(x, z, D.attr[t[3]][1]), `h${k}`));
  }
  const lp = ints(D.loops); let i = 0, q = 0;
  while (i < lp.length) {
    const h = lp[i++], n = lp[i++], [height, blocks] = D.attr[h], L = Array.from({ length: n }, () => (q += lp[i++]));
    const sg = Math.sign(L.reduce((a, k, j) => { const u = X[k], v = X[L[(j + 1) % n]]; return a + u[0] * v[1] - v[0] * u[1]; }, 0));
    const out = L.map((k, j) => { const u = X[k], v = X[L[(j + 1) % n]], l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [sg * (v[1] - u[1]) / l, sg * (u[0] - v[0]) / l]; });
    const point = (j, v) => {                           // three heights up the face, the middle one a little in or out
      const k = L[j], [x, z] = X[k], a = out[(j + n - 1) % n], b = out[j], l = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1, m = [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
      const hi = tops.get(h * P.length + k), lo = hi - height - 0.3 * (noise(x / 1.6, z / 1.6, 13) - 0.5) - 0.5, y = v === 2 ? hi : v ? lo + (hi - lo) * (0.52 + 0.12 * hash3(x, z, 1)) : lo;
      const e = v === 1 ? 0.1 * (hash3(x, z, 2) - 0.3) : 0, t = (hash3(x, z, 5 + v) - 0.5) * 0.9, g = [m[0] - m[1] * t, [0.1, 0.45, 0.8][v], m[1] + m[0] * t], r = Math.hypot(...g);
      return vert(s, [x + m[0] * e, y, z + m[1] * e], g.map((c) => c / r), tone(shade(x, z, blocks), [0.6, 0.84, 1][v] * (0.93 + 0.14 * hash3(x, z, 8 + v))), `s${i}:${j}:${v}`);
    };
    for (let j = 0; j < n; j++) for (let v = 0; v < 2; v++) {
      const A = point(j, v), B = point((j + 1) % n, v), C = point((j + 1) % n, v + 1), E = point(j, v + 1);
      if (sg > 0) s.i.push(A, C, B, A, E, C); else s.i.push(A, B, C, A, C, E);
    }
  }
}
function groundGeometry(THREE, s, coloured) {
  const g = new THREE.BufferGeometry(), n = s.p.length / 3, uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { uv[i * 2] = s.p[i * 3] / 6; uv[i * 2 + 1] = -s.p[i * 3 + 2] / 6; }
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  if (coloured) {
    const c = new Float32Array(n * 3), k = new THREE.Color();
    for (let i = 0; i < n * 3; i += 3) { k.setRGB(s.c[i] / 255, s.c[i + 1] / 255, s.c[i + 2] / 255, THREE.SRGBColorSpace); c[i] = k.r; c[i + 1] = k.g; c[i + 2] = k.b; }
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  }
  g.setIndex(s.i);
  return g;
}

// A square steel member between two points in space (the hedge's frame)
function beam(s, [x1, y1, z1, x2, y2, z2, w]) {
  const d = [x2 - x1, y2 - y1, z2 - z1], l = Math.hypot(...d), h = w / 2, a = d.map((v) => v / l);
  const u = Math.abs(a[1]) > 0.9 ? [1, 0, 0] : [-a[2] / Math.hypot(a[0], a[2]), 0, a[0] / Math.hypot(a[0], a[2])];
  const v = [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]];
  const ring = (x, y, z) => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([p, q]) => [x + u[0] * p + v[0] * q, y + u[1] * p + v[1] * q, z + u[2] * p + v[2] * q]);
  hexa(s, ring(x1, y1, z1), ring(x2, y2, z2));
}

// The garden's planting: three low clumps of 18 triangles (0 a mound, 1 a grass tuft, 2 flower spikes), radius 1 and
// height 1, their normals bent upward so a drift reads as one soft mass
function clumpGeometry(THREE, kind) {
  const p = [], R = [[0.62, 0.9, 0.78], [0.72, 0.98, 0.6], [0.55, 1.0, 0.5]][kind], foot = [1, 0.62, 0.92][kind], top = [1, 0.7, 0.72][kind];
  const a = (i, off) => (i + off) * Math.PI / 3, r1 = (i) => [Math.cos(a(i, 0)) * R[0], i % 2 ? R[1] : R[2], Math.sin(a(i, 0)) * R[0]], r0 = (i) => [Math.cos(a(i, 0.5)) * foot, 0, Math.sin(a(i, 0.5)) * foot];
  for (let i = 0; i < 6; i++) p.push([0.06, top, -0.04], r1(i + 1), r1(i), r1(i), r1(i + 1), r0(i), r1(i + 1), r0(i + 1), r0(i));
  const g = new THREE.BufferGeometry(), nor = [], col = [];
  for (const [x, y, z] of p) { const l = Math.hypot(x, 0.85, z), c = 0.66 + 0.4 * y; nor.push(x / l, 0.85 / l, z / l); col.push(c, c, c); }   // darker at the foot
  g.setAttribute("position", new THREE.Float32BufferAttribute(p.flat(), 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return g;
}

// ---- Renzo Piano's two south Exelon pavilions: one storey, pale limestone side walls, a clear glass front to Monroe St
// with slim mullions, a thin flat roof with a metal equipment box and solar panels
function southPavilion(s, { x0, x1, wing, wingE, z0, z1, roof, yS, yN, box: E, pv: [c0, r0, cols, rows] }) {
  box(s.stone, x0, x0 + 0.65, yS - 0.6, roof + 0.35, wing, z1 + 0.35); box(s.stone, x1 - 0.65, x1, yS - 0.6, roof + 0.35, wingE, z1 + 0.35);   // side walls, past the roof at both ends
  for (let y = yS + 0.75; y < roof; y += 0.75) for (const [x, zN] of [[x0 - 0.025, wing], [x1 + 0.025, wingE]]) quad(s.joint, [x, y, zN + 0.1], [x, y, z1 + 0.3], [x, y + 0.03, z1 + 0.3], [x, y + 0.03, zN + 0.1], [(x0 + x1) / 2, y, z1]);   // courses
  const a = x0 + 0.65, b = x1 - 0.65;
  box(s.steel, a + 0.02, b - 0.02, roof - 0.3, roof, z0 + 0.32, z1 + 0.1);                                         // roof slab and its edge
  box(s.stone, a, b, yN - 0.5, roof + 0.05, z0, z0 + 0.3);                                     // the back wall
  box(s.inside, a, b, yS - 0.3, roof - 0.3, z1 - 3.2, z1 - 3);                                // the pale room behind the glass
  box(s.clear, a, b, yS - 0.4, roof - 0.3, z1 - 0.12, z1);
  const n = Math.round((b - a) / 1.15);
  for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; box(s.mullion, Math.max(a, x - 0.04), Math.min(b, x + 0.04), yS - 0.4, roof - 0.3, z1, z1 + 0.07); }
  box(s.mullion, a, b, yS + 2.45, yS + 2.53, z1 + 0.005, z1 + 0.055);
  box(s.equip, ...E);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = c0 + i * 1.08, z = r0 + j * 0.86; hexa(s.pv, [[x, roof + 0.1, z], [x + 1, roof + 0.1, z], [x + 1, roof + 0.1, z + 0.78], [x, roof + 0.1, z + 0.78]], [[x, roof + 0.26, z], [x + 1, roof + 0.26, z], [x + 1, roof + 0.15, z + 0.78], [x, roof + 0.15, z + 0.78]]); }
}
// The window grid on Randolph's two dark glass pavilions: slim bars 3 cm in front of the glass
function curtainWall(s, pts, y0, y1) {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 2) return;
    const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let m = [-u[1], u[0]]; if (m[0] * (a[0] - cx) + m[1] * (a[1] - cz) < 0) m = [u[1], -u[0]];
    const P = (t, y) => [a[0] + u[0] * t + m[0] * 0.03, y, a[1] + u[1] * t + m[1] * 0.03], o = [cx, (y0 + y1) / 2, cz], n = Math.round(l / 1.5), k = Math.round((y1 - y0) / 1.1);
    for (let q = 0; q <= n; q++) { const t = Math.min(l - 0.05, Math.max(0.05, l * q / n)); quad(s.mullion, P(t - 0.05, y0), P(t + 0.05, y0), P(t + 0.05, y1), P(t - 0.05, y1), o); }
    for (let q = 1; q <= k; q++) { const y = y0 + (y1 - y0) * q / k - 0.04; const Q = (t, yy) => { const v = P(t, yy); return [v[0] + m[0] * 0.02, yy, v[2] + m[1] * 0.02]; }; quad(s.mullion, Q(0, y - 0.04), Q(l, y - 0.04), Q(l, y + 0.04), Q(0, y + 0.04), o); }
  });
}

// ---- The Jay Pritzker Pavilion: podium, stage house, proscenium, ribbons; the fixed seating; the trellis
const PAV = { cx: 58.9, cy: 14.5, front: -92.5, stage: 7.2 };
function pavilion(THREE, s, seatRows, pipes, pylons) {
  const P = DATA.b.pavilion;
  prism(THREE, s.stage, P.pts, minH(P.pts) - 0.4, PAV.stage);
  box(s.stage, 44, 74, PAV.stage - 0.5, 22.5, -111.2, -99);           // the stage house
  box(s.stage, 41, 46, PAV.stage - 0.5, 23.4, -99.4, -94.2);          // proscenium, west
  box(s.stage, 72, 77, PAV.stage - 0.5, 23.4, -99.4, -94.2);          // proscenium, east
  box(s.stage, 45.9, 72.1, 21.2, 24.6, -99.6, -94.0);                 // proscenium, top
  // The ribbons: 18 curling stainless strips in three layers round the proscenium (shapes from a seed)
  for (let L = 0; L < 3; L++) for (let j = 0; j < 6; j++) {
    const spread = 0.12 + L * 0.17, h1 = hash(L + 1, j + 1), h2 = hash(j + 7, L + 3), h3 = hash(L * 5 + j, 9);
    const th = -spread + (Math.PI + 2 * spread) * (j + 0.5) / 6 + (h1 - 0.5) * 0.2;
    const r0 = 9.5 + L * 0.8, len = 4 + 2.6 * h2 - L * 0.3, curl = (j % 2 ? 1 : -1) * (0.3 + 0.4 * h3);
    const zb = PAV.front - 3.6 * L, back = 3 + 5 * h3, w0 = 7.5 + 4 * h1, fwd = L === 0 ? 3 + 3 * h2 : 0;
    const row = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10, r = r0 + len * t, ph = th + curl * t * t, sx = 1.5 + 0.6 * Math.abs(Math.cos(ph));
      const c = [PAV.cx + sx * r * Math.cos(ph), Math.max(PAV.stage - 0.4, PAV.cy + r * Math.sin(ph)), zb + (fwd ? fwd * t : -back * t * t) + 1.6 * Math.sin(Math.PI * t)];
      let d = [-Math.sin(ph) * sx, Math.cos(ph), 0.5 * (t - 0.4) * (j % 2 ? 1 : -1)];
      const l = Math.hypot(...d), w = w0 * (1 - 0.45 * t) / 2; d = d.map((v) => v / l * w);
      row.push([[c[0] - d[0], Math.max(PAV.stage - 0.4, c[1] - d[1]), c[2] - d[2]], [c[0] + d[0], Math.max(PAV.stage - 0.4, c[1] + d[1]), c[2] + d[2]]]);
    }
    for (let k = 0; k < 10; k++) quad(s.steel, row[k][0], row[k + 1][0], row[k + 1][1], row[k][1]);
  }
  // Fixed seating: rows 0.9 m apart from the stage to the lawn, two sections either side of a middle aisle
  for (let z = -88.5; z <= -40; z += 0.9) for (const [x0, x1] of [[28, 57.6], [60.2, 90]]) seatRows.push([x0, x1, z, hAt((x0 + x1) / 2, z)]);
  // The trellis: a diagonal lattice of pipes 12 m apart over the seating and the lawn, 8-11 m over the ground
  const X0 = 14, X1 = 106, Z0 = -89, Z1 = 86, lawnY = 6.0;
  const ty = (x, z) => { const b = Math.max(0, 1 - ((x - 60) / 50) ** 2 - ((z + 2) / 92) ** 2); return lawnY + 8 + 3 * Math.sqrt(b); };
  const clip = (x, z) => x >= X0 && x <= X1 && z >= Z0 && z <= Z1;
  // lines centre + c * perpendicular + t * along, along = (1, +-1) / sqrt 2
  for (const sg of [1, -1]) for (let c = -144; c <= 144; c += 12) {
    let prev = null;
    for (let t = -150; t <= 150; t += 6) {
      const x = 60 + (t - sg * c) / Math.SQRT2, z = -2 + (sg * t + c) / Math.SQRT2;
      const q = clip(x, z) ? [x, ty(x, z), z] : null;
      if (q && prev) pipes.push([prev, q]);
      prev = q;
    }
  }
  const rim = [[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1]];
  rim.forEach((a, i) => {
    const b = rim[(i + 1) % 4], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8);
    for (let k = 0; k < n; k++) {
      const p = (f) => { const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f; return [x, ty(x, z), z]; };
      pipes.push([p(k / n), p((k + 1) / n)]);
    }
  });
  for (let z = Z0 + 4; z <= Z1; z += 15) for (const x of [X0, X1]) pylons.push([x, z, hAt(x, z) - 0.4, ty(x, z) + 0.3]);
  for (let x = X0 + 15; x < X1 - 5; x += 15) pylons.push([x, Z1, hAt(x, Z1) - 0.4, ty(x, Z1) + 0.3]);
}

// ---- The BP Bridge: a plank deck between flaring steel cladding panels, along the OSM centreline
function bpBridge(s) {
  const P = DATA.bp.map(([x, z, y]) => {
    const inSite = x > T.x0 + 1 && x < T.x0 + T.nx * T.step - 1;
    return [x, z, inSite ? Math.max(y, hAt(x, z) + 0.25) : y];
  });
  const sec = P.map((p, i) => {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return { p, n: [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] };
  });
  const at = (q, off, dy) => [q.p[0] + q.n[0] * off, q.p[2] + dy, q.p[1] + q.n[1] * off];
  for (let i = 0; i + 1 < sec.length; i++) {
    const a = sec[i], b = sec[i + 1];
    quad(s.wood, at(a, -1.95, 0), at(b, -1.95, 0), at(b, 1.95, 0), at(a, 1.95, 0));
    for (const sg of [-1, 1]) quad(s.steel, at(a, sg * 1.7, -1.7), at(b, sg * 1.7, -1.7), at(b, sg * 2.15, 1.1), at(a, sg * 2.15, 1.1));
    quad(s.steel, at(a, -1.7, -1.7), at(b, -1.7, -1.7), at(b, 1.7, -1.7), at(a, 1.7, -1.7));
  }
}

// ---- The Nichols Bridgeway: from the lawn's grade over Monroe St to the Modern Wing's north wall (z 218)
const NICH = { zMonroe: 187, yMonroe: 13.2, zEnd: 218.2, yEnd: 14.6 };
function nichols(s) {
  const L = [...DATA.nichols].reverse().filter((q) => q[1] < NICH.zEnd);
  const a = L[L.length - 1], b = DATA.nichols.find((q) => q[1] >= NICH.zEnd) || a, f = (NICH.zEnd - a[1]) / ((b[1] - a[1]) || 1);
  L.push([a[0] + (b[0] - a[0]) * f, NICH.zEnd]);
  const z0 = L[0][1], y0 = hAt(L[0][0], z0) + 0.15;
  const yAt = (z) => z < NICH.zMonroe ? y0 + (NICH.yMonroe - y0) * (z - z0) / (NICH.zMonroe - z0) : NICH.yMonroe + (NICH.yEnd - NICH.yMonroe) * (z - NICH.zMonroe) / (NICH.zEnd - NICH.zMonroe);
  const tot = L[L.length - 1][1] - z0;
  const sec = L.map(([x, z], i) => {
    const p = L[Math.max(0, i - 1)], q = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    return { x, z, y: yAt(z), w: (3.4 + 1.4 * Math.sin(Math.PI * (z - z0) / tot)) / 2, n: [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] };
  });
  const at = (c, f, dy) => [c.x + c.n[0] * c.w * f, c.y + dy, c.z + c.n[1] * c.w * f];
  for (let i = 0; i + 1 < sec.length; i++) {
    const c = sec[i], d = sec[i + 1];
    quad(s.nichols, at(c, -1, 0), at(d, -1, 0), at(d, 1, 0), at(c, 1, 0));                       // deck
    for (const sg of [-1, 1]) {
      quad(s.nichols, at(c, sg, -0.35), at(d, sg, -0.35), at(d, sg, 0), at(c, sg, 0));            // edge
      quad(s.nichols, at(c, 0, -1.3), at(d, 0, -1.3), at(d, sg, -0.35), at(c, sg, -0.35));        // hull
      quad(s.nichols, at(c, sg * 0.98, 0), at(d, sg * 0.98, 0), at(d, sg * 0.98, 1.07), at(c, sg * 0.98, 1.07));   // rail
    }
  }
  for (const c of [sec[0], sec[sec.length - 1]]) {
    quad(s.nichols, at(c, -1, 0), at(c, 1, 0), at(c, 1, -0.35), at(c, -1, -0.35));
    tri(s.nichols, at(c, -1, -0.35), at(c, 1, -0.35), at(c, 0, -1.3));
  }
  for (const zp of [125, 160, 184]) {               // piers (assumed): white steel, 0.8 m square
    const c = sec.reduce((m, q) => Math.abs(q.z - zp) < Math.abs(m.z - zp) ? q : m);
    box(s.nichols, c.x - 0.4, c.x + 0.4, hAt(c.x, c.z) - 0.4, c.y - 1.2, c.z - 0.4, c.z + 0.4);
  }
}

// ---- Wrigley Square: the peristyle (12 pairs of Doric columns on a semicircle opening south)
const PERI = { cx: -101.0, cz: -152.3, r: 11.5, top: 12.4 };
function peristyle(s, cols) {
  const g = minH(DATA.b.peristyle.pts), N = 24;
  const arc = (r, a) => [PERI.cx + r * Math.cos(a), PERI.cz - r * Math.sin(a)];
  for (let k = 0; k < N; k++) {
    const a0 = Math.PI * k / N, a1 = Math.PI * (k + 1) / N;
    slab(s.stone, arc(PERI.r, a0), arc(PERI.r, a1), 2.8, g - 0.4, g + 1.2, g - 0.4, g + 1.2);                       // plinth
    slab(s.stone, arc(PERI.r, a0), arc(PERI.r, a1), 1.8, PERI.top - 1.6, PERI.top, PERI.top - 1.6, PERI.top);       // entablature
  }
  for (let k = 0; k < 12; k++) for (const d of [-0.035, 0.035]) {
    const a = Math.PI * (k + 0.5) / 12 + d; const [x, z] = arc(PERI.r, a);
    cols.push([x, z, g + 1.1, PERI.top - 1.5]);
  }
}

// ---- Cloud Gate (Anish Kapoor), simplified: a smooth matte silver form 20 x 13 x 10 m with its omphalos arch
function cloudGate(THREE) {
  const P = DATA.b.cloudGate.pts, cx = P.reduce((a, p) => a + p[0], 0) / P.length, cz = P.reduce((a, p) => a + p[1], 0) / P.length;
  let sxx = 0, szz = 0, sxz = 0;
  for (const [x, z] of P) { sxx += (x - cx) ** 2; szz += (z - cz) ** 2; sxz += (x - cx) * (z - cz); }
  const ang = 0.5 * Math.atan2(2 * sxz, sxx - szz);   // the long axis, from the OSM outline
  const g = new THREE.SphereGeometry(1, 48, 24), pos = g.attributes.position, gy = hAt(cx, cz);
  for (let i = 0; i < pos.count; i++) {
    const a = pos.getX(i), y = pos.getY(i), b = pos.getZ(i);
    const fa = Math.sign(a) * Math.abs(a) ** 0.8, fb = Math.sign(b) * Math.abs(b) ** 0.85;
    let Y = 5 + 5 * y;
    if (y < 0) {
      const arch = Math.abs(a) < 0.62 ? 3.7 * Math.cos(Math.abs(a) / 0.62 * Math.PI / 2) : 0;
      Y = Math.max(Y, arch * Math.sqrt(Math.max(0, 1 - 0.6 * b * b)));
      if (Y < 0.15) Y = -0.2;
    }
    pos.setXYZ(i, fa * 10, Y, fb * 6.5);
  }
  g.computeVertexNormals();
  g.rotateY(-ang); g.translate(cx, gy, cz);
  return g;
}

// ---- The Crown Fountain (Jaume Plensa), simplified: two plain glass-block towers and the black granite pool
function crownFountain(THREE, s) {
  const N = DATA.b.crownN.pts, S = DATA.b.crownS.pts, all = [...N, ...S];
  const g = all.reduce((a, [x, z]) => a + hAt(x, z), 0) / all.length;
  const x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0])), xc = (x0 + x1) / 2;
  const z0 = Math.min(...N.map((p) => p[1])) - 1, z1 = Math.max(...S.map((p) => p[1])) + 1;
  // the pool's top owns its footprint: 10 cm over the highest paving under it, never flush with it
  let top = g + 0.08;
  for (let x = xc - 7.3; x <= xc + 7.3 + 1e-6; x += 0.5) for (let z = z0; z <= z1 + 1e-6; z += 0.5) top = Math.max(top, hAt(x, z) + 0.1);
  box(s.granite, xc - 7.3, xc + 7.3, g - 0.6, top, z0, z1);
  for (const P of [N, S]) prism(THREE, s.crown, P, g - 0.5, g + 0.08 + 15.24);
}

// ---- The builder
export function buildMillenniumPark({ THREE, origin = MILLENNIUM_PARK_CENTRE, cloudGate: withCloudGate = true, crownFountain: withCrown = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2, so MapLibre shows no white streaks)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0, ...extra });
  const M = {
    sidewalk: mat("mp-sidewalk", COL.sidewalk), paving: mat("mp-paving", COL.paving), lawn: mat("mp-lawn", COL.lawn, { roughness: 0.95 }),
    garden: mat("mp-garden", 0xffffff, { vertexColors: true, roughness: 0.95 }), rink: mat("mp-rink", COL.rink, { roughness: 0.6 }),
    water: mat("mp-water", COL.water, { roughness: 0.5 }),
    steel: mat("mp-stainless", COL.steel, { roughness: 0.55, metalness: 0.2, side: THREE.DoubleSide }),
    stage: mat("mp-stage", COL.stage), pv: mat("mp-exelon-pv", COL.pv, { roughness: 0.5, metalness: 0.15 }),
    glass: mat("mp-glass", COL.glass, { roughness: 0.5, metalness: 0.15 }), stone: mat("mp-limestone", COL.stone),
    seats: mat("mp-seats", COL.seats), wood: mat("mp-wood", COL.wood),
    nichols: mat("mp-nichols-white", COL.nichols, { roughness: 0.6, side: THREE.DoubleSide }), concrete: mat("mp-concrete", COL.concrete),
    granite: mat("mp-black-granite", COL.granite, { roughness: 0.5 }), crown: mat("mp-glass-block", COL.crown, { roughness: 0.6, emissive: 0x30393a }),
    bean: mat("mp-cloud-gate", COL.bean, { roughness: 0.55, metalness: 0.2 }), trunk: mat("mp-trunk", COL.trunk, { roughness: 1 }),
    leaves: mat("mp-leaves", COL.leaves, { roughness: 1 }), plants: mat("mp-plants", 0xffffff, { vertexColors: true, roughness: 1 }),
    frame: mat("mp-hedge-frame", COL.frame), mullion: mat("mp-mullion", COL.mullion, { roughness: 0.6 }), clear: mat("mp-clear-glass", COL.clear, { roughness: 0.5, metalness: 0.1 }),
    inside: mat("mp-pavilion-room", COL.inside), equip: mat("mp-equipment", COL.equip, { roughness: 0.6, metalness: 0.15 }), joint: mat("mp-stone-joint", COL.joint, { side: THREE.DoubleSide }),
  };
  const s = Object.fromEntries(Object.keys(M).map((k) => [k, soup()]));
  const B = DATA.b;
  const seatRows = [], pipes = [], pylons = [], cols = [];
  pavilion(THREE, s, seatRows, pipes, pylons);
  for (const [x, z, y0, y1] of pylons) box(s.concrete, x - 0.6, x + 0.6, y0, y1, z - 0.6, z + 0.6);
  bpBridge(s);
  nichols(s);
  // The Exelon pavilions (black photovoltaic glass), Harris's glass entry on Randolph, the Cycle Center
  for (const k of ["exelonNW", "exelonNE"]) { prism(THREE, s.pv, B[k].pts, minH(B[k].pts) - 0.4, B[k].roof); curtainWall(s, B[k].pts, minH(B[k].pts), B[k].roof); }
  southPavilion(s, { x0: 23.5, x1: 31.2, wing: 166.1, wingE: 169.1, z0: 170.5, z1: 180.1, roof: 8.0, yS: 3.8, yN: 5.1, box: [25.6, 29.8, 7.95, 9.8, 172.1, 176], pv: [25.0, 176.4, 4, 4] });
  southPavilion(s, { x0: 93.8, x1: 104.7, wing: 164.7, wingE: 169.4, z0: 169.7, z1: 178.2, roof: 8.0, yS: 1.9, yN: 5.0, box: [99.2, 103.4, 7.95, 9.8, 170.3, 173.4], pv: [95.0, 174.4, 8, 3] });
  const HE = [[42, -176.3], [74, -176.3], [74, -165], [42, -165]];
  prism(THREE, s.glass, HE, minH(HE) - 0.4, 22.1);
  prism(THREE, s.glass, B.cycle.pts, minH(B.cycle.pts) - 0.4, B.cycle.roof);
  // The Park Grill's glass front on the rink, under Cloud Gate's plaza
  box(s.glass, -82.6, -82.0, 0.3, hAt(-78, -10) - 0.3, -46, 26);
  // The rink's boards, 1.1 m
  const R = B.rink.pts;
  R.forEach((a, i) => { const b = R[(i + 1) % R.length]; slab(s.concrete, a, b, 0.25, hAt(...a) - 0.2, hAt(...a) + 1.1, hAt(...b) - 0.2, hAt(...b) + 1.1); });
  peristyle(s, cols);
  // The Lurie Garden's hedge frame
  for (const f of DATA.garden.frame) beam(s.frame, f);
  if (withCrown) crownFountain(THREE, s);

  const group = new THREE.Group();
  group.name = "millennium-park";
  const counts = { triangles: 0, materials: 0, instances: 0 };
  for (const [k, d] of Object.entries(groundSurfaces())) {
    const m = new THREE.Mesh(groundGeometry(THREE, d, k === "garden"), M[k]);
    m.name = `millennium-park-ground-${k}`; group.add(m); counts.triangles += d.i.length / 3;
  }
  for (const [k, so] of Object.entries(s)) {
    if (!so.p.length) continue;
    const m = new THREE.Mesh(toGeometry(THREE, so), M[k]);
    m.name = `millennium-park-${k}`; group.add(m);
    counts.triangles += so.p.length / 9; counts.materials++;
  }
  const o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0);
  const inst = (name, geo, material, list, set) => {
    if (!list.length) return null;
    const im = new THREE.InstancedMesh(geo, material, list.length);
    list.forEach((v, i) => { set(v, i, im); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = `millennium-park-${name}`; group.add(im);
    counts.triangles += list.length * (geo.index ? geo.index.count : geo.attributes.position.count) / 3; counts.instances += list.length;
    return im;
  };
  // Seat rows: a seat and back, 1 x 0.85 x 0.55 m unit, stretched along each row
  const sg = new THREE.BoxGeometry(1, 0.85, 0.55); sg.translate(0, 0.32, 0);
  inst("seats", sg, M.seats, seatRows, ([x0, x1, z, y]) => { o.position.set((x0 + x1) / 2, y, z); o.quaternion.identity(); o.scale.set(x1 - x0, 1, 1); });
  // The trellis pipes, 0.56 m
  const pg = new THREE.CylinderGeometry(0.28, 0.28, 1, 6, 1, true);
  inst("trellis", pg, M.steel, pipes, ([a, b]) => {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length();
    o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.quaternion.setFromUnitVectors(up, d.normalize()); o.scale.set(1, l + 0.3, 1);
  });
  // The peristyle's columns
  const cg = new THREE.CylinderGeometry(0.4, 0.46, 1, 10); cg.translate(0, 0.5, 0);
  inst("columns", cg, M.stone, cols, ([x, z, y0, y1]) => { o.position.set(x, y0, z); o.quaternion.identity(); o.scale.set(1, y1 - y0, 1); });
  // Trees: LiDAR heights (10 m where the LiDAR has none), trunk and crown, the crowns' greens from a seed
  const trees = DATA.trees.map(([x, z, h, y, wide], i) => [x, z, h || 10, y ?? hAt(x, z), i, wide]);
  const tg = new THREE.CylinderGeometry(0.18, 0.26, 1, 5); tg.translate(0, 0.5, 0);
  inst("trunks", tg, M.trunk, trees, ([x, z, h, y]) => { o.position.set(x, y - 0.3, z); o.quaternion.identity(); o.scale.set(1, h * 0.55 + 0.3, 1); });
  const lg = new THREE.IcosahedronGeometry(1, 1);
  // the big trees over the Lurie Garden's east side spread: two more lobes each, so their crowns join
  const lobes = trees.flatMap((t) => [[...t, 0], ...(t[5] ? [[...t, 1], [...t, 2]] : [])]);
  const crowns = inst("crowns", lg, M.leaves, lobes, ([x, z, h, y, i, wide, q], k, im) => {
    const r = Math.min(7, 0.3 * h + 0.8), a = 6.283 * hash(i, 5) + q * 2.6, d = q ? r * 0.75 : 0, f = q ? 0.72 : 1;
    o.position.set(x + d * Math.cos(a), y + h - r * 0.95 - (q ? r * (0.35 + 0.25 * hash(i, q)) : 0), z + d * Math.sin(a)); o.quaternion.identity(); o.scale.set(r * f, r * f * (0.95 + 0.2 * hash(i, 3)) * (wide ? 0.85 : 1), r * f);
    im.setColorAt(k, new THREE.Color().setHSL(0.24 + 0.05 * hash(i, 1), 0.42, 0.24 + 0.08 * hash(i, 2) + (wide ? 0.05 + 0.015 * q : 0)));
  });
  if (crowns) crowns.instanceColor.needsUpdate = true;
  // The garden's planting: x, y, z, spread and height in cm, and a colour; sorted by shape
  const GC = DATA.garden.clumps, run = (v) => { let a = 0; return v.map((d) => (a += d)); }, [cx, cy, cz] = [GC.x, GC.y, GC.z].map((v) => run(ints(v))), [cs, ch, cc] = [GC.s, GC.h, GC.c].map(ints), pal = GC.pal.map((c) => new THREE.Color(`#${c}`));
  let first = 0;
  GC.kinds.forEach((n, kind) => {
    const list = Array.from({ length: n }, (_, i) => first + i); first += n;
    const im = inst(`planting-${kind}`, clumpGeometry(THREE, kind), M.plants, list, (b, i, mesh) => {
      o.position.set(cx[b] / 100, cy[b] / 100, cz[b] / 100);
      o.rotation.set(0, 6.283 * hash(b * 10, 3), 0); o.scale.set((cs[b] + 90) / 100, (ch[b] + 80) / 100, (cs[b] + 90) / 100);
      mesh.setColorAt(i, pal[cc[b]]);
    });
    if (im) im.instanceColor.needsUpdate = true;
  });
  o.quaternion.identity();
  // Cloud Gate, a separate part behind its option
  if (withCloudGate) {
    const g = cloudGate(THREE), m = new THREE.Mesh(g, M.bean);
    m.name = "millennium-park-cloud-gate"; group.add(m);
    counts.triangles += g.index.count / 3; counts.materials++;
  }
  counts.materials =new Set(group.children.map((c) => c.material.name)).size;
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// The park from curb to curb, one ring of [x, z] local metres round origin: clears the city layer's buildings and
// trees (the BP Bridge's east half and the Nichols Bridgeway's south end stand over streets, outside it)
export function millenniumParkSite(origin = MILLENNIUM_PARK_CENTRE) {
  const [ox, oz] = shift(origin), [w, n, e, s] = DATA.site;
  return [[w, n], [e, n], [e, s], [w, s]].map(([x, z]) => [x + ox, z + oz]);
}

// The park's buildings (OSM outlines: the pavilion, the four Exelon pavilions, the Harris Theater, whose glass entry
// is all that shows, the peristyle, the Crown Fountain's towers, the Cycle Center and the Park Grill) for the
// Development Map's `replaces`: flat closed rings [x, z, x, z, ...] of local metres round origin, the same form as
// lakeShore400BuildingFootprints(). x east, z south.
export function millenniumParkBuildingFootprints(origin = MILLENNIUM_PARK_CENTRE) {
  const [ox, oz] = shift(origin);
  return ["pavilion", "exelonNW", "exelonNE", "exelonSW", "exelonSE", "harris", "peristyle", "crownN", "crownS", "cycle", "parkGrill"]
    .map((k) => DATA.b[k].pts).map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
