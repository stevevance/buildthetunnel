// The Harrison Street Bridge, Chicago: the double-leaf trunnion bascule over the South Branch of the Chicago River (opened August 23, 1960; the third at
// this site). Two riveted pony trusses with haunched bottom chords, steel-grating deck, sidewalks outside the trusses, concrete abutments and one
// bridge house on the southwest corner. Drawn as it stood in 2025-26: the original steel, with the bike lanes painted for its October 2025 reopening.
//
// Coordinates: local metres from HARRISON_STREET_BRIDGE_CENTRE, x east, z south, y up. y = 0 is the ground west of the river, 180.8 m NAVD88, the same as
//   canal-street-viaducts, whose Harrison St ends where this starts (3.2 m up at the west end). The road is turned 1.45 degrees, its east end to the north.
// Measured: deck, sidewalk and truss-top heights, the bridge house's roof and the river (2022 Cook County LiDAR); plan sizes (2025 county aerial, +-0.4 m);
//   span 210 ft and roadway 44 ft (historicbridges.org).
// From Steven Vance's photos, 2011-2026: the chord's curve, the openings, railings, louvers, house, gates, colors.
// Assumed: the north railings' ends, what the abutments look like under the leaves, the member sizes under the deck.
// Simplified: the east approach comes down to eastGround in 34 m; really Wacker Dr is 2 m above y = 0 there.
// Sources: harrison-street-bridge.md.
//
//   scene.add(buildHarrisonStreetBridge({ THREE, origin }));
// Options: waterY (-5.2): the river's surface; a film or map with a higher river passes its own, and the haunches are kept clear of it.
//   open (0): degrees the leaves are raised, 0 to 70. eastGround (0): height of the street at Wacker Dr. westGround (null): a
//   number brings the west end down to that height in 34 m, where canal-street-viaducts isn't there to meet it. previewWater (false): a strip of river, for stills.
export const HARRISON_STREET_BRIDGE_CENTRE = [-87.63602, 41.87446];
export const HARRISON_STREET_BRIDGE_GROUND_NAVD88 = 180.8;
export const HARRISON_STREET_BRIDGE_RIVER_Y = -5.2;
const C0 = HARRISON_STREET_BRIDGE_CENTRE, KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(C0[1]);
export const HARRISON_STREET_BRIDGE_BBOX = [C0[0] - 42 / KX, C0[1] - 21 / KY, C0[0] + 66 / KX, C0[1] + 20 / KY].map((v) => +v.toFixed(6));
/** The bridge house (OpenStreetMap way 1324120135) and the kiosk on the northeast abutment, for maps that would extrude them. */
export function harrisonStreetBridgeBuildingFootprints(origin = C0) {
  const at = (x, z) => [(C0[0] - origin[0]) * kx(origin[1]) + x, (origin[1] - C0[1]) * KY + z];
  return [[[-34.2, 11.2], [-26, 11.2], [-26, 19.8], [-34.2, 19.8]], [[36.8, -13], [44.5, -13], [44.5, -10.2], [36.8, -10.2]]].map((r) => r.map(([x, z]) => at(x, z)));
}
export const harrisonStreetBridgeSite = harrisonStreetBridgeBuildingFootprints;

const table = (T) => (t) => { if (t <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (t <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (t - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[T.length - 1][1]; };
const TURN = 1.45 * Math.PI / 180, SEAM = [1.07, 1.1];             // the leaves' meeting line, and the road's middle there
const WF = -27, EF = 28.5, WEND = -41, TV = 7.7, WALK = 10.5, TRUN = 32;   // abutment faces, west end, truss and sidewalk edge off the middle, trunnions

export function buildHarrisonStreetBridge({ THREE, origin = C0, waterY = HARRISON_STREET_BRIDGE_RIVER_Y, open = 0, eastGround = 0, westGround = null, previewWater = false }) {
  const g = new THREE.Group(); g.name = "harrison-street-bridge"; g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const road = new THREE.Group(); road.position.set(SEAM[0], 0, SEAM[1]); road.rotation.y = TURN; g.add(road);
  let seed = 1960; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const tex = (w, h, draw) => { if (typeof document === "undefined") return null; const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const speck = (c, w, h, n, a, l) => { for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.6 ? "rgba(30,20,18," + a * rnd() + ")" : "rgba(255,235,225," + a * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * l); } };
  const rust = (n, base, a) => tex(n, n, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); speck(c, w, h, 900, a, 14); });
  // riveted plate: two rows of rivets along each edge and a seam every 2.4 m (one repeat is 2.4 x 1 m)
  const plate = tex(512, 212, (c, w, h) => { c.fillStyle = "#6d4c48"; c.fillRect(0, 0, w, h); speck(c, w, h, 900, 0.13, 20); const dot = (x, y) => { c.fillStyle = "rgba(30,14,12,.55)"; c.beginPath(); c.arc(x + 1, y + 1.5, 4.6, 0, 7); c.fill(); c.fillStyle = "#88625c"; c.beginPath(); c.arc(x, y, 3.8, 0, 7); c.fill(); };
    for (const y of [16, 46, h - 46, h - 16]) for (let x = 16; x < w; x += 32) dot(x + (y === 46 || y === h - 46 ? 16 : 0), y); for (let y = 76; y < h - 60; y += 30) { dot(18, y); dot(46, y); } c.fillStyle = "rgba(30,14,12,.45)"; c.fillRect(31, 0, 2, h); });
  const grate = tex(128, 128, (c, w, h) => { c.fillStyle = "#4b4a48"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8d8a84"; c.lineWidth = 5; for (let i = 0; i <= 8; i++) { c.beginPath(); for (let j = 0; j <= 16; j++) c.lineTo(j * 8, i * 16 + (j % 2 ? 6 : -6)); c.stroke(); } c.fillStyle = "#77746f"; for (let i = 0; i < 4; i++) c.fillRect(0, i * 32, w, 3); });
  const conc = tex(256, 256, (c, w, h) => { c.fillStyle = "#c6bba6"; c.fillRect(0, 0, w, h); speck(c, w, h, 1500, 0.13, 26); c.fillStyle = "rgba(80,70,58,.4)"; c.fillRect(0, 0, w, 1.5); c.fillRect(0, h / 2, w, 1.5); c.fillRect(0, 0, 1.5, h); });
  const pave = tex(128, 128, (c, w, h) => { c.fillStyle = "#8d8b86"; c.fillRect(0, 0, w, h); speck(c, w, h, 900, 0.08, 3); });
  const walkT = tex(128, 128, (c, w, h) => { c.fillStyle = "#c3bdb1"; c.fillRect(0, 0, w, h); speck(c, w, h, 500, 0.1, 4); c.fillStyle = "rgba(80,72,62,.4)"; c.fillRect(0, 0, 1.5, h); c.fillRect(0, 0, w, 1.5); });
  const MATS = {}, mat = (n, color, map, s = [1, 1], more = {}) => { MATS[n] = { s, m: new THREE.MeshStandardMaterial({ color, map: map || null, roughness: 0.9, name: "harrison-" + n, ...more }) }; };
  mat("plate", "#ffffff", plate, [2.4, 1], { roughness: 0.7 }); mat("steel", "#664843", null); mat("under", "#443330", null); mat("grate", "#ffffff", grate, [1, 1]); mat("conc", "#ffffff", conc, [4, 4]); mat("strip", "#e2dccf", pave, [3, 3]); mat("pave", "#ffffff", pave, [5, 5]); mat("walk", "#ffffff", walkT, [1.5, 1.5]);
  mat("rail", "#c3c8c9", null, [1, 1], { metalness: 0.2, roughness: 0.6 }); mat("white", "#eceae4", null); mat("yellow", "#dcae35", null); mat("cream", "#d9cd86", null); mat("dark", "#2b2f31", null); mat("glass", "#6f8583", null, [1, 1], { roughness: 0.25, metalness: 0.2 }); mat("frame", "#cfd6c6", null); mat("wood", "#4e4336", null); mat("red", "#b03a30", null); mat("black", "#17181a", null); mat("roof", "#a9a598", null);

  // ---- a bag of quads per part and material ----
  const bag = (parent, name) => {
    const K = {};
    const quad = (m, P, uv) => { const k = K[m] = K[m] || { p: [], n: [], t: [] }, [a, b, c, d] = P, u = c.map((v, i) => v - a[i]), w = d.map((v, i) => v - b[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1, s = MATS[m].s, q = n.map((v) => v / l);
      const Q = uv || P.map((p) => Math.abs(q[1]) > 0.7 ? [p[0], -p[2]] : Math.abs(q[2]) > Math.abs(q[0]) ? [p[0], p[1]] : [p[2], p[1]]);
      for (const i of [0, 1, 2, 0, 2, 3]) { k.p.push(...P[i]); k.n.push(...q); k.t.push(Q[i][0] / s[0], Q[i][1] / s[1]); } };
    // a solid from a front loop of 4 and a back loop of 4 (each counterclockwise seen from the front)
    const hex = (m, F, B, skip = "") => { if (!skip.includes("f")) quad(m, F); if (!skip.includes("b")) quad(m, [B[1], B[0], B[3], B[2]]); for (let i = 0; i < 4; i++) { if (skip.includes("" + i)) continue; const j = (i + 1) % 4; quad(m, [F[j], F[i], B[i], B[j]]); } };
    const box = (m, x0, x1, y0, y1, z0, z1, skip = "") => hex(m, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], skip);
    // a member in the plane of a truss, from (x, y) to (x, y), h deep in that plane, z0 to z1 across
    const bar = (m, a, b, h, z0, z1) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * h / 2, ny = (b[0] - a[0]) / l * h / 2, R = (z) => [[a[0] - nx, a[1] - ny, z], [b[0] - nx, b[1] - ny, z], [b[0] + nx, b[1] + ny, z], [a[0] + nx, a[1] + ny, z]]; hex(m, R(z1), R(z0)); };
    // a run between two curves of x: lo and hi, z0 to z1
    const run = (m, X, lo, hi, z0, z1, skip = "13") => { for (let i = 1; i < X.length; i++) { const a = X[i - 1], b = X[i], R = (z) => [[a, lo(a), z], [b, lo(b), z], [b, hi(b), z], [a, hi(a), z]]; hex(m, R(z1), R(z0), (i > 1 && skip.includes("3") ? "3" : "") + (i < X.length - 1 && skip.includes("1") ? "1" : "")); } };
    const flat = (m, X, z0, z1, y) => { for (let i = 1; i < X.length; i++) { const a = X[i - 1], b = X[i]; quad(m, [[a, y(a), z1], [b, y(b), z1], [b, y(b), z0], [a, y(a), z0]]); } };
    const done = () => { for (const m in K) { const e = new THREE.BufferGeometry(); e.setAttribute("position", new THREE.Float32BufferAttribute(K[m].p, 3)); e.setAttribute("normal", new THREE.Float32BufferAttribute(K[m].n, 3)); e.setAttribute("uv", new THREE.Float32BufferAttribute(K[m].t, 2)); const o = new THREE.Mesh(e, MATS[m].m); o.name = name + "-" + m; o.castShadow = o.receiveShadow = true; parent.add(o); } };
    return { quad, hex, box, bar, run, flat, done };
  };
  const cuts = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };

  // ---- heights along the road (u, metres east of the seam) ----
  const H = table([...(westGround === null ? [[-45, 3.2]] : [[-75, westGround]]), [-41, 3.2], [-39, 3.24], [-33, 3.38], [-27, 3.5], [-21, 3.61], [-15, 3.66], [-9, 3.69], [-3, 3.67], [3, 3.61], [9, 3.53], [15, 3.4], [21, 3.25], [28.5, 3.02], [34, 2.84], [36, 2.72], [66, eastGround]]);
  const W = (u) => H(u) + 0.42 * Math.min(1, Math.max(0, (46 - u) / 12), westGround === null ? 1 : Math.max(0, (u + 58) / 12)) + 0.02;                                                    // the sidewalks, on a curb past the bridge
  // The bottom chord's underside by the distance from its abutment, and how much of the haunch a high river leaves
  const drop = table([[0, -2.75], [1.2, -2.05], [2.6, -1.35], [4.2, -0.6], [6, 0.12], [8, 0.72], [10.5, 1.22], [14, 1.6], [19, 1.84], [28, 1.92]]);
  const k = Math.min(1, (1.92 - (waterY + 0.9)) / (1.92 + 2.75)), under = (u) => 1.92 - (1.92 - drop(u < 0 ? u - WF : EF - u)) * k;
  const chordTop = (u) => { const d = u < 0 ? u - WF : EF - u; return Math.min(under(u) + 1.3 + 0.2 * Math.max(0, 1 - d / 3), H(u) - 0.35); };
  const BASE = waterY - 1.4;

  // ---- the two leaves, each in its own group so it can be raised about its trunnion ----
  for (const s of [-1, 1]) {
    const leaf = new THREE.Group(), pivot = new THREE.Group(); pivot.name = s < 0 ? "west-leaf" : "east-leaf"; const py = 0.9; pivot.position.set(s * TRUN, py, 0); leaf.position.set(-s * TRUN, -py, 0); pivot.rotation.z = s < 0 ? open * Math.PI / 180 : -open * Math.PI / 180; pivot.add(leaf); road.add(pivot);
    const b = bag(leaf, pivot.name), face = s < 0 ? WF : EF, tip = s * 0.06, X = (a, c, st) => { const q = cuts(Math.min(a, c), Math.max(a, c), st); return q; };
    const deck = X(tip, face + s * 0.6, 2.4), long = X(tip, s < 0 ? -36.8 : 37.4, 2.4), arch = X(tip, face, 1.2);
    b.flat("grate", deck, -5.45, 5.45, H); for (const z of [-1, 1]) b.flat("strip", deck, Math.min(z * 5.45, z * 6.7), Math.max(z * 5.45, z * 6.7), (u) => H(u) + 0.02);
    b.run("under", X(tip + s * 0.3, face + s * 0.6, 2.4), (u) => H(u) - 0.3, (u) => H(u) - 0.04, -6.66, 6.66);
    b.box("dark", Math.min(tip, tip + s * 0.18), Math.max(tip, tip + s * 0.18), H(tip) - 0.5, H(tip) + 0.045, -6.62, 6.62);
    // lane lines: a double yellow middle, and the bike lanes' buffers
    for (const [z, w, m] of [[-0.14, 0.1, "yellow"], [0.14, 0.1, "yellow"], [4.55, 0.13, "white"], [5.3, 0.13, "white"], [-4.55, 0.13, "white"], [-5.3, 0.13, "white"]]) b.flat(m, deck, z - w / 2, z + w / 2, (u) => H(u) + 0.03);
    const N = 6, step = (Math.abs(face) - 1.2) / N, nodes = Array.from({ length: N + 1 }, (_, i) => s * (1.2 + i * step));
    for (const z of [-TV, TV]) {
      const zi = z - 0.28, ze = z + 0.28, o = Math.sign(z);
      b.run("plate", long, (u) => H(u) + 0.68, (u) => H(u) + 1.6, zi, ze); b.run("steel", long, (u) => H(u) + 1.6, (u) => H(u) + 1.66, z - 0.4, z + 0.4); b.run("steel", long, (u) => H(u) + 0.62, (u) => H(u) + 0.68, z - 0.4, z + 0.4);   // the top chord and its flanges
      b.run("steel", long, (u) => H(u) - 0.05, (u) => H(u) + 0.24, Math.min(z - o * 0.95, z - o * 0.42), Math.max(z - o * 0.95, z - o * 0.42));                                                                                              // the curb box
      b.run("plate", arch, under, chordTop, zi, ze); b.run("steel", arch, (u) => under(u) - 0.06, under, z - 0.42, z + 0.42);
      for (let i = 0; i <= N; i++) { const u = nodes[i];                                                                                          // posts and diagonals, with gussets at the deck
        if (i < N) b.box("steel", u - 0.24, u + 0.24, chordTop(u) - 0.1, H(u) + 0.7, z - 0.2, z + 0.2);
        b.hex("plate", [[u - 0.75, H(u) + 0.7, ze - 0.05], [u - 0.3, H(u) - 0.1, ze - 0.05], [u + 0.3, H(u) - 0.1, ze - 0.05], [u + 0.75, H(u) + 0.7, ze - 0.05]], [[u - 0.75, H(u) + 0.7, zi + 0.05], [u - 0.3, H(u) - 0.1, zi + 0.05], [u + 0.3, H(u) - 0.1, zi + 0.05], [u + 0.75, H(u) + 0.7, zi + 0.05]]);
        if (i < N) { const v = nodes[i + 1]; b.bar("steel", [u, H(u) + 0.5], [v, chordTop(v) - 0.1], 0.42, z - 0.17, z + 0.17); } }
      b.bar("plate", [face - s * 0.3, H(face) - 0.2], [face - s * 0.3, under(face) + 0.5], 0.8, zi, ze);                                        // the heavy post at the abutment
      // sidewalk: slab, brackets, fascia, railing
      const wi = z + o * 0.45, we = o * WALK, lo = Math.min(wi, we), hi = Math.max(wi, we), wk = X(tip, face, 2.4);
      b.flat("walk", wk, lo, hi, W); b.run("under", wk, (u) => W(u) - 0.16, (u) => W(u) - 0.02, Math.min(wi, we - o * 0.09), Math.max(wi, we - o * 0.09)); b.run("steel", wk, (u) => W(u) - 0.5, (u) => W(u) + 0.02, Math.min(we, we - o * 0.12), Math.max(we, we - o * 0.12));
      for (const u of nodes) b.hex("steel", [[u - 0.1, W(u) - 0.55, we - o * 0.15], [u + 0.1, W(u) - 0.55, we - o * 0.15], [u + 0.1, W(u) - 0.16, we - o * 0.15], [u - 0.1, W(u) - 0.16, we - o * 0.15]].map((p) => p), [[u - 0.1, W(u) - 1.35, z], [u + 0.1, W(u) - 1.35, z], [u + 0.1, W(u) - 0.16, z], [u - 0.1, W(u) - 0.16, z]]);
      rail(b, wk, we + o * 0.06, W);
    }
    for (const u of nodes) { const y = Math.max(H(u) - 1.35, under(u) + 0.1); b.box("under", u - 0.17, u + 0.17, y, H(u) - 0.28, -TV, TV); }          // floor beams
    for (const z of [-4.6, -1.55, 1.55, 4.6]) b.run("under", X(nodes[0], nodes[N], 5), (u) => H(u) - 0.75, (u) => H(u) - 0.3, z - 0.1, z + 0.1);      // stringers
    for (let i = 0; i < N; i++) for (const d of [-1, 1]) { const u = nodes[i], v = nodes[i + 1], y0 = under(u) + 0.2, y1 = under(v) + 0.2; const q = 0.12;   // bracing between the bottom chords, seen from a boat
      b.hex("under", [[u, y0, d * TV], [v, y1, -d * TV], [v, y1 + q, -d * TV], [u, y0 + q, d * TV]], [[u + 0.28, y0, d * TV], [v + 0.28, y1, -d * TV], [v + 0.28, y1 + q, -d * TV], [u + 0.28, y0 + q, d * TV]]); }
    b.done();
  }
  function rail(b, X, z, y) { const a = X[0], e = X[X.length - 1];
    b.run("rail", X, (u) => y(u) + 1.04, (u) => y(u) + 1.13, z - 0.05, z + 0.05); b.run("rail", X, (u) => y(u) + 0.14, (u) => y(u) + 0.2, z - 0.03, z + 0.03);
    for (const u of cuts(a + 0.1, e - 0.1, 2.6)) b.box("rail", u - 0.07, u + 0.07, y(u) - 0.42, y(u) + 1.1, z - 0.07, z + 0.07);
    for (let u = a + 0.16; u < e; u += 0.17) { const h = y(u); b.quad("rail", [[u, h + 0.18, z], [u + 0.035, h + 0.18, z], [u + 0.035, h + 1.06, z], [u, h + 1.06, z]]); b.quad("rail", [[u + 0.035, h + 0.18, z - 0.01], [u, h + 0.18, z - 0.01], [u, h + 1.06, z - 0.01], [u + 0.035, h + 1.06, z - 0.01]]); } }

  // ---- what stands still: abutments, approaches, house, gates ----
  const f = bag(road, "harrison");
  const maroon = (pts, y) => { for (let i = 1; i < pts.length; i++) { const [a, c] = [pts[i - 1], pts[i]], l = Math.hypot(c[0] - a[0], c[1] - a[1]), nx = -(c[1] - a[1]) / l * 0.05, nz = (c[0] - a[0]) / l * 0.05;
    for (const dy of [0.35, 0.7, 1.05]) { const R = (q, s) => [[a[0] + nx * s, y(a[0]) + dy + q, a[1] + nz * s], [c[0] + nx * s, y(c[0]) + dy + q, c[1] + nz * s]], A = R(0, 1), B = R(0.1, 1), C = R(0, -1), D = R(0.1, -1); f.hex("steel", [A[0], A[1], B[1], B[0]], [C[0], C[1], D[1], D[0]]); }
    for (const t of cuts(0, 1, 2.2 / l)) { const x = a[0] + (c[0] - a[0]) * t, z = a[1] + (c[1] - a[1]) * t; f.box("steel", x - 0.05, x + 0.05, y(x), y(x) + 1.13, z - 0.05, z + 0.05); } } };
  const louver = (x0, x1, y0, y1, z, o) => { const e = z + o * 0.03; if (y1 < waterY + 0.3) return; f.box("dark", x0, x1, y0, y1, Math.min(z - o * 0.1, e), Math.max(z - o * 0.1, e)); for (let y = y0 + 0.08; y < y1 - 0.05; y += 0.17) f.box("conc", x0, x1, y, y + 0.06, Math.min(e, e + o * 0.05), Math.max(e, e + o * 0.05)); };
  for (const [s, a, e] of [[-1, WEND, WF], [1, EF, 44.5]]) {
    const X = cuts(a, e, 2.4), face = s < 0 ? WF : EF;
    // side walls out to the sidewalks' edge, the pit's back wall, and the ledge at the water
    for (const o of [-1, 1]) { const z = o * 11.2, wide = s < 0 && o > 0 ? 10.4 : 11.2;
      f.run("conc", X, () => BASE, (u) => W(u) - 0.02, Math.min(o * wide, o * 8.6), Math.max(o * wide, o * 8.6), "13"); f.flat("walk", X, Math.min(o * wide, o * 7.0), Math.max(o * wide, o * 7.0), W);
      f.run("conc", X, (u) => W(u) - 0.22, (u) => W(u) + 0.1, Math.min(o * wide, o * (wide + 0.12)), Math.max(o * wide, o * (wide + 0.12)));
      f.box("conc", s < 0 ? face - 0.2 : face - 1.1, s < 0 ? face + 1.1 : face + 0.2, BASE, W(face) - 0.02, Math.min(o * 9.2, z + o * 0.25), Math.max(o * 9.2, z + o * 0.25));       // the corner pier
      if (s > 0 || o < 0) { const q = s > 0 ? [31.5, 35.2, 38.9] : [-31.5, -35.2, -38.6]; for (const x of q) { louver(x - 0.9, x + 0.9, 1.25, 1.75, z, o); } for (const x of q.slice(0, 2)) louver(x - 0.9, x + 0.9, -1.7, -1.2, z, o); }
      f.run("conc", s < 0 ? cuts(a, -36.9, 2.2) : cuts(37.5, e, 2.4), (u) => H(u) - 0.05, (u) => H(u) + 0.24, Math.min(o * 6.75, o * 7.25), Math.max(o * 6.75, o * 7.25)); }                                                  // the curbs
    f.box("conc", s < 0 ? face - 5 : face + 4.4, s < 0 ? face - 4.4 : face + 5, BASE, H(face) - 0.4, -8.6, 8.6); f.box("conc", s < 0 ? face - 1 : face - 1.6, s < 0 ? face + 1.6 : face + 1, BASE, waterY + 1.35, -11.6, 11.6);
    const R = s < 0 ? cuts(a, face - 0.6, 2.4) : cuts(face + 0.6, e, 2.4); f.flat("pave", R, -6.75, 6.75, H); f.run("under", R, (u) => H(u) - 0.5, (u) => H(u) - 0.06, -6.75, 6.75);
    for (const [z, w, m] of [[-0.14, 0.1, "yellow"], [0.14, 0.1, "yellow"], [4.55, 0.13, "white"], [5.3, 0.13, "white"], [-4.55, 0.13, "white"], [-5.3, 0.13, "white"]]) f.flat(m, R, z - w / 2, z + w / 2, (u) => H(u) + 0.02);
    if (s < 0) { f.box("conc", WEND, WEND + 0.4, 0, H(WEND) - 0.55, -10.3, 10.3); f.box("conc", WEND - 0.02, WEND + 0.3, H(WEND) - 0.55, H(WEND) - 0.03, -6.7, 6.7); }
    maroon(s < 0 ? [[-41, -11.05], [WF - 0.3, -11.05]] : [[EF + 0.3, -11.05], [44.5, -11.05]], W); if (s > 0) maroon([[EF + 0.3, 11.05], [44.5, 11.05]], W);
    // gates and lamps: a maroon mast with two arms, a raised red-and-white gate, a yellow signal box
    for (const o of [-1, 1]) { const x = s * 39.2, z = o * 8.1, y = W(x); f.box("steel", x - 0.13, x + 0.13, y, y + 8.2, z - 0.13, z + 0.13); f.box("steel", x - 0.04, x + 0.04, y + 8.0, y + 8.12, z - 1.9, z + 1.9); for (const q of [-1.9, 1.9]) f.box("rail", x - 0.16, x + 0.16, y + 7.9, y + 8.08, z + q - 0.35, z + q + 0.35);
      f.box("yellow", x + 0.35, x + 0.95, y, y + 1.35, z - 0.3, z + 0.3); for (let i = 0; i < 9; i++) f.box(i % 2 ? "red" : "white", x + 0.58, x + 0.7, y + 1.35 + i * 0.6, y + 1.95 + i * 0.6, z - 0.09, z + 0.09); f.box("yellow", x - 0.2, x + 0.2, y + 2.6, y + 3.7, z - o * 0.45 - 0.17, z - o * 0.45 + 0.17); }
  }
  // the east approach, down to Wacker Dr, and the west one where it's asked for
  for (const X of [cuts(44.5, 62, 2.2), ...(westGround === null ? [] : [cuts(-75, WEND, 2.4)])]) { f.flat("pave", X, -6.75, 6.75, H); for (const o of [-1, 1]) { f.flat("walk", X, Math.min(o * 11.2, o * 6.75), Math.max(o * 11.2, o * 6.75), W); f.run("conc", X, () => Math.min(0, eastGround, westGround || 0) - 0.2, (u) => W(u) - 0.03, Math.min(o * 10.9, o * 11.2), Math.max(o * 10.9, o * 11.2)); f.run("conc", X, (u) => H(u) - 0.2, (u) => W(u) - 0.005, Math.min(o * 6.75, o * 6.95), Math.max(o * 6.75, o * 6.95)); }
    for (const [z, w, m] of [[-0.14, 0.1, "yellow"], [0.14, 0.1, "yellow"], [4.55, 0.13, "white"], [5.3, 0.13, "white"], [-4.55, 0.13, "white"], [-5.3, 0.13, "white"]]) f.flat(m, X, z - w / 2, z + w / 2, (u) => H(u) + 0.02); }
  // the kiosk on the northeast abutment
  { const y = W(39); f.box("conc", 37.4, 43.4, y - 0.1, y + 2.75, -13.2, -11.3); f.box("roof", 37, 43.8, y + 2.75, y + 2.95, -13.6, -10.9); f.box("dark", 38.2, 39.8, y + 1.4, y + 2.1, -11.32, -11.26); f.box("dark", 41.4, 42.3, y + 0.05, y + 2.1, -11.32, -11.26); f.box("conc", 37.4, 43.4, 0, y, -13.2, -11.2); }
  // the bridge house, southwest: a wide base with a terrace, a shaft, and a glazed lookout under a flat roof
  { const x0 = -35, x1 = -27.6, z0 = 10.5, z1 = 18.1, y = 3.72;
    f.box("conc", -38.2, x1, BASE, y - 0.05, z0, z1 + 0.5); f.box("roof", -38.2, x1, y - 0.05, y, z0, z1 + 0.5); f.box("conc", x0, x1 + 0.05, y - 0.2, 10, z0 + 0.3, z1); f.box("roof", x0 - 0.75, x1 + 0.75, 10, 10.28, z0 - 0.4, z1 + 0.75); f.box("conc", -33.2, -32.2, 10.28, 10.9, 12, 13);
    maroon([[-38.1, z0 + 0.4], [-38.1, z1 + 0.4]].map((p) => p), () => y); maroon([[-38.1, z1 + 0.4], [x0, z1 + 0.4]], () => y);
    // the lookout's window band, wrapping the corners
    const S = [["z", z1, x0 + 0.35, x1 - 0.3, 1], ["z", z0 + 0.3, x0 + 0.35, x1 - 0.3, -1], ["x", x1 + 0.05, z0 + 0.65, z1 - 0.35, 1], ["x", x0, z0 + 0.65, z1 - 0.35, -1]];
    const on = (m, ax, p, a, c, q0, q1, d) => { const lo = Math.min(p, p + d), hi = Math.max(p, p + d); if (ax === "z") f.box(m, a, c, q0, q1, lo, hi); else f.box(m, lo, hi, q0, q1, a, c); };
    for (const [ax, p, a, c, d] of S) { on("glass", ax, p, a, c, 7.75, 9.62, d * 0.03); const n = Math.round((c - a) / 1.0); for (let i = 0; i <= n; i++) { const t = a + (c - a) * i / n; on("frame", ax, p, t - 0.045, t + 0.045, 7.7, 9.66, d * 0.09); } for (const q of [7.7, 8.4, 9.58]) on("frame", ax, p, a, c, q, q + 0.08, d * 0.08); on("conc", ax, p, a - 0.1, c + 0.1, 7.52, 7.7, d * 0.12); }
    for (const [ax, p, a, c, d, q] of [["z", z1, -32.6, -30.4, 1, 5.35], ["x", x1 + 0.05, 13.4, 14.6, 1, 5.7], ["x", x1 + 0.05, 13.4, 14.6, 1, 1.6]]) { on("glass", ax, p, a, c, q, q + 0.62, d * 0.03); for (const t of cuts(a, c, 0.55)) on("frame", ax, p, t - 0.03, t + 0.03, q, q + 0.62, d * 0.07); on("frame", ax, p, a, c, q + 0.29, q + 0.33, d * 0.07); }
    for (const [a, q] of [[-36.8, 1.3], [-32.6, 1.3], [-32.6, -1.6]]) if (q > waterY + 0.3) { on("glass", "z", z1 + 0.5, a, a + 1.9, q, q + 0.65, 0.03); for (const t of cuts(a, a + 1.9, 0.48)) on("frame", "z", z1 + 0.5, t - 0.03, t + 0.03, q, q + 0.65, 0.07); }
    f.box("steel", x0 - 0.06, x0, y, y + 2.15, 13, 14); f.box("dark", -36.9, -35, Math.max(waterY + 0.4, -3), Math.max(waterY + 0.4, -3) + 2.3, z1 + 0.5, z1 + 0.54); }
  // the name, on both railings
  { const sign = tex(512, 48, (c, w, h) => { c.fillStyle = "#141414"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a24a"; c.lineWidth = 2; c.strokeRect(3, 3, w - 6, h - 6); c.fillStyle = "#d8b04e"; c.font = "bold 33px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("HARRISON STREET", w / 2, h / 2 + 2); });
    mat("sign", "#ffffff", sign); const w = 2.75, y = W(0) + 0.28, h = 0.52; for (const o of [-1, 1]) { const z = o * (WALK + 0.2), c = o < 0 ? -2.4 : 2.4, a = [c - w, y, z], b = [c + w, y, z], d = [c + w, y + h, z], e = [c - w, y + h, z]; f.quad("sign", o > 0 ? [a, b, d, e] : [b, a, e, d], [[0, 0], [1, 0], [1, 1], [0, 1]]); f.box("black", c - w, c + w, y, y + h, Math.min(z - o * 0.02, z - o * 0.08), Math.max(z - o * 0.02, z - o * 0.08)); } }
  f.done();

  // ---- the two dolphins in the river: a yellow cap on timber piles ----
  for (const [x, z] of [[-28.5, -16.3], [30.9, 18.4]]) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 1.9, 24), MATS.cream.m), top = waterY + 2.95; cap.position.set(x, top - 0.95, z); g.add(cap); const piles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17, 0.17, 2.4, 6), MATS.wood.m, 14), M = new THREE.Matrix4(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; M.setPosition(x + Math.cos(a) * 1.2, top - 3, z + Math.sin(a) * 1.2); piles.setMatrixAt(i, M); } piles.instanceMatrix.needsUpdate = true; piles.name = "piles"; cap.name = "dolphin"; cap.castShadow = piles.castShadow = true; g.add(piles); }
  if (previewWater) { const w = new THREE.Mesh(new THREE.PlaneGeometry(54, 110), new THREE.MeshStandardMaterial({ color: "#4d6a63", roughness: 0.35, name: "harrison-water" })); w.rotation.x = -Math.PI / 2; w.position.set(1, waterY + 0.02, 0); w.name = "water"; g.add(w); }
  return g;
}
