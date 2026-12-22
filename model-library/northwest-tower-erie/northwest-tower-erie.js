/*
 * Northwest Tower, 1140 W Erie St, Chicago: a 16-row concrete apartment slab of about 1970 beside the Kennedy Expressway.
 * Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 180.87 m NAVD88 (median 2022 LiDAR ground).
 * Inside, the model has its own frame: the origin is the middle of the slab, turned 1 degree (OSM and LiDAR agree).
 *
 * Measured:
 *   - outline 28.2 x 27.0 m: OpenStreetMap way 1286900332, within about 0.5 m of the 2022 LiDAR's walls
 *   - roof 42.6 m, penthouse top 47.8 m and its 9.6 x 15 m plan: 2022 LiDAR
 *   - 16 rows, 15 fins a face, narrow glass corners, the brown middle fins, the two brown bottom rows: counted on a 2020
 *     drone photo and March 2026 aerials
 *   - walks: OpenStreetMap; play area, tables and trees: placed from the aerials and the LiDAR, about 1-2 m
 * Assumed: depths of fins and windows, tones of single panes, much of the grounds. The whole list, and every source, is in
 * northwest-tower-erie.md.
 * About 15,000 triangles and 15 materials.
 */
export const NORTHWEST_TOWER_ERIE_CENTRE = [-87.65715, 41.89424];
const PRE = "nwtower", KZ = 111070, TILT = Math.atan2(0.5, 28.3), MID = [0.33, 0.15];
// OpenStreetMap outline of the building this model replaces
const OSM = { 1286900332: [[-87.6573194, 41.8943579], [-87.6573136, 41.8941152], [-87.6569907, 41.8941196], [-87.656973, 41.8941198], [-87.6569789, 41.8943625], [-87.6573194, 41.8943579]] };
const HU = 14.1, HV = 13.5, ROOF = 42.6, TOP = 47.8, ROW = 2.6, BASE = 0.42;   // half sizes; 16 rows and the roof edge make 42.6

const inFrame = ([u, v]) => { const c = Math.cos(TILT), s = Math.sin(TILT); return [MID[0] + u * c + v * s, MID[1] - u * s + v * c]; };
const shift = (origin) => [(NORTHWEST_TOWER_ERIE_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - NORTHWEST_TOWER_ERIE_CENTRE[1]) * KZ];
const SITE = [[-16.8, -33], [12.5, -33], [41, 2.5], [29.2, 22.5], [27.6, 25.6], [13.6, 16.8], [-1.6, 40.4], [-16.8, 40.4]];
// [W, S, E, N]
export const NORTHWEST_TOWER_ERIE_BBOX = (() => {
  const C = NORTHWEST_TOWER_ERIE_CENTRE, p = SITE.map(inFrame), k = 111320 * Math.cos(C[1] * Math.PI / 180), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
  return [C[0] + Math.min(...xs) / k, C[1] - Math.max(...zs) / KZ, C[0] + Math.max(...xs) / k, C[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(7));
})();
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function northwestTowerErieSite(origin = NORTHWEST_TOWER_ERIE_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...SITE, SITE[0]].map(inFrame).flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap building this model stands for, as flat closed rings round origin
export function northwestTowerErieBuildingFootprints(origin = NORTHWEST_TOWER_ERIE_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return Object.values(OSM).map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const pick = (a, r) => a[Math.floor(r * a.length)];

// ---------- textures ----------
const canvas = (THREE, w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
// Old concrete: near white, so a tint colors it, with long rain streaks and a little grime under each floor
const concreteTexture = (THREE) => canvas(THREE, 128, 1024, (g) => {
  g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, 128, 1024);
  for (let i = 0; i < 70; i++) { const y = rnd(i, 1) * 900, h = 60 + rnd(i, 2) * 320, s = g.createLinearGradient(0, y, 0, y + h); s.addColorStop(0, `rgba(82,64,46,${0.08 + 0.16 * rnd(i, 3)})`); s.addColorStop(1, "rgba(82,64,46,0)"); g.fillStyle = s; g.fillRect(rnd(i, 4) * 122, y, 2 + rnd(i, 5) * 12, h); }
  for (let r = 0; r < 16; r++) { const s = g.createLinearGradient(0, r * 64, 0, r * 64 + 26); s.addColorStop(0, "rgba(70,58,46,.2)"); s.addColorStop(1, "rgba(70,58,46,0)"); g.fillStyle = s; g.fillRect(0, r * 64, 128, 26); }
});
// The white roof, 28 x 27 m: seams, puddle marks, and soot beside the vents as in the March 2026 aerials
const roofTexture = (THREE) => canvas(THREE, 1024, 1024, (g) => {
  g.fillStyle = "#dedad0"; g.fillRect(0, 0, 1024, 1024);
  const at = (u, v) => [(u + HU) / (2 * HU) * 1024, (v + HV) / (2 * HV) * 1024];
  for (let i = 0; i < 18; i++) { g.fillStyle = "rgba(120,112,98,.13)"; g.fillRect(0, i * 57 + 20, 1024, 2); }
  const blot = (u, v, r, a, c = "58,52,46") => { const [x, y] = at(u, v), R = r * 36, s = g.createRadialGradient(x, y, 0, x, y, R); s.addColorStop(0, `rgba(${c},${a})`); s.addColorStop(0.5, `rgba(${c},${a * 0.45})`); s.addColorStop(1, `rgba(${c},0)`); g.fillStyle = s; g.fillRect(x - R, y - R, 2 * R, 2 * R); };
  for (let i = 0; i < 46; i++) blot((rnd(i, 21) - 0.5) * 27, (rnd(i, 22) - 0.5) * 26, 0.6 + rnd(i, 23) * 2.6, 0.05 + 0.1 * rnd(i, 24), "112,98,78");
  for (const [u, v, r, a] of [[6.3, 6.6, 3.2, 0.62], [7.8, 5.8, 2.2, 0.4], [-7.6, -4.2, 2.6, 0.36], [-6.9, 1.2, 2.4, 0.36], [6.4, -4.4, 2.4, 0.42], [-7.4, 8, 1.8, 0.3], [6.9, 1.2, 1.9, 0.3], [-6, 9.4, 1.6, 0.3]]) for (let k = 0; k < 4; k++) blot(u + (rnd(k, 31) - 0.5) * r, v + (rnd(k, 32) - 0.5) * r, r * (0.5 + rnd(k, 33) * 0.6), a * 0.6);
});
// Ground: a flat color with faint mottling, 8 x 8 m a tile
const groundTexture = (THREE, base, spots, n) => canvas(THREE, 256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let i = 0; i < n; i++) { g.fillStyle = pick(spots, rnd(i, 41)); g.globalAlpha = 0.05 + 0.13 * rnd(i, 42); g.beginPath(); g.ellipse(20 + rnd(i, 43) * 216, 20 + rnd(i, 44) * 216, 3 + rnd(i, 45) * 17, 3 + rnd(i, 46) * 13, rnd(i, 47) * 3, 0, 7); g.fill(); } });

/* `parking: true` lays asphalt and stripes where the building's two parking lots are; by default they're lawn */
export function buildNorthwestTowerErie({ THREE, origin = NORTHWEST_TOWER_ERIE_CENTRE, parking = false } = {}) {
  const root = new THREE.Group(); root.name = "northwest-tower-erie";
  const [ox, oz] = shift(origin); root.position.set(MID[0] + ox, 0, MID[1] + oz); root.rotation.y = TILT;

  // ---------- geometry helpers: every triangle goes in its material's bag ----------
  const mats = {}, bags = {}, boxes = {}, panes = [];
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); m.name = `${PRE}-${name}`; mats[name] = m; bags[name] = []; boxes[name] = []; };
  const quad = (m, a, b, c, d, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => {   // a, b, c, d counter-clockwise from outside
    const A = new THREE.Vector3(...a), n = new THREE.Vector3(...b).sub(A).cross(new THREE.Vector3(...d).sub(A)).normalize();
    for (const i of [0, 1, 2, 0, 2, 3]) bags[m].push([[a, b, c, d][i], uv[i], n]);
  };
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { L, e, n, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], id: Math.abs(Math.round(p[0] * 31 + p[1] * 17 + q[0] * 7)) };
  };
  const face = (m, w, s0, s1, y0, y1, d = 0) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(m, w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), [[s0 / 8, y0 / 8], [s1 / 8, y0 / 8], [s1 / 8, y1 / 8], [s0 / 8, y1 / 8]]); };
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "") => {     // skip: faces left out (b back, d bottom, t top, l, r)
    const P = (s, y, d) => w.at(s, y, d), u = (a, b) => [[0, 0], [a / 8, 0], [a / 8, b / 8], [0, b / 8]], H = y1 - y0, S = s1 - s0, D = d1 - d0;
    face(m, w, s0, s1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, P(s1, y0, d0), P(s0, y0, d0), P(s0, y1, d0), P(s1, y1, d0), u(S, H));
    if (!skip.includes("l")) quad(m, P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), u(D, H));
    if (!skip.includes("r")) quad(m, P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), u(D, H));
    if (!skip.includes("t")) quad(m, P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), u(S, D));
    if (!skip.includes("d")) quad(m, P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), u(S, D));
  };
  const flat = (m, pts, y, uv = ([a, b]) => [a / 8, b / 8]) => {  // a level polygon, seen from above
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([a, b]) => new THREE.Vector2(a, b)), [])) {
      const [a, b, c] = t.map((i) => pts[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const p of up ? [a, b, c] : [a, c, b]) bags[m].push([[p[0], y, p[1]], uv(p), new THREE.Vector3(0, 1, 0)]);
    }
  };
  const X = wall([0, 0], [1, 0]);                                // free boxes: s is x, d is z
  const block = (m, x0, x1, z0, z1, y0, y1, skip = "d") => box(m, X, x0, x1, y0, y1, z0, z1, skip);
  // Repeated boxes: middle, turn, size and tint, drawn as instances of one cube
  // kind says which sides are left out because nothing shows them: F a fin, E a floor edge, L a lump on a wall
  const put = (m, pos, turn, size, tint = 0xffffff, kind = "") => boxes[m].push([pos, turn, size, tint, kind]);
  const onto = (m, w, s0, s1, y0, y1, d0, d1, tint, kind) => put(m, w.at((s0 + s1) / 2, (y0 + y1) / 2, (d0 + d1) / 2), Math.atan2(-w.e[1], w.e[0]), [s1 - s0, y1 - y0, d1 - d0], tint, kind);
  const pane = (w, s0, s1, y0, y1, d, color) => panes.push([w.at((s0 + s1) / 2, (y0 + y1) / 2, d), Math.atan2(-w.e[1], w.e[0]), [s1 - s0, y1 - y0, 1], color]);
  const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
  // Calm glass: tones kept close to one base, with a soft painted sky (the Development Map takes real shine off)
  const calm = (w, s, y, hex, base, top, k = 0.5, sky = 0.22) => {
    const cloud = 0.65 * soft(s / 11 + y / 40, y / 10, 201 + w.id) + 0.35 * soft(s / 4, y / 4, 231 + w.id);
    const S = new THREE.Color(0x6b8791).lerp(new THREE.Color(0xa6bfc9), Math.min(1, y / top)).lerp(new THREE.Color(0xdbe5e7), 0.7 * Math.min(1, Math.max(0, (cloud - 0.45) / 0.3)));
    return new THREE.Color(hex).lerp(new THREE.Color(base), k).lerp(S, sky);
  };
  // A smooth closed or open curve through points
  const curve = (pts, closed = false, n = 24) => new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), closed).getPoints(n).slice(0, closed ? -1 : undefined).map((p) => [p.x, p.z]);
  const ribbon = (m, pts, W, y) => {
    const c = curve(pts, false, pts.length * 4), side = c.map((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L * W / 2, (b[0] - a[0]) / L * W / 2]; });
    for (let i = 0; i < c.length - 1; i++) { const P = (j, k) => [c[j][0] + side[j][0] * k, y, c[j][1] + side[j][1] * k]; quad(m, P(i, 1), P(i + 1, 1), P(i + 1, -1), P(i, -1), [[c[i][0] / 8, 0], [c[i + 1][0] / 8, 0], [c[i + 1][0] / 8, 0.2], [c[i][0] / 8, 0.2]]); }
  };
  const tufts = [], stems = [], shrubs = [];
  // A tree of a few leafy lobes: height H, crown radius R
  const tree = (x, z, H, R, i, lobes = 5) => {
    const T = H - R * 1.1; stems.push([[x, T / 2, z], 0, [0.05 + H * 0.022, T, 0.05 + H * 0.022]]);
    for (let k = 0; k < lobes; k++) { const a = k * 2.4 + i, r = k ? R * 0.42 : 0, s = (k ? 0.56 : 0.72) * R * (0.88 + 0.24 * rnd(i, k)); tufts.push([[x + Math.cos(a) * r, H - s * 1.05 - (k ? (0.2 + rnd(i, k, 2) * 0.5) * R : 0), z + Math.sin(a) * r], a, [s, s * 1.1, s], pick([0x64803f, 0x6d894a, 0x5a763b, 0x76905a], rnd(i, k, 5))]); }
  };
  const bush = (x, z, s, i, h = 0.8) => shrubs.push([[x, s * h * 0.5, z], i, [s, s * h, s], pick([0x4f6a3b, 0x5d7845, 0x6a7f4e], rnd(i, 9))]);

  // Every bag becomes one mesh, every list of repeated parts one InstancedMesh
  const finish = () => {
    for (const [name, bag] of Object.entries(bags)) {
      if (!bag.length) continue;
      const g = new THREE.BufferGeometry(), p = new Float32Array(bag.length * 3), n = new Float32Array(bag.length * 3), t = new Float32Array(bag.length * 2);
      bag.forEach(([a, uv, m], i) => { p.set(a, i * 3); n.set([m.x, m.y, m.z], i * 3); t.set(uv, i * 2); });
      g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
      const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `${PRE}-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
    }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
    const instances = (name, geo, m, list, cast = true) => {
      if (!list.length) return;
      const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = `${PRE}-${name}`;
      list.forEach(([pos, turn, size, tint = 0xffffff], i) => { mesh.setMatrixAt(i, M.compose(new THREE.Vector3(...pos), Q.setFromAxisAngle(UP, turn), new THREE.Vector3(...size))); mesh.setColorAt(i, col.set(tint)); });
      mesh.castShadow = cast; mesh.receiveShadow = true; mesh.computeBoundingSphere?.(); root.add(mesh);
    };
    // BoxGeometry's sides come in the order +x, -x, +y, -y, +z, -z, six indices each
    const cube = (keep) => { const g = new THREE.BoxGeometry(1, 1, 1), i = [...g.index.array]; g.setIndex(keep.flatMap((k) => i.slice(k * 6, k * 6 + 6))); g.clearGroups(); return g; };
    const kinds = { "": [0, 1, 2, 3, 4, 5], F: [0, 1, 4], E: [2, 3, 4], L: [0, 1, 2, 4] };
    for (const [name, list] of Object.entries(boxes)) for (const [k, sides] of Object.entries(kinds)) instances(`${name}-parts${k && "-" + k}`, cube(sides), mats[name], list.filter((b) => (b[4] || "") === k));
    const own = (name) => { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0 }); m.name = `${PRE}-${name}`; return m; };
    instances("panes", new THREE.PlaneGeometry(1, 1), own("panes"), panes, false);
    const leaf = own("leaf"); instances("leaves", new THREE.IcosahedronGeometry(1, 1), leaf, tufts); instances("shrubs", new THREE.IcosahedronGeometry(1, 0), leaf, shrubs);
    instances("stems", new THREE.CylinderGeometry(0.7, 1, 1, 6, 1, true), leaf, stems.map((s) => [...s, 0x6b5c50]));
  };

  mat("concrete", 0xffffff, { map: concreteTexture(THREE) }); mat("red", 0xa04c42); mat("dark", 0x3a403f); mat("roof", 0xffffff, { map: roofTexture(THREE) });
  mat("cream", 0xffffff, { map: groundTexture(THREE, "#d8d0c1", ["#c0b7a4", "#ddd6c8"], 40) }); mat("lawn", 0xffffff, { map: groundTexture(THREE, "#66784a", ["#526738", "#7f8a58", "#74834f"], 90) });
  mat("walk", 0xffffff, { map: groundTexture(THREE, "#bfae97", ["#8f7f6b", "#ddd0bb"], 80) }); mat("blue", 0x5b679c); mat("yellow", 0xdfab3c); mat("mulch", 0x6d5748); mat("orange", 0xcc6e44, { side: THREE.DoubleSide }); mat("metal", 0x9ba09f);
  mat("canopy", 0xb5cdca, { transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false });
  const PALE = [0xe9e5da, 0xe2ded2, 0xeeeae0, 0xe5dfd1], TAN = [0xb29a78, 0xab9372, 0xb8a07e], RUST = [0xbfa07c, 0xb89874, 0xc6a985];

  // ---------- the slab ----------
  const walls = { south: wall([-HU, HV], [HU, HV]), east: wall([HU, HV], [HU, -HV]), north: wall([HU, -HV], [-HU, -HV]), west: wall([-HU, -HV], [-HU, HV]) };
  // Which windows have a brown panel low in the opening (R) and which a light pane (L), left to right; south and east as photographed
  const PANELS = { south: "LRLRRRLRRLLRRLL", east: "RLRLRLLRLRLRLR", north: "RLRRLLRLRRLLRL", west: "LRLRLRRLLRLRLR" };
  const CORNER = 1.25, BACK = -0.62, GLASS = -0.56, FIN = 0.36, rowY = (r) => BASE + r * ROW, END = rowY(16);
  const GREEN = 0x4d5b59;
  for (const [name, w] of Object.entries(walls)) {
    const step = (w.L - 2 * CORNER) / 14, fin = (i) => CORNER + i * step;                        // fins 0-14
    const brown = (i) => i >= 6 && i <= 8;
    face("dark", w, CORNER, w.L - CORNER, BASE, END, BACK);
    for (let i = 0; i < 15; i++) {                                                              // the fins, standing out from the glass
      const s = fin(i), t = rnd(i, w.id, 1);
      if (brown(i)) onto("concrete", w, s - FIN / 2, s + FIN / 2, BASE, END, BACK, -0.06, pick(RUST, t), "F");
      else { onto("concrete", w, s - FIN / 2, s + FIN / 2, rowY(2), END, BACK, -0.06, pick(PALE, t), "F"); onto("concrete", w, s - FIN / 2, s + FIN / 2, BASE, rowY(2), BACK, -0.06, pick(TAN, t), "F"); }
    }
    for (let r = 1; r < 16; r++) {                                                              // thin floor edges, brown across the middle
      const y = rowY(r), c = (k) => r < 2 ? pick(TAN, rnd(r, k, 3)) : pick(PALE, rnd(r, k + w.id, 3)), a = fin(6) - FIN / 2, b = fin(8) + FIN / 2;
      onto("concrete", w, 0.02, a, y - 0.13, y + 0.13, BACK, -0.01, c(1), "E"); onto("concrete", w, a, b, y - 0.13, y + 0.13, BACK, -0.03, pick(RUST, rnd(r, 4)), "E"); onto("concrete", w, b, w.L - 0.02, y - 0.13, y + 0.13, BACK, -0.01, c(2), "E");
    }
    for (let r = 0; r < 16; r++) {
      const y0 = rowY(r) + 0.13, y1 = rowY(r + 1) - (r === 15 ? 0.02 : 0.13);
      for (let i = 0; i < 14; i++) {
        const a = fin(i) + FIN / 2 + 0.05, b = fin(i + 1) - FIN / 2 - 0.05, m = (a + b) / 2, door = name === "south" && r === 0 && (i === 6 || i === 7);
        const q = rnd(i + w.id, r, 5), shade = q > 0.8, tone = (k) => calm(w, m, y0 + k, shade ? 0x93a19b : q < 0.25 ? 0x35413f : 0x495653, GREEN, ROOF, 0.45, 0.2);
        if (door) { pane(w, a, m - 0.04, y0, y1 - 0.5, GLASS, 0x7e918f); pane(w, m + 0.04, b, y0, y1 - 0.5, GLASS, 0x74888a); pane(w, a, b, y1 - 0.42, y1, GLASS, 0x6b7f80); continue; }
        const sill = y0 + 0.56, half = sill + (y1 - sill) * 0.46;
        pane(w, a, b, half + 0.04, y1 - 0.04, GLASS, tone(1.6)); pane(w, a, b, sill + 0.05, half - 0.04, GLASS + 0.03, shade && rnd(i, r, 6) > 0.5 ? tone(1) : calm(w, m, sill, 0x424f4c, GREEN, ROOF, 0.45, 0.14));
        const red = PANELS[name][i] === "R" ? rnd(i, r, 7 + w.id) > 0.12 : rnd(i, r, 7 + w.id) > 0.9;
        if (red) onto("red", w, a + 0.02, b - 0.02, y0 + 0.02, sill - 0.02, BACK + 0.02, rnd(i, r, 8) > 0.35 ? -0.24 : -0.42, pick([0xffffff, 0xeadfdc, 0xd8c6c2], rnd(i, r, 9)), "L");
        else pane(w, a, b, y0 + 0.03, sill - 0.03, GLASS, calm(w, m, y0, pick([0xb4bdb8, 0x8d9b97, 0x7d8b88], rnd(i, r, 10)), 0x7f8e8a, ROOF, 0.35, 0.2));
      }
      // Narrow glass corners in reddish frames, almost flush
      for (const [a, b] of [[0.1, CORNER - FIN / 2 - 0.02], [w.L - CORNER + FIN / 2 + 0.02, w.L - 0.1]]) {
        const g = (y, t) => calm(w, a, y, t, 0x8fada7, ROOF, 0.5, 0.3), low = y0 + 0.6, R = rnd(r, w.id, 11);
        pane(w, a + 0.05, b - 0.05, low + 0.05, y1 - 0.05, -0.15, r < 1 ? 0x6e817e : g(y0 + 1.5, R > 0.75 ? 0x6f8f8a : 0x9dbab3)); pane(w, a + 0.05, b - 0.05, y0 + 0.05, low - 0.05, -0.15, r < 1 ? 0x66605a : g(y0, R > 0.6 ? 0x84604f : 0x8fb0a9));
      }
    }
    face("red", w, 0.18, CORNER, BASE, END, -0.18); face("red", w, w.L - CORNER, w.L - 0.18, BASE, END, -0.18);
    onto("concrete", w, -0.05, w.L + 0.05, 0, BASE, -0.7, 0.05, 0xa08160);                        // brown base
  }
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const u = x * (HU - 0.14), v = z * (HV - 0.14); put("red", [u, (BASE + END) / 2, v], 0, [0.2, END - BASE, 0.2]); }

  // ---------- roof ----------
  for (const w of Object.values(walls)) { box("red", w, -0.12, w.L + 0.12, END, 42.72, -0.5, 0.12, "b"); face("red", { ...w, at: (s, y, d) => w.at(w.L - s, y, -d) }, 0.5, w.L - 0.5, ROOF - 0.04, 42.72, 0.5); }
  flat("roof", [[-HU + 0.45, -HV + 0.45], [HU - 0.45, -HV + 0.45], [HU - 0.45, HV - 0.45], [-HU + 0.45, HV - 0.45]], ROOF, ([a, b]) => [(a + HU) / (2 * HU), 1 - (b + HV) / (2 * HV)]);
  const PH = [-5.3, 4.4, -6.4, 8.6];                                                            // the penthouse's sides, from the LiDAR
  block("cream", ...PH, ROOF, TOP - 0.14); block("red", PH[0] - 0.05, PH[1] + 0.05, PH[2] - 0.05, PH[3] + 0.05, TOP - 0.14, TOP - 0.02);
  flat("cream", [[PH[0] + 0.12, PH[2] + 0.12], [PH[1] - 0.12, PH[2] + 0.12], [PH[1] - 0.12, PH[3] - 0.12], [PH[0] + 0.12, PH[3] - 0.12]], TOP + 0.01);
  const P = { s: wall([PH[0], PH[3]], [PH[1], PH[3]]), e: wall([PH[1], PH[3]], [PH[1], PH[2]]), w: wall([PH[0], PH[2]], [PH[0], PH[3]]) };
  box("dark", P.e, 8.2, 8.9, 45.6, 46.3, 0, 0.05, "b"); box("dark", P.s, 6.6, 7.5, ROOF + 0.05, 44.75, 0, 0.05, "b"); box("metal", P.w, 3, 4.2, 44.6, 45.6, 0, 0.12, "b");
  for (const [p, s, h] of [[P.e, 1.2, 3], [P.e, 5, 2.4], [P.e, 7, 3.4], [P.e, 13.2, 1.6], [P.s, 0.5, 1.8], [P.s, 1, 2.2], [P.s, 1.5, 1.5], [P.w, 9, 2]]) { onto("metal", p, s - 0.05, s + 0.05, 45.2, TOP + h, 0.1, 0.2); onto("cream", p, s - 0.14, s + 0.14, TOP + h - 1.1, TOP + h - 0.1, 0.2, 0.32); }
  put("metal", [-1.2, 48.6, -1.2], 0, [0.5, 1.6, 0.5], 0x8a8078); put("cream", [1.8, 48.2, 4.4], 0, [1.6, 0.8, 1.2]); put("metal", [-2.6, 48.1, 5.6], 0, [0.8, 0.6, 0.8], 0xb7b2a6);
  for (const [u, v, k] of [[6.5, 6.6, 1], [6.6, -4.4, 1], [6.1, 0.4, 0.8], [6.7, 2.5, 0.7], [-7.6, -4.4, 1], [-7.1, -5.6, 0.7], [-6.9, 0.9, 1], [-7, 2.3, 0.8], [-7.6, 7.9, 0.9], [-6.1, 9.6, 0.9], [0.4, -8, 0.7], [8.8, 9.6, 0.5]]) {
    put("cream", [u, ROOF + 0.3 * k, v], 0, [1.1 * k, 0.6 * k, 1.1 * k]); put("metal", [u, ROOF + 0.85 * k, v], 0.6, [0.7 * k, 0.5 * k, 0.7 * k], 0xd8d6d0);
  }

  // ---------- south entrance ----------
  const S = walls.south, em = S.L / 2;
  onto("canopy", S, em - 2.7, em + 2.7, 3.02, 3.08, 0.1, 3.3); onto("metal", S, em - 2.75, em + 2.75, 2.88, 3.0, 3.22, 3.34); for (const s of [em - 2.72, em + 2.72, em]) onto("metal", S, s - 0.05, s + 0.05, 2.88, 3.0, 0, 3.22);
  for (const s of [em - 1.9, em + 1.9]) for (const k of [-0.035, 0.035]) quad("metal", S.at(s + k, 5.6, 0.0), S.at(s - k, 5.6, 0.0), S.at(s - k, 3.02, 3.2), S.at(s + k, 3.02, 3.2));
  flat("walk", [[-HU, HV + 0.06], [HU + 4, HV + 0.06], [HU + 2.6, 15.2], [HU - 1, 17.4], [-HU - 2.4, 17.6], [-HU - 2.4, HV + 0.06]], 0.09);

  // ---------- grounds ----------
  flat("lawn", SITE, 0.02);
  ribbon("walk", [[17.2, 14.4], [19.8, 7.9], [21.1, 2], [21.3, -2], [20.8, -5.3], [18.7, -10.9], [15.7, -15.2], [13.8, -20.5], [11.6, -24.6]], 1.5, 0.06);
  ribbon("walk", [[17.3, 14.9], [20.6, 16.8], [24.4, 18.8], [26.4, 21], [27.4, 23.4]], 2.0, 0.1);
  ribbon("walk", [[21.2, -1.6], [24, -1.5], [27, -1.6]], 1.4, 0.1); ribbon("walk", [[21, -4.8], [23.4, -8.4], [26, -11.4]], 1.2, 0.1);
  flat("walk", curve([[26.4, -2.2], [28.4, -5.2], [31.6, -5.4], [33.4, -2.8], [35.4, 0.6], [35.2, 3], [32.6, 3.2], [30.2, 1.2], [27.4, 0.4]], true, 40), 0.14);
  const slab = (x, z, r, a) => flat("walk", [0, 1, 2, 3].map((i) => [x + Math.cos(a + i * Math.PI / 2) * r, z + Math.sin(a + i * Math.PI / 2) * r]), 0.14);
  slab(27.2, -12, 1.9, 0.7);
  const PLAY = [27, 10.6];
  flat("blue", curve([[21, 10.2], [22.6, 6.8], [26.4, 5.6], [30.4, 6.4], [32.6, 9.4], [31.6, 13], [28.6, 15], [25.4, 15.8], [22.6, 14.2]], true, 44), 0.12);
  // A mulch bed with small evergreens round the play area, as in 2020
  flat("mulch", [...curve([[31.6, 16.4], [35, 11.4], [37.4, 6.2], [38.6, 1.8], [36.6, -2.4], [34.4, -6.6]], false, 16), ...curve([[36.6, -7.6], [38.8, -2.6], [40.2, 2], [37.4, 7.6], [33.6, 13.8], [31.4, 18]], false, 16)], 0.05);
  [[32.6, 16], [33.9, 13.8], [35.2, 11.7], [36.4, 9.3], [37.4, 7], [38.4, 4.6], [39.3, 2], [38.6, -0.6], [37.7, -2.8], [36.6, -5]].forEach(([x, z], i) => bush(x, z, 0.55, i + 20, 2.4));
  // Climbing frame: posts, two decks, a gabled roof, two yellow slides, bars
  const [px, pz] = PLAY;
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) put("walk", [px + a, 1.7, pz + b], 0, [0.14, 3.2, 0.14], 0xc9602f);
  for (const [a, b] of [[2.8, -1], [2.8, 1]]) put("walk", [px + a, 1.2, pz + b], 0, [0.14, 2.2, 0.14], 0xc9602f);
  put("metal", [px, 1.5, pz], 0, [2.1, 0.1, 2.1], 0x6b5a50); put("metal", [px + 1.95, 1.1, pz], 0, [1.75, 0.1, 2.1], 0x6b5a50);
  for (const z of [-1, 1]) { put("yellow", [px, 1.95, pz + z], 0, [2, 0.7, 0.06], 0xf08a50); put("yellow", [px + 1.95, 1.5, pz + z], 0, [1.6, 0.6, 0.06], 0xd08d6a); }
  const R = [[-1.25, -1.25], [1.25, -1.25], [1.25, 1.25], [-1.25, 1.25]].map(([a, b]) => [px + a, 3.2, pz + b]), T0 = [px, 4.1, pz]; for (let i = 0; i < 4; i++) { const a = R[i], b = R[(i + 1) % 4]; quad("orange", b, a, T0, T0); }
  const slide = (x0, z0, y0, x1, z1) => { const w = wall([x0, z0], [x1, z1]), L = w.L; for (const [d0, d1, h] of [[-0.35, 0.35, 0], [-0.4, -0.33, 0.25], [0.33, 0.4, 0.25]]) { const A = (s, d, k) => { const p = w.at(s, 0, d); return [p[0], y0 + (0.3 - y0) * (s / L) + k, p[2]]; }; quad("yellow", A(0, d1, h), A(L, d1, h), A(L, d0, h), A(0, d0, h)); if (h) { quad("yellow", A(0, d1, 0), A(L, d1, 0), A(L, d1, h), A(0, d1, h)); quad("yellow", A(L, d0, 0), A(0, d0, 0), A(0, d0, h), A(L, d0, h)); } } };
  slide(px - 1, pz + 0.3, 1.55, px - 4, pz + 1.4); slide(px + 0.2, pz + 1, 1.55, px + 1.2, pz + 4);
  for (const x of [-3.6, -2.4]) for (const z of [-3, -1.6]) put("metal", [px + x, 1.1, pz + z], 0, [0.08, 2, 0.08], 0x55608f); for (const x of [-3.6, -2.4]) put("metal", [px + x, 2.05, pz - 2.3], 0, [0.08, 0.08, 1.6], 0x55608f); for (let i = 0; i < 5; i++) put("metal", [px - 3, 2.05, pz - 3 + i * 0.35], 0, [1.28, 0.06, 0.06], 0x55608f);
  for (let i = 0; i < 9; i++) { const a = -2.5 + i * 0.27; put("cream", [px + 6.3 * Math.cos(a), 0.22, pz + 5.6 * Math.sin(a) - 0.1], i, [0.8, 0.45 + 0.2 * rnd(i, 61), 0.6]); }   // pale boulders round the east side
  // Picnic tables and benches
  for (const [x, z, a] of [[27.2, -12, 0.2], [33.6, 1.2, 0.8], [29.6, -2.6, 1.3]]) { put("metal", [x, 0.85, z], a, [1.7, 0.08, 0.8], 0x47507a); for (const d of [-0.7, 0.7]) put("metal", [x + Math.sin(a) * d, 0.55, z + Math.cos(a) * d], a, [1.7, 0.07, 0.3], 0x47507a); put("metal", [x, 0.47, z], a, [0.2, 0.7, 1.5], 0x5a5f66); }
  for (const [x, z, a] of [[23.6, -3.6, 0.9], [24.6, 2.4, 0.3], [18.2, 1.5, 1.7], [33.8, -5.6, 2.4]]) { put("metal", [x, 0.46, z], a, [1.5, 0.08, 0.42], 0x5b5f5d); put("metal", [x, 0.25, z], a, [1.1, 0.42, 0.1], 0x5b5f5d); }
  // The garden shed: pale walls and a green gable roof
  { const g = wall([10.2, -25.4], [13, -25.4]), C = "cream"; box(C, g, 0, 2.8, 0, 2.3, -3.4, 0, "bt"); face(C, wall([13, -28.8], [10.2, -28.8]), 0, 2.8, 0, 2.3);
    for (const z of [-25.4, -28.8]) { const f = z === -25.4; quad(C, ...(f ? [[10.2, 2.3, z], [13, 2.3, z], [11.6, 3.5, z], [11.6, 3.5, z]] : [[13, 2.3, z], [10.2, 2.3, z], [11.6, 3.5, z], [11.6, 3.5, z]])); }
    const m = "lawn"; quad(m, [10, 2.2, -25.2], [11.6, 3.58, -25.2], [11.6, 3.58, -29], [10, 2.2, -29]); quad(m, [11.6, 3.58, -25.2], [13.2, 2.2, -25.2], [13.2, 2.2, -29], [11.6, 3.58, -29]); box("dark", g, 1, 1.8, 0.05, 2, 0, 0.04, "b"); }
  if (parking) {
    flat("dark", [[-16.2, -32.4], [8.6, -32.4], [8.6, -16.5], [-16.2, -16.5]], 0.06); flat("dark", [[-16.2, 18.2], [11.8, 18.2], [-2.2, 39.8], [-16.2, 39.8]], 0.06);
    for (let i = 0; i < 9; i++) { flat("cream", [[-14.4 + i * 2.7, -32.2], [-14.3 + i * 2.7, -32.2], [-14.3 + i * 2.7, -27.4], [-14.4 + i * 2.7, -27.4]], 0.09); flat("yellow", [[-14.4 + i * 2.7, 18.4], [-14.3 + i * 2.7, 18.4], [-14.3 + i * 2.7, 23], [-14.4 + i * 2.7, 23]].map(([a, b]) => [Math.min(a, 11), b]), 0.09); }
  }
  // Trees: heights and places from the 2022 LiDAR east of the tower; the rest are smaller
  [[29.5, -8.6, 12.5, 3.4], [34, -7.2, 14, 3.8], [22.8, -19.6, 9, 2.8], [37, 1, 9.5, 2.7], [28, 19.4, 7.5, 2], [-15.1, 24, 8.5, 1.6], [-15.1, 33, 9, 1.6], [-15.1, -21, 8.5, 1.6]].forEach(([x, z, H, R], i) => tree(x, z, H, R, i + 3, i < 4 ? 4 : 3));
  [[16.4, -9, 1], [16.2, -5.4, 0.8], [16.3, 1.2, 0.9], [16.1, 5, 0.7], [22.2, -11, 1.3], [36.6, -3, 1.2], [30.8, 17.6, 1]].forEach(([x, z, s], i) => bush(x, z, s, i, i === 4 ? 2.2 : 0.8));
  finish();
  return root;
}
