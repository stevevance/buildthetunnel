/*
 * Racine station, CTA Green Line (63rd St and Racine Ave, Englewood, Chicago; built 1905-06, closed since 1994), drawn as if it
 * were open today: the real station, restored and maintained. For Chicago Cityscape's Development Map.
 * This is our restoration, not the CTA's design (its first layout is expected in 2027). The two elevators are assumed.
 *
 * Datum: y = 0 is 181.45 m NAVD88 (the ground; 2022 Cook County LiDAR). The ground is drawn flat, from 4 cm up.
 *
 * Measured (LiDAR): top of rail 7.05 m, canopy ridges 11.35, Racine Shops' roof 13.45, the canopies' and shops' outlines.
 * From OpenStreetMap and the 2025 county aerial: the tracks, the stairs' plan, the platforms' 75 m, Racine Ave's curbs.
 * Published: the house's 40 ft (12.2 m) front. Scaled from photos (+/-10%): every height on the house, bays, columns, girders,
 * windows. Assumed: the deck at 8.1 m, columns' places away from Racine Ave, window panes and doors, the stairs' slope, the
 * shops' ground level and west side, all of the elevators. racine-63rd-station.md lists all assumptions and sources.
 *
 * Counts: see the check's result in racine-63rd-station.md. Tier L.
 *
 *   import { buildRacine63rdStation } from "./racine-63rd-station.js";
 *   scene.add(buildRacine63rdStation({ THREE, origin }));            // { elevators: false } leaves the elevators out
 *
 * Local metres from `origin` ([lon, lat]): x east, y up, z south. It needs a browser: the textures are painted on canvases.
 * Everything is laid out along the line (x), which runs 1.1 degrees north of east; the turn is baked into the geometry.
 */
export const RACINE_63RD_STATION_CENTRE = [-87.65468, 41.7791];
export const RACINE_63RD_STATION_BBOX = [-87.655410, 41.778850, -87.654250, 41.779265];     // west, south, east, north

const TURN = 1.1 * Math.PI / 180, COS = Math.cos(TURN), SIN = Math.sin(TURN);
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const local = (o) => ([lon, lat]) => [(lon - o[0]) * kx(o[1]), (o[1] - lat) * KY];
const closed = (r) => { const a = r.flat(), n = a.length; return a[0] === a[n - 2] && a[1] === a[n - 1] ? a : [...a, a[0], a[1]]; };
// from the line's frame to local metres
const fromLine = (o) => ([x, z]) => { const c = local(o)(RACINE_63RD_STATION_CENTRE); return [x * COS + z * SIN + c[0], z * COS - x * SIN + c[1]]; };

// OpenStreetMap ways 210133373 (house), 814492074 and 814492075 (canopies), 1462666489 (roof), 210132424 (Racine Shops)
const OSM = {
  210133373: [[-87.6546161, 41.7790489], [-87.654623, 41.7790313], [-87.6546291, 41.7790159], [-87.6546589, 41.7790157], [-87.6547364, 41.7790153], [-87.6547375, 41.7790475], [-87.6547395, 41.7791056], [-87.6547412, 41.7791332], [-87.6546185, 41.7791349]],
  814492074: [[-87.6551176, 41.7791549], [-87.6551191, 41.7791281], [-87.6550739, 41.7791287], [-87.6550433, 41.7791291], [-87.6547412, 41.7791332], [-87.6546185, 41.7791349], [-87.6545765, 41.7791355], [-87.6545777, 41.7791537], [-87.6545783, 41.7791635]],
  814492075: [[-87.6545763, 41.7790755], [-87.6545752, 41.7790495], [-87.6546161, 41.7790489], [-87.6547375, 41.7790475], [-87.6550726, 41.7790425], [-87.6551158, 41.7790426], [-87.6551182, 41.7790714]],
  1462666489: [[-87.6546161, 41.7790489], [-87.6545752, 41.7790495], [-87.6545763, 41.7790755], [-87.6545765, 41.7791355], [-87.6546185, 41.7791349]],
  210132424: [[-87.6550664, 41.7788816], [-87.655068, 41.7789155], [-87.6550694, 41.7789359], [-87.6550706, 41.7789775], [-87.6550726, 41.7790425], [-87.6547375, 41.7790475], [-87.6546161, 41.7790489], [-87.6546131, 41.7789226], [-87.6546124, 41.7788892]],
};
// The buildings this model replaces, as closed rings of local metres [x0, z0, x1, z1, ...]
export function racine63rdStationBuildingFootprints(origin = RACINE_63RD_STATION_CENTRE) {
  return Object.values(OSM).map((r) => closed(r.map(local(origin))));
}
// The ground the model covers: the station and shops, the two sidewalks, the elevators' pads
export function racine63rdStationSite(origin = RACINE_63RD_STATION_CENTRE) {
  return [[[-54, -8.6], [9.4, -8.6], [9.4, 23.5], [-32.3, 23.5], [-32.3, 6.7], [-54, 6.7]], [[4.4, -16], [9.4, -16], [9.4, 26], [4.4, 26]],
    [[21.5, -16], [25.2, -16], [25.2, 26], [21.5, 26]], [[2.4, -11.8], [5.6, -11.8], [5.6, -8.4], [2.4, -8.4]], [[25, 3], [28.4, 3], [28.4, 6.2], [25, 6.2]]]
    .map((r) => closed(r.map(fromLine(origin))));
}

// Seeded variation, 0 to 1
const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };

export function buildRacine63rdStation({ THREE, origin = RACINE_63RD_STATION_CENTRE, elevators = true } = {}) {
  const root = new THREE.Group(); root.name = "racine-63rd-station";
  const [ox, oz] = local(origin)(RACINE_63RD_STATION_CENTRE); root.position.set(ox, 0, oz);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---- textures and materials ---- */
  const tex = (size, draw) => {
    const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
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
  const noise = tex(256, (g, s) => { g.fillStyle = grey(240); g.fillRect(0, 0, s, s); blotch(g, s, 80, 1, 212, 255, 0.35); for (let i = 0; i < 2200; i++) { g.fillStyle = grey(rnd(i, 7) > 0.5 ? 255 : 212, 0.3); g.fillRect(rnd(i, 5) * s, rnd(i, 6) * s, 2, 2); } });
  // 8 x 24 bricks to the tile, each its own tone
  const bricks = (spread, seed, joint) => tex(512, (g, s) => {
    g.fillStyle = grey(joint); g.fillRect(0, 0, s, s); const h = s / 24, w = s / 8;
    for (let r = 0; r < 24; r++) for (let c = -1; c < 8; c++) { g.fillStyle = grey(Math.round(255 - spread * rnd((c + 8) % 8, r, seed))); g.fillRect(c * w + (r % 2) * w / 2 + 1.5, r * h + 1.5, w - 3, h - 3); }
    blotch(g, s, 26, 5 + seed, 185, 250, 0.16, 0.3);
  });
  const rib = tex(128, (g, s) => { g.fillStyle = grey(236); g.fillRect(0, 0, s, s); for (let i = 0; i < 8; i++) { g.fillStyle = grey(255); g.fillRect(i * 16, 0, 5, s); g.fillStyle = grey(186); g.fillRect(i * 16 + 9, 0, 4, s); } blotch(g, s, 18, 3, 205, 255, 0.25); });
  // planks across u, each its own tone
  const board = tex(512, (g, s) => { for (let i = 0; i < 20; i++) { const x = i * s / 20; g.fillStyle = grey(Math.round(208 + rnd(i, 9) * 46)); g.fillRect(x, 0, s / 20, s); g.fillStyle = grey(140); g.fillRect(x, 0, 2, s); for (let k = 0; k < 9; k++) { g.fillStyle = grey(180, 0.25); g.fillRect(x + 3 + rnd(i, k) * 18, rnd(i, k, 3) * s, 1.5, 60 + rnd(k, i) * 160); } } blotch(g, s, 20, 6, 195, 255, 0.2, 0.3); });
  const paving = tex(256, (g, s) => { g.fillStyle = grey(243); g.fillRect(0, 0, s, s); blotch(g, s, 60, 8, 215, 255, 0.35); g.fillStyle = grey(196); for (const i of [0, 128]) { g.fillRect(i, 0, 2, s); g.fillRect(0, i, s, 2); } });
  const grille = tex(128, (g, s) => { g.fillStyle = grey(240); g.fillRect(0, 0, s, s); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = grey(120); g.fillRect(c * 32 + 6, r * 32 + 8, 20, 16); g.fillStyle = grey(165); g.fillRect(c * 32 + 6, r * 32 + 19, 20, 5); } });
  // calm glass: a soft painted sky once over each pane
  const sky = tex(64, (g, s) => { const q = g.createLinearGradient(0, 0, 0, s); q.addColorStop(0, "#a3b4bb"); q.addColorStop(0.55, "#82949c"); q.addColorStop(1, "#6c7c83"); g.fillStyle = q; g.fillRect(0, 0, s, s); });

  const M = {}, mat = (name, color, map = null, m = 1, o = {}) => { const k = new THREE.MeshStandardMaterial({ color, map, roughness: 0.92, metalness: 0, ...o }); k.name = name; k.userData.metres = m; M[name] = k; };
  mat("brick-buff", 0xdcc18f, bricks(46, 1, 196), 1.7); mat("brick-red", 0xb97b64, bricks(52, 2, 200), 1.7); mat("brick-beige", 0xf5e4bd, bricks(26, 3, 205), 1.7);
  mat("limestone", 0xcfc6b2, noise, 2); mat("dark-red", 0x934247, noise, 2.5); mat("frieze-red", 0x7d3b43, noise, 2.5); mat("salmon", 0xdd8172); mat("cream-trim", 0xe6d2ab, noise, 2);
  mat("wood", 0x8c5f3e, board, 1.6); mat("glass", 0xffffff, sky, 0, { roughness: 0.6 }); mat("clear-glass", 0xbcd0d2, null, 1, { roughness: 0.6, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.DoubleSide });
  mat("steel-cream", 0xebd3a4, noise, 5); mat("foot", 0xb0906a, noise, 2); mat("ties", 0x7a6858, noise, 2); mat("rail", 0xa39c94); mat("grating", 0xa6a197, rib, 1);
  mat("deck", 0xb79d7e, board, 2.8); mat("edge", 0xdccb9d, noise, 2); mat("canopy-roof", 0xbd6753, rib, 1.1); mat("canopy-soffit", 0xe2dfd2, rib, 1.6); mat("canopy-white", 0xe4e1d5, noise, 3);
  mat("lamp-pole", 0x8f928f); mat("lens", 0xfff1d2); mat("tread", 0x8d6f62, noise, 1.5);
  mat("shop-column", 0xf3ead0, noise, 3); mat("shop-soffit", 0xebe6d8, noise, 4); mat("shop-roof", 0xdedcd4, noise, 9); mat("metal-pale", 0xb9bebe, noise, 3); mat("block", 0xd8ccac, grille, 1.6);
  mat("asphalt", 0xb4b1a9, noise, 9); mat("sidewalk", 0xd9d5c9, paving, 3); mat("curb", 0xc7c3b7, noise, 3);
  mat("elev-steel", 0x8b9599, noise, 3); mat("concrete", 0xc9c6bc, noise, 5);

  /* ---- merged geometry: one mesh per material in each part of the model ---- */
  const PART = {}; let cur = "station";
  const part = () => (PART[cur] ??= { G: {}, I: {}, C: {} });
  const tri = (m, a, b, c, n, uvOf) => { const g = (part().G[m] ??= { p: [], n: [], u: [] }); for (const p of [a, b, c]) { g.p.push(p.x, p.y, p.z); g.n.push(n.x, n.y, n.z); const uv = uvOf(p); g.u.push(uv[0], uv[1]); } };
  const normal = (pts) => { const n = V(0, 0, 0); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; n.x += (p.y - q.y) * (p.z + q.z); n.y += (p.z - q.z) * (p.x + q.x); n.z += (p.x - q.x) * (p.y + q.y); }); return n; };
  // One flat face (counter-clockwise from outside), concave or not, with its texture in metres
  const face = (m, pts, holes = []) => {
    const n = normal(pts); if (n.lengthSq() < 1e-10) return; n.normalize();
    const s = M[m].userData.metres, ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z); let uv;
    if (s === 0) { const h = ax > az ? "z" : "x", lo = Math.min(...pts.map((p) => p[h])), hi = Math.max(...pts.map((p) => p[h])), y0 = Math.min(...pts.map((p) => p.y)), y1 = Math.max(...pts.map((p) => p.y)); uv = (p) => [(p[h] - lo) / (hi - lo || 1), (p.y - y0) / (y1 - y0 || 1)]; }
    else if (ay > 0.35) uv = (p) => [p.x / s, p.z / s]; else uv = ax > az ? (p) => [p.z / s, p.y / s] : (p) => [p.x / s, p.y / s];
    if (pts.length === 3) return tri(m, ...pts, n, uv);
    if (pts.length === 4 && !holes.length) { tri(m, pts[0], pts[1], pts[2], n, uv); tri(m, pts[0], pts[2], pts[3], n, uv); return; }
    const e1 = (ay > 0.9 ? V(1, 0, 0) : V(0, 1, 0)).cross(n).normalize(), e2 = n.clone().cross(e1), f = (p) => new THREE.Vector2(p.dot(e1), p.dot(e2)), all = [pts, ...holes].flat();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts.map(f), holes.map((h) => h.map(f)))) { const A = all[a], B = all[b], C = all[c], up = B.clone().sub(A).cross(C.clone().sub(A)).dot(n) > 0; tri(m, A, up ? B : C, up ? C : B, n, uv); }
  };
  // A flat polygon pushed along v. skip: "a" (the polygon itself), "b" (its far side), "s" (the sides)
  const solid = (m, pts, v, { skip = "", side = m } = {}) => {
    const a = normal(pts).dot(v) > 0 ? pts.slice().reverse() : pts, b = a.map((p) => p.clone().add(v));
    if (!skip.includes("a")) face(m, a); if (!skip.includes("b")) face(m, b.slice().reverse());
    if (!skip.includes("s")) a.forEach((p, i) => { const j = (i + 1) % a.length; face(side, [p, b[i], b[j], a[j]]); });
  };
  const prism = (m, ring, y0, y1, o) => solid(m, ring.map(([x, z]) => V(x, y1, z)), V(0, y0 - y1, 0), o);
  const box = (m, x0, x1, y0, y1, z0, z1, o) => prism(m, [[x0, z0], [x0, z1], [x1, z1], [x1, z0]], y0, y1, o);

  /* ---- repeated parts: unit boxes and cylinders, stretched ---- */
  const put = (m, mx) => (part().I[m] ??= []).push(mx), Q0 = new THREE.Quaternion();
  const ibox = (m, x0, x1, y0, y1, z0, z1) => put(m, new THREE.Matrix4().compose(V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), Q0, V(x1 - x0, y1 - y0, z1 - z0)));
  const bar = (m, a, b, w, h = w) => { // a bar from a to b, h tall and w wide
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const side = Math.abs(d.y) > 0.98 ? V(1, 0, 0) : V(0, 1, 0).cross(d).normalize(), up = d.clone().cross(side).normalize();
    put(m, new THREE.Matrix4().makeBasis(side.clone().multiplyScalar(w), up.multiplyScalar(h), d.clone().multiplyScalar(L)).setPosition(a.clone().add(b).multiplyScalar(0.5)));
  };
  // shape "cyl" (upright drum), "foot" (square flare) or "bell" (lamp shade): x, z, radius, y0 to y1
  const drum = (shape, m, x, z, r, y0, y1) => ((part().C[shape] ??= {})[m] ??= []).push(new THREE.Matrix4().compose(V(x, (y0 + y1) / 2, z), Q0, V(r, y1 - y0, r)));

  // An upright wall from a to b ([x, z], left to right seen from outside): u along it, y up, d out from it
  const wall = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, nx = -uz, nz = ux;
    const at = (u, y, d = 0) => V(a[0] + ux * u + nx * d, y, a[1] + uz * u + nz * d), out = (d) => V(nx * d, 0, nz * d);
    const rect = (u0, u1, y0, y1, d) => [at(u0, y0, d), at(u1, y0, d), at(u1, y1, d), at(u0, y1, d)];
    const panel = (m, u0, u1, y0, y1, d1, d0 = 0, o = { skip: "b" }) => solid(m, rect(u0, u1, y0, y1, d1), out(d0 - d1), o);
    // the wall's own face with openings cut in it, and their reveals
    const skin = (m, y0, y1, holes = [], deep = 0.2) => { face(m, rect(0, L, y0, y1, 0), holes.map((h) => rect(...h, 0))); for (const [p, q, r, s] of holes) { const f = rect(p, q, r, s, 0), k = rect(p, q, r, s, -deep); f.forEach((c, i) => { const j = (i + 1) % 4; face(m, [c, f[j], k[j], k[i]]); }); } };
    // a glazed or boarded opening: frame round it, bars at the given fractions
    const unit = (u0, u1, y0, y1, { frame = "wood", fill = "glass", v = [], h = [], f = 0.08, d = -0.2, t = 0.05 } = {}) => {
      panel(fill, u0, u1, y0, y1, d + 0.03, d, { skip: "bs" });
      for (const [p, q, r, s] of [[u0, u0 + f, y0, y1], [u1 - f, u1, y0, y1], [u0 + f, u1 - f, y1 - f, y1], [u0 + f, u1 - f, y0, y0 + f]]) panel(frame, p, q, r, s, d + 0.11, d);
      for (const k of v) panel(frame, u0 + (u1 - u0) * k - t / 2, u0 + (u1 - u0) * k + t / 2, y0 + f, y1 - f, d + 0.09, d);
      for (const k of h) panel(frame, u0 + f, u1 - f, y0 + (y1 - y0) * k - t / 2, y0 + (y1 - y0) * k + t / 2, d + 0.08, d);
    };
    return { L, at, out, panel, skin, unit, poly: (m, pts, d1, d0 = 0, o = { skip: "b" }) => solid(m, pts.map(([u, y]) => at(u, y, d1)), out(d0 - d1), o) };
  };

  /* ======== the house ======== */
  const FX = 5.3, NX = 4.85, SX = 4.5, BX = -4.9, NZ = -3.9, M0 = -1.75, M1 = 6.15, SZ = 8.3, PAR = 4.72;
  const G0 = 0.12;                                                   // the sidewalk's top
  const DH = 3.4, main = wall([FX, M1], [FX, M0]), nw = wall([NX, M0], [NX, NZ]), sw = wall([SX, SZ], [SX, M1]);
  // main front: pier, window, pier, door, pier, window, pier; both wings: one door each
  const winA = [0.5, 2.55, 1.02, DH], doorM = [3.17, 4.73, G0 + 0.03, DH], winB = [5.35, 7.4, 1.02, DH];
  main.skin("brick-buff", 0, PAR, [winA, doorM, winB]);
  const doorN = [0.1, 1.45, G0 + 0.03, DH], doorS = [0.72, 1.97, G0 + 0.03, DH];
  nw.skin("brick-buff", 0, PAR, [doorN]); sw.skin("brick-buff", 0, PAR, [doorS]);
  for (const [p, q, r, s] of [winA, winB]) {
    main.unit(p, q, r, s, { frame: "dark-red", v: [1 / 3, 2 / 3], h: [0.36, 0.72] });
    main.panel("dark-red", p - 0.06, q + 0.06, r - 0.1, r - 0.01, 0.1, -0.2);              // the sill
  }
  // wood doors: glass above a rail, panels below, a transom over them
  const door = (w, [p, q, r, s], leaves) => {
    const top = 2.42; w.unit(p, q, top, s, { frame: "dark-red", v: leaves > 1 ? [0.5] : [] });
    w.panel("dark-red", p, p + 0.08, r, top, -0.08, -0.2); w.panel("dark-red", q - 0.08, q, r, top, -0.08, -0.2);
    const a = p + 0.08, b = q - 0.08, k = (b - a) / leaves;
    for (let i = 0; i < leaves; i++) {
      const u0 = a + i * k + 0.012, u1 = a + (i + 1) * k - 0.012;
      w.panel("wood", u0, u1, r, top, -0.12, -0.2); w.panel("glass", u0 + 0.14, u1 - 0.14, 1.25, top - 0.16, -0.1, -0.12); w.panel("wood", u0 + 0.14, u1 - 0.14, 0.36, 1.05, -0.09, -0.12);
      w.panel("lamp-pole", i ? u0 + 0.05 : u1 - 0.09, i ? u0 + 0.09 : u1 - 0.05, 1.0, 1.4, -0.05, -0.12);
    }
  };
  door(main, doorM, 2); door(nw, doorN, 1); door(sw, doorS, 1);
  // piers: limestone base in two steps, buff shaft, dark red capital
  const pier = (w, u0, u1) => {
    w.panel("limestone", u0 - 0.05, u1 + 0.05, 0.05, 0.3, 0.24); w.panel("limestone", u0 - 0.02, u1 + 0.02, 0.3, 0.52, 0.18);
    w.panel("brick-buff", u0, u1, 0.52, 3.38, 0.12); w.panel("frieze-red", u0 - 0.03, u1 + 0.03, 3.38, 3.47, 0.17); w.panel("dark-red", u0 - 0.07, u1 + 0.07, 3.47, 3.62, 0.22);
  };
  for (const [a, b] of [[0.06, 0.46], [2.6, 3.12], [4.78, 5.3], [7.44, 7.84]]) pier(main, a, b);
  pier(nw, 1.52, 2.09); pier(sw, 0.06, 0.6);
  // plain limestone course under the windows
  for (const [a, b] of [[0.52, 2.53], [5.37, 7.38]]) main.panel("limestone", a, b, 0.05, 0.42, 0.06);
  // the entablature: cream architrave, dark red frieze with salmon triglyphs, small blocks under a dark red cornice
  const entablature = (w, u0, u1, over) => {
    w.panel("cream-trim", u0, u1, 3.62, 3.8, 0.16); w.panel("cream-trim", u0, u1, 3.8, 3.87, 0.22);
    w.panel("frieze-red", u0, u1, 3.87, 4.2, 0.13); w.panel("dark-red", u0, u1, 4.2, 4.28, 0.24);
    w.panel("cream-trim", u0, u1, 4.36, 4.4, over - 0.06); w.panel("dark-red", u0 - 0.04, u1 + 0.04, 4.4, 4.5, over); w.panel("dark-red", u0 - 0.08, u1 + 0.08, 4.5, 4.58, over + 0.07);
    const n = Math.max(3, Math.round((u1 - u0) / 0.6)), k = (u1 - u0 - 0.36) / (n - 1);
    for (let i = 0; i < n; i++) {
      const u = u0 + 0.18 + i * k;
      for (const s of [-1, 0, 1]) w.panel("salmon", u + s * 0.095 - 0.036, u + s * 0.095 + 0.036, 3.9, 4.17, 0.18, 0.13);
      w.panel("cream-trim", u - 0.13, u + 0.13, 3.75, 3.79, 0.2, 0.16);
      w.panel("cream-trim", u - 0.13, u + 0.13, 4.28, 4.36, over - 0.1, 0.13);                // mutule
      if (i < n - 1) w.panel("salmon", u + k / 2 - 0.08, u + k / 2 + 0.08, 4.33, 4.36, over - 0.22, 0.3);    // the lozenge between two
    }
  };
  entablature(main, -0.08, 7.98, 0.62); entablature(nw, 0.02, 2.2, 0.46); entablature(sw, -0.05, 2.12, 0.42);
  // the pediment: buff brick field, two raking cornices with blocks under them
  const mid = 3.95, PK = 5.5, EA = 4.6;
  main.poly("brick-buff", [[0.1, EA - 0.02], [7.8, EA - 0.02], [mid, PK - 0.08]], 0.08, -0.45, {});
  for (const s of [-1, 1]) {
    const e = mid + s * 4.06, rake = (t0, t1) => [[e, EA + t0], [mid, PK + t0], [mid, PK + t1], [e, EA + t1]];
    main.poly("dark-red", rake(-0.02, 0.09), 0.62, -0.5, {}); main.poly("dark-red", rake(0.09, 0.17), 0.69, -0.56, {});
    for (let i = 1; i < 8; i++) { const u = e + (mid - e) * i / 8, y = EA + (PK - EA) * i / 8; main.poly("cream-trim", [[u - 0.11, y - 0.12 - s * 0.025], [u + 0.11, y - 0.12 + s * -0.025 + 0], [u + 0.11, y - 0.02], [u - 0.11, y - 0.02]], 0.5, 0.08); }
  }
  // sides, back and roof: red brick, a limestone coping
  const north = wall([NX, NZ], [BX, NZ]), back = wall([BX, NZ], [BX, SZ]), south = wall([BX, SZ], [SX, SZ]);
  north.skin("brick-red", 0, PAR); south.skin("brick-red", 0, PAR);
  const doorW = [2.35, 4.35, 0.1, 2.75]; back.skin("brick-red", 0, PAR, [doorW]);
  back.unit(...doorW, { frame: "dark-red", v: [0.5], h: [0.4, 0.8], f: 0.1 });
  for (const [a, b, c, d] of [[FX, FX, M0, M0], [FX, FX, M1, M1]]) { const x = c === M0 ? NX : SX, w = c === M0 ? wall([FX, M0], [x, M0]) : wall([x, M1], [FX, M1]); w.skin("brick-buff", 0, PAR); }
  const ring = [[BX, NZ], [BX, SZ], [SX, SZ], [SX, M1], [FX, M1], [FX, M0], [NX, M0], [NX, NZ]], inn = [[BX + 0.3, NZ + 0.3], [BX + 0.3, SZ - 0.3], [SX - 0.3, SZ - 0.3], [SX - 0.3, M1 - 0.3], [FX - 0.52, M1 - 0.3], [FX - 0.52, M0 + 0.3], [NX - 0.3, M0 + 0.3], [NX - 0.3, NZ + 0.3]];
  prism("shop-roof", inn, 4.3, 4.4, { skip: "bs" });
  ring.forEach((p, i) => { const j = (i + 1) % 8, U = (r, y) => V(r[0], y, r[1]); face("limestone", [U(p, PAR), U(ring[j], PAR), U(inn[j], PAR), U(inn[i], PAR)]); face("brick-red", [U(inn[j], 4.4), U(inn[i], 4.4), U(inn[i], PAR), U(inn[j], PAR)].reverse()); });
  for (const u of [2.6, 8.6]) { const p = north.at(u, 0, 0.09); drum("cyl", "metal-pale", p.x, p.z, 0.055, 0.1, 4.1); ibox("dark-red", p.x - 0.16, p.x + 0.16, 4.1, 4.35, p.z - 0.09, p.z + 0.085); }

  /* ======== the elevated structure ======== */
  cur = "viaduct";
  const X0 = -58, X1 = 34, P0 = -53, P1 = 22.1, DECK = 8.1, NB = 6.5, SB = 5.62, CZ = 3.5;
  // tracks: ties, running rails, third rail, the grating between the tracks, a plank walk in each
  for (let i = 0, x = X0 + 0.3; x < X1 - 0.15; x += 0.62, i++) for (const s of [-1, 1]) { const o = 0.06 * (rnd(i, s) - 0.5); ibox("ties", x - 0.11, x + 0.11, 6.66, 6.86, s * 1.9 - 1.27 + o, s * 1.9 + 1.27 + o); }
  for (const c of [-1.9, 1.9]) {
    for (const s of [-1, 1]) { box("rail", X0, X1, 6.87, 7.05, c + s * 0.75 - 0.04, c + s * 0.75 + 0.04, { skip: "b" }); box("ties", X0, X1, 6.86, 6.98, c + s * 0.52 - 0.06, c + s * 0.52 + 0.06, { skip: "b" }); }
    box("deck", X0, X1, 6.86, 6.92, c - 0.26, c + 0.26); const e = Math.sign(c) * 0.86; box("rail", X0, X1, 6.98, 7.11, e - 0.05, e + 0.05);
    for (let x = X0 + 1; x < X1; x += 3) ibox("canopy-white", x - 0.06, x + 0.06, 6.86, 6.99, e - 0.06, e + 0.06);
  }
  box("grating", X0, X1, 6.84, 6.92, -0.45, 0.45);
  // four riveted girders under the rails, and cross frames between them
  for (const z of [-2.65, -1.15, 1.15, 2.65]) { box("steel-cream", X0, X1, 6.0, 6.6, z - 0.07, z + 0.07); for (const [a, b] of [[5.95, 6.0], [6.6, 6.65]]) box("steel-cream", X0, X1, a, b, z - 0.17, z + 0.17); }
  for (let x = X0 + 1.5; x < X1; x += 1.55) for (const s of [-1, 1]) ibox("steel-cream", x - 0.04, x + 0.04, 6.0, 6.6, s * 2.72, s * 2.8 + (s > 0 ? 0 : 0));
  // bents: two columns, a deep cross girder arched between them, tapered arms out under the platforms
  const BENTS = [-57, -48.8, -34.8, -20.6, -6.35, 8.7, 22, 33];
  const bent = (x, arms) => {
    const n = arms ? NB : 3.95, s = arms ? SB : 3.95, e = arms ? 6.35 : 5.6;
    const arch = (sg) => { const r = []; for (let i = 0; i <= 6; i++) { const t = i / 6 * Math.PI / 2; r.push([sg * (CZ - 0.18 - 1.25 * (1 - Math.cos(t))), 4.92 - 1.25 * (1 - Math.sin(t))]); } return r; };
    const pts = [[-n, 6.56], [-n, e], [-CZ - 0.2, 4.92], [-CZ + 0.18, 4.92], ...arch(-1).slice(0, 7), ...arch(1).reverse(), [CZ - 0.18, 4.92], [CZ + 0.2, 4.92], [s, e], [s, 6.56]].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.02);
    solid("steel-cream", pts.map(([z, y]) => V(x - 0.07, y, z)), V(0.14, 0, 0));
    ibox("steel-cream", x - 0.2, x + 0.2, 6.56, 6.6, -n, s);
    for (const [a, b, c, d] of [[-n, e, -CZ - 0.2, 4.92], [s, e, CZ + 0.2, 4.92]]) bar("steel-cream", V(x, b, a), V(x, d, c), 0.36, 0.05);
    ibox("steel-cream", x - 0.18, x + 0.18, 4.89, 4.93, -CZ + 1.43, CZ - 1.43);
    for (const sg of [-1, 1]) { const a = arch(sg); for (let i = 0; i < 6; i++) bar("steel-cream", V(x, a[i][1], a[i][0]), V(x, a[i + 1][1], a[i + 1][0]), 0.3, 0.04); }
    for (let z = -4.6; z <= 4.61; z += 1.15) if (z > -n && z < s) for (const q of [-1, 1]) ibox("steel-cream", x + q * 0.07 - 0.03, x + q * 0.07 + 0.03, Math.abs(z) > CZ + 0.3 ? 5.62 : 4.94, 6.55, z - 0.05, z + 0.05);
    for (const z of [-CZ, CZ]) {
      const y0 = x > 21 || x > 5 && x < 9.4 ? 0.12 : 0.04;
      for (const q of [-1, 1]) ibox("steel-cream", x + q * 0.17 - 0.025, x + q * 0.17 + 0.025, y0 + 0.1, 4.91, z - 0.19, z + 0.19);
      ibox("steel-cream", x - 0.15, x + 0.15, y0 + 0.1, 4.91, z - 0.03, z + 0.03);
      drum("foot", "foot", x, z, 0.52, y0 + 0.05, y0 + 0.62); ibox("foot", x - 0.46, x + 0.46, y0 - 0.06, y0 + 0.06, z - 0.46, z + 0.46);
    }
    // rivet heads on the two bents people see from Racine Ave: up the columns and along the cross girder
    if (x > 5 && x < 23) {
      const dot = (y, z, d) => { for (const q of [-1, 1]) ibox("steel-cream", x + q * d - 0.018, x + q * d + 0.018, y - 0.022, y + 0.022, z - 0.022, z + 0.022); };
      for (const z of [-CZ, CZ]) for (let y = 0.95; y < 4.85; y += 0.2) for (const k of [-0.1, 0.1]) dot(y, z + k, 0.2);
      for (let z = -3.2; z <= 3.21; z += 0.2) dot(6.47, z, 0.075); for (let z = -1.8; z <= 1.81; z += 0.2) dot(5.02, z, 0.075);
    }
  };
  BENTS.forEach((x) => bent(x, x > P0 && x < P1 + 1));
  // flat bracing between the girders, panel by panel
  const stops = [X0, ...BENTS, X1];
  for (let i = 1; i < stops.length - 2; i++) { const a = stops[i] + 0.3, b = stops[i + 1] - 0.3, n = Math.max(1, Math.round((b - a) / 3.4)), k = (b - a) / n; for (let j = 0; j < n; j++) { const u = a + j * k, s = j % 2 ? 1 : -1; bar("steel-cream", V(u, 6.08, s * 2.6), V(u + k, 6.08, -s * 2.6), 0.12, 0.08); ibox("steel-cream", u + k - 0.06, u + k + 0.06, 6.12, 6.3, -2.6, 2.6); } }

  /* ======== the platforms ======== */
  cur = "station";
  // the stairs' openings in the decks, x0 to x1 (both platforms), and across them, z0 to z1
  const OPEN = [[-9.6, -5.9], [-19.7, -16.0]], SN = [-5.95, -4.75], SS = [4.3, 5.4], F = 3.45;
  for (const sg of [-1, 1]) {
    const z = sg < 0 ? NB : SB, r = (a, b, c, d) => [V(a, DECK, sg * c), V(b, DECK, sg * c), V(b, DECK, sg * d), V(a, DECK, sg * d)], cutz = sg < 0 ? [4.75, 5.95] : [4.3, 5.42], back = z + 0.1;
    // boards, in strips round the openings
    const strip = (a, b, c, d) => { const p = r(a, b, c, d); solid("deck", p, V(0, -0.1, 0)); };
    strip(P0, P1, F + 0.35, cutz[0]); let x = P0; for (const [a, b] of [OPEN[1], OPEN[0]]) { strip(x, a, cutz[0], cutz[1]); x = b; } strip(x, P1, cutz[0], cutz[1]); strip(P0, P1, cutz[1], back);
    solid("edge", r(P0, P1, F, F + 0.35), V(0, -0.1, 0));                                       // the pale edge board
    // riveted fascia girders, back and front, with their stiffeners
    for (const [q, m] of [[z, "steel-cream"], [F + 0.12, "steel-cream"]]) {
      const zz = sg * q; box(m, P0, P1, 7.1, 7.92, zz - 0.05, zz + 0.05);
      for (const [a, b] of [[7.05, 7.1], [7.92, 7.98]]) box(m, P0, P1, a, b, zz - 0.13, zz + 0.13);
      for (let i = 0, u = P0 + 0.06; u <= P1; u += (P1 - P0 - 0.12) / 50, i++) ibox(m, u - 0.05, u + 0.05, 7.1, 7.92, zz - 0.1, zz + 0.1);
    }
    for (let u = P0 + 0.9; u < P1; u += 1.45) if (!OPEN.some(([a, b]) => u > a - 0.15 && u < b + 0.15)) ibox("ties", u - 0.06, u + 0.06, 7.78, 8.0, Math.min(sg * (F + 0.17), sg * (z - 0.05)), Math.max(sg * (F + 0.17), sg * (z - 0.05)));
    // posts from the bents' arms to the fascia girders, and the braced ends
    for (const b of BENTS) if (b > P0 && b < P1) for (const q of [z, F + 0.12]) ibox("steel-cream", b - 0.12, b + 0.12, 6.6, 7.05, sg * q - 0.12, sg * q + 0.12);
    for (const e of [P0 + 0.06, P1 - 0.06]) { const a = sg * (F + 0.2), b = sg * (z - 0.08); bar("steel-cream", V(e, 7.12, a), V(e, 7.9, b), 0.08, 0.08); bar("steel-cream", V(e, 7.9, a), V(e, 7.12, b), 0.06, 0.08); for (const y of [7.08, 7.9]) bar("steel-cream", V(e, y, a), V(e, y, b), 0.14, 0.09); }
  }
  // dark red railings: posts, a cap rail and three rails
  const railing = (a, b, y = DECK, m = "dark-red") => {
    const L = a.distanceTo(b), n = Math.max(1, Math.round(L / 2.35));
    for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); ibox(m, p.x - 0.04, p.x + 0.04, y - 0.02, y + 1.1, p.z - 0.04, p.z + 0.04); }
    for (const [h, t] of [[1.13, 0.09], [0.86, 0.05], [0.58, 0.05], [0.3, 0.05]]) bar(m, a.clone().setY(y + h), b.clone().setY(y + h), t, 0.06);
  };
  const POSTS = Array.from({ length: 10 }, (_, i) => 7.6 - i * 4.733), LAND = [3.4, 5.2];         // canopy posts; the gap for the north elevator
  const SLAND = [3.75, 5.35];                                                                     // the south elevator's gap in the east end
  railing(V(P0 + 0.05, 0, -NB), V(LAND[0], 0, -NB)); railing(V(LAND[1], 0, -NB), V(P1 - 0.05, 0, -NB));
  railing(V(P0 + 0.05, 0, SB), V(P1 - 0.05, 0, SB));
  for (const x of [P0 + 0.05, P1 - 0.05]) { railing(V(x, 0, -NB), V(x, 0, -F - 0.1)); if (x < 0) railing(V(x, 0, SB), V(x, 0, F + 0.1)); }
  // canopies: posts along the back (red below, white above), curved arms, a latticed band, a hipped red metal roof
  const CAN0 = -36.4, CAN1 = 9.0, EAVE = 10.72, RIDGE = 11.35;
  for (const sg of [-1, 1]) {
    const zb = sg * (sg < 0 ? NB - 0.12 : SB - 0.12), z0 = sg < 0 ? -6.95 : 3.1, z1 = sg < 0 ? -3.1 : 5.74, zf = sg * 3.1, zm = (z0 + z1) / 2, hw = (z1 - z0) / 2;
    const a = V(CAN0 + hw, RIDGE, zm), b = V(CAN1 - hw, RIDGE, zm), c = (x, z, y = EAVE) => V(x, y, z), dn = (p) => p.clone().setY(p.y - 0.07);
    const faces = [[c(CAN0, z1), c(CAN1, z1), b, a], [c(CAN1, z0), c(CAN0, z0), a, b]], ends = [[c(CAN0, z0), c(CAN0, z1), a], [c(CAN1, z1), c(CAN1, z0), b]];
    for (const f of [...faces, ...ends]) { face("canopy-roof", f); face("canopy-soffit", f.map(dn).reverse()); }
    for (const [p, q] of [[c(CAN0, z1), c(CAN1, z1)], [c(CAN1, z0), c(CAN0, z0)], [c(CAN1, z1), c(CAN1, z0)], [c(CAN0, z0), c(CAN0, z1)]]) bar("canopy-white", p.clone().setY(EAVE - 0.05), q.clone().setY(EAVE - 0.05), 0.07, 0.13);
    bar("canopy-roof", a, b, 0.16, 0.06); for (const [p, q] of [[c(CAN0, z0), a], [c(CAN0, z1), a], [c(CAN1, z0), b], [c(CAN1, z1), b]]) bar("canopy-roof", p, q, 0.13, 0.06);
    // the band: two chords and a zigzag, end to end
    for (const y of [10.12, 10.58]) bar("canopy-white", V(CAN0 + 0.15, y, zb), V(CAN1 - 0.15, y, zb), 0.12, 0.08);
    const n = 76, k = (CAN1 - CAN0 - 0.4) / n; for (let i = 0; i < n; i++) bar("canopy-white", V(CAN0 + 0.2 + i * k, i % 2 ? 10.55 : 10.15, zb), V(CAN0 + 0.2 + (i + 1) * k, i % 2 ? 10.15 : 10.55, zb), 0.05, 0.06);
    for (const [i, x] of POSTS.entries()) {
      ibox("dark-red", x - 0.09, x + 0.09, DECK, 9.32, zb - 0.08, zb + 0.08); ibox("canopy-white", x - 0.085, x + 0.085, 9.32, 10.66, zb - 0.075, zb + 0.075);
      for (const s of [-1, 1]) { const q = [[0.08, 9.62], [0.16, 9.88], [0.34, 10.04], [0.62, 10.1]]; for (let j = 0; j < 3; j++) bar("canopy-white", V(x + s * q[j][0], q[j][1], zb), V(x + s * q[j + 1][0], q[j + 1][1], zb), 0.07, 0.05); }
      // the arm: a curve from the post to the eave over the platform's edge, and the rafters above it
      const W = zf - zb, arc = Array.from({ length: 8 }, (_, j) => { const t = j / 7; return V(x, 9.3 + 1.33 * Math.sin(Math.pow(t, 0.75) * Math.PI / 2), zb + W * (0.03 + 0.94 * t * t * 0.55 + 0.94 * t * 0.45)); });
      for (let j = 0; j < 7; j++) bar("canopy-white", arc[j], arc[j + 1], 0.09, 0.07);
      if (i && i < 9) for (const [p, q] of [[z0 + 0.05, zm], [z1 - 0.05, zm]]) bar("canopy-white", V(x, EAVE - 0.1, p), V(x, RIDGE - 0.12, q), 0.07, 0.09);
      if (i < 9) { ibox("metal-pale", x - 2.95, x - 1.78, 10.44, 10.56, zm - 0.12, zm + 0.12); ibox("lens", x - 2.9, x - 1.83, 10.4, 10.46, zm - 0.09, zm + 0.09); for (const h of [-2.8, -1.93]) ibox("lamp-pole", x + h - 0.012, x + h + 0.012, 10.55, 11.2, zm - 0.012, zm + 0.012); }     // a hung light in each bay
    }
    // windbreaks along the back: one of dark red boards, one glazed; a bench before each
    const p2 = POSTS[1], p3 = POSTS[2], g0 = POSTS[5] + 0.12, g1 = POSTS[4] - 0.12, zi = zb - sg * 0.13;
    ibox("frieze-red", p3 + 0.7, p2 - 0.7, DECK + 0.2, 10.0, zi - 0.03, zi + 0.03); for (const x of [p3 + 0.7, (p2 + p3) / 2, p2 - 0.7]) ibox("dark-red", x - 0.05, x + 0.05, DECK, 10.08, zi - 0.05, zi + 0.05);
    const gz = zi; for (let i = 0; i <= 6; i++) { const x = g0 + (g1 - g0) * i / 6; ibox("lamp-pole", x - 0.03, x + 0.03, DECK, 10.02, gz - 0.03, gz + 0.03); if (i < 6) face("clear-glass", [V(x, DECK + 0.25, gz), V(x + (g1 - g0) / 6, DECK + 0.25, gz), V(x + (g1 - g0) / 6, 9.98, gz), V(x, 9.98, gz)]); }
    for (const y of [DECK + 0.22, 9.98]) bar("lamp-pole", V(g0, y, gz), V(g1, y, gz), 0.05, 0.05);
    for (const [u, w] of [[(p2 + p3) / 2, 2.4], [POSTS[7] - 2.4, 2.4]]) { const y = zb - sg * 0.5; for (const o of [-0.16, 0, 0.16]) ibox("wood", u - w / 2, u + w / 2, 8.52, 8.57, y + o - 0.065, y + o + 0.065); for (const s of [-1, 1]) ibox("lamp-pole", u + s * 0.95 - 0.03, u + s * 0.95 + 0.03, DECK, 8.52, y - 0.2, y + 0.2); }
    // shepherd's-crook lamps where the platform is open: pole at the back rail, crook toward the track, bell shade
    for (const x of [12.3, 16.7, 21.1, -39.5, -44, -48.4, -52.4]) {
      const z = sg * ((sg < 0 ? NB : SB) - 0.17), d = -sg, top = 11.05; ibox("lamp-pole", x - 0.08, x + 0.08, DECK, 8.5, z - 0.08, z + 0.08); ibox("lamp-pole", x - 0.045, x + 0.045, 8.5, top, z - 0.045, z + 0.045);
      const q = Array.from({ length: 7 }, (_, j) => { const t = j / 6 * Math.PI; return V(x, top + 0.42 * Math.sin(t), z + d * (0.42 - 0.42 * Math.cos(t))); }); for (let j = 0; j < 6; j++) bar("lamp-pole", q[j], q[j + 1], 0.06);
      const l = z + d * 0.84; ibox("lamp-pole", x - 0.04, x + 0.04, top - 0.12, top + 0.02, l - 0.04, l + 0.04); drum("bell", "lamp-pole", x, l, 0.24, top - 0.34, top - 0.1); drum("cyl", "lens", x, l, 0.17, top - 0.42, top - 0.31);
    }
  }
  /* ---- the stairs: up west from the house to a landing under the tracks, then a V to each platform ---- */
  const LY = 3.75, LX0 = -13.55, LX1 = -12.05;
  // a flight from (x0, y0) to (x1, y1) between z0 and z1: treads, risers, stringers and rails
  const flight = (x0, y0, x1, y1, z0, z1, n) => {
    const dx = (x1 - x0) / n, dy = (y1 - y0) / n;
    for (let i = 0; i < n; i++) { const a = x0 + dx * i, b = a + dx, y = y0 + dy * (i + 1); ibox("tread", Math.min(a, b) - (dx > 0 ? 0.02 : 0), Math.max(a, b) + (dx > 0 ? 0 : 0.02), y - 0.05, y, z0 + 0.03, z1 - 0.03); ibox("dark-red", a - 0.012, a + 0.012, y - dy, y - 0.045, z0 + 0.04, z1 - 0.04); }
    for (const z of [z0, z1]) {
      bar("dark-red", V(x0, y0 + 0.02, z), V(x1, y1 + 0.02, z), 0.07, 0.34);
      for (const h of [1.0, 0.68, 0.38]) bar("dark-red", V(x0, y0 + h, z), V(x1, y1 + h, z), h > 0.9 ? 0.08 : 0.04, 0.05);
      const k = Math.max(2, Math.round(Math.abs(x1 - x0) / 1.9)); for (let i = 0; i <= k; i++) { const x = x0 + (x1 - x0) * i / k, y = y0 + (y1 - y0) * i / k; ibox("dark-red", x - 0.03, x + 0.03, y, y + 1.0, z - 0.03, z + 0.03); }
    }
  };
  flight(-5.75, 0.1, LX1, LY, -1.5, 0.45, 22);
  box("tread", -5.75, -4.92, 0.04, 0.1, -1.6, 0.55);
  box("tread", LX0, LX1, LY - 0.08, LY, SN[0], SS[1]); for (const x of [LX0, LX1]) box("dark-red", x - 0.05, x + 0.05, LY - 0.38, LY + 0.04, SN[0], SS[1]);
  for (const [zz, e] of [[SN, 0], [SS, 0]]) { flight(LX1, LY, OPEN[0][1], DECK, zz[0], zz[1], 24); flight(LX0, LY, OPEN[1][0], DECK, zz[0], zz[1], 24); }
  const lr = (x, a, b) => railing(V(x, 0, a), V(x, 0, b), LY); lr(LX0, SN[1], SS[0]); lr(LX1, SN[1], -1.5); lr(LX1, 0.45, SS[0]);
  railing(V(LX0, 0, SN[0]), V(LX1, 0, SN[0]), LY); railing(V(LX0, 0, SS[1]), V(LX1, 0, SS[1]), LY);
  for (const x of [LX0 + 0.1, LX1 - 0.1]) for (const z of [-5.35, -1.75, 0.7, 5.0]) { ibox("steel-cream", x - 0.09, x + 0.09, 0.05, LY - 0.38, z - 0.09, z + 0.09); ibox("foot", x - 0.18, x + 0.18, 0.02, 0.12, z - 0.18, z + 0.18); }
  // guard rails round the openings (the back rail is the platform's own)
  for (const [a, b] of OPEN) { const low = a === OPEN[0][0] ? a : b; for (const [zi, zo] of [[SN[1] + 0.06, SN[0]], [SS[0] - 0.06, SS[1]]]) { railing(V(a, 0, zi), V(b, 0, zi)); railing(V(low, 0, zi), V(low, 0, zo)); } }
  // work lights under the tracks along the stairs and the house's front
  for (const [x, z] of [[-8.5, -1.15], [-12.8, -2.65], [-12.8, 2.65], [7.2, -2.65], [7.2, 2.65], [0.1, -5.3], [-10.05, -5.3], [-27.45, -4.9], [-41.95, -4.9]]) { ibox("lamp-pole", x - 0.03, x + 0.03, 5.8, Math.abs(z) < 3 ? 6.02 : 7.85, z - 0.03, z + 0.03); drum("bell", "lamp-pole", x, z, 0.22, 5.62, 5.84); drum("cyl", "lens", x, z, 0.16, 5.55, 5.65); }

  /* ======== the Racine Shops, in simple form ======== */
  cur = "racine-shops";
  const SX0 = -32.2, SX1 = 5.4, S0 = 5.86, S1 = 23.35, SOF = 5.02, TOP = 13.45;
  const east = wall([SX1, S1], [SX1, S0]), west = wall([SX0, S0], [SX0, S1]), sS = wall([SX0, S1], [SX1, S1]), sN = wall([SX1, S0], [SX0, S0]);
  const rows = [[7.9, 9.2], [10.7, 12.0]], eastW = [2.45, 6.8, 11.2].flatMap((u) => rows.map(([a, b]) => [u, u + 3.55, a, b])), westW = [1.7, 6.9, 12.1].flatMap((u) => rows.map(([a, b]) => [u, u + 3.55, a, b]));
  east.skin("brick-beige", SOF, TOP, eastW, 0.16); west.skin("brick-beige", SOF, TOP, westW, 0.16); sS.skin("brick-beige", SOF, TOP); sN.skin("brick-beige", SOF, TOP);
  for (const [w, list] of [[east, eastW], [west, westW]]) for (const q of list) { w.unit(...q, { frame: "metal-pale", d: -0.16, v: [0.25, 0.5, 0.75], h: [0.42], f: 0.07 }); w.panel("limestone", q[0] - 0.05, q[1] + 0.05, q[2] - 0.12, q[2] - 0.01, 0.07, -0.16); }
  { const dr = [6.6, 7.55, DECK, 10.15]; sN.panel("metal-pale", dr[0], dr[1], dr[2] + 0.02, dr[3], 0.05); }
  box("shop-soffit", SX0, SX1, SOF - 0.01, SOF, S0, S1, { skip: "as" });
  for (const w of [east, west, sS, sN]) { w.panel("canopy-white", -0.04, w.L + 0.04, SOF - 0.04, SOF + 0.12, 0.05); w.panel("metal-pale", -0.06, w.L + 0.06, TOP - 0.16, TOP + 0.05, w === sN ? 0.05 : 0.07, -0.34, {}); }
  box("shop-roof", SX0 + 0.3, SX1 - 0.3, 13.05, 13.15, S0 + 0.3, S1 - 0.3, { skip: "bs" });
  { const [a, b, c, d] = [SX0 + 0.3, SX1 - 0.3, S0 + 0.3, S1 - 0.3]; for (const [p, q] of [[[a, c], [b, c]], [[b, c], [b, d]], [[b, d], [a, d]], [[a, d], [a, c]]]) wall(p, q).skin("brick-beige", 13.15, TOP - 0.05); }
  // cream columns: the front row, then three rows behind it (the first stands clear of the house)
  for (const x of [5.17, -1.6, -9.4, -17]) for (const z of [6.52, 11.9, 17.35, 22.95]) if (!(x < 5 && x > -5 && z < 9)) { ibox("shop-column", x - 0.2, x + 0.2, 0.05, SOF, z - 0.2, z + 0.2); ibox("concrete", x - 0.225, x + 0.225, 0.02, 0.3, z - 0.225, z + 0.225); }
  // the closed rear half, with two wide doors, and a pierced block screen before it
  const rear = wall([-19.5, S1 - 0.3], [-19.5, S0 + 0.35]); rear.skin("brick-beige", 0.05, SOF); wall([-19.5, S0 + 0.35], [SX0 + 0.25, S0 + 0.35]).skin("brick-beige", 0.05, SOF); wall([SX0 + 0.25, S0 + 0.35], [SX0 + 0.25, S1 - 0.3]).skin("brick-beige", 0.05, SOF); wall([SX0 + 0.25, S1 - 0.3], [-19.5, S1 - 0.3]).skin("brick-beige", 0.05, SOF);
  for (const u of [1.6, 9.4]) { rear.panel("metal-pale", u, u + 4.2, 0.06, 3.7, 0.06); for (let y = 0.7; y < 3.6; y += 0.6) rear.panel("canopy-white", u + 0.06, u + 4.14, y, y + 0.05, 0.09, 0.06); }
  for (const [a, b] of [[12.1, 17.15], [17.55, 22.75]]) { box("block", -1.72, -1.48, 0.05, 2.35, a, b); box("limestone", -1.77, -1.43, 2.35, 2.43, a, b); }
  for (const x of [2, -5.3, -13]) for (const z of [9.6, 14.6, 20]) if (!(x === 2 && z < 10) && !(x > -6 && z < 9)) { drum("cyl", "lamp-pole", x, z, 0.2, SOF - 0.1, SOF - 0.01); drum("cyl", "lens", x, z, 0.16, SOF - 0.2, SOF - 0.09); }
  // roof fans and vents where the aerials show them, two hatches
  for (const [x, z, r, h] of [[0.4, 9.6, 0.52, 0.85], [0.3, 11.9, 0.55, 0.9], [3.6, 11.5, 0.36, 0.6], [0.4, 18.6, 0.55, 0.9], [-23.5, 18.4, 0.5, 0.8]]) { ibox("metal-pale", x - r * 0.8, x + r * 0.8, 13.14, 13.45, z - r * 0.8, z + r * 0.8); drum("cyl", "metal-pale", x, z, r * 0.7, 13.4, 13.15 + h); drum("bell", "metal-pale", x, z, r * 1.05, 13.1 + h, 13.4 + h); }
  for (const [x, z] of [[-23.6, 10.4], [-29.8, 12]]) { ibox("metal-pale", x - 0.55, x + 0.55, 13.14, 13.62, z - 0.45, z + 0.45); ibox("canopy-white", x - 0.6, x + 0.6, 13.62, 13.68, z - 0.5, z + 0.5); }
  for (const [x, z] of [[-8, 15], [-14, 9], [-18, 20]]) drum("cyl", "metal-pale", x, z, 0.09, 13.14, 13.85);

  /* ======== the ground, to Racine Ave's curbs ======== */
  cur = "ground";
  box("asphalt", -54, 4.4, -0.05, 0.04, -8.6, S0 - 0.12); box("concrete", SX0 - 0.1, 4.4, -0.05, 0.05, S0 - 0.12, S1 + 0.15);
  box("sidewalk", 4.4, 9.2, -0.05, 0.12, -16, 26); box("curb", 9.2, 9.4, -0.05, 0.14, -16, 26);
  box("sidewalk", 21.7, 25.2, -0.05, 0.12, -16, 26); box("curb", 21.5, 21.7, -0.05, 0.14, -16, 26);

  /* ======== the elevators (assumed): one to each platform, glass and steel ======== */
  if (elevators) {
    cur = "elevators";
    // a tower x0 to x1, z0 to z1; `low` and `high` name the sides with a door at the street and at the platform
    const TOPY = 11.9, tower = (x0, x1, z0, z1, low, high) => {
      box("concrete", x0 - 0.12, x1 + 0.12, 0.02, 0.42, z0 - 0.12, z1 + 0.12);
      const S = { n: wall([x1, z0], [x0, z0]), s: wall([x0, z1], [x1, z1]), e: wall([x1, z1], [x1, z0]), w: wall([x0, z0], [x0, z1]) };
      for (const x of [x0, x1]) for (const z of [z0, z1]) ibox("elev-steel", x - 0.08, x + 0.08, 0.4, TOPY, z - 0.08, z + 0.08);
      for (const [k, w] of Object.entries(S)) {
        const cuts = [[k === low ? 2.75 : 0.5, k === high ? DECK - 0.05 : TOPY - 0.1]]; if (k === high) cuts.push([DECK + 2.5, TOPY - 0.1]);
        for (const [a, b] of cuts) { w.panel("clear-glass", 0.1, w.L - 0.1, a, b, 0.03, 0, { skip: "bs" }); const n = Math.max(1, Math.round((b - a) / 1.45)); for (let i = 0; i <= n; i++) { const y = a + (b - a) * i / n, p = w.at(0.08, y, 0.02), q = w.at(w.L - 0.08, y, 0.02); bar("elev-steel", p, q, 0.08, i % n ? 0.05 : 0.12); } }
        for (const [side, y] of [[low, 0.13], [high, DECK]]) if (k === side) {     // two steel leaves in a steel frame
          const m = w.L / 2; w.panel("elev-steel", 0.1, m - 0.62, y, y + 2.55, 0.08, -0.03); w.panel("elev-steel", m + 0.62, w.L - 0.1, y, y + 2.55, 0.08, -0.03); w.panel("elev-steel", m - 0.62, m + 0.62, y + 2.2, y + 2.55, 0.08, -0.03);
          for (const s of [0, 1]) w.panel("metal-pale", m - 0.61 + s * 0.62, m - 0.01 + s * 0.62, y, y + 2.2, 0, -0.04, {}); ibox("lens", w.at(m, 0, 0.09).x - 0.05, w.at(m, 0, 0.09).x + 0.05, y + 2.32, y + 2.42, w.at(m, 0, 0.09).z - 0.05, w.at(m, 0, 0.09).z + 0.05);
        }
      }
      ibox("metal-pale", x0 + 0.25, x1 - 0.25, 0.5, 2.7, z0 + 0.25, z1 - 0.25);                    // the cab, waiting at the street
      for (const z of [z0 + 0.12, z1 - 0.12]) ibox("elev-steel", (x0 + x1) / 2 - 0.04, (x0 + x1) / 2 + 0.04, 0.42, TOPY, z - 0.04, z + 0.04);     // guide rails
      box("elev-steel", x0 - 0.22, x1 + 0.22, TOPY, TOPY + 0.16, z0 - 0.22, z1 + 0.22); box("shop-roof", x0 - 0.1, x1 + 0.1, TOPY + 0.16, TOPY + 0.2, z0 - 0.1, z1 + 0.1, { skip: "b" });
    };
    // North: beside the alley, its street door on Racine Ave's sidewalk, a landing over the alley to the platform
    const nx = (LAND[0] + LAND[1]) / 2; tower(nx - 1.1, nx + 1.1, -11.2, -9.15, "e", "s");
    box("sidewalk", nx + 1.22, 5.6 + 0.0, -0.05, 0.1, -11.4, -8.62, { skip: "b" });
    box("concrete", LAND[0] - 0.05, LAND[1] + 0.05, DECK - 0.12, DECK + 0.03, -9.1, -6.63); for (const x of LAND) { box("elev-steel", x - 0.06, x + 0.06, DECK - 0.42, DECK - 0.12, -9.1, -6.62); railing(V(x, 0, -9.0), V(x, 0, -6.72), DECK, "elev-steel"); }
    // South: at the platform's east end, across Racine Ave, its street door on the east sidewalk
    const sz = (SLAND[0] + SLAND[1]) / 2; tower(25.7, 27.8, sz - 1.05, sz + 1.05, "w", "w");
    box("concrete", P1 + 0.02, 25.68, DECK - 0.12, DECK + 0.03, SLAND[0] - 0.05, SLAND[1] + 0.05); for (const z of SLAND) { box("elev-steel", P1 + 0.02, 25.68, DECK - 0.42, DECK - 0.12, z - 0.06, z + 0.06); railing(V(P1 + 0.15, 0, z), V(25.6, 0, z), DECK, "elev-steel"); }
    box("concrete", 25.22, 25.56, -0.05, 0.1, sz - 1.17, sz + 1.17, { skip: "b" });
  }

  /* ---- build the meshes, turned to the line's direction ---- */
  const turn = new THREE.Matrix4().makeRotationY(TURN), unitBox = new THREE.BoxGeometry(1, 1, 1);
  const shapes = { cyl: new THREE.CylinderGeometry(1, 1, 1, 12), bell: new THREE.CylinderGeometry(0.28, 1, 1, 12), foot: new THREE.CylinderGeometry(0.56, 1.1, 1, 4, 1, true).rotateY(Math.PI / 4) };
  const many = (geo, m, list, name) => { const k = new THREE.InstancedMesh(geo, M[m], list.length); k.name = name; list.forEach((x, i) => k.setMatrixAt(i, x.premultiply(turn))); k.castShadow = k.receiveShadow = true; return k; };
  for (const [name, { G, I, C }] of Object.entries(PART)) {
    const grp = new THREE.Group(); grp.name = name; root.add(grp);
    for (const [m, g] of Object.entries(G)) {
      const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2));
      b.applyMatrix4(turn); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = m !== "clear-glass"; k.receiveShadow = true; grp.add(k);
    }
    for (const [m, list] of Object.entries(I)) grp.add(many(unitBox, m, list, m + "-parts"));
    for (const [s, set] of Object.entries(C)) for (const [m, list] of Object.entries(set)) grp.add(many(shapes[s], m, list, m + "-" + s));
  }
  return root;
}
