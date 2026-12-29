// Serverfarm CH1, 840 S Canal St, Chicago: an eight-level brown brick data center on the west side of Canal St, between
// Polk and Taylor Sts, as it stood in 2025. Sources, notes and the detail list: serverfarm-ch1.md.
//
// y = 0 is Canal St (184.2 m NAVD88), the same as canal-station. Canal St is raised here: the drives north and south of
// the building and Clinton St behind it lie 3.4 to 5.9 m lower, so the building shows more wall on those sides.
// MEASURED (2022 LiDAR, 2025 county orthophoto, OpenStreetMap): plan 80.9 x 64.7 m, turned 1.13 degrees; parapet +30.45; main roof
//   +26.2; sloped penthouse 27.9 to 37.8; side penthouses 30.5; tan roof 36.4 down to 31.3; chillers' tops about 33.5;
//   entrance roof +4.1; the drives' levels; the place of every chiller row, fan and penthouse.
// SCALED from the operator's photo (east and north walls) and Steven Vance's own 2016 photo (south wall), about +-0.4 m: bays,
//   window rows, louvers, joints. The south wall mirrors the north one. Brick color and stains from the 2016 daylight photo.
// ASSUMED: the west wall, dock doors, steelwork under the chillers, pipes,
//   planting species, furniture, wear.
// About 50,000 triangles, 23 materials (see serverfarm-ch1.json for the exact count).
const C0 = [-87.6401413, 41.8709439], KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
export const SERVERFARM_CH1_CENTRE = C0;
export const SERVERFARM_CH1_BBOX = [C0[0] - 47 / kx(C0[1]), C0[1] - 50 / KY, C0[0] + 59 / kx(C0[1]), C0[1] + 50 / KY].map((v) => +v.toFixed(6));

// OpenStreetMap ways 152449872 (building), 1236723082 (entrance), 1546834076 and 1546834077 (generators in the south drive), local metres
const OSM = [
  [[-41.11, -31.52], [39.82, -33.11], [40.38, -3.75], [40.54, 2.59], [41.1, 31.53], [-39.84, 33.12]],
  [[40.38, -3.75], [50.83, -4.03], [51.0, 2.31], [40.54, 2.59]],
  [[-5.01, 43.55], [-17.19, 43.87], [-17.29, 40.21], [-5.1, 39.89]],
  [[24.93, 42.92], [12.74, 43.24], [12.65, 39.59], [24.84, 39.26]],
];
const place = (origin) => { const dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY; return (r) => [...r, r[0]].flatMap(([x, z]) => [x + dx, z + dz]); };
/** The four mapped buildings this model stands in for, as closed rings of local metres. */
export function serverfarmCh1BuildingFootprints(origin = C0) { return OSM.map(place(origin)); }
/** The whole site (building, forecourt, both drives), for clearing the city layer's buildings and trees. */
export function serverfarmCh1Site(origin = C0) { return [place(origin)([[-45, -46.1], [50.4, -48], [52.3, 46], [-43.1, 47.9]])]; }

const TURN = 1.126 * Math.PI / 180, HU = 40.47, HV = 32.33;                       // half the plan, in its own frame: u east, v south
const TOP = 30.45, ROOF = 26.2, BASE = -6.4;
const ROWS = [[22.35, 24.3], [18.25, 20.2], [13.95, 16.0]], LOW = [[9.9, 11.7], [5.85, 7.5], [1.9, 3.85]], LOUV = [26.65, 28.25];
const FLOORS = [-2.2, 1.0, 4.85, 8.7, 12.85, 17.25, 21.35, 25.4, 28.9];
const lane = (u) => -3.45 - 2.4 * (u + 44) / 95.4;                                 // the drives' surface: falls to the east

/** parking: vans, cars and stall lines in the south drive (the Development Map turns it off). rim: plain walls from the sunken
 *  drives up to y = 0, for a map whose ground is flat at Canal St's level, and no buried outer edges, which such a map would show; or up to a
 *  height, -3.4 for a map whose flat ground is Clinton St's with this model lifted 3.4 m onto Canal St. */
export function buildServerfarmCh1({ THREE, origin = C0, parking = true, rim = false }) {
  const root = new THREE.Group(); root.name = "serverfarm-ch1";
  root.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const g = new THREE.Group(); g.rotation.y = TURN; root.add(g);
  let seed = 840; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const vary = (a) => 1 - a + 2 * a * rnd();

  // ---- materials ----
  const tex = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const gray = (v) => "rgb(" + [v, v, v].map((x) => Math.max(0, Math.min(255, Math.round(x)))).join(",") + ")";
  const speckle = (base, amp, n, size = 512) => tex(size, size, (c) => {
    c.fillStyle = gray(base); c.fillRect(0, 0, size, size);
    for (let i = 0; i < n; i++) { const s = 1 + rnd() * 3; c.fillStyle = gray(base + (rnd() - 0.5) * amp); c.fillRect(rnd() * size, rnd() * size, s, s); }
  });
  const brickT = tex(512, 512, (c) => {                                            // 4 m of brick, 48 courses
    c.fillStyle = gray(204); c.fillRect(0, 0, 512, 512); const h = 512 / 48;
    for (let r = 0; r < 48; r++) for (let i = -1; i < 16; i++) {
      const v = 222 + (rnd() - 0.5) * 30; c.fillStyle = "rgb(" + Math.round(v + 4) + "," + Math.round(v - 1) + "," + Math.round(v - 5) + ")";
      c.fillRect(i * 32 + (r % 2) * 16 + 1, r * h + 1, 30, h - 1.6);
    }
  });
  const agedT = tex(1024, 1024, (c) => {                                           // 12 m of weathered brick: pale bloom, dark runs (2016 photo)
    c.fillStyle = gray(206); c.fillRect(0, 0, 1024, 1024); const h = 1024 / 144;
    for (let r = 0; r < 144; r++) for (let i = -1; i < 48; i++) { const v = 225 + (rnd() - 0.5) * 34; c.fillStyle = "rgb(" + [v + 3, v - 1, v - 3].map(Math.round).join(",") + ")"; c.fillRect(i * 21.33 + (r % 2) * 10.67 + 0.6, r * h + 0.6, 20.2, h - 1.1); }
    for (let i = 0; i < 260; i++) { c.fillStyle = "rgba(255,250,246," + (0.05 + rnd() * 0.13).toFixed(3) + ")"; c.fillRect(rnd() * 1024, rnd() * 1024, 30 + rnd() * 160, 2 + rnd() * 9); }
    for (let i = 0; i < 46; i++) { const x = rnd() * 1000, y = rnd() * 640, L = 90 + rnd() * 290, q = c.createLinearGradient(0, y, 0, y + L); q.addColorStop(0, "rgba(92,74,70,0)"); q.addColorStop(0.2, "rgba(92,74,70," + (0.1 + rnd() * 0.16).toFixed(3) + ")"); q.addColorStop(1, "rgba(92,74,70,0)"); c.fillStyle = q; c.fillRect(x, y, 4 + rnd() * 20, L); }
  });
  const roofT = tex(512, 512, (c) => {                                             // membrane sheets, 3 m, with ponding marks
    c.fillStyle = gray(240); c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 26; i++) { const x = rnd() * 512, y = rnd() * 512, r = 20 + rnd() * 70, q = c.createRadialGradient(x, y, 2, x, y, r); q.addColorStop(0, "rgba(150,143,130,.16)"); q.addColorStop(1, "rgba(150,143,130,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
    c.fillStyle = "rgba(120,118,112,.42)"; for (let i = 0; i < 4; i++) c.fillRect(0, i * 128, 512, 2); c.fillRect(200, 0, 2, 128); c.fillRect(390, 256, 2, 128);
  });
  const louvT = tex(64, 64, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 64, 64); c.fillStyle = "#5c5c5c"; for (let i = 0; i < 4; i++) c.fillRect(i * 16, 0, 7, 64); });
  const ribT = tex(64, 64, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 64, 64); c.fillStyle = "#b9b9b9"; for (let i = 0; i < 4; i++) c.fillRect(i * 16, 0, 3, 64); });
  const gridT = tex(64, 64, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 64, 64); c.fillStyle = "#8b8b8b"; for (let i = 0; i < 4; i++) { c.fillRect(i * 16, 0, 6, 64); c.fillRect(0, i * 16, 64, 3); } });
  const fanT = tex(128, 128, (c) => {
    c.fillStyle = "#1a1c1d"; c.fillRect(0, 0, 128, 128); c.translate(64, 64); c.fillStyle = "#4b4f51";
    for (let i = 0; i < 7; i++) { c.rotate(Math.PI * 2 / 7); c.beginPath(); c.moveTo(6, -4); c.quadraticCurveTo(34, -20, 56, -10); c.lineTo(56, 5); c.quadraticCurveTo(30, 0, 6, 5); c.fill(); }
    c.strokeStyle = "#7c8082"; c.lineWidth = 1.5; for (const r of [20, 38, 55]) { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); }
    c.fillStyle = "#6d7173"; c.beginPath(); c.arc(0, 0, 11, 0, 7); c.fill();
  });
  const fine = speckle(228, 60, 9000);
  const M = {}, SIZE = {}, B = {};
  const mat = (name, color, map, size = 1, rough = 0.9, extra = {}) => {
    M[name] = new THREE.MeshStandardMaterial({ color, map: map || null, roughness: rough, metalness: 0, vertexColors: true, ...extra });
    M[name].name = "ch1-" + name; SIZE[name] = size; B[name] = { p: [], n: [], t: [], c: [] };
  };
  mat("brick", 0xae9d97, brickT, 4); mat("aged", 0xc4b1aa, agedT, 12); mat("joint", 0x4a3f39); mat("glass", 0xffffff, null, 1, 0.5, { metalness: 0.1 });
  mat("frame", 0x35302d, null, 1, 0.7); mat("louver", 0x4c4744, louvT, 1.2, 0.8); mat("membrane", 0xe4e3dd, roofT, 12);
  mat("tan", 0xb9ab95, ribT, 1.6, 0.8); mat("panel", 0xc9ccca, ribT, 1.6, 0.75); mat("blue", 0x8e98a2, louvT, 1.6, 0.75);
  mat("steel", 0xa9aeb0, null, 1, 0.65, { metalness: 0.15 }); mat("grate", 0xa5aaaa, gridT, 1, 0.8); mat("coil", 0x4d5254, ribT, 0.5, 0.8);
  mat("pipe", 0xd6dad9, null, 1, 0.6); mat("dark", 0x26282a, null, 1, 0.9); mat("walk", 0xbdb6a8, fine, 5); mat("asphalt", 0x77746f, fine, 7);
  mat("soil", 0x4b4a33, fine, 3); mat("white", 0xe9e9e6, null, 1, 0.6); mat("warm", 0xffd9a0, null, 1, 0.8, { emissive: 0x6b4a20 });

  // ---- geometry: quads and boxes gathered per material ----
  const tri = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  const quad = (m, a, b, c, d, want, shade = 1) => {                               // corners in order; "want" points roughly outward
    e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); e2.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); tri.crossVectors(e1, e2).normalize();
    let q = [a, b, c, a, c, d];
    if (tri.x * want[0] + tri.y * want[1] + tri.z * want[2] < 0) { tri.negate(); q = [a, c, b, a, d, c]; }
    const o = B[m], s = SIZE[m], sh = Array.isArray(shade) ? shade : [shade, shade, shade], ax = Math.abs(tri.x), ay = Math.abs(tri.y), az = Math.abs(tri.z);
    for (const p of q) {
      o.p.push(p[0], p[1], p[2]); o.n.push(tri.x, tri.y, tri.z); o.c.push(sh[0], sh[1], sh[2]);
      if (ay > 0.5) o.t.push(p[0] / s, p[2] / s); else if (ax > az) o.t.push(p[2] / s, p[1] / s); else o.t.push(p[0] / s, p[1] / s);
    }
  };
  const box = (m, x0, x1, y0, y1, z0, z1, shade = 1, skip = "b") => {              // skip: faces left out (b t w e n s)
    const has = (f) => !skip.includes(f);
    if (has("t")) quad(m, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0], shade);
    if (has("b")) quad(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], shade);
    if (has("w")) quad(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], shade);
    if (has("e")) quad(m, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [1, 0, 0], shade);
    if (has("n")) quad(m, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1], shade);
    if (has("s")) quad(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], shade);
  };
  // a box whose top slopes from yW (west) to yE (east)
  const wedge = (side, top, x0, x1, z0, z1, y0, yW, yE, eastMat = side) => {
    quad(top, [x0, yW, z0], [x1, yE, z0], [x1, yE, z1], [x0, yW, z1], [0, 1, 0]);
    quad(side, [x0, y0, z0], [x0, y0, z1], [x0, yW, z1], [x0, yW, z0], [-1, 0, 0]);
    quad(eastMat, [x1, y0, z0], [x1, y0, z1], [x1, yE, z1], [x1, yE, z0], [1, 0, 0]);
    for (const [z, d] of [[z0, -1], [z1, 1]]) quad(side, [x0, y0, z], [x1, y0, z], [x1, yE, z], [x0, yW, z], [0, 0, d]);
  };
  const pipe = (m, a, b, r, seg = 8) => {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), s = Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const p = new THREE.Vector3().crossVectors(d, s).normalize(), q = new THREE.Vector3().crossVectors(d, p);
    const at = (o, i) => { const t = i / seg * Math.PI * 2, c = Math.cos(t) * r, n = Math.sin(t) * r; return [o[0] + p.x * c + q.x * n, o[1] + p.y * c + q.y * n, o[2] + p.z * c + q.z * n]; };
    for (let i = 0; i < seg; i++) { const t = (i + 0.5) / seg * Math.PI * 2, c = Math.cos(t), n = Math.sin(t); quad(m, at(a, i), at(b, i), at(b, i + 1), at(a, i + 1), [p.x * c + q.x * n, p.y * c + q.y * n, p.z * c + q.z * n]); }
  };
  const Q = (x, z) => [x - 0.01965 * z, z + 0.01965 * x];                          // compass metres to the building's frame

  // ---- facades. Each has a = metres along it, y, and d = metres out from the wall ----
  const face = (at, n) => ({ P: (a, y, d) => at(a, d).length === 2 ? [at(a, d)[0], y, at(a, d)[1]] : null, n });
  const FACES = {
    east: face((a, d) => [HU + d, a], [1, 0, 0]), west: face((a, d) => [-HU - d, a], [-1, 0, 0]),
    north: face((a, d) => [a, -HV - d], [0, 0, -1]), south: face((a, d) => [a, HV + d], [0, 0, 1]),
  };
  const fq = (f, m, a0, a1, y0, y1, d, shade) => quad(m, f.P(a0, y0, d), f.P(a1, y0, d), f.P(a1, y1, d), f.P(a0, y1, d), f.n, shade);
  const reveal = (f, a0, a1, y0, y1, d0, d1, m = "brick", s = 0.8) => {            // the four sides of an opening, facing into it
    const mid = f.P((a0 + a1) / 2, (y0 + y1) / 2, 0);
    const toward = (p, q) => { const c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]; return [mid[0] - c[0], mid[1] - c[1], mid[2] - c[2]]; };
    for (const a of [a0, a1]) quad(m, f.P(a, y0, d0), f.P(a, y0, d1), f.P(a, y1, d1), f.P(a, y1, d0), toward(f.P(a, y0, d0), f.P(a, y1, d1)), s);
    for (const y of [y0, y1]) quad(m, f.P(a0, y, d0), f.P(a0, y, d1), f.P(a1, y, d1), f.P(a1, y, d0), [0, y === y0 ? 1 : -1, 0], s);
  };
  const strip = (f, m, a0, a1, y0, y1, d, t, s = 1) => { fq(f, m, a0, a1, y0, y1, d + t, s); reveal2(f, m, a0, a1, y0, y1, d, d + t, s); };
  const reveal2 = (f, m, a0, a1, y0, y1, d0, d1, s) => {                           // the four sides of a raised strip, facing away from it
    const u = f.P(1, 0, 0), v = f.P(0, 0, 0), dir = [u[0] - v[0], 0, u[2] - v[2]];
    quad(m, f.P(a0, y0, d0), f.P(a0, y0, d1), f.P(a0, y1, d1), f.P(a0, y1, d0), [-dir[0], 0, -dir[2]], s);
    quad(m, f.P(a1, y0, d0), f.P(a1, y0, d1), f.P(a1, y1, d1), f.P(a1, y1, d0), dir, s);
    quad(m, f.P(a0, y1, d0), f.P(a0, y1, d1), f.P(a1, y1, d1), f.P(a1, y1, d0), [0, 1, 0], s);
    quad(m, f.P(a0, y0, d0), f.P(a0, y0, d1), f.P(a1, y0, d1), f.P(a1, y0, d0), [0, -1, 0], s);
  };
  // the wall itself: cut at every bay and floor line, each panel a slightly different brown, grimy near the ground
  const wall = (f, a0, a1, y0, y1, holes, cuts, aged = () => false) => {
    const uniq = (v, lo, hi) => [...new Set([lo, hi, ...v.filter((q) => q > lo + 0.01 && q < hi - 0.01)].map((q) => +q.toFixed(3)))].sort((p, q) => p - q);
    const A = uniq([...cuts, ...holes.flatMap((h) => [h[0], h[1]])], a0, a1), Y = uniq([...FLOORS, ...holes.flatMap((h) => [h[2], h[3]])], y0, y1), tone = {};
    for (let i = 0; i + 1 < A.length; i++) for (let j = 0; j + 1 < Y.length; j++) {
      const am = (A[i] + A[i + 1]) / 2, ym = (Y[j] + Y[j + 1]) / 2; if (holes.some((h) => am > h[0] && am < h[1] && ym > h[2] && ym < h[3])) continue;
      const k = cuts.filter((c) => c < am).length + "/" + FLOORS.filter((c) => c < ym).length; tone[k] ||= vary(0.055);
      const s = tone[k] * (ym < 1 ? 0.86 : ym > 28.9 ? 0.96 : 1); fq(f, aged(am) ? "aged" : "brick", A[i], A[i + 1], Y[j], Y[j + 1], 0, [s, s * 0.99, s * 0.98]);
    }
  };
  const DEEP = -0.7;
  const panes = (f, a0, a1, y0, y1, d, dark = 0.12) => {                           // tinted glass, most of it with blinds down behind
    const n = Math.max(2, Math.round((a1 - a0) / 1.45)), w = (a1 - a0) / n, bay = rnd();
    for (let i = 0; i < n; i++) {
      const open = rnd() < dark || bay < dark * 0.6, s = open ? 0.045 + rnd() * 0.03 : 0.27 + rnd() * 0.06;
      fq(f, "glass", a0 + i * w, a0 + (i + 1) * w, y0, y1, d, open ? [s, s * 1.08, s * 1.12] : [s, s, s * 0.88]);
      if (i) strip(f, "frame", a0 + i * w - 0.035, a0 + i * w + 0.035, y0, y1, d, 0.07);
    }
    strip(f, "frame", a0, a1, y0, y0 + 0.09, d, 0.12, 1.5);
  };
  const joint = (f, a, y0, y1, w = 0.07) => strip(f, "joint", a - w / 2, a + w / 2, y0, y1, 0, 0.035);
  // bays: [from, to] of each window bay; base: the lowest opening's sill
  const BLANK = [-37.2, -31.3, -23.55];                                            // joints in the blank third (2016 photo)
  const windowed = (f, a0, a1, bays, louvers, base, lobby = -1) => {
    const m = 0.48, holes = [], open = bays.map(([p, q]) => [p + m, q - m]);
    open.forEach(([p, q], i) => { for (const [y0, y1] of ROWS) holes.push([p, q, y0, y1]); if (i !== lobby) holes.push([p, q, base, LOW[0][1]]); else holes.push([p, q, 0.8, LOW[0][1]]); });
    for (const [i, j] of louvers) holes.push([typeof i === "number" ? open[i][0] : i[0], typeof i === "number" ? open[j][1] : i[1], ...LOUV]);
    wall(f, a0, a1, BASE, TOP, holes, f === FACES.east ? bays.flat() : [...BLANK, ...bays.flat()], (a) => f !== FACES.east && a < -15.8);
    open.forEach(([p, q], i) => {
      for (const [y0, y1] of ROWS) { reveal(f, p, q, y0, y1, 0, DEEP); panes(f, p, q, y0, y1, DEEP, 0.035); }
      const b = i === lobby ? 0.8 : base; reveal(f, p, q, b, LOW[0][1], 0, DEEP);
      const low = LOW.map(([y0, y1], k) => [k === 2 ? b : y0, y1]);
      low.forEach(([y0, y1], k) => { if (i === lobby && k === 2) return; panes(f, p, q, y0, y1, DEEP, k ? 0.5 : 0.2); });
      for (const [y0, y1] of [[LOW[1][1], LOW[0][0]], [LOW[2][1], LOW[1][0]]]) { fq(f, "brick", p, q, y0, y1, -0.4, 0.86 * vary(0.04)); for (const y of [y0, y1]) quad("brick", f.P(p, y, -0.4), f.P(q, y, -0.4), f.P(q, y, DEEP), f.P(p, y, DEEP), [0, y === y1 ? 1 : -1, 0], 0.7); }
    });
    for (const h of holes.filter((h) => h[2] === LOUV[0])) { reveal(f, h[0], h[1], h[2], h[3], 0, -0.35); fq(f, "louver", h[0], h[1], h[2], h[3], -0.35); }
    for (const a of new Set(bays.flat())) { joint(f, a, LOW[0][1] + 0.2, LOUV[0] - 0.15); joint(f, a, LOUV[1] + 0.15, TOP); joint(f, a, BASE, LOW[0][1] - 0.1); }
  };
  const eastBays = Array.from({ length: 9 }, (_, i) => [-29.03 + i * 6.45, -29.03 + (i + 1) * 6.45]);
  windowed(FACES.east, -HV, HV, eastBays, [[0, 2], [3, 5], [6, 8]], 1.15, 4);
  const sideBays = [...Array.from({ length: 6 }, (_, i) => [-15.8 + i * 7.75, -15.8 + (i + 1) * 7.75]), [30.7, 37.2]];
  for (const k of ["north", "south"]) {
    const f = FACES[k]; windowed(f, -HU, HU, sideBays, [[6, 6], [4, 5], [2, 3], [0, 1], [[-36.75, -31.75]], [[-30.85, -16.25]]], LOW[2][0]);
    for (const a of BLANK) { joint(f, a, BASE, LOUV[0] - 0.1); joint(f, a, LOUV[1] + 0.1, TOP); }
    for (const y of [0, ...LOW.map((r) => r[1]), ...ROWS.map((r) => r[1])]) for (const [p, q] of [[-HU, -37.3], [-37.1, -31.4], [-31.2, -23.65], [-23.45, -15.9]]) strip(f, "joint", p, q, y - 0.03, y + 0.03, 0, 0.03);
  }
  { // the west wall: panelled brick, lower between its two corner blocks (LiDAR); louvers and doors assumed
    const f = FACES.west, cuts = [-23.2, -15.5, -7.75, 0, 7.75, 15.5, 23.4], lv = [[-14.6, -8.6], [-6.9, -0.9], [0.9, 6.9], [8.6, 14.6]].map(([p, q]) => [p, q, 21.6, 23.6]);
    const vents = [[-21.5, -17.2, 0.4, 2.8], [16.8, 21.6, 0.4, 2.8]];
    const all = () => true; wall(f, -HV, -23.2, BASE, TOP, [], [], all); wall(f, 23.4, HV, BASE, TOP, [], [], all); wall(f, -23.2, 23.4, BASE, ROOF + 0.45, [...lv, ...vents], cuts, all);
    for (const h of [...lv, ...vents]) { reveal(f, ...h, 0, -0.3); fq(f, "louver", ...h, -0.3); }
    for (const a of cuts) joint(f, a, BASE, ROOF + 0.4);
    for (const y of FLOORS.slice(1, 7)) for (let i = 0; i + 1 < cuts.length; i++) strip(f, "joint", cuts[i] + 0.06, cuts[i + 1] - 0.06, y - 0.03, y + 0.03, 0, 0.03);
    for (const a of [-11.6, 11.6]) { strip(f, "frame", a - 2.2, a + 2.2, -3.4, 0.9, 0, 0.08); strip(f, "panel", a - 1.95, a + 1.95, -3.4, 0.65, 0.08, 0.06, 0.72); }
    strip(f, "frame", -0.6, 0.6, -3.4, -1.1, 0, 0.1);
  }
  for (const a of [3.8, 11.6, 19.4]) {                                              // dock doors on the south drive (assumed)
    const f = FACES.south, y = lane(a) - 0.05; strip(f, "frame", a - 2.1, a + 2.1, y, y + 4.4, 0, 0.1); strip(f, "panel", a - 1.8, a + 1.8, y + 0.9, y + 4.1, 0.1, 0.06, 0.75);
    strip(f, "dark", a - 2.05, a - 1.75, y + 0.5, y + 1.3, 0.1, 0.25); strip(f, "dark", a + 1.75, a + 2.05, y + 0.5, y + 1.3, 0.1, 0.25);
    strip(f, "steel", a - 2.4, a + 2.4, y + 4.45, y + 4.6, 0, 1.3, 0.8);
  }
  // copings and the parapet's inner faces
  const I = 0.55, cop = (x0, x1, z0, z1, y = TOP) => box("joint", x0, x1, y, y + 0.12, z0, z1, 1.7, "");
  cop(-HU - 0.06, HU + 0.06, -HV - 0.06, -HV + I); cop(-HU - 0.06, HU + 0.06, HV - I, HV + 0.06); cop(HU - I, HU + 0.06, -HV + I, HV - I);
  quad("membrane", [-16, ROOF, -HV + I], [HU - I, ROOF, -HV + I], [HU - I, TOP, -HV + I], [-16, TOP, -HV + I], [0, 0, 1], 0.86);
  quad("membrane", [-16, ROOF, HV - I], [HU - I, ROOF, HV - I], [HU - I, TOP, HV - I], [-16, TOP, HV - I], [0, 0, -1], 0.86);
  quad("membrane", [HU - I, ROOF, -HV + I], [HU - I, ROOF, HV - I], [HU - I, TOP, HV - I], [HU - I, TOP, -HV + I], [-1, 0, 0], 0.86);

  // ---- roofs ----
  quad("membrane", [-HU, ROOF, -HV + I], [HU - I, ROOF, -HV + I], [HU - I, ROOF, HV - I], [-HU, ROOF, HV - I], [0, 1, 0]);
  for (const [z0, z1, open, s] of [[-HV + I, -23.2, 23.2, 1], [23.4, HV - I, 23.4, -1]]) {   // the two corner blocks
    const zi = s > 0 ? z1 : z0;
    quad("membrane", [-HU, TOP - 0.12, z0], [-16, TOP - 0.12, z0], [-16, TOP - 0.12, z1], [-HU, TOP - 0.12, z1], [0, 1, 0], 0.98);
    quad("brick", [-HU, ROOF, zi], [-16, ROOF, zi], [-16, TOP, zi], [-HU, TOP, zi], [0, 0, s], 0.95); quad("brick", [-16, ROOF, z0], [-16, ROOF, z1], [-16, TOP, z1], [-16, TOP, z0], [1, 0, 0], 0.95);
    cop(-HU - 0.06, -HU + 0.3, z0, z1); cop(-HU + 0.3, -16, s > 0 ? z1 - 0.3 : z0, s > 0 ? z1 : z0 + 0.3); cop(-16.3, -16, s > 0 ? z0 : z0 + 0.3, s > 0 ? z1 - 0.3 : z1);
    box("frame", -20.6, -19.5, ROOF, ROOF + 2.2, s > 0 ? zi : zi - 0.08, s > 0 ? zi + 0.08 : zi);
  }
  cop(-HU - 0.06, -HU + 0.35, -23.2, 23.4, ROOF + 0.45); quad("membrane", [-HU + 0.35, ROOF, -23.2], [-HU + 0.35, ROOF, 23.4], [-HU + 0.35, ROOF + 0.45, 23.4], [-HU + 0.35, ROOF + 0.45, -23.2], [1, 0, 0], 0.9);
  wedge("panel", "membrane", -1.6, 15.3, -19.0, 19.5, ROOF, 27.9, 37.8, "blue");
  box("tan", -1.75, -1.6, 27.7, 28.0, -19.0, 19.5, 0.8, ""); box("panel", 15.3, 15.5, 37.5, 37.95, -19.0, 19.5, 0.8, "");
  for (const [z0, z1] of [[-23.6, -11.4], [11.5, 23.8]]) {
    box("panel", 15.5, 31.9, ROOF, 30.35, z0, z1, 0.95, "bt"); box("membrane", 15.4, 32.0, 30.35, 30.55, z0 - 0.1, z1 + 0.1, 1, "");
    box("louver", 31.9, 31.98, 27.2, 29.2, z0 + 2.5, z1 - 2.5); box("frame", 19.5, 20.5, ROOF, ROOF + 2.15, z0 < 0 ? z0 - 0.07 : z1, z0 < 0 ? z0 : z1 + 0.07);
  }
  wedge("tan", "tan", 24.0, 32.0, -11.3, 11.4, ROOF, 36.4, 31.3);
  { const s = (36.4 - 31.3) / 8, y = (x) => 36.4 - (x - 24) * s + 0.06; quad("dark", [24.25, y(24.25), -7.5], [25.4, y(25.4), -7.5], [25.4, y(25.4), 7.7], [24.25, y(24.25), 7.7], [0, 1, 0]); }
  // the cooling towers in the slot between the two sloped roofs: four cells, big fans
  box("coil", 16.5, 23.4, ROOF, 36.2, -7.1, 7.2, 0.9, "bt"); box("steel", 16.3, 23.6, 36.2, 36.45, -7.3, 7.4, 0.62, "");
  quad("dark", [15.5, 30.0, -11.3], [24, 30.0, -11.3], [24, 30.0, 11.4], [15.5, 30.0, 11.4], [0, 1, 0]);
  for (const z of [-9.2, 9.3]) for (const y of [33.2, 36.2]) box("steel", 15.5, 24, y, y + 0.22, z - 0.1, z + 0.1, 0.7, "");
  for (const x of [17.2, 20, 22.8]) for (const [z0, z1] of [[-11.3, -7.3], [7.4, 11.4]]) box("steel", x - 0.1, x + 0.1, 36.42, 36.6, z0, z1, 0.7, "");
  for (const z of [-11.4, 11.5]) box("tan", 15.5, 24.0, 30.55, 37.3, z - 0.13, z + 0.13, 0.97, "bw");   // ribbed walls closing the slot's ends, and the guard rail above (2016 photo)
  for (const z of [-11.4, 11.5]) { box("steel", 15.6, 23.9, 38.4, 38.5, z - 0.05, z + 0.05, 1, ""); for (const x of [15.65, 19.7, 23.85]) box("steel", x - 0.05, x + 0.05, 37.3, 38.4, z - 0.05, z + 0.05, 1); }
  // ducts beside the penthouse, hatch, small units, pipes, drains
  box("panel", -7.3, 15, ROOF, ROOF + 1.1, -22.7, -21.8, 0.95); box("panel", -5.6, 15, ROOF, ROOF + 1.1, 23.2, 24.1, 0.95);
  box("steel", 33.6, 35.0, ROOF, ROOF + 1.4, -12.2, -10.0, 0.8);
  const unit = (x, z, y, w, d, h) => { const [u, v] = Q(x, z); box("steel", u - w / 2, u + w / 2, y + 0.25, y + h, v - d / 2, v + d / 2, 1.05, ""); box("coil", u - w / 2 - 0.02, u + w / 2 + 0.02, y + 0.45, y + h - 0.35, v - d / 2 - 0.02, v + d / 2 + 0.02, 1, "bt"); for (const s of [-1, 1]) box("dark", u - w / 2, u + w / 2, y, y + 0.25, v + s * d * 0.35 - 0.08, v + s * d * 0.35 + 0.08); };
  unit(-29.6, 28.6, TOP - 0.12, 1.2, 1.7, 1.4); unit(-24.5, 28.9, TOP - 0.12, 1.2, 1.7, 1.4); unit(-33.5, -27.5, TOP - 0.12, 0.8, 0.8, 0.9); unit(-28, 21.6, ROOF, 1.5, 1.6, 1.9); unit(-25.5, 21.6, ROOF, 1.5, 1.6, 1.9);
  unit(3.4, 26.2, ROOF, 1, 1, 1.1); unit(3.4, 28.3, ROOF, 1, 1, 1.1); unit(-13, 26.5, ROOF, 1.6, 1.2, 1.2); unit(-6.3, -28.6, ROOF, 1, 1.6, 1.3); unit(-6.3, -25, ROOF, 1, 1.6, 1.3); unit(36, 5.5, ROOF, 1, 1.4, 1);
  for (const [a, b] of [[[-5.6, 25], [-5.6, 30]], [[-5.6, 28], [0.5, 28]], [[0.5, 28], [0.5, 30]], [[-2.5, 28], [-2.5, 30]]]) pipe("pipe", [a[0], ROOF + 0.55, a[1]], [b[0], ROOF + 0.55, b[1]], 0.16);
  for (const [x, z] of [[-5.6, 25], [-5.6, 30], [0.5, 30], [-2.5, 30], [0.5, 28]]) pipe("pipe", [x, ROOF, z], [x, ROOF + 0.6, z], 0.16);
  for (const [x, z] of [[34, -26], [34, 24], [10, -28], [10, 28], [22, -28], [22, 28], [-12, -20], [35, 14]]) { pipe("steel", [x, ROOF, z], [x, ROOF + 0.7, z], 0.12, 6); box("dark", x - 0.16, x + 0.16, ROOF + 0.7, ROOF + 0.85, z - 0.16, z + 0.16, 1, ""); }
  // steel braces behind the tall parapets, at the bays (seen on the north side in the 2025 aerial), and floodlights on top
  for (const a of [-8.05, -0.3, 7.45, 15.2, 22.95, 30.7]) for (const s of [-1, 1]) {
    const z = s * (HV - I); quad("steel", [a - 0.1, ROOF, z - s * 1.7], [a + 0.1, ROOF, z - s * 1.7], [a + 0.1, TOP - 0.7, z - s * 0.02], [a - 0.1, TOP - 0.7, z - s * 0.02], [0, 1, -s], 0.8);
    box("steel", a - 0.12, a + 0.12, ROOF, TOP - 0.6, Math.min(z, z - s * 0.2), Math.max(z, z - s * 0.2), 0.8);
  }
  for (const s of [-1, 1]) for (let i = 0; i < (s < 0 ? 7 : 11); i++) {
    const a = -15.4 + i * (s < 0 ? 7.7 : 5.15), z = s * (HV - 0.25); pipe("steel", [a, TOP + 0.1, z], [a, TOP + 0.75, z], 0.04, 5);
    for (const q of [-0.3, 0.3]) box("steel", a + q - 0.2, a + q + 0.2, TOP + 0.65, TOP + 1.0, z - 0.17, z + 0.17, 0.9, "");
  }
  for (let i = 0; i < 9; i++) { const z = -25.8 + i * 6.45; box("steel", HU - I - 0.2, HU - I, ROOF, TOP - 0.6, z - 0.1, z + 0.1, 0.8); }

  // ---- the chillers: twelve, in two rows of six, on a steel platform over the west half of the roof ----
  const PLAT = 29.7, X = [-34.9, -29.4, -24.1, -18.6, -13.3, -7.8], fans = [];
  const bars = (x0, x1, z0, z1) => box("grate", x0, x1, PLAT - 0.12, PLAT, z0, z1, 1, "");
  for (const x of X) for (const [z0, z1] of [[-14.6, -1.2], [2.4, 15.8]]) {
    box("steel", x - 1.0, x + 1.0, PLAT + 0.02, PLAT + 0.75, z0 + 0.2, z1 - 0.2, 0.92, "b");
    for (const s of [-1, 1]) quad("coil", [x + s * 0.8, PLAT + 0.75, z0 + 0.1], [x + s * 0.8, PLAT + 0.75, z1 - 0.1], [x + s * 1.4, PLAT + 2.75, z1 - 0.1], [x + s * 1.4, PLAT + 2.75, z0 + 0.1], [s, 0, 0]);
    for (const [z, d] of [[z0 + 0.1, -1], [z1 - 0.1, 1]]) quad("white", [x - 0.8, PLAT + 0.75, z], [x + 0.8, PLAT + 0.75, z], [x + 1.4, PLAT + 2.75, z], [x - 1.4, PLAT + 2.75, z], [0, 0, d], 0.85);
    box("white", x - 1.45, x + 1.45, PLAT + 2.75, PLAT + 3.0, z0, z1, 0.72, "");
    for (let i = 0; i < 10; i++) for (const s of [-1, 1]) fans.push([x + s * 0.7, PLAT + 3.0, z0 + 0.67 + i * 1.34]);
    box("white", x - 0.55, x + 0.55, PLAT + 0.02, PLAT + 1.9, z0 < 0 ? z0 - 0.85 : z1 + 0.35, z0 < 0 ? z0 - 0.35 : z1 + 0.85, 0.9, "b");   // its control cabinet
  }
  for (let i = 0; i < 7; i++) { const x = i ? (i < 6 ? (X[i - 1] + X[i]) / 2 : -5.6) : -37.4, w = i % 6 ? 0.95 : 0.55; bars(x - w, x + w, -15.4, -1.2); bars(x - w, x + w, 2.4, 16.6); for (const s of [-1, 1]) { box("steel", x - 0.12, x + 0.12, PLAT - 0.5, PLAT - 0.14, s < 0 ? -17 : 0.62, s < 0 ? 0.58 : 18.2, 0.8, ""); } for (const z of [-16.6, -8, 0.6, 9.2, 17.8]) box("steel", x - 0.14, x + 0.14, ROOF, PLAT - 0.5, z - 0.14, z + 0.14, 0.8); }
  bars(-38, -5, -17, -15.4); bars(-38, -5, 16.6, 18.2); bars(-38, -5, -1.2, 2.4);
  for (const z of [-0.6, 0.05, 1.15, 1.8]) pipe("pipe", [-37.8, PLAT + 0.55, z], [-3.9, PLAT + 0.55, z], 0.24);
  for (const z of [-0.6, 0.05, 1.15, 1.8]) { pipe("pipe", [-3.9, PLAT + 0.75, z], [-3.9, ROOF, z], 0.24); for (const x of X) pipe("pipe", [x + (z < 0.5 ? 0.3 : -0.3), PLAT + 0.55, z < 0.5 ? -1.3 : 2.5], [x + (z < 0.5 ? 0.3 : -0.3), PLAT + 0.55, z], 0.11, 6); }
  for (const x of [-37, -28.5, -20, -11.5]) box("steel", x - 0.08, x + 0.08, PLAT, PLAT + 0.3, -1, 2.2, 0.8);
  pipe("pipe", [-37.2, ROOF + 0.6, -18.2], [-28, ROOF + 0.6, -18.2], 0.28); pipe("pipe", [-28, ROOF + 0.6, -18.2], [-28, ROOF + 0.6, -23.2], 0.28); pipe("pipe", [-37.2, ROOF + 0.6, -18.2], [-37.2, ROOF + 0.6, -15], 0.28);
  for (const [x, z] of [[-34, -18.2], [-30, -18.2], [-28, -21]]) box("dark", x - 0.3, x + 0.3, ROOF, ROOF + 0.34, z - 0.3, z + 0.3);
  const rail = (x0, z0, x1, z1, y, step = 2.2) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / step); for (const h of [0.55, 1.05]) box("steel", Math.min(x0, x1) - 0.03, Math.max(x0, x1) + 0.03, y + h - 0.03, y + h + 0.03, Math.min(z0, z1) - 0.03, Math.max(z0, z1) + 0.03, 0.9, ""); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; box("steel", x - 0.035, x + 0.035, y, y + 1.05, z - 0.035, z + 0.035, 0.9); } };
  rail(-38, -17, -5, -17, PLAT); rail(-38, 18.2, -5, 18.2, PLAT); rail(-38, -17, -38, 18.2, PLAT); rail(-5, -17, -5, -1, PLAT); rail(-5, 2.6, -5, 18.2, PLAT);
  for (let i = 0; i < 12; i++) box("grate", -3.0 - i * 0.16, -2.7 - i * 0.16, ROOF + 0.28 * (i + 1) - 0.05, ROOF + 0.28 * (i + 1), -4.4, -3.4, 1, "");   // stair up
  for (const z of [-4.44, -3.36]) quad("steel", [-2.7, ROOF, z], [-2.5, ROOF + 0.25, z], [-4.9, PLAT, z], [-4.9, PLAT - 0.35, z], [0, 0, z < -4 ? -1 : 1], 0.8);

  // ---- the entrance: a flat dark canopy to the sidewalk, lit lobby doors behind ----
  box("frame", HU, 51.2, 3.55, 4.1, -4.0, 2.75, 1.2, "bw"); box("joint", HU + 0.05, 51.0, 4.1, 4.14, -3.85, 2.6, 1.15); quad("warm", [HU, 3.54, -3.9], [51.1, 3.54, -3.9], [51.1, 3.54, 2.65], [HU, 3.54, 2.65], [0, -1, 0], 0.8);
  for (const u of [42.6, 46.6, 50.6]) for (const v of [-3.75, 2.5]) box("frame", u - 0.12, u + 0.12, 0.05, 3.55, v - 0.12, v + 0.12, 1.1);
  { const f = FACES.east, p = eastBays[4][0] + 0.52, q = eastBays[4][1] - 0.52; fq(f, "warm", p, q, 0.8, 3.85, DEEP, 0.75); for (let i = 0; i <= 5; i++) { const a = p + (q - p) * i / 5; strip(f, "frame", a - 0.05, a + 0.05, 0.8, 3.85, DEEP, 0.1); } strip(f, "frame", p, q, 3.0, 3.12, DEEP, 0.12); }
  box("walk", HU, 48.6, 0, 0.8, -4.6, 3.4, 1.02, "bw"); for (let i = 0; i < 5; i++) box("walk", 48.6 + i * 0.45, 49.05 + i * 0.45, 0, 0.8 - (i + 1) * 0.133, -4.6, 3.4, 0.94 + (i % 2) * 0.05, "bw");

  // ---- Canal St side: sidewalk, raised planted beds behind a low brick wall ----
  const WU = 51.0, clumps = [], beds = [[-32.3, -4.6], [3.4, 32.3]];
  quad("walk", [WU + 0.4, 0, -47], [57, 0, -47], [57, 0, 47], [WU + 0.4, 0, 47], [0, 1, 0]); quad("walk", [WU, 0, -4.6], [WU + 0.4, 0, -4.6], [WU + 0.4, 0, 3.4], [WU, 0, 3.4], [0, 1, 0]);
  if (!rim) quad("walk", [57, -6.4, -47], [57, -6.4, 47], [57, 0, 47], [57, 0, -47], [1, 0, 0], 0.7);
  if (!rim) for (const [z, d] of [[-47, -1], [47, 1]]) quad("walk", [WU, -6.4, z], [57, -6.4, z], [57, 0, z], [WU, 0, z], [0, 0, d], 0.7);
  for (const [z0, z1] of beds) {
    box("walk", HU, 45.2, 0, 0.85, z0, z1, 0.97, "bwens"); box("soil", 45.2, WU, 0, 0.78, z0, z1, 1, "bwens"); box("walk", 45.0, 45.3, 0.78, 0.97, z0, z1, 1.03, ""); box("brick", WU, WU + 0.4, 0, 1.0, z0, z1, 0.95, z0 < 0 ? "btn" : "bts"); box("walk", WU - 0.06, WU + 0.46, 1.0, 1.12, z0, z1, 1.03, "");
    const zi = z0 < 0 ? z1 : z0; box("brick", 45.3, WU, 0, 1.0, z0 < 0 ? zi - 0.35 : zi, z0 < 0 ? zi : zi + 0.35, 0.95, "b");
    for (let z = z0 + 1.2; z < z1 - 1; z += 0.62) { for (const x of [46.0, 46.5]) clumps.push([x + rnd() * 0.2, 1.2, z, 0.55 + rnd() * 0.12, 0.62, 0]); for (let k = 0; k < 4; k++) clumps.push([47.2 + rnd() * 3.4, 0.95, z + rnd() * 0.6, 0.3 + rnd() * 0.22, 0.4 + rnd() * 0.35, 1 + (rnd() * 2 | 0)]); }
    const zo = z0 < 0 ? z0 : z1; quad("brick", [HU, -6.4, zo], [WU, -6.4, zo], [WU, 0.85, zo], [HU, 0.85, zo], [0, 0, z0 < 0 ? -1 : 1], 0.88); rail(HU + 0.1, zo + (z0 < 0 ? 0.15 : -0.15), WU, zo + (z0 < 0 ? 0.15 : -0.15), 0.85);
  }
  for (const [z0, z1] of [[-47, -32.3], [32.3, 47]]) { box("walk", WU, WU + 0.4, -6.4, 1.0, z0, z1, 0.88, "b"); box("walk", WU - 0.06, WU + 0.46, 1.0, 1.12, z0, z1, 1, ""); }   // retaining wall
  for (const z of [-24, -22.2, -20.4, 12, 13.8, 15.6]) { for (const x of [52.4, 53.1]) box("frame", x - 0.03, x + 0.03, 0, 0.85, z - 0.03, z + 0.03); box("frame", 52.37, 53.13, 0.79, 0.85, z - 0.03, z + 0.03, 1, ""); }   // bike racks
  for (const z of [-7.2, 5.6]) { box("walk", 51.9, 52.7, 0, 0.45, z - 1, z + 1, 1.05, "b"); box("steel", 55.2, 55.75, 0, 1.0, z + 2.0, z + 2.5, 0.5); }
  for (const z of [-5.6, 4.4]) pipe("steel", [47.4, 0.7, z], [47.4, 14.5, z], 0.09);                       // flagpoles, bare in the photo
  for (const [u, v, y] of [[44.2, -34.2, -5.7], [46.6, 36.4, -5.8]]) { pipe("frame", [u, y, v], [u, 18.4, v], 0.16); box("frame", u - 0.95, u + 0.95, 18.3, 18.75, v - 0.95, v + 0.95, 1.3, ""); }

  // ---- the drives, below Canal St, and the walk along Clinton St ----
  const slope = (m, x0, x1, z0, z1, dy = 0, s = 1) => quad(m, [x0, lane(x0) + dy, z0], [x1, lane(x1) + dy, z0], [x1, lane(x1) + dy, z1], [x0, lane(x0) + dy, z1], [0, 1, 0], s);
  for (let x = -HU; x < WU - 0.1;) { const e = Math.min(WU, x + 6.1); slope("walk", x, e, HV, 39.8, 0, vary(0.05)); slope("asphalt", x, e, 39.8, 46.6, 0, vary(0.07)); slope("asphalt", x, e, -46.6, -34.2, 0, vary(0.06)); slope("walk", x, e, -34.2, -HV, 0, vary(0.05)); x = e; }
  for (let z = -47; z < 46.9; z += 4.7) quad("walk", [-44, lane(-44), z], [-HU, lane(-HU), z], [-HU, lane(-HU), z + 4.7], [-44, lane(-44), z + 4.7], [0, 1, 0], vary(0.04));
  for (const z of [-46.8, 46.8]) { quad("walk", [-HU, lane(-HU) + 0.5, z - 0.2], [WU, lane(WU) + 0.5, z - 0.2], [WU, lane(WU) + 0.5, z + 0.2], [-HU, lane(-HU) + 0.5, z + 0.2], [0, 1, 0]); for (const s of [-1, 1]) if (!rim || s * z < 0) quad("walk", [-HU, BASE, z + s * 0.2], [WU, BASE, z + s * 0.2], [WU, lane(WU) + 0.5, z + s * 0.2], [-HU, lane(-HU) + 0.5, z + s * 0.2], [0, 0, s], 0.9); }
  // a fenced equipment yard at the south-west corner, and two generators in sound enclosures
  { const y = lane(-34); for (const [x0, z0, x1, z1] of [[-40, 38.6, -27.4, 38.6], [-27.4, 34, -27.4, 38.6]]) for (let i = 0, n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.3); i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; box("frame", x - 0.025, x + 0.025, y - 0.5, y + 2.2, z - 0.025, z + 0.025, 1, "bt"); }
    for (const h of [0.3, 2.1]) { box("frame", -40, -27.4, y + h, y + h + 0.06, 38.57, 38.63, 1, ""); box("frame", -27.43, -27.37, y + h, y + h + 0.06, 34, 38.57, 1, ""); }
    box("steel", -38.5, -35.5, y - 0.3, y + 2, 34.2, 36.4, 0.75); box("steel", -34, -31, y - 0.3, y + 2, 34.2, 36.4, 0.75); }
  for (const [x, z] of [[-11.15, 41.88], [18.8, 41.25]]) {
    const [u, v] = Q(x, z), y = lane(u); box("walk", u - 6.5, u + 6.5, y - 0.4, y + 0.35, v - 2.1, v + 2.1, 0.9); box("panel", u - 6.1, u + 6.1, y + 0.35, y + 5.0, v - 1.83, v + 1.83, 1.1, "bt"); box("white", u - 6.15, u + 6.15, y + 5.0, y + 5.12, v - 1.88, v + 1.88, 0.95, "");
    const e = x < 0 ? u + 4.9 : u - 4.9; box("louver", e - 1.1, e + 1.1, y + 5.12, y + 5.2, v - 1.5, v + 1.5, 1.6); for (const s of [-1, 1]) for (const q of [-3.8, 0, 3.8]) box("louver", u + q - 1.1, u + q + 1.1, y + 1.0, y + 3.6, s < 0 ? v - 1.88 : v + 1.83, s < 0 ? v - 1.83 : v + 1.88, 1.4, "");
    pipe("steel", [u, y + 5.1, v], [u, y + 6.1, v], 0.22);
  }
  if (parking) {                                                                    // parked vans and stall lines in the south drive
    for (let x = -36; x < 49; x += 2.9) if (Math.abs(x + 10.7) > 7.6 && Math.abs(x - 18) > 7.6) slope("white", x - 0.05, x + 0.05, 42.6, 46.3, 0.03, 0.8);
    const car = (x, z, L, H, m, s) => { const y = lane(x); box(m, x - L / 2, x + L / 2, y + 0.35, y + 0.35 + H * 0.45, z - 0.95, z + 0.95, s, ""); box(m, x - L / 2 + 0.05, x + L * 0.24, y + 0.35 + H * 0.45, y + H, z - 0.86, z + 0.86, s); box("dark", x + L * 0.24, x + L * 0.27, y + 0.4 + H * 0.45, y + H - 0.1, z - 0.8, z + 0.8); for (const q of [-0.32, 0.32]) for (const e of [-1, 1]) box("dark", x + q * L - 0.34, x + q * L + 0.34, y, y + 0.68, z + e * 0.98 - 0.12, z + e * 0.98 + 0.12, 1, "b"); };
    car(4.5, 42.4, 7, 2.6, "white", 1); car(33, 44.6, 6, 2.4, "white", 0.95); car(41.5, 44.4, 4.7, 1.5, "coil", 1); car(-24.5, 44.4, 4.7, 1.5, "white", 0.55);
  }
  const RIM = typeof rim === "number" ? rim : 0; if (rim) for (const [a, b, n] of [[[-44, -47], [-44, 47], [1, 0, 0]], [[-44, -47], [WU, -47], [0, 0, 1]], [[-44, 47], [WU, 47], [0, 0, -1]]]) quad("walk", [a[0], BASE, a[1]], [b[0], BASE, b[1]], [b[0], RIM, b[1]], [a[0], RIM, a[1]], n, 0.8);

  // ---- honey locusts in the beds (species assumed; places and heights from the LiDAR and aerial) ----
  const leaves = [];
  for (const [x, z, h] of [[47.8, -23, 9.6], [47.6, -15.5, 10.2], [48.4, 10.6, 9.8], [49, 20.8, 9.2]]) {
    const [u, v] = Q(x, z); pipe("soil", [u, 0.6, v], [u + 0.1, h * 0.42, v], 0.15, 6);
    for (let i = 0; i < 7; i++) { const t = i / 7 * Math.PI * 2 + rnd(), r = 1.5 + rnd() * 1.4; pipe("soil", [u + 0.1, h * (0.32 + 0.1 * rnd()), v], [u + Math.cos(t) * r, h * (0.66 + rnd() * 0.15), v + Math.sin(t) * r], 0.055, 4); }
    for (let i = 0; i < 290; i++) { const t = rnd() * Math.PI * 2, k = rnd(), r = 3.5 * Math.sqrt(rnd()) * (1 - 0.55 * k); leaves.push([u + Math.cos(t) * r, h * (0.5 + 0.47 * k), v + Math.sin(t) * r, 0.3 + rnd() * 0.28, 0.16 + rnd() * 0.12, 3 + (rnd() * 2 | 0)]); }
  }

  // ---- meshes ----
  for (const k in B) {
    if (!B[k].p.length) continue; const o = B[k], q = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", o.p, 3], ["normal", o.n, 3], ["uv", o.t, 2], ["color", o.c, 3]]) q.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const m = new THREE.Mesh(q, M[k]); m.name = "ch1-" + k; m.castShadow = m.receiveShadow = true; g.add(m);
  }
  const fanTop = new THREE.MeshStandardMaterial({ map: fanT, roughness: 0.85 }), fanSide = new THREE.MeshStandardMaterial({ color: 0x3a3e40, roughness: 0.8 }), leaf = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  fanTop.name = "ch1-fan"; fanSide.name = "ch1-shroud"; leaf.name = "ch1-leaf";
  const o3 = new THREE.Object3D(), col = new THREE.Color();
  const many = (geo, mt, list, set, name) => { const im = new THREE.InstancedMesh(geo, mt, list.length); im.name = name; im.castShadow = im.receiveShadow = true; list.forEach((p, i) => { o3.position.set(p[0], p[1], p[2]); o3.rotation.set(0, 0, 0); o3.scale.set(1, 1, 1); set(p, i, im); o3.updateMatrix(); im.setMatrixAt(i, o3.matrix); }); g.add(im); };
  const disc = (r, y, n) => { const c = new THREE.CircleGeometry(r, n); c.rotateX(-Math.PI / 2); c.translate(0, y, 0); return c; }, ring = (r, h, n) => { const c = new THREE.CylinderGeometry(r, r * 1.04, h, n, 1, true); c.translate(0, h / 2, 0); return c; };
  many(disc(0.6, 0.24, 12), fanTop, fans, (p, i) => { o3.rotation.y = i * 1.7; }, "ch1-chiller-fans"); many(ring(0.62, 0.24, 12), fanSide, fans, () => {}, "ch1-chiller-shrouds");
  const big = [-5.2, -1.75, 1.75, 5.25].map((z) => [20, 36.45, z]);
  many(disc(1.5, 1.1, 24), fanTop, big, (p, i) => { o3.rotation.y = i; }, "ch1-tower-fans"); many(ring(1.55, 1.25, 24), fanSide, big, () => {}, "ch1-tower-shrouds");
  const GREENS = [0x4f6135, 0x64733f, 0x7d7c4c, 0x6f8743, 0x86994f];
  for (const [geo, list, name] of [[new THREE.IcosahedronGeometry(1, 0), clumps, "ch1-planting"], [new THREE.OctahedronGeometry(1, 0), leaves, "ch1-leaves"]]) many(geo, leaf, list, (p, i, im) => { o3.scale.set(p[3], p[4], p[3]); o3.rotation.set(rnd() * 0.5, rnd() * 6, rnd() * 0.5); im.setColorAt(i, col.setHex(GREENS[p[5]]).multiplyScalar(vary(0.14))); }, name);
  return root;
}
