/*
 * Millennium Park (2004), Chicago: the park on the deck over the Grant Park North and Millennium garages and the
 * Metra Electric / South Shore tracks, between Michigan Ave (its east curb), Randolph St (south curb), Columbus Dr
 * (west curb) and Monroe St (north curb). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in
 * the film. Drawn: the Jay Pritzker Pavilion (Frank Gehry; the bandshell's stainless-steel ribbons, its stage house,
 * the trellis of steel pipes over the Great Lawn and the fixed seating), the BP Bridge (Gehry) over Columbus Dr to its
 * east landing (Maggie Daley Park, another model, starts there), the Harris Theater's glass entry on Randolph (the
 * rest is below grade), the four Exelon pavilions, Wrigley Square and its peristyle (the Millennium Monument), the
 * Boeing galleries' trees, the Chase Promenade, McCormick Tribune Plaza and its ice rink (with the Park Grill's glass
 * front), the Lurie Garden and its hedge "shoulder", the Nichols Bridgeway (Renzo Piano) over Monroe St to the Art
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
 * not flat: the ground model is the LiDAR bare earth on a 2.5 m grid (y -3.6 to +14.3: Wrigley Square and the rink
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
 *     entablature. The Lurie Garden's shoulder hedge 4.6 m tall and 3 m thick on its north and west sides. The
 *     rink's boards 1.1 m. The Crown Fountain's pool 14.6 m wide. Cloud Gate's arch 3.7 m high at its middle.
 *
 * Sources: model-library/millennium-park/millennium-park.md. Counts are on the group as userData.counts (and in the
 * millennium-park.json sidecar): 113,748 triangles (1,862 instances: 631 trees as trunk and crown, 98 seat rows,
 * the trellis pipes, 24 columns), 21 materials, one 256 px canvas texture (the garden). Without Cloud Gate and the
 * Crown Fountain: 111,502 triangles, 18 materials. Generated by model-library/millennium-park/refs/generate.py from
 * module.template.js; edit the template, not this file.
 */
const DATA = /*DATA*/;

export const MILLENNIUM_PARK_CENTRE = [-87.6226, 41.8826];
// [west, south, east, north]: the park from curb to curb, with the BP Bridge to its east landing and the Nichols
// Bridgeway to the Modern Wing's wall
export const MILLENNIUM_PARK_BBOX = [-87.62425, 41.88063, -87.61956, 41.88437];

const COL = {
  sidewalk: 0xc4c0b8, paving: 0xd3ccbe, lawn: 0x5f8a3c, garden: 0xffffff, rink: 0xdde6ea, water: 0x46707c,
  steel: 0xc2c6c9, stage: 0xb9b3a8, pv: 0x222a33, glass: 0x9db1ba, stone: 0xe2dac8, seats: 0x34373b, hedge: 0x3d5a2b,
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
const HGT = (() => {
  const b = atob(T.h), v = new DataView(Uint8Array.from(b, (c) => c.charCodeAt(0)).buffer);
  return Float32Array.from({ length: b.length / 2 }, (_, i) => v.getInt16(i * 2, true) / 100);
})();
const hv = (i, j) => HGT[Math.max(0, Math.min(T.nz, j)) * (T.nx + 1) + Math.max(0, Math.min(T.nx, i))];
// The ground's height at (x, z), bilinear
function hAt(x, z) {
  const fx = (x - T.x0) / T.step, fz = (z - T.z0) / T.step, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, w = fz - j;
  return (hv(i, j) * (1 - u) + hv(i + 1, j) * u) * (1 - w) + (hv(i, j + 1) * (1 - u) + hv(i + 1, j + 1) * u) * w;
}
const minH = (pts) => Math.min(...pts.map(([x, z]) => hAt(x, z)));
const CLASS = { 1: "sidewalk", 2: "paving", 3: "lawn", 4: "garden", 5: "rink", 6: "water" };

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

// ---- The ground mesh: two triangles per cell in its class's soup, smooth normals; a skirt to y = -1 at the edge
function ground(s) {
  const N = (i, j) => { const dx = hv(i + 1, j) - hv(i - 1, j), dz = hv(i, j + 1) - hv(i, j - 1), l = Math.hypot(dx, 2 * T.step, dz); return [-dx / l, 2 * T.step / l, -dz / l]; };
  const V = (i, j) => [T.x0 + i * T.step, hv(i, j), T.z0 + j * T.step];
  for (let j = 0; j < T.nz; j++) for (let i = 0; i < T.nx; i++) {
    const so = s[CLASS[T.cls[j * T.nx + i]]];
    // a (i, j), b (i, j+1), c (i+1, j+1), d (i+1, j): counter-clockwise seen from above
    const q = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]];
    for (const k of [0, 1, 2, 0, 2, 3]) { const [a, b] = q[k]; const v = V(a, b); so.p.push(...v); so.n.push(...N(a, b)); so.t.push(v[0] / 6, -v[2] / 6); }
  }
  const e = [];   // the site's edge, clockwise seen from above
  for (let i = 0; i < T.nx; i++) e.push([i, 0]);
  for (let j = 0; j < T.nz; j++) e.push([T.nx, j]);
  for (let i = T.nx; i > 0; i--) e.push([i, T.nz]);
  for (let j = T.nz; j > 0; j--) e.push([0, j]);
  const cx = T.x0 + T.nx * T.step / 2, cz = T.z0 + T.nz * T.step / 2;
  e.forEach((p, k) => {
    const A = V(...p), B = V(...e[(k + 1) % e.length]);
    quad(s.sidewalk, [A[0], -1, A[2]], [B[0], -1, B[2]], B, A, [cx, 0, cz]);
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
  box(s.granite, xc - 7.3, xc + 7.3, g - 0.6, g + 0.08, Math.min(...N.map((p) => p[1])) - 1, Math.max(...S.map((p) => p[1])) + 1);
  for (const P of [N, S]) prism(THREE, s.crown, P, g - 0.5, g + 0.08 + 15.24);
}

// ---- The builder
export function buildMillenniumPark({ THREE, origin = MILLENNIUM_PARK_CENTRE, cloudGate: withCloudGate = true, crownFountain: withCrown = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2, so MapLibre shows no white streaks)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0, ...extra });
  const gtex = gardenTexture(THREE);
  const M = {
    sidewalk: mat("mp-sidewalk", COL.sidewalk), paving: mat("mp-paving", COL.paving), lawn: mat("mp-lawn", COL.lawn, { roughness: 0.95 }),
    garden: mat("mp-garden", gtex ? COL.garden : 0x66733f, { map: gtex, roughness: 0.95 }), rink: mat("mp-rink", COL.rink, { roughness: 0.6 }),
    water: mat("mp-water", COL.water, { roughness: 0.5 }),
    steel: mat("mp-stainless", COL.steel, { roughness: 0.55, metalness: 0.2, side: THREE.DoubleSide }),
    stage: mat("mp-stage", COL.stage), pv: mat("mp-exelon-pv", COL.pv, { roughness: 0.5, metalness: 0.15 }),
    glass: mat("mp-glass", COL.glass, { roughness: 0.5, metalness: 0.15 }), stone: mat("mp-limestone", COL.stone),
    seats: mat("mp-seats", COL.seats), hedge: mat("mp-hedge", COL.hedge, { roughness: 1 }), wood: mat("mp-wood", COL.wood),
    nichols: mat("mp-nichols-white", COL.nichols, { roughness: 0.6, side: THREE.DoubleSide }), concrete: mat("mp-concrete", COL.concrete),
    granite: mat("mp-black-granite", COL.granite, { roughness: 0.5 }), crown: mat("mp-glass-block", COL.crown, { roughness: 0.6, emissive: 0x30393a }),
    bean: mat("mp-cloud-gate", COL.bean, { roughness: 0.55, metalness: 0.2 }), trunk: mat("mp-trunk", COL.trunk, { roughness: 1 }),
    leaves: mat("mp-leaves", COL.leaves, { roughness: 1 }),
  };
  const s = Object.fromEntries(Object.keys(M).map((k) => [k, soup()]));
  const B = DATA.b;
  ground(s);
  const seatRows = [], pipes = [], pylons = [], cols = [];
  pavilion(THREE, s, seatRows, pipes, pylons);
  for (const [x, z, y0, y1] of pylons) box(s.concrete, x - 0.6, x + 0.6, y0, y1, z - 0.6, z + 0.6);
  bpBridge(s);
  nichols(s);
  // The Exelon pavilions (black photovoltaic glass), Harris's glass entry on Randolph, the Cycle Center
  for (const k of ["exelonNW", "exelonNE", "exelonSW", "exelonSE"]) prism(THREE, s.pv, B[k].pts, minH(B[k].pts) - 0.4, B[k].roof);
  const HE = [[42, -176.3], [74, -176.3], [74, -165], [42, -165]];
  prism(THREE, s.glass, HE, minH(HE) - 0.4, 22.1);
  prism(THREE, s.glass, B.cycle.pts, minH(B.cycle.pts) - 0.4, B.cycle.roof);
  // The Park Grill's glass front on the rink, under Cloud Gate's plaza
  box(s.glass, -82.6, -82.0, 0.3, hAt(-78, -10) - 0.3, -46, 26);
  // The rink's boards, 1.1 m
  const R = B.rink.pts;
  R.forEach((a, i) => { const b = R[(i + 1) % R.length]; slab(s.concrete, a, b, 0.25, hAt(...a) - 0.2, hAt(...a) + 1.1, hAt(...b) - 0.2, hAt(...b) + 1.1); });
  peristyle(s, cols);
  // The Lurie Garden's shoulder hedge, 4.6 m, on its north and west sides; the Boardwalk across the garden
  const hedge = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4); for (let k = 0; k < n; k++) {
    const p = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], q = [a[0] + (b[0] - a[0]) * (k + 1) / n, a[1] + (b[1] - a[1]) * (k + 1) / n];
    slab(s.hedge, p, q, 3, hAt(...p) - 0.4, hAt(...p) + 4.6, hAt(...q) - 0.4, hAt(...q) + 4.6); } };
  hedge([22.5, 176], [22.5, 89.5]); hedge([22.5, 89.5], [118, 89.5]);
  const BW = DATA.boardwalk;
  for (let i = 0; i + 1 < BW.length; i++) slab(s.wood, BW[i], BW[i + 1], 3, hAt(...BW[i]) - 0.3, hAt(...BW[i]) + 0.45, hAt(...BW[i + 1]) - 0.3, hAt(...BW[i + 1]) + 0.45);
  if (withCrown) crownFountain(THREE, s);

  const group = new THREE.Group();
  group.name = "millennium-park";
  const counts = { triangles: 0, materials: 0, instances: 0 };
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
  const trees = DATA.trees.map(([x, z, h], i) => [x, z, h || 10, hAt(x, z), i]);
  const tg = new THREE.CylinderGeometry(0.18, 0.26, 1, 5); tg.translate(0, 0.5, 0);
  inst("trunks", tg, M.trunk, trees, ([x, z, h, y]) => { o.position.set(x, y - 0.3, z); o.quaternion.identity(); o.scale.set(1, h * 0.55 + 0.3, 1); });
  const lg = new THREE.IcosahedronGeometry(1, 1);
  const crowns = inst("crowns", lg, M.leaves, trees, ([x, z, h, y, i], k, im) => {
    const r = Math.min(7, 0.3 * h + 0.8);
    o.position.set(x, y + h - r * 0.95, z); o.quaternion.identity(); o.scale.set(r, r * (0.95 + 0.2 * hash(i, 3)), r);
    im.setColorAt(k, new THREE.Color().setHSL(0.24 + 0.05 * hash(i, 1), 0.42, 0.24 + 0.08 * hash(i, 2)));
  });
  if (crowns) crowns.instanceColor.needsUpdate = true;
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

// The Lurie Garden's planting: perennials as seeded dots of purple, rose, straw and green on green (256 px, repeats)
function gardenTexture(THREE) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const x = c.getContext("2d"); x.fillStyle = "#5d6e3a"; x.fillRect(0, 0, 256, 256);
  const C = ["#7a5aa0", "#b06a8a", "#c8b26a", "#4a6a32", "#8a9a52"];
  for (let i = 0; i < 1400; i++) { x.fillStyle = C[Math.floor(hash(i, 5) * C.length)]; x.beginPath(); x.arc(hash(i, 1) * 256, hash(i, 2) * 256, 2 + 3 * hash(i, 3), 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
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
