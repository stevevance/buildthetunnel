/*
 * The X1 from Howard/Clark to Davis St, Evanston, and a last flight over downtown to Northwestern's campus: the stretch that would follow the
 * Rogers Park film (brag-output/2026-11-24-cab-ride-hyde-rogers), as its own light scene. createRide(...).render(t) draws the film at t seconds,
 * from t alone. ROUGH: for judging pace and shots.
 *
 * Local metres from the Rogers Park film's origin: x east, y up, z south. Data: assets/data.js (tools/build-data.py). The ground is flat.
 *   real     both tracks, the Purple Line's, bridges, streets, parks, shore, building outlines; heights of buildings and fill (2022 LiDAR);
 *            where the platforms of Metra's Main St and Davis St stations and the CTA's are
 *   assumed  the CrossTowner stations' design (raised platforms, canopies), the wires, wall colors and windows, most trees, parked cars
 */
import { createSurfaces } from "./surfaces.js";
import { createMotionBlur } from "./motion-blur.js";
import { cloudAt, CLOUD_LIT, CLOUD_SHADE } from "./clouds.js";
import { Batch, sections } from "./batch.js";
import { buildFacades } from "./facades.js";
import { buildStretch } from "../south-chicago/assets/stretch.js";       // (south-chicago links to that film: its brick-by-brick buildings)
import { recorded } from "./kinds.js";
import { buildDash } from "./dash.js";
import { createStory } from "./story.js";
import { createHud, crossings } from "./hud.js";
import CAPTIONS from "./captions-joined.js";
import { flight } from "./flight.js";
import { buildBus, nearBusRoute } from "./bus.js";
import { createLabels } from "./labels.js";
import { buildCrossTowner, TRAIN_LENGTH, FLIRT_CAB } from "../model-library/crosstowner-train/crosstowner-train.js";
import { BEMU_CONSIST } from "../model-library/flirt-powerpack/flirt-powerpack.js";      // the battery train, as in the Rogers Park film
import { createCredits } from "./credits.js";
import { buildHowardClark, HOWARD_CLARK_CENTRE, howardClarkSite } from "../model-library/howard-clark/howard-clark.js";
import { buildHowardClarkArea, howardClarkAreaSite } from "../model-library/howard-clark-area/howard-clark-area.js";
import { buildMainStHouse } from "../model-library/main-st-evanston/main-st-evanston.js";
import { buildRyanHall } from "../model-library/ryan-hall/ryan-hall.js";
import { buildNorthwesternCampus, NORTHWESTERN_CAMPUS_OSM_IDS, northwesternCampusArea, northwesternCampusTrees } from "../model-library/northwestern-campus/northwestern-campus.js";
import BANK from "./embankment-data.js";
import LINE_TREES from "./line-trees.js";                          // the trees within 100 m of the line, from the LiDAR (../2026-12-26-cab-ride-joined/tools/line-trees.py)
import { buildCta5000Train, placeCtaTrain } from "../model-library/cta-trains/cta-trains.js";
import { buildCars, PAINT } from "../model-library/chicago-cars/chicago-cars.js";
import { peopleKit } from "../model-library/_lib/people.js";
import { verge } from "./verge.js";

const FPS = 30, SHUTTER = 0.5;
const smooth = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const inRing = (x, z, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };

export function createRide(THREE, D, out, width, height, opts = {}) {
  const gl = document.createElement("canvas"); gl.width = width; gl.height = height;
  const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true, logarithmicDepthBuffer: true, stencil: true });
  renderer.setPixelRatio(1); renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false;   // (drawn once a picture, for its first pass: see picture)
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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
  if (opts.joined && !D.settled) {                               // joined: round Howard/Clark the tracks to the centimetre where the Rogers Park film has them (the rails' top 5.955 m up, 4.30 m apart), easing back to the survey's within 350 m, so the dissolve there moves nothing
    const hx = -4706.4, hz = -17230.6; D.settled = true;
    for (const [T, side] of [[D.w, -0.08], [D.e, 0.12]]) { const moved = T.map((q, i) => { const k = 1 - smooth((Math.hypot(q[0] - hx, q[2] - hz) - 150) / 200); if (!k) return q; const a = T[Math.max(0, i - 3)], b = T[Math.min(T.length - 1, i + 3)], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1; return [q[0] - (b[2] - a[2]) / l * side * k, mix(q[1], 5.955, k), q[2] + (b[0] - a[0]) / l * side * k]; }); moved.forEach((q, i) => { T[i] = q; }); }
  }
  const W = track(D.w), E = track(D.e);                             // W: the west track, ours (trains keep to the left); E: the other way's
  const gap = (d) => { const a = W.at(d), n = E.near(a[0], a[2]); return { d: n.d, side: -n.side }; };   // how far E is to our right
  const pairs = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const PLAT = 1.1, onBridge = (d, pad = 0) => D.bridges.some(([a, b]) => d > a - pad && d < b + pad);

  /* ---- light and sky ---- */
  const SUN = (opts.joined ? new THREE.Vector3(0.42, 0.78, 0.46) : new THREE.Vector3(-0.62, 0.62, 0.55)).normalize();   // (joined: the Rogers Park film's morning sun)
    // mid-afternoon, from the southwest: on the storefronts north of 71st St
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
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); for (const h of holes) sh.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z)))); const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
    const m = new THREE.Mesh(g, material); m.receiveShadow = true; scene.add(m); return m;
  };
  const shore = pairs(D.shore), campus = D.campus.map(pairs).sort((a, b) => b.length - a.length);
  {
    const n = shore.at(-1), s = shore[0], land = [...shore, [n[0], n[1] - 9000], [-19000, n[1] - 9000], [-19000, s[1] + 9000], [s[0], s[1] + 9000]];
    flat(land, 0, S.grain(new THREE.MeshStandardMaterial({ color: 0x8d9577, roughness: 1 }), "grass"));
    const w = new THREE.Mesh(new THREE.PlaneGeometry(26000, 40000).rotateX(-Math.PI / 2), S.water({ color: 0x2f6f8c, sky: { haze: HAZE, mid: new THREE.Color(0x9cc1e6), top: new THREE.Color(0x3c7dcb) }, sun: SUN })); w.position.set(6000, -1.6, -19500); scene.add(w);
    const b = batch(); shore.forEach((p, i) => { const q = shore[i + 1]; if (!q || Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05) return; b.paint(0x9d988c, 0.85 + 0.25 * hash(i)); const a = [p[0], 0, p[1]], c = [q[0], 0, q[1]], e = [q[0], -2, q[1]], f = [p[0], -2, p[1]]; b.quad(a, c, e, f); b.quad(f, e, c, a); }); add(b.meshes(lit()));
    const M = { park: S.grain(new THREE.MeshStandardMaterial({ color: 0x74905a, roughness: 1 }), "grass"), pitch: new THREE.MeshStandardMaterial({ color: 0x5f8a4e, roughness: 1 }), parking: S.grain(new THREE.MeshStandardMaterial({ color: 0x83827f, roughness: 1 }), "asphalt"), beach: S.grain(new THREE.MeshStandardMaterial({ color: 0xd9cba6, roughness: 1 }), "ground"), water: new THREE.MeshStandardMaterial({ color: 0x3d7089, roughness: 0.35 }) }, Y = { park: 0.01, beach: 0.016, pitch: 0.024, parking: 0.03, water: 0.036 };
    for (const a of D.areas) flat(pairs(a.p), Y[a.k], M[a.k]);
  }

  /* ---- streets ---- */
  const ribbon = (b, q, l, r, y) => {                             // q: [x, z] points; from l metres left of them to r right
    const n = q.length, off = q.map((p, i) => { const a = q[Math.max(0, i - 1)], c = q[Math.min(n - 1, i + 1)], m = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [-(c[1] - a[1]) / m, (c[0] - a[0]) / m]; });
    const P = (i, s) => [q[i][0] + off[i][0] * s, typeof y === "function" ? y(i) : y, q[i][1] + off[i][1] * s];
    for (let i = 0; i + 1 < n; i++) if (Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]) > 0.05) b.quad(P(i, r), P(i + 1, r), P(i + 1, -l), P(i, -l));
  };
  {
    const road = batch(), walk = batch(), mark = batch(), Y = { service: 0.05, footway: 0.085, path: 0.085, pedestrian: 0.085, cycleway: 0.085, residential: 0.058, unclassified: 0.058 };
    for (const r of D.roads) {
      const q = pairs(r.p), foot = ["footway", "path", "pedestrian", "cycleway"].includes(r.k), y = Y[r.k] ?? 0.066;
      if (foot) { if (r.f === "crossing") { mark.paint(0xd8d6cf); ribbon(mark, q, r.w / 2, r.w / 2, 0.105); } else { walk.paint(0xb9b4a8, 0.94 + 0.1 * hash(q[0][0])); ribbon(walk, q, r.w / 2, r.w / 2, y); } continue; }
      if (["residential", "unclassified", "tertiary"].includes(r.k)) { walk.paint(0xb9b4a8); for (const s of [-1, 1]) { const o = r.w / 2 + 2.6; ribbon(walk, q, s < 0 ? o + 1.6 : -o, s < 0 ? -o : o + 1.6, 0.042); } }
      else if (r.k !== "service") { walk.paint(0xb9b4a8); ribbon(walk, q, r.w / 2 + 3.6, r.w / 2 + 3.6, 0.042); }
      road.paint(r.k === "service" ? 0x8b8984 : 0x77777a, 0.94 + 0.1 * hash(q[0][1])); ribbon(road, q, r.w / 2, r.w / 2, y);
      if (["primary", "secondary", "tertiary", "trunk"].includes(r.k) && !r.o) { mark.paint(0xd9b64a); ribbon(mark, q, 0.2, -0.08, y + 0.012); ribbon(mark, q, -0.08, 0.2, y + 0.012); }
    }
    add(road.meshes(lit({}, "asphalt"))); add(walk.meshes(lit({}, "concrete"))); add(mark.meshes(lit()));
  }

  /* ---- platforms: where Metra's and the CTA's are now (OpenStreetMap) ---- */
  const stations = D.stops.map((s, i) => ({ ...s, i }));
  const HC = (() => { const x = (HOWARD_CLARK_CENTRE[0] - D.origin[0]) * 111320 * Math.cos(D.origin[1] * Math.PI / 180), z = (D.origin[1] - HOWARD_CLARK_CENTRE[1]) * 111070; return W.near(x, z).d; })();
  stations.forEach((s) => {
    s.exitSide = "left"; if (!s.i) { s.p0 = HC - 117; s.p1 = HC - 11; s.stop = opts.joined ? W.near(-4704.27, -17231.01).d + 1.2 : s.p1 - 1; return; }   // (joined: the cab stands where the Rogers Park film leaves it, its info.lastEye)
    const v = D.platforms.filter((p) => !p.cta && Math.abs(p.s - s.d) < 90).flatMap((p) => pairs(p.p).map(([x, z]) => W.near(x, z).d)); s.p0 = Math.min(...v); s.p1 = Math.max(...v);
    if (s.p1 - s.p0 < TRAIN_LENGTH + 4) { const c = (s.p0 + s.p1) / 2; s.p0 = c - TRAIN_LENGTH / 2 - 2; s.p1 = c + TRAIN_LENGTH / 2 + 2; }   // long enough for the train (assumed)
    s.stop = s.p1 - 2;
  });
  const atPlat = (d, pad = 0) => stations.find((s) => s.i && d > s.p0 - pad && d < s.p1 + pad);

  /* ---- fill, bridges, ballast, rails, ties: a track's height is its rails' top ---- */
  const TIE = [];
  {
    const bal = batch(), rail = batch(), con = batch(), fill = batch(), steel = batch(), STEP = 4;
    const both = (b, q) => { b.quad(...q); b.quad(q[3], q[2], q[1], q[0]); }, down = (v, h) => [v[0], h, v[2]];
    /* the embankment as the LiDAR has it, our tracks' and the CTA's together: retaining walls, banks between and above them, and the streets' edges cut square
       to the street (tools/build-embankment.py; Steven, 2026-12-27: it's walls and fill, not a berm) */
    const BANKED = BANK.map((k) => ({ a: k.a[0], b: k.b[0], cta: k.cta })), ours = (d) => BANKED.some((k) => d > k.a - 1 && d < k.b + 1), theirs = (x, z) => { const q = W.near(x, z); return q.side < 50 && BANKED.some((k) => k.cta && q.d > k.a - 26 && q.d < k.b + 26); };
    for (const k of BANK) {
      const V = (i, j) => { const s = k.s0 + j, u = i / k.n, d = (k.a[0] + k.a[1] * s) * (1 - u) + (k.b[0] + k.b[1] * s) * u, n = i * k.m + j, p = W.at(d, s + k.x[n] / 100); return [p[0], k.h[n] / 100, p[2]]; };
      for (let i = 0; i <= k.n; i++) for (let j = 0; j + 1 < k.m; j++) {
        const n = i * k.m + j, end = i === 0 || i === k.n; if (end && Math.max(k.h[n], k.h[n + 1]) > 5) { con.paint(0xb7b1a4, 0.94 + 0.08 * hash(n)); const A = V(i, j), B = V(i, j + 1); both(con, [down(A, 0), down(B, 0), B, A]); }
        if (i === k.n || Math.max(k.h[n], k.h[n + 1], k.h[n + k.m], k.h[n + k.m + 1]) < 6) continue;
        const w = k.w[n] === "1", a = V(i, j), b = V(i + 1, j), c = V(i + 1, j + 1), e = V(i, j + 1);
        const main = k.a[0] > 2540 && k.b[0] < 2810, s = k.s0 + j, low = Math.max(k.h[n], k.h[n + k.m + 1]) < 70;   // (at Main St the walls are painted cream, and a brick lane and a concrete yard lie between the lines: Steven's photos)
        if (w) { con.paint(main ? 0xd3cab4 : 0xb7b1a4, 0.9 + 0.12 * hash(Math.floor(i / 2) + j * 0.01)); con.quad(e, c, b, a); } else if (k.a[0] > 2660 && main && low && s > 12 && s < 25) { con.paint(s > 18 && s < 24 ? 0x92604f : 0xa9a498, 0.94 + 0.1 * hash(n)); con.quad(e, c, b, a); } else { fill.paint(0x7b8a5a, 0.86 + 0.24 * hash(n * 1.3)); fill.quad(e, c, b, a); }
      }
    }
    const VERGES = [];                                             // (joined: grass along the gravel's edges, assets/verge.js)
    const line = (T, { l, r, spans, two }) => {                     // l, r: the bed's edges, metres to the right of T
      const cut = [...new Set([...Array.from({ length: Math.ceil(T.len / STEP) }, (_, i) => i * STEP), ...spans.flat(), T.len])].sort((a, b) => a - b), up = -0.34;
      for (let i = 0; i + 1 < cut.length; i++) {
        const a = cut[i], b = cut[i + 1]; if (b - a < 0.05) continue; const m = (a + b) / 2, br = spans.some(([p, q]) => m > p && m < q), edges = [[l(a), l(b), -1], [r(a), r(b), 1]], ya = T.p(a)[1], yb = T.p(b)[1];
        bal.paint(0xa39c90, 0.95 + 0.08 * hash(m)); bal.quad(T.at(a, r(a), up), T.at(b, r(b), up), T.at(b, l(b), up), T.at(a, l(a), up));
        if (br) {                                                 // a deck between steel girders
          steel.paint(two ? 0x5b5149 : 0xc49c7c); for (const [x0, x1] of edges) both(steel, [T.at(a, x0, 0.45), T.at(b, x1, 0.45), T.at(b, x1, -1.5), T.at(a, x0, -1.5)]);
          steel.paint(0x474c4a); steel.quad(T.at(a, l(a), -1.3), T.at(b, l(b), -1.3), T.at(b, r(b), -1.3), T.at(a, r(a), -1.3));
        } else if (opts.joined && two) VERGES.push(...edges.map(([x0, x1, o]) => [[a, x0], [b, x1]].map(([d, x]) => [T.at(d, x - o * 1.35, up + 0.03), T.at(d, x, up + 0.03), d, 1.35])));
        if (!br && Math.min(ya, yb) > 0.7 && !(two ? ours(m) : theirs(T.p(m)[0], T.p(m)[2]))) for (const [x0, x1, o] of edges) {   // earth slopes, where the LiDAR's sections stop
          const t0 = T.at(a, x0, up), t1 = T.at(b, x1, up), g0 = down(T.at(a, x0 + o * ya * 1.15), 0), g1 = down(T.at(b, x1 + o * yb * 1.15), 0); fill.paint(0x7b8a5a, 0.9 + 0.2 * hash(m * 1.3)); o > 0 ? fill.quad(g0, g1, t1, t0) : fill.quad(t0, t1, g1, g0);
        }
        for (const [o0, o1] of two ? [[0, 0], [gap(a).side, gap(b).side]] : [[0, 0]]) for (const s of opts.joined ? [-0.7175, 0.7175] : [-0.75, 0.75]) {
          rail.paint(opts.joined ? 0xcfd6da : 0xb9bcbf); rail.quad(T.at(a, o0 + s + 0.037, 0), T.at(b, o1 + s + 0.037, 0), T.at(b, o1 + s - 0.037, 0), T.at(a, o0 + s - 0.037, 0));
          rail.paint(opts.joined ? 0xb4bbbe : 0x6d4f3d); for (const k of [1, -1]) { const e = s + k * 0.045, q = [T.at(a, o0 + e, -0.18), T.at(b, o1 + e, -0.18), T.at(b, o1 + e, 0), T.at(a, o0 + e, 0)]; k > 0 ? rail.quad(...q) : rail.quad(q[3], q[2], q[1], q[0]); }
        }
      }
      for (const [p, q] of spans) for (const [d, f] of [[p, -1], [q, 1]]) {   // abutments and their wing walls
        const y = T.p(d)[1]; if (y < 1.5 || (two ? ours(d) : theirs(T.p(d)[0], T.p(d)[2]))) continue; con.paint(0xb7b1a4, 0.92 + 0.12 * hash(d)); const A = T.at(d, l(d) - 1.2), B = T.at(d, r(d) + 1.2); both(con, [down(A, 0), down(B, 0), down(B, y - 0.3), down(A, y - 0.3)]);
        for (const [s, o] of [[l(d) - 0.3, -1], [r(d) + 0.3, 1]]) { const P0 = T.at(d, s), P1 = T.at(d + f * 1.5, s + o * y * 1.2); both(con, [down(P0, 0), down(P1, 0), down(P1, 0.2), down(P0, y - 0.3)]); }
      }
      const EVERY = opts.joined ? 0.65 : 0.61, FIRST = opts.joined && two ? (() => { let b = Infinity, k = 0; for (let d = 1000; d < 1300; d += 0.01) { const q = T.p(d), e = Math.hypot(q[0] + 4708.4183, q[2] + 17242.4597); if (e < b) { b = e; k = d; } } return k % 0.65; })() : 0;   // (joined: spaced as the Rogers Park film's, one of them where its is at Howard/Clark: info.lastCam)
      for (let d = FIRST; d < T.len; d += EVERY) for (const o of two ? [0, gap(d).side] : [0]) { const a = T.at(d, o); TIE.push([a[0], a[1] - (opts.joined ? 0.195 : 0.23), a[2], T.dir(d)]); }
    };
    line(W, { l: () => -2.9, r: (d) => gap(d).side + 2.9, spans: D.bridges, two: true });
    D.cta.forEach((c, i) => line(track(c.map(([x, y, z]) => [x, y + i * 0.012, z])), { l: () => -2.3, r: () => 2.3, spans: D.ctaBridges[i], two: false }));
    if (VERGES.length) scene.add(verge({ THREE, strips: VERGES }));
    add(bal.meshes(lit({}, "ballast"))); add(fill.meshes(lit({}, "grass"))); add(rail.meshes(lit({ roughness: 0.45, metalness: 0.35 }))); add(con.meshes(lit({}, "concrete")), true); add(steel.meshes(lit({ roughness: 0.7 })), true);
    const g = new THREE.BoxGeometry(0.23, 0.1, 2.55), m = new THREE.MeshStandardMaterial({ color: 0x75695c, roughness: 1 }), o = new THREE.Object3D(), groups = new Map();
    for (const t of TIE) { const k = Math.floor(t[0] / 400) + "," + Math.floor(t[2] / 400); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(t); }
    for (const l of groups.values()) { const I = new THREE.InstancedMesh(g, m, l.length); l.forEach((t, i) => { o.position.set(t[0], t[1], t[2]); o.rotation.set(0, -Math.atan2(t[3][2], t[3][0]), 0); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.receiveShadow = true; I.computeBoundingSphere(); scene.add(I); }
  }

  /* (no wires: north of the Webster Ave bridge the train runs on its battery, as in the Rogers Park film. Steven, 2026-12-26) */

  /* ---- buildings ---- */
  const NU = new Set(NORTHWESTERN_CAMPUS_OSM_IDS), NU_AREA = northwesternCampusArea(D.origin).map((q) => pairs(q));      // the campus is its own model
  const HCA = howardClarkAreaSite(D.origin).map((r) => pairs(r)), boxes = new Map(), key = (x, z) => Math.floor(x / 40) + "," + Math.floor(z / 40), list = [];
  for (const b of D.buildings) {
    const q = pairs(b.p), xs = q.map((p) => p[0]), zs = q.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), cx = xs.reduce((a, v) => a + v, 0) / q.length, cz = zs.reduce((a, v) => a + v, 0) / q.length;
    if (["roof", "train_station", "carport"].includes(b.k) && b.d < 40 || b.d < 4.5 || HCA.some((r) => inRing(cx, cz, r))) continue;
    for (let x = Math.floor(x0 / 40); x <= Math.floor(x1 / 40); x++) for (let z = Math.floor(z0 / 40); z <= Math.floor(z1 / 40); z++) { const k = x + "," + z; if (!boxes.has(k)) boxes.set(k, []); boxes.get(k).push([x0, z0, x1, z1]); } if (b.id !== 42703498 && !NU.has(b.id)) list.push(b);   // (Ryan Hall has its own model)
  }
  // those within 100 ft of our track in detail, their backs and sides to the railway (Steven, 2026-12-27); the rest by the walls' shader
  const closeBy = (b) => b.d < 30 && b.a > 45 && b.k !== "roof" && !(b.y > 3);
  buildFacades({ THREE, scene, list: list.filter((b) => !closeBy(b)), pairs, lit, Batch, hash, mix });
  buildStretch({ THREE, scene, lit, Batch, pairs, hash, mix, S, SB: W, only: list.filter(closeBy).map((b) => ({ ...b, q: pairs(b.p), sp: { s: 0xd9ceb8, top: "plain", plain: 1, door: 0, ...recorded(b), h: b.h, gable: recorded(b).gable ? 1 : 0, back: 1 } })) });
  const built = (x, z, pad = 1.5) => (boxes.get(key(x, z)) || []).some((b) => x > b[0] - pad && x < b[2] + pad && z > b[1] - pad && z < b[3] + pad) || HCA.some((r) => inRing(x, z, r));
  const station = buildHowardClark({ THREE, origin: D.origin, film: true, railY: opts.joined ? 5.8 : W.p(HC)[1] }); station.traverse((o) => { if (o.isMesh) { o.receiveShadow = true; o.castShadow = !o.material.transparent; } });   // (the canopies' shadows, as in the Rogers Park film)
  scene.add(buildHowardClarkArea({ THREE, origin: D.origin, film: true }), station);

  { const g = buildMainStHouse({ THREE, railY: W.p(2725)[1] }); scene.add(g); }   // the station house at Main St (Steven, 2026-12-27)
  { const g = buildRyanHall({ THREE, origin: D.origin }); g.position.y += 0.07; g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(g); }      // (its plaza just over the mapped paths)
  { const g = buildNorthwesternCampus({ THREE, origin: D.origin, water: false, trees: false, gaps: false }); g.position.y += 0.07; g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(g); }

  const HERE = [...howardClarkSite(D.origin), ...howardClarkAreaSite(D.origin)].map((r) => Array.isArray(r[0]) ? r : pairs(r));   // (none on the station or its neighbors, as in the Rogers Park film)
  const ownTrees = [];                                            // (brag-output/2026-12-26-cab-ride-joined/tools/make-backdrop.mjs gives the Rogers Park film those round Howard/Clark)
  /* ---- trees: OpenStreetMap's; rows along the streets; scattered over the parks and campus (assumed) ---- */
  const CTA = D.cta.map((c) => track(c.filter((_, i) => i % 6 === 0)));
  const railSide = (x, z) => { const k = W.near(x, z); let m = Math.min(Math.abs(k.side), Math.abs(k.side - 4)); for (const c of CTA) { const n = c.near(x, z), p = c.p(n.d); if (Math.hypot(p[0] - x, p[2] - z) < 60) m = Math.min(m, Math.abs(n.side)); } return { ...k, m }; };   // m: metres to the nearest track
  {
    const near = [], farT = [], roads = new Map(), pave = (x, z) => (roads.get(Math.floor(x / 12) + "," + Math.floor(z / 12)) || []).some(([a, b, c, d, w]) => { const l = (c - a) ** 2 + (d - b) ** 2 || 1, u = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / l)); return Math.hypot(x - a - (c - a) * u, z - b - (d - b) * u) < w; });
    for (const r of D.roads) { const q = pairs(r.p); for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8), seen = new Set(); for (let k = 0; k <= n; k++) for (const ox of [-6, 6]) for (const oz of [-6, 6]) { const c = Math.floor((mix(a[0], b[0], k / n) + ox) / 12) + "," + Math.floor((mix(a[1], b[1], k / n) + oz) / 12); if (seen.has(c)) continue; seen.add(c); if (!roads.has(c)) roads.set(c, []); roads.get(c).push([...a, ...b, r.w / 2 + 0.9]); } } }
    const wet = D.areas.filter((a) => ["water", "pitch", "beach"].includes(a.k)).map((a) => pairs(a.p)), ashore = [...shore, [-9000, -33000], [-9000, -5000]], land = (x, z) => inRing(x, z, ashore) && !shore.some((p) => (p[0] - x) ** 2 + (p[1] - z) ** 2 < 49);
    const put = (x, z, h, r) => { if (NU_AREA.some((a) => inRing(x, z, a)) || built(x, z, 1.8) || pave(x, z) || nearBusRoute(x, z, 12) || Math.abs(x + 4513) < 32 && z > -21490 && z < -21385) return; const k = railSide(x, z); if (k.m < 13 || opts.joined && k.d > -400 && k.d < 5200 && Math.abs(k.side - 2) < 100) return; (Math.abs(k.side) < 70 ? near : farT).push({ x, z, h, r, c: hash(x * 1.7 + z) }); };
    if (opts.joined) for (const [x, z, h, r, c] of LINE_TREES) {
      const k = railSide(x, z), off = Math.abs(k.side - 2.1), stop = stations.some((s) => s.i && k.d > s.p0 - 8 && k.d < s.p1 + 8); if (k.d < -400 || k.d > 5200 || off < (stop ? 15 : 10.5) + r * 0.5 || k.m < 6 + r * 0.5 || HERE.some((s) => inRing(x, z, s))) continue;
      (off < 45 ? near : farT).push({ x, z, h, r, c });
    }
    for (const [x, z] of D.trees) put(x, z, 9, 3.2);
    D.roads.forEach((r, j) => { if (!["residential", "tertiary", "unclassified"].includes(r.k)) return; const q = pairs(r.p); let left = 6 * hash(j);
      for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (; left < l; left += 12) { const u = left / l, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; for (const s of [-1, 1]) { const x = mix(a[0], b[0], u) + nx * s * (r.w / 2 + 1.8), z = mix(a[1], b[1], u) + nz * s * (r.w / 2 + 1.8); if (hash(x * 3.1 + z) < 0.72) put(x, z, 8 + 6 * hash(z), 3 + 1.8 * hash(x)); } } left -= l; } });
    const scatter = (q, step, much) => { const xs = q.map((p) => p[0]), zs = q.map((p) => p[1]); for (let x = Math.min(...xs); x < Math.max(...xs); x += step) for (let z = Math.min(...zs); z < Math.max(...zs); z += step) { if (hash(x * 0.37 + z * 1.91) > much) continue; const a = x + step * hash(x + z * 3), c = z + step * hash(z - x * 2); if (inRing(a, c, q) && !wet.some((w) => inRing(a, c, w)) && land(a, c)) put(a, c, 8 + 7 * hash(a), 3 + 2.2 * hash(c)); } };
    for (const a of D.areas) if (a.k === "park") scatter(pairs(a.p), 17, 0.5); scatter(campus[0], 14, 0.55);
    for (const q of northwesternCampusTrees(D.origin)) if (!nearBusRoute(q.x, q.z, 5)) farT.push(q);                       // the campus's own, from the LiDAR
    ownTrees.push(...near, ...farT);
    for (const m of [...(near.length ? S.leafyTrees(near) : []), ...S.leafyTrees(farT, true)]) for (const q of sections(THREE, m)) { q.castShadow = true; scene.add(q); }
  }

  /* ---- parked cars ---- */
  {
    const cars = []; D.roads.forEach((r, j) => { if (!["residential", "tertiary", "secondary"].includes(r.k)) return; const q = pairs(r.p); for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; for (let v = 9; v < l - 9; v += 6.6) for (const s of [-1, 1]) { const x = a[0] + ux * v - uz * s * (r.w / 2 - 1.2), z = a[1] + uz * v + ux * s * (r.w / 2 - 1.2), n = hash(x * 1.3 + z * 0.7); if (n > 0.55) continue; const k = W.near(x, z); if (Math.abs(k.side) > 330 || k.d < 20 || railSide(x, z).m < 9) continue; cars.push({ x, z, y: 0.07, heading: Math.atan2(-uz * s, ux * s), kind: Math.floor(hash(n * 3.31 + 0.7) * 4), color: PAINT[Math.floor(hash(n * 7.7 + j) * PAINT.length)], near: Math.abs(k.side) < 24 }); } } });
    scene.add(buildCars({ THREE, cars }).group);
  }

  /* ---- Main St and Davis St: a raised platform outside each track where Metra's are, with a canopy (assumed); the CTA's beside them ---- */
  const waiting = [];
  {
    const b = batch(), k = batch(), glow = batch(), signs = [], both = (B, q) => { B.quad(...q); B.quad(q[3], q[2], q[1], q[0]); }, WIDE = 4.4, HOUSE = [2703, 2744], byHouse = (s, f, d) => f > 0 && s.i === 1 && d > HOUSE[0] && d < HOUSE[1], cuts = (a, b) => [...new Set([...Array.from({ length: Math.ceil((b - a) / 4) }, (_, i) => a + 4 * i), ...HOUSE.filter((v) => v > a && v < b), b])].sort((p, q) => p - q);   // (HOUSE: where the station house backs the other track's platform, which is narrower there)
    const kit = peopleKit({ THREE, fine: true }), looks = [["commuter", 311], ["student", 318], ["nurse", 326], ["student", 377], ["elder", 341], ["commuter", 364]].map(([a, n]) => kit.bake([kit.person(a, n)]));
    for (const s of stations.slice(1)) {
      const own = [];
      for (const f of [-1, 1]) {                                     // f: our side (left), then the other track's
        const x = (d, o) => (f < 0 ? -1.62 - o : gap(d).side + 1.62 + o), Q = (d, e, o0, h0, o1, h1) => [W.at(d, x(d, o0), h0), W.at(e, x(e, o0), h0), W.at(e, x(e, o1), h1), W.at(d, x(d, o1), h1)];
        const CD = cuts(s.p0, s.p1); for (let i = 0; i + 1 < CD.length; i++) { const d = CD[i], e = CD[i + 1], hs = byHouse(s, f, (d + e) / 2), WIDE = hs ? 2.75 : 4.4;
          b.paint(0xb9b5ab, 0.96 + 0.06 * hash(d)); both(b, Q(d, e, 0, PLAT, WIDE, PLAT)); b.paint(0xd9a92e); both(b, Q(d, e, 0.02, PLAT + 0.012, 0.62, PLAT + 0.012)); b.paint(0x8f8b83); both(b, Q(d, e, 0, -0.4, 0, PLAT)); b.paint(0xaaa69b, 0.94 + 0.1 * hash(d * 1.7)); both(b, Q(d, e, WIDE, -W.p(d)[1], WIDE, PLAT + (hs ? 0 : 1.1))); if (!hs) { k.paint(0x15a3bb); both(k, Q(d, e, WIDE - 0.02, PLAT + 0.86, WIDE - 0.02, PLAT + 1.02)); }
          else { k.paint(0x3c4347); const R = (a, y, c, z, r) => k.rod(W.at(a, x(a, WIDE - 0.08), PLAT + y), W.at(c, x(c, WIDE - 0.08), PLAT + z), r); for (const [y, r] of [[0.14, 0.018], [1.12, 0.028]]) R(d, y, e, y, r); R(d, 0, d, 1.12, 0.03); const n = Math.round((e - d) / 0.16); for (let j = 1; j < n; j++) R(d + (e - d) * j / n, 0.14, d + (e - d) * j / n, 1.12, 0.009); } }
        for (const d of HOUSE) if (f > 0 && s.i === 1) { b.paint(0xaaa69b); both(b, [W.at(d, x(d, 2.75), -W.p(d)[1]), W.at(d, x(d, 4.4), -W.p(d)[1]), W.at(d, x(d, 4.4), PLAT + 1.1), W.at(d, x(d, 2.75), PLAT + 1.1)]); }
        for (const d of [s.p0, s.p1]) { b.paint(0xaaa69b); both(b, [W.at(d, x(d, 0), -W.p(d)[1]), W.at(d, x(d, WIDE), -W.p(d)[1]), W.at(d, x(d, WIDE), PLAT), W.at(d, x(d, 0), PLAT)]); }
        for (const d of [s.p0 + 0.12, s.p1 - 0.12]) {                // a metal picket fence across each end, as at the other films' stops (Steven, 2026-12-27)
          const o0 = 0.85, o1 = WIDE - 0.1, R = (oa, ya, ob, yb, r) => k.rod(W.at(d, x(d, oa), PLAT + ya), W.at(d, x(d, ob), PLAT + yb), r); k.paint(0x3c4347);
          for (let i = 0; i <= 3; i++) R(o0 + (o1 - o0) * i / 3, 0, o0 + (o1 - o0) * i / 3, 1.12, 0.03);
          for (const [y, r] of [[0.14, 0.018], [0.98, 0.018], [1.12, 0.028]]) R(o0, y, o1, y, r);
          for (let i = 1; i < 26; i++) R(o0 + (o1 - o0) * i / 26, 0.14, o0 + (o1 - o0) * i / 26, 0.98, 0.009);
        }
        const c0 = s.p0 + 18, c1 = s.p1 - 18;
        const CC = cuts(c0, c1); for (let i = 0; i + 1 < CC.length; i++) { const d = CC[i], e = CC[i + 1]; if (byHouse(s, f, (d + e) / 2)) continue; k.paint(0xc3c9cb); both(k, Q(d, e, 0.5, PLAT + 3.5, 4.5, PLAT + 3.05)); k.paint(0x15a3bb); both(k, Q(d, e, 0.5, PLAT + 3.28, 0.5, PLAT + 3.52)); glow.paint(0xfffaf0); both(glow, Q(d, e, 1.6, PLAT + 3.2, 1.75, PLAT + 3.2)); }
        for (let d = c0 + 2; d < c1; d += 8) { if (byHouse(s, f, d)) continue; k.paint(0x3a3e42); k.rod(W.at(d, x(d, 3.9), PLAT), W.at(d, x(d, 3.9), PLAT + 3.1), 0.08); k.rod(W.at(d, x(d, 3.9), PLAT + 3.05), W.at(d, x(d, 0.7), PLAT + 3.4), 0.05); }
        for (let d = s.p0 + 9; d < s.p1 - 6; d += 24) if (!byHouse(s, f, d)) signs.push([s, f > 0 && s.i === 1 && d > HOUSE[1] && d < HOUSE[1] + 9 ? HOUSE[1] + 9 : d, x(d, WIDE - 0.05), f, d + 12 > c0 && d + 12 < c1 && !byHouse(s, f, d + 12)]);
        for (let d = s.p0 + 14; d < s.p1 - 12; d += 5 + 9 * hash(d + f)) { const src = looks[Math.floor(hash(d * 7 + f) * looks.length)], m = new THREE.Mesh(src.geometry, src.material), t = W.dir(d); m.position.set(...W.at(d, x(d, 1.7 + 1.6 * hash(d * 3)), PLAT)); if (byHouse(s, f, d)) m.position.set(...W.at(d, x(d, 1.3 + hash(d * 3)), PLAT)); m.rotation.y = Math.atan2(t[0], t[2]) + (f < 0 ? -1 : 1) * Math.PI / 2 + (hash(d) - 0.5) * 0.8; m.castShadow = true; scene.add(m); if (f < 0) own.push(m); }
      }
      waiting.push({ s, list: own });
    }
    for (const p of D.platforms) if (p.cta && p.s > 1500) {        // the Purple Line's platforms, plain
      const q = pairs(p.p), c = CTA[p.j], m = [q.reduce((a, v) => a + v[0], 0) / q.length, q.reduce((a, v) => a + v[1], 0) / q.length], y = c.p(c.near(...m).d)[1] + 1.05; flat(q, y, new THREE.MeshStandardMaterial({ color: 0xa8997f, roughness: 1 }));
      b.paint(0x7d766a); q.forEach((v, i) => { const n = q[(i + 1) % q.length]; both(b, [[v[0], 0, v[1]], [n[0], 0, n[1]], [n[0], y, n[1]], [v[0], y, v[1]]]); });
      const at = q.map((v) => c.near(...v)), d0 = Math.min(...at.map((v) => v.d)) + 25, d1 = Math.max(...at.map((v) => v.d)) - 25, sd = at.reduce((a, v) => a + v.side, 0) / at.length; k.paint(0x9b9f9c); for (let d = d0; d < d1; d += 6) { const e = Math.min(d + 6, d1); both(k, [c.at(d, sd - 1.6, 4.1), c.at(e, sd - 1.6, 4.1), c.at(e, sd + 1.6, 4.1), c.at(d, sd + 1.6, 4.1)]); k.rod(c.at(d + 1, sd, 1.05), c.at(d + 1, sd, 4.1), 0.09); }
    }
    add(b.meshes(lit({}, "concrete")), true); add(k.meshes(lit({ roughness: 0.6 })), true); add(glow.meshes(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })));
    const faces = new Map(); for (const [s, d, side, f, hung] of signs) {
      if (!faces.has(s.name)) { const c = document.createElement("canvas"); c.width = 1024; c.height = 220; const g = c.getContext("2d"); g.fillStyle = "#0B7285"; g.fillRect(0, 0, 1024, 220); g.fillStyle = "#fff"; g.font = "700 140px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s.name, 512, 116, 960); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; faces.set(s.name, new THREE.MeshStandardMaterial({ map: x, roughness: 0.6 })); }
      const t = W.dir(d), m = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.71), faces.get(s.name)); m.position.set(...W.at(d, side - f * 0.04, PLAT + 1.95)); m.rotation.y = Math.atan2(t[2] * f, -t[0] * f); scene.add(m); if (!hung) continue;
      const u = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.52), faces.get(s.name)); u.position.set(...W.at(d + 12, side - f * 2.4, PLAT + 2.75)); u.rotation.y = Math.atan2(-t[0], -t[2]); scene.add(u); }
  }

  /* ---- trains ---- */
  const placeTrain = (cars, T, front, dir) => cars.children.forEach((c) => { const f = front - dir * c.userData.from, a = T.at(f), b = T.at(f - dir * c.userData.len); c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.lookAt(...a); });
  const makeTrain = (sign) => { const t = buildCrossTowner({ THREE, sill: PLAT, sign, consist: BEMU_CONSIST }); for (const p of t.userData.pans || []) p.raise(0); t.traverse((o) => { if (o.isMesh) o.castShadow = true; }); t.userData.train = true; scene.add(t); return t; };
  const train = makeTrain("Highland Park"), other = makeTrain("93rd/South Chicago");

  /* ---- timing: film seconds, at the Rogers Park film's 8 times real speed for this end of the line ---- */
  const JOINED = !!opts.joined, SPEEDUP = JOINED ? 6 : 8, VMAX = 30 * SPEEDUP, ACC = 0.7 * SPEEDUP * SPEEDUP, OPEN = 5, FLY = 21.5, FINAL = JOINED ? 27.2 : FLY, run = stations, phases = []; let T0 = OPEN;
  run.forEach((s, i) => { if (!i) return; const a = run[i - 1].stop, L = s.stop - a, vm = Math.min(VMAX, Math.sqrt(L * ACC)), ta = vm / ACC, tc = (L - vm * ta) / vm, dt = 2 * ta + tc; phases.push({ t0: T0, t1: T0 + dt, a, L, vm, ta, tc, i }); s.arrive = T0 + dt; s.leave = s.arrive + (i === run.length - 1 ? 2.4 : 4); T0 = s.leave; });
  run[0].arrive = 0; run[0].leave = OPEN;
  const last = run.at(-1), rideEnd = last.leave, credits = JOINED ? createCredits({ ctx, width, height, smooth, logos: opts.logos, from: rideEnd + FINAL }) : null, duration = Math.round((credits ? credits.duration : rideEnd + FINAL) * FPS) / FPS;   // (joined: brag-output/2026-12-26-cab-ride-joined; "Plan your own trip" and the credits follow the last shot)
  const where = (t) => { for (const p of phases) { if (t < p.t0) return { d: p.a, stop: p.i - 1 }; if (t < p.t1) { const x = t - p.t0, { vm, ta, tc, L } = p, s = x < ta ? 0.5 * ACC * x * x : x < ta + tc ? 0.5 * vm * ta + vm * (x - ta) : L - 0.5 * ACC * (p.t1 - t) ** 2, v = x < ta ? ACC * x : x < ta + tc ? vm : ACC * (p.t1 - t); return { d: p.a + s, v, next: p.i }; } } return { d: last.stop, stop: run.length - 1 }; };
  const MEET = [1980, (() => { let a = 0, b = T0; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; where(m).d < 1980 ? a = m : b = m; } return b; })()], otherAt = (t) => MEET[0] - (t - MEET[1]) * VMAX * 0.6;   // the train the other way: where and when it passes us

  /* Purple Line trains beside us, one each way, right-hand running as CTA's are: the south-bound one keeps to the near (west) track. Each passes us where given, at 45 mph */
  const CTA_V = 20 * SPEEDUP, timeAt = (d) => { let a = 0, b = T0; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; where(m).d < d ? a = m : b = m; } return b; };
  const purple = [{ j: 1, dir: -1, d: 3250, dest: "Loop", number: 5405, run: "515" }, { j: 4, dir: 1, d: 3560, dest: "Linden", number: 5447, run: "509" }].map((q) => {
    const T = CTA[q.j], g = buildCta5000Train({ THREE, line: "Purple", cars: 6, number: q.number, dest: q.dest, run: q.run }), a = W.at(q.d), d0 = T.near(a[0], a[2]).d, t0 = timeAt(q.d); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(g);
    const pt = (s) => { const [x, y, z] = T.p(q.dir > 0 ? s : T.len - s); return { x, y: y + 0.2, z }; };
    return { g, place: (t) => { const d = d0 + q.dir * (t - t0) * CTA_V; g.visible = d > 60 && d < T.len - 60; if (g.visible) placeCtaTrain(g, pt, q.dir > 0 ? d : T.len - d); } }; });

  /* ---- the cab and the cameras ---- */
  const camera = new THREE.PerspectiveCamera(62, width / height, 0.05, 12000), aerial = new THREE.PerspectiveCamera(46, width / height, 0.5, 14000); scene.add(camera, aerial);
  const black = new THREE.MeshBasicMaterial({ color: 0x0c0f10, fog: false, side: THREE.DoubleSide }), trimM = new THREE.MeshBasicMaterial({ color: 0x1b2124, fog: false });
  const cab = new THREE.Group(); camera.add(cab);
  const cbox = (w, h, d, x, y, z, m = black, rx = 0) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.rotation.x = rx; cab.add(q); return q; };
  cbox(2.6, 0.5, 0.5, 0, -0.85, -0.9); cbox(2.6, 0.3, 0.1, 0, 0.75, -0.9);
  {
    const ES = 2.1, EY = 2.75, C = FLIRT_CAB, P = (side, s2, y) => [side * C.halfWidth(s2, y), y - EY, s2 - ES], F = C.glassFoot(1.3), Tp = C.glassTop(1.3);
    for (const side of [-1, 1]) { const pos = []; const N = 16; for (let i = 0; i < N; i++) { const e = (k) => { const y = F + (Tp - F) * k / N, s2 = C.glassWrap(y); return [P(side, s2, y), P(side, s2 + 0.35, y)]; }, [a, b] = e(i), [c, d] = e(i + 1); pos.push(...a, ...b, ...d, ...a, ...d, ...c); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cab.add(new THREE.Mesh(g, black)); }
    if (opts.joined) for (const side of [-1, 1]) {                // the cab's sides below, above and behind the side window, as in the Rogers Park film
      const Q = C.SIDE_WIN, back = (y, u) => C.glassWrap(y) + (ES + 0.6 - C.glassWrap(y)) * u, pos = [];
      for (const at of [(u) => [[back(F, u), 1.2], [back(F, u), Math.min(Q.y0, F + 0.02)]], (u) => [[back(Tp, u), Q.y1], [back(Tp, u), 3.75]], (u) => { const y = Q.y0 + (Q.y1 - Q.y0) * u; return [[Q.back, y], [ES + 0.6, y]]; }])
        for (let i = 0; i < 8; i++) { const [[a, b], [d, c]] = [at(i / 8), at((i + 1) / 8)], q = [a, b, c, d].map(([s2, y]) => P(side, s2, y)); pos.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cab.add(new THREE.Mesh(g, black));
    }
  }
  const BEFORE = { from: "63rd", to: "Howard/Clark", at: [0,0.0316,0.0516,0.0766,0.1154,0.1793,0.2585,0.2873,0.3096,0.3643,0.4082,0.438,0.463,0.5102,0.5595,0.6159,0.7316,0.8133,0.8982,0.9637,1] };   // the Rogers Park film's line on the dashboard (its info.bar), kept until the doors close at Howard/Clark
  const F = "Helvetica, Arial, sans-serif", dash = buildDash({ THREE, cab, cbox, D, SB: W, stations: run, pairs, SPEEDUP, F, before: JOINED ? BEFORE : null });
  const V3 = (a) => new THREE.Vector3(...a);
  /* the last shot, flown like a drone: see flight.js */
  const fly = flight(W, last.stop, FLY - 0.5, smooth), finalShot = { t0: last.leave, cam: (t) => fly(t - last.leave) };
  const bus = buildBus({ THREE, from: last.leave + 8, to: last.leave + (JOINED ? 29 : 21), z0: -20850, z1: JOINED ? -21640 : -21340 }), nuBus = buildBus({ THREE, shuttle: true, from: last.leave + 9, to: last.leave + (JOINED ? 29 : 21), z0: -21590, z1: JOINED ? -20822 : -21090 }); scene.add(bus.g, nuBus.g); const labels = createLabels({ THREE, ctx, width, height, smooth });
  const X_FADE = 0.7, blur = opts.blur === 0 ? null : createMotionBlur({ THREE, renderer, scene, camera, movers: [train, other, ...purple.map((q) => q.g)] });
  const tmp = document.createElement("canvas"); tmp.width = width; tmp.height = height; const tctx = tmp.getContext("2d");
  const setCamera = (cam, eye, look) => { cam.position.copy(eye); cam.up.set(0, 1, 0); cam.lookAt(look); cam.updateMatrixWorld(true); };
  const LAST_CAM = { p: [-4706.391217062515,8.552211433229083,-17230.64606245479], q: [-0.008636105236019919,0.0848616607365819,0.0007355552987723667,0.9963550447414736] }; let FROM = null;   // (PARAMS=joined node tools/stills.mjs <dir> info:lastCam, in the Rogers Park film)
  let sunSet = false, cabPanel = -1, boarded = null;                // sunSet: this picture's shadows have their place; boarded: those waiting are on the train
  const draw = (t, shot, override) => {
    const w = where(t); placeTrain(train, W, w.d, 1); for (const q of purple) q.place(t); bus.place(t); nuBus.place(t); { const o = otherAt(t); other.visible = o > 120 && o < W.len - 200 && Math.abs(t - MEET[1]) < 14; if (other.visible) placeTrain(other, E, gap(o).d, -1); }
    for (const q of waiting) for (const m of q.list) m.visible = !(boarded ?? t > q.s.leave - 2) || t < q.s.arrive;
    let cam; if (override) { cam = aerial; aerial.near = 0.5; aerial.fov = override[2] ?? 46; aerial.updateProjectionMatrix(); setCamera(aerial, V3(override[0]), V3(override[1])); }
    else if (shot) { cam = aerial; const [a, b] = shot.cam(t); aerial.fov = 48; aerial.near = Math.min(Math.max((a[1] - 10) * 0.06, 0.3), 12); aerial.updateProjectionMatrix(); setCamera(aerial, V3(a), V3(b)); }
    else {
      cam = camera; setCamera(camera, V3(W.at(w.d - 1.2, 0, 2.75)), V3(W.at(w.d + 22, 0, 2.35)));
      const k = JOINED ? 1 - smooth((w.d - run[0].stop) / 60) : 0; if (k > 0) {   // joined: at Howard/Clark exactly the Rogers Park film's last picture (its info.lastCam), and eased from it as we pull out
        FROM ??= (() => { setCamera(camera, V3(W.at(run[0].stop - 1.2, 0, 2.75)), V3(W.at(run[0].stop + 22, 0, 2.35))); const r = { p: V3(LAST_CAM.p).sub(camera.position), q: new THREE.Quaternion(...LAST_CAM.q).multiply(camera.quaternion.clone().invert()) }; setCamera(camera, V3(W.at(w.d - 1.2, 0, 2.75)), V3(W.at(w.d + 22, 0, 2.35))); return r; })();
        camera.position.addScaledVector(FROM.p, k); camera.quaternion.premultiply(new THREE.Quaternion().slerp(FROM.q, k)); camera.updateMatrixWorld(true);
      }
    }
    train.visible = cam !== camera; cab.visible = cam === camera; sky.position.set(cam.position.x, -20, cam.position.z);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), size = 130 * Math.min(Math.max(cam.position.y / 40, 1), 6); fwd.y = 0; fwd.normalize();
    const c = cam.position.clone().addScaledVector(fwd, size * 0.72); c.y = 0; const snap = size * 2 / 4096 * 8; c.x = Math.round(c.x / snap) * snap; c.z = Math.round(c.z / snap) * snap;
    if (!sunSet && sun.shadow.camera.right !== size) { Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size }); sun.shadow.camera.updateProjectionMatrix(); }
    if (override) sunSet = false; if (!sunSet) { sun.target.position.copy(c); sun.position.copy(c).addScaledVector(SUN, 450); sun.target.updateMatrixWorld(); sunSet = true; renderer.shadowMap.needsUpdate = true; }
    if (blur?.intercept(cam)) return; renderer.render(scene, cam);
  };
  const picture = (c, t, shot) => { sunSet = false; if (cabPanel !== t) { dash.draw(where(t), t); cabPanel = t; }
    if (blur && !shot) blur.accumulate(c, (at) => draw(Math.max(0, at), shot), t, SHUTTER / FPS, opts.passes ?? 3);
    else if (blur) { const n = opts.passes === 1 ? 4 : 8; for (let i = 0; i < n; i++) { aerial.setViewOffset(width, height, ((i + 0.5) / n - 0.5) * 1.5, ((i * 3 % n + 0.5) / n - 0.5) * 1.5, width, height); draw(t, shot); c.globalAlpha = 1 / (i + 1); c.drawImage(gl, 0, 0); } aerial.clearViewOffset(); c.globalAlpha = 1; }
    else { draw(t, shot); c.globalAlpha = 1; c.drawImage(gl, 0, 0); } };
  const story = createStory({ ctx, width, smooth, S: run, joined: JOINED });
  /* the clock: the X1 that leaves 93rd at 7:52 AM is at Davis St at 8:56 (crosstowner-xroutes-gtfs); back from there at the film's speed */
  const secs = (t) => { let c = 0, at = 0; for (const s of run) { if (t <= s.arrive) return c + (t - at) * SPEEDUP; c += (s.arrive - at) * SPEEDUP; if (t < s.leave) return c + 30 * (t - s.arrive) / (s.leave - s.arrive); c += 30; at = s.leave; } return c + (t - at); }, C0 = JOINED ? 31747.2 : 8 * 3600 + 56 * 60 - secs(last.arrive);   // (joined: carried on from the Rogers Park film's clock at Howard/Clark, its info.clock)
  const badge = (t) => { const a = smooth((t - 0.4) / 0.6) * (1 - smooth((t - rideEnd) / 0.8)); if (a <= 0.01) return; const K = width / 1280 * 0.95, h = 34 * K, c = C0 + secs(t), p2 = (v) => String(Math.floor(v) % 60).padStart(2, "0"), clock = ((Math.floor(c / 3600) + 11) % 12 + 1) + ":" + p2(c / 60) + ":" + p2(c) + " AM", label = SPEEDUP + "× speed";
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.font = "700 " + 16 * K + "px " + F; const wa = ctx.measureText(label).width; ctx.font = "500 " + 15 * K + "px " + F; const w = 64 * K + wa + ctx.measureText(JOINED ? "00:00:00 AM" : "0:00:00 AM").width, x = width - w - 32 * width / 1280, y = 32 * width / 1280;
    ctx.fillStyle = "rgba(8,14,18,0.78)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); ctx.fillStyle = "#35d07f"; for (const dx of [0, 9 * K]) { ctx.beginPath(); ctx.moveTo(x + 13 * K + dx, y + 10 * K); ctx.lineTo(x + 22 * K + dx, y + h / 2); ctx.lineTo(x + 13 * K + dx, y + h - 10 * K); ctx.fill(); }
    ctx.fillStyle = "#fff"; ctx.font = "700 " + 16 * K + "px " + F; ctx.fillText(label, x + 38 * K, y + h / 2 + K); ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.font = "500 " + 15 * K + "px " + F; ctx.fillText(clock, x + 52 * K + wa, y + h / 2 + K); ctx.restore(); };
  let STREETS_X = [];
  const hud = JOINED ? createHud({ ctx, width, captions: CAPTIONS, hide: (t) => t > last.arrive, streets: STREETS_X = crossings({ roads: D.roads, T: W, len: last.stop, stops: run.map((s) => [s.p0 ?? s.stop - 110, s.p1 ?? s.stop + 10]), at: timeAt }) }) : null;
  const overlay = (t) => { hud?.(t); if (opts.cards !== false) { if (t > last.leave + X_FADE) labels(aerial, t, [{ at: bus.top(), text: "CTA #201 bus", color: "#35b6f2", from: last.leave + 9.3, to: JOINED ? last.leave + 21.4 : duration + 9, rise: 40 }, { at: [nuBus.g.position.x, 0.2, nuBus.g.position.z], text: "Northwestern shuttle", color: "#b79cf0", from: last.leave + 10.6, to: JOINED ? last.leave + 21.4 : duration + 9, rise: -34 }, { at: [-4509, 25, -21440], text: "Ryan Hall", color: "#f4a300", from: last.leave + 9.8, to: JOINED ? last.leave + 21.4 : duration + 9, rise: 74 }]); story.draw(t); } badge(t);
    const k = height / 1080, w = where(t), s = run[w.stop ?? w.next], a = w.stop !== undefined ? Math.min(smooth((t - s.arrive + 0.2) / 0.4), smooth((s.leave + 0.9 - t) / 0.6)) : Math.max(smooth((t - s.arrive + 1.6) / 0.5), run[w.next - 1] ? 1 - smooth((t - run[w.next - 1].leave) / 0.8) : 0);
    const show = w.stop !== undefined ? s : t > s.arrive - 1.8 ? s : run[w.next - 1]; if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha = a; ctx.font = "700 " + 46 * k + "px " + F; const tw = ctx.measureText(show.name).width; ctx.font = "500 " + 27 * k + "px " + F; const bw = Math.max(tw, ctx.measureText(show.exit).width) + 150 * k;
    ctx.fillStyle = "rgba(9,20,28,0.82)"; ctx.beginPath(); ctx.roundRect(56 * k, 56 * k, bw, 122 * k, 14 * k); ctx.fill();
    ctx.fillStyle = "#13808a"; ctx.beginPath(); ctx.roundRect(78 * k, 80 * k, 74 * k, 74 * k, 12 * k); ctx.fill(); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "800 " + 38 * k + "px " + F; ctx.fillText("X1", 115 * k, 130 * k);
    ctx.textAlign = "left"; ctx.font = "700 " + 46 * k + "px " + F; ctx.fillText(show.name, 174 * k, 118 * k); ctx.fillStyle = "#b9cbd4"; ctx.font = "500 " + 27 * k + "px " + F; ctx.fillText(show.exit, 174 * k, 158 * k); ctx.restore();
  };
  const render = (t) => {
    t = Math.min(Math.max(t, 0), duration); if (credits && t >= rideEnd + FINAL + 2) { ctx.globalAlpha = 1; credits.draw(t); return; } const s = t >= finalShot.t0 ? finalShot : null, q = waiting.find((v) => Math.abs(t - v.s.leave + 2) < 0.3), k = s ? smooth((t - s.t0) / X_FADE) : 0;
    if (!s && q) { boarded = false; picture(ctx, t, null); boarded = true; picture(tctx, t, null); ctx.globalAlpha = smooth((t - q.s.leave + 2.3) / 0.6); ctx.drawImage(tmp, 0, 0); ctx.globalAlpha = 1; boarded = null; }
    else if (!s || k >= 1) picture(ctx, t, s); else { picture(ctx, t, null); picture(tctx, t, s); ctx.globalAlpha = k; ctx.drawImage(tmp, 0, 0); ctx.globalAlpha = 1; }
    overlay(t); if (credits) return credits.draw(t); const f = smooth((t - duration + 1.1) / 1); if (f > 0) { ctx.fillStyle = "rgba(0,0,0," + f + ")"; ctx.fillRect(0, 0, width, height); }
  };
  const view = (x, y, z, lx, ly, lz, fov = 46, t = 20) => { draw(t, null, [[x, y, z], [lx, ly, lz], fov]); ctx.drawImage(gl, 0, 0); };
  const beside = (d, side, up, d2, side2, up2, fov = 46, t = 0) => { draw(t, null, [W.at(d, side, up), W.at(d2, side2, up2), fov]); ctx.drawImage(gl, 0, 0); };
  return { render, duration, view: beside, spot: view, info: { get trees() { return ownTrees.map((q) => { const k = W.near(q.x, q.z); return [q.x, q.z, q.h, q.r, q.c, k.d, k.side].map((v) => +v.toFixed(2)); }); }, streets: STREETS_X.map((x) => [x.n, +x.from.toFixed(1), +x.to.toFixed(1)]), cards: story.cards.map((c) => [+c.from.toFixed(1), +c.to.toFixed(1), c.kicker]), duration, ride: rideEnd, stations: run.map((s) => [s.name, +s.stop.toFixed(0), +s.arrive.toFixed(1), +s.leave.toFixed(1)]) }, debug: { renderer, scene, origin: D.origin, SB: W, NB: E, stations, PLAT, canvas: out } };
}
