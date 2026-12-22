/*
 * Inspire West Town, 670 N May St, Chicago: an eight-story V-shaped apartment building round a south-facing courtyard, by
 * FitzGerald Associates (permits 2021). Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 180.74 m NAVD88 (median 2022 LiDAR ground).
 *
 * Measured:
 *   - outline: OpenStreetMap way 210307153, within about 0.5 m of the 2022 LiDAR's walls; the courtyard, the low deck round
 *     the curve and the lower roof at the east tip: read off the LiDAR's height plot, about 0.5-1 m
 *   - main roof 28 m, raised part 29.8, stair tower 31.8, east tip's roof 24.4, courtyard deck 5.2: LiDAR
 *   - seven rows above the base, window columns, balcony stacks, dark panels: counted on March 2026 aerials
 * Assumed: window sizes, the whole ground floor, the deck's furniture, planting. The whole list, and every source, is in
 * inspire-west-town.md.
 * About 17,000 triangles and 17 materials.
 */
export const INSPIRE_WEST_TOWN_CENTRE = [-87.65642, 41.89355];
const PRE = "inspire", KZ = 111070;
// OpenStreetMap outline of the building this model replaces
const OSM = { 210307153: [[-87.6567428, 41.8933901], [-87.6568187, 41.8934236], [-87.6565141, 41.8937836], [-87.6563044, 41.8936894], [-87.6562824, 41.8937145], [-87.656185, 41.8936542], [-87.6561158, 41.8936031], [-87.6560676, 41.8935616], [-87.6560894, 41.8935475], [-87.6560096, 41.8934814], [-87.6561245, 41.8934067], [-87.6564817, 41.8934009], [-87.6566601, 41.893398], [-87.6566856, 41.8934082], [-87.6566957, 41.8933968], [-87.6567254, 41.8934095], [-87.6567428, 41.8933901]] };
const DECK = 5.2, ROW = 3.2, ROOF = 28, PAR = 28.7, HIGH = 29.8, LOW = 24.4, STAIR = 31.8, rowY = (r) => DECK + r * ROW;
// Corners, walking round the building with the outside on the right hand
const A = [-33, 14], B = [-26.7, 17.8], C = [-25.3, 15.6], D0 = [-22, 15.7], D1 = [-19.9, 16.9], E = [-15.3, 16.6], APEX = [-2.7, -3.5], BEND = [10.1, 4.6], F = [19.6, 16], G = [24.5, 15.9], H = [28.3, 12.6], I = [26, 10], J = [23.6, 4], TIP = [34, 7.6], K = [27.4, 0.3], L = [23.2, -4.8], M = [18.2, -9.9], N = [9.6, -15.5], O = [-7.8, -25.9];
const PODIUM = [N, [11.4, -18.3], [19.5, -11.6], [25.2, -5.9], [29.2, -1.3], K];
const SITE = [[-36, 15.5], [-28, 19.8], [36.8, 19.8], [38, 17], [35.4, 7.6], [31.6, 1], [26.4, -5.6], [21.4, -10.8], [11.6, -19.6], [-6, -29.6], [-9, -27.2]];

const shift = (origin) => [(INSPIRE_WEST_TOWN_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - INSPIRE_WEST_TOWN_CENTRE[1]) * KZ];
// [W, S, E, N]
export const INSPIRE_WEST_TOWN_BBOX = (() => {
  const c = INSPIRE_WEST_TOWN_CENTRE, k = 111320 * Math.cos(c[1] * Math.PI / 180), xs = SITE.map((q) => q[0]), zs = SITE.map((q) => q[1]);
  return [c[0] + Math.min(...xs) / k, c[1] - Math.max(...zs) / KZ, c[0] + Math.max(...xs) / k, c[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(7));
})();
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function inspireWestTownSite(origin = INSPIRE_WEST_TOWN_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...SITE, SITE[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap building this model stands for, as flat closed rings round origin
export function inspireWestTownBuildingFootprints(origin = INSPIRE_WEST_TOWN_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return Object.values(OSM).map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const pick = (a, r) => a[Math.floor(r * a.length)];

// ---------- textures ----------
const canvas = (THREE, w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
// White panels, 8 x 8 m a tile: thin joints, very slight changes of tone, a few faint streaks
const panelTexture = (THREE, rgb, vary) => canvas(THREE, 512, 512, (g) => {
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const k = 1 + (rnd(i, j, 3) - 0.5) * vary; g.fillStyle = `rgb(${rgb.map((v) => Math.round(Math.min(255, v * k))).join(",")})`; g.fillRect(i * 102.4, j * 102.4, 103, 103); g.fillStyle = "rgba(60,64,68,.22)"; g.fillRect(i * 102.4, j * 102.4, 102.4, 1.5); g.fillRect(i * 102.4, j * 102.4, 1.5, 102.4); }
  for (let i = 0; i < 16; i++) { const y = rnd(i, 1) * 400, s = g.createLinearGradient(0, y, 0, y + 110); s.addColorStop(0, "rgba(90,88,80,.09)"); s.addColorStop(1, "rgba(90,88,80,0)"); g.fillStyle = s; g.fillRect(rnd(i, 2) * 500, y, 3 + rnd(i, 4) * 8, 110); }
});
// Dark brick, 8 x 8 m a tile
const brickTexture = (THREE) => canvas(THREE, 512, 512, (g) => { g.fillStyle = "#4e4542"; g.fillRect(0, 0, 512, 512); for (let r = 0; r < 64; r++) for (let i = 0; i < 20; i++) { const k = 0.9 + rnd(i, r, 5) * 0.3; g.fillStyle = `rgb(${[122, 105, 98].map((v) => Math.round(v * k)).join(",")})`; g.fillRect(((i + (r % 2) / 2) * 25.6) % 512, r * 8, 24.4, 7); } });
// Ground: a flat color with faint mottling, 8 x 8 m a tile
const groundTexture = (THREE, base, spots, n) => canvas(THREE, 256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let i = 0; i < n; i++) { g.fillStyle = pick(spots, rnd(i, 41)); g.globalAlpha = 0.05 + 0.13 * rnd(i, 42); g.beginPath(); g.ellipse(20 + rnd(i, 43) * 216, 20 + rnd(i, 44) * 216, 3 + rnd(i, 45) * 17, 3 + rnd(i, 46) * 13, rnd(i, 47) * 3, 0, 7); g.fill(); } });

export function buildInspireWestTown({ THREE, origin = INSPIRE_WEST_TOWN_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "inspire-west-town";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);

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

  mat("white", 0xffffff, { map: panelTexture(THREE, [232, 232, 228], 0.03) }); mat("gray", 0xffffff, { map: panelTexture(THREE, [128, 130, 136], 0.08) }); mat("dark", 0xffffff, { map: panelTexture(THREE, [72, 76, 80], 0.08) });
  mat("base", 0xffffff, { map: panelTexture(THREE, [150, 150, 147], 0.05) }); mat("brick", 0xffffff, { map: brickTexture(THREE) }); mat("frame", 0x3b4145); mat("reveal", 0xb9bbb9);
  mat("roof", 0xffffff, { map: groundTexture(THREE, "#e2e1dc", ["#b3aea3", "#c9c5bb"], 40) }); mat("slab", 0xdcdcd8); mat("unit", 0xffffff);
  mat("paving", 0xffffff, { map: panelTexture(THREE, [203, 199, 190], 0.08) }); mat("walk", 0xffffff, { map: groundTexture(THREE, "#c3beb4", ["#a19b8f", "#d8d4ca"], 60) });
  mat("mulch", 0x6a5548); mat("lawn", 0xffffff, { map: groundTexture(THREE, "#6d7f4c", ["#566b38", "#87915d"], 70) }); mat("rail", 0xb9c8ca, { transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
  const DUSK = 0x4c585d, glass = (w, s, y, i, r) => calm(w, s, y, pick([0x3f4a50, 0x47535a, 0x526067, 0x434f54, 0x6f7c80], rnd(i + w.id, r, 5)), DUSK, 30, 0.45, 0.2);

  /*
   * One wall above the base, story by story. `row(r)` gives its openings [s0, s1, sill, head] and its zones [s0, s1, material]
   * where the panels aren't white. Windows sit 0.18 m back in real reveals.
   */
  const DEEP = 0.18;
  const facade = (w, rows, row) => {
    for (let r = 0; r < rows; r++) {
      const { open = [], zones = [] } = row(r), y0 = rowY(r), y1 = y0 + ROW;
      const skin = (a, b, lo, hi) => {                            // one piece of wall, split where the panel color changes
        const cuts = [a, ...zones.flatMap((z) => [z[0], z[1]]).filter((s) => s > a + 1e-3 && s < b - 1e-3), b].sort((p, q) => p - q);
        for (let i = 0; i < cuts.length - 1; i++) { const m = (cuts[i] + cuts[i + 1]) / 2, z = zones.find((q) => m > q[0] && m < q[1]); face(z ? z[2] : "white", w, cuts[i], cuts[i + 1], lo, hi); }
      };
      let s = 0;
      for (const [i, [a, b, sill = 0.75, head = 2.55]] of [...open].sort((p, q) => p[0] - q[0]).entries()) {
        const lo = y0 + sill, hi = y0 + head, P = (S, Y, D) => w.at(S, Y, -D);
        skin(s, a, y0, y1); if (sill > 0) skin(a, b, y0, lo); if (head < ROW) skin(a, b, hi, y1); s = b;
        quad("reveal", P(a, lo, 0), P(a, lo, DEEP), P(a, hi, DEEP), P(a, hi, 0)); quad("reveal", P(b, lo, DEEP), P(b, lo, 0), P(b, hi, 0), P(b, hi, DEEP));
        if (sill > 0) quad("reveal", P(a, lo, 0), P(b, lo, 0), P(b, lo, DEEP), P(a, lo, DEEP)); if (head < ROW) quad("reveal", P(a, hi, DEEP), P(b, hi, DEEP), P(b, hi, 0), P(a, hi, 0));
        face("frame", w, a, b, lo, hi, -DEEP);
        const n = b - a > 2.4 ? 3 : b - a > 1.25 ? 2 : 1, W = (b - a) / n;
        for (let k = 0; k < n; k++) pane(w, a + k * W + 0.05, a + (k + 1) * W - 0.05, lo + (sill > 0 ? 0.05 : 0), hi - (head < ROW ? 0.05 : 0), -DEEP + 0.03, glass(w, (a + b) / 2, (lo + hi) / 2, i * 3 + (rnd(i, k, 9) > 0.7 ? k : 0), r));
      }
      skin(s, w.L, y0, y1);
    }
  };
  // Columns of windows: [middle, width, kind]; "tall" ones join two stories, "s" ones step sideways from floor to floor
  const columns = (list, zones = []) => (r) => ({ zones, open: list.map(([s, W, kind = "", phase = 0]) => {
    if (kind === "tall") { const k = (r + phase) % 4; return k === 0 ? [s - W / 2, s + W / 2, 0.55, ROW] : k === 1 ? [s - W / 2, s + W / 2, 0, 2.6] : [s - W / 2, s + W / 2]; }
    if (kind === "s") { const d = ((r + phase) % 2 ? 0.35 : -0.35); return [s + d - W / 2, s + d + W / 2]; }
    if (kind === "door") return [s - W / 2, s + W / 2, 0.12, 2.6];
    return [s - W / 2, s + W / 2];
  }) });
  const balconies = (w, s0, s1, rows, depth = 1.55, first = 0, tint = 0xffffff) => {
    for (let r = first; r < rows; r++) {
      const y = rowY(r); onto("slab", w, s0, s1, y - 0.14, y + 0.08, 0.02, depth, tint, "");
      face("rail", w, s0 + 0.05, s1 - 0.05, y + 0.12, y + 1.1, depth - 0.06); onto("unit", w, s0, s1, y + 1.1, y + 1.16, depth - 0.09, depth - 0.03, 0x8d9396, "");
      for (const s of [s0 + 0.04, s1 - 0.04]) { quad("rail", w.at(s, y + 0.12, 0.03), w.at(s, y + 0.12, depth - 0.08), w.at(s, y + 1.1, depth - 0.08), w.at(s, y + 1.1, 0.03)); onto("unit", w, s - 0.03, s + 0.03, y + 1.1, y + 1.16, 0.03, depth - 0.1, 0x8d9396, ""); }
    }
  };
  const parapet = (w, y0 = ROOF - 0.4, y1 = PAR, m = "white") => { box(m, w, 0, w.L, y0, y1, -0.32, 0, "dlr"); };

  // ---------- the wings above the base ----------
  const dk = (a, b) => [a, b, "dark"], W = {};
  const add = (name, p, q, rows, row) => { const w = W[name] = wall(p, q); facade(w, rows, row); if (rows === 7) parapet(w); else parapet(w, LOW, LOW + 0.9); };
  add("westTip", A, B, 7, columns([[2.3, 3, "door"], [5.8, 1.3]], [dk(0.35, 4.2)]));
  add("notch", B, C, 7, columns([])); add("darkStrip", C, D0, 7, columns([[1.65, 0.8, "door"]], [dk(0, 9)])); add("return", D0, D1, 7, columns([]));
  add("southWest", D1, E, 7, columns([[2.3, 1.05, "tall", 3]]));
  add("courtWest", E, APEX, 7, columns([[1.7, 1, "tall"], [4.7, 1.9, "s"], [7.7, 1.2, "s", 1], [10.6, 1.9, "s"], [13.4, 1, "tall", 2], [16.3, 1.9, "s", 1], [19.1, 1.2, "s"], [21.8, 1.9, "s", 1]]));
  add("courtNorth", APEX, BEND, 7, columns([[2.1, 1.9, "s"], [4.9, 1, "tall", 1], [7.5, 1.9, "s", 1], [10.4, 1.9, "s"], [13.2, 1.2, "s", 1]]));
  add("courtEast", BEND, F, 7, columns([[1.6, 1.2, "s"], [4.2, 1, "tall", 3], [7, 1.9, "s", 1], [9.8, 1, "tall", 1], [12.7, 1.9, "s"]]));
  add("southEast", F, G, 7, columns([[2.5, 1.05, "tall", 2]]));
  add("darkStair", G, H, 7, columns([[2.5, 0.8, "door"]], [dk(0, 9)]));
  add("eastTip", H, TIP, 6, columns([[1.4, 1.2], [5.1, 3, "door"]], [dk(3.2, 7.2)]));
  add("tipNorth", TIP, K, 6, columns([[1.5, 1.35], [3.8, 1.35], [6.1, 1.35], [8.4, 1.35]]));
  add("curve1", K, L, 7, columns([[1.7, 1.35], [4.3, 1.35]])); add("curve2", L, M, 7, columns([[2.5, 3, "door"], [6, 1.2]], [dk(0.4, 4.7)]));
  add("curve3", M, N, 7, columns([[1.3, 1.35], [3.6, 1.35], [5.9, 1.35], [8.2, 1.35]]));
  add("north", N, O, 7, columns([[1.9, 2.4, "door"], [5, 1.35], [7.3, 1.35], [9.6, 1.35], [11.9, 1.35], [14.2, 1, "tall"], [16, 1.1], [18.5, 2.6, "door"]], [dk(0.35, 3.5), dk(15.1, 20.1)]));
  /*
   * Ogden: dark gray groups two stories high, each with two wide windows a floor, stepping sideways every two stories; small
   * square windows on the white between them; a balcony stack at the south corner.
   */
  add("ogden", O, A, 7, (r) => {
    const k = Math.floor(r / 2), off = k % 2 ? 2.1 : 0, open = [], zones = [];
    for (let m = 0; m < 5; m++) {
      const g = 0.9 + m * 9.2 + off, e = Math.min(g + 4.4, 46.6); zones.push([g, e, "gray"]);
      open.push([g + 0.35, g + 2.05], [Math.min(g + 2.45, e - 1.9), Math.min(g + 4.1, e - 0.25)]);
      for (const s of [g + 5.8, g + 7.7]) if (s < 45.6) open.push([s - 0.48, s + 0.48, 0.85, 2.2]);
    }
    if (off) open.push([0.9, 1.86, 0.85, 2.2]);
    return { open, zones };
  });
  balconies(W.westTip, 0.4, 4.1, 7); balconies(W.eastTip, 3.4, 7.4, 6); balconies(W.curve2, 0.5, 4.5, 7, 1.4, 1, 0xa3a7a9); balconies(W.north, 0.4, 3.4, 7, 1.4, 1, 0xa3a7a9); balconies(W.north, 16.9, 20, 7, 1.55, 0, 0xa3a7a9);
  // The east tip's lower roof: the walls that step up behind it, and the stair tower over the dark strip
  for (const [p, q] of [[H, I], [I, J], [J, K]]) { const w = wall(p, q); face("white", w, 0, w.L, LOW, ROOF - 0.4); parapet(w); }
  { const e = W.darkStair, w = wall(e.at(0, 0, -0.34).filter((_, i) => i !== 1), e.at(e.L, 0, -0.34).filter((_, i) => i !== 1)); box("dark", w, 0.05, w.L - 0.05, ROOF, STAIR, -3.2, 0, "blr"); const back = wall(...[[w.L - 0.05, -3.2], [0.05, -3.2]].map(([s, d]) => { const p = w.at(s, 0, d); return [p[0], p[2]]; })); face("white", back, 0, back.L, ROOF, STAIR);
    for (const [s, a, b] of [[0.05, -3.2, 0], [w.L - 0.05, 0, -3.2]]) { const p = w.at(s, 0, a), q = w.at(s, 0, b), v = wall([p[0], p[2]], [q[0], q[2]]); face("white", v, 0, v.L, ROOF, STAIR); }
    flat("roof", [[0, 0.06], [w.L, 0.06], [w.L, -3.26], [0, -3.26]].map(([s, d]) => { const p = w.at(s, 0, d); return [p[0], p[2]]; }), STAIR + 0.03); }

  // ---------- roofs ----------
  flat("roof", [A, B, C, D0, D1, E, APEX, BEND, F, G, H, I, J, K, L, M, N, O], ROOF);
  const raised = [[-3.4, -22.6], [-1.2, -18.6], [7.8, -12.4], [15.4, -7.2], [17.4, -9.8], [9.4, -14.9]];   // walking with the outside on the right hand
  for (let i = 0; i < raised.length; i++) { const w = wall(raised[i], raised[(i + 1) % raised.length]); face("white", w, 0, w.L, ROOF, HIGH); }
  flat("roof", raised, HIGH);
  const axis = wall([-7.8, -25.9], [-33, 14]), along = Math.atan2(-axis.e[1], axis.e[0]), on = (s, d) => { const p = axis.at(s, 0, -d); return [p[0], p[2]]; };   // s along Ogden from the north, d in from its wall
  const curb = (s0, s1, d0, d1, y0, y1, m) => { const c = on((s0 + s1) / 2, (d0 + d1) / 2); put(m, [c[0], (y0 + y1) / 2, c[1]], along, [s1 - s0, y1 - y0, d1 - d0]); };
  curb(12.2, 15.6, 9.6, 15.4, ROOF, 31.2, "slab"); curb(12.1, 15.7, 9.5, 15.5, 31.2, 31.34, "slab");      // elevator tower at the V's inner corner
  // Dark condensers in loose rows, with bigger units among them
  const UN = [0x5a6062, 0x4f5557, 0x666c6d, 0x565b58];
  const cond = (x, z, t, i, big = 0) => { const s = big ? [3, 1.8, 1.7] : [1, 1.35, 1]; put("unit", [x, ROOF + 0.25 + s[1] / 2, z], t, s, pick(UN, rnd(i, 51)), ""); put("unit", [x, ROOF + 0.13, z], t, [s[0] * 0.8, 0.26, s[2] * 0.8], 0xa9aaa6); put("unit", [x, ROOF + 0.28 + s[1], z], t, [s[0] * 0.72, 0.07, s[2] * 0.72], 0x33383a); };
  for (let i = 0; i < 22; i++) { const [x, z] = on(17 + Math.floor(i / 2) * 1.62 + (rnd(i, 52) - 0.5) * 0.5 + (i > 11 ? 2.4 : 0), (i % 2 ? 7.4 : 5.6) + (rnd(i, 53) - 0.5) * 0.9); cond(x, z, along, i); }
  for (const [s, d, i] of [[27.4, 8.6, 1], [38.6, 6.4, 2]]) { const [x, z] = on(s, d); cond(x, z, along + 1.57, i + 60, 1); }
  for (let i = 0; i < 10; i++) { const t = i >> 1; cond(9.6 + t * 1.45 + (i % 2) * 0.95, -2.2 + t * 1.5 - (i % 2) * 1.35, -0.8, i + 30); }
  cond(3.4, -6.2, -0.56, 70, 1);
  // The dark open screen along the courtyard's edge beside the apex
  { const w = W.courtNorth; for (let i = 0; i <= 6; i++) onto("frame", w, 1 + i * 1.4 - 0.05, 1.1 + i * 1.4 - 0.05, ROOF, 30.2, -0.8, -0.7); for (const y of [28.9, 29.5, 30.1]) onto("frame", w, 0.9, 9.6, y, y + 0.1, -0.72, -0.66); }
  for (let i = 0; i < 14; i++) { const [x, z] = on(4 + rnd(i, 71) * 40, 1.6 + rnd(i, 72) * 2.6); put("unit", [x, ROOF + 0.25, z], along, [0.35, 0.5, 0.35], 0xa5a7a5); }
  for (let i = 0; i < 4; i++) { const [x, z] = on(41.5 + i * 0.75, 3.4); put("unit", [x, ROOF + 0.2, z], along, [0.35, 0.4, 1.6], 0xb9bab6); }
  // The small roof deck at the east tip
  flat("paving", [H, TIP, K, J, I], LOW + 0.05);
  put("frame", [25.6, LOW + 1.35, 4.6], -0.83, [2.8, 2.6, 2.2]); put("slab", [30.2, LOW + 0.45, 9.2], -0.72, [2.4, 0.45, 0.8]); put("frame", [28.4, LOW + 0.4, 5.2], 0.3, [1.7, 0.7, 0.8]); put("slab", [31.6, LOW + 0.4, 7.4], 0.8, [0.8, 0.45, 0.8]);
  for (const [x, z] of [[32.2, 6.6], [31, 5.3], [29.8, 4], [28.5, 2.6]]) { put("frame", [x, LOW + 0.35, z], -0.83, [1.1, 0.6, 0.5]); shrubs.push([[x, LOW + 0.85, z], x, [0.42, 0.4, 0.42], 0x6f7f4e]); }

  // ---------- the courtyard deck ----------
  const S = wall(E, F);
  flat("paving", [E, F, BEND, APEX], DECK); face("base", S, 0, S.L, 0, DECK - 0.3); box("slab", S, 0, S.L, DECK - 0.3, DECK + 0.2, -0.3, 0.06, "dlr");
  face("rail", S, 0.1, S.L - 0.1, DECK + 0.2, DECK + 1.15, -0.12); onto("unit", S, 0.05, S.L - 0.05, DECK + 1.15, DECK + 1.21, -0.16, -0.08, 0x8d9396);
  const bed = (w, s0, s1, i0) => { box("frame", w, s0, s1, DECK, DECK + 0.5, 0.05, 1.15, "bdt"); const p = [[s0, 0.05], [s1, 0.05], [s1, 1.15], [s0, 1.15]].map(([s, d]) => { const q = w.at(s, 0, d); return [q[0], q[2]]; }); flat("mulch", p, DECK + 0.46); for (let s = s0 + 0.5, i = i0; s < s1 - 0.3; s += 0.95, i++) { const q = w.at(s, 0, 0.6); shrubs.push([[q[0], DECK + 0.72, q[2]], i, [0.42, 0.42 + 0.2 * rnd(i, 81), 0.42], pick([0x66784a, 0x7a8551, 0x8a7a55, 0x5a6d42], rnd(i, 82))]); } };
  bed(W.courtWest, 1.4, 11.5, 0); bed(W.courtWest, 13, 22, 20); bed(W.courtNorth, 1.6, 8.4, 40); bed(W.courtNorth, 9.6, 14.6, 60); bed(W.courtEast, 5.8, 13.6, 80);
  flat("lawn", [[5.6, 14.9], [17.2, 14.7], [11, 7.6]], DECK + 0.05);
  for (const [x, z, a, k] of [[-9.6, 12.4, 0.2, 0], [-6.4, 13.4, 0.9, 1], [-8.2, 8.6, 0.5, 0], [-4.4, 9.6, 0, 2], [-4.8, 5.2, 0.4, 0], [-1, 6.6, 0.3, 2], [-1.6, 2.4, 0.5, 1], [2.6, 4.6, 0.7, 0], [2, 9, 0.2, 1], [4.8, 7.2, 0.9, 0]]) {
    put("frame", [x, DECK + (k === 2 ? 0.45 : 0.38), z], a, k === 2 ? [2.2, 0.9, 0.9] : [0.9, 0.72, 0.9], 0xffffff);
    if (k < 2) for (const q of [0, 1.57, 3.14, 4.71]) put("slab", [x + Math.cos(a + q) * 1.05, DECK + 0.24, z - Math.sin(a + q) * 1.05], a, [0.55, 0.46, 0.55], k ? 0xb0a48f : 0x9ba0a0);
    if (k === 1) { put("frame", [x, DECK + 1.4, z], a, [0.07, 2.1, 0.07]); shrubs.push([[x, DECK + 2.5, z], a, [1.35, 0.24, 1.35], 0x4a5054]); }
  }

  // ---------- the ground floor (seen only from above, so kept simple) ----------
  const base = (w, m) => face(m, w, 0, w.L, 0, DECK);
  const shop = (w, s0, s1, bays) => { const step = (s1 - s0) / bays; for (let i = 0; i < bays; i++) { const a = s0 + i * step + 0.3, b = s0 + (i + 1) * step - 0.3; box("frame", w, a, b, 0.35, 4.3, 0, 0.04, "b"); const n = Math.max(2, Math.round((b - a) / 1.5)), q = (b - a) / n; for (let k = 0; k < n; k++) { pane(w, a + k * q + 0.06, a + (k + 1) * q - 0.06, 0.42, 3.15, 0.07, glass(w, a, 2, i + k, 40)); pane(w, a + k * q + 0.06, a + (k + 1) * q - 0.06, 3.25, 4.22, 0.07, glass(w, a, 4, i, 41)); } } };
  for (const n of ["westTip", "notch", "darkStrip", "return", "southWest", "southEast", "darkStair", "eastTip"]) base(W[n], n.startsWith("dark") ? "dark" : "base");
  base(W.tipNorth, "brick"); base(W.north, "brick"); base(W.ogden, "base");
  shop(W.ogden, 2, 45.6, 9); shop(W.westTip, 0.6, 6.8, 1);
  box("frame", W.ogden, 0.4, 46.6, 4.55, 4.75, 0, 0.25, "b");
  for (const s of [2, 5, 8]) if (s < W.tipNorth.L - 1) { box("frame", W.tipNorth, s - 0.7, s + 0.7, 1.7, 3.5, 0, 0.04, "b"); pane(W.tipNorth, s - 0.62, s + 0.62, 1.78, 3.42, 0.07, 0x59676d); }
  for (const s of [3, 6.4, 9.8, 13.2, 16.6]) { box("frame", W.north, s - 0.8, s + 0.8, 1.6, 3.5, 0, 0.04, "b"); pane(W.north, s - 0.72, s + 0.72, 1.68, 3.42, 0.07, 0x55636a); }
  // The low brick part round the curve, with its terrace
  flat("paving", [...PODIUM, L, M], DECK);
  for (let i = PODIUM.length - 1; i > 0; i--) {
    const w = wall(PODIUM[i], PODIUM[i - 1]); face("brick", w, 0, w.L, 0, DECK); box("brick", w, 0, w.L, DECK, DECK + 0.75, -0.25, 0, "dlrt"); box("slab", w, 0, w.L, DECK + 0.75, DECK + 0.87, -0.3, 0.05, "lr");
    for (let s = 1.5; s < w.L - 1; s += 2.6) { box("frame", w, s - 0.6, s + 0.6, 1.8, 3.3, 0, 0.04, "b"); pane(w, s - 0.52, s + 0.52, 1.88, 3.22, 0.07, glass(w, s, 2, i, 44)); }
  }
  // Erie: garage door, a lobby door and a canopy on the gray wall
  box("slab", S, 4.9, 9.5, 0, 3.9, 0, 0.05, "b"); for (let i = 0; i < 6; i++) box("base", S, 5.1, 9.3, 0.1 + i * 0.62, 0.62 + i * 0.62, 0, 0.09, "b"); onto("slab", S, 4.2, 10.2, 4.05, 4.25, 0.02, 1.7);
  shop(S, 12, 16, 1);

  // ---------- grounds ----------
  flat("walk", SITE, 0.02);
  for (const [a, b] of [[-19, -11.4], [-4.2, 5.6], [7.4, 18.2], [20, 30.2]]) { flat("mulch", [[a, 17.5], [b, 17.5], [b, 19.2], [a, 19.2]], 0.07); for (let x = a + 0.6, i = 0; x < b - 0.4; x += 1.1, i++) shrubs.push([[x, 0.35, 18.3 + (i % 2 ? 0.25 : -0.25)], x, [0.5, 0.42, 0.5], pick([0x5d7845, 0x6a7f4e, 0x7c7f52], rnd(i, 91))]); }
  flat("paving", [[-10.6, 17.1], [-5.6, 17.1], [-5.6, 19.75], [-10.6, 19.75]], 0.07);
  flat("mulch", [[31.4, 13], [35.2, 9.6], [36.9, 15.8], [36.2, 18.8], [32, 18.8]], 0.07); for (const [x, z] of [[33, 13.6], [34.8, 11.6], [35.4, 14.6], [33.4, 16.6], [35.2, 17.4]]) bush(x, z, 0.8, x, 1.3);
  [[2.8, 18.4], [14.2, 18.4], [22.4, 18.4], [-15.4, 18.4]].forEach(([x, z], i) => tree(x, z, 5.4, 1.15, i + 40, 3));
  finish();
  return root;
}
