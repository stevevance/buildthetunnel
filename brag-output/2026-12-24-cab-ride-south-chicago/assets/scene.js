/*
 * The X2 from 63rd St to South Chicago (93rd), from the operator's seat: down the Metra Electric's South Chicago branch,
 * in the middle of 71st St and Exchange Ave. createRide(...).render(t) draws the film at t seconds, from t alone.
 *
 * Local metres: x east, y up, z south, from the Woodlawn to Rogers Park film's origin, so the two can be joined later.
 * Data: assets/data.js (tools/build-data.py). The ground is flat (y = 0); the track's height is above the ground beside it.
 * The test stretch, 71st St from Jeffery to Yates, is assets/stretch.js; everywhere else the buildings are still plain.
 */
import { createSurfaces } from "./surfaces.js";
import { createMotionBlur } from "./motion-blur.js";
import { cloudAt, CLOUD_LIT, CLOUD_SHADE } from "./clouds.js";
import { buildCrossTowner, TRAIN_LENGTH, FLIRT_CAB } from "../model-library/crosstowner-train/crosstowner-train.js";
import { buildStation63rd, STATION_63RD_CENTRE } from "../model-library/station-63rd/station-63rd.js";
import { buildQuantumParkSouthWorks } from "../model-library/quantum-park-south-works/quantum-park-south-works.js";
import { buildAdvocateSouthWorksHospital } from "../model-library/advocate-south-works-hospital/advocate-south-works-hospital.js";
import { buildSteelworkersParkOreWalls } from "../model-library/steelworkers-park-ore-walls/steelworkers-park-ore-walls.js";
import { buildStretch, stretchTakes } from "./stretch.js";

const FPS = 30, SHUTTER = 0.5;
const smooth = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---- a batch of coloured triangles, merged into one mesh per 300 m square, so what's out of view isn't drawn ---- */
export class Batch {
  constructor(THREE, cell = 300) { this.T = THREE; this.cell = cell; this.cells = new Map(); this.c = [1, 1, 1]; this.color = new THREE.Color(); }
  paint(hex, k = 1) { this.color.set(hex); this.c = [this.color.r * k, this.color.g * k, this.color.b * k]; return this; }
  at(x, z) { const k = Math.floor(x / this.cell) + "," + Math.floor(z / this.cell); let b = this.cells.get(k); if (!b) this.cells.set(k, b = { p: [], n: [], c: [] }); return b; }
  tri(a, b, c, n) {
    const o = this.at(a[0], a[2]);
    if (!n) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map((q) => q / l); }
    o.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { o.n.push(...n); o.c.push(...this.c); }
  }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  // a box: its middle, half sizes, and the unit vector (ux, uz) its length runs along
  box(x, y, z, hl, hh, hw, ux = 1, uz = 0, bottom = false) {
    const P = (s, t, v) => [x + ux * s * hl - uz * t * hw, y + v * hh, z + uz * s * hl + ux * t * hw];
    const f = [[P(-1, 1, 1), P(1, 1, 1), P(1, -1, 1), P(-1, -1, 1)], [P(-1, 1, -1), P(1, 1, -1), P(1, 1, 1), P(-1, 1, 1)], [P(1, -1, -1), P(-1, -1, -1), P(-1, -1, 1), P(1, -1, 1)], [P(1, 1, -1), P(1, -1, -1), P(1, -1, 1), P(1, 1, 1)], [P(-1, -1, -1), P(-1, 1, -1), P(-1, 1, 1), P(-1, -1, 1)]];
    if (bottom) f.push([P(-1, -1, -1), P(1, -1, -1), P(1, 1, -1), P(-1, 1, -1)]);
    for (const q of f) this.quad(...q);
  }
  rod(a, b, r) {                                               // a three-sided bar from a to b
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1, u = d.map((q) => q / l);
    const s = Math.abs(u[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], v = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]], m = Math.hypot(...v), w = v.map((q) => q / m), k = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const ring = (p) => [0, 1, 2].map((i) => { const t = i * 2.0944; return p.map((q, j) => q + r * (Math.cos(t) * w[j] + Math.sin(t) * k[j])); });
    const A = ring(a), B = ring(b); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; this.quad(A[i], A[j], B[j], B[i]); }
  }
  meshes(material, set = {}) {
    const T = this.T; return [...this.cells.values()].map((o) => {
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(o.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(o.n, 3)); g.setAttribute("color", new T.Float32BufferAttribute(o.c, 3));
      return Object.assign(new T.Mesh(g, material), set);
    });
  }
}

export function createRide(THREE, D, out, width, height, opts = {}) {
  const gl = document.createElement("canvas"); gl.width = width; gl.height = height;
  const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true, logarithmicDepthBuffer: true, stencil: true });
  renderer.setPixelRatio(1); renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  out.width = width; out.height = height;
  const ctx = out.getContext("2d");
  const scene = new THREE.Scene(), HAZE = new THREE.Color(0xbdd0e2);
  scene.background = HAZE.clone(); scene.fog = new THREE.FogExp2(HAZE.getHex(), 0.00017);
  const S = createSurfaces({ THREE, anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()) });
  const lit = (o = {}, grain) => { const m = new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, ...o }); return grain ? S.grain(m, grain) : m; };
  const add = (list, cast = false) => { for (const m of list) { m.castShadow = cast; m.receiveShadow = true; scene.add(m); } };
  const batch = (cell) => new Batch(THREE, cell);

  /* ---- the line ---- */
  const track = (pts) => {
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const len = cum[cum.length - 1], step = len / (pts.length - 1);
    const p = (d) => {                                            // on past either end in a straight line
      const u = Math.min(Math.max(d / step, 0), pts.length - 1.0001), i = Math.floor(u), f = u - i, a = pts[i], b = pts[i + 1], q = [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * f), o = d < 0 ? d : d > len ? d - len : 0;
      if (o) { const l = Math.hypot(b[0] - a[0], b[2] - a[2]); q[0] += (b[0] - a[0]) / l * o; q[2] += (b[2] - a[2]) / l * o; }
      return q;
    };
    const dir = (d) => { const a = p(d - 3), b = p(d + 3), l = Math.hypot(b[0] - a[0], b[2] - a[2]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / 6, (b[2] - a[2]) / l]; };
    const at = (d, side = 0, up = 0) => { const q = p(d), t = dir(d); return [q[0] - t[2] * side, q[1] + up, q[2] + t[0] * side]; };   // side: metres to the right
    const near = (x, z) => { let b = Infinity, k = 0; for (let i = 0; i < pts.length; i++) { const e = (pts[i][0] - x) ** 2 + (pts[i][2] - z) ** 2; if (e < b) { b = e; k = i; } } const t = dir(cum[k]); return { d: cum[k] + (x - pts[k][0]) * t[0] + (z - pts[k][2]) * t[2], side: -(x - pts[k][0]) * t[2] + (z - pts[k][2]) * t[0] }; };
    return { pts, len, p, dir, at, near };
  };
  const SB = track(D.sb), NB = track(D.nb);
  const gap = (d) => { const a = SB.at(d), n = NB.near(a[0], a[2]); return { d: n.d, side: -n.side }; };   // the northbound track beside it: side < 0, to its left
  const C63 = [(STATION_63RD_CENTRE[0] - D.origin[0]) * 111320 * Math.cos(D.origin[1] * Math.PI / 180), (D.origin[1] - STATION_63RD_CENTRE[1]) * 111070];
  const in63 = (x, z) => z > C63[1] - 138 && z < C63[1] + 144 && Math.abs(x - C63[0]) < 70;   // the 63rd St model's own ground

  const pairs = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };

  /* ---- light and sky ---- */
  const SUN = new THREE.Vector3(-0.62, 0.62, 0.55).normalize();   // mid-afternoon, from the southwest: on the storefronts north of 71st St
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.75); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06;
  Object.assign(sun.shadow.camera, { left: -130, right: 130, top: 130, bottom: -130, near: 10, far: 900 }); scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0xcfe0f6, 0x9a9383, 1.25));
  const sky = (() => {
    const w = 1536, h = 384, c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), im = g.createImageData(w, h);
    const col = (x) => new THREE.Color(x), haze = col(0xbdd0e2), mid = col(0x9cc1e6), top = col(0x3c7dcb), cl = col(CLOUD_LIT), cs = col(CLOUD_SHADE), q = new THREE.Color(), tl = Math.hypot(SUN.x, SUN.z);
    for (let r = 0; r < h; r++) for (let i = 0; i < w; i++) {
      const el = (1 - (r + 0.5) / h) * Math.PI / 2, y = Math.sin(el), cs2 = Math.cos(el), ph = (i + 0.5) / w * Math.PI * 2, dx = -Math.cos(ph) * cs2, dz = Math.sin(ph) * cs2;
      if (y < 0.22) q.copy(haze).lerp(mid, smooth(y / 0.22)); else q.copy(mid).lerp(top, smooth((y - 0.22) / 0.78));
      const k = cloudAt(dx, y, dz, SUN.x / tl, SUN.z / tl); if (k) { const e = cl.clone().lerp(cs, k.dark).lerp(haze, k.far); q.lerp(e, k.a); }
      const s = q.clone().convertLinearToSRGB(), o = (r * w + i) * 4; im.data[o] = s.r * 255; im.data[o + 1] = s.g * 255; im.data[o + 2] = s.b * 255; im.data[o + 3] = 255;
    }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
    const m = new THREE.Mesh(new THREE.SphereGeometry(8500, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false }));
    m.renderOrder = -10; m.frustumCulled = false; scene.add(m); return m;
  })();

  /* ---- ground, lake, parks ---- */
  const flat = (pts, y, material, holes = []) => {
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
    const m = new THREE.Mesh(g, material); m.receiveShadow = true; scene.add(m); return m;
  };
  const shore = pairs(D.shore), far = 9000;
  if (shore.length > 2) {
    const n = shore[0], s = shore[shore.length - 1];
    flat([[-far, -far + 14000], [-far, n[1] - 4000], [n[0], n[1] - 4000], ...shore, [s[0], s[1] + 5000], [-far, s[1] + 5000]], 0, S.grain(new THREE.MeshStandardMaterial({ color: 0x8d9577, roughness: 1 }), "grass"));
    const w = new THREE.Mesh(new THREE.PlaneGeometry(24000, 24000).rotateX(-Math.PI / 2), S.water({ color: 0x2f6f8c, sky: { haze: HAZE, mid: new THREE.Color(0x9cc1e6), top: new THREE.Color(0x3c7dcb) }, sun: SUN }));
    w.position.set(12000 + Math.min(...shore.map((p) => p[0])) - 50, -1.6, s[1] - 3000); scene.add(w);
  } else flat([[-far, -far], [far, -far], [far, far], [-far, far]].map(([x, z]) => [x + 4000, z + 12000]), 0, S.grain(new THREE.MeshStandardMaterial({ color: 0x8d9577, roughness: 1 }), "grass"));
  {
    const M = { park: S.grain(new THREE.MeshStandardMaterial({ color: 0x74905a, roughness: 1 }), "grass"), pitch: new THREE.MeshStandardMaterial({ color: 0x8b8a6c, roughness: 1 }), parking: S.grain(new THREE.MeshStandardMaterial({ color: 0x83827f, roughness: 1 }), "asphalt"),
      beach: S.grain(new THREE.MeshStandardMaterial({ color: 0xd9cba6, roughness: 1 }), "ground"), water: new THREE.MeshStandardMaterial({ color: 0x3d7089, roughness: 0.35 }) }, Y = { park: 0.012, beach: 0.014, pitch: 0.018, parking: 0.02, water: 0.025 };
    for (const a of D.areas) if (!(a.k === "water" && a.rel)) { const q = pairs(a.p); if (!q.some(([x, z]) => in63(x, z))) flat(q, Y[a.k], M[a.k]); }
  }

  /* ---- streets ---- */
  const ribbon = (b, q, l, r, y) => {                             // q: [x, z] points; from l metres left of them to r right
    const n = q.length, off = q.map((p, i) => { const a = q[Math.max(0, i - 1)], c = q[Math.min(n - 1, i + 1)], m = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [-(c[1] - a[1]) / m, (c[0] - a[0]) / m]; });
    const P = (i, s) => [q[i][0] + off[i][0] * s, typeof y === "function" ? y(i) : y, q[i][1] + off[i][1] * s];
    for (let i = 0; i + 1 < n; i++) if (Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]) > 0.05) b.quad(P(i, r), P(i + 1, r), P(i + 1, -l), P(i, -l));
  };
  const line71 = (n) => n === "East 71st Street" || n === "South Exchange Avenue";
  {
    const road = batch(), walk = batch(), mark = batch();
    const Y = { service: 0.03, footway: 0.055, path: 0.055, pedestrian: 0.055, cycleway: 0.055, residential: 0.04, unclassified: 0.04 };
    for (const r of D.roads) {
      const q = pairs(r.p); if (q.every(([x, z]) => in63(x, z))) continue;
      const foot = ["footway", "path", "pedestrian", "cycleway"].includes(r.k), y = r.b ? 5 : Y[r.k] ?? 0.05;
      if (foot) { if (r.f === "crossing") { mark.paint(0xd8d6cf); ribbon(mark, q, r.w / 2, r.w / 2, 0.062); } else { walk.paint(0xb9b4a8, 0.94 + 0.1 * hash(q[0][0])); ribbon(walk, q, r.w / 2, r.w / 2, y); } continue; }
      road.paint(r.k === "service" ? 0x8b8984 : 0x77777a, 0.94 + 0.1 * hash(q[0][1])); ribbon(road, q, r.w / 2, r.w / 2, y);
      if (line71(r.n) && r.k !== "service") { walk.paint(0xb9b4a8); ribbon(walk, q, r.w / 2 + 4.6, r.w / 2 + 4.6, 0.028); if (r.o) { mark.paint(0xe6e4de); ribbon(mark, q, -(r.w / 2 - 2.5), r.w / 2 - 2.35, y + 0.012); } }
      else if (["primary", "secondary", "tertiary", "trunk"].includes(r.k) && !r.o) { mark.paint(0xd9b64a); ribbon(mark, q, 0.2, -0.08, y + 0.012); ribbon(mark, q, -0.08, 0.2, y + 0.012); }
    }
    add(road.meshes(lit({}, "asphalt"))); add(walk.meshes(lit({}, "concrete"))); add(mark.meshes(lit()));
  }

  /* ---- track: ballast, ties, rails, curbs, fill, wires ---- */
  const X = D.crossings.map((d) => ({ d, w: 7.5 })), onX = (d, pad = 0) => X.some((x) => Math.abs(d - x.d) < x.w + pad);
  const STREET0 = 1395, STREET1 = 6575;                           // in the middle of 71st St and Exchange Ave, between curbs
  const TIE = [];
  {
    const bal = batch(), rail = batch(), con = batch(), pan = batch(), fill = batch();
    const isBridge = (d) => D.bridges.some(([a, b]) => d > a - 1 && d < b + 1);
    const lay = (T, d0, d1, side0) => {                           // one of the branch's two tracks
      for (let d = d0; d < d1; d += 4) {
        const a = T.at(d), e = T.at(d + 4); if (in63(a[0], a[2])) continue;
        const h = a[1], k = SB.near(a[0], a[2]).d, L = (dd, s, up) => T.at(dd, s, up);
        bal.paint(0xa39c90); const w = 2.35; bal.quad(L(d, w, -0.17), L(d + 4, w, -0.17), L(d + 4, -w, -0.17), L(d, -w, -0.17));
        if (h > 0.6) {                                            // on its fill: grassy slopes
          fill.paint(0x7f8a62); for (const s of [1, -1]) { const y0 = h - 0.17, y1 = e[1] - 0.17, A = L(d, s * w, -0.17), B = L(d + 4, s * w, -0.17), c = L(d + 4, s * (w + y1 * 1.4), 0), f = L(d, s * (w + y0 * 1.4), 0); c[1] = f[1] = 0; if (isBridge(k)) continue; s > 0 ? fill.quad(f, c, B, A) : fill.quad(A, B, c, f); }
          if (isBridge(k)) { con.paint(0x59605f); for (const s of [1, -1]) { const A = L(d, s * w, 0.5), B = L(d + 4, s * w, 0.5), c = L(d + 4, s * w, -1.3), f = L(d, s * w, -1.3); con.quad(f, c, B, A); con.quad(A, B, c, f); } con.quad(L(d, -w, -1.3), L(d + 4, -w, -1.3), L(d + 4, w, -1.3), L(d, w, -1.3)); }
        }
      }
      for (let d = d0; d < d1; d += 2) for (const s of [-0.7525, 0.7525]) {
        const a = T.at(d, s); if (in63(a[0], a[2])) continue;
        rail.paint(0xb9bcbf); rail.quad(T.at(d, s + 0.037), T.at(d + 2, s + 0.037), T.at(d + 2, s - 0.037), T.at(d, s - 0.037));
        rail.paint(0x6d4f3d); for (const k of [1, -1]) { const A = T.at(d, s + k * 0.045), B = T.at(d + 2, s + k * 0.045), c = T.at(d + 2, s + k * 0.045, -0.17), f = T.at(d, s + k * 0.045, -0.17); k > 0 ? rail.quad(f, c, B, A) : rail.quad(A, B, c, f); }
      }
      for (let d = d0; d < d1; d += 0.61) { const a = T.at(d); if (!in63(a[0], a[2]) && !onX(SB.near(a[0], a[2]).d)) TIE.push([a[0], a[1] - 0.14, a[2], T.dir(d)]); }
    };
    lay(SB, 0, SB.len); lay(NB, 0, NB.len);
    // the main line's and CN's tracks, on the fill at 63rd St's height, each with its own strip of it
    for (const o of D.tracks) {
      const q = pairs(o.p), T = track(q.map(([x, z]) => [x, 5.55, z]).flatMap((p, i, l) => { if (!i) return [p]; const a = l[i - 1], n = Math.max(1, Math.round(Math.hypot(p[0] - a[0], p[2] - a[2]) / 6)); return Array.from({ length: n }, (_, k) => [mix(a[0], p[0], (k + 1) / n), 5.55, mix(a[2], p[2], (k + 1) / n)]); }));
      for (let i = 0; i + 1 < T.pts.length; i++) {
        const a = T.pts[i], b = T.pts[i + 1]; if (in63(a[0], a[2])) continue;
        const m = SB.near(a[0], a[2]), over = SB.p(m.d)[1] < 3.2 && Math.abs(m.side) < 9 && m.d > 850, l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, nx = -(b[2] - a[2]) / l, nz = (b[0] - a[0]) / l, P = (p, s, y) => [p[0] + nx * s, y, p[2] + nz * s];
        if (m.d > 1250 && Math.abs(m.side) < 60 && !o.m) continue;
        const w = 2.7, y = 5.38; bal.paint(0xa39c90); bal.quad(P(a, w, y), P(b, w, y), P(b, -w, y), P(a, -w, y));
        if (o.b || over) { con.paint(0x59605f); for (const s of [w, -w]) { con.quad(P(a, s, 4.1), P(b, s, 4.1), P(b, s, 6), P(a, s, 6)); con.quad(P(a, s, 6), P(b, s, 6), P(b, s, 4.1), P(a, s, 4.1)); } con.quad(P(a, -w, 4.1), P(b, -w, 4.1), P(b, w, 4.1), P(a, w, 4.1)); }
        else if (m.d > 780 && Math.abs(m.side) < 17 && SB.p(m.d)[1] < 5) { con.paint(0x9c978c); for (const s of [w, -w]) { con.quad(P(a, s, 0), P(b, s, 0), P(b, s, y), P(a, s, y)); con.quad(P(a, s, y), P(b, s, y), P(b, s, 0), P(a, s, 0)); } }   // a retaining wall where our track drops beside it (assumed)
        else { fill.paint(0x7f8a62); fill.quad(P(a, w + 7, 0), P(b, w + 7, 0), P(b, w, y), P(a, w, y)); fill.quad(P(a, -w, y), P(b, -w, y), P(b, -w - 7, 0), P(a, -w - 7, 0)); }
        rail.paint(0xb9bcbf); for (const s of [-0.75, 0.75]) rail.quad(P(a, s + 0.037, 5.56), P(b, s + 0.037, 5.56), P(b, s - 0.037, 5.56), P(a, s - 0.037, 5.56));
      }
      for (let d = 0; d < T.len; d += 0.61) { const a = T.p(d); if (!in63(a[0], a[2]) && Math.hypot(a[0] - SB.p(700)[0], a[2] - SB.p(700)[2]) < 900) TIE.push([a[0], 5.41, a[2], T.dir(d)]); }
    }
    // in the street: a concrete curb down each side of the ballast, as in Steven's 2014 photos; paved over at the crossings
    for (let d = STREET0; d < STREET1; d += 4) {
      const g = gap(d), out = -g.side; if (out < 2 || out > 16) continue;
      if (!onX(d + 2)) {
        con.paint(0xc3bdaf, 0.92 + 0.14 * hash(d)); const n = gap(d + 4);
        for (const [s0, s1] of [[2.55, 2.55], [g.side - 2.55, n.side - 2.55]]) { const a = SB.at(d, s0), b = SB.at(d + 4, s1), u = [b[0] - a[0], b[2] - a[2]], l = Math.hypot(...u); con.box((a[0] + b[0]) / 2, 0.24, (a[2] + b[2]) / 2, l / 2 + 0.02, 0.26, 0.17, u[0] / l, u[1] / l); }
        bal.paint(0xa39c90); bal.quad(SB.at(d, 2.4, -0.16), SB.at(d + 4, 2.4, -0.16), SB.at(d + 4, n.side - 2.4, -0.16), SB.at(d, g.side - 2.4, -0.16));
      }
    }
    for (const x of X) {                                         // rubber panels between and beside the rails, asphalt around them
      for (let d = x.d - x.w; d < x.d + x.w - 0.1; d += x.w / 2) {
        const e = d + x.w / 2, g = gap(d).side, n = gap(e).side; if (g > -2 || g < -16) continue;
        pan.paint(0x6f6f71); pan.quad(SB.at(d, 3.2, -0.035), SB.at(e, 3.2, -0.035), SB.at(e, n - 3.2, -0.035), SB.at(d, g - 3.2, -0.035));
        pan.paint(0x3a3b3d); for (const [a, b] of [[0, 0], [g, n]]) for (const [l, r] of [[-1.35, -0.86], [-0.65, 0.65], [0.86, 1.35]]) pan.quad(SB.at(d, a + r, -0.012), SB.at(e, b + r, -0.012), SB.at(e, b + l, -0.012), SB.at(d, a + l, -0.012));
      }
    }
    add(bal.meshes(lit({}, "ballast"))); add(fill.meshes(lit({}, "grass"))); add(rail.meshes(lit({ roughness: 0.45, metalness: 0.35 }))); add(con.meshes(lit({}, "concrete")), true); add(pan.meshes(lit({}, "asphalt")));
    const g = new THREE.BoxGeometry(0.23, 0.1, 2.55), m = new THREE.MeshStandardMaterial({ color: 0x75695c, roughness: 1 }), o = new THREE.Object3D(), groups = new Map();
    for (const t of TIE) { const k = Math.floor(t[0] / 400) + "," + Math.floor(t[2] / 400); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(t); }
    for (const l of groups.values()) { const I = new THREE.InstancedMesh(g, m, l.length); l.forEach((t, i) => { o.position.set(t[0], t[1], t[2]); o.rotation.set(0, -Math.atan2(t[3][2], t[3][0]), 0); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.receiveShadow = true; I.computeBoundingSphere(); scene.add(I); }
  }
  /* the overhead: black poles between the tracks with two crossarms (Commons, 2014), a contact and a messenger wire per
     track, and feeders along the arms; portals over the main line's fill */
  const poles = [];
  {
    const b = batch(), w = batch(400), GREY = 0x34383a;
    let last = null;
    for (let d = 10; d < SB.len - 4; d += 1) {
      if (last !== null && d - last < 52) continue;
      if (onX(d, 2.5)) continue;
      const g = gap(d), a = SB.at(d); if (in63(a[0], a[2])) continue;
      const mid = g.side / 2, wide = -g.side;
      if (wide > 3.2 && wide < 9 && d > STREET0 - 100 && !D.platforms.some((q) => { const v = pairs(q.p).map(([x, z]) => SB.near(x, z).d); return d > Math.min(...v) - 6 && d < Math.max(...v) + 6; })) {
        const t = SB.dir(d), P = (s, y) => SB.at(d, mid + s, y);
        b.paint(GREY); b.rod(P(0, -0.4), P(0, 11.6), 0.17); for (const [y, h] of [[10.7, 2.3], [9.7, 1.8]]) b.rod(P(-h, y), P(h, y), 0.08); for (const s of [-1, 1]) { b.rod(P(0, 6.6), P(s * -mid, 6.9), 0.045); b.rod(P(0, 8), P(s * -mid, 6.9), 0.03); }
        b.paint(0x7a4a38); for (const s of [-2.2, -1.2, 1.2, 2.2]) b.rod(P(s, 10.75), P(s, 11.05), 0.07);
        poles.push({ d, k: "mid" }); last = d;
      } else {                                                    // a pole each side, a beam across
        const lo = Math.min(0, g.side > -30 ? g.side : 0) - 3.3, hi = 3.3; b.paint(GREY);
        for (const s of [lo, hi]) { const p = SB.at(d, s); b.rod([p[0], Math.min(p[1], 0.5) - 0.5, p[2]], [p[0], a[1] + 8.6, p[2]], 0.15); } b.rod(SB.at(d, lo, 7.7), SB.at(d, hi, 7.7), 0.09); b.rod(SB.at(d, lo, 8.3), SB.at(d, hi, 8.3), 0.07);
        poles.push({ d, k: "two" }); last = d;
      }
    }
    w.paint(0x2b2d2f);
    for (let i = 0; i + 1 < poles.length; i++) {
      const p = poles[i], q = poles[i + 1], n = 4;
      for (let k = 0; k < n; k++) {
        const u = k / n, v = (k + 1) / n, d0 = mix(p.d, q.d, u), d1 = mix(p.d, q.d, v), sag = (x) => 1.25 - 0.75 * 4 * x * (1 - x), g0 = gap(d0).side, g1 = gap(d1).side;
        for (const [s0, s1] of [[0, 0], [g0, g1]]) { if (Math.abs(s0) > 30) continue; w.rod(SB.at(d0, s0, 5.75), SB.at(d1, s1, 5.75), 0.012); w.rod(SB.at(d0, s0, 5.75 + sag(u)), SB.at(d1, s1, 5.75 + sag(v)), 0.012); }
        if (p.k === "mid" && q.k === "mid") for (const s of [-2.2, -1.2, 1.2, 2.2]) w.rod(SB.at(d0, g0 / 2 + s, 11.05 - 3.2 * u * (1 - u)), SB.at(d1, g1 / 2 + s, 11.05 - 3.2 * v * (1 - v)), 0.014);
      }
    }
    add(b.meshes(lit({ roughness: 0.8 })), true); add(w.meshes(lit()));
  }

  /* ---- buildings: plain, but for the test stretch ---- */
  const takes = (b) => opts.stretch !== false && stretchTakes(b);
  const boxes = new Map(), key = (x, z) => Math.floor(x / 40) + "," + Math.floor(z / 40);
  {
    const w = batch(), r = batch(), GREYS = [0xc9c6bf, 0xbfbcb6, 0xd2cfc8, 0xb5b3ae, 0xc4bfb4];
    for (const b of D.buildings) {
      const q = pairs(b.p), x0 = Math.min(...q.map((p) => p[0])), x1 = Math.max(...q.map((p) => p[0])), z0 = Math.min(...q.map((p) => p[1])), z1 = Math.max(...q.map((p) => p[1]));
      for (let x = Math.floor(x0 / 40); x <= Math.floor(x1 / 40); x++) for (let z = Math.floor(z0 / 40); z <= Math.floor(z1 / 40); z++) { const k = x + "," + z; if (!boxes.has(k)) boxes.set(k, []); boxes.get(k).push([x0, z0, x1, z1]); }
      if (/Metra Station/.test(b.n || "") || (b.k === "roof" || b.k === "train_station") && b.d < 9 || in63((x0 + x1) / 2, (z0 + z1) / 2) && b.d < 30 || takes(b)) continue;
      w.paint(GREYS[b.id % 5], 0.96); r.paint(0xb3b1ac, 0.85 + 0.25 * hash(b.id % 997));
      q.forEach((p, i) => { const n = q[(i + 1) % q.length]; w.quad([n[0], 0, n[1]], [p[0], 0, p[1]], [p[0], b.h, p[1]], [n[0], b.h, n[1]]); });
      const V = q.map(([x, z]) => new THREE.Vector2(x, z)); for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { const f = (m) => [q[m][0], b.h, q[m][1]], A = f(i), B = f(j), c = f(k); ((B[0] - A[0]) * (c[2] - A[2]) - (B[2] - A[2]) * (c[0] - A[0])) < 0 ? r.tri(A, B, c, [0, 1, 0]) : r.tri(A, c, B, [0, 1, 0]); }
    }
    add(w.meshes(lit({ side: THREE.DoubleSide })), true); add(r.meshes(lit()), true);
  }
  const built = (x, z, pad = 1.5) => (boxes.get(key(x, z)) || []).some((b) => x > b[0] - pad && x < b[2] + pad && z > b[1] - pad && z < b[3] + pad);

  /* ---- trees: OpenStreetMap's, and a row on each side of the residential streets (assumed) ---- */
  {
    const near = [], farT = [], put = (x, z, h, r) => { if (built(x, z, 2) || in63(x, z)) return; const k = SB.near(x, z), s = Math.abs(k.side), g = k.side < 0 ? 12 : 6.5; if (s < g || s > 460) return; if (k.d > STREET0 && k.d < STREET1 && s < 24 && hash(x) < 0.4) return; (s < 80 ? near : farT).push({ x, z, h, r, c: hash(x * 1.7 + z) }); };
    for (const [x, z] of D.trees) put(x, z, 8, 2.9);
    D.roads.forEach((r, j) => { if (r.k !== "residential" || r.b) return; const q = pairs(r.p); let left = 6 * hash(j);
      for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (; left < l; left += 11) { const u = left / l, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; for (const s of [-1, 1]) { const x = mix(a[0], b[0], u) + nx * s * (r.w / 2 + 1.8), z = mix(a[1], b[1], u) + nz * s * (r.w / 2 + 1.8); if (hash(x * 3.1 + z) < 0.6) put(x, z, 7 + 5 * hash(z), 2.6 + 1.5 * hash(x)); } } left -= l; } });
    for (const m of [...(near.length ? S.leafyTrees(near) : []), ...(farT.length ? S.leafyTrees(farT, true) : [])]) { m.castShadow = true; m.frustumCulled = false; scene.add(m); }
  }

  /* ---- cars: parked along 71st St, Exchange Ave and the side streets, and waiting at the crossings ---- */
  const carGeometry = (() => {
    const b = new Batch(THREE, Infinity), prof = [[-2.25, 0.32], [-2.28, 0.72], [-1.95, 0.92], [-1.35, 0.98], [-0.85, 1.42], [0.75, 1.45], [1.55, 1.0], [2.2, 0.9], [2.28, 0.7], [2.25, 0.32]], W = 0.89;
    const w = (y) => (y > 1 ? W - (y - 1) * 0.42 : W);
    b.paint(0xffffff); for (let i = 0; i + 1 < prof.length; i++) { const [a, c] = [prof[i], prof[i + 1]]; const glass = (i === 3 || i === 5); b.paint(glass ? 0x20262b : 0xffffff); b.quad([a[0], a[1], -w(a[1])], [a[0], a[1], w(a[1])], [c[0], c[1], w(c[1])], [c[0], c[1], -w(c[1])]); }
    for (const s of [1, -1]) {
      const F = (l, y0) => { for (let i = 1; i + 1 < l.length; i++) { const P = (p) => [p[0], p[1], s * w(p[1])]; s > 0 ? b.tri(P(l[0]), P(l[i + 1]), P(l[i])) : b.tri(P(l[0]), P(l[i]), P(l[i + 1])); } };
      b.paint(0xffffff); F([[-2.25, 0.32], [-2.28, 0.72], [-1.95, 0.92], [-1.35, 0.98], [1.55, 1.0], [2.2, 0.9], [2.28, 0.7], [2.25, 0.32]]); b.paint(0x20262b); F([[-1.35, 0.98], [-0.85, 1.42], [0.75, 1.45], [1.55, 1.0]]);
      b.paint(0x141414); for (const x of [-1.4, 1.42]) { const n = 10, c = [x, 0.33, s * (W + 0.02)]; for (let i = 0; i < n; i++) { const A = (k) => [x + 0.34 * Math.cos(k / n * 6.2832), 0.33 + 0.34 * Math.sin(k / n * 6.2832), s * (W + 0.02)]; s > 0 ? b.tri(c, A(i), A(i + 1)) : b.tri(c, A(i + 1), A(i)); } b.paint(0x9a9da0); for (let i = 0; i < n; i++) { const A = (k) => [x + 0.19 * Math.cos(k / n * 6.2832), 0.33 + 0.19 * Math.sin(k / n * 6.2832), s * (W + 0.03)]; const e = [x, 0.33, s * (W + 0.03)]; s > 0 ? b.tri(e, A(i), A(i + 1)) : b.tri(e, A(i + 1), A(i)); } b.paint(0x141414); }
      b.paint(0xc8322c); b.box(-2.27, 0.76, s * 0.66, 0.02, 0.07, 0.17); b.paint(0xf3f1e6); b.box(2.25, 0.72, s * 0.62, 0.03, 0.07, 0.18);
    }
    return b.meshes(null)[0].geometry;
  })();
  const PAINT = [0xe9e9e7, 0xd9dadb, 0x2a2c2f, 0x55595d, 0x8f9498, 0x7d2a28, 0x2d4a6e, 0x1e2022, 0xbfb8a8, 0x3b5a4a], cars = [];
  const car = (x, z, ux, uz, seed) => cars.push([x, z, Math.atan2(-uz, ux), seed]);
  D.roads.forEach((r, j) => {
    const on = line71(r.n) && r.o && r.k !== "service"; if (!on && r.k !== "residential") return;
    const q = pairs(r.p); let left = 5 + 6 * hash(j * 3);
    for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l;
      for (; left < l; left += 6.4) for (const s of on ? [1] : [-1, 1]) { const x = a[0] + ux * left - uz * s * (r.w / 2 - 1.15), z = a[1] + uz * left + ux * s * (r.w / 2 - 1.15), h = hash(x * 2.3 + z * 1.1), k = SB.near(x, z); if (h > (on ? 0.5 : 0.42) || Math.abs(k.side) > 260 || onX(k.d, 9) && Math.abs(k.side) < 40 || Math.abs(k.side) < 3.4 || in63(x, z)) continue; car(x, z, ux * (on || s > 0 ? 1 : -1), uz * (on || s > 0 ? 1 : -1), h * 100); } left -= l; }
  });
  X.forEach((x, i) => {                                          // the first ones wait behind the gates' stop lines
    const t = SB.dir(x.d), g = gap(x.d).side; for (const s of [1, -1]) for (let k = 0; k < Math.floor(hash(i * 7 + s) * 3.4); k++) { const off = s > 0 ? 6.6 + k * 6.3 : g - 6.6 - k * 6.3, p = SB.at(x.d + s * 2.1, off); if (off * s > 26) continue; car(p[0], p[2], s * t[2], -s * t[0], i * 13 + k * 3 + s); }
  });
  {
    const m = lit({ roughness: 0.35, metalness: 0.15 }), o = new THREE.Object3D(), c = new THREE.Color(), groups = new Map();
    for (const q of cars) { const k = Math.floor(q[0] / 400) + "," + Math.floor(q[1] / 400); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(q); }
    for (const l of groups.values()) { const I = new THREE.InstancedMesh(carGeometry, m, l.length); l.forEach((q, i) => { const s = 0.96 + 0.12 * hash(q[3]); o.position.set(q[0], 0.05, q[1]); o.rotation.set(0, q[2], 0); o.scale.set(s, hash(q[3] * 5) < 0.4 ? 1.2 : 1, s); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, c.set(PAINT[Math.floor(hash(q[3] * 7.7) * PAINT.length)])); }); I.castShadow = I.receiveShadow = true; I.computeBoundingSphere(); scene.add(I); }
  }

  /* ---- crossing gates (Steven's 2014 photos): a white post with a crossbuck, two flashers and a striped arm ---- */
  const gates = X.flatMap((x) => { const g = gap(x.d).side, t = SB.dir(x.d); return g > -2 || g < -16 ? [] : [[1, 4.1, 7.4], [-1, g - 4.1, -7.4]].map(([s, side, along]) => ({ x, s, p: SB.at(x.d + along, side), t })); });
  const armG = (() => { const b = new Batch(THREE, Infinity); for (let i = 0; i < 9; i++) { b.paint(i % 2 ? 0xf2f1ec : 0xc92a2a); b.box(0.7 + i * 0.75 + 0.375, 0, 0, 0.375, 0.05, 0.03, 1, 0, true); } b.paint(0xd9d9d6); b.box(-0.35, 0, 0, 0.8, 0.09, 0.07, 1, 0, true); return b.meshes(null)[0].geometry; })();
  const arms = new THREE.InstancedMesh(armG, lit({ roughness: 0.6 }), gates.length); arms.frustumCulled = false; arms.castShadow = true; scene.add(arms);
  const lampM = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), lamps = new THREE.InstancedMesh(new THREE.CircleGeometry(0.1, 14), lampM, gates.length * 4); lamps.frustumCulled = false; scene.add(lamps);
  {
    const b = batch(); for (const g of gates) {
      const [x, , z] = g.p, tx = g.t[0], tz = g.t[2], P = (a, y, o = 0) => [x + tx * a - tz * o, y, z + tz * a + tx * o];
      b.paint(0xe4e4e1); b.rod([x, 0, z], [x, 4.3, z], 0.07); b.box(x, 0.65, z, 0.22, 0.65, 0.2, tx, tz); b.paint(0x9b9a95); b.box(x, 0.1, z, 0.42, 0.12, 0.42, tx, tz);
      for (const o of [0.1, -0.1]) { b.paint(0xf4f4f1); for (const k of [1, -1]) { const A = P(-0.55, 3.75 - k * 0.42, o), c = P(0.55, 3.75 + k * 0.42, o); b.rod(A, c, 0.075); } }
      b.paint(0x17181a); for (const a of [-0.38, 0.38]) b.rod(P(a, 2.75, -0.09), P(a, 2.75, 0.09), 0.22); b.rod(P(-0.4, 2.75), P(0.4, 2.75), 0.04);
    } add(b.meshes(lit({ roughness: 0.7 })), true);
  }
  const setGates = (d, t) => {                                   // down while the train is near; they lift behind it
    const o = new THREE.Object3D(), c = new THREE.Color(); gates.forEach((g, i) => {
      const ahead = g.x.d - d, down = ahead > 0 ? smooth((430 - ahead) / 90) : 1 - smooth((-ahead - TRAIN_LENGTH - 12) / 45), yaw = Math.atan2(-g.t[2], g.t[0]) + (g.s > 0 ? Math.PI : 0);
      o.position.set(g.p[0], 1.15, g.p[2]); o.rotation.set(0, yaw, (1 - down) * 1.5, "YXZ"); o.scale.setScalar(1); o.updateMatrix(); arms.setMatrixAt(i, o.matrix);
      const on = down > 0.05, left = Math.floor(t * 1.6) % 2 === 0;
      for (let k = 0; k < 4; k++) { const a = k % 2 ? 0.38 : -0.38, f = k < 2 ? 1 : -1; o.position.set(g.p[0] + g.t[0] * a - g.t[2] * f * 0.1, 2.75, g.p[2] + g.t[2] * a + g.t[0] * f * 0.1); o.rotation.set(0, Math.atan2(-g.t[2] * f, g.t[0] * f), 0); o.updateMatrix(); lamps.setMatrixAt(i * 4 + k, o.matrix); lamps.setColorAt(i * 4 + k, c.set(on && (k % 2 === 0) === left ? 0xff3322 : 0x3a0f0d)); }
    }); arms.instanceMatrix.needsUpdate = lamps.instanceMatrix.needsUpdate = lamps.instanceColor.needsUpdate = true;
  };

  /* ---- stations: an island platform, a brick head house and a long gabled canopy, as Metra rebuilt them (Commons photos) ---- */
  const PLAT = 1.22, stations = D.stops.map((s, i) => ({ ...s, i }));
  const TRIM = { "Windsor Park": 0x2f6b4a, "87th": 0x2f6b4a, "83rd": 0x9b2f2c, "Bryn Mawr": 0x9b2f2c, "93rd/South Chicago": 0x2f5fa8 };
  {
    const b = batch(), brick = batch(), roof = batch(), signs = [];
    stations.forEach((s) => {
      if (s.i === 0) { s.stop = 139; return; }
      const own = D.platforms.filter((p) => Math.abs(p.s - s.d) < 170), f = own.map((p) => pairs(p.p).map(([x, z]) => SB.near(x, z))).sort((p, q) => Math.min(...p.map((v) => Math.abs(v.side))) - Math.min(...q.map((v) => Math.abs(v.side))))[0];
      const g0 = f ? Math.min(...f.map((v) => v.d)) : s.d - 118, g1 = f ? Math.max(...f.map((v) => v.d)) : s.d - 22; s.p0 = g0; s.p1 = g1; s.stop = Math.min(g1 - 3, SB.len - 14);
      const edge = (d) => { const o = gap(d).side; return o < -4.6 && o > -16 ? [o + 1.62, -1.62] : [-5.6, -1.62]; };
      s.side = edge((g0 + g1) / 2);
      for (let d = g0; d < g1; d += 4) { const e = Math.min(d + 4, g1), [l0, r0] = edge(d), [l1, r1] = edge(e); if (r0 - l0 < 1) continue;
        b.paint(0xbab5aa); b.quad(SB.at(d, r0, PLAT), SB.at(e, r1, PLAT), SB.at(e, l1, PLAT), SB.at(d, l0, PLAT)); b.paint(0xd9a92e); b.quad(SB.at(d, r0, PLAT + 0.012), SB.at(e, r1, PLAT + 0.012), SB.at(e, r1 - 0.6, PLAT + 0.012), SB.at(d, r0 - 0.6, PLAT + 0.012)); b.quad(SB.at(d, l0 + 0.6, PLAT + 0.012), SB.at(e, l1 + 0.6, PLAT + 0.012), SB.at(e, l1, PLAT + 0.012), SB.at(d, l0, PLAT + 0.012));
        b.paint(0x8f8b83); b.quad(SB.at(d, r0, -0.3), SB.at(e, r1, -0.3), SB.at(e, r1, PLAT), SB.at(d, r0, PLAT)); b.quad(SB.at(e, l1, -0.3), SB.at(d, l0, -0.3), SB.at(d, l0, PLAT), SB.at(e, l1, PLAT)); }
      const trim = TRIM[s.name] ?? 0x2f6b4a, mid = (d) => { const [l, r] = edge(d); return (l + r) / 2; }, half = (d) => { const [l, r] = edge(d); return (r - l) / 2; };
      if (s.name === "67th") { for (let d = g0 + 20; d < g1 - 10; d += 34) { const p = SB.at(d, mid(d), PLAT), t = SB.dir(d); b.paint(0x4d6b7c); b.box(p[0], p[1] + 2.5, p[2], 4, 0.07, 1.1, t[0], t[2], true); b.box(p[0], p[1] + 1.2, p[2], 3.8, 1.2, 0.05, t[0], t[2]); } }
      else {
        const c0 = g0 + 4, c1 = Math.min(g1 - 4, c0 + 78), H0 = c0 + 2, H1 = c0 + 17; s.house = [H0, H1];
        for (let d = c0; d < c1; d += 4.5) {                      // the canopy: ridge along the middle, posts down it
          const e = Math.min(d + 4.5, c1), w = Math.min(half(d) + 0.5, 3.4), y = d < H1 ? 4.1 : 3.3, R = (dd, s2, up) => SB.at(dd, mid(dd) + s2, PLAT + up);
          roof.paint(trim); roof.quad(R(d, w, y), R(e, w, y), R(e, 0, y + 1.15), R(d, 0, y + 1.15)); roof.quad(R(d, 0, y + 1.15), R(e, 0, y + 1.15), R(e, -w, y), R(d, -w, y));
          roof.paint(0xdedad0); roof.quad(R(d, 0, y + 1.05), R(e, 0, y + 1.05), R(e, w, y - 0.08), R(d, w, y - 0.08)); roof.quad(R(d, -w, y - 0.08), R(e, -w, y - 0.08), R(e, 0, y + 1.05), R(d, 0, y + 1.05));
          if (d > H1) { b.paint(trim); b.rod(R(d, 0, 0), R(d, 0, y + 1), 0.09); b.rod(R(d, 0, 2.4), R(d, w - 0.3, y), 0.05); b.rod(R(d, 0, 2.4), R(d, -w + 0.3, y), 0.05); }
        }
        const a = SB.at((H0 + H1) / 2, mid((H0 + H1) / 2), PLAT), t = SB.dir((H0 + H1) / 2), hw = Math.min(half((H0 + H1) / 2) - 1.35, 1.9);
        brick.paint(0x9d5a44); brick.box(a[0], a[1] + 1.95, a[2], 7.5, 1.95, hw, t[0], t[2]); brick.paint(0xcfc3ad); brick.box(a[0], a[1] + 0.25, a[2], 7.54, 0.25, hw + 0.04, t[0], t[2]);
        b.paint(0x2c3a40); for (let k = -2; k <= 2; k++) for (const s2 of [1, -1]) { const p = SB.at((H0 + H1) / 2 + k * 2.7, mid(H0) + s2 * (hw + 0.03), PLAT); b.box(p[0], p[1] + 2, p[2], 0.75, 1, 0.03, t[0], t[2]); }
        for (const d of [H1 + 12, H1 + 42]) if (d < g1 - 6) signs.push([s, d, mid(d)]);
      }
    });
    add(b.meshes(lit({}, "concrete")), true); add(brick.meshes(lit({}, "concrete")), true); add(roof.meshes(lit({ roughness: 0.7 })), true);
    for (const [s, d, m] of signs) {
      const c = document.createElement("canvas"); c.width = 1024; c.height = 160; const g = c.getContext("2d"); g.fillStyle = "#0f6f78"; g.fillRect(0, 0, 1024, 160); g.fillStyle = "#fff"; g.font = "700 96px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s.name, 512, 84, 980);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const mat = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 });
      for (const f of [1, -1]) { const p = SB.at(d + f * 0.03, m, PLAT + 2.35), t = SB.dir(d), q = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.42), mat); q.position.set(...p); q.rotation.y = Math.atan2(t[0] * f, t[2] * f); scene.add(q); }
    }
  }
  scene.add(buildStation63rd({ THREE, origin: D.origin }));
  for (const f of [buildQuantumParkSouthWorks, buildAdvocateSouthWorksHospital, buildSteelworkersParkOreWalls]) { const m = f({ THREE, origin: D.origin }); scene.add(m); }

  /* ---- the test stretch ---- */
  if (opts.stretch !== false) buildStretch({ THREE, scene, D, SB, NB, gap, S, lit, Batch, pairs, onX, hash, mix, carGeometry });

  /* ---- trains ---- */
  const placeTrain = (cars2, T, front, dir) => cars2.children.forEach((c) => { const f = front - dir * c.userData.from, a = T.at(f), b = T.at(f - dir * c.userData.len); c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.lookAt(...a); });
  const makeTrain = (sign) => { const t = buildCrossTowner({ THREE, sill: PLAT, sign }); t.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(t); return t; };
  const train = makeTrain("93rd/South Chicago"), other = makeTrain("Palatine");

  /* ---- timing: film seconds. The train runs at SPEEDUP times real speed ---- */
  const SPEEDUP = 4, VMAX = 17 * SPEEDUP, ACC = 0.85 * SPEEDUP * SPEEDUP, OPEN = 7, END = 15;
  const phases = []; let T0 = OPEN;
  stations.forEach((s, i) => {
    if (!i) return; const a = stations[i - 1].stop, L = s.stop - a, vm = Math.min(VMAX, Math.sqrt(L * ACC)), ta = vm / ACC, tc = (L - vm * ta) / vm, run = 2 * ta + tc;
    phases.push({ t0: T0, t1: T0 + run, a, L, vm, ta, tc, i }); s.arrive = T0 + run; T0 += run; s.leave = T0 + (i === stations.length - 1 ? END : s.name === "South Shore" ? 6 : 3); T0 = s.leave;
  });
  stations[0].arrive = 0; stations[0].leave = OPEN;
  const duration = Math.round(T0 * FPS) / FPS;
  const where = (t) => {
    for (const p of phases) { if (t < p.t0) return { d: p.a, stop: p.i - 1 }; if (t < p.t1) { const x = t - p.t0, { vm, ta, tc, L } = p; const s = x < ta ? 0.5 * ACC * x * x : x < ta + tc ? 0.5 * vm * ta + vm * (x - ta) : L - 0.5 * ACC * (p.t1 - t) ** 2, v = x < ta ? ACC * x : x < ta + tc ? vm : ACC * (p.t1 - t); return { d: p.a + s, v, next: p.i }; } }
    return { d: stations[stations.length - 1].stop, stop: stations.length - 1 };
  };
  const ss = stations.find((s) => s.name === "South Shore");
  // the other way: a train leaves Windsor Park as ours comes, meeting it on Exchange Ave, and stands at South Shore before
  const nbAt = (d) => { const p = SB.at(d); return NB.near(p[0], p[2]).d; };
  const MEET = [[3240, stations[4].arrive - 7.5], [6900, stations[8].arrive - 5]].map(([d, t]) => [nbAt(d), t]);   // where and when its nose passes: on 71st St before Yates, and south of 83rd St
  const otherAt = (t) => { const [d, at] = t < (MEET[0][1] + MEET[1][1]) / 2 ? MEET[0] : MEET[1]; return d - (t - at) * VMAX * 0.75; };   // toward 63rd (NB's points run from 63rd south)

  /* ---- the cab and the cameras ---- */
  const camera = new THREE.PerspectiveCamera(62, width / height, 0.05, 12000), aerial = new THREE.PerspectiveCamera(46, width / height, 0.5, 14000); scene.add(camera, aerial);
  const black = new THREE.MeshBasicMaterial({ color: 0x0c0f10, fog: false, side: THREE.DoubleSide }), trimM = new THREE.MeshBasicMaterial({ color: 0x1b2124, fog: false });
  const cab = new THREE.Group(); camera.add(cab);
  const cbox = (w, h, d, x, y, z, m = black, rx = 0) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.rotation.x = rx; cab.add(q); return q; };
  cbox(2.6, 0.5, 0.5, 0, -0.85, -0.9); cbox(2.6, 0.3, 0.1, 0, 0.75, -0.9);
  {
    const ES = 2.1, EY = 2.75, C = FLIRT_CAB, P = (side, s2, y) => [side * C.halfWidth(s2, y), y - EY, s2 - ES], F = C.glassFoot(1.3), Tp = C.glassTop(1.3);
    for (const side of [-1, 1]) { const pos = []; const N = 16; for (let i = 0; i < N; i++) { const e = (k) => { const y = F + (Tp - F) * k / N, s2 = C.glassWrap(y); return [P(side, s2, y), P(side, s2 + 0.35, y)]; }, [a, b] = e(i), [c, d] = e(i + 1); pos.push(...a, ...b, ...d, ...a, ...d, ...c); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cab.add(new THREE.Mesh(g, black)); }
  }
  cbox(0.62, 0.3, 0.06, -0.3, -0.46, -1.0, trimM, -0.42); cbox(0.62, 0.3, 0.06, 0.42, -0.46, -1.0, trimM, -0.42);
  const panel = (x, w) => { const c = document.createElement("canvas"); c.width = 1024; c.height = 480; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 480 / 1024), new THREE.MeshBasicMaterial({ map: t, fog: false, toneMapped: false })); m.position.set(x, -0.447, -0.966); m.rotation.x = -0.42; cab.add(m); return { c: c.getContext("2d"), t }; };
  const speedo = panel(-0.3, 0.55), mapP = panel(0.42, 0.55), F = "Helvetica, Arial, sans-serif";
  const mapBox = (() => { const xs = D.sb.map((p) => p[0]), zs = D.sb.map((p) => p[2]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), k = Math.min(940 / (z1 - z0), 400 / (x1 - x0)); return (x, z) => [40 + (z - z0) * k, 440 - (x - x0) * k]; })();   // north to the left, the lake at the top
  const drawPanels = (w) => {
    { const c = speedo.c; c.fillStyle = "#0b1a24"; c.fillRect(0, 0, 1024, 480); c.fillStyle = "#8fa5b3"; c.font = "600 44px " + F; c.fillText("X2  93rd/South Chicago", 44, 74); c.fillStyle = "#fff"; c.font = "700 210px " + F; const mph = String(Math.round((w.v || 0) / SPEEDUP * 2.23694)); c.fillText(mph, 44, 300); c.fillStyle = "#8fa5b3"; c.font = "600 54px " + F; c.fillText("mph", 60 + c.measureText("0").width * 4 * mph.length + 40, 300); const n = stations[w.next ?? w.stop]; c.fillStyle = "#2ec4dc"; c.font = "600 50px " + F; c.fillText((w.next ? "Next: " : "") + n.name, 44, 410, 930); speedo.t.needsUpdate = true; }
    { const c = mapP.c; c.fillStyle = "#12305a"; c.fillRect(0, 0, 1024, 480); c.strokeStyle = "#7fb2e6"; c.lineWidth = 8; c.beginPath(); for (let d = 0; d <= SB.len; d += 40) { const p = SB.p(d), q = mapBox(p[0], p[2]); d ? c.lineTo(...q) : c.moveTo(...q); } c.stroke(); c.fillStyle = "#fff"; for (const s of stations) { const p = SB.p(s.stop), q = mapBox(p[0], p[2]); c.beginPath(); c.arc(q[0], q[1], 9, 0, 7); c.fill(); } const p = SB.p(w.d), q = mapBox(p[0], p[2]); c.fillStyle = "#f5b82e"; c.beginPath(); c.arc(q[0], q[1], 19, 0, 7); c.fill(); mapP.t.needsUpdate = true; }
  };
  const V3 = (a) => new THREE.Vector3(...a);
  // the shots outside the cab: [from, to] in film seconds; each looks, at u = 0..1, from one point at another
  const last = stations[stations.length - 1];
  const shots = [
    { t0: 0, t1: OPEN + 2.2, cam: (u, w) => { const e = smooth(u); return [SB.at(mix(20, 95, e), mix(20, 9, e), mix(17, 9, e)), SB.at(mix(150, 330, e), 0, mix(1, 2, e))]; } },
    { t0: ss.arrive + 0.6, t1: ss.leave + 6, cam: (u, w) => { const e = smooth(u), c = SB.p(ss.stop); return [[c[0] + mix(-70, -40, e), mix(14, 85, e), c[2] + mix(-14, 30, e)], [c[0] + mix(60, 430, e), mix(3, -30, e), c[2] + mix(4, -210, e)]]; } },
    { t0: last.arrive - 1.2, t1: 1e9, cam: (u, w, t) => { const e = smooth((t - last.arrive + 1.2) / (END + 0.4)), c = SB.p(last.stop); return [[c[0] + mix(-26, -330, e), mix(9, 235, e), c[2] + mix(34, 420, e)], [c[0] + mix(10, 900, e), mix(3, -60, e), c[2] + mix(-30, -760, e)]]; } },
  ];
  const X_FADE = 0.7;
  const trains = [train, other], blur = opts.blur === 0 ? null : createMotionBlur({ THREE, renderer, scene, camera, movers: trains });
  const tmp = document.createElement("canvas"); tmp.width = width; tmp.height = height; const tctx = tmp.getContext("2d");
  const setCamera = (cam, eye, look) => { cam.position.copy(eye); cam.up.set(0, 1, 0); cam.lookAt(look); cam.updateMatrixWorld(true); };
  const draw = (t, shot, override) => {
    const w = where(t); placeTrain(train, SB, w.d, 1);
    const od = otherAt(t); other.visible = od > 0 && od < NB.len - 80; if (other.visible) placeTrain(other, NB, od, -1);
    setGates(w.d, t);
    let cam; if (override) { cam = aerial; setCamera(aerial, V3(override[0]), V3(override[1])); aerial.fov = override[2] ?? 46; aerial.updateProjectionMatrix(); }
    else if (shot) { cam = aerial; aerial.fov = 46; aerial.updateProjectionMatrix(); const u = (t - shot.t0) / (shot.t1 - shot.t0), [a, b] = shot.cam(Math.min(Math.max(u, 0), 1), w, t); setCamera(aerial, V3(a), V3(b)); }
    else { cam = camera; const e = SB.at(w.d - 1.2, 0, 2.75), k = SB.at(w.d + 22, 0, 2.35); setCamera(camera, V3(e), V3(k)); }
    train.visible = cam !== camera; cab.visible = cam === camera;
    sky.position.set(cam.position.x, -20, cam.position.z);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), high = Math.min(Math.max(cam.position.y / 40, 1), 7), size = 130 * high; fwd.y = 0; fwd.normalize();
    const c = cam.position.clone().addScaledVector(fwd, size * 0.72); c.y = 0; const snap = size * 2 / 4096 * 8; c.x = Math.round(c.x / snap) * snap; c.z = Math.round(c.z / snap) * snap;
    if (sun.shadow.camera.right !== size) { Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size }); sun.shadow.camera.updateProjectionMatrix(); }
    sun.target.position.copy(c); sun.position.copy(c).addScaledVector(SUN, 450); sun.target.updateMatrixWorld();
    if (blur?.intercept(cam)) return; renderer.render(scene, cam);
  };
  const picture = (c, t, shot) => { if (cabPanel !== t) { drawPanels(where(t)); cabPanel = t; } if (blur && !shot) blur.accumulate(c, (at) => draw(Math.max(0, at), shot), t, SHUTTER / FPS, 3); else { draw(t, shot); c.globalAlpha = 1; c.drawImage(gl, 0, 0); } };
  let cabPanel = -1;
  const overlay = (t) => {                                        // the stop's name, at the upper left
    const k = height / 1080, w = where(t), s = stations[w.stop ?? w.next], a = w.stop !== undefined ? Math.min(smooth((t - s.arrive + 0.2) / 0.4), smooth((s.leave + 0.9 - t) / 0.6)) : Math.max(smooth((t - s.arrive + 1.6) / 0.5), stations[w.next - 1] ? 1 - smooth((t - stations[w.next - 1].leave) / 0.8) : 0);
    const show = w.stop !== undefined ? s : t > s.arrive - 1.8 ? s : stations[w.next - 1]; if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha = a; ctx.font = "700 " + 46 * k + "px " + F; const tw = ctx.measureText(show.name).width; ctx.font = "500 " + 27 * k + "px " + F; const bw = Math.max(tw, ctx.measureText(show.exit).width) + 150 * k;
    ctx.fillStyle = "rgba(9,20,28,0.82)"; ctx.beginPath(); ctx.roundRect(56 * k, 56 * k, bw, 122 * k, 14 * k); ctx.fill();
    ctx.fillStyle = "#13808a"; ctx.beginPath(); ctx.roundRect(78 * k, 80 * k, 74 * k, 74 * k, 12 * k); ctx.fill(); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "800 " + 38 * k + "px " + F; ctx.fillText("X2", 115 * k, 130 * k);
    ctx.textAlign = "left"; ctx.font = "700 " + 46 * k + "px " + F; ctx.fillText(show.name, 174 * k, 118 * k); ctx.fillStyle = "#b9cbd4"; ctx.font = "500 " + 27 * k + "px " + F; ctx.fillText(show.exit, 174 * k, 158 * k); ctx.restore();
  };
  const render = (t) => {
    t = Math.min(Math.max(t, 0), duration); const s = shots.find((q) => t >= q.t0 && t < q.t1), into = s && s.t0 > 0 ? (t - s.t0) / X_FADE : 1, outOf = s && s.t1 < 1e8 ? (s.t1 - t) / X_FADE : 1, k = s ? smooth(Math.min(into, outOf, 1)) : 0;
    if (!s) picture(ctx, t, null); else if (k >= 1) picture(ctx, t, s); else { picture(ctx, t, null); picture(tctx, t, s); ctx.globalAlpha = k; ctx.drawImage(tmp, 0, 0); ctx.globalAlpha = 1; }
    overlay(t);
  };
  const view = (x, y, z, lx, ly, lz, fov = 46, t = 60) => { draw(t, null, [[x, y, z], [lx, ly, lz], fov]); ctx.drawImage(gl, 0, 0); };
  // a view from a point along the line: d metres, side to the right, up, looking at another, with the train at t seconds
  const beside = (d, side, up, d2, side2, up2, fov = 46, t = 0) => { draw(t, null, [SB.at(d, side, up), SB.at(d2, side2, up2), fov]); ctx.drawImage(gl, 0, 0); };
  return { render, duration, view: beside, spot: view, info: { duration, stations: stations.map((s) => [s.name, +s.stop.toFixed(0), +s.arrive.toFixed(1), +s.leave.toFixed(1)]), counts: () => ({ ...renderer.info.render, geometries: renderer.info.memory.geometries }) }, debug: { renderer, scene, origin: D.origin, SB, NB } };
}
