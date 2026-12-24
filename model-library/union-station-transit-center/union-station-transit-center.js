/*
 * The CTA's Union Station Transit Center (2016), off Jackson Blvd between Canal and Clinton Sts, and the raised park south
 * of it, The Green at 320 (Confluence, 2022), with the low curved-roof pavilion between the two. The BMO Tower beside the
 * park is NOT here: the film and the Development Map draw it from the city layer.
 *
 * Coordinates: local metres, x east, y up, z south, about UNION_STATION_TRANSIT_CENTER_CENTRE.
 * y = 0 is a flat street. The real ones are not flat: Clinton St is at 180.7 m NAVD88 and Canal St at 183.4 m, so the
 * park stands 2.7 m above Clinton and level with Canal. The film's ground is flat, so here it is PARK (2.4 m) above both.
 *
 * MEASURED
 *   - Plan: 2025 Cook County orthophoto, read on a 5 m grid (refs/ortho-grid.jpg): roofs, canopies, planted areas, paths, lawn, trees.
 *   - Heights: 2022 Cook County LiDAR (surface model, against the lanes and lawn beside them): crossing roofs 7.6 m over the
 *     datum there (7.4 here), glass canopies 5.1 m at the lane side and 4.7 at the back, pavilion roof 4.1 m over the park.
 * ASSUMED
 *   - Column positions and sizes, the canopies' arms and posts, the pavilion's glass front, the entry building's glass (from photos).
 *   - The ramp's slope, wall materials, planting, tables, the ping-pong table's blue top, the round glass-topped vent's use.
 *   - Two buses stand at the platforms, plain, with no lettering or logos. No signs are drawn.
 *
 * Sources: union-station-transit-center.md. Counts: userData.counts (and union-station-transit-center.json).
 */
export const UNION_STATION_TRANSIT_CENTER_CENTRE = [-87.6402, 41.8776];
export const UNION_STATION_TRANSIT_CENTER_BBOX = [-87.64093, 41.87687, -87.63973, 41.87800];   // [west, south, east, north]
const PARK = 2.4, SLAB = 0.14, ROOF = 7.4;
const LAWN = { x: -27.3, z: 41.6, a: 22.6, b: 15.2, t: 28 * Math.PI / 180 };   // its long axis 28 degrees east of north

// The park's deck, its planted areas and the paved rounds in them
const DECK = [[-58.5, 1.8], [-46, 1.8], [-38.2, -5.4], [4.8, -5.4], [4.8, -0.9], [-4.7, -0.9], [-4.4, 16], [-3.4, 50], [-3, 76.5], [-57.6, 76.5]];
const BEDS = [
  [[-58, 2.3], [-46, 2.3], [-38, 4], [-32, 8.5], [-28.4, 14], [-27.4, 18], [-31, 22.6], [-35.5, 23.4], [-39, 20.8], [-44, 19.2], [-49.5, 21.4],
    [-53.4, 26], [-53.6, 32], [-51, 37], [-46.6, 39.6], [-45.6, 41.4], [-47.6, 45], [-49.4, 50], [-49.2, 57], [-48, 63], [-49.4, 68], [-53, 71.6], [-57.3, 73.4]],
  [[-34, 68.8], [-27, 67.2], [-20.5, 62.4], [-14.5, 56.4], [-9.5, 49.5], [-6.6, 44.6], [-5.2, 52], [-4.4, 64], [-6, 71], [-12, 74.6], [-20, 76], [-28, 75], [-32, 72]],
  [[-44, 71], [-40, 69.8], [-36.2, 71.4], [-33.6, 74.4], [-33.8, 76], [-46.6, 76]],
];
const ROUNDS = [[-10.4, 53, 3.4], [-51.8, 52.4, 2], [-51.8, 60.2, 2], [-32.2, 20.4, 2.1], [-22, 64.6, 1.9]];
const VENT = [-48.4, 10.6, 2.7];
const TREES = [[-50, 5], [-54, 13], [-50.6, 16], [-45, 13], [-43, 17.4], [-38, 14], [-36, 19], [-30, 15.4], [-35.4, 22], [-55, 20.5], [-55.4, 27], [-54.6, 37], [-48.6, 41.4],
  [-51.6, 46.6], [-54, 57], [-51, 65], [-9, 48.6], [-14.6, 57.8], [-18.6, 62.2], [-26, 69], [-31.6, 70.4], [-39.6, 72.4], [-16, 66], [-12, 67.6], [-8, 69.4], [-15.6, 71], [-20.6, 72.6], [-8, 59]];
const PAVILION = [[-45, -5.3], [4.7, -5.3], [4.7, -2.6], [0, -1.8], [-6, -0.4], [-11, 2.2], [-16, 4.4], [-21, 5], [-26, 4.4], [-31, 2.2], [-35, -1], [-39, -3.6], [-45, -4.2]];
// The bus side: the lanes' slab, the platforms (z0 the lane side, z1 the back), and the two crossing roofs
const LANES = [[-60, -43.4], [38.4, -43.4], [38.4, -19.5], [28, -10.6], [27.4, -6], [-60, -6]];
const PLATFORMS = [{ z0: -32.6, z1: -28.4 }, { z0: -21.7, z1: -17.3 }, { z0: -10.4, z1: -6.1 }];
const ROOFS = [[[-45.7, -42.3], [-38, -42.3], [-38, -6.2], [-45.7, -6.2]], [[15.5, -43.4], [38.3, -43.4], [38.3, -36], [23.1, -36], [23.1, -7], [15.5, -7]]];
const COLUMNS = [[-41.8, -39.4], [-41.8, -30.4], [-41.8, -19.4], [-41.8, -8.4], [19.3, -39.4], [19.3, -30.4], [19.3, -19.4], [19.3, -8.6]];
const ENTRY = { x0: 24.2, x1: 37.2, z0: -42.4, z1: -37 };
const CORNER = [[28.6, -9.6], [36.2, -16.4], [37.9, -15.6], [37.9, -4.4], [35.4, -1.8], [29.2, -2.4]];   // the planted corner by Canal St

const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const inside = (x, z, r) => { let k = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) k = !k; return k; };
const circle = (x, z, r, n = 28) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]);
const lawnAt = (k, f = 1, add = 0) => { const u = (LAWN.a * f + add) * Math.cos(k), v = (LAWN.b * f + add) * Math.sin(k), s = Math.sin(LAWN.t), c = Math.cos(LAWN.t); return [LAWN.x + u * s + v * c, LAWN.z - u * c + v * s]; };
const shift = (origin) => [(UNION_STATION_TRANSIT_CENTER_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - UNION_STATION_TRANSIT_CENTER_CENTRE[1]) * 111070];

// Concrete with sawn joints: one tile is 9 m, joints every 4.5 m; seeded blotches for wear
function concrete(THREE) {
  if (typeof document === "undefined") return null;
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d");
  g.fillStyle = "#f0f0ee"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) { const r = 8 + hash(i, 3) * 46; g.fillStyle = hash(i, 4) > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(70,68,62,0.035)"; g.beginPath(); g.arc(hash(i, 1) * S, hash(i, 2) * S, r, 0, 7); g.fill(); }
  g.fillStyle = "rgba(70,70,68,0.4)"; for (const k of [0, 256]) { g.fillRect(k, 0, 2, S); g.fillRect(0, k, S, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildUnionStationTransitCenter({ THREE, origin = UNION_STATION_TRANSIT_CENTER_CENTRE, buses = true } = {}) {
  const map = concrete(THREE);
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: "ustc-" + name, color, roughness: 0.85, metalness: 0, ...extra });
  const M = {
    lanes: mat("lanes", 0xb3b1a9, { map }), paving: mat("paving", 0xb4b5b4, { map }), band: mat("paving-dark", 0x8d9092), wall: mat("wall", 0xc9c7bf), white: mat("roof-white", 0xe6e4dd),
    soffit: mat("soffit", 0x8b8e90, { roughness: 0.7, emissive: 0x8b8e90, emissiveIntensity: 0.3 }), steel: mat("steel", 0xc4c8c7, { roughness: 0.55, metalness: 0.2 }), glassRoof: mat("canopy-glass", 0x9cc3cc, { roughness: 0.5, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }),
    glass: mat("glass", 0x59717a, { roughness: 0.5, metalness: 0.2 }), light: mat("light", 0xfff3d6, { emissive: 0xffe9bd, emissiveIntensity: 0.7 }),
    grass: mat("lawn", 0x6f9a45), bed: mat("planting", 0x5b6b3a), shrub: mat("shrubs", 0xffffff, { flatShading: true }), leaf: mat("leaves", 0xffffff, { flatShading: true }), trunk: mat("trunk", 0x6a5a4a),
    bus: mat("bus", 0xe9ebec, { roughness: 0.5 }), dark: mat("dark", 0x23282c, { roughness: 0.5 }), blue: mat("table-blue", 0x2f6fc4),
  };
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, { p: [], t: [] }]));
  const tri = (k, a, b, c) => { for (const v of [a, b, c]) { S[k].p.push(...v); S[k].t.push((v[0] + v[1] * 0.7) / 9, (v[2] + v[1] * 0.7) / 9); } };
  const quad = (k, a, b, c, d) => { tri(k, a, b, c); tri(k, a, c, d); };
  // A flat-topped prism on a plan ring; top, side and underside each in its own material (null: left out)
  const prism = (ring, y0, y1, top, side = top, under = null) => {
    let area = 0; ring.forEach(([x, z], i) => { const [u, w] = ring[(i + 1) % ring.length]; area += x * w - u * z; });
    const r = area > 0 ? ring : [...ring].reverse(), v = r.map(([x, z]) => new THREE.Vector2(x, z));
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v, [])) {
      const f = (i, y) => [r[i][0], y, r[i][1]];
      if (top) tri(top, f(a, y1), f(c, y1), f(b, y1)); if (under) tri(under, f(a, y0), f(b, y0), f(c, y0));
    }
    if (side) r.forEach(([x, z], i) => { const [u, w] = r[(i + 1) % r.length]; quad(side, [x, y0, z], [x, y1, z], [u, y1, w], [u, y0, w]); });
  };
  const box = (k, x0, x1, y0, y1, z0, z1, under = null) => prism([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0, y1, k, k, under);
  // A square bar from a to b
  const bar = (k, a, b, w) => {
    const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A).normalize(), up = Math.abs(D.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const R = new THREE.Vector3().crossVectors(D, up).normalize().multiplyScalar(w / 2), U = new THREE.Vector3().crossVectors(R, D).normalize().multiplyScalar(w / 2);
    const c = (p, i) => { const s = [[1, 1], [-1, 1], [-1, -1], [1, -1]][i]; return [p[0] + R.x * s[0] + U.x * s[1], p[1] + R.y * s[0] + U.y * s[1], p[2] + R.z * s[0] + U.z * s[1]]; };
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(k, c(a, i), c(a, j), c(b, j), c(b, i)); }
  };

  // ---- The bus side ----
  prism(LANES, 0, SLAB, "lanes");
  const X0 = -45.5, X1 = 22.8, GX0 = -38, GX1 = 15.5;
  PLATFORMS.forEach(({ z0, z1 }, i) => {
    const y = SLAB + 0.16, back = z1 - 0.45, zp = back - 0.35;
    prism([[X0, z0 + 1.6], [X0 + 1.6, z0], [X1 - 1.6, z0], [X1, z0 + 1.6], [X1, z1], [X0, z1]], 0.02, y, "paving", "wall");
    if (i < 2) box("wall", GX0 + 1, GX1 - 1, y, y + 0.95, back, z1 - 0.12);                          // the low wall behind the platform
    // the glass canopy: panes tipped up toward the lane, on arms cantilevered from posts along the back
    const n = 14, w = (GX1 - GX0) / n, hi = 5.15, lo = 4.7, e = 0.12;
    for (let k = 0; k < n; k++) quad("glassRoof", [GX0 + k * w + 0.03, hi, z0 + 0.5], [GX0 + k * w + 0.03, lo, z1 - 0.2], [GX0 + (k + 1) * w - 0.03, lo, z1 - 0.2], [GX0 + (k + 1) * w - 0.03, hi, z0 + 0.5]);
    for (const [z, h] of [[z0 + 0.5, hi], [z1 - 0.2, lo]]) bar("steel", [GX0, h - e, z], [GX1, h - e, z], 0.12);
    for (let k = 0; k <= n; k++) {
      const x = Math.min(GX1 - 0.15, Math.max(GX0 + 0.15, GX0 + k * w));
      bar("steel", [x, hi - 0.24, z0 + 0.4], [x, lo - 0.24, z1 - 0.15], 0.11);
      if (k % 2) continue;
      bar("steel", [x, y, zp], [x, lo - 0.22, zp], 0.2); bar("steel", [x, 3.1, zp], [x, hi - 0.42, z0 + 1.7], 0.1);
      if (k < n) { quad("glass", [x + 0.3, y + 1.05, zp - 0.03], [x + 0.3, y + 2.5, zp - 0.03], [x + 2 * w - 0.3, y + 2.5, zp - 0.03], [x + 2 * w - 0.3, y + 1.05, zp - 0.03]); quad("glass", [x + 2 * w - 0.3, y + 1.05, zp + 0.03], [x + 2 * w - 0.3, y + 2.5, zp + 0.03], [x + 0.3, y + 2.5, zp + 0.03], [x + 0.3, y + 1.05, zp + 0.03]); }
      if (k % 4 === 2) box("steel", x + 0.9, x + 3, y + 0.42, y + 0.5, zp - 0.75, zp - 0.3, "steel"), [1.2, 2.7].forEach((u) => box("steel", x + u - 0.05, x + u + 0.05, y, y + 0.42, zp - 0.7, zp - 0.35));   // a bench
    }
  });
  // the crossing roofs: white above, a grey soffit with short lights, the edges tapering
  for (const r of ROOFS) prism(r, ROOF - 0.5, ROOF, "white", "soffit", "soffit");
  for (const [x, za, zb] of [[-43.6, -40, -8], [-40.1, -40, -8], [17.5, -34, -9], [21.1, -34, -9]]) for (let z = za; z <= zb; z += 4) prism([[x - 0.1, z - 0.55], [x + 0.1, z - 0.55], [x + 0.1, z + 0.55], [x - 0.1, z + 0.55]], ROOF - 0.56, ROOF - 0.5, null, "light", "light");
  for (const [x, z] of COLUMNS) { prism(circle(x, z, 0.42, 16), SLAB, ROOF - 0.5, null, "wall"); if (z > -35) prism(circle(x, z, 0.95, 18), SLAB + 0.16, SLAB + 0.95, "steel"); else prism(circle(x, z, 1.1, 18), SLAB, SLAB + 0.3, "wall"); }
  { // the entry building under the L-shaped roof's arm: stairs and an elevator down to the station
    const { x0, x1, z0, z1 } = ENTRY; prism([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], SLAB, ROOF - 0.5, null, "glass");
    for (const y of [SLAB + 0.15, 3.3, ROOF - 0.7]) for (const [a, b] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) bar("steel", [a[0], y, a[1]], [b[0], y, b[1]], 0.16);
    for (let k = 0; k <= 7; k++) for (const z of [z0, z1]) bar("steel", [x0 + k * (x1 - x0) / 7, SLAB, z], [x0 + k * (x1 - x0) / 7, ROOF - 0.5, z], 0.14);
    for (const x of [x0, x1]) bar("steel", [x, SLAB, (z0 + z1) / 2], [x, ROOF - 0.5, (z0 + z1) / 2], 0.14);
  }
  prism(CORNER, 0, 0.6, "bed", "wall");
  if (buses) for (const [x, z] of [[-26, -34.1], [2, -23.2]]) {
    const y = SLAB, L = 12.2, W = 1.28;
    box("bus", x, x + L, y + 0.32, y + 3.05, z - W, z + W, "dark"); box("dark", x + 1.4, x + 4.6, y + 3.05, y + 3.35, z - 0.9, z + 0.9);
    for (const s of [-1, 1]) prism([[x + 0.5, z + s * W], [x + L - 1.4, z + s * W], [x + L - 1.4, z + s * (W + 0.03)], [x + 0.5, z + s * (W + 0.03)]], y + 1.35, y + 2.5, "dark");
    prism([[x + L, z - 1.1], [x + L + 0.03, z - 1.1], [x + L + 0.03, z + 1.1], [x + L, z + 1.1]], y + 1.25, y + 2.75, "dark");
    for (const u of [2.7, 9.3]) for (const s of [-1, 1]) { const zz = z + s * (W - 0.1); for (let k = 0; k < 14; k++) { const p = (q) => [x + u + 0.5 * Math.cos(q / 14 * 2 * Math.PI), y + 0.5 + 0.5 * Math.sin(q / 14 * 2 * Math.PI), zz + s * 0.15]; const o = [x + u, y + 0.5, zz + s * 0.15]; s > 0 ? tri("dark", o, p(k), p(k + 1)) : tri("dark", o, p(k + 1), p(k)); } }
  }

  // ---- The park ----
  prism(DECK, 0, PARK, "paving", "wall");
  box("paving", -60, -46.25, 0, 0.06, -5.95, 1.75); box("paving", -58.5, -2.6, 0, 0.06, 80.6, 82.6);   // (sidewalk at the ramp's foot and by Van Buren St)
  // the edge along Van Buren St: planting sloping down to the sidewalk, and the broad steps at Clinton
  quad("bed", [-48, 0.5, 80.2], [-3, 0.5, 80.2], [-3, PARK - 0.05, 76.5], [-48, PARK - 0.05, 76.5]); box("wall", -48, -3, 0, 0.55, 80.2, 80.6);
  tri("wall", [-3, 0, 80.2], [-3, 0, 76.5], [-3, PARK - 0.05, 76.5]); tri("wall", [-3, 0, 80.2], [-3, PARK - 0.05, 76.5], [-3, 0.5, 80.2]);
  for (let k = 0; k < 14; k++) box("paving", -57.4, -48.1, 0, PARK * (14 - k) / 15, 76.5 + k * 0.36, 76.5 + (k + 1) * 0.36);
  for (const x of [-57.7, -48.1]) prism([[x, 76.5], [x + 0.3, 76.5], [x + 0.3, 81.6], [x, 81.6]], 0, 0.6, "wall");
  // the ramp up from Clinton, along the pavilion's west end
  quad("paving", [-58.4, 0.12, -2.2], [-58.4, 0.12, 1.5], [-46.2, PARK - 0.25, 1.5], [-46.2, PARK - 0.25, -2.2]); quad("wall", [-58.4, 0, -2.2], [-58.4, 0.12, -2.2], [-46.2, PARK - 0.25, -2.2], [-46.2, 0, -2.2]);
  prism([[-46.2, -4.1], [-39.6, -4.1], [-45.6, 1.5], [-46.2, 1.5]], 0, PARK - 0.25, "paving", "wall");
  box("wall", -58.4, -46.2, 0, 1.1, -2.6, -2.25);
  // darker arcs in the paving round the lawn's north end
  for (const add of [6.4, 9.2, 12]) { const N = 30, a0 = -0.42, a1 = 1.08; for (let i = 0; i < N; i++) { const q = (k, d) => { const [x, z] = lawnAt(a0 + (a1 - a0) * k / N, 1, add + d); return [x, PARK + 0.035, z]; }; const c = [q(i, 0), q(i + 1, 0), q(i + 1, 1.2), q(i, 1.2)]; if (c.every(([x, , z]) => inside(x, z, DECK) && x < -5.2 && !inside(x, z, BEDS[0]) && !inside(x, z, PAVILION))) quad("band", c[0], c[1], c[2], c[3]); } }
  // the lawn, and the low seat wall and planting along its edges (open to the path on the west)
  prism(Array.from({ length: 72 }, (_, i) => lawnAt(i / 72 * 2 * Math.PI)), PARK, PARK + 0.12, "grass", "wall");
  const rim = (k0, k1, d0, d1, h, top, side) => { const N = 28, r = []; for (let i = 0; i <= N; i++) r.push(lawnAt(k0 + (k1 - k0) * i / N, 1, d0)); for (let i = N; i >= 0; i--) r.push(lawnAt(k0 + (k1 - k0) * i / N, 1, i === 0 || i === N ? d0 + 0.15 : d1)); prism(r, PARK, PARK + h, top, side); return r; };
  rim(-0.35, 2.75, 0.05, 0.5, 0.5, "wall"); rim(2.95, 4.35, 0.05, 0.5, 0.5, "wall");
  const crescents = [rim(-0.3, 1.45, 0.6, 3.6, 0.35, "bed", "wall"), rim(2.95, 4.3, 0.6, 3.8, 0.35, "bed", "wall")];
  for (const b of BEDS) prism(b, PARK, PARK + 0.42, "bed", "wall");
  for (const [x, z, r] of ROUNDS) { prism(circle(x, z, r), PARK, PARK + 0.5, "paving", "wall"); }
  box("blue", -11.8, -9.1, PARK + 1.2, PARK + 1.26, 52.2, 53.7, "blue"); box("dark", -10.8, -10.1, PARK + 0.5, PARK + 1.2, 52.6, 53.3);
  prism(circle(...VENT), PARK, PARK + 3, "glass", "steel"); for (let i = -1; i <= 1; i++) { const h = Math.sqrt(VENT[2] ** 2 - (i * 1.3) ** 2) - 0.1; bar("steel", [VENT[0] + i * 1.3, PARK + 3.04, VENT[1] - h], [VENT[0] + i * 1.3, PARK + 3.04, VENT[1] + h], 0.12); }
  // tables on the round terrace west of the lawn, and on the north plaza
  for (let i = 0; i < 17; i++) { const a = i * 2.4, r = 1.6 + i * 0.36, [x, z] = i < 13 ? [-44.4 + r * Math.cos(a) * 1.05, 29.4 + r * Math.sin(a)] : [-17 + (i - 13) * 3.4, 11.4 + hash(i, 9)]; prism(circle(x, z, 0.42, 10), PARK + 0.7, PARK + 0.75, "white", "white", "white"); bar("dark", [x, PARK, z], [x, PARK + 0.7, z], 0.08); for (const s of [-1, 1]) box("dark", x + s * 0.8 - 0.2, x + s * 0.8 + 0.2, PARK, PARK + 0.46, z - 0.2, z + 0.2); }
  // the pavilion: a glass front curving round the plaza, a solid back to the bus lanes, equipment on its white roof
  const PR = PARK + 4.1; prism(PAVILION, 0, PR - 0.55, null, "wall"); prism(PAVILION, PR - 0.55, PR, "white", "white");
  for (let i = 3; i < 11; i++) { const a = PAVILION[i], b = PAVILION[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * 0.05, nz = (b[0] - a[0]) / l * 0.05, s = nz < 0 ? -1 : 1, q = (p, y) => [p[0] + nx * s, y, p[1] + nz * s]; quad("glass", q(b, PARK + 0.2), q(a, PARK + 0.2), q(a, PR - 0.75), q(b, PR - 0.75)); for (const f of [0.33, 0.67, 1]) { const m = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; bar("steel", q(m, PARK + 0.05), q(m, PR - 0.6), 0.14); } }
  for (const [x, z, w, d, h] of [[-31, -2.4, 3.2, 2.6, 1.3], [-17.6, -1.6, 2.4, 2.4, 1.4], [-24, -1.8, 4.6, 2.2, 0.7], [-7, -3.8, 7, 1.6, 0.6]]) box("steel", x - w / 2, x + w / 2, PR, PR + h, z - d / 2, z + d / 2);

  const group = new THREE.Group(), counts = { triangles: 0, materials: 0, instances: 0 }; group.name = "union-station-transit-center";
  const used = new Set();
  for (const [k, s] of Object.entries(S)) {
    if (!s.p.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, M[k]); m.name = "ustc-" + k; group.add(m); counts.triangles += s.p.length / 9; used.add(k);
  }
  // planting: shrubs over the planted areas, and the trees
  const o = new THREE.Object3D(), col = new THREE.Color();
  const instanced = (name, geo, k, list, tint) => { const m = new THREE.InstancedMesh(geo, M[k], list.length); m.name = "ustc-" + name; list.forEach(([x, y, z, sx, sy, r], i) => { o.position.set(x, y, z); o.rotation.set(0, r, 0); o.scale.set(sx, sy, sx); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (tint) m.setColorAt(i, tint(i)); }); group.add(m); counts.triangles += (geo.index ? geo.index.count : geo.attributes.position.count) / 3 * list.length; counts.instances += list.length; used.add(k); };
  const shrubs = [], put = (ring, y, step, k0) => { for (let i = 0, x = -58; x < 40; x += step) for (let z = -20; z < 80; z += step, i++) { const px = x + hash(i, k0) * step * 0.8, pz = z + hash(i, k0 + 1) * step * 0.8; if (![0.9, -0.9].every((d) => inside(px + d, pz, ring) && inside(px, pz + d, ring))) continue; if (ROUNDS.some(([a, b, r]) => Math.hypot(px - a, pz - b) < r + 1) || Math.hypot(px - VENT[0], pz - VENT[1]) < VENT[2] + 1) continue; const s = 0.55 + hash(i, k0 + 2) * 0.5; shrubs.push([px, y + s * 0.3, pz, s, s * 0.8, hash(i, k0 + 3) * 6]); } };
  BEDS.forEach((b, i) => put(b, PARK + 0.42, 1.75, 10 + i * 5)); crescents.forEach((b, i) => put(b, PARK + 0.35, 1.4, 40 + i * 5)); put(CORNER, 0.6, 1.6, 60);
  for (let i = 0; i < 74; i++) { const f = 0.12 + 0.7 * hash(i, 65), s = 0.45 + hash(i, 66) * 0.4; shrubs.push([-46.8 + i * 0.58, PARK - f * (PARK - 0.5) + s * 0.25, 76.5 + f * 3.7, s, s * 0.8, i]); }   // (the slope by Van Buren St)
  instanced("shrubs", new THREE.IcosahedronGeometry(1, 0), "shrub", shrubs, (i) => col.setHSL(0.2 + hash(i, 71) * 0.1, 0.3 + hash(i, 72) * 0.18, 0.24 + hash(i, 73) * 0.14).clone());
  const trees = [...TREES.map(([x, z], i) => [x, PARK + 0.42, z, 4.4 + hash(i, 81) * 2]), [33.6, 0.6, -8.4, 5.4]], trunks = [], crowns = [];
  trees.forEach(([x, y, z, h], i) => { trunks.push([x, y + h * 0.25, z, 1, h * 0.5, 0]); for (let k = 0; k < 4; k++) { const a = k * 2.1 + i, r = k ? h * 0.17 : 0, s = h * (k ? 0.21 : 0.27) * (0.9 + hash(i, 90 + k) * 0.25); crowns.push([x + r * Math.cos(a), y + h * (k ? 0.55 + 0.08 * k : 0.72), z + r * Math.sin(a), s, s * 1.05, a]); } });
  instanced("trunks", new THREE.CylinderGeometry(0.08, 0.12, 1, 6, 1, true), "trunk", trunks);
  instanced("crowns", new THREE.IcosahedronGeometry(1, 1), "leaf", crowns, (i) => col.setHSL(0.25 + hash(i >> 2, 95) * 0.04, 0.36 + hash(i, 96) * 0.08, 0.27 + hash(i, 97) * 0.09).clone());
  counts.materials = used.size; group.userData.counts = counts;
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  return group;
}

const place = (rings, origin) => { const [ox, oz] = shift(origin); return rings.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz])); };
// The ground the model covers, as flat rings [x, z, x, z, ...] round origin: no street trees or city-layer boxes there
export function unionStationTransitCenterSite(origin = UNION_STATION_TRANSIT_CENTER_CENTRE) {
  return place([[[-60, -43.4], [38.4, -43.4], [38.4, -6], [4.8, -6], [4.8, -0.9], [-4.7, -0.9], [-3, 80.6], [-58.5, 80.6], [-60, -6]]], origin);
}
// The city layer's boxes it replaces: OpenStreetMap's bus canopies (drawn as one solid block) and the park's pavilion. Not the BMO Tower
export function unionStationTransitCenterBuildingFootprints(origin = UNION_STATION_TRANSIT_CENTER_CENTRE) {
  return place([[[-60, -43.4], [38.4, -43.4], [38.4, -6], [-60, -6]], [[-47, -6], [4.8, -6], [4.8, -0.9], [-4.7, 7], [-47, 7]]], origin);
}
