/*
 * The X1 from South Chicago (93rd) to 63rd St, from the operator's seat: up the Metra Electric's South Chicago branch,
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
import { BEMU_CONSIST } from "../model-library/flirt-powerpack/flirt-powerpack.js";      // the battery train, as in the Rogers Park film
import { buildStation63rd, station63rdPlaces, STATION_63RD_CENTRE } from "../model-library/station-63rd/station-63rd.js";
import { buildWoodlawnCentral, woodlawnCentralSite } from "../model-library/woodlawn-central/woodlawn-central.js";
import { buildQuantumParkSouthWorks } from "../model-library/quantum-park-south-works/quantum-park-south-works.js";
import { buildAdvocateSouthWorksHospital } from "../model-library/advocate-south-works-hospital/advocate-south-works-hospital.js";
import { buildSacredApartments, sacredApartmentsSite, sacredApartmentsTrees } from "../model-library/sacred-apartments/sacred-apartments.js";
import { buildSteelworkersParkOreWalls } from "../model-library/steelworkers-park-ore-walls/steelworkers-park-ore-walls.js";
import { buildApostolicChurchOfGod } from "../model-library/apostolic-church-of-god/apostolic-church-of-god.js";
import { buildGreatRepublic } from "../model-library/great-republic/great-republic.js";
import { buildCalumetFisheries } from "../model-library/calumet-fisheries/calumet-fisheries.js";
import { buildStarbucks71st, starbucks71stCars } from "../model-library/starbucks-71st-stony-island/starbucks-71st-stony-island.js";
import { buildThriveExchange } from "../model-library/thrive-exchange/thrive-exchange.js";
import { buildSouthShoreCulturalCenter, southShoreCulturalCenterBuildingFootprints } from "../model-library/south-shore-cultural-center/south-shore-cultural-center.js";
import { buildStretch, stretchTakes, settle, MODELED } from "./stretch.js";
import { buildFacades } from "./facades.js";
import { buildCars, PAINT } from "../model-library/chicago-cars/chicago-cars.js";
import { buildStreet } from "./street.js";
import { createStory } from "./story.js";
import { createHud, crossings } from "./hud.js";
import CAPTIONS from "./captions-joined.js";
import OPENING from "./opening-path.js";
import { PARK, TERMINAL, TREES } from "./grounds.js";
import { buildPark, lotCars } from "./park.js";
import { buildTerminal } from "./terminal.js";
import { buildStations, STATION_KEEP_CLEAR } from "./stations.js";
import { buildLots, metraLotCars } from "./lots.js";
import { createCredits, FADE } from "./credits.js";
import { buildSouthWorks, SW_COAST, SW_HOLES, swArea, swTakes, swWater } from "./southworks.js";
import { buildBlocks } from "./blocks.js";
import { buildDash } from "./dash.js";
import { peopleKit } from "../model-library/_lib/people.js";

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

// an InstancedMesh split into squares `cell` metres wide, so those out of the picture (or the sun's) aren't drawn
export function sections(THREE, mesh, cell = 400) {
  const cells = new Map(), m = new THREE.Matrix4(), c = new THREE.Color();
  for (let i = 0; i < mesh.count; i++) { mesh.getMatrixAt(i, m); const k = Math.floor(m.elements[12] / cell) + "," + Math.floor(m.elements[14] / cell); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(i); }
  return [...cells.values()].map((list) => {
    const q = new THREE.InstancedMesh(mesh.geometry, mesh.material, list.length); Object.assign(q.userData, mesh.userData);
    list.forEach((i, j) => { mesh.getMatrixAt(i, m); q.setMatrixAt(j, m); if (mesh.instanceColor) { mesh.getColorAt(i, c); q.setColorAt(j, c); } });
    q.computeBoundingSphere(); return q;
  });
}

export function createRide(THREE, D, out, width, height, opts = {}) {
  D.buildings.forEach(settle);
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
  const SB = track(D.sb), NB0 = track(D.nb);
  /* North of 93rd St, D.nb strings two tracks and the crossover between them into one line, which doubles back along SB (Steven saw the
     tangled rails, 2026-12-27). Here they are apart: NB runs into SB from the east, and WEST leaves SB for the track past the station's west side. */
  const joined2 = (P, u, Q, v) => {                              // from P to Q every 2 m, leaving along u and arriving along v
    const l = Math.hypot(Q[0] - P[0], Q[2] - P[2]), n = Math.round(l / 2);
    return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = 2 * t ** 3 - 3 * t * t + 1, b = t ** 3 - 2 * t * t + t, c = 3 * t * t - 2 * t ** 3, e = t ** 3 - t * t; return [0, 1, 2].map((k) => a * P[k] + b * l * u[k] + c * Q[k] + e * l * v[k]); });
  };
  const along2 = (i) => { const a = NB0.pts[i - 1], b = NB0.pts[i + 1], l = Math.hypot(b[0] - a[0], b[2] - a[2]); return [(b[0] - a[0]) / l, 0, (b[2] - a[2]) / l]; }, level = (t) => [t[0], 0, t[2]];
  const NBE = 3702, WSB = NB0.pts.length - 154;                  // the last point of D.nb's own track before the switch, and the first of the west one after it (by point: its d runs uneven past the hairpins)
  const NB = track(NB0.pts.slice(0, NBE).concat(joined2(NB0.pts[NBE], along2(NBE), SB.p(8304), level(SB.dir(8304)))));
  const WEST = track(joined2(SB.p(8124), level(SB.dir(8124)), NB0.pts[WSB], along2(WSB)).concat(NB0.pts.slice(WSB + 1)));
  const gap = (d) => { const a = SB.at(d), n = NB0.near(a[0], a[2]); return { d: n.d, side: -n.side }; };   // the northbound track beside it: side < 0, to its left
  /* Trains keep to the left-hand track, as in the Rogers Park film (Steven, 2026-12-26). Going north that is the west one, SB. The trains the other way run on the east one, EAST: from 63rd to
     past 67th St the main line's inner east track (D.tracks has it 4 m east of SB), then NB, and at 93rd St the end of SB, which NB runs into
     and which leads to the platform's east side. "southbound" and "northbound" in the names SB and NB are the railroad's own. Every d in this
     film is metres along SB from its north end, so our train's d falls as it goes; on(d) turns one into metres along EAST. */
  const EAST = (() => {
    const pts = [], best = new Map(), near4 = (d, s, y) => { const k = Math.round(d / 6), e = Math.abs(s + 4); if (e < 0.9 && (!best.has(k) || e < best.get(k)[0])) best.set(k, [e, d, s, y]); };
    for (const o of D.tracks) { if (!o.e) continue; const q = []; for (let i = 0; i < o.p.length; i += 2) q.push([o.p[i], o.p[i + 1]]); for (let i = 0; i + 1 < q.length; i++) for (let u = 0; u < 1; u += 0.2) { const x = mix(q[i][0], q[i + 1][0], u), z = mix(q[i][1], q[i + 1][1], u); if (z < SB.p(0)[2] - 10 || z > SB.p(860)[2]) continue; const m = SB.near(x, z); if (m.d > -2 && m.d < 844) near4(m.d, m.side, o.h ? mix(o.h[i], o.h[i + 1], u) : SB.p(m.d)[1]); } }
    for (const [, d, s, y] of [...best.values()].sort((a, b) => a[1] - b[1])) { const p = SB.at(d, s); pts.push([p[0], y, p[2]]); }
    for (let d = 4; d < NB.len; d += 2) pts.push(NB.p(d)); for (let d = 8306; d < SB.len; d += 2) pts.push(SB.p(d)); pts.push(SB.p(SB.len));
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));      // every 2 m, with the joins smoothed over
    const n = Math.round(cum.at(-1) / 2); let q = Array.from({ length: n + 1 }, (_, i) => { const v = cum.at(-1) * i / n; let a = 0, b = cum.length - 1; while (b - a > 1) { const m = (a + b) >> 1; cum[m] <= v ? a = m : b = m; } const f = (v - cum[a]) / (cum[b] - cum[a] || 1); return [0, 1, 2].map((k) => mix(pts[a][k], pts[b][k], f)); });
    for (let r = 0; r < 3; r++) q = q.map((p, i) => { const w = Math.min(5, i, q.length - 1 - i); if (!w) return p; const o = [0, 0, 0]; for (let j = i - w; j <= i + w; j++) for (let k = 0; k < 3; k++) o[k] += q[j][k] / (2 * w + 1); return o; });
    return track(q);
  })();
  const ON = (() => { let a = Array.from({ length: Math.ceil(SB.len / 10) + 2 }, (_, i) => { const p = SB.p(i * 10); return EAST.near(p[0], p[2]).d; }); for (let r = 0; r < 3; r++) a = a.map((v, i) => (i && i < a.length - 1 ? (a[i - 1] + v + a[i + 1]) / 3 : v)); return a; })();
  const on = (d) => { if (d <= 0) return ON[0] + d; const u = Math.min(d / 10, ON.length - 1.0001), i = Math.floor(u); return mix(ON[i], ON[i + 1], u - i); };
  const C63 = [(STATION_63RD_CENTRE[0] - D.origin[0]) * 111320 * Math.cos(D.origin[1] * Math.PI / 180), (D.origin[1] - STATION_63RD_CENTRE[1]) * 111070];
  const in63 = (x, z) => z > C63[1] - 138 && z < C63[1] + 144 && Math.abs(x - C63[0]) < 70;   // the 63rd St model's own ground

  const pairs = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  // Woodlawn Central's sub areas (all but the church's own, the last): what's there now makes way for it
  const WC = woodlawnCentralSite(D.origin).slice(0, -1).map((r) => pairs(r)), inWC = (x, z) => z < 9600 && WC.some((q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; });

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
  const shore = pairs(D.shore), far = 9000;
  if (shore.length > 2) {
    const n = shore[0], s = shore[shore.length - 1];
    flat([[-far, -far + 14000], [-far, n[1] - 4000], [n[0], n[1] - 4000], ...SW_COAST, [s[0], s[1] + 5000], [-far, s[1] + 5000]], 0, S.grain(new THREE.MeshStandardMaterial({ color: 0x8d9577, roughness: 1 }), "grass"), SW_HOLES);   // (SW_COAST: this shore with the Calumet River let into it)
    const w = new THREE.Mesh(new THREE.PlaneGeometry(24000, 24000).rotateX(-Math.PI / 2), S.water({ color: 0x2f6f8c, sky: { haze: HAZE, mid: new THREE.Color(0x9cc1e6), top: new THREE.Color(0x3c7dcb) }, sun: SUN }));
    w.position.set(12000 + Math.min(...shore.map((p) => p[0])) - 50, -1.6, s[1] - 3000); scene.add(w);
  } else flat([[-far, -far], [far, -far], [far, far], [-far, far]].map(([x, z]) => [x + 4000, z + 12000]), 0, S.grain(new THREE.MeshStandardMaterial({ color: 0x8d9577, roughness: 1 }), "grass"));
  {
    const M = { park: S.grain(new THREE.MeshStandardMaterial({ color: 0x74905a, roughness: 1 }), "grass"), pitch: new THREE.MeshStandardMaterial({ color: 0x8b8a6c, roughness: 1 }), parking: S.grain(new THREE.MeshStandardMaterial({ color: 0x83827f, roughness: 1 }), "asphalt"),
      beach: S.grain(new THREE.MeshStandardMaterial({ color: 0xd9cba6, roughness: 1 }), "ground"), water: new THREE.MeshStandardMaterial({ color: 0x3d7089, roughness: 0.35 }) }, Y = { park: 0.006, beach: 0.007, pitch: 0.013, parking: 0.013, water: 0.026 };
    for (const a of D.areas) if (!(a.k === "water" && a.rel || swArea(a) || inWC(a.p[0], a.p[1]) && a.k === "parking")) { const q = pairs(a.p); if (a.far || !q.some(([x, z]) => in63(x, z))) flat(q, Y[a.k], M[a.k]); }   // (far: from backdrop.js)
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
    const Y = { service: 0.046, footway: 0.07, path: 0.07, pedestrian: 0.07, cycleway: 0.07, residential: 0.053, unclassified: 0.053 };   // layers at least 6 mm apart, or they flicker (lint.html): 71st St's walks 0.02, the track bed 0.03, streets 0.046 to 0.06, walks 0.07, their lines, crossings 0.092
    for (const r of D.roads) {
      const q = pairs(r.p); if (q.every(([x, z]) => in63(x, z) || inWC(x, z))) continue;
      if (r.k === "service" && Math.hypot(q[0][0] - 5593, q[0][1] - 12445) < 3 && Math.hypot(q.at(-1)[0] - 5614, q.at(-1)[1] - 12473) < 3) { walk.paint(0xb9b4a8); ribbon(walk, [...q, [5619, 12480]], 4.4, 4.4, 0.066); continue; }   // in front of Thrive Exchange's shops: a walk, not a driveway (KOO's ground floor plan has no garage)
      const foot = ["footway", "path", "pedestrian", "cycleway"].includes(r.k), y = r.b ? 5 : Y[r.k] ?? 0.06;
      if (foot) { if (r.f === "crossing") { mark.paint(0xd8d6cf); ribbon(mark, q, r.w / 2, r.w / 2, 0.092); } else { walk.paint(0xb9b4a8, 0.94 + 0.1 * hash(q[0][0])); ribbon(walk, q, r.w / 2, r.w / 2, y); } continue; }
      road.paint(r.k === "service" ? 0x8b8984 : 0x77777a, line71(r.n) ? 0.985 : 0.94 + 0.1 * hash(q[0][1])); ribbon(road, q, r.w / 2, r.w / 2, y);
      if (line71(r.n) && r.k !== "service") { walk.paint(0xb9b4a8); ribbon(walk, q, r.w / 2 + 4.6, r.w / 2 + 4.6, 0.02); if (r.o) { mark.paint(0xe6e4de); for (let i = 0; i + 1 < q.length; i++) { const [u, v] = [q[i], q[i + 1]], n = Math.max(1, Math.round(Math.hypot(v[0] - u[0], v[1] - u[1]) / 8)); for (let k = 0; k < n; k++) { const f = (j) => [mix(u[0], v[0], j / n), mix(u[1], v[1], j / n)], c = SB.near(...f(k + 0.5)); if (c.d > 2838 && c.d < (c.side < 0 ? 3738 : 3560)) continue; ribbon(mark, [f(k), f(k + 1)], -(r.w / 2 - 2.5), r.w / 2 - 2.35, y + 0.016); } } } }
      else if (["primary", "secondary", "tertiary", "trunk"].includes(r.k) && !r.o) { mark.paint(0xd9b64a); ribbon(mark, q, 0.2, -0.08, y + 0.012); ribbon(mark, q, -0.08, 0.2, y + 0.016); }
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
    const BK = D.bank, TR0 = 884, TU0 = 1040, TU1 = 1204, inBank = (z) => BK && z > SB.p(236)[2] && z < BK.south[BK.south.length - 1].z;   // the trench from TR0, the tunnel from TU0 to TU1 (2025 aerial)
    /* the switches past 67th St, where a main track parts from each of ours: how far off it is at each metre of ours, so that they
       share long ties and one bed until there's room between them, and the mains' height eased from ours to their own */
    const SW = new Map([[SB, []], [NB, []], [WEST, []]]), SPLIT = 2.6, turn = (T, d) => (BK && SW.get(T)[Math.round(d)]) || 0;
    if (BK) for (const o of D.tracks) {
      const q = pairs(o.p); if (!o.h) continue; const h0 = [...o.h];
      q.forEach(([x, z], i) => {                                  // no lower than the bank it lies on
        const m = SB.near(x, z), j = Math.round((m.d - BK.d0) / 4), r = BK.rows[j]; if (!r || m.d > 1250) return; const s = m.side > 0 ? m.side : -m.side - r.g, l = m.side > 0 ? r.r : r.l, k = (s - 2.6) / 4; if (k < 0 || k > l.length - 2) return;
        const a = Math.floor(k); o.h[i] = Math.max(o.h[i], mix(l[a], l[a + 1], k - a) / 10 + 0.12);
      });
      q.forEach(([x, z], i) => { const m = SB.near(x, z), k = smooth((m.d - 215) / 25) * smooth((560 - m.d) / 25); if (k > 0 && m.side > -27 && m.side < 11) o.h[i] = mix(o.h[i], SB.p(m.d)[1], k); });   // level with ours round 65th St's crossovers, as rails that cross must be
      q.forEach(([x, z], i) => { const m = SB.near(x, z); if (m.d < 836 || m.d > 960 || m.side > 6 || m.side < gap(m.d).side - 6) return; const s = Math.min(Math.abs(m.side), Math.abs(m.side - gap(m.d).side)); h0[i] = o.h[i]; o.h[i] = mix(SB.p(m.d)[1], h0[i], smooth((s - 1.5) / 2.2)); });
      for (let i = 0; i + 1 < q.length; i++) for (let k = 0; k < 8; k++) { const x = mix(q[i][0], q[i + 1][0], k / 8), z = mix(q[i][1], q[i + 1][1], k / 8); for (const T of [SB, NB]) { const m = T.near(x, z), c = Math.round(m.d), s = m.side; if (m.d < 836 || m.d > 960 || Math.abs(s) > 6 || (T === SB ? s < 0.1 : s > -0.1)) continue; const w = SW.get(T); if (!w[c] || Math.abs(s) < Math.abs(w[c])) w[c] = s; } }
    }
    // a bridge's girders stand up beside its track, but not where another track is too close for a train to pass them (at the switches)
    const LINES = [SB, NB, WEST].map((T) => T.pts.map((p) => [p[0], p[2]])).concat(D.tracks.map((o) => pairs(o.p)));
    const X65 = [374, 401], deck65 = (d, s) => d > X65[0] - 6 && d < X65[1] + 6 && s > -25.5 && s < 9.8;   // 65th St's bridge is one deck of ballast from side to side (2025 aerial)
    const in65 = (p) => { const m = SB.near(p[0], p[2]); return deck65(m.d, m.side); }, crowded = (p, self) => in65(p) || LINES.some((q, k) => { if (k === self) return false; for (let i = 0; i + 1 < q.length; i++) { const [ax, az] = q[i], ex = q[i + 1][0] - ax, ez = q[i + 1][1] - az, u = Math.min(1, Math.max(0, ((p[0] - ax) * ex + (p[2] - az) * ez) / (ex * ex + ez * ez || 1))); if (Math.hypot(p[0] - ax - ex * u, p[2] - az - ez * u) < 2.6) return true; } return false; });
    const girder = (P0, P1, y0, y1, up, self) => {                 // from P0 to P1 along the track, y0 and y1 the bed's height there
      const n = Math.max(1, Math.round(Math.hypot(P1[0] - P0[0], P1[2] - P0[2]) / 1)), at = (i, h) => [mix(P0[0], P1[0], i / n), mix(y0, y1, i / n) + h, mix(P0[2], P1[2], i / n)], low = Array.from({ length: n + 1 }, (_, i) => crowded(at(i, 0), self));
      for (let i = 0; i < n; i++) { const h = low[i] || low[i + 1] ? 0 : up, q = [at(i, -1.13), at(i + 1, -1.13), at(i + 1, h), at(i, h)]; con.quad(...q); con.quad(q[3], q[2], q[1], q[0]); }
    };
    /* the crossovers either side of 65th St: long ties under both tracks where two run together, as in the aerial */
    const across = (q, p, t) => { for (let i = 0; i + 1 < q.length; i++) { const f = (v) => (v[0] - p[0]) * t[0] + (v[1] - p[2]) * t[2], a = f(q[i]), b = f(q[i + 1]); if (a * b > 0 || a === b || Math.abs(a) > 400) continue; const u = a / (a - b), x = mix(q[i][0], q[i + 1][0], u) - p[0], z = mix(q[i][1], q[i + 1][1], u) - p[2]; return -t[2] * x + t[0] * z; } return null; };
    const near65 = (o) => { const m = SB.near(o.p[0], o.p[1]); return m.d > 200 && m.d < 580; }, XO = D.tracks.filter((o) => !o.m && near65(o)).map((o) => pairs(o.p)), HOST = [SB.pts.map((p) => [p[0], p[2]])].concat(D.tracks.filter((o) => o.m && near65(o)).map((o) => pairs(o.p)));
    const tie65 = (a, t, own) => {                                  // a tie at a: [its middle's shift, its length] or nothing where another track's ties carry this one
      if (!own) return HOST.some((q) => { const s = across(q, a, t); return s !== null && Math.abs(s) < 2.1; }) ? null : [0, 2.55];
      let l = -1.275, r = 1.275; for (const q of XO) { const s = across(q, a, t); if (s !== null && Math.abs(s) < 2.1) { l = Math.min(l, s - 1.275); r = Math.max(r, s + 1.275); } } return [(l + r) / 2, r - l];
    };
    const lay = (T, d0, d1, side0) => {                           // one of the branch's two tracks
      for (let d = d0; d < d1; d += 4) {
        const a = T.at(d), e = T.at(d + 4); if (in63(a[0], a[2])) continue;
        const h = a[1], k = SB.near(a[0], a[2]).d, L = (dd, s, up) => T.at(dd, s, up);
        bal.paint(0xa39c90); const w = 2.35; bal.quad(L(d, w, -0.17), L(d + 4, w, -0.17), L(d + 4, -w, -0.17), L(d, -w, -0.17));
        if (h > 0.6 && (!inBank(a[2]) || isBridge(k))) {          // on its fill: grassy slopes
          fill.paint(0x7f8a62); for (const s of [1, -1]) { const y0 = h - 0.17, y1 = e[1] - 0.17, A = L(d, s * w, -0.17), B = L(d + 4, s * w, -0.17), c = L(d + 4, s * (w + y1 * 1.4), 0), f = L(d, s * (w + y0 * 1.4), 0); c[1] = f[1] = 0; if (isBridge(k)) continue; s > 0 ? fill.quad(f, c, B, A) : fill.quad(A, B, c, f); }
          if (isBridge(k)) { con.paint(0x59605f); for (const s of [1, -1]) girder(L(d, s * w, 0), L(d + 4, s * w, 0), h - 0.17, e[1] - 0.17, 0.67, T === SB ? 0 : 1); con.quad(L(d, -w, -1.3), L(d + 4, -w, -1.3), L(d + 4, w, -1.3), L(d, w, -1.3)); }
        }
      }
      for (let d = d0; d < d1; d += 2) for (const s of [-0.7525, 0.7525]) {
        const a = T.at(d, s); if (in63(a[0], a[2])) continue;
        rail.paint(0xb9bcbf); rail.quad(T.at(d, s + 0.037), T.at(d + 2, s + 0.037), T.at(d + 2, s - 0.037), T.at(d, s - 0.037));
        rail.paint(0x6d4f3d); for (const k of [1, -1]) { const A = T.at(d, s + k * 0.045), B = T.at(d + 2, s + k * 0.045), c = T.at(d + 2, s + k * 0.045, -0.17), f = T.at(d, s + k * 0.045, -0.17); k > 0 ? rail.quad(f, c, B, A) : rail.quad(A, B, c, f); }
      }
      for (let d = d0; d < d1; d += 0.61) { const a = T.at(d); if (!in63(a[0], a[2]) && !onX(SB.near(a[0], a[2]).d)) { if (T === SB && d > 200 && d < 560) { const t = T.dir(d), [s, l] = tie65(a, t, true); TIE.push([a[0] - t[2] * s, a[1] - 0.14, a[2] + t[0] * s, t, l / 2.55]); continue; } if (T !== SB && a[2] > SB.p(8000)[2] - 400) { const m = SB.near(a[0], a[2]); if (m.d > 8100 && m.d < 8320 && Math.abs(m.side) < SPLIT) continue; }   // SB's long ties carry it
        const w = turn(T, d), v = Math.abs(w) < SPLIT && w ? T.at(d, w / 2) : a; TIE.push([v[0], a[1] - 0.14, v[2], T.dir(d), v === a ? 1 : (2.55 + Math.abs(w)) / 2.55]); } }
    };
    const room = (T) => { for (let d = 884; d < 960; d += 4) if (Math.min(...[0, 4, 8, 12].map((k) => Math.abs(turn(T, T.near(...SB.at(d + k).filter((_, i) => i !== 1)).d)) || 9)) >= 3.98) return d; return 940; }, TRR = BK ? room(SB) : 0, TRL = BK ? room(NB) : 0;   // each wall starts where its main track leaves room for it
    // the two switches north of 93rd St: long ties under both tracks until they are apart
    const shared = (T) => (p) => { const m = SB.near(p[0], p[2]); return m.d > 8100 && m.d < 8320 && Math.abs(m.side) < SPLIT ? m : null; };
    for (const T of [NB, WEST]) for (const p of T.pts) { const m = shared(T)(p); if (m) for (const c of [Math.floor(m.d), Math.floor(m.d) + 1]) SW.get(SB)[c] = m.side; }
    lay(SB, 0, SB.len); lay(NB, 0, NB.len); lay(WEST, 0, WEST.len);
    if (BK) { bal.paint(0xa39c90); for (let d = X65[0] - 8; d < X65[1] + 8; d += 4) for (let s = -25.5; s < 9.8; s += 5.05) bal.quad(SB.at(d, s + 5.05, -0.185), SB.at(d + 4, s + 5.05, -0.185), SB.at(d + 4, s, -0.185), SB.at(d, s, -0.185)); }
    /* the railroad's bank from 63rd St south, from the 2022 LiDAR (tools/build-data.py), and our tracks' way down through it:
       a walled trench between the main tracks, a tunnel under the southbound ones, and a mouth on the bank's east side at street
       level. The trench, the tunnel's mouths and the ten openings in its roof are placed from the county's 2025 aerial; its
       walls' look, its lights and the grade are assumed. */
    if (BK) {
      const TOP = 0xa39c90, GRASS = 0x7b8b5a, H = (v) => (v ? v / 10 - 0.12 : -0.3), tone = (y, steep, crest) => (crest < 0 && y > 2 || y > crest && crest > 0 && steep < 0.32 ? TOP : GRASS);
      const cell = (A, B, C, E, crest = 3.6) => {                               // A, B along the line; C, E beside them farther right
        if (Math.max(A[1], B[1], C[1], E[1]) < 0) return; const lo = Math.min(A[1], B[1], C[1], E[1]), hi = Math.max(A[1], B[1], C[1], E[1]), c = tone((lo + hi) / 2, (hi - lo) / 4, crest), step = (A[1] + C[1]) - (B[1] + E[1]), wall = Math.abs(step) > 5, m = wall ? con : c === TOP ? bal : fill;   // (an abutment, at a street)
        if (wall) { const N = (p, q) => [mix(p[0], q[0], 0.06), q[1], mix(p[2], q[2], 0.06)]; if (step > 0) [B, E] = [N(A, B), N(C, E)]; else [A, C] = [N(B, A), N(E, C)]; }
        m.paint(wall ? 0xb1ab9d : c, 0.95 + 0.1 * hash(A[0] + A[2])); m.quad(C, E, B, A);
      };
      /* past the tunnel the bank's raw heights step from one row to the next: evened out to a plain grass slope (Steven, 2026-12-25) */
      const even = (g, sr, sk) => g.map((row, i) => row.map((v, k) => { let a = 0, n = 0; for (let j = Math.max(0, i - 3 * sr); j <= Math.min(g.length - 1, i + 3 * sr); j++) for (let m = Math.max(0, k - 2); m <= Math.min(row.length - 1, k + 2); m++) { const w = Math.exp(-0.5 * (((j - i) / sr) ** 2 + ((m - k) / sk) ** 2)); a += w * g[j][m]; n += w; } return a / n < 1.5 && v < 4 ? 0 : a / n; }));
      if (!BK.evened) { BK.evened = true; const i0 = Math.ceil((TU1 + 4 - BK.d0) / 4), near = even(BK.rows.slice(i0).map((r) => r.r), 3, 0.8), far = even(BK.south.slice(0, 25).map((r) => r.h), 3, 0.8); near.forEach((r, i) => { BK.rows[i0 + i].r = r.map((v, k) => (i0 + i > BK.rows.length - 6 && k > 2 ? Math.max(0, v - 3) : k ? v : Math.min(v, BK.rows[i0 + i].r[0]))); }); far.forEach((h, i) => { const u = Math.min(1, (24 - i) / 5); BK.south[i].h = h.map((v, k) => mix(BK.south[i].h[k], v, u)); }); }
      const wing = (d) => mix(5.6, 0.5, Math.min(1, Math.max(0, d - TU1) / 40));   // the wall beside the southbound track past the tunnel
      const base = (d) => (d >= TU0 && d <= TU1 + 44 ? 3.5 : 2.75), W = (d) => (d >= TU0 ? 3.2 : 2.45);   // the walls' distance from each track's middle: as far as the main tracks beside the trench allow, and farther inside the tunnel
      const row = (i) => { const r = BK.rows[i], d = BK.d0 + 4 * i, P = (s, v) => { const p = SB.at(d, s); return [p[0], H(v), p[2]]; }; return { d, g: r.g, r: r.r.map((v, k) => P(k ? 2.6 + 4 * k : base(d), v)), l: r.l.map((v, k) => P(-r.g - (k ? 2.6 + 4 * k : base(d)), v)), c: [P(-r.g - 2.6, r.c), P(2.6, r.c)] }; }, ease = (q) => { if (q.d > 844 && q.d < 912) { const y = SB.p(q.d)[1]; for (const [v, T] of [[q.r[0], SB], [q.l[0], NB]]) { const s = Math.abs(turn(T, T.near(v[0], v[2]).d)) || 0; if (s < 4) v[1] = Math.min(v[1], mix(y, v[1], smooth((s - 1.5) / 2.2)) - 0.25); } } return q; };
      for (let i = 0; i + 1 < BK.rows.length; i++) {
        const a = ease(row(i)), b = ease(row(i + 1)), by = D.bridges.some(([p, q]) => a.d > p - 22 && a.d < q + 18); for (const q of [a, b]) if (q.d >= TU1 && q.d < TU1 + 44) q.r[0][1] = wing(q.d) - 0.2; if (in63(a.r[0][0], a.r[0][2])) continue;
        for (let k = 0; k + 1 < a.r.length; k++) cell(a.r[k], b.r[k], a.r[k + 1], b.r[k + 1], a.d > TU1 - 4 ? 3.6 : Math.min(a.r[k + 1][1], b.r[k + 1][1]) > 4 || by && a.r[k + 1][1] > 4 ? -1 : 3.6);
        for (let k = 0; k + 1 < a.l.length; k++) cell(a.l[k + 1], b.l[k + 1], a.l[k], b.l[k], (by ? Math.max : Math.min)(a.l[k + 1][1], b.l[k + 1][1]) > 4 ? -1 : 3.6);
        if (a.d < TR0) { const u = (p, d) => [p[0], Math.min(p[1], SB.p(d)[1] - 0.3), p[2]]; cell(u(a.l[0], a.d), u(b.l[0], b.d), u(a.r[0], a.d), u(b.r[0], b.d)); }
        else if (a.d >= TU0 + 32 && a.d < TU1) { const y = (q) => Math.max(q.l[0][1], q.r[0][1], 5.9), e = (p, h) => [p[0], h, p[2]]; cell(e(a.l[0], y(a)), e(b.l[0], b.d >= TU1 ? y(a) : y(b)), e(a.r[0], y(a)), e(b.r[0], b.d >= TU1 ? y(a) : y(b))); }
      }
      for (let i = 0; i + 1 < BK.south.length; i++) {
        const [a, b] = [BK.south[i], BK.south[i + 1]], P = (r, k) => [r.x - r.t[1] * (-52 + 4 * k), H(r.h[k]), r.z + r.t[0] * (-52 + 4 * k)];
        for (let k = 0; k + 1 < a.h.length; k++) for (let j = 0; j < 4; j++) {   // (in strips a metre wide, each no higher than a slope up from our track's edge allows: the grass lay over the rails by the tunnel's mouth, 2026-12-27)
          const Z = (r, u) => P(r, k).map((v, n) => mix(v, P(r, k + 1)[n], u)), q = [Z(a, j / 4), Z(b, j / 4), Z(a, (j + 1) / 4), Z(b, (j + 1) / 4)]; for (const v of q) { const s = SB.near(v[0], v[2]).side; v[1] = Math.min(v[1], Math.max(-0.3, (s - 2.9) * 0.85 - 0.3)); } cell(...q, Math.max(...a.h) / 10 - 1.3); }
      }
      // the trench's walls, bed and coping; the tunnel's walls and roof
      const WALL = 0xa8a294, IN = 0x8d887d, G = (d) => -gap(d).side, edge = (d) => row(Math.min(Math.max(Math.round((d - BK.d0) / 4), 0), BK.rows.length - 1));
      for (const [d, s] of [[TRR, 2.6], [TRL, -(-gap(TRL).side) - 2.6]]) { const p = SB.at(d, s), v = SB.dir(d), y = SB.p(d)[1] - 0.5, t = edge(d)[s > 0 ? "r" : "l"][0][1] + 0.34; con.paint(0xb7b2a5); con.box(p[0], (y + t) / 2, p[2], 0.25, (t - y) / 2, 0.17, v[0], v[2]); }   // the walls' ends
      const roofAt = (d) => { const e = edge(Math.min(d, TU1 - 4)); return Math.max(e.l[0][1], e.r[0][1], 5.9); };
      const face = (d, e, s, f, y0, y1, z0, z1, right) => { const q = [[d, s, y0], [e, f, y0], [e, f, z1], [d, s, z0]].map(([k, o, y]) => { const p = SB.at(k, o); return [p[0], y, p[2]]; }); right ? con.quad(...q) : con.quad(q[3], q[2], q[1], q[0]); };
      for (let d = TR0; d < TU1 + 44; d += 4) {
        const e = d + 4, y = Math.min(SB.p(d)[1], SB.p(e)[1]) - 0.5, a = edge(d), b = edge(e), tunnel = d >= TU0 && d < TU1, past = d >= TU1;
        bal.paint(0x958e82); const w = W(d); { const r = d < TRR ? 2.9 : w, l = d < TRL ? 2.9 : w, q = [SB.at(d, r, -0.2), SB.at(e, r, -0.2), SB.at(e, -G(e) - l, -0.2), SB.at(d, -G(d) - l, -0.2)]; bal.quad(...q); }
        for (const right of [true, false]) {
          if (d < (right ? TRR : TRL)) continue;
          const s = right ? w : -G(d) - w, f = right ? w : -G(e) - w, o = right ? 0.3 : -0.3, A = right ? a.r[0] : a.l[0], B = right ? b.r[0] : b.l[0];
          let t0 = tunnel ? roofAt(d) - 0.8 : A[1] + 0.35, t1 = tunnel ? roofAt(e) - 0.8 : B[1] + 0.35;
          if (past) { if (!right) continue; t0 = wing(d); t1 = wing(e); }   // the wall holding the bank back beside the southbound track
          con.paint(tunnel ? IN : WALL, 0.93 + 0.12 * hash(d + (right ? 0.5 : 0))); face(d, e, s, f, y, 0, t0, t1, !right);
          if (!tunnel) { con.paint(0xb7b2a5); face(d, e, s + o, f + o, 0, 0, t0, t1, right); const q = [[d, s, t0], [e, f, t1], [e, f + o, t1], [d, s + o, t0]].map(([k, z, v]) => { const p = SB.at(k, z); return [p[0], v, p[2]]; }); right ? con.quad(q[3], q[2], q[1], q[0]) : con.quad(...q); }
          if (!tunnel && d % 12 === 0) { con.paint(0x7d786d); const p = SB.at(d, s - Math.sign(o) * 0.012), v = SB.dir(d); con.box(p[0], (y + t0) / 2, p[2], 0.03, (t0 - y) / 2, 0.015, v[0], v[2]); }   // joints
        }
        if (tunnel) {                                              // the roof: a slab, open along its middle at the north end
          const open = d < TU0 + 28, z = roofAt(d), z1 = roofAt(e), m = -G(d) / 2, SL = (k0, k1, s0, s1, up, y2) => { const q = [[k0, s1], [k1, s1], [k1, s0], [k0, s0]].map(([k, s]) => { const p = SB.at(k, s); return [p[0], y2, p[2]]; }); up ? con.quad(...q) : con.quad(q[3], q[2], q[1], q[0]); };
          con.paint(0x77736a); const l = -G(d) - w - 0.35, r = w + 0.35;
          if (!open) SL(d, e, l, r, false, z - 0.8); else { SL(d, e, l, m - 0.95, false, z - 0.8); SL(d, e, m + 0.95, r, false, z - 0.8); }
          if (d < TU0 + 32) { con.paint(0xb3aea2); if (!open) SL(d, e, l, r, true, z + 0.12); else { SL(d, e, l, m - 0.95, true, z + 0.12); SL(d, e, m + 0.95, r, true, z + 0.12); } }
        }
      }
      for (let k = 0; k <= 10; k++) { const d = TU0 + k * 2.8, m = -G(d) / 2, p = SB.at(d + 0.4, m), v = SB.dir(d); con.paint(0xa39e92); con.box(p[0], roofAt(d) - 0.34, p[2], 0.42, 0.46, 0.96, v[0], v[2], true); }   // the bars between the ten openings
      for (const s of [-0.95, 0.95]) for (let d = TU0; d < TU0 + 28; d += 4) { const m = -G(d) / 2 + s, p = SB.at(d + 2, m), v = SB.dir(d + 2); con.paint(0xa39e92); con.box(p[0], roofAt(d) - 0.3, p[2], 2, 0.5, 0.06, v[0], v[2], true); }
      for (const [d, dir] of [[TU0, -1], [TU1, 1]]) {              // the mouths: a deep beam across, and on the east side the wall it sits in
        const W0 = dir < 0 ? 2.45 : 3.2, l = -G(d) - W0, z = roofAt(d), v = SB.dir(d), c = SB.at(d + dir * 0.25, (l + W0) / 2), half = (W0 - l) / 2; con.paint(0xb9b3a5); con.box(c[0], z - 0.12, c[2], 0.3, 0.8, half + 0.5, v[0], v[2], true); con.paint(0xc6c0b2); con.box(c[0], z + 0.72, c[2], 0.4, 0.09, half + 0.7, v[0], v[2], true);
        if (dir < 0) for (const s of [W0 + 0.45, l - 0.45]) { con.paint(0xaaa497); const p = SB.at(d + 0.3, s), y = SB.p(d)[1] - 0.5; con.box(p[0], (y + z) / 2, p[2], 0.3, (z - y) / 2, 0.45, v[0], v[2]); }   // (the tunnel is wider than the trench)
        if (dir > 0) for (const [s0, s1] of [[W0, W0 + 9], [l - 5.5, l]]) { con.paint(0xb3ad9f); const p = SB.at(d + 0.25, (s0 + s1) / 2), h = z + 0.6; con.box(p[0], h / 2, p[2], 0.3, h / 2, (s1 - s0) / 2, v[0], v[2]); }
      }
      const glow = new Batch(THREE, 1e4); glow.paint(0xffe9bd); for (let d = TU0 + 38; d < TU1 - 4; d += 14) for (const s of [W(d) - 0.1, -G(d) - W(d) + 0.1]) { const p = SB.at(d, s), v = SB.dir(d); glow.box(p[0], SB.p(d)[1] + 3.5, p[2], 0.55, 0.07, 0.05, v[0], v[2], true); }
      add(glow.meshes(new THREE.MeshBasicMaterial({ vertexColors: true })));
    }
    // the main line's and CN's tracks, on the bank at its own height
    for (const o of D.tracks) {
      const q = pairs(o.p), T = o.h ? track(q.map(([x, z], i) => [x, o.h[i], z])) : track(q.map(([x, z]) => [x, 5.55, z]).flatMap((p, i, l) => { if (!i) return [p]; const a = l[i - 1], n = Math.max(1, Math.round(Math.hypot(p[0] - a[0], p[2] - a[2]) / 6)); return Array.from({ length: n }, (_, k) => [mix(a[0], p[0], (k + 1) / n), 5.55, mix(a[2], p[2], (k + 1) / n)]); }));
      for (let i = 0; i + 1 < T.pts.length; i++) {
        const a = T.pts[i], b = T.pts[i + 1]; if (in63(a[0], a[2])) continue;
        const m = SB.near(a[0], a[2]), n_ = SB.near(b[0], b[2]), own = (v) => { const g = gap(v.d).side; return v.side > g / 2 ? v.side : g - v.side; }, close = BK && m.d > 846 && m.d < 1000 && m.side < 6 && m.side > gap(m.d).side - 6, l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, nx = -(b[2] - a[2]) / l, nz = (b[0] - a[0]) / l, P = (p, s, y) => [p[0] + nx * s, y, p[2] + nz * s];
        if (m.d > 1250 && Math.abs(m.side) < 60 && !o.m) continue;
        const w = m.d > 872 && m.d < TU0 && Math.abs(m.side) < 14 ? 1.5 : 2.4, y = a[1] - 0.17, z = b[1] - 0.17; bal.paint(0xa39c90);
        if (close) {                                              // beside one of ours: its bed ends in a slope down to ours, until the trench's wall begins
          const sd = (m.side > gap(m.d).side / 2 ? 1 : -1), D0 = own(m), D1 = own(n_), run = sd * (nx * SB.dir(m.d)[2] * -1 + nz * SB.dir(m.d)[0]) > 0 ? 1 : -1;      // which way is away from ours
          const i0 = Math.min(1.5, Math.max(0, D0 - 1.3)), i1 = Math.min(1.5, Math.max(0, D1 - 1.3)), q = [P(a, 1.7 * run, y), P(b, 1.7 * run, z), P(b, -i1 * run, z), P(a, -i0 * run, y)]; run > 0 ? bal.quad(...q) : bal.quad(q[3], q[2], q[1], q[0]);
          if (D0 > 1.3 && D0 < 4.6) { const u = [P(a, -i0 * run, y), P(b, -i1 * run, z), P(b, -Math.max(i1, D1 - 1.42) * run, Math.min(z, SB.p(n_.d)[1] - 0.2)), P(a, -Math.max(i0, D0 - 1.42) * run, Math.min(y, SB.p(m.d)[1] - 0.2))]; if (m.d < (sd > 0 ? TRR : TRL)) run > 0 ? bal.quad(...u) : bal.quad(u[3], u[2], u[1], u[0]); }
        } else bal.quad(P(a, w, y), P(b, w, z), P(b, -w, z), P(a, -w, y));
        if (o.b) { con.paint(0x59605f); for (const s of [w, -w]) girder(P(a, s, y), P(b, s, z), y, z, 0.6, 2 + D.tracks.indexOf(o)); con.quad(P(a, -w, y - 1.3), P(b, -w, z - 1.3), P(b, w, z - 1.3), P(a, w, y - 1.3)); }
        else if (!inBank(a[2])) { fill.paint(0x7f8a62); fill.quad(P(a, w + 7, 0), P(b, w + 7, 0), P(b, w, z), P(a, w, y)); fill.quad(P(a, -w, y), P(b, -w, z), P(b, -w - 7, 0), P(a, -w - 7, 0)); }
        rail.paint(0xb9bcbf); for (const s of [-0.75, 0.75]) rail.quad(P(a, s + 0.037, y + 0.18), P(b, s + 0.037, z + 0.18), P(b, s - 0.037, z + 0.18), P(a, s - 0.037, y + 0.18)); if (Math.abs(m.side) < 30 && m.d < 1300) { rail.paint(0x6d4f3d); for (const s of [-0.75, 0.75]) for (const k of [1, -1]) { const e = s + k * 0.045, q = [P(a, e, y), P(b, e, z), P(b, e, z + 0.18), P(a, e, y + 0.18)]; k > 0 ? rail.quad(...q) : rail.quad(q[3], q[2], q[1], q[0]); } }
      }
      for (let d = 0; d < T.len; d += 0.61) { const a = T.p(d); if (!in63(a[0], a[2]) && Math.hypot(a[0] - SB.p(700)[0], a[2] - SB.p(700)[2]) < 900 && !(BK && [SB, NB].some((T) => { const v = T.near(a[0], a[2]); return v.d > 836 && v.d < 960 && Math.abs(v.side) < SPLIT; }))) { const t = T.dir(d), q = SB.near(a[0], a[2]).d, k = q > 200 && q < 580 ? tie65(a, t, o.m) : [0, 2.55]; if (k) TIE.push([a[0] - t[2] * k[0], a[1] - 0.14, a[2] + t[0] * k[0], t, k[1] / 2.55]); } }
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
    for (const l of groups.values()) { const I = new THREE.InstancedMesh(g, m, l.length); l.forEach((t, i) => { o.position.set(t[0], t[1], t[2]); o.rotation.set(0, -Math.atan2(t[3][2], t[3][0]), 0); o.scale.set(1, 1, t[4] || 1); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.receiveShadow = true; I.computeBoundingSphere(); scene.add(I); }
  }
  /* the overhead: black poles between the tracks with two crossarms (Commons, 2014), a contact and a messenger wire per
     track, and feeders along the arms; portals over the main line's fill */
  const poles = [], M63 = opts.main63, overhead = [];                 // (overhead: our two tracks' wires, for the linter: [from, to, d0, d1, which track, contact 0 or messenger 1])
  {
    const b = batch(), w = batch(400), GREY = 0x34383a;
    let last = null;
    const REAL = new Set([1857, 1920, 2704, 4658, 4752, 5395, 5486, 6229, 6317, 7122, 7189]);   // poles at the island stops, read by eye from the 2025 aerial; the others are spaced evenly, clear of ramps, stairs and station houses
    const GANTRY = [[769, -16.6, 11.4], [847, -16.6, 11.4], [929, -20.4, 11.6], [997, -21.7, 10.7], [1092, -14, 13.4], [1180, 10.6, 38.5]];   // over all the electrified tracks, from the 2025 aerial and the LiDAR
    /* a post near s that stands clear of every track, as near to s as there's room (found by the linter's track check, 2026-12-25) */
    const NEARBY = [SB, NB, WEST].map((T) => T.pts.map((p) => [p[0], p[2]])).concat(D.tracks.map((o) => pairs(o.p)));
    const clear = (d, s) => { const p = SB.at(d, 0), t = SB.dir(d), at = []; for (const q of NEARBY) for (let i = 0; i + 1 < q.length; i++) { const f = (v) => (v[0] - p[0]) * t[0] + (v[1] - p[2]) * t[2], a = f(q[i]), b = f(q[i + 1]); if (a * b > 0 || a === b) continue; const u = a / (a - b), v = -t[2] * (mix(q[i][0], q[i + 1][0], u) - p[0]) + t[0] * (mix(q[i][1], q[i + 1][1], u) - p[2]); if (Math.abs(v) < 60) at.push(v); }
      let best = s, room = 0; for (let k = 0; k <= 60; k++) for (const v of [s - k * 0.1, s + k * 0.1]) { const m = Math.min(...at.map((x) => Math.abs(x - v))); if (m >= 2.5) return v; if (m > room + 0.35) { room = m; best = v; } } return best; };
    if (D.bank) for (const [d, l0, r0] of GANTRY) { const l = clear(d, l0), r = clear(d, r0);
      const y = Math.max(5.2, SB.p(d)[1]); b.paint(GREY); const P = (s, h) => { const p = SB.at(d, s); return [p[0], h, p[2]]; };
      for (const s of [l, r]) b.rod(P(s, 3), P(s, y + 8.4), 0.2); for (const h of [7.4, 8.3]) b.rod(P(l, y + h), P(r, y + h), 0.11);
      for (let s = l, k = 0; s < r - 0.5; s += 1.6, k++) b.rod(P(s, y + (k % 2 ? 7.4 : 8.3)), P(Math.min(s + 1.6, r), y + (k % 2 ? 8.3 : 7.4)), 0.05);
    }
    for (let d = 10; d < SB.len - 4; d += 1) {
      if (!REAL.has(d) && (last !== null && d - last < 52 || [...REAL].some((v) => v > d && v - d < 34) || STATION_KEEP_CLEAR.some(([p, q]) => d > p - 0.6 && d < q + 0.6))) continue;
      if (onX(d, 2.5) || (D.bank && d > 688 && d < 769)) continue;    // no poles on 67th St's platforms
      if (D.bank && d > 740 && d < 1212) { const q = GANTRY.find((v) => v[0] === d) || (d > 1040 && d < 1204 && d % 14 === 0); if (q) { poles.push({ d, k: "roof" }); last = d; } continue; }
      const g = gap(d), a = SB.at(d); if (in63(a[0], a[2])) continue;
      if (M63 && d < 740) { poles.push({ d, k: "far" }); last = d; continue; }      // (joined: the Rogers Park film's frames and wires stand there, below)
      const mid = g.side / 2, wide = -g.side;
      if (wide > 3.2 && wide < 14 && d > (D.bank ? 1212 : STREET0 - 100)) {
        const t = SB.dir(d), P = (s, y) => SB.at(d, mid + s, y);
        /* one steel pole, as in the 2014 photos of 71st St: insulators on the top arm, a short arm, the wide level arm that carries both
           tracks' wires, and a short double arm below */
        const half = Math.max(2.75, Math.abs(mid) + 0.35), BROWN = 0x37302d, arm = (h, y, r = 0.07) => b.rod(P(-h, y), P(h, y), r); b.paint(BROWN);
        { const c = P(0, 5.6); b.box(c[0], c[1], c[2], 0.17, 6.05, 0.13, t[0], t[2], true); }
        arm(1.4, 11.6); arm(1, 10.65, 0.06); arm(half, 9.55, 0.075); arm(1.4, 8.8, 0.06); arm(1.4, 8.35, 0.06);
        for (const s of [-1, 1]) { b.rod(P(0, 10.5), P(s * half * 0.62, 9.6), 0.025); b.rod(P(s * 1.05, 8.35), P(s * 1.05, 8.8), 0.05); }
        b.paint(0x8a5442); for (const s of [-1.25, -0.6, 0.6, 1.25]) b.rod(P(s, 11.65), P(s, 11.92), 0.06); for (const s of [-1, 1]) { b.rod(P(s * 0.9, 10.4), P(s * 0.9, 10.62), 0.055); b.rod(P(-s * mid, 9.28), P(-s * mid, 9.52), 0.06); b.rod(P(s * 1.3, 8.9), P(s * 1.3, 9.1), 0.05); }
        poles.push({ d, k: "mid" }); last = d;
      } else {                                                    // a pole each side, a beam across
        const L0 = Math.min(0, g.side > -30 ? g.side : 0) - 3.3, bank = D.bank && d < 1250, lo = bank ? clear(d, L0) : L0, hi = bank ? clear(d, 3.3) : 3.3; b.paint(d > 8200 ? 0x9aa0a3 : GREY);   // (93rd St's are light gray: Commons, 2024)
        for (const s of [lo, hi]) { const p = SB.at(d, s); b.rod([p[0], Math.min(p[1], 0.5) - 0.5, p[2]], [p[0], a[1] + 8.6, p[2]], 0.15); } b.rod(SB.at(d, lo, 7.7), SB.at(d, hi, 7.7), 0.09); b.rod(SB.at(d, lo, 8.3), SB.at(d, hi, 8.3), 0.07);
        poles.push({ d, k: "two" }); last = d;
      }
    }
    const WH = (d) => 5.75 - (D.bank ? 1.35 * smooth((d - 985) / 50) * smooth((1262 - d) / 50) : 0), low = (d) => D.bank && d > 1036 && d < 1208;   // the contact wire's height, lower through the tunnel
    w.paint(0x2b2d2f);
    for (let i = 0; i + 1 < poles.length; i++) {
      if (M63 && poles[i + 1].k === "far") continue;
      const p = poles[i], q = poles[i + 1], hung = p.k === "mid" && q.k === "mid", n = hung ? 10 : 4;
      for (let k = 0; k < n; k++) {
        const u = k / n, v = (k + 1) / n, d0 = mix(p.d, q.d, u), d1 = mix(p.d, q.d, v), top = (z) => (z.k === "mid" ? 3.5 : 1.25), sag = (x) => mix(top(p), top(q), x) - ((top(p) + top(q)) / 2 - 0.5) * 4 * x * (1 - x), g0 = gap(d0).side, g1 = gap(d1).side;
        for (const [s0, s1] of [[0, 0], [g0, g1]]) { if (Math.abs(s0) > 30) continue; [[WH(d0), WH(d1)], !low(d0) && !low(d1) && [WH(d0) + sag(u), WH(d1) + sag(v)]].forEach((h, m) => { if (!h) return; const A = SB.at(d0, s0, h[0]), B = SB.at(d1, s1, h[1]); w.rod(A, B, 0.012); overhead.push([A, B, d0, d1, s0 === 0 && s1 === 0 ? 0 : 1, m]); }); if (hung && k) w.rod(SB.at(d0, s0, WH(d0)), SB.at(d0, s0, WH(d0) + sag(u)), 0.006); }
        if (p.k === "mid" && q.k === "mid") for (const [s, y] of [[-1.25, 11.92], [-0.6, 11.92], [0.6, 11.92], [1.25, 11.92], [-0.9, 10.4], [0.9, 10.4]]) w.rod(SB.at(d0, g0 / 2 + s, y - 3.2 * u * (1 - u)), SB.at(d1, g1 / 2 + s, y - 3.2 * v * (1 - v)), 0.013);
      }
    }
    add(b.meshes(lit({ roughness: 0.8 })), true); add(w.meshes(lit()));
    if (M63) {                                                    // joined: the main line's frames, wires and one wide bed, as the Rogers Park film has them (tools/make-main63.mjs), on this film's rails
      const railY = (x, z) => SB.p(SB.near(x, z).d)[1], here = ([x, z], to) => { const m = SB.near(x, z); return m.d < to && Math.abs(m.side) < 60; }, steel = new THREE.MeshStandardMaterial({ color: 0x59605f, roughness: 0.8, metalness: 0.3 }), o = new THREE.Object3D();
      const F = M63.frames.filter((f) => here(f[0], 740)), posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 8.2, 0.28), steel, F.length * 2), beams = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.3, 0.3), steel, F.length);
      F.forEach(([l, r], i) => {
        const y = railY((l[0] + r[0]) / 2, (l[1] + r[1]) / 2), a = -Math.atan2(r[1] - l[1], r[0] - l[0]); o.rotation.set(0, a, 0); o.scale.set(1, 1, 1);
        [l, r].forEach((p, k) => { o.position.set(p[0], y + 4, p[1]); o.updateMatrix(); posts.setMatrixAt(i * 2 + k, o.matrix); });
        o.scale.set(Math.hypot(r[0] - l[0], r[1] - l[1]) + 0.4, 1, 1); o.position.set((l[0] + r[0]) / 2, y + 7.9, (l[1] + r[1]) / 2); o.updateMatrix(); beams.setMatrixAt(i, o.matrix);
      });
      for (const m of [posts, beams]) { m.name = "main63"; m.frustumCulled = false; m.castShadow = true; scene.add(m); }
      /* the wires, cut into short lengths (whole ones ran past 67th St and were dropped: "a gap in the overhead wires", Steven, 2026-12-28): over our two tracks as far as
         this film's own, which start at the last frame before 67th St's platforms; over the main line's other tracks on past them, to where our tracks drop away */
      const meet = poles.reduce((v, p) => (p.k === "far" ? Math.max(v, p.d) : v), 0), wire = [];
      const toOurs = (c, d, way, s) => { const t = d + Math.sign(way) * 22; for (const m of [0, 1]) { const o = overhead.find((q) => q[4] === (s === 0 ? 0 : 1) && q[5] === m && t >= q[2] && t <= q[3]); if (o) { const f = (t - o[2]) / (o[3] - o[2]); wire.push(c[0], c[m ? 3 : 1], c[2], ...[0, 1, 2].map((v) => mix(o[0][v], o[1][v], f))); } } };
      for (const [p, q] of M63.wires) { const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 8)); let a = null, b = null;
        for (let k = 0; k <= n; k++) { const x = mix(p[0], q[0], k / n), z = mix(p[1], q[1], k / n), m = SB.near(x, z), g = gap(m.d).side, s = Math.abs(m.side) < 2 ? 0 : Math.abs(m.side - g) < 1 ? g : null, own = s !== null && m.d < 1050, y = Math.max(5.2, SB.p(m.d)[1]);
          let c = null; if (Math.abs(m.side) < 60 && z < 10440 && (own ? m.d < meet + 9 : m.d < 1200)) { const f = own ? smooth((m.d - meet + 45) / 45) : 0, d = own ? Math.min(m.d, meet) : 0, e = own ? SB.at(d, s) : [x, y, z]; c = [mix(x, e[0], f), mix(y + 5.7, e[1] + 5.75, f), mix(z, e[2], f), mix(y + 6.9, e[1] + 7, f)]; }   // (ours: led onto this film's over the last 45 m)
          if (a && c) for (const h of [1, 3]) wire.push(a[0], a[h], a[2], c[0], c[h], c[2]);
          // a side track's wire, where it comes in over one of ours: on to that one, meeting it a little farther along (it stopped 2 m short of it: Steven, 2026-12-28)
          if (own && m.d > meet + 9 && !c && a) toOurs(a, m.d, m.d - b.d, s); else if (b && b.own && b.d > meet + 9 && !a && c) toOurs(c, b.d, b.d - m.d, b.s);
          a = c; b = { d: m.d, own, s }; } }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(wire, 3)); const over63 = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x2c3030 })); over63.userData.wire = "main line wires"; scene.add(over63);
      const bed = batch(400); bed.paint(0xa39c90); for (const q of M63.bed) if (q.every((p) => here(p, 366))) { const v = q.map((p) => [p[0], railY(...p) - 0.24, p[1]]); bed.quad(v[0], v[1], v[2], v[3]); }
      const BM = lit({}, "ballast"); BM.side = THREE.DoubleSide; add(bed.meshes(BM));
    }
  }

  /* ---- buildings: plain, but for the test stretch ---- */
  const takes = (b) => MODELED.has(b.id) || inWC(b.p[0], b.p[1]) || swTakes(b) || opts.stretch !== false && stretchTakes(b);      
  const boxes = new Map(), key = (x, z) => Math.floor(x / 40) + "," + Math.floor(z / 40);
  {
    const others = [], w = batch(), r = batch(), GREYS = [0xc9c6bf, 0xbfbcb6, 0xd2cfc8, 0xb5b3ae, 0xc4bfb4];
    for (const b of D.buildings) {
      const q = pairs(b.p), x0 = Math.min(...q.map((p) => p[0])), x1 = Math.max(...q.map((p) => p[0])), z0 = Math.min(...q.map((p) => p[1])), z1 = Math.max(...q.map((p) => p[1]));
      for (let x = Math.floor(x0 / 40); x <= Math.floor(x1 / 40); x++) for (let z = Math.floor(z0 / 40); z <= Math.floor(z1 / 40); z++) { const k = x + "," + z; if (!boxes.has(k)) boxes.set(k, []); boxes.get(k).push([x0, z0, x1, z1]); }
      if (/Metra Station/.test(b.n || "") || (b.k === "roof" || b.k === "train_station") && b.d < 9 || b.y > 3 && b.d < 4 || in63((x0 + x1) / 2, (z0 + z1) / 2) && b.d < 30 || takes(b)) continue;
      if (b.k !== "roof") { others.push(b); continue; }
      const deck = b.y > 3 ? b.y : 0, top = b.h + deck, foot = b.k === "roof" ? top - 0.35 : deck;   // one on a raised platform stands there; a canopy is only its roof, on posts
      if (b.k === "roof") { w.paint(0x565a5c); q.forEach((p, i) => { const c = [(x0 + x1) / 2, (z0 + z1) / 2]; if (i % 2 === 0) w.rod([mix(p[0], c[0], 0.08), deck, mix(p[1], c[1], 0.08)], [mix(p[0], c[0], 0.08), top - 0.3, mix(p[1], c[1], 0.08)], 0.12); }); }
      w.paint(GREYS[b.id % 5], 0.96); r.paint(0xb3b1ac, 0.85 + 0.25 * hash(b.id % 997));
      q.forEach((p, i) => { const n = q[(i + 1) % q.length]; w.quad([n[0], foot, n[1]], [p[0], foot, p[1]], [p[0], top, p[1]], [n[0], top, n[1]]); });
      const V = q.map(([x, z]) => new THREE.Vector2(x, z)); for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { const f = (m) => [q[m][0], top, q[m][1]], A = f(i), B = f(j), c = f(k); ((B[0] - A[0]) * (c[2] - A[2]) - (B[2] - A[2]) * (c[0] - A[0])) < 0 ? r.tri(A, B, c, [0, 1, 0]) : r.tri(A, c, B, [0, 1, 0]); }
    }
    add(w.meshes(lit({ side: THREE.DoubleSide })), true); add(r.meshes(lit({ side: THREE.DoubleSide })), true);
    buildFacades({ THREE, scene, list: others, pairs, lit, Batch, hash, mix });
  }
  const built = (x, z, pad = 1.5) => inWC(x, z) || (boxes.get(key(x, z)) || []).some((b) => x > b[0] - pad && x < b[2] + pad && z > b[1] - pad && z < b[3] + pad);

  const PC = [(-87.56 - D.origin[0]) * 111320 * Math.cos(D.origin[1] * Math.PI / 180), (D.origin[1] - 41.7695) * 111070], last93 = D.stops.at(-1);
  buildPark({ THREE, scene, S, lit, batch, add, flat, ribbon, hash, pairs, PARK, shore, centre: PC });
  const ownTrees = [];
  /* ---- trees: OpenStreetMap's, and a row on each side of the residential streets (assumed) ---- */
  {
    const near = [], farT = [], real = (x, z) => Math.abs(SB.near(x, z).side) < 168 || Math.hypot(x - PC[0], z - PC[1]) < 636 || Math.hypot(x - last93.x, z - last93.z) < 326, put = (x, z, h, r) => { if (real(x, z)) return; if (built(x, z, 2) || in63(x, z)) return; const k = SB.near(x, z), s = Math.abs(k.side), g = k.side < 0 ? 12.5 : onX(k.d, 16) ? 14 : 8; if (s < g || s > 460) return; if (k.d > STREET0 && k.d < STREET1 && s < 24 && hash(x) < 0.4) return; (s < 80 ? near : farT).push({ x, z, h, r, c: hash(x * 1.7 + z) }); };
    for (const [x, z] of D.trees) put(x, z, 8, 2.9);
    D.roads.forEach((r, j) => { if (r.k !== "residential" || r.b) return; const q = pairs(r.p); let left = 6 * hash(j);
      for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (; left < l; left += 11) { const u = left / l, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; for (const s of [-1, 1]) { const x = mix(a[0], b[0], u) + nx * s * (r.w / 2 + 1.8), z = mix(a[1], b[1], u) + nz * s * (r.w / 2 + 1.8); if (hash(x * 3.1 + z) < 0.6) put(x, z, 7 + 5 * hash(z), 2.6 + 1.5 * hash(x)); } } left -= l; } });
    const clubs = southShoreCulturalCenterBuildingFootprints(D.origin).map((r) => pairs(r)), sacred = sacredApartmentsSite(D.origin), inRing = (x, z, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };
    for (const [x, z, h, r] of TREES) {                             // the real ones, by the LiDAR: along the line, in the park and round 93rd St
      if (in63(x, z) || swWater(x, z) || built(x, z, 0.5) || Math.abs(x - 5992) < 11 && z > 15078 && z < 15262 || clubs.some((q) => inRing(x, z, q)) || inRing(x, z, sacred)) continue; const k = SB.near(x, z), s = Math.abs(k.side), g = gap(k.d).side, street = k.d > STREET0 && k.d < STREET1;
      if (k.side > 0 ? s < (street ? 12.6 : 5.2) : k.side > g - (street ? 12.6 : 5.2)) continue; if (k.d > 2830 && k.d < 3745 && s < 27) continue;
      if (k.d < 1230 && k.side > -26.5 && k.side < 10.5) continue;   // nothing grows on the main line's tracks: those high points are bridges and wires
      (s < 46 ? near : farT).push({ x, z, h, r, c: hash(x * 1.7 + z) });
    }
    // SACRED Apartments: the lot was cleared in 2025 (the LiDAR is of 2022), so its trees are the planting plan's, at young sizes
    for (const [x, z] of sacredApartmentsTrees(D.origin)) farT.push({ x, z, h: 5.5 + 1.5 * hash(x), r: 1.7 + 0.5 * hash(z), c: hash(x * 1.7 + z) });
    ownTrees.push(...near, ...farT);                                // (tools/make-backdrop.mjs gives the Rogers Park film these, for the joined ride)
    for (const [x, z, h, r, c] of opts.farTrees || []) farT.push({ x, z, h, r, c });
    farT.push(...buildLots({ THREE, lit, batch, add, flat, S, hash }));                             // weeds and trees on the open land round 93rd St
    for (const m of [...(near.length ? S.leafyTrees(near) : []), ...(farT.length ? S.leafyTrees(farT, true) : [])]) for (const q of sections(THREE, m)) { q.castShadow = true; scene.add(q); }
  }

  /* ---- cars: parked along 71st St, Exchange Ave and the side streets, and waiting at the crossings ---- */
  const cars = [];
  const corners = D.roads.filter((r) => !line71(r.n) && ["residential", "tertiary", "secondary", "primary", "unclassified"].includes(r.k)).flatMap((r) => pairs(r.p)).filter(([x, z]) => { const k = SB.near(x, z); return Math.abs(k.side) < 26 && k.d > STREET0; });
  const car = (x, z, ux, uz, seed) => cars.push([x, z, Math.atan2(-uz, ux), seed]);
  D.roads.forEach((r, j) => {
    const on = line71(r.n) && r.o && r.k !== "service"; if (!on && r.k !== "residential") return;
    const q = pairs(r.p); let left = 5 + 6 * hash(j * 3);
    for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l;
      for (; left < l; left += 6.4) for (const s of on ? [1] : [-1, 1]) { let x = a[0] + ux * left - uz * s * (r.w / 2 - 1.15), z = a[1] + uz * left + ux * s * (r.w / 2 - 1.15); const h = hash(x * 2.3 + z * 1.1), k = SB.near(x, z);
        if (on && k.d > 2838 && k.d < (k.side < 0 ? 3738 : 3560)) { const p = SB.at(k.d, k.side < 0 ? gap(k.d).side - 2.75 - 10.6 + 1.2 : 2.75 + 10.4 - 1.2); x = p[0]; z = p[2]; }   // at the curb, where the test stretch paves the street's real width
        if (!on && k.d > STREET0 && k.d < STREET1 && Math.abs(k.side) < 24 || on && corners.some((c) => Math.hypot(c[0] - x, c[1] - z) < 11)) continue;      // none standing in 71st St or Exchange Ave, or across the mouth of a side street
        if (h > (on ? 0.2 : 0.42) || Math.abs(k.side) > 260 || onX(k.d, on ? 11 : 9) && Math.abs(k.side) < 40 || Math.abs(k.side) < 3.4 || in63(x, z)) continue; car(x, z, ux * (on || s > 0 ? 1 : -1), uz * (on || s > 0 ? 1 : -1), h * 100); } left -= l; }
  });
  for (const [l, fill] of [[PARK.areas.filter((a) => a[0] === "parking").map((a) => a[1]), 0.5], [TERMINAL.filter((a) => a[0] === "parking" && a[3].length < 60).map((a) => a[3]), 0.42]]) for (const p of l) lotCars({ q: pairs(p), fill, hash, put: car });
  metraLotCars({ hash, put: car });
  starbucks71stCars(D.origin).forEach(([x, z, u, v], i) => { const m = Math.hypot(u, v); car(x, z, u / m, v / m, 0.137 + i * 0.619 % 1); });
  const carList = cars.map(([x, z, heading, n]) => ({ x, z, y: 0.06, heading, kind: Math.floor(hash(n * 3.31 + 0.7) * 4), color: PAINT[Math.floor(hash(n * 7.7) * PAINT.length)], near: Math.abs(SB.near(x, z).side) < 24 }));
  scene.add(buildCars({ THREE, cars: carList }).group);
  buildStreet({ THREE, scene, D, SB, gap, lit, batch, add, pairs, hash, onX, line71, built, peopleKit, from: STREET0 + 10, to: STREET1 - 6, skip: [2834, 3742] });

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
      const ahead = d - g.x.d, down = ahead > 0 ? smooth((430 - ahead) / 90) : 1 - smooth((-ahead - TRAIN_LENGTH - 12) / 45), yaw = Math.atan2(-g.t[2], g.t[0]) + (g.s > 0 ? Math.PI : 0);
      o.position.set(g.p[0], 1.15, g.p[2]); o.rotation.set(0, yaw, (1 - down) * 1.5, "YXZ"); o.scale.setScalar(1); o.updateMatrix(); arms.setMatrixAt(i, o.matrix);
      const on = down > 0.05, left = Math.floor(t * 1.6) % 2 === 0;
      for (let k = 0; k < 4; k++) { const a = k % 2 ? 0.38 : -0.38, f = k < 2 ? 1 : -1; o.position.set(g.p[0] + g.t[0] * a - g.t[2] * f * 0.1, 2.75, g.p[2] + g.t[2] * a + g.t[0] * f * 0.1); o.rotation.set(0, Math.atan2(-g.t[2] * f, g.t[0] * f), 0); o.updateMatrix(); lamps.setMatrixAt(i * 4 + k, o.matrix); lamps.setColorAt(i * 4 + k, c.set(on && (k % 2 === 0) === left ? 0xff3322 : 0x3a0f0d)); }
    }); arms.instanceMatrix.needsUpdate = lamps.instanceMatrix.needsUpdate = lamps.instanceColor.needsUpdate = true;
  };

  /* ---- stations: an island platform, a brick head house and a long gabled canopy, as Metra rebuilt them (Commons photos) ---- */
  const CLEAR93 = 5;   // our train starts this much farther north at 93rd St, clear of the bumper (2026-12-28); it pulls out that much later (T0), so nothing after moves
  const PLAT = 1.22, stations = D.stops.map((s, i) => ({ ...s, i }));
  let riders;
  {
    const b = batch(), signs = [];
    stations.forEach((s) => {
      if (s.i === 0) { s.south = 139; s.stop = s.south - TRAIN_LENGTH; return; }
      if (s.i === D.stops.length - 1) { s.p0 = SB.near(5995, 15092).d; s.p1 = SB.near(5998, 15253).d; s.south = s.p1 - 9 - CLEAR93; s.stop = s.south - TRAIN_LENGTH; s.side = [1.64, 7.6]; buildTerminal({ THREE, scene, lit, batch, add, flat, S, pairs, hash, peopleKit, TERMINAL, PLAT }); return; }
      const own = D.platforms.filter((p) => Math.abs(p.s - s.d) < 170), f = own.map((p) => pairs(p.p).map(([x, z]) => SB.near(x, z))).sort((p, q) => Math.min(...p.map((v) => Math.abs(v.side))) - Math.min(...q.map((v) => Math.abs(v.side))))[0];
      const g0 = f ? Math.min(...f.map((v) => v.d)) : s.d - 118, g1 = f ? Math.max(...f.map((v) => v.d)) : s.d - 22; s.p0 = g0; s.p1 = g1; s.south = g1 - 3; s.stop = g0 + 3;   // (stop: where our nose, d, comes to rest; south: the platform's other end)
      const edge = (d) => { const o = gap(d).side; return o < -4.6 && o > -16 ? [o + 1.62, -1.62] : [-5.6, -1.62]; };
      if (s.name === "67th") {                                     // where the old station's two platforms still stand (2025 aerial): one outside each of our tracks, shared with the main line's
        s.side = [-10.2, -5.55]; s.sides = [[1.62, 6.2], [-10.2, -5.55]];
        for (const [l, r] of s.sides) {
          for (let d = g0; d < g1; d += 4) { const e = Math.min(d + 4, g1), Q = (a, z, y0, y1 = y0) => [SB.at(d, z, y0), SB.at(e, z, y0), SB.at(e, a, y1), SB.at(d, a, y1)];
            b.paint(0xbab5aa); b.quad(...Q(l, r, PLAT)); b.paint(0xd9a92e); b.quad(...Q(r - 0.6, r, PLAT + 0.012)); b.quad(...Q(l, l + 0.6, PLAT + 0.012));
            b.paint(0x8f8b83); b.quad(SB.at(d, r, -0.3), SB.at(e, r, -0.3), SB.at(e, r, PLAT), SB.at(d, r, PLAT)); b.quad(SB.at(e, l, -0.3), SB.at(d, l, -0.3), SB.at(d, l, PLAT), SB.at(e, l, PLAT)); }
          for (const d of [g0, g1]) { const A = SB.at(d, l, -0.3), B = SB.at(d, r, -0.3), c = SB.at(d, r, PLAT), f = SB.at(d, l, PLAT); b.quad(A, B, c, f); b.quad(f, c, B, A); }
          for (let d = g0 + 14; d < g1 - 8; d += 24) { const p = SB.at(d, (l + r) / 2, PLAT), t = SB.dir(d); b.paint(0x4d6b7c); b.box(p[0], p[1] + 2.55, p[2], 4, 0.07, 1.25, t[0], t[2], true); b.box(p[0], p[1] + 0.62, p[2], 3.8, 0.42, 0.04, t[0], t[2], true); b.box(p[0], p[1] + 2.2, p[2], 3.8, 0.05, 0.05, t[0], t[2], true); for (const k of [-3.8, -1.27, 1.27, 3.8]) { const c = SB.at(d + k, (l + r) / 2, PLAT); b.box(c[0], c[1] + 1.25, c[2], 0.05, 1.25, 0.05, t[0], t[2]); } b.paint(0x8a6a48); for (const s2 of [-0.45, 0.45]) { const c = SB.at(d, (l + r) / 2 + s2, PLAT); b.box(c[0], c[1] + 0.45, c[2], 1.6, 0.04, 0.22, t[0], t[2], true); b.box(c[0], c[1] + 0.21, c[2], 0.08, 0.21, 0.16, t[0], t[2]); } }
          signs.push([s, g0 + 26, (l + r) / 2], [s, g0 + 26 + 24 * Math.floor((g1 - g0 - 34) / 24), (l + r) / 2]);   // between two shelters, so no post hides the name
        }
        return;
      }
      s.side = edge((g0 + g1) / 2);
      for (let d = g0; d < g1; d += 4) { const e = Math.min(d + 4, g1), [l0, r0] = edge(d), [l1, r1] = edge(e); if (r0 - l0 < 1) continue;
        b.paint(0xbab5aa); b.quad(SB.at(d, r0, PLAT), SB.at(e, r1, PLAT), SB.at(e, l1, PLAT), SB.at(d, l0, PLAT)); b.paint(0xd9a92e); b.quad(SB.at(d, r0, PLAT + 0.012), SB.at(e, r1, PLAT + 0.012), SB.at(e, r1 - 0.6, PLAT + 0.012), SB.at(d, r0 - 0.6, PLAT + 0.012)); b.quad(SB.at(d, l0 + 0.6, PLAT + 0.012), SB.at(e, l1 + 0.6, PLAT + 0.012), SB.at(e, l1, PLAT + 0.012), SB.at(d, l0, PLAT + 0.012));
        b.paint(0x8f8b83); b.quad(SB.at(d, r0, PLAT - 0.3), SB.at(e, r1, PLAT - 0.3), SB.at(e, r1, PLAT), SB.at(d, r0, PLAT)); b.quad(SB.at(e, l1, PLAT - 0.3), SB.at(d, l0, PLAT - 0.3), SB.at(d, l0, PLAT), SB.at(e, l1, PLAT)); }
    });
    riders = buildStations({ THREE, scene, lit, batch, add, SB, OUR: SB, gap, PLAT, stations, poles, peopleKit, hash, at63: station63rdPlaces(D.origin) });   // canopies, houses, ramps, stairs, railings, riders: assets/stations.js
    add(b.meshes(lit({}, "concrete")), true);
    for (const [s, d, m] of signs) {
      const c = document.createElement("canvas"); c.width = 1024; c.height = 160; const g = c.getContext("2d"); g.fillStyle = "#0f6f78"; g.fillRect(0, 0, 1024, 160); g.fillStyle = "#fff"; g.font = "700 96px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s.name, 512, 84, 980);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const mat = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 });
      for (const f of [1, -1]) { const p = SB.at(d + f * 0.03, m, PLAT + 2.35), t = SB.dir(d), q = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.42), mat); q.position.set(...p); q.rotation.y = Math.atan2(t[0] * f, t[2] * f); scene.add(q); }
    }
  }
  { const own = (color, grain, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide, ...o }); return grain ? S.grain(m, grain) : m; };   // the film's own gravel, ties, rails and pavement, so there's no line where the station's ground ends
    const st = buildStation63rd({ THREE, origin: D.origin, style: "crosstowner", looks: { ballast: own(0xa39c90, "ballast"), grass: own(0x7f8a62, "grass"), asphalt: own(0x77777a, "asphalt"), rail: own(0x8a8078, null, { roughness: 0.45, metalness: 0.35 }), tie: own(0x75695c), concrete: (c) => own(c, "concrete"), tieShape: new THREE.BoxGeometry(0.23, 0.1, 2.55) } });
    st.traverse((o) => { if (o.isMesh) { o.receiveShadow = true; o.castShadow = !o.material.transparent; } }); scene.add(st);
    // Woodlawn Central, as in the Rogers Park film; the church it surrounds is the detailed model, below
    const wc = buildWoodlawnCentral({ THREE, origin: D.origin }), old = []; wc.traverse((o) => { if (o.userData.phase === 0) old.push(o); if (o.isMesh) { o.receiveShadow = true; o.castShadow = true; } }); old.forEach((o) => o.removeFromParent()); scene.add(wc); }
  for (const f of [buildCalumetFisheries, buildStarbucks71st, buildApostolicChurchOfGod, buildThriveExchange, buildSouthShoreCulturalCenter, buildSacredApartments, buildQuantumParkSouthWorks, buildAdvocateSouthWorksHospital, buildSteelworkersParkOreWalls]) { const m = f({ THREE, origin: D.origin }); scene.add(m); }
  const southWorks = buildSouthWorks({ THREE, scene, D, S, lit, batch, add, ribbon, hash, mix, sections });

  /* ---- the test stretch ---- */
  if (opts.stretch !== false) buildStretch({ THREE, scene, D, SB, NB, gap, S, lit, Batch, pairs, onX, hash, mix });
  if (opts.stretch !== false) buildBlocks({ THREE, scene, D, SB, gap, lit, batch, add, pairs, hash, mix, built, onX, in63, peopleKit, taken: MODELED, stations });

  /* ---- trains ---- */
  const placeTrain = (cars2, T, front, dir) => cars2.children.forEach((c) => { const f = front - dir * c.userData.from, a = T.at(f), b = T.at(f - dir * c.userData.len); c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.lookAt(...a); });
  const makeTrain = (sign) => { const t = buildCrossTowner({ THREE, sill: PLAT, sign, consist: BEMU_CONSIST }); t.traverse((o) => { if (o.isMesh) o.castShadow = true; }); t.userData.train = true; scene.add(t); return t; };
  const train = makeTrain("Highland Park"), others = [makeTrain("93rd/South Chicago"), makeTrain("93rd/South Chicago")];

  /* ---- timing: film seconds. The train runs at SPEEDUP times real speed ---- */
  const JOINED = !!opts.joined, SPEEDUP = JOINED ? 6 : 4, VMAX = 17 * SPEEDUP, ACC = 0.85 * SPEEDUP * SPEEDUP, OPEN = 15, END = JOINED ? 3.5 : 11, run = [...stations].reverse();   // run: the stops in the order we make them
  const phases = []; let T0 = OPEN + CLEAR93 / VMAX;
  run.forEach((s, i) => {
    if (!i) return; const a = run[i - 1].stop, L = a - s.stop, vm = Math.min(VMAX, Math.sqrt(L * ACC)), ta = vm / ACC, tc = (L - vm * ta) / vm, dt = 2 * ta + tc;
    phases.push({ t0: T0, t1: T0 + dt, a, L, vm, ta, tc, i }); s.arrive = T0 + dt; T0 += dt; s.leave = T0 + (i === run.length - 1 ? END : s.name === "South Shore" ? (JOINED ? 9.5 : 8) : 3); T0 = s.leave;
  });
  run[0].arrive = 0; run[0].leave = OPEN;
  const rideEnd = Math.round(T0 * FPS) / FPS, credits = createCredits({ ctx, width, height, smooth, logos: opts.logos, from: rideEnd }), duration = JOINED ? rideEnd : Math.round(credits.duration * FPS) / FPS;   // the ride, then the final graphic
  const where = (t) => {
    for (const p of phases) { if (t < p.t0) return { d: p.a, stop: p.i - 1 }; if (t < p.t1) { const x = t - p.t0, { vm, ta, tc, L } = p; const s = x < ta ? 0.5 * ACC * x * x : x < ta + tc ? 0.5 * vm * ta + vm * (x - ta) : L - 0.5 * ACC * (p.t1 - t) ** 2, v = x < ta ? ACC * x : x < ta + tc ? vm : ACC * (p.t1 - t); return { d: p.a - s, v, next: p.i }; } }
    return { d: run.at(-1).stop, stop: run.length - 1 };
  };
  const at = (n) => stations.find((s) => s.name === n), ss = at("South Shore");
  /* the other way: the two trains the proposed timetable has the 7:52 X1 meet (crosstowner-xroutes-gtfs): the X2 that left 63rd at 7:44, by
     83rd St (here just after the stop, so both are moving), and an X1 from Highland Park, on 71st St nearing Bryn Mawr */
  const tAt = (d) => { let a = 0, b = T0; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; where(m).d > d ? a = m : b = m; } return b; };   // when our nose passes a place
  const MEET = [6010, 3060].map((d) => [d, tAt(d)]);          // where and when each one's nose passes ours
  const otherAt = (t, i) => MEET[i][0] + (t - MEET[i][1]) * VMAX * 0.75;   // toward 93rd, on EAST

  for (const s of run) s.exitSide = s.name === "67th" || s === run[0] ? "left" : "right";
  { const at63 = station63rdPlaces(D.origin); at63.islands.forEach(([z0, z1], i) => { for (const e of [0, 1]) { const [x, z] = at63.place(i, (z0 + z1) / 2, e), m = SB.near(x, z); if (Math.abs(m.side) < 2.6) stations[0].exitSide = m.side > 0 ? "left" : "right"; } }); }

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
  const F = "Helvetica, Arial, sans-serif", dash = buildDash({ THREE, cab, cbox, D, SB, stations: run, pairs, SPEEDUP, F });
  const V3 = (a) => new THREE.Vector3(...a);
  /* the South Shore Cultural Center (Steven, 2026-12-26): on Exchange Ave the camera leaves the cab, climbs over the block and flies ahead to the
     Cultural Center, looks at it for a moment, then flies back from it to South Shore station as the train pulls in. One move, no cut:
     a Hermite curve from the train's own place and speed to the first point of the way back. */
  const ccShot = () => {
    const t0 = JOINED ? at("Windsor Park").leave + 1.6 : tAt(4430), d0 = JOINED ? where(t0).d : 4430, v0 = JOINED ? where(t0).v : VMAX, tC = ss.arrive - (JOINED ? 2.8 : 5.2), t1 = ss.arrive + (JOINED ? 5.7 : 3.3), T = tC - t0, dir = SB.dir(d0).map((v) => -v), A = SB.at(d0 - 3.2, 0, 3.7), CC = SB.at(3650, -300, 9), eye = (d, s, y) => SB.at(d, s, y);
    const back = (r) => { const v = (r - 0.2) / 0.74, e = smooth(v), k = smooth(v * 1.12), h = Math.min(r / 0.4, 1), hh = h * (2 - h); return [eye(mix(3706 - 8 * hh, 3832, e), mix(-128 - 14 * hh, 34, e), mix(34, 46, e)), SB.at(mix(3650, 3764, k), mix(-300, -22, k), mix(9, 0, k))]; };
    const B = back(0)[0], B2 = back(0.01)[0], V0 = [0, 1, 2].map((i) => (i === 1 ? 2 : dir[i] * v0 * 1.04) * T), V1 = [0, 1, 2].map((i) => (B2[i] - B[i]) / (0.01 * (t1 - tC)) * T);
    const fly = (s) => { const s2 = s * s, s3 = s2 * s, h = [2 * s3 - 3 * s2 + 1, s3 - 2 * s2 + s, -2 * s3 + 3 * s2, s3 - s2], p = [0, 1, 2].map((i) => h[0] * A[i] + h[1] * V0[i] + h[2] * B[i] + h[3] * V1[i]); p[1] += 30 * Math.sin(Math.PI * s) ** 2; return p; };
    return { t0, t1, smear: tC, cam: (u, w, t) => {
      if (t >= tC) return back((t - tC) / (t1 - tC));
      const s = Math.max((t - t0) / T, 0), p = fly(s), k = smooth((s - 0.08) / 0.7), far = [p[0] + dir[0] * 260, p[1] - 4 - 40 * smooth(s / 0.5), p[2] + dir[2] * 260];
      const a = [far[0] - p[0], far[1] - p[1], far[2] - p[2]], b = [CC[0] - p[0], CC[1] - p[1], CC[2] - p[2]], la = Math.hypot(...a), lb = Math.hypot(...b);
      return [p, [0, 1, 2].map((i) => p[i] + 100 * mix(a[i] / la, b[i] / lb, k))];
    } };
  };
  // the shots outside the cab: [from, to] in film seconds; each looks, at u = 0..1, from one point at another
  const last = run.at(-1);
  const shots = [
    /* in from the lake over the quantum campus, round over the river, and down behind our train at 93rd St: a smooth path through these
       points, each [eye, what it looks at] */
    { t0: 0, t1: OPEN + 1.2, smear: OPEN - 2, cam: (u) => {
      const c = SB.p(run[0].south), K = [[[8420, 250, 13560], [7150, 0, 14250]], [[7980, 190, 14330], [7150, 0, 14420]], [[7180, 150, 15020], [6500, 0, 14950]], [[6370, 80, 15440], [6010, 0, 15200]], [[c[0] + 15, 6.5, c[2] + 27], [c[0] - 5, 3.2, c[2] - 24]]];
      const v = Math.min(u * 1.05, 1), s = (v < 0.8 ? v * 1.1 : 1 - 0.12 * ((1 - v) / 0.2) ** 1.8333) * (K.length - 1), i = Math.min(Math.floor(s), K.length - 2), f = s - i;
      return [0, 1].map((j) => [0, 1, 2].map((k) => { const P = (n) => K[Math.min(Math.max(n, 0), K.length - 1)][j][k], a = P(i - 1), b = P(i), d = P(i + 1), e = P(i + 2); return b + 0.5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); })); } },
    ccShot(),
    { t0: last.arrive - 1.6, t1: 1e9, cam: (u, w, t) => { const e = smooth((t - last.arrive + 1.6) / (END + 1)); return [SB.at(mix(178, 36, e), mix(-16, -106, Math.min(e * 1.25, 1)), mix(12, 42, e)), SB.at(mix(70, 72, e), mix(0, 32, e), mix(6, 8, e))]; } },   // 63rd St: up from the train to Woodlawn Central's two towers and the church
  ];
  /* joined: near 63rd St the camera leaves the cab and rises, turning, to where the Rogers Park film's opening shot begins, and then moves as that shot does (Steven,
     2026-12-27). OPENING: that shot's eye and the point it looks at, every 0.1 s from its start (its info.opening; tools/joined-sounds.sh copies them) */
  const riseShot = () => {
    const t0 = last.arrive - 5.0, tE = rideEnd - 1.2, T = tE - t0, w0 = where(t0), dir = SB.dir(w0.d).map((v) => -v), A = SB.at(w0.d - 3.2, 0, 3.7);
    const pose = (t) => { const s = Math.min(Math.max(t * 10, 0), OPENING.length - 1.001), i = Math.floor(s); return OPENING[i].map((v, k) => mix(v, OPENING[i + 1][k], s - i)); };
    const B = pose(0), B1 = pose(0.1), V0 = [dir[0] * w0.v * T, 26 * T, dir[2] * w0.v * T], V1 = [0, 1, 2].map((i) => (B1[i] - B[i]) * 10 * T), unit = (a, b) => { const v = [0, 1, 2].map((i) => b[i] - a[i]), l = Math.hypot(...v); return v.map((x) => x / l); };
    return { t0, t1: 1e9, smear: tE, cam: (u, w, t) => {
      if (t >= tE) { const p = pose(t - tE); return [p.slice(0, 3), p.slice(3), 40]; }
      const s = (t - t0) / T, s2 = s * s, s3 = s2 * s, h = [2 * s3 - 3 * s2 + 1, s3 - 2 * s2 + s, -2 * s3 + 3 * s2, s3 - s2], p = [0, 1, 2].map((i) => h[0] * A[i] + h[1] * V0[i] + h[2] * B[i] + h[3] * V1[i]);
      const k = smooth((s - 0.05) / 0.95), a = unit(p, [p[0] + dir[0] * 260, p[1] - 4 - 110 * smooth(s / 0.6), p[2] + dir[2] * 260]), b = unit(p, B.slice(3));
      return [p, [0, 1, 2].map((i) => p[i] + 100 * mix(a[i], b[i], k)), mix(62, 40, smooth(s / 0.8))];
    } };
  };
  let RISE = null; const NOSE63 = last.stop - (SB.near((-87.590475 - D.origin[0]) * 111320 * Math.cos(D.origin[1] * Math.PI / 180), (D.origin[1] - 41.780241) * 111070).d + 6.6);   // (that train's nose: 6.6 m south of the GTFS stop)
  if (JOINED) { shots.pop(); if (OPENING.length) shots.push(RISE = riseShot()); }                                         // (joined, brag-output/2026-12-26-cab-ride-joined: it ends standing at 63rd, and the Rogers Park film's opening shot follows)
  const X_FADE = 0.7;
  const trains = [train, ...others], blur = opts.blur === 0 ? null : createMotionBlur({ THREE, renderer, scene, camera, movers: trains });
  const tmp = document.createElement("canvas"); tmp.width = width; tmp.height = height; const tctx = tmp.getContext("2d");
  const ship = buildGreatRepublic({ THREE }); ship.rotation.y = -Math.atan2(0.96, -0.279); scene.add(ship);   // coming in from the lake to load coal, past the bridge at 92nd St; the river lies 1.6 m down
  const setCamera = (cam, eye, look) => { cam.position.copy(eye); cam.up.set(0, 1, 0); cam.lookAt(look); cam.updateMatrixWorld(true); };
  const draw = (t, shot, override) => {
    const w = where(t); placeTrain(train, SB, w.d - (RISE && shot === RISE ? NOSE63 * smooth((t - RISE.t0) / (RISE.smear - RISE.t0)) : 0), -1);   // (joined: seen from the air it draws up where the Rogers Park film's train stands)
    others.forEach((o, i) => { const od = otherAt(t, i); o.visible = od > 80 && od < SB.len && Math.abs(t - MEET[i][1]) < 22; if (o.visible) placeTrain(o, EAST, on(od), 1); });
    setGates(w.d, t); southWorks.at(t); ship.visible = t < 30; { const s = (t - 4) * 2.5; ship.position.set(6446.5 - 0.279 * s, -1.6, 15332 + 0.96 * s); }
    let cam; if (override) { cam = aerial; setCamera(aerial, V3(override[0]), V3(override[1])); aerial.fov = override[2] ?? 46; aerial.updateProjectionMatrix(); }
    else if (shot) { cam = aerial; aerial.fov = 46; aerial.updateProjectionMatrix(); const u = (t - shot.t0) / (shot.t1 - shot.t0), [a, b, fov = 46] = shot.cam(Math.min(Math.max(u, 0), 1), w, t); aerial.fov = fov; aerial.near = Math.min(Math.max((a[1] - 10) * 0.06, 0.5), 12); aerial.updateProjectionMatrix(); setCamera(aerial, V3(a), V3(b)); }   // (higher up, a farther near plane: lines and paths lie centimeters over the ground, and flickered through each other from far off)
    else { cam = camera; const e = SB.at(w.d + 1.2, 0, 2.75), k = SB.at(w.d - 22, 0, 2.35); setCamera(camera, V3(e), V3(k)); }
    train.visible = cam !== camera; cab.visible = cam === camera;
    sky.position.set(cam.position.x, -20, cam.position.z); riders.move(t, cam.position, boarded);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), high = Math.min(Math.max(cam.position.y / 40, 1), 7), size = 130 * high; fwd.y = 0; fwd.normalize();
    const c = cam.position.clone().addScaledVector(fwd, size * 0.72); c.y = 0; const snap = size * 2 / 4096 * 8; c.x = Math.round(c.x / snap) * snap; c.z = Math.round(c.z / snap) * snap;
    if (!sunSet && sun.shadow.camera.right !== size) { Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size }); sun.shadow.camera.updateProjectionMatrix(); }
    // the shadows are drawn for a picture's first pass and kept for its others, so the sun's frame stays where it was for it
    if (override) sunSet = false; if (!sunSet) { sun.target.position.copy(c); sun.position.copy(c).addScaledVector(SUN, 450); sun.target.updateMatrixWorld(); sunSet = true; renderer.shadowMap.needsUpdate = true; }
    if (blur?.intercept(cam)) return; renderer.render(scene, cam);
  };
  const picture = (c, t, shot) => { sunSet = false; if (cabPanel !== t) { dash.draw(where(t), t); cabPanel = t; } if (blur && !shot) blur.accumulate(c, (at) => draw(Math.max(0, at), shot), t, SHUTTER / FPS, opts.passes ?? 3); else if (blur) {                                              // from outside: several pictures, each a fraction of a pixel aside, averaged, or the far ties beat against the pixels in dark swirls (and a shot that flies fast: several moments of it)
      const n = 8, fast = shot.smear > t; for (let i = 0; i < n; i++) { aerial.setViewOffset(width, height, ((i + 0.5) / n - 0.5) * 1.5, ((i * 3 % n + 0.5) / n - 0.5) * 1.5, width, height); draw(fast ? t + (i / n - 0.5) * SHUTTER / FPS : t, shot); c.globalAlpha = 1 / (i + 1); c.drawImage(gl, 0, 0); } aerial.clearViewOffset(); c.globalAlpha = 1; }
    else { draw(t, shot); c.globalAlpha = 1; c.drawImage(gl, 0, 0); } };
  let boarded = null, cabPanel = -1, sunSet = false;                              // (sunSet: this picture's shadows have their place)
  const story = createStory({ ctx, width, smooth, S: run, joined: JOINED });
  /* the film's speed and the timetable's clock, at the upper right: the X1 that leaves 93rd at 7:52 AM (crosstowner-xroutes-gtfs, X1_NB_2_0700);
     4 times real speed on the move, half a minute at each stop */
  const clockAt = (t) => { let c = 7 * 3600 + 52 * 60, at = OPEN; if (t < OPEN) return c - (OPEN - t) * SPEEDUP; for (const s of run.slice(1)) { if (t <= s.arrive) return c + (t - at) * SPEEDUP; c += (s.arrive - at) * SPEEDUP; if (s === run.at(-1)) { const a = c + (t - s.arrive) * SPEEDUP; return JOINED ? mix(a, 29399.75 + (t - rideEnd + 1.2) * 6, smooth((t - s.arrive - 0.3) / (END - 1.5))) : a; } if (t < s.leave) return c + 30 * (t - s.arrive) / (s.leave - s.arrive); c += 30; at = s.leave; } return c; };
  const badge = (t) => { const a = smooth((t - 0.8) / 0.6) * (JOINED ? 1 : 1 - smooth((t - rideEnd + 1.2) / 0.8)); if (a <= 0.01) return; const K = width / 1280 * 0.95, h = 34 * K, c = clockAt(t), hh = Math.floor(c / 3600), p2 = (v) => String(Math.floor(v) % 60).padStart(2, "0"), clock = ((hh + 11) % 12 + 1) + ":" + p2(c / 60) + ":" + p2(c) + " AM", label = SPEEDUP + "× speed";
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.font = "700 " + 16 * K + "px " + F; const wa = ctx.measureText(label).width; ctx.font = "500 " + 15 * K + "px " + F; const w = 64 * K + wa + ctx.measureText("0:00:00 AM").width, x = width - w - 32 * width / 1280, y = 32 * width / 1280;
    ctx.fillStyle = "rgba(8,14,18,0.78)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); ctx.fillStyle = "#35d07f"; for (const dx of [0, 9 * K]) { ctx.beginPath(); ctx.moveTo(x + 13 * K + dx, y + 10 * K); ctx.lineTo(x + 22 * K + dx, y + h / 2); ctx.lineTo(x + 13 * K + dx, y + h - 10 * K); ctx.fill(); }
    ctx.fillStyle = "#fff"; ctx.font = "700 " + 16 * K + "px " + F; ctx.fillText(label, x + 38 * K, y + h / 2 + K); ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.font = "500 " + 15 * K + "px " + F; ctx.fillText(clock, x + 52 * K + wa, y + h / 2 + K); ctx.restore(); };
  let STREETS_X = [];
  const hud = JOINED ? createHud({ ctx, width, captions: CAPTIONS, hide: (t) => shots.some((q) => t >= q.t0 - 0.2 && t < q.t1), streets: STREETS_X = crossings({ roads: D.roads, T: SB, len: run[0].stop, stops: stations.map((s) => [s.p0 ?? s.stop - 10, s.p1 ?? s.south]), at: tAt }) }) : null;
  const overlay = (t) => { story.draw(t); badge(t); hud?.(t);                                        // the stop's name, at the upper left
    const k = height / 1080, w = where(t), s = run[w.stop ?? w.next], a = w.stop !== undefined ? Math.min(smooth((t - s.arrive + 0.2) / 0.4), smooth((s.leave + 0.9 - t) / 0.6)) : Math.max(smooth((t - s.arrive + 1.6) / 0.5), run[w.next - 1] ? 1 - smooth((t - run[w.next - 1].leave) / 0.8) : 0);
    const show = w.stop !== undefined ? s : t > s.arrive - 1.8 ? s : run[w.next - 1]; if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha = a; ctx.font = "700 " + 46 * k + "px " + F; const tw = ctx.measureText(show.name).width; ctx.font = "500 " + 27 * k + "px " + F; const bw = Math.max(tw, ctx.measureText(show.exit).width) + 150 * k;
    ctx.fillStyle = "rgba(9,20,28,0.82)"; ctx.beginPath(); ctx.roundRect(56 * k, 56 * k, bw, 122 * k, 14 * k); ctx.fill();
    ctx.fillStyle = "#13808a"; ctx.beginPath(); ctx.roundRect(78 * k, 80 * k, 74 * k, 74 * k, 12 * k); ctx.fill(); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "800 " + 38 * k + "px " + F; ctx.fillText("X1", 115 * k, 130 * k);
    ctx.textAlign = "left"; ctx.font = "700 " + 46 * k + "px " + F; ctx.fillText(show.name, 174 * k, 118 * k); ctx.fillStyle = "#b9cbd4"; ctx.font = "500 " + 27 * k + "px " + F; ctx.fillText(show.exit, 174 * k, 158 * k); ctx.restore();
  };
  const render = (t) => {
    t = Math.min(Math.max(t, 0), duration); if (t >= rideEnd + FADE) { ctx.globalAlpha = 1; credits.draw(t); return; } const s = shots.find((q) => t >= q.t0 && t < q.t1), into = s && s.t0 > 0 ? (t - s.t0) / X_FADE : 1, outOf = s && s.t1 < 1e8 ? (s.t1 - t) / X_FADE : 1, k = s ? smooth(Math.min(into, outOf, 1)) : 0;
    const b = s && !((s === shots[0] || s.t1 > 1e8) && k >= 1) ? null : riders.boarding(t);                       // at a stop: from the platform with those waiting to the platform once they've boarded
    if (b !== null) { boarded = false; picture(ctx, t, s || null); boarded = true; picture(tctx, t, s || null); boarded = null; ctx.globalAlpha = smooth(b); ctx.drawImage(tmp, 0, 0); ctx.globalAlpha = 1; }
    else if (!s) picture(ctx, t, null); else if (k >= 1) picture(ctx, t, s); else { picture(ctx, t, null); picture(tctx, t, s); ctx.globalAlpha = k; ctx.drawImage(tmp, 0, 0); ctx.globalAlpha = 1; }
    overlay(t); credits.draw(t);
  };
  const view = (x, y, z, lx, ly, lz, fov = 46, t = 60) => { draw(t, null, [[x, y, z], [lx, ly, lz], fov]); ctx.drawImage(gl, 0, 0); };
  // a view from a point along the line: d metres, side to the right, up, looking at another, with the train at t seconds
  const beside = (d, side, up, d2, side2, up2, fov = 46, t = 0) => { draw(t, null, [SB.at(d, side, up), SB.at(d2, side2, up2), fov]); ctx.drawImage(gl, 0, 0); };
  return { render, duration, view: beside, spot: view, info: { get cars() { return carList.map((q) => [+q.x.toFixed(2), +q.z.toFixed(2), +q.heading.toFixed(3), q.kind, q.color]); }, get trees() { return ownTrees.map((q) => [q.x, q.z, q.h, q.r, q.c].map((v) => +v.toFixed(2))); }, streets: STREETS_X.map((x) => [x.n, +x.from.toFixed(1), +x.to.toFixed(1)]), duration, ride: rideEnd, cards: story.cards.map((c) => [+c.from.toFixed(1), +c.to.toFixed(1), c.kicker]), shots: shots.map((q) => [q.t0, q.t1]), clock: [clockAt(0), clockAt(rideEnd)], stations: run.map((s) => [s.name, +s.stop.toFixed(0), +s.arrive.toFixed(1), +s.leave.toFixed(1)]), counts: () => ({ ...renderer.info.render, geometries: renderer.info.memory.geometries }) }, debug: { overhead, renderer, scene, origin: D.origin, SB, NB, EAST, on, stations, PLAT, canvas: out } };
}
