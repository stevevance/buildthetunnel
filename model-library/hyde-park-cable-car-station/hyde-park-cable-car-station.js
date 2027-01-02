/*
 * The Hyde Park Historical Society's headquarters, 5529 S Lake Park Ave, Chicago: a small brick waiting room built for the
 * cable cars in about 1893, tucked into the Metra Electric embankment beside the 55th-56th-57th St stop.
 *
 * Its roof, eaves and the ground round it come from Cook County LiDAR flown in 2017. The street front and the south side
 * follow Erica Fischer's photo of January 7, 2009 (CC BY 2.0). Assumed: the north side (drawn like the south), the plain
 * back wall, the narrow north opening as a door, and the chimney's make. Signs are left off.
 *
 * y = 0 is the Lake Park Ave sidewalk, 179.7 m NAVD88. Metres; +x east, +z south. 3,439 triangles, 13 materials.
 */
export const HYDE_PARK_CABLE_CAR_STATION_CENTRE = [-87.587562, 41.794274];
export const HYDE_PARK_CABLE_CAR_STATION_BBOX = [-87.587655, 41.794131, -87.587457, 41.794406];

const [LON0, LAT0] = HYDE_PARK_CABLE_CAR_STATION_CENTRE, KZ = 111070;
const shift = (o) => [(LON0 - o[0]) * 111320 * Math.cos((o[1] * Math.PI) / 180), (o[1] - LAT0) * KZ];
const ROT = (9.85 * Math.PI) / 180;                                    // u runs across the building (east), w along it (south)
const toLocal = ([u, w]) => [u * Math.cos(ROT) - w * Math.sin(ROT), u * Math.sin(ROT) + w * Math.cos(ROT)];

const WALLS = { u0: -3, u1: 4.1, w0: -6.15, w1: 6.75 }, EAVES = { u0: -3.65, u1: 4.75, w0: -6.8, w1: 7.4 };
const WEST = -5.2, EAST = 6.4, NORTH = -14, SOUTH = 15, RW = -2.85;       // the site, and the face of the street's retaining wall
const box4 = (b) => [[b.u0, b.w0], [b.u1, b.w0], [b.u1, b.w1], [b.u0, b.w1]];

export function buildHydeParkCableCarStation({ THREE, origin = HYDE_PARK_CABLE_CAR_STATION_CENTRE, landscape = true } = {}) {
  const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `hpcc-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const brick = canvas(512, 512, (g, w, h) => { const r = seeded(5), c = ["#a0564a", "#954e42", "#ab6254", "#8a463b"]; g.fillStyle = "#8b6257"; g.fillRect(0, 0, w, h); for (let j = 0; j < 27; j++) for (let i = -1; i < 10; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(i * 51.2 + (j % 2) * 25.6 + 1, j * 18.96 + 1, 49, 16.9); } });
  const shingle = canvas(512, 512, (g, w, h) => { const r = seeded(9), c = ["#4b443e", "#544c45", "#433d38", "#5b524a"]; for (let j = 0; j < 16; j++) { for (let i = 0; i < 16; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(i * 32, j * 32, 32, 32); } g.fillStyle = "rgba(15,12,10,.5)"; g.fillRect(0, j * 32 + 28, w, 4); } });
  const concrete = canvas(512, 256, (g, w, h) => { const r = seeded(11); g.fillStyle = "#b3aea2"; g.fillRect(0, 0, w, h); for (let i = 0; i < 170; i++) { g.fillStyle = `rgba(${r() > 0.5 ? "90,82,70" : "215,210,198"},${0.05 + 0.09 * r()})`; g.fillRect(r() * w, r() * 60, 3 + r() * 16, 40 + r() * 190); } });
  const MATS = {
    brick: mat("red-brick", 0xffffff, { map: brick }), stone: mat("brownstone", 0x85594c), roof: mat("shingles", 0xffffff, { map: shingle }),
    eave: mat("eaves", 0x5a3a33), frame: mat("olive-frames", 0x9c8f52), glass: mat("glass", 0x3b474c, { roughness: 0.5 }), door: mat("wood-doors", 0xa86d46),
    wall: mat("retaining-wall", 0xffffff, { map: concrete }), walk: mat("sidewalk", 0xc9c5ba), grass: mat("embankment", 0x7c8a55, { side: THREE.DoubleSide }), metal: mat("ridge-and-cap", 0x8d8f8e),
  };
  const buf = Object.fromEntries(Object.keys(MATS).map((k) => [k, { p: [], n: [], t: [] }]));
  // a flat polygon from 3D points in [u, y, w], wound to face `n`; the texture runs in metres / `s`
  const poly = (k, pts, n, s = 2) => {
    const sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    let N = [0, 0, 0]; for (let i = 1; i < pts.length - 1; i++) N = N.map((v, j) => v + cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))[j]);
    const L = Math.hypot(...N); N = N.map((v) => v / L); if (dot(N, n) < 0) { pts = [...pts].reverse(); N = N.map((v) => -v); }
    let a = cross([0, 1, 0], N); const la = Math.hypot(...a); a = la < 1e-3 ? [1, 0, 0] : a.map((v) => v / la); const b = cross(N, a), B = buf[k];
    for (let i = 1; i < pts.length - 1; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) { const [x, z] = toLocal([q[0], q[2]]), [nx, nz] = toLocal([N[0], N[2]]); B.p.push(x, q[1], z); B.n.push(nx, N[1], nz); B.t.push(dot(q, a) / s, dot(q, b) / s); }
  };
  const box = (k, u0, u1, y0, y1, w0, w1, skip = "") => {
    const f = { w: [[u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0], [-1, 0, 0]], e: [[u1, y0, w0], [u1, y0, w1], [u1, y1, w1], [u1, y1, w0], [1, 0, 0]], n: [[u0, y0, w0], [u1, y0, w0], [u1, y1, w0], [u0, y1, w0], [0, 0, -1]], s: [[u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1], [0, 0, 1]], t: [[u0, y1, w0], [u1, y1, w0], [u1, y1, w1], [u0, y1, w1], [0, 1, 0]], b: [[u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1], [0, -1, 0]] };
    for (const c of "wenstb") if (!skip.includes(c)) poly(k, f[c].slice(0, 4), f[c][4]);
  };

  // ======== walls ========
  const { u0, u1, w0, w1 } = WALLS, TOP = 3.42;
  box("brick", u0, u1, 0, TOP, w0, w1, "tb");
  // a side seen square on: a runs along it, o out from it
  const west = { at: (a, y, o) => [u0 - o, y, w0 + a], n: [-1, 0, 0], a: [0, 0, 1] }, south = { at: (a, y, o) => [u0 + a, y, w1 + o], n: [0, 0, 1], a: [1, 0, 0] }, north = { at: (a, y, o) => [u0 + a, y, w0 - o], n: [0, 0, -1], a: [1, 0, 0] };
  const slab = (k, f, a0, a1, y0, y1, o, under = true) => {
    poly(k, [f.at(a0, y0, o), f.at(a1, y0, o), f.at(a1, y1, o), f.at(a0, y1, o)], f.n); poly(k, [f.at(a0, y1, 0), f.at(a1, y1, 0), f.at(a1, y1, o), f.at(a0, y1, o)], [0, 1, 0]);
    if (under) poly(k, [f.at(a0, y0, 0), f.at(a1, y0, 0), f.at(a1, y0, o), f.at(a0, y0, o)], [0, -1, 0]);
    for (const [a, d] of [[a0, -1], [a1, 1]]) poly(k, [f.at(a, y0, 0), f.at(a, y0, o), f.at(a, y1, o), f.at(a, y1, 0)], f.a.map((v) => v * d));
  };
  // outline of an opening `r` half wide with an arched head of rise `h`, going up the left side, over and down the right
  const arch = (c, r, y0, y1, h, n = 10) => [[c - r, y0], ...Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (1 - i / n); return [c + r * Math.cos(t), y1 - h + h * Math.sin(t)]; }), [c + r, y0]];
  const opening = (f, c, r, y0, y1, h, kind) => {
    const out = arch(c, r, y0, y1, h), inn = arch(c, r - 0.13, y0 + (kind === "door" ? 0 : 0.1), y1 - 0.13, Math.max(h - 0.08, 0.06)), O = 0.07;
    poly("glass", inn.map(([a, y]) => f.at(a, y, 0.02)), f.n);
    for (let i = 0; i < out.length - 1; i++) {
      poly("frame", [f.at(...out[i], O), f.at(...out[i + 1], O), f.at(...inn[i + 1], O), f.at(...inn[i], O)], f.n);
      const ma = (out[i][0] + out[i + 1][0]) / 2 - c, my = (out[i][1] + out[i + 1][1]) / 2 - (y0 + y1 - h) / 2, side = i === 0 || i === out.length - 2, d = side ? [Math.sign(ma), 0] : [ma, Math.max(my, 0.01)];
      const nn = (s) => [f.a[0] * d[0] * s, d[1] * s, f.a[2] * d[0] * s];
      poly("frame", [f.at(...out[i], 0), f.at(...out[i + 1], 0), f.at(...out[i + 1], O), f.at(...out[i], O)], nn(1)); poly("frame", [f.at(...inn[i], 0.02), f.at(...inn[i + 1], 0.02), f.at(...inn[i + 1], O), f.at(...inn[i], O)], nn(-1));
    }
    const a0 = c - r + 0.13, a1 = c + r - 0.13, mid = y0 + (y1 - y0) * 0.47;
    if (kind === "door") { const t = y1 - h - 0.02; slab("frame", f, a0, a1, t - 0.1, t, 0.055); slab("door", f, a0 + 0.01, a1 - 0.01, y0, t - 0.11, 0.04); const g = Math.min(0.2, r * 0.35); poly("glass", [f.at(c - g, 1.05, 0.05), f.at(c + g, 1.05, 0.05), f.at(c + g, t - 0.3, 0.05), f.at(c - g, t - 0.3, 0.05)], f.n); }
    else { slab("frame", f, a0, a1, y0, y0 + 0.1, O); slab("frame", f, a0, a1, mid - 0.04, mid + 0.04, 0.05); if (kind === "sash") slab("frame", f, c - 0.02, c + 0.02, mid + 0.04, y1 - 0.16, 0.045); slab("stone", f, c - r - 0.08, c + r + 0.08, y0 - 0.13, y0 - 0.005, 0.13); }
  };
  // the street front: five bays between brick piers, the door in the middle
  const doors = [[1.8, 0.47], [6.72, 0.75]], L = w1 - w0;
  let from = 0; for (const [c, r] of [...doors, [L + 1, 0]]) { const to = Math.min(c - r, L); slab("brick", west, from, to, 0, 0.42, 0.13, false); slab("stone", west, from, to, 0.42, 0.5, 0.16); from = c + r; }
  for (const [a, b] of [[0, 0.42], [2.72, 3.07], [5.2, 5.55], [7.9, 8.25], [10.25, 10.6], [L - 0.42, L]]) slab("brick", west, a, b, 0.5, 3.2, 0.12, false);
  slab("brick", west, 0, L, 3.2, TOP, 0.16);
  opening(west, 1.8, 0.47, 0.04, 2.88, 0.45, "door"); opening(west, 6.72, 0.75, 0.04, 3, 0.66, "door");
  for (const c of [4.1, 9.25, 11.55]) opening(west, c, 0.53, 0.66, 2.95, 0.5, "window");
  slab("stone", west, 5.9, 7.54, 0, 0.035, 0.42, false);
  for (const f of [south, north]) for (const c of [2.05, 5.35]) opening(f, c, 0.52, c > 4 ? 2.05 : 1.72, 3.05, 0.1, "sash");

  // ======== roof: hips that flare out at the eaves ========
  const E = EAVES, K = { u0: -2.6, u1: 3.75, w0: -5.9, w1: 6.5 }, HE = 3.5, HK = 3.74, HR = 6.3, UR = 0.57, R0 = -2.55, R1 = 3.2;
  const e = box4(E), k = box4(K), dir = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]], up = (d) => [d[0], 1, d[2]], P = ([a, b], y) => [a, y, b];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, d = dir[i]; poly("roof", [P(e[i], HE), P(e[j], HE), P(k[j], HK), P(k[i], HK)], up(d), 3); poly("eave", [P(e[i], HE - 0.14), P(e[j], HE - 0.14), P(e[j], HE), P(e[i], HE)], d); }
  const A = [UR, HR, R0], Z = [UR, HR, R1];
  poly("roof", [P(k[0], HK), P(k[1], HK), A], [0, 1, -1], 3); poly("roof", [P(k[2], HK), P(k[3], HK), Z], [0, 1, 1], 3);
  poly("roof", [P(k[1], HK), P(k[2], HK), Z, A], [1, 1, 0], 3); poly("roof", [P(k[3], HK), P(k[0], HK), A, Z], [-1, 1, 0], 3);
  poly("eave", box4(E).map((q) => P(q, HE - 0.14)), [0, -1, 0]);
  for (let w = w0 + 0.3; w < w1; w += 0.86) box("eave", E.u0 + 0.08, u0 - 0.17, HE - 0.25, HE - 0.145, w - 0.05, w + 0.05, "et");        // rafter ends over the street
  box("metal", UR - 0.09, UR + 0.09, HR - 0.07, HR + 0.05, R0 - 0.05, R1 + 0.05, "b");
  box("brick", 2.95, 3.5, 4, 5.55, 0.2, 0.75, "tb"); box("stone", 2.88, 3.57, 5.55, 5.68, 0.13, 0.82); box("metal", 3.08, 3.37, 5.68, 5.9, 0.33, 0.62, "b");

  // ======== the embankment, its walls and the sidewalk ========
  const top = (u) => (u < 5.5 ? 1.8 + ((u - RW - 0.3) / (5.5 - RW - 0.3)) * 2.72 : 4.52 + (u - 5.5) * 0.32);
  const US = [RW + 0.3, -1, 1, 3, 4.1, 4.85, 5.5, EAST];
  const bank = (a, b, us) => { for (let i = 0; i < us.length - 1; i++) poly("grass", [[us[i], top(us[i]), a], [us[i + 1], top(us[i + 1]), a], [us[i + 1], top(us[i + 1]), b], [us[i], top(us[i]), b]], [0, 1, 0]); };
  bank(NORTH, w0, US); bank(w1, SOUTH, US); bank(w0, w1, [5.1, 5.5, EAST]);
  for (const [a, b] of [[NORTH, w0], [w1, SOUTH]]) { box("wall", RW, RW + 0.3, 0, 1.92, a, b, "b"); }
  box("wall", 4.9, 5.1, 0, 4.42, w0, w1, "b"); poly("walk", [[u1, 0.03, w0], [4.9, 0.03, w0], [4.9, 0.03, w1], [u1, 0.03, w1]], [0, 1, 0]);    // the narrow gap behind the building (assumed)
  for (const [w, d] of [[NORTH, -1], [SOUTH, 1]]) { poly("grass", [...US.map((u) => [u, top(u), w]), [EAST, 0, w], [RW + 0.3, 0, w]], [0, 0, d]); }
  for (const [w, d] of [[w0, 1], [w1, -1]]) poly("wall", [[u1, 0, w], [4.9, 0, w], [4.9, top(4.9), w], [u1, top(u1), w]], [0, 0, d]);
  poly("grass", [[EAST, 0, NORTH], [EAST, 0, SOUTH], [EAST, top(EAST), SOUTH], [EAST, top(EAST), NORTH]], [1, 0, 0]);
  box("walk", WEST, u0, -0.15, 0.02, NORTH, SOUTH, "be");

  const group = new THREE.Group(); group.name = "hyde-park-cable-car-station";
  for (const [key, b] of Object.entries(buf)) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); const m = new THREE.Mesh(g, MATS[key]); m.name = key; m.castShadow = m.receiveShadow = true; group.add(m); }
  if (landscape) {
    // trees on the bank, [u, w, height]: the places and heights the LiDAR shows
    const trees = [[0.9, 9.6, 5.8], [3.4, 11.4, 4.4], [-1, 12.6, 3.6], [-1.6, -8.7, 3.2], [3.6, -9.2, 3.2], [1.2, -12.2, 4]], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), yAxis = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.1, 1, 6, 1, true), mat("bark", 0x5b4d3e), trees.length), crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), mat("leaves", 0xffffff, { flatShading: true }), trees.length * 4);
    trees.forEach(([u, w, h], i) => { const [x, z] = toLocal([u, w]), y = top(u); trunks.setMatrixAt(i, m4.compose(v.set(x, y + h * 0.3, z), q.identity(), s.set(1, h * 0.65, 1))); for (let j = 0; j < 4; j++) { const a = i + j * 2.1, r = h * (j ? 0.24 : 0.3), d = j ? r * 0.8 : 0; crowns.setMatrixAt(i * 4 + j, m4.compose(v.set(x + d * Math.cos(a), y + h - r * (j ? 1.6 : 1), z + d * Math.sin(a)), q.setFromAxisAngle(yAxis, a), s.set(r, r * 0.95, r))); crowns.setColorAt(i * 4 + j, c.set((i + j) % 2 ? "#5f7d3d" : "#6f8846")); } });
    for (const t of [trunks, crowns]) { t.castShadow = t.receiveShadow = true; group.add(t); } trunks.name = "trunks"; crowns.name = "crowns";
  }
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
/** The building with its bank and sidewalk. */
export function hydeParkCableCarStationSite(origin = HYDE_PARK_CABLE_CAR_STATION_CENTRE) { return [place([[WEST, NORTH], [EAST, NORTH], [EAST, SOUTH], [WEST, SOUTH]], shift(origin))]; }
export function hydeParkCableCarStationBuildingFootprints(origin = HYDE_PARK_CABLE_CAR_STATION_CENTRE) { return [place(box4(EAVES), shift(origin))]; }
