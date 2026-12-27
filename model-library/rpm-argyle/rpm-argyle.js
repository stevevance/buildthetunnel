// CTA's rebuilt Argyle Red Line station, Argyle St at the line, Chicago (opened July 20, 2025), as it stands today: the main
// stationhouse north of the street, the auxiliary exit south of it, the platform and canopy, the line's own section, and the
// shared street between the two houses. The planned under-L trail isn't drawn.
//
// Built on ../rpm-kit/rpm-kit.js, in its frame: x north along the line, z east of the axis, y = 0 the street, metres.
// MEASURED (OpenStreetMap, 2025 county aerial): both stationhouses' outlines, stairs, escalator, elevator, platform and canopy
//   ends, piers (CTA's boards), the street's curbs. SCALED off CTA's renderings and May 2025 photo: the entrance, both lattices,
//   the red boxes. ASSUMED: house heights (4.5), interiors, the landing's height (2.7), furniture, the meanders' exact lines.
// Sources and notes: rpm-argyle.md. The detail list: refs/DETAILS-2026-12-26.md. About 49,000 triangles, 39 materials.
//
// buildRpmArgyle({ THREE, origin, ground = false (passed to the kit's section()), people = true })

import { rpmKit, sectionFrame, crossDims, RPM_STATIONS } from "../rpm-kit/rpm-kit.js";

export const RPM_ARGYLE_CENTRE = [-87.65857, 41.9734];
export const RPM_ARGYLE_BBOX = [-87.65880, 41.97236, -87.65834, 41.97436];

// outlines in kit metres [x, z], from OSM ways 1334571188 and 1334571189, squared up
const MAIN = [[-2.1, -11], [2.8, -11], [2.8, -9.3], [7, -9.3], [18, -6.9], [27.2, -5], [34.2, -2], [40.5, -2], [40.5, 7.15], [-2.1, 7.15]];
const EXIT = [[-24.5, -7], [-28, -7], [-28, -5.7], [-33.6, -5.65], [-47.6, -2.15], [-53.6, -2.15], [-53.6, 2.15], [-47.6, 2.15], [-33.6, 6.5], [-24.5, 6.55]];
const VEST = [-4.2, 5.2];                                         // the vestibule's front, and its half width
const ROAD = [-20.4, -9.2], EDGE = 15;                            // the roadway's edges; how far the paving runs each side of the axis
const H = 4.5, LAND = 2.7;

const toWorld = (origin, pts) => { const f = sectionFrame("argyle", origin), s = Math.sin(f.rotationY), c = Math.cos(f.rotationY);
  return pts.map(([x, z]) => [f.position[0] + x * c + z * s, f.position[2] - x * s + z * c]); };
export function rpmArgyleSite(origin = RPM_ARGYLE_CENTRE) {
  const [a, b] = sectionFrame("argyle", origin).range;
  return toWorld(origin, [[a, -11.3], [-24.5, -11.3], [-24.5, -EDGE], [-4.2, -EDGE], [-4.2, -11.3], [b, -11.3], [b, 11.3], [-4.2, 11.3], [-4.2, EDGE], [-24.5, EDGE], [-24.5, 11.3], [a, 11.3]]);
}
export function rpmArgyleBuildingFootprints(origin = RPM_ARGYLE_CENTRE) { return [toWorld(origin, MAIN), toWorld(origin, EXIT)]; }

export function buildRpmArgyle({ THREE, origin = RPM_ARGYLE_CENTRE, ground = false, people = true } = {}) {
  const K = rpmKit({ THREE }), { D, M, place } = K, f = sectionFrame("argyle", origin), st = RPM_STATIONS.argyle, c = crossDims("argyle"), S = new THREE.Group();
  const add = (g, x = 0, y = 0, z = 0, r = 0) => { S.add(place(g, x, y, z, r)); return g; };
  const N = -Math.PI / 2, U = Math.PI / 2;                        // facing south (the main front), facing north (the exit's front)

  // ---- this station's own looks ----
  const hash = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  const canvasMat = (name, size, metres, draw, o = {}) => { const cv = document.createElement("canvas"); cv.width = cv.height = size; draw(cv.getContext("2d"), size);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / metres[0], 1 / metres[1]);
    return new THREE.MeshStandardMaterial({ name: "argyle-" + name, map: t, roughness: 0.85, side: THREE.DoubleSide, ...o }); };
  const flat = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name: "argyle-" + name, color, roughness: 0.6, side: THREE.DoubleSide, ...o });
  const herring = (name, tones, joint) => canvasMat(name, 512, [1.6, 1.6], (x, s) => {        // 0.1 x 0.2 pavers in a herringbone
    const u = s / 16; x.fillStyle = joint; x.fillRect(0, 0, s, s);
    for (let i = -2; i < 18; i++) for (let j = -2; j < 18; j++) { const m = (((i - j) % 4) + 4) % 4; if (m !== 0 && m !== 3) continue;
      const w = m === 0 ? 2 : 1, h = m === 0 ? 1 : 2, I = (i + 16) % 16, J = (j + 16) % 16; x.fillStyle = tones[Math.floor(hash(I * 17 + J * 5.3) * tones.length)]; x.fillRect(i * u + 1, j * u + 1, w * u - 2, h * u - 2); } });
  const L = {
    road: herring("pavers-road", ["#a89f8f", "#b3aa99", "#9d9587", "#aca08c"], "#7d766a"), walk: herring("pavers-walk", ["#b39a78", "#a98f70", "#bda483", "#a18a6d"], "#7f705b"),
    inlay: canvasMat("pavers-white", 128, [0.4, 0.4], (x, s) => { x.fillStyle = "#a9a69f"; x.fillRect(0, 0, s, s); ["#dcdad4", "#d3d1cb", "#e2e0da", "#d8d5ce"].forEach((k, i) => { x.fillStyle = k; x.fillRect((i % 2) * 64 + 1, (i >> 1) * 64 + 1, 62, 62); }); }),
    band: flat("band", "#d6d3cb", { roughness: 0.85 }),
    char: canvasMat("panel-charcoal", 512, [3.04, 2.16], (x, s) => { x.fillStyle = "#2c3036"; x.fillRect(0, 0, s, s); for (let r = 0; r < 8; r++) for (let q = 0; q < 4; q++) { const v = Math.round(hash(r * 9 + q) * 5); x.fillStyle = "rgb(" + (80 + v) + "," + (86 + v) + "," + (95 + v) + ")"; x.fillRect(q * 128 + 1, r * 64 + 1.5, 126, 61); } }, { roughness: 0.6 }),
    red: flat("lattice-red", "#c42a3a"), blue: flat("bollard-blue", "#1f4f86"), louver: flat("louver-red", "#5e1a1e"),
    // the ceiling's light bars change color; these are the ones in Steven Vance's photos of July 25, 2025
    glow: [["red", "#f0321e"], ["orange", "#ff6a1f"], ["magenta", "#e06cf0"], ["white", "#fbeefc"]].map(([k, v]) => flat("light-" + k, v, { emissive: v, emissiveIntensity: 0.75 })), silver: flat("lattice-side", "#242327"),
    fasciaGrey: flat("fascia-grey", "#c9cac8"), deco: flat("pilaster-ornament", "#cfc8ba"),
    cta: canvasMat("cta-roundel", 256, [1, 1], (x, s) => { x.fillStyle = "#d8232f"; x.fillRect(0, 0, s, s); x.fillStyle = "#fff"; x.beginPath(); x.arc(s / 2, s / 2, 108, 0, 7); x.fill(); x.fillStyle = "#0a6cc4"; x.beginPath(); x.arc(s / 2, s / 2, 101, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "italic bold 84px Helvetica, Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("cta", s / 2 - 2, s / 2 - 4); }),
  };

  // ---- helpers ----
  const slab = (b, k, poly, y0, y1, holes = []) => { const s = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, z)));
    for (const [x0, x1, z0, z1] of holes) s.holes.push(new THREE.Path([[x0, z0], [x0, z1], [x1, z1], [x1, z0]].map((p) => new THREE.Vector2(...p))));
    b.geo(k, new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }), [0, y1, 0], [Math.PI / 2, 0, 0]); };
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const area = (p) => p.reduce((a, [x, z], i) => { const [u, v] = p[(i + 1) % p.length]; return a + x * v - u * z; }, 0);
  const normals = (p) => { const s = Math.sign(area(p)); return p.map(([x, z], i) => { const [u, v] = p[(i + 1) % p.length], l = Math.hypot(u - x, v - z); return [s * (v - z) / l, -s * (u - x) / l]; }); };
  const offset = (p, d) => { const n = normals(p), k = p.length; return p.map(([x, z], i) => { const a = n[(i + k - 1) % k], b = n[i], q = 1 + a[0] * b[0] + a[1] * b[1]; return [x + d * (a[0] + b[0]) / q, z + d * (a[1] + b[1]) / q]; }); };
  // a house's walls: charcoal panels on a granite base, white tile inside, a dark metal coping; gaps: { edge: [[from, to, head], ...] } along that edge
  const walls = (b, p, top, gaps = {}, base = 0) => {
    const T = 0.25, inn = offset(p, -T), out = offset(p, 0.05), low = offset(p, 0.03);
    p.forEach((a, i) => { const j = (i + 1) % p.length, e = p[j], len = Math.hypot(e[0] - a[0], e[1] - a[1]), at = (q, t) => [q[i][0] + (q[j][0] - q[i][0]) * t / len, q[i][1] + (q[j][1] - q[i][1]) * t / len];
      const face = (q, k, t0, t1, y0, y1, w) => { if (t1 - t0 < 0.01 || y1 - y0 < 0.01) return; const A = at(q, t0), B = at(q, t1); b.quad(k, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], 1, [[t0 / w, y0 / w], [t1 / w, y0 / w], [t1 / w, y1 / w], [t0 / w, y1 / w]]); };
      const white = (t0, t1, y0, y1) => { if (t1 - t0 < 0.01 || y1 - y0 < 0.01) return; const A = at(inn, t0), B = at(inn, t1); b.quad(M.white, [B[0], y0, B[1]], [A[0], y0, A[1]], [A[0], y1, A[1]], [B[0], y1, B[1]], 1, [[t1 / 3.04, y0 / 2.16], [t0 / 3.04, y0 / 2.16], [t0 / 3.04, y1 / 2.16], [t1 / 3.04, y1 / 2.16]]); };
      let t = 0; const run = (t0, t1, y0, y1) => { if (y0 < 0.42) face(low, M.granite, t0, t1, y0, Math.min(0.42, y1), 1); face(p, L.char, t0, t1, Math.max(y0, 0.42), y1, 1); white(t0, t1, y0, y1); };
      for (const [g0, g1, head] of [...(gaps[i] || []), [len, len, top]]) { run(t, g0, base, top); if (g1 > g0) { run(g0, g1, head, top);
        for (const s of [g0, g1]) { const A = at(p, s), B = at(inn, s); b.quad(M.black, [A[0], base, A[1]], [B[0], base, B[1]], [B[0], head, B[1]], [A[0], head, A[1]]); } } t = g1; }
      const O = [out[i], out[j]], I = [inn[i], inn[j]]; b.quad(M.black, [O[0][0], top - 0.12, O[0][1]], [O[1][0], top - 0.12, O[1][1]], [O[1][0], top + 0.1, O[1][1]], [O[0][0], top + 0.1, O[0][1]]);
      b.quad(M.black, [O[0][0], top + 0.1, O[0][1]], [O[1][0], top + 0.1, O[1][1]], [I[1][0], top + 0.1, I[1][1]], [I[0][0], top + 0.1, I[0][1]]);
      b.quad(M.black, [I[0][0], top - 0.1, I[0][1]], [I[1][0], top - 0.1, I[1][1]], [I[1][0], top + 0.1, I[1][1]], [I[0][0], top + 0.1, I[0][1]]); });
  };
  const roof = (b, p, top, holes) => { const q = offset(p, -0.27); slab(b, M.roof, q, top - 0.22, top - 0.05, holes); const s = new THREE.Shape(q.map((v) => new THREE.Vector2(...v)));
    for (const [x0, x1, z0, z1] of holes) s.holes.push(new THREE.Path([[x0, z0], [x0, z1], [x1, z1], [x1, z0]].map((v) => new THREE.Vector2(...v)))); b.geo(M.soffitWhite, new THREE.ShapeGeometry(s), [0, top - 0.3, 0], [Math.PI / 2, 0, 0]); };
  const lamp = (b, x, z, y, l = 1.2) => b.box(M.light, x - l / 2, x + l / 2, y - 0.03, y, z - 0.07, z + 0.07, 1, "y+");

  // Meander bars: lines run along v (-w to w), stepped one row over between two diagonals, five rows to a group. Returns [u0, u1, v0, v1].
  const meander = (rows, pitch, bar, w, gapV) => { const R = [], h = bar / 2, box = (u0, u1, v0, v1) => { if (v1 - v0 > 0.02 && u1 - u0 > 0.01) R.push([u0, u1, v0, v1]); };
    for (let g = 0; g * 5 < rows; g++) { const mid = (g % 2 ? 1 : -1) * w * 0.17, half = w * 0.13, step = gapV;
      for (let i = 0; i < 5; i++) { const r = g * 5 + i, u = r * pitch, a = mid - half - i * step, b = mid + half + i * step * 0.8; if (r >= rows) break;
        const last = i === 4 || r === rows - 1, cut = g % 2 ? w * 0.72 : -w * 0.78;                                      // some lines stop short, as in the renderings
        const arm = (v0, v1) => { if (i === 2 && cut > v0 + 0.3 && cut < v1 - 0.3) { box(u - h, u + h, v0, cut - bar * 0.6); box(u - h, u + h, cut + bar * 0.6, v1); } else box(u - h, u + h, v0, v1); };
        if (last) { arm(-w, a + step * 0 - bar); arm(b + bar, w); continue; }
        arm(-w, a + h); arm(b - h, w); box(u + h, u + pitch - h, a - h, a + h); box(u + h, u + pitch - h, b - h, b + h); box(u + pitch - h, u + pitch + h, a - h, b + h); } }
    return R; };

  // ======== the line, platform and canopy ========
  add(K.section("argyle", { ground }));
  const wells = [[-2, 5.5, -1.35, 1.35, "x-"], [46.8, 53.3, -1.08, 1.08, "x+"], [23.2, 26.8, -1.32, 1.32, "x-"], [-65.1, -56.5, -1.08, 1.08, "x-"], [-31.5, -24.4, -1.08, 1.08, "x+"]];   // open only where a rider needs the headroom
  const cx = (st.canopy[0] + st.canopy[1]) / 2, px = (st.platform[0] + st.platform[1]) / 2;
  const canopy = K.canopy({ name: "Argyle", length: st.canopy[1] - st.canopy[0], split: wells.map(([a, b]) => [a - 0.6 - cx, b + 0.6 - cx]), units: [-80.3 - cx] }); add(canopy, cx, D.surface, 0);
  add(K.platform({ length: st.platform[1] - st.platform[0], width: c.platformWidth, gap: c.gap, name: st.name, address: st.address, avoid: (canopy.userData.columns || []).map((x) => x + cx - px),
    openings: wells.map(([a, b, z0, z1, o]) => [a - px, b - px, z0, z1, o]) }), px, D.deck, 0);
  const cap = D.surface - 0.3;
  add(K.escalator({ walls: 2.7, cap }), 16.9, 0, 0, Math.PI);                                                          // up to the south, over the entrance
  add(K.elevator({ doors: ["x-", "x-"] }), st.elevator, 0, 0);
  add(K.stairs({ width: 1.9, slope: 0.62, landing: 1.4, walls: 2.7, cap }), 36.6, 0, 0);                             // the north stair

  // ======== the main stationhouse ========
  { const b = K.builder("argyle-main"), holes = [[-1.7, 11, -1.62, 1.62], [23.1, 26.9, -1.4, 1.4], [37, 40.1, -1.1, 1.1]];
    slab(b, M.terrazzo, offset(MAIN, -0.1), 0, 0.08); slab(b, M.terrazzo, rect(VEST[0] + 0.02, -1.99, -VEST[1] + 0.3, VEST[1] - 0.3), 0, 0.08);
    // edges: 0 west wing's north return ... 9 the front; the front opens behind the vestibule, the north wall round the stair
    const at = MAIN.length - 1, fl = MAIN[at][1];
    walls(b, MAIN, H, { [at]: [[fl - VEST[1] + 0.3, fl + VEST[1] - 0.3, H - 0.02]], 7: [[0.85, 3.15, H - 0.02]] }); roof(b, MAIN, H, holes);
    for (const [x, z] of [[1, -4], [1, 4], [5, -4], [5, 4], [9, -4.5], [9, 4], [13, -4], [13, 4], [18, 3.6], [23, 3.6], [29, 3.6], [34, 3.4]]) lamp(b, x, z, H - 0.31);
    // the west wing's window beside the column, and steel service doors on the east alley
    b.box(M.black, -2.16, -2.02, 0.9, 2.5, -10.3, -8.2); b.box(M.glass, -2.19, -2.165, 1.0, 2.4, -10.2, -8.3);
    for (const x of [20, 33.5]) { b.box(M.black, x - 0.6, x + 0.6, 0.1, 2.3, 7.08, 7.24); b.box(M.stainless, x + 0.35, x + 0.42, 1.0, 1.2, 7.24, 7.29); }
    // the vestibule: red boxes each side, glass above them, and the storefront's light frame
    const [vx, vz] = VEST, top = 4.55, sf = 3.5, up = 4.2, fr = M.stainless;
    for (const s of [-1, 1]) { const z0 = s * (sf + 0.06), z1 = s * vz; 
      b.box(M.red, vx, -2.14, 0.42, 3.22, z0, z1, [3.04, 2.16], "y-y+"); b.box(M.granite, vx - 0.02, -2.14, 0.08, 0.42, z0, z1 + s * 0.02, 1, "y-y+"); b.box(M.black, vx - 0.05, -2.16, 3.22, 3.36, z0, z1 + s * 0.05);
      b.box(fr, vx + 0.13, vx + 0.23, 3.36, top - 0.1, s * up - 0.05, s * up + 0.05, 1, "y-y+"); b.box(fr, vx + 0.14, vx + 0.22, top - 0.1, top, s * sf + s * 0.06, s * (up + 0.05));
      b.quad(M.glass, [vx + 0.18, 3.36, s * sf], [vx + 0.18, 3.36, s * up], [vx + 0.18, top - 0.1, s * up], [vx + 0.18, top - 0.1, s * sf]); b.quad(M.glass, [vx + 0.23, 3.36, s * up], [-2.2, 3.36, s * up], [-2.2, top - 0.1, s * up], [vx + 0.23, top - 0.1, s * up]);
      const p = s * 1.29, fx = vx + 0.1;                                                                             // the stepped ornament high on each white pilaster
      for (const [dz, w, y0, y1, d] of [[0, 0.07, 1.62, 2.5, 0.07], [-0.09, 0.05, 1.85, 2.5, 0.05], [0.09, 0.05, 1.85, 2.5, 0.05], [-0.17, 0.05, 2.08, 2.5, 0.04], [0.17, 0.05, 2.08, 2.5, 0.04]]) b.box(L.deco, fx - d, fx, y0, y1, p + dz - w / 2, p + dz + w / 2); }
    S.add(b.done());
    add(K.storefront({ frame: "stainless", height: top, bays: [{ w: 1.87, door: true }, { w: 0.71, solid: true }, { w: 1.84, door: true }, { w: 0.71, solid: true }, { w: 1.87, door: true }] }), vx + 0.18, 0, 0, N);
    add(K.nameSign({ name: st.name, width: 1.6 }), vx + 0.02, D.doorHeight + 0.34, 0, N);
    const e = K.builder("argyle-canopy"), w = 4.36, x0 = vx - 1.9, x1 = -2.2; e.box(L.fasciaGrey, x0, x1, top + 0.02, top + 0.5, -w, w, 1, "y-"); e.box(L.fasciaGrey, x0 - 0.05, x1, top + 0.5, top + 0.58, -w - 0.03, w + 0.03);
    e.quad(M.soffitWhite, [x0, top + 0.02, -w], [x1, top + 0.02, -w], [x1, top + 0.02, w], [x0, top + 0.02, w]); for (let i = 0; i < 5; i++) e.box(M.light, x0 + 0.8, x0 + 1.0, top - 0.01, top + 0.015, -3.5 + i * 1.75, -3.2 + i * 1.75, 1, "y+"); S.add(e.done());
    // inside: farecard machines, turnstiles, the booth, and the corridor wall with Argyle-O-Rama's place on it
    add(K.farecardMachines({ n: 2 }), 0.2, 0.08, 6.3, Math.PI); add(K.turnstiles({ n: 5 }), 4.4, 0.08, -3.2, N); add(K.kiosk(), 4.4, 0.08, 1.0, N); 
    const g = K.builder("argyle-gate"); for (const [z0, z1] of [[2.2, 6.85], [-8.95, -5.75]]) { g.box(M.stainless, 4.37, 4.43, 0.08, 1.15, z0, z0 + 0.06); g.box(M.stainless, 4.37, 4.43, 1.1, 1.16, z0, z1); g.box(M.glass, 4.39, 4.41, 0.15, 1.1, z0 + 0.06, z1, 1, "y-y+"); } S.add(g.done());
    const [p, q] = [MAIN[3], MAIN[4]], th = Math.atan2(q[1] - p[1], q[0] - p[0]), m = [12.5, p[1] + (12.5 - p[0]) * Math.tan(th) + 0.3];
    add(K.artPanel({ key: "argyle-o-rama", width: 5, height: 2.5, motif: "circles", seed: 7, w: 512, h: 256, palette: ["#a8241f", "#c8504a", "#e79a94", "#3f6b3c", "#d9b45a", "#5a3a5c", "#f1c9bf", "#f2ead0"] }), m[0], 1.05, m[1], -th);
    add(K.stairs({ rise: 1.9, width: 1.2, slope: 0.6, landing: 0.3, walls: 1.0 }), 24.5 + 2.7, 0.08, -3.1);   // OSM's short inner stair, up to a service room
  }

  // ======== the auxiliary exit ========
  { const b = K.builder("argyle-exit"), fx = -24.5, mid = -39.6;
    const front = [EXIT[0], EXIT[1], EXIT[2], EXIT[3], [mid, -4.15], [mid, 4.65], EXIT[8], EXIT[9]], back = [[mid, -4.15], EXIT[4], EXIT[5], EXIT[6], EXIT[7], [mid, 4.65]];
    slab(b, M.terrazzo, offset(front, -0.1), 0, 0.08);
    // the front: open for z +-4.3 between the red wings; the landing's half stands higher, clear of the girders
    walls(b, front, H, { 7: [[6.55 - 4.3, 6.55 + 4.3, H - 0.02]], 4: [[0.3, 8.5, H - 0.02]] }); roof(b, front, H, [[-39.2, -33, -1.12, 1.12]]);
    walls(b, back, 5.6, { 2: [[0.3, 4.0, 5.55]], 5: [[0.3, 8.5, H]] }, 0); 
    slab(b, M.granite, offset(back, -0.27), LAND - 0.25, LAND); 
    for (const [x0, x1] of [[-53.2, mid - 0.27]]) slab(b, M.roof, [[x0, -1.8], [x0, -1.12], [x1, -1.12], [x1, -3.8], [-47.6, -1.85]], 5.35, 5.5), slab(b, M.roof, [[x0, 1.8], [x0, 1.12], [x1, 1.12], [x1, 4.3], [-47.6, 1.85]], 5.35, 5.5);
    for (const s of [-1, 1]) { const z0 = s * 4.36, z1 = s > 0 ? 6.55 : -7;                                              // red wings
      b.box(M.red, fx + 0.03, fx + 0.28, 0.42, 3.22, z0, z1, [3.04, 2.16], "y-y+"); b.box(M.granite, fx + 0.03, fx + 0.3, 0, 0.42, z0, z1, 1, "y-y+"); b.box(M.black, fx + 0.01, fx + 0.33, 3.22, 3.36, z0, z1);
      // between the side flights and the outer walls, and the tiled block between the flights
      b.box(M.white, -39.3, -34.9, 0.08, H - 0.31, s * 3.85, s * 4.0, [3.04, 2.16], "y-y+"); b.box(M.white, -35.05, -34.9, 0.08, H - 0.31, s * 4.0, s > 0 ? 5.85 : -5.0, [3.04, 2.16], "y-y+"); }
    b.box(M.white, -39.3, -34.9, 0.5, H - 0.31, -1.68, 1.68, [3.04, 2.16], "y-y+"); b.box(M.granite, -39.3, -34.86, 0.08, 0.5, -1.7, 1.7);
    b.box(M.black, -34.89, -34.85, 1.0, 1.55, -0.3, 0.3);
    for (const [x, z] of [[-27, -3], [-27, 3], [-31, -3], [-31, 3], [-29, 0]]) lamp(b, x, z, H - 0.31);
    // the pale canopy and, over it between the girders, dark red louvers in front of the north flight
    const w = 4.36, x1 = fx + 1.7; b.box(L.fasciaGrey, fx - 0.2, x1, H + 0.07, H + 0.52, -w, w, 1, "y-"); b.box(L.fasciaGrey, fx - 0.2, x1 + 0.05, H + 0.52, H + 0.6, -w - 0.03, w + 0.03); b.quad(M.soffitWhite, [fx - 0.2, H + 0.07, -w], [x1, H + 0.07, -w], [x1, H + 0.07, w], [fx - 0.2, H + 0.07, w]);
    for (let i = 0; i < 5; i++) b.box(M.light, fx + 0.8, fx + 1.0, H + 0.04, H + 0.065, -3.5 + i * 1.75, -3.2 + i * 1.75, 1, "y+");
    b.box(M.black, fx - 0.75, fx - 0.7, H + 0.62, 8.35, -2.1, 2.1); for (let y = H + 0.72; y < 8.3; y += 0.24) b.box(L.louver, fx - 0.7, fx - 0.56, y, y + 0.11, -2.1, 2.1);
    S.add(b.done());
    add(K.exitGates({ width: 8.6, height: H - 0.02, rotogates: [-2.6, 2.6], header: 2.4 }), fx - 0.12, 0.06, 0, U);
    for (const s of [-1, 1]) add(K.stairs({ rise: LAND - 0.08, width: 1.9, slope: 0.6, landing: 0.02, walls: 0.9 }), -34.92, 0.08, s * 2.75, Math.PI);
    add(K.stairs({ rise: D.surface - LAND, width: 1.8, slope: 0.507, landing: 1.5, walls: 2.6, cap: cap - LAND }), -39.3, LAND, 0);            // north, over the exit's own front
    add(K.stairs({ rise: D.surface - LAND, width: 1.8, slope: 0.445, landing: 2, walls: 2.6, cap: cap - LAND }), -47.9, LAND, 0, Math.PI);      // south
  }

  // ======== the lattices ========
  { const b = K.builder("argyle-ceiling"), pitch = 0.57, bar = 0.24, y0 = 4.94, y1 = 5.12, x0 = -23.0, n = 29;
    // separate light bars: each row breaks every 2.3 m or so, and every other break has a short bar across to the next row; colors run in patches
    const fix = (u0, u1, v0, v1) => { if (v1 - v0 < 0.15) return; const p = (u0 + u1) / 2, q = (v0 + v1) / 2, warm = Math.sin(p * 0.5 + q * 0.4) + Math.sin(q * 0.6 - p * 0.35) > 0.1, k = L.glow[(warm ? 0 : 2) + (Math.sin(p * 0.3 - q * 0.45 + 1) > 0.35 ? 1 : 0)];
      b.box(L.silver, x0 + u0, x0 + u1, y0 + 0.012, y1, v0, v1, 1, "y-"); b.quad(k, [x0 + u0, y0 + 0.01, v0], [x0 + u1, y0 + 0.01, v0], [x0 + u1, y0 + 0.01, v1], [x0 + u0, y0 + 0.01, v1]); };
    for (let r = 0, h = bar / 2, w = 4.3; r < n; r++) { let a = -w; for (let i = 0, v = -w + 0.5 + (r * 0.85) % 2.3; ; i++, v += 2.1 + hash(r * 7 + i) * 0.4) { const last = v > w - 0.4; fix(r * pitch - h, r * pitch + h, a, last ? w : v - 0.03); if (last) break;
      if ((i + r) % 2 === 0 && r < n - 1) fix(r * pitch + h + 0.03, (r + 1) * pitch - h - 0.03, v - 0.03 - bar, v - 0.03); a = v + 0.03; } }
    b.quad(M.black, [x0 - 0.4, y1 + 0.36, -3.8], [x0 + (n - 1) * pitch + 0.4, y1 + 0.36, -3.8], [x0 + (n - 1) * pitch + 0.4, y1 + 0.36, 3.8], [x0 - 0.4, y1 + 0.36, 3.8]);      // the dark above them
    for (const z of [-3.4, -1.15, 1.15, 3.4]) b.box(M.black, x0 - 0.2, x0 + (n - 1) * pitch + 0.2, y1 + 0.002, y1 + 0.12, z - 0.05, z + 0.05);      // carriers, and the hangers up to the platform's beams
    for (let x = x0 + 1; x < -7; x += 3.6) { b.box(M.under, x - 0.08, x + 0.08, y1 + 0.13, y1 + 0.3, -4.7, 4.7); for (const z of [-2.2, 2.2]) b.box(M.black, x - 0.03, x + 0.03, y1 + 0.3, 8.7, z - 0.03, z + 0.03, 1, "y-y+"); }
    S.add(b.done());
  }
  // the sign lattice: 17 x 2.95, its face on z = 0, read from CTA's May 2025 photo; horizontal [y, x0, x1], upright [x, y0, y1]
  const HB = [[2.45, 0.5, 2.3], [2.45, 4.2, 6.2], [2.45, 8.2, 10.0], [2.5, 10.4, 12.9], [2.45, 14.1, 16.8], [2.1, 1.5, 3.2], [2.1, 4.8, 7.1], [2.1, 7.7, 9.2], [2.08, 10.7, 12.5], [2.1, 13.5, 14.9], [1.7, 0.4, 1.8], [1.72, 2.5, 4.6], [1.7, 5.3, 6.6], [1.68, 7.1, 8.4], [1.72, 8.9, 11.1], [1.68, 11.9, 13.6], [1.7, 14.4, 16.6],
    [1.28, 4.0, 9.7], [1.32, 10.0, 12.9], [1.25, 0.4, 1.9], [1.2, 2.3, 3.6], [1.24, 13.4, 16.7], [0.86, 0.9, 2.7], [0.82, 13.0, 14.5], [0.85, 15.1, 16.8], [0.46, 0.3, 1.5], [0.5, 2.0, 3.1], [0.42, 14.0, 15.6]];
  const VB = [[0.8, 1.5, 2.8], [1.25, 0.25, 1.45], [1.65, 1.9, 2.95], [2.15, 0.6, 1.5], [2.55, 1.5, 2.65], [3.05, 0.35, 1.4], [3.35, 1.85, 2.95], [4.1, 1.1, 2.0], [4.75, 1.55, 2.95], [5.45, 1.5, 2.3], [6.1, 1.95, 2.6], [6.6, 1.1, 2.95], [7.3, 1.5, 2.3], [7.9, 1.55, 2.25], [8.5, 1.95, 2.95], [9.1, 1.1, 2.6], [9.75, 1.15, 2.3], [10.3, 1.9, 2.6],
    [10.95, 1.5, 2.95], [11.6, 1.95, 2.6], [12.2, 1.1, 1.9], [12.8, 1.5, 2.95], [13.45, 0.65, 1.9], [14.05, 1.9, 2.6], [14.55, 0.3, 1.45], [15.1, 1.5, 2.95], [15.65, 0.65, 1.9], [16.2, 1.05, 2.6]];
  const sign = () => { const b = K.builder("argyle-sign"), W = 17, r = L.red, w2 = W / 2;
    for (const [y, a, e] of [[2.84, 0, W], ...HB]) { const h = y > 2.8 ? 0.11 : 0.075; b.box(r, a - w2, e - w2, y - h, y + h, 0, 0.1); }
    for (const [x, a, e] of [[0.12, 0, 2.97], [W - 0.12, 0, 2.97], ...VB]) { const h = x < 0.2 || x > W - 0.2 ? 0.12 : 0.08; b.box(r, x - h - w2, x + h - w2, a, e, -0.02, 0.13); }
    const P = (pts) => new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), hole = (s, pts) => { s.holes.push(new THREE.Path(pts.map((p) => new THREE.Vector2(...p)))); return s; };
    const arc = (cx, cy, rx, ry, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
    const letters = {                                                                                                // on a 1 x 1.25 em, strokes 0.22
      A: hole(P([[0, 0], [0.24, 0], [0.33, 0.28], [0.67, 0.28], [0.76, 0], [1, 0], [0.62, 1.25], [0.38, 1.25]]), [[0.39, 0.48], [0.5, 0.95], [0.61, 0.48]]),
      R: hole(P([[0, 0], [0.23, 0], [0.23, 0.45], [0.42, 0.45], [0.66, 0], [0.93, 0], [0.64, 0.5], ...arc(0.52, 0.86, 0.38, 0.39, -60, 90), [0, 1.25]]), [[0.23, 0.65], [0.23, 1.05], ...arc(0.5, 0.85, 0.17, 0.2, 90, -90, 8)]),
      G: P([...arc(0.52, 0.625, 0.52, 0.64, 40, 325, 22), [0.97, 0.66], [0.52, 0.66], [0.52, 0.47], [0.75, 0.47], [0.75, 0.33], ...arc(0.52, 0.625, 0.29, 0.43, 310, 45, 18)]),
      Y: P([[0.38, 0], [0.62, 0], [0.62, 0.5], [1, 1.25], [0.74, 1.25], [0.5, 0.74], [0.26, 1.25], [0, 1.25], [0.38, 0.5]]),
      L: P([[0, 0], [0.8, 0], [0.8, 0.21], [0.23, 0.21], [0.23, 1.25], [0, 1.25]]),
      E: P([[0, 0], [0.84, 0], [0.84, 0.21], [0.23, 0.21], [0.23, 0.53], [0.76, 0.53], [0.76, 0.73], [0.23, 0.73], [0.23, 1.04], [0.82, 1.04], [0.82, 1.25], [0, 1.25]]),
    };
    [..."ARGYLE"].forEach((ch, i) => b.geo(r, new THREE.ExtrudeGeometry(letters[ch], { depth: 0.12, bevelEnabled: false }), [4.0 + i * 1.5 - w2, 0.12, 0], [0, 0, 0], [0.78, 0.76, 1]));
    for (let x = 0.5; x < W; x += 1.6) b.box(M.stainless, x - 0.04 - w2, x + 0.04 - w2, -0.02, 2.84, -0.13, -0.05);        // the galvanized frame behind
    b.box(M.stainless, -w2 - 0.05, w2 + 0.05, -0.12, -0.02, -0.14, 0.02); for (const x of [1.7, 6.5, 11.3, 15.5]) b.rod(M.stainless, [x - w2, -0.07, -0.08], [x - w2, 0.25, -1.75], 0.04, 6);
    return b.done(); };
  { const z = c.zc + D.girderWidth / 2 + 0.17; add(sign(), -14, 5.98, z); add(sign(), -14, 5.98, -z, Math.PI); }

  // ======== the shared street, and what stands on it ========
  { const b = K.builder("argyle-street"), [r0, r1] = ROAD, E = EDGE, B = 0.32, P2 = 10;
    slab(b, L.road, rect(r0, r1, -P2, P2), 0, 0.04); for (const s of [-1, 1]) slab(b, L.walk, rect(r0, r1, s > 0 ? P2 + B : -E, s > 0 ? E : -P2 - B), 0, 0.04), slab(b, L.band, rect(r0, r1, s > 0 ? P2 : -P2 - B, s > 0 ? P2 + B : -P2), 0, 0.045);
    slab(b, L.band, rect(r0 - B, r0, -E, E), 0, 0.06); slab(b, L.band, rect(r1, r1 + B, -E, E), 0, 0.06);
    slab(b, L.walk, [[r1 + B, -E], [VEST[0], -E], [VEST[0], -11], [-2.1, -11], [-2.1, -5.2], [VEST[0], -5.2], [VEST[0], 5.2], [-2.1, 5.2], [-2.1, 7.15], [VEST[0], 7.15], [VEST[0], E], [r1 + B, E]], 0, 0.06);
    slab(b, L.walk, rect(-24.47, r0 - B, -E, E), 0, 0.06);
    const pitch = 0.78, n = 14; for (const [u0, u1, v0, v1] of meander(n, pitch, 0.4, 9.2, 1.0)) { const x = r0 + 0.55; b.box(L.inlay, x + u0, x + u1, 0.03, 0.055, v0, v1, 1, "y-"); }
    b.cyl(M.stainless, -7.2, 0, 0.42, 0.05, 0.075, 20); S.add(b.done()); }
  for (const s of [-1, 1]) { add(K.hangingScreens({}), -6.6, D.soffit, s * 6.0, N); add(K.hangingScreens({}), -22.6, D.soffit, s * 6.0, U); add(K.floodlight(), -14, D.soffit, s * c.zc); }
  add(K.bikeRack({ n: 4 }), -3.6, 0.06, -9.6, N); add(K.bikeRack({ n: 4 }), -23.2, 0.06, 10.5, U); add(K.binPair(), -23.4, 0.06, 8.2, U); add(K.binPair(), -5.5, 0.06, 8.6, N);
  add(K.signPost(), -4.9, 0.06, -3.5, N);
  for (const [x, z] of [[-5.2, 9.9], [-7.6, 10.6], [-9.0, -10.6], [-9.0, -13.2], [-9.0, 12.6], [-20.8, -10.6], [-20.8, -13.2], [-20.8, 10.6], [-20.8, 13.2]]) { const g = K.bollard({ height: 1.15, radius: 0.11 }); g.traverse((o) => { if (o.isMesh) o.material = L.blue; }); add(g, x, 0.06, z); }
  { const b = K.builder("argyle-totem"), X = -6.9, Z = -8.4, art = (key, seed) => K.labels.art(key, { palette: ["#1a1712", "#f6e7a6", "#fff4c8", "#e9cf7a"], motif: "shards", seed, w: 128, h: 256 });      // the CTA sign on its pole, and the lit art panels beside the doors
    b.cyl(M.stainless, X, Z, 0.07, 0.06, 3.6, 12); for (const s of [-1, 1]) b.geo(L.cta, new THREE.CircleGeometry(0.46, 32), [X + s * 0.02, 3.05, Z - 0.55], [0, s * Math.PI / 2, 0]); b.box(M.stainless, X - 0.02, X + 0.02, 3.0, 3.1, Z - 0.1, Z);
    for (const s of [-1, 1]) K.board(b, art("argyle-id-" + (s > 0 ? "e" : "w"), 40 + s), [-2.14, 1.85, s * 5.85], 0.85, 2.3, N, { thick: 0.08 });
    S.add(b.done()); }
  { const b = K.builder("argyle-post"); b.box(M.stainless, -5.1, -4.75, 0.06, 1.35, 3.75, 4.2, 1, "y-y+"); b.box(M.black, -5.14, -4.72, 1.35, 1.5, 3.7, 4.25); b.box(M.black, -5.12, -5.1, 0.95, 1.2, 3.85, 4.1); S.add(b.done()); }   // ident-07's steel post by the east red box
  if (people) { add(K.crowd({ n: 4, width: 6, depth: 1.6, seed: 5 }), -7.4, 0.06, 0.5, U); add(K.crowd({ n: 3, width: 9, depth: 1.4, seed: 11 }), -22.6, 0.06, 1, U); add(K.crowd({ n: 3, width: 14, depth: 0.8, seed: 21 }), 20, D.surface + 0.02, 2.2); add(K.crowd({ n: 3, width: 16, depth: 0.8, seed: 31 }), -13, D.surface + 0.02, -2.1); }

  S.updateMatrixWorld(true);
  const g = K.bake(S, "rpm-argyle"); g.position.set(...f.position); g.rotation.y = f.rotationY; return g;
}
