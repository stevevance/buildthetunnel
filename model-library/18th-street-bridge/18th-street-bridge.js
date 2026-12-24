// The 18th Street Bridge and viaduct, Chicago, from Canal Street east to Wentworth Avenue, as they stand in 2025-2026: a
// single-leaf bascule bridge over the South Branch (opened 1967, rehabbed 2014-15), lowered and open to traffic, its
// bridge house, the steel-beam viaducts of 1967 on both sides, and the ramps on fill down to Canal, Stewart and Wentworth.
//
// y = 0 is 179.8 m NAVD88, Lumber St grade, the same as 329-west-18th.js, whose north wall the south sidewalk meets.
// Measured (2022 LiDAR): the deck's profile, its edges, the bridge house, the portal frame, the trusses' top. 2025 aerial:
//   curbs, medians, lanes, bike lanes, joints, grating, light poles. National Bridge Inventory: span counts and lengths.
// Scaled from photos: the lower chord's curve and its 12 panels, brackets, railings, river piers and fenders, the portal frame, the shape of the bents.
// Assumed: bents at x -88, -62, 123, 140.4 and 173.7 (no joint shows there), numbers of columns and beams, beam depth,
//   the exact layout of the laced bracing, the cabin and platform under the deck, the steel bent on the east bank, poles' heights, stains, the portal
//   frame's use (not found).
// Bent to fit flat ground: the last 0.65 m down to Canal and to Wentworth is spread over the ramps' last 63-67 m; Stewart
//   Ave's real ramp runs down to y = 0 at its foot; walls stand in for the lot west of Stewart, really at street level.
// Left out: water, tracks, vehicles, the lettering and murals on the bents.
// Sources and notes: 18th-street-bridge.md. Weight: about 54,400 triangles, 10 materials (userData.counts).
//
//   scene.add(buildBridge18thStreet({ THREE, origin: BRIDGE_18TH_STREET_CENTRE }));
//
// Local metres, x east, z south, y up, from `origin` ([lon, lat]). Needs a DOM with <canvas>.
export const BRIDGE_18TH_STREET_CENTRE = [-87.6356, 41.8578];
export const BRIDGE_18TH_STREET_BBOX = [-87.63879, 41.85754, -87.63201, 41.85850];   // [west, south, east, north]
export const BRIDGE_18TH_STREET_GROUND_NAVD88 = 179.8;
const HOUSE = [[2.4, -11.2], [2.4, -3.9], [8.7, -3.8], [8.8, -11.3]];                  // OSM way 1291046206
const shift = (o) => [(BRIDGE_18TH_STREET_CENTRE[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - BRIDGE_18TH_STREET_CENTRE[1]) * 111070];

// The basemap building it stands in for, as flat closed rings [x, z, ...] of local metres: the bridge house only.
export function bridge18thStreetBuildingFootprints(origin = BRIDGE_18TH_STREET_CENTRE) {
  const [dx, dz] = shift(origin);
  return [[...HOUSE, HOUSE[0]].flatMap(([x, z]) => [+(x + dx).toFixed(2), +(z + dz).toFixed(2)])];
}

// The ground the model covers, round the streets, walls and bank, to clear a scene's own buildings and trees.
export function bridge18thStreetSite(origin = BRIDGE_18TH_STREET_CENTRE) {
  const [dx, dz] = shift(origin);
  return [[[-263, 24.2], [-263, 3.4], [-197, -3.5], [-197, -74], [-171, -74], [-171, 1.5], [-20, -4], [2, -11.8], [9.2, -11.8], [9.2, -4.2], [100, -2], [297, -5], [297, 16.6], [100, 19.5], [-7, 19.5], [-70, 20.5], [-134, 21.3], [-263, 24.2]]
    .flatMap(([x, z]) => [+(x + dx).toFixed(2), +(z + dz).toFixed(2)])];
}

// ---------- the road's line and levels ----------
// a smooth curve through [x, v] knots that never overshoots them (monotone cubic)
function curve(K) {
  const n = K.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return (x) => {
    if (x <= K[0][0]) return K[0][1]; if (x >= K[n - 1][0]) return K[n - 1][1];
    let i = 0; while (x > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0], t = (x - K[i][0]) / h, a = t * t, b = a * t;
    return (2 * b - 3 * a + 1) * K[i][1] + (b - 2 * a + t) * h * m[i] + (3 * a - 2 * b) * K[i + 1][1] + (b - a) * h * m[i + 1];
  };
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const X0 = -263, XW = -134.5, XB0 = 2.9, XB1 = 55.6, XE = 214.2, X1 = 297;
// every surface breaks at the same 4 m stations, so markings and slabs keep the same distance from the road everywhere
const STEP = 4, onGrid = (f) => { const c = new Map(), at = (k) => { if (!c.has(k)) c.set(k, f(k * STEP)); return c.get(k); };
  return (x) => { const k = Math.floor(x / STEP), t = x / STEP - k; return t < 1e-9 ? at(k) : at(k) * (1 - t) + at(k + 1) * t; }; };
// LiDAR deck levels above 179.8 m, less the 0.65 m that both streets are above y = 0 at the ends
const RAW = curve([[-263, 0.65], [-245, 1.12], [-225, 2.0], [-205, 2.92], [-185, 3.65], [-165, 4.28], [-145, 5.05], [-135, 5.4], [-115, 5.8], [-95, 6.1], [-75, 6.3],
  [-45, 6.42], [-25, 6.6], [-8, 6.7], [8, 6.8], [28, 6.81], [58, 6.72], [75, 6.68], [100, 6.6], [130, 6.42], [160, 6.1], [175, 5.72], [190, 5.3], [200, 4.98], [214, 4.35],
  [225, 3.78], [240, 3.1], [260, 2.2], [275, 1.5], [290, 0.9], [297, 0.65]]);
const Y = onGrid((x) => Math.max(0.03, RAW(x) - 0.65 * (1 - smooth((x - X0) / 63)) - 0.65 * smooth((x - 230) / 67)));
const lean = (x) => 0.7 * Y(x) / 6.5;                                                    // the aerial's lean at deck height
const line = (K) => { const c = curve(K); return onGrid((x) => c(x) - lean(x)); };
const NE = line([[-263, 4.0], [-230, 3.4], [-200, 3.3], [-170, 2.7], [-134, 2.1], [-107, 1.6], [-75, 0.2], [-50, -1.1], [-36, -1.8], [-18, -2.5], [2.9, -3.2], [55.6, -3.1], [70, -1.9],
  [105, -0.7], [130, -0.8], [160, -1.2], [190, -2.0], [214, -2.5], [250, -3.4], [297, -4.2]]);
const NC = line([[-263, 6.9], [-235, 6.9], [-200, 6.3], [-170, 4.8], [-134, 4.3], [-107, 3.7], [-75, 2.4], [-50, 1.0], [-36, 0.5], [-18, 0.3], [2.9, 0.1], [55.6, 0.1], [70, 0.6],
  [105, 1.6], [130, 1.3], [160, 0.7], [190, -0.2], [214, -0.9], [250, -1.5], [297, -2.2]]);
const SC = line([[-263, 22.6], [-235, 22.3], [-200, 21.6], [-170, 20.0], [-134, 19.8], [-107, 19.4], [-75, 18.0], [-50, 16.4], [-36, 16.1], [-18, 16.1], [2.9, 16.1], [55.6, 16.2], [70, 16.8],
  [90, 17.4], [130, 17.2], [160, 16.7], [190, 16.0], [214, 15.9], [250, 15.4], [297, 14.8]]);
const wallLoft = (x) => 20.6 - (x + 70.6) * 1.15 / 63.3 - 0.1;                            // 329 W 18th St's north wall, less 10 cm
const SEraw = line([[-263, 24.3], [-230, 23.6], [-200, 23.0], [-170, 22.4], [-134, 21.8], [-107, 21.4], [-75, 21.0], [-60, 20.8], [-50, 20.4], [-36, 20.1], [-18, 19.9], [2.9, 19.8], [55.6, 19.8],
  [70, 19.7], [105, 19.4], [130, 19.1], [160, 18.4], [190, 17.7], [214, 17.4], [250, 17.0], [297, 16.4]]);
const SE = onGrid((x) => (x > -76 && x < 0 ? Math.min(SEraw(x), wallLoft(x)) : SEraw(x)));
const MED = line([[-263, 17.7], [-235, 17.4], [-212, 14.4], [-200, 13.7], [-170, 12.9], [-134, 12.2], [-107, 11.4], [-66, 9.5], [-50, 8.7], [-36, 8.4], [2.9, 8.4], [55.6, 8.9], [70, 9.3],
  [110, 9.2], [160, 8.3], [190, 7.8], [214, 7.4], [244, 6.9], [272, 5.6], [297, 5.4]]);
const NB = line([[-190, 8.3], [-170, 7.9], [-134, 7.1], [-107, 6.4], [-75, 5.1], [-50, 4.0], [-36, 3.6], [2.9, 3.4], [56, 4.4], [70, 4.6], [110, 4.7], [160, 3.7], [190, 3.2], [214, 2.7], [250, 1.9], [297, 1.0]]);
const SB = line([[-263, 20.5], [-200, 20.1], [-170, 18.3], [-134, 17.5], [-107, 17.0], [-75, 15.0], [-50, 13.6], [-36, 12.9], [2.9, 12.6], [56, 13.7], [70, 14.1], [110, 14.2], [160, 13.2], [190, 12.9],
  [214, 12.5], [250, 11.9], [297, 11.6]]);
const off = (f, d) => (x) => f(x) + d, mix = (f, g, t) => (x) => f(x) * (1 - t) + g(x) * t;
// curb height: 15 cm, easing out where the sidewalks reach the ground
const lift = onGrid((x) => 0.15 * clamp(Math.min(x - X0, X1 - x) / 6)), walk = (x) => Y(x) + lift(x);
const TR_N = -1.2, TR_S = 16.1;                                                         // the trusses' center lines (z)
const ST = { w: -190.5, e: -171, rw: -186.5, re: -174.6, n: -74 };                        // Stewart Ave: its corners, road edges and foot

export function buildBridge18thStreet({ THREE, origin = BRIDGE_18TH_STREET_CENTRE, flatWater = false } = {}) {
  let seed = 1967; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const root = new THREE.Group(); root.name = "18th-street-bridge";
  const canvas = (w, h, draw, wrap = true) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  };
  // soft blotches that repeat without a seam
  const soft = (g, r, c) => { const f = g.createRadialGradient(0, 0, 0, 0, 0, r); f.addColorStop(0, c); f.addColorStop(1, c.replace(/[\d.]+\)$/, "0)")); return f; };
  const blotch = (g, w, h, n, size, tint) => {
    for (let i = 0; i < n; i++) {
      const x = rnd() * w, y = rnd() * h, r = size * (0.4 + rnd()); const tint0 = tint();
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { if (x + dx < -r || x + dx > w + r || y + dy < -r || y + dy > h + r) continue; g.save(); g.translate(x + dx, y + dy); g.scale(1, 0.7); g.fillStyle = soft(g, r, tint0); g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); }
    }
  };
  const roadTex = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#eeeeec"; g.fillRect(0, 0, w, h); blotch(g, w, h, 120, 46, () => `rgba(${rnd() < 0.55 ? "60,60,62" : "255,255,255"},${0.03 + rnd() * 0.035})`);
    for (let i = 0; i < 9000; i++) { const v = rnd() < 0.5 ? 40 : 255; g.fillStyle = `rgba(${v},${v},${v},0.09)`; g.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); }
    g.strokeStyle = "rgba(50,50,52,0.28)"; g.lineWidth = 1.3;
    for (let i = 0; i < 9; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (rnd() - 0.5) * 34; y += 5 + rnd() * 16; g.lineTo(x, y); } g.stroke(); }
  });
  const concTex = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#f2f0eb"; g.fillRect(0, 0, w, h); blotch(g, w, h, 150, 40, () => (rnd() < 0.6 ? `rgba(96,82,60,${0.03 + rnd() * 0.05})` : "rgba(255,255,255,0.10)"));
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(74,62,48,${0.03 + rnd() * 0.07})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 4, 40 + rnd() * 150); }
  });
  const steelTex = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#f0eeec"; g.fillRect(0, 0, w, h); blotch(g, w, h, 90, 20, () => (rnd() < 0.5 ? `rgba(150,84,46,${0.05 + rnd() * 0.12})` : `rgba(30,22,20,${0.04 + rnd() * 0.06})`));
  });
  // open grating: bars both ways, with heavier bearing bars; seen from above it reads as a dark mesh (2 x 2 m)
  const gratTex = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#54585b"; g.fillRect(0, 0, w, h); g.fillStyle = "#83888b"; for (let i = 0; i < 16; i++) g.fillRect(i * 16, 0, 4, h); for (let i = 0; i < 8; i++) g.fillRect(0, i * 32, w, 4);
    g.fillStyle = "#a9adaf"; g.fillRect(0, 0, w, 12); g.fillStyle = "#3c4043"; g.fillRect(0, 12, w, 8); g.fillStyle = "#a9adaf"; g.fillRect(0, 0, 10, h);
  });
  // pavement symbols, white on clear: bike rider, straight arrow, turn arrow (left), ONLY
  const symTex = canvas(1024, 256, (g) => {
    g.strokeStyle = g.fillStyle = "#fff"; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 15;
    for (const x of [66, 190]) { g.beginPath(); g.arc(x, 180, 44, 0, 7); g.stroke(); }
    g.beginPath(); g.moveTo(66, 180); g.lineTo(106, 112); g.lineTo(168, 112); g.lineTo(128, 180); g.lineTo(66, 180); g.moveTo(106, 112); g.lineTo(130, 180); g.moveTo(190, 180); g.lineTo(162, 92); g.lineTo(182, 84); g.stroke();
    g.beginPath(); g.arc(150, 34, 17, 0, 7); g.fill(); g.beginPath(); g.moveTo(134, 60); g.lineTo(104, 100); g.stroke();
    const head = (x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -52); g.lineTo(44, 26); g.lineTo(-44, 26); g.closePath(); g.fill(); g.restore(); };
    g.fillRect(372, 80, 24, 164); head(384, 64, 0);
    g.lineCap = "butt"; g.lineWidth = 26; g.beginPath(); g.moveTo(690, 246); g.lineTo(690, 150); g.quadraticCurveTo(690, 100, 636, 100); g.lineTo(610, 100); g.stroke(); head(588, 100, -Math.PI / 2);
    g.save(); g.translate(896, 128); g.scale(1, 2.6); g.font = "bold 84px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ONLY", 0, 4, 236); g.restore();
  }, false);
  const signTex = canvas(512, 64, (g, w, h) => {                                           // the plate on the bridge, as the photos show it
    g.fillStyle = "#2c2423"; g.fillRect(0, 0, w, h); g.strokeStyle = "#7d706b"; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = "#efeae0"; g.font = "bold 40px Georgia, 'Times New Roman', serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("18th STREET", w / 2, h / 2 + 3, w - 50);
  }, false);

  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0, vertexColors: true, ...o });
  const M = {
    road: std({ map: roadTex }), conc: std({ map: concTex }), steel: std({ map: steelTex, roughness: 0.75, metalness: 0.1 }), plain: std({}), grate: std({ map: gratTex, roughness: 0.8 }),
    paint: std({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), sym: std({ map: symTex, alphaTest: 0.4, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
    sign: std({ map: signTex }), glass: std({ roughness: 0.5, metalness: 0.1 }),
  };
  const SCALE = { road: 9, conc: 7, steel: 5, grate: 2 }, B = {}; for (const k in M) B[k] = { p: [], n: [], u: [], c: [] };
  const tmp = new THREE.Color(), rgb = (h, f = 1) => { tmp.set(h); return [tmp.r * f, tmp.g * f, tmp.b * f]; };
  const C = {
    asphalt: rgb("#83868a"), deckW: rgb("#8f8f8c"), deckE: rgb("#a6a6a4"), deckB: rgb("#bcb9b1"), walkW: rgb("#c2b9a5"), walkE: rgb("#bab6ab"), plateA: rgb("#a7aeb3"), plateB: rgb("#b9bab8"),
    conc: rgb("#b9b1a2"), bent: rgb("#c2a874"), pier: rgb("#b7ab97"), dirty: rgb("#8f8574"), under: rgb("#7b746a"), chord: rgb("#74504f"), under2: rgb("#2b2322"), drum: rgb("#d3b44c"), rust: rgb("#8a5a34"), shed: rgb("#4d5052"), red: rgb("#a8262a"), signal: rgb("#d9a01f"), cabinet: rgb("#aeb2b3"), girder: rgb("#7d5d5e"), truss: rgb("#51403d"), trussTop: rgb("#7d5d5b"),
    rail: rgb("#4b3f3d"), median: rgb("#c6bb94"), white: rgb("#f3f2ec"), yellow: rgb("#d9a62c"), green: rgb("#3f9e5f"), house: rgb("#c0b0a0"), glass: rgb("#39454e"), 
    joint: rgb("#3b3a3a"), pole: rgb("#85807a"), one: [1, 1, 1], brown: rgb("#6b504d"), roof: rgb("#a8a49c"), paintedBase: rgb("#756a6a"),
  };
  // a quad, turned to face `out`; its texture is laid from the ground's axes, so neighbors line up
  function quad(m, a, b, c, d, color, out, uv) {
    const t = B[m], u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v = [d[0] - b[0], d[1] - b[1], d[2] - b[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n); if (l < 1e-7) return; n = n.map((k) => k / l);
    let P = [a, b, c, d], U = uv; if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { n = n.map((k) => -k); P = [d, c, b, a]; if (uv) U = [uv[3], uv[2], uv[1], uv[0]]; }
    const s = SCALE[m] || 1, ax = Math.abs(n[1]) > 0.6 ? (q) => [q[0] / s, q[2] / s] : Math.abs(n[2]) > Math.abs(n[0]) ? (q) => [q[0] / s, q[1] / s] : (q) => [q[2] / s, q[1] / s];
    if (!U) U = P.map(ax);
    for (const i of [0, 1, 2, 0, 2, 3]) { t.p.push(...P[i]); t.n.push(...n); t.u.push(...U[i]); t.c.push(...color); }
  }
  const UP = [0, 1, 0], DN = [0, -1, 0], N = [0, 0, -1], S = [0, 0, 1], W = [-1, 0, 0], E = [1, 0, 0];
  const stations = (a, b) => { const r = [a]; for (let k = Math.floor(a / STEP) + 1; k * STEP < b - 1e-6; k++) if (k * STEP > a + 1e-6) r.push(k * STEP); r.push(b); return r; };
  // a ribbon along the street between two lines, each a pair of functions of x: z and y
  function ribbon(m, a, b, z0, y0, z1, y1, color, out) {
    const s = stations(a, b);
    for (let i = 0; i < s.length - 1; i++) { const p = s[i], q = s[i + 1]; quad(m, [p, y0(p), z0(p)], [q, y0(q), z0(q)], [q, y1(q), z1(q)], [p, y1(p), z1(p)], color, out); }
  }
  const flat = (m, a, b, z0, z1, dy, color) => ribbon(m, a, b, z0, off(Y, dy), z1, off(Y, dy), color, UP);
  const stripe = (a, b, f, w, color) => flat("paint", a, b, off(f, -w / 2), off(f, w / 2), 0.035, color);
  // a long square bar along the street: its center line z, bottom and top
  function bar(m, a, b, z, w, y0, y1, color, bottom = true) {
    const l = off(z, -w / 2), r = off(z, w / 2);
    ribbon(m, a, b, l, y0, l, y1, color, N); ribbon(m, a, b, r, y0, r, y1, color, S); ribbon(m, a, b, l, y1, r, y1, color, UP); if (bottom) ribbon(m, a, b, l, y0, r, y0, color, DN);
    for (const [x, o] of [[a, W], [b, E]]) quad(m, [x, y0(x), l(x)], [x, y0(x), r(x)], [x, y1(x), r(x)], [x, y1(x), l(x)], color, o);
  }
  // eight corners: four below, then the four above them
  function hex(m, p, color, skip = "") {
    const mid = [0, 1, 2].map((k) => p.reduce((s, q) => s + q[k], 0) / 8);
    for (const [name, f] of [["b", [0, 1, 2, 3]], ["t", [4, 5, 6, 7]], ["1", [0, 1, 5, 4]], ["2", [1, 2, 6, 5]], ["3", [2, 3, 7, 6]], ["4", [3, 0, 4, 7]]]) {
      if (skip.includes(name)) continue; const c = [0, 1, 2].map((k) => f.reduce((s, i) => s + p[i][k], 0) / 4 - mid[k]); quad(m, ...f.map((i) => p[i]), color, c);
    }
  }
  const box = (m, x0, x1, y0, y1, z0, z1, color, skip = "") => hex(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], color, skip);
  // a member between two points, w wide and d deep
  function member(m, a, b, w, d, color) {
    const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...v), t = v.map((k) => k / L), side = Math.hypot(t[0], t[2]) < 0.05 ? [0, 0, 1] : [-t[2] / Math.hypot(t[0], t[2]), 0, t[0] / Math.hypot(t[0], t[2])];
    const up = [side[1] * t[2] - side[2] * t[1], side[2] * t[0] - side[0] * t[2], side[0] * t[1] - side[1] * t[0]];
    const at = (o, i, j) => [0, 1, 2].map((k) => o[k] + side[k] * w / 2 * i + up[k] * d / 2 * j);
    hex(m, [at(a, -1, -1), at(b, -1, -1), at(b, 1, -1), at(a, 1, -1), at(a, -1, 1), at(b, -1, 1), at(b, 1, 1), at(a, 1, 1)], color);
  }
  const inst = {};                                                                      // repeated parts, one InstancedMesh each
  const put = (k, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) => (inst[k] ||= []).push([x, y, z, sx, sy, sz, ry]);

  // ---------- roadway, sidewalks, parapets ----------
  const parts = [[X0, XW, C.asphalt, C.walkW], [XW, XB0, C.deckW, C.walkW], [XB1, XE, C.deckE, C.walkE], [XE, X1, C.deckE, C.walkE]];
  const inset = 0.32, PW = -236;                                                        // the parapet starts at PW, 27 m up from Canal
  // the bottom of the concrete edge: 55 cm down on beams, and never below the ground on fill
  const low = onGrid((x) => (x < XW || x > XE ? Math.max(0, Y(x) - 0.55) : Y(x) - 0.55));
  for (const [a, b, road, side] of parts) {
    flat("road", a, b, NC, SC, 0, road);
    for (const [curb, edge, out, inn, south] of [[NC, NE, N, S, false], [SC, SE, S, N, true]]) {
      const runs = a === X0 ? (south ? [[a, PW], [PW, b]] : [[a, PW], [PW, ST.w], [ST.e, b]]) : south && a === XW ? [[a, -70.6], [-70.6, -7.3], [-7.3, b]] : [[a, b]];
      for (const [p, q] of runs) {
        const loft = (south && p === -70.6) || p === X0, e = loft ? edge : off(edge, south ? -inset : inset);
        ribbon("conc", p, q, curb, Y, curb, walk, side, inn); ribbon("conc", p, q, curb, walk, e, walk, side, UP);
        if (loft) { ribbon("conc", p, q, edge, low, edge, walk, side, out); continue; }
        // the parapet: a grooved concrete edge under two pipe rails; the stairs to the yard leave a gap
        const gaps = south && p < -90 && q > -90 ? [[p, -91.6], [-89.2, q]] : [[p, q]];
        for (const [u, v] of gaps) {
          const top = (x) => walk(x) + 0.42 * clamp((X1 - x) / 5 + 0.1);
          ribbon("conc", u, v, edge, low, edge, top, side, out); ribbon("conc", u, v, edge, top, e, top, side, UP); ribbon("conc", u, v, e, walk, e, top, side, inn);
          for (const x of [u, v]) quad("conc", [x, walk(x), edge(x)], [x, walk(x), e(x)], [x, top(x), e(x)], [x, top(x), edge(x)], side, x === u ? W : E);
          const g = off(edge, south ? 0.02 : -0.02); const gu = Math.max(u, PW), gv = Math.min(v, 276); if (gv > gu) for (const h of [0.1, -0.2]) ribbon("plain", gu, gv, g, off(Y, h), g, off(Y, h + 0.05), C.dirty, out);
          const mid = off(edge, south ? -inset / 2 : inset / 2); for (const h of [0.3, 0.6]) bar("plain", u, v, mid, 0.09, off(top, h), off(top, h + 0.09), C.rail);
          const n = Math.max(1, Math.round((v - u) / 2.6)); for (let i = 0; i <= n; i++) { const x = clamp(u + (v - u) * i / n, u + 0.1, v - 0.1); put("post", x, top(x), mid(x), 1, 0.66, 1); }
        }
        if (south && p < -90 && q > -90) ribbon("conc", -91.6, -89.2, edge, off(Y, -0.55), edge, walk, side, S), ribbon("conc", -91.6, -89.2, e, walk, edge, walk, side, UP);
      }
    }
  }
  // underside of the slab where the street is on beams
  for (const [a, b] of [[XW, -12.3], [XB1, XE]]) ribbon("conc", a, b, NE, off(Y, -0.55), SE, off(Y, -0.55), C.under, DN);

  // ---------- fill: walls to Canal, Stewart and Wentworth ----------
  const zero = () => 0;
  for (const [a, b, z, o] of [[X0, XW, SE, S], [X0, ST.w, NE, N], [ST.e, XW, NE, N], [XE, X1, NE, N], [XE, X1, SE, S]]) ribbon("conc", a, b, z, zero, z, low, C.conc, o);
  for (const [x, o] of [[XW, E], [XE, W]]) quad("conc", [x, 0, NE(x)], [x, 0, SE(x)], [x, Y(x) - 0.55, SE(x)], [x, Y(x) - 0.55, NE(x)], C.conc, o);
  // Stewart Ave: LiDAR levels up its middle, blended into 18th St's own slope at the corner
  const stY = curve([[-74, 0.03], [-62, 0.45], [-54, 0.8], [-46, 1.2], [-38, 1.65], [-30, 2.15], [-22, 2.55], [-14, 2.95], [-6, 3.35], [3.2, 3.75]]);
  const zc = NE(-181), sy = (x, z) => { const t = smooth((zc - z) / 14); return Y(x) * (1 - t) + stY(z) * t; };
  const zs = []; for (let z = zc; z > ST.n + 2; z -= 3) zs.push(z); zs.push(ST.n);
  const sLift = (z) => 0.15 * clamp((z - ST.n) / 6), xsR = [ST.rw, -182.5, -178.5, ST.re];
  { // the street's mouth, between the curb line and the corners
    const s = stations(ST.rw, ST.re); for (let i = 0; i < s.length - 1; i++) { const p = s[i], q = s[i + 1]; quad("road", [p, Y(p), NC(p)], [q, Y(q), NC(q)], [q, Y(q), NE(q)], [p, Y(p), NE(p)], C.asphalt, UP); }
    for (const [a, b, x, o] of [[ST.w, ST.rw, ST.rw, E], [ST.re, ST.e, ST.re, W]]) {
      ribbon("conc", a, b, NC, walk, NE, walk, C.walkW, UP); ribbon("conc", a, b, NC, Y, NC, walk, C.walkW, S);
      quad("conc", [x, Y(x), NC(x)], [x, Y(x), NE(x)], [x, walk(x), NE(x)], [x, walk(x), NC(x)], C.walkW, o);
    }
  }
  for (let i = 0; i < zs.length - 1; i++) {
    const a = zs[i], b = zs[i + 1], za = (x) => (i ? a : NE(x)), P = (x, z, d = 0) => [x, sy(x, z) + d, z];
    for (let k = 0; k < 3; k++) quad("road", P(xsR[k], za(xsR[k])), P(xsR[k + 1], za(xsR[k + 1])), P(xsR[k + 1], b), P(xsR[k], b), C.asphalt, UP);
    for (const [r, e, o] of [[ST.rw, ST.w, W], [ST.re, ST.e, E]]) {
      const la = sLift(a), lb = sLift(b); quad("conc", P(r, za(r), la), P(e, za(e), la), P(e, b, lb), P(r, b, lb), C.walkW, UP);
      quad("conc", P(r, za(r)), P(r, za(r), la), P(r, b, lb), P(r, b), C.walkW, [-o[0], 0, 0]);
      quad("conc", P(e, za(e), la), P(e, b, lb), [e, 0, b], [e, 0, za(e)], C.conc, o);
    }
    if (sy(ST.e, b) > 0.9) for (const e of [ST.w + 0.12, ST.e - 0.12]) {
      put("post", e, sy(e, b) + 0.13, b, 0.7, 0.98, 0.7); if (!i) put("post", e, sy(e, a - 0.4) + 0.13, a - 0.4, 0.7, 0.98, 0.7);
      for (const h of [0.55, 1.0]) member("plain", [e, sy(e, i ? a : a - 0.4) + 0.13 + h, i ? a : a - 0.4], [e, sy(e, b) + 0.13 + h, b], 0.07, 0.07, C.rail);
    }
  }
  // ---------- medians, lanes, bike lanes ----------
  for (const [a, b] of [[-209, -192], [-167.5, -66.5], [-58.8, -50.6], [-43.2, 2.6], [90.8, 213.9], [214.5, 244]]) {
    bar("conc", a, b, MED, 1.3, off(Y, -0.02), off(Y, 0.17), C.median, false);
    for (const s of [-0.58, 0.58]) flatAt(a, b, off(MED, s), 0.12, 0.2, C.yellow);
    for (const x of [a, b]) put("nose", x, Y(x) + 0.055, MED(x));
  }
  function flatAt(a, b, f, w, dy, color) { flat("paint", a, b, off(f, -w / 2), off(f, w / 2), dy, color); }
  const double = (a, b, f) => { stripe(a, b, off(f, -0.14), 0.11, C.yellow); stripe(a, b, off(f, 0.14), 0.11, C.yellow); };
  double(X0, -234, MED); double(56.2, 74.5, MED); double(75.4, 90, MED); double(-191.4, -189.4, MED);
  double(-234, -210, off(MED, 0.35)); stripe(-234, -210, curve([[-234, MED(-234)], [-210, MED(-210) - 0.6]]), 0.11, C.yellow);   // the taper to the island
  double(245, 296, MED); stripe(245, 264, curve([[245, MED(245) + 1.1], [264, MED(264) + 0.35]]), 0.11, C.yellow);
  double(3.2, 20.9, MED); double(52.6, 55.3, MED);
  // two lines, posts and chevrons between the bike lanes and the traffic
  const buffer = (a, b, f, dir) => {
    for (const s of [-0.5, 0.5]) stripe(a, b, off(f, s), 0.12, C.white);
    for (let x = a + 2.5; x < b - 2; x += 5) {
      const y = (q) => Y(q) + 0.035, z = f(x);
      for (const s of [-1, 1]) quad("paint", [x + dir * 0.75, y(x + dir * 0.75), z], [x + dir * 0.5, y(x + dir * 0.5), z], [x - dir * 0.25, y(x - dir * 0.25), z + s * 0.42], [x, y(x), z + s * 0.42], C.white, UP);
      put("flex", x + dir * 1.9, Y(x), z); 
    }
  };
  for (const [a, b] of [[-173, -134.8], [-134.2, -108.6], [-107, -67], [-62, -51], [-45, -40], [-36, -18.3], [-17.7, 2.5], [56.4, 73], [77, 100], [105.5, 190], [195, 213.8], [214.6, 294]]) {
    buffer(a, b, NB, 1); buffer(a, b === 294 ? 290 : b, SB, -1);
  }
  stripe(X0, -189, SB, 0.15, C.white); stripe(-186.2, -174, SB, 0.15, C.white);
  // Canal Street end: right-turn lane, bike lane, through lane, left-turn lane
  const Lc = (z) => line([[X0, z], [-190, z]]), dash = (a, b, f, w = 0.12, on = 1, gap = 1.6) => { for (let x = a; x < b - on; x += on + gap) stripe(x, x + on, f, w, C.white); };
  const g0 = line([[-234, 9.8], [-206, 8.4]]), g1 = line([[-234, 11.4], [-206, 10.0]]), hb = line([[-234, 9.8], [-206, 8.4], [-189.5, 7.4]]);
  stripe(-262.1, -234.2, Lc(10), 0.13, C.white); stripe(-262.1, -234.2, Lc(11.4), 0.13, C.white); stripe(-262.1, -233, Lc(14.7), 0.13, C.white); dash(-232, -211, line([[-233, 14.7], [-211, 13.4]]));
  flat("paint", -233.8, -206, off(g0, 0.12), off(g1, -0.12), 0.035, C.green); dash(-233.8, -206, g0, 0.13, 0.9, 1); dash(-233.8, -206, g1, 0.13, 0.9, 1);
  stripe(-205.8, -189.5, line([[-206, 10.0], [-189.5, 8.9]]), 0.13, C.white); stripe(-205.8, -189.5, line([[-206, 8.4], [-189.5, 7.4]]), 0.13, C.white);
  for (let x = -224; x < -192; x += 4.4) { const p = x + 1.3; quad("paint", [x, Y(x) + 0.035, NC(x) + 0.15], [x + 0.25, Y(x + 0.25) + 0.035, NC(x) + 0.15], [p + 0.25, Y(p + 0.25) + 0.035, hb(p) - 0.3], [p, Y(p) + 0.035, hb(p) - 0.3], C.white, UP); }
  const across = (x, z0, z1, w, color) => quad("paint", [x, Y(x) + 0.035, z0], [x + w, Y(x + w) + 0.035, z0], [x + w, Y(x + w) + 0.035, z1], [x, Y(x) + 0.035, z1], color, UP);
  across(-262.8, NC(X0) + 0.2, 17.2, 0.55, C.white);
  for (let z = NC(-188) + 0.4; z < SC(-188) - 0.6; z += 1.05) across(-188.7, z, z + 0.55, 2.2, C.white);              // the crossing at Stewart
  for (let x = -185.8; x < -175.4; x += 1.25) quad("paint", [x, Y(x) + 0.035, 4.9], [x + 0.6, Y(x + 0.6) + 0.035, 4.9], [x + 0.6, sy(x + 0.6, 2.95) + 0.035, 2.95], [x, sy(x, 2.95) + 0.035, 2.95], C.white, UP);
  flat("paint", -185.8, -175, (x) => NB(x) - 2.1, (x) => NB(x) - 0.75, 0.035, C.green);
  // Wentworth end: left-turn lane, green box
  stripe(270, 293, line([[250, 8.2], [297, 8.2]]), 0.12, C.white); dash(246, 269, line([[246, 8.6], [270, 8.2]]));
  across(295.9, 5.9, 8.3, 0.5, C.white); across(292.6, 8.4, 11.0, 0.5, C.white); flat("paint", 293.3, 296, Lc2(8.4), Lc2(13.9), 0.035, C.green); flat("paint", 287, 293.2, off(SB, 0.7), off(SC, -0.3), 0.035, C.green);
  function Lc2(z) { return () => z; }
  // symbols: which (0 bike, 1 arrow, 2 left turn, 3 ONLY), where, the way the driver faces, length and width
  const symbol = (k, x, z, dir, L, wd, flip = false) => {
    const p = (a, b) => { const px = x + dir * a * L / 2; return [px, Y(px) + 0.06, z + dir * b * wd / 2]; }, u0 = k / 4 + 0.002, u1 = (k + 1) / 4 - 0.002, [l, r] = flip ? [u1, u0] : [u0, u1];
    quad("sym", p(-1, -1), p(-1, 1), p(1, 1), p(1, -1), C.white, UP, [[l, 0], [r, 0], [r, 1], [l, 1]]);
  };
  const inN = (x) => (NC(x) + NB(x) - 0.6) / 2, inS = (x) => (SC(x) + SB(x) + 0.6) / 2;
  for (const x of [-167, -88, -10, 122, 204, 285]) { symbol(0, x, inN(x), -1, 1.9, 1.2); symbol(1, x - 3.4, inN(x), -1, 2.2, 0.8); }
  for (const x of [-255, -91, -16.5, 68, 136, 211, 258]) { symbol(0, x, inS(x), 1, 1.9, 1.2); symbol(1, x + 3.4, inS(x), 1, 2.2, 0.8); }
  for (const x of [-228, -218.5, -209.5]) symbol(0, x, (g0(x) + g1(x)) / 2, -1, 1.7, 1.1);
  symbol(2, -243.5, 8.35, -1, 3, 1.7, true); symbol(3, -236.5, 8.35, -1, 2.6, 2.1); symbol(2, -243.5, 16, -1, 3, 1.7); symbol(3, -236.5, 16, -1, 2.6, 2.1);
  symbol(2, 288.5, 7.0, 1, 3, 1.7); symbol(3, 281.8, 7.0, 1, 2.6, 2.1);
  // expansion joints, square or skewed as the aerial shows
  const joint = (x, k) => { const z0 = NC(x) + 0.05, z1 = SC(x) - 0.05, n = 6, P = (z, d) => { const q = x + (8.5 - z) * k + d; return [q, Y(q) + 0.02, z]; };
    for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n; quad("plain", P(a, -0.2), P(a, 0.2), P(b, 0.2), P(b, -0.2), C.joint, UP); } };
  for (const [x, k] of [[-134.5, 0], [-108, 0.06], [-38.3, 0.25], [-18, 0], [75, 0.26], [102.6, 0.32], [192.5, 0.2], [214.2, 0]]) joint(x, k);

  // ---------- the viaducts' steel and bents ----------
  const DEPTH = 1.15, under = (x) => Y(x) - 0.56, seat = (x) => under(x) - DEPTH - 0.12, nBeams = 8;
  for (const [a, b] of [[XW + 0.05, -12.35], [XB1 + 0.3, XE - 0.05]]) {
    for (let i = 0; i < nBeams; i++) {
      const t = 0.045 + 0.91 * i / (nBeams - 1), z = mix(NE, SE, t), col = i % 3 === 1 ? C.brown : C.girder, lo = off(under, -DEPTH), web = off(under, -DEPTH + 0.05);
      ribbon("steel", a, b, off(z, -0.05), web, off(z, -0.05), under, col, N); ribbon("steel", a, b, off(z, 0.05), web, off(z, 0.05), under, col, S); bar("steel", a, b, z, 0.4, lo, web, col);
    }
    for (let x = a + 3; x < b; x += 6.5) member("steel", [x, under(x) - 0.55, mix(NE, SE, 0.05)(x)], [x, under(x) - 0.55, mix(NE, SE, 0.95)(x)], 0.1, 0.45, C.brown);   // cross frames
  }
  // a bent: x where it crosses z = 8.5, its skew (metres east per metre north), columns' places across, or a solid wall
  function bent(x, k, cols, { wall = false, thick = 1.1, color = C.bent, base = false } = {}) {
    const zN = NE(x) + 0.35, zS = SE(x) - 0.35, px = (z) => x + (8.5 - z) * k, n = 5, zAt = (i) => zN + (zS - zN) * i / n, deep = 1.35;
    const slice = (z0, z1, lo0, lo1, w = thick, m = color, hi0 = seat(px(z0)), hi1 = seat(px(z1)), skip = "") => hex("conc", [[px(z0) - w / 2, lo0, z0], [px(z0) + w / 2, lo0, z0], [px(z1) + w / 2, lo1, z1], [px(z1) - w / 2, lo1, z1],
      [px(z0) - w / 2, hi0, z0], [px(z0) + w / 2, hi0, z0], [px(z1) + w / 2, hi1, z1], [px(z1) - w / 2, hi1, z1]], m, skip);
    for (let i = 0; i < n; i++) {
      const a = zAt(i), b = zAt(i + 1), cut = (z) => (z < zN + 0.01 || z > zS - 0.01) && !wall ? 0.62 : deep;       // the ends taper
      slice(a, b, seat(px(a)) - cut(a), seat(px(b)) - cut(b), thick, color, undefined, undefined, (i > 0 ? "1" : "") + (i < n - 1 ? "3" : ""));
    }
    if (wall) slice(zN + 0.3, zS - 0.3, 0, 0, thick - 0.25, color, seat(px(zN)) - deep, seat(px(zS)) - deep, "t");
    else for (const t of cols) { const z = zN + (zS - zN) * t; if (base) slice(z - 0.63, z + 0.63, 0, 0, thick - 0.06, C.paintedBase, 1.9, 1.9); slice(z - 0.6, z + 0.6, 0, 0, thick - 0.12, color, seat(px(z)) - deep + 0.05, seat(px(z)) - deep + 0.05, "t"); }
    for (let i = 0; i < nBeams; i++) { const z = NE(x) + (SE(x) - NE(x)) * (0.045 + 0.91 * i / (nBeams - 1)), q = px(z); box("steel", q - 0.25, q + 0.25, seat(q) - 0.01, seat(q) + 0.125, z - 0.25, z + 0.25, C.brown, "bt"); }
  }
  bent(-108, 0.06, [0.14, 0.5, 0.86], { color: C.pier, thick: 0.9 }); bent(-88, 0.25, [0.14, 0.5, 0.86], { color: C.pier }); bent(-62, 0.25, [0.14, 0.5, 0.86], { color: C.pier });
  bent(-38.3, 0.25, [0.14, 0.5, 0.86], { color: C.pier }); bent(-18, 0, [], { wall: true, color: C.pier });
  bent(75, 0.26, [0.2, 0.68], { base: true }); bent(102.6, 0.32, [], { wall: true }); bent(123, 0.34, [0.14, 0.5, 0.86]); bent(140.4, 0.32, [0.14, 0.5, 0.86]); bent(173.7, 0.32, [0.14, 0.5, 0.86]); bent(192.5, 0.2, [0.14, 0.5, 0.86]);
  // the steel bent on the east bank, under the portal frame; the 2024 photo shows no column near its south end
  { const x = 64.4, t = seat(x) - 0.02, zz = [-0.6, 5.2, 11]; for (const z of zz) member("steel", [x, 0, z], [x, t - 0.5, z], 0.4, 0.4, C.truss); member("steel", [x, t - 0.26, -1.6], [x, t - 0.26, 17.8], 0.45, 0.5, C.truss);
    for (let i = 0; i < 2; i++) { member("steel", [x, 0.3, zz[i]], [x, t - 0.6, zz[i + 1]], 0.12, 0.12, C.truss); member("steel", [x + 0.13, 0.3, zz[i + 1]], [x + 0.13, t - 0.6, zz[i]], 0.12, 0.12, C.truss); } }

  // ---------- the bascule span ----------
  const TOP = 1.2, zn = Lc2(TR_N), zs2 = Lc2(TR_S), rdN = TR_N + 0.38, rdS = TR_S - 0.38, GX0 = 21, GX1 = 52.4, GN = 2.1, GS = 13.7, cz = (x) => MED(x);
  for (const [a, b] of [[XB0, GX0], [GX1, XB1]]) flat("road", a, b, Lc2(rdN), Lc2(rdS), 0, C.deckB);
  flat("road", GX0, GX1, Lc2(rdN), Lc2(GN), 0, C.deckB); flat("road", GX0, GX1, Lc2(GS), Lc2(rdS), 0, C.deckB);
  flat("grate", GX0, GX1, Lc2(GN), off(cz, -0.35), 0, C.one); flat("grate", GX0, GX1, off(cz, 0.35), Lc2(GS), 0, C.one); flat("road", GX0, GX1, off(cz, -0.35), off(cz, 0.35), 0, C.deckB); double(GX0, GX1, MED);
  for (const x of [XB0, XB1]) quad("plain", [x - 0.22, Y(x) + 0.02, 0.2], [x + 0.22, Y(x) + 0.02, 0.2], [x + 0.22, Y(x) + 0.02, 15.0], [x - 0.22, Y(x) + 0.02, 15.0], C.joint, UP);
  ribbon("plain", XB0, XB1, Lc2(rdN), off(Y, -0.3), Lc2(rdS), off(Y, -0.3), C.joint, DN);
  // Lower chord: a plate girder, its line read off the 2022 photo (camera solved from the house, the pier and the railing). It runs almost level from the
  // east pier and drops to the west pier's ledge. Twelve panels of 4.39 m, every second railing post.
  const chord = curve([[4, -3.4], [8.5, -1.3], [9.7, -0.2], [12, 1.2], [14, 1.95], [17, 2.62], [22, 3.32], [27.2, 3.68], [37, 3.98], [46.5, 4.2], [55.6, 4.26]]), panels = 12, xp = (i) => 3.0 + (55.5 - 3.0) * i / panels;
  const inward = (z) => (z < 5 ? 1 : -1);
  // a laced member: two flanges and a zigzag of flat bars between them, as under the span
  const laced = (a, b, w, color, lace = true) => {
    const v = [0, 1, 2].map((k) => b[k] - a[k]), L = Math.hypot(...v), t = v.map((k) => k / L), up = Math.abs(t[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0]; let q = [up[1] * t[2] - up[2] * t[1], up[2] * t[0] - up[0] * t[2], up[0] * t[1] - up[1] * t[0]]; const l = Math.hypot(...q); q = q.map((k) => k / l * w / 2);
    const at = (f, s) => [0, 1, 2].map((k) => a[k] + v[k] * f + q[k] * s); for (const s of [-1, 1]) member("steel", at(0, s), at(1, s), 0.09, 0.2, color);
    if (lace) { const n = Math.max(2, Math.round(L / 0.95)); for (let i = 0; i < n; i++) member("steel", at(i / n, i % 2 ? 1 : -1), at((i + 1) / n, i % 2 ? -1 : 1), 0.05, 0.05, color); }
  };
  for (const [z, s, zl] of [[TR_N, -1, zn], [TR_S, 1, zs2]]) {
    bar("steel", -7.9, XB1 - 0.1, zl, 0.66, off(Y, 0.72), off(Y, TOP), C.trussTop); bar("steel", XB0 + 0.1, XB1 - 0.1, zl, 0.5, off(Y, -0.5), off(Y, 0.715), C.truss);
    for (let x = -7.5; x < XB0; x += 2.4) box("steel", x - 0.2, x + 0.2, Y(x), Y(x) + 0.72, z - 0.25, z + 0.25, C.truss, "bt");
    { // the chord in short lengths, so that its curve is smooth, with a flange along its top and its foot
      const n = 40, X = (i) => 7.9 + (55.55 - 7.9) * (1 - (1 - i / n) ** 1.35), c = (x, d) => chord(x) + d;
      for (let i = 0; i < n; i++) { const a = X(i), b = X(i + 1), skew = (x) => { const m = (chord(x + 0.05) - chord(x - 0.05)) / 0.1, l = Math.hypot(1, m); return [-m / l, 1 / l]; }, A = skew(a), D = skew(b);
        const slab = (w, lo, hi, col, sk) => hex("steel", [[a + A[0] * lo, c(a, A[1] * lo), z - w], [b + D[0] * lo, c(b, D[1] * lo), z - w], [b + D[0] * lo, c(b, D[1] * lo), z + w], [a + A[0] * lo, c(a, A[1] * lo), z + w], [a + A[0] * hi, c(a, A[1] * hi), z - w], [b + D[0] * hi, c(b, D[1] * hi), z - w], [b + D[0] * hi, c(b, D[1] * hi), z + w], [a + A[0] * hi, c(a, A[1] * hi), z + w]], col, sk);
        const ends = (i ? "4" : "") + (i < n - 1 ? "2" : ""); slab(0.27, -0.33, 0.33, C.chord, ends + "bt"); slab(0.36, 0.33, 0.4, C.chord, ends); slab(0.36, -0.4, -0.33, C.chord, ends); }
    }
    for (let i = 1; i <= panels; i++) {
      const x = xp(i), lo = chord(x) + 0.38, o = s < 0 ? NE(x) + 0.2 : SE(x) - 0.2, zi = z + inward(z) * 0.55, top = Y(x) - 0.42; if (lo > top) continue;
      member("steel", [x, lo - 0.1, z], [x, top, z], 0.3, 0.3, C.truss);                       // the post
      // on the chord a splayed foot, and from it the slanted bracket out to the sidewalk's edge
      hex("steel", [[x - 0.62, lo - 0.06, z - 0.2], [x + 0.62, lo - 0.06, z - 0.2], [x + 0.62, lo - 0.06, z + 0.2], [x - 0.62, lo - 0.06, z + 0.2], [x - 0.24, lo + 0.62, z - 0.2], [x + 0.24, lo + 0.62, z - 0.2], [x + 0.24, lo + 0.62, z + 0.2], [x - 0.24, lo + 0.62, z + 0.2]], C.chord, "b");
      const foot = Math.max(lo + 0.35, Y(x) - 2.6); member("steel", [x, foot, z + s * 0.22], [x, Y(x) - 0.3, o], 0.26, 0.34, C.chord); member("steel", [x, Y(x) - 0.16, z], [x, Y(x) - 0.16, o], 0.22, 0.3, C.truss);
      // diagonals only inside the truss, dark and laced: a V over every second panel point
      if (i < panels) for (const d of i % 2 ? [] : [-1, 1]) { const q = xp(i + d); laced([x + d * 0.2, lo + 0.1, zi], [q, Y(q) - 0.6, zi], 0.3, C.under2, i > 2); }
    }
    // sidewalk plates in two shades, the edge beam, the picket railing and the street's name
    const edge = s < 0 ? NE : SE, inner = Lc2(z + s * 0.33);
    for (let i = 0, x = XB0; x < XB1 - 0.1; i++, x += 2.196) flat("conc", x, Math.min(x + 2.196, XB1), inner, off(edge, -s * 0.12), 0.12, (i * 7 % 5) < 2 ? C.plateA : C.plateB);
    ribbon("steel", XB0, XB1, inner, off(Y, 0.04), edge, off(Y, 0.04), C.truss, DN); bar("steel", XB0, XB1, off(edge, -s * 0.06), 0.12, off(Y, -0.42), off(Y, 0.2), C.truss);
    const rl = off(edge, -s * 0.06); bar("steel", XB0, XB1, rl, 0.09, off(Y, 1.2), off(Y, 1.29), C.rail); bar("steel", XB0, XB1, rl, 0.05, off(Y, 0.3), off(Y, 0.35), C.rail);
    for (let x = XB0 + 0.1; x < XB1; x += 0.24) put("picket", x, Y(x) + 0.34, rl(x));
    for (let k = 0; k <= 24; k++) { const x = clamp(XB0 + k * 2.196, XB0 + 0.1, XB1 - 0.1); put("post", x, Y(x) - 0.42, edge(x) + s * 0.065, 1.7, 1.74, 1.5); }   // posts that run down over the edge beam
    const xm = 35.8, zz = edge(xm) + s * 0.14, y0 = Y(xm) + 0.5, L = 2.05; quad("sign", [xm - s * L, y0, zz], [xm + s * L, y0, zz], [xm + s * L, y0 + 0.65, zz], [xm - s * L, y0 + 0.65, zz], C.one, [0, 0, s], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad("steel", [xm - L, y0, zz - s * 0.04], [xm + L, y0, zz - s * 0.04], [xm + L, y0 + 0.65, zz - s * 0.04], [xm - L, y0 + 0.65, zz - s * 0.04], C.truss, [0, 0, -s]);
  }
  // floor beams, stringers and the bracing between the lower chords
  for (let i = 0; i <= panels; i++) {
    const x = xp(i), c = Math.max(chord(x), -0.9), m = (TR_N + TR_S) / 2, h = Y(x) - 1.45; member("steel", [x, Y(x) - 0.95, TR_N + 0.2], [x, Y(x) - 0.95, TR_S - 0.2], 0.32, 0.9, C.brown); if (i < 1) continue;
    laced([x, c, TR_N + 0.3], [x, c, TR_S - 0.3], 0.34, C.under2);
    if (h - c > 0.9) for (const z of [TR_N, TR_S]) laced([x, h, z + (m - z) * 0.5], [x, c + 0.1, z + (m - z) * 0.05], 0.3, C.under2);          // knees from the floor beam down to each chord
    if (i > 1 && i < panels) for (const z of [TR_N, TR_S]) laced([x, c + 0.02, z + (m - z) * 0.04], [xp(i + 1), chord(xp(i + 1)) + 0.02, m], 0.3, C.under2);     // laterals, in a row of Vs
  }
  for (let i = 0; i < 7; i++) bar("steel", XB0 + 0.4, XB1 - 0.4, Lc2(TR_N + 1.6 + i * 2.35), 0.18, off(Y, -0.8), off(Y, -0.31), C.brown);

  // ---------- river piers and the bridge house ----------
  const ySlab = (x) => Y(x) - 0.57;
  const block = (x0, x1, y0, z0, z1, color) => hex("conc", [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, ySlab(x0), z0], [x1, ySlab(x1), z0], [x1, ySlab(x1), z1], [x0, ySlab(x0), z1]], color);
  block(-12.3, -5.6, 0, -3.9, 19.2, C.pier); block(-5.58, 3.3, -3.9, -3.6, 19.6, C.pier);           // the west pier, with the counterweight inside
  for (const [a, b] of [[-3.6, -1.95], [16.85, 19.6]]) box("conc", 3.28, 11.2, -3.9, 4.75, a, b, C.pier);      // its cheek walls, either side of the leaf's heel
  quad("plain", [3.34, -0.95, -1.95], [3.34, -0.95, 16.85], [3.34, 6.1, 16.85], [3.34, 6.1, -1.95], C.under2, E);    // the dark pit between them
  box("conc", -5.5, 12.1, -3.95, -0.95, -3.75, 21.5, C.bent);                                      // its yellowed ledge along the water
  for (const y of [-1.62, -2.2]) { box("conc", 12.1, 12.32, y - 0.17, y + 0.17, -3.6, 21.3, C.dirty); box("conc", -5.4, 12.3, y - 0.17, y + 0.17, 21.5, 21.72, C.dirty); }
  box("conc", -12.3, 2.35, 4.9, 7.0, -5.15, -4.05, C.conc);                                        // the walk to the bridge house
  // East rest pier: a wall along the water, its top level with the park; two round columns; a deep cap with a lower shelf under the leaf's end
  {
    const top = 1.05, cap = 2.85, shelf = 3.74; box("conc", 54.6, 62.2, -3.95, top, -4.6, 20.4, C.pier);
    for (const y of [-0.15, -0.8]) { box("conc", 54.36, 54.6, y - 0.18, y + 0.18, -4.4, 20.2, C.dirty); box("conc", 54.5, 62, y - 0.18, y + 0.18, 20.4, 20.62, C.dirty); }           // fender rails, with blocks between
    for (let z = -4.2; z < 20.2; z += 2.03) box("conc", 54.4, 54.6, -0.63, -0.32, z - 0.25, z + 0.25, C.dirty);
    for (const z of [0.4, 14.8]) { const n = 20, ring = (y, r) => Array.from({ length: n }, (_, k) => [57.4 + r * Math.cos(k / n * 6.28319), y, z + r * Math.sin(k / n * 6.28319)]), a = ring(top - 0.02, 0.86), b = ring(cap + 0.02, 0.86); for (let k = 0; k < n; k++) { const q = (k + 1) % n; quad("conc", a[k], a[q], b[q], b[k], C.pier, [a[k][0] - 57.4, 0, a[k][2] - z]); } }
    box("conc", 55.5, 58.6, cap, seat(57), -3.4, 18.6, C.bent); box("conc", 53.9, 55.52, cap + 0.04, shelf, -3.3, 18.5, C.bent);
    for (const z of [TR_N, TR_S]) box("steel", 54.7, 55.4, shelf - 0.02, chord(55.1) - 0.38, z - 0.32, z + 0.32, C.brown);      // bearings
    // fender drums: cells of sheet steel painted yellow and rusting, on dark piles. flatWater is for a map that draws the river
    // at y = 0: the drums stand on it, without the piles that would show below it
    for (const [x, z, yTop, r] of [[55.7, -7.3, 0.75, 1.45], [12.2, -12.2, -0.9, 1.35], [12.6, 25.6, -0.9, 1.35]]) {
      const y = flatWater ? 1.2 : yTop, foot = flatWater ? 0 : yTop - 2.3, n = 24, P = (k, y, d = 0) => { const a = k / n * 6.28319, q = r + (k % 2 ? -0.05 : 0.02) + d; return [x + q * Math.cos(a), y, z + q * Math.sin(a)]; };
      for (let k = 0; k < n; k++) { const o = P(k + 0.5, 0), out = [o[0] - x, 0, o[2] - z], h = (0.35 + 0.35 * rnd()) * (flatWater ? 0.5 : 1); quad("steel", P(k, foot + h), P(k + 1, foot + h), P(k + 1, y), P(k, y), C.drum, out); quad("steel", P(k, foot), P(k + 1, foot), P(k + 1, foot + h), P(k, foot + h), C.rust, out); quad("conc", [x, y - 0.12, z], [x, y - 0.12, z], P(k, y - 0.12, -0.05), P(k + 1, y - 0.12, -0.05), C.dirty, UP); }
      if (!flatWater) for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, q = r - 0.2; member("steel", [x + q * Math.cos(a), -3.95, z + q * Math.sin(a)], [x + q * Math.cos(a), foot + 0.1, z + q * Math.sin(a)], 0.28, 0.28, C.rail); }
    }
    // the bridge's equipment under the deck, behind the park's fence: a dark cabin, a railed platform hung from the beams, and a steep ladder up to it
    box("plain", 59.9, 63.6, top - 0.9, 3.7, 3.6, 11.4, C.shed, "b"); box("plain", 59.75, 63.75, 3.7, 3.84, 3.45, 11.55, C.rail); box("plain", 63.6, 63.64, 0.7, 2.9, 5.2, 6.2, C.rail);
    const py = 3.0, z0 = -2.5, z1 = 2.2; box("steel", 59.3, 63.6, py - 0.14, py, z0, z1, C.brown); for (const h of [0.4, 0.75, 1.1]) for (const [a, b] of [[[59.3, z0], [63.6, z0]], [[63.6, z0], [63.6, z1]], [[59.3, z0], [59.3, z1]]]) member("steel", [a[0], py + h, a[1]], [b[0], py + h, b[1]], 0.06, 0.09, C.brown);
    for (const [x, z] of [[59.3, z0], [63.6, z0], [63.6, z1], [59.3, z1], [61.4, z0]]) member("steel", [x, py - 0.1, z], [x, under(x) - 0.4, z], 0.1, 0.1, C.brown);
    for (const x of [60.2, 61]) member("steel", [x, top - 0.05, 13.4], [x, 4.3, 14.7], 0.06, 0.2, C.rail); for (let k = 1; k < 11; k++) box("steel", 60.2, 61, top + k * 0.3 - 0.03, top + k * 0.3, 13.4 + k * 0.12 - 0.09, 13.4 + k * 0.12 + 0.09, C.rail);
  }
  { // the house: a plain shaft out of the river, small windows, a flared ring of windows and a railed roof
    const x0 = 2.5, x1 = 8.6, z0 = -11.2, z1 = -3.95, yb = 10.2, yt = 12.9, f = 0.55, H = C.house;
    box("conc", x0, x1, -3.95, yb, z0, z1, H, "b"); box("conc", x0 - 0.5, x1 + 0.5, -3.96, -2.4, z0 - 0.5, z1, C.bent, "b");
    for (const y of [2.4, 6.6]) for (const [a, b, c, d] of [[x0 - 0.06, x1 + 0.06, z0 - 0.06, z0 + 0.1], [x1 - 0.1, x1 + 0.06, z0 + 0.1, z1]]) box("conc", a, b, y, y + 0.14, c, d, C.dirty);
    const ring = (y, e) => [[x0 - e, y, z0 - e], [x1 + e, y, z0 - e], [x1 + e, y, z1 + e * 0.5], [x0 - e, y, z1 + e * 0.5]];
    hex("conc", [...ring(yb, 0), ...ring(yb + 0.75, f)], H, "b"); hex("glass", [...ring(yb + 0.75, f - 0.06), ...ring(yt - 0.7, f + 0.16)], C.glass, "bt"); hex("conc", [...ring(yt - 0.7, f + 0.34), ...ring(yt, f + 0.34)], H); hex("conc", [...ring(yt, 0.3), ...ring(yt + 0.12, 0.3)], C.roof, "b");
    // mullions of the window ring
    const r0 = ring(yb + 0.75, f), r1 = ring(yt - 0.7, f + 0.22); for (let s = 0; s < 4; s++) { const n = s % 2 ? 7 : 6; for (let i = 0; i <= n; i++) { const t = i / n, l = (r) => [0, 1, 2].map((k) => r[s][k] + (r[(s + 1) % 4][k] - r[s][k]) * t); member("conc", l(r0), l(r1), 0.14, 0.14, H); } }
    // small windows in the shaft, north, east and west, and the door from the walk
    const win = (p, q, y, h, o) => { const d = 0.03, a = [p[0] + o[0] * d, y, p[1] + o[2] * d], b = [q[0] + o[0] * d, y, q[1] + o[2] * d]; quad("glass", a, b, [b[0], y + h, b[2]], [a[0], y + h, a[2]], C.glass, o); };
    for (const y of [0.9, 4.4, 8.1]) { for (const x of [4.0, 6.4]) win([x, z0], [x + 0.8, z0], y, 0.75, N); for (const z of [-9.6, -6.4]) win([x1, z], [x1, z + 0.8], y, 0.75, E); win([x0, -9.2], [x0, -8.4], y, 0.75, W); }
    win([x0, -5.0], [x0, -4.1], 7.05, 2.1, W);
    // roof: railing, a unit and a mast
    const rr = ring(yt + 0.12, 0.2); for (let s = 0; s < 4; s++) { const a = rr[s], b = rr[(s + 1) % 4]; for (const h of [0.5, 0.95]) member("plain", [a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.05, 0.05, C.rail); for (const t of [0, 1 / 3, 2 / 3]) put("post", a[0] + (b[0] - a[0]) * t, a[1], a[2] + (b[2] - a[2]) * t, 0.45, 0.94, 0.45); }
    box("plain", 4.2, 5.8, yt + 0.12, yt + 0.95, -9.3, -7.8, C.conc, "b"); member("plain", [7.6, yt + 0.12, -5.2], [7.6, yt + 3.2, -5.2], 0.07, 0.07, C.pole);
  }
  // railing on the walk to the house
  for (const h of [0.55, 1.05]) member("plain", [-12.2, 7.0 + h, -5.08], [2.4, 7.0 + h, -5.08], 0.06, 0.06, C.rail); for (let x = -12.1; x < 2.4; x += 2.05) put("post", x, 7.0, -5.08);

  // ---------- the portal frame, masts and street lights ----------
  { const x = 65.5, y = Y(x), z0 = NC(x) - 0.55, z1 = SC(x) + 0.55, t = 13.9; for (const z of [z0, z1]) member("steel", [x, y + 0.1, z], [x, t - 0.05, z], 0.55, 0.7, C.brown);
    box("steel", x - 0.36, x + 0.36, t - 1.95, t, z0 - 0.4, z1 + 0.4, C.trussTop); for (const y of [t - 1.99, t - 0.04]) box("steel", x - 0.46, x + 0.46, y, y + 0.09, z0 - 0.45, z1 + 0.45, C.brown);   // a plain plate girder with flanges
    for (const o of [-0.36, 0.36]) { for (const h of [0.5, 1.0]) member("plain", [x + o, t + h, z0 - 0.35], [x + o, t + h, z1 + 0.35], 0.055, 0.055, C.rail); for (let k = 0; k <= 7; k++) put("post", x + o, t, z0 - 0.35 + (z1 - z0 + 0.7) * k / 7, 0.95, 1.03, 0.95); }   // the railed walk on top
    for (const o of [-0.25, 0.25]) member("steel", [x, t - 1.95, (z0 + z1) / 2 + o], [x, t - 2.4, (z0 + z1) / 2 + o], 0.08, 0.08, C.rail);
    // on the nearer mast on each side: twin street lights, the raised crossing gate, a signal and its cabinet
    for (const s of [-1, 1]) { const q = x + 5, z = (s < 0 ? z0 : z1) + s * 0.35, b = walk(q), g = z - s * 0.3; for (const d of [-1, 1]) { member("plain", [q, b + 8.5, z], [q, b + 8.95, z + d * 1.7], 0.08, 0.08, C.pole); box("plain", q - 0.15, q + 0.15, b + 8.88, b + 9.0, z + d * 1.7 - 0.32, z + d * 1.7 + 0.32, C.rail); }
      for (let k = 0; k < 8; k++) box("plain", q - 0.3, q - 0.22, b + 1.3 + k * 0.8, b + 2.1 + k * 0.8, g - 0.07, g + 0.07, k % 2 ? C.white : C.red); box("plain", q - 0.42, q - 0.06, b, b + 1.45, z - 0.25, z + 0.25, C.cabinet); box("plain", q + 0.1, q + 0.42, b + 3.0, b + 4.0, z - 0.17, z + 0.17, C.signal); }
    for (const z of [z0, z1]) for (const q of [x + 5, x + 6.2]) { member("plain", [q, walk(q), z + (z < 5 ? -0.35 : 0.35)], [q, walk(q) + 8.6, z + (z < 5 ? -0.35 : 0.35)], 0.13, 0.13, C.pole); box("plain", q - 0.2, q + 0.2, walk(q) + 7.4, walk(q) + 8.3, z + (z < 5 ? -0.6 : 0.1), z + (z < 5 ? -0.1 : 0.6), C.pole); } }
  const lamp = (x, side, twin) => {
    const z = side < 0 ? (twin ? TR_N - 0.55 : NC(x) - 0.35) : (twin ? TR_S + 0.55 : SC(x) + 0.35), y = walk(x), h = twin ? 7.6 : 8.7, c = twin ? C.rail : C.pole;
    put(twin ? "poleB" : "poleV", x, y, z, 1, h, 1);
    for (const s of twin ? [-1, 1] : [-side]) { const r = twin ? 1.5 : 2.3; member("plain", [x, y + h - 0.1, z], [x, y + h + 0.4, z + s * r], 0.09, 0.09, c); box("plain", x - 0.16, x + 0.16, y + h + 0.32, y + h + 0.46, z + s * r - 0.35, z + s * r + 0.35, C.pole); box("plain", x - 0.12, x + 0.12, y + h + 0.28, y + h + 0.315, z + s * r - 0.28, z + s * r + 0.28, C.white); }
  };
  for (const x of [-240, -215, -165, -139.5, -113.8, -87, -62.5, -37, -20.5, 93.8, 118.5, 143.5, 168.5, 194, 218.8, 243.8, 269.5]) { lamp(x, -1); lamp(x === -87 ? -86 : x, 1); }
  for (const x of [9.5, 24.8, 39.8]) { lamp(x, -1, true); lamp(x, 1, true); }

  // ---------- the stairs to the rail yard ----------
  {
    const z0 = SE(-90) + 0.05, L = 5.6, y0 = walk(-90), yl = [y0, y0 * 2 / 3, y0 / 3, 0.02], xa = -91, xb = -89.75, run = [[xa, 1], [xb, -1], [xa, 1]], n = 11;
    run.forEach(([x, d], i) => {
      const a = d > 0 ? z0 + 1.2 : z0 + 1.2 + L, b = d > 0 ? z0 + 1.2 + L : z0 + 1.2;
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, y = yl[i] + (yl[i + 1] - yl[i]) * (k + 1) / n, z = a + (b - a) * t; box("steel", x - 0.5, x + 0.5, y - 0.05, y, z - 0.25, z + 0.25, C.rail); }
      for (const s of [-0.55, 0.55]) { member("steel", [x + s, yl[i] - 0.15, a], [x + s, yl[i + 1] - 0.05, b], 0.07, 0.3, C.brown); member("plain", [x + s, yl[i] + 1, a], [x + s, yl[i + 1] + 1, b], 0.05, 0.05, C.rail); }
    });
    const land = (y, z, x0 = -91.6, x1 = -89.15) => box("steel", x0, x1, y - 0.1, y, z, z + 1.2, C.rail); land(yl[0], z0); land(yl[1], z0 + 1.2 + L); land(yl[2], z0);
    for (const x of [-91.6, -89.15]) { member("steel", [x, 0, z0 + 0.3], [x, yl[0] - 0.1, z0 + 0.3], 0.14, 0.14, C.brown); member("steel", [x, 0, z0 + L + 2.2], [x, yl[1] + 1, z0 + L + 2.2], 0.14, 0.14, C.brown); }
  }

  // ---------- one mesh per material, and the repeated parts ----------
  for (const k in B) {
    const t = B[k]; if (!t.p.length) continue; const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(t.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(t.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(t.u, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(t.c, 3));
    const m = new THREE.Mesh(g, M[k]); m.name = k; m.castShadow = k !== "paint" && k !== "sym"; m.receiveShadow = true; root.add(m);
  }
  const cyl = (r0, r1, n) => new THREE.CylinderGeometry(r0, r1, 1, n, 1, true).translate(0, 0.5, 0), part = std({ vertexColors: false, roughness: 0.8 });
  const SHAPE = {
    post: [new THREE.BoxGeometry(0.08, 1, 0.08).translate(0, 0.5, 0), C.rail], picket: [new THREE.BoxGeometry(0.035, 0.87, 0.035).translate(0, 0.435, 0), C.rail], flex: [cyl(0.05, 0.05, 5).scale(1, 0.95, 1), C.white],
    nose: [new THREE.CylinderGeometry(0.65, 0.65, 0.19, 12), C.median], poleV: [cyl(0.07, 0.13, 8), C.pole], poleB: [cyl(0.08, 0.14, 8), C.rail],
  };
  const q0 = new THREE.Quaternion(), mtx = new THREE.Matrix4(), v0 = new THREE.Vector3(), v1 = new THREE.Vector3();
  for (const k in inst) {
    const [geo, color] = SHAPE[k], im = new THREE.InstancedMesh(geo, part, inst[k].length); im.name = k; tmp.setRGB(...color);
    inst[k].forEach(([x, y, z, sx, sy, sz], i) => { im.setMatrixAt(i, mtx.compose(v0.set(x, y, z), q0, v1.set(sx, sy, sz))); im.setColorAt(i, tmp); });
    im.castShadow = true; im.computeBoundingSphere(); root.add(im);
  }
  let triangles = 0; root.traverse((o) => { if (o.isMesh) triangles += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); });
  root.userData.counts = { triangles, materials: Object.keys(M).length + 1 };
  const [dx, dz] = shift(origin); root.position.set(dx, 0, dz);
  return root;
}
