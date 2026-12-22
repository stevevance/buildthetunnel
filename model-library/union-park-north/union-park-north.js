/*
 * Union Park, Chicago (Ashland Ave, Lake St, Randolph St, Ogden Ave and Washington Blvd), as it stands: the park with its
 * fieldhouse, gymnasium, pool, ball fields and courts; the Ashland station of the CTA Green and Pink Lines over Lake St;
 * and the low buildings on the north side of Lake St. For Chicago Cityscape's Development Map.
 *
 * Datum: y = 0 is 181.6 m NAVD88, the park's median ground. The ground is drawn flat, from 5 cm up (it really runs from
 * 181.2 to 182.0 m).
 *
 * Measured (2022 Cook County LiDAR; OpenStreetMap outlines; both by way of ../union-park/refs/): the outlines, the rail
 * deck (6.3 m), platforms (7.3), canopy ridges (10.5), the covered bridge's ridge (15.2), elevator towers (19.2), the Lake St
 * roofs, the fieldhouse and gymnasium roofs, the chimney, the 225 trees' places and heights.
 * Read from photos and the 2025 county aerial: the station houses' fronts, stairs, roofs' colors, courts, pool deck.
 * Assumed: see union-park-north.md, which also lists every source.
 *
 * Counts: see the check's result in union-park-north.md. Tier L.
 *
 *   import { buildUnionParkNorth } from "./union-park-north.js";
 *   scene.add(buildUnionParkNorth({ THREE, origin }));
 *
 * Local metres from `origin` ([lon, lat]): x east, y up, z south. It needs a browser: the textures are painted on canvases.
 */
import { BOUNDARY, SAND, PLAY, PATHS, TREES, OSM } from "./parts/data.js";

export const UNION_PARK_NORTH_CENTRE = [-87.6657, 41.8845];
export const UNION_PARK_NORTH_BBOX = [-87.66762, 41.88241, -87.66357, 41.88596];     // west, south, east, north
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const local = (o) => ([lon, lat]) => [(lon - o[0]) * kx(o[1]), (o[1] - lat) * KY];
const fromPlan = (o) => ([x, z]) => { const c = local(o)(UNION_PARK_NORTH_CENTRE); return [x + c[0], z + c[1]]; };
const closed = (r) => { const a = r.flat(), n = a.length; return a[0] === a[n - 2] && a[1] === a[n - 1] ? a : [...a, a[0], a[1]]; };

// OpenStreetMap's buildings that this model replaces, as closed rings of local metres [x0, z0, x1, z1, ...]
export function unionParkNorthBuildingFootprints(origin = UNION_PARK_NORTH_CENTRE) {
  return Object.entries(OSM).filter(([k]) => k !== "209830384").map(([, r]) => closed(r.map(local(origin))));
}
// The ground the model covers: the park's three pieces and every building
export function unionParkNorthSite(origin = UNION_PARK_NORTH_CENTRE) {
  return [...BOUNDARY.map((r) => closed(r.map(fromPlan(origin)))), ...unionParkNorthBuildingFootprints(origin)];
}

/*
 * LiDAR returns listed as trees that sit on something this model draws, at that thing's own height: the light tower, and
 * the station's covered stairs and bridge stair
 */
const NOT_TREES = [[-46.8, -59], [-72.5, -83.6], [-86.6, -81.6], [-86.1, -73.5], [6, -86.3], [-0.2, -86]];

// Seeded variation, 0 to 1
const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };

export function buildUnionParkNorth({ THREE, origin = UNION_PARK_NORTH_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "union-park-north";
  const [ox, oz] = local(origin)(UNION_PARK_NORTH_CENTRE); root.position.set(ox, 0, oz);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---- textures and materials ---- */
  const tex = (size, draw, srgb = true) => {
    const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const grey = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  // soft blotches that wrap round the tile's edges
  const blotch = (g, s, n, seed, lo, hi, a, rmax = 0.18) => {
    for (let i = 0; i < n; i++) {
      const x = rnd(i, seed) * s, y = rnd(i, seed, 2) * s, r = (0.03 + rnd(i, seed, 3) * rmax) * s, v = Math.round(lo + rnd(i, seed, 4) * (hi - lo));
      for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
        if (x + dx + r < 0 || x + dx - r > s || y + dy + r < 0 || y + dy - r > s) continue;
        const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); q.addColorStop(0, grey(v, a)); q.addColorStop(1, grey(v, 0));
        g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  const noise = tex(256, (g, s) => { g.fillStyle = grey(238); g.fillRect(0, 0, s, s); blotch(g, s, 90, 1, 205, 255, 0.35); for (let i = 0; i < 2600; i++) { g.fillStyle = grey(rnd(i, 7) > 0.5 ? 255 : 205, 0.35); g.fillRect(rnd(i, 5) * s, rnd(i, 6) * s, 1.5, 1.5); } });
  const rib = tex(128, (g, s) => { g.fillStyle = grey(236); g.fillRect(0, 0, s, s); for (let i = 0; i < 4; i++) { g.fillStyle = grey(255); g.fillRect(i * 32, 0, 6, s); g.fillStyle = grey(178); g.fillRect(i * 32 + 6, 0, 4, s); } blotch(g, s, 14, 3, 190, 245, 0.25, 0.3); });
  const board = tex(256, (g, s) => { g.fillStyle = grey(240); g.fillRect(0, 0, s, s); for (let i = 0; i < 16; i++) { g.fillStyle = grey(Math.round(215 + rnd(i, 9) * 40)); g.fillRect(0, i * 16, s, 16); g.fillStyle = grey(165); g.fillRect(0, i * 16, s, 1.6); } blotch(g, s, 30, 4, 190, 250, 0.22); });
  const bricks = tex(256, (g, s) => {
    g.fillStyle = grey(206); g.fillRect(0, 0, s, s);
    for (let r = 0; r < 16; r++) for (let c = -1; c < 8; c++) { g.fillStyle = grey(Math.round(214 + rnd((c + 8) % 8, r) * 41)); g.fillRect(c * 32 + (r % 2) * 16 + 1, r * 16 + 1, 30, 14); }
    blotch(g, s, 26, 5, 170, 250, 0.2, 0.3);
  });
  const shingle = tex(256, (g, s) => {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) { g.fillStyle = grey(Math.round(205 + rnd(c, r, 8) * 50)); g.fillRect(c * 16, r * 16, 16, 16); }
    for (let r = 0; r < 16; r++) { g.fillStyle = grey(150, 0.55); g.fillRect(0, r * 16, s, 2); } blotch(g, s, 20, 6, 180, 255, 0.25, 0.3);
  });
  // The old canopy metal: white ribs with the paint gone to rust, streaked down the slope (u159)
  const rust = tex(256, (g, s) => {
    g.fillStyle = "#c9ccd0"; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "#83513f"; g.fillRect(i * 32, 0, 14, s); g.fillStyle = "#75402f"; g.fillRect(i * 32 + 9, 0, 2, s);
      for (let k = 0; k < 26; k++) { const y = rnd(i, k, 11) * s, w = 2 + rnd(i, k, 12) * 9; g.fillStyle = `rgba(146,86,66,${0.45 + 0.5 * rnd(i, k, 13)})`; g.fillRect(i * 32 + 12, y, w, 3 + rnd(i, k, 14) * 14); }
    }
  });
  // Calm glass: a soft painted sky, light at the top
  const sky = tex(64, (g, s) => { const q = g.createLinearGradient(0, 0, 0, s); q.addColorStop(0, "#8fa3ad"); q.addColorStop(0.5, "#728791"); q.addColorStop(1, "#5e6f77"); g.fillStyle = q; g.fillRect(0, 0, s, s); });
  const net = tex(64, (g, s) => { g.fillStyle = grey(225); g.fillRect(0, 0, s, s); g.strokeStyle = grey(255); g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, s); g.moveTo(0, i * 16); g.lineTo(s, i * 16); g.stroke(); } });

  const M = {}, mat = (name, color, map = null, m = 1, o = {}) => { const k = new THREE.MeshStandardMaterial({ color, map, roughness: 0.9, metalness: 0, ...o }); k.name = name; k.userData.metres = m; M[name] = k; };
  // the station
  mat("sage", 0xa9c4ab, rib, 1.2); mat("sage-panel", 0x64897a, rib, 1.2); mat("trim-white", 0xe9e7da); mat("maroon", 0x6d3035);
  mat("green-metal", 0x8ea698, rib, 1.6); mat("grey-metal", 0x9a9fa1, rib, 1.8); mat("rust-metal", 0xffffff, rust, 2.6); mat("copper-green", 0x86ab90, noise, 3);
  mat("rail-green", 0x587a6a, null, 1); mat("girder-tan", 0xb7a88f, noise, 4); mat("old-iron", 0x6f5f52, noise, 5); mat("concrete", 0xc6c2b6, noise, 6);
  mat("platform-boards", 0xa8957c, board, 3.2); mat("ties", 0x64574c, noise, 3); mat("rail", 0xa3a19d); mat("tactile-blue", 0x6fa9cf, noise, 2);
  mat("glass", 0xffffff, sky, 0, { roughness: 0.6 });
  // the brick and roofs
  mat("brick-brown", 0x8b5f4b, bricks, 2.2); mat("brick-red", 0xa1624c, bricks, 2.2); mat("brick-tan", 0xc6a985, bricks, 2.2); mat("brick-purple", 0xb27fa9, bricks, 2.2);
  mat("wall-white", 0xf2efe8, bricks, 2.2); mat("shingle", 0x7c5f4d, shingle, 4); mat("roof-black", 0x4c4f53, noise, 9); mat("roof-pale", 0xcfcdc6, noise, 9);
  mat("cream", 0xeadfc0, noise, 4); mat("solar", 0x3c4c63, net, 6); mat("ivy", 0x7d9a5b, noise, 1.6); mat("timber-dark", 0x7b6250);
  // the park
  mat("grass", 0xa6c492, noise, 26); mat("path-asphalt", 0xc3c1ba, noise, 9); mat("path-concrete", 0xdbd7cb, noise, 7); mat("sand", 0xe3cfa8, noise, 12);
  mat("court-red", 0xb07b69, noise, 8); mat("court-green", 0x86a886, noise, 8); mat("court-blue", 0x79a3cb, noise, 8); mat("court-navy", 0x5d7699, noise, 8);
  mat("play-surface", 0x6f93a6, noise, 5); mat("water", 0x9fd0dd, noise, 14, { roughness: 0.6 }); mat("fence", 0x56605c);
  mat("bark", 0x84705d); mat("leaf", 0xffffff, null, 1, { vertexColors: true });

  /* ---- merged geometry: one mesh per material ---- */
  const G = {}, bag = (m) => (G[m] ??= { p: [], n: [], u: [] });
  const tri = (m, a, b, c, n, uvOf) => {
    const g = bag(m);
    for (const p of [a, b, c]) { g.p.push(p.x, p.y, p.z); g.n.push(n.x, n.y, n.z); const uv = uvOf(p); g.u.push(uv[0], uv[1]); }
  };
  // One flat face (counter-clockwise from outside), concave or not, with its texture in metres (or stretched over it once)
  const face = (m, pts, holes = []) => {
    const n = V(0, 0, 0);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; n.x += (p.y - q.y) * (p.z + q.z); n.y += (p.z - q.z) * (p.x + q.x); n.z += (p.x - q.x) * (p.y + q.y); });
    if (n.lengthSq() < 1e-10) return; n.normalize();
    const s = M[m].userData.metres, ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    let uv;
    if (s === 0) { // glass: the painted sky once over each pane
      const h = ax > az ? "z" : "x", lo = Math.min(...pts.map((p) => p[h])), hi = Math.max(...pts.map((p) => p[h])), y0 = Math.min(...pts.map((p) => p.y)), y1 = Math.max(...pts.map((p) => p.y));
      uv = (p) => [(p[h] - lo) / (hi - lo || 1), (p.y - y0) / (y1 - y0 || 1)];
    } else if (ay > 0.35) uv = ax > az ? (p) => [p.z / s, p.x / s] : (p) => [p.x / s, p.z / s];
    else uv = ax > az ? (p) => [p.z / s, p.y / s] : (p) => [p.x / s, p.y / s];
    if (pts.length === 3) return tri(m, ...pts, n, uv);
    if (pts.length === 4 && !holes.length) { tri(m, pts[0], pts[1], pts[2], n, uv); tri(m, pts[0], pts[2], pts[3], n, uv); return; }
    const e1 = (ay > 0.9 ? V(1, 0, 0) : V(0, 1, 0)).cross(n).normalize(), e2 = n.clone().cross(e1), f = (p) => new THREE.Vector2(p.dot(e1), p.dot(e2)), all = [pts, ...holes].flat();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts.map(f), holes.map((h) => h.map(f)))) {
      const A = all[a], B = all[b], C = all[c], up = B.clone().sub(A).cross(C.clone().sub(A)).dot(n) > 0; tri(m, A, up ? B : C, up ? C : B, n, uv);
    }
  };
  // A flat polygon pushed along v: every solid here is one of these. skip: "a" (the polygon itself), "b" (its far side), "s" (the sides)
  const solid = (m, pts, v, { skip = "", side = m } = {}) => {
    const n = V(0, 0, 0);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; n.x += (p.y - q.y) * (p.z + q.z); n.y += (p.z - q.z) * (p.x + q.x); n.z += (p.x - q.x) * (p.y + q.y); });
    const a = n.dot(v) > 0 ? pts.slice().reverse() : pts, b = a.map((p) => p.clone().add(v));
    if (!skip.includes("a")) face(m, a); if (!skip.includes("b")) face(m, b.slice().reverse());
    if (!skip.includes("s")) a.forEach((p, i) => { const j = (i + 1) % a.length; face(side, [p, b[i], b[j], a[j]]); });
  };
  const prism = (m, ring, y0, y1, o) => solid(m, ring.map(([x, z]) => V(x, y1, z)), V(0, y0 - y1, 0), o);
  const box = (m, x0, x1, y0, y1, z0, z1, o) => prism(m, [[x0, z0], [x0, z1], [x1, z1], [x1, z0]], y0, y1, o);
  const inset = (r, d) => { // (move every edge of a simple ring inwards by d)
    let A = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; A += p[0] * q[1] - q[0] * p[1]; }); const s = A > 0 ? 1 : -1, n = r.length;
    return r.map((p, i) => {
      const a = r[(i + n - 1) % n], c = r[(i + 1) % n], u = [p[0] - a[0], p[1] - a[1]], w = [c[0] - p[0], c[1] - p[1]], lu = Math.hypot(...u), lw = Math.hypot(...w);
      const n1 = [-u[1] / lu * s, u[0] / lu * s], n2 = [-w[1] / lw * s, w[0] / lw * s], k = Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [p[0] + (n1[0] + n2[0]) / k * d, p[1] + (n1[1] + n2[1]) / k * d];
    });
  };
  // A flat roof behind a parapet: walls to `top`, coping, the roof 0.5 m down
  const flatBlock = (wall, roof, ring, top, { parapet = 0.5, coping = "concrete", t = 0.3 } = {}) => {
    const inn = inset(ring, t), up = (r, y) => r.map(([x, z]) => V(x, y, z));
    prism(wall, ring, 0, top, { skip: "ab" });
    prism(roof, inn, top - parapet - 0.1, top - parapet, { skip: "bs" });
    ring.forEach((p, i) => { const j = (i + 1) % ring.length; let A = 0; ring.forEach((a, k) => { const b = ring[(k + 1) % ring.length]; A += a[0] * b[1] - b[0] * a[1]; });
      const o = up([ring[i], ring[j]], top), q = up([inn[i], inn[j]], top), lo = up([inn[i], inn[j]], top - parapet);
      face(coping, A > 0 ? [o[0], q[0], q[1], o[1]] : [o[1], q[1], q[0], o[0]]); face(wall, A > 0 ? [q[0], lo[0], lo[1], q[1]] : [q[1], lo[1], lo[0], q[0]]); });
  };

  /* ---- repeated parts: unit boxes, stretched ---- */
  const unit = new THREE.BoxGeometry(1, 1, 1), I = {}, put = (m, mx) => (I[m] ??= []).push(mx);
  const ibox = (m, x, y, z, w, h, d, ry = 0) => put(m, new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(w, h, d)));
  const ibar = (m, a, b, w, h = w) => { // a bar from a to b, h tall and w wide
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const side = Math.abs(d.y) > 0.98 ? V(1, 0, 0) : V(0, 1, 0).cross(d).normalize(), up = d.clone().cross(side).normalize();
    put(m, new THREE.Matrix4().makeBasis(side.clone().multiplyScalar(w), up.multiplyScalar(h), d.clone().multiplyScalar(L)).setPosition(a.clone().add(b).multiplyScalar(0.5)));
  };

  // Things on an upright wall from a to b ([x, z], left to right seen from outside): u along it, y up, d out from it
  const wall = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, nx = -uz, nz = ux;
    const at = (u, y, d) => V(a[0] + ux * u + nx * d, y, a[1] + uz * u + nz * d), out = (d) => V(nx * d, 0, nz * d);
    const w = { L, at, panel: (m, u0, u1, y0, y1, d1, d0 = 0) => solid(m, [at(u0, y0, d1), at(u1, y0, d1), at(u1, y1, d1), at(u0, y1, d1)], out(d0 - d1), { skip: "b" }),
      poly: (m, pts, d1, d0 = 0) => solid(m, pts.map(([u, y]) => at(u, y, d1)), out(d0 - d1), { skip: "b" }),
      bar: (m, u0, y0, u1, y1, t = 0.08, d = 0.05) => ibar(m, at(u0, y0, d), at(u1, y1, d), t, t),
      window: (u, y0, y1, wd, { frame = "trim-white", rows = 2, cols = 1, f = 0.09 } = {}) => {
        w.panel("glass", u - wd / 2, u + wd / 2, y0, y1, 0.03);
        for (const [p, q, r, s] of [[u - wd / 2 - f, u - wd / 2, y0 - f, y1 + f], [u + wd / 2, u + wd / 2 + f, y0 - f, y1 + f], [u - wd / 2, u + wd / 2, y1, y1 + f], [u - wd / 2, u + wd / 2, y0 - f, y0]]) w.panel(frame, p, q, r, s, 0.08);
        for (let r = 1; r < rows; r++) w.bar(frame, u - wd / 2, y0 + (y1 - y0) * r / rows, u + wd / 2, y0 + (y1 - y0) * r / rows, 0.06, 0.06);
        for (let c = 1; c < cols; c++) w.bar(frame, u - wd / 2 + wd * c / cols, y0, u - wd / 2 + wd * c / cols, y1, 0.05, 0.06);
      } };
    return w;
  };
  // A gabled roof over a rectangle, its ridge along x or z: two thick slopes, and the gable ends under them
  const gable = (roof, end, x0, x1, z0, z1, eave, ridge, along, { over = 0.5, t = 0.18, ends = "ab", trim = null, base = 0 } = {}) => {
    const lx = along === "x", a0 = lx ? x0 : z0, a1 = lx ? x1 : z1, c0 = lx ? z0 : x0, c1 = lx ? z1 : x1, cm = (c0 + c1) / 2, sl = (ridge - eave) / (cm - c0);
    const P = (a, y, c) => (lx ? V(a, y, c) : V(c, y, a)), e0 = ends.includes("a") ? over : 0, e1 = ends.includes("b") ? over : 0;
    for (const s of [-1, 1]) { const ce = s < 0 ? c0 - over : c1 + over, ye = eave - over * sl; solid(roof, [P(a0 - e0, ridge + t, cm), P(a1 + e1, ridge + t, cm), P(a1 + e1, ye + t, ce), P(a0 - e0, ye + t, ce)], V(0, -t, 0)); }
    for (const [k, a, d] of [["a", a0, 1], ["b", a1, -1]]) if (ends.includes(k)) {
      solid(end, base ? [P(a, eave - base, c0), P(a, eave, c0), P(a, ridge, cm), P(a, eave, c1), P(a, eave - base, c1)] : [P(a, eave, c0), P(a, ridge, cm), P(a, eave, c1)], P(d * 0.2, 0, 0), { skip: "b" });
      if (trim) for (const s of [-1, 1]) { const c = s < 0 ? c0 - over : c1 + over, q = a - d * (over + 0.05); ibar(trim, P(q, eave - over * sl + 0.02, c), P(q, ridge + 0.02, cm), 0.1, 0.3); }
    }
  };
  const hip = (roof, x0, x1, z0, z1, eave, ridge, over = 0.6, runs = null) => { // ridge along the longer side
    const X0 = x0 - over, X1 = x1 + over, Z0 = z0 - over, Z1 = z1 + over, lx = X1 - X0 > Z1 - Z0, r = runs ?? Math.min(X1 - X0, Z1 - Z0) / 2, y = eave;
    const a = lx ? V(X0 + r, ridge, (Z0 + Z1) / 2) : V((X0 + X1) / 2, ridge, Z0 + r), b = lx ? V(X1 - r, ridge, (Z0 + Z1) / 2) : V((X0 + X1) / 2, ridge, Z1 - r), nw = V(X0, y, Z0), ne = V(X1, y, Z0), se = V(X1, y, Z1), sw = V(X0, y, Z1);
    if (lx) { face(roof, [sw, se, b, a]); face(roof, [ne, nw, a, b]); face(roof, [nw, sw, a]); face(roof, [se, ne, b]); } else { face(roof, [nw, sw, b, a]); face(roof, [se, ne, a, b]); face(roof, [ne, nw, a]); face(roof, [sw, se, b]); }
    box("timber-dark", X0, X1, y - 0.2, y, Z0, Z1, { skip: "a" });
  };

  /* ======== the elevated, in its own frame: x east, n south from the middle of the two tracks ======== */
  const BEND = -99, zc = (x) => (x > BEND ? -93.25 - (x - BEND) * 0.02374 : -93.25 - (x - BEND) * 0.0427), P = (x, n, y) => V(x, y, zc(x) + n);
  const cuts = (x0, x1) => (x0 < BEND && x1 > BEND ? [[x0, BEND], [BEND, x1]] : [[x0, x1]]);
  const run = (m, x0, x1, n0, n1, y0, y1, o) => solid(m, x0 < BEND && x1 > BEND ? [P(x0, n0, y1), P(BEND, n0, y1), P(x1, n0, y1), P(x1, n1, y1), P(BEND, n1, y1), P(x0, n1, y1)] : [P(x0, n0, y1), P(x1, n0, y1), P(x1, n1, y1), P(x0, n1, y1)], V(0, y0 - y1, 0), o);
  const slope = (m, x0, x1, nA, yA, nB, yB, t = 0.1) => cuts(x0, x1).forEach(([a, b]) => solid(m, [P(a, nA, yA), P(b, nA, yA), P(b, nB, yB), P(a, nB, yB)], V(0, -t, 0)));
  const rope = (m, x0, x1, n, y, w, h = w) => cuts(x0, x1).forEach(([a, b]) => ibar(m, P(a, n, y), P(b, n, y), w, h));
  const X0 = -154, X1 = 30, FLOOR = 7.3;

  // tracks: ties, running rails, guard rails, the boards between, the grating between the tracks
  for (let x = X0 + 0.3; x < X1; x += 0.76) for (const c of [-1.8, 1.8]) { const p = P(x, c, 6.07); ibox("ties", p.x, p.y, p.z, 0.26, 0.17, 2.85 + (rnd(x, c) > 0.85 ? 0.3 : 0), x > BEND ? 0.0237 : 0.0427); }
  for (const c of [-1.8, 1.8]) {
    for (const s of [-1, 1]) { rope("rail", X0, X1, c + s * 0.75, 6.24, 0.08, 0.17); rope("old-iron", X0, X1, c + s * 0.5, 6.23, 0.09, 0.13); rope("old-iron", X0, X1, c + s * 0.75, 5.55, 0.3, 0.86); }
    run("ties", X0, X1, c - 0.3, c + 0.3, 6.16, 6.21, { skip: "b" });
  }
  run("concrete", X0, X1, -0.24, 0.24, 6.16, 6.25, { skip: "b" });
  // bents across Lake St: a tan riveted girder on two lattice columns, on concrete feet
  const column = (x, n, top, m = "girder-tan") => {
    const p = P(x, n, 0); ibox("concrete", p.x, 0.55, p.z, 0.85, 1.1, 0.85);
    for (const s of [-1, 1]) ibox(m, p.x + s * 0.2, (top + 1.1) / 2, p.z, 0.08, top - 1.1, 0.42);
    const k = Math.round((top - 1.1) / 0.8), h = (top - 1.1) / k;
    for (let i = 0; i < k; i++) for (const s of [-1, 1]) { const y = 1.1 + i * h, u = i % 2 ? 1 : -1; ibar(m, V(p.x - 0.18 * u, y, p.z + s * 0.17), V(p.x + 0.18 * u, y + h, p.z + s * 0.17), 0.05, 0.07); }
  };
  for (const x of [-151, -139, -127, -114.6, -99.4, -88.6, -76.8, -64.6, -52.4, -40.2, -28, -15.8, -3.6, 8.6, 20.8]) {
    const wide = x > -141 && x < 15 ? 6.7 : 5.9;
    solid("girder-tan", [P(x - 0.17, -wide, 5.1), P(x - 0.17, -wide + 1.4, 4.35), P(x - 0.17, wide - 1.4, 4.35), P(x - 0.17, wide, 5.1), P(x - 0.17, wide, 5.95), P(x - 0.17, -wide, 5.95)], V(0.34, 0, 0));
    for (const y of [4.35, 5.945]) ibar("old-iron", P(x, -wide + 1.4, y), P(x, wide - 1.4, y), 0.5, 0.06);
    for (let n = -5; n <= 5; n += 2.5) for (const s of [-1, 1]) { const p = P(x + s * 0.2, n, 5.15); ibox("girder-tan", p.x, 5.15, p.z, 0.05, 1.46, 0.12); }     // the riveted stiffeners
    for (const n of [-5.6, 5.6]) column(x, n, 4.9);
  }

  // platforms: boards, blue edge, cream fascia, joists, and lattice under the outer edge
  for (const [s, end] of [[-1, 14.7], [1, 0.3]]) {
    const n = (v) => s * v, r = (m, a, b, n0, n1, y0, y1, o) => run(m, a, b, Math.min(n(n0), n(n1)), Math.max(n(n0), n(n1)), y0, y1, o);
    r("platform-boards", -140.6, end, 3.27, 6.6, FLOOR - 0.12, FLOOR); r("tactile-blue", -140.6, end, 3.23, 3.85, FLOOR - 0.06, FLOOR + 0.025, { skip: "b" });
    r("trim-white", -140.6, end, 6.6, 6.72, FLOOR - 0.36, FLOOR + 0.04); r("girder-tan", -140.6, end, 6.3, 6.55, 6.1, FLOOR - 0.13); r("old-iron", -140.6, end, 3.4, 3.6, 6.35, FLOOR - 0.13);
    // canopies: the west end rust-streaked, and the first bay east of the house; then green (u159)
    const can = (m, a, b) => { slope(m, a, b, n(5.45), 10.5, n(3.95), 9.75); slope(m, a, b, n(5.45), 10.5, n(7.05), 9.7); const A = a - 0.03, B = b + 0.03; rope("trim-white", A, B, n(5.45), 10.52, 0.3, 0.07); rope("trim-white", A, B, n(3.97), 9.68, 0.07, 0.16); rope("trim-white", A, B, n(7.03), 9.63, 0.07, 0.16); };
    can("rust-metal", -140.4, -113.9); can("rust-metal", -99.9, -91); can("green-metal", -91, 0);
    for (let x = -139.6; x < 0.2; x += 4.52) if (x < -114.5 || x > -98) {
      for (const k of [4.35, 6.4]) { const p = P(x, n(k), 0); ibox("trim-white", p.x, (FLOOR + 9.9) / 2, p.z, 0.12, 9.9 - FLOOR, 0.12); }
      ibar("trim-white", P(x, n(4.0), 9.72), P(x, n(7.0), 9.66), 0.1, 0.12); ibar("trim-white", P(x, n(4.35), 9.72), P(x, n(5.45), 10.32), 0.07); ibar("trim-white", P(x, n(6.4), 9.72), P(x, n(5.45), 10.32), 0.07);
    }
    for (const x of [-140.34, -0.06]) solid("trim-white", [P(x, n(4), 9.7), P(x, n(5.45), 10.42), P(x, n(7), 9.65)], V(x < -9 ? 0.08 : -0.08, 0, 0));
    // the green railing, with panels here and there, and windbreaks
    for (const [a, b] of [[-140.5, -113.9], [-98.2, -84.4], [-61.8, end]]) {
      if (s > 0 && a === -98.2) continue;
      for (const y of [7.6, 8.05, 8.5]) rope("rail-green", a, b, n(6.5), y, 0.06, 0.07);
      for (let x = a + 0.1; x < b; x += 1.5) { const p = P(x, n(6.5), 0); ibox("rail-green", p.x, 7.9, p.z, 0.07, 1.2, 0.07); }
      for (let x = a + 1.6, i = 0; x + 3 < b; x += 1.5, i++) if (rnd(i, s, 5) > 0.42) run("rail-green", x + 0.06, x + 1.44, n(6.5) - 0.015, n(6.5) + 0.015, 7.62, 8.46, {});
    }
    for (const x of [-133, -57, -39, -21]) { run("glass", x, x + 4.2, n(6.2) - 0.03, n(6.2) + 0.03, 7.7, 9.5); for (const dx of [0, 2.1, 4.2]) { const p = P(x + dx, n(6.2), 0); ibox("rail-green", p.x, 8.45, p.z, 0.1, 2.3, 0.12); } rope("rail-green", x, x + 4.2, n(6.2), 7.65, 0.1, 0.5); }
    // lattice under the platform's outer edge
    for (const [a, b] of [[-140, -116], [-97.5, end - 0.3]]) {
      const k = Math.round((b - a) / 1.7), h = (b - a) / k; rope("girder-tan", a, b, n(6.1), 5.15, 0.18, 0.14); rope("girder-tan", a, b, n(6.1), 6.3, 0.18, 0.14);
      for (let i = 0; i < k; i++) { ibar("girder-tan", P(a + i * h, n(6.1), i % 2 ? 6.3 : 5.15), P(a + (i + 1) * h, n(6.1), i % 2 ? 5.15 : 6.3), 0.07, 0.09); }
    }
    // the platform's west and east end rails
    for (const x of [-140.5, end - 0.05]) for (const y of [7.6, 8.05, 8.5]) ibar("rail-green", P(x, n(3.9), y), P(x, n(6.5), y), 0.06, 0.07);
    if (s < 0) for (let x = 2; x < 14; x += 4) { const p = P(x, n(6.2), 0); ibox("trim-white", p.x, 9, p.z, 0.09, 3.4, 0.09); ibar("trim-white", V(p.x, 10.7, p.z), V(p.x, 10.8, p.z + 1), 0.16, 0.08); }     // lamps on the open part
  }

  /* ---- covered stairs: from [x, z] at y1 down to [x, z] at y0 ---- */
  const stair = (a, b, y1, y0, w, roof, { landing = true, cover = 2.45, legs = true } = {}) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], q = [-d[1], d[0]], ym = (y0 + y1) / 2;
    const prof = landing ? [[0, y1], [L * 0.45, ym], [L * 0.55, ym], [L, y0]] : [[0, y1], [L, y0]], at = (s, k, y) => V(a[0] + d[0] * s + q[0] * k, y, a[1] + d[1] * s + q[1] * k);
    prof.slice(1).forEach(([s1, h1], i) => {
      const [s0, h0] = prof[i], flat = h0 === h1, n = flat ? 1 : Math.round((h0 - h1) / 0.19), ry = Math.atan2(-d[1], d[0]);
      for (let k = 0; k < n; k++) { const p = at(s0 + (s1 - s0) * (k + 0.5) / n, 0, h0 + (h1 - h0) * (k + (flat ? 0 : 1)) / n - 0.05); ibox("platform-boards", p.x, p.y, p.z, (s1 - s0) / n + 0.03, 0.08, w - 0.16, ry); }
      for (const k of [-w / 2, w / 2]) {
        ibar("rail-green", at(s0, k, h0 - 0.18), at(s1, k, h1 - 0.18), 0.1, 0.42);
        for (const y of [0.55, 1.05]) ibar("rail-green", at(s0, k, h0 + y), at(s1, k, h1 + y), 0.07, 0.08);
        solid("rail-green", [at(s0, k, h0 + 0.12), at(s1, k, h1 + 0.12), at(s1, k, h1 + 0.98), at(s0, k, h0 + 0.98)], V(q[0] * 0.02, 0, q[1] * 0.02));
        const np = Math.max(1, Math.round((s1 - s0) / 2.6)); for (let j = i ? 1 : 0; j <= np; j++) { const f = j / np, y = h0 + (h1 - h0) * f; ibar("trim-white", at(s0 + (s1 - s0) * f, k * 1.02, y - 0.3), at(s0 + (s1 - s0) * f, k * 1.02, y + cover), 0.1); }
      }
      for (const s of [-1, 1]) solid(roof, [at(s0, 0, h0 + cover + 0.42), at(s1, 0, h1 + cover + 0.42), at(s1, s * (w / 2 + 0.3), h1 + cover), at(s0, s * (w / 2 + 0.3), h0 + cover)], V(0, -0.09, 0));
      ibar("trim-white", at(s0, 0, h0 + cover + 0.42), at(s1, 0, h1 + cover + 0.42), 0.26, 0.07);
    });
    if (legs && landing) for (const s of [L * 0.45, L * 0.55]) for (const k of [-w / 2, w / 2]) if (ym > 0.6) ibar("girder-tan", at(s, k, y0 > 1 ? 5.9 : 0), at(s, k, ym - 0.4), 0.16);
    prism("concrete", [at(L - 0.1, -w / 2 - 0.2, 0), at(L - 0.1, w / 2 + 0.2, 0), at(L + 0.6, w / 2 + 0.2, 0), at(L + 0.6, -w / 2 - 0.2, 0)].map((p) => [p.x, p.z]), 0, y0 > 1 ? 0.1 : 0.12, y0 > 1 ? { skip: "abs" } : {});
  };

  /* ---- a station house, on the south (s = 1) or north (s = -1) side ---- */
  for (const s of [1, -1]) {
    const n = (v) => s * v, a0 = -113.6, a1 = -100.2, mid = (a0 + a1) / 2, nr = 9.3, yr = 13.0, sf = 0.573, sb = 0.611, yf = (v) => yr - (v - nr) * sf, q = (x, v, y) => P(x, n(v), y);
    // the walls, one solid with its gables; the floor; the lower lean-to on the east
    solid("sage", [q(a0, 4.6, 7.05), q(a0, 13.6, 7.05), q(a0, 13.6, yf(13.6) - 0.14), q(a0, nr, yr - 0.14), q(a0, 4.6, yr - (nr - 4.6) * sb - 0.14)], V(a1 - a0, zc(a1) - zc(a0), 0).set(a1 - a0, 0, zc(a1) - zc(a0)));
    solid("sage", [q(a1, 7.2, 7.05), q(a1, 13.5, 7.05), q(a1, 13.5, 10.0), q(a1, 7.2, 10.34)], V(1.9, 0, zc(a1 + 1.9) - zc(a1)));
    solid("grey-metal", [q(a1 + 0.05, 6.7, 10.5), q(a1 + 2.2, 6.7, 10.5), q(a1 + 2.2, 13.8, 10.1), q(a1 + 0.05, 13.8, 10.1)], V(0, -0.1, 0));
    // the roof, running on down to the platform's edge
    solid("grey-metal", [q(a0 - 0.45, nr, yr), q(a1 + 0.45, nr, yr), q(a1 + 0.45, 14.15, yf(14.15)), q(a0 - 0.45, 14.15, yf(14.15))], V(0, -0.12, 0));
    solid("grey-metal", [q(a0 - 0.45, nr, yr), q(a1 + 0.45, nr, yr), q(a1 + 0.45, 3.95, yr - 5.35 * sb), q(a0 - 0.45, 3.95, yr - 5.35 * sb)], V(0, -0.12, 0));
    ibar("maroon", q(a0 - 0.5, nr, yr + 0.03), q(a1 + 0.5, nr, yr + 0.03), 0.22, 0.09); ibar("trim-white", q(a0 - 0.45, 14.17, yf(14.17) - 0.08), q(a1 + 0.45, 14.17, yf(14.17) - 0.08), 0.08, 0.2);
    for (const x of [a0 - 0.47, a1 + 0.47]) {
      ibar("trim-white", q(x, nr, yr - 0.1), q(x, 14.12, yf(14.12) - 0.1), 0.08, 0.3); ibar("trim-white", q(x, nr, yr - 0.1), q(x, 4, yr - 5.3 * sb - 0.1), 0.08, 0.3);
      ibox("maroon", x, yr + 0.22, q(x, nr, 0).z, 0.12, 0.4, 0.12); ibox("maroon", x, yf(14.1) + 0.16, q(x, 14.1, 0).z, 0.1, 0.32, 0.1);
    }
    // the front over the street: white trim, dark green panels below, two maroon windows, and the bay between them (u69, u267)
    const pt = (x, v) => { const p = q(x, v, 0); return [p.x, p.z]; }, f = s > 0 ? wall(pt(a0, 13.6), pt(a1, 13.6)) : wall(pt(a1, 13.6), pt(a0, 13.6)), L = f.L, top = yf(13.6) - 0.16;
    const bayA = L * 0.325, bayB = L * 0.68;
    const dress = (w, u0, u1, at, topY) => { // panels and battens on a stretch of wall
      w.panel("sage-panel", u0, u1, 7.25, 8.3, 0.03); w.panel("trim-white", u0, u1, 6.95, 7.25, 0.09); w.panel("trim-white", u0, u1, 8.3, 8.42, 0.07); w.panel("trim-white", u0, u1, topY - 0.16, topY, 0.07);
      for (const u of at) w.panel("trim-white", u - 0.07, u + 0.07, 7.25, 8.3, 0.075), w.panel("trim-white", u - 0.07, u + 0.07, 8.42, topY - 0.16, 0.075);
    };
    const w1 = L * 0.176, w2 = L * 0.84;
    dress(f, 0, bayA, [0.07, w1 - 0.78, w1 + 0.78, bayA - 0.1], top); dress(f, bayB, L, [bayB + 0.1, w2 - 0.78, w2 + 0.78, L - 0.07], top);
    for (const u of [w1, w2]) f.window(u, 8.6, 10.0, 1.12, { frame: "maroon", f: 0.12 });
    const bw = bayB - bayA, b0 = [f.at(bayA, 0, 0.62), f.at(bayB, 0, 0.62)].map((p) => [p.x, p.z]), back = [f.at(bayB, 0, 0), f.at(bayA, 0, 0)].map((p) => [p.x, p.z]);
    prism("sage-panel", [...b0, ...back], 6.95, 10.2); prism("trim-white", [f.at(bayA - 0.1, 0, 0.74), f.at(bayB + 0.1, 0, 0.74), f.at(bayB + 0.1, 0, 0.1), f.at(bayA - 0.1, 0, 0.1)].map((p) => [p.x, p.z]), 6.8, 7.06);
    solid("grey-metal", [f.at(bayA - 0.12, 10.72, 0), f.at(bayB + 0.12, 10.72, 0), f.at(bayB + 0.12, 10.28, 0.9), f.at(bayA - 0.12, 10.28, 0.9)], V(0, -0.09, 0));
    const b = wall(b0[0], b0[1]), pw = bw / 3;
    for (const [y0, y1] of [[7.06, 7.18], [8.3, 8.42], [10.02, 10.2]]) b.panel("trim-white", 0, bw, y0, y1, 0.07);
    for (let i = 0; i <= 3; i++) { const u = Math.min(bw - 0.08, Math.max(0.08, i * pw)); b.panel("trim-white", u - 0.08, u + 0.08, 7.18, 8.3, 0.075); b.panel("trim-white", u - 0.08, u + 0.08, 8.42, 10.02, 0.075); }
    for (let i = 0; i < 3; i++) { // the lattice rail: crossed white bars round maroon diamonds
      const u0 = i * pw + 0.16, u1 = (i + 1) * pw - 0.16, um = (u0 + u1) / 2, ym = 7.74, h = 0.5, w = (u1 - u0) / 2;
      b.window((i + 0.5) * pw, 8.58, 9.9, 1.02, { frame: "maroon", f: 0.1 });
      b.poly("maroon", [[um - 0.3, ym], [um, ym - 0.3], [um + 0.3, ym], [um, ym + 0.3]], 0.03);
      for (const k of [-1, 1]) { b.bar("trim-white", um - w, ym - k * h, um + w, ym + k * h, 0.07, 0.05); b.bar("trim-white", um - w, ym, um, ym + k * h, 0.055, 0.045); b.bar("trim-white", um, ym - k * h, um + w, ym, 0.055, 0.045); }
    }
    const lean = s > 0 ? wall(pt(a1, 13.5), pt(a1 + 1.9, 13.5)) : wall(pt(a1 + 1.9, 13.5), pt(a1, 13.5)); dress(lean, 0, 1.9, [0.07, 1.83], 9.98);
    // the gable ends: battens, belt, the pointed maroon window
    for (const [x, o] of [[a0, -1], [a1, 1]]) {
      const A = pt(x, 13.6), B = pt(x, 4.6), g = (o < 0) === (s > 0) ? wall(B, A) : wall(A, B), u = (v) => ((o < 0) === (s > 0) ? v - 4.6 : 13.6 - v), c = u(nr);
      const D = o > 0 ? 10.55 : 8.3; // (the lean-to covers the east end's lower part)
      if (o < 0) { g.panel("trim-white", 0, g.L, 6.95, 7.25, 0.09); g.panel("sage-panel", 0, g.L, 7.25, 8.3, 0.03); g.panel("trim-white", 0, g.L, 8.3, 8.42, 0.07); for (const v of [4.75, 7.6, 11, 13.45]) g.panel("trim-white", u(v) - 0.07, u(v) + 0.07, 8.42, 9.8, 0.06); g.window(c, 8.6, 9.6, 1.5, { frame: "maroon", cols: 2 }); }
      g.panel("trim-white", u(nr) - 3.3, u(nr) + 3.3, Math.max(D, 10.72), Math.max(D, 10.72) + 0.12, 0.05);
      const arch = (r, y0, h) => [[c - r, y0], [c + r, y0], [c + r, y0 + h * 0.45], [c + r * 0.72, y0 + h * 0.74], [c, y0 + h], [c - r * 0.72, y0 + h * 0.74], [c - r, y0 + h * 0.45]];
      g.poly("trim-white", arch(0.5, 10.95, 1.25), 0.1); g.poly("maroon", arch(0.31, 11.1, 0.92), 0.14);
    }
    // four dormers, their ridges across the roof
    for (const fx of [0.25, 0.76]) for (const side of [1, -1]) {
      const x = a0 + (a1 - a0) * fx, v0 = side > 0 ? 12.75 : 5.7, y0 = (side > 0 ? yf(v0) : yr - (nr - v0) * sb) - 0.05, h = side > 0 ? 1.3 : 1.25, v1 = side > 0 ? nr + (yr - y0 - h) / sf + 0.3 : nr - (yr - y0 - h) / sb - 0.3, hw = 1.0;
      const w = V(0, 0, n(v1 - v0)); solid("sage", [q(x - hw, v0, y0), q(x + hw, v0, y0), q(x, v0, y0 + h)], w);
      const o = 0.22 * side; for (const e of [-1, 1]) { solid("grey-metal", [q(x, v0 + o, y0 + h + 0.12), q(x + e * (hw + 0.2), v0 + o, y0 - 0.12), q(x + e * (hw + 0.2), v1, y0 - 0.12), q(x, v1, y0 + h + 0.12)], V(0, -0.1, 0)); ibar("trim-white", q(x, v0 + o * 1.1, y0 + h + 0.04), q(x + e * (hw + 0.18), v0 + o * 1.1, y0 - 0.18), 0.07, 0.16); }
      const p1 = pt(x - hw, v0), p2 = pt(x + hw, v0), g = (side > 0) === (s > 0) ? wall(p1, p2) : wall(p2, p1);
      g.poly("maroon", [[hw - 0.6, y0 + 0.14], [hw + 0.6, y0 + 0.14], [hw, y0 + 0.92]], 0.04); for (const u of [-0.25, 0.25]) g.bar("trim-white", hw + u, y0 + 0.12, hw + u, y0 + 0.62, 0.05, 0.06); g.bar("trim-white", hw - 0.5, y0 + 0.42, hw + 0.5, y0 + 0.42, 0.05, 0.06); g.panel("trim-white", hw - 0.85, hw + 0.85, y0 + 0.02, y0 + 0.13, 0.07);
      ibox("copper-green", x, y0 + h + 0.3, q(x, v0 + o, 0).z, 0.09, 0.42, 0.09);
    }
    // the cupola: a green base, a white lattice drum, four little gables and the spire
    {
      const c = q(mid, nr, 0), sq = (r) => [[c.x - r, c.z - r], [c.x - r, c.z + r], [c.x + r, c.z + r], [c.x + r, c.z - r]];
      prism("copper-green", sq(0.86), 12.2, 13.35); prism("trim-white", sq(0.94), 13.35, 13.45); prism("trim-white", sq(0.78), 13.45, 14.2); prism("trim-white", sq(0.95), 14.2, 14.3); 
      const pyr = (r0, y0, r1, y1) => { const A = sq(r0), B = sq(r1); A.forEach((p, i) => { const j = (i + 1) % 4; face("copper-green", [V(p[0], y0, p[1]), V(A[j][0], y0, A[j][1]), V(B[j][0], y1, B[j][1]), V(B[i][0], y1, B[i][1])]); }); };
      prism("copper-green", sq(1.12), 14.3, 14.38); pyr(1.12, 14.38, 0.72, 14.8); pyr(0.62, 14.78, 0.12, 16.95); prism("maroon", sq(0.13), 16.95, 17.07); 
      for (const e of [-1, 1]) { ibar("maroon", V(c.x, 17.05, c.z), V(c.x + e * 0.2, 17.25, c.z), 0.07); }
      const S = sq(0.78); S.forEach((p, i) => { const g = wall(p, S[(i + 1) % 4]); // (the ring runs so that each wall faces out)
        for (const u of [0.42, 0.78, 1.14]) for (const k of [-1, 1]) g.bar("sage-panel", u - 0.18, 13.83 - k * 0.27, u + 0.18, 13.83 + k * 0.27, 0.05, 0.02);
        const T = sq(0.8), t = wall(T[i], T[(i + 1) % 4]); t.poly("copper-green", [[0.38, 14.42], [1.22, 14.42], [0.8, 15.2]], 0.16, -0.5); t.poly("sage-panel", [[0.6, 14.52], [1.0, 14.52], [0.8, 14.9]], 0.2, 0.14);
        ibar("maroon", t.at(0.8, 15.15, 0.16), t.at(0.8, 15.4, 0.2), 0.08); });
    }
    // the front girder over Ashland, on its own lattice columns, with curved brackets (u69)
    const gz = 13.3, G0 = a0 - 0.3, G1 = a1 + 1.9; for (const v of [gz]) {
      solid("girder-tan", [q(G0, v, 5.55), q(G1, v, 5.55), q(G1, v, 6.95), q(G0, v, 6.95)], V(0, 0, n(-0.3)));
      for (const y of [5.57, 6.92]) ibar("girder-tan", q(G0, v - 0.15, y), q(G1, v - 0.15, y), 0.52, 0.07); for (let x = G0 + 0.5; x < G1; x += 1.12) ibox("girder-tan", x, 6.24, q(x, v + 0.04, 0).z, 0.1, 1.26, 0.1);
      for (const x of [a0 + 0.35, a1 - 0.35]) { column(x, n(v - 0.15), 5.55); for (const e of [-1, 1]) solid("girder-tan", [q(x + e * 0.24, v - 0.1, 5.54), q(x + e * 1.25, v - 0.1, 5.54), q(x + e * 0.7, v - 0.1, 5.22), q(x + e * 0.38, v - 0.1, 4.85), q(x + e * 0.24, v - 0.1, 4.3)], V(0, 0, n(-0.12))); }
    }
    solid("old-iron", [q(a0, 6.8, 6.6), q(a1 + 1.9, 6.8, 6.6), q(a1 + 1.9, 13, 6.6), q(a0, 13, 6.6)], V(0, 0.44, 0)); for (const x of [a0 + 0.4, mid, a1 - 0.4]) ibar("old-iron", q(x, 6.2, 6.0), q(x, 13, 6.0), 0.34, 1.1);
    // a cooling unit on a low bracket at the west gable (u159, u111)
    ibox("trim-white", a0 - 0.45, 10.35, q(a0, 11.6, 0).z, 0.5, 0.75, 1.0); ibox("rail-green", a0 - 0.72, 10.35, q(a0, 11.6, 0).z, 0.05, 0.5, 0.5);
    // the platform side: doors and a white wall under the roof
    { const g = s > 0 ? wall(pt(a1, 4.6), pt(a0, 4.6)) : wall(pt(a0, 4.6), pt(a1, 4.6)); for (const u of [2.2, 5, 8.4, 11.2]) g.window(u, 7.5, 9.5, 1.5, { frame: "maroon", cols: 2 }); g.panel("trim-white", 0, g.L, 7.3, 7.42, 0.05); }
  }
  // the houses' stairs down to Ashland: a glazed landing west of each house, then the flight
  for (const [s, z0, z1, x] of [[1, -81.6, -65.6, -115.3], [-1, -103.8, -119.6, -119.2]]) {
    const e = -113.6, w = x - 1.3, zA = s > 0 ? -86.2 : -100.0, lo = Math.min(zA, z0), hi = Math.max(zA, z0), xa = w, xb = e - 0.02;
    box("platform-boards", xa, xb, 7.1, 7.3, lo, hi); box("girder-tan", xa, xb, 6.6, 7.08, lo + 0.05, hi - 0.05);
    for (const y of [7.75, 8.35]) { ibar("rail-green", V(xa + 0.06, y, lo), V(xa + 0.06, y, hi), 0.07); }
    box("glass", xa + 0.04, xa + 0.09, 7.5, 9.7, lo + 0.1, hi - 0.1); for (let k = 0; k <= 4; k++) ibox("trim-white", xa + 0.06, 8.6, lo + (hi - lo) * k / 4, 0.13, 2.6, 0.13);
    box("rust-metal", xa - 0.3, xb - 0.03, 9.9, 10.02, lo - 0.25, hi + 0.25); box("trim-white", xa - 0.34, xb, 9.76, 9.9, lo - 0.2, hi + 0.2);
    for (const zz of [lo + 0.4, hi - 0.4]) ibox("girder-tan", xa + 0.3, 3.3, zz, 0.22, 6.6, 0.22);
    stair([x, z0], [x, z1], 7.3, 0.12, 2.2, "rust-metal");
  }
  // the covered walk from the south house to the elevators, and the stair down from it into the park (u216, u222)
  run("platform-boards", -98.2, -68.8, 6.72, 11.1, 7.1, FLOOR); run("trim-white", -98.2, -68.8, 11.1, 11.22, 6.9, 7.35); run("old-iron", -98.2, -68.8, 6.9, 7.1, 6.3, 7.08); run("girder-tan", -98.2, -68.8, 10.7, 10.95, 6.4, 7.08);
  slope("green-metal", -97.9, -84.3, 7.0, 10.05, 11.4, 9.85); slope("green-metal", -84.3, -68.8, 8.95, 9.98, 11.4, 9.85);
  for (let x = -96.5; x < -69; x += 3.05) { const p = P(x, 11, 0); ibox("trim-white", p.x, 8.55, p.z, 0.12, 2.6, 0.12); }
  for (const [a, b] of [[-98.1, -87.6], [-84.7, -68.8]]) { for (const y of [7.6, 8.05, 8.5]) rope("rail-green", a, b, 11.02, y, 0.06, 0.07); run("rail-green", a, b, 11.0, 11.03, 7.6, 8.45); }
  for (const x of [-97.6, -88, -78.5]) { const p = P(x, 10.8, 0); ibox("girder-tan", p.x, 3.2, p.z, 0.24, 6.4, 0.24); ibox("concrete", p.x, 0.2, p.z, 0.6, 0.4, 0.6); }
  stair([-86.1, zc(-86) + 11.2], [-86.1, -66], 7.3, 0.12, 2.4, "green-metal");
  // the stairs down at the east ends, beyond the last canopy (u213)
  for (const s of [1, -1]) {
    const m = (v) => s * v, lo = Math.min(m(6.72), m(9.1)), hi = Math.max(m(6.72), m(9.1)); run("platform-boards", -3.6, 0.2, lo, hi, 7.1, FLOOR); run("girder-tan", -3.6, 0.2, lo + 0.1, hi - 0.1, 6.5, 7.08); slope("green-metal", -3.9, 0.4, m(6.95), 10.0, m(9.4), 9.75);
    for (const x of [-3.5, 0.1]) { const p = P(x, m(9), 0); ibox("trim-white", p.x, 8.5, p.z, 0.12, 2.5, 0.12); ibox("girder-tan", p.x, 3.25, p.z, 0.2, 6.5, 0.2); } run("rail-green", -3.5, 0.1, m(9.02) - 0.02, m(9.02) + 0.02, 7.5, 8.5);
    const q = (x) => [x, zc(x) + m(7.95)]; stair(q(0.2), q(13.2), 7.3, 0.12, 1.9, "green-metal");
  }

  /* ---- the elevator towers, their lobbies and the covered bridge over the tracks (u111, u216) ---- */
  const tower = (x0, x1, z0, z1, h) => {
    box("sage", x0, x1, 0, h - 0.5, z0, z1, { skip: "ab" }); box("concrete", x0 - 0.12, x1 + 0.12, 0, 0.5, z0 - 0.12, z1 + 0.12);
    box("trim-white", x0 - 0.14, x1 + 0.14, h - 0.62, h - 0.46, z0 - 0.14, z1 + 0.14); box("green-metal", x0 - 0.3, x1 + 0.3, h - 0.46, h - 0.18, z0 - 0.3, z1 + 0.3); box("green-metal", x0 + 0.1, x1 - 0.1, h - 0.18, h, z0 + 0.1, z1 - 0.1);
    for (const g of [wall([x0, z1], [x1, z1]), wall([x1, z1], [x1, z0]), wall([x1, z0], [x0, z0]), wall([x0, z0], [x0, z1])]) {
      g.panel("trim-white", 0, 0.16, 0.5, h - 0.62, 0.06); g.panel("trim-white", g.L - 0.16, g.L, 0.5, h - 0.62, 0.06);
      const k = Math.round((h - 1.1) / 1.25), dy = (h - 1.12) / k; for (let i = 0; i < k; i++) { const y = 0.5 + i * dy; if (i) g.panel("trim-white", 0.16, g.L - 0.16, y - 0.05, y + 0.05, 0.05); if (i % 2 === 0) g.panel("sage-panel", 0.16, g.L - 0.16, y + 0.05, y + dy - 0.05, 0.025); }
    }
  };
  tower(-68.6, -65.65, -87.35, -84.6, 19.2); tower(-68.95, -66.55, -103.55, -100.75, 19.2); tower(-68.5, -65.55, -84.35, -81.8, 14.3);
  for (const s of [1, -1]) { // the lobbies at platform level, and the bridge's stairs, west of the towers
    const z = (x, n) => zc(x) + s * n, x0 = s > 0 ? -65.4 : -66.3, zs = [z(-64, 6.8), z(-64, s > 0 ? 12 : 9.8)].sort((a, b) => a - b); box("sage", x0, -61.6, 7.05, 10.3, zs[0], zs[1]); box("green-metal", x0, -61.3, 10.3, 10.5, zs[0] - 0.3, zs[1] + 0.3); box("trim-white", x0 - 0.02, -61.54, 6.85, 7.2, zs[0] - 0.06, zs[1] + 0.06);
    const o = s > 0 ? wall([x0, zs[1]], [-61.6, zs[1]]) : wall([-61.6, zs[0]], [x0, zs[0]]); o.panel("sage-panel", 0.1, o.L - 0.1, 7.3, 8.3, 0.03); o.panel("trim-white", 0, o.L, 8.3, 8.42, 0.06); o.window(o.L / 2, 8.6, 9.8, 2.2, { frame: "trim-white", rows: 1, cols: 3 });
    for (const x of [-65, -62]) for (const zz of [zs[0] + 0.3, zs[1] - 0.3]) ibox("girder-tan", x, 3.4, zz, 0.2, 6.9, 0.2);
    const q = (x) => [x, z(x, 7.75)]; if (s < 0) run("platform-boards", -86.2, -84.1, -9, -6.72, 7.1, FLOOR); stair(q(-84.2), q(-73.4), 7.3, 11.6, 1.8, "green-metal", { landing: false, cover: 2.3 });
  }
  { // the bridge
    const a = -73.3, b = -69.1, n0 = -9.6, n1 = 9.6, B = (x, n, y) => P(-71.2, n, y).setX(x), beam = (m, x, y, w, h) => ibar(m, B(x, n0, y), B(x, n1, y), w, h);
    solid("platform-boards", [B(a, n0 + 0.04, 11.6), B(b, n0 + 0.04, 11.6), B(b, n1 - 0.04, 11.6), B(a, n1 - 0.04, 11.6)], V(0, -0.14, 0)); solid("old-iron", [B(a + 0.3, n0, 11.44), B(b - 0.3, n0, 11.44), B(b - 0.3, n1, 11.44), B(a + 0.3, n1, 11.44)], V(0, -0.2, 0), { skip: "a" });
    for (const x of [a, b]) {
      beam("trim-white", x, 11.4, 0.16, 0.62); beam("trim-white", x, 14.25, 0.14, 0.2); for (const y of [12.0, 12.4, 12.8]) beam("rail-green", x, y, 0.06, 0.08);
      for (let k = 0; k <= 8; k++) { const n = n0 + (n1 - n0) * k / 8, p = B(x, n, 0); if (x === a && Math.abs(n) > 6.6 && Math.abs(n) < 9) continue; ibox("trim-white", p.x, 12.9, p.z, 0.13, 2.6, 0.13); }
      solid("rail-green", [B(x, n0 + (x === a ? 3 : 0), 11.8), B(x, n1 - (x === a ? 3 : 0), 11.8), B(x, n1 - (x === a ? 3 : 0), 12.72), B(x, n0 + (x === a ? 3 : 0), 12.72)], V(0.025, 0, 0));
      const e = x === a ? a - 0.45 : b + 0.45; solid("green-metal", [B(-71.2, n0 - 0.3, 15.2), B(-71.2, n1 + 0.3, 15.2), B(e, n1 + 0.3, 14.3), B(e, n0 - 0.3, 14.3)], V(0, -0.1, 0));
    }
    beam("trim-white", -71.2, 15.22, 0.3, 0.07);
    for (const n of [n0, n1]) { solid("sage", [B(a, n, 14.25), B(b, n, 14.25), B(-71.2, n, 15.06)], V(0, 0, n < 0 ? 0.1 : -0.1)); solid("sage", [B(a, n, 11.7), B(b, n, 11.7), B(b, n, 14.15), B(a, n, 14.15)], V(0, 0, n < 0 ? 0.1 : -0.1)); }
    for (const n of [-9.2, -6.75, 6.75, 9.2]) for (const x of [a + 0.2, b - 0.2]) { const p = B(x, n, 0); ibox("trim-white", p.x, 5.6, p.z, 0.22, 11.2, 0.22); }
  }

  /* ======== the Lake St row ======== */
  const unitBox = (x, y, z, w = 1.6, h = 1, d = 1.3) => { box("roof-pale", x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2, { skip: "b" }); box("concrete", x - w / 2 + 0.2, x + w / 2 - 0.2, y + h, y + h + 0.08, z - d / 2 + 0.2, z + d / 2 - 0.2, { skip: "b" }); };
  { // 1538-1546 W Lake: the black barrel roof on the west, flat roofs on the east
    const E = -29.6, x0 = -64.9, z0 = -151.3, z1 = -111.2, N = 14, half = (E - x0) / 2, xm = (E + x0) / 2, crown = 9.4, spring = 6.4, R = (half * half + 3 * 3) / 6, th = Math.asin(half / R), arc = (r, k) => { const a = -th + 2 * th * k / N; return [xm + r * Math.sin(a), crown - R + r * Math.cos(a)]; };
    box("brick-red", x0, E, 0, spring, z0, z1, { skip: "ab" });
    for (let k = 0; k < N; k++) { const [xa, ya] = arc(R, k), [xb, yb] = arc(R, k + 1); face("roof-black", [V(xa, ya, z1 - 0.3), V(xb, yb, z1 - 0.3), V(xb, yb, z0 + 0.3), V(xa, ya, z0 + 0.3)]); }
    for (const [z, d] of [[z1, -0.3], [z0, 0.3]]) { const pts = [V(x0, spring, z), V(E, spring, z)]; for (let k = N; k >= 0; k--) { const [x, y] = arc(R + 0.35, k); pts.push(V(Math.min(E, Math.max(x0, x)), y, z)); } solid("brick-red", pts, V(0, 0, d)); }
    box("roof-pale", -48.6, -45.2, 9.2, 9.75, -146, -118.5, { skip: "b" }); for (let z = -145; z < -119; z += 2.6) ibox("concrete", -46.9, 9.78, z, 3.5, 0.07, 0.12);
    for (const [x, z] of [[-56, -124], [-38, -132], [-57, -141]]) ibox("roof-pale", x, 8.9, z, 0.7, 1.1, 0.7);
    flatBlock("brick-red", "roof-black", [[x0, -111.2], [x0 + 0.02, -106], [E, -106.6], [E, -111.2]], 6.3); flatBlock("brick-tan", "roof-pale", [[E, -151.6], [E, -106.7], [-15.9, -107], [-15.9, -152]], 6.5); flatBlock("brick-tan", "roof-pale", [[-15.9, -152], [-15.9, -107], [-3.9, -107.2], [-4.5, -152.2]], 4.9);
    unitBox(-24, 6, -126, 2.4); unitBox(-20, 6, -141); unitBox(-10, 4.4, -118, 1.8); for (const z of [-114, -133, -146]) { box("glass", -25.5, -22.5, 6, 6.35, z - 1, z + 1, { skip: "b" }); ibox("concrete", -24, 6.38, z, 0.12, 0.08, 2); }
    box("ivy", x0 - 0.28, x0, 0, 6.1, -150.6, -110.2); box("ivy", x0 - 0.4, x0 + 1.4, 0, 7.9, -112.6, -110.7);
    // (no usable photo of the fronts: plain bays, assumed)
    const f = wall([x0, -106], [E, -106.6]); for (const u of [4, 10, 16, 28.5]) f.window(u, 1.5, 3.9, 3.6, { frame: "timber-dark", cols: 4 }); f.panel("timber-dark", 20.4, 24, 0, 3.6, 0.06); f.panel("concrete", 0, f.L, 4.6, 4.85, 0.08);
    const g = wall([E, -106.7], [-15.9, -107]); for (const u of [3.4, 10.4]) g.window(u, 1.3, 3.7, 3.8, { frame: "timber-dark", cols: 4 }); g.panel("timber-dark", 6.2, 7.6, 0, 2.6, 0.06); g.panel("concrete", 0, g.L, 4.9, 5.1, 0.08);
    const h = wall([-15.9, -107], [-3.9, -107.2]); h.panel("timber-dark", 1.2, 4.6, 0, 3.2, 0.06); h.window(8, 1.3, 3.2, 4.4, { frame: "timber-dark", cols: 4 }); h.panel("concrete", 0, h.L, 4.0, 4.2, 0.08);
  }
  { // 1534 W Lake and 208 N Justine
    flatBlock("brick-red", "roof-pale", [[-3.3, -120.4], [-3.2, -107.25], [4.0, -107.35], [3.75, -120.5]], 9.1); flatBlock("brick-red", "roof-pale", [[-3.8, -135.5], [-3.3, -120.45], [3.75, -120.5], [3.4, -135.8]], 4.8);
    flatBlock("brick-tan", "roof-pale", [[3.72, -134.6], [4.42, -107.15], [11.5, -107.4], [11, -134.7]], 8.5); unitBox(0.4, 8.6, -114); unitBox(7.6, 8, -122, 2); unitBox(7.4, 8, -112, 1.2, 0.8, 1); box("brick-red", 1.6, 2.4, 8.6, 10, -119, -118.2);
    const a = wall([-3.2, -107.25], [4.0, -107.35]), b = wall([4.42, -107.15], [11.5, -107.4]), c = wall([11.5, -107.4], [11, -134.7]);
    for (const u of [1.7, 5.4]) a.window(u, 5.2, 7.1, 1.7); a.window(4.9, 1.1, 3.2, 3, { cols: 3 }); a.panel("timber-dark", 0.9, 2.1, 0, 2.7, 0.06); a.panel("concrete", 0, a.L, 7.9, 8.1, 0.08); a.panel("concrete", 0, a.L, 3.9, 4.1, 0.08);
    for (const u of [1.7, 5.3]) { b.window(u, 4.9, 6.7, 1.6); b.window(u, 1.1, 3.1, 1.8); } for (let u = 2.4; u < 27; u += 4.4) { c.window(u, 4.9, 6.6, 1.5); if (Math.abs(u - 11.2) > 1) c.window(u, 1.2, 2.9, 1.5); else c.panel("timber-dark", u - 0.6, u + 0.6, 0, 2.6, 0.06); }
    for (const w of [b, c]) { w.panel("concrete", 0, w.L, 7.5, 7.68, 0.08); w.panel("concrete", 0, w.L, 3.8, 3.96, 0.08); }
  }
  { // 1500-1506 W Lake: tan brick, four ridges and the solar panels on the south one (u210, u213)
    const r = [[62.9, -154.4], [63.9, -108.8], [108.8, -109.8], [107.8, -155.6], [106.7, -155.6], [106.6, -160.1], [75.4, -159.3], [75.5, -154.6]]; flatBlock("brick-tan", "roof-pale", r, 9.3, { parapet: 0.6 });
    const n = 4, za = -148.6, dz = 8.2; box("brick-tan", 69.4, 102.4, 8.65, 9.5, za - 0.05, za + n * dz + 0.05, { skip: "ab" });
    for (let i = 0; i < n; i++) { const z0 = za + i * dz, z1 = z0 + dz, zm = (z0 + z1) / 2, y0 = 9.5, y1 = 12.3;
      face("grey-metal", [V(69, y0, z1), V(102.8, y0, z1), V(102.8, y1, zm), V(69, y1, zm)]); face("grey-metal", [V(102.8, y0, z0), V(69, y0, z0), V(69, y1, zm), V(102.8, y1, zm)]);
      for (const [x, d] of [[69.4, 0.3], [102.4, -0.3]]) solid("brick-tan", [V(x, y0, z0), V(x, y0, z1), V(x, y1 - 0.06, zm)], V(d, 0, 0)); ibar("roof-pale", V(69, y1 + 0.03, zm), V(102.8, y1 + 0.03, zm), 0.4, 0.1);
      if (i === 3) { const p = (x, t, u = 0.14) => V(x, y1 + (y0 - y1) * t + u, zm + (z1 - zm) * t); for (let k = 0; k < 4; k++) solid("solar", [p(71 + k * 7.6, 0.94), p(78.2 + k * 7.6, 0.94), p(78.2 + k * 7.6, 0.1), p(71 + k * 7.6, 0.1)], V(0, -0.09, 0)); } }
    unitBox(66.4, 8.7, -120, 1.6, 1.2, 2.4); unitBox(105.4, 8.7, -140, 1.6); unitBox(90, 8.7, -156, 2.4);
    const s = wall([63.9, -108.8], [108.8, -109.8]), w = wall([62.9, -154.4], [63.9, -108.8]), e = wall([108.8, -109.8], [107.8, -155.6]);
    for (const [g, k] of [[s, 9], [w, 9], [e, 9]]) { const du = g.L / k; for (let i = 0; i < k; i++) { const u = (i + 0.5) * du; g.window(u, 5.2, 7.3, 2.9, { frame: "concrete", cols: 4, rows: 3 }); if (g === s && i === 4) g.panel("timber-dark", u - 1.6, u + 1.6, 0, 3.6, 0.06); else g.window(u, 1.3, 3.6, 2.9, { frame: "concrete", cols: 4, rows: 2 }); g.panel("brick-tan", i * du, i * du + 0.5, 0, 8.6, 0.14); } g.panel("concrete", 0, g.L, 8.62, 8.86, 0.12); g.panel("concrete", 0, g.L, 4.3, 4.5, 0.17); }
  }
  { // 1600 W Lake: white below, purple above, the stepped parapet (u267); tan at the corner (u69)
    const r = [[-132.1, -136.2], [-131.2, -103.5], [-121.7, -103.7], [-122.5, -136.5]]; flatBlock("wall-white", "roof-black", r, 4.7); unitBox(-127, 4.2, -112, 1.5, 0.9, 1.2); unitBox(-127.6, 4.2, -126, 1.2);
    const e = wall([-121.7, -103.7], [-122.5, -136.5]), s = wall([-131.2, -103.5], [-121.7, -103.7]), L = e.L;
    e.panel("brick-purple", -0.05, L + 0.04, 3.35, 4.78, 0.09, -0.32); for (const [a, b, h] of [[-0.05, 4.5, 5.3], [13, 19, 5.25], [L - 4.5, L + 0.04, 5.3]]) { e.panel("brick-purple", a, b, 4.78, h, 0.09, -0.32); e.panel("roof-pale", a - 0.1, b + 0.1, h, h + 0.1, 0.14, -0.36); }
    for (const u of [2, 6.5, 12.6, 19.4, 25, 30.6]) for (const y of [3.55, 3.98, 4.4]) e.panel("wall-white", u - 0.22, u + 0.22, y, y + 0.26, 0.12);
    for (const u of [4.4, 9.6, 15, 27]) { e.window(u, 1.3, 2.5, 1.7, { frame: "fence", rows: 1, cols: 6 }); } e.panel("timber-dark", 21, 22, 0, 2.2, 0.06); solid("rail-green", [e.at(20.7, 3.0, 0.02), e.at(22.3, 3.0, 0.02), e.at(22.3, 2.5, 1.0), e.at(20.7, 2.5, 1.0)], V(0, -0.06, 0)); e.panel("concrete", 0, L, 0, 0.4, 0.05);
    s.panel("brick-tan", 0, s.L, 0, 4.72, 0.07); s.panel("brick-purple", 0, s.L, 4.72, 5.2, 0.1, -0.3); s.window(2.6, 1, 2.9, 2.6, { frame: "timber-dark", cols: 2 }); s.panel("timber-dark", 5.4, 6.8, 0, 2.6, 0.12); s.window(8.2, 1, 2.9, 1.4, { frame: "timber-dark" }); s.panel("maroon", 0.8, s.L - 0.8, 3.5, 4.2, 0.12);
  }

  /* ======== the park's buildings ======== */
  { // the fieldhouse (u204, u207): cream half-timbered gables over red-brown brick, a turret at the south-east
    const timbered = (w, base, half, ridge, k = 9) => { const c = w.L / 2; for (let i = 0; i <= k; i++) { const u = -half * 0.9 + 1.8 * half * i / k, h = (1 - Math.abs(u) / half) * (ridge - base); if (h > 0.35) w.bar("timber-dark", c + u, base + 0.05, c + u, base + h - 0.12, 0.11, 0.03); } w.panel("timber-dark", c - half, c + half, base - 0.12, base + 0.06, 0.07); };
    const ring = [[86.9, 30.2], [86.8, 12.1], [92.1, 12.1], [92.1, 2.2], [90.3, 2.2], [90.2, -4.4], [107.2, -4.4], [107.2, 3.4], [105.9, 3.4], [106, 30.2]]; prism("brick-brown", ring, 0, 4.7, { skip: "ab" }); prism("concrete", inset(ring, -0.1), 0, 0.55, {});
    // the south part: a wide gable to the west, another to the south
    gable("shingle", "cream", 86.9, 106, 13.6, 27.6, 4.7, 9.7, "x", { trim: "cream", over: 0.7 }); gable("shingle", "cream", 88.2, 98.4, 20.6, 30.2, 4.7, 9.0, "z", { ends: "b", trim: "cream", over: 0.7 }); box("shingle", 86.9, 106, 4.62, 4.7, 12.1, 30.2, { skip: "b" });
    const W = wall([86.9, 13.6], [86.9, 27.6]); timbered(W, 4.9, 6.6, 9.4, 13); W.window(7, 5.6, 6.8, 3.2, { frame: "cream", cols: 4, rows: 1 }); solid("cream", [W.at(5.1, 7.5, 0.05), W.at(8.9, 7.5, 0.05), W.at(8.9, 7.05, 0.9), W.at(5.1, 7.05, 0.9)], V(0, -0.06, 0));
    const S = wall([88.2, 30.2], [98.4, 30.2]); timbered(S, 4.9, 4.8, 8.7, 9); S.window(5.1, 5.5, 7.1, 1.7, { frame: "timber-dark", cols: 2 });
    // the long wing north, with its shed dormer, and the cross gable at the end
    gable("shingle", "cream", 92.1, 105.9, 2.4, 20.6, 4.7, 9.4, "z", { ends: "" , over: 0.6 }); gable("shingle", "cream", 90.3, 107.2, -4.4, 3.2, 5.2, 9.6, "x", { trim: "cream", over: 0.6, base: 0.5 });
    box("cream", 92.6, 97, 5.5, 7.1, 4, 11.4, { skip: "b" }); solid("shingle", [V(92.1, 7.1, 3.7), V(92.1, 7.1, 11.7), V(98.6, 8.75, 11.7), V(98.6, 8.75, 3.7)], V(0, 0.14, 0)); const d = wall([92.6, 4], [92.6, 11.4]); for (const u of [0.8, 1.95, 3.1, 4.3, 5.45, 6.6]) d.window(u, 5.75, 6.75, 0.85, { frame: "timber-dark", rows: 1, f: 0.06 });
    for (const [a, b] of [[[90.3, -4.4], [90.3, 3.2]], [[107.2, 3.2], [107.2, -4.4]]]) { const w = wall(a, b); timbered(w, 5.4, 3.5, 9.2, 7); w.window(3.8, 5.9, 7.2, 1.3, { frame: "timber-dark" }); }
    // brick walls: rows of windows under the eaves, the porch, the doors
    const row = (a, b, us, y0 = 2.2, y1 = 3.9, wd = 1.1) => { const w = wall(a, b); for (const u of us) w.window(u, y0, y1, wd, { frame: "cream" }); w.panel("concrete", 0, w.L, 1.05, 1.2, 0.07); return w; };
    row([86.8, 12.1], [86.9, 30.2], [2, 3.5, 5, 8, 9.5, 12.6, 14.1, 16.2]); const T = row([86.9, 30.2], [106, 30.2], [3, 5, 9, 11.3]); T.panel("timber-dark", 6.4, 7.8, 0.3, 2.7, 0.08); row([106, 30.2], [105.9, 3.4], [6.5, 9, 11.5, 14, 17, 19.5, 22, 24.5]); row([92.1, 2.2], [92.1, 12.1], [1.6, 3.4, 6.4, 8.2]); row([90.2, -4.4], [90.3, 2.2], [1.6, 3.3, 5]); row([107.2, -4.4], [90.2, -4.4], [2.5, 5, 8.5, 12, 14.5]); row([107.2, 3.4], [107.2, -4.4], [2, 5.6]);
    solid("rail-green", [V(91.9, 3.3, 5.6), V(91.9, 3.3, 8.8), V(89.6, 2.8, 8.8), V(89.6, 2.8, 5.6)], V(0, -0.1, 0)); for (const z of [5.8, 8.6]) ibox("timber-dark", 89.8, 1.4, z, 0.14, 2.7, 0.14);
    // steps and a rail at the south door
    for (let i = 0; i < 3; i++) box("concrete", 92.4 - 0 + 0.2, 95.2, 0, 0.45 - i * 0.14, 30.3, 31 + i * 0.35, {});
    // the turret and its cone, and the chimney
    const c = [102.6, 29.3], r = 2.35, n = 16, circ = (q, y) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI; return V(c[0] + q * Math.cos(a), y, c[1] + q * Math.sin(a)); });
    solid("brick-brown", circ(r, 7.2), V(0, -7.2, 0), { skip: "ab" }); solid("timber-dark", circ(r + 0.45, 7.25), V(0, -0.2, 0)); const B = circ(r + 0.5, 7.25), K = [[2.0, 9.3], [1.0, 11.8], [0.12, 13.9]]; let lo = B; for (const [q, y] of K) { const up = circ(q, y); lo.forEach((p, i) => { const j = (i + 1) % n; face("shingle", [lo[j], p, up[i], up[j]]); }); lo = up; } ibox("copper-green", c[0], 14.1, c[1], 0.3, 0.6, 0.3);
    for (const a of [-0.35, 0.35, 1.05, 1.75, 2.45]) { const t = [c[0] + (r * 0.985) * Math.cos(a), c[1] + (r * 0.985) * Math.sin(a)], u = [-Math.sin(a), Math.cos(a)]; const w = wall([t[0] - u[0] * -0.45, t[1] - u[1] * -0.45], [t[0] + u[0] * -0.45, t[1] + u[1] * -0.45]); w.window(0.45, 4.6, 6.4, 0.62, { frame: "cream", f: 0.07 }); }
    box("brick-red", 100.6, 102, 6, 12.2, 11.6, 12.8, { skip: "b" }); box("concrete", 100.45, 102.15, 12.2, 12.45, 11.45, 12.95); ibox("concrete", 94.6, 9.0, 18.6, 0.5, 0.9, 0.5);
  }
  { // the gymnasium (u192, u216): brown hipped roofs, three cross gables, the tall chimney
    box("brick-brown", -61.4, -40.4, 0, 4.6, -78.8, -61.8, { skip: "ab" }); box("brick-brown", -40.4, -20.9, 0, 5.4, -80.2, -61.3, { skip: "ab" }); box("brick-brown", -20.9, 0.2, 0, 4.6, -80, -63, { skip: "ab" }); box("concrete", -61.5, 0.3, 0, 0.5, -78.9, -61.7, { skip: "b" });
    hip("shingle", -61.4, -39.8, -78.8, -61.8, 4.6, 7.7); hip("shingle", -21.6, 0.2, -80, -63, 4.6, 7.7);
    gable("shingle", "brick-brown", -40.4, -20.9, -80.2, -61.3, 5.4, 9.0, "x", { over: 0.45, trim: "timber-dark" });
    const cross = (x, z0, z1, ends) => gable("shingle", "brick-brown", x - 2.7, x + 2.7, z0, z1, 5.4, 8.7, "z", { over: 0.4, ends, trim: "cream" });
    cross(-37.5, -70.7, -60.9, "b"); cross(-23.7, -70.7, -60.9, "b"); cross(-23.7, -80.6, -70.7, "a"); for (const x of [-37.5, -23.7]) box("brick-brown", x - 2.7, x + 2.7, 0, 5.4, -61.35, -60.9, { skip: "ab" }); box("brick-brown", -26.4, -21, 0, 5.4, -80.6, -80.1, { skip: "ab" });
    for (const x of [-37.5, -23.7]) { const w = wall([x - 2.7, -60.9], [x + 2.7, -60.9]); w.window(2.7, 3.9, 6.1, 1.5, { frame: "cream", cols: 2, f: 0.22 }); w.panel("timber-dark", 1.9, 3.5, 0.02, 2.5, 0.08); w.panel("concrete", 1.55, 1.9, 0, 2.9, 0.12); w.panel("concrete", 3.5, 3.85, 0, 2.9, 0.12); w.panel("concrete", 1.5, 3.9, 2.9, 3.25, 0.14); }
    const c = wall([-34.6, -61.3], [-26.6, -61.3]); for (const u of [1.1, 3, 5, 6.9]) c.window(u, 2, 4.3, 1.15, { frame: "timber-dark", rows: 3, cols: 2 }); for (const u of [0.1, 2.05, 4, 5.95, 7.9]) c.panel("brick-brown", u - 0.18, u + 0.18, 0.5, 4.9, 0.16);
    const lowRow = (w, us) => { for (const u of us) w.window(u, 2.5, 3.6, 1.5, { frame: "cream", rows: 1, cols: 2, f: 0.1 }); w.panel("concrete", 0, w.L, 1.3, 1.45, 0.06); };
    lowRow(wall([-61.4, -61.8], [-40.6, -61.8]), [2.5, 5.7, 8.9, 12.1, 15.3, 18.5]); lowRow(wall([-20.7, -63], [0.2, -63]), [2.6, 5.8, 9, 12.2, 15.4, 18.6]); lowRow(wall([0.2, -80], [-20.7, -80]), [3, 7, 11, 15, 19]); lowRow(wall([-40.6, -78.8], [-61.4, -78.8]), [3, 7, 11, 15, 19]); lowRow(wall([-61.4, -78.8], [-61.4, -61.8]), [3, 8.5, 14]); lowRow(wall([0.2, -63], [0.2, -80]), [3, 8.5, 14]);
    // the long pale skylight on the east wing, the boxed ridge with three vents on the west one
    solid("copper-green", [V(-18, 8.05, -73.6), V(-4.8, 8.05, -73.6), V(-4.8, 8.05, -69.4), V(-18, 8.05, -69.4)], V(0, -1.1, 0)); for (let x = -17; x < -5; x += 1.45) ibox("trim-white", x, 8.08, -71.5, 0.1, 0.07, 4.3);
    box("shingle", -56.4, -43, 7, 7.95, -72.6, -68.4, { skip: "b" }); for (const x of [-54, -50, -46]) { ibox("concrete", x, 8.4, -70.4, 0.8, 1, 0.8); ibox("roof-pale", x, 8.95, -70.4, 1.1, 0.14, 1.1); }
    box("brick-brown", -32.1, -30.2, 0, 21.6, -82, -80.2, { skip: "b" }); box("brick-brown", -32.3, -30, 20.2, 20.8, -82.2, -80.0); box("concrete", -32.25, -30.05, 21.6, 22, -82.15, -80.05);
    // the slatted shelter at the west end (u216)
    for (let z = -78; z < -62; z += 0.5) ibox("roof-pale", -64.6, 3.45, z, 5.8, 0.14, 0.16); for (const x of [-67.1, -62.2]) { ibar("trim-white", V(x, 3.3, -78.2), V(x, 3.3, -62), 0.16, 0.2); for (const z of [-78, -72.7, -67.4, -62.2]) ibox("trim-white", x, 1.6, z, 0.2, 3.2, 0.2); }
  }
  // the small park building, brown hipped roof
  box("brick-brown", 8.8, 17.8, 0, 3.3, -68.4, -52.3, { skip: "ab" }); hip("shingle", 8.8, 17.8, -68.4, -52.3, 3.3, 5.3, 0.6); { const w = wall([8.8, -68.4], [8.8, -52.3]), e = wall([17.8, -52.3], [17.8, -68.4]), s = wall([8.8, -52.3], [17.8, -52.3]); for (const g of [w, e]) { for (const u of [2.5, 6, 13.4]) g.window(u, 1.2, 2.5, 1.4, { frame: "cream" }); g.panel("timber-dark", 8.8, 10.2, 0.05, 2.3, 0.06); } s.window(4.5, 1.2, 2.5, 2.4, { frame: "cream", cols: 2 }); }

  /* ======== the park's ground: flat layers, each a clear step above the last ======== */
  const flat = (m, ring, y, h = 0.05) => prism(m, ring, y - h, y, { skip: "b" });
  for (const r of BOUNDARY) { flat("grass", r, 0.05, 0.05); }
  // walks: strips with mitred corners; where two meet, one lies 2.5 cm over the other
  const segd = (a, b, c, d) => { let m = 1e9; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) m = Math.min(m, Math.hypot(a[0] + (b[0] - a[0]) * i / 12 - c[0] - (d[0] - c[0]) * j / 12, a[1] + (b[1] - a[1]) * i / 12 - c[1] - (d[1] - c[1]) * j / 12)); return m; }, laid = [];
  for (const [w, kind, line] of PATHS) {
    const used = new Set(); for (const [l2, lev] of laid) { let hit = false; for (let i = 1; i < line.length && !hit; i++) for (let j = 1; j < l2.length && !hit; j++) hit = segd(line[i - 1], line[i], l2[j - 1], l2[j]) < 3.2; if (hit) used.add(lev); }
    let lev = 0; while (used.has(lev)) lev++; laid.push([line, lev]); const y = 0.09 + lev * 0.025, L = [], R = [];
    line.forEach((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], u1 = [p[0] - a[0], p[1] - a[1]], u2 = [b[0] - p[0], b[1] - p[1]], n = (u) => { const l = Math.hypot(...u) || 1; return [-u[1] / l, u[0] / l]; }, n1 = i ? n(u1) : n(u2), n2 = i < line.length - 1 ? n(u2) : n1, k = Math.max(0.5, 1 + n1[0] * n2[0] + n1[1] * n2[1]), o = [(n1[0] + n2[0]) / k * w / 2, (n1[1] + n2[1]) / k * w / 2]; L.push([p[0] + o[0], p[1] + o[1]]); R.push([p[0] - o[0], p[1] - o[1]]); });
    flat(kind ? "path-concrete" : "path-asphalt", [...L, ...R.reverse()], y, y - 0.045);
  }
  flat("path-asphalt", [[24.4, -29.8], [28.2, -29.8], [30.4, -36.5], [31, -40], [29, -48], [27.5, -55], [26.6, -65], [27.2, -74], [28.6, -81.5], [25.6, -81.5], [23.6, -74], [23.2, -65], [24.2, -54], [25.6, -47.5], [27.8, -42], [28, -39], [27, -35.6]], 0.215, 0.165);
  flat("path-concrete", [[92.6, -14.2], [90, -4.8], [90, 2.4], [91.9, 2.4], [91.9, 11.9], [86.6, 11.9], [86.6, 33.6], [84, 38], [81.2, 38], [81.6, 24], [79.8, 10], [82.2, 4], [87, -8]], 0.24, 0.19);     // the fieldhouse's apron
  flat("path-concrete", [[-61.8, -61.3], [-61.8, -35.6], [1.4, -36.8], [1.4, -62.5]], 0.09);                                                       // the pool's deck
  flat("path-concrete", [[-12, 118.8], [-7.6, 118.8], [-6.2, 108.6], [-10.6, 108.6]], 0.165, 0.115);
  // the pool, filled for summer
  { const p = [[-53.4, -54.1], [-53, -38.5], [-7.3, -39.8], [-7.7, -55.3]]; flat("trim-white", inset(p, -0.45), 0.16, 0.06); flat("water", p, 0.19, 0.02); for (let i = 1; i < 6; i++) { const x = -53.2 + i * 7.6; prism("court-blue", [[x - 0.12, -53.6], [x - 0.12, -39.2 - i * 0.2], [x + 0.12, -39.2 - i * 0.2], [x + 0.12, -53.6]], 0.17, 0.215, { skip: "b" }); } }
  const smooth = (r, k = 2) => { for (; k--;) r = r.flatMap((p, i) => { const q = r[(i + 1) % r.length]; return [[p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25], [p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]]; }); return r; };
  SAND.forEach((r) => flat("sand", smooth(r), 0.1));
  for (const [x, z, a] of [[-33, 85.5, 2.36], [-34, 1, 3.93], [51.5, 11, -0.785], [30.5, 111, 1.2]]) { // bases, plate and mound on each infield (their turn read from the aerial's outlines, assumed)
    const c = Math.cos(a), s = Math.sin(a), at = (u, v) => [x + u * c - v * s, z + u * s + v * c]; for (const [u, v] of [[9, 0], [0, 9], [-9, 0], [0, -9]]) { const p = at(u, v); ibox("trim-white", p[0], 0.13, p[1], 0.5, 0.06, 0.5, -a); }
    const m = Array.from({ length: 12 }, (_, i) => [x + 1.5 * Math.cos(i * Math.PI / 6), z - 1.5 * Math.sin(i * Math.PI / 6)]); flat("path-concrete", m, 0.13, 0.03);
    const b = at(12.6, 0), r = (k) => [b[0] - Math.sin(a) * k + c * (Math.abs(k) > 2 ? -1.6 : 0), b[1] + Math.cos(a) * k + s * (Math.abs(k) > 2 ? -1.6 : 0)]; const ks = [-4.4, -1.8, 1.8, 4.4]; ks.forEach((k, i) => { const p = r(k); ibox("fence", p[0], 1.9, p[1], 0.09, 3.8, 0.09); if (i) { const q = r(ks[i - 1]); for (const y of [0.4, 1.3, 2.2, 3.1, 3.75]) ibar("fence", V(p[0], y, p[1]), V(q[0], y, q[1]), 0.05); } });     // the backstop
  }
  // courts: each a rectangle with its own axes; o = one corner, u and v the sides
  const court = (o, a, b) => { const lu = Math.hypot(a[0] - o[0], a[1] - o[1]), lv = Math.hypot(b[0] - o[0], b[1] - o[1]), u = [(a[0] - o[0]) / lu, (a[1] - o[1]) / lu], v = [(b[0] - o[0]) / lv, (b[1] - o[1]) / lv], at = (s, t) => [o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t];
    const rect = (m, s0, s1, t0, t1, y, h = 0.03) => flat(m, [at(s0, t0), at(s1, t0), at(s1, t1), at(s0, t1)], y, h); const line = (s0, t0, s1, t1, y, w = 0.1) => (s0 === s1 ? rect("trim-white", s0 - w / 2, s0 + w / 2, t0, t1, y, 0.02) : rect("trim-white", s0, s1, t0 - w / 2, t0 + w / 2, y, 0.02));
    const ring = (s, t, r, y, a0 = 0, a1 = Math.PI * 2, w = 0.1) => { const n = Math.ceil((a1 - a0) / 0.36), A = [], B = []; for (let i = 0; i <= n; i++) { const q = a0 + (a1 - a0) * i / n; A.push(at(s + r * Math.cos(q), t + r * Math.sin(q))); B.push(at(s + (r - w) * Math.cos(q), t + (r - w) * Math.sin(q))); } for (let i = 0; i < n; i++) flat("trim-white", [A[i], A[i + 1], B[i + 1], B[i]], y, 0.02); };
    return { lu, lv, at, rect, line, ring }; };
  { // two basketball courts on one green slab
    flat("court-green", [[100.0, 63.2], [109, 47.4], [134.8, 62.6], [112.6, 96.4], [88.4, 81.6]], 0.1);
    for (const [o, a, b] of [[[99.7, 66.7], [121.9, 79.8], [91.8, 79.8]], [[108.9, 50.9], [131.1, 64.1], [101.1, 64.1]]]) {
      const c = court(o, a, b), W = c.lu, D = c.lv, y = 0.165; c.rect("court-red", 0, W, 0, D, 0.135);
      for (const t of [0.06, D - 0.06]) c.line(0, t, W, t, y); for (const s of [0.06, W / 2, W - 0.06]) c.line(s, 0.11, s, D - 0.11, y); c.ring(W / 2, D / 2, 1.8, y + 0.02);
      for (const e of [0, 1]) { const f = (s) => (e ? W - s : s), key = [f(0.12), f(5.8)].sort((p, q) => p - q); c.rect("court-green", key[0], key[1], D / 2 - 2.4, D / 2 + 2.4, y - 0.005, 0.03); c.line(f(5.8), D / 2 - 2.4, f(5.8), D / 2 + 2.4, y + 0.02); for (const t of [-2.4, 2.4]) c.line(key[0], D / 2 + t, key[1], D / 2 + t, y + 0.04);
        c.ring(f(1.6), D / 2, 6.3, y + 0.06, e ? Math.PI / 2 : -Math.PI / 2, e ? Math.PI * 1.5 : Math.PI / 2); c.ring(f(5.8), D / 2, 1.8, y + 0.08, e ? Math.PI / 2 : -Math.PI / 2, e ? Math.PI * 1.5 : Math.PI / 2);
        const p = c.at(f(-0.7), D / 2), q = c.at(f(1.2), D / 2), ry = Math.atan2(-(a[1] - o[1]), a[0] - o[0]); ibox("fence", p[0], 1.6, p[1], 0.16, 3.2, 0.16); ibar("fence", V(p[0], 3.1, p[1]), V(q[0], 3.3, q[1]), 0.12); ibox("trim-white", q[0], 3.45, q[1], 0.06, 1.05, 1.8, ry); }
    }
    // tennis and pickleball: four small blue courts with navy ends at the nets, and one tennis court
    flat("court-green", [[86.3, 78.8], [113.4, 95.0], [97.6, 122.6], [70.6, 106.2]].map(([x, z]) => [x, z]), 0.1);
    for (const [o, a, b] of [[[79.5, 98.8], [84.9, 102.1], [72.7, 110.2]], [[86.5, 102.9], [92, 106.1], [79.8, 114.2]], [[88.6, 83.1], [94.1, 86.4], [81.9, 94.5]], [[95.7, 87.1], [101.2, 90.4], [88.9, 98.5]]]) {
      const c = court(o, a, b), W = c.lu, D = c.lv, y = 0.165; c.rect("court-blue", 0, W, 0, D / 2 - 2.1, 0.135); c.rect("court-navy", 0, W, D / 2 - 2.1, D / 2 + 2.1, 0.135); c.rect("court-blue", 0, W, D / 2 + 2.1, D, 0.135);
      for (const s of [0.05, W - 0.05]) c.line(s, 0, s, D, y); for (const t of [0.05, D / 2 - 2.1, D / 2 + 2.1, D - 0.05]) c.line(0.1, t, W - 0.1, t, y + 0.0); for (const [p, q] of [[0.1, D / 2 - 2.15], [D / 2 + 2.15, D - 0.1]]) c.line(W / 2, p, W / 2, q, y); const p = c.at(-0.3, D / 2), q = c.at(W + 0.3, D / 2); ibar("court-navy", V(p[0], 0.55, p[1]), V(q[0], 0.55, q[1]), 0.04, 0.86); ibar("trim-white", V(p[0], 1.0, p[1]), V(q[0], 1.0, q[1]), 0.06);
    }
    const c = court([101.2, 94.8], [110.7, 100.5], [88.9, 115.3]), W = c.lu, D = c.lv, y = 0.165; c.rect("court-blue", 0, W, 0, D, 0.135); const s0 = 0.4, s1 = W - 0.4; for (const s of [s0, s0 + 1.3, s1 - 1.3, s1]) c.line(s, 0.45, s, D - 0.45, y); for (const t of [0.4, D - 0.4]) c.line(s0, t, s1, t, y + 0.02); for (const t of [D / 2 - 6.4, D / 2 + 6.4]) c.line(s0 + 1.3, t, s1 - 1.3, t, y + 0.02); c.line(W / 2, D / 2 - 6.3, W / 2, D / 2 + 6.3, y); const p = c.at(-0.4, D / 2), q = c.at(W + 0.4, D / 2); ibar("court-navy", V(p[0], 0.57, p[1]), V(q[0], 0.57, q[1]), 0.04, 0.88); ibar("trim-white", V(p[0], 1.03, p[1]), V(q[0], 1.03, q[1]), 0.06);
  }
  // fences: posts, rails and pickets
  const fence = (pts, h, gap, step = 2.6) => pts.slice(1).forEach((b, i) => { const a = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step)); for (let k = 0; k <= n; k++) ibox("fence", a[0] + (b[0] - a[0]) * k / n, h / 2, a[1] + (b[1] - a[1]) * k / n, 0.08, h, 0.08); for (const y of [0.25, h - 0.12]) ibar("fence", V(a[0], y, a[1]), V(b[0], y, b[1]), 0.05); if (gap) { const m = Math.round(L / gap); for (let k = 1; k < m; k++) ibox("fence", a[0] + (b[0] - a[0]) * k / m, h / 2 + 0.05, a[1] + (b[1] - a[1]) * k / m, 0.03, h - 0.3, 0.03); } else ibar("fence", V(a[0], h / 2, a[1]), V(b[0], h / 2, b[1]), 0.04); });
  fence([[-61.6, -61.9], [-61.6, -35.8], [1.2, -37], [1.2, -62.8]], 2.2, 1); fence([[86.3, 78.8], [70.6, 106.2], [97.6, 122.6], [113.4, 95.0]], 3, 0);
  // the light tower by the gymnasium: four legs, laced, with a rack of lamps (u192, u216)
  { const c = [-47, -60.6], w = (y) => 0.95 - y * 0.026, H = 20, k = 13; box("concrete", c[0] - 1.1, c[0] + 1.1, 0.09, 0.6, c[1] - 0.95, c[1] + 1.1, { skip: "b" }); const at = (i, y) => V(c[0] + (i === 1 || i === 2 ? 1 : -1) * w(y), y, c[1] + (i > 1 ? 1 : -1) * w(y));
    for (let i = 0; i < 4; i++) { ibar("fence", at(i, 0.6), at(i, H), 0.11); for (let j = 0; j < k; j++) { const y0 = 0.6 + (H - 0.6) * j / k, y1 = 0.6 + (H - 0.6) * (j + 1) / k; ibar("fence", at(i, y0), at((i + 1) % 4, y1), 0.055); ibar("fence", at((i + 1) % 4, y0), at(i, y1), 0.055); ibar("fence", at(i, y1), at((i + 1) % 4, y1), 0.055); } }
    for (const z of [-0.9, 0.9]) ibar("fence", V(c[0] - 1.6, H + 0.1, c[1] + z), V(c[0] + 1.6, H + 0.1, c[1] + z), 0.1); for (const x of [-1.5, -0.5, 0.5, 1.5]) for (const z of [-1, 1]) ibox("roof-pale", c[0] + x, H + 0.55, c[1] + z, 0.5, 0.6, 0.35); }
  // field lights and lamps along the walks, benches, tables (kinds seen in u204 and u216; places partly assumed)
  for (const [x, z] of [[71.5, 11.4], [-55, -20], [68, 78], [-58, 104]]) { ibox("fence", x, 9, z, 0.24, 18, 0.24); ibox("fence", x, 18, z, 2.6, 0.12, 0.12); for (const d of [-1.1, 0, 1.1]) ibox("roof-pale", x + d, 18.3, z, 0.55, 0.5, 0.35); }
  const lamp = (x, z) => { ibox("rail-green", x, 1.9, z, 0.11, 3.7, 0.11); ibox("rail-green", x, 0.3, z, 0.3, 0.6, 0.3); ibox("cream", x, 3.95, z, 0.34, 0.45, 0.34); ibox("rail-green", x, 4.22, z, 0.4, 0.1, 0.4); }, bench = (x, z, r) => { ibox("timber-dark", x, 0.5, z, 1.8, 0.07, 0.45, r); ibox("timber-dark", x + Math.sin(r) * 0.24, 0.8, z + Math.cos(r) * 0.24, 1.8, 0.4, 0.06, r); for (const s of [-0.7, 0.7]) ibox("fence", x + s * Math.cos(r), 0.24, z - s * Math.sin(r), 0.08, 0.48, 0.4, r); };
  for (const i of [0, 1, 3, 4]) { const line = PATHS[i][2]; let left = 9, n = 0; for (let k = 1; k < line.length; k++) { const a = line[k - 1], b = line[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue; const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (; left < L; left += 15) { const x = a[0] + d[0] * left, z = a[1] + d[1] * left, o = 1.75; if (n++ % 2) bench(x + d[1] * o, z - d[0] * o, Math.atan2(d[1], -d[0]) + Math.PI + Math.PI); else lamp(x + d[1] * o, z - d[0] * o); } left -= L; } }
  for (const [x, z, r] of [[-33, 105.2, 0], [-52.8, 76.8, Math.PI / 2]]) for (let k = 0; k < 4; k++) { const d = k * 0.55 - 0.8; ibox("concrete", x - Math.sin(r) * d, 0.35 + k * 0.32, z + Math.cos(r) * d, 4.8, 0.08, 0.45, r); for (const e of [-2, 0, 2]) ibox("fence", x - Math.sin(r) * d + e * Math.cos(r), 0.2 + k * 0.16, z + Math.cos(r) * d - e * Math.sin(r), 0.07, 0.3 + k * 0.32, 0.07, r); }      // the bleachers
  // the playground: its blue-grey surface, the round spray pad, and plain equipment
  flat("path-concrete", inset(smooth(PLAY, 1), -0.35), 0.08, 0.03); flat("play-surface", smooth(PLAY, 1), 0.11, 0.03); { const d = Array.from({ length: 24 }, (_, i) => [44.4 + 4.2 * Math.cos(i * Math.PI / 12), -41.5 - 4.2 * Math.sin(i * Math.PI / 12)]); flat("path-concrete", d, 0.14, 0.03); flat("court-blue", d.map(([x, z]) => [44.4 + (x - 44.4) * 0.5, -41.5 + (z + 41.5) * 0.5]), 0.165, 0.025); }
  const play = (x, z, h, w = 1.6) => { for (const a of [-1, 1]) for (const b of [-1, 1]) ibox("maroon", x + a * w / 2, (h + 1.9) / 2, z + b * w / 2, 0.11, h + 1.9, 0.11); ibox("court-navy", x, h, z, w, 0.1, w); for (const s of [-1, 1]) solid("court-green", [V(x, h + 2.5, z - w / 2 - 0.15), V(x, h + 2.5, z + w / 2 + 0.15), V(x + s * (w / 2 + 0.2), h + 1.9, z + w / 2 + 0.15), V(x + s * (w / 2 + 0.2), h + 1.9, z - w / 2 - 0.15)], V(0, -0.07, 0)); };
  play(58, -34, 1.5); play(61.2, -34, 1.9); play(61.2, -30.6, 1.5); ibar("court-navy", V(58.8, 1.55, -34), V(60.4, 1.85, -34), 1.2, 0.08); ibar("court-navy", V(61.2, 1.85, -33.2), V(61.2, 1.55, -31.4), 1.2, 0.08); ibar("court-blue", V(57.2, 1.5, -34), V(54, 0.3, -34.6), 0.6, 0.1); ibar("court-blue", V(62, 1.5, -30.4), V(64.6, 0.3, -28.8), 0.6, 0.1);
  for (const x of [66.8, 72.8]) for (const s of [-1, 1]) ibar("maroon", V(x, 2.5, -25), V(x, 0.1, -25 + s * 1.1), 0.1); ibar("maroon", V(66.8, 2.5, -25), V(72.8, 2.5, -25), 0.1); for (const x of [68, 69.4, 70.8, 72]) { ibox("court-navy", x, 0.6, -25, 0.5, 0.06, 0.22); for (const e of [-0.23, 0.23]) ibox("fence", x + e, 1.55, -25, 0.03, 1.9, 0.03); }
  // the monument's plain base, where OpenStreetMap maps it
  { const c = [57.65, 100.6], sq = (r) => [[c[0] - r, c[1]], [c[0], c[1] + r], [c[0] + r, c[1]], [c[0], c[1] - r]]; prism("concrete", sq(1.75), 0, 0.3); prism("concrete", sq(1.4), 0.3, 0.55); prism("wall-white", sq(1.0), 0.55, 2.0); prism("concrete", sq(1.15), 2.0, 2.18); }

  /* ======== the 225 trees: place and height from the LiDAR, crowns in summer green ======== */
  { const kinds = [0, 1, 2].map((seed) => { // a crown of four lumpy balls, darker below, in a unit box: 1 tall, 1 across
      const p = [], c = [], n = [], tw = seed * 2.1, balls = [[0.02, 0.69, 0, 0.27], ...[0, 1, 2, 3].map((k) => { const a = k * 1.5708 + tw + rnd(k, seed, 21) * 0.5, d = 0.19 + 0.05 * rnd(k, seed, 22); return [d * Math.cos(a), 0.4 + 0.17 * rnd(k, seed, 23), d * Math.sin(a), 0.22 + 0.05 * rnd(k, seed, 24)]; })];
      const verts = balls.map(([x, y, z, r], i) => { const a = new THREE.IcosahedronGeometry(1, 1).attributes.position; return Array.from({ length: a.count }, (_, k) => { const u = a.getX(k), v = a.getY(k), w = a.getZ(k), b = r * (1 + 0.24 * (rnd(Math.round(u * 50), Math.round(v * 50) + seed * 7 + i, Math.round(w * 50)) - 0.5)); return [x + u * b, y + v * b, z + w * b, u, v, w]; }); });
      const buried = (q, i) => balls.some(([x, y, z, r], j) => j !== i && Math.hypot(q[0] - x, q[1] - y, q[2] - z) < r * 0.93);
      verts.forEach((list, i) => { for (let k = 0; k < list.length; k += 3) { const t = list.slice(k, k + 3); if (t.every((q) => buried(q, i))) continue; // (nothing inside the crown is kept)
        for (const q of t) { p.push(q[0], q[1], q[2]); n.push(q[3] * 0.7 + q[0] * 1.2, q[4] * 0.7 + (q[1] - 0.45) * 1.2 + 0.2, q[5] * 0.7 + q[2] * 1.2); const h = Math.min(1, Math.max(0, (q[1] - 0.2) / 0.7)), l = 0.6 + 0.4 * h + 0.16 * (rnd(Math.round(q[0] * 90), Math.round(q[1] * 90), Math.round(q[2] * 90)) - 0.5); c.push(l, l, l * 0.93); } } });
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.normalizeNormals(); return g; });
    const trunk = new THREE.CylinderGeometry(0.55, 1, 1, 6, 1, true), real = TREES.filter(([x, z]) => !NOT_TREES.some(([a, b]) => Math.hypot(x - a, z - b) < 1.6)), tone = [0x7fa262, 0x8bac6b, 0x759a5f, 0x93b173, 0x6f9360], sets = [[], [], []]; real.forEach((t, i) => sets[i % 3].push([t, i]));
    const T = new THREE.InstancedMesh(trunk, M.bark, real.length); T.name = "trunks";
    sets.forEach((list, k) => { const m = new THREE.InstancedMesh(kinds[k], M.leaf, list.length); m.name = "crowns-" + k; list.forEach(([[x, z, h], i], j) => { let w = Math.min(12.5, h * (0.66 + 0.2 * rnd(i, 3))); if (z < -78) w = Math.min(w, 5); m.setMatrixAt(j, new THREE.Matrix4().compose(V(x, 0, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rnd(i, 4) * 6.28), V(w, h, w))); m.setColorAt(j, new THREE.Color(tone[Math.floor(rnd(i, 5) * 5)])); const r = 0.12 + h * 0.014; T.setMatrixAt(i, new THREE.Matrix4().compose(V(x, h * 0.21, z), new THREE.Quaternion(), V(r, h * 0.42, r))); }); root.add(m); });
    root.add(T); }

  /* ---- hand the geometry over ---- */
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; root.add(k); }
  for (const [m, list] of Object.entries(I)) { const k = new THREE.InstancedMesh(unit, M[m], list.length); k.name = m + "-parts"; list.forEach((x, i) => k.setMatrixAt(i, x)); k.castShadow = k.receiveShadow = true; root.add(k); }
  return root;
}
