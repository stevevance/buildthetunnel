// Erie on the Park, 510 W Erie St, River North, Chicago: a steel and glass condominium tower by Lucien Lagrange Architects with
// Thornton-Tomasetti (structure) for Smithfield Properties, built October 2000 to August 2002, on a lot shaped like a parallelogram.
// Drawn as it stood in 2025-2026. 25,686 triangles, 8 materials.
//
// What it draws:
//   - The tower's slanted plan with its two cut corners, stepping back a corner at a time: the south-west and north-east corners
//     stop at residential level 13, the north-west at 16, the south-east at 19; the two braced bays at 20; the six-sided
//     penthouse goes to the top. Each step is a terrace; triangular balconies fill the gaps beside the braced bays.
//   - The braced bay on the west and east faces: three white posts, two beams a floor and chevrons, each three stories
//     high (the top one runs up through the open frame), ending in an open frame level with the penthouse's roof.
//   - White slab edges, window bands with mullions and sills, recessed and corner balconies in the photos' order, glass rails.
//   - Three glazed floors over an open colonnade on Erie; the six-story precast garage on Huron with its louvers.
//   - Roofs: the penthouse's seamed white roof, the worn bay roofs, the lawn and deck, tiled terraces, planters.
//
// Where the numbers come from (sources: erie-on-the-park.md):
//   - Measured: the outline (OpenStreetMap) and the roof steps (Cook County's 2025 aerial), about +-0.5 m.
//   - Published: the top, 89.1 m, and the highest occupied floor, 80.3 m (CTBUH's Skyscraper Center).
//   - From photos: floor count, chevrons, balconies; a camera solved from two photos gives 3.2 m a floor and the garage's 20.5 m (+-1 m).
//   - The 2022 LiDAR server didn't answer on the build day, so no height here is a LiDAR height.
// Assumed: the east face mirrors the west (no open photo shows it whole; its bracing is documented); the colonnade's
//   depth, columns and lobby; the garage's street openings, its east side; furniture; what the bay roofs are made of.
//
// Replaces OpenStreetMap way 210307668 (the building) and its parts 686179134 (garage) and 686179135 (tower).
//
//   import { buildErieOnThePark } from "./erie-on-the-park.js";
//   scene.add(buildErieOnThePark({ THREE, origin: ERIE_ON_THE_PARK_CENTRE }));
//
// Local meters: x east, z south, y up, street at y = 0. Needs a DOM with <canvas> for its painted textures.
export const ERIE_ON_THE_PARK_CENTRE = [-87.642171, 41.894286];
export const ERIE_ON_THE_PARK_BBOX = [-87.642543, 41.893951, -87.641758, 41.894620];   // west, south, east, north

// OpenStreetMap's outline of the building, in meters from the center
const OSM_RING = [[33.87, 27.15], [33.98, 32.39], [7.13, 32.25], [-5.25, 14.64], [-30.65, -23.12], [-30.72, -33.07], [-8.37, -33.4], [18.96, 5.78]];
function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// Closed rings [x, z, x, z, ...] round origin for the basemap buildings this model replaces
export function erieOnTheParkBuildingFootprints(origin = ERIE_ON_THE_PARK_CENTRE) {
  const [cx, cz] = local(origin)(...ERIE_ON_THE_PARK_CENTRE);
  return [[...OSM_RING, OSM_RING[0]].flatMap(([x, z]) => [+(x + cx).toFixed(2), +(z + cz).toFixed(2)])];
}
export const erieOnTheParkSite = erieOnTheParkBuildingFootprints;

// ---- levels: residential level n is the slab n floors above the lowest residential slab ----
const Y0 = 19.6, FLOOR = 3.2, TOP = 89.1, FRAME_TOP = 88.4, GARAGE = 19.6;
const lv = (n) => Y0 + n * FLOOR;
// ---- the plan (x east, z south), clockwise on a map so that every wall's outside is on its left ----
const NWa = [-9.6, 2.4], NE = [16.6, 2.4], SEa = [33.9, 27.2], SEb = [33.95, 32.35], SW = [7.2, 32.3], NWb = [-9.6, 8.45];
const WS = [4.7, 28.8], WN = [-4.9, 15.1], EN = [19.35, 6.3], ES = [28.75, 19.75];   // the ends of the braced bays
const N1 = [6.4, 2.4], N2 = [7.7, 2.4], C1 = [16.5, 9.0], C2 = [23.6, 24.7], C3 = [18.3, 32.35], C4 = [8.9, 25.6], C5 = [2.1, 9.5];   // the penthouse
const WEDGE_N = [-8.8, 9.6];                                       // the outer tip of the balconies north of the west bay
const WEDGE_S = [12.35, 28.2], WEDGE_NE = [12.75, 6.2];            // where the balconies beside the bays meet the penthouse's walls

export function buildErieOnThePark({ THREE, origin = ERIE_ON_THE_PARK_CENTRE }) {
  const g = new THREE.Group(), [ox, oz] = local(origin)(...ERIE_ON_THE_PARK_CENTRE);
  g.name = "erie-on-the-park"; g.position.set(ox, 0, oz);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== painted textures: near white, tinted by the vertex colors ========
  const paint = (size, draw) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = size; draw(cv.getContext("2d"), size);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const blots = (c, s, n, rgb, a, r0, r1) => {                     // soft stains, wrapped round the tile's edges
    for (let i = 0; i < n; i++) {
      const x = rnd() * s, y = rnd() * s, r = r0 + rnd() * (r1 - r0);
      for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
        const q = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); q.addColorStop(0, "rgba(" + rgb + "," + a + ")"); q.addColorStop(1, "rgba(" + rgb + ",0)");
        c.fillStyle = q; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  const deckTex = paint(1024, (c, s) => { c.fillStyle = "#f2f2ee"; c.fillRect(0, 0, s, s); blots(c, s, 40, "110,112,100", 0.06, 80, 260); blots(c, s, 30, "60,62,56", 0.07, 14, 60); blots(c, s, 24, "255,255,250", 0.2, 30, 120); });
  const wornTex = paint(512, (c, s) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, s, s); blots(c, s, 26, "150,132,104", 0.2, 20, 80); blots(c, s, 14, "120,112,100", 0.14, 40, 110); });
  const tileTex = paint(256, (c, s) => {                           // pavers, 4 x 4 to a tile of 2.4 m
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 236 + Math.floor(rnd() * 19); c.fillStyle = "rgb(" + v + "," + v + "," + (v - 3) + ")"; c.fillRect(i * 64, j * 64, 64, 64); }
    c.fillStyle = "#a9a69c"; for (let i = 0; i < 4; i++) { c.fillRect(i * 64, 0, 3, s); c.fillRect(0, i * 64, s, 3); }
  });

  // ======== materials: one per look, matte ========
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, ...o });
  const M = {
    steel: std({ roughness: 0.6, metalness: 0.05 }), glass: std({ roughness: 0.5, metalness: 0.1 }), wall: std({}),
    concrete: std({ map: deckTex }), worn: std({ map: wornTex }), tile: std({ map: tileTex }),
    rail: std({ roughness: 0.55, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }), plant: std({ roughness: 1 }),
  };
  const SCALE = { concrete: 30, worn: 9, tile: 2.4 };
  const buckets = {};
  const col = new THREE.Color();
  const rgbOf = (hex, f = 1) => { col.set(hex); return [col.r * f, col.g * f, col.b * f]; };
  const WHITE = rgbOf("#e4e5e2"), SLAB = rgbOf("#dcddd9"), GRAY = rgbOf("#8d9293"), DARK = rgbOf("#3d4447");
  // one triangle, with a flat normal; textured looks take their coordinates from the plan
  const tri = (m, a, b, c, k) => {
    const o = buckets[m] ||= { p: [], n: [], c: [], u: [] };
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1;
    if (l < 1e-9) return;
    nx /= l; ny /= l; nz /= l;
    const s = SCALE[m] || 1;
    for (const q of [a, b, c]) { o.p.push(q[0], q[1], q[2]); o.n.push(nx, ny, nz); o.c.push(k[0], k[1], k[2]); o.u.push(q[0] / s, Math.abs(ny) > 0.5 ? q[2] / s : q[1] / s); }
  };
  const quad = (m, a, b, c, d, k) => { tri(m, a, b, c, k); tri(m, a, c, d, k); };
  const P3 = (p, y) => [p[0], y, p[1]];
  // the unit direction and outward normal of the wall from a to b (outside is on the left of a clockwise ring)
  const dirOf = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { l, d, n: [d[1], -d[0]] }; };
  const along = (a, d, t, n = [0, 0], o = 0) => [a[0] + d[0] * t + n[0] * o, a[1] + d[1] * t + n[1] * o];
  // a vertical wall face seen from its outside
  const face = (m, a, b, y0, y1, k) => quad(m, P3(b, y0), P3(a, y0), P3(a, y1), P3(b, y1), k);
  // a ring moved outward by d, its corners mitered (inward when d is negative)
  const grow = (r, d) => r.map((p, i) => {
    const a = dirOf(r[(i + r.length - 1) % r.length], p).n, b = dirOf(p, r[(i + 1) % r.length]).n, q = Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] + (a[0] + b[0]) * d / q, p[1] + (a[1] + b[1]) * d / q];
  });
  // a flat cap over a ring, facing up or down
  const cap = (m, r, y, k, up = true) => {
    const v = r.map((p) => new THREE.Vector2(p[0], p[1]));
    for (const [i, j, l] of THREE.ShapeUtils.triangulateShape(v, [])) {
      const A = r[i], B = r[j], C = r[l], cr = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
      const flip = (cr < 0) !== up;                                // a positive cross product here faces down
      if (flip) tri(m, P3(A, y), P3(C, y), P3(B, y), k); else tri(m, P3(A, y), P3(B, y), P3(C, y), k);
    }
  };
  const prism = (m, r, y0, y1, k, { top = true, bottom = true, topMat = m, topColor = k } = {}) => {
    r.forEach((p, i) => face(m, p, r[(i + 1) % r.length], y0, y1, k));
    if (top) cap(topMat, r, y1, topColor); if (bottom) cap(m, r, y0, k, false);
  };
  // a bar on a wall: from t0 to t1 along it, between two offsets from its line
  const bar = (m, a, b, t0, t1, y0, y1, o0, o1, k, ends = true) => {
    const { d, n } = dirOf(a, b), p = along(a, d, t0, n, o1), q = along(a, d, t1, n, o1), p0 = along(a, d, t0, n, o0), q0 = along(a, d, t1, n, o0);
    face(m, p, q, y0, y1, k); face(m, p0, p, y0, y1, k); face(m, q, q0, y0, y1, k);
    if (ends) { quad(m, P3(p, y1), P3(p0, y1), P3(q0, y1), P3(q, y1), k); quad(m, P3(p, y0), P3(q, y0), P3(q0, y0), P3(p0, y0), k); }
  };
  // a straight square member between two points in space
  const beam = (m, a, b, w, h, k, up = [0, 1, 0]) => {
    const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(); D.normalize();
    const S = new THREE.Vector3().crossVectors(D, new THREE.Vector3(...up)).normalize(), U = new THREE.Vector3().crossVectors(S, D);
    const v = (t, s, u) => { const q = A.clone().addScaledVector(D, t * L).addScaledVector(S, s * w / 2).addScaledVector(U, u * h / 2); return [q.x, q.y, q.z]; };
    for (const [s0, u0, s1, u1] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) quad(m, v(0, s0, u0), v(0, s1, u1), v(1, s1, u1), v(1, s0, u0), k);
    quad(m, v(0, -1, -1), v(0, 1, -1), v(0, 1, 1), v(0, -1, 1), k); quad(m, v(1, -1, 1), v(1, 1, 1), v(1, 1, -1), v(1, -1, -1), k);
  };
  const box = (m, x, z, w, d, y0, y1, k, turn = 0) => {
    const c = Math.cos(turn), s = Math.sin(turn);
    prism(m, [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => [x + a * c - b * s, z + a * s + b * c]), y0, y1, k, { bottom: false });
  };
  const column = (m, x, z, r, y0, y1, k, sides = 12) => prism(m, Array.from({ length: sides }, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / sides), z + r * Math.sin(i * 2 * Math.PI / sides)]), y0, y1, k);

  // ======== window walls ========
  // The glass's color varies from pane to pane: blinds drawn (pale), sky (blue-green), dark rooms
  const PANES = ["#a9c3c9", "#9db9c1", "#b6cdd0", "#8eacb6", "#7f9daa", "#aac6c9", "#6f8b97", "#98b5bd", "#bccfce", "#b0c8cc", "#a2bfc6", "#5f7884"].map((h) => rgbOf(h));
  const paneColor = () => { const c = PANES[Math.floor(rnd() * PANES.length)], f = 0.94 + rnd() * 0.12; return c.map((v) => v * f); };
  const glazed = (a, b, y0, y1, { pitch = 1.35, sill = 0.72, colors = paneColor, trim = WHITE } = {}) => {
    const { l, d, n } = dirOf(a, b), k = Math.max(1, Math.round(l / pitch)), w = l / k;
    let room = colors();
    for (let i = 0; i < k; i++) {
      if (rnd() < 0.55) room = colors();                           // neighbors often share a room, and its blinds
      face("glass", along(a, d, i * w), along(a, d, (i + 1) * w), y0, y1, room);
      if (i) bar("steel", a, b, i * w - 0.04, i * w + 0.04, y0, y1, 0, 0.09, trim, false);
    }
    if (sill) { const p = along(a, d, 0, n, 0.06), q = along(a, d, l, n, 0.06); face("steel", p, q, y0 + sill, y0 + sill + 0.09, trim); }
  };
  // the walls inside a balcony: darker, plain
  const inner = (a, b, y0, y1, glass) => { if (glass) glazed(a, b, y0, y1, { pitch: 1.6, sill: 0, colors: () => rgbOf("#56666d", 0.85 + rnd() * 0.3), trim: GRAY }); else face("wall", a, b, y0, y1, rgbOf("#7b8284")); };
  // a glass railing with its white top rail, along a line of points
  const RAIL = rgbOf("#cfe0e2");
  const railing = (pts, y, h = 1.07) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1], { l, d } = dirOf(a, b), k = Math.max(1, Math.round(l / 2.2));
      quad("rail", P3(b, y + 0.08), P3(a, y + 0.08), P3(a, y + h), P3(b, y + h), RAIL);
      beam("steel", P3(a, y + h), P3(b, y + h), 0.07, 0.06, WHITE);
      for (let j = 0; j <= k; j++) { const p = along(a, d, l * j / k); if (j || !i) beam("steel", P3(p, y), P3(p, y + h), 0.05, 0.05, WHITE, [1, 0, 0]); }
    }
  };

  /*
   * The floors. Each residential floor k has a wall ring made of tagged corners: [point, tag of the wall that starts there].
   * Tags: "" a window wall, "g" a balcony's glass wall, "w" a balcony's plain wall. The slab under it covers the walls and balconies.
   */
  const onLine = (a, b, z) => [a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]), z];
  const pairs = (k) => [2, 3, 5, 6, 8, 9, 11, 12].includes(k);       // floors with corner balconies at the south-west and north-east
  const wallsOf = (k) => {
    const r = [], add = (p, t = "") => r.push([p, t]);
    const seNotch = [14, 16, 17, 18].includes(k), nwNotch = [13, 14, 15].includes(k);
    if (k === 20) { [N1, N2, C1, C2, C3, C4, C5].forEach((p) => add(p)); return r; }
    // the north face, from the west
    if (k < 16) {
      if (nwNotch) { add([-9.6, 6.6], "g"); add([-3.9, 6.6], "g"); add([-3.9, 2.4]); } else {
        add(NWa);
        if (k < 13) { add([-4.6, 2.4], "w"); add([-4.6, 4.2], "g"); add([-1.0, 4.2], "w"); add([-1.0, 2.4]); }
      }
      if (k % 3 === 1 && k < 11) { add([6.6, 2.4], "w"); add([6.6, 4.2], "g"); add([10.2, 4.2], "w"); add([10.2, 2.4]); }
      if (k === 14 || k === 15) { add([3.4, 2.4], "w"); add([3.4, 4.0], "g"); add([6.4, 4.0], "w"); }
    } else add(N1);
    // the north-east corner and the east bay
    if (k >= 13) { add(N2); add(C1, k === 19 ? "" : "g"); } else if (pairs(k)) { add([15.7, 2.4], "g"); add([15.7, 5.2], "g"); } else add(NE);
    add(EN); add(ES);
    if (k === 19) { add(C2); } else {
      if (pairs(k)) { add([29.95, 21.45], "w"); add([28.5, 22.45], "w"); }   // the slot beside the bay, set in
      if (pairs(k)) { add([29.7, 24.15], "w"); add([31.1, 23.1]); }
      if (seNotch) { add(SEa); add([33.92, 28.4], "g"); add([28.3, 28.4], "g"); add([28.3, 32.35]); } else { add(SEa); add(SEb); }
      if (k < 14) { add([29.2, 32.35], "w"); add([29.2, 30.6], "g"); add([25.6, 30.6], "w"); add([25.6, 32.35]); }
      if (k === 15 || k === 16) { add([22.3, 32.35], "w"); add([22.3, 30.7], "g"); add([18.9, 30.7], "w"); add([18.9, 32.35]); }
      if (k % 3 === 1 && k < 11) { add([17.1, 32.32], "w"); add([17.1, 30.6], "g"); add([13.1, 30.6], "w"); add([13.1, 32.32]); }
    }
    // the south-west corner and the west bay
    if (k >= 13) { add(C3); add(C4, "g"); } else if (pairs(k)) { add([8.3, 32.3], "g"); add([8.3, 29.4], "g"); } else add(SW);
    add(WS); add(WN, k >= 16 ? "g" : "");
    if (k >= 16) { add(C5); } else {
      if (pairs(k)) { add([-6.05, 13.45], "w"); add([-4.6, 12.45], "w"); add([-5.75, 10.8], "w"); add([-7.2, 11.8]); }
      add(NWb);
    }
    return r;
  };
  // the slab at level k, out to the balconies' edges
  const slabOf = (k) => {
    const nwTip = k === 14 || k === 15 ? [[-7.95, 10.8], [-9.6, 10.8]] : [NWb];
    const n = k <= 16 ? [NWa] : [], ne = k <= 13 ? [NE, EN] : [N1, N2, WEDGE_NE, EN].slice(k <= 16 ? 1 : 0);
    const se = k <= 19 ? [ES, SEa, SEb] : [ES, C2], sw = k <= 13 ? [SW, WS] : k <= 19 ? [[18.3, 32.35], WEDGE_S, WS] : [C3, C4, WS];
    const nw = k <= 16 ? [WN, ...nwTip] : k <= 19 ? [WN, WEDGE_N, C5] : [WN, C5];
    return [...n, ...(k === 20 ? [N1, N2, C1, EN] : ne), ...se, ...sw, ...nw];
  };
  for (let k = 0; k <= 20; k++) {
    // the slab, its white edge standing 18 cm proud of the glass
    prism("steel", grow(slabOf(k), 0.18), lv(k) - 0.38, lv(k) + 0.14, SLAB, { topColor: rgbOf("#b4b6b2") });
    const r = wallsOf(k), y0 = lv(k) + 0.14, y1 = k === 20 ? 87.75 : lv(k + 1) - 0.38;
    r.forEach(([p, tag], i) => {
      const q = r[(i + 1) % r.length][0];
      if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05) return;
      if (tag) inner(p, q, y0, y1, tag === "g");
      else if (k === 20 && (p === C1 || p === C4)) {               // the penthouse's long sides: brown slats, with windows
        const { l, d } = dirOf(p, q), a = along(p, d, l * 0.24), b = along(p, d, l * 0.76), brown = rgbOf("#5d4b40");
        face("wall", p, a, y0, y1, brown); glazed(a, b, y0, y1, { sill: 1.2 }); face("wall", b, q, y0, y1, brown);
        for (let t = 0.3; t < l; t += 0.42) if (t + 0.2 < l * 0.24 || (t > l * 0.76 + 0.1 && t + 0.2 < l)) bar("wall", p, q, t, t + 0.14, y0, y1, 0, 0.08, rgbOf("#75614f"), false);
      } else glazed(p, q, y0, y1, k === 20 ? { pitch: 1.5, sill: 3.2 } : {});
    });
  }
  // columns standing in the open corners and beside the bays
  for (let k = 0; k <= 18; k++) {
    const y0 = lv(k) + 0.14, y1 = lv(k + 1) - 0.38, post = (x, z, w = 0.5) => box("steel", x, z, w, w, y0, y1, WHITE);
    if (k < 13) { post(27.9, 31.7); post(-3.4, 3.05); if (pairs(k)) { post(7.3, 30.9, 0.35); post(17.2, 4.0, 0.35); } }
    if ([13, 14, 15].includes(k)) { post(-8.9, 5.9); post(-8.9, 3.1); }
    if ([14, 16, 17, 18].includes(k)) { post(33.2, 29.2); post(33.2, 31.6, 0.35); }
    if (k >= 16) post(-8.0, 10.2, 0.45);
  }
  // railings: in the balconies the walls leave open, then round the terraces
  for (let k = 0; k <= 18; k++) {
    const y = lv(k) + 0.14, o = 0.08;
    if (k < 13) { railing([[-4.6, 2.4 - o], [-1.0, 2.4 - o]], y); railing([[29.2, 32.35 + o], [25.6, 32.35 + o]], y); }
    if (k % 3 === 1 && k < 11) { railing([[6.6, 2.4 - o], [10.2, 2.4 - o]], y); railing([[17.1, 32.32 + o], [13.1, 32.32 + o]], y); }
    if (k === 14 || k === 15) railing([[3.4, 2.4 - o], [6.4, 2.4 - o]], y);
    if (k === 15 || k === 16) railing([[22.3, 32.35 + o], [18.9, 32.35 + o]], y);
    if (pairs(k)) { railing([[8.3, 32.3 + o], SW, WS], y); railing([[15.7, 2.4 - o], NE, EN], y); railing([[-6.05, 13.45], [-7.2, 11.8]], y); railing([[29.95, 21.45], [31.1, 23.1]], y); }
    if ([13, 14, 15].includes(k)) railing(k === 13 ? [NWb, NWa, [-3.9, 2.4]] : [[-7.95, 10.8], [-9.6, 10.8], NWa, [-3.9, 2.4]], y);
    if ([14, 16, 17, 18].includes(k)) railing([SEa, SEb, [28.3, 32.35]], y);
    if (k >= 14) { railing([WEDGE_S, WS], y); railing([WEDGE_NE, EN], y); }
    if (k >= 17) railing([WN, WEDGE_N, [1.6, 9.6]], y);
  }
  railing([C3, SW, WS], lv(13) + 0.14); railing([N2, NE, EN], lv(13) + 0.14);
  railing([WN, NWb, NWa, N1], lv(16) + 0.14); railing([ES, SEa, SEb, C3], lv(19) + 0.14);
  railing([WEDGE_S, WS], lv(19) + 0.14); railing([WEDGE_NE, EN], lv(19) + 0.14); railing([WN, WEDGE_N, [1.6, 9.6]], lv(19) + 0.14);

  // ======== the braced bays: posts, two beams a floor, three-story chevrons, the open frame ========
  const bay = (a, b, back0, back1) => {                              // a to b with the outside on the left; back0, back1 on the penthouse
    const { l, d, n } = dirOf(a, b), at = (t, y, o) => P3(along(a, d, t, n, o), y), base = 10.0;
    for (const t of [0.25, l / 2, l - 0.25]) bar("steel", a, b, t - 0.25, t + 0.25, base, FRAME_TOP, -0.25, 0.42, WHITE);
    for (const t of [0.25, l / 2, l - 0.25]) { const p = along(a, d, t + 0.25, n, -0.25), q = along(a, d, t - 0.25, n, -0.25); face("steel", p, q, lv(20) + 0.1, FRAME_TOP, WHITE); }
    for (let k = 1; k <= 20; k++) bar("steel", a, b, 0.5, l - 0.5, lv(k) - 0.72, lv(k) - 0.5, 0, 0.24, WHITE);   // the lower of each floor's two beams
    beam("steel", at(0, FRAME_TOP - 0.2, 0.1), at(l, FRAME_TOP - 0.2, 0.1), 0.44, 0.44, WHITE);
    // the chevrons: the point at the middle post, the feet three floors down at the outer posts
    for (let foot = 19; foot >= -2; foot -= 3) {
      const yF = lv(foot) + 0.15, yA = foot === 19 ? FRAME_TOP - 0.45 : lv(foot + 3) - 0.15;
      for (const [t0, t1] of [[0.5, l / 2 - 0.2], [l - 0.5, l / 2 + 0.2]]) beam("steel", at(t0, yF, 0.2), at(t1, yA, 0.2), 0.32, 0.42, WHITE);
    }
    for (const [p, q] of [[a, back0], [b, back1]]) {               // the frame's returns to the penthouse, at its top and foot
      beam("steel", P3(p, FRAME_TOP - 0.22), P3(q, FRAME_TOP - 0.22), 0.4, 0.4, WHITE); beam("steel", P3(p, lv(20) + 0.42), P3(q, lv(20) + 0.42), 0.3, 0.36, WHITE);
    }
  };
  bay(WS, WN, WEDGE_S, C5); bay(EN, ES, WEDGE_NE, C2);

  // ======== the penthouse's roof: a stepped white edge, a sloped border, a seam, the flat middle ========
  const crown = [N1, N2, C1, C2, C3, C4, C5], y1 = 87.75, lip = grow(crown, 0.32), seam = grow(crown, -1.95), flat = grow(crown, -2.15), ROOF = rgbOf("#f3f3f0");
  prism("steel", grow(crown, 0.2), y1, y1 + 0.42, WHITE, { top: false }); prism("steel", lip, y1 + 0.42, 88.75, WHITE, { top: false });
  lip.forEach((p, i) => { const j = (i + 1) % lip.length; quad("wall", P3(lip[j], 88.75), P3(p, 88.75), P3(seam[i], 89.0), P3(seam[j], 89.0), ROOF); quad("wall", P3(seam[j], 89.0), P3(seam[i], 89.0), P3(flat[i], 89.0), P3(flat[j], 89.0), rgbOf("#8f8c86")); face("wall", flat[i], flat[j], 89.0, TOP, ROOF); });
  cap("wall", flat, TOP, ROOF);
  box("wall", 8.6, 16.5, 0.95, 0.95, TOP, TOP + 0.45, rgbOf("#a8443f"), 0.6);            // the red hatch
  for (const [x, z] of [[10.6, 14.6], [15.3, 16.1], [14.3, 19.4], [16, 18.7], [15.2, 25.8], [19.1, 26.5]]) { box("wall", x, z, 0.8, 0.8, TOP, TOP + 0.7, GRAY, 0.6); column("wall", x, z, 0.28, TOP + 0.7, TOP + 0.95, DARK, 8); }
  for (const [x, z] of [[8.6, 8.7], [12.9, 17.6], [17.1, 26.4]]) column("wall", x, z, 0.18, TOP, TOP + 0.8, DARK, 8);
  column("wall", 14.5, 27.4, 0.42, TOP, TOP + 1.0, GRAY); column("wall", 14.5, 27.4, 0.62, TOP + 1.0, TOP + 1.25, DARK);   // the big vent in the photos

  // ======== terraces and lower roofs (finishes 6 cm above the slabs) ========
  const patch = (m, r, y, k, t = 0.06) => prism(m, r, y, y + t, k, { bottom: false });
  const yOf = (k) => lv(k) + 0.14, TAN = rgbOf("#d9cfbb"), PALE = rgbOf("#dcd8cc");
  for (const r of [[WS, WN, C5, C4], [EN, ES, C2, C1]]) patch("worn", grow(r, -0.35), yOf(20), ROOF, 0.12);   // the braced bays' roofs
  box("wall", 2.2, 12.6, 1.5, 1.5, yOf(20) + 0.12, yOf(20) + 0.9, GRAY, 0.96); box("wall", 5.4, 19.8, 1.9, 3.3, yOf(20) + 0.12, yOf(20) + 0.4, rgbOf("#b9b4a6"), -0.45);
  for (const [x, z] of [[0.2, 17.2], [20.4, 10.9], [25.4, 17.9]]) column("wall", x, z, 0.16, yOf(20) + 0.12, yOf(20) + 0.9, DARK, 8);
  patch("tile", grow([C3, SW, WS, WEDGE_S], -0.3), yOf(13), TAN); patch("concrete", grow([N2, NE, EN, WEDGE_NE], -0.3), yOf(13), rgbOf("#a3a894"));
  patch("tile", grow([ES, SEa, SEb, C3, C2], -0.3), yOf(19), PALE);
  patch("tile", grow([WEDGE_N, C5, WN], -0.3), yOf(19), PALE); patch("tile", grow([WEDGE_S, WS, C4], -0.3), yOf(19), TAN); patch("tile", grow([WEDGE_NE, C1, EN], -0.3), yOf(19), PALE);
  // the north-west terrace at level 16: a lawn, a stepped wood deck, six planters
  patch("plant", grow([NWa, N1, C5, NWb], -0.35), yOf(16), rgbOf("#3f7a2c"));
  const WOOD = rgbOf("#b3a28d"), y16 = yOf(16) + 0.06;
  for (const [x, w, z, d] of [[-2.6, 6.4, 6.3, 5.0], [-2.4, 8.6, 5.6, 1.5], [-2.8, 7.6, 7.7, 1.4]]) patch("wall", [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]], y16, WOOD, 0.07 + d * 0.012);
  const planter = (x, z, w, d, y, t = 0) => { box("wall", x, z, w, d, y, y + 0.5, rgbOf("#a7a59e"), t); box("plant", x, z, w * 0.82, d * 0.82, y + 0.5, y + 0.95, rgbOf("#4c7538", 0.85 + rnd() * 0.3), t); };
  for (const [x, z] of [[-6.8, 4.2], [-7.9, 6.7], [3.6, 4.0], [2.4, 5.9]]) planter(x, z, 1.1, 1.1, y16);
  const SOFA = rgbOf("#4b5157");
  for (const [x, z, w, d] of [[-3.6, 4.7, 2.0, 0.9], [-1.4, 4.7, 1.8, 0.9], [-4.1, 6.3, 0.9, 1.8], [-1.1, 6.3, 0.9, 1.8]]) box("wall", x, z, w, d, y16 + 0.13, y16 + 0.75, SOFA);
  box("wall", -2.6, 6.4, 1.1, 1.1, y16 + 0.13, y16 + 0.5, GRAY);
  // the south-east terrace at level 19: planters, a round table, benches, the three trellises at its corner
  const y19 = yOf(19) + 0.06;
  for (const [x, z, w, d, t] of [[25.1, 25.6, 1.3, 1.1, 0.4], [26.7, 27.0, 0.9, 1.9, -0.6], [27.6, 28.2, 1.9, 1.3, 0], [29.8, 27.7, 1.8, 1.3, 0], [31.3, 24.7, 0.6, 3.6, -0.61], [29.5, 31.7, 6.5, 0.6, 0], [33.2, 28.4, 0.8, 1.6, 0]]) planter(x, z, w, d, y19, t);
  column("wall", 29.2, 24.4, 0.8, y19, y19 + 0.75, rgbOf("#8fa1a6")); box("wall", 24.0, 28.8, 1.3, 2.3, y19, y19 + 0.6, rgbOf("#b7b5ad"), 0.5);
  for (const z of [31.4, 30.2, 29.0]) for (const [a, b] of [[-0.3, -0.3], [0.3, -0.3], [0.3, 0.3], [-0.3, 0.3]]) beam("wall", [32.4 + a, y19, z + b], [32.4 + a * 0.6, y19 + 2.4, z + b * 0.6], 0.05, 0.05, DARK, [1, 0, 0]);

  // ======== the base: three glazed floors over the open colonnade on Erie ========
  const plan = [NWa, NE, SEa, SEb, SW, NWb], LV = [10.0, 13.7, 16.65, lv(0) - 0.38], BASE = ["#7d9391", "#879b98", "#74898a", "#8a8d89"].map((h) => rgbOf(h));
  for (let i = 0; i < 3; i++) {
    const y0 = LV[i] + 0.28, y2 = LV[i + 1];
    prism("steel", grow(plan, 0.14), LV[i], y0, SLAB, { bottom: i === 0, top: false });
    glazed(NE, SEa, y0, y2, { pitch: 2.7, sill: 0, colors: () => BASE[Math.floor(rnd() * 4)] }); glazed(SEa, SEb, y0, y2, { pitch: 2.5, sill: 0, colors: () => BASE[0] });
    glazed(SEb, SW, y0, y2, { pitch: 1.8, sill: 0, colors: () => BASE[Math.floor(rnd() * 4)] });
    face("concrete", SW, NWb, y0, y2, rgbOf("#b9b8b1")); face("concrete", NWb, NWa, y0, y2, rgbOf("#b9b8b1"));
  }
  // the ground floor, set back from Erie behind the columns, and the walk
  const E = (z) => onLine(NE, SEa, z), W = (z) => onLine(NWb, SW, z), back = 27.0;
  const gf = [[-9.6, 2.4], NE, E(back), W(back), NWb];
  face("concrete", gf[1], gf[2], 0, 10, rgbOf("#aeada6")); face("concrete", gf[3], gf[4], 0, 10, rgbOf("#aeada6")); face("concrete", gf[4], gf[0], 0, 10, rgbOf("#aeada6"));
  const a0 = gf[2], b0 = gf[3], g0 = dirOf(a0, b0), at0 = (t) => along(a0, g0.d, t);
  glazed(at0(0), at0(17), 0.15, 5.2, { pitch: 2.1, sill: 2.7, colors: () => rgbOf("#46565b", 0.8 + rnd() * 0.5), trim: rgbOf("#9ea3a3") });
  face("wall", at0(17), at0(g0.l), 0.15, 5.2, rgbOf("#6f716e")); face("concrete", a0, b0, 5.2, 10, rgbOf("#a9a8a1")); bar("steel", a0, b0, 3, 14, 4.0, 4.3, 0, 2.2, WHITE);   // the lobby's canopy
  for (let i = 0; i < 6; i++) column("concrete", 8.4 + i * 4.95, 31.5, 0.42, 0.12, 10.0, rgbOf("#c9c8c1"), 16);
  patch("tile", [W(27.05), E(27.05), [34, 27.2], [34, 36.6], [7.2, 36.6], [7.2, 32.3]], 0.0, rgbOf("#c4c1b8"), 0.12);

  // ======== the garage on Huron: precast bays, dark reveals, louvers ========
  const GR = [[-30.7, -33.1], [-8.4, -33.4], [16.5, 2.3], [-9.75, 2.3], [-9.75, 8.0], [-30.65, -23.1]], PRE = rgbOf("#b4b5b1"), REVEAL = rgbOf("#6f7475"), PAINT = rgbOf("#dededa");
  GR.forEach((p, i) => { if (i !== 2 && i !== 3) face("wall", p, GR[(i + 1) % GR.length], 0, 20.5, i === 0 ? PRE : PAINT); });
  // its roof deck, the parapet round the garage part, and the residents' deck between the garage's parapet and the tower
  const line = -4.2, gE = onLine(GR[1], GR[2], line), gW = onLine(GR[4], GR[5], line);
  const lot = [GR[0], GR[1], gE, gW, GR[5]], lotIn = grow(lot, -0.3);
  cap("concrete", lotIn, GARAGE, rgbOf("#b4b5a9"));
  lot.forEach((p, i) => { const j = (i + 1) % lot.length; quad("steel", P3(lot[j], 20.5), P3(p, 20.5), P3(lotIn[i], 20.5), P3(lotIn[j], 20.5), SLAB); face("wall", lotIn[j], lotIn[i], GARAGE, 20.5, PRE); });
  face("concrete", gE, gW, GARAGE, 20.5, PRE);
  const deck = [gE, GR[2], GR[3], GR[4], gW]; cap("tile", deck, GARAGE, rgbOf("#8f9189"));
  for (const [a, b] of [[gE, GR[2]], [GR[4], gW]]) { const { d, l } = dirOf(a, b); const c = [along(a, d, 0, dirOf(a, b).n, -0.25), along(a, d, l, dirOf(a, b).n, -0.25)]; face("concrete", c[1], c[0], GARAGE, 20.5, PRE); quad("steel", P3(b, 20.5), P3(a, 20.5), P3(c[0], 20.5), P3(c[1], 20.5), SLAB); }
  for (const x of [-0.4, 1.9]) box("wall", x, -1.7, 1.2, 3.6, GARAGE + 2.3, GARAGE + 2.45, rgbOf("#ecebe6")), [-1, 1].forEach((s) => box("wall", x, -1.7 + s * 1.6, 0.12, 0.12, GARAGE, GARAGE + 2.3, GRAY));
  box("wall", -6.6, 0, 3.0, 1.2, GARAGE, GARAGE + 0.75, SOFA); box("wall", 6.7, -0.6, 1.0, 1.7, GARAGE, GARAGE + 0.75, WOOD); box("wall", 10.6, -1.8, 1.9, 1.7, GARAGE, GARAGE + 0.7, SOFA, 0.4); box("plant", -2.3, -1.0, 2.3, 2.6, GARAGE, GARAGE + 0.35, rgbOf("#5d6a3a"));
  // Huron's front: six bays; louvers in the end bays, windows in the top story of the middle ones
  {
    const a = GR[0], b = GR[1], { l } = dirOf(a, b), w = l / 6, H = 3.27;
    for (let i = 0; i <= 6; i++) for (const s of i % 6 ? [-0.38, 0.12] : i ? [-0.45] : [0.15]) bar("wall", a, b, i * w + s, i * w + s + 0.27, 0.12, 20.45, 0, 0.14, PRE);
    for (let f = 0; f < 6; f++) for (let i = 0; i < 6; i++) {
      const t0 = i * w + 0.55, t1 = (i + 1) * w - 0.55, y = 20.2 - f * H;
      if (y > 2) bar("wall", a, b, t0, t1, y - (f ? 0.5 : 0.95), y, 0, 0.05, REVEAL);
      const end = i === 0 || i === 5, yb = y - 2.75;
      if (end && f < 5) { face("wall", along(a, dirOf(a, b).d, t0 + 0.1, dirOf(a, b).n, 0.05), along(a, dirOf(a, b).d, t1 - 0.1, dirOf(a, b).n, 0.05), yb, yb + 1.75, DARK); for (let q = 0; q < 8; q++) bar("steel", a, b, t0 + 0.1, t1 - 0.1, yb + q * 0.22, yb + q * 0.22 + 0.11, 0.05, 0.13, GRAY); }
      if (!end && f === 0) { const d = dirOf(a, b); glazed(along(a, d.d, t0 + 0.3, d.n, 0.06), along(a, d.d, t1 - 0.3, d.n, 0.06), yb + 0.1, yb + 1.6, { pitch: 0.62, sill: 0.7, colors: () => rgbOf("#6d7b7e", 0.9 + rnd() * 0.2), trim: rgbOf("#8b8f8d") }); }
      if (f === 5 && (i === 2 || i === 3)) bar("wall", a, b, t0 - 0.1, t1 + 0.1, 0.12, 3.6, 0, 0.06, DARK);   // the vehicle doors (assumed)
    }
    patch("tile", [[-30.7, -36.6], [-8.4, -36.9], b, a], 0, rgbOf("#c4c1b8"), 0.12);
    // the west wall's panel joints
    for (let i = 1; i < 7; i++) bar("wall", GR[4], GR[5], i * 5.4, i * 5.4 + 0.08, 0.12, 20.4, 0, 0.05, rgbOf("#b9b9b3"), false);
  }

  // ======== one mesh per look ========
  for (const [m, o] of Object.entries(buckets)) {
    const q = new THREE.BufferGeometry();
    q.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
    q.setAttribute("color", new THREE.Float32BufferAttribute(o.c, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(o.u, 2));
    const mesh = new THREE.Mesh(q, M[m]); mesh.name = "erie-on-the-park " + m; mesh.castShadow = mesh.receiveShadow = m !== "rail"; g.add(mesh);
  }
  return g;
}
