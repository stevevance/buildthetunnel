// USPS Vehicle Maintenance Facility (Central VMF), 740 S Canal St, Chicago: the garage built in 1931-32 for the Old Main Post Office's trucks,
// Graham, Anderson, Probst & White architects, still in postal use. It fills the block's south end, from Canal St down to Clinton St, with its yard on the north.
//
// y = 0 is Canal St's walk at the middle door, 184.05 m NAVD88. Canal St is raised: Clinton St and the yard are 3.25 to 2.65 m lower.
// On a flat map at 180.8 m (the base of canal-street-viaducts) lift the model 3.25 m; everything then stands on or above that base.
// MEASURED (2022 LiDAR, 2025 county aerial; +-0.2 m in height, +-0.5 m in plan): plan 93.6 x 107.8 m turned 1.8 degrees; roof +14.2, Canal St wing
//   +18.95 / +20.1, parapets +15.1 / +20.75; five sawtooth rows with their glass to the north; roof boxes, antennas' places, areaways, yard, vehicles.
// FROM PHOTOS (Warren LeMay, 2024-06-14): the Canal St front (11 slots, belt, medallions, doors) and the north wall (wide windows, belt, floodlights), colors.
// ASSUMED: the west and south walls' windows and doors (the north wall's bays repeated), everything on the north wall below Canal St's level,
//   the sawteeth's glazing bars, roof boxes' louvers, doors' design, fences, trees' exact places, grime.
// The Canal St inscription is real but too blurred to read in the photos: it's drawn as faint cut strokes, not as words.
// Left to canal-street-viaducts: Canal St, Polk St, their walks, walls and railings. Sources: usps-vehicle-maintenance.md.
//
//   scene.add(buildUspsVehicleMaintenance({ THREE, origin }));
// Options: parking (true): the vehicles in the yard. 31,500 triangles, 29 materials.
const C0 = [-87.640146, 41.872637], KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(C0[1]);
export const USPS_VEHICLE_MAINTENANCE_CENTRE = C0;
export const USPS_VEHICLE_MAINTENANCE_GROUND_NAVD88 = 184.05;
export const USPS_VEHICLE_MAINTENANCE_BBOX = [C0[0] - 56 / KX, C0[1] - 56.5 / KY, C0[0] + 49.5 / KX, C0[1] + 80 / KY].map((v) => +v.toFixed(6));
const TH = 0.0315, CO = Math.cos(TH), SI = Math.sin(TH), CX = -0.9;                       // the building's own frame: u east, v south, turned 1.8 degrees
const toMap = (u, v) => [CX + u * CO + v * SI, -u * SI + v * CO], toB = (x, z) => [(x - CX) * CO - z * SI, (x - CX) * SI + z * CO];
const PU = 46.8, PV = 53.9, MW = -45.8, ME = 46.1, NV = -44.3, SV = 43.8;                 // corner blocks' faces, set-back faces, and where the corner blocks end
const PLAN = [[-PU, -PV], [PU, -PV], [PU, NV], [ME, NV], [ME, SV], [PU, SV], [PU, PV], [-PU, PV], [-PU, SV], [MW, SV], [MW, NV], [-PU, NV]];
const place = (origin) => { const dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY; return (r) => [...r, r[0]].flatMap(([x, z]) => [x + dx, z + dz]); };
/** The building's outline, as a closed ring of local metres. */
export function uspsVehicleMaintenanceBuildingFootprints(origin = C0) { return [place(origin)(PLAN.map(([u, v]) => toMap(u, v)))]; }
/** Building, yard, areaways and Clinton St walk, for clearing the city layer's buildings and trees. */
export function uspsVehicleMaintenanceSite(origin = C0) { return [place(origin)([[-55.6, -76.3], [43.6, -79.2], [46, -54], [48.4, 55.3], [-54, 56.2]])]; }

const ROOF = 14.2, TOP = 15.1, W0 = 31.3, WROOF = 18.95, WROOFN = 20.1, WTOP = 20.75, WSPLIT = -24.7, LOW = -3.2, AREA = -3.05;
const canalEdge = (z) => { const T = [[-130, 45.3], [-44.8, 46.33], [45.2, 48.43], [115, 50.1]]; for (let i = 1; i < T.length; i++) if (z <= T[i][0] || i === T.length - 1) { const [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * (z - a) / (b - a); } };   // where canal-street-viaducts' walk ends
const yardY = (x) => LOW + 0.03 + Math.max(0, Math.min(1, (x + 45) / 55)) * 0.55;

export function buildUspsVehicleMaintenance({ THREE, origin = C0, parking = true } = {}) {
  const g = new THREE.Group(); g.name = "usps-vehicle-maintenance"; g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  let seed = 740; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const tex = (w, h, draw) => { if (typeof document === "undefined") return null; const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const blots = (c, w, h, n, r, rgb, a) => { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, q = r * (0.4 + rnd()); for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const gr = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, q); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = gr; c.fillRect(x + ox - q, y + oy - q, 2 * q, 2 * q); } } };
  const brickTex = tex(1024, 1024, (c, w, h) => {   // 5.5 x 5.5 m: courses 8.6 cm apart, a little coarse so they read at a distance
    c.fillStyle = "#cbbda5"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 64; r++) for (let i = 0; i < 20; i++) { const k = rnd(); c.fillStyle = k < 0.25 ? "rgba(130,110,84,.17)" : k < 0.5 ? "rgba(232,218,192,.20)" : k < 0.57 ? "rgba(110,94,76,.22)" : "rgba(0,0,0,0)"; c.fillRect(i * 51.2 + (r % 2) * 25.6, r * 16, 50, 15); }
    c.fillStyle = "rgba(112,98,80,.3)"; for (let r = 0; r < 64; r++) c.fillRect(0, r * 16 + 14, w, 2); blots(c, w, h, 9, 260, "96,84,70", 0.05); blots(c, w, h, 9, 240, "245,232,205", 0.06); });
  const stoneTex = tex(512, 128, (c, w, h) => { c.fillStyle = "#c2b7a3"; c.fillRect(0, 0, w, h); blots(c, w, h, 26, 46, "70,62,52", 0.2); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(62,54,46,${0.05 + 0.14 * rnd()})`; c.fillRect(rnd() * w, 0, 2 + rnd() * 9, h * (0.15 + 0.6 * rnd())); } c.fillStyle = "rgba(60,52,44,.45)"; for (const x of [0, 170, 341]) c.fillRect(x, 0, 2, h); });
  const roofTex = tex(1024, 1024, (c, w, h) => {   // 28 x 28 m: white coating, worn through in streaks and patches
    c.fillStyle = "#d3d1c8"; c.fillRect(0, 0, w, h); blots(c, w, h, 34, 130, "150,142,126", 0.24);
    for (let i = 0; i < 1700; i++) { const x = rnd() * w, y = rnd() * h, k = rnd(); c.fillStyle = `rgba(92,84,70,${0.16 + 0.42 * rnd()})`; if (k < 0.6) c.fillRect(x, y, 6 + rnd() * 52, 2 + rnd() * 4.5); else if (k < 0.74) c.fillRect(x, y, 2 + rnd() * 4, 6 + rnd() * 34); else c.fillRect(x, y, 4 + rnd() * 20, 4 + rnd() * 14); }
    c.fillStyle = "rgba(120,114,102,.25)"; for (let i = 0; i < 9; i++) c.fillRect(0, i * 113.8, w, 1.5); });
  const wroofTex = tex(512, 512, (c, w, h) => { c.fillStyle = "#dcdbd4"; c.fillRect(0, 0, w, h); blots(c, w, h, 14, 70, "150,146,128", 0.22); c.fillStyle = "rgba(128,122,108,.3)"; for (let i = 0; i < 6; i++) c.fillRect(0, i * 85.3, w, 1.5); });
  const blueTex = tex(256, 64, (c, w, h) => { c.fillStyle = "#6ea0d4"; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(34,62,104,.38)"; for (let i = 0; i < 8; i++) c.fillRect(i * 32, 0, 2.5, h); blots(c, w, h, 8, 50, "60,80,110", 0.12); });   // 3.2 m
  const concTex = tex(1024, 1024, (c, w, h) => { c.fillStyle = "#bdb6a4"; c.fillRect(0, 0, w, h); blots(c, w, h, 30, 150, "112,104,90", 0.17); blots(c, w, h, 30, 34, "52,48,44", 0.2); c.fillStyle = "rgba(84,78,68,.45)"; for (let i = 0; i < 5; i++) { c.fillRect(i * 204.8, 0, 2, h); c.fillRect(0, i * 204.8, w, 2); } c.strokeStyle = "rgba(70,64,56,.4)"; for (let i = 0; i < 9; i++) { let x = rnd() * w, y = rnd() * h; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) c.lineTo(x += (rnd() - 0.5) * 70, y += rnd() * 42); c.stroke(); } });   // 24 m
  const walkTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#c2baa9"; c.fillRect(0, 0, w, h); blots(c, w, h, 12, 50, "96,88,76", 0.16); c.fillStyle = "rgba(80,72,62,.4)"; for (let i = 0; i < 4; i++) { c.fillRect(i * 64, 0, 1.5, h); c.fillRect(0, i * 64, w, 1.5); } });   // 6 m
  const louvTex = tex(64, 64, (c, w, h) => { c.fillStyle = "#46666a"; c.fillRect(0, 0, w, h); c.fillStyle = "#1d2c30"; for (let i = 0; i < 8; i++) c.fillRect(0, i * 8, w, 3.5); });
  const M = {}, mat = (n, color, map, s = [1, 1], o = {}) => { M[n] = { m: new THREE.MeshStandardMaterial({ color, map: map || null, roughness: 0.92, metalness: 0, name: "vmf-" + n, ...o }), s, p: [], n: [], t: [] }; };
  const W = "#ffffff"; mat("brick", W, brickTex, [5.5, 5.5]); mat("stone", W, stoneTex, [6, 1.5]); mat("roof", W, roofTex, [28, 28]); mat("wroof", W, wroofTex, [20, 20]); mat("blue", W, blueTex, [3.2, 3.2]); mat("conc", W, concTex, [24, 24]); mat("walk", W, walkTex, [6, 6]); mat("louv", W, louvTex, [1, 1]);
  mat("dark", "#18222b", null, [1, 1], { roughness: 0.55 }); mat("pale", "#8fa9b0", null, [1, 1], { roughness: 0.55 }); mat("teal", "#3f6f77", null, [1, 1], { roughness: 0.6 }); mat("frame", "#2f4a4b"); mat("door", "#2c4440"); mat("roller", "#8d948f"); mat("unit", "#d6d5ce"); mat("steel", "#62676a"); mat("bronze", "#4f4a40"); mat("cut", "#968971");
  mat("grass", "#5d7c3e"); mat("bark", "#5a4a3b"); mat("leaf", "#5e8a3a"); mat("leafd", "#4a7331"); mat("white", "#e6e7e5"); mat("glassv", "#232b33", null, [1, 1], { roughness: 0.55 }); mat("tire", "#26262a"); mat("grey", "#9da2a6"); mat("red", "#a8433c"); mat("navy", "#2c3b66");
  mat("mesh", "#7e8686", null, [1, 1], { transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
  let F = toMap;                                                                          // the frame now being drawn in: toMap (building) or flat (map axes)
  const flat = (x, z) => [x, z], inMap = (f) => { const k = F; F = flat; f(); F = k; };
  const quad = (m, P, hint, uv) => {                                                      // P: 4 points [a, y, b]; hint: which way it faces
    const k = M[m], [a, b, c, d] = P, e = b.map((v, i) => v - a[i]), q = d.map((v, i) => v - a[i]), r = c.map((v, i) => v - b[i]), h = Math.hypot(...q) > 1e-6 ? q : r;
    let n = [e[1] * h[2] - e[2] * h[1], e[2] * h[0] - e[0] * h[2], e[0] * h[1] - e[1] * h[0]]; const l = Math.hypot(...n); if (l < 1e-8) return; const flip = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0; n = n.map((v) => v / l * (flip ? -1 : 1));
    const A = n.map(Math.abs), Q = uv || P.map((p) => (A[1] > 0.6 ? [p[0], -p[2]] : A[0] > A[2] ? [p[2], p[1]] : [p[0], p[1]])), nx = F === toMap ? n[0] * CO + n[2] * SI : n[0], nz = F === toMap ? -n[0] * SI + n[2] * CO : n[2];
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { const [x, z] = F(P[i][0], P[i][2]); k.p.push(x, P[i][1], z); k.n.push(nx, n[1], nz); k.t.push(Q[i][0] / k.s[0], Q[i][1] / k.s[1]); } };
  const top = (m, a0, a1, b0, b1, y) => quad(m, [[a0, y, b0], [a1, y, b0], [a1, y, b1], [a0, y, b1]], [0, 1, 0]);
  const box = (m, a0, a1, y0, y1, b0, b1, mt = m) => { top(mt, a0, a1, b0, b1, y1); for (const [b, s] of [[b0, -1], [b1, 1]]) quad(m, [[a0, y0, b], [a1, y0, b], [a1, y1, b], [a0, y1, b]], [0, 0, s]); for (const [a, s] of [[a0, -1], [a1, 1]]) quad(m, [[a, y0, b0], [a, y0, b1], [a, y1, b1], [a, y1, b0]], [s, 0, 0]); };
  // a wall: side E, W, N or S, its face at c; s runs along it (v on E and W, u on N and S). d is depth out from the face
  const SIDE = { E: [1, 0], W: [-1, 0], N: [0, -1], S: [0, 1] };
  const wall = (side, c) => { const [nu, nv] = SIDE[side], pt = nu ? (s, y, d) => [c + nu * d, y, s] : (s, y, d) => [s, y, c + nv * d], out = [nu, 0, nv], al = nu ? [0, 0, 1] : [1, 0, 0];
    const rect = (m, s0, s1, y0, y1, d = 0, uv) => quad(m, [pt(s0, y0, d), pt(s1, y0, d), pt(s1, y1, d), pt(s0, y1, d)], out, uv);
    const slab = (m, s0, s1, y0, y1, d0, d1) => { rect(m, s0, s1, y0, y1, d1); for (const [y, k] of [[y0, -1], [y1, 1]]) quad(m, [pt(s0, y, d0), pt(s1, y, d0), pt(s1, y, d1), pt(s0, y, d1)], [0, k, 0]); for (const [s, k] of [[s0, -1], [s1, 1]]) quad(m, [pt(s, y0, d0), pt(s, y0, d1), pt(s, y1, d1), pt(s, y1, d0)], al.map((v) => v * k)); };
    // brick with rectangular holes [s0, s1, y0, y1], and their reveals
    const holed = (m, s0, s1, y0, y1, H, dep) => { const S = [...new Set([s0, s1, ...H.flatMap((h) => [h[0], h[1]])])].sort((a, b) => a - b); for (let i = 1; i < S.length; i++) { const a = S[i - 1], b = S[i], mid = (a + b) / 2, X = H.filter((h) => h[0] < mid && h[1] > mid).sort((p, q) => p[2] - q[2]); let y = y0; for (const h of X) { if (h[2] > y) rect(m, a, b, y, h[2]); y = h[3]; } if (y < y1) rect(m, a, b, y, y1); }
      for (const [a, b, p, q] of H) { for (const [s, k] of [[a, 1], [b, -1]]) quad(m, [pt(s, p, 0), pt(s, p, -dep), pt(s, q, -dep), pt(s, q, 0)], al.map((v) => v * k)); quad(m, [pt(a, q, 0), pt(b, q, 0), pt(b, q, -dep), pt(a, q, -dep)], [0, -1, 0]); quad("stone", [pt(a, p, 0), pt(b, p, 0), pt(b, p, -dep), pt(a, p, -dep)], [0, 1, 0]); } };
    return { pt, out, rect, slab, holed }; };
  // a window: panes in rows from the bottom up, each row one look; bars between them
  const sash = (w, s0, s1, y0, y1, cols, rows, dep) => { const n = rows.length, H = (y1 - y0) / n, C = (s1 - s0) / cols;
    rows.forEach((r, j) => { for (let i = 0; i < cols; i++) { const look = r === "mix" ? (i < cols - 1 ? "louv" : "dark") : r === "any" ? (rnd() < 0.7 ? "dark" : "pale") : r === "tilt" ? "dark" : r; w.rect(look, s0 + i * C, s0 + (i + 1) * C, y0 + j * H, y0 + (j + 1) * H, -dep); }
      if (r === "tilt") { const a = w.pt(s0 + 0.06, y0 + (j + 1) * H - 0.05, -dep + 0.05), b = w.pt(s1 - 0.06, y0 + (j + 1) * H - 0.05, -dep + 0.05), c = w.pt(s1 - 0.06, y0 + j * H + 0.35, -dep + 0.75), d = w.pt(s0 + 0.06, y0 + j * H + 0.35, -dep + 0.75), o = [w.out[0], 0.6, w.out[2]]; quad("pale", [a, b, c, d], o); quad("dark", [a, b, c, d], o.map((v) => -v)); } });
    for (let j = 0; j <= n; j++) w.slab("frame", s0, s1, Math.max(y0, y0 + j * H - 0.05), Math.min(y1, y0 + j * H + 0.05), -dep, -dep + 0.07); for (let i = 0; i <= cols; i++) w.slab("frame", Math.max(s0, s0 + i * C - 0.05), Math.min(s1, s0 + i * C + 0.05), y0, y1, -dep, -dep + 0.09); };

  // ---- Canal St front: the wing between the corner blocks ----
  { const w = wall("E", ME), P = 7.15, hw = 1.6, slots = Array.from({ length: 11 }, (_, i) => (i - 5) * P), DOORS = [3, 5, 7];
    w.holed("brick", NV, SV, AREA, WTOP - 0.25, slots.map((s, i) => [s - hw, s + hw, DOORS.includes(i) ? 0.05 : AREA + 0.02, 14.5]), 0.55);
    slots.forEach((s, i) => { const b = s - hw, e = s + hw, dr = DOORS.includes(i);
      sash(w, b + 0.35, e - 0.35, 3.35, 14.5, 2, ["any", i % 4 === 1 ? "tilt" : "dark", "any", "dark", "teal", "any", "dark", "any"], 0.5);
      for (const [p, q] of [[b, b + 0.35], [e - 0.35, e]]) w.rect("brick", p, q, 3.35, 14.5, -0.45); w.rect("brick", b, e, dr ? 2.65 : 2.45, 3.25, -0.4); w.slab("stone", b, e, 3.23, 3.37, -0.5, -0.3);
      if (dr) { w.rect("door", b + 0.5, e - 0.5, 0.02, 2.65, -0.5); w.slab("frame", s - 0.05, s + 0.05, 0.02, 2.65, -0.5, -0.43); for (const k of [-1, 1]) { w.rect("dark", s + k * 0.56 - 0.3, s + k * 0.56 + 0.3, 1.15, 2.3, -0.48); w.rect("brick", ...(k < 0 ? [b, b + 0.5] : [e - 0.5, e]), 0.02, 2.65, -0.4); } w.slab("stone", b, e, 2.5, 2.68, -0.5, -0.05); w.slab("bronze", b - 0.55, b - 0.3, 2.3, 2.75, 0, 0.22); }
      else { const sl = s - 0.75, sr = s + 0.75; for (const [p, q] of [[b, sl], [sr, e]]) w.rect("brick", p, q, 0.5, 2.45, -0.4); sash(w, sl, sr, 0.5, 2.45, 2, [i === 9 ? "tilt" : "any", "dark"], 0.5); w.rect("brick", b, e, AREA + 0.02, 0.5, -0.4); w.slab("stone", b, e, 0.4, 0.52, -0.45, -0.3); } });
    w.slab("stone", NV, SV, 14.5, 15.2, 0, 0.1); w.slab("stone", NV, SV, WTOP - 0.25, WTOP, -0.45, 0.06);
    for (const v of [-21.45, 21.45]) { const n = 14, ring = (m, r, d) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; const c = (a + b) / 2, q = (t) => w.pt(v + r * Math.cos(t), 18 + r * Math.sin(t), d); quad(m, [w.pt(v, 18, d), q(a), q(c), q(b)], w.out); } }; ring("bronze", 0.85, 0.03); ring("stone", 0.66, 0.05); ring("bronze", 0.3, 0.07); }
    for (const [a, b, n] of [[13.1, 18.8, 6], [4.6, 10.4, 6], [-1.9, 1.5, 4], [-9.9, -4, 6], [-18.5, -12.4, 6]]) for (let i = 0; i < n; i++) { const s = a + (b - a) * i / (n - 1); w.rect("cut", s - 0.16, s - 0.07, 17.45, 18.55, 0.012); w.rect("cut", s + 0.08, s + 0.14, 17.45, 18.55, 0.012); }
    for (const v of [-32.1, -24.9, -12.5, 12.4, 21.3]) { w.slab("steel", v - 0.25, v + 0.25, WTOP, WTOP + 0.35, -0.3, 0.3); } }

  // ---- north, south and west walls, and the corner blocks ----
  const B = 9.45, bays = Array.from({ length: 8 }, (_, i) => (i - 3.5) * B), LOOK = ["teal", "mix", "teal", "teal", "tilt", "dark", "dark"];
  const big = (w, c, door, foot) => { const a = c - 1.95, b = c + 1.95; if (door) { w.rect("roller", a, b, foot, 1.25, -0.4); for (let y = foot + 0.5; y < 1.2; y += 0.5) w.rect("steel", a, b, y, y + 0.04, -0.39); w.slab("frame", a, b, 1.25, 1.5, -0.4, -0.2); sash(w, a, b, 1.5, 10.75, 3, LOOK.slice(2).map((l, i) => (i === 0 ? "louv" : l)), 0.4); } else sash(w, a, b, -1.2, 10.75, 3, LOOK.map((l, i) => (i === 1 && rnd() < 0.5 ? "teal" : l === "tilt" && rnd() < 0.45 ? "dark" : l)), 0.4); };
  const long = (side, c, s0, s1, foot, list, doors) => { const w = wall(side, c); w.holed("brick", s0, s1, foot, TOP - 0.25, list.map((s, i) => [s - 1.95, s + 1.95, doors.includes(i) ? foot + 0.01 : -1.2, 10.75]), 0.45); list.forEach((s, i) => big(w, s, doors.includes(i), foot + 0.01)); w.slab("stone", s0, s1, 10.75, 11.5, 0, 0.08); return w; };
  const cap = (w, s0, s1) => w.slab("stone", s0, s1, TOP - 0.25, TOP, -0.45, 0.06);
  const flood = (w, s, y = TOP) => { const [u, , v] = w.pt(s, 0, -0.1); box("steel", u - 0.05, u + 0.05, y, y + 0.35, v - 0.05, v + 0.05); box("bronze", u - 0.3, u + 0.3, y + 0.35, y + 0.75, v - 0.22, v + 0.22); };
  { const n = long("N", -PV, -PU, PU, LOW, bays, [1, 4, 5]); cap(n, -PU, PU); for (const s of [-28.35, -9.45, 9.45, 28.35]) flood(n, s); n.slab("frame", 41.6, 41.85, -2.6, 14.6, 0, 0.2); for (const c of [-4.7, 4.7]) n.slab("frame", c * 4, c * 4 + 0.16, LOW, 14.6, 0, 0.14);
    const s = long("S", PV, -PU, PU, LOW, bays, []); cap(s, -PU, PU); for (let i = 0; i < 10; i++) flood(s, (i - 4.5) * 9.13);
    const wb = [-37.8, -28.35, -18.9, -9.45, 0, 9.45, 18.9, 28.35, 37.8], ww = long("W", MW, NV, SV, LOW, wb, [2, 4, 6]); cap(ww, NV, SV); for (const v of [-4.7, 4.7]) ww.slab("frame", v * 5, v * 5 + 0.16, LOW, 14.6, 0, 0.14);
    for (const [a, b] of [[-PV, NV], [SV, PV]]) { const e = wall("E", PU), m = (a + b) / 2; e.holed("brick", a, b, LOW, TOP - 0.25, [[m - 0.55, m + 0.55, 1.2, 10.75]], 0.45); sash(e, m - 0.55, m + 0.55, 1.2, 10.75, 1, ["any", "dark", "teal", "any", "dark", "any"], 0.4); e.slab("stone", a + 0.03, b - 0.03, 10.75, 11.5, 0, 0.08); cap(e, a, b);
      const x = wall("W", -PU); x.holed("brick", a, b, LOW, TOP - 0.25, [[m - 0.8, m + 0.8, -0.5, 10.75]], 0.45); sash(x, m - 0.8, m + 0.8, -0.5, 10.75, 1, ["any", "dark", "teal", "any", "dark", "any"], 0.4); x.slab("stone", a + 0.03, b - 0.03, 10.75, 11.5, 0, 0.08); cap(x, a, b); }
    for (const [v, k] of [[NV, 1], [SV, -1]]) for (const [a, b, s] of [[ME, PU, 1], [-PU, MW, -1]]) { quad("brick", [[a, LOW, v], [b, LOW, v], [b, TOP, v], [a, TOP, v]], [0, 0, k]); if (s > 0) top("stone", a - 0.4, b, Math.min(v, v - k * 0.45), Math.max(v, v - k * 0.45), TOP); } }

  // ---- roofs and parapets' inner faces ----
  top("roof", -PU + 0.4, W0, -PV + 0.4, PV - 0.4, ROOF); top("roof", W0, PU - 0.4, -PV + 0.4, NV, ROOF); top("roof", W0, PU - 0.4, SV, PV - 0.4, ROOF);
  const inner = (a0, b0, a1, b1, y0, y1, h) => quad("stone", [[a0, y0, b0], [a1, y0, b1], [a1, y1, b1], [a0, y1, b0]], h);
  inner(-PU, -PV + 0.45, PU, -PV + 0.45, ROOF, TOP, [0, 0, 1]); inner(-PU, PV - 0.45, PU, PV - 0.45, ROOF, TOP, [0, 0, -1]); inner(-PU + 0.45, -PV, -PU + 0.45, NV, ROOF, TOP, [1, 0, 0]); inner(MW + 0.45, NV, MW + 0.45, SV, ROOF, TOP, [1, 0, 0]); inner(-PU + 0.45, SV, -PU + 0.45, PV, ROOF, TOP, [1, 0, 0]); inner(PU - 0.45, -PV, PU - 0.45, NV, ROOF, TOP, [-1, 0, 0]); inner(PU - 0.45, SV, PU - 0.45, PV, ROOF, TOP, [-1, 0, 0]);
  { const w = wall("W", W0), n = wall("N", NV), s = wall("S", SV); w.rect("brick", NV, SV, ROOF, WTOP - 0.25); w.slab("stone", NV, SV, WTOP - 0.25, WTOP, -0.45, 0.06); for (const k of [n, s]) { k.rect("brick", W0, ME, ROOF, WTOP - 0.25); k.slab("stone", W0, ME, WTOP - 0.25, WTOP, -0.45, 0.06); }
    for (let v = -38; v < 40; v += 12.6) w.slab("steel", v, v + 0.14, ROOF, WTOP - 0.6, 0, 0.12); w.rect("door", -18.6, -17.5, ROOF + 0.05, ROOF + 2.2, 0.02); w.rect("door", 30, 31.1, ROOF + 0.05, ROOF + 2.2, 0.02); }
  top("wroof", W0 + 0.4, ME - 0.4, NV + 0.4, WSPLIT, WROOFN); top("wroof", W0 + 0.4, ME - 0.4, WSPLIT, SV - 0.4, WROOF); quad("stone", [[W0, WROOF, WSPLIT], [ME, WROOF, WSPLIT], [ME, WROOFN, WSPLIT], [W0, WROOFN, WSPLIT]], [0, 0, 1]); box("stone", W0 + 0.45, ME - 0.45, WROOF, WROOF + 0.18, -18.5, -18.1);
  for (const [u, k] of [[W0 + 0.45, 1], [ME - 0.45, -1]]) inner(u, NV, u, SV, WROOF, WTOP, [k, 0, 0]); inner(W0, NV + 0.45, ME, NV + 0.45, WROOF, WTOP, [0, 0, 1]); inner(W0, SV - 0.45, ME, SV - 0.45, WROOF, WTOP, [0, 0, -1]);

  // ---- sawtooth skylights: glass upright on the north, blue metal falling to the south (places from the LiDAR, map metres) ----
  const saw = (xa, za, xb, zb, deep = 5.1, y = ROOF, h = 2.75) => { const [u0, v0] = toB(xa, za), [u1, v1] = toB(xb, zb), v = (v0 + v1) / 2, n = Math.max(1, Math.round((u1 - u0) / 1.5)), w = wall("N", v); w.rect("steel", u0, u1, y, y + 0.55); for (let i = 0; i < n; i++) w.rect(rnd() < 0.75 ? "pale" : "dark", u0 + (u1 - u0) * i / n, u0 + (u1 - u0) * (i + 1) / n, y + 0.55, y + h - 0.2);
    for (let i = 0; i <= n; i++) { const s = u0 + (u1 - u0) * i / n; w.slab("frame", Math.max(u0, s - 0.04), Math.min(u1, s + 0.04), y + 0.55, y + h - 0.2, 0, 0.06); } if (h > 2) w.slab("frame", u0, u1, y + 1.5, y + 1.56, 0, 0.05); w.slab("steel", u0 - 0.08, u1 + 0.08, y + h - 0.2, y + h, 0, 0.18);
    quad("blue", [[u0 - 0.08, y + h, v], [u1 + 0.08, y + h, v], [u1 + 0.08, y + 0.12, v + deep], [u0 - 0.08, y + 0.12, v + deep]], [0, 1, 0.5]); quad("steel", [[u0 - 0.08, y, v + deep], [u1 + 0.08, y, v + deep], [u1 + 0.08, y + 0.12, v + deep], [u0 - 0.08, y + 0.12, v + deep]], [0, 0, 1]);
    for (const [u, k] of [[u0, -1], [u1, 1]]) quad("blue", [[u, y, v], [u, y, v + deep], [u, y + 0.12, v + deep], [u, y + h, v]], [k, 0, 0]); };
  saw(-34.2, -35.5, 25.65, -37.5); saw(-37.9, -19, 26, -21); saw(-37.3, 3.6, 26.6, 1.7); saw(-27.5, 16.25, -13.5, 15.7); saw(-5.5, 15.65, 4.3, 15.3); saw(-27.5, 29.2, 27.5, 27.5);
  saw(-47.1, -43.9, -43.4, -44, 3.2, ROOF, 2.2); saw(38.7, -21.2, 42.4, -21.3, 2.1, WROOF, 1.5);
  // white boxes with louvers, other roof equipment
  for (const [x, z, a = 2.7, b = 4.3, h = 1.7] of [[-21.4, -41.2], [-12.2, -41.6], [18, -41.9], [5.5, -25.1], [14.7, -27.1], [-36.1, -6, 3, 4.6], [-35.2, 20.1], [-20.4, 24], [-15.7, 23.8], [6.5, 23.2], [11.3, 22.8], [19.8, 39.4, 2.9, 4.6], [-7.4, 43, 1.9, 3.3, 1.4], [-16.9, -24.8, 1.8, 2.4, 1.2], [-25.4, 13.2, 1.1, 1.6, 0.9]]) { const [u, v] = toB(x, z), y = ROOF, n = wall("N", v - b / 2), s = wall("S", v + b / 2); box("unit", u - a / 2, u + a / 2, y + 0.25, y + h, v - b / 2, v + b / 2); box("steel", u - a / 2 + 0.15, u + a / 2 - 0.15, y, y + 0.25, v - b / 2 + 0.15, v + b / 2 - 0.15); for (const w of [n, s]) w.rect("louv", u - a / 2 + 0.25, u + a / 2 - 0.25, y + 0.5, y + h - 0.25, 0.015); top("grey", u - a / 4, u + a / 4, v - b / 4, v + b / 4, y + h + 0.01); }
  { const [u, v] = toB(23.1, -5.7); box("steel", u - 1.3, u + 1.3, ROOF + 0.3, ROOF + 1.9, v - 2.4, v + 2.4, "bronze"); box("grey", u - 3.9, u - 1.6, ROOF + 0.2, ROOF + 1, v + 0.6, v + 2.2);   // brown unit
    const [p, q] = toB(-43.15, 49.5); box("unit", p - 1.5, p + 1.5, ROOF, ROOF + 2.85, q - 3.6, q + 3.6, "wroof"); wall("E", p + 1.5).rect("door", q - 2.5, q - 1.5, ROOF + 0.1, ROOF + 2.2, 0.02);   // stair head
    const [a, b] = toB(0.1, 42); for (const d of [-1.3, 0, 1.3]) box("steel", a - 4.8, a + 4.8, ROOF + 0.55, ROOF + 0.75, b + d - 0.08, b + d + 0.08); for (let i = 0; i <= 5; i++) { const x = a - 4.7 + i * 1.88; box("steel", x - 0.07, x + 0.07, ROOF, ROOF + 0.55, b - 1.35, b + 1.35); }
    for (const [x, z] of [[-33.8, 52], [-29.7, 52], [1.2, -47.7], [-41.3, 5]]) { const [e, f] = toB(x, z); box("steel", e - 0.45, e + 0.45, ROOF, ROOF + 0.9, f - 0.45, f + 0.45, "grey"); }
    for (const [x, z] of [[37.9, 46.5], [-6.5, 20], [2.5, -34]]) { const [e, f] = toB(x, z); for (const s of [-1, 1]) { box("steel", e - 1.2, e + 1.2, ROOF + 0.1, ROOF + 0.22, f + s * 1.1 - 0.06, f + s * 1.1 + 0.06); } } }
  // antennas on the wing: panel masts on a low frame
  const mast = (x, z, n, d, y) => { const [u, v] = toB(x, z); box("steel", u - d, u + d, y + 0.35, y + 0.45, v - 0.06, v + 0.06); for (let i = 0; i < n; i++) { const a = u - d + 2 * d * i / (n - 1); box("steel", a - 0.05, a + 0.05, y, y + 3.1, v - 0.05, v + 0.05); box("unit", a - 0.17, a + 0.17, y + 1.1, y + 3.2, v - 0.28, v - 0.08); if (i % 2) box("grey", a - 0.16, a + 0.16, y + 0.5, y + 1, v + 0.06, v + 0.24); } };
  mast(39, -41.2, 4, 2, WROOFN); mast(33.4, -40.6, 3, 1.1, WROOFN); mast(33, -38.2, 2, 0.5, WROOFN); mast(36, 39.4, 4, 1.9, WROOF); box("grey", 35.2, 37.4, WROOF + 0.1, WROOF + 1.5, 33.5, 34.3);
  { const u = 43, v = -2, y = WROOF; box("white", u - 0.07, u + 0.07, y, WTOP + 7.6, v - 0.07, v + 0.07); const f = (m, a, b, p, q) => { for (const k of [-1, 1]) quad(m, [[u + 0.01 * k, p, v + a], [u + 0.01 * k, p, v + b], [u + 0.01 * k, q, v + b], [u + 0.01 * k, q, v + a]], [k, 0, 0]); };   // flagpole, the US flag over the black POW/MIA one (plain here)
    for (let i = 0; i < 7; i++) f(i % 2 ? "white" : "red", i > 3 ? 1 : 0.07, 2.4, WTOP + 5.95 + i * 0.2, WTOP + 6.15 + i * 0.2); f("navy", 0.07, 1, WTOP + 6.75, WTOP + 7.35); f("tire", 0.07, 1.8, WTOP + 4.5, WTOP + 5.6);
    box("steel", 41.96, 42.04, y, WTOP + 3.6, -14.04, -13.96); box("steel", 41.97, 42.03, WTOP + 3.4, WTOP + 3.46, -16.4, -11.6); for (let i = 0; i < 8; i++) box("steel", 41.3 + i * 0.05, 42.7 - i * 0.05, WTOP + 3.46, WTOP + 3.5, -16.2 + i * 0.6, -16.15 + i * 0.6); }

  // ---- grounds, in map axes. Canal St's and Polk St's walks and walls are canal-street-viaducts' ----
  inMap(() => {
    const H = (x) => yardY(x), face = (v) => toMap(ME + 0.05, v)[0], poly = (m, xs, zN, zS, y) => { for (let i = 1; i < xs.length; i++) { const a = xs[i - 1], b = xs[i]; quad(m, [[a, y(a), zN(a)], [b, y(b), zN(b)], [b, y(b), zS(b)], [a, y(a), zS(a)]], [0, 1, 0]); } };
    const zN = (x) => -76.4 - (x + 51.8) * 0.0294, zB = (x) => -53.8 - (x - 0) * 0.0315;
    poly("conc", [-51.8, -45, -20, 10, 43.9], zN, zB, H); quad("conc", [[43.9, H(43.9), zN(43.9)], [canalEdge(-79), H(43.9), -79.3], [canalEdge(-55), H(43.9), -55.4], [43.9, H(43.9), zB(43.9)]], [0, 1, 0]);
    quad("conc", [[-51.8, H(-51.8), -76.4], [43.9, H(43.9), zN(43.9)], [43.9, LOW - 0.03, zN(43.9)], [-51.8, LOW - 0.03, -76.4]], [0, 0, -1]);
    // Clinton St walk
    { const c = (z) => -55.7 + (z + 76.4) * 0.0105, y = LOW + 0.04, zs = [-76.4, -52.3, -20, 20, 55.3]; for (let i = 1; i < zs.length; i++) { const a = zs[i - 1], b = zs[i], e = (z) => (i === 1 ? -51.8 : -46.9 + z * 0.0315); quad("walk", [[c(a), y, a], [e(a), y, a], [e(b), y, b], [c(b), y, b]], [0, 1, 0]); quad("stone", [[c(a), LOW - 0.04, a], [c(b), LOW - 0.04, b], [c(b), y, b], [c(a), y, a]], [-1, 0, 0]); } quad("walk", [[-51.8, y, -53], [-49.3, y, -53], [-47.5, y, -41], [-51.8, y, -41]], [0, 1, 0]); }
    // Canal St's areaway and the slabs bridging it to the doors, then Polk St's, with the lawn at the corner
    const strip = (m, z0, z1, y) => { const n = Math.ceil((z1 - z0) / 12); for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n, f = (z) => (z > SV - 1.4 || z < NV - 1.4 ? toMap(PU, z)[0] : face(z)) - 0.1; quad(m, [[f(a + 0.01), y, a], [canalEdge(a), y, a], [canalEdge(b), y, b], [f(b - 0.01), y, b]], [0, 1, 0]); } };
    const open = [[-55.4, -27.7], [-10.5, -4], [8.2, 18.1], [29.9, 53]], shut = [[-27.7, -10.5], [-4, 8.2], [18.1, 29.9]];
    for (const [a, b] of open) strip("conc", a, b, AREA); for (const [a, b] of shut) { strip("walk", a, b, 0.02); for (const [z, k] of [[a, -1], [b, 1]]) quad("conc", [[face(z) - 0.1, AREA, z], [canalEdge(z), AREA, z], [canalEdge(z), 0.02, z], [face(z) - 0.1, 0.02, z]], [0, 0, k]); }
    const rail = (x0, z0, x1, z1, y, h = 1.05) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.6)), ex = Math.abs(x1 - x0) > Math.abs(z1 - z0) ? [0, 0.025] : [0.025, 0]; for (const d of [0.5, h]) { for (const k of [-1, 1]) quad("steel", [[x0 + ex[0] * k, y + d - 0.04, z0 + ex[1] * k], [x1 + ex[0] * k, y + d - 0.04, z1 + ex[1] * k], [x1 + ex[0] * k, y + d, z1 + ex[1] * k], [x0 + ex[0] * k, y + d, z0 + ex[1] * k]], [ex[0] * k, 0, ex[1] * k]); quad("steel", [[x0 - ex[0], y + d, z0 - ex[1]], [x1 - ex[0], y + d, z1 - ex[1]], [x1 + ex[0], y + d, z1 + ex[1]], [x0 + ex[0], y + d, z0 + ex[1]]], [0, 1, 0]); } for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; box("steel", x - 0.03, x + 0.03, y, y + h, z - 0.03, z + 0.03); } };
    for (const [a, b] of open.slice(1)) { const e = Math.min(b, 51.4); rail(canalEdge(a) - 0.08, a, canalEdge(e) - 0.08, e, 0.03); }                             // north of z = -10.8 canal-street-viaducts has its own railing
    for (const [, b] of [[0, -27.7], [0, -4], [0, 18.1]]) rail(face(b) + 0.05, b + 0.05, canalEdge(b) - 0.1, b + 0.05, 0.02); for (const a of [-10.5, 8.2, 29.9]) rail(face(a) + 0.05, a - 0.05, canalEdge(a) - 0.1, a - 0.05, 0.02);
    const zs = (x) => toMap(x - 1, PV)[1] - 0.05; quad("conc", [[-36, AREA, zs(-36)], [38, AREA, zs(38)], [38, AREA, 55.38], [-36, AREA, 55.38]], [0, 1, 0]); quad("conc", [[38, AREA, zs(38)], [38, AREA, 55.38], [38, -0.15, 55.38], [38, -0.15, zs(38)]], [-1, 0, 0]);
    quad("grass", [[38, -0.15, zs(38)], [48.42, 0, 53], [48.42, 0, 55.38], [38, -0.15, 55.38]], [0, 1, 0]); quad("conc", [[46.4, AREA, 53], [48.42, AREA, 53], [48.42, 0, 53], [46.4, 0, 53]], [0, 0, -1]);
    for (let i = 0; i < 9; i++) { const x = 39.5 + i * 0.95, z = 54.1 + 0.5 * rnd(); blob("leafd", x, 0.25, z, 0.42, 0.4); }
    // yard fence: chain link on the north, a gate on Clinton St, poles, a container
    const fence = (x0, z0, x1, z1) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 3); for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n, c = z0 + (z1 - z0) * i / n, d = z0 + (z1 - z0) * (i + 1) / n; quad("mesh", [[a, H(a), c], [b, H(b), d], [b, H(b) + 2.4, d], [a, H(a) + 2.4, c]], [0, 0, 1]); } rail(x0, z0, x1, z1, H((x0 + x1) / 2) - 0.02, 2.42); };
    for (const [a, b] of [[-51.7, -20], [-20, 10], [10, 43.5]]) fence(a, zN(a) + 0.15, b, zN(b) + 0.15); fence(-51.7, -76.2, -51.6, -69); fence(-51.4, -58, -50.9, -52.6);
    const pole = (x, z, h) => { box("bark", x - 0.14, x + 0.14, H(x), H(x) + h, z - 0.14, z + 0.14); for (const d of [0, 0.9]) box("bark", x - 1.2, x + 1.2, H(x) + h - 0.6 - d, H(x) + h - 0.45 - d, z - 0.07, z + 0.07); box("grey", x + 0.15, x + 0.6, H(x) + h - 3, H(x) + h - 1.9, z - 0.25, z + 0.25); };
    pole(-39.8, -72.1, 10.5); pole(-39.5, -67.7, 9.5); box("steel", -39, -38.85, H(-39), H(-39) + 8, -62.6, -62.45); box("bronze", -39.4, -38.5, H(-39) + 8, H(-39) + 8.2, -62.75, -62.3); box("steel", 30.4, 30.55, H(30), H(30) + 7.5, -56.3, -56.15); box("bronze", 29.9, 31, H(30) + 7.5, H(30) + 7.7, -56.4, -56.05);
    // trees along the yard's east edge
    for (const [x, z, h, r] of [[42.1, -74.2, 13.2, 3.6], [41.2, -66.8, 10.6, 2.8], [35.5, -77.6, 8.6, 2.3], [43.2, -61.5, 6.4, 1.8]]) { const y = H(x); box("bark", x - 0.17, x + 0.17, y, y + h * 0.5, z - 0.17, z + 0.17); for (let i = 0; i < 46; i++) { const a = i * 2.4, k = Math.sqrt((i + 0.5) / 46), q = r * 0.82 * k; blob(i % 3 ? "leaf" : "leafd", x + q * Math.cos(a), y + h * (0.3 + 0.64 * (1 - k * 0.5) * (0.2 + 0.8 * rnd())), z + q * Math.sin(a), r * (0.2 + 0.14 * rnd()), r * (0.17 + 0.1 * rnd())); } }
    if (parking) vehicles(H);
  });
  function blob(m, x, y, z, r, h) { const n = 8, R = 5, k = (i, j) => { const a = i / n * 2 * Math.PI, b = j / R * Math.PI, w = 1 + 0.16 * Math.sin(i % n * 2.7 + j * 1.9 + x * 3); return [x + r * w * Math.sin(b) * Math.cos(a), y - h * Math.cos(b) * w, z + r * w * Math.sin(b) * Math.sin(a)]; }; for (let j = 0; j < R; j++) for (let i = 0; i < n; i++) { const P = [k(i, j), k(i + 1, j), k(i + 1, j + 1), k(i, j + 1)], c = P.reduce((s, p) => s.map((v, t) => v + p[t] / 4), [0, 0, 0]); quad(m, P, [c[0] - x, (c[1] - y) * r / h, c[2] - z]); } }
  // each: kind, x, z, heading (0 = nose north, clockwise degrees); places from the 2025 aerial
  function vehicles(H) {
    const put = (x, z, deg, f) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), y = H(x) + 0.01, R = (p, q) => [x + p * c - q * s, z + p * s + q * c]; f((m, p0, p1, h0, h1, q0, q1) => { const C = [R(p0, q0), R(p1, q0), R(p1, q1), R(p0, q1)], P = (i, h) => [C[i][0], y + h, C[i][1]]; quad(m, [P(0, h1), P(1, h1), P(2, h1), P(3, h1)], [0, 1, 0]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(m, [P(i, h0), P(j, h0), P(j, h1), P(i, h1)], [C[i][0] + C[j][0] - 2 * (C[0][0] + C[2][0]) / 2, 0, C[i][1] + C[j][1] - 2 * (C[0][1] + C[2][1]) / 2]); } }); };
    const wheels = (b, w, L) => { for (const q of L) for (const k of [-1, 1]) b("tire", k > 0 ? w - 0.26 : -w - 0.05, k > 0 ? w + 0.05 : -w + 0.28, 0, 0.74, q - 0.36, q + 0.36); };
    const kinds = {
      van: (b) => { b("white", -0.98, 0.98, 0.4, 2.35, -1.25, 2.45); b("white", -0.96, 0.96, 0.4, 1.15, -2.45, -1.25); b("glassv", -0.9, 0.9, 1.15, 2, -1.5, -1.24); b("glassv", -1, 1, 1.25, 1.95, -1.2, -0.3); b("navy", -0.99, 0.99, 1.02, 1.1, -1.2, 2.46); wheels(b, 0.96, [-1.7, 1.55]); },
      step: (b) => { b("white", -1.08, 1.08, 0.5, 2.95, -1.7, 3.05); b("grey", -1, 1, 0.5, 1.35, -2.85, -1.7); b("glassv", -0.98, 0.98, 1.45, 2.45, -1.78, -1.69); b("glassv", -1.1, 1.1, 1.5, 2.3, -1.55, -0.7); b("navy", -1.09, 1.09, 1.25, 1.33, -1.65, 3.06); wheels(b, 1.06, [-2.1, 1.9]); },
      car: (b) => { b("grey", -0.9, 0.9, 0.35, 0.95, -2.25, 2.25); b("glassv", -0.78, 0.78, 0.95, 1.38, -0.9, 1.6); b("grey", -0.72, 0.72, 1.38, 1.45, -0.6, 1.35); wheels(b, 0.88, [-1.4, 1.4]); },
      tractor: (b) => { b("white", -1.15, 1.15, 0.7, 2.9, -2.2, -0.4); b("white", -1, 1, 0.7, 1.7, -3.3, -2.2); b("glassv", -1.05, 1.05, 1.8, 2.6, -2.26, -2.18); b("tire", -0.45, 0.45, 0.7, 0.95, -0.4, 3.3); b("steel", -0.6, 0.6, 0.95, 1.1, 1.4, 2.6); wheels(b, 1.15, [-2.5, 1.5, 2.5]); },
      truck: (b) => { b("white", -1.2, 1.2, 1, 3.5, -1.4, 4.2); b("white", -1.1, 1.1, 0.6, 2.4, -3.5, -1.5); b("glassv", -1.02, 1.02, 1.5, 2.25, -3.56, -3.1); wheels(b, 1.15, [-2.7, 2.9]); } };
    const L = [["step", 573, 352], ["step", 617, 346], ["step", 655, 338], ["step", 695, 326], ["step", 765, 334], ["step", 808, 342], ["step", 860, 341], ["step", 911, 345], ["van", 970, 372], ["van", 1014, 386], ["van", 1066, 380], ["van", 1115, 357], ["van", 1165, 370], ["car", 1248, 373], ["car", 1392, 360], ["tractor", 1433, 84, 270], ["tractor", 1433, 142, 270], ["tractor", 1560, 96, 90], ["tractor", 1097, 84, 90], ["truck", 1545, 245, 270], ["van", 1595, 290, 270], ["van", 1583, 381, 270], ["tractor", 1530, 190, 90]];
    for (const [k, px, py, h = 0] of L) put((350 + px / 2.5) / 6.559 - 110, (190 + py / 2.5) / 6.559 - 110 + 0, h, kinds[k]);
    put(-41.2, -65.4, 130, (b) => { b("grey", -0.9, 0.9, 0.1, 1.5, -2, 2); b("tire", -0.8, 0.8, 1.5, 1.52, -1.9, 1.9); });
  }

  for (const k of Object.values(M)) { if (!k.p.length) { k.m.dispose(); continue; } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(k.t, 2)); const me = new THREE.Mesh(q, k.m); me.name = k.m.name; me.castShadow = me.receiveShadow = !k.m.transparent; g.add(me); }
  return g;
}
