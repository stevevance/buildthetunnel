/*
 * The AbbVie Foundation Cancer Pavilion, UChicago Medicine (CannonDesign, architect; Turner Construction; Thornton
 * Tomasetti, structure): the 575,000 sq ft, $815M freestanding cancer hospital on the north side of E 57th St between
 * S Maryland Ave (west) and S Drexel Ave (east), Hyde Park, built 2023-2026 on a surface parking lot, opening April
 * 2027. Its mailing address is the medical centre's 5841 S Maryland Ave; OSM tags the parcel 5644 S Maryland. (The
 * brief's pin, -87.60434, 41.78875, falls on Chicago Lying-In, 330 m south; UChicago Medicine's facts page, the
 * CannonDesign site plan and OSM all put the pavilion here.) Made for Chicago Cityscape's Real-Time Development Map;
 * standalone, not in the film. Drawn as finished: a glass block 66 x 96 m, seven floors and a mechanical penthouse,
 * wrapped in white vertical fins that rise past the roof as a screen; the screen's top sweeps down in a curve to a
 * terrace cut out of the south-west corner; a curved south-east corner at 57th and Drexel over a drop-off court and
 * canopy; white floor edges that wave in and out over the 57th St entrance; a glazed lobby set back under the first
 * floor; the start of a skybridge towards the Center for Care and Discovery; rooftop units; the sidewalks to the
 * curbs, parkway and garden lawns and trees. Neighbours (CCD, Knapp, Parking B, the child care centre) aren't drawn.
 *
 * Coordinates: local metres, x east, y up, z south, about origin; y = 0 is the ground (the map's ground), the
 * sidewalk grade on 57th St, 180.45 m NAVD88 (2022 Cook County LiDAR bare earth; the old parking lot rose to 180.9 m
 * at the north line, a 0.45 m slope the model leaves out: walls start 0.3 m below y = 0). Built in a "grid frame"
 * (u east, w south, about REF) turned 0.9 degrees clockwise to the OSM outline.
 *
 * MEASURED
 *   - Footprint: OSM way 1283036770 (building=construction, 5644), in the grid frame u -33.98 to 32.39, w -49.49 to
 *     46.17 (66.4 x 95.7 m); OSM cuts the south-east corner on a diagonal from (32.39, 18.9) to (16.78, 33.7).
 *   - Parcel: OSM way 1213139373 (UChicago Cancer Center), u -36 to 41, w -51 to 49.4 (the skybridge stops at 49.4).
 *   - Streets (OSM centrelines): Maryland u -46, Drexel u 54, 57th w 62. Curbs ASSUMED 6-7 m off them.
 *   - Ground: 2022 DTM 180.3-180.5 m along 57th, 180.9 m at the north line (model-library/uchicago-cancer-pavilion/refs/lidar-*.csv).
 *     The 2022 DSM shows the parking lot, so no building height is measured.
 * FROM THE DESIGN
 *   - Height 52.4 m (172 ft, Chicago YIMBY, 2023) to the top of the fin screen; "eight-story" (YIMBY) / "seven floors,
 *     including a mechanical penthouse" (UChicago Medicine): seven floors and a penthouse.
 *   - Vertical white fins all round, the screen's curved top edge, the stepped-down corner and its terrace, the
 *     rounded corner at 57th and Drexel ("curved exterior", UChicago Medicine Q&A), the waving floor edges over a
 *     glazed entrance, the set-back glazed ground floor, a skybridge at the third floor: CannonDesign's renderings
 *     (UCHI-Cancer-01, -03, -04 via Chicago YIMBY; UChicago Medicine's cancer-pavilion8) and Daniel Schell's
 *     construction photos (YIMBY, May 2025). Three terraces, a ground-level garden and pocket park: UChicago Medicine.
 * ASSUMED
 *   - Storeys: ground floor 0-7.0 m (glazing set back 1.5 m, columns 9 m apart at the face), floors 2-7 at 5.5 m to
 *     the 40.0 m roof, penthouse 39.8-49.0 m (set in from every face); the curtain wall and its fins (1.2 m apart,
 *     0.24 m wide, 0.45-0.75 m deep) rise from 7.0 m to 52.4 m as a screen round the roof yard. The SW terrace: u -34 to -8, w 22 to 46, on the sixth-floor roof (34.5 m, parapet
 *     35.7 m), its inner corner rounded at 12 m; the screen's top falls from 52.4 to 35.7 m over 18 m beside it.
 *   - The SE corner drawn as a quarter ellipse (15.6 x 26 m) a little outside OSM's diagonal; the drop-off court off
 *     Drexel (a D-shaped drive with a round planted island) and the curved canopy (5.6-6.1 m) over it.
 *   - Waving floor edges: on 57th St, u -6 to 15, at the 3rd to 6th floors, 0.3-3.0 m deep.
 *   - Skybridge: 6 m wide, 12.6-17.4 m, at u -26 to -20, drawn only to the parcel line 3.2 m out (it would cross
 *     57th St to the CCD); its position is a guess from rendering 04.
 *   - Rooftop units, exhaust stacks, the terrace planters, the lawns, gardens and trees (positions from a seed).
 *
 * Sources: model-library/uchicago-cancer-pavilion/uchicago-cancer-pavilion.md. Counts are on the group as userData.counts (and in
 * model-library/uchicago-cancer-pavilion/stills/uchicago-cancer-pavilion.json): 10,796 triangles (399 instances), 13 materials,
 * 3 canvas textures (at most 512 px).
 * Lint: `node tools/scene-lint.mjs --query devmap-models=uchicago-cancer-pavilion --station uchicago-cancer-pavilion`
 * (no issues).
 */
export const UCHICAGO_CANCER_PAVILION_CENTRE = [-87.60441, 41.79192];
// [west, south, east, north]: the parcel with its sidewalks, curb to curb (Maryland, 57th, Drexel; the north line)
export const UCHICAGO_CANCER_PAVILION_BBOX = [-87.6049, 41.79139, -87.6038, 41.79237];

// ---- Frames: REF is the point OSM was read about; the grid frame (u east, w south) is turned 0.9 degrees ----
const REF = [-87.6044, 41.7919];
const TH = 0.9 * Math.PI / 180;
const kOf = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (origin) => [(REF[0] - origin[0]) * kOf(origin[1]), (origin[1] - REF[1]) * 111070];
const B = (u, w) => [u * Math.cos(TH) + w * Math.sin(TH), -u * Math.sin(TH) + w * Math.cos(TH)];
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const smooth = (t) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };

// ---- Plan (grid frame) ----
const U0 = -33.98, U1 = 32.39, W0 = -49.49, W1 = 46.17;
const SE = { cu: 16.78, cw: 12, a: 15.61, b: 26 };            // the rounded corner, a quarter ellipse
const NOTCH = { u: -8, w: 22, r: 12 };                          // the SW terrace and its rounded inner corner
const CURB = { w: -39.5, e: 47.5, n: -51.5, s: 55 };            // paving extent (north: the parcel line)
const Y = { lobby: 7.0, roof: 40.0, parapet: 41.2, terrace: 34.5, tParapet: 35.7, pent: 49.0, top: 52.4, base: -0.3 };
const PAVE = 0.15, DRIVE = 0.27, LAWN = 0.4;
const FLOOR = 5.5, BAY = 4.5;
const WAVE = { u0: -6, u1: 15, levels: [12.5, 18.0, 23.5, 29.0] };
const BRIDGE = { u0: -26, u1: -20, y0: 12.6, y1: 17.4, w1: 49.4 };
const DRV = { cu: 37, cw: 33, r: 11, island: 5 };
const CANOPY = { t0: 28, t1: 86, out: 7, y0: 5.6, y1: 6.1 };

const arc = (cu, cw, ru, rw, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cu + ru * Math.cos(a), cw + rw * Math.sin(a)]; });
const seCurve = arc(SE.cu, SE.cw, SE.a, SE.b, 0, 90, 14);
const fillet = arc(NOTCH.u - NOTCH.r, NOTCH.w + NOTCH.r, NOTCH.r, NOTCH.r, 0, -90, 8); // (-8, 34) round to (-20, 22)
// main ring (positive signed area: the outward normal of an edge is (dw, -du)); split where the terrace begins
const MAIN = [[U0, W0], [U1, W0], ...seCurve, [SE.cu, W1], [NOTCH.u, W1], [U0, W1], [U0, NOTCH.w]];
const UPPER = [[U0, W0], [U1, W0], ...seCurve, [SE.cu, W1], [NOTCH.u, W1], ...fillet, [U0, NOTCH.w]];
const TERRACE = [[U0, NOTCH.w], ...fillet.slice().reverse(), [NOTCH.u, W1], [U0, W1]];
const inNotch = (u, w) => u < NOTCH.u + 0.01 && w > NOTCH.w - 0.01;
const distNotch = (u, w) => Math.hypot(Math.max(0, u - NOTCH.u), Math.max(0, NOTCH.w - w));
const wallTop = (u, w) => (inNotch(u, w) ? Y.tParapet : Y.parapet);
const finTop = (u, w) => Math.max(wallTop(u, w), Y.tParapet + (Y.top - Y.tParapet) * smooth(distNotch(u, w) / 18));

// offset a ring inward by d (miter at each vertex)
function inset(ring, d) {
  const n = ring.length;
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n];
    const n1 = norm([p[1] - a[1], -(p[0] - a[0])]), n2 = norm([b[1] - p[1], -(b[0] - p[0])]);
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), k = d / Math.max(0.3, m[0] * n1[0] + m[1] * n1[1]);
    return [p[0] - m[0] * k, p[1] - m[1] * k];
  });
}
const norm = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const area = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; s += p[0] * q[1] - q[0] * p[1]; } return s / 2; };

// ---- Canvas textures (at most 1024 px) ----
function canvasTex(THREE, w, h, draw, rep) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) t.repeat.set(rep[0], rep[1]);
  return t;
}
// one floor (5.5 m) by three 1.5 m modules: glass, a spandrel band at the slab, mullions
const drawGlass = (g, w, h) => {
  const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, "#8fa6b8"); grd.addColorStop(0.75, "#6d8599"); grd.addColorStop(1, "#5e7488");
  g.fillStyle = grd; g.fillRect(0, 0, w, h);
  g.fillStyle = "#4b5a68"; g.fillRect(0, h * 0.84, w, h * 0.16);      // spandrel (bottom 0.9 m of the floor)
  g.fillStyle = "#c9d2d8"; g.fillRect(0, h * 0.835, w, 5);             // slab edge line
  g.fillStyle = "#b8c2ca"; for (let i = 0; i < 3; i++) g.fillRect(i * w / 3, 0, 4, h);
  g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(0, 0, w, h * 0.35);
};
const drawLobby = (g, w, h) => {
  g.fillStyle = "#7d8c97"; g.fillRect(0, 0, w, h);
  const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, "rgba(120,135,150,0.6)"); grd.addColorStop(0.5, "rgba(200,170,120,0.45)"); grd.addColorStop(1, "rgba(150,120,85,0.6)");
  g.fillStyle = grd; g.fillRect(0, 0, w, h);
  g.fillStyle = "#d8dde0"; for (let i = 0; i < 3; i++) g.fillRect(i * w / 3, 0, 5, h);
  g.fillRect(0, h * 0.42, w, 4);
};
const drawLouver = (g, w, h) => {
  g.fillStyle = "#8d9399"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#6c7278"; for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 3);
  g.fillStyle = "#a4aab0"; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 3, h);
};

// ---- Geometry accumulators, one per material; faces are turned to face `hint` ----
function makeAcc() {
  const store = new Map();
  const get = (m) => { if (!store.has(m)) store.set(m, { p: [], n: [], uv: [] }); return store.get(m); };
  function tri(m, a, b, c, ta, tb, tc, hint) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n); if (l < 1e-9) return; n = n.map((v) => v / l);
    if (hint && n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { [b, c] = [c, b]; [tb, tc] = [tc, tb]; n = n.map((v) => -v); }
    const s = get(m);
    for (const [p, t] of [[a, ta], [b, tb], [c, tc]]) { s.p.push(...p); s.n.push(...n); s.uv.push(...(t || [0, 0])); }
  }
  const quad = (m, a, b, c, d, uv, hint) => { uv = uv || [[0, 0], [1, 0], [1, 1], [0, 1]]; tri(m, a, b, c, uv[0], uv[1], uv[2], hint); tri(m, a, c, d, uv[0], uv[2], uv[3], hint); };
  return { store, tri, quad };
}

export function buildUchicagoCancerPavilion({ THREE, origin = UCHICAGO_CANCER_PAVILION_CENTRE, canopy = true, skybridge = true,
  landscape = true, sidewalks = true, trees = true } = {}) {
  const root = new THREE.Group();
  root.name = "uchicago-cancer-pavilion";
  const [ox, oz] = shift(origin);
  const g = new THREE.Group();          // the grid frame
  g.position.set(ox, 0, oz);
  g.rotation.y = TH;                     // (u, w) -> (u cos + w sin, -u sin + w cos), the same as B
  root.add(g);

  const std = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0, ...o });
  const M = {
    glass: std("ucp-glass", 0xffffff, { roughness: 0.5, metalness: 0.15, map: canvasTex(THREE, 384, 512, drawGlass), side: THREE.DoubleSide }),
    lobby: std("ucp-lobby-glass", 0xffffff, { roughness: 0.55, metalness: 0.1, map: canvasTex(THREE, 384, 512, drawLobby), emissive: 0x1c160e }),
    fin: std("ucp-fin", 0xe8ecef, { roughness: 0.55, metalness: 0.15 }),
    white: std("ucp-white-slab", 0xf2f1ec, { roughness: 0.7 }),
    roof: std("ucp-roof", 0xb9bcbd, { roughness: 0.9 }),
    louver: std("ucp-penthouse", 0xffffff, { roughness: 0.6, metalness: 0.15, map: canvasTex(THREE, 512, 256, drawLouver) }),
    unit: std("ucp-rooftop-unit", 0xc4c8cb, { roughness: 0.6, metalness: 0.15 }),
    paving: std("ucp-paving", 0xc8c3b8, { roughness: 0.95 }),
    drive: std("ucp-drive", 0x5d5f61, { roughness: 0.95 }),
    stone: std("ucp-stone-curb", 0x9c9890, { roughness: 0.9 }),
    lawn: std("ucp-lawn", 0x6f8f4a, { roughness: 1 }),
    crown: std("ucp-tree-crown", 0x58733c, { roughness: 1, flatShading: true }),
    trunk: std("ucp-trunk", 0x5a4634, { roughness: 1 }),
  };
  const A = makeAcc();
  const up = [0, 1, 0], down = [0, -1, 0];

  // vertical walls along a ring (or polyline): bottom y0, top from topFn(u, w) at each edge's midpoint
  function walls(m, ring0, closed, y0, topFn, { uScale = BAY, vScale = FLOOR, vBase = Y.lobby, skip, sub = 0 } = {}) {
    // with `sub`, long edges are cut into pieces of at most `sub` metres so a varying top follows topFn
    const ring = [];
    for (let i = 0; i < (closed ? ring0.length : ring0.length - 1); i++) {
      const p = ring0[i], q = ring0[(i + 1) % ring0.length], k = sub ? Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / sub)) : 1;
      for (let j = 0; j < k; j++) ring.push([p[0] + (q[0] - p[0]) * j / k, p[1] + (q[1] - p[1]) * j / k]);
    }
    if (!closed) ring.push(ring0.at(-1));
    let s = 0; const n = closed ? ring.length : ring.length - 1;
    for (let i = 0; i < n; i++) {
      const p = ring[i], q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const mu = (p[0] + q[0]) / 2, mw = (p[1] + q[1]) / 2, out = norm([q[1] - p[1], -(q[0] - p[0])]);
      const sgn = area(ring) > 0 || !closed ? 1 : -1;
      const y1 = topFn(mu, mw);
      if (!(skip && skip(mu, mw))) {
        A.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]],
          [[s / uScale, (y0 - vBase) / vScale], [(s + L) / uScale, (y0 - vBase) / vScale], [(s + L) / uScale, (y1 - vBase) / vScale], [s / uScale, (y1 - vBase) / vScale]],
          [out[0] * sgn, 0, out[1] * sgn]);
      }
      s += L;
    }
  }
  // a flat cap over a ring (with holes), facing `hint`
  function cap(m, ring, y, hint, holes = [], uvScale = 4) {
    const V = (r) => r.map(([u, w]) => new THREE.Vector2(u, w));
    const all = [ring, ...holes].flat();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V))) {
      const P = [all[a], all[b], all[c]];
      A.tri(m, [P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]],
        [P[0][0] / uvScale, P[0][1] / uvScale], [P[1][0] / uvScale, P[1][1] / uvScale], [P[2][0] / uvScale, P[2][1] / uvScale], hint);
    }
  }
  // an axis-aligned box in the grid frame (no bottom unless asked)
  function box(m, u0, u1, y0, y1, w0, w1, bottom = false) {
    const f = (a, b, cc, d, h) => A.quad(m, a, b, cc, d, null, h);
    f([u0, y1, w0], [u1, y1, w0], [u1, y1, w1], [u0, y1, w1], up);
    if (bottom) f([u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1], down);
    f([u0, y0, w0], [u1, y0, w0], [u1, y1, w0], [u0, y1, w0], [0, 0, -1]);
    f([u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1], [0, 0, 1]);
    f([u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0], [-1, 0, 0]);
    f([u1, y0, w0], [u1, y0, w1], [u1, y1, w1], [u1, y1, w0], [1, 0, 0]);
  }
  // a slab between an inner and an outer polyline (same length), y0-y1, with its outer edge and end faces
  function ribbon(m, inner, outer, y0, y1) {
    for (let i = 0; i < inner.length - 1; i++) {
      const a = inner[i], b = inner[i + 1], c = outer[i + 1], d = outer[i];
      A.quad(m, [a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], null, up);
      A.quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]], null, down);
      const o = norm([c[0] - b[0] + d[0] - a[0], c[1] - b[1] + d[1] - a[1]]);
      A.quad(m, [d[0], y0, d[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], null, [o[0], 0, o[1]]);
    }
    for (const [a, d, s] of [[inner[0], outer[0], -1], [inner.at(-1), outer.at(-1), 1]]) {
      const t = norm([d[0] - a[0], d[1] - a[1]]);
      A.quad(m, [a[0], y0, a[1]], [d[0], y0, d[1]], [d[0], y1, d[1]], [a[0], y1, a[1]], null, [t[1] * s, 0, -t[0] * s]);
    }
  }

  // ---- The building ----
  const LOBBY = inset(MAIN, 1.5);
  walls(M.lobby, LOBBY, true, Y.base, () => Y.lobby, { uScale: BAY, vScale: Y.lobby - Y.base, vBase: Y.base });
  // the soffit under the first floor, between the lobby glass and the face (facing down)
  for (let i = 0; i < MAIN.length; i++) {
    const j = (i + 1) % MAIN.length, a = MAIN[i], b = MAIN[j], c = LOBBY[j], d = LOBBY[i];
    A.quad(M.white, [a[0], Y.lobby, a[1]], [b[0], Y.lobby, b[1]], [c[0], Y.lobby, c[1]], [d[0], Y.lobby, d[1]], null, down);
  }
  // curtain wall, floors 2 up, to the top of the fin screen (52.4 m, sweeping down to the terrace parapet)
  walls(M.glass, MAIN, true, Y.lobby, finTop, { sub: 1.2 });
  // the upper block's faces round the terrace (from the terrace up), and the caps
  const notchEdge = [[NOTCH.u, W1], ...fillet, [U0, NOTCH.w]];
  walls(M.glass, notchEdge, false, Y.terrace - 0.2, () => Y.parapet);
  cap(M.roof, UPPER, Y.roof, up);
  cap(M.paving, TERRACE, Y.terrace, up, [], 2);
  // parapet tops: thin white copings on both levels
  const coping = (ring, closed, topFn, only = () => true) => {
    for (let i = 0; i < (closed ? ring.length : ring.length - 1); i++) {
      const p = ring[i], q = ring[(i + 1) % ring.length], o = norm([q[1] - p[1], -(q[0] - p[0])]), k = 0.35;
      const y = topFn((p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
      if (!only((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)) continue;
      A.quad(M.white, [p[0], y, p[1]], [q[0], y, q[1]], [q[0] - o[0] * k, y, q[1] - o[1] * k], [p[0] - o[0] * k, y, p[1] - o[1] * k], null, up);
    }
  };
  coping(MAIN, true, wallTop, inNotch);
  coping(notchEdge, false, () => Y.parapet);
  // penthouse (louvred metal) and its roof
  const PH = { u0: -26, u1: 22, w0: -42, w1: 0 };
  walls(M.louver, [[PH.u0, PH.w0], [PH.u1, PH.w0], [PH.u1, PH.w1], [PH.u0, PH.w1]], true, Y.roof - 0.2, () => Y.pent, { uScale: 6, vScale: 4.5, vBase: 0 });
  cap(M.roof, [[PH.u0, PH.w0], [PH.u1, PH.w0], [PH.u1, PH.w1], [PH.u0, PH.w1]], Y.pent, up);

  // ---- Fins: 1.5 m apart round the main ring, from the first floor to finTop; gaps for the wave and the bridge ----
  const fins = [];
  {
    const r = rng(5841);
    const per = []; let total = 0;
    for (let i = 0; i < MAIN.length; i++) { const p = MAIN[i], q = MAIN[(i + 1) % MAIN.length]; const L = Math.hypot(q[0] - p[0], q[1] - p[1]); per.push([p, q, total, L]); total += L; }
    const N = Math.round(total / 1.2);
    for (let k = 0; k < N; k++) {
      const s = (k + 0.5) * total / N;
      const [p, q, s0, L] = per.find(([, , s0, L]) => s >= s0 && s < s0 + L) || per.at(-1);
      const t = (s - s0) / L, u = p[0] + (q[0] - p[0]) * t, w = p[1] + (q[1] - p[1]) * t;
      const out = norm([q[1] - p[1], -(q[0] - p[0])]);
      const depth = 0.45 + 0.3 * r();
      let spans = [[Y.lobby, finTop(u, w)]];
      const south = Math.abs(w - W1) < 0.01;
      if (south && u > WAVE.u0 - 0.6 && u < WAVE.u1 + 0.6) spans = [[WAVE.levels.at(-1) + 0.3, finTop(u, w)]];
      if (skybridge && south && u > BRIDGE.u0 - 0.4 && u < BRIDGE.u1 + 0.4) spans = [[Y.lobby, BRIDGE.y0 - 0.15], [BRIDGE.y1 + 0.15, finTop(u, w)]];
      for (const [y0, y1] of spans) fins.push({ u: u + out[0] * (0.05 + depth / 2), w: w + out[1] * (0.05 + depth / 2), y0, h: y1 - y0, d: depth, rot: Math.atan2(out[0], out[1]) });
    }
  }
  const finGeo = new THREE.BoxGeometry(0.24, 1, 1).translate(0, 0.5, 0);
  const finMesh = new THREE.InstancedMesh(finGeo, M.fin, fins.length);
  finMesh.name = "ucp-fins";
  {
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    fins.forEach((f, i) => { q.setFromEuler(e.set(0, f.rot, 0)); m4.compose(v.set(f.u, f.y0, f.w), q, sc.set(1, f.h, f.d)); finMesh.setMatrixAt(i, m4); });
  }
  g.add(finMesh);

  // ---- The waving floor edges over the 57th St entrance ----
  WAVE.levels.forEach((y, i) => {
    const n = 36, inner = [], outer = [];
    for (let k = 0; k <= n; k++) {
      const u = WAVE.u0 + (WAVE.u1 - WAVE.u0) * k / n, t = k / n;
      const d = 0.3 + 2.7 * Math.sin(Math.PI * t) * (0.5 + 0.5 * Math.sin(2 * Math.PI * (t * 1.3 + i * 0.27)));
      inner.push([u, W1 - 0.12]); outer.push([u, W1 + d]);
    }
    ribbon(M.white, inner, outer, y - 0.45, y);
  });

  // ---- Columns at the face of the set-back ground floor ----
  const cols = [];
  {
    let acc = 0;
    for (let i = 0; i < MAIN.length; i++) {
      const p = MAIN[i], q = MAIN[(i + 1) % MAIN.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), o = norm([q[1] - p[1], -(q[0] - p[0])]);
      for (let s = (9 - acc) % 9; s < L; s += 9) { const t = s / L; cols.push([p[0] + (q[0] - p[0]) * t - o[0] * 0.75, p[1] + (q[1] - p[1]) * t - o[1] * 0.75, 0.35, Y.base, Y.lobby - 0.1]); }
      acc = (acc + L) % 9;
    }
  }

  // ---- Canopy over the drop-off court ----
  if (canopy) {
    const inner = arc(SE.cu, SE.cw, SE.a - 0.4, SE.b - 0.4, CANOPY.t0, CANOPY.t1, 16);
    const outer = arc(SE.cu, SE.cw, SE.a + CANOPY.out, SE.b + CANOPY.out, CANOPY.t0, CANOPY.t1, 16);
    ribbon(M.white, inner, outer, CANOPY.y0, CANOPY.y1);
    arc(SE.cu, SE.cw, SE.a + CANOPY.out - 0.8, SE.b + CANOPY.out - 0.8, CANOPY.t0 + 4, CANOPY.t1 - 4, 4).forEach(([u, w]) => cols.push([u, w, 0.22, PAVE - 0.1, CANOPY.y0 + 0.1]));
  }
  // ---- Skybridge stub to the parcel line (glass sides, white floor and roof) ----
  if (skybridge) {
    const { u0, u1, y0, y1, w1 } = BRIDGE, w0 = W1 - 0.3;
    box(M.white, u0, u1, y0, y0 + 0.6, w0, w1, true);
    box(M.white, u0, u1, y1 - 0.6, y1, w0, w1, false);
    A.quad(M.glass, [u0, y0 + 0.6, w0], [u0, y0 + 0.6, w1], [u0, y1 - 0.6, w1], [u0, y1 - 0.6, w0], [[0, 0.2], [0.8, 0.2], [0.8, 0.9], [0, 0.9]], [-1, 0, 0]);
    A.quad(M.glass, [u1, y0 + 0.6, w0], [u1, y0 + 0.6, w1], [u1, y1 - 0.6, w1], [u1, y1 - 0.6, w0], [[0, 0.2], [0.8, 0.2], [0.8, 0.9], [0, 0.9]], [1, 0, 0]);
    A.quad(M.glass, [u0, y0 + 0.6, w1], [u1, y0 + 0.6, w1], [u1, y1 - 0.6, w1], [u0, y1 - 0.6, w1], [[0, 0.2], [1.3, 0.2], [1.3, 0.9], [0, 0.9]], [0, 0, 1]);
  }

  // ---- Rooftop: units in the screened yards, stacks on the penthouse ----
  const units = [];
  {
    const r = rng(2027);
    for (const [ua, ub, wa, wb] of [[-3, 13, 6, 40], [23, 30, -44, 8], [-33, -26.5, -46, 16]]) {
      for (let w = wa; w < wb - 3; w += 6.5) for (let u = ua; u < ub - 3; u += 5.5) {
        if (r() < 0.25) continue;
        const lu = 3 + 1.5 * r(), lw = 2.2 + 2 * r(), h = 1.8 + 1.2 * r();
        units.push([u, Y.roof - 0.1, w, lu, h + 0.1, lw]);
      }
    }
    for (let i = 0; i < 6; i++) units.push([PH.u0 + 6 + i * 7, Y.pent - 0.1, -30 + 8 * r(), 3.2, 2.0 + r(), 3.2]);
  }
  const unitMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0.5, 0.5), M.unit, units.length);
  unitMesh.name = "ucp-rooftop-units";
  {
    const m4 = new THREE.Matrix4();
    units.forEach(([u, y, w, lu, h, lw], i) => unitMesh.setMatrixAt(i, m4.makeScale(lu, h, lw).setPosition(u, y, w)));
  }
  g.add(unitMesh);
  // terrace planters (stone boxes with lawn tops)
  for (const [u0, u1, w0, w1] of [[-31, -24, 25, 27], [-31, -29, 29, 42], [-22, -14, 43, 44.6], [-26, -20, 33, 37]]) {
    box(M.stone, u0, u1, Y.terrace - 0.1, Y.terrace + 0.7, w0, w1);
    box(M.lawn, u0 + 0.2, u1 - 0.2, Y.terrace + 0.5, Y.terrace + 0.85, w0 + 0.2, w1 - 0.2);
  }

  // ---- Ground: sidewalks and plaza to the curbs, the drop-off drive, lawns, trees ----
  const treePts = [];
  if (sidewalks) {
    const ring = [[CURB.w, CURB.n], [CURB.e, CURB.n], [CURB.e, CURB.s], [CURB.w, CURB.s]];
    cap(M.paving, ring, PAVE, up, [], 3);
    walls(M.stone, ring, true, -0.15, () => PAVE, { uScale: 4, vScale: 1, vBase: 0 });
    // the drive: a D from Drexel round the island, 12 cm over the paving
    const D = [[CURB.e + 0.1, DRV.cw - DRV.r], ...arc(DRV.cu, DRV.cw, DRV.r, DRV.r, -90, -270, 18), [CURB.e + 0.1, DRV.cw + DRV.r]];
    cap(M.drive, D, DRIVE, up, [], 4);
    walls(M.drive, D, true, PAVE - 0.1, () => DRIVE, { uScale: 4, vScale: 1, vBase: 0 });
  }
  if (landscape) {
    const isl = arc(DRV.cu, DRV.cw, DRV.island, DRV.island, 0, 360, 20).slice(0, -1);
    walls(M.stone, isl, true, DRIVE - 0.1, () => LAWN + 0.15, { uScale: 4, vScale: 1, vBase: 0 });
    cap(M.lawn, isl, LAWN + 0.15, up);
    treePts.push([DRV.cu, DRV.cw, 1.25]);
    const lawns = [
      [CURB.w + 0.3, CURB.e - 0.3, 52.6, 54.4],     // 57th St parkway
      [CURB.w + 0.3, CURB.w + 2.3, CURB.n + 1, 51.6], // Maryland parkway
      [CURB.e - 2.3, CURB.e - 0.3, CURB.n + 1, DRV.cw - DRV.r - 1.5], // Drexel parkway, north of the drive
      [CURB.e - 2.3, CURB.e - 0.3, DRV.cw + DRV.r + 1.5, 51.6],
      [34.5, 43.5, -47.5, 17.5],                     // the garden on Drexel (the pocket park)
      [-37, -36, -46, 20],                           // a planted bed along Maryland
      [-31, -9, 48.4, 51],                           // beds along 57th, either side of the bridge stub
      [-3, 15, 48.4, 51],
    ];
    for (const [u0, u1, w0, w1] of lawns) box(M.lawn, u0, u1, 0, LAWN, w0, w1);
    for (let u = CURB.w + 4; u < CURB.e - 2; u += 8) treePts.push([u, 53.5, 1]);
    for (let w = CURB.n + 4; w < 50; w += 8) treePts.push([CURB.w + 1.3, w, 1]);
    for (let w = CURB.n + 4; w < 50; w += 8) if (w < DRV.cw - DRV.r - 2 || w > DRV.cw + DRV.r + 2) treePts.push([CURB.e - 1.3, w, 1]);
    const r = rng(57);
    for (let w = -44; w < 15; w += 7) for (let u = 36.5; u < 43; u += 5) if (r() > 0.3) treePts.push([u + 1.5 * r(), w + 2 * r(), 0.8 + 0.4 * r()]);
  }
  for (const [u, w, rad, y0, y1] of cols) {
    const n = 8;
    for (let k = 0; k < n; k++) {
      const a0 = 2 * Math.PI * k / n, a1 = 2 * Math.PI * (k + 1) / n, am = (a0 + a1) / 2;
      A.quad(M.white, [u + rad * Math.cos(a0), y0, w + rad * Math.sin(a0)], [u + rad * Math.cos(a1), y0, w + rad * Math.sin(a1)],
        [u + rad * Math.cos(a1), y1, w + rad * Math.sin(a1)], [u + rad * Math.cos(a0), y1, w + rad * Math.sin(a0)], null, [Math.cos(am), 0, Math.sin(am)]);
    }
  }
  if (trees && treePts.length) {
    const r = rng(1890);
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.2, 1, 6, 1, true).translate(0, 0.5, 0), M.trunk, treePts.length);
    const crown = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), M.crown, treePts.length);
    trunk.name = "ucp-tree-trunks"; crown.name = "ucp-tree-crowns";
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    treePts.forEach(([u, w, s], i) => {
      const k = s * (0.85 + 0.3 * r()), th = 3.2 * k;
      trunk.setMatrixAt(i, m4.compose(v.set(u, 0.1, w), q.identity(), sc.set(k, th + 0.3, k)));
      q.setFromEuler(e.set(0, r() * 6.28, 0));
      crown.setMatrixAt(i, m4.compose(v.set(u, th + 2.4 * k, w), q, sc.set(3.1 * k, 2.7 * k, 3.1 * k)));
    });
    g.add(trunk, crown);
  }

  // ---- Merge the accumulators into one mesh per material ----
  for (const [m, s] of A.store) {
    if (!s.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(s.uv, 2));
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = m.name;
    g.add(mesh);
  }

  // counts (instances counted)
  let tris = 0; const mats = new Set();
  root.traverse((o) => { if (o.isMesh) { const n = o.isInstancedMesh ? o.count : 1, gg = o.geometry; tris += n * (gg.index ? gg.index.count : gg.attributes.position.count) / 3; mats.add(o.material.name); } });
  root.userData.counts = { triangles: Math.round(tris), materials: mats.size };
  return root;
}

// The parcel with its sidewalks, curb to curb, one ring of [x, z] local metres round origin: clears the city
// layer's buildings and trees
export function uchicagoCancerPavilionSite(origin = UCHICAGO_CANCER_PAVILION_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[CURB.w, CURB.n], [CURB.e, CURB.n], [CURB.e, CURB.s], [CURB.w, CURB.s]].map(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
}

// The pavilion (OSM way 1283036770's outline with the rounded corner the model draws) and, with `canopy` and
// `skybridge`, the canopy and the bridge stub, as flat closed rings [x, z, x, z, ...] of local metres round origin
export function uchicagoCancerPavilionBuildingFootprints(origin = UCHICAGO_CANCER_PAVILION_CENTRE, { canopy = true, skybridge = true } = {}) {
  const [ox, oz] = shift(origin);
  const flat = (r) => [...r, r[0]].flatMap(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
  const rings = [flat(MAIN)];
  if (canopy) {
    const inner = arc(SE.cu, SE.cw, SE.a - 0.4, SE.b - 0.4, CANOPY.t0, CANOPY.t1, 16);
    const outer = arc(SE.cu, SE.cw, SE.a + CANOPY.out, SE.b + CANOPY.out, CANOPY.t0, CANOPY.t1, 16);
    rings.push(flat([...inner, ...outer.reverse()]));
  }
  if (skybridge) rings.push(flat([[BRIDGE.u0, W1], [BRIDGE.u1, W1], [BRIDGE.u1, BRIDGE.w1], [BRIDGE.u0, BRIDGE.w1]]));
  return rings;
}
