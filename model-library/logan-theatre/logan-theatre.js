/*
 * The Logan Theatre block, 2636-2656 N Milwaukee Ave, Logan Square, Chicago (Walter W. Ahlschlager, 1915), as it stands
 * in 2023: a 61 m, three-storey brick and terra cotta front with shops, a theater lobby under a curved gable, the
 * rooftop LOGAN sign, and the separate auditorium behind. For Chicago Cityscape's Development Map.
 *
 * Where the numbers come from (details, sources and assumptions: logan-theatre.md):
 *   Measured: the outline (OpenStreetMap way 163892883, which includes the auditorium); roof heights 10.7 m and about 8 m
 *   (2022 Cook County LiDAR); every window, pilaster and doorway position along the front, and the sign's size and place,
 *   solved from four openly licensed photos at once (1.5 px average error), their heights scaled to the LiDAR roof.
 *   Assumed: rear walls, the low rear parts' exact heights, roof units, the sidewalk's 3.6 m width, tree sizes.
 *
 * Local frame while building: s along the front from its southeast corner toward the northwest, y up, o out toward the
 * street. It's baked into every geometry and instance, so nothing in the result is turned. y = 0 is the sidewalk.
 * Final: metres, x east, z south, from `origin` [lon, lat].
 * About 54,000 triangles and 32 materials (the check prints the exact counts). Needs a browser: textures are painted on canvases.
 *
 *   scene.add(buildLoganTheatre({ THREE, origin }));      // options: trees (true), sidewalk (true)
 */
export const LOGAN_THEATRE_CENTRE = [-87.708845, 41.929665];
export const LOGAN_THEATRE_BBOX = [-87.709240, 41.929355, -87.708420, 41.930000];   // west, south, east, north
export const LOGAN_THEATRE_REPLACES = ["way/163892883"];                            // block, lobby and auditorium are one way

const CORNER = [-87.7084733, 41.9296046];                       // the front's southeast corner
const U = [-0.765424, -0.643526], V = [0.643526, -0.765424];    // [x, z] of s (northwest along the front) and o (to the street)
const OUTLINE = [[-87.7090382, 41.9299585], [-87.7084733, 41.9296046], [-87.7085836, 41.9294891], [-87.7089146, 41.929694],
  [-87.7089368, 41.9296721], [-87.7086354, 41.929488], [-87.7086799, 41.9294485], [-87.708743, 41.9293912], [-87.7088221, 41.9293765],
  [-87.7089408, 41.9294499], [-87.7091253, 41.929562], [-87.7090474, 41.9296343], [-87.7091202, 41.9296759], [-87.709075, 41.9297127],
  [-87.7092072, 41.9297941]];
const local = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return ([lon, lat]) => [(lon - origin[0]) * KX, (origin[1] - lat) * 111070];
};
const ring = (pts) => { const r = pts.flat(); return [...r, r[0], r[1]]; };

// The buildings it replaces, as closed rings of local metres [x0, z0, x1, z1, ...]
export function loganTheatreBuildingFootprints(origin = LOGAN_THEATRE_CENTRE) {
  return [ring(OUTLINE.map(local(origin)))];
}
// All the ground it stands on: the building and the sidewalk to the curb
export function loganTheatreSite(origin = LOGAN_THEATRE_CENTRE) {
  const [x, z] = local(origin)(CORNER), P = (s, o) => [x + s * U[0] + o * V[0], z + s * U[1] + o * V[1]];
  return [...loganTheatreBuildingFootprints(origin), ring([P(0, 0), P(0, WALK), P(61.1, WALK), P(61.1, 0)])];
}

/* ---- the front's layout: s in metres, from the photos ---- */
const LEN = 61.1, WALK = 3.6, ROOF = 10.6, PAR = 11.0;
const C = 39.62, L0 = 35.87, L1 = 43.38, PW = 1.24;                       // the lobby: middle, ends, pilaster width
const SINGLES = [[1.13, 2.0], [2.47, 3.32], [16.13, 17.0], [17.47, 18.34], [19.2, 20.07], [20.51, 21.38], [33.85, 34.9], [44.2, 45.3], [58.0, 59.1]];
const TRIPLES = [[4.22, 6.85], [12.65, 15.28], [22.38, 24.95], [30.5, 33.0], [46.2, 48.7], [54.4, 56.95]];
const SMALL = [[7.71, 8.38], [11.09, 11.76], [25.8, 26.45], [28.5, 29.15], [49.6, 50.25], [52.85, 53.5]];
const PILASTERS = [9.73, 27.47, 51.6];                                    // middles of the herringbone strips
const FLOORS = [{ y0: 4.5, y1: 6.2, sy: 4.8 }, { y0: 7.42, y1: 9.15, sy: 7.85 }];
const SHOPS = [[0.55, 8.35], [11.1, 18.4], [19.05, 26.1], [28.85, 35.55], [43.75, 50.2], [53.0, 60.55]];
const SHOP_TOP = 3.95;

export function buildLoganTheatre({ THREE, origin = LOGAN_THEATRE_CENTRE, trees = true, sidewalk = true } = {}) {
  const root = new THREE.Group(); root.name = "logan-theatre";
  const [cx, cz] = local(origin)(CORNER);
  const BAKE = new THREE.Matrix4().set(U[0], 0, V[0], cx, 0, 1, 0, 0, U[1], 0, V[1], cz, 0, 0, 0, 1);
  let seed = 1915; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* ---- textures ---- */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const brickTex = (mortar, tones) => canvas(1024, 1020, (g, w, h) => {      // 20 bricks by 60 courses: 4.1 x 4.08 m
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 60; r++) for (let k = 0; k < 20; k++) {
      const x = k * 51.2 + (r % 2) * 25.6; g.fillStyle = pick(tones);
      g.fillRect(x + 1.5, r * 17 + 1.5, 48.2, 14); if (x + 51.2 > w) g.fillRect(x - w + 1.5, r * 17 + 1.5, 48.2, 14);
    }
  });
  const RED = ["#90594a", "#9a604c", "#7d4c42", "#a66d57", "#6c4742", "#8c5344", "#ad775f", "#7b544d"];
  const TAN = ["#ab9271", "#b59b78", "#a08664", "#bca585", "#97805f", "#ae8f6c"];
  const herringTex = canvas(384, 384, (g) => {                              // bricks three times as long as wide, a repeat of 6 x 6
    const q = 64; g.fillStyle = "#c2b29c"; g.fillRect(0, 0, 384, 384);
    for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) {
      const t = (((x - y) % 6) + 6) % 6; g.fillStyle = pick(RED);
      if (t === 0) for (const dx of [0, -384]) g.fillRect(x * q + dx + 5, y * q + 5, 3 * q - 10, q - 10);
      if (t === 5) for (const dy of [0, -384]) g.fillRect(x * q + 5, y * q + dy + 5, q - 10, 3 * q - 10);
    }
  });
  const roofTex = (base, blots, streaks) => canvas(512, 512, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let k = 0; k < 170; k++) {
      const x = rnd() * 512, y = rnd() * 512, r = 4 + rnd() * 30; g.globalAlpha = 0.10 + rnd() * 0.16; g.fillStyle = pick(blots);
      for (const dx of [0, -512, 512]) for (const dy of [0, -512, 512]) { g.beginPath(); g.ellipse(x + dx, y + dy, r, r * (0.3 + rnd() * 0.1), 0, 0, 7); g.fill(); }
    }
    g.globalAlpha = 0.35; g.fillStyle = streaks; for (let k = 0; k < 8; k++) g.fillRect(0, k * 64, 512, 2);
    g.globalAlpha = 1;
  });
  const walkTex = canvas(512, 512, (g) => {
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { g.fillStyle = pick(["#b9b4a9", "#b2ada2", "#beb9ae", "#aca79c"]); g.fillRect(a * 256, b * 256, 256, 256); }
    for (let k = 0; k < 900; k++) { g.globalAlpha = 0.10; g.fillStyle = pick(["#8d877b", "#d0cbc0"]); g.fillRect(rnd() * 512, rnd() * 512, 3 + rnd() * 5, 3); }
    g.globalAlpha = 1; g.fillStyle = "#8f897e"; for (const k of [0, 256]) { g.fillRect(k, 0, 5, 512); g.fillRect(0, k, 512, 5); }
  });
  const sootTex = canvas(32, 128, (g) => { const f = g.createLinearGradient(0, 0, 0, 128); f.addColorStop(0, "rgba(38,28,24,0.62)"); f.addColorStop(1, "rgba(38,28,24,0)"); g.fillStyle = f; g.fillRect(0, 0, 32, 128); });

  /* ---- materials: one per look; tile = metres per texture repeat ---- */
  const M = {}, tile = {};
  const mat = (name, color, o = {}, t = null) => { M[name] = new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0, ...o }); M[name].name = name; if (t) tile[name] = t; };
  mat("brick", 0xffffff, { map: brickTex("#c0b1a3", RED) }, 4.08);
  mat("tan", 0xffffff, { map: brickTex("#a3937c", TAN) }, 4.08);
  mat("herring", 0xffffff, { map: herringTex }, 0.62);
  mat("soldier", 0x80503f);                                                 // upright brick courses over the windows
  mat("cream", 0xeee6d4); mat("creamDeep", 0xcabfa8);                        // clean terra cotta, and its recessed or grimed parts
  mat("frame", 0x34373b, { roughness: 0.7 }); mat("glass", 0x5e6d77, { roughness: 0.55, metalness: 0.1 });
  mat("blind", 0xb4b6b0); mat("shop", 0x45474c, { roughness: 0.75 });
  mat("shopGlass", 0x65747d, { roughness: 0.55, metalness: 0.1 }); mat("warm", 0x9a7b52, { roughness: 0.7 });
  mat("granite", 0x3d3e42, { roughness: 0.6 }); mat("door", 0x453a35);
  mat("green", 0x8fb795); mat("maroon", 0x84505f); mat("panel", 0xe9e6d8); mat("rail", 0xb3b1a5);
  mat("steel", 0x4b4f55, { roughness: 0.75 }); mat("letter", 0xdfe2e4, { roughness: 0.6 }); mat("letterSide", 0x525c6b, { roughness: 0.7 });
  mat("bulb", 0x4d4a47);
  mat("roof", 0xffffff, { map: roofTex("#96968f", ["#6f6f6a", "#b9b9b2", "#7d7b74", "#5f5f5c"], "#74746e") }, 8);
  mat("roofPale", 0xffffff, { map: roofTex("#c3c4c0", ["#a4a49f", "#d8d8d4", "#93938e"], "#a5a5a0") }, 8);
  mat("metal", 0xa2a6a6, { roughness: 0.7 }); mat("skylight", 0x9fb0b4, { roughness: 0.6 });
  mat("walk", 0xffffff, { map: walkTex }, 3); mat("curb", 0xa39e93); mat("soil", 0x5f5143);
  mat("bark", 0x685a4c); mat("leaf", 0xa3ad74); 
  M.soot = new THREE.MeshStandardMaterial({ map: sootTex, transparent: true, depthWrite: false, roughness: 1 }); M.soot.name = "soot";

  /* ---- static parts, gathered per material; UVs are laid in metres from each face's direction ---- */
  const bag = {};
  const add = (m, geo) => {
    const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position.array, n = g.attributes.normal.array;
    const b = (bag[m] ||= { p: [], n: [], uv: [] }), t = 1 / (tile[m] || 1);
    for (let i = 0; i < p.length; i += 9) {
      // the triangle's own direction decides which way its texture lies
      const ax = p[i + 3] - p[i], ay = p[i + 4] - p[i + 1], az = p[i + 5] - p[i + 2], bx = p[i + 6] - p[i], by = p[i + 7] - p[i + 1], bz = p[i + 8] - p[i + 2];
      const fx = Math.abs(ay * bz - az * by), fy = Math.abs(az * bx - ax * bz), fz = Math.abs(ax * by - ay * bx);
      for (let k = i; k < i + 9; k += 3) {
        let q = fy >= fx && fy >= fz ? [p[k], p[k + 2]] : fx > fz ? [p[k + 2], p[k + 1]] : [p[k], p[k + 1]];
        if (m === "herring") q = [(q[0] + q[1]) * Math.SQRT1_2, (q[1] - q[0]) * Math.SQRT1_2];
        b.uv.push(q[0] * t, q[1] * t);
        for (let j = 0; j < 3; j++) { b.p.push(p[k + j]); b.n.push(n[k + j]); }
      }
    }
  };
  const box = (m, s0, s1, y0, y1, o0, o1) => add(m, new THREE.BoxGeometry(s1 - s0, y1 - y0, o1 - o0).translate((s0 + s1) / 2, (y0 + y1) / 2, (o0 + o1) / 2));
  const shapeOf = (pts, holes = []) => { const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))); for (const h of holes) s.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(...p)))); return s; };
  // an elevation drawn in (s, y), o0 to o1 thick
  const slab = (m, pts, o0, o1, holes) => add(m, new THREE.ExtrudeGeometry(shapeOf(pts, holes), { depth: o1 - o0, bevelEnabled: false }).translate(0, 0, o0));
  // a plan drawn in (s, o), y0 to y1 tall
  const plan = (m, pts, y0, y1, holes) => add(m, new THREE.ExtrudeGeometry(shapeOf(pts.map(([s, o]) => [s, -o]), holes?.map((h) => h.map(([s, o]) => [s, -o]))), { depth: y1 - y0, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y0, 0));
  const rect = (s0, s1, y0, y1) => [[s0, y0], [s1, y0], [s1, y1], [s0, y1]];
  // y along a shallow arch over the lobby: `y` at the ends (w from the middle), `rise` more in the middle
  const arc = (s0, s1, y, rise, n = 14) => { const c = (s0 + s1) / 2, w = (s1 - s0) / 2, r = []; for (let k = 0; k <= n; k++) { const t = -1 + 2 * k / n; r.push([c + w * t, y + rise * (1 - t * t)]); } return r; };
  const archBand = (m, s0, s1, y, rise, thick, o0, o1) => { const a = arc(s0, s1, y, rise); slab(m, [...a, ...a.map(([s, v]) => [s, v + thick]).reverse()], o0, o1); };

  /* ---- instanced parts ---- */
  const inst = {};
  const put = (kind, m, matrix) => (inst[`${kind}|${m}`] ||= []).push(matrix);
  const T = (s, y, o, a = 1, b = 1, c = 1) => new THREE.Matrix4().compose(new THREE.Vector3(s, y, o), new THREE.Quaternion(), new THREE.Vector3(a, b, c));
  const bar = (m, s0, s1, y0, y1, o0, o1) => put("box", m, T((s0 + s1) / 2, (y0 + y1) / 2, (o0 + o1) / 2, s1 - s0, y1 - y0, o1 - o0));
  const strut = (m, a, b, w) => {                                            // a square steel member from a to b
    const p = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(p), l = d.length();
    put("box", m, new THREE.Matrix4().compose(p.addScaledVector(d, 0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.divideScalar(l)), new THREE.Vector3(w, l, w)));
  };
  const soot = (s0, s1, y1, h, o) => put("plane", "soot", T((s0 + s1) / 2, y1 - h / 2, o, s1 - s0, h, 1));

  /* ---- windows: a sash is five bars over calm glass, some with a pale blind behind the top ---- */
  const sash = (s0, s1, y0, y1, o = 0) => {
    bar("glass", s0, s1, y0, y1, o - 0.24, o - 0.2);
    if (rnd() < 0.55) bar("blind", s0 + 0.04, s1 - 0.04, y0 + (y1 - y0) * (0.5 + rnd() * 0.25), y1 - 0.03, o - 0.19, o - 0.17);
    for (const x of [s0, s1 - 0.075]) bar("frame", x, x + 0.075, y0, y1, o - 0.16, o - 0.06);
    for (const [y, t, k] of [[y0, 0.08, 0], [y1 - 0.08, 0.08, 0], [(y0 + y1) / 2 - 0.03, 0.06, 0.02]]) bar("frame", s0 + 0.075, s1 - 0.075, y, y + t, o - 0.16, o - 0.08 + k);
  };
  const holesA = [], holesB = [];                                            // openings southeast and northwest of the lobby
  const hole = (s0, s1, y0, y1) => (s0 < L0 ? holesA : holesB).push(rect(s0, s1, y0, y1));
  FLOORS.forEach((f, n) => {
    const each = (list, y0, parts) => list.forEach(([s0, s1]) => {
      hole(s0, s1, y0, f.y1);
      const w = s1 - s0; parts.forEach(([a, b]) => sash(s0 + a * w, s0 + b * w, y0, f.y1));
      box("soldier", s0 - 0.08, s1 + 0.08, f.y1 + 0.02, f.y1 + 0.24, -0.05, 0.03);
      if (n || y0 !== f.y0) { box("cream", s0 - 0.09, s1 + 0.09, y0 - 0.12, y0 - 0.01, -0.12, 0.09); soot(s0 - 0.05, s1 + 0.05, y0 - 0.125, 0.5, 0.025); }
    });
    each(SINGLES, f.y0, [[0, 1]]); each(TRIPLES, f.y0, [[0, 0.26], [0.26, 0.74], [0.74, 1]]); each(SMALL, f.sy, [[0, 1]]);
  });

  /* ---- shopfronts: charcoal frames, a deep fascia, large glass, a door in each ---- */
  SHOPS.forEach(([s0, s1], k) => {
    hole(s0, s1, 0.02, SHOP_TOP);
    const w = s1 - s0, n = Math.round(w / 1.45), dk = 1 + Math.floor(n / 2) - (k % 2);
    box("shop", s0, s1, 3.02, SHOP_TOP, -0.3, -0.05); box("frame", s0, s1, 2.94, 3.02, -0.3, 0.0);
    box("shopGlass", s0, s1, 0.02, 2.94, -0.33, -0.26);
    for (let i = 0; i <= n; i++) { const x = s0 + 0.05 + (w - 0.1) * i / n; bar("shop", x - 0.05, x + 0.05, 0.02, 2.94, -0.26, -0.08); }
    for (let i = 0; i < n; i++) {
      const a = s0 + 0.1 + (w - 0.1) * i / n, b = s0 + (w - 0.1) * (i + 1) / n;
      if (i === dk) { bar("door", a, b, 0.02, 0.3, -0.25, -0.14); bar("shop", a, b, 2.2, 2.3, -0.25, -0.12); bar("door", a, a + 0.12, 0.3, 2.2, -0.25, -0.14); bar("door", b - 0.12, b, 0.3, 2.2, -0.25, -0.14); bar("metal", b - 0.2, b - 0.17, 0.95, 1.25, -0.25, -0.1); }
      else { bar("shop", a, b, 0.02, 0.5, -0.25, -0.1); bar("shop", a, b, 2.42, 2.48, -0.25, -0.14); if (rnd() < 0.5) bar("warm", a + 0.05, b - 0.05, 0.52, 0.72, -0.255, -0.235); }
    }
  });
  for (const p of PILASTERS) hole(p - 0.52, p + 0.52, 0.02, 2.95);           // the three small doorways to the upstairs

  /* ---- the brick front, with its openings cut through ---- */
  const top = (s0, s1) => {                                                  // the parapet line, with a stepped, rounded rise over each pilaster
    const r = [];
    for (const p of PILASTERS) if (p > s0 && p < s1) {
      r.push([p - 1.35, PAR], [p - 1.35, PAR + 0.16], [p - 0.95, PAR + 0.16]);
      for (let k = 0; k <= 8; k++) { const t = -1 + k / 4; r.push([p + 0.8 * t, PAR + 0.3 + 0.16 * (1 - t * t)]); }
      r.push([p + 0.95, PAR + 0.16], [p + 1.35, PAR + 0.16], [p + 1.35, PAR]);
    }
    return [[s0, PAR], ...r, [s1, PAR]];
  };
  for (const [s0, s1, holes] of [[0, L0, holesA], [L1, LEN, holesB]]) {
    const t = top(s0, s1);
    slab("brick", [[s0, 0], [s1, 0], ...[...t].reverse()], -0.35, 0, holes);
    slab("cream", [...t.map(([s, y]) => [s, y + 0.004]), ...t.map(([s, y]) => [s, y + 0.13]).reverse()], -0.42, 0.08);   // the coping
    soot(s0 + 0.05, s1 - 0.05, PAR - 0.02, 0.55, 0.022);
    // the string course over the third floor
    box("cream", s0, s1, 9.72, 9.88, -0.05, 0.07); box("creamDeep", s0, s1, 9.66, 9.72, -0.05, 0.035); soot(s0, s1, 9.655, 0.3, 0.022);
    // the studded belt that is also the second floor's sill
    box("cream", s0, s1, 4.16, 4.4, -0.1, 0.12); box("cream", s0, s1, 4.4, 4.49, -0.1, 0.18); box("creamDeep", s0, s1, 4.08, 4.16, -0.1, 0.06);
    for (let s = s0 + 0.35; s < s1 - 0.1; s += 0.74) put("ball", "bulb", T(s, 4.28, 0.13, 0.055, 0.055, 0.055));
    // little cream blocks set in the brick, at the ends of the bays
  }
  for (const [s, y] of [[15.75, 10.45], [21.85, 10.45], [33.4, 10.45], [45.9, 10.45], [57.5, 10.45], [3.8, 10.45]]) box("cream", s - 0.17, s + 0.17, y - 0.13, y + 0.13, -0.05, 0.035);

  /* ---- the three herringbone pilasters, each over a stone doorway ---- */
  for (const p of PILASTERS) {
    box("herring", p - 0.42, p + 0.42, 4.95, 9.0, -0.05, 0.05);
    for (const d of [-1, 1]) {
      box("cream", p + d * 0.5 - 0.1, p + d * 0.5 + 0.1, 4.95, 9.0, -0.05, 0.13);
      box("cream", p + d * 0.42 - 0.13, p + d * 0.42 + 0.13, 4.2, 4.5, 0.1, 0.3);              // brackets under the base
      box("creamDeep", p + d * 0.42 - 0.09, p + d * 0.42 + 0.09, 3.98, 4.2, 0.08, 0.22);
      for (const y of [4.75, 9.53]) box("cream", p + d * 1.0 - 0.12, p + d * 1.0 + 0.12, y - 0.09, y + 0.09, -0.05, 0.035);
    }
    box("cream", p - 0.72, p + 0.72, 4.5, 4.68, 0, 0.36); box("cream", p - 0.64, p + 0.64, 4.68, 4.95, 0, 0.24);
    // the capital: a bowl of leaves under a round-cornered shelf
    box("cream", p - 0.62, p + 0.62, 9.0, 9.14, 0, 0.2);
    add("cream", new THREE.CylinderGeometry(0.62, 0.36, 0.42, 12, 1, false, -Math.PI / 2, Math.PI).scale(1.05, 1, 0.75).translate(p, 9.35, 0.04));
    for (let k = -3; k <= 3; k++) put("ball", "creamDeep", T(p + 0.55 * Math.sin(k * 0.45), 9.36, 0.06 + 0.4 * Math.cos(k * 0.45), 0.07, 0.17, 0.07));
    add("cream", new THREE.CylinderGeometry(0.76, 0.7, 0.13, 16, 1, false, -Math.PI / 2, Math.PI).scale(1.05, 1, 0.75).translate(p, 9.63, 0.04));
    // the cross in the parapet
    slab("cream", [[-1, -3], [1, -3], [1, -1], [3, -1], [3, 1], [1, 1], [1, 3], [-1, 3], [-1, 1], [-3, 1], [-3, -1], [-1, -1]].map(([a, b]) => [p + a * 0.12, 10.5 + b * 0.12]), -0.05, 0.045);
    // the doorway: stone jambs, a round tympanum with a shell, a small cornice, a dark paneled door
    for (const d of [-1, 1]) { box("cream", p + d * 0.71 - 0.21, p + d * 0.71 + 0.21, 0.02, 2.98, -0.1, 0.16); box("creamDeep", p + d * 0.71 - 0.24, p + d * 0.71 + 0.24, 0.02, 0.4, -0.1, 0.2); box("cream", p + d * 0.71 - 0.23, p + d * 0.71 + 0.23, 2.72, 2.98, -0.1, 0.23); }
    const a = []; for (let k = 0; k <= 12; k++) a.push([p + 0.6 * Math.cos(k * Math.PI / 12), 2.98 + 0.5 * Math.sin(k * Math.PI / 12)]);
    slab("cream", [[p - 0.9, 2.98], [p - 0.6, 2.98], ...[...a].reverse().slice(1), [p + 0.9, 2.98], [p + 0.9, 3.72], [p - 0.9, 3.72]], 0.0, 0.16);
    slab("creamDeep", [...a], 0.0, 0.06);
    for (let k = 1; k < 8; k++) { const q = k * Math.PI / 8; add("cream", new THREE.BoxGeometry(0.4, 0.04, 0.04).translate(0.26, 0, 0).rotateZ(q).scale(1, 0.85, 1).translate(p, 3.0, 0.08)); }
    box("cream", p - 1.02, p + 1.02, 3.72, 3.86, -0.05, 0.3); box("cream", p - 0.95, p + 0.95, 3.66, 3.72, -0.05, 0.22);
    box("cream", p - 0.13, p + 0.13, 3.4, 3.7, 0.1, 0.25);
    box("door", p - 0.52, p + 0.52, 0.02, 2.95, -0.33, -0.24); box("shopGlass", p - 0.3, p + 0.3, 1.0, 2.0, -0.24, -0.2);
    box("frame", p - 0.52, p + 0.52, 2.2, 2.3, -0.24, -0.17); box("shopGlass", p - 0.44, p + 0.44, 2.36, 2.86, -0.24, -0.2);
  }

  /* ---- the lobby bay ---- */
  const W0 = L0 + PW, W1 = L1 - PW, F = 0.04;                                // between the pilasters; its wall stands 4 cm proud
  const A0 = 38.02, A1 = 41.22;                                              // the windows
  const gable = arc(W0, W1, 12.2, 0.55);
  const archWin = [[A0, 7.85], [A1, 7.85], ...arc(A0, A1, 8.55, 0.5).reverse()];
  slab("brick", [[W0, 4.0], [W1, 4.0], ...[...gable].reverse()], -0.35, F, [rect(A0, A1, 4.7, 6.2), archWin]);
  archBand("cream", W0 - 0.03, W1 + 0.03, 12.204, 0.55, 0.17, -0.45, 0.16);                // the coping of the curved gable
  archBand("creamDeep", W0 - 0.03, W1 + 0.03, 12.08, 0.55, 0.12, 0.0, 0.09);
  // windows: three sashes a floor, the upper ones under the arch
  const w3 = [[A0, A0 + 0.83], [A0 + 0.83, A1 - 0.83], [A1 - 0.83, A1]];
  w3.forEach(([a, b]) => sash(a, b, 4.7, 6.2, F));
  slab("glass", archWin, -0.2, -0.16);
  archBand("frame", A0, A1, 8.47, 0.5, 0.078, -0.12, -0.02); box("frame", A0, A1, 7.85, 7.93, -0.12, -0.02); box("frame", A0 + 0.08, A1 - 0.08, 8.33, 8.39, -0.12, -0.04);
  for (const x of [A0 + 0.04, A0 + 0.83, A1 - 0.83, A1 - 0.04]) box("frame", x - 0.04, x + 0.04, 7.93, 8.5 + (Math.abs(x - C) < 1 ? 0.33 : 0), -0.12, -0.03);
  // the cream surround: jambs with a rope of small blocks, then the arch over them
  for (const d of [-1, 1]) {
    const x = C + d * 1.79; box("cream", x - 0.18, x + 0.18, 4.4, 8.62, F - 0.05, 0.16); box("creamDeep", x - d * 0.2 - 0.03, x - d * 0.2 + 0.03, 4.4, 8.6, F - 0.05, 0.1);
    for (let y = 4.73; y < 8.5; y += 0.3) box("cream", x - 0.08, x + 0.08, y, y + 0.2, 0.15, 0.2);
    box("herring", C + d * 2.22 - 0.27, C + d * 2.22 + 0.27, 4.4, 8.75, F, 0.075);
    // the scrolled bracket beside the arch
    const b = C + d * 2.2; box("cream", b - 0.2, b + 0.2, 9.0, 9.14, F, 0.42); box("cream", b - 0.15, b + 0.15, 8.62, 9.0, F, 0.3);
    for (const [y, r, o] of [[8.86, 0.13, 0.28], [8.5, 0.09, 0.18]]) add("cream", new THREE.CylinderGeometry(r, r, 0.32, 12).rotateZ(Math.PI / 2).translate(b, y, o));
    box("cream", b - 0.13, b + 0.13, 8.42, 8.62, F, 0.2);
  }
  archBand("cream", C - 1.96, C + 1.96, 8.62, 0.52, 0.36, 0.0, 0.17); archBand("cream", C - 2.05, C + 2.05, 8.98, 0.52, 0.09, 0.0, 0.25);
  archBand("creamDeep", A0 - 0.02, A1 + 0.02, 8.55, 0.5, 0.07, 0.0, 0.1);
  box("cream", A0 - 0.02, A1 + 0.02, 7.68, 7.84, -0.1, 0.17); box("creamDeep", A0, A1, 7.6, 7.68, 0, 0.1);
  box("cream", A0, A1, 6.21, 6.3, 0, 0.1); box("soldier", A0, A1, 6.32, 6.54, 0, 0.065); box("soldier", A0, A1, 7.36, 7.58, 0, 0.065);
  for (const d of [-1, 1]) for (const y of [6.72, 7.2]) box("cream", C + d * 1.3 - 0.13, C + d * 1.3 + 0.13, y - 0.12, y + 0.12, 0, 0.075);
  // the studded band, the brick bands and the arched cornice with its crest of leaves
  archBand("cream", W0 - 0.03, W1 + 0.03, 9.2, 0.55, 0.2, 0.0, 0.22);
  for (let k = 0; k < 10; k++) { const t = -0.9 + 0.2 * k; if (Math.abs(t) > 0.25) put("ball", "bulb", T(C + 2.5 * t, 9.3 + 0.55 * (1 - t * t), 0.23, 0.055, 0.055, 0.055)); }
  archBand("cream", W0 - 0.03, W1 + 0.03, 9.72, 0.42, 0.24, 0.0, 0.14); archBand("creamDeep", W0 - 0.03, W1 + 0.03, 10.32, 0.35, 0.14, 0.0, 0.2);
  archBand("cream", W0 - 0.03, W1 + 0.03, 10.46, 0.35, 0.16, 0.0, 0.4); archBand("cream", W0 - 0.03, W1 + 0.03, 10.62, 0.35, 0.12, 0.0, 0.56);
  archBand("soldier", W0 - 0.03, W1 + 0.03, 11.2, 0.45, 0.2, 0.0, 0.065);
  const crest = (s, y, o, k = 1) => { put("ball", "cream", T(s, y + 0.13 * k, o, 0.085 * k, 0.19 * k, 0.07)); for (const d of [-1, 1]) put("ball", "creamDeep", T(s + d * 0.1 * k, y + 0.07 * k, o - 0.02, 0.055 * k, 0.11 * k, 0.06)); };
  for (let k = 0; k < 17; k++) { const t = -0.95 + 1.9 * k / 16; crest(C + 2.52 * t, 10.74 + 0.35 * (1 - t * t), 0.44); }
  for (const d of [-1, 1]) box("cream", C + d * 1.75 - 0.14, C + d * 1.75 + 0.14, 11.68, 11.95, 0, 0.075);
  // the cartouche over the arch: a shield between two scrolls (partly behind the sign)
  put("ball", "cream", T(C, 9.62, 0.24, 0.24, 0.32, 0.14)); put("ball", "creamDeep", T(C, 9.62, 0.32, 0.14, 0.2, 0.09));
  for (const d of [-1, 1]) {
    add("cream", new THREE.TorusGeometry(0.15, 0.055, 6, 14).translate(C + d * 0.42, 9.58, 0.24)); put("ball", "cream", T(C + d * 0.42, 9.58, 0.24, 0.06, 0.06, 0.07));
    add("cream", new THREE.TorusGeometry(0.09, 0.045, 6, 12).translate(C + d * 0.7, 9.46, 0.24)); put("ball", "cream", T(C + d * 0.3, 9.86, 0.23, 0.17, 0.07, 0.07));
  }

  // the two great pilasters: terra cotta blocks round a strip of herringbone with diamonds, a cartouche, an entablature
  for (const p of [L0 + PW / 2, L1 - PW / 2]) {
    const a = p - PW / 2, b = p + PW / 2;
    box("brick", a, b, 4.0, 12.45, -0.37, 0.02);
    for (const d of [-1, 1]) { box("cream", p + d * 0.42 - 0.2, p + d * 0.42 + 0.2, 4.0, 10.0, 0, 0.32); for (let y = 4.9; y < 9.9; y += 0.62) box("creamDeep", p + d * 0.42 - 0.2, p + d * 0.42 + 0.2, y, y + 0.02, 0.3, 0.324); }
    box("herring", p - 0.22, p + 0.22, 4.0, 8.75, 0, 0.2); box("cream", p - 0.22, p + 0.22, 8.75, 10.0, 0, 0.26);
    for (let y = 5.3; y < 8.5; y += 0.52) { put("diamond", "cream", T(p, y, 0.21, 0.15, 0.2, 0.05)); put("ball", "bulb", T(p, y, 0.27, 0.05, 0.05, 0.04)); }
    put("ball", "cream", T(p, 9.42, 0.3, 0.2, 0.3, 0.12)); put("ball", "creamDeep", T(p, 9.44, 0.37, 0.11, 0.18, 0.08));      // the cartouche
    add("cream", new THREE.TorusGeometry(0.24, 0.05, 6, 18).scale(1, 1.35, 1).translate(p, 9.42, 0.3));
    for (const d of [-1, 1]) add("cream", new THREE.TorusGeometry(0.09, 0.04, 6, 12).translate(p + d * 0.17, 9.8, 0.34));
    for (const [y, w] of [[9.0, 0.09], [8.86, 0.07]]) put("ball", "cream", T(p, y, 0.3, w, 0.12, 0.08));
    box("cream", a - 0.08, b + 0.08, 10.0, 10.14, -0.05, 0.44); box("cream", a, b, 10.14, 10.52, -0.05, 0.36);
    for (let k = -2; k <= 2; k++) if (k) box("creamDeep", p + k * 0.23 - 0.05, p + k * 0.23 + 0.05, 10.18, 10.48, 0.34, 0.39);
    box("creamDeep", a - 0.06, b + 0.06, 10.52, 10.62, -0.05, 0.48); box("cream", a - 0.16, b + 0.16, 10.62, 10.78, -0.05, 0.62);
    for (let k = 0; k < 6; k++) crest(a - 0.02 + (PW + 0.04) * k / 5, 10.78, 0.48);
    // the brick pier over it, with a shield, a stepped cap and an urn
    for (const d of [-1, 1]) box("brick", p + d * 0.38 - 0.16, p + d * 0.38 + 0.16, 10.78, 12.45, 0, 0.14);
    box("cream", p - 0.17, p + 0.17, 11.75, 12.2, 0, 0.11); put("ball", "creamDeep", T(p, 11.98, 0.11, 0.1, 0.16, 0.05));
    box("cream", a - 0.07, b + 0.07, 12.45, 12.6, -0.45, 0.26); box("cream", a + 0.08, b - 0.08, 12.6, 12.76, -0.38, 0.17); box("creamDeep", a + 0.22, b - 0.22, 12.76, 12.9, -0.3, 0.09);
    add("cream", new THREE.LatheGeometry([[0, 0], [0.2, 0], [0.2, 0.06], [0.09, 0.12], [0.08, 0.2], [0.21, 0.34], [0.24, 0.46], [0.18, 0.56], [0.1, 0.6], [0.12, 0.66], [0.06, 0.78], [0, 0.88]].map((q) => new THREE.Vector2(...q)), 12).translate(p, 12.9, -0.1));
    for (const d of [-1, 1]) { add("cream", new THREE.TorusGeometry(0.1, 0.035, 5, 10).translate(p + d * 0.27, 13.3, -0.1)); put("ball", "cream", T(p + d * 0.42, 12.82, -0.1, 0.1, 0.15, 0.1)); }
    // black granite round the entrance, with a bronze frame that would hold a poster, left blank
    box("granite", a, b, 0.0, 4.0, -0.35, 0.1); box("warm", p - 0.38, p + 0.38, 0.95, 2.35, 0.08, 0.14); box("rail", p - 0.31, p + 0.31, 1.02, 2.28, 0.12, 0.162);
  }
  // the recessed entrance: doors of glass in brass frames, a transom, a small ticket booth
  box("granite", W0, W0 + 0.12, 0, 3.6, -2.4, -0.35); box("granite", W1 - 0.12, W1, 0, 3.6, -2.4, -0.35);
  box("shop", W0 + 0.02, W1 - 0.02, 3.3, 3.6, -2.38, -0.36); box("walk", W0 + 0.02, W1 - 0.02, -0.2, 0.0, -2.4, 0.03); box("shop", W0 + 0.02, W1 - 0.02, 3.32, 4.0, -0.37, -0.02);
  box("shopGlass", W0 + 0.12, W1 - 0.12, 0, 3.3, -2.5, -2.38);
  for (let k = 0; k <= 6; k++) { const x = W0 + 0.17 + (W1 - W0 - 0.34) * k / 6; bar("warm", x - 0.05, x + 0.05, 0, 2.3, -2.38, -2.28); }
  box("warm", W0 + 0.12, W1 - 0.12, 2.3, 2.45, -2.38, -2.26); box("warm", W0 + 0.12, W1 - 0.12, 0.0, 0.22, -2.38, -2.3);
  box("granite", C - 0.55, C + 0.55, 0, 1.05, -2.2, -1.35); box("warm", C - 0.6, C + 0.6, 1.05, 1.13, -2.22, -1.3); box("warm", C - 0.55, C + 0.55, 2.0, 2.24, -2.2, -1.35);
  for (const d of [-1, 1]) for (const o of [-2.16, -1.39]) bar("warm", C + d * 0.51 - 0.04, C + d * 0.51 + 0.04, 1.13, 2.0, o - 0.04, o + 0.04);

  /* ---- the marquee: a wedge with a blunt nose, pale panels on both long faces ---- */
  const MQ = [[L0 + 0.12, 0.35], [38.75, 2.55], [40.49, 2.55], [L1 - 0.12, 0.35]], grow = (k) => MQ.map(([s, o], i) => [s + (i < 2 ? -k : k) * 0.7, i === 1 || i === 2 ? o + k : o]);
  const wedge = (m, k, y0, y1) => plan(m, [[MQ[0][0], 0.02], ...grow(k), [MQ[3][0], 0.02]], y0, y1);
  wedge("maroon", 0, 3.45, 5.0); wedge("green", 0.08, 3.2, 3.45); wedge("green", 0.08, 5.0, 5.22); wedge("creamDeep", 0.03, 5.22, 5.25); wedge("creamDeep", -0.1, 3.16, 3.2);
  const face = (a, b, f0, f1, m, y0, y1, out) => {                            // a thin panel on the marquee's face from a to b
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), q = -Math.atan2(d[1], d[0]), mid = (f0 + f1) / 2;
    add(m, new THREE.BoxGeometry(l * (f1 - f0), y1 - y0, out).rotateY(q).translate(a[0] + d[0] * mid, (y0 + y1) / 2, a[1] + d[1] * mid));
  };
  for (const [a, b, f0, f1] of [[MQ[0], MQ[1], 0.07, 0.95], [MQ[2], MQ[3], 0.05, 0.93]]) {
    face(a, b, f0 - 0.012, f1 + 0.012, "rail", 3.62, 4.84, 0.05); face(a, b, f0, f1, "panel", 3.67, 4.79, 0.1);
    for (const y of [3.95, 4.23, 4.51]) face(a, b, f0, f1, "rail", y, y + 0.018, 0.15);        // the letter rails
  }
  /*
   * What's playing, one film a side (the user's choice): black letters standing on the rails, painted
   * on a sheet just in front of them. The four rows match the rails' spacing, 0.28 m.
   */
  const FILMS = [["JURASSIC", "PARK"], ["HITCHHIKER'S", "GUIDE TO THE", "GALAXY"]];
  [[MQ[0], MQ[1], 0.07, 0.95], [MQ[2], MQ[3], 0.05, 0.93]].forEach(([a, b, f0, f1], side) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), q = -Math.atan2(d[1], d[0]), mid = (f0 + f1) / 2, W = l * (f1 - f0), px = 360;
    const sheet = canvas(Math.round(W * px), Math.round(1.12 * px), (g, w, h) => {
      g.fillStyle = "#e9e6d8"; g.fillRect(0, 0, w, h); g.textAlign = "center"; g.textBaseline = "alphabetic";
      const big = FILMS[side].length === 2, row = big ? 0.5 * h : h / 3;
      g.font = `900 ${Math.round(row * (big ? 0.92 : 1.06))}px "Helvetica Neue Condensed Black", "Arial Narrow", "Helvetica Neue", Arial, sans-serif`;
      FILMS[side].forEach((line, i) => { const y = row * (i + 1) - row * 0.13; g.fillStyle = "#b9b6a9"; g.fillRect(0, y + 2, w, 5); g.fillStyle = "#1f1d1c"; g.fillText(line, w / 2, y, w * 0.94); });
    });
    M[`film${side}`] = new THREE.MeshStandardMaterial({ map: sheet, roughness: 0.8, emissive: 0xffffff, emissiveMap: sheet, emissiveIntensity: 0.22 }); M[`film${side}`].name = `film${side}`;
    const nx = -d[1] / l, nz = d[0] / l, g = new THREE.PlaneGeometry(W, 1.12).rotateY(q).translate(a[0] + d[0] * mid + nx * 0.1, 4.23, a[1] + d[1] * mid + nz * 0.1).applyMatrix4(BAKE);
    const mesh = new THREE.Mesh(g, M[`film${side}`]); mesh.name = `film${side}`; root.add(mesh);
  });
  // rows of bulbs along the green edges
  for (const [a, b] of [[0, 1], [1, 2], [2, 3]]) { const p = grow(0.08), l = Math.hypot(p[b][0] - p[a][0], p[b][1] - p[a][1]), n = Math.round(l / 0.24); for (let k = 0; k < n; k++) for (const y of [3.325, 5.11]) { const t = (k + 0.5) / n; put("stud", "cream", T(p[a][0] + (p[b][0] - p[a][0]) * t, y, p[a][1] + (p[b][1] - p[a][1]) * t, 0.035, 0.035, 0.035)); } }
  // the rods that hold it to the wall
  for (const s of [38.4, 40.84]) strut("steel", [s, 5.2, 2.0], [s < C ? 37.45 : 41.8, 7.3, 0.03], 0.05);

  /* ---- the sign: LOGAN stacked on both sides of a steel lattice that stands out over the marquee ---- */
  const LW = 1.5, LH = 1.7, PITCH = 2.45, S0 = C - 0.42, S1 = C + 0.42, O0 = 0.76, O1 = 2.2, Y0 = 8.35, YT = 20.05, LD = 0.28;
  const st = 0.38;                                                            // the letters' stroke; drawn in x 0..LW, y 0..LH
  const oval = (rx, ry, from, to, n) => { const r = []; for (let k = 0; k <= n; k++) { const q = from + (to - from) * k / n; r.push([LW / 2 + rx * Math.cos(q), LH / 2 + ry * Math.sin(q)]); } return r; };
  const LETTERS = {
    L: [[[0, 0], [LW * 0.92, 0], [LW * 0.92, st], [st, st], [st, LH], [0, LH]]],
    O: [oval(LW / 2 + 0.03, LH / 2, 0, Math.PI * 2, 28).slice(0, -1), oval(LW / 2 - st + 0.03, LH / 2 - st, 0, Math.PI * 2, 28).slice(0, -1)],
    G: [[...oval(LW / 2 + 0.03, LH / 2, 0.75, Math.PI * 2 - 0.62, 26), [LW, LH * 0.56], [LW * 0.52, LH * 0.56], [LW * 0.52, LH * 0.56 - 0.32], [LW - st, LH * 0.56 - 0.32], ...oval(LW / 2 - st + 0.03, LH / 2 - st, 0.75, Math.PI * 2 - 0.75, 22).reverse()]],
    A: [[[0, 0], [st, 0], [st + 0.13, 0.36], [LW - st - 0.13, 0.36], [LW - st, 0], [LW, 0], [LW / 2 + 0.24, LH], [LW / 2 - 0.24, LH]], [[st + 0.24, 0.66], [LW - st - 0.24, 0.66], [LW / 2, LH - 0.36]]],
    N: [[[0, 0], [st, 0], [st, LH - 0.72], [LW - st, 0], [LW, 0], [LW, LH], [LW - st, LH], [LW - st, 0.72], [st, LH], [0, LH]]],
  };
  [..."LOGAN"].forEach((ch, k) => {
    const [outer, inner] = LETTERS[ch], y = YT - 0.02 - LH - k * PITCH;
    for (const d of [-1, 1]) {                                                // -1: read from the southeast; 1: from the northwest
      const g = new THREE.ExtrudeGeometry(shapeOf(outer, inner ? [inner] : []), { depth: LD, bevelEnabled: false }).translate(-LW / 2, y, 0.05);
      g.rotateY(d * Math.PI / 2).translate(d < 0 ? S0 : S1, 0, (O0 + O1) / 2);
      const flat = g.index ? g.toNonIndexed() : g, P = flat.attributes.position.array, Nn = flat.attributes.normal.array, part = { letter: [[], []], letterSide: [[], []] };
      for (let i = 0; i < P.length; i += 9) { const t = part[Nn[i] * d > 0.9 ? "letter" : "letterSide"]; for (let j = i; j < i + 9; j++) { t[0].push(P[j]); t[1].push(Nn[j]); } }
      for (const m in part) { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(part[m][0], 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(part[m][1], 3)); add(m, q); }
      // each letter is bolted to the lattice by four short lugs
      for (const yy of [y + 0.2, y + LH - 0.2]) strut("steel", [d < 0 ? S0 - 0.1 : S1 + 0.1, yy, O0 + 0.02], [d < 0 ? S0 - 0.03 : S1 + 0.03, yy, O1 - 0.02], 0.06);
    }
  });
  const posts = [[S0, O0], [S1, O0], [S1, O1], [S0, O1]], nL = 14, dy = (YT - Y0) / nL;
  posts.forEach(([s, o], k) => {
    strut("steel", [s, Y0, o], [s, YT + 0.05, o], 0.1);
    const [s2, o2] = posts[(k + 1) % 4];
    for (let i = 0; i <= nL; i++) strut("steel", [s, Y0 + i * dy, o], [s2, Y0 + i * dy, o2], 0.055);
    for (let i = 0; i < nL; i++) { const up = (i + k) % 2; strut("steel", [s, Y0 + (i + up) * dy, o], [s2, Y0 + (i + 1 - up) * dy, o2], 0.045); }
  });
  // held by the building: heavy arms through the gable at the N, and a truss back over the roof at the G
  for (const s of [S0, S1]) {
    strut("steel", [s, 10.0, O1], [s, 10.0, -0.3], 0.16); strut("steel", [s, 11.05, O1], [s, 11.05, -0.3], 0.16);
    strut("steel", [s, 14.1, O1], [s, 14.1, -6.6], 0.17); strut("steel", [s, 14.1, -6.6], [s, 10.75, -9.0], 0.14);
    for (const o of [-2.2, -6.6]) strut("steel", [s, 14.1, o], [s, 10.75, o + 1.1], 0.11);
    strut("steel", [s, 14.1, -2.2], [s, 10.75, -3.6], 0.11);
    for (const o of [-1.1, -3.6, -5.5, -9.0]) box("steel", s - 0.18, s + 0.18, 10.6, 10.8, o - 0.18, o + 0.18);
  }
  for (const o of [-2.2, -4.4, -6.6]) strut("steel", [S0, 14.1, o], [S1, 14.1, o], 0.09);
  for (const [a, b] of [[-2.2, -4.4], [-6.6, -4.4]]) strut("steel", [S0, 14.1, a], [S1, 14.1, b], 0.07);

  /* ---- the masses behind the front, in (s, o) with o negative going back ---- */
  const inset = (pts, d) => pts.map((p, i) => {                               // the polygon moved d inward, corners mitred
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    const n = (q, r) => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [-(r[1] - q[1]) / l, (r[0] - q[0]) / l]; };
    const m = n(a, p), k = n(p, b), f = d / (1 + m[0] * k[0] + m[1] * k[1]); return [p[0] + (m[0] + k[0]) * f, p[1] + (m[1] + k[1]) * f];
  });
  const mass = (pts, y, walls, roof, rim = 0.35, thick = 0.28) => {           // pts counterclockwise in (s, o)
    const inner = inset(pts, thick);
    plan(walls, pts, -0.2, y - 0.04); plan(roof, inset(pts, 0.03), y - 0.1, y);
    plan(walls, pts, y - 0.04, y + rim, [inner]); plan("creamDeep", inset(pts, -0.05), y + rim, y + rim + 0.08, [inset(pts, thick + 0.04)]);
  };
  const ccw = (pts) => pts.reduce((t, p, i) => { const q = pts[(i + 1) % pts.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? pts : [...pts].reverse();
  mass(ccw([[0.0, -0.36], [-1.27, -15.7], [L0 - 0.02, -15.92], [L0 - 0.02, -0.36]]), ROOF, "tan", "roof");
  mass(ccw([[L1 + 0.02, -0.36], [L1 + 0.02, -13.4], [60.52, -13.4], [61.1, -0.36]]), ROOF, "tan", "roof");
  // the lobby, its front part open for the entrance
  mass(ccw([[L0, -2.52], [L0, -18.9], [L1, -18.9], [L1, -2.52]]), 10.75, "tan", "roofPale", 0.25);
  box("tan", L0, L1, 3.62, 10.71, -2.5, -0.36); box("roofPale", L0 + 0.02, L1 - 0.02, 10.71, 10.75, -2.5, -0.36);
  mass(ccw([[L1 + 0.02, -13.42], [L1 + 0.02, -22.85], [60.08, -22.99], [60.5, -13.42]]), 4.9, "tan", "roofPale");
  mass(ccw([[38.54, -18.95], [38.54, -28.06], [46.11, -28.4], [45.88, -22.9], [43.36, -22.9], [43.36, -18.95]]), 4.6, "tan", "roof");
  // the auditorium, its roof hung under five bowed trusses
  mass(ccw([[1.94, -18.55], [1.94, -24.28], [1.83, -32.52], [5.81, -37.99], [18.58, -38.07], [38.29, -38.37], [38.5, -28.06], [38.5, -18.93]]), 7.9, "tan", "roof", 0.4);
  for (const s of [8.3, 13.9, 19.5, 25.1, 30.7]) {
    // each a bowed ridge with sloping pale sides, broad at the roof and narrow on top, as in the drone photos
    const n = 20, o0 = -19.2, o1 = -37.6, q = [], B = 0.95, W = 0.26;
    const at = (k) => { const t = -1 + 2 * k / n; return [o0 + (o1 - o0) * k / n, 7.94 + 2.3 * (1 - t * t)]; };
    for (let k = 0; k < n; k++) {
      const [a, ya] = at(k), [b, yb] = at(k + 1), fa = W + (B - W) * (ya - 7.9) / 2.3, fb = W + (B - W) * (yb - 7.9) / 2.3;
      const quad = (p1, p2, p3, p4) => q.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
      quad([s + fa, 7.88, a], [s + fb, 7.88, b], [s + W, yb, b], [s + W, ya, a]);
      quad([s - fb, 7.88, b], [s - fa, 7.88, a], [s - W, ya, a], [s - W, yb, b]);
      quad([s - W, ya, a], [s + W, ya, a], [s + W, yb, b], [s - W, yb, b]);
      if (k % 3 === 1) { bar("metal", s - W - 0.05, s + W + 0.05, ya - 0.05, ya + 0.08, a - 0.06, a + 0.06); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); add("roofPale", g);
  }

  /* ---- roofs: party walls, skylights, units, chimneys ---- */
  box("tan", 19.9, 20.15, ROOF, ROOF + 0.4, -15.55, -0.45); box("creamDeep", 19.86, 20.19, ROOF + 0.4, ROOF + 0.47, -15.55, -0.45);
  for (const s of [10.4, 29.0, 52.8]) {
    box("metal", s - 2.1, s + 2.1, ROOF - 0.02, ROOF + 0.5, -9.9, -6.7);
    add("skylight", new THREE.CylinderGeometry(1.5, 1.5, 3.9, 3, 1).rotateZ(Math.PI / 2).rotateX(Math.PI).scale(1, 0.35, 1.1).translate(s, ROOF + 0.72, -8.3));
    for (let k = -2; k <= 2; k++) bar("metal", s + k * 0.9 - 0.03, s + k * 0.9 + 0.03, ROOF + 0.45, ROOF + 0.56, -9.75, -6.85);
  }
  const unit = (s, o, y, w, h, d) => {                                        // a package unit on sleepers, with a fan and louvers
    box("bulb", s - w / 2 + 0.1, s + w / 2 - 0.1, y - 0.02, y + 0.15, o - d / 2 + 0.1, o + d / 2 - 0.1); box("metal", s - w / 2, s + w / 2, y + 0.15, y + h, o - d / 2, o + d / 2);
    add("frame", new THREE.CylinderGeometry(d * 0.32, d * 0.32, 0.07, 14).translate(s - w * 0.2, y + h + 0.035, o));
    for (let k = 0; k < 4; k++) bar("frame", s - w * 0.35, s + w * 0.35, y + 0.35 + k * (h - 0.5) / 4, y + 0.4 + k * (h - 0.5) / 4, o + d / 2, o + d / 2 + 0.025);
  };
  for (const [s, o, w, h, d] of [[24.3, -6.0, 1.9, 1.2, 1.4], [23.2, -10.4, 1.3, 1.0, 1.1], [16.0, -11.5, 1.5, 1.1, 1.2], [4.4, -5.0, 1.3, 1.0, 1.1], [47.4, -6.5, 1.8, 1.2, 1.3], [57.2, -9.8, 1.4, 1.0, 1.1]]) unit(s, o, ROOF, w, h, d);
  for (const [s, o] of [[11.1, -25.0], [22.3, -30.8], [27.9, -23.5]]) unit(s, o, 7.9, 2.3, 1.3, 1.9);
  unit(52.0, -18.0, 4.9, 1.7, 1.1, 1.3); unit(39.6, -14.6, 10.75, 1.6, 1.0, 1.2);
  for (const [s, o, y] of [[6.6, -14.9, ROOF], [32.5, -14.9, ROOF], [56.4, -12.6, ROOF]]) { box("tan", s - 0.45, s + 0.45, y, y + 1.5, o - 0.35, o + 0.35); box("creamDeep", s - 0.52, s + 0.52, y + 1.5, y + 1.6, o - 0.42, o + 0.42); }
  for (const [s, o] of [[3.2, -10], [14.5, -4.2], [18.4, -8.5], [22, -13.5], [33.4, -5.2], [45.5, -10.5], [55.5, -4.0], [41.8, -7.5]]) add("metal", new THREE.CylinderGeometry(0.09, 0.09, 0.75, 8).translate(s, 10.95, o));

  /* ---- rear walls: plain rows of windows on the court (assumed) ---- */
  for (let k = 0; k < 9; k++) for (const y of [4.9, 7.8]) {
    const s = 2.2 + k * 3.7, o = -15.7 - 0.22 * (s + 1.27) / 37.1;
    bar("glass", s - 0.5, s + 0.5, y, y + 1.6, o - 0.06, o + 0.1); bar("frame", s - 0.5, s + 0.5, y + 0.77, y + 0.83, o - 0.09, o - 0.05); bar("cream", s - 0.58, s + 0.58, y - 0.12, y, o - 0.12, o + 0.1);
  }
  for (let k = 0; k < 4; k++) { const s = 46 + k * 3.9; bar("glass", s - 0.5, s + 0.5, 7.4, 9.0, -13.46, -13.3); bar("frame", s - 0.5, s + 0.5, 8.17, 8.23, -13.49, -13.45); bar("cream", s - 0.58, s + 0.58, 7.28, 7.4, -13.52, -13.3); }

  /* ---- the sidewalk, its curb and street trees ---- */
  const TREES = [[1.6, 6.2, 1.8, 60], [13.6, 4.3, 1.1, 34], [23.4, 4.8, 1.3, 38], [29.9, 11.2, 3.1, 190], [54.2, 8.2, 2.4, 110]];
  if (sidewalk) {
    const pits = trees ? TREES.map(([s]) => [[s - 0.75, 1.95], [s + 0.75, 1.95], [s + 0.75, 3.25], [s - 0.75, 3.25]]) : [];
    plan("walk", [[0, 0.02], [LEN, 0.02], [LEN, WALK - 0.18], [0, WALK - 0.18]], -0.2, 0, pits);
    box("curb", 0, LEN, -0.2, 0.0, WALK - 0.18, WALK);
    if (trees) for (const [s] of TREES) box("soil", s - 0.75, s + 0.75, -0.2, -0.02, 1.95, 3.25);
  }
  if (trees) for (const [s, h, r, n] of TREES) {
    const o = 2.6, t = h * 0.42, w = 0.05 + h * 0.013;
    add("bark", new THREE.CylinderGeometry(w * 0.7, w, t + 0.2, 8).translate(s, t / 2 - 0.1, o));
    for (let k = 0; k < n; k++) {                                             // an airy crown of many small clumps, wider in the middle, some on limbs
      const q = k * 2.39996, f = (k + 0.5) / n, y = t + (h - t) * f, R = r * Math.sin(Math.PI * (0.14 + 0.8 * f)) * (0.35 + 0.65 * Math.sqrt(rnd()));
      const z = 0.2 + r * 0.035 + 0.17 * rnd(), p = [s + R * Math.cos(q), y + (rnd() - 0.5) * 0.7, o + R * Math.sin(q) * 0.8 + 0.2];
      if (p[2] < 0.75 + z) p[2] = 0.75 + z + rnd() * 0.5;                      // clear of the front
      put("leaf", "leaf", new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, 0)), new THREE.Vector3(z * 1.45, z * 0.7, z * 1.1)));
      if (k % 7 === 0) strut("bark", [s, t * 0.8 + (y - t) * 0.5, o], p, 0.03 + 0.008 * r);
    }
    strut("bark", [s, t * 0.9, o], [s, h * 0.9, o], w * 0.9);
  }

  /* ---- bake: one mesh per material, one InstancedMesh per part and material ---- */
  for (const m in bag) {
    const g = new THREE.BufferGeometry(), b = bag[m];
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    if (M[m].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.applyMatrix4(BAKE); const mesh = new THREE.Mesh(g, M[m]); mesh.name = m; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const KIND = {
    box: () => new THREE.BoxGeometry(1, 1, 1), plane: () => new THREE.PlaneGeometry(1, 1), ball: () => new THREE.SphereGeometry(1, 8, 6), stud: () => new THREE.OctahedronGeometry(1, 0),
    diamond: () => new THREE.CylinderGeometry(0.45, 1, 1, 4).rotateX(Math.PI / 2), leaf: () => new THREE.IcosahedronGeometry(1, 0),
  };
  for (const key in inst) {
    const [kind, m] = key.split("|"), list = inst[key], g = KIND[kind](); if (!M[m].map) g.deleteAttribute("uv");
    const mesh = new THREE.InstancedMesh(g, M[m], list.length); mesh.name = `${m} ${kind}`;
    list.forEach((x, i) => {
      mesh.setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(BAKE, x));
      if (kind === "leaf") mesh.setColorAt(i, new THREE.Color().setHSL(0.18 + rnd() * 0.04, 0.3, 0.72 + rnd() * 0.22));
    });
    mesh.castShadow = mesh.receiveShadow = m !== "soot"; mesh.computeBoundingSphere(); root.add(mesh);
  }
  return root;
}
