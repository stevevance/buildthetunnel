/*
 * Clinton station on the CTA's Green and Pink Lines, over Lake St at Clinton St, Chicago (540 W Lake St). The elevated station as it
 * stands in 2026: two side platforms on the 1909 structure, the canopies over them (the east ends keep the 1909 ones), the 1996 glass
 * and steel mezzanine under the tracks, its street stairs, escalator and elevator, the two platform stairs in glass boxes, and the two
 * long ramps in green barrel roofs. For Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round CLINTON_LAKE_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from
 * "origin". y = 0 is street level, about 181.0 m NAVD88.
 *
 * MEASURED
 *   - Plan: OpenStreetMap (platforms 193683942 and 193683943, canopies 1501510107 and 1501510108, mezzanine relation 13663061, elevator
 *     1501510084, stairs, escalator and ramps, tracks 59341809 and 59341810). OpenStreetMap lies about 1.5 m north and 1 m west of the
 *     LiDAR and the 2025 aerial here; the model keeps OpenStreetMap's frame, so it fits its neighbors and the basemap.
 *   - Heights: 2022 Cook County LiDAR. Top of rail 10.9 to 11.6 m, platforms 1 m higher, canopies 15.3 to 15.7 m, elevator 16.3 m, ramp roofs
 *     15.6 down to about 9.6 m, the street stairs' and escalator's roofs.
 *   - Bents: the cross girders' marks in Cook County's 2025 aerial, 8 of the 10 (the two end ones are assumed).
 * SCALED FROM PHOTOS (10% or so): the mezzanine's floor (5.95 m), glass walls, trusses, canopy arms, girder depths, stair landings.
 * ASSUMED: columns' distance from the tracks, end bents, brackets under the ramps, inside of the mezzanine, windbreaks' places, wear.
 * LEFT OUT: signs, lettering, trains, people, and the girder bridge over Metra's tracks east of x 21.9, where the platforms end.
 *
 * Sources, notes and the check's counts: clinton-lake-station.md.
 *
 *   import { buildClintonLakeStation } from "./clinton-lake-station.js";
 *   scene.add(buildClintonLakeStation({ THREE, origin }));          // needs a browser: the textures are painted on canvases
 */
export const CLINTON_LAKE_STATION_CENTRE = [-87.641332, 41.885705];
export const CLINTON_LAKE_STATION_BBOX = [-87.642685, 41.885458, -87.641061, 41.885955];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const lerp = (t) => (x) => { let i = 1; while (i < t.length - 1 && x > t[i][0]) i++; const [a, b] = [t[i - 1], t[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
const shift = (o) => [(CLINTON_LAKE_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - CLINTON_LAKE_STATION_CENTRE[1]) * KY];

// The mezzanine as OpenStreetMap outlines it (relation 13663061, outer way 1020403499)
const MEZZ = [[-8.84, -11.51], [-8.86, -6.86], [-10.53, -6.86], [-10.43, 3.5], [-8.3, 3.49], [-8.31, 9.59], [8.49, 9.54], [8.49, 10.51], [13.48, 10.5],
  [13.48, 8.15], [10.38, 8.16], [10.37, 5.01], [8.17, 5.02], [8.16, 2.75], [10.38, 2.74], [10.35, -6.23], [7.98, -6.23], [7.97, -8.81], [4.11, -8.8], [4.1, -11.4],
  [1.22, -11.38], [1.23, -8.7], [-5.71, -8.67], [-5.72, -11.56]];
// The one building this model replaces on the basemap: OpenStreetMap relation 13663061. Closed rings of local metres round "origin".
export function clintonLakeStationBuildingFootprints(origin = CLINTON_LAKE_STATION_CENTRE) {
  const [sx, sz] = shift(origin); return [[...MEZZ, MEZZ[0]].flatMap(([x, z]) => [+(x + sx).toFixed(2), +(z + sz).toFixed(2)])];
}

const WEST = -111.5, EAST = 21.9;                                            // the platforms' ends
const AXIS = [[-119, -1.2], [-94, -1.22], [22, -1.65]];                      // midway between the tracks, z
const RAIL = [[-112, 10.9], [-60, 10.9], [-36, 10.96], [-14, 11.14], [-1, 11.21], [6, 11.33], [12, 11.46], [18, 11.56], [22, 11.58]];   // top of rail
const axis = lerp(AXIS), rail = lerp(RAIL), KNOTS = [...new Set([...AXIS, ...RAIL].map((p) => p[0]))];
const TRACK = 1.85, INNER = 3.35, OUTER = 6.6, PLAT = 1.0;                   // from the axis: tracks, platforms' edges; the platforms' height over the rail
const BENTS = [-109.5, -97.5, -80.6, -63.9, -50.2, -33.5, -21.3, -7.5, 9.6, 18.6];
const CAN = { w: -100.7, joint: -14.9, e: 16.8 };                            // the canopies: 1996 to the west of the joint, 1909 to the east
const FLOOR = 5.95;                                                          // the mezzanine's floor
const RAMP = { e: -10.6, w: -89.2, end: -94.6, off: 8.75, half: 1.15, wall: 2.2, rise: 1.4 };
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildClintonLakeStation({ THREE, origin = CLINTON_LAKE_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "clinton-lake-station";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

  /* ---- textures ---- */
  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const speck = (g, w, h, n, seed, rgb, a, r) => { for (let i = 0; i < n; i++) { g.fillStyle = "rgba(" + rgb + "," + a * rnd(i, seed) + ")"; g.beginPath(); g.ellipse(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, (0.2 + rnd(i, seed + 3)) * r * w, (0.2 + rnd(i, seed + 4)) * r * h, 0, 0, 7); g.fill(); } };
  // corrugated metal, 8 ribs to the tile
  const ribs = (base, dark, light, rust = 0) => tex(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.fillStyle = dark; g.fillRect(i * 32, 0, 9, h); g.fillStyle = light; g.fillRect(i * 32 + 15, 0, 9, h); }
    speck(g, w, h, 40, 3, "255,255,255", 0.09, 0.12); speck(g, w, h, 30, 9, "30,50,48", 0.1, 0.1);
    if (rust) { speck(g, w, h, 170, 21, "142,86,38", 0.42, 0.1); for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(118,64,26," + (0.25 + 0.4 * rnd(i, 5)) + ")"; g.fillRect(i * 32 + 2, 0, 8, h); } }
  });
  const wear = (base, seed) => tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 80, seed, "255,250,238", 0.13, 0.06); speck(g, w, h, 80, seed + 7, "92,70,46", 0.11, 0.05); });
  // riveted plate girders, painted cream: four panels between stiffeners
  const plate = tex(512, 128, (g, w, h) => {
    g.fillStyle = "#e0cda4"; g.fillRect(0, 0, w, h); speck(g, w, h, 50, 31, "255,246,224", 0.25, 0.08); speck(g, w, h, 30, 41, "120,84,48", 0.13, 0.06);
    for (let i = 0; i < 4; i++) { g.fillStyle = "#c3ad82"; g.fillRect(i * 128, 0, 9, h); g.fillStyle = "#f0e2c2"; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = "rgba(110,80,48,.55)"; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); } }
    const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "rgba(94,62,34,.35)"); q.addColorStop(0.14, "rgba(94,62,34,0)"); q.addColorStop(0.8, "rgba(140,84,40,0)"); q.addColorStop(1, "rgba(140,84,40,.4)"); g.fillStyle = q; g.fillRect(0, 0, w, h);
  });
  // weathered platform planks, 8 to the tile, laid across the platform
  const planks = tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = 128 + rnd(i, 61) * 34; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.84 | 0) + "," + (v * 0.68 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#59493a"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(60,46,34,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });
  const grating = tex(64, 64, (g, w, h) => { g.fillStyle = "#8f8a7e"; g.fillRect(0, 0, w, h); g.fillStyle = "#5e5a52"; for (let i = 0; i < 8; i++) g.fillRect(0, i * 8, w, 3); });
  // the elevator's white panels, in a grid of flush ribs
  const panels = tex(256, 256, (g, w, h) => { g.fillStyle = "#e4e5e1"; g.fillRect(0, 0, w, h); speck(g, w, h, 40, 71, "120,122,116", 0.12, 0.1); g.fillStyle = "#b9bcb8"; for (let i = 0; i < 2; i++) { g.fillRect(i * 128, 0, 7, h); g.fillRect(0, i * 128, w, 7); } g.fillStyle = "#f6f6f3"; for (let i = 0; i < 2; i++) { g.fillRect(i * 128 + 7, 0, 4, h); g.fillRect(0, i * 128 + 7, w, 4); } });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  mat("green-roof", 0xffffff, ribs("#348d87", "#256f6b", "#4ba199"), 1.6); mat("rusty-roof", 0xffffff, ribs("#4f9a8c", "#5d6a50", "#6fae9d", 1), 1.6);
  mat("under-roof", 0xffffff, ribs("#d8d3c2", "#b9b3a1", "#e8e4d6"), 1.6);
  mat("green", 0x2f8f80); mat("white", 0xffffff, wear("#e6e3d6", 81)); mat("cream", 0xffffff, wear("#dcc79c", 91)); mat("plate", 0xffffff, plate, 5.6);
  mat("dark-steel", 0xffffff, wear("#8c7b60", 101));
  mat("glass", 0xa9c9c6, null, 1, { transparent: true, opacity: 0.42, depthWrite: false, roughness: 0.6, ...TWO }); mat("skylight", 0x50646a, null, 1, { transparent: true, opacity: 0.68, roughness: 0.6, ...TWO });
  mat("mesh", 0xd9d8cc, null, 1, { transparent: true, opacity: 0.6, depthWrite: false, ...TWO });
  mat("planks", 0xffffff, planks, 1.6); mat("tactile", 0x4aa9cf); mat("ties", 0xffffff, wear("#66574a", 111)); mat("rail", 0x9a8d82); mat("third", 0xb1a793); mat("grating", 0xffffff, grating, 1);
  mat("concrete", 0xffffff, wear("#c4bba8", 121), 1.5); mat("panel", 0xffffff, panels, 1.9); mat("tread", 0x5c5650); mat("floor", 0x8f8b84); mat("fixture", 0xc9c9c2); mat("door", 0x5f6b6b);

  /* ---- two ways of drawing: merged quads with textures laid out in metres, and one instanced box per material ---- */
  const G = {}, I = {};
  const quad = (m, a, b, c, d, out, uv) => {                                                       // corners in order round the edge; "out" is roughly the way it faces
    const g = (G[m] ??= { p: [], n: [], u: [] }), n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(), flip = n.dot(out) < 0, s = M[m].userData.metres; if (flip) n.negate();
    const L = a.distanceTo(b) / s, H = a.distanceTo(d) / s, U = uv ?? [[0, 0], [L, 0], [L, H], [0, H]], Q = [a, b, c, d];
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { g.p.push(Q[i].x, Q[i].y, Q[i].z); g.n.push(n.x, n.y, n.z); g.u.push(...U[i]); }
  };
  const put = (m, mx) => (I[m] ??= []).push(mx);
  const box = (m, x0, x1, y0, y1, z0, z1) => put(m, new THREE.Matrix4().makeScale(x1 - x0, y1 - y0, z1 - z0).setPosition((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  const post = (m, x, z, y0, y1, w, d = w) => box(m, x - w / 2, x + w / 2, y0, y1, z - d / 2, z + d / 2);
  const bar = (m, a, b, w, h = w) => {                                                             // a box from a to b, w wide and h high
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const side = Math.abs(d.y) > 0.999 ? V(0, 0, 1) : d.clone().cross(UP).normalize(), top = side.clone().cross(d);
    put(m, new THREE.Matrix4().makeBasis(d.multiplyScalar(L), top.multiplyScalar(h), side.multiplyScalar(w)).setPosition(a.clone().add(b).multiplyScalar(0.5)));
  };
  // a sheet of thickness t hung under the four corners a, b, c, d; ribs run from a to d
  const sheet = (top, under, edge, a, b, c, d, t, ends = [1, 1, 1, 1]) => {
    const lo = (p) => V(p.x, p.y - t, p.z), Q = [a, b, c, d], mid = a.clone().add(c).multiplyScalar(0.5);
    quad(top, a, b, c, d, UP); quad(under, lo(a), lo(b), lo(c), lo(d), V(0, -1, 0));
    for (let i = 0; i < 4; i++) if (ends[i]) { const p = Q[i], q = Q[(i + 1) % 4]; quad(edge, p, q, lo(q), lo(p), p.clone().add(q).multiplyScalar(0.5).sub(mid)); }
  };

  /* ---- along the line: P(x, off, up) is "off" south of the axis and "up" from the top of rail ---- */
  const P = (x, off, up = 0) => V(x, rail(x) + up, axis(x) + off);
  const cuts = (x0, x1) => [x0, ...KNOTS.filter((k) => k > x0 + 0.05 && k < x1 - 0.05).sort((a, b) => a - b), x1];
  const sweep = (m, x0, x1, off, w, up0, up1, faces = [1, 1, 1, 1], ends = true) => {              // a rectangular section; its faces: bottom, south, top, north
    const xs = cuts(x0, x1), s = M[m].userData.metres, ring = (x) => [P(x, off - w / 2, up0), P(x, off + w / 2, up0), P(x, off + w / 2, up1), P(x, off - w / 2, up1)], out = [V(0, -1, 0), V(0, 0, 1), V(0, 1, 0), V(0, 0, -1)];
    for (let i = 1; i < xs.length; i++) { const A = ring(xs[i - 1]), B = ring(xs[i]), u0 = xs[i - 1] / s, u1 = xs[i] / s; for (let k = 0; k < 4; k++) if (faces[k]) { const j = (k + 1) % 4, f = k === 3, v = m === "plate" ? 1 : A[k].distanceTo(A[j]) / s; quad(m, A[k], B[k], B[j], A[j], out[k], [[u0, f ? v : 0], [u1, f ? v : 0], [u1, f ? 0 : v], [u0, f ? 0 : v]]); } }
    if (ends) for (const [x, o] of [[x0, -1], [x1, 1]]) quad(m, ...ring(x), V(o, 0, 0));
  };
  const girder = (x0, x1, off, up0, up1, fl = 0.32) => { sweep("plate", x0, x1, off, 0.06, up0 + 0.04, up1 - 0.04, [0, 1, 0, 1]); sweep("cream", x0, x1, off, fl, up0, up0 + 0.05); sweep("cream", x0, x1, off, fl, up1 - 0.05, up1); };

  /* ---- tracks ---- */
  for (let x = WEST + 0.3, i = 0; x < EAST - 0.15; x += 0.62, i++) for (const s of [-1, 1]) bar("ties", P(x, s * (TRACK - 1.2), -0.27), P(x, s * (TRACK + 1.2 + (i % 6 ? 0 : 0.12)), -0.27), 0.21, 0.2);
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { sweep("rail", WEST, EAST, s * TRACK + r, 0.13, -0.17, -0.13); sweep("rail", WEST, EAST, s * TRACK + r, 0.07, -0.13, 0, [0, 1, 1, 1]); }
    for (const r of [-1.03, 1.0]) sweep("ties", WEST, EAST, s * TRACK + s * r, 0.15, -0.17, -0.02);
    sweep("third", WEST + 0.4, EAST - 0.4, s * (TRACK + 1.2), 0.12, -0.02, 0.13);
  }
  sweep("grating", WEST, EAST, 0, 1.3, -0.17, -0.1);                                                // the walkway between the tracks

  /* ---- the 1909 structure ---- */
  for (const s of [-1, 1]) {
    girder(WEST, EAST, s * 3.52, -1.45, 0.62);                                                       // the deep girders beside the tracks, their tops just under the platforms' edges
    girder(WEST, EAST, s * 0.98, -1.2, -0.4, 0.26);
    girder(WEST, EAST, s * (OUTER - 0.12), PLAT - 1.05, PLAT - 0.24, 0.24);                          // the platforms' outer girders
  }
  for (let x = WEST + 1.1; x < EAST - 0.6; x += 2.05) for (const s of [-1, 1]) bar("cream", P(x, s * 3.2, PLAT - 0.3), P(x, s * (OUTER - 0.05), PLAT - 0.3), 0.12, 0.13);   // joists under the platforms
  for (const [i, x] of BENTS.entries()) {
    if (i) { const a = BENTS[i - 1], n = Math.round((x - a) / 3.3), h = (x - a) / n; for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const f = (k % 2 ? 1 : -1) * s; bar("dark-steel", P(a + k * h + 0.2, s * 2.25 - f * 1.1, -1.3), P(a + (k + 1) * h - 0.2, s * 2.25 + f * 1.1, -1.3), 0.1, 0.08); } }
    const y = rail(x), z = axis(x), lo = y - 1.95, hi = y - 0.72, e = OUTER + 0.1;                   // a cross girder on two columns
    for (const s of [-1, 1]) quad("plate", V(x + s * 0.03, lo + 0.03, z - e), V(x + s * 0.03, lo + 0.03, z + e), V(x + s * 0.03, hi - 0.03, z + e), V(x + s * 0.03, hi - 0.03, z - e), V(s, 0, 0), [[0, 0], [2.4, 0], [2.4, 1], [0, 1]]);
    for (const u of [lo, hi - 0.06]) box("cream", x - 0.2, x + 0.2, u, u + 0.06, z - e, z + e);
    for (const s of [-1, 1]) {
      const c = z + s * (OUTER - 0.15), in1 = c - s * 1.5;
      post("concrete", x, c, -0.1, 0.55, 0.95); post("concrete", x, c, 0.55, 0.85, 0.75);
      for (const q of [-1, 1]) post("cream", x + q * 0.17, c, 0.85, lo, 0.07, 0.42); post("cream", x, c, 0.85, lo, 0.28, 0.07);   // the column: an H of plates
      if (lo > FLOOR + 3 && (x < -11 || x > 11)) bar("cream", V(x, lo - 1.5, c - s * 0.1), V(x, lo - 0.02, in1), 0.12, 0.18);    // its knee brace, left off inside the mezzanine
      post("cream", x, z + s * (OUTER - 0.12), hi, y + PLAT - 1.05, 0.3, 0.2);                      // a stub up to the platform's outer girder
    }
  }

  /* ---- the platforms ---- */
  for (const s of [-1, 1]) {
    const inB = INNER + 0.62, mid = (inB + OUTER) / 2;
    sweep("planks", WEST, EAST, s * mid, OUTER - inB, PLAT - 0.16, PLAT); sweep("tactile", WEST, EAST, s * (INNER + 0.31), 0.62, PLAT - 0.16, PLAT + 0.012, [1, 1, 1, 1]);
  }
  // railings of white mesh under a green handrail, broken where the ramps and stairs come in
  const rails = (s, x0, x1) => {
    const off = s * (OUTER - 0.12), n = Math.max(1, Math.round((x1 - x0) / 2.29)), h = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) bar("white", P(x0 + i * h, off, PLAT), P(x0 + i * h, off, PLAT + 1.08), 0.06);
    const xs = cuts(x0, x1); for (let i = 1; i < xs.length; i++) { const [a, b] = [xs[i - 1], xs[i]]; quad("mesh", P(a, off, PLAT + 0.1), P(b, off, PLAT + 0.1), P(b, off, PLAT + 1.0), P(a, off, PLAT + 1.0), V(0, 0, s)); bar("green", P(a, off, PLAT + 1.1), P(b, off, PLAT + 1.1), 0.06); }
  };
  rails(-1, WEST + 0.05, -94.6); rails(-1, -90.6, -15.9); rails(-1, -12, EAST - 0.05); rails(1, WEST + 0.05, -94.6); rails(1, -90.6, -15.8); rails(1, -11.4, 10); rails(1, 13.8, EAST - 0.05);
  for (const s of [-1, 1]) for (const [x, o] of [[WEST + 0.05, -1], [EAST - 0.05, 1]]) {              // across the platforms' ends
    quad("mesh", P(x, s * (INNER + 0.4), PLAT + 0.1), P(x, s * (OUTER - 0.12), PLAT + 0.1), P(x, s * (OUTER - 0.12), PLAT + 1.0), P(x, s * (INNER + 0.4), PLAT + 1.0), V(o, 0, 0)); bar("green", P(x, s * (INNER + 0.4), PLAT + 1.1), P(x, s * (OUTER - 0.12), PLAT + 1.1), 0.06); bar("white", P(x, s * (INNER + 0.4), PLAT), P(x, s * (INNER + 0.4), PLAT + 1.08), 0.06);
  }

  /* ---- the canopies: corrugated green metal on white steel ---- */
  const canopy = (x0, x1, prof) => { for (const s of [-1, 1]) { const xs = cuts(x0, x1); for (let i = 1; i < xs.length; i++) for (let k = 1; k < prof.length; k++) { const [a, b] = [prof[k - 1], prof[k]], [p, q] = [xs[i - 1], xs[i]];
    sheet("green-roof", "under-roof", "green", P(p, s * a[0], a[1]), P(q, s * a[0], a[1]), P(q, s * b[0], b[1]), P(p, s * b[0], b[1]), 0.07, [k === 1, i === xs.length - 1, k === prof.length - 1, i === 1]); } } };
  // 1996, west of the joint: a curve that falls at the back, on tapered arms from posts along the platform's back edge
  const NEW = [[7.05, 3.6], [6.6, 3.98], [5.9, 4.28], [5.0, 4.46], [4.1, 4.56], [3.2, 4.6]];
  canopy(CAN.w, CAN.joint, NEW);
  const NB = 19, bay = (CAN.joint - CAN.w - 1.2) / NB;
  for (let i = 0; i <= NB; i++) for (const s of [-1, 1]) {
    const x = CAN.w + 0.6 + i * bay, a = OUTER - 0.32;
    bar("white", P(x, s * a, PLAT - 0.1), P(x, s * a, 3.98), 0.2, 0.26); bar("white", P(x, s * (a + 0.1), 3.6), P(x, s * 5.2, 3.88), 0.1, 0.34); bar("white", P(x, s * 5.2, 3.9), P(x, s * 3.95, 4.02), 0.1, 0.2);
    if (i % 2 && i < NB) { const c = P(x + bay / 2, s * 5.1, 3.98); box("fixture", c.x - 0.9, c.x + 0.9, c.y - 0.06, c.y + 0.06, c.z - 0.13, c.z + 0.13); }
  }
  for (const s of [-1, 1]) { for (const [o, u] of [[3.7, 4.27], [4.6, 4.2], [5.6, 4.06]]) sweep("white", CAN.w + 0.1, CAN.joint - 0.1, s * o, 0.1, u, u + 0.16, [1, 1, 0, 1]); sweep("white", CAN.w + 0.3, CAN.joint - 0.1, s * (OUTER - 0.32), 0.14, 3.2, 3.38); }
  // 1909, east of it: a flatter arch on posts whose heads bend over as goosenecks, with a latticed beam between them
  const OLD = [[7.0, 3.72], [6.3, 3.9], [5.3, 4.03], [4.2, 4.08], [3.15, 4.02]];
  canopy(CAN.joint + 0.06, CAN.e, OLD);
  // the step between the two roofs, closed by a green upstand
  { const hi = lerp(NEW.slice().reverse()), lo = lerp(OLD.slice().reverse()), o = [6.95, 6.3, 5.6, 4.9, 4.1, 3.22], x = CAN.joint + 0.03; for (const s of [-1, 1]) for (let i = 1; i < o.length; i++) for (const f of [-1, 1]) { const X = x + f * 0.02, y = rail(x), z = (v) => axis(x) + s * v, a = o[i - 1], b = o[i], bot = (v) => y + lo(v) - 0.05, top = (v) => y + Math.max(hi(v) - 0.03, lo(v) - 0.03); quad("green", V(X, bot(a), z(a)), V(X, bot(b), z(b)), V(X, top(b), z(b)), V(X, top(a), z(a)), V(f, 0, 0)); } }
  const OB = 7, ob = (CAN.e - CAN.joint - 1.4) / OB, OX = Array.from({ length: OB + 1 }, (_, i) => CAN.joint + 0.7 + i * ob), goose = Array.from({ length: 6 }, (_, k) => { const t = k / 5 * Math.PI / 2; return [OUTER - 0.32 - 1.7 * (1 - Math.cos(t)), 2.55 + 1.2 * Math.sin(t)]; });
  for (const s of [-1, 1]) {
    for (const [i, x] of OX.entries()) {
      bar("white", P(x, s * (OUTER - 0.32), PLAT - 0.1), P(x, s * (OUTER - 0.32), 3.72), 0.2, 0.2); for (let k = 1; k < 6; k++) bar("white", P(x, s * goose[k - 1][0], goose[k - 1][1]), P(x, s * goose[k][0], goose[k][1]), 0.09, 0.14); bar("white", P(x, s * (OUTER - 0.2), 3.72), P(x, s * 3.35, 3.86), 0.1, 0.14);
      if (i < OB) { const n = 6, h = ob / n; for (let k = 0; k < n; k++) for (const f of [0, 1]) bar("white", P(x + k * h, s * (OUTER - 0.32), f ? 3.05 : 3.5), P(x + (k + 1) * h, s * (OUTER - 0.32), f ? 3.5 : 3.05), 0.03, 0.06); if (i % 2) { const c = P(x + ob / 2, s * 4.9, 3.62); box("fixture", c.x - 0.9, c.x + 0.9, c.y - 0.06, c.y + 0.06, c.z - 0.13, c.z + 0.13); } }
    }
    for (const u of [3.0, 3.5]) sweep("white", CAN.joint + 0.5, CAN.e - 0.5, s * (OUTER - 0.32), 0.08, u, u + 0.06);
    for (const o of [3.6, 4.5, 5.5]) sweep("white", CAN.joint + 0.2, CAN.e - 0.2, s * o, 0.08, 3.86, 3.95, [1, 1, 0, 1]);
  }

  /*
   * ---- a covered way: floor and roof given as lines of [distance, height], with walls between them ----
   * at(s, t, y) turns distance along it, distance across it and height into a point. sides: glass, mesh or none; "deep" is the
   * stringers' depth; mull is the spacing of the walls' uprights; brace the spacing of the white truss diagonals.
   */
  const way = ({ at, floor, roof, half, side = "glass", mull = 1.0, brace = 0, deep = 0.34, roofMat = "green-roof", ends = [0, 0], frame = "green", steps = true, eave = 0.12 }) => {
    const F = lerp(floor), R = roof && lerp(roof), a = floor[0][0], b = floor.at(-1)[0], up = V(0, 1, 0), out = (t) => at(0, t, 0).sub(at(0, 0, 0)).normalize();
    for (let i = 1; i < floor.length; i++) {
      const [p, q] = [floor[i - 1], floor[i]], flat = Math.abs(p[1] - q[1]) < 0.05 || !steps;
      for (const t of [-half, half]) bar("white", at(p[0], t, p[1] - deep / 2 + 0.12), at(q[0], t, q[1] - deep / 2 + 0.12), 0.12, deep);
      if (flat) sheet("floor", "white", "white", at(p[0], -half + 0.06, p[1]), at(q[0], -half + 0.06, q[1]), at(q[0], half - 0.06, q[1]), at(p[0], half - 0.06, p[1]), 0.14);
      else { const n = Math.round(Math.abs(p[1] - q[1]) / 0.172); for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, s = p[0] + (q[0] - p[0]) * f, y = p[1] + (q[1] - p[1]) * f; bar("tread", at(s, -half + 0.07, y), at(s, half - 0.07, y), Math.abs(q[0] - p[0]) / n + 0.03, 0.06); }
        quad("white", at(p[0], -half + 0.06, p[1] - 0.2), at(q[0], -half + 0.06, q[1] - 0.2), at(q[0], half - 0.06, q[1] - 0.2), at(p[0], half - 0.06, p[1] - 0.2), V(0, -1, 0)); }
      for (const t of [-half + 0.14, half - 0.14]) bar("green", at(p[0], t, p[1] + 0.92), at(q[0], t, q[1] + 0.92), 0.05);
    }
    if (!R) return;
    for (let i = 1; i < roof.length; i++) { const [p, q] = [roof[i - 1], roof[i]], e = half + eave; sheet(roofMat, roofMat === "skylight" ? "skylight" : "under-roof", frame, at(p[0], -e, p[1]), at(q[0], -e, q[1]), at(q[0], e, q[1]), at(p[0], e, p[1]), 0.07, [1, i === roof.length - 1, 1, i === 1]);
      if (roofMat === "skylight") { const n = Math.max(1, Math.round((q[0] - p[0]) / 0.95)); for (let k = 0; k <= n; k++) { const s = p[0] + (q[0] - p[0]) * k / n, y = p[1] + (q[1] - p[1]) * k / n + 0.045; bar("green", at(s, -e, y), at(s, e, y), 0.05, 0.08); } } }
    const br = [...new Set([a, b, ...floor.map((f) => f[0]), ...roof.map((r) => r[0])])].filter((s) => s >= a - 0.01 && s <= b + 0.01).sort((x, y) => x - y);
    for (const t of [-half, half]) {
      for (let i = 1; i < br.length; i++) { const [p, q] = [br[i - 1], br[i]]; if (q - p < 0.02) continue;
        if (side !== "none") quad(side, at(p, t, F(p) + 0.12), at(q, t, F(q) + 0.12), at(q, t, R(q) - 0.1), at(p, t, R(p) - 0.1), out(t)); bar(side === "glass" ? frame : "white", at(p, t, R(p) - 0.14), at(q, t, R(q) - 0.14), 0.1, 0.12); }
      if (mull) { const n = Math.round((b - a) / mull); for (let k = 0; k <= n; k++) { const s = a + (b - a) * k / n; bar(side === "glass" ? frame : "white", at(s, t, F(s) + 0.1), at(s, t, R(s) - 0.1), 0.055); } }
      if (brace) { const n = Math.round((b - a) / brace), h = (b - a) / n, e = t - Math.sign(t) * 0.09; for (let k = 0; k < n; k++) { const s = a + k * h, u = k % 2; bar("white", at(s, e, (u ? R(s) - 0.2 : F(s) + 0.15)), at(s + h, e, (u ? F(s + h) + 0.15 : R(s + h) - 0.2)), 0.09, 0.12); bar("white", at(s, e, F(s) + 0.05), at(s, e, R(s) - 0.1), 0.1, 0.1); } bar("white", at(b, e, F(b) + 0.05), at(b, e, R(b) - 0.1), 0.1, 0.1); }
    }
    for (const [s, on] of [[a, ends[0]], [b, ends[1]]]) if (on) { quad(side === "none" ? "mesh" : side, at(s, -half, F(s) + 0.1), at(s, half, F(s) + 0.1), at(s, half, R(s) - 0.1), at(s, -half, R(s) - 0.1), at(s, 0, 0).sub(at((a + b) / 2, 0, 0)).normalize()); for (let k = 1; k < 3; k++) bar("green", at(s, -half + k * half * 2 / 3, F(s) + 0.1), at(s, -half + k * half * 2 / 3, R(s) - 0.1), 0.055); }
  };
  const south = (x) => (s, t, y) => V(x + t, y, s), north = (x) => (s, t, y) => V(x + t, y, -s), west = (z) => (s, t, y) => V(s, y, z + t);

  /* ---- the street stairs and the escalator ---- */
  const drop = (z, n, run, land) => { const r = [[z, FLOOR]]; let y = FLOOR, s = z; for (let i = 0; i < n; i++) { s += run; y -= FLOOR / n; r.push([s, Math.max(y, 0.02)]); if (i < n - 1) { s += land; r.push([s, y]); } } return r; };
  const lid = (f, h) => f.map(([s, y]) => [s, y + h]);
  { const f = [[9.6, FLOOR], ...drop(10.4, 3, 3.35, 1.25)]; way({ at: south(-7.4), floor: f, roof: lid(f, 2.5), half: 1.05, side: "none", mull: 0, brace: 1.12, ends: [0, 0] }); }        // south-west: open white trusses
  { const f = [[11.55, FLOOR], ...drop(12.3, 3, 3.35, 1.25), [27.4, 0.02]]; way({ at: north(-7.98), floor: f, roof: lid(f, 2.55), half: 1.1, side: "mesh", mull: 1.6, brace: 0, ends: [0, 1] }); }    // north-west: exit only, in mesh
  { const f = [[10.5, FLOOR], [12.7, FLOOR], [22.9, 0.06], [27.2, 0.06]]; way({ at: south(9.95), floor: f, roof: lid(f, 2.7), half: 1.05, side: "glass", mull: 1.04, brace: 3.3, deep: 0.95, ends: [0, 0] });
    quad("white", V(8.9, 0.02, 20.6), V(8.9, 0.02, 22.9), V(8.9, 0.02, 22.91), V(8.9, 1.36, 20.6), V(-1, 0, 0)); quad("white", V(11.0, 0.02, 20.6), V(11.0, 0.02, 22.9), V(11.0, 0.02, 22.91), V(11.0, 1.36, 20.6), V(1, 0, 0)); quad("white", V(8.9, 0.02, 20.6), V(11.0, 0.02, 20.6), V(11.0, 1.36, 20.6), V(8.9, 1.36, 20.6), V(0, 0, -1));   // solid under the escalator's foot
    for (const x of [9.0, 10.9]) { post("concrete", x, 11.4, -0.05, 0.5, 0.55); post("white", x, 11.4, 0.5, 5.1, 0.26); for (const z of [13.0, 14.4]) post("white", x, z, 0, 5.85 - (z - 12.7) * 0.575 - 0.85, 0.16); for (const [y0, y1] of [[0.4, 2.2], [2.2, 4.0]]) { bar("white", V(x, y0, 13.0), V(x, y1, 14.4), 0.08); bar("white", V(x, y0, 14.4), V(x, y1, 13.0), 0.08); } } }

  /* ---- the mezzanine ---- */
  { const sh = new THREE.Shape(MEZZ.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, FLOOR - 0.32, 0).toNonIndexed(); const m = new THREE.Mesh(g, M.floor); m.name = "mezzanine-floor"; root.add(m); }
  // A glazed wall from a to b: a white panel at the foot, glass, green uprights, a white beam at the head and white bracing here and there
  const wall = (x0, z0, x1, z1, top, { bays = 0, base = 0.42 } = {}) => {
    const A = V(x0, 0, z0), B = V(x1, 0, z1), L = A.distanceTo(B), at = (f, y) => A.clone().lerp(B, f).setY(y), n = Math.max(1, Math.round(L / 0.98));
    bar("white", at(0, FLOOR + base / 2), at(1, FLOOR + base / 2), 0.1, base); bar("white", at(0, top - 0.12), at(1, top - 0.12), 0.16, 0.24);
    quad("glass", at(0, FLOOR + base), at(1, FLOOR + base), at(1, top - 0.24), at(0, top - 0.24), V(z1 - z0, 0, x0 - x1).normalize());
    for (let i = 0; i <= n; i++) bar(i % 4 ? "green" : "white", at(i / n, FLOOR + base), at(i / n, top - 0.2), i % 4 ? 0.06 : 0.13); bar("green", at(0, FLOOR + base + 0.55), at(1, FLOOR + base + 0.55), 0.05);
    for (const b of bays ? [bays] : []) { const p = b / n, q = (b + 3) / n; bar("white", at(p, FLOOR + base), at(q, top - 0.25), 0.06, 0.09); bar("white", at(p, top - 0.25), at(q, FLOOR + base), 0.05, 0.08); }
  };
  const HEAD = 9.12, EAVE = 9.0;                                                                     // under the cross girders; the glass front's eave
  wall(-8.25, 9.5, 8.45, 9.5, EAVE, { bays: 12 });
  wall(-10.42, 3.4, -10.5, -6.8, HEAD); wall(-10.45, -6.8, -8.9, -6.8, HEAD); wall(-8.85, -6.8, -8.8, -11.4, HEAD - 0.3); wall(-5.7, -8.62, 1.2, -8.62, HEAD); wall(4.1, -8.75, 7.95, -8.75, HEAD); wall(7.95, -8.75, 7.95, -6.2, HEAD); wall(7.95, -6.2, 10.32, -6.2, HEAD); wall(10.32, -6.2, 10.35, 2.7, HEAD); wall(10.35, 2.7, 8.2, 2.7, HEAD); wall(8.15, 2.7, 8.15, 5.0, HEAD); wall(-5.75, -8.65, -5.75, -11.5, HEAD - 0.3);
  // its steel: a deep white girder on the south front, beams beneath, posts at the corners
  bar("white", V(-8.35, 5.4, 9.56), V(8.6, 5.4, 9.56), 0.3, 0.92); for (const y of [4.92, 5.86]) bar("white", V(-8.35, y, 9.6), V(8.6, y, 9.6), 0.46, 0.07);
  for (const z of [-8.55, -5.4, -1.65, 2.1]) bar("dark-steel", V(z < -7 ? -8.7 : -10.3, 5.36, z), V(z < -7 ? 7.8 : 10.2, 5.36, z), 0.24, 0.52); for (const x of [-8.6, -4.4, 0, 4.4, 8.0]) bar("dark-steel", V(x, 5.3, -8.4), V(x, 5.3, 9.35), 0.2, 0.42);
  for (const [x, z] of [[-7.7, 9.0], [8.2, 9.0], [-8.55, -11.2], [-6.0, -11.2], [3.8, -11.1]]) { post("concrete", x, z, -0.05, 0.5, 0.6); post("white", x, z, 0.5, 5.6, 0.3); }
  box("panel", -1.2, 1.4, FLOOR, 8.35, -1.2, 1.0); for (let i = 0; i < 6; i++) box("fixture", 3.0 + i * 0.85, 3.3 + i * 0.85, FLOOR, FLOOR + 1.05, -4.6, -3.2);    // a booth and turnstiles (assumed)
  // the dark glass lean-to over the south side, from the platform's edge down to the front; the stair box stands in its western half
  const lean = (x0, x1, z0, z1) => { const y = (z) => EAVE + 0.1 + (9.75 - z) * 0.455, n = Math.round((x1 - x0) / 0.95);
    sheet("skylight", "skylight", "green", V(x0, y(z0), z0), V(x1, y(z0), z0), V(x1, y(z1), z1), V(x0, y(z1), z1), 0.06); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; bar("white", V(x, y(z0) + 0.03, z0), V(x, y(z1) + 0.03, z1), 0.05, 0.09); } if (z1 - z0 > 2) bar("white", V(x0, y((z0 + z1) / 2) + 0.05, (z0 + z1) / 2), V(x1, y((z0 + z1) / 2) + 0.05, (z0 + z1) / 2), 0.07, 0.07); bar("white", V(x0, y(z1) - 0.08, z1), V(x1, y(z1) - 0.08, z1), 0.16, 0.16); };
  lean(0.85, 9.9, 5.2, 9.75); lean(-8.3, 0.85, 8.5, 9.75);
  { const y = (z) => EAVE + 0.04 + (9.75 - z) * 0.455; quad("glass", V(9.95, 8.8, 5.2), V(9.95, 8.8, 9.7), V(9.95, y(9.7), 9.7), V(9.95, y(5.2), 5.2), V(1, 0, 0)); }

  /* ---- the platform stairs in their glass boxes ---- */
  const TOP = rail(-14) + PLAT, MID = 9.05;
  way({ at: west(7.15), floor: [[-15.8, TOP], [-11.2, TOP], [-6.4, MID], [0.7, MID]], roof: [[-15.95, 14.9], [-10.6, 15.75], [-6.8, 13.25], [-5.2, 13.4], [-2.0, 11.55], [0.85, 11.95]], half: 1.2, brace: 2.36, roofMat: "skylight", ends: [1, 1] });
  way({ at: (s, t, y) => V(-2.7 + t, y, s), floor: [[5.8, MID], [2.1, FLOOR]].reverse(), half: 1.05, roof: null });                       // its lower flight, north under the platform
  way({ at: west(-10.08), floor: [[-15.9, TOP], [-11.7, TOP], [-6.9, MID], [-4.4, MID], [0.4, FLOOR + 0.01], [4.1, FLOOR + 0.01]], roof: [[-16.05, 14.9], [-11.2, 15.7], [-7.0, 13.2], [-4.8, 13.2], [0.2, 9.95], [4.2, 9.55]], half: 1.25, brace: 2.5, roofMat: "skylight", ends: [1, 1] });
  for (const [z, s] of [[7.15, 1], [-10.08, -1]]) {
    const e = s > 0 ? 5.98 : -8.86, p = axis(-13.6) + s * (OUTER - 0.02); sheet("floor", "white", "white", V(-15.6, TOP - 0.01, Math.min(e, p)), V(-11.6, TOP - 0.01, Math.min(e, p)), V(-11.6, TOP - 0.01, Math.max(e, p)), V(-15.6, TOP - 0.01, Math.max(e, p)), 0.14);     // across to the platform
    for (const x of [-15.4, -11.4]) { bar("white", V(x, TOP - 1.75, axis(x) + s * (OUTER - 0.1)), V(x, TOP - 0.3, z + s * 1.0), 0.14, 0.18); bar("white", V(x, TOP - 0.28, axis(x) + s * (OUTER - 0.1)), V(x, TOP - 0.28, z + s * 1.1), 0.16, 0.2); }     // brackets under the landing
  }

  /* ---- the ramps: a glass and truss gallery with a barrel roof on each side, nearly the length of the platforms ---- */
  const ramp = lerp([[RAMP.end, rail(-92) + PLAT], [RAMP.w, rail(-92) + PLAT], [RAMP.e, FLOOR]]);
  for (const s of [-1, 1]) {
    const zc = (x) => axis(x) + s * RAMP.off, at = (x, t, y) => V(x, y, zc(x) + t), floor = [[RAMP.end, ramp(RAMP.end)], [RAMP.w, ramp(RAMP.w)], [RAMP.e, FLOOR]], H = RAMP.wall, e = RAMP.half + 0.06;
    way({ at, floor, half: RAMP.half, roof: null, steps: false, deep: 0.42 });
    for (const t of [-RAMP.half, RAMP.half]) {
      for (let i = 1; i < 3; i++) { const [p, q] = [floor[i - 1], floor[i]]; if (i === 1 && t * s < 0) continue; quad("glass", at(p[0], t, p[1] + 0.12), at(q[0], t, q[1] + 0.12), at(q[0], t, q[1] + H), at(p[0], t, p[1] + H), V(0, 0, Math.sign(t))); }
      for (let i = 1; i < 3; i++) bar("white", at(floor[i - 1][0], t, floor[i - 1][1] + H), at(floor[i][0], t, floor[i][1] + H), 0.12, 0.14);
      const n = 76, h = (RAMP.e - RAMP.w) / n; for (let k = 0; k <= n; k++) { const x = RAMP.w + k * h; bar("green", at(x, t, ramp(x) + 0.1), at(x, t, ramp(x) + H), 0.05); }
      const m = 26, w = (RAMP.e - RAMP.w) / m, c = t - Math.sign(t) * 0.1; for (let k = 0; k < m; k++) { const x = RAMP.w + k * w, u = k % 2; bar("white", at(x, c, ramp(x) + (u ? H : 0.1)), at(x + w, c, ramp(x + w) + (u ? 0.1 : H)), 0.08, 0.11); }
      if (t * s > 0) for (let x = RAMP.end; x < RAMP.w; x += 0.9) bar("green", at(x, t, ramp(x) + 0.1), at(x, t, ramp(x) + H), 0.05);
    }
    // the barrel, ribs running round it; its last 7 m at the east end are rusty on the south side (2026 photo)
    const N = 10, arc = Array.from({ length: N + 1 }, (_, k) => { const a = Math.PI * k / N; return [-e * Math.cos(a), H + 0.05 + RAMP.rise * Math.sin(a)]; }), stops = [RAMP.end - 0.1, RAMP.w, -18, RAMP.e + 0.1];
    for (let i = 1; i < stops.length; i++) for (let k = 1; k <= N; k++) { const [a, b] = [arc[k - 1], arc[k]], [p, q] = [stops[i - 1], stops[i]], m = i === 3 && s > 0 ? "rusty-roof" : "green-roof", O = V(0, a[1] + b[1] - 2 * H, (a[0] + b[0])), l = (q - p) / 1.6, c = [at(p, a[0], ramp(p) + a[1]), at(q, a[0], ramp(q) + a[1]), at(q, b[0], ramp(q) + b[1]), at(p, b[0], ramp(p) + b[1])];
      quad(m, ...c, O, [[0, k - 1], [l, k - 1], [l, k], [0, k]]); const d = c.map((v, j) => v.clone().sub(V(0, (j < 2 ? a[1] : b[1]) > H + 0.2 ? 0.06 : 0, 0)).setZ(v.z - 0.05 * Math.sign(j < 2 ? a[0] : b[0]) * (Math.abs(j < 2 ? a[0] : b[0]) > 0.2 ? 1 : 0))); quad("under-roof", ...d, O.clone().negate(), [[0, 0], [l, 0], [l, 0.3], [0, 0.3]]); }
    for (const [x, o] of [[RAMP.end - 0.02, -1], [RAMP.e + 0.02, 1]]) {                                // the arched ends, framed in green; the east one is open at the foot
      for (let k = 1; k <= N; k++) { const [a, b] = [arc[k - 1], arc[k]], y = ramp(x); quad("glass", at(x, a[0] * 0.96, y + (o < 0 ? 0.1 : H)), at(x, b[0] * 0.96, y + (o < 0 ? 0.1 : H)), at(x, b[0] * 0.96, y + b[1] - 0.05), at(x, a[0] * 0.96, y + a[1] - 0.05), V(o, 0, 0)); bar("green", at(x + o * 0.1, a[0], y + a[1] + 0.02), at(x + o * 0.1, b[0], y + b[1] + 0.02), 0.09); }
      if (o < 0) for (const t of [-0.6, 0, 0.6]) bar("green", at(x, t, ramp(x) + 0.1), at(x, t, ramp(x) + H + 1.1), 0.05); bar("green", at(x, -RAMP.half, ramp(x) + H), at(x, RAMP.half, ramp(x) + H), 0.08);
    }
    sheet("floor", "white", "white", V(-94.4, ramp(-93) - 0.01, axis(-93) + s * (OUTER - 0.02)), V(-90.8, ramp(-93) - 0.01, axis(-93) + s * (OUTER - 0.02)), at(-90.8, -s * (RAMP.half - 0.05), ramp(-93) - 0.01), at(-94.4, -s * (RAMP.half - 0.05), ramp(-93) - 0.01), 0.14);    // the way through to the platform
    sheet("green-roof", "under-roof", "green", V(-94.6, 14.45, axis(-93) + s * 7.0), V(-90.6, 14.45, axis(-93) + s * 7.0), V(-90.6, 14.35, zc(-93) - s * 1.18), V(-94.6, 14.35, zc(-93) - s * 1.18), 0.07);
    for (const x of BENTS) if (x > -95 && x < RAMP.e) {                                                  // carried from the bents' columns by arms
      const c = axis(x) + s * (OUTER - 0.15), y = ramp(x) - 0.46; if (y < rail(x) - 1.95) { bar("cream", V(x, y, c - s * 0.2), V(x, y, zc(x) + s * 1.25), 0.22, 0.34); bar("cream", V(x, y - 1.2, c + s * 0.2), V(x, y - 0.15, zc(x) + s * 0.4), 0.12, 0.16); }
      else { bar("cream", V(x, y, c), V(x, y, zc(x) + s * 1.25), 0.22, 0.34); bar("cream", V(x, y - 1.7, c + s * 0.2), V(x, y - 0.15, zc(x) + s * 0.4), 0.12, 0.16); post("cream", x, c + s * 0.1, y - 1.9, y, 0.3, 0.2); }
    }
  }
  // the short passage from the mezzanine to each ramp's foot, along x -10.4 to -8.3
  { const z1 = axis(-10) + RAMP.off + RAMP.half; box("floor", -10.4, -8.32, FLOOR - 0.3, FLOOR - 0.04, 3.52, z1); sheet("skylight", "skylight", "green", V(-10.45, 9.1, 3.5), V(-8.35, 9.1, 3.5), V(-8.35, 9.1, 5.95), V(-10.45, 9.1, 5.95), 0.06); wall(-10.45, 3.45, -10.45, 5.85, HEAD); wall(-10.45, z1, -8.3, z1, EAVE); wall(-8.3, z1 + 0.06, -8.3, 9.42, EAVE);
    sheet("green-roof", "under-roof", "green", V(-10.45, 9.3, 5.98), V(-8.35, 9.3, 5.98), V(-8.35, 8.95, z1 + 0.1), V(-10.45, 8.95, z1 + 0.1), 0.07); }
  { const z1 = axis(-10) - RAMP.off - RAMP.half; box("floor", -10.5, -8.9, FLOOR - 0.3, FLOOR - 0.04, z1, -6.9); wall(-10.45, z1, -8.9, z1, HEAD - 0.3); sheet("green-roof", "under-roof", "green", V(-10.5, 8.95, z1 - 0.1), V(-5.6, 8.95, z1 - 0.1), V(-5.6, 9.0, -8.75), V(-10.5, 9.0, -8.75), 0.07); }

  /* ---- the elevator: a narrow shaft below, a wider box at the platform, under a curved green cap ---- */
  const tower = (x0, x1, y0, y1, z0, z1) => { const c = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], o = [V(0, 0, -1), V(1, 0, 0), V(0, 0, 1), V(-1, 0, 0)]; c.forEach((p, i) => { const q = c[(i + 1) % 4]; quad("panel", V(p[0], y0, p[1]), V(q[0], y0, q[1]), V(q[0], y1, q[1]), V(p[0], y1, p[1]), o[i]); bar("white", V(p[0], y0, p[1]), V(p[0], y1, p[1]), 0.14); bar("white", V(p[0], y0 + 0.05, p[1]), V(q[0], y0 + 0.05, q[1]), 0.18, 0.16); }); quad("under-roof", V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1), V(0, -1, 0)); };
  tower(10.67, 13.3, 0.35, 11.4, 5.35, 8.05); box("concrete", 10.5, 13.45, -0.05, 0.35, 5.2, 8.2); tower(10.2, 13.65, 11.35, 15.75, 5.05, 8.5);
  { const n = 6, cap = Array.from({ length: n + 1 }, (_, i) => { const f = i / n; return [9.95 + 3.95 * f, 15.8 + 0.5 * Math.sin(Math.PI * (0.12 + 0.76 * f))]; }); for (let i = 0; i < n; i++) { const [a, b] = [cap[i], cap[i + 1]]; sheet("green-roof", "under-roof", "green", V(a[0], a[1], 4.85), V(b[0], b[1], 4.85), V(b[0], b[1], 8.8), V(a[0], a[1], 8.8), 0.07, [1, i === n - 1, 1, i === 0]); for (const z of [5.07, 8.48]) quad("panel", V(a[0] < 10.2 ? 10.2 : a[0], 15.7, z), V(b[0] > 13.65 ? 13.65 : b[0], 15.7, z), V(b[0] > 13.65 ? 13.65 : b[0], b[1] - 0.08, z), V(a[0] < 10.2 ? 10.2 : a[0], a[1] - 0.08, z), V(0, 0, z > 7 ? 1 : -1)); } }
  for (const y of [14.55, 14.7, 14.85, 15.0]) box("fixture", 11.1, 12.3, y, y + 0.08, 8.5, 8.58);     // the louver on its south face
  box("door", 10.53, 10.6, 0.4, 2.6, 6.1, 7.3);
  // the elevator's landing on the mezzanine, under a flat green roof
  sheet("green-roof", "under-roof", "green", V(8.5, 8.98, 8.2), V(13.6, 8.98, 8.2), V(13.6, 8.8, 10.55), V(8.5, 8.8, 10.55), 0.08); wall(13.42, 8.25, 13.42, 10.42, 8.72); wall(11.1, 10.42, 13.42, 10.42, 8.72); wall(8.55, 9.6, 8.55, 10.42, 8.72);
  for (const x of [11.3, 13.2]) { post("white", x, 10.2, 0, 5.63, 0.24); post("concrete", x, 10.2, -0.05, 0.4, 0.5); }

  /* ---- on the platforms: a glazed screen behind the south one, windbreaks and bins (their places are assumed) ---- */
  { const x0 = 1.2, x1 = 9.9, off = OUTER - 0.05, n = 9; for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; quad("glass", P(a, off, PLAT + 0.1), P(b, off, PLAT + 0.1), P(b, off, 3.55), P(a, off, 3.55), V(0, 0, 1)); } for (let i = 0; i <= n; i++) { const a = x0 + (x1 - x0) * i / n; bar("green", P(a, off + 0.03, PLAT), P(a, off + 0.03, 3.6), 0.07); } for (const u of [PLAT + 0.1, 2.55, 3.55]) bar("green", P(x0, off + 0.03, u), P(x1, off + 0.03, u), 0.07); }
  for (const s of [-1, 1]) {
    for (const x of [-82, -66, -50, -34, 3]) {                                                          // three-sided screens of perforated metal
      const b = s * 6.05, f = s * 4.75, w = 1.7; quad("mesh", P(x - w, b, PLAT + 0.15), P(x + w, b, PLAT + 0.15), P(x + w, b, PLAT + 2.15), P(x - w, b, PLAT + 2.15), V(0, 0, -s)); for (const q of [-w, w]) { quad("mesh", P(x + q, b, PLAT + 0.15), P(x + q, f, PLAT + 0.15), P(x + q, f, PLAT + 2.15), P(x + q, b, PLAT + 2.15), V(Math.sign(q), 0, 0)); for (const o of [b, f]) bar("white", P(x + q, o, PLAT), P(x + q, o, PLAT + 2.2), 0.08); bar("white", P(x + q, b, PLAT + 2.2), P(x + q, f, PLAT + 2.2), 0.07); } bar("white", P(x - w, b, PLAT + 2.2), P(x + w, b, PLAT + 2.2), 0.07); bar("fixture", P(x - 1.2, s * 5.7, PLAT + 0.45), P(x + 1.2, s * 5.7, PLAT + 0.45), 0.42, 0.06); for (const q of [-1, 1]) bar("fixture", P(x + q, s * 5.7, PLAT), P(x + q, s * 5.7, PLAT + 0.42), 0.06);
    }
    for (const x of [-106, 19.2, 20.6]) { const p = P(x, s * 5.8, PLAT); box("fixture", x - 0.55, x + 0.55, p.y, p.y + 0.95, p.z - 0.35, p.z + 0.35); }
  }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; root.add(k); triangles += g.p.length / 9; }
  const unit = new THREE.BoxGeometry(1, 1, 1);
  for (const [m, list] of Object.entries(I)) { const k = new THREE.InstancedMesh(unit, M[m], list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = m + "-parts"; k.castShadow = k.receiveShadow = true; root.add(k); triangles += list.length * 12; }
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
