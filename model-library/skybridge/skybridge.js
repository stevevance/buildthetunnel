/*
 * Skybridge, 737 W. Washington Blvd (1 N. Halsted St), West Loop, Chicago: the 39-story condo tower split by a 9 m wide slot that glass
 * bridges cross, with its roof trellis on one tall column, and the garage and grocery podium it stands on. For Chicago Cityscape's
 * Real-Time Development Map. This building and its own site only. Existing, 2003; architect Perkins+Will (Ralph Johnson).
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, 180.8 m NAVD88. The building is drawn in its own frame, u east and v south,
 * turned 1.25 degrees like its lot.
 *
 *   MEASURED
 *   - Plan: Cook County's 2025 orthophoto (roofs, slot, trellis, podium, deck) and the 2025 parcels; the walls between them from the
 *     architect's published floor plan, scaled to the aerial (they agree within about 0.5 m).
 *   - Heights, 2018 and 2022 LiDAR: main roof 128.3 m, west roof 113.4, corner terraces 106.6, slot's floor 44.6, garage deck 15.4,
 *     its lower bay 12.7 to 14, Halsted St canopy 18.3.
 *   - Floors: 32 rows of windows counted in photos; 3.1 m a floor fits both the 44.6 m terrace and the 128.3 m roof.
 *   FROM PHOTOS: every window column, balcony, slab, louver and color (south, west, north-west, north-east and south-east views).
 *   ASSUMED: shades behind the glass, vents' exact shapes, the inside of the lobby, the garage's Madison St front (seen only from far off),
 *     tree species, light grime. No store sign is drawn.
 *
 * Sources and what each gave: skybridge.md. Size: userData.triangles and userData.materials.
 *   scene.add(buildSkybridge({ THREE, origin: city.origin }));
 */

export const SKYBRIDGE_CENTRE = [-87.64688, 41.88247];                      // u = v = 0: in the tower's south block
export const SKYBRIDGE_BBOX = [-87.64733, 41.88187, -87.64653, 41.88307];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070, TURN = 1.25 * Math.PI / 180, CT = Math.cos(TURN), ST = Math.sin(TURN);
const toXZ = ([u, v]) => [u * CT + v * ST, v * CT - u * ST];

// Podium and tower outlines [u, v]; the east side stops at the lot line
const EAST = 28, PODIUM = [[-29.4, -44.9], [0.6, -44.9], [0.6, -31.6], [EAST, -31.6], [EAST, 47.4], [23.6, 47.4], [23.6, 62], [-29.4, 62]];
const TOWER = [[0.6, -58.4], [6.9, -58.4], [6.9, -64], [20.7, -64], [20.7, -47.3], [22, -47.3], [22, 3.5], [-0.75, 3.5], [-0.75, -31.7], [0.6, -31.7]];
export function skybridgeSite(origin = SKYBRIDGE_CENTRE) {                   // closed rings of local metres [x, z, ...] from `origin`
  const cx = (SKYBRIDGE_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - SKYBRIDGE_CENTRE[1]) * KY;
  return [PODIUM, TOWER].map((r) => [...r, r[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; }));
}
export const skybridgeBuildingFootprints = skybridgeSite;

// ---- heights
const DECK = 15.4, F0 = 19.8, H = 3.1, F = (i) => F0 + H * i;               // F(i): the i-th residential floor above the garage; F(8) is the slot's floor
const SLOT = F(8), LOW = F(28), WEST = 113.4, TOP = 128.3, BLANK = F(32);   // LOW: corner terraces; BLANK: top of the highest row of windows

const rng = (seed) => () => {                                               // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- geometry
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const TILE = 6.2;                                                           // metres one concrete tile covers: two floors
function quad(T, a, b, c, d, n, uvs) {                                       // a-b-c-d facing n; uvs default to concrete tiles on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l;
  const uv = Math.abs(n[1]) > 0.7 ? (v) => [v[0] / TILE, v[2] / TILE] : (v) => [(v[0] * tx + v[2] * tz) / TILE, (v[1] - F0) / TILE];
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "") {                         // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function drum(T, x, z, r, y0, y1, n = 14, cap = true, r1 = r) {              // a round column, vent or trunk
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, m = (a + b) / 2, P = (t, k, y) => [x + Math.cos(t) * k, y, z + Math.sin(t) * k];
    quad(T, P(a, r, y0), P(b, r, y0), P(b, r1, y1), P(a, r1, y1), [Math.cos(m), 0, Math.sin(m)]);
    if (cap) { const c = [x, y1, z], p = P(a, r1, y1), q = P(b, r1, y1); T.p.push(...c, ...q, ...p); T.u.push(0, 0, 0.1, 0, 0, 0.1); }
  }
}
// A wall's own frame from plan point a to b, left to right as seen from outside: at(s, y, out) is s along it, y up, `out` in front
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], 0, d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o], t = [d[0], 0, d[1]], m = t.map((v) => -v), up = [0, 1, 0], dn = [0, -1, 0];
  const flat = (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs);
  return { L, n, at, flat,
    solid(T, s0, s1, y0, y1, o0, o1, skip = "") {                            // a block from o0 to o1 in front; skip of "l r t b f" (left, right, top, bottom, front) and "k" back
      const on = (f) => !skip.includes(f);
      if (on("f")) flat(T, s0, s1, y0, y1, o1);
      if (on("k")) quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y1, o0), at(s0, y1, o0), n.map((v) => -v));
      if (on("l")) quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m);
      if (on("r")) quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      if (on("t")) quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), up);
      if (on("b")) quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), dn);
    },
    lining(T, s0, s1, y0, y1, d, skip = "") {                                // the four sides of an opening d deep
      if (!skip.includes("l")) quad(T, at(s0, y0, 0), at(s0, y0, -d), at(s0, y1, -d), at(s0, y1, 0), t);
      if (!skip.includes("r")) quad(T, at(s1, y0, 0), at(s1, y0, -d), at(s1, y1, -d), at(s1, y1, 0), m);
      if (!skip.includes("t")) quad(T, at(s0, y1, 0), at(s1, y1, 0), at(s1, y1, -d), at(s0, y1, -d), dn);
      if (!skip.includes("b")) quad(T, at(s0, y0, 0), at(s1, y0, 0), at(s1, y0, -d), at(s0, y0, -d), up);
    } };
}

export function buildSkybridge({ THREE, origin = SKYBRIDGE_CENTRE } = {}) {
  const group = new THREE.Group(); group.name = "skybridge";
  group.position.set((SKYBRIDGE_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - SKYBRIDGE_CENTRE[1]) * KY);
  const body = new THREE.Group(); body.rotation.y = TURN; group.add(body);
  const B = {}, G = (m) => (B[m] ||= { p: [], u: [] }); let tris = 0;
  const rand = rng(737);

  // ---------------------------------------------------------------- painted textures
  const canvas = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const concrete = canvas(512, 512, (g, w, h) => {                           // cast wall: a joint at each floor, two uprights, faint streaks
    g.fillStyle = "#f6f5f3"; g.fillRect(0, 0, w, h); const r = rng(3);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,115,105" : "255,255,255"},${0.008 + r() * 0.012})`; const a = 30 + r() * 120; g.fillRect(r() * w - 30, r() * h - 30, a, a * (0.5 + r())); }
    for (let i = 0; i < 44; i++) { const x = r() * w, y = (r() < 0.5 ? 0 : 256) + 3, l = 25 + r() * 120, k = g.createLinearGradient(0, y, 0, y + l); k.addColorStop(0, "rgba(95,90,80,0.10)"); k.addColorStop(1, "rgba(95,90,80,0)"); g.fillStyle = k; g.fillRect(x, y, 2 + r() * 9, l); }
    g.fillStyle = "rgba(90,86,80,0.34)"; for (const y of [0, 256]) g.fillRect(0, y, w, 3); g.fillStyle = "rgba(90,86,80,0.2)"; g.fillRect(0, 0, 2, h); g.fillRect(256, 0, 2, h);
  });
  // Eight lights side by side: bars, a low vent in most, shades and curtains at random behind
  const lights = (transom, seed) => canvas(1024, 256, (g, w, h) => {
    const r = rng(seed), tone = ["#86a5b0", "#6b8896", "#98b6bd", "#5d7988", "#a9c4c8", "#7795a2", "#8fadb6", "#668391"];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, tone[i]); k.addColorStop(1, "#586f7b"); g.fillStyle = k; g.fillRect(x, 0, 128, h);
      const a = r(); if (a < 0.5) { g.fillStyle = a < 0.25 ? "rgba(222,228,222,0.72)" : "rgba(188,206,204,0.6)"; g.fillRect(x, 0, 128, h * (0.35 + r() * 0.65)); }
      else if (a < 0.7) { g.fillStyle = "rgba(214,204,186,0.6)"; g.fillRect(x, 0, 34, h); }
      g.fillStyle = "rgba(255,255,255,0.10)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 74, 0); g.lineTo(x + 24, h); g.lineTo(x - 6 + 6, h); g.fill();
      g.fillStyle = "#c3c8c8"; g.fillRect(x, 0, 6, h); g.fillRect(x + 122, 0, 6, h); if (transom && i % 4 !== 3) g.fillRect(x, h * 0.69, 128, 9);
    }
    g.fillStyle = "#c3c8c8"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 9, w, 9);
  });
  const panes = canvas(1024, 512, (g, w, h) => {                             // the Halsted St front: three rows of colored glass, 16 to a tile
    const r = rng(21), c = ["#a6d3d8", "#c0e2e3", "#86a6c6", "#6b8bb4", "#9db3c8", "#b7c9d4"];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 16; i++) { g.fillStyle = c[Math.floor(r() * c.length)]; g.fillRect(i * 64, j * h / 3, 64, h / 3); g.fillStyle = "#d3d8da"; g.fillRect(i * 64, j * h / 3, 4, h / 3); }
    g.fillStyle = "#d3d8da"; for (let j = 0; j < 3; j++) g.fillRect(0, j * h / 3, w, 5);
  });
  const slats = canvas(64, 256, (g, w, h) => { g.fillStyle = "#6d7175"; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = "#3c4044"; g.fillRect(0, i * 32 + 16, w, 16); } });
  const deckT = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#f0f1f2"; g.fillRect(0, 0, w, h); const r = rng(8);
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(70,74,80,${0.02 + r() * 0.05})`; g.beginPath(); g.ellipse(r() * w, r() * h, 10 + r() * 60, 8 + r() * 30, r() * 3, 0, 7); g.fill(); }
  });
  const leafT = canvas(128, 128, (g, w, h) => { g.fillStyle = "#e8ecd8"; g.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? "rgba(60,80,30,0.35)" : "rgba(255,255,220,0.4)"; g.fillRect(r() * w, r() * h, 5, 4); } });

  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o }); m.name = name; return m; };
  const C = { map: concrete }, thin = { transparent: true, depthWrite: false, side: THREE.DoubleSide };
  const M = {
    white: mat("white", "#f2efe7", C), cream: mat("cream", "#dad2c4", C), gray: mat("gray", "#9a9fa4", C), dark: mat("dark", "#979ca2", C), teal: mat("teal", "#668090", C),
    red: mat("red", "#c9553d", C), yellow: mat("yellow", "#ecc05a", C), roof: mat("roof", "#cfcabc", { map: deckT }), metal: mat("metal", "#b9bfc3", { roughness: 0.6, metalness: 0.15 }),
    bright: mat("bright", "#eeeeea"), curtain: mat("curtain", "#ffffff", { map: lights(true, 11), roughness: 0.5, metalness: 0.1 }), window: mat("window", "#ffffff", { map: lights(false, 12), roughness: 0.5, metalness: 0.1 }),
    lobby: mat("lobby", "#5b7480", { map: lights(false, 13), roughness: 0.5, metalness: 0.1 }), louver: mat("louver", "#b4b8bc", { map: slats }), slot: mat("slot", "#5d646c", { map: slats }),
    panes: mat("panes", "#ffffff", { map: panes, roughness: 0.5, metalness: 0.1 }), rail: mat("rail", "#dfe5e6", { opacity: 0.42, roughness: 0.6, ...thin }), bridge: mat("bridge", "#7fa9b8", { opacity: 0.4, roughness: 0.5, ...thin }),
    deck: mat("deck", "#a3abb4", { map: deckT }), paint: mat("paint", "#dcd9b4"), walk: mat("walk", "#bcbab4", { map: deckT }), drive: mat("drive", "#85878a", { map: deckT }), bark: mat("bark", "#6b5b4b"), leaf: mat("leaf", "#6f8c46", { map: leafT }), soil: mat("soil", "#5b4a3b"),
  };

  // ---------------------------------------------------------------- facade parts
  // A column of windows between s0 and s1 on wall f, one for each floor in [i0, i1), in a wall of material m from y0 to y1
  const pane = (kind, f, s0, s1, a, b, o) => { const n = Math.max(1, Math.round((s1 - s0) / 1.25)), k = Math.floor(rand() * 8); f.flat(G(kind), s0, s1, a, b, o, [[k / 8, 0], [(k + n) / 8, 0], [(k + n) / 8, 1], [k / 8, 1]]); };
  const column = (f, s0, s1, y0, y1, m, i0, i1, { sill = 0.95, head = 2.65, d = 0.22, kind = "window", o = 0 } = {}) => {
    let y = y0;
    for (let i = i0; i < i1; i++) {
      const a = F(i) + sill, b = F(i) + head; if (a > y + 0.001) f.flat(G(m), s0, s1, y, a, o);
      pane(kind, f, s0, s1, a, b, o - d);
      const g = { ...f }; if (o === 0) g.lining(G(m), s0, s1, a, b, d); y = b;
    }
    if (y1 > y + 0.001) f.flat(G(m), s0, s1, y, y1, o);
  };
  const curtain = (f, s0, s1, i0, i1, o = 0, ends = "") => {                  // floor-high glass between projecting slab edges
    for (let i = i0; i < i1; i++) { pane("curtain", f, s0, s1, F(i) + 0.3, F(i + 1), o - 0.12); f.solid(G("bright"), s0, s1, F(i), F(i) + 0.3, o - 0.12, o + 0.06, "k" + ends); }
  };
  // Balconies: slabs from `o0` to `o1` in front of the wall, with a see-through rail on the front and on the open ends ("l", "r")
  const balcony = (f, s0, s1, i0, i1, o0, o1, ends = "", m = "bright") => {
    for (let i = i0; i < i1; i++) {
      const y = F(i); f.solid(G(m), s0, s1, y - 0.02, y + 0.24, o0 + 0.01, o1, "k" + ["l", "r"].filter((e) => !ends.includes(e)).join(""));
      f.flat(G("rail"), s0, s1, y + 0.24, y + 1.2, o1 - 0.06); f.solid(G("metal"), s0, s1, y + 1.2, y + 1.27, o1 - 0.1, o1 - 0.02, "k");
      for (const e of ends) { const s = e === "l" ? s0 + 0.05 : s1 - 0.05; quad(G("rail"), f.at(s, y + 0.24, o0), f.at(s, y + 0.24, o1 - 0.06), f.at(s, y + 1.2, o1 - 0.06), f.at(s, y + 1.2, o0), e === "l" ? f.at(-1, 0).map((v, k) => v - f.at(0, 0)[k]) : f.at(1, 0).map((v, k) => v - f.at(0, 0)[k]));
        f.solid(G("metal"), s - 0.04, s + 0.04, y + 1.2, y + 1.27, o0, o1 - 0.1, "kf"); }
      for (let s = s0 + 0.05; s <= s1; s += Math.max(1.2, (s1 - s0 - 0.1) / Math.max(1, Math.round((s1 - s0) / 1.6)))) f.solid(G("metal"), s - 0.025, s + 0.025, y + 0.24, y + 1.2, o1 - 0.085, o1 - 0.04, "ktb");
    }
  };
  // A recess d deep in wall f with glass at its back and a balcony on each floor, ending flush (or `out` in front)
  const loggia = (f, s0, s1, i0, i1, d, { m = "cream", out = 0, ends = "", sides = "lr" } = {}) => {
    curtain(f, s0, s1, i0, i1, -d); balcony(f, s0, s1, i0, i1, -d + 0.06, out, ends);
    if (sides.includes("l")) quad(G(m), f.at(s0, F(i0), 0), f.at(s0, F(i0), -d), f.at(s0, F(i1), -d), f.at(s0, F(i1), 0), f.at(1, 0).map((v, k) => v - f.at(0, 0)[k]));
    if (sides.includes("r")) quad(G(m), f.at(s1, F(i0), 0), f.at(s1, F(i0), -d), f.at(s1, F(i1), -d), f.at(s1, F(i1), 0), f.at(-1, 0).map((v, k) => v - f.at(0, 0)[k]));
  };
  const poly = (T, pts, y) => { for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(...p)), [])) { const t = [a, b, c].map((i) => [pts[i][0], y, pts[i][1]]); if (cross(sub(t[1], t[0]), sub(t[2], t[0]))[1] < 0) t.reverse(); for (const v of t) { T.p.push(...v); T.u.push(v[0] / TILE, v[2] / TILE); } } };
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  const parapet = (T, a, b, c, d, y, h, t = 0.3) => { box(T, a, b, y, y + h, c, c + t, "y"); box(T, a, b, y, y + h, d - t, d, "y"); box(T, a, a + t, y, y + h, c + t, d - t, "yzZ"); box(T, b - t, b, y, y + h, c + t, d - t, "yzZ"); };

  // ================================================================ SOUTH BLOCK: u -0.75 to 22, v -16.8 to 3.5
  const W = -0.75, E = 22, S = 3.5, N1 = -16.8;
  {
    const f = frame([W, S], [E, S]);                                          // south: white wall, a gray strip of windows, glass at both corners
    curtain(f, 0, 4.1, 0, 32, 0); balcony(f, 0, 4.2, 0, 32, 0.07, 1.35, "lr");
    f.flat(G("white"), 0, 4.1, DECK, F0); f.flat(G("white"), 0, 4.1, BLANK, TOP);
    f.flat(G("white"), 4.1, 7.8, DECK, TOP); f.flat(G("white"), 10.2, 17.6, DECK, TOP);
    f.flat(G("gray"), 7.8, 8.2, F0 - 0.6, TOP, -0.12); f.flat(G("gray"), 9.6, 10.2, F0 - 0.6, TOP, -0.12); f.flat(G("white"), 7.8, 10.2, DECK, F0 - 0.6);
    column(f, 8.2, 9.6, F0 - 0.6, F(32) + 0.7, "gray", 0, 32, { o: -0.12, d: 0.12, sill: 0.6, head: 2.75 }); f.flat(G("louver"), 8.2, 9.6, F(32) + 0.7, TOP - 0.7, -0.2, [[0, 0], [1, 0], [1, 7], [0, 7]]); f.flat(G("gray"), 8.2, 9.6, TOP - 0.7, TOP, -0.12);
    quad(G("white"), f.at(7.8, F0 - 0.6, 0), f.at(7.8, F0 - 0.6, -0.12), f.at(7.8, TOP, -0.12), f.at(7.8, TOP, 0), [1, 0, 0]);
    f.solid(G("gray"), 9.95, 10.2, F0 - 0.6, TOP, -0.12, 0.3, "k");
    f.flat(G("white"), 17.6, 22.75, DECK, F0); f.flat(G("white"), 17.6, 22.75, BLANK, TOP); curtain(f, 17.6, 21.45, 0, 32, 0);
    drum(G("bright"), 20.1, 2.4, 0.42, F0, BLANK, 10, false);
    const w = frame([W, N1], [W, S]);                                         // west
    column(w, 0, 2.7, DECK, F(32), "white", 0, 32, { sill: 1.15, head: 2.5 }); w.flat(G("white"), 2.7, 10.5, DECK, F(32)); w.flat(G("teal"), 0, 11.8, F(32), TOP - 0.5); w.flat(G("white"), 0, 11.8, TOP - 0.5, TOP);
    column(w, 10.5, 11.8, DECK, F(32), "gray", 0, 32, { sill: 0.35, head: 2.8, d: 0.14 }); w.flat(G("white"), 11.8, 14.9, DECK, TOP);
    curtain(w, 14.9, 20.3, 0, 32, 0); w.flat(G("white"), 14.9, 20.3, DECK, F0); w.flat(G("white"), 14.9, 20.3, BLANK, TOP);
    const e = frame([E, S], [E, N1]);                                         // east
    loggia(e, 0, 5, 0, 32, 1.3, { m: "white", ends: "l", sides: "r" }); e.flat(G("white"), 0, 5, DECK, F0); e.flat(G("white"), 0, 5, BLANK, TOP);
    quad(G("white"), [E, BLANK, S], [E - 1.3, BLANK, S], [E - 1.3, BLANK, S - 5], [E, BLANK, S - 5], [0, -1, 0]);
    column(e, 5, 7.7, DECK, F(32), "white", 0, 32, { sill: 0.95, head: 2.55 }); e.flat(G("white"), 5, 7.7, BLANK, TOP); e.flat(G("white"), 7.7, 12.2, DECK, TOP);
    curtain(e, 12.2, 14.1, 0, 32, 0); e.flat(G("white"), 12.2, 14.1, DECK, F0); e.flat(G("louver"), 12.4, 14.1, F(32) + 0.3, TOP - 0.8, -0.1, [[0, 0], [1, 0], [1, 7], [0, 7]]); e.flat(G("white"), 12.2, 12.4, F(32), TOP); e.flat(G("white"), 12.4, 14.1, TOP - 0.8, TOP); e.flat(G("white"), 12.4, 14.1, F(32), F(32) + 0.3);
    loggia(e, 14.1, 20.3, 8, 31, 1.3, { m: "white", out: 0.02, sides: "l" }); balcony(e, 20.3, 21.3, 8, 31, -1.2, 0.02, "r"); e.flat(G("white"), 14.1, 17.6, DECK, F0);   // the slabs reach into the slot
    // the open frame over that corner: the block's top four floors stand back, the roof runs on over two posts
    const y0 = F(31), y1 = TOP - 1, u0 = 16.4, v0 = S - 14.1;
    poly(G("roof"), rect(u0, E - 1.3, N1, v0), y0 + 0.02); poly(G("roof"), rect(E - 1.3, E, N1, v0), y0 + 0.021); balcony(e, 14.1, 20.3, 31, 32, -1.3, 0.02, "");
    quad(G("dark"), [u0, y0, N1], [u0, y0, v0], [u0, y1, v0], [u0, y1, N1], [1, 0, 0]); quad(G("white"), [u0, y0, v0], [E, y0, v0], [E, y1, v0], [u0, y1, v0], [0, 0, -1]);
    quad(G("bright"), [u0, y1, N1], [E, y1, N1], [E, y1, v0], [u0, y1, v0], [0, -1, 0]); e.flat(G("white"), 14.1, 20.3, y1, TOP);
    for (const v of [v0 - 2.1, N1 + 0.5]) drum(G("bright"), E - 0.6, v, 0.4, y0, y1, 12, false);
    const n = frame([E, N1], [W, N1]);                                        // north, inside the slot: gray-green, brighter at the top
    n.flat(G("teal"), 0, 1.3, y1, TOP); n.flat(G("teal"), 1.3, 5.6, y1, TOP); n.flat(G("dark"), 1.3, 5.6, SLOT, y0); n.flat(G("dark"), 5.6, 22.75, SLOT, F(29.2)); n.flat(G("teal"), 5.6, 22.75, F(29.2), TOP);
    quad(G("dark"), [E - 1.3, SLOT, N1], [E - 1.3, SLOT, N1 + 0.4], [E - 1.3, y0, N1 + 0.4], [E - 1.3, y0, N1], [1, 0, 0]);
    // roof with its sunken cooling tower
    const well = [0.3, 6.2, -15.9, -5.6], R = G("roof"), wy = TOP - 3.2;
    for (const r of [rect(W + 0.3, E - 0.3, N1 + 0.3, well[2]), rect(W + 0.3, well[0], well[2], well[3]), rect(well[1], E - 0.3, well[2], well[3]), rect(W + 0.3, E - 0.3, well[3], S - 0.3)]) poly(R, r, TOP);
    poly(G("deck"), rect(...well), wy); for (const [a, b, m] of [[[well[0], well[2]], [well[1], well[2]], [0, 0, 1]], [[well[1], well[3]], [well[0], well[3]], [0, 0, -1]], [[well[0], well[3]], [well[0], well[2]], [1, 0, 0]], [[well[1], well[2]], [well[1], well[3]], [-1, 0, 0]]]) quad(G("gray"), [a[0], wy, a[1]], [b[0], wy, b[1]], [b[0], TOP, b[1]], [a[0], TOP, a[1]], m);
    parapet(G("bright"), W, E, N1, S, TOP, 0.35);
    box(G("metal"), 1.5, 5, wy, TOP - 0.5, -13.4, -8.2, "y"); drum(G("louver"), 3.25, -10.8, 1.55, TOP - 0.5, TOP + 0.25, 20, false); drum(G("slot"), 3.25, -10.8, 1.45, TOP - 0.5, TOP + 0.05, 20);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = (r, t) => [3.25 + c * r - s * t, TOP + 0.14, -10.8 + s * r + c * t]; quad(G("metal"), q(0.25, -0.18), q(1.4, -0.3), q(1.4, 0.3), q(0.25, 0.18), [0, 1, 0]); }
    drum(G("metal"), 3.25, -10.8, 0.3, TOP + 0.05, TOP + 0.3, 10); box(G("metal"), 0.6, 0.9, wy, TOP - 0.2, -13, -8.6, "y"); box(G("metal"), 0.9, 1.5, TOP - 0.9, TOP - 0.6, -12.8, -12.5); box(G("metal"), 0.9, 1.5, TOP - 0.9, TOP - 0.6, -9, -8.7);
  }

  // ================================================================ NORTH BLOCK: main part u 0.6 to 22, v -58.4 to -25.9; its north end u 6.9 to 20.7, v to -64
  const NW = 0.6, N2 = -25.9, V1 = -47.3, V2 = -58.4, V3 = -64, UP = 6.85, NV = -43.75, XE = 20.7, XW = 6.9;
  {
    const w = frame([NW, V2], [NW, N2]), yb = (s) => (s < 13.5 ? 0 : DECK);     // west; its bottom shows down to the ground north of the garage
    curtain(w, 0, 4.3, 0, 28, 0); w.flat(G("dark"), 0, 4.3, 12.9, F0); w.flat(G("cream"), 0, 4.3, 0, 12.9);
    w.flat(G("cream"), 4.3, 7.2, 0, LOW); column(w, 7.2, 8.5, 0, LOW, "gray", 0, 28, { sill: 0.35, head: 2.8, d: 0.14 }); w.flat(G("cream"), 8.5, 9, 0, LOW);
    w.flat(G("cream"), 9, 12, yb(9), WEST + 0.5); w.flat(G("cream"), 18.4, 25.2, DECK, WEST + 0.5);
    column(w, 12, 18.4, yb(12), F(28), "cream", 0, 28, { sill: 1.0, head: 2.6 }); w.flat(G("cream"), 12, 18.4, F(28), F(28) + 0.5); pane("curtain", w, 12, 18.4, F(28) + 0.5, F(29) + 0.4, -0.15); pane("curtain", w, 12, 18.4, F(29) + 0.4, F(30) + 0.1, -0.15); w.lining(G("cream"), 12, 18.4, F(28) + 0.5, F(30) + 0.1, 0.15); w.flat(G("cream"), 12, 18.4, F(30) + 0.1, WEST + 0.5);
    column(w, 25.2, 26.5, DECK, WEST + 0.5, "gray", 0, 30, { sill: 0.35, head: 2.8, d: 0.14 }); w.flat(G("cream"), 26.5, 26.9, DECK, WEST + 0.5);
    curtain(w, 26.9, 32.5, 0, 30, 0); w.flat(G("cream"), 26.9, 32.5, DECK, F0); w.flat(G("cream"), 26.9, 32.5, F(30), WEST + 0.5);
    balcony(w, 26.9, 33.4, 8, 30, 0.07, 1.35, "lr");
    // roofs: west roof at 113.4, corner terrace at 106.6 behind a red wall
    const T = G("roof"); poly(T, rect(NW + 0.3, UP, -49.4, N2 + 0.3), WEST); poly(T, rect(2.3, 9.9, -54, -49.4), WEST); poly(G("deck"), rect(NW, 2.3, V2, -49.4), LOW + 0.05); poly(G("deck"), rect(2.3, 9.9, V2, -54), LOW + 0.05); poly(G("deck"), rect(XW, 9.9, V3, V2), LOW + 0.05);
    quad(G("red"), [2.3, LOW, -54], [2.3, LOW, -49.4], [2.3, WEST + 1, -49.4], [2.3, WEST + 1, -54], [-1, 0, 0]); quad(G("red"), [2.3, LOW, -54], [9.9, LOW, -54], [9.9, WEST + 1, -54], [2.3, WEST + 1, -54], [0, 0, -1]);
    quad(G("cream"), [NW, LOW, -49.4], [2.3, LOW, -49.4], [2.3, WEST + 0.5, -49.4], [NW, WEST + 0.5, -49.4], [0, 0, -1]);
    box(G("red"), 2.3, 9.9, WEST, WEST + 1, -54, -53.75, "yz"); box(G("red"), 2.3, 2.55, WEST, WEST + 1, -53.75, -49.4, "yxz");
    box(G("bright"), NW, NW + 0.3, WEST, WEST + 0.5, -49.4, N2, "yx"); box(G("bright"), NW + 0.3, UP, WEST, WEST + 0.5, N2 - 0.3 + 0.001, N2, "yZ"); box(G("bright"), NW + 0.3, 2.3, WEST, WEST + 0.5, -49.4, -49.15, "yz");
    const rails = (a, b, y) => { const f = frame(a, b); f.flat(G("rail"), 0, f.L, y, y + 1.05, -0.08); f.solid(G("metal"), 0, f.L, y + 1.05, y + 1.12, -0.12, -0.04); for (let s = 0.05; s <= f.L; s += f.L / Math.ceil(f.L / 1.6) - 0.02) f.solid(G("metal"), s - 0.03, s + 0.03, y, y + 1.05, -0.11, -0.05, "tb"); };
    rails([NW, V2], [NW, -49.4], LOW + 0.05); rails([6.9, V2], [NW, V2], LOW + 0.05); rails([XW, V3], [XW, V2], LOW + 0.05); rails([9.9, V3], [XW, V3], LOW + 0.05);
    const no = frame([XW, V2], [NW, V2]);                                     // north face of the west part
    no.flat(G("dark"), 0, 1.5, 0, LOW); no.flat(G("cream"), 1.5, 2.3, 0, LOW); curtain(no, 2.3, 6.3, 0, 28, 0); no.flat(G("dark"), 2.3, 6.3, 12.9, F0); no.flat(G("cream"), 2.3, 6.3, 0, 12.9);
    balcony(no, 2.2, 6.3, 0, 28, 0.07, 1.35, "lr");
    const so = frame([NW, N2], [E, N2]);                                      // south face, inside the slot
    so.flat(G("cream"), 0, UP - NW, SLOT, WEST + 0.5); so.flat(G("cream"), UP - NW, 21.4, SLOT, TOP);

    const e = frame([E, N2], [E, V1]);                                        // east: a grid of glass and balconies, tied in pairs of floors
    column(e, 0, 3.2, DECK, F(31), "cream", 0, 31, { sill: 0.95, head: 2.55 }); e.flat(G("cream"), 0, 3.2, F(31), F(32) - 0.4); e.flat(G("louver"), 0.3, 2.2, F(32) - 0.4, TOP - 0.8, -0.1, [[0, 0], [1, 0], [1, 7], [0, 7]]); e.flat(G("cream"), 0, 0.3, F(32) - 0.4, TOP); e.flat(G("cream"), 2.2, 3.2, F(32) - 0.4, TOP); e.flat(G("cream"), 0.3, 2.2, TOP - 0.8, TOP);
    e.flat(G("cream"), 3.2, 5.8, DECK, TOP); e.flat(G("cream"), 5.8, 7, WEST, TOP - 5); e.flat(G("louver"), 5.8, 7, TOP - 5, TOP - 0.8, -0.1, [[0, 0], [0.6, 0], [0.6, 4], [0, 4]]); e.flat(G("cream"), 5.8, 7, TOP - 0.8, TOP);
    curtain(e, 5.8, 7.7, 0, 30, 0); e.flat(G("cream"), 5.8, 12.9, DECK, F0); loggia(e, 7.7, 12.9, 0, 30, 1.3);
    e.flat(G("cream"), 12.9, 13.4, DECK, WEST); curtain(e, 13.4, 17.4, 4, 30, 0); loggia(e, 17.4, 20.9, 4, 30, 1.3); e.flat(G("cream"), 20.9, 21.4, F(4), WEST);
    for (let i = 4; i <= 30; i += 2) e.solid(G("cream"), 5.8, 21.4, F(i) - 0.28, F(i) + 0.34, 0, 0.16, "k"); for (const i of [0, 2]) e.solid(G("cream"), 5.8, 13.4, F(i) - 0.28, F(i) + 0.34, 0, 0.16, "k");
    e.flat(G("cream"), 5.8, 21.4, F(30) + 0.34, WEST);
    // tall glass of the top homes, on the east and turning the corner to the north
    for (let k = 0; k < 4; k++) { const a = WEST + 0.35 + k * 3.35, b = a + 3.35; pane("curtain", e, 7, 17.85, a, b, -0.05); e.solid(G("metal"), 7, 17.85, b - 0.09, b + 0.05, -0.05, 0.08, "k"); } e.flat(G("cream"), 7, 17.85, WEST, WEST + 0.35); e.flat(G("cream"), 7, 17.85, WEST + 13.8, TOP);
    const nu = frame([E, NV], [UP, NV]);                                      // north face of the top volume, under the trellis
    for (let k = 0; k < 4; k++) { const a = WEST + 0.35 + k * 3.35, b = a + 3.35; pane("curtain", nu, 0, 5.2, a, b, -0.05); nu.solid(G("metal"), 0, 5.2, b - 0.09, b + 0.05, -0.05, 0.08, "k"); } nu.flat(G("cream"), 0, 5.2, WEST, WEST + 0.35); nu.flat(G("cream"), 0, 5.2, WEST + 13.8, TOP);
    nu.flat(G("teal"), 5.2, 11.6, WEST, TOP); nu.flat(G("teal"), 13.1, 15.15, WEST, TOP); nu.flat(G("teal"), 11.6, 13.1, WEST, WEST + 3); nu.flat(G("teal"), 11.6, 13.1, WEST + 11, TOP); for (let k = 0; k < 3; k++) pane("curtain", nu, 11.6, 13.1, WEST + 3 + k * 8 / 3, WEST + 3 + (k + 1) * 8 / 3, -0.15); nu.lining(G("teal"), 11.6, 13.1, WEST + 3, WEST + 11, 0.15);
    const wu = frame([UP, NV], [UP, N2]);                                     // west face of the top volume: blank, then yellow at the slot
    wu.flat(G("white"), 0, 15.4, WEST, TOP); wu.flat(G("yellow"), 15.4, 17.85, WEST, TOP - 0.9); wu.flat(G("white"), 15.4, 17.85, TOP - 0.9, TOP);
    poly(T, rect(UP + 0.3, E - 0.3, NV + 0.3, N2 - 0.3), TOP); parapet(G("bright"), UP, E, NV, N2, TOP, 0.35);
    poly(T, [[UP, -54], [UP, NV], [E - 0.25, NV], [E - 0.25, V1 + 0.25], [XE - 0.25, V1 + 0.25], [XE - 0.25, -55.8], [14.4, -55.8], [14.4, V3 + 0.3], [10.2, V3 + 0.3], [10.2, -54]], WEST + 0.03);
    box(G("bright"), E - 0.25, E, WEST, WEST + 0.6, V1, NV, "yz"); box(G("bright"), XE - 0.25, E, WEST, WEST + 0.6, V1, V1 + 0.25, "yX");

    // the north end's east side, 1.3 m back: balconies, a dark pier to the ground, glass
    const x = frame([XE, V1], [XE, V3]);
    curtain(x, 0, 5.1, 0, 30, 0); balcony(x, 0, 5.1, 0, 30, 0.07, 1.3, "r"); x.flat(G("dark"), 0, 5.1, F(30), WEST + 0.6); x.flat(G("dark"), 0, 5.1, 12.9, F0);
    x.solid(G("dark"), 5.1, 8.5, 0, WEST + 0.6, -0.3, 0.25, "k"); x.flat(G("dark"), 8.5, 9.7, 0, 12.9); x.flat(G("dark"), 8.5, 16.7, 12.9, F0); curtain(x, 8.5, 16.7, 0, 3); curtain(x, 8.5, 12.2, 3, 7); curtain(x, 8.5, 16.7, 7, 28);
    quad(G("cream"), [XE, F(4), V1], [E, F(4), V1], [E, WEST, V1], [XE, WEST, V1], [0, 0, -1]);
    // north: glass, a dark wall standing higher, glass; a four-floor open terrace is cut into both glass corners
    const n = frame([XE, V3], [XW, V3]);
    n.flat(G("dark"), 0, 6.3, 12.9, F0); n.flat(G("dark"), 10.8, 13.8, 12.9, F0);
    for (const [a, b] of [[0, 6.3], [10.8, 13.8]]) { curtain(n, a, b, 0, 3); curtain(n, a, b, 7, 28); }
    balcony(n, -0.1, 4.2, 0, 4, 0.07, 1.35, "lr"); balcony(n, -0.1, 4.2, 7, 28, 0.07, 1.35, "lr");
    n.solid(G("dark"), 6.3, 10.8, 12.9, WEST + 0.6, -0.3, 0.3, "k"); { const gw = frame([9.9, V3 + 0.3], [9.9, -54]); for (let k = 0; k < 2; k++) pane("curtain", gw, 0, gw.L, LOW + 0.05 + k * 3.35, LOW + 3.4 + k * 3.35, 0); gw.solid(G("bright"), 0, gw.L, LOW + 6.75, WEST + 0.6, -0.3, 0.02); } box(G("dark"), 14.4 - 0.3, 14.4, LOW, WEST + 0.6, V3 + 0.3, -55.8, "yz");
    const x2 = frame([XW, V3], [XW, V2]); curtain(x2, 0, 5.6, 0, 3); curtain(x2, 0, 5.6, 7, 28); x2.flat(G("dark"), 0, 5.6, 12.9, F0);
    const cut = V3 + 4.5, a = F(3), b = F(7);
    for (const [u0, u1, face, m] of [[XW, 9.9, 1, "red"], [14.4, XE, -1, "gray"]]) {
      const c = m === "red" ? V2 : cut; poly(G("deck"), rect(u0, u1, V3, c), a + 0.25); quad(G("bright"), [u0, b, V3], [u1, b, V3], [u1, b, c], [u0, b, c], [0, -1, 0]);
      const back = frame([u1, c], [u0, c]); if (m === "red") back.flat(G("red"), 0, 3, a, b); else { curtain(back, 0, 3.6, 3, 7); back.flat(G("red"), 3.6, 6.3, a, b); }
      const side = face > 0 ? 9.9 : 14.4; if (face > 0) curtain(frame([side, V3 + 0.3], [side, c]), 0, c - V3 - 0.3, 3, 7, 0.1); else quad(G("dark"), [side, a, V3 + 0.3], [side, a, c], [side, b, c], [side, b, V3 + 0.3], [-face, 0, 0]);
      drum(G("bright"), face > 0 ? u0 + 0.55 : u1 - 0.55, V3 + 0.6, 0.45, a, b, 14, false);
    }
    rails([9.9, V3], [XW, V3], F(3) + 0.25); rails([XW, V3], [XW, V2], F(3) + 0.25); rails([XE, V3 + 4.5], [XE, V3], F(3) + 0.25);
    // north-east terrace, a glass screen behind it
    poly(G("deck"), rect(14.4, XE, V3, -55.8), LOW + 0.05); rails([XE, -55.8], [XE, V3], LOW + 0.05); rails([XE, V3], [14.4, V3], LOW + 0.05);
    const sc = frame([XE, -55.8], [14.4, -55.8]); for (let k = 0; k < 2; k++) pane("curtain", sc, 0, 6.3, LOW + 0.05 + k * 3.35, LOW + 3.4 + k * 3.35, 0.05); sc.solid(G("bright"), 0, 6.3, LOW + 6.75, WEST + 0.6, -0.3, 0.1);

    // ---- the foot: open colonnade at the north end, lobby glass behind, the notch over the drive
    quad(G("bright"), [XW, 12.9, V3], [XE, 12.9, V3], [XE, 12.9, -57], [XW, 12.9, -57], [0, -1, 0]); quad(G("bright"), [XW - 6.3, 12.9, V2], [XW, 12.9, V2], [XW, 12.9, -57], [XW - 6.3, 12.9, -57], [0, -1, 0]);
    for (const [u, v] of [[7.8, -63.2], [12.2, -63.2], [16, -63.2], [19.8, -63.2], [7.8, -59.4], [19.8, -59.4]]) drum(G("bright"), u, v, 0.55, 0, 12.9, 18, false);
    const lob = frame([XE, -57], [XW, -57]); for (let k = 0; k < 3; k++) { pane("lobby", lob, 0, 13.8, 0.2 + k * 4.2, 4.2 + k * 4.2, 0); lob.solid(G("metal"), 0, 13.8, 4.2 + k * 4.2, 4.4 + k * 4.2, 0, 0.1, "k"); }
    lob.solid(G("bright"), 4, 9, 3.4, 3.7, 0, 2.6, "k"); quad(G("cream"), [XW, 0, V2], [XW, 0, -57], [XW, 12.9, -57], [XW, 12.9, V2], [1, 0, 0]);
    const D = 15.5, wd = frame([D, -39.3], [D, V1]); wd.flat(G("dark"), 0, 8, 4.6, F(4)); pane("lobby", wd, 0, 8, 0.2, 4.6, 0);   // the notch: v -47.3 to -39.3, ground to the 4th floor
    quad(G("dark"), [D, 0, V1], [XE, 0, V1], [XE, F(4), V1], [D, F(4), V1], [0, 0, 1]); quad(G("dark"), [D, F0, -39.3], [E, F0, -39.3], [E, F(4), -39.3], [D, F(4), -39.3], [0, 0, -1]); quad(G("gray"), [D, F(4), V1], [E, F(4), V1], [E, F(4), -39.3], [D, F(4), -39.3], [0, -1, 0]);
    x.flat(G("dark"), 0, 5.1, 0, 12.9);
    box(G("cream"), 15.5, E, 9.6, F0, -39.3, -31.6, "YZx"); box(G("bright"), 17, 25.6, 4.1, 4.4, -44.5, -33.4); for (const v of [-38.6, -33]) drum(G("bright"), 21.2, v, 0.4, 0, 9.6, 14, false); for (const v of [-43.9, -34.2]) drum(G("metal"), 25, v, 0.14, 0, 4.1, 8, false);
    const g = frame([17, -31.6], [17, -39.3]); pane("lobby", g, 0, 7.7, 0.2, 4.6, 0); g.flat(G("dark"), 0, 7.7, 4.6, 9.6); quad(G("dark"), [15.5, 0, -39.3], [17, 0, -39.3], [17, 9.6, -39.3], [15.5, 9.6, -39.3], [0, 0, -1]);
  }

  // ================================================================ THE SLOT: eight floors at its foot, glass bridges, the roof's two arms
  {
    const w = frame([NW, N2], [NW, N1]), mid = 4.4;                           // west: white bands across
    curtain(w, 0, mid, 0, 8, 0); w.flat(G("dark"), mid, 9.1, F0, SLOT); for (let i = 0; i < 8; i++) pane("window", w, mid + 0.8, 9.1 - 1.2, F(i) + 0.3, F(i) + 2.5, 0.03);
    w.flat(G("white"), 0, 9.1, DECK, F0);
    const b = frame([W, -31.5], [W, N1]);
    for (let i = 0; i <= 8; i++) b.solid(G("white"), 0, i === 8 ? 5.6 : b.L, F(i) - 0.2, F(i) + 1.05, -0.2, 0, i === 8 ? "" : "r"); b.solid(G("white"), 5.6, b.L, SLOT - 0.2, SLOT + 1.1, -0.2, 0, "r");
    for (let i = 0; i <= 8; i++) b.solid(G("bright"), 0, b.L, F(i) - 0.2, F(i) + 0.02, -1.34, -0.2, "kfr"); b.solid(G("white"), 9.9, 10.3, F0, SLOT, -1.3, -0.02, "ktb");
    quad(G("white"), [W, F0, N1], [NW, F0, N1], [NW, SLOT, N1], [W, SLOT, N1], [0, 0, -1]);
    const e = frame([E, N1 + 2.7], [E, N2]);                                  // east
    e.flat(G("white"), 0, 11.8, DECK, F0); loggia(e, -3.5, 1.6, 0, 8, 1.3, { m: "white" }); e.flat(G("white"), 1.6, 2.1, F0, SLOT); loggia(e, 2.1, 7.2, 0, 8, 1.3, { m: "white" }); curtain(e, 7.2, 11.8, 0, 8, 0);
    e.solid(G("white"), 2.7, 11.8, SLOT, SLOT + 1.1, -0.25, 0.02, "l"); poly(G("deck"), rect(W + 0.2, E - 0.25, N2, N1), SLOT + 0.06);
    for (const [u, v] of [[1.2, -18], [1.2, -20.4], [1.4, -23.6]]) { box(G("soil"), u - 0.5, u + 0.5, SLOT, SLOT + 0.6, v - 0.9, v + 0.9, "y"); }   // planters and a table on the terrace
    box(G("bright"), 3.6, 4.8, SLOT + 0.7, SLOT + 0.78, -21.6, -20.4); drum(G("metal"), 4.2, -21, 0.08, SLOT, SLOT + 0.7, 6, false);
    const b0 = 9.9, b1 = 12.2;                                                // the bridges, one a floor
    for (let i = 8; i <= 31; i++) {
      box(G("metal"), b0, b1, F(i) - 0.05, F(i) + 0.32, N2, N1, "zZ" + (i === 8 ? "y" : ""));
      if (i < 31) for (const [p, q] of [[[b0 + 0.06, N2], [b0 + 0.06, N1]], [[b1 - 0.06, N1], [b1 - 0.06, N2]]]) { const f = frame(p, q); f.flat(G("bridge"), 0, 9.1, F(i) + 0.32, F(i + 1) - 0.05); for (let k = 1; k < 6; k++) f.solid(G("metal"), k * 9.1 / 6 - 0.04, k * 9.1 / 6 + 0.04, F(i) + 0.32, F(i + 1) - 0.05, -0.05, 0.05, "tb"); f.solid(G("metal"), 0, 9.1, F(i) + 1.32, F(i) + 1.38, -0.04, 0.04, "lr"); }
    }
    for (const [a, c] of [[UP, 12.2], [18.4, E]]) { box(G("bright"), a, c, TOP - 0.95, TOP + 0.35, N2, N1, "zZY"); poly(G("roof"), rect(a, c, N2, N1), TOP + 0.35); }
  }

  // ================================================================ THE TRELLIS: one column, one beam, tapering ribs and a thin edge
  {
    const T = G("bright"), u0 = 7, u1 = E, v0 = -64.3, v1 = NV, c0 = 13.9, c1 = 15.3, y = TOP + 0.35, n = 7, step = (v1 - v0) / n;
    box(T, c0, c1, y - 1.5, y - 0.02, v0 + 0.25, v1, "zZ"); quad(T, [c0, y - 1.5, v0 + 0.25], [c1, y - 1.5, v0 + 0.25], [c1, y, v0 + 0.25], [c0, y, v0 + 0.25], [0, 0, -1]);
    box(T, u0, u1, y - 0.42, y, v0, v0 + 0.25); box(T, u0, u0 + 0.25, y - 0.42, y, v0 + 0.25, v1, "zZ"); box(T, u1 - 0.25, u1, y - 0.42, y, v0 + 0.25, v1, "zZ");
    for (let k = 1; k < n; k++) for (const [a, b] of [[c0, u0 + 0.25], [c1, u1 - 0.25]]) {
      const v = v0 + k * step, t = 0.11, P = (u, yy, d) => [u, yy, v + d], d = Math.sign(b - a);
      for (const s of [-t, t]) quad(T, P(a, y - 1.35, s), P(b, y - 0.4, s), P(b, y - 0.01, s), P(a, y - 0.01, s), [0, 0, s]);
      quad(T, P(a, y - 0.01, -t), P(b, y - 0.01, -t), P(b, y - 0.01, t), P(a, y - 0.01, t), [0, 1, 0]); quad(T, P(a, y - 1.35, -t), P(b, y - 0.4, -t), P(b, y - 0.4, t), P(a, y - 1.35, t), [d * 0.2, -1, 0]);
    }
    drum(T, 14.6, -54.4, 0.62, WEST, y - 1.5, 22, false);
  }

  // ---------------------------------------------------------------- on the roofs
  for (const [u, v, r, h] of [[13, -11.5, 0.5, 1], [9.5, -4, 0.55, 1.1], [16.8, -13.6, 0.55, 0.9], [12.2, -8.6, 0.6, 1.1], [12, 0.6, 0.5, 0.9], [6, 1.3, 0.5, 0.9], [15.8, 0.8, 0.5, 0.9], [16.2, -32, 0.65, 1.2], [18.2, -28, 0.4, 0.9], [15.4, -30.8, 0.4, 0.8]]) { drum(G("metal"), u, v, r * 0.55, TOP, TOP + h, 10, false); drum(G("bright"), u, v, r, TOP + h, TOP + h + 0.25, 12, true, r * 0.55); drum(G("metal"), u, v, r, TOP + h - 0.15, TOP + h, 12, false); }
  for (const [u, v, r] of [[3.4, -37.2, 0.6], [5, -37.9, 0.55], [3.4, -31.4, 0.4]]) { drum(G("metal"), u, v, r * 0.6, WEST, WEST + 0.9, 10, false); drum(G("bright"), u, v, r, WEST + 0.9, WEST + 1.2, 12, true, r * 0.5); }
  for (const [a, b, c, d, h, m] of [[9.2, 10.7, -38.3, -36.6, 1.7, "bright"], [17.4, 18.9, -37.7, -35.7, 1.5, "metal"], [11.9, 12.8, -39, -37.3, 1.2, "metal"], [9.2, 9.8, -42, -39.4, 0.9, "metal"], [13.4, 17, -30.6, -30.1, 0.6, "metal"], [10.4, 13.4, -3.2, -2.9, 0.5, "metal"], [13.2, 14.6, -5.6, -4.2, 1.1, "metal"]]) box(G(m), a, b, TOP, TOP + h, c, d, "y");
  for (const [a, b, c, d, h] of [[1.7, 2, -32.6, -28.4, 0.5], [2.3, 2.6, -32.4, -27.6, 0.5], [3.4, 5.6, -28.6, -28.2, 0.5], [3.4, 5.6, -27.9, -27.5, 0.5]]) box(G("bright"), a, b, WEST, WEST + h, c, d, "y");
  for (const [u, v, h] of [[10.2, -43, 3.4], [11.4, -34.5, 2.6], [20.8, -30, 3], [20.6, -12, 2.6], [18.8, -34.6, 3.2]]) { box(G("metal"), u - 0.04, u + 0.04, TOP, TOP + h, v - 0.04, v + 0.04, "y"); drum(G("bright"), u, v + 0.25, 0.3, TOP + h * 0.65, TOP + h * 0.8, 10); }   // small dishes and masts
  for (const [a, b, v] of [[9, 11.6, -50], [16.4, 20, -50.6]]) { box(G("soil"), a, b, WEST, WEST + 0.6, v - 0.5, v + 0.5, "y"); }

  // ================================================================ PODIUM: shops, garage, parking deck
  const PW = -29.4, PN = -44.9, PS = 62, EH = 18, SEU = 23.6, SEV = 47.4;
  {
    const lowb = [11.2, EAST - 0.3, 15, 47.1], K = G("deck");                 // the deck's lower bay slopes down to the north
    for (const r of [rect(-25.6, NW, PN + 0.3, N2), rect(-25.6, W, N2, S), rect(E, EAST - 0.3, -31.3, S), rect(-25.6, EAST - 0.3, S, lowb[2]), rect(-25.6, lowb[0], lowb[2], lowb[3]), rect(-25.6, SEU, lowb[3], PS - 0.3)]) poly(K, r, DECK);
    const yl = (v) => 12.5 + (v - lowb[2]) / (lowb[3] - lowb[2]) * 1.9;
    quad(K, [lowb[0], yl(lowb[2]), lowb[2]], [lowb[1], yl(lowb[2]), lowb[2]], [lowb[1], yl(lowb[3]), lowb[3]], [lowb[0], yl(lowb[3]), lowb[3]], [0, 1, 0]);
    quad(G("cream"), [lowb[0], 12.4, lowb[2]], [lowb[1], 12.4, lowb[2]], [lowb[1], DECK, lowb[2]], [lowb[0], DECK, lowb[2]], [0, 0, 1]); quad(G("cream"), [lowb[0], 12.4, lowb[2]], [lowb[0], 12.4, lowb[3]], [lowb[0], DECK, lowb[3]], [lowb[0], DECK, lowb[2]], [1, 0, 0]); quad(G("cream"), [lowb[0], 12.4, lowb[3]], [lowb[1], 12.4, lowb[3]], [lowb[1], DECK, lowb[3]], [lowb[0], DECK, lowb[3]], [0, 0, -1]); quad(G("cream"), [lowb[1], 12.4, lowb[2]], [lowb[1], 12.4, lowb[3]], [lowb[1], DECK, lowb[3]], [lowb[1], DECK, lowb[2]], [-1, 0, 0]);
    box(G("cream"), lowb[0] - 0.25, lowb[1], DECK, DECK + 1, lowb[2] - 0.25, lowb[2], "yX"); box(G("cream"), lowb[0] - 0.25, lowb[0], DECK, DECK + 1, lowb[2], lowb[3] - 3, "yz");
    const stripes = (u0, u1, v0, v1) => { for (let v = v0; v <= v1; v += 2.75) quad(G("paint"), [u0, DECK + 0.03, v], [u1, DECK + 0.03, v], [u1, DECK + 0.03, v + 0.12], [u0, DECK + 0.03, v + 0.12], [0, 1, 0]); };
    stripes(-24.8, -20.4, -30, 50); stripes(-14.8, -10, -28, 48); stripes(-9.2, -4.4, -28, 36); stripes(5.4, 10.4, 17.5, 45);
    for (let v = lowb[2] + 2; v < lowb[3] - 3; v += 2.75) for (const [a, b] of [[lowb[0] + 0.4, lowb[0] + 5], [lowb[1] - 5, lowb[1] - 0.4]]) quad(G("paint"), [a, yl(v) + 0.03, v], [b, yl(v) + 0.03, v], [b, yl(v + 0.12) + 0.03, v + 0.12], [a, yl(v + 0.12) + 0.03, v + 0.12], [0, 1, 0]);
    for (const v of [-20, -10, -1, 8, 16, 24, 32]) { box(G("cream"), -9.9, -9.4 + 0.6, DECK, DECK + 0.6, v - 0.6, v + 0.6, "y"); }
    box(G("cream"), -8, -3.4, DECK, 18.3, 40.6, 46.4, "y"); box(G("bright"), -8.3, -3.1, 18.3, 18.5, 40.3, 46.7); box(G("lobby"), -3.42, -3.36, DECK + 0.1, 17.8, 41.6, 44.2, "xyzZY");          // the deck's elevator lobby
    for (const [a, b, c, d] of [[-25.4, -20.4, PN + 0.35, -36.4], [-25.4, -18.6, 55.2, PS - 0.35]]) box(G("cream"), a, b, DECK, 16.8, c, d, "y");                                                  // stair heads

    const w = frame([PW + 1.9, PN + 0.9], [PW + 1.9, PS - 0.9]), L = w.L;      // Halsted St: colored glass on a recessed shopfront, columns and a long canopy
    w.flat(G("panes"), 0, L, 5.2, DECK - 0.1, 0, [[0, 0], [L / 19.2, 0], [L / 19.2, 1], [0, 1]]); w.solid(G("bright"), 0, L, 4.75, 5.2, -1.6, 0.9, "k"); w.solid(G("bright"), 0, L, DECK - 0.1, DECK + 0.2, -0.3, 0.05);
    w.flat(G("rail"), 0, L, DECK + 0.2, DECK + 1.2, -0.12); w.solid(G("metal"), 0, L, DECK + 1.2, DECK + 1.27, -0.16, -0.08);
    for (let s = 0; s < L - 1; s += L / 16) pane("lobby", w, s + 0.1, s + L / 16 - 0.1, 0.6, 4.75, -1.5); w.solid(G("dark"), 0, L, 0, 0.6, -1.6, -1.45, "k"); for (let k = 0; k <= 16; k++) w.solid(G("metal"), k * L / 16 - 0.1, k * L / 16 + 0.1, 0.6, 4.75, -1.55, -1.42, "k");
    for (let k = 0; k < 13; k++) { const v = PN + 5 + k * (PS - PN - 10) / 12; drum(G("bright"), PW + 2.4, v, 0.36, DECK, 17.75, 14, false); drum(G("bright"), PW + 2.4, v, 0.4, 0, 4.75, 14, false); }
    box(G("bright"), PW, -25.6, 17.75, 18.3, PN, PS); box(G("white"), PW, PW + 4.2, 0, 17.75, PN, PN + 0.9, "Yy"); box(G("white"), PW, PW + 2.2, 0, 17.75, PS - 0.9, PS, "Yy");
    box(G("cream"), -25.9, -25.6, DECK, DECK + 1, PN + 1, PS - 1, "yzZ");
    const n = frame([NW, PN + 0.25], [PW + 4.2, PN + 0.25]); n.flat(G("cream"), 0, n.L, 0, DECK + 1.1); n.solid(G("cream"), 0, n.L, DECK, DECK + 1.1, -0.3, 0, "f"); for (const s of [15, 20.2]) pane("lobby", n, s, s + 5, 0.4, 4.4, 0.04);   // north, over the drive
    // Madison St: pale glass over a glazed ground floor
    const s = frame([PW + 2.2, PS - 0.2], [SEU, PS - 0.2]), Ls = s.L; s.flat(G("panes"), 0, Ls, 5.2, DECK, 0, [[0.3, 0], [0.3 + Ls / 19.2, 0], [0.3 + Ls / 19.2, 1], [0.3, 1]]); s.solid(G("bright"), 0, Ls, 4.75, 5.2, -1.4, 0.2, "k"); s.solid(G("bright"), 0, Ls, DECK, DECK + 1.05, -0.3, 0.05);
    for (let k = 0; k < 8; k++) { pane("lobby", s, k * Ls / 8 + 0.15, (k + 1) * Ls / 8 - 0.15, 0.3, 4.75, -1.3); s.solid(G("white"), (k + 1) * Ls / 8 - 0.3, (k + 1) * Ls / 8 + 0.15, 0, 4.75, -1.4, -0.1, "kt"); }
    quad(G("white"), [PW + 2.2, 0, PS - 1.6], [PW + 2.2, 0, PS - 0.9], [PW + 2.2, 4.75, PS - 0.9], [PW + 2.2, 4.75, PS - 1.6], [1, 0, 0]);
    // south-east corner: a glass bay over the garage entrance, inside a white frame, against the end of the long east wall
    const c = frame([SEU, PS], [SEU, SEV]);
    for (let k = 0; k < 3; k++) { const a = 5.2 + k * 3.4; c.flat(G("glassbay"), 0, 14.6, a, a + 3.4, 0, [[0, 0], [7, 0], [7, 1], [0, 1]]); }
    c.solid(G("bright"), 0, 14.6, 4.7, 5.2, -1, 0.15, "k"); c.solid(G("bright"), 0, 14.6, DECK, DECK + 0.4, -0.3, 0.05); c.flat(G("slot"), 0, 14.6, 0, 4.7, -2.4, [[0, 0], [3, 0], [3, 1.4], [0, 1.4]]); quad(G("bright"), [SEU, 4.7, SEV], [SEU - 2.4, 4.7, SEV], [SEU - 2.4, 4.7, PS], [SEU, 4.7, PS], [0, -1, 0]);
    for (const v of [PS - 0.7, 57, 52.4]) drum(G("bright"), SEU - 0.6, v, 0.38, 0, 4.7, 14, false); for (const v of [PS - 0.7, 52]) drum(G("bright"), SEU + 0.1, v, 0.3, DECK + 0.4, 17.7, 12, false);
    box(G("bright"), SEU - 0.6, SEU + 0.8, 17.7, 18.3, SEV, PS); 
    const t = frame([EAST, SEV + 0.5], [EAST, -31.6]), stop = 14, end = 73;    // the long east wall: a blank panel, then eight dark louvered bands
    t.flat(G("white"), 0, stop, 0, EH); t.flat(G("white"), end, t.L, 0, EH); let y = 3.5; t.flat(G("white"), stop, end, 0, y);
    for (let k = 0; k < 8; k++) { t.flat(G("slot"), stop, end, y, y + 0.85, -0.22, [[0, 0], [12, 0], [12, 0.6], [0, 0.6]]); t.lining(G("white"), stop, end, y, y + 0.85, 0.22); const z = k < 7 ? y + 1.6 : EH; t.flat(G("white"), stop, end, y + 0.85, z); y += 1.6; }
    box(G("white"), SEU, EAST, 0, EH, SEV, SEV + 0.5, "yXx"); quad(G("bright"), [SEU, EH, SEV], [EAST, EH, SEV], [EAST, EH, SEV + 0.5], [SEU, EH, SEV + 0.5], [0, 1, 0]);
    quad(G("bright"), [EAST - 0.3, DECK, -31.3], [EAST - 0.3, DECK, SEV], [EAST - 0.3, EH, SEV], [EAST - 0.3, EH, -31.3], [-1, 0, 0]); quad(G("bright"), [EAST - 0.3, EH, -31.6], [EAST, EH, -31.6], [EAST, EH, SEV], [EAST - 0.3, EH, SEV], [0, 1, 0]); box(G("slot"), E, EAST - 0.001, 0, EH - 0.02, -31.6, -31.3, "yXxY");
  }

  // ================================================================ GROUND: walks on Halsted and Madison Sts and Washington Blvd, the drive to the garage
  const KERB = 0.14; const plate = (m, a, b, c, d) => box(G(m), a, b, 0.02, KERB, c, d, "y");
  plate("walk", -34.6, PW + 0.4, -64.5, 65.6); plate("walk", PW + 0.4, 24.6, PS - 1.4, 65.6); plate("walk", -0.6, XE + 1.5, -64.5, -57); quad(G("drive"), [XE + 1.5, 0.05, -64.5], [EAST - 0.9, 0.05, -64.5], [EAST - 0.9, 0.05, -31.6], [XE + 1.5, 0.05, -31.6], [0, 1, 0]); plate("walk", 15.6, XE + 1.5, -57, -31.7); plate("walk", EAST - 0.9, EAST - 0.1, -64.5, -31.7);
  for (let k = 0; k < 2; k++) box(G("metal"), 0.4 + k * 0.001, 6.4, KERB, KERB + 1.05, -64.4 + k * 1.9, -64.34 + k * 1.9, "y");   // rails round the stair to the lower level

  const trees = [-42, -35, -27, -19, -9.5, -2.7, 14.7, 24, 33.5], tr = rng(9), leafy = new THREE.IcosahedronGeometry(1, 2), lp = leafy.attributes.position, lu = leafy.attributes.uv, crowns = { p: [], u: [], n: [] };
  for (const v of trees) {
    const u = -32.6, h = 0.85 + tr() * 0.3; box(G("soil"), u - 0.9, u + 0.9, KERB, KERB + 0.05, v - 1.6, v + 1.6, "y"); drum(G("bark"), u, v, 0.16, KERB, 4.4 * h, 7, false, 0.1);
    for (let k = 0; k < 11; k++) {
      const a = k * 2.4, q = Math.sqrt((k + 0.5) / 11), cx = u + Math.cos(a) * q * 1.6, cz = v + Math.sin(a) * q * 1.8, cy = (4.9 + (tr() - 0.3) * 2.4) * h, r = 1.1 + tr() * 0.45;
      for (let j = 0; j < lp.count; j++) { const p = [lp.getX(j), lp.getY(j), lp.getZ(j)], b = r * (1 + 0.14 * Math.sin(p[0] * 6 + k) * Math.cos(p[2] * 5)); crowns.p.push(cx + p[0] * b, cy + p[1] * b * 0.9, cz + p[2] * b); crowns.u.push(lu.getX(j) * 3, lu.getY(j) * 2); crowns.n.push(...unit([p[0] + Math.cos(a) * q, p[1] + 0.4, p[2] + Math.sin(a) * q])); }
    }
  }

  // ---------------------------------------------------------------- one mesh per material
  M.glassbay = mat("glassbay", "#7fa4b2", { map: canvas(128, 256, (g, w, h) => { const k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, "#f2fbff"); k.addColorStop(1, "#b9cdd6"); g.fillStyle = k; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.fillRect(0, 0, 5, h); g.fillRect(0, 0, w, 6); }), roughness: 0.5, metalness: 0.1 });
  const add = (name, T) => {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, M[name]); mesh.name = "skybridge-" + name; mesh.castShadow = !M[name].transparent; mesh.receiveShadow = true; body.add(mesh); tris += T.p.length / 9;
  };
  for (const [name, T] of Object.entries(B)) if (T.p.length) add(name, T);
  add("leaf", crowns);
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 39, homes: 237 };
  return group;
}
