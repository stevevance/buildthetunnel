// U.S. Custom House (Customs House), 610 S Canal St, Chicago: the Appraisers' Stores Building of 1933 by Burnham Brothers and
// Nimmons, Carr & Wright, seven stories, with four more floors and a penthouse added in 1940. National Register 16000492.
// Limestone over a black granite base. The building as it stands, with its plaza, sunken playground lawn, lots, beds and drives.
//
// Coordinates: local metres from origin, x east, z south, y up. y = 0 is the Canal St sidewalk, 183.85 m NAVD88.
// Measured: outline 52.1 x 37.4 m and its 1.54 degree turn (OpenStreetMap way 149730605); roof 45.65 m, penthouse 51.6, upper
//   block 58.0, cooling tower 50.2 m and the depth of the grounds (2022 Cook County LiDAR); roof units, beds, stalls (2025 aerial).
// Scaled from the 2016 Commons photo (+-0.2 m): window columns and floor heights, parapet 46.8/47.4 m, entrance, water table 1.56 m.
// Colors, basement windows, balustrade, canopies and picket fence: Steven Vance's own photos of 2025-12-01 (kept private).
// Assumed: penthouse walls, west entrance and ramp size, loading door sizes, planting species, playground equipment, cars, small roof
//   units, colors in shade. Canal St is raised: lift the model 3.05 m where the ground around (Clinton St) is y = 0.
// Sources: us-customs-house.md. 51,969 triangles, 11 materials (31,916 without the lots).
//
//   scene.add(buildUsCustomsHouse({ THREE, origin }));
// Options: parking (true): the west and south lots, their drives, beds and cars; false leaves them out. sunken (true): the grounds at
//   their real depth; false draws them level at y = 0, for a scene whose own ground would hide what is below it.
export const US_CUSTOMS_HOUSE_CENTRE = [-87.6400143, 41.873977];
export const US_CUSTOMS_HOUSE_BBOX = [-87.640845, 41.873292, -87.639497, 41.874362];   // [west, south, east, north]
export const US_CUSTOMS_HOUSE_GROUND_NAVD88 = 183.85;
const TURN = 0.02686, HU = 26.07, HW = 18.7, PITCH = 2.45, WIN = 1.31;
const shift = (o) => [(US_CUSTOMS_HOUSE_CENTRE[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - US_CUSTOMS_HOUSE_CENTRE[1]) * 111070];
const ring = (o, pts) => { const [ox, oz] = shift(o), c = Math.cos(TURN), s = Math.sin(TURN); return [...pts, pts[0]].flatMap(([u, w]) => [u * c + w * s + ox, -u * s + w * c + oz]); };
// flat rings [x, z, x, z ...]: the site clears the city layer's buildings and trees, the footprint is the building alone
export function usCustomsHouseSite(origin = US_CUSTOMS_HOUSE_CENTRE) { return [ring(origin, [[-66.8, -40.4], [39.2, -40.4], [39.2, 70.5], [-39, 70.5], [-39, 38], [-66.8, 38]])]; }
export function usCustomsHouseBuildingFootprints(origin = US_CUSTOMS_HOUSE_CENTRE) { return [ring(origin, [[-HU, -HW], [HU, -HW], [HU, HW], [-HU, HW]])]; }

const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

function textures(THREE) {
  if (typeof document === "undefined") return {};
  const R = seeded(610);
  const make = (w, h, draw, repeat = true) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const speck = (x, w, h, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = R() < 0.5 ? "rgba(255,255,255," + a + ")" : "rgba(0,0,0," + a + ")"; x.fillRect(R() * w, R() * h, 2, 2); } };
  return {
    lime: make(1024, 1024, (x, w, h) => {   // 12 x 12 m: 0.75 m courses
      const tones = ["#cfc7ba", "#cac1b4", "#c3b9ab", "#d2cbbf", "#bab0a1", "#c8bfb1"];
      for (let r = 0; r < 16; r++) for (let p = -(r % 2) * 60; p < w;) { const l = 90 + R() * 90; x.fillStyle = tones[(R() * 6) | 0]; x.fillRect(p, r * 64, l, 64); x.fillStyle = "rgba(95,85,72,.35)"; x.fillRect(p, r * 64, 1.5, 64); p += l; }
      for (let r = 0; r < 16; r++) { x.fillStyle = "rgba(95,85,72,.35)"; x.fillRect(0, r * 64, w, 1.5); }
      speck(x, w, h, 9000, 0.03);
    }),
    granite: make(512, 512, (x, w, h) => { x.fillStyle = "#393e43"; x.fillRect(0, 0, w, h); speck(x, w, h, 9000, 0.09); x.fillStyle = "rgba(130,135,140,.35)"; for (let i = 0; i < 4; i++) { x.fillRect(i * 128, 0, 1.5, h); x.fillRect(0, i * 128, w, 1.5); } }),
    glass: make(1024, 448, (x, w, h) => {   // four sashes: blinds at different heights
      [0, 0.3, 0.55, 0.12].forEach((b, i) => {
        const X = i * 256, g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#56636d"); g.addColorStop(1, "#252d34"); x.fillStyle = g; x.fillRect(X, 0, 256, h);
        if (b) { x.fillStyle = "#8b918f"; x.fillRect(X, 0, 256, h * b); x.fillStyle = "rgba(60,66,68,.5)"; for (let y = 6; y < h * b; y += 9) x.fillRect(X, y, 256, 2); }
        x.strokeStyle = "#1d2b28"; x.lineWidth = 20; x.strokeRect(X + 7, 7, 242, h - 14); x.fillStyle = "#1d2b28"; x.fillRect(X, h * 0.52, 256, 14);
      });
    }, false),
    spandrel: make(256, 256, (x, w, h) => {
      x.fillStyle = "#1e3630"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) { x.fillStyle = "#2f4c44"; x.fillRect(i * 16 + 3, 10, 5, h - 20); x.fillStyle = "#152b26"; x.fillRect(i * 16 + 10, 10, 4, h - 20); }
      x.fillStyle = "#243f38"; x.beginPath(); x.moveTo(104, 10); x.lineTo(152, 10); x.lineTo(152, 200); x.lineTo(128, 232); x.lineTo(104, 200); x.fill();
      for (let i = 0; i < 3; i++) { x.fillStyle = "#3d5b52"; x.fillRect(0, 160 + i * 18, w, 7); }
      x.fillStyle = "#4b665d"; x.fillRect(0, 0, w, 8);
    }, false),
    sign: make(1024, 512, (x, w, h) => { x.fillStyle = "#2b2d2f"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8d8f8e"; x.lineWidth = 6; x.strokeRect(24, 40, w - 48, h - 80); x.fillStyle = "#c9c9c3"; x.textAlign = "center"; x.font = "150px Georgia, serif"; x.fillText("UNITED STATES", w / 2, 225, 900); x.fillText("CUSTOM HOUSE", w / 2, 400, 900); }, false),
    flag: make(256, 136, (x, w, h) => { for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? "#f2efe8" : "#a62a35"; x.fillRect(0, i * h / 13, w, h / 13 + 1); } x.fillStyle = "#2c3560"; x.fillRect(0, 0, 104, h * 7 / 13); x.fillStyle = "#fff"; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) x.fillRect(8 + c * 16, 8 + r * 13, 4, 4); }, false),
    // one square of the balustrade: eight wedges pierced round a star (Steven Vance's photo, 2025-12-01)
    pierced: make(256, 256, (x, w, h) => { x.fillStyle = "#aaa396"; x.fillRect(0, 0, w, h); speck(x, w, h, 5000, 0.1); x.fillStyle = "rgba(70,64,56,.6)"; x.fillRect(0, 0, 5, h); x.fillRect(w - 5, 0, 5, h); x.globalCompositeOperation = "destination-out"; x.fillStyle = "#000"; for (let i = 0; i < 8; i++) { x.save(); x.translate(w / 2, h / 2); x.rotate(i * Math.PI / 4 + Math.PI / 8); const L = 108; x.beginPath(); x.moveTo(0, -26); x.lineTo(24, -L); x.lineTo(-24, -L); x.closePath(); x.fill(); x.restore(); } x.globalCompositeOperation = "source-over"; }),
    ground: make(512, 512, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); speck(x, w, h, 16000, 0.07); for (let i = 0; i < 14; i++) { x.fillStyle = "rgba(0,0,0,.035)"; x.beginPath(); x.ellipse(R() * w, R() * h, 20 + R() * 60, 10 + R() * 30, R() * 3, 0, 7); x.fill(); } }),
  };
}

export function buildUsCustomsHouse({ THREE, origin = US_CUSTOMS_HOUSE_CENTRE, parking = true, sunken = true } = {}) {
  const T = textures(THREE), R = seeded(1933), root = new THREE.Group(), g = new THREE.Group(); root.name = "us-customs-house";
  const [ox, oz] = shift(origin); g.position.set(ox, 0, oz); g.rotation.y = TURN; root.add(g);
  const mat = (name, o) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, vertexColors: true, ...o }); m.name = name; return m; };
  const M = {
    lime: mat("limestone", { map: T.lime || null, color: T.lime ? 0xffffff : 0xd3cbbd }), granite: mat("black granite", { map: T.granite || null, color: T.granite ? 0xffffff : 0x26282a, roughness: 0.5 }),
    glass: mat("windows", { map: T.glass || null, color: T.glass ? 0xffffff : 0x39444c, roughness: 0.5 }), spandrel: mat("spandrels", { map: T.spandrel || null, color: T.spandrel ? 0xffffff : 0x24443c, roughness: 0.6 }),
    sign: mat("entrance sign", { map: T.sign || null, roughness: 0.6 }), flag: mat("flag", { map: T.flag || null, side: THREE.DoubleSide }),
    pierced: mat("pierced balustrade", { map: T.pierced || null, alphaTest: T.pierced ? 0.5 : 0 }),
    ground: mat("paving and roof", { map: T.ground || null, roughness: 0.95 }), paint: mat("painted", {}), metal: mat("metal", { roughness: 0.5, metalness: 0.2 }), leaf: mat("leaves", { roughness: 1 }),
  };
  /* ---- one mesh per material ---- */
  const bags = {}, col = new THREE.Color();
  const bag = (m) => bags[m] || (bags[m] = { p: [], n: [], t: [], c: [], i: [] });
  const rgb = (c) => { col.set(c ?? 0xffffff); return [col.r, col.g, col.b]; };
  // a flat polygon (3 or 4 corners) facing the hint; uv: corners' uvs, or metres / size; c: one color or one per corner
  const face = (m, pts, hint, { uv = null, size = 12, c } = {}) => {
    const b = bag(m), [p, q, r] = pts, last = pts[pts.length - 1], e1 = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], e2 = [last[0] - p[0], last[1] - p[1], last[2] - p[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n); if (l < 1e-7) return; n = n.map((v) => v / l);
    const flip = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0; if (flip) n = n.map((v) => -v);
    const k = b.p.length / 3, up = Math.abs(n[1]) > 0.7, xs = Math.abs(n[0]) > Math.abs(n[2]);
    pts.forEach((v, j) => { b.p.push(...v); b.n.push(...n); b.t.push(...(uv ? uv[j] : up ? [v[0] / size, v[2] / size] : [(xs ? v[2] : v[0]) / size, v[1] / size])); b.c.push(...rgb(Array.isArray(c) ? c[j] : c)); });
    for (let j = 1; j + 1 < pts.length; j++) flip ? b.i.push(k, k + j + 1, k + j) : b.i.push(k, k + j, k + j + 1);
  };
  const box = (m, u0, u1, y0, y1, w0, w1, o = {}, skip = "") => {
    const f = (k, pts, h) => { if (!skip.includes(k)) face(m, pts, h, o); };
    f("e", [[u1, y0, w1], [u1, y0, w0], [u1, y1, w0], [u1, y1, w1]], [1, 0, 0]); f("w", [[u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0]], [-1, 0, 0]);
    f("s", [[u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1]], [0, 0, 1]); f("n", [[u1, y0, w0], [u0, y0, w0], [u0, y1, w0], [u1, y1, w0]], [0, 0, -1]);
    f("t", [[u0, y1, w1], [u1, y1, w1], [u1, y1, w0], [u0, y1, w0]], [0, 1, 0]); if (skip.includes("B")) f("b", [[u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1]], [0, -1, 0]);
  };
  const flat = (m, u0, u1, w0, w1, y, c, size = 6) => face(m, [[u0, y, w1], [u1, y, w1], [u1, y, w0], [u0, y, w0]], [0, 1, 0], { c, size });
  const geo = (m, geom, c, jitter = 0) => { const q = geom.index ? geom.toNonIndexed() : geom, b = bag(m), k = b.p.length / 3, P = q.attributes.position, N = q.attributes.normal, U = q.attributes.uv, base = rgb(c); for (let j = 0; j < P.count; j++) { const s = 1 + jitter * (((j / 3 | 0) * 7 % 11) / 11 - 0.5); b.p.push(P.getX(j), P.getY(j), P.getZ(j)); b.n.push(N.getX(j), N.getY(j), N.getZ(j)); b.t.push(U ? U.getX(j) : 0, U ? U.getY(j) : 0); b.c.push(base[0] * s, base[1] * s, base[2] * s); b.i.push(k + j); } };
  const cyl = (m, r0, r1, h, u, y, w, c, n = 10) => geo(m, new THREE.CylinderGeometry(r1, r0, h, n).translate(u, y + h / 2, w), c);

  /* ---- the four sides: s runs to the right seen from outside, out is the distance beyond the outline ---- */
  const S = {
    E: { H: HW, n: 9, at: (s, y, o) => [HU + o, y, -s], dir: [1, 0, 0], r: [0, 0, -1] }, W: { H: HW, n: 9, at: (s, y, o) => [-HU - o, y, s], dir: [-1, 0, 0], r: [0, 0, 1] },
    N: { H: HU, n: 15, at: (s, y, o) => [-s, y, -HW - o], dir: [0, 0, -1], r: [-1, 0, 0] }, S: { H: HU, n: 15, at: (s, y, o) => [s, y, HW + o], dir: [0, 0, 1], r: [1, 0, 0] },
  };
  const neg = (v) => v.map((q) => -q), UP = [0, 1, 0], DN = [0, -1, 0];
  const pane = (m, d, s0, s1, y0, y1, o, opt = {}) => face(m, [d.at(s0, y0, o), d.at(s1, y0, o), d.at(s1, y1, o), d.at(s0, y1, o)], d.dir, opt);
  const sbox = (m, d, s0, s1, y0, y1, o0, o1, opt = {}, under = true) => {   // a block standing out from a side, open at its back
    pane(m, d, s0, s1, y0, y1, o1, opt); face(m, [d.at(s0, y0, o0), d.at(s0, y0, o1), d.at(s0, y1, o1), d.at(s0, y1, o0)], neg(d.r), opt); face(m, [d.at(s1, y0, o0), d.at(s1, y0, o1), d.at(s1, y1, o1), d.at(s1, y1, o0)], d.r, opt);
    face(m, [d.at(s0, y1, o0), d.at(s1, y1, o0), d.at(s1, y1, o1), d.at(s0, y1, o1)], UP, opt); if (under) face(m, [d.at(s0, y0, o0), d.at(s1, y0, o0), d.at(s1, y0, o1), d.at(s0, y0, o1)], DN, opt);
  };
  const wall = (m, d, s0, s1, y0, y1, o, holes, depth, opt = {}) => {   // a wall with holes [s0, s1, y0, y1] and their reveals
    const cuts = [...new Set([s0, s1, ...holes.flatMap((h) => [h[0], h[1]])])].filter((v) => v >= s0 && v <= s1).sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i++) { const mid = (cuts[i] + cuts[i + 1]) / 2; let y = y0; for (const h of holes.filter((q) => q[0] < mid && q[1] > mid).sort((a, b) => a[2] - b[2])) { if (h[2] > y) pane(m, d, cuts[i], cuts[i + 1], y, h[2], o, opt); y = h[3]; } if (y < y1) pane(m, d, cuts[i], cuts[i + 1], y, y1, o, opt); }
    for (const [a, b, c, e] of holes) { const q = o - depth, dark = { c: 0xcfcac2 };
      face(m, [d.at(a, c, q), d.at(a, c, o), d.at(a, e, o), d.at(a, e, q)], d.r, dark); face(m, [d.at(b, c, q), d.at(b, c, o), d.at(b, e, o), d.at(b, e, q)], neg(d.r), dark);
      face(m, [d.at(a, c, q), d.at(b, c, q), d.at(b, c, o), d.at(a, c, o)], UP, dark); face(m, [d.at(a, e, q), d.at(b, e, q), d.at(b, e, o), d.at(a, e, o)], DN, dark); }
  };
  const windowAt = (d, c, y0, y1, o, w = WIN) => { const k = [0, 0, 0, 1, 2, 3, 3][(R() * 7) | 0] / 4, t = 0.86 + R() * 0.2; pane("glass", d, c - w / 2, c + w / 2, y0, y1, o, { uv: [[k, 0], [k + 0.25, 0], [k + 0.25, 1], [k, 1]], c: new THREE.Color(t, t, t) }); };
  const wave = (d, s0, s1, y, o, th = 0.13) => { const n = Math.max(2, Math.round((s1 - s0) / 0.3)), f = (i) => y + 0.05 * Math.sin((s0 + (s1 - s0) * i / n) * 4.2); for (let i = 0; i < n; i++) { const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, p = f(i), q = f(i + 1); face("lime", [d.at(a, p, o + 0.08), d.at(b, q, o + 0.08), d.at(b, q + th, o + 0.08), d.at(a, p + th, o + 0.08)], d.dir); face("lime", [d.at(a, p + th, o), d.at(b, q + th, o), d.at(b, q + th, o + 0.08), d.at(a, p + th, o + 0.08)], UP); face("lime", [d.at(a, p, o), d.at(b, q, o), d.at(b, q, o + 0.08), d.at(a, p, o + 0.08)], DN, { c: 0x8f877b }); } };

  const lot = sunken ? -5.1 : 0.02, lawn = sunken ? -2.7 : 0.03, lot2 = sunken ? -2.65 : 0.02;
  const SILL = [5.75, 9.6, 13.47, 17.34, 21.21, 25.08, 29.56, 33.43, 37.3], WH = 2.3, SET = 5.56, WT = 1.56, PE = 46.8, PC = 47.4, ROOF = 45.65, OE = -0.3, OC = -0.5;
  const grime = { c: [0xffffff, 0xffffff, 0xc9c4bb, 0xc9c4bb] };
  for (const key of ["E", "N", "W", "S"]) {
    const d = S[key], H = d.H, Hc = (d.n - 1) / 2 * PITCH + 1.4, pair = [H - 4.95, H - 3.24], foot = key === "E" ? 0 : key === "N" ? Math.min(0, lawn) : parking ? Math.min(0, lot) : 0;
    // the middle: tall slots for floors 2-10, punched windows on 11
    const cols = Array.from({ length: d.n }, (_, i) => (i - (d.n - 1) / 2) * PITCH), a = WIN / 2;
    wall("lime", d, -Hc, Hc, SET, 45.9, OC, [...cols.map((c) => [c - a, c + a, SILL[0], SILL[8] + WH]), ...cols.map((c) => [c - a, c + a, 41.35, 43.6])], 0.42);
    pane("lime", d, -Hc, Hc, 45.9, PC, OC, grime);
    const slot = (c, sills, top, o) => { sills.forEach((y, i) => { windowAt(d, c, y, y + WH, o); if (i + 1 < sills.length) { const y1 = sills[i + 1]; pane("spandrel", d, c - a, c + a, y + WH, y1 - 0.1, o + 0.1, { uv: [[0, 0], [1, 0], [1, 1], [0, 1]] }); face("spandrel", [d.at(c - a, y + WH, o), d.at(c + a, y + WH, o), d.at(c + a, y + WH, o + 0.1), d.at(c - a, y + WH, o + 0.1)], DN, { uv: [[0, 0], [1, 0], [1, .1], [0, .1]] }); sbox("metal", d, c - a, c + a, y1 - 0.1, y1, o, o + 0.18, { c: 0x9aa39c }); } }); };
    for (const c of cols) { slot(c, SILL, 0, OC - 0.4); windowAt(d, c, 41.35, 43.6, OC - 0.4); sbox("lime", d, c - a - 0.08, c + a + 0.08, 41.2, 41.35, OC, OC + 0.07); }
    // the end bays, 0.2 m proud
    for (const e of [-1, 1]) {
      const lo = e < 0 ? -(H + OE) : Hc, hi = e < 0 ? -Hc : H + OE, cs = pair.map((p) => p * e), mid = (cs[0] + cs[1]) / 2;
      wall("lime", d, lo, hi, SET, 45.0, OE, cs.map((c) => [c - a, c + a, SILL[0], 43.6]), 0.42); pane("lime", d, lo, hi, 45.0, PE, OE, grime);
      for (const c of cs) slot(c, [...SILL, 41.35], 0, OE - 0.4);
      face("lime", [d.at(e * Hc, SET, OC), d.at(e * Hc, SET, OE), d.at(e * Hc, PE, OE), d.at(e * Hc, PE, OC)], e > 0 ? neg(d.r) : d.r);
      face("lime", [d.at(e * Hc, PE, OE), d.at(e * (H + OE), PE, OE), d.at(e * (H - 0.9), PE, -0.9), d.at(e * Hc, PE, -0.9)], UP, { c: 0xbdb7ac });
      face("lime", [d.at(e * Hc, ROOF, -0.9), d.at(e * (H - 0.9), ROOF, -0.9), d.at(e * (H - 0.9), PE, -0.9), d.at(e * Hc, PE, -0.9)], neg(d.dir));
      face("lime", [d.at(e * Hc, PE, OC), d.at(e * Hc, PC, OC), d.at(e * Hc, PC, -0.9), d.at(e * Hc, PE, -0.9)], e > 0 ? d.r : neg(d.r));
      for (let i = 0; i < 4; i++) { const y = 45.05 + i * 0.36; wave(d, lo + 0.25, mid - 1.75, y, OE); wave(d, mid + 1.75, hi - 0.25, y, OE); }
      // the eagle: body, head, stepped wings, tail and legs in relief, its head just over the parapet
      const at = (s0, s1, y0, y1, o) => sbox("lime", d, mid + s0, mid + s1, y0, y1, OE, OE + o, { c: 0xe2dccf });
      at(-0.42, 0.42, 44.75, 46.35, 0.34); at(-0.24, 0.24, 46.35, 46.98, 0.38); at(-0.42, -0.24, 46.55, 46.75, 0.3); at(-0.34, -0.08, 44.2, 44.75, 0.26); at(0.08, 0.34, 44.2, 44.75, 0.26);
      for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const s0 = 0.44 + i * 0.19, y1 = 46.45 + Math.min(i, 4) * 0.08, y0 = 44.45 + i * 0.2; at(q > 0 ? s0 : -s0 - 0.17, q > 0 ? s0 + 0.17 : -s0, y0, y1, 0.24 - i * 0.02); }
    }
    // the middle parapet: top, back, and the frieze of three wavy bands with blocks
    face("lime", [d.at(-Hc, PC, OC), d.at(Hc, PC, OC), d.at(Hc, PC, -0.9), d.at(-Hc, PC, -0.9)], UP, { c: 0xbdb7ac });
    pane("lime", { ...d, dir: neg(d.dir) }, -Hc, Hc, ROOF, PC, -0.9);
    for (let i = 0; i < d.n; i++) { const c = cols[i]; sbox("lime", d, c - 0.24, c + 0.24, 46.4, 47.3, OC, OC + 0.16); for (const y of [46.65, 47.05]) { const q = 0.12, o = OC + 0.175; face("lime", [d.at(c - q, y, o), d.at(c, y - q, o), d.at(c + q, y, o), d.at(c, y + q, o)], d.dir, { c: 0x8f877b }); }
      for (let k = 0; k < 3; k++) { const y = 46.5 + k * 0.26; if (i + 1 < d.n) wave(d, c + 0.26, c + PITCH - 0.26, y, OC); if (!i) wave(d, -Hc + 0.1, c - 0.26, y, OC); if (i === d.n - 1) wave(d, c + 0.26, Hc - 0.1, y, OC); } }
    // the first floor, out to the outline, its ledge, and the granite below
    const ends = [-H + 3.12, -H + 5.1, H - 5.1, H - 3.12], first = key === "E" ? [-9.4, -7.4, -5.4, 5.4, 7.4, 9.4] : Array.from({ length: d.n / 3 }, (_, i) => (i - (d.n / 3 - 1) / 2) * 7.35).flatMap((c) => [c - 2, c, c + 2]);
    const f1 = [...first, ...ends];
    pane("lime", d, -H, H, 4.5, SET, 0, { c: [0xffffff, 0xffffff, 0xa59c8f, 0xa59c8f] }); wall("lime", d, -H, H, WT, 4.5, 0, f1.map((c) => [c - 0.68, c + 0.68, 1.62, 3.86]), 0.35); for (const c of f1) windowAt(d, c, 1.62, 3.86, -0.33, 1.36);
    face("lime", [d.at(-H, SET, 0), d.at(H, SET, 0), d.at(H - 0.6, SET, -0.6), d.at(-H + 0.6, SET, -0.6)], UP, { c: 0xb9b2a6 });
    const G = 0.1; face("granite", [d.at(-H, WT, 0), d.at(H, WT, 0), d.at(H + G, WT, G), d.at(-H - G, WT, G)], UP);
    const bh = key === "N" && sunken ? f1.map((c) => [c - 0.68, c + 0.68, -1.95, 0.35]) : [], bays = key === "S" && sunken && parking ? [[-11.6, -7.4], [-6.2, -2], [-0.8, 3.4], [4.6, 8.8], [11.4, 13.8]].map(([p, q], i) => [p, q, i < 4 ? lot + 0.02 : lot + 1.1, i < 4 ? lot + 4.2 : lot + 3.6]) : [];
    const door = key === "W" && sunken && parking ? [[-14.3, -12.3, lot + 0.75, lot + 3.15], [11, 12.1, lot + 0.02, lot + 2.2]] : [];
    wall("granite", d, -H - G, H + G, foot, WT, G, [...bh, ...bays, ...door], 0.4, { size: 6 });
    for (const h of bh) windowAt(d, (h[0] + h[1]) / 2, h[2], h[3], G - 0.38, 1.36);
    for (const h of bays) { pane("paint", d, ...h, G - 0.38, { c: 0x7e837f }); for (let y = h[2] + 0.35; y < h[3] - 0.1; y += 0.35) pane("paint", d, h[0], h[1], y, y + 0.05, G - 0.36, { c: 0x5a5f5c }); }
    for (const [i, h] of door.entries()) pane("metal", d, ...h, G - 0.38, { c: i ? 0x6a6f6d : 0x3b4448 });
  }
  /* ---- the Canal St entrance ---- */
  {
    const d = S.E, gr = { size: 6 };
    [[4.25, 4.75, 0.3], [3.85, 4.95, 0.45], [3.45, 5.12, 0.6], [3.05, 5.28, 0.75]].forEach(([s, y, o], i, all) => { const s1 = i + 1 < 4 ? all[i + 1][0] : 2.65; for (const q of [-1, 1]) sbox("granite", d, q > 0 ? s1 : -s, q > 0 ? s : -s1, 0, y, 0, o, gr, false); });
    for (const q of [-1, 1]) {
      const c = q * 2.2; sbox("granite", d, c - 0.45, c + 0.45, 0, 5.65, 0, 0.9, gr, false); for (let i = -1; i < 2; i++) sbox("granite", d, c + i * 0.28 - 0.08, c + i * 0.28 + 0.08, 0.1, 4.95, 0.9, 1.0, { size: 6, c: 0xffffff });
      for (let i = 0; i < 3; i++) sbox("granite", d, c - 0.46, c + 0.46, 5.02 + i * 0.2, 5.13 + i * 0.2, 0.9, 1.04, gr);
      const p = q * 2.72; sbox("granite", d, p - 0.65, p + 0.65, 0.05, 0.36, 0.91, 2.35, gr, false); sbox("granite", d, p - 0.42, p + 0.42, 0.36, 2.1, 1.05, 2.0, gr, false); for (let i = -2; i < 3; i++) sbox("granite", d, p + i * 0.17 - 0.05, p + i * 0.17 + 0.05, 0.42, 2.02, 2.0, 2.06, gr);
      cyl("metal", 0.27, 0.27, 0.1, HU + 1.53, 2.1, -p, 0xb9bcb8); cyl("paint", 0.22, 0.22, 0.6, HU + 1.53, 2.2, -p, 0xf3ead2); cyl("metal", 0.27, 0.24, 0.1, HU + 1.53, 2.8, -p, 0xb9bcb8);
    }
    sbox("granite", d, -1.75, 1.75, 3.95, 5.55, 0, 0.82, gr); pane("sign", d, -1.6, 1.6, 4.12, 5.42, 0.84, { uv: [[0, 0], [1, 0], [1, 1], [0, 1]] });
    pane("glass", d, -1.75, 1.75, 0.05, 3.95, 0.35, { uv: [[.05, .1], [.2, .1], [.2, .45], [.05, .45]] });
    for (const s of [-1.75, -0.62, 0.55, 1.67]) sbox("metal", d, s, s + 0.08, 0.05, 3.95, 0.35, 0.45, { c: 0xb9bdbb }); for (const y of [0.05, 2.3, 3.85]) sbox("metal", d, -1.67, 1.67, y, y + 0.1, 0.35, 0.43, { c: 0xb9bdbb });
  }
  /* ---- roof ---- */
  const white = 0xe4e4de; flat("ground", -HU + 0.9, HU - 0.9, -HW + 0.9, HW - 0.9, ROOF, white);
  const house = (u0, u1, w0, w1, y0, y1) => { box("ground", u0, u1, y0, y1, w0, w1, { c: 0xc4bbab, size: 6 }, "t"); box("metal", u0 - 0.1, u1 + 0.1, y1, y1 + 0.18, w0 - 0.1, w1 + 0.1, { c: 0xa9aca8 }, "t"); flat("ground", u0 - 0.1, u1 + 0.1, w0 - 0.1, w1 + 0.1, y1 + 0.18, white); };
  house(-18.9, 19, -3.4, 12.3, ROOF, 51.45); house(-3.6, 14.7, -3.2, 5.2, 51.63, 57.85); house(-12.3, -4.7, -2.4, 4.6, 51.63, 53.6); house(8.2, 14, -5.2, -3.6, ROOF, 50.2);
  for (const u of [-15, -8, 3, 10]) for (let i = 0; i < 7; i++) box("metal", u, u + 2.6, 47.6 + i * 0.3, 47.75 + i * 0.3, 12.3, 12.42, { c: 0x6f7672 });
  for (const u of [0, 5, 10]) for (let i = 0; i < 6; i++) box("metal", u, u + 2.2, 53.6 + i * 0.3, 53.75 + i * 0.3, 5.2, 5.32, { c: 0x6f7672 });
  const fan = (u, w, y, r) => { cyl("metal", r, r, 0.5, u, y, w, 0x8d938f, 18); geo("paint", new THREE.CircleGeometry(r * 0.92, 18).rotateX(-Math.PI / 2).translate(u, y + 0.52, w), 0x24282a); for (let i = 0; i < 6; i++) geo("metal", new THREE.BoxGeometry(r * 0.85, 0.04, r * 0.26).rotateX(0.25).translate(r * 0.46, 0, 0).rotateY(i * Math.PI / 3 + 0.3).translate(u, y + 0.62, w), 0xa3a8a4); cyl("metal", 0.2, 0.2, 0.25, u, y + 0.52, w, 0x5d6260, 8); };
  const plant = (u0, u1, w0, w1, y1, fans) => { for (const u of [u0 + 0.2, u1 - 0.4]) for (const w of [w0 + 0.2, w1 - 0.4]) box("metal", u, u + 0.2, ROOF, ROOF + 0.8, w, w + 0.2, { c: 0x555a58 }); box("metal", u0, u1, ROOF + 0.8, y1, w0, w1, { c: 0xb3b7b1 }, "B"); for (let y = ROOF + 1.2; y < y1 - 0.4; y += 0.45) { box("metal", u0 - 0.06, u1 + 0.06, y, y + 0.1, w0 - 0.06, w1 + 0.06, { c: 0x868c88 }, "B"); } fans.forEach(([u, w, r]) => fan(u, w, y1, r)); };
  plant(-11.4, -4.2, -15.7, -9.2, 49.6, [[-9.6, -12.4, 1.55], [-6, -12.4, 1.55]]); plant(-16.4, -13.2, -15.4, -10, 48.7, [[-14.8, -13.9, 1.05], [-14.8, -11.4, 1.05]]); plant(-9.2, -6.9, -8, -5.8, 48.2, [[-8.05, -6.9, 0.8]]);
  for (const [u0, u1, w0, w1] of [[-13, -12.5, -9.9, -3.4], [-12, -11.6, -9.2, -3.4], [-6.4, -6, -9.2, -8]]) box("metal", u0, u1, ROOF + 0.5, ROOF + 0.9, w0, w1, { c: 0x9ea39f }, "B");
  for (const [u, w] of [[-22, 6], [-21, 14], [-5, 15.4], [6, 15], [14, 14.8], [22.5, 4], [2, -10], [12, -12], [21.5, -9]]) { box("metal", u - 0.45, u + 0.45, ROOF, ROOF + 0.7, w - 0.45, w + 0.45, { c: 0xa5aaa5 }); cyl("metal", 0.35, 0.45, 0.3, u, ROOF + 0.7, w, 0x7c827e, 8); }
  for (const [u, w] of [[-1, 0], [6.5, 1.5], [11, 3]]) box("metal", u, u + 1.4, 58.03, 58.8, w, w + 1, { c: 0x9ea39f });
  for (const w of [-14.6, 14.6]) { cyl("metal", 0.09, 0.05, 9, HU - 1.4, ROOF, w, 0xd9dcd8, 8); if (w < 0) face("flag", [[HU - 1.35, 52.7, w], [HU + 1.1, 52.35, w + 0.5], [HU + 1.1, 53.75, w + 0.5], [HU - 1.35, 54.3, w]], [0, 0, 1], { uv: [[0, 0], [1, 0], [1, 1], [0, 1]] }); }

  /* ---- grounds ---- */
  const conc = 0xc3bfb5, asph = 0x4b4d4e, dirt = 0x5c5040, turf = 0x6c8450, E1 = 32.8;
  const wallFace = (a, b, y0, y1, hint, c = 0xaaa69c, m = "ground") => y1 > y0 && face(m, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], hint, { c, size: 6 });
  const slope = (u0, u1, w0, w1, ys, c, m = "ground") => face(m, [[u0, ys[0], w1], [u1, ys[1], w1], [u1, ys[2], w0], [u0, ys[3], w0]], UP, { c, size: 6 });   // ys: sw, se, ne, nw
  const top = 0.06;
  flat("ground", E1, 39, -36.7, 70.5, top, conc); flat("ground", HU + 0.1, E1, -HW, HW, top, 0xb5a993); for (let w = -36; w < 70; w += 3) flat("paint", E1 + 0.4, 38.9, w, w + 0.05, top + 0.015, 0x8f8b82); for (let w = -18; w < 18.6; w += 1.5) flat("paint", HU + 2.5, E1, w, w + 0.04, top + 0.015, 0x8a7f6c);
  // Harrison St falls 3 m from Canal St to Clinton St, and its walk with it (2022 LiDAR along the street); sunken: false keeps both walks level
  const FALL = [[-66.8, -2.95], [-54, -2.55], [-40, -2.15], [-8, -1.35], [23, -0.55], [39, 0]], fall = (u) => { if (!sunken) return top; for (let i = 1; i < FALL.length; i++) if (u <= FALL[i][0]) return top + FALL[i - 1][1] + (FALL[i][1] - FALL[i - 1][1]) * Math.max(0, u - FALL[i - 1][0]) / (FALL[i][0] - FALL[i - 1][0]); return top; }, low = sunken ? top - 2.95 : top;
  for (let i = 1; i < FALL.length; i++) { const a = FALL[i - 1][0], b = FALL[i][0]; slope(a, b, -40.4, -36.86, [fall(a), fall(b), fall(b), fall(a)], conc); if (sunken && b > -28) face("ground", [[Math.max(a, -28), fall(Math.max(a, -28)), -36.87], [b, fall(b), -36.87], [b, top, -36.87], [Math.max(a, -28), top, -36.87]], [0, 0, -1], { c: 0xaaa69c, size: 6 }); }
  flat("ground", -66.8, -63.45, -36.86, 29, low, conc); flat("ground", -66.8, -63.45, 34, 38, low, conc);
  for (let u = -66; u < 39; u += 1.8) face("paint", [[u, fall(u) + 0.015, -36.9], [u + 0.05, fall(u) + 0.015, -36.9], [u + 0.05, fall(u) + 0.015, -40.3], [u, fall(u) + 0.015, -40.3]], UP, { c: 0x8f8b82 }); for (let w = -35; w < 28; w += 1.8) flat("paint", -66.7, -63.5, w, w + 0.05, low + 0.015, 0x8f8b82);
  box("ground", 39, 39.2, -0.05, top, -36.7, 70.5, { c: 0xa9a59b });
  // the pierced concrete balustrade along a line at y = 0
  const balustrade = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 2.4), X = Math.abs(b[0] - a[0]) > 1; const seg = (t0, t1, y0, y1, th, c) => { const u0 = a[0] + (b[0] - a[0]) * t0, u1 = a[0] + (b[0] - a[0]) * t1, w0 = a[1] + (b[1] - a[1]) * t0, w1 = a[1] + (b[1] - a[1]) * t1; box("ground", Math.min(u0, u1) - (X ? 0 : th), Math.max(u0, u1) + (X ? 0 : th), y0, y1, Math.min(w0, w1) - (X ? th : 0), Math.max(w0, w1) + (X ? th : 0), { c, size: 6 }, "B"); };
    seg(0, 1, 0, 0.26, 0.15, 0xa8a194); seg(0, 1, 0.98, 1.16, 0.19, 0xb3ac9f);
    const N = Math.max(1, Math.round(L / 5.1)), bay = L / N, h = 0.26 / L; for (let i = 0; i <= N; i++) seg(Math.max(0, i / N - h), Math.min(1, i / N + h), 0.26, 0.98, 0.17, 0xada699);
    for (let i = 0; i < N; i++) { const n = Math.round((bay - 0.52) / 0.74), P = (t, y, o) => [a[0] + (b[0] - a[0]) * t + (X ? 0 : o), y, a[1] + (b[1] - a[1]) * t + (X ? o : 0)], t0 = i / N + h, t1 = (i + 1) / N - h; for (const o of [-0.06, 0.06]) face("pierced", [P(t0, 0.26, o), P(t1, 0.26, o), P(t1, 0.98, o), P(t0, 0.98, o)], X ? [0, 0, o] : [o, 0, 0], { uv: [[0, 0], [n, 0], [n, 1], [0, 1]] }); } };
  // the north playground
  const LW = -28, NW = -36.5, west0 = parking ? LW : -HU;
  flat("ground", LW, E1, NW, -HW - 0.1, lawn, turf); wallFace([LW, NW], [E1, NW], lawn, 0, [0, 0, 1]); wallFace([E1, NW], [E1, -HW], lawn, top, [-1, 0, 0]); wallFace([HU + 0.1, -HW], [E1, -HW], lawn, top, [0, 0, -1]);
  balustrade([parking ? -63.3 : LW, -36.7], [E1, -36.7]); balustrade([E1 + 0.1, -36.5], [E1 + 0.1, -HW - 0.2]);
  flat("ground", -4, 12, -33, -23, lawn + 0.04, 0xb0553f); flat("ground", 13, 21, -31, -24, lawn + 0.04, 0x4c7a8c); flat("ground", -27, E1 - 1, -21.6, -20.1, lawn + 0.05, conc);
  const tent = (u, w, r, y0, y1, c) => { for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box("paint", u + p * r * 0.85 - 0.06, u + p * r * 0.85 + 0.06, lawn, lawn + y0 + 0.15, w + q * r * 0.85 - 0.06, w + q * r * 0.85 + 0.06, { c: 0x8a5a3a }); const K = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([p, q]) => [u + p, lawn + y0, w + q]), Z = [u, lawn + y1, w]; for (let i = 0; i < 4; i++) { const A = K[i], B = K[(i + 1) % 4], n = [(A[0] + B[0]) / 2 - u, 1, (A[2] + B[2]) / 2 - w]; face("paint", [A, B, Z], n, { c }); face("paint", [A, B, Z].map((v) => [v[0], v[1] - 0.05, v[2]]), n.map((v) => -v), { c }); } };
  tent(-0.5, -29.5, 3.1, 2.9, 4.4, 0x2f6b55); tent(10.5, -28.5, 1.7, 1.5, 2.9, 0x2a5a9c);
  for (const [p, y] of [[[[-9.5, -32], [-4.5, -33.5], [-5, -27.5]], [3.2, 4.6, 3.4]], [[[-10, -26.5], [-4.5, -25.5], [-7, -30.5]], [4.3, 3, 3.6]]]) { const V = p.map(([u, w], i) => [u, lawn + y[i], w]); face("paint", V, UP, { c: 0x2f66ad }); face("paint", V.map((v) => [v[0], v[1] - 0.05, v[2]]), DN, { c: 0x24508a }); p.forEach(([u, w], i) => cyl("paint", 0.06, 0.06, y[i], u, lawn, w, 0x8a8f8c, 6)); }
  box("paint", 16.2, 18, lawn + 0.04, lawn + 1.3, -29.5, -28, { c: 0x8c4b35 }); for (const q of [-1, 1]) face("paint", [[15.9, lawn + 1.3, -28.75 + q], [18.3, lawn + 1.3, -28.75 + q], [18.3, lawn + 2.1, -28.75], [15.9, lawn + 2.1, -28.75]], [0, 1, q], { c: 0x3c7a52 });
  for (let u = -11; u < 22; u += 0.35) box("paint", u, u + 0.12, lawn, lawn + 1.05, -22.6, -22.55, { c: (u + 11) % 4.2 < 0.7 ? 0x2f6b55 : 0xe4e2da }); for (const y of [0.3, 0.8]) box("paint", -11, 22, lawn + y, lawn + y + 0.07, -22.54, -22.5, { c: 0xe4e2da }, "B");
  // plants
  const greens = [0x5f7c3c, 0x6d8a45, 0x557239, 0x7a944f];
  const blob = (u, y, w, r, c, det = 1, sq = 0.8) => { const q = new THREE.IcosahedronGeometry(r, det), P = q.attributes.position; for (let i = 0; i < P.count; i++) { const v = [P.getX(i), P.getY(i), P.getZ(i)], k = 1 + 0.16 * Math.sin(v[0] * 5.1 / r + u) * Math.cos(v[2] * 4.3 / r + w) + 0.1 * Math.sin(v[1] * 7 / r); P.setXYZ(i, v[0] * k, v[1] * k * sq, v[2] * k); } for (let i = 0; i < P.count; i++) { const l = Math.hypot(P.getX(i), P.getY(i), P.getZ(i)); q.attributes.normal.setXYZ(i, P.getX(i) / l, P.getY(i) / l, P.getZ(i) / l); } geo("leaf", q.rotateY(R() * 6).translate(u, y, w), c, 0.35); };
  const tree = (u, w, y, h, r) => { const c = greens[(R() * 4) | 0]; cyl("paint", 0.09 + h * 0.012, 0.07, h * 0.6, u, y, w, 0x6b5a48, 6); blob(u, y + h * 0.68, w, r, c); for (let i = 0; i < 3; i++) { const a = i * 2.1 + R(), q = r * 0.62; blob(u + Math.cos(a) * r * 0.62, y + h * (0.55 + R() * 0.22), w + Math.sin(a) * r * 0.62, q, greens[(R() * 4) | 0]); } };
  const shrubs = (u0, u1, w0, w1, n, y) => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, long = u1 - u0 > w1 - w0, u = long ? u0 + (u1 - u0) * t : u0 + (u1 - u0) * R(), w = long ? w0 + (w1 - w0) * R() : w0 + (w1 - w0) * t; blob(u, y(u, w) + 0.3, w, 0.5 + R() * 0.35, greens[(R() * 4) | 0], 0, 0.85); } };
  for (let i = 0; i < 6; i++) geo("leaf", new THREE.ConeGeometry(2.3 - i * 0.34, 2, 9).translate(4.5, lawn + 1.6 + i * 1.05, -34), i % 2 ? 0x3c5a41 : 0x35513b, 0.3); cyl("paint", 0.16, 0.12, 1.2, 4.5, lawn, -34, 0x5e4c3c, 6);
  for (const [u, w, h, r] of [[-20, -30, 10.5, 3.6], [-14.5, -32.5, 11.5, 3.8], [-14, -26.5, 9, 3], [23.5, -28.5, 9.5, 3.6], [29, -33, 6, 2], [16, -34.5, 5, 1.5]]) tree(u, w, lawn, h, r);
  shrubs(-24, 24, -19.9, -19.5, 22, () => lawn); shrubs(-26, 31, -35.8, -35, 24, () => lawn);
  // the plaza: planters with grasses, benches, bike racks, bollards
  for (const w of [-11.2, 11.2]) {
    box("granite", 28.3, 31.1, top, 0.5, w - 4.2, w + 4.2, { size: 6 }, "t"); face("granite", [[28.3, 0.5, w + 4.2], [31.1, 0.5, w + 4.2], [31.1, 0.5, w - 4.2], [28.3, 0.5, w - 4.2]], UP, { size: 6 }); flat("ground", 28.6, 30.8, w - 3.9, w + 3.9, 0.53, dirt);
    for (let i = 0; i < 26; i++) { const u = 28.9 + R() * 1.6, v = w - 3.5 + i * 0.28; const c = i % 3 ? 0xb39b62 : 0x8f9a55; blob(u, 0.58, v, 0.27, c, 0, 0.7); for (let k = 0; k < 7; k++) { const a = k * 0.9 + i, t = 0.25 + (k % 3) * 0.12; geo("leaf", new THREE.ConeGeometry(0.035, 0.75, 3, 1, true).translate(0, 0.37, 0).rotateX(t).rotateY(a).translate(u, 0.55, v), c, 0.3); } }
    for (const q of [-5.6, 5.6]) { box("granite", 28.7, 30.7, 0.45, 0.6, w + q - 0.3, w + q + 0.3, { size: 6 }, "B"); for (const u of [28.9, 30.2]) box("granite", u, u + 0.3, top, 0.45, w + q - 0.22, w + q + 0.22, { size: 6 }, "t"); }
  }
  for (const w of [-22, -24, -26, -28]) { for (const q of [0, 0.7]) box("metal", 34.4, 34.47, top, 0.9, w + q, w + q + 0.07, { c: 0x4a4f4d }); box("metal", 34.4, 34.47, 0.9, 0.97, w, w + 0.77, { c: 0x4a4f4d }, "B"); }
  for (const w of [-30, 0.5, 33, 62]) { cyl("metal", 0.12, 0.08, 9, 38.3, top, w, 0x2f3432, 8); box("metal", 36.6, 38.3, 9, 9.1, w - 0.05, w + 0.05, { c: 0x2f3432 }, "B"); box("metal", 36.1, 36.9, 8.85, 9.02, w - 0.16, w + 0.16, { c: 0x2f3432 }, "B"); }

  if (parking) {
    const D1 = [29, 34], W0 = -63.3, WB = -59.7, line = (u0, u1, w0, w1, y) => flat("paint", u0, u1, w0, w1, y + 0.025, 0xd8d6cc);
    flat("ground", WB, LW, -31.5, 27, lot, asph); flat("ground", LW, -HU - 0.1, -HW - 0.1, 27, lot, asph); flat("ground", -HU - 0.1, E1, HW + 0.1, 27, lot, asph); flat("ground", -41, E1, 27, 34, lot, asph);
    slope(W0, -41, D1[0], D1[1], [0, lot, lot, 0], asph);
    // walls and beds round the west lot
    slope(W0, WB, -31.5, 27, [0, lot + 0.9, lot + 0.9, 0], dirt); wallFace([WB, -31.5], [WB, 27], lot, lot + 0.9, [1, 0, 0]);
    face("ground", [[W0, 0, -36.5], [LW, 0, -36.5], [LW, lot + 0.9, -31.5], [WB, lot + 0.9, -31.5]], UP, { c: dirt, size: 6 }); face("ground", [[W0, 0, -36.5], [WB, lot + 0.9, -31.5], [W0, 0, -31.5]], UP, { c: dirt, size: 6 }); wallFace([WB, -31.5], [LW, -31.5], lot, lot + 0.9, [0, 0, 1]);
    wallFace([LW, -31.5], [LW, -HW], lot, lawn, [-1, 0, 0]); wallFace([LW, -HW - 0.1], [-HU, -HW - 0.1], lot, lawn, [0, 0, 1]); face("ground", [[LW, lot + 0.9, -31.5], [LW, 0, -36.5], [LW, lawn, -36.5], [LW, lawn, -31.5]], [-1, 0, 0], { c: 0xaaa69c });
    face("ground", [[LW, lot + 0.9, -31.5], [LW, lawn, -31.5], [LW, lawn, -34.2]], [1, 0, 0], { c: 0xaaa69c });
    const rampY = (u) => lot * (u - W0) / (-41 - W0);
    face("ground", [[W0, 0, 27], [WB, lot + 0.9, 27], [-41, lot, 27], [-41, lot, 29], [W0, 0, 29]].slice(0, 4), UP, { c: dirt, size: 6 }); face("ground", [[W0, 0, 27], [-41, lot, 29], [W0, 0, 29]], UP, { c: dirt, size: 6 });
    if (sunken) { face("ground", [[W0, 0, 34], [-41, 0, 34], [-41, lot, 34]], [0, 0, -1], { c: 0xaaa69c }); }
    // the bed between the apron and the upper lot
    wallFace([-41, 34], [E1, 34], lot, lot + 0.9, [0, 0, -1]); slope(-41, E1, 34, 38.5, [lot2 + 0.15, lot2 + 0.15, lot + 0.9, lot + 0.9], dirt); wallFace([-41, 34], [-41, 38.5], lot, 0, [1, 0, 0]);
    // the south lot and its drive
    flat("ground", -39, E1, 38.5, 69, lot2, asph); slope(W0, -39, 62, 68, [0, lot2, lot2, 0], asph); wallFace([-41, 38.5], [-39, 38.5], lot2, 0, [0, 0, 1]); wallFace([-39, 38.5], [-39, 62], lot2, 0, [1, 0, 0]); wallFace([-39, 68], [-39, 69], lot2, 0, [1, 0, 0]);
    if (sunken) { face("ground", [[W0, 0, 62], [-39, 0, 62], [-39, lot2, 62]], [0, 0, 1], { c: 0xaaa69c }); face("ground", [[W0, 0, 68], [-39, 0, 68], [-39, lot2, 68]], [0, 0, -1], { c: 0xaaa69c }); }
    slope(-39, E1, 69, 70.5, [0, 0, lot2 + 0.5, lot2 + 0.5], dirt); wallFace([-39, 69], [E1, 69], lot2, lot2 + 0.5, [0, 0, -1]);
    wallFace([E1, HW], [E1, 38.5], lot, top, [-1, 0, 0]); wallFace([E1, 38.5], [E1, 70.5], lot2, top, [-1, 0, 0]); wallFace([HU + 0.1, HW], [E1, HW], lot, top, [0, 0, 1]); balustrade([E1 + 0.1, HW + 0.2], [E1 + 0.1, 70.3]);
    // Clinton St's low green fence
    const fence = (w0, w1) => { box("paint", W0 - 0.03, W0 + 0.03, 0.95, 1.02, w0, w1, { c: 0x2f5a47 }, "B"); box("paint", W0 - 0.03, W0 + 0.03, 0.15, 0.2, w0, w1, { c: 0x2f5a47 }, "B"); for (let w = w0; w <= w1; w += 0.5) box("paint", W0 - 0.02, W0 + 0.02, 0, 0.95, w, w + 0.04, { c: 0x2f5a47 }); }; fence(-36.4, 28.8);
    // the west entrance: granite surround, sign panel, lanterns, ramp with a green rail
    if (sunken) { const d = S.W; sbox("granite", d, -14.9, -14.3, lot, lot + 3.9, 0.1, 0.6, { size: 6 }, false); sbox("granite", d, -12.3, -11.7, lot, lot + 3.9, 0.1, 0.6, { size: 6 }, false); sbox("granite", d, -14.3, -12.3, lot + 3.15, lot + 3.9, 0.1, 0.45, { size: 6 }); pane("sign", d, -14.1, -12.5, lot + 3.2, lot + 3.85, 0.47, { uv: [[0, 0], [1, 0], [1, 1], [0, 1]] });
      for (const s of [-14.6, -12]) sbox("paint", d, s - 0.12, s + 0.12, lot + 2.2, lot + 2.7, 0.6, 0.85, { c: 0xf3ead2 });
      sbox("ground", d, -14.3, -11.6, lot, lot + 0.75, 0.62, 2.1, { c: conc }, false); const f = (s) => lot + 0.75 * (1 - (s + 11.6) / 9), A = d.at(-11.6, lot + 0.75, 0.1), B = d.at(-11.6, lot + 0.75, 2.1), C = d.at(-2.6, lot + 0.03, 2.1), Q = d.at(-2.6, lot + 0.03, 0.1); face("ground", [A, B, C, Q], UP, { c: conc }); face("granite", [B, C, d.at(-11.6, lot, 2.1)], d.dir, { size: 6 });
      for (let s = -11.6; s < -2.7; s += 0.45) sbox("paint", d, s, s + 0.04, f(s), f(s) + 0.95, 2.02, 2.07, { c: 0x2f5a47 }); face("paint", [d.at(-11.6, lot + 1.7, 2.08), d.at(-2.6, lot + 0.95, 2.08), d.at(-2.6, lot + 1.02, 2.08), d.at(-11.6, lot + 1.77, 2.08)], d.dir, { c: 0x2f5a47 }); }
    // stalls and cars (2025 aerial; which stalls are full is invented)
    const hues = [0xd9dad8, 0x2b2d30, 0x7c8084, 0xe8e8e4, 0x3b4a5c, 0x6e2a2c, 0x4d5154];
    const car = (u, w, y, along) => { const c = hues[(R() * 7) | 0], L = 2.25, B = 0.9, q = (a, h, b) => along ? [u + a, y + h, w + b] : [u + b, y + h, w + a], sec = [[-L, 0.35], [-L, 0.85], [-L * 0.78, 0.95], [-L * 0.5, 1.45], [L * 0.2, 1.45], [L * 0.5, 0.95], [L * 0.95, 0.8], [L, 0.35]];
      for (let i = 0; i + 1 < sec.length; i++) { const [a0, h0] = sec[i], [a1, h1] = sec[i + 1], gl = i === 2 || i === 4, n = q(-(h0 - h1) , 0, 0), dx = -(h1 - h0), dy = a1 - a0; face("metal", [q(a0, h0, -B), q(a1, h1, -B), q(a1, h1, B), q(a0, h0, B)], along ? [dx, dy, 0] : [0, dy, dx], { c: gl ? 0x23292e : c }); }
      for (const s of [-1, 1]) { const h = along ? [0, 0, s] : [s, 0, 0]; face("metal", [q(-L, 0.35, s * B), q(L, 0.35, s * B), q(L * 0.95, 0.8, s * B), q(-L, 0.85, s * B)], h, { c }); face("metal", [q(-L, 0.85, s * B), q(L * 0.95, 0.8, s * B), q(L * 0.5, 0.95, s * B), q(-L * 0.78, 0.95, s * B)], h, { c }); face("metal", [q(-L * 0.78, 0.95, s * B), q(L * 0.5, 0.95, s * B), q(L * 0.2, 1.45, s * B), q(-L * 0.5, 1.45, s * B)], h, { c: 0x23292e });
        for (const a of [-1.4, 1.4]) { const t = new THREE.CylinderGeometry(0.33, 0.33, 0.2, 8); along ? t.rotateX(Math.PI / 2) : t.rotateZ(Math.PI / 2); const p = q(a, 0.33, s * (B - 0.05)); geo("paint", t.translate(...p), 0x17181a); } } };
    const row = (vertical, a0, a1, b0, b1, y, full) => { for (let a = a0; a <= a1 + 0.01; a += 2.7) { vertical ? line(b0, b1, a, a + 0.1, y) : line(a, a + 0.1, b0, b1, y); if (a + 2.6 < a1 && R() < full) vertical ? car((b0 + b1) / 2, a + 1.4, y, true) : car(a + 1.4, (b0 + b1) / 2, y, false); } };
    row(true, -22, 26, -59.2, -54.2, lot, 0.3); row(true, -18, 20, -46.5, -41.6, lot, 0.35); row(true, -18, 20, -41.2, -36.3, lot, 0.25); row(false, -48, -29, -31, -26, lot, 0.5); row(false, 2, 16, 28.8, 33.6, lot, 0.6);
    row(false, -27, 24, 39, 44, lot2, 0.4); row(false, -28, 18, 52.2, 57, lot2, 0.6); row(false, -31, 24, 63.8, 68.6, lot2, 0.6); row(true, 45, 62, 27.6, 32.4, lot2, 0.6);
    for (const [u0, u1, w0, w1] of [[-30.5, 19, 51.4, 51.9], [-30.5, -30, 51.9, 57.4], [18.5, 19, 51.9, 57.4]]) box("ground", u0, u1, lot2, lot2 + 0.15, w0, w1, { c: conc });
    for (const [u, w, y] of [[-24, 51.65, lot2], [-5, 51.65, lot2], [12, 51.65, lot2], [-41.4, -3, lot], [-41.4, 14, lot]]) { cyl("ground", 0.3, 0.3, 0.7, u, y, w, conc, 8); cyl("metal", 0.09, 0.07, 6.3, u, y + 0.7, w, 0x3a3f3d, 6); box("metal", u - 0.7, u + 0.7, y + 7, y + 7.15, w - 0.18, w + 0.18, { c: 0x3a3f3d }, "B"); }
    const bedW = (u) => (lot + 0.9) * (u - W0) / (WB - W0), bedN = (u, w) => (lot + 0.9) * (w + 36.5) / 5, bedS = (u, w) => lot + 0.9 + (lot2 - lot - 0.75) * (w - 34) / 4.5;
    shrubs(-62.6, -60.2, -30, 26, 44, bedW); shrubs(-58, -30, -35.8, -32.5, 26, bedN); shrubs(-39, 31, 34.6, 37.8, 44, bedS); shrubs(-38, 31, 69.3, 70.2, 26, () => lot2 + 0.7);
    for (const u of [-55, -46, -38]) tree(u, -34, bedN(u, -34), 5.5, 1.7); for (const w of [-24, -10, 5, 19]) tree(-61.6, w, bedW(-61.6), 4.6, 1.3);
    for (const [u, h, r] of [[-37, 8, 2.6], [-31, 7.5, 2.5], [-21, 5, 1.5], [-13, 5, 1.6], [-5, 5, 1.5], [3, 5.6, 1.8], [11, 5.6, 1.8], [19, 6, 2], [27, 7, 2.4]]) tree(u, 36.3, bedS(u, 36.3), h, r);
    for (const [u, r] of [[-35, 2.3], [-27, 1.8], [-18, 1.6], [4, 1.5], [26, 2.4]]) tree(u, 69.9, lot2 + 0.4, 6.2, r);
  } else { wallFace([LW, -HW], [LW, NW], lawn, 0, [1, 0, 0]); wallFace([LW, -HW - 0.1], [-HU - 0.1, -HW - 0.1], lawn, 0, [0, 0, -1]); wallFace([HU + 0.1, HW], [E1, HW], 0, top, [0, 0, 1]); }

  for (const [m, b] of Object.entries(bags)) {
    const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); q.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); q.setIndex(b.i);
    const mesh = new THREE.Mesh(q, M[m]); mesh.name = M[m].name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  return root;
}
