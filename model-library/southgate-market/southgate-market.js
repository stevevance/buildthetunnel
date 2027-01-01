// Southgate Market, 1101 S Canal St, Chicago: a 2000s five-level shopping center with rooftop parking on the east side of Canal St, and the
// parking deck joined to its south wall, as they stood in 2024-2025. Eckenhoff Saunders Architects for JPS Interests. Sources, details, notes: southgate-market.md.
//
// y = 0 is the Canal St sidewalk at the main entrance (182.6 m NAVD88). Canal St falls from +1.3 at Taylor St to -1.2 at the south end; the
// shops' floor, its raised walk and the parking deck are at +1.8; Amtrak's yard behind is at -4.6.
// MEASURED (2022 LiDAR, 2025 county aerial, OpenStreetMap): plan about 78 x 174 m; roof deck +16.95, parapet +18; entrance wedge +25.8 sloping to +23.6;
//   stair heads +19.9; the sunken roof ramp; canopies and awnings (place, height, color); the garage ramp's line and profile; the service road;
//   Taylor St's ramp; planters, light poles, stall rows, mechanical wells.
// FROM PHOTOS (Warren LeMay, February 2024): the southeast corner: block colors, cream bands, tall windows, door, signs; the garage ramp's
//   cables, yellow curbs, struts and gantry; the steel trellis on the east wall.
// ASSUMED: the Canal St, north and south walls' windows and storefronts (no open photo found), the wedge's glass, dock doors, planting, furniture, wear.
// 57,400 triangles, 34 materials (southgate-market.json has the exact count).
const O = [-87.63836, 41.86845], KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(O[1]);
const CX = -19, CZ = -43.2, C0 = [+(O[0] + CX / KX).toFixed(7), +(O[1] - CZ / KY).toFixed(7)];
export const SOUTHGATE_MARKET_CENTRE = C0;
export const SOUTHGATE_MARKET_BBOX = [C0[0] - 51 / KX, C0[1] - 160 / KY, C0[0] + 68 / KX, C0[1] + 122 / KY].map((v) => +v.toFixed(6));
// OpenStreetMap ways 155559112 (building) and 155559122 (parking deck), metres from O
const BLDG = [[-58.82, -124.58], [-55.87, -128.41], [-16.43, -129.49], [10.48, -130.22], [17.28, -123.93], [19.19, -50.13], [19.42, -41.12], [21.47, 37.91], [17.47, 41.81], [-17.72, 43.41], [-44.1, 44.01], [-48.97, 43.89], [-53.86, 39.01], [-56.73, -47.66], [-48.42, -50.05], [-48.96, -52.13], [-52.62, -51.27], [-58.63, -75.65], [-54.99, -74.81], [-55.23, -79.38], [-57.71, -80.19]];
const DECK = [[25.45, 41.34], [17.47, 41.81], [-17.72, 43.41], [-44.1, 44.01], [-44.08, 45.18], [-43.9, 53.81], [-42.94, 91.97], [-33.88, 91.78], [-12.45, 113.1], [-2.79, 112.98], [8.24, 114.45], [22.91, 114.18], [33.36, 113.99], [33.5, 108.19], [38.01, 108.18], [44.68, 44.25], [31.01, 44.46], [30.58, 41.15], [29.33, 41.2], [27.11, 41.27]];
const SITE = [[-67.5, -139], [-62, -162.8], [29, -162.8], [33, -139], [45, 44], [38.3, 108.4], [33.4, 114.5], [-12.4, 114.5], [-34, 92.3], [-58, 90], [-62, 46]];
const place = (origin) => { const dx = (O[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - O[1]) * KY; return (r) => [...r, r[0]].flatMap(([x, z]) => [x + dx, z + dz]); };
/** The two mapped buildings this model stands in for, as closed rings of local metres. */
export function southgateMarketBuildingFootprints(origin = C0) { return [BLDG, DECK].map(place(origin)); }
/** The whole site (building, walks, ramps, parking deck), for clearing the city layer's buildings and trees. */
export function southgateMarketSite(origin = C0) { return [place(origin)(SITE)]; }

const TH = 1.5 * Math.PI / 180, CO = Math.cos(TH), SI = Math.sin(TH);
const L = (x, z) => [(x - CX) * CO - (z - CZ) * SI, (x - CX) * SI + (z - CZ) * CO];   // map metres to the building's own frame
const FL = 1.8, ROOF = 16.95, TOP = 18, YARD = -4.6, LOT = 1.75, B2 = 7.8, B3 = 12.4;
const lerpT = (t, v) => { for (let i = 1; i < t.length; i++) if (v <= t[i][0] || i === t.length - 1) { const [a, p] = t[i - 1], [b, q] = t[i], k = Math.max(0, Math.min(1, (v - a) / (b - a))); return p + (q - p) * k; } };
const CANAL = [[-139, 1.35], [-120, 1.15], [-100, 0.7], [-80, 0.28], [-60, -0.15], [-40, -0.55], [-20, -0.9], [0, -1.08], [20, -1.2], [46, -1.28]];   // sidewalk, by z
const DRIVE = [[-139.4, 3.72], [-130, 3.65], [-120, 4.3], [-110, 5.3], [-100, 6.1], [-90, 6.8], [-80, 7.3], [-70, 7.6], [-60, 7.8], [-30, 7.8], [-20, 7.6], [-10, 7.2], [0, 6.5], [10, 5.6], [20, 4.5], [30, 3.0], [41.5, LOT]];
const SERV = [[-62, 1.25], [-50, 1.0], [-40, 0.5], [-30, -0.2], [-20, -1.1], [-10, -2.0], [0, -2.7], [10, -3.25], [22, -3.9], [32, YARD]];                 // north service road, by x

/** parking: cars, stall lines and light poles on the south parking deck (the Development Map turns it off).
 *  taylor: Taylor St's ramp east of Canal St, which the garage ramp starts from.
 *  rim: plain walls from the sunken yard edge up to -1.8, the flat ground of a map that lifts this model 1.8 m. */
export function buildSouthgateMarket({ THREE, origin = C0, parking = true, taylor = true, rim = false }) {
  const root = new THREE.Group(); root.name = "southgate-market";
  root.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const g = new THREE.Group(); g.rotation.y = TH; root.add(g);
  let seed = 1101; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  // ---- materials ----
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const rgb = (a, k) => "rgb(" + a.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  const blockT = tex(1024, 1024, (c, w) => {                                       // 6.4 m: 16 blocks of 0.4 m by 32 courses of 0.2 m, as in the 2024 photos
    c.fillStyle = "#a8926c"; c.fillRect(0, 0, w, w);
    for (let r = 0; r < 32; r++) { const warm = rnd(); for (let i = -1; i < 16; i++) { const dark = rnd() < (warm > 0.5 ? 0.86 : 0.14); c.fillStyle = rgb(dark ? [170, 128, 88] : [190, 166, 124], 0.94 + rnd() * 0.12); c.fillRect((i + (r % 2) / 2) * 64 + 1.5, r * 32 + 1.5, 61, 29); } }
    for (let i = 0; i < 5000; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(70,45,25,.12)" : "rgba(255,240,210,.12)"; c.fillRect(rnd() * w, rnd() * w, 3, 2); }
  });
  const speck = (base, n, blot) => tex(512, 512, (c, w) => {
    c.fillStyle = base; c.fillRect(0, 0, w, w);
    for (let i = 0; i < blot; i++) { const x = rnd() * w, y = rnd() * w, r = 20 + rnd() * 60; const gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rnd() < 0.5 ? "rgba(40,40,40,.07)" : "rgba(255,255,255,.07)"); gr.addColorStop(1, "rgba(128,128,128,0)"); c.fillStyle = gr; c.fillRect(0, 0, w, w); }
    for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.1)"; c.fillRect(rnd() * w, rnd() * w, 2, 2); }
  });
  const M = {}, std = (name, color, o = {}) => (M[name] = { mat: new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o }), s: o.map ? o.userData.s : 1 });
  std("block", 0xffffff, { map: blockT, userData: { s: 6.4 } });
  std("deck", 0xffffff, { map: speck("#b3bdc4", 5000, 26), userData: { s: 24 } });
  std("conc", 0xffffff, { map: speck("#b5b0a4", 4000, 20), userData: { s: 9 } });
  std("walk", 0xffffff, { map: tex(256, 256, (c, w) => { c.fillStyle = "#bfae90"; c.fillRect(0, 0, w, w); for (let i = 0; i < 1500; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(80,60,30,.1)" : "rgba(255,255,255,.1)"; c.fillRect(rnd() * w, rnd() * w, 3, 3); } c.strokeStyle = "#9c8d72"; c.lineWidth = 2; for (let i = 0; i < 2; i++) { c.strokeRect(i * 128, 0, 128, 128); c.strokeRect(i * 128, 128, 128, 128); } }), userData: { s: 3.2 } });
  std("asph", 0xffffff, { map: speck("#6b7075", 6000, 30), userData: { s: 14 } });
  std("cream", 0xdcd5c4); std("white", 0xe9e9e4); std("steel", 0x2b2d30, { roughness: 0.65, metalness: 0.15 }); std("frame", 0xb9bfc1, { roughness: 0.6, metalness: 0.15 });
  std("glass", 0x3f5661, { roughness: 0.5, metalness: 0.1 }); std("store", 0x5d6d6f, { roughness: 0.5, metalness: 0.1 }); std("void", 0x24272a); std("panel", 0x8d9599, { roughness: 0.6, metalness: 0.15 });
  std("navy", 0x1c2c50); std("black", 0x232a2e); std("yellow", 0xe3c02c); std("pale", 0xdccbb4); std("line", 0xe8ebeb); std("joint", 0x4b545a); std("stain", 0x9a9e97);
  std("door", 0x6d777e); std("grime", 0x87714f); std("mulch", 0x5f4c38); std("leaf", 0x5f7d3a, { flatShading: true }); std("vine", 0x6f6b43, { flatShading: true }); std("bark", 0x5b4a3b); std("unit", 0xc4c8c8, { roughness: 0.6, metalness: 0.15 }); std("fan", 0x54585a); std("lamp", 0x3a3a38);
  // ---- geometry, one batch per material ----
  const B = {}, bat = (m) => B[m] || (B[m] = { p: [], n: [], u: [], i: [] });
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const face = (m, pts, out) => {                                                  // a flat polygon (3 or 4 points), turned to face `out`
    let n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])); const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    if (dot(n, out) < 0) { pts = [...pts].reverse(); n = n.map((v) => -v); }
    const b = bat(m), k = b.p.length / 3, s = M[m].s, flat = Math.abs(n[1]) > 0.7, t = flat ? null : [n[2], -n[0]];
    for (const q of pts) { b.p.push(...q); b.n.push(...n); b.u.push((flat ? q[0] : q[0] * t[0] + q[2] * t[1]) / s, (flat ? q[2] : q[1]) / s); }
    b.i.push(k, k + 1, k + 2); if (pts.length > 3) b.i.push(k, k + 2, k + 3);
  };
  const hexa = (m, c, skip = "") => {                                              // c: bottom 4 then top 4, in order round; skip: "b" bottom, "t" top
    const ctr = [0, 1, 2].map((a) => c.reduce((s, q) => s + q[a], 0) / 8);
    for (const [f, tag] of [[[0, 1, 2, 3], "b"], [[4, 5, 6, 7], "t"], [[0, 1, 5, 4]], [[1, 2, 6, 5]], [[2, 3, 7, 6]], [[3, 0, 4, 7]]]) {
      if (tag && skip.includes(tag)) continue; const q = f.map((i) => c[i]), fc = [0, 1, 2].map((a) => (q[0][a] + q[1][a] + q[2][a] + q[3][a]) / 4); face(m, q, sub(fc, ctr));
    }
  };
  const box = (m, x0, x1, y0, y1, z0, z1, skip = "b") => hexa(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], skip);
  const bar = (m, a, b, r) => {                                                    // a square rod between two points
    const d = sub(b, a), l = Math.hypot(...d), e = d.map((v) => v / l), up = Math.abs(e[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]; let s = cross(e, up); const sl = Math.hypot(...s); s = s.map((v) => v * r / sl); const t = cross(e, s);
    const c = (p, i, j) => [0, 1, 2].map((a2) => p[a2] + s[a2] * i + t[a2] * j); hexa(m, [c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1)], "bt");
  };
  const flat = (m, ring, y, hole) => {                                             // a level polygon, ring in this frame
    const sh = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z))); if (hole) sh.holes.push(new THREE.Path(hole.map(([x, z]) => new THREE.Vector2(x, -z))));
    const sg = new THREE.ShapeGeometry(sh), p = sg.attributes.position, ix = sg.index.array; for (let i = 0; i < ix.length; i += 3) face(m, [0, 1, 2].map((k) => [p.getX(ix[i + k]), y, -p.getY(ix[i + k])]), [0, 1, 0]); sg.dispose();
  };
  const prism = (m, ring, y0, y1, top = m) => { const n = ring.length, a = ring.reduce((s, p, i) => s + p[0] * ring[(i + 1) % n][1] - ring[(i + 1) % n][0] * p[1], 0) > 0 ? 1 : -1; ring.forEach((p, i) => { const q = ring[(i + 1) % n]; face(m, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], [(q[1] - p[1]) * a, 0, -(q[0] - p[0]) * a]); }); if (top) flat(top, ring, y1); };
  const wall = (P, Q) => {                                                         // a wall's own frame: s along it from P, o outward (walls run clockwise seen from above)
    const p = L(...P), q = L(...Q), len = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], at = (s, y, o) => [p[0] + d[0] * s + d[1] * o, y, p[1] + d[1] * s - d[0] * o];
    const b = (m, s0, s1, y0, y1, o0, o1, skip = "") => hexa(m, [at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1)], skip);
    return { len, at, b, pane: (m, s0, s1, y0, y1, o) => face(m, [at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o)], [d[1], 0, -d[0]]), s: (x, z) => { const r = L(x, z); return (r[0] - p[0]) * d[0] + (r[1] - p[1]) * d[1]; } };
  };
  // a window or opening: glass set back, frame, mullions
  const win = (w, s0, s1, y0, y1, { m = "glass", v = 1, h = [], fr = "frame", dep = 0.22 } = {}) => {
    w.pane(m, s0, s1, y0, y1, -dep); const t = 0.05;
    for (const [a, b2, c, d] of [[s0, s1, y0, y0 + 2 * t], [s0, s1, y1 - 2 * t, y1]]) w.b(fr, a, b2, c, d, -dep, -dep + 0.1);
    for (let i = 0; i <= v; i++) { const s = s0 + t + (s1 - s0 - 2 * t) * i / v; w.b(fr, s - t, s + t, y0 + 2 * t, y1 - 2 * t, -dep, -dep + 0.1, "bt"); }
    for (const y of h) w.b(fr, s0 + 2 * t, s1 - 2 * t, y - t, y + t, -dep, -dep + 0.085);
  };
  // one level of a wall: openings [s0, s1, y0, y1] cut in it, the rest `m`
  const level = (w, m, y0, y1, opens, a = 0, b = w.len) => {
    let s = a; for (const o of opens) { if (o[0] > s) w.b(m, s, o[0], y0, y1, -0.5, 0, "bt"); if (o[2] > y0 + 0.01) w.b(m, o[0], o[1], y0, o[2], -0.5, 0, "b"); if (o[3] < y1 - 0.01) w.b(m, o[0], o[1], o[3], y1, -0.5, 0, "t"); s = o[1]; }
    if (b > s) w.b(m, s, b, y0, y1, -0.5, 0, "bt");
  };
  const band = (w, y, h = 0.55) => w.b("cream", -0.03, w.len + 0.03, y - h / 2, y + h / 2, -0.4, 0.07);
  const crown = (w, a = 0, b = w.len) => { w.b("block", a, b, ROOF - 0.25, TOP - 0.18, -0.35, 0, "b"); w.b("cream", a - 0.02, b + 0.02, TOP - 0.18, TOP, -0.42, 0.08); };
  const bays = (len, size) => { const n = Math.max(1, Math.round(len / size)), w = len / n; return Array.from({ length: n }, (_, i) => [i * w, (i + 1) * w, i]); };
  const grime = (w, n, y) => { for (let i = 0; i < n; i++) { const s = 1 + rnd() * (w.len - 2), ww = 0.15 + rnd() * 0.3; w.pane("grime", s, s + ww, y - 0.3 - rnd() * 0.45, y, 0.012); } };

  const walls = {
    ws: wall(BLDG[12], BLDG[13]), wn: wall(BLDG[20], BLDG[0]), nw: wall(BLDG[0], BLDG[1]), n: wall(BLDG[1], BLDG[3]), ne: wall(BLDG[3], BLDG[4]),
    e: wall(BLDG[4], BLDG[7]), se: wall(BLDG[7], BLDG[8]), s: wall(BLDG[8], BLDG[10]), s2: wall(BLDG[10], BLDG[11]), sw: wall(BLDG[11], BLDG[12]), j1: wall(BLDG[13], BLDG[14]), j2: wall(BLDG[19], BLDG[20]), j3: wall(BLDG[18], BLDG[19]),
  };
  // ---- Canal St front (bays and windows assumed; bands, piers and window shape as on the photographed corner) ----
  const street = (w, size) => {
    const bs = bays(w.len, size), sh = [], up = [], gar = [];
    for (const [a, b] of bs) { sh.push([a + 0.7, b - 0.7, FL + 0.45, 6.7]); const m = (a + b) / 2; up.push([m - 2.5, m - 0.35, B2 + 1.0, B3 - 0.55], [m + 0.35, m + 2.5, B2 + 1.0, B3 - 0.55]); gar.push([a + 0.9, b - 0.9, B3 + 1.25, ROOF - 0.75]); }
    level(w, "block", FL - 0.4, B2, sh); level(w, "block", B2, B3, up); level(w, "block", B3, ROOF - 0.25, gar);
    sh.forEach(([a, b, y0, y1]) => win(w, a, b, y0, y1, { m: "store", v: 4, h: [4.9], fr: "steel" }));
    up.forEach(([a, b, y0, y1]) => win(w, a, b, y0, y1, { v: 1, h: [(y0 + y1) / 2] }));
    gar.forEach(([a, b, y0, y1]) => win(w, a, b, y0, y1, { m: "void", v: 5, h: [y0 + 0.5, y0 + 1.0, y0 + 1.6], fr: "steel", dep: 0.32 }));
    band(w, B2); band(w, B3); crown(w); grime(w, Math.round(w.len / 3), TOP - 0.2); grime(w, Math.round(w.len / 5), B2 - 0.3);
  };
  street(walls.ws, 8.7); street(walls.wn, 8.9);
  const plain = (w, y0, opens = []) => { level(w, "block", y0, B2, []); level(w, "block", B2, B3, opens.filter((o) => o[2] < B3)); level(w, "block", B3, ROOF - 0.25, opens.filter((o) => o[2] > B3)); opens.forEach((o) => win(w, ...o, { h: [(o[2] + o[3]) / 2] })); band(w, B2); band(w, B3); crown(w); };
  const tall = (w, y0) => { const a = w.len / 2 - 0.8, b = w.len / 2 + 0.8; plain(w, y0, [[a, b, B2 + 0.6, B3 - 0.4], [a, b, B3 + 0.4, ROOF - 0.7]]); };
  tall(walls.nw, -1); tall(walls.ne, YARD); tall(walls.sw, FL - 0.4); plain(walls.j1, FL - 0.4); plain(walls.j2, FL - 0.4); plain(walls.j3, FL - 0.4);
  // southeast corner, as photographed: door, sign, one narrow pair of windows per level at the east end
  { const w = walls.se, a = 0.5, b = 1.75; level(w, "block", FL - 0.3, B2, [[a, b, 7.15, B2]]); level(w, "block", B2, B3, [[a, b, B2, B3 - 0.55]]); level(w, "block", B3, ROOF - 0.25, [[a, b, B3 + 0.35, ROOF - 0.75]]);
    win(w, a, b, 7.15, B3 - 0.55, { h: [9.45] }); win(w, a, b, B3 + 0.35, ROOF - 0.75, { h: [14.5] }); band(w, B3); crown(w);
    w.b("door", 2.35, 3.35, LOT, LOT + 2.15, 0, 0.05, "b"); w.b("frame", 2.27, 2.35, LOT, LOT + 2.23, 0, 0.07, "b"); w.b("frame", 3.35, 3.43, LOT, LOT + 2.23, 0, 0.07, "b"); w.b("frame", 2.35, 3.35, LOT + 2.15, LOT + 2.23, 0, 0.07); w.b("steel", 2.42, 2.6, LOT + 1, LOT + 1.06, 0.05, 0.12); }
  // ---- north wall: service road falls beside it ----
  { const w = walls.n, bs = bays(w.len, 8.2), up = [], gar = []; for (const [a, b, i] of bs) { if (i % 2) up.push([(a + b) / 2 - 1, (a + b) / 2 + 1, B2 + 1, B3 - 0.55]); gar.push([a + 0.9, b - 0.9, B3 + 1.25, ROOF - 0.75]); }
    w.b("conc", 0, w.len, YARD - 0.3, 0.9, -0.5, 0.05, "b"); level(w, "block", 0.9, B2, []); level(w, "block", B2, B3, up); level(w, "block", B3, ROOF - 0.25, gar); up.forEach((o) => win(w, ...o, { h: [10.3] }));
    gar.forEach(([a, b, y0, y1]) => win(w, a, b, y0, y1, { m: "void", v: 5, h: [y0 + 0.5, y0 + 1.0, y0 + 1.6], fr: "steel", dep: 0.32 })); band(w, B2); band(w, B3); crown(w); grime(w, 14, TOP - 0.2); }
  // ---- east wall: docks at yard level, garage entrances at +7.8, steel trellis with vines above ----
  const e = walls.e, vines = [], vines2 = []; {
    const bs = bays(e.len, 8.55), dock = [], gar = [], top = []; const ga = [[e.s(18.98, -58), e.s(19.15, -50.6)], [e.s(19.2, -48), e.s(19.4, -40.6)]].map((r) => [...r, B2 + 0.05, B2 + 3]);
    for (const [a, b, i] of bs) { const m = (a + b) / 2; if (i > 2 && i < 11) dock.push([m - 1.5, m + 1.5, YARD + 1.15, YARD + 4.2]); gar.push([a + 1, b - 1, B3 + 1.25, ROOF - 0.75]); }
    level(e, "conc", YARD - 0.3, 0.4, dock); level(e, "block", 0.4, B2, []); level(e, "block", B2, B3, ga); level(e, "block", B3, ROOF - 0.25, gar); band(e, B3); crown(e); e.b("cream", 0, e.len, B2 - 0.5, B2 - 0.02, -0.4, 0.05);
    dock.forEach(([a, b, y0, y1]) => { e.pane("white", a, b, y0, y1, -0.2); for (let k = 1; k < 5; k++) e.b("frame", a, b, y0 + k * 0.6, y0 + k * 0.6 + 0.04, -0.2, -0.17); e.b("black", a - 0.35, a, y0, y1 + 0.3, 0.005, 0.3); e.b("black", b, b + 0.35, y0, y1 + 0.3, 0.005, 0.3); e.b("black", a, b, y1, y1 + 0.3, 0.005, 0.3); e.b("yellow", a - 0.3, a, y0 - 0.5, y0 - 0.1, 0, 0.2); e.b("yellow", b, b + 0.3, y0 - 0.5, y0 - 0.1, 0, 0.2); });
    ga.forEach(([a, b, y0, y1]) => { e.pane("void", a, b, y0, y1, -0.45); e.b("yellow", a, b, y1 - 0.3, y1, 0.0, 0.1); });
    gar.forEach(([a, b, y0, y1]) => win(e, a, b, y0, y1, { m: "void", v: 4, h: [y0 + 0.5, y0 + 1.1], fr: "steel", dep: 0.32 }));
    // trellis: ladder posts 0.9 m off the wall, rails, thin vertical cables, patches of vine (the brown line along the wall in the aerial)
    for (const [a, , i] of bs.slice(1)) { if (ga.some((r) => a > r[0] - 1 && a < r[1] + 1)) continue; e.b("steel", a - 0.06, a + 0.06, B2 + 0.4, TOP - 0.4, 0.75, 0.9); for (let y = B2 + 1.2; y < TOP - 0.5; y += 1.5) e.b("steel", a - 0.03, a + 0.03, y, y + 0.06, 0.08, 0.75); }
    const end = ga[1][1] + 0.6, st = ga[0][0] - 0.6;
    for (const [s0, s1] of [[bs[1][0], st], [end, bs[bs.length - 1][0]]]) { for (const y of [B2 + 0.5, 11, 14, TOP - 0.5]) e.b("steel", s0, s1, y, y + 0.1, 0.8, 0.88); for (let s = s0 + 0.6; s < s1; s += 1.2) e.b("steel", s - 0.012, s + 0.012, B2 + 0.6, TOP - 0.5, 0.83, 0.854, "bt");
      for (let s = s0; s < s1 - 2; s += 1.5) { const h = B2 + 2 + rnd() * 7.2, a = 0.5 + rnd() * 0.6; if (rnd() < 0.2) continue; for (let y = B2 + 0.7; y < h; y += 1.1) { const o = rnd() * 0.6; const c = e.at(s + o + a / 2, y + 0.45, 0.84); (rnd() < 0.7 ? vines : vines2).push([...c, 0.45 + a * 0.4, 0.62 + rnd() * 0.2]); } } }
  }
  // ---- south wall: storefronts on the parking deck, entrance canopy ----
  { const w = walls.s, bs = bays(w.len, 8.77), sh = [], up = [], gar = [], c0 = w.s(1.5, 43.5), c1 = w.s(-21, 43.5);
    for (const [a, b, i] of bs) { sh.push([a + 0.9, b - 0.9, LOT + 0.1, 5.6]); const m = (a + b) / 2; if (i % 2 === 0) up.push([m - 2.2, m - 0.3, B2 + 1, B3 - 0.55], [m + 0.3, m + 2.2, B2 + 1, B3 - 0.55]); gar.push([a + 0.9, b - 0.9, B3 + 1.25, ROOF - 0.75]); }
    level(w, "block", LOT - 0.3, B2, sh); level(w, "block", B2, B3, up); level(w, "block", B3, ROOF - 0.25, gar); band(w, B2); band(w, B3); crown(w); grime(w, 12, TOP - 0.2);
    sh.forEach(([a, b, y0, y1]) => win(w, a, b, y0, y1, { m: "store", v: 5, h: [4.3], fr: "steel" })); up.forEach((o) => win(w, ...o, { h: [10.3] })); gar.forEach(([a, b, y0, y1]) => win(w, a, b, y0, y1, { m: "void", v: 5, h: [y0 + 0.5, y0 + 1.0, y0 + 1.6], fr: "steel", dep: 0.32 }));
    w.b("white", c0, c1, 5.85, 6.1, 0.9, 4.8); w.b("steel", c0, c1, 5.6, 5.85, 4.6, 4.8); for (let k = 0; k < 4; k++) { const s = c0 + 0.5 + (c1 - c0 - 1) * k / 3; w.b("steel", s - 0.1, s + 0.1, LOT, 5.85, 4.5, 4.7, "b"); bar("steel", w.at(s, 8.6, 0), w.at(s, 6.1, 4.6), 0.04); w.b("steel", s - 0.08, s + 0.08, 5.6, 5.85, 0, 4.6); }
    w.b("white", c0, c1, 5.85, 6.1, 0, 0.9); w.b("walk", 0, w.len, LOT, LOT + 0.14, 0, 2.6, "b");
    for (let s = 3; s < w.len - 2; s += 2.2) w.b("yellow", s - 0.07, s + 0.07, LOT, LOT + 1, 2.9, 3.04, "b");
    plain(walls.s2, FL - 3.5); }

  // ---- awnings (colors, lengths and heights from the aerial and LiDAR) ----
  const awn = (w, s0, s1, pick, out = 1.6, hi = 5.0) => { const n = Math.max(1, Math.round((s1 - s0) / 2.9)), d = (s1 - s0) / n; for (let i = 0; i < n; i++) { const a = s0 + i * d + 0.04, b = s0 + (i + 1) * d - 0.04, m = pick(i); hexa(m, [w.at(a, hi - 0.55, 0.02), w.at(b, hi - 0.55, 0.02), w.at(b, hi - 0.55, out), w.at(a, hi - 0.55, out), w.at(a, hi + 0.5, 0.02), w.at(b, hi + 0.5, 0.02), w.at(b, hi - 0.1, out), w.at(a, hi - 0.1, out)]); } };
  awn(walls.ws, 0.3, walls.ws.s(-55.4, -12.6), () => "black"); awn(walls.sw, 0.5, walls.sw.len - 0.5, () => "black"); awn(walls.s2, 0.3, walls.s2.len, () => "black");
  awn(walls.wn, walls.wn.s(-58, -90.6), walls.wn.len - 0.4, () => "navy", 1.8, 5.5);
  { const w = walls.ws, a = w.s(-55.6, -18), b = w.s(-56.4, -42.6), n = 5, d = (b - a) / n; for (let i = 0; i < n; i++) { for (const [m, s0, s1, out] of [["yellow", a + i * d, a + i * d + 0.9, 1.65], ["pale", a + i * d + 0.9, a + (i + 1) * d, 1.45]]) hexa(m, [w.at(s0, 4.5, 0.02), w.at(s1, 4.5, 0.02), w.at(s1, 4.5, out), w.at(s0, 4.5, out), w.at(s0, 5.5, 0.02), w.at(s1, 5.5, 0.02), w.at(s1, 4.95, out), w.at(s0, 4.95, out)]); } }

  // ---- roof deck: parking, with the sunken ramp ----
  const R = (x0, x1, z0, z1) => { const a = L(x0, z0), b = L(x1, z1); return [a[0], b[0], a[1], b[1]]; };
  const ring = [0, 1, 3, 4, 7, 8, 10, 11, 12, 13, 14].map((i) => L(...BLDG[i])).concat([[-50.5, -52.5], [-54.6, -74], [-55.23, -79.38], [-57.71, -80.19]].map((p) => L(...p)));
  const rp = R(3, 20.0, -33, 19.4), [hx0, , hz0, hz1] = rp, hx1 = L(20.35, -7)[0], ry = (z) => ROOF - 3.05 * (z - hz0) / (hz1 - hz0);
  flat("deck", ring, ROOF, [[hx0, hz0], [hx1, hz0], [hx1, hz1], [hx0, hz1]]);
  face("deck", [[hx0, ROOF, hz0], [hx1, ROOF, hz0], [hx1, ry(hz1), hz1], [hx0, ry(hz1), hz1]], [0, 1, 0]);
  face("conc", [[hx0, ROOF, hz0], [hx0, ROOF, hz1], [hx0, ry(hz1), hz1], [hx0, ROOF - 0.01, hz0]], [1, 0, 0]); face("conc", [[hx1, ROOF, hz0], [hx1, ROOF, hz1], [hx1, ry(hz1), hz1], [hx1, ROOF - 0.01, hz0]], [-1, 0, 0]);
  face("void", [[hx0, ry(hz1), hz1], [hx1, ry(hz1), hz1], [hx1, ROOF - 0.5, hz1], [hx0, ROOF - 0.5, hz1]], [0, 0, -1]); face("conc", [[hx0, ROOF - 0.5, hz1 - 0.01], [hx1, ROOF - 0.5, hz1 - 0.01], [hx1, ROOF, hz1 - 0.01], [hx0, ROOF, hz1 - 0.01]], [0, 0, -1]);
  box("conc", hx0 - 0.25, hx0, ROOF, ROOF + 1.0, hz0 + 8, hz1 + 0.25); box("conc", hx0, hx1, ROOF, ROOF + 1.0, hz1, hz1 + 0.25);
  for (const z of [-29, -17.5, -6, 5.5, 14.5]) { const [a, b, c] = R(14.3, 20.3, z, z); box("cream", a, b, Math.max(ry(c), 14) + 1.6, ROOF + 0.5, c - 0.3, c + 0.3, ""); }
  const on = (m, x0, x1, z0, z1, y = ROOF + 0.03) => { const a = R(x0, x1, z0, z1); face(m, [[a[0], y, a[2]], [a[1], y, a[2]], [a[1], y, a[3]], [a[0], y, a[3]]], [0, 1, 0]); };
  const P2 = (u, v, m, du, dv, y) => face(m, [[u - du, y, v - dv], [u + du, y, v - dv], [u + du, y, v + dv], [u - du, y, v + dv]], [0, 1, 0]);
  for (const z of [-81.3, -15.1]) { const c = L(-19, z)[1]; P2(0, c, "joint", 37.2, 0.28, ROOF + 0.04); }
  // stall rows: three double rows with a spine line, and single rows along the walls; 2.95 m stalls
  const col = [-19.6, 0.2, 19.9], inWell = (u, v) => (u > hx0 - 0.5 && v > hz0 && v < hz1 + 0.5) || (v > -36 && v < -6 && u < 20 && Math.abs(v + 21.4) < 14.5 * (20 - u) / 62 + 2);
  const v0 = -75, v1 = 75; for (const c of col) { for (let v = v0; v <= v1; v += 2.95) { for (const s of [-1, 1]) if (!inWell(c + s * 2.9, v)) P2(c + s * 2.9, v, "line", 2.8, 0.06, ROOF + 0.065); if (!inWell(c, v)) P2(c, v + 1.47, "line", 0.06, 1.47, ROOF + 0.065); }
    for (const v of [v0 - 1.1, v1 + 1.1]) { P2(c, v + (v < 0 ? 0 : 0), "line", 5.6, 0.07, ROOF + 0.065); } }
  for (let v = -71; v < 74; v += 2.95) { if (v < -36.5 || v > -3) P2(-35.2, v, "line", 2.7, 0.06, ROOF + 0.065); if (v > hz1 + 2 || v < -22 || (v > -8 && v < hz0 - 1)) P2(36.2, v, "line", 2.3, 0.06, ROOF + 0.065); if (v > hz0 + 1 && v < hz1 - 1) for (const u of [hx1 - 2.6]) face("line", [[u - 2.4, ry(v) + 0.04, v - 0.06], [u + 2.4, ry(v) + 0.04, v - 0.06], [u + 2.4, ry(v) + 0.04, v + 0.06], [u - 2.4, ry(v) + 0.04, v + 0.06]], [0, 1, 0]); }
  for (let u = -28; u < 31; u += 2.95) { if (u < -8 || u > 6) P2(u, -84, "line", 0.06, 2.6, ROOF + 0.065); if (u < -13 || u > 6) P2(u, 84, "line", 0.06, 2.4, ROOF + 0.065); }
  for (let i = 0; i < 60; i++) { const u = -33 + rnd() * 66, v = -80 + rnd() * 160, r = 0.3 + rnd() * 1.1; if (inWell(u, v) || inWell(u + 2, v) || inWell(u - 2, v) || v > 78) continue; const k = 7, c = Array.from({ length: k }, (_, j) => { const q = r * (0.6 + rnd() * 0.6), t = -j / k * 6.283; return [u + Math.cos(t) * q * 0.7, v + Math.sin(t) * q * 1.3]; }); flat("stain", c, ROOF + 0.012 + i * 0.0001); }
  // stair heads, mechanical well
  const head = (x0, x1, z0, z1, y = 19.85, door = null) => { const [a, b, c, d] = R(x0, x1, z0, z1); box("block", a, b, ROOF, y - 0.25, c, d, "bt"); box("cream", a - 0.08, b + 0.08, y - 0.25, y, c - 0.08, d + 0.08, ""); P2((a + b) / 2, (c + d) / 2, "white", (b - a) / 2 - 0.25, (d - c) / 2 - 0.25, y + 0.015);
    if (door) { const u = a + (b - a) * 0.5, v = door > 0 ? d : c; box("glass", u - 2.2, u + 2.2, ROOF + 0.05, ROOF + 2.3, v - 0.03, v + 0.06); for (const q of [-2.2, -1.1, 0, 1.1, 2.2]) box("frame", u + q - 0.04, u + q + 0.04, ROOF + 0.05, ROOF + 2.35, v - 0.05, v + 0.1); } return [a, b, c, d]; };
  head(-26.5, -15.3, -131.0, -125.6, 19.85, 1); head(-32.6, -21.2, 38.8, 43.8, 19.9, -1);
  { const [a, b, c, d] = head(13.6, 19.6, -65.2, -54.4, 19.9); box("glass", a - 0.06, a + 0.03, ROOF + 0.05, ROOF + 2.3, c + 2, d - 2); for (let z = c + 2; z <= d - 1.9; z += 1.7) box("frame", a - 0.1, a + 0.05, ROOF + 0.05, ROOF + 2.35, z - 0.04, z + 0.04); }
  { const q = [[14.5, 38.4], [21, 38.4], [17.3, 41.6], [14.5, 41.7]].map((p) => L(...p)); prism("block", q, ROOF, 19.7, null); flat("white", q, 19.7); }
  const well = (x0, x1, z0, z1, y) => { const [a, b, c, d] = R(x0, x1, z0, z1), t = 0.3; box("block", a, b, ROOF, y, c, c + t); box("block", a, b, ROOF, y, d - t, d); box("block", a, a + t, ROOF, y, c + t, d - t); box("block", b - t, b, ROOF, y, c + t, d - t); return [a, b, c, d]; };
  { const [a, b, c, d] = well(-4.3, 2.0, -28, -18.9, 19.5); P2((a + b) / 2, (c + d) / 2, "joint", (b - a) / 2 - 0.3, (d - c) / 2 - 0.3, ROOF + 0.12); box("unit", a + 2, b - 0.8, ROOF, ROOF + 1.8, c + 3.6, c + 6); for (let i = 0; i < 9; i++) { const u = a + 0.9 + rnd() * (b - a - 2), v = (i % 2 ? c + 0.8 + rnd() * 2 : d - 2.6 + rnd() * 1.8); box(i % 3 ? "unit" : "fan", u, u + 0.5, ROOF, ROOF + 0.8 + rnd() * 1.3, v, v + 0.5); } }
  { const [a, b, c, d] = well(-21.2, -17.7, 38.8, 43.8, 19); box("unit", a + 0.7, b - 0.7, ROOF, ROOF + 1.5, c + 0.8, d - 0.8); box("fan", a + 1, b - 1, ROOF + 1.5, ROOF + 1.6, c + 1.2, d - 1.2); }
  for (const [x, z] of [[-9, -126.5], [-3.5, -127], [3, -126.5], [8, -127.5]]) { const [u, v] = L(x, z); box("unit", u - 0.8, u + 0.8, ROOF + 0.2, ROOF + 1.5, v - 0.6, v + 0.6); box("fan", u - 0.5, u + 0.5, ROOF + 1.5, ROOF + 1.56, v - 0.4, v + 0.4); }
  // light poles on the spines
  const pole = (u, v, y, h, arm = 1) => { box("conc", u - 0.3, u + 0.3, y, y + 0.7, v - 0.3, v + 0.3); box("lamp", u - 0.07, u + 0.07, y + 0.7, y + h, v - 0.07, v + 0.07); for (const s of arm === 1 ? [-1, 1] : [arm]) { box("lamp", u + (s > 0 ? 0.07 : -1.1), u + (s > 0 ? 1.1 : -0.07), y + h - 0.16, y + h - 0.06, v - 0.18, v + 0.18, ""); } };
  for (const c of col) for (let v = -73.5; v < 75; v += 17.6) if (!inWell(c, v)) pole(c, v, ROOF, 6.5);

  // ---- entrance wedge: white roof falling east, glass prow on Canal St, mechanical yard in its tail ----
  const A = L(-59.3, -76), Bp = L(-52.7, -51.4), C = L(-36.9, -55.7), D = L(-36.9, -71), T = L(-8.6, -64.8), hi = 25.75, lo = 23.6, mid = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const at3 = (p, y) => [p[0], y, p[1]];
  face("white", [at3(A, hi), at3(D, lo), at3(C, lo), at3(Bp, hi)], [0, 1, 0]);
  for (const [p, q, s] of [[A, D, -1], [C, Bp, 1]]) { const [f, r, yf, yr] = s < 0 ? [p, q, hi, lo] : [q, p, hi, lo];
    face("panel", [at3(f, 7.3), at3(r, 7.3), at3(r, yr - 0.5), at3(f, yf - 0.5)], [0, 0, s]); const n = [0.02 * s * -0.3, s * 0.08]; face("white", [[f[0], yf - 0.5, f[1] + n[1]], [r[0], yr - 0.5, r[1] + n[1]], [r[0], yr, r[1] + n[1]], [f[0], yf, f[1] + n[1]]], [0, 0, s]); face("white", [at3(f, yf), at3(r, yr), [r[0], yr, r[1] + n[1]], [f[0], yf, f[1] + n[1]]], [0, 1, 0]);
    for (let k = 1; k < 9; k++) { const c = mid(f, r, k / 9); bar("joint", [c[0], ROOF, c[1] + s * 0.02], [c[0], yf + (yr - yf) * k / 9 - 0.5, c[1] + s * 0.02], 0.03); } }
  face("panel", [at3(D, 20.7), at3(C, 20.7), at3(C, lo), at3(D, lo)], [1, 0, 0]);
  { // the prow: curtain wall from the lobby to the roof
    const w = wall([-52.7, -51.4], [-59.3, -76]); w.pane("glass", 0, w.len, FL, hi - 0.5, 0.02); w.b("white", -0.15, w.len + 0.15, hi - 0.5, hi, -0.3, 0.45);
    for (let i = 0; i <= 12; i++) w.b("frame", w.len * i / 12 - 0.045, w.len * i / 12 + 0.045, FL, hi - 0.5, 0.02, 0.16, "bt"); for (const y of [4.6, 7.5, 9.6, 11.9, 14.2, 16.5, 18.8, 21.1, 23.3]) w.b("frame", 0.05, w.len - 0.05, y - 0.05, y + 0.05, 0.02, y === 7.5 || y === 16.5 ? 0.2 : 0.11);
    for (const s of [6, 10.5]) { w.b("steel", s - 1.1, s + 1.1, FL, FL + 2.5, 0.16, 0.22, "b"); w.b("store", s - 1, s - 0.05, FL + 0.1, FL + 2.4, 0.22, 0.24); w.b("store", s + 0.05, s + 1, FL + 0.1, FL + 2.4, 0.22, 0.24); } }
  { // tail: walls round a mechanical yard with the cooling tower
    const d1 = [D, T], d2 = [T, C], y = 24; for (const [p, q, s] of [[D, T, -1], [C, T, 1]]) { face("panel", [at3(p, ROOF), at3(q, ROOF), at3(q, y - 0.6), at3(p, y)], [0, 0, s]); const pi = [p[0], p[1] - s * 0.35], qi = mid(q, [p[0], (C[1] + D[1]) / 2], 0.05); face("panel", [at3(pi, 20.7), at3(qi, 20.7), at3(qi, y - 0.6), at3(pi, y)], [0, 0, -s]); face("white", [at3(p, y), at3(q, y - 0.6), at3(qi, y - 0.6), at3(pi, y)], [0, 1, 0]); for (let k = 1; k < 9; k++) { const c = mid(p, q, k / 9); bar("joint", [c[0], ROOF, c[1] + s * 0.02], [c[0], y - 0.6 * k / 9, c[1] + s * 0.02], 0.03); } }
    void d1; void d2; flat("joint", [D, T, C], 20.7); const [u0, u1, c0, c1] = R(-34.6, -28.2, -67.2, -59.6); box("unit", u0, u1, 21.2, 25.9, c0, c1, ""); for (const q of [0.27, 0.73]) { const u = (u0 + u1) / 2, v = c0 + (c1 - c0) * q, rr = 1.45, cyl = Array.from({ length: 16 }, (_, i) => [u + Math.cos(i * Math.PI / 8) * rr, v + Math.sin(i * Math.PI / 8) * rr]); prism("unit", cyl, 25.9, 26.4, "fan"); for (let i = 0; i < 4; i++) { const t = i * Math.PI / 4; bar("unit", [u - Math.cos(t) * 1.3, 26.44, v - Math.sin(t) * 1.3], [u + Math.cos(t) * 1.3, 26.44, v + Math.sin(t) * 1.3], 0.05); } }
    for (const y2 of [22, 23.2, 24.4]) box("frame", u0 - 0.06, u1 + 0.06, y2, y2 + 0.08, c0 - 0.06, c1 + 0.06, ""); for (const [x, z, r] of [[-25.5, -64.2, 0.8], [-22.3, -65, 0.75], [-18.5, -64.9, 0.4]]) { const [u, v] = L(x, z); box("unit", u - r, u + r, 20.7, 22.3, v - r, v + r); box("fan", u - r * 0.7, u + r * 0.7, 22.3, 22.36, v - r * 0.7, v + r * 0.7); } box("unit", u0 - 2, u0, 21.6, 22, (c0 + c1) / 2 - 0.2, (c0 + c1) / 2 + 0.2, ""); }
  // terrace roof over the lobby entrance, white edge, thin columns
  const ter = [[-58.1, -69], [-61.0, -42.5], [-57.0, -47.3], [-48.6, -50.1], [-52.6, -51.3]].map((p) => L(...p)).reverse();
  flat("stain", ter, 7.3); prism("white", ter, 6.75, 7.28, null); { const [a, b] = [L(-58.1, -69), L(-61, -42.5)]; bar("white", [a[0], 7.35, a[1]], [b[0], 7.35, b[1]], 0.16); for (const k of [0.3, 0.62, 0.94]) { const c = mid(a, b, k); box("steel", c[0] + 0.2, c[0] + 0.42, -1, 6.75, c[1] - 0.11, c[1] + 0.11); } }
  { const r = [...ter].reverse(); for (let i = 1; i < r.length - 1; i++) face("white", [at3(r[0], 6.75), at3(r[i], 6.75), at3(r[i + 1], 6.75)], [0, -1, 0]); }

  // ---- Canal St: raised walk at the shops' floor, planters, steps, sidewalk, street trees ----
  const trees = [], shrubs = [], cy = (z) => lerpT(CANAL, z);
  const wx = (z) => (z < -79 ? -58.82 + (z + 124.58) * 0.025 : z < 39 ? -56.73 + (z + 47.66) * 0.0331 : -53.86 + (z - 39) * 1.0), side = (z) => (z < -79 ? -58.82 + (z + 124.58) * 0.025 : -56.73 + (z + 47.66) * 0.0331);
  const strip = (m, x0, x1, z0, z1, y, base) => { const q = [L(x0(z0), z0), L(x1(z0), z0), L(x1(z1), z1), L(x0(z1), z1)], yy = typeof y === "function" ? [y(z0), y(z0), y(z1), y(z1)] : [y, y, y, y]; hexa(m, [...q.map((p) => [p[0], base, p[1]]), ...q.map((p, i) => [p[0], yy[i], p[1]])], "b"); };
  strip("conc", (z) => side(z) - 2.2, (z) => side(z), -125.5, -79.6, FL, -2); strip("conc", (z) => side(z) - 2.2, (z) => side(z), -42, 38.6, FL, -2); prism("conc", [[-61.0, -79.6], [-52, -79.6], [-48, -50], [-56.6, -42], [-58.7, -42], [-58.4, -60.4], [-58.4, -69]].map((p) => L(...p)), -2, FL);
  prism("conc", [[-56.1, 38.6], [-53.9, 38.6], [-48.9, 43.9], [-44.2, 44], [-44.2, 46.2], [-49.9, 46.2]].map((p) => L(...p)), -2, FL);
  for (const [z0, z1] of [[-125.5, -103], [-101.5, -83], [-76, -70], [-41.5, -22], [-20.5, 1], [2.5, 22], [23.5, 36]]) { const w = z0 === -76 ? -1.9 : 0; strip("conc", (z) => side(z) - 3.35 + w, (z) => side(z) - 2.2 + w, z0, z1, FL - 0.25, -2); const a = L(side(z0) - 3.2 + w, z0 + 0.15), b = L(side(z1) - 2.35 + w, z1 - 0.15); P2((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, "mulch", 0.42, (b[1] - a[1]) / 2, FL - 0.22); for (let z = z0 + 0.8; z < z1 - 0.5; z += 1.15) { const p = L(side(z) - 2.78 + w + (rnd() - 0.5) * 0.3, z); shrubs.push([p[0], FL - 0.05 + rnd() * 0.12, p[1], 0.35 + rnd() * 0.3]); } }
  const rail = (x0, z0, x1, z1, y0, y1 = y0) => { const a = L(x0, z0), b = L(x1, z1), n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (const h of [0.55, 1.05]) bar("steel", [a[0], y0 + h, a[1]], [b[0], y1 + h, b[1]], 0.03); for (let i = 0; i <= n; i++) { const c = mid(a, b, i / n), y = y0 + (y1 - y0) * i / n; box("steel", c[0] - 0.03, c[0] + 0.03, y, y + 1.05, c[1] - 0.03, c[1] + 0.03); } };
  const steps = (P, Q, n, run, y0, y1) => { const w = wall(P, Q), h = (y1 - y0) / n; for (let i = 0; i < n; i++) w.b("conc", 0, w.len, -2, y1 - i * h, i ? i * run : -0.02, (i + 1) * run, "b"); };
  steps([-58.45, -60.5], [-58.45, -68.9], 12, 0.3, -0.15, FL - 0.001 - 0.15); steps([-50, 46.15], [-56.1, 38.7], 15, 0.3, -1.25, FL - 0.18); rail(-61.9, -60.4, -58.6, -60.4, -0.1, FL); rail(-61.9, -69, -58.6, -69, 0.05, FL); rail(side(-46) - 2.1, -46, side(-59) - 1.4, -59.8, FL);
  for (let i = 0; i < CANAL.length - 1; i++) for (const k of [0, 0.5]) { const [a] = CANAL[i], [b] = CANAL[i + 1], z0 = a + (b - a) * k, z1 = z0 + (b - a) / 2; strip("walk", (z) => side(z) - 8.1, (z) => (z > 38 ? -52 : z < -126 ? -54 : side(z) - 0.3), z0, z1, cy, -2); strip("conc", (z) => side(z) - 8.4, (z) => side(z) - 8.1, z0, z1, (z) => cy(z) + 0.01, -2); }
  for (const z of [-117.8, -108.8, -99.3, -90, -80.6, -71.2, -62.2, -52.8, -35, -24.4, -15, -5.6, 3, 12.8, 22.5, 30.6]) { const [u, v] = L(side(z) - 6.6, z), y = cy(z); P2(u, v, "mulch", 0.75, 0.75, y + 0.06); const h = [-35, 30.6, 3].includes(z) ? 1.35 : 0.75 + rnd() * 0.35; trees.push([u, y, v, h]); }
  for (let z = -122; z < 40; z += 27) { const [u, v] = L(side(z) - 7.4, z + 4), y = cy(z + 4); box("lamp", u - 0.09, u + 0.09, y, y + 8.5, v - 0.09, v + 0.09); box("lamp", u - 2, u + 0.1, y + 8.35, y + 8.5, v - 0.06, v + 0.06, ""); box("lamp", u - 2.5, u - 1.9, y + 8.3, y + 8.44, v - 0.15, v + 0.15, ""); }
  for (const z of [-56, -54.6, -53.2, 8, 9.4, 10.8]) { const [u, v] = L(side(z) - 5.3, z), y = cy(z); for (const q of [-0.3, 0.3]) box("steel", u + q - 0.03, u + q + 0.03, y, y + 0.85, v - 0.03, v + 0.03); box("steel", u - 0.33, u + 0.33, y + 0.8, y + 0.86, v - 0.03, v + 0.03, ""); }
  // planters on the roof: corner groups and the row along the east edge
  for (const [x, z] of [[-55.2, -127.5], [-58, -124.2], [-54.9, -123.7], [-11.7, -129.6], [0.4, -129.8], [13, -126.3], [14.3, -116.4], [14.4, -107], [14.7, -97.5], [15.2, -88.2], [15.4, -78.8], [15.7, -69.4], [16.2, -50.4], [16.8, -41.2], [18.3, 24], [-52.6, 39.9], [-49.7, 39], [-49.9, 43.1]]) { const [u, v] = L(x + 0.3, z + (z < -120 ? 1.2 : z > 38 ? -1.6 : 0)); box("conc", u - 0.95, u + 0.95, ROOF, ROOF + 0.55, v - 0.95, v + 0.95); shrubs.push([u, ROOF + 1.0, v, 1.1]); }

  // ---- garage ramp down the east side, hung from the wall on rods ----
  const DX0 = 21.35 + 19, zs = []; for (let z = -139.4; z < 41.6; z += 5.17) zs.push(Math.min(z, 41.5)); zs.push(41.5);
  const u0 = L(20.9, -120)[0], u1 = u0 + 7.9, DYz = (v) => lerpT(DRIVE, v + CZ), vz = zs.map((z) => z - CZ); void DX0;
  const seg = (m, a, b, lo2, hi2, i) => { const [p, q] = [vz[i], vz[i + 1]], y = [DYz(p), DYz(q)]; if (q - p < 0.02) return; hexa(m, [[a, y[0] + lo2, p], [b, y[0] + lo2, p], [b, y[1] + lo2, q], [a, y[1] + lo2, q], [a, y[0] + hi2, p], [b, y[0] + hi2, p], [b, y[1] + hi2, q], [a, y[1] + hi2, q]]); };
  for (let i = 0; i < vz.length - 1; i++) { seg("asph", u0 + 0.25, u1 - 0.25, -0.35, 0, i); seg("yellow", u0, u0 + 0.25, -0.35, 0.3, i); seg("yellow", u1 - 0.25, u1, -0.35, 0.3, i); seg("steel", u0 + 0.5, u0 + 0.8, -0.95, -0.35, i); seg("steel", u1 - 0.5, u1 - 0.2, -0.95, -0.35, i); for (const h of [0.75, 1.15]) { seg("steel", u1 - 0.14, u1 - 0.08, h, h + 0.06, i); seg("steel", u0 + 0.08, u0 + 0.14, h, h + 0.06, i); } }
  for (let z = -119; z < 32; z += 8.55) { const v = z - CZ, y = DYz(v), wu = L(17.28 + (z + 123.93) * 0.0259, z)[0], wy = Math.min(16.4, y + 8.6); bar("steel", [wu, wy, v], [u1 - 0.1, y + 0.2, v + 1.6], 0.055); if (z < 20) bar("steel", [wu, wy, v], [u1 - 0.1, y + 0.2, v + 5.4], 0.045); bar("steel", [wu, y - 3.1, v], [u1 + 0.2, y - 0.5, v], 0.13); box("steel", wu, u1 + 0.35, y - 0.95, y - 0.55, v - 0.14, v + 0.14, ""); box("cream", u1, u1 + 1.1, y - 0.7, y + 0.35, v - 0.22, v + 0.22, ""); box("steel", wu - 0.02, wu + 0.25, wy - 0.4, wy + 0.3, v - 0.25, v + 0.25, ""); for (const u of [u1 - 0.14, u0 + 0.08]) box("steel", u, u + 0.06, y, y + 1.2, v - 0.03, v + 0.03); }
  for (const z of [-131, -60, -28, 24]) { const v = z - CZ, y = DYz(v); box("conc", u1 - 1.2, u1 - 0.5, YARD, y - 0.9, v - 0.35, v + 0.35); }
  box("conc", u0 + 0.3, u1 - 0.3, YARD, DYz(38 - CZ) - 0.4, 38.3 - CZ, 41.3 - CZ);
  // gantry and signs at its foot (words and colors from the 2024 photos)
  const sign = (w, h, W, H, draw, glow) => { const t = tex(W, H, draw); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })); m.name = glow; return m; };
  const logo = (c, x, y, s) => { c.fillStyle = "#fff"; c.fillRect(x, y, s * 1.35, s); c.strokeStyle = "#161f2c"; c.lineWidth = s * 0.13; c.beginPath(); c.arc(x + s * 1.2, y + s * 1.25, s * 0.95, Math.PI * 1.02, Math.PI * 1.55); c.stroke(); };
  const brand = (c, x, y, s, max) => { c.fillStyle = "#fff"; c.font = s + "px Georgia, serif"; c.fillText("southgate", x, y, max * 0.68); const k = Math.min(c.measureText("southgate").width, max * 0.68); c.font = s * 0.55 + "px Georgia, serif"; c.fillText("MARKET", x + k + s * 0.12, y, max * 0.3); };
  const pk = (c, x, y, r) => { c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = "#1a1a1a"; c.lineWidth = r * 0.16; c.stroke(); c.fillStyle = "#1a1a1a"; c.font = "bold " + r * 1.35 + "px Helvetica, Arial, sans-serif"; c.textAlign = "center"; c.fillText("P", x, y + r * 0.48); c.textAlign = "left"; };
  const arrow = (c, x, y, s, t) => { c.save(); c.translate(x, y); c.rotate(t); c.strokeStyle = "#fff"; c.lineWidth = s * 0.17; c.beginPath(); c.moveTo(-s / 2, 0); c.lineTo(s / 2, 0); c.moveTo(s * 0.08, -s * 0.4); c.lineTo(s / 2, 0); c.lineTo(s * 0.08, s * 0.4); c.stroke(); c.restore(); };
  const OL = "#8f8f62", helv = (c, t, x, y, s, w = "bold", m) => { c.fillStyle = "#fff"; c.font = w + " " + s + "px Helvetica, Arial, sans-serif"; c.fillText(t, x, y, m); };
  { const s1 = sign(4.9, 2.3, 1024, 480, (c) => { c.fillStyle = OL; c.fillRect(0, 0, 1024, 480); c.fillStyle = "#161f2c"; c.fillRect(0, 0, 1024, 150); logo(c, 180, 45, 66); brand(c, 320, 108, 92, 640); arrow(c, 105, 215, 90, Math.PI); pk(c, 245, 213, 40); helv(c, "PARKING", 300, 228, 38); helv(c, "Whole Foods &", 50, 325, 52); helv(c, "Bank of America", 50, 380, 52); helv(c, "WHILE SHOPPING ONLY", 50, 438, 34, "bold", 440); helv(c, "RAMP TO", 660, 200, 32); helv(c, "GARAGE", 675, 240, 32); pk(c, 870, 215, 40); arrow(c, 965, 215, 80, -Math.PI / 4); helv(c, "Southgate Market", 590, 335, 44, "bold", 390); helv(c, "ALL RETAIL STORES", 640, 385, 32, "bold", 340); }, "corner sign");
    const w = walls.se, p = w.at(w.len / 2 + 0.06, 6.1, 0.17); s1.position.set(...p); s1.rotation.y = Math.atan2(w.at(0, 0, 1)[0] - w.at(0, 0, 0)[0], w.at(0, 0, 1)[2] - w.at(0, 0, 0)[2]); g.add(s1); w.b("black", w.len / 2 - 2.42, w.len / 2 + 2.54, 4.93, 7.27, 0.08, 0.15);
    const zg = 36.5 - CZ, yg = LOT + 0.5, s2 = sign(8.4, 0.62, 1024, 76, (c) => { c.fillStyle = OL; c.fillRect(0, 0, 1024, 76); logo(c, 22, 20, 36); brand(c, 84, 52, 46, 280); helv(c, "RAMP TO GARAGE", 560, 54, 42, "bold", 360); pk(c, 952, 38, 24); arrow(c, 998, 38, 42, -Math.PI / 2); }, "gantry sign"); s2.position.set((u0 + u1) / 2, yg + 3.55, zg + 0.16); g.add(s2); box("black", (u0 + u1) / 2 - 4.25, (u0 + u1) / 2 + 4.25, yg + 3.2, yg + 3.9, zg - 0.1, zg + 0.12, "");
    const s3 = sign(8.4, 0.26, 1024, 32, (c) => { c.fillStyle = "#26282a"; c.fillRect(0, 0, 1024, 32); c.strokeStyle = "#d9cfa4"; c.lineWidth = 6; for (let x = -20; x < 1040; x += 17) { c.beginPath(); c.moveTo(x, 32); c.lineTo(x + 18, 0); c.stroke(); } c.fillStyle = "#26282a"; c.fillRect(370, 0, 290, 32); helv(c, "CLEARANCE  8'2\"", 385, 27, 30); }, "clearance bar"); s3.position.set((u0 + u1) / 2, yg + 2.72, zg + 0.16); g.add(s3); box("black", (u0 + u1) / 2 - 4.25, (u0 + u1) / 2 + 4.25, yg + 2.58, yg + 2.86, zg - 0.03, zg + 0.1, ""); for (const u of [u0 - 0.45, u1 + 0.2]) box("steel", u, u + 0.24, LOT - 0.4, yg + 3.9, zg - 0.12, zg + 0.12);
    const [tu, tv] = L(36, 44.9), s4 = sign(1.5, 3.9, 256, 666, (c) => { c.fillStyle = OL; c.fillRect(0, 0, 256, 666); c.fillStyle = "#161f2c"; c.fillRect(0, 0, 256, 110); logo(c, 108, 16, 30); brand(c, 22, 92, 42, 214); pk(c, 82, 170, 36); arrow(c, 180, 170, 64, Math.PI / 4); [["Whole Foods", 260], ["PetSmart", 375], ["DaVita Dialysis", 475], ["Bank of America", 590]].forEach(([t, y]) => { helv(c, t, 24, y, 32, "normal", 214); helv(c, "WHILE SHOPPING ONLY", 24, y + 26, 15, "normal", 200); }); }, "totem"); s4.position.set(tu, LOT + 2.95, tv + 0.19); g.add(s4); box("black", tu - 0.78, tu + 0.78, LOT + 0.9, LOT + 5, tv - 0.17, tv + 0.17, ""); box("yellow", tu - 0.95, tu - 0.78, LOT + 0.9, LOT + 4.6, tv - 0.17, tv + 0.17, ""); box("black", tu - 0.5, tu + 0.5, LOT, LOT + 0.9, tv - 0.12, tv + 0.12); }

  // ---- north service road, yard drive ----
  for (let i = 0; i < SERV.length - 1; i++) { const [a, ya] = SERV[i], [b, yb] = SERV[i + 1], p = L(a, -139.2), q = L(b, -139.2), z1 = L(a, a > 9 ? -123 : -129.3)[1], lo2 = YARD - 0.3; hexa("asph", [[p[0], lo2, p[1]], [q[0], lo2, q[1]], [q[0], lo2, z1], [p[0], lo2, z1], [p[0], ya, p[1]], [q[0], yb, q[1]], [q[0], yb, z1], [p[0], ya, z1]], "b"); }
  { const q = [[17.4, -123], [33, -123], [42.3, -60], [44.4, 44.0], [21.3, 44.0], [21.3, 38]].map((p) => L(...p)); flat("asph", q, YARD + 0.02); if (rim) for (const [a, b] of [[[32, -139.2], [33, -123]], [[33, -123], [42.3, -60]], [[42.3, -60], [44.4, 44]]]) { const p = L(...a), r = L(...b); face("conc", [[p[0], YARD, p[1]], [r[0], YARD, r[1]], [r[0], -1.8, r[1]], [p[0], -1.8, p[1]]], [-1, 0, 0]); }
    const a = L(33, -123), b = L(42.3, -60), c = L(44.2, 43.5); for (const [p, r] of [[a, b], [b, c]]) { const n = Math.round(Math.hypot(r[0] - p[0], r[1] - p[1]) / 4); for (let i = 0; i <= n; i++) { const m = mid(p, r, i / n); box("frame", m[0] - 0.03, m[0] + 0.03, YARD, YARD + 1.5, m[1] - 0.03, m[1] + 0.03); if (i % 4 === 2) { box("conc", m[0] - 0.7, m[0] - 0.2, YARD, YARD + 0.9, m[1] - 0.25, m[1] + 0.25); box("lamp", m[0] - 0.53, m[0] - 0.37, YARD + 0.9, YARD + 7, m[1] - 0.08, m[1] + 0.08); box("lamp", m[0] - 1.5, m[0] - 0.53, YARD + 6.85, YARD + 7, m[1] - 0.15, m[1] + 0.15, ""); } } for (const h of [0.1, 0.8, 1.45]) bar("frame", [p[0], YARD + h, p[1]], [r[0], YARD + h, r[1]], 0.025); } }
  // ---- Taylor St ramp, which the garage ramp leaves ----
  if (taylor) { const T2 = [[-62, 1.45], [-40, 2.0], [-20, 2.5], [0, 3.1], [20, 3.68], [29, 3.72]]; for (let i = 0; i < T2.length - 1; i++) { const [a, ya] = T2[i], [b, yb] = T2[i + 1]; const pr = (m, za, zb, lo2, hi2) => { const c = [L(a, za), L(b, za), L(b, zb), L(a, zb)], y = [ya, yb, yb, ya]; hexa(m, [...c.map((p, k) => [p[0], y[k] + lo2, p[1]]), ...c.map((p, k) => [p[0], y[k] + hi2, p[1]])]); };
      pr("asph", -159.6, -142.2, -0.9, 0); pr("walk", -162.4, -159.6, -0.9, 0.15); pr("walk", -142.2, b > 20 ? -140.2 : -139.7, -0.9, b > 20 ? 0.02 : 0.15); pr("conc", -162.7, -162.4, -1.2, 1.0); if (b <= 20) pr("conc", -139.7, -139.4, -1.2, 1.0); pr("line", -151, -150.85, 0.01, 0.03); }
      const c = [L(29, -162.7), L(29.3, -162.7), L(29.3, -139.4), L(29, -139.4)]; hexa("conc", [...c.map((p) => [p[0], 2.6, p[1]]), ...c.map((p) => [p[0], 4.7, p[1]])]); for (const x of [-32, -14, 4, 20, 27.5]) for (const z of [-160.5, -151, -141.5]) { const [u, v] = L(x, z); box("conc", u - 0.45, u + 0.45, YARD, lerpT(T2, x) - 0.85, v - 0.45, v + 0.45); } const ab = [L(-61.9, -162.3), L(-44, -162.3), L(-44, -139.8), L(-61.9, -139.8)]; hexa("conc", [...ab.map((p) => [p[0], YARD, p[1]]), ...ab.map((p, k) => [p[0], (k === 0 || k === 3 ? 1.45 : 1.9) - 0.85, p[1]])], "b"); }

  // ---- parking deck south of the building: slab, walls, drive to the lower level, side ramp to the yard ----
  const top = [[21.5, 38.2], [32, 38.2], [32, 44.4], [44.68, 44.25], [43.4, 57], [33.5, 57], [33.4, 113.9], [22.9, 114.1], [8.2, 114.3], [-2.8, 112.9], [-12.4, 113], [-33.9, 91.7], [-42.9, 91.9], [-44.1, 44.2], [-17.7, 43.5], [17.4, 41.9]].map((p) => L(...p));
  flat("asph", top, LOT); const edge = (P, Q, base, par = 0.85) => { const w = wall(P, Q); w.b("conc", 0, w.len, base, LOT + par, -0.3, 0, "b"); return w; };
  edge([44.68, 44.25], [43.4, 57], YARD); edge([33.5, 57], [33.4, 113.9], YARD); edge([-12.4, 113], [-33.9, 91.7], -1.8, 0.4); edge([-33.9, 91.7], [-42.9, 91.9], -1.8); edge([33.4, 113.9], [22.9, 114.1], YARD); edge([32, 44.4], [44.68, 44.25], YARD); edge([32, 41.5], [32, 44.4], YARD); edge([22.9, 114.1], [-12.4, 113], -1.8, 0.02);
  { const w = wall([-42.9, 91.9], [-44.1, 44.2]), a = w.s(-43.9, 57), b = w.s(-44, 48); w.b("conc", 0, a, -1.8, LOT + 0.85, -0.3, 0, "b"); w.b("conc", b, w.len, -1.8, LOT + 0.85, -0.3, 0, "b"); w.b("conc", a, b, LOT - 0.7, LOT + 0.85, -0.3, 0); w.pane("void", a, b, -1.8, LOT - 0.7, -0.28); w.b("yellow", a, b, LOT - 0.95, LOT - 0.7, -0.05, 0.06); for (let s = 6; s < a - 2; s += 7) { w.b("void", s, s + 4.5, -0.3, 0.9, -0.05, 0.03); for (let k = 1; k < 4; k++) w.b("frame", s, s + 4.5, -0.3 + k * 0.3, -0.26 + k * 0.3, 0.03, 0.06); } }
  { const w = [L(-62.3, 47.6), L(-43.9, 47.6), L(-43.9, 57.6), L(-62.3, 57.6)], y = [-1.28, -1.55, -1.55, -1.28]; hexa("asph", [...w.map((p) => [p[0], -2.1, p[1]]), ...w.map((p, k) => [p[0], y[k], p[1]])], "b"); const n = [L(-58.5, 58), L(-44.2, 58), L(-43.2, 89.6), L(-57.3, 89.9)]; hexa("leaf", [...n.map((p) => [p[0], -2.1, p[1]]), ...n.map((p) => [p[0], -1.5, p[1]])], "b"); for (const [x, z, h] of [[-54, 63, 1.5], [-49, 69, 1.7], [-55, 76, 1.6], [-50, 83, 1.45], [-47, 61, 1.2]]) { const [u, v] = L(x, z); trees.push([u, -1.5, v, h]); } const s = [L(-62.3, 57.6), L(-58.5, 57.6), L(-57.3, 90), L(-61, 90)]; hexa("walk", [...s.map((p) => [p[0], -2.1, p[1]]), ...s.map((p) => [p[0], -1.25, p[1]])], "b"); }
  { const E2 = (z) => 44.68 - (z - 44.25) * 0.1043, pr = [[57, LOT], [60, 1.35], [68, 0.7], [76, 0.05], [84, -0.6], [92, -1.2], [100, -1.8], [108, -3.1]]; for (let i = 0; i < pr.length - 1; i++) { const [a, ya] = pr[i], [b, yb] = pr[i + 1], c = [L(33.5, a), L(E2(a), a), L(E2(b), b), L(33.5, b)], y = [ya, ya, yb, yb]; hexa("asph", [...c.map((p) => [p[0], YARD, p[1]]), ...c.map((p, k) => [p[0], y[k], p[1]])], "b"); const d = [L(E2(a), a), L(E2(a) + 0.3, a), L(E2(b) + 0.3, b), L(E2(b), b)]; hexa("conc", [...d.map((p) => [p[0], YARD, p[1]]), ...d.map((p, k) => [p[0], y[k] + 0.85, p[1]])], "b"); } }
  const cars = []; if (parking) {
    const ln = (x0, x1, z) => { const a = L(x0, z), b = L(x1, z); face("line", [[a[0], LOT + 0.03, a[1] - 0.06], [b[0], LOT + 0.03, b[1] - 0.06], [b[0], LOT + 0.03, b[1] + 0.06], [a[0], LOT + 0.03, a[1] + 0.06]], [0, 1, 0]); };
    for (const [x, z0, z1, dir, fill] of [[-38.5, 49, 86, 1, 0.5], [-27.2, 58, 90, 1, 0.75], [-21.4, 58, 90, -1, 0.7], [-4.5, 56, 94, 1, 0.45], [1.3, 56, 94, -1, 0.4], [11, 58, 98, 1, 0.9], [16.8, 58, 98, -1, 0.9], [29.3, 52, 88, -1, 0.55]]) for (let z = z0; z <= z1; z += 2.75) { ln(x - 2.7, x + 2.7, z); if (z + 2.7 < z1 && rnd() < fill) { const [u, v] = L(x + (rnd() - 0.5) * 0.4, z + 1.37); cars.push([u, v, dir * Math.PI / 2 + (rnd() - 0.5) * 0.05]); } }
    for (const [x, z] of [[-24.3, 57], [-24.3, 91], [-1.6, 55], [13.9, 57], [13.9, 99], [31.5, 72]]) { const [u, v] = L(x, z); pole(u, v, LOT, 7); }
  }

  // ---- meshes ----
  for (const [m, b] of Object.entries(B)) { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); q.setIndex(b.i); const h = new THREE.Mesh(q, M[m].mat); h.name = m; h.castShadow = h.receiveShadow = true; g.add(h); }
  const inst = (geo, mat, list, set, name) => { if (!list.length) return null; const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach((t, i) => { o.rotation.set(0, 0, 0); set(o, t, i); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = im.receiveShadow = true; im.name = name; g.add(im); return im; };
  const blob = (d, k) => { const q = new THREE.IcosahedronGeometry(1, d), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + k * Math.sin(x * 5.1 + y * 3.7) * Math.cos(z * 4.3 - y * 2.9); p.setXYZ(i, x * f, y * f, z * f); } q.computeVertexNormals(); return q; };
  inst(blob(1, 0.16), M.leaf.mat, shrubs, (o, [x, y, z, r], i) => { o.position.set(x, y, z); o.scale.set(r, r * 0.85, r); o.rotation.y = i * 1.7; }, "shrubs");
  inst(new THREE.CylinderGeometry(0.06, 0.1, 2.6, 6), M.bark.mat, trees, (o, [x, y, z, h]) => { o.position.set(x, y + 1.3 * h, z); o.scale.set(h * 1.2, h, h * 1.2); }, "trunks");
  for (const [l, m] of [[vines, "vine"], [vines2, "leaf"]]) inst(blob(0, 0), M[m].mat, l, (o, [x, y, z, a, b], i) => { o.position.set(x, y, z); o.scale.set(0.16, b, a); o.rotation.set(i * 1.9 % 0.5, 0, 0); }, "vines");
  const crowns = trees.flatMap(([x, y, z, h], i) => [[0, 3.3, 0, 1.25], [0.7, 2.9, 0.4, 0.9], [-0.6, 3.0, -0.6, 0.95], [0.1, 4.2, 0.2, 0.85]].map(([a, b, c, r], k) => [x + a * h, y + b * h, z + c * h, r * h * (0.9 + ((i * 7 + k * 3) % 5) * 0.05)]));
  inst(blob(1, 0.22), M.leaf.mat, crowns, (o, [x, y, z, r], i) => { o.position.set(x, y, z); o.scale.setScalar(r); o.rotation.y = i * 2.1; }, "crowns");
  if (cars.length) { const sh = new THREE.Shape([[-2.25, 0.3], [2.25, 0.3], [2.25, 0.8], [1.2, 0.95], [0.5, 1.45], [-1.3, 1.45], [-1.95, 0.95], [-2.25, 0.9]].map((p) => new THREE.Vector2(...p))), cg = new THREE.ExtrudeGeometry(sh, { depth: 1.75, bevelEnabled: false }); cg.translate(0, 0, -0.875); cg.rotateY(Math.PI / 2);
    const pal = [0xe6e7e8, 0x2b2e33, 0x8b9096, 0xb9bcc0, 0x3b4f74, 0x8a2624, 0x1c1d20, 0xd5d3cb], im = inst(cg, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.1 }), cars, (o, [x, z, t]) => { o.position.set(x, LOT, z); o.rotation.y = t; }, "cars"), c = new THREE.Color(); cars.forEach((_, i) => im.setColorAt(i, c.setHex(pal[Math.floor(rnd() * pal.length)])));
    const wg = new THREE.ExtrudeGeometry(new THREE.Shape([[-1.7, 0.98], [1.05, 0.98], [0.45, 1.38], [-1.22, 1.38]].map((p) => new THREE.Vector2(...p))), { depth: 1.79, bevelEnabled: false }); wg.translate(0, 0, -0.895); wg.rotateY(Math.PI / 2); inst(wg, M.void.mat, cars, (o, [x, z, t]) => { o.position.set(x, LOT, z); o.rotation.y = t; }, "car windows"); }
  return root;
}
