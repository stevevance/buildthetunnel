// Northwestern University's Evanston campus, roughly: every university building at its real outline and height, better shapes for the
// ones people know, the lagoon and lakefill, fields, walks, lawns and trees. Made to be seen from the air (the Evanston cab ride's last shot).
//
// Where the numbers come from (sources, licenses and every assumption: northwestern-campus.md; the detail list: refs/DETAILS-2027-01-01.md):
//   Measured: outlines, walks, drives, fields, shore (OpenStreetMap); heights, roof levels, roof pitches, tree places and heights (2022 Cook
//     County LiDAR); flat roofs' and lawns' colors, the field house's letter (2025 county aerial). All packed by refs/build-data.py into parts/data.js.
//   From photos: the walls and forms of University Hall, Deering Library, University Library, Millar Chapel, the Kellogg Hub, Tech, the clock tower.
//   Assumed: windows everywhere (drawn on, about one per 3.2 m), most wall materials, rooftop units, dormers, chimneys, rocks, tree crowns.
//   Ryan Hall (OSM way 42703498) is not here: model-library/ryan-hall draws it and its plaza. No downtown Evanston.
//   Triangles and materials: 141,735 and 26 (about 79,000 without the trees).
//
//   import { buildNorthwesternCampus, NORTHWESTERN_CAMPUS_CENTRE } from "./northwestern-campus.js";
//   scene.add(buildNorthwesternCampus({ THREE, origin: [lon, lat] }));
//
// Local metres, x east, z south, y up, from origin. y = 0 is the ground, flat; the water is at -1.5. Options: ground, water, trees (all true);
// gaps (true) fills the public streets and Ryan Hall's plaza, which a film that has its own turns off. Needs a DOM (canvas textures).
import D from "./parts/data.js";

export const NORTHWESTERN_CAMPUS_CENTRE = D.origin;
export const NORTHWESTERN_CAMPUS_BBOX = D.bbox;                     // west, south, east, north
export const NORTHWESTERN_CAMPUS_OSM_IDS = [...D.buildings.map((b) => b.i), ...D.alias];   // the OpenStreetMap ways drawn here (Ryan Hall isn't one)

const KX = 111320 * Math.cos(D.origin[1] * Math.PI / 180);
// University Hall's outline from the 2022 LiDAR and the 2025 aerial: OpenStreetMap's stands about 3.5 m too far west. [u, v], metres north and east along its own walls.
const HALL_A = Math.atan2(21.5, -4.8) - Math.PI, hallAt = (u, v) => [-37.4 + Math.cos(HALL_A) * u - Math.sin(HALL_A) * v, 456.3 + Math.sin(HALL_A) * u + Math.cos(HALL_A) * v];
const HALL = D.buildings.find((b) => b.hand === "hall"), HALL_OSM = HALL.mapped || HALL.o[0]; HALL.mapped = HALL_OSM;
HALL.o = [[[-15.6, -8.3], [-5.9, -8.3], [-5.9, -5.5], [-1.8, -5.5], [-1.8, -6.1], [2.8, -6.1], [2.8, -5.5], [7.4, -5.5], [7.4, -7.3], [16.2, -7.3], [16.2, 14.4], [7.4, 14.4], [7.4, 13.3], [-5.9, 13.3], [-5.9, 15.6], [-15.6, 15.6]].flatMap((p) => hallAt(...p))];

// from this model's metres to those of another origin: [scale x, move x, move z]
const frame = (o) => { const k = 111320 * Math.cos(o[1] * Math.PI / 180); return [k / KX, (D.origin[0] - o[0]) * k, (o[1] - D.origin[1]) * 111070]; };
const shifted = (r, [s, x, z]) => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(r[i] * s + x, r[i + 1] + z); o.push(o[0], o[1]); return o; };

// Each building's outline, closed: [x0, z0, x1, z1, ..., x0, z0].
export function northwesternCampusBuildingFootprints(origin = NORTHWESTERN_CAMPUS_CENTRE) { const f = frame(origin); return D.buildings.map((b) => shifted(b.o[0], f)); }
// What to clear of other buildings and trees: the campus ground drawn here, and the buildings.
export function northwesternCampusSite(origin = NORTHWESTERN_CAMPUS_CENTRE) { const f = frame(origin); return [...["lawn", "walk", "asphalt", "sand", "court"].flatMap((k) => D.ground[k].map((p) => shifted(p[0], f))), ...northwesternCampusBuildingFootprints(origin)]; }
// The outline of the ground drawn here, public streets included, for a film to keep its own trees and cars off.
export function northwesternCampusArea(origin = NORTHWESTERN_CAMPUS_CENTRE) { const f = frame(origin); return D.area.map((r) => shifted(r, f)); }
// The trees, { x, z, h (height), r (crown's radius), c (0..1) }, for a film that draws them in its own way (and builds this with trees: false).
export function northwesternCampusTrees(origin = NORTHWESTERN_CAMPUS_CENTRE) { const [s, x, z] = frame(origin), o = []; for (let i = 0; i < D.trees.length; i += 4) o.push({ x: D.trees[i] * s + x, z: D.trees[i + 1] + z, h: D.trees[i + 2], r: D.trees[i + 3], c: (i * 0.618034) % 1 }); return o; }

export function buildNorthwesternCampus({ THREE, origin = NORTHWESTERN_CAMPUS_CENTRE, ground = true, water = true, trees = true, gaps = true } = {}) {
  const root = new THREE.Group(); root.name = "northwestern-campus";
  { const [s, x, z] = frame(origin); root.position.set(x, 0, z); root.scale.x = s; }
  const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  let seed = 71; const rnd = () => hash(seed++);

  /* ---- textures and materials ---- */
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t; };
  const grime = (c, w, h, n, a = 0.05) => { for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.5 ? `rgba(70,60,46,${a})` : `rgba(255,250,236,${a})`; c.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 40, 2 + rnd() * 12); } };
  // a wall texture is 4 bays (12.8 m) by 4 floors (14.4 m); each bay starts and ends with half a pier
  const BW = 12.8, FH = 14.4, glass = (c, x, y, w, h, tint) => { const g = c.createLinearGradient(0, y, 0, y + h), v = 0.8 + 0.4 * rnd(); g.addColorStop(0, `rgb(${tint.map((q) => Math.round(q * v * 1.25)).join()})`); g.addColorStop(1, `rgb(${tint.map((q) => Math.round(q * v * 0.8)).join()})`); c.fillStyle = g; c.fillRect(x, y, w, h); };
  const wallTex = (base, paint) => tex(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); paint(c, w / 4, h / 4); });
  const each = (f) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) f(i, j); };
  const stone = (c, step, a) => { for (let y = 0; y < 512; y += step) { c.fillStyle = `rgba(80,72,58,${a})`; c.fillRect(0, y, 512, 1); for (let x = hash(y) * 30; x < 512; x += 14 + 22 * hash(x + y)) { c.fillStyle = `rgba(${hash(x * y + 3) < 0.5 ? "90,80,62" : "255,252,240"},${a * 0.5})`; c.fillRect(x, y, 12 + 16 * hash(x), step); } } };
  const DARK = [58, 68, 76], T = {
    lime: wallTex("#e3ddce", (c, b, f) => { stone(c, 16, 0.12); grime(c, 512, 512, 130); each((i, j) => { const x = i * b + b * 0.24, y = j * f + f * 0.2; c.fillStyle = "#b9b09c"; c.fillRect(x - 3, y + f * 0.56, b * 0.52 + 6, 5); glass(c, x, y, b * 0.52, f * 0.56, DARK); c.fillStyle = "#e6e0d0"; c.fillRect(x + b * 0.25, y, 3, f * 0.56); c.fillRect(x, y + f * 0.2, b * 0.52, 3); }); }),
    goth: wallTex("#dad6ca", (c, b, f) => { stone(c, 9, 0.2); grime(c, 512, 512, 200, 0.07); each((i, j) => { const y = j * f + f * 0.25; c.fillStyle = "#ded8c8"; c.fillRect(i * b + b * 0.25, y - 5, b * 0.5, f * 0.55 + 10); for (const k of [0, 1]) { glass(c, i * b + b * (0.29 + 0.22 * k), y, b * 0.19, f * 0.55, DARK); c.fillStyle = "#8d8f8a"; c.fillRect(i * b + b * (0.29 + 0.22 * k), y + f * 0.26, b * 0.19, 2); } }); }),
    brick: wallTex("#94705f", (c, b, f) => { for (let y = 0; y < 512; y += 4) { c.fillStyle = `rgba(${y % 8 ? "60,30,22" : "230,200,180"},0.07)`; c.fillRect(0, y, 512, 2); } grime(c, 512, 512, 220, 0.06); each((i, j) => { const x = i * b + b * 0.27, y = j * f + f * 0.24; c.fillStyle = "#cfc5b2"; c.fillRect(x - 3, y + f * 0.5, b * 0.46 + 6, 6); c.fillRect(x - 3, y - 6, b * 0.46 + 6, 6); glass(c, x, y, b * 0.46, f * 0.5, DARK); c.fillStyle = "#e9e5da"; c.fillRect(x + b * 0.22, y, 3, f * 0.5); c.fillRect(x, y + f * 0.24, b * 0.46, 3); }); }),
    conc: wallTex("#c6c0b1", (c, b, f) => { grime(c, 512, 512, 190, 0.06); each((i, j) => { const y = j * f + f * 0.3; c.fillStyle = "rgba(60,54,44,0.25)"; c.fillRect(i * b, j * f + f * 0.92, b, 3); c.fillStyle = "rgba(60,54,44,0.4)"; c.fillRect(i * b + b * 0.16, y - 4, b * 0.68, 5); glass(c, i * b + b * 0.16, y, b * 0.68, f * 0.48, [50, 58, 64]); c.fillStyle = "#9f998b"; c.fillRect(i * b + b * 0.49, y, 4, f * 0.48); }); }),
    modern: wallTex("#d9d5c9", (c, b, f) => { grime(c, 512, 512, 70, 0.03); each((i, j) => { const y = j * f + f * 0.12; glass(c, i * b + b * 0.1, y, b * 0.8, f * 0.72, [84, 112, 126]); c.fillStyle = "#c9ced0"; for (let k = 1; k < 4; k++) c.fillRect(i * b + b * (0.1 + 0.2 * k), y, 3, f * 0.72); }); }),
    house: wallTex("#f2efe8", (c, b, f) => { for (let y = 0; y < 512; y += 6) { c.fillStyle = "rgba(70,70,70,0.1)"; c.fillRect(0, y, 512, 1.5); } grime(c, 512, 512, 100, 0.04); each((i, j) => { if (hash(i * 7 + j * 3) < 0.12) return; const x = i * b + b * 0.3, y = j * f + f * 0.24; c.fillStyle = "#ffffff"; c.fillRect(x - 5, y - 5, b * 0.38 + 10, f * 0.5 + 10); glass(c, x, y, b * 0.38, f * 0.5, DARK); c.fillStyle = "#f6f6f2"; c.fillRect(x, y + f * 0.24, b * 0.38, 4); }); }),
    curtain: wallTex("#6d8fa0", (c, b, f) => { each((i, j) => { for (let k = 0; k < 2; k++) glass(c, i * b + k * b / 2 + 2, j * f + f * 0.17, b / 2 - 4, f * 0.83, [84, 128, 148]); c.fillStyle = "#dfe6e8"; c.fillRect(i * b, j * f, b, f * 0.12); c.fillStyle = "#93a9b2"; c.fillRect(i * b, j * f + f * 0.12, b, 5); }); }),
    hub: wallTex("#5f93a6", (c, b, f) => { each((i, j) => { for (let k = 0; k < 3; k++) { const x = i * b + k * b / 3, v = 0.88 + 0.22 * hash(i * 3.3 + j * 7.1 + k * 1.9), g = c.createLinearGradient(0, j * f, 0, j * f + f); g.addColorStop(0, `rgb(${[126, 176, 194].map((q) => Math.round(q * v)).join()})`); g.addColorStop(1, `rgb(${[78, 132, 156].map((q) => Math.round(q * v)).join()})`); c.fillStyle = g; c.fillRect(x, j * f, b / 3 + 1, f); c.fillStyle = "rgba(38,66,80,0.75)"; c.fillRect(x, j * f, 2, f); } c.fillStyle = "rgba(200,222,228,0.55)"; c.fillRect(i * b, j * f + f * 0.9, b, f * 0.1); c.fillStyle = "rgba(38,66,80,0.6)"; c.fillRect(i * b, j * f + f * 0.88, b, 2); }); }),
    rib: wallTex("#cfc2a3", (c, b, f) => { grime(c, 512, 512, 120, 0.05); each((i, j) => { c.fillStyle = "#3d4549"; c.fillRect(i * b + b * 0.4, 0, b * 0.2, 512); c.fillStyle = "#b9ad90"; c.fillRect(i * b + b * 0.38, j * f + f * 0.86, b * 0.24, f * 0.14); }); }),
  };
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, vertexColors: true, ...o });
  const speck = (base, n, a) => tex(256, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.5 ? `rgba(30,34,20,${a})` : `rgba(255,255,240,${a})`; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 5, 1 + rnd() * 5); } });
  const field = (w, h, draw) => mat({ map: tex(w, h, draw), vertexColors: false });
  const M = {
    lime: mat({ map: T.lime }), goth: mat({ map: T.goth }), brick: mat({ map: T.brick }), conc: mat({ map: T.conc }), modern: mat({ map: T.modern, roughness: 0.6 }), house: mat({ map: T.house }), curtain: mat({ map: T.curtain, roughness: 0.5, metalness: 0.1 }), rib: mat({ map: T.rib }), hub: mat({ map: T.hub, roughness: 0.45, metalness: 0.1 }),
    plain: mat({ map: tex(256, 256, (c) => { c.fillStyle = "#fbfaf6"; c.fillRect(0, 0, 256, 256); stone(c, 8, 0.13); grime(c, 256, 256, 60, 0.05); }) }), roof: mat({ map: speck("#f2f2f0", 700, 0.05), roughness: 0.95 }), pitch: mat({ map: tex(128, 128, (c, w, h) => { c.fillStyle = "#f0f0ee"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect(0, y, w, 1.5); for (let x = 0; x < w; x += 12) { c.fillStyle = `rgba(${rnd() < 0.5 ? "0,0,0" : "255,255,255"},${0.1 * rnd()})`; c.fillRect(x, y, 12, 8); } } }), side: THREE.DoubleSide }),
    sash: mat({ roughness: 0.7, vertexColors: false, map: tex(64, 128, (c) => { c.fillStyle = "#e9e2d2"; c.fillRect(0, 0, 64, 128); glass(c, 9, 12, 46, 108, DARK); c.fillStyle = "#c9c6ba"; c.fillRect(31, 12, 2, 108); c.fillRect(9, 64, 46, 4); c.fillStyle = "#b9b19e"; c.fillRect(4, 120, 56, 8); }) }),
    dark: mat({ color: 0x2f3a42, roughness: 0.5, vertexColors: false }), metal: mat({ roughness: 0.55, metalness: 0.15 }),
    lawn: mat({ map: speck("#7f9a5c", 1500, 0.06), roughness: 1 }), paved: mat({ map: speck("#ffffff", 900, 0.05), roughness: 0.95 }), rock: mat({ roughness: 0.95 }), water: mat({ color: 0x4f8f96, roughness: 0.5, metalness: 0.05, vertexColors: false }),
  };

  /* ---- a batch of triangles per material ---- */
  const bins = new Map(), C = new THREE.Color(), bin = (m) => { if (!bins.has(m)) bins.set(m, { p: [], n: [], u: [], c: [], i: [] }); return bins.get(m); };
  const WHITE = [1, 1, 1], rgb = (h, k = 1) => { C.set(h); return [C.r * k, C.g * k, C.b * k]; };
  const poly = (m, pts, uvs, col = WHITE) => {                      // a flat convex face, its points anticlockwise seen from outside
    const b = bin(m), k = b.p.length / 3, [a, q, r] = pts, e = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], l = pts.length > 3 ? pts[3] : r, f = [r[0] - a[0] || 0, r[1] - a[1], r[2] - a[2]]; let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const d = Math.hypot(...n) || 1; n = n.map((v) => v / d);
    pts.forEach((p, j) => { b.p.push(...p); b.n.push(...n); b.u.push(...(uvs ? uvs[j] : [(p[0] + p[2] * 0.3) / 6, (p[1] + p[2]) / 6])); b.c.push(...col); }); for (let j = 1; j + 1 < pts.length; j++) b.i.push(k, k + j, k + j + 1);
  };
  const pts = (r) => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i], r[i + 1]]); return o; };
  const areaOf = (q) => q.reduce((a, p, i) => { const r = q[(i + 1) % q.length]; return a + p[0] * r[1] - r[0] * p[1]; }, 0) / 2;
  const turned = (q, pos) => (areaOf(q) > 0) === pos ? q : [...q].reverse();   // pos: area > 0 in (x, z), which is clockwise from above... outer rings are kept so
  const cap = (m, rings, y, col = WHITE, s = 8) => {                // a level surface facing up: rings are lists of [x, z], the first the outline
    const b = bin(m), v = rings.map((r) => r.map((p) => new THREE.Vector2(p[0], p[1]))), k = b.p.length / 3, all = v.flat(), t = THREE.ShapeUtils.triangulateShape(v[0], v.slice(1));
    for (const p of all) { b.p.push(p.x, y, p.y); b.n.push(0, 1, 0); b.u.push(p.x / s, p.y / s); b.c.push(...col); }
    for (const [x, q, r] of t) { const A = all[x], B = all[q], E = all[r]; (B.x - A.x) * (E.y - A.y) - (B.y - A.y) * (E.x - A.x) > 0 ? b.i.push(k + x, k + r, k + q) : b.i.push(k + x, k + q, k + r); }
  };
  // walls round a ring (outline: area > 0; hole: area < 0), outside on its right; floors scaled so a whole number fits under `top`
  const walls = (m, q, y0, y1, col, { top = y1, bay = 3.2, fl = 3.7, start = null, pick = null, plainUnder = 1.7 } = {}) => {
    const k = Math.max(1, Math.round(top / fl)) * 3.6 / top / FH;
    q.forEach((a, i) => { const b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.03) return; const lo = start ? start(a, b) : y0; if (y1 - lo < 0.05) return; const u = L < plainUnder ? 0.22 * L / BW : Math.max(1, Math.round(L / bay)) * 3.2 / BW, mm = pick ? pick(a, b, L) || m : m, sh = 0.97 + 0.05 * hash(a[0] + b[1]), cc = mm === m ? col.map((v) => v * sh) : WHITE;
      poly(mm, [[b[0], lo, b[1]], [a[0], lo, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]]], [[u, lo * k], [0, lo * k], [0, y1 * k], [u, y1 * k]], cc); });
  };
  const inset = (q, d) => q.map((p, i) => { const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], n = (s, t) => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1; return [-(t[1] - s[1]) / l, (t[0] - s[0]) / l]; }, u = n(a, p), v = n(p, b), c = Math.max(0.35, 1 + u[0] * v[0] + u[1] * v[1]); return [p[0] + d * (u[0] + v[0]) / c, p[1] + d * (u[1] + v[1]) / c]; });
  const box = (m, x, y0, z, w, h, d, a = 0, col = WHITE, lid = m) => { const c = Math.cos(a), s = Math.sin(a), q = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [x + u * c - v * s, z + u * s + v * c]); walls(m, q, y0, y0 + h, col, { plainUnder: 99 }); cap(lid, [q], y0 + h, col); return q; };
  const cone = (m, x, y0, z, r, h, n, a = 0, col = WHITE, r1 = 0) => { const P = (i, q, y) => [x + q * Math.cos(a + i * 2 * Math.PI / n), y, z + q * Math.sin(a + i * 2 * Math.PI / n)]; for (let i = 0; i < n; i++) poly(m, r1 ? [P(i + 1, r, y0), P(i, r, y0), P(i, r1, y0 + h), P(i + 1, r1, y0 + h)] : [P(i + 1, r, y0), P(i, r, y0), [x, y0 + h, z]], null, col); if (r1) cap(m, [Array.from({ length: n }, (_, i) => { const p = P(i, r1, 0); return [p[0], p[2]]; })], y0 + h, col); };

  // a pitched roof over a turned rectangle: [x, z, angle, half length, half width, eave, ridge, hipped at the start, at the end]
  const pitched = ([x, z, a, L, W, e, r, h0, h1], wall, wcol, col, base = e, over = 0.35) => {
    const c = Math.cos(a), s = Math.sin(a), P = (u, v, y) => [x + u * c - v * s, y, z + u * s + v * c], k = (r - e) / W, W1 = W + over, L1 = L + over, e1 = e - over * k, hip = Math.min(W * 0.9, L * 0.95), u0 = h0 ? -L1 + hip : -L1, u1 = h1 ? L1 - hip : L1, sl = Math.hypot(W1, r - e1) / 3;
    if (e - base > 0.15) walls(wall, [[-L, -W], [L, -W], [L, W], [-L, W]].map(([u, v]) => { const p = P(u, v, 0); return [p[0], p[2]]; }), base, e, wcol, { top: e });
    poly(M.pitch, [P(-L1, W1, e1), P(L1, W1, e1), P(u1, 0, r), P(u0, 0, r)], [[-L1 / 3, 0], [L1 / 3, 0], [u1 / 3, sl], [u0 / 3, sl]], col);
    poly(M.pitch, [P(L1, -W1, e1), P(-L1, -W1, e1), P(u0, 0, r), P(u1, 0, r)], [[-L1 / 3, 0], [L1 / 3, 0], [-u0 / 3, sl], [-u1 / 3, sl]], col);
    for (const [h, t, u] of [[h0, -1, u0], [h1, 1, u1]]) if (h) poly(M.pitch, t > 0 ? [P(L1, W1, e1), P(L1, -W1, e1), P(u, 0, r)] : [P(-L1, -W1, e1), P(-L1, W1, e1), P(u, 0, r)], [[0, 0], [W1 * 2 / 3, 0], [W1 / 3, sl]], col.map((v) => v * 0.94));
      else { const q = L - 0.02; poly(wall, t > 0 ? [P(q, W, e), P(q, -W, e), P(q, 0, r - 0.05)] : [P(-q, -W, e), P(-q, W, e), P(-q, 0, r - 0.05)], [[0, 0.02], [0.05, 0.02], [0.025, 0.04]], wcol); }
    return P;
  };

  /* ---- the buildings ---- */
  const TINT = { lime: [0xffffff, 0xf3ead9, 0xefeee9], goth: [0xffffff, 0xf4eddc, 0xe9e6de], brick: [0xffffff, 0xe9dccf, 0xffeeda, 0xddd0c6], conc: [0xffffff, 0xf2ecdf], modern: [0xffffff, 0xf0ead8], house: [0xefe6cf, 0xc9b79a, 0xb5695a, 0xe8e8e4, 0xa9b0a6, 0xa5604e, 0xd8c9a8] };
  const byHand = {};
  for (const b of D.buildings) {
    const h0 = hash(b.i % 997), rings = b.o.map((r, i) => turned(pts(r), i === 0)), q = rings[0], A = areaOf(q); byHand[b.hand] = { b, rings }; if (b.hand && b.hand !== "deering") continue;
    const m = b.i === 42702830 ? M.rib : M[b.w], col = rgb(TINT[b.w][Math.floor(h0 * TINT[b.w].length)]), top = Math.max(...b.l.map((l) => l[0])); let prev = 0, below = [];
    const garage = [275854338].includes(b.i), south = b.i === 275849772, pick = south ? (p, r, L) => (Math.abs(r[0] - p[0]) > 0.75 * L && L > 7 ? M.curtain : null) : null, levels = b.hand === "deering" ? [[14.1, 0xd5d4cc, [[[10.2, 287.66, 42.87, 288.3, 41.82, 297.67, 41.39, 319.91, 42.42, 329.8, 10.2, 329.4]]]], [18.9, 0xc4c6c1, [[[29.8, 300.9, 35.9, 300.9, 35.9, 319, 29.8, 319]]]]] : b.l;
    for (const [y, rc, parts] of levels) {
      const on = (p, r) => { const mx = (p[0] + r[0]) / 2, mz = (p[1] + r[1]) / 2; return below.some((g) => g.some((s, i) => { const t = g[(i + 1) % g.length], dx = t[0] - s[0], dz = t[1] - s[1], l = dx * dx + dz * dz || 1, u = Math.min(1, Math.max(0, ((mx - s[0]) * dx + (mz - s[1]) * dz) / l)); return Math.hypot(mx - s[0] - u * dx, mz - s[1] - u * dz) < 0.22; })); };
      const from = prev, next = [], rim = b.p ? 0 : A > 120 ? 0.45 : 0.25;
      for (const pr of parts) {
        const R = pr.map((r, i) => turned(pts(r), i === 0)); next.push(...R);
        for (const r of R) walls(m, r, from, y, col, { top, fl: garage ? 3.1 : 3.7, start: from ? (p, t) => (on(p, t) ? from : from - 0.5) : null, pick });
        if (b.p) { cap(M.roof, R, y, rgb(rc)); continue; }
        const I = R.map((r) => inset(r, 0.38)), trim = col.map((v) => v * (b.w === "brick" ? 0.78 : 0.8));
        R.forEach((r, n) => r.forEach((p, i) => { const j = (i + 1) % r.length, t = r[j], a = I[n][i], c = I[n][j]; if (Math.hypot(t[0] - p[0], t[1] - p[1]) < 0.9) return; poly(M.plain, [[p[0], y, p[1]], [a[0], y, a[1]], [c[0], y, c[1]], [t[0], y, t[1]]], null, trim); poly(M.plain, [[a[0], y - rim, a[1]], [c[0], y - rim, c[1]], [c[0], y, c[1]], [a[0], y, a[1]]], null, trim); }));
        cap(M.roof, I, y - rim, rgb(rc));
        const ar = areaOf(R[0]); if (ar > 260 && !garage) { const o = R[0], n = Math.min(4, 1 + Math.floor(ar / 700)); for (let k = 0, tries = 0; k < n && tries < 24; tries++) { const i = Math.floor(rnd() * o.length), j = Math.floor(rnd() * o.length), u = 0.3 + 0.4 * rnd(), x = o[i][0] * u + o[j][0] * (1 - u), z = o[i][1] * u + o[j][1] * (1 - u); if (!inside(x, z, o) || o.some((p) => Math.hypot(p[0] - x, p[1] - z) < 4) || b.l.some((l) => l[0] > y && l[2].some((g) => inside(x, z, pts(g[0]), 3)))) continue; k++; box(M.metal, x, y - rim, z, 2.4 + 3 * rnd(), 1.3 + rnd(), 2 + 1.6 * rnd(), Math.atan2(o[1][1] - o[0][1], o[1][0] - o[0][0]), rgb(0xb9bcba, 0.85 + 0.25 * rnd())); } }
      }
      prev = y; below = next;
    }
    if (b.p) {
      const rc = rgb(b.c, 0.92 + 0.16 * h0), base = b.l[0][0];
      b.p.forEach((r, k) => { const R = [...r]; R[6] -= 0.013 * k; const P = pitched(R, m, col, rc, base), [, , a, L, W, e, rg] = R; if (["goth", "house", "lime"].includes(b.w) && L > 5 && W > 3.2) {
        for (let u = -L + 4; u < L - 3.5; u += 5.2) for (const s of [-1, 1]) { if (hash(u * 3 + b.i % 89 + s) < 0.4) continue; const v = s * W * 0.62, p = P(u, v, 0), y = e + (rg - e) * 0.3; if (rg - e < 2.6) continue; pitched([p[0], p[2], a + s * Math.PI / 2, W * 0.26, 0.85, y + 1.15, y + 2, 0, 0], M.plain, col, rc, y - 0.3, 0.12); }   // dormers
        const p = P(L * (h0 < 0.5 ? 0.72 : -0.72), W * 0.25, 0); box(M.plain, p[0], e, p[2], 1.1, rg - e + 1.5, 0.8, a, b.w === "house" ? rgb(0x8f5a48) : rgb(0xbdb6a4)); } });
    }
  }
  function inside(x, z, r, pad = 0) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; if (pad && Math.hypot(a[0] - x, a[1] - z) < pad) return true; } return c; }

  const STONE = rgb(0xece7da), PALE = rgb(0xeee8da), SLATE = rgb(0x6f767c);
  const lancet = (x, z, a, y0, w, h, m = M.dark) => { const c = Math.cos(a), s = Math.sin(a), P = (u, y) => [x + u * c, y, z + u * s], N = 4, o = [P(-w / 2, y0), P(w / 2, y0)], r = w * 0.9; for (let i = 0; i <= N; i++) { const t = i / N; o.push(P(w / 2 - w / 2 * (1 - Math.cos(t * 1.2)) / (1 - Math.cos(1.2)), y0 + h - r + r * Math.sin(t * 1.2) / Math.sin(1.2))); } for (let i = N - 1; i >= 0; i--) { const t = i / N; o.push(P(-w / 2 + w / 2 * (1 - Math.cos(t * 1.2)) / (1 - Math.cos(1.2)), y0 + h - r + r * Math.sin(t * 1.2) / Math.sin(1.2))); } poly(m, o, null, WHITE); };   // a pointed window; its face looks toward (-sin a, cos a)

  /* ---- University Hall, 1869: Gothic, its clock tower at the south-west corner, a turret at the south-east ---- */
  {
    const { rings } = byHand.hall, a = HALL_A, at = hallAt, E = 16, WALL = rgb(0xf6f1e4), TRIM = rgb(0xe4dccb), GREEN = rgb(0x7fa08c);   // at(u, v): u along the long way (north), v across it (+ east)
    walls(M.plain, rings[0], 0, E, WALL, { plainUnder: 99 }); walls(M.plain, inset(rings[0], -0.16), 0, 1.9, TRIM, { plainUnder: 99 }); { const o = inset(rings[0], -0.16); o.forEach((p, i) => { const j = (i + 1) % o.length, r = rings[0]; poly(M.plain, [[p[0], 1.9, p[1]], [r[i][0], 1.9, r[i][1]], [r[j][0], 1.9, r[j][1]], [o[j][0], 1.9, o[j][1]]], null, TRIM); }); }
    const bx = (m, u, v, y0, w, h, d, col, t = 0) => { const p = at(u, v); box(m, p[0], y0, p[1], w, h, d, a + t, col); };
    const roof = (u, v, turn, L, W, e, r, base = E, over = 0.2, col = WALL) => { const p = at(u, v); pitched([p[0], p[1], a + turn, L, W, e, r, 0, 0], M.plain, col, SLATE, base, over); };
    // a wall's own frame: c a point on it, o its outward direction, s metres to the right as seen from outside, d metres out
    const on = (c, o, s, y, d = 0) => { const p = at(c[0] + o[1] * s + o[0] * d, c[1] - o[0] * s + o[1] * d); return [p[0], y, p[1]]; };
    const front = (c, o, W, e, r) => { const q = [[-W, e], [W, e], [W, e + 0.9], [0.55, r + 0.8], [-0.55, r + 0.8], [-W, e + 0.9]], F = (i, d) => on(c, o, q[i][0], q[i][1], d); poly(M.plain, q.map((_, i) => F(i, 0.1)), null, WALL); poly(M.plain, q.map((_, i) => F(5 - i, -0.5)), null, WALL); for (let i = 1; i < 5; i++) { poly(M.plain, [F(i, 0.3), F(i, -0.5), F(i + 1, -0.5), F(i + 1, 0.3)], null, TRIM); poly(M.plain, [on(c, o, q[i][0], q[i][1] - 0.32, 0.3), F(i, 0.3), F(i + 1, 0.3), on(c, o, q[i + 1][0], q[i + 1][1] - 0.32, 0.3)], null, TRIM); }
      const p = [c[0] - o[0] * 0.15, c[1] - o[1] * 0.15], t = o[0] ? Math.PI / 2 : 0; bx(M.plain, ...p, r + 0.8, 0.9, 0.9, 0.7, TRIM, t); bx(M.plain, ...p, r + 1.7, 0.5, 0.7, 0.5, TRIM, t); };
    const sash = (c, o, s, y, w, h) => poly(M.sash, [on(c, o, s - w / 2, y, 0.07), on(c, o, s + w / 2, y, 0.07), on(c, o, s + w / 2, y + h, 0.07), on(c, o, s - w / 2, y + h, 0.07)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    const arch = (c, o, s, y, w, h, d = 0.18, hood = 1.5) => { const n = on([0, 0], o, 0, 0, 1), z = at(0, 0), g = Math.atan2(-(n[0] - z[0]), n[2] - z[1]), p = on(c, o, s, 0, d), q = on(c, o, s, 0, d + 0.05); if (hood) { const P = [[-w * hood / 2, y - 0.2], [w * hood / 2, y - 0.2], [w * hood / 2, y + h - w * 0.55], [0, y + h + 0.45], [-w * hood / 2, y + h - w * 0.55]]; poly(M.plain, P.map(([k, l]) => on(c, o, k + s, l, d)), null, TRIM); } lancet(q[0], q[2], g, y, w, h); return p; };
    const rows = (c, o, list, w = 1.35) => { for (const s of list) { sash(c, o, s, 3.1, w, 3.2); sash(c, o, s, 7.7, w, 2.9); sash(c, o, s, 12, w, 2.7); const p = [[s - w / 2, 0.4], [s + w / 2, 0.4], [s + w / 2, 1.5], [s - w / 2, 1.5]]; poly(M.dark, p.map(([k, y]) => on(c, o, k, y, 0.21)), null); } };
    const WEST = [0, -1], EAST = [0, 1], NORTH = [1, 0], SOUTH = [-1, 0];

    // roofs: the south wing, the north wing, the long middle; then the tower's cross gables
    roof(-10.75, 3.65, Math.PI / 2, 11.6, 4.85, E, 24.2); roof(11.8, 3.55, Math.PI / 2, 10.5, 4.4, E, 23.4); roof(0.75, 3.9, 0, 9.5, 9.4, 17.2, 24.1); roof(-10.75, -3.55, 0, 4.5, 3.95, E + 0.4, 23.9);
    front([-10.75, -8.3], WEST, 4.85, E, 24.2); front([-10.75, 15.6], EAST, 4.85, E, 24.2); front([11.8, -7.3], WEST, 4.4, E, 23.4); front([11.8, 14.4], EAST, 4.4, E, 23.4); front([-15.6, -3.9], SOUTH, 4.4, E, 23.9); front([-5.9, -3.9], NORTH, 4.4, E, 23.9);
    roof(0.5, -3.2, Math.PI / 2, 2.7, 2.3, 17.4, 20.9); front([0.5, -6.1], WEST, 2.3, 16, 20.6); roof(0.5, 11.2, Math.PI / 2, 2.1, 2.3, 17.4, 20.9); front([0.5, 13.3], EAST, 2.3, 16, 20.6);

    // windows (west, north and east from the photos; the south side and the middle of the back assumed)
    rows([-10.75, -8.3], WEST, [0], 2.1); rows([11.8, -7.3], WEST, [-1.55, 1.55]); rows([0.75, -5.5], WEST, [-4.7, 4.7]); for (const s of [-0.95, 0.95]) { sash([0.5, -6.1], WEST, s, 7.9, 1.1, 2.7); sash([0.5, -6.1], WEST, s, 12, 1.1, 2.6); }
    rows([16.2, 3.55], NORTH, [-8.6, -4.8, -1.2, 1.2, 8]); rows([-15.6, 3.65], SOUTH, [-9.3, -5.8, -2.2, 1.6, 7.6]); rows([11.8, 14.4], EAST, [-1.6, 1.6]); rows([-10.75, 15.6], EAST, [-0.6, 2.4]); rows([0.75, 13.3], EAST, [-4.8, 0.2, 4.8]);
    for (const [c, o, k] of [[[-10.75, -8.3], WEST, [0]], [[-10.75, 15.6], EAST, [-0.95, 0.95]], [[11.8, -7.3], WEST, [-0.95, 0.95]], [[11.8, 14.4], EAST, [-0.95, 0.95]], [[-15.6, -3.9], SOUTH, [0]], [[0.5, -6.1], WEST, [0]], [[0.5, 13.3], EAST, [0]]]) for (const s of k) arch(c, o, s, 16.5, 1, 2.5);
    for (const [c, o] of [[[-10.75, -8.3], WEST], [[11.8, -7.3], WEST], [[11.8, 14.4], EAST]]) arch(c, o, 0, 20.7, 0.7, 1.1, 0.1, 0);

    // dormers: tall stone gablets just inside the eaves
    const dormer = (u, v, o, e = 19) => { roof(u - o[0] * 1.9, v - o[1] * 1.9, o[0] ? 0 : Math.PI / 2, 1.3, 0.75, e, e + 2.1, 16.6, 0.12); arch([u - o[0] * 0.6, v - o[1] * 0.6], o, 0, 17.5, 0.75, 1.9, 0.02, 0); };
    for (const v of [10, 6.3, 1.7, -5]) dormer(16.2, v, NORTH); for (const v of [11, 7, 3]) dormer(-15.6, v, SOUTH); for (const u of [-3.7, 4.9]) { dormer(u, -5.5, WEST, 19.6); dormer(u, 13.3, EAST, 19.6); }

    // the front door and its steps
    { const c = [0.5, -6.1], P = [[-2, 2], [2, 2], [2, 4.9], [1.5, 6.1], [0, 7.3], [-1.5, 6.1], [-2, 4.9]]; poly(M.plain, P.map(([s, y]) => on(c, WEST, s, y, 0.12)), null, TRIM); arch(c, WEST, 0, 2, 2.7, 4.6, 0.15, 0); poly(M.metal, [[-1.05, 2], [1.05, 2], [1.05, 4.3], [-1.05, 4.3]].map(([s, y]) => on(c, WEST, s, y, 0.26)), null, rgb(0xa08b66)); for (let i = 0; i < 6; i++) bx(M.plain, 0.5, -6.3 - (3.6 - i * 0.55) / 2, i / 3, 5 - i * 0.12, 1 / 3, 3.6 - i * 0.55, TRIM); }

    // chimneys: one outside the north wall, two long ones astride the middle roof
    bx(M.plain, 16.7, -1, 0, 1.3, 17, 2, WALL); bx(M.plain, 16.6, -1, 17, 1.1, 9.2, 1.4, WALL); bx(M.plain, 16.6, -1, 26.2, 1.5, 0.6, 1.8, TRIM);
    for (const [u, h] of [[-6.2, 28.2], [7, 27.4]]) { bx(M.plain, u, 3.6, 19, 1.2, h - 19, 4, WALL); bx(M.plain, u, 3.6, h, 1.5, 0.45, 4.3, TRIM); }

    // the tower's steep slate roof, its clocks, the belfry and the spire; stone pinnacles at the front corners
    const t = at(-10.75, -3.78), Q = a + Math.PI / 4, R2 = Math.SQRT2; cone(M.pitch, t[0], 18, t[1], 4.45 * R2, 13.2, 4, Q, SLATE, 1.25 * R2); box(M.plain, t[0], 31.2, t[1], 3, 0.35, 3, a, GREEN); box(M.pitch, t[0], 31.55, t[1], 2.1, 3.4, 2.1, a, rgb(0x8b8d84)); cone(M.pitch, t[0], 34.9, t[1], 1.45, 8.9, 8, a + Math.PI / 8, SLATE); cone(M.plain, t[0], 42.9, t[1], 0.32, 2.7, 6, 0, GREEN, 0.2); box(M.plain, t[0], 44.2, t[1], 1, 0.3, 0.3, a, GREEN);
    for (const s of [0, 1]) box(M.pitch, t[0], 28.6, t[1], 3.9, 2.6, 2.3, a + s * Math.PI / 2, SLATE);
    for (let s = 0; s < 4; s++) { const g = a + s * Math.PI / 2, c = Math.cos(g), d = Math.sin(g), to = (k, n = 0) => [t[0] + c * k - d * n, t[1] + d * k + c * n]; { const p = to(1.97); clock(p[0], 29.9, p[1], g, 0.98); } for (const n of [-0.45, 0.45]) { const p = to(1.1, n); lancet(p[0], p[1], g - Math.PI / 2, 32, 0.55, 2.3); } { const p = to(0.72); pitched([p[0], p[1], g, 0.5, 0.95, 34.6, 36.6, 0, 0], M.plain, rgb(0xa9a691), SLATE, 34.6, 0.1); } { const p = to(2.5), q = to(3.42); pitched([p[0], p[1], g, 0.9, 0.62, 25.6, 27.4, 0, 0], M.plain, rgb(0xb9b6a4), SLATE, 23.4, 0.12); lancet(q[0], q[1], g - Math.PI / 2, 24, 0.6, 1.8); } }
    for (const u of [-15.5, -6]) { const p = at(u, -8.2); cone(M.plain, p[0], 13.6, p[1], 0.35, 1.2, 8, a, TRIM, 0.85); cone(M.plain, p[0], 14.8, p[1], 0.8, 5, 8, a, WALL, 0.72); cone(M.plain, p[0], 19.8, p[1], 0.8, 3.4, 8, a, TRIM, 0.2); cone(M.plain, p[0], 23.1, p[1], 0.36, 0.7, 6, a, TRIM, 0.1); }
    // the south-east turret
    { const p = at(-14.3, 15.9); cone(M.plain, p[0], 0, p[1], 1.75, 22, 8, a + Math.PI / 8, WALL, 1.6); cone(M.plain, p[0], 22, p[1], 1.8, 0.4, 8, a + Math.PI / 8, TRIM, 1.8); cone(M.plain, p[0], 22.4, p[1], 1.5, 3.4, 8, a + Math.PI / 8, WALL, 1.5); cone(M.pitch, p[0], 25.8, p[1], 1.75, 5.4, 8, a + Math.PI / 8, rgb(0x66796f)); for (let i = 0; i < 8; i++) { const g = a + i * Math.PI / 4, r = 1.5 * Math.cos(Math.PI / 8) + 0.05; lancet(p[0] + r * Math.cos(g), p[1] + r * Math.sin(g), g - Math.PI / 2, 22.8, 0.55, 2.3, M.dark); } }
  }
  function clock(x, y, z, g, r, square = false) { const c = Math.cos(g), s = Math.sin(g), D2 = (q, m, col, e) => poly(m, Array.from({ length: square ? 4 : 16 }, (_, i) => { const t = square ? Math.PI / 4 - i * Math.PI / 2 : -i * Math.PI / 8; return [x + c * e - s * q * Math.cos(t), y + q * Math.sin(t) * 1, z + s * e + c * q * Math.cos(t)]; }), null, col); D2(r, M.plain, rgb(0x3b3a36), 0.03); D2(r * 0.88, M.plain, rgb(0xf4f2ea), 0.07); for (const [t, l] of [[0.9, 0.5], [2.4, 0.75]]) { const d = [Math.cos(t), Math.sin(t)], e = 0.11, w = r * 0.06, Q = (k, o) => [x + c * e - s * (d[0] * k - d[1] * o), y + d[1] * k + d[0] * o, z + s * e + c * (d[0] * k - d[1] * o)]; poly(M.dark, [Q(0, -w), Q(0, w), Q(r * l, w), Q(r * l, -w)], null); } }

  /* ---- Deering Library, 1933: the tall reading room over the meadow, its big pointed windows and corner turrets ---- */
  {
    const q = [[-4, 277.2], [10.9, 277.4], [10.5, 340.4], [-5, 340.3]], a = Math.atan2(62.3, 0.4), y = 18.4; walls(M.plain, turned(q, true), 0, y, PALE);
    pitched([3.1, 308.8, Math.PI / 2 + 0.01, 30.8, 6.8, y - 0.9, 21.6, 1, 1], M.plain, PALE, SLATE, y - 0.9, 0); const I = inset(turned(q, true), 0.7), O = turned(q, true); O.forEach((p, i) => { const j = (i + 1) % 4; poly(M.plain, [[p[0], y, p[1]], [I[i][0], y, I[i][1]], [I[j][0], y, I[j][1]], [O[j][0], y, O[j][1]]], null, PALE); poly(M.plain, [[I[i][0], y - 1.1, I[i][1]], [I[j][0], y - 1.1, I[j][1]], [I[j][0], y, I[j][1]], [I[i][0], y, I[i][1]]], null, STONE); });
    for (const [x, z] of [[-3.9, 277.6], [10.6, 277.6], [10.3, 340], [-4.8, 340]]) { box(M.plain, x, 0, z, 2.3, 22.4, 2.3, 0, PALE); for (const u of [-0.8, 0.8]) for (const v of [-0.8, 0.8]) box(M.plain, x + u, 22.4, z + v, 0.6, 1.6, 0.6, 0, STONE); }
    for (let i = 0; i < 11; i++) { const z = 283.2 + i * 5.1, x = -4 - (z - 277.2) / 63; lancet(x - 0.06, z, Math.PI / 2, 8.2, 2.7, 8); box(M.plain, x - 0.35, 0, z - 2.55, 0.9, 16.6, 0.8, 0, STONE); if (i > 2 && i < 8 && i % 1 === 0 && Math.abs(i - 5) < 2) lancet(x - 0.08, z, Math.PI / 2, 1.5, 2.6, 3.9); else if (Math.abs(i - 5) > 1) lancet(x - 0.06, z, Math.PI / 2, 2.6, 1.7, 2.9); if (z < 286 || z > 331) lancet(10.95, z, -Math.PI / 2, 8.2, 2.7, 8); }
    for (const [z, s] of [[277.2, 1], [340.45, -1]]) lancet(3, z, s > 0 ? Math.PI : 0, 7, 5, 9.5);
    box(M.paved, -11, 0, 308.7, 11, 0.55, 17, 0, rgb(0xc9c3b4)); box(M.paved, -7.6, 0.55, 308.7, 4.6, 0.6, 15, 0, rgb(0xd0cabb));
  }

  /* ---- University Library, 1970 (Walter Netsch): three pods of ribbed concrete, round on top, over recessed glass ---- */
  {
    const q = byHand.library.rings[0], TAN = rgb(0xffffff); walls(M.rib, q, 7.2, 21.4, TAN, { top: 100, plainUnder: 0.6, bay: 3.2 }); const I = inset(q, 0.3); cap(M.roof, [q], 21.4, rgb(0xd8d6ce));
    { const b = bin(M.plain), s = b.i.length; cap(M.plain, [q], 7.2, rgb(0x9d9788)); for (let i = s; i < b.i.length; i += 3) [b.i[i], b.i[i + 1]] = [b.i[i + 1], b.i[i]]; for (let i = b.n.length - q.length * 3 + 1; i < b.n.length; i += 3) b.n[i] = -1; }
    for (const r of D.libIn) walls(M.curtain, turned(pts(r[0]), true), 0, 7.25, rgb(0x777b7c), { top: 7.2 });
    for (const [x, z] of [[114.5, 272.2], [150, 326.1], [83.3, 353]]) {
      const ring = (r, n = 40) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / n), z + r * Math.sin(i * 2 * Math.PI / n)]); walls(M.plain, ring(11.4), 21.4, 25.8, rgb(0xc9c0aa)); cap(M.roof, [ring(11.4)], 25.8, rgb(0xaaa79c)); walls(M.dark, ring(11.46), 23.9, 25, WHITE);
      for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8, c = Math.cos(t), s = Math.sin(t), k = 17.6 / Math.max(Math.abs(c), Math.abs(s)) * (Math.abs(Math.abs(c) - Math.abs(s)) < 0.1 ? 0.84 : 1); box(M.plain, x + c * k, 0, z + s * k, 0.9, 7.2, 0.9, t, PALE); poly(M.plain, [[x + c * 12.2 - s * 0.35, 21.46, z + s * 12.2 + c * 0.35], [x + c * 17.5 - s * 0.35, 21.46, z + s * 17.5 + c * 0.35], [x + c * 17.5 + s * 0.35, 21.46, z + s * 17.5 - c * 0.35], [x + c * 12.2 + s * 0.35, 21.46, z + s * 12.2 - c * 0.35]], null, STONE); }
    }
    box(M.plain, 113, 21.4, 311, 11, 2.6, 13, 0, PALE); box(M.plain, 110.5, 21.4, 318, 7.5, 9.5, 8, 0, PALE); box(M.dark, 110.5, 28.8, 318, 7.56, 1, 8.06, 0);
    const o = Array.from({ length: 8 }, (_, i) => [56 + 9.6 * Math.cos(i * Math.PI / 4 + 0.39), 325 + 9.6 * Math.sin(i * Math.PI / 4 + 0.39)]); walls(M.rib, o, 2, 13.9, TAN, { top: 100 }); cap(M.roof, [o], 13.9, rgb(0xe6e4de)); cone(M.plain, 56, 13.9, 325, 2.2, 0.8, 8, 0, STONE, 1.8);   // the Forum
  }

  /* ---- Alice Millar Chapel, 1963: a steep limestone nave, its great north window and the thin spire ---- */
  {
    { const q = [[-154, 629.3], [-135.5, 631], [-136, 637.3], [-145.3, 636.5], [-153.4, 634.8]]; walls(M.goth, turned(q, true), 0, 9, STONE, { top: 9 }); cap(M.roof, [q], 9, rgb(0xb9bab4)); }
    const a = Math.atan2(46, -3.3), N = pitched([-131.8, 614.4, a, 23.6, 6.6, 15.2, 24.2, 0, 0], M.plain, PALE, rgb(0x8b8a7c), 9, 0.25); walls(M.plain, [[-23.6, -6.6], [23.6, -6.6], [23.6, 6.6], [-23.6, 6.6]].map(([u, v]) => { const p = N(u, v, 0); return [p[0], p[2]]; }), 0, 9, PALE);
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const u = -20.5 + i * 5.1, b = N(u - 2.55, s * 7.1, 0), w = N(u, s * 6.66, 0); box(M.plain, b[0], 0, b[2], 0.9, 13.8, 1.4, a, STONE); lancet(w[0], w[2], s > 0 ? a : a + Math.PI, 3.6, 2.5, 10.2); }
    const g = N(-23.68, 0, 0), g2 = N(23.68, 0, 0); lancet(g[0], g[2], a + Math.PI / 2, 4.4, 7.2, 14); lancet(g2[0], g2[2], a - Math.PI / 2, 8, 4, 11); for (const s of [-1, 1]) { const p = N(-23.2, s * 6.7, 0); box(M.plain, p[0], 0, p[2], 2, 17, 2, a, PALE); } { const p = N(-24.6, 0, 0); box(M.plain, p[0], 0, p[2], 2.2, 4, 6, a, PALE); }
    const p = N(15.8, 0, 0); cone(M.metal, p[0], 22.6, p[2], 1.35, 4.6, 8, 0, rgb(0x5c5d58), 0.95); cone(M.metal, p[0], 27.2, p[2], 1.25, 9.8, 8, 0, rgb(0x5c5d58)); for (let i = 0; i < 4; i++) cone(M.metal, p[0] + 1.1 * Math.cos(i * Math.PI / 2), 26, p[2] + 1.1 * Math.sin(i * Math.PI / 2), 0.25, 3, 4, 0, rgb(0x4d4e4a));
  }

  /* ---- Kellogg Global Hub, 2017: stacked curves of blue glass under one sweeping roof edge, a pale top story set back ---- */
  {
    const soft = (r, n = 2) => { for (; n--;) r = r.flatMap((p, i) => { const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], cut = (e) => { const l = Math.hypot(e[0] - p[0], e[1] - p[1]), k = Math.min(0.3, 1.6 / l); return [p[0] + (e[0] - p[0]) * k, p[1] + (e[1] - p[1]) * k]; }; return [cut(a), cut(b)]; }); return r; };   // rounds the mapped corners
    const q = soft(turned(pts(D.kellogg.base[0]), true)), u = soft(turned(pts(D.kellogg.up[0]), true)), G = rgb(0xffffff), EDGE = rgb(0x8f979b), TOP = rgb(0xe9ebe9), BAND = rgb(0xd5d8d6);
    // roof heights from the 2022 LiDAR, [x, z, y]; between them the roof bends smoothly
    const blend = (list) => (x, z) => { let s = 0, t = 0; for (const [a, b, y] of list) { const w = 1 / (((x - a) ** 2 + (z - b) ** 2) ** 1.5 + 30); s += w * y; t += w; } return s / t; };
    const low = blend([[246, -212, 26], [268, -208, 26.5], [246, -188, 25], [252, -164, 24.8], [246, -132, 25], [246, -108, 24.6], [260, -99, 24.8], [272, -112, 24.4], [284, -131, 27.5], [300, -131, 29.3], [306, -112, 24.8], [326, -108, 24.6], [318, -140, 25.2], [314, -158, 24.6], [310, -174, 24.8], [332, -182, 25.6], [330, -196, 26.6], [300, -195, 29], [280, -190, 27.5]]);
    const high = blend([[258, -206, 31], [262, -190, 31.5], [266, -168, 32], [264, -148, 31], [262, -130, 29.6], [260, -112, 28.4], [274, -160, 33], [290, -180, 33], [286, -160, 32.4], [290, -145, 32.8], [306, -182, 31.6], [320, -186, 29.4], [306, -150, 31.6], [308, -130, 32], [311, -118, 29.4]]);
    const quad = (o, yo, r, yr, col, m = M.metal) => o.forEach((p, i) => { const j = (i + 1) % o.length; poly(m, [[p[0], yo(...p), p[1]], [r[i][0], yr(...r[i]), r[i][1]], [r[j][0], yr(...r[j]), r[j][1]], [o[j][0], yo(...o[j]), o[j][1]]], null, col); });   // a strip from the ring o in (or up) to the ring r
    const under = (o, r, yf, col) => o.forEach((p, i) => { const j = (i + 1) % o.length; poly(M.metal, [[p[0], yf(...p), p[1]], [o[j][0], yf(...o[j]), o[j][1]], [r[j][0], yf(...r[j]), r[j][1]], [r[i][0], yf(...r[i]), r[i][1]]], null, col); });
    const sheet = (r, yf, col) => { const b = bin(M.roof), k = b.p.length / 3; cap(M.roof, [r], 0, col); for (let i = k * 3; i < b.p.length; i += 3) b.p[i + 1] = yf(b.p[i], b.p[i + 2]); };
    const glass2 = (r, y0, yf, fl) => { let run = 0; r.forEach((p, i) => { const s = r[(i + 1) % r.length], L = Math.hypot(s[0] - p[0], s[1] - p[1]), a = run / BW, w = (run += L) / BW, k = 3.6 / fl / FH; if (L > 0.01) poly(M.hub, [[s[0], y0, s[1]], [p[0], y0, p[1]], [p[0], yf(...p), p[1]], [s[0], yf(...s), s[1]]], [[w, 0], [a, 0], [a, (yf(...p) - y0) * k], [w, (yf(...s) - y0) * k]], G); }); };   // the panes run on round the curves
    const at0 = (y) => () => y, I = (d) => inset(q, d), a = I(1), r1 = I(1.9), t = I(1.1), rim = I(-0.7), lowU = (x, z) => low(x, z) - 0.75;
    cap(M.paved, [q], -0.02, rgb(0xc9c4b6)); glass2(a, 0, at0(4.7), 4.7); under(q, a, at0(4.7), BAND); quad(q, at0(4.7), q, at0(5.9), BAND); quad(q, at0(5.9), r1, at0(5.9), BAND);          // the ground floor and the pale band over it
    glass2(r1, 5.9, at0(10.3), 4.4); under(q, r1, at0(10.3), EDGE); glass2(q, 10.3, at0(21), 3.57); quad(q, at0(21), t, at0(21), BAND);                    // a floor set back, then three that lean out over it
    glass2(t, 21, lowU, 3.6); under(rim, t, lowU, rgb(0xb4babb)); quad(rim, lowU, rim, low, EDGE); sheet(rim, low, TOP);                                   // the top floor and the sweeping edge
    const o = inset(u, -0.5), hi = (x, z) => high(x, z) - 0.4; quad(u, () => 23.5, u, hi, rgb(0xe3eaea), M.roof); under(o, u, hi, EDGE); quad(o, hi, o, high, rgb(0xc3c9ca)); sheet(o, high, TOP);
    for (let i = 0; i < u.length; i++) { const p = u[i], s = u[(i + 1) % u.length], L = Math.hypot(s[0] - p[0], s[1] - p[1]), n = [(s[1] - p[1]) / L * 0.05, -(s[0] - p[0]) / L * 0.05]; for (let k = 1.5; k < L - 0.4; k += 3) { const P = (e) => [p[0] + (s[0] - p[0]) * e / L + n[0], p[1] + (s[1] - p[1]) * e / L + n[1]], A = P(k), B = P(k + 0.14); poly(M.metal, [[B[0], 24, B[1]], [A[0], 24, A[1]], [A[0], hi(...A), A[1]], [B[0], hi(...B), B[1]]], null, rgb(0xa9b4b7)); } }   // the pale story's joints (spacing assumed)
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) cone(M.metal, 281.2 + i * 4.7, 32.2, -168.4 + j * 2.9, 0.95, 3.4, 8, 0, rgb(0x9aa0a2), 0.8);
    for (const k of [0, 1.1]) cone(M.metal, 302.6 + k, 31, -149, 0.3, 6, 6, 0, rgb(0xc4c9ca), 0.3);
  }

  /* ---- Dearborn Observatory, 1889: rough limestone and its silver dome ---- */
  {
    const q = byHand.dearborn.rings[0]; walls(M.goth, q, 0, 6.6, STONE, { top: 6.6 }); cap(M.roof, [q], 6.6, rgb(0x8a8c88)); pitched([33.2, -79.6, Math.PI / 2, 8.3, 8.1, 6.6, 11, 0, 1], M.goth, STONE, rgb(0x8f9896), 6.6, 0.25); pitched([41.5, -69.7, 0, 5, 6.2, 6.6, 9.8, 0, 1], M.goth, STONE, rgb(0x8f9896), 6.6, 0.25);
    const X = 31, Z = -69.3, n = 24, rr = (r, y) => Array.from({ length: n }, (_, i) => [X + r * Math.cos(i * 2 * Math.PI / n), y, Z + r * Math.sin(i * 2 * Math.PI / n)]); walls(M.goth, rr(5.9, 0).map((p) => [p[0], p[2]]), 0, 12.8, STONE, { top: 12.8, plainUnder: 0.5 }); walls(M.plain, rr(6.15, 0).map((p) => [p[0], p[2]]), 12.8, 13.4, PALE);
    for (let k = 0; k < 7; k++) { const A = rr(6 * Math.cos(k * Math.PI / 14), 13.3 + 6 * Math.sin(k * Math.PI / 14)), B2 = rr(6 * Math.cos((k + 1) * Math.PI / 14), 13.3 + 6 * Math.sin((k + 1) * Math.PI / 14)); for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = rgb(0xd3d8da, i % 2 ? 1 : 0.93); poly(M.metal, k < 6 ? [A[j], A[i], B2[i], B2[j]] : [A[j], A[i], [X, 19.3, Z]], null, i === 5 ? rgb(0x8f979b) : c); } }
  }

  /* ---- Ryan Field House: the oval roof with the university's N; solar panels beside it (both in the 2025 aerial) ---- */
  {
    const X = 242.8, Z = -446.7, n = 48, K = 6, V = []; const logo = mat({ vertexColors: false, roughness: 0.6, map: tex(1024, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#d3d8e6"); g.addColorStop(0.5, "#f1f3f8"); g.addColorStop(1, "#e2e6ef"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(90,100,130,0.35)"; c.lineWidth = 2; for (let x = 32; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } c.save(); c.translate(w / 2 + 4, h / 2); c.rotate(Math.PI / 2); c.scale(1.12, 0.94); c.fillStyle = "#15151c"; c.beginPath(); const S = [[-60, -95], [-18, -95], [26, 32], [26, -62], [12, -62], [12, -95], [66, -95], [66, -62], [56, -62], [56, 95], [20, 95], [-28, -36], [-28, 62], [-14, 62], [-14, 95], [-66, 95], [-66, 62], [-56, 62], [-56, -62], [-66, -62], [-66, -95]]; S.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.fill(); c.restore(); }) });
    const g = new THREE.BufferGeometry(), p = [], uv = [], ix = []; for (let k = 0; k <= K; k++) for (let i = 0; i <= n; i++) { const t = i * 2 * Math.PI / n, r = Math.sin((1 - k / K) * Math.PI / 2), x = r * Math.cos(t), z = r * Math.sin(t); p.push(X + 63 * x, 21.6 + 11.2 * Math.sqrt(Math.max(0, 1 - r * r)) ** 1.15, Z + 30.6 * z); uv.push(0.5 + x / 2, 0.5 - z / 2); if (k && i) { const a = k * (n + 1) + i, b = a - n - 1; ix.push(b - 1, a - 1, b, b, a - 1, a); } }
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, logo); m.name = "field-house-roof"; root.add(m);
    for (let i = 0; i < n; i++) { const t = i * 2 * Math.PI / n, s = t + 2 * Math.PI / n, O = (a, k, y) => [X + (63 + k) * Math.cos(a), y, Z + (30.6 + k) * Math.sin(a)]; poly(M.metal, [O(s, 0.9, 20.3), O(t, 0.9, 20.3), O(t, 0.9, 21.7), O(s, 0.9, 21.7)], null, rgb(0xb98f2e, 1.3)); poly(M.metal, [O(s, 0.9, 21.7), O(t, 0.9, 21.7), O(t, -0.3, 21.75), O(s, -0.3, 21.75)], null, rgb(0xf0f0ee)); }
    for (let r = 0; r < 9; r++) { const x1 = 312 + r * 2.6 + 9, z = -406 + r * 5; for (let x = 303; x < x1; x += 6.3) poly(M.dark, [[x, 20.3, z + 3.6], [x + 5.9, 20.3, z + 3.6], [x + 5.9, 21.3, z], [x, 21.3, z]], null); }
  }

  /* ---- Rebecca Crown Center's clock tower, and the crosses of the plazas ---- */
  {
    const x = -345.4, z = 648.8, a = 0.31, CC = rgb(0xc2b49a); box(M.plain, x, 0, z, 3.2, 29, 3.2, a, CC); for (const u of [-1.4, 1.4]) for (const v of [-1.4, 1.4]) { const c = Math.cos(a), s = Math.sin(a); box(M.plain, x + u * c - v * s, 0, z + u * s + v * c, 0.8, 30.2, 0.8, a, rgb(0xcfc2a8)); }
    for (let i = 0; i < 4; i++) { const g = a + i * Math.PI / 2; clock(x + 1.6 * Math.cos(g), 27, z + 1.6 * Math.sin(g), g, 1.3, true); for (const y of [20.4]) { const c = Math.cos(g), s = Math.sin(g); for (const k of [-0.45, 0.45]) poly(M.dark, [[x + 1.63 * c - s * (k - 0.22), y, z + 1.63 * s + c * (k - 0.22)], [x + 1.63 * c - s * (k - 0.22), y + 2.4, z + 1.63 * s + c * (k - 0.22)], [x + 1.63 * c - s * (k + 0.22), y + 2.4, z + 1.63 * s + c * (k + 0.22)], [x + 1.63 * c - s * (k + 0.22), y, z + 1.63 * s + c * (k + 0.22)]], null); } }
  }
  /* ---- Tech's west front: the two entrance pavilions' piers (assumed from the photos) ---- */
  for (const z of [-213, -187]) box(M.plain, -61.6, 0, z, 1.6, 20.5, 5, 0, PALE);

  /* ---- ground: pieces that never overlap ---- */
  if (ground) {
    const lay = (k, m, col, s) => { for (const r of D.ground[k]) cap(m, r.map(pts), 0, col, s); };
    lay("lawn", M.lawn, WHITE, 22); cap(M.lawn, [pts(HALL_OSM)], -0.02, WHITE, 22);   // the lawn has a hole where OpenStreetMap puts University Hall
    lay("walk", M.paved, rgb(0xc9c4b6), 5); lay("asphalt", M.paved, rgb(0x85858a), 7); lay("sand", M.paved, rgb(0xdcc9a0), 9); lay("court", M.paved, rgb(0x5f8a5e), 9);
    if (gaps) { lay("street", M.paved, rgb(0x77777b), 7); lay("ryan", M.lawn, WHITE, 22); }
    const line = (c, x, y, w, h) => { c.fillStyle = "#f4f4f0"; c.fillRect(x, y, w, h); }, F = {
      tennis: field(128, 256, (c, w, h) => { c.fillStyle = "#6c64a4"; c.fillRect(0, 0, w, h); for (const x of [14, 28, 98, 112]) line(c, x, 24, 2, 208); for (const y of [24, 74, 180, 230]) line(c, 14, y, 100, 2); line(c, 63, 74, 2, 108); c.fillStyle = "#333"; c.fillRect(8, 127, 112, 2); }),
      hockey: field(512, 820, (c, w, h) => { c.fillStyle = "#3f9272"; c.fillRect(0, 0, w, h); for (const x of [20, w - 23]) line(c, x, 20, 3, h - 40); for (const y of [20, 210, h / 2, h - 210, h - 23]) line(c, 20, y, w - 40, 3); c.strokeStyle = "#f4f4f0"; c.lineWidth = 3; for (const [y, a] of [[20, 0], [h - 20, Math.PI]]) { c.beginPath(); c.arc(w / 2, y, 120, a, a + Math.PI); c.stroke(); } }),
      foot: field(680, 1000, (c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#4d7a48" : "#56844f"; c.fillRect(0, i * h / 12, w, h / 12 + 1); } for (let i = 0; i <= 20; i++) line(c, 110, 90 + i * 41, w - 220, 2); line(c, 110, 60, 3, 880); line(c, w - 113, 60, 3, 880); c.fillStyle = "#4e2a84"; c.fillRect(110, 20, w - 220, 68); c.fillRect(110, 912, w - 220, 68); }),
    };
    const pit = (r, m) => { const q = turned(pts(r), true), l = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), k = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]); const s = l > k ? [1, 2, 3, 0] : [0, 1, 2, 3], [a, b, c, d] = s.map((i) => q[i]); poly(m, [d, c, b, a].map((p) => [p[0], 0, p[1]]), [[0, 1], [1, 1], [1, 0], [0, 0]]); };
    for (const k of ["tennis", "hockey", "foot"]) for (const r of D.pitches[k]) pit(r, F[k]); for (const r of D.pitches.ball) cap(M.paved, [pts(r)], 0, rgb(0x6f7f8c), 9); cap(M.paved, [[[351, -166], [351, -98], [424, -98], [424, -166]]], 0, rgb(0x4f7c49), 9);
    for (const r of D.decks) { const q = turned(pts(r[0]), true); walls(M.plain, q, -0.35, 0.3, PALE); cap(M.paved, [q], 0.3, rgb(0xc4beb0)); }
    // banks: the lagoon's low stone edge, and the lakefill's riprap
    const bank = (r, out, col) => { const q = pts(r); for (let i = 0; i + 1 < q.length; i++) { const a = q[i], b = q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) continue; const N = (p, n) => { const s = q[Math.max(0, n - 1)], t = q[Math.min(q.length - 1, n + 1)], k = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1; return [p[0] - (t[1] - s[1]) / k * out, -1.6, p[1] + (t[0] - s[0]) / k * out]; }, A = N(a, i), B = N(b, i + 1), f = [[a[0], 0, a[1]], [b[0], 0, b[1]], B, A]; poly(M.rock, out > 0 ? f.reverse() : f, null, col.map((v) => v * (0.9 + 0.2 * hash(i * 1.7)))); } };
    const ccw = (r) => { const q = pts(r); return areaOf([...q, q[0]]); }; bank(D.loop, ccw(D.loop) > 0 ? 1.6 : -1.6, rgb(0xa39b85)); bank(D.east, D.east.at(-1) < D.east[1] ? 5 : -5, rgb(0x9c9687));
  }
  if (water) {
    cap(M.water, [[[140, -765], [140, 790], [530, 790], [530, -765]]], -1.5);
  }

  /* ---- rocks along the lakefill ---- */
  const inst = (geo, m, list, name) => { const o = new THREE.InstancedMesh(geo, m, list.length), d = new THREE.Object3D(); list.forEach((s, i) => { d.position.set(s.x, s.y, s.z); d.rotation.set(s.a || 0, s.t || 0, 0); d.scale.set(s.sx, s.sy, s.sz); d.updateMatrix(); o.setMatrixAt(i, d.matrix); o.setColorAt(i, C.set(s.c).multiplyScalar(s.k || 1)); }); o.name = name; o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere?.(); root.add(o); return o; };
  const plainMat = (o) => new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, ...o });
  if (ground) {
    const q = pts(D.east), R = [], out = D.east.at(-1) < D.east[1] ? 1 : -1; let left = 0; for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (; left < l; left += 2.3) { const u = left / l, n = R.length, k = (0.2 + 4.6 * hash(n * 1.3)) * out, s = 0.8 + 0.9 * hash(n * 2.1); R.push({ x: a[0] + (b[0] - a[0]) * u - (b[1] - a[1]) / l * k, z: a[1] + (b[1] - a[1]) * u + (b[0] - a[0]) / l * k, y: -0.33 * Math.abs(k) + 0.25, a: 6 * hash(n), t: 6 * hash(n * 3), sx: s * 1.3, sy: s * 0.75, sz: s, c: 0xb9b2a2, k: 0.75 + 0.45 * hash(n * 5) }); } left -= l; }
    inst(new THREE.IcosahedronGeometry(1, 0), plainMat({ flatShading: true }), R, "rocks");
  }

  /* ---- trees, where the LiDAR has them ---- */
  if (trees) {
    const low = new THREE.SphereGeometry(1, 7, 4), lp = low.attributes.position; for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), y = lp.getY(i), z = lp.getZ(i), k = 0.84 + 0.3 * hash(Math.round(x * 40) + Math.round(y * 40) * 3.1 + Math.round(z * 40) * 7.7); lp.setXYZ(i, x * k, y < -0.9 ? -0.72 : y < 0 ? y * 0.85 : y * k, z * k * (y < -0.3 && y > -0.9 ? 1.12 : 1)); } low.computeVertexNormals();
    const spots = northwesternCampusTrees(NORTHWESTERN_CAMPUS_CENTRE), G = [0x6f8a48, 0x5f7c40, 0x7d9450, 0x56733c, 0x86935a], A = [], K = []; spots.forEach((s, i) => { const ch = Math.min(s.h * 0.84, s.r * 2.5); A.push({ x: s.x, z: s.z, y: s.h - ch / 2, sx: s.r * 1.12, sy: ch / 2, sz: s.r * (1.02 + 0.2 * hash(i)), t: 6 * hash(i * 1.1), c: G[Math.floor(hash(i * 2.3) * 5)], k: 0.85 + 0.3 * hash(i * 3.7) }); K.push({ x: s.x, z: s.z, y: (s.h - ch * 0.8) / 2, sx: 0.12 + s.h * 0.012, sy: s.h - ch * 0.8, sz: 0.12 + s.h * 0.012, c: 0x6b5d4a }); });
    inst(low, plainMat({}), A, "tree-crowns"); inst(new THREE.CylinderGeometry(0.8, 1.2, 1, 3, 1, true), plainMat({}), K, "tree-trunks");
  }

  for (const [m, b] of bins) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); if (m.vertexColors) g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); const o = new THREE.Mesh(g, m); o.name = Object.keys(M).find((k) => M[k] === m) || "field"; root.add(o); }
  return root;
}
