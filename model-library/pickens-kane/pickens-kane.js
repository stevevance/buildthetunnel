// The Pickens-Kane moving and storage building, on the south-west side of Milwaukee Ave just north of Kinzie St
// (River West), backed against the Union Pacific / Metra embankment that runs west from Ogilvie. A brick warehouse:
// a five-storey main block with its east face cut on the diagonal of Milwaukee Ave, a lower wing along Kinzie St,
// a penthouse and a narrow tank on the roof, loading docks on Kinzie, and its "PICKENS-KANE" painted signs.
//
// Where it stands: NOT in OpenStreetMap (no building way there as of 2026-12-08; only landuse=industrial) and so not
// in the film's city layer either (assets/city-wide.js has no building within 45 m: nothing to skip). The footprint
// is traced from the 2022 Cook County LiDAR (2 m grid of DSM minus DTM, model-library/pickens-kane/refs/lidar-grid.mjs) and
// checked against a USDA NAIP aerial (model-library/pickens-kane/refs/ortho-NAIP.jpg).
//
// Dimensions (y = 0 is 180.4 m NAVD88, the LiDAR ground beside the building; Kinzie St reads 179.8 m):
//   main block roof 17.5 m (DSM median of 2 m samples on the roof, both halves)            measured
//   penthouse 21.9 m, about 16 x 10 m, west of the roof's middle                         measured
//   one narrow element to 29.3 m on the penthouse (one 2 m sample): drawn as a water tank   measured top, shape assumed
//   Kinzie wing roof 12.4 m                                                               measured
//   footprints to about 2 m (the grid's step)                                             measured
//   five storeys of about 3.4 m, 4.2 m window bays, some bays bricked up                  assumed
//   parapet 0.6 m with a stone coping                                                     assumed
//   cream (buff) brick over a grey-painted base about 1.6 m tall                          Apple Maps Look Around, 410 N Milwaukee (Steven, 2026-12-08)
//   four loading docks and a canopy on Kinzie St                                          assumed
//   the signs' text, place and size (north wall to the tracks; the Milwaukee face)        assumed: no openly
//     licensed photo of them was found (see model-library/pickens-kane/pickens-kane.md)
// The low buildings west of it (15 m and 8 m in the LiDAR, also missing from OSM) aren't drawn.
// Sources: model-library/pickens-kane/pickens-kane.md.
// Counts: 2,477 triangles (instances counted), 11 materials; builds in under 1 s.
//
// Exports: buildPickensKane({ THREE, origin, ...options }), PICKENS_KANE_CENTRE [lon, lat], PICKENS_KANE_BBOX
// [west, south, east, north], pickensKaneFootprints(origin) and pickensKaneSite(origin) (flat closed [x, z, ...] rings).

export const PICKENS_KANE_CENTRE = [-87.64535, 41.88937];
export const PICKENS_KANE_BBOX = [-87.645798, 41.889135, -87.644954, 41.889603];   // west, south, east, north
export const PICKENS_KANE_GROUND_NAVD88 = 180.4;

// lon/lat, clockwise from the north-west corner (2022 LiDAR)
const MAIN = [[-87.645654, 41.889603], [-87.645292, 41.889603], [-87.644954, 41.88936], [-87.644954, 41.889135],
  [-87.64546, 41.889135], [-87.64546, 41.889369], [-87.645654, 41.889369]];
const WING = [[-87.645798, 41.889243], [-87.64546, 41.889243], [-87.64546, 41.889135], [-87.645798, 41.889135]];
const PENTHOUSE = [[-87.645448, 41.889531], [-87.645243, 41.889531], [-87.645243, 41.889441], [-87.645448, 41.889441]];
const TANK = [-87.645352, 41.889486];
const MAIN_H = 17.5, WING_H = 12.4, PENT_H = 21.9, TANK_TOP = 29.3, PARAPET = 0.6, BASE = -0.8, PLINTH = 1.6;
const FLOOR = 3.4, BAY = 4.2;

const local = (origin) => {
  const [lon0, lat0] = origin, k = 111320 * Math.cos(lat0 * Math.PI / 180);
  return ([lon, lat]) => [(lon - lon0) * k, (lat0 - lat) * 111070];
};
const r2 = (v) => Math.round(v * 100) / 100;
const ring = (pts) => { const r = pts.map(([x, z]) => [r2(x), r2(z)]).flat(); return [...r, r[0], r[1]]; };

export function pickensKaneFootprints(origin = PICKENS_KANE_CENTRE) {
  const L = local(origin);
  return [ring(MAIN.map(L)), ring(WING.map(L))];
}
export function pickensKaneSite(origin = PICKENS_KANE_CENTRE) { return pickensKaneFootprints(origin); }

// deterministic 0..1 from integers
const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

function signTexture(THREE, text) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = 1024; c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "#3b2621"; g.fillRect(0, 0, 1024, 128);              // the painted ground, darker than the brick
  g.fillStyle = "#e9e4d6"; g.font = "bold 92px Arial, Helvetica, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 512, 68, 980);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildPickensKane({ THREE, origin = PICKENS_KANE_CENTRE, signs = true } = {}) {
  const L = local(origin);
  const group = new THREE.Group(); group.name = "pickens-kane";
  const mat = (name, color, rough = 0.9, metal = 0) => { const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }); m.name = name; return m; };
  const M = {
    brick: mat("pk-brick", 0xc4b48a), brickDark: mat("pk-brick-penthouse", 0xb3a37c), plinth: mat("pk-plinth", 0x8e9090), coping: mat("pk-coping", 0xa59c8c),
    roof: mat("pk-roof", 0x5d5a55), glass: mat("pk-window", 0x262c31, 0.6, 0.1), infill: mat("pk-bricked-window", 0xbcac82),
    door: mat("pk-dock-door", 0x6d7173, 0.6, 0.2), canopy: mat("pk-canopy", 0x3d4042, 0.7, 0.2), wood: mat("pk-tank", 0x6a5039),
    steel: mat("pk-steel", 0x3a3a3a, 0.6, 0.2),
  };
  const buf = new Map();                                       // material -> positions (triangles, non-indexed)
  const push = (m, ...v) => { if (!buf.has(m)) buf.set(m, []); buf.get(m).push(...v.flat()); };
  const quad = (m, a, b, c, d) => push(m, a, b, c, a, c, d);
  const area = (p) => p.reduce((s, q, i) => { const n = p[(i + 1) % p.length]; return s + q[0] * n[1] - n[0] * q[1]; }, 0);
  // a prism over a polygon of [x, z] (any winding): walls out, a top cap
  function prism(m, poly, y0, y1, top = m, walls = true) {
    const p = area(poly) > 0 ? poly : [...poly].reverse();    // with x east and z south, positive area: walls face out
    if (walls) for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      quad(m, [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]]);
    }
    if (!top) return;
    const tri = THREE.ShapeUtils.triangulateShape(p.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const [i, j, k] of tri) {
      const A = p[i], B = p[j], C = p[k];
      const upward = (B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]) > 0;   // y of (B-A) x (C-A)
      push(top, [A[0], y1, A[1]], upward ? [B[0], y1, B[1]] : [C[0], y1, C[1]], upward ? [C[0], y1, C[1]] : [B[0], y1, B[1]]);
    }
  }
  // the parapet: a band 0.35 m thick inside the edge, from the roof to the coping
  function parapet(poly, y0) {
    const p = area(poly) > 0 ? poly : [...poly].reverse();
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz), ix = -dz / len * 0.35, iz = dx / len * 0.35;   // inward
      const ai = [a[0] + ix, a[1] + iz], bi = [b[0] + ix, b[1] + iz];
      quad(M.brick, [bi[0], y0 - PARAPET, bi[1]], [bi[0], y0, bi[1]], [ai[0], y0, ai[1]], [ai[0], y0 - PARAPET, ai[1]]);
      quad(M.coping, [a[0], y0 + 0.08, a[1]], [ai[0], y0 + 0.08, ai[1]], [bi[0], y0 + 0.08, bi[1]], [b[0], y0 + 0.08, b[1]]);
      quad(M.coping, [a[0], y0, a[1]], [a[0], y0 + 0.08, a[1]], [b[0], y0 + 0.08, b[1]], [b[0], y0, b[1]]);
    }
  }
  const main = MAIN.map(L), wing = WING.map(L), pent = PENTHOUSE.map(L);
  prism(M.plinth, main, BASE, PLINTH, null); prism(M.brick, main, PLINTH, MAIN_H, null); prism(M.roof, main, 0, MAIN_H - PARAPET, M.roof, false);
  parapet(main, MAIN_H);
  prism(M.plinth, wing, BASE, PLINTH, null); prism(M.brick, wing, PLINTH, WING_H, null); prism(M.roof, wing, 0, WING_H - PARAPET, M.roof, false);
  parapet(wing, WING_H);
  prism(M.brickDark, pent, MAIN_H - PARAPET, PENT_H, M.roof);

  // the tank on its steel stand (on the penthouse), with a conical roof
  const [tx, tz] = L(TANK), TR = 1.7, T0 = PENT_H + 2.2;
  const tank = new THREE.CylinderGeometry(TR, TR, TANK_TOP - 1.0 - T0, 16, 1, false).translate(tx, (T0 + TANK_TOP - 1.0) / 2, tz);
  const cone = new THREE.ConeGeometry(TR + 0.15, 1.0, 16).translate(tx, TANK_TOP - 0.5, tz);
  const legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => new THREE.BoxGeometry(0.25, T0 - PENT_H, 0.25).translate(tx + a * 1.2, (PENT_H + T0) / 2, tz + b * 1.2));
  const addGeo = (m, g) => { const n = g.index ? g.toNonIndexed() : g; push(m, Array.from(n.attributes.position.array)); };
  addGeo(M.wood, tank); addGeo(M.wood, cone); legs.forEach((g) => addGeo(M.steel, g));

  // walls: their outward edges, for windows, doors and signs
  const edges = [];
  const outward = (poly, h, tag) => {
    const p = area(poly) > 0 ? poly : [...poly].reverse();
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = [(b[1] - a[1]) / len, -(b[0] - a[0]) / len];         // outward
      edges.push({ a, b, len, n, h, tag: `${tag}${i}` });
    }
  };
  outward(main, MAIN_H, "m"); outward(wing, WING_H, "w");
  // which edge is which, by its outward normal: north (n.z < 0), south, east, west, the diagonal
  const facing = (e) => (Math.abs(e.n[0]) > 0.3 && Math.abs(e.n[1]) > 0.3 ? "diag" : e.n[1] < -0.7 ? "north" : e.n[1] > 0.7 ? "south" : e.n[0] > 0.7 ? "east" : "west");
  // walls shared by the main block and the wing are inside: the main block's west wall below the wing's roof
  const inside = (e, y) => {
    const mx = (e.a[0] + e.b[0]) / 2, mz = (e.a[1] + e.b[1]) / 2;
    const onWingEdge = e.tag.startsWith("m") && Math.abs(mx - wing[1][0]) < 0.5 && mz > wing[1][1] - 0.5 && y < WING_H;
    const onMainEdge = e.tag.startsWith("w") && Math.abs(mx - wing[1][0]) < 0.5;
    return onWingEdge || onMainEdge;
  };

  // the painted signs (assumed): on the north wall, to the tracks, and on the Milwaukee Ave diagonal
  const signRects = [];
  const tex = signs ? signTexture(THREE, "PICKENS-KANE") : null;
  const signMat = new THREE.MeshStandardMaterial({ color: tex ? 0xffffff : 0x3b2621, map: tex, roughness: 0.95 }); signMat.name = "pk-sign";
  if (signs) for (const e of edges) {
    const f = facing(e);
    if (!e.tag.startsWith("m") || (f !== "north" && f !== "diag")) continue;
    const w = Math.min(e.len - 4, 40), hgt = w / 8, y1 = MAIN_H - 1.0, y0 = y1 - hgt, t0 = (e.len - w) / 2;
    signRects.push({ e, t0, t1: t0 + w, y0, y1 });
    const d = [(e.b[0] - e.a[0]) / e.len, (e.b[1] - e.a[1]) / e.len], off = 0.04;
    const P = (t, y) => [e.a[0] + d[0] * t + e.n[0] * off, y, e.a[1] + d[1] * t + e.n[1] * off];
    const g = new THREE.BufferGeometry();
    const v = [P(t0 + w, y0), P(t0, y0), P(t0, y1), P(t0 + w, y1)].flat();   // seen from outside, the text reads left to right
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
    const s = new THREE.Mesh(g, signMat); s.name = `pk-sign-${f}`; group.add(s);
  }

  // windows (instanced), bricked-up bays, and the loading docks on Kinzie St
  const win = [], brk = [], docks = [];
  const box = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3();
  for (const e of edges) {
    const f = facing(e), floors = Math.floor((e.h - 1.2) / FLOOR), n = Math.floor(e.len / BAY);
    if (n < 1) continue;
    const pad = (e.len - n * BAY) / 2, ang = Math.atan2(-(e.b[1] - e.a[1]), e.b[0] - e.a[0]);
    for (let i = 0; i < n; i++) {
      const t = pad + (i + 0.5) * BAY;
      for (let fl = 0; fl < floors; fl++) {
        const yc = fl * FLOOR + (fl === 0 ? 1.9 : 1.75);
        if (inside(e, yc)) continue;
        if (signRects.some((r) => r.e === e && t > r.t0 - 1 && t < r.t1 + 1 && yc + 1 > r.y0 && yc - 1 < r.y1)) continue;
        if (f === "north" && e.tag.startsWith("m")) continue;                 // the track side: blank brick (assumed)
        const x = e.a[0] + (e.b[0] - e.a[0]) * t / e.len + e.n[0] * 0.03, z = e.a[1] + (e.b[1] - e.a[1]) * t / e.len + e.n[1] * 0.03;
        if (fl === 0 && f === "south" && e.tag.startsWith("m") && i % 2 === 0 && docks.length < 4) { docks.push({ x, z, ang }); continue; }
        (hash(i + 31 * e.tag.charCodeAt(1), fl) < 0.22 ? brk : win).push({ x, y: yc, z, ang });
      }
    }
  }
  const inst = (geo, m, list, name) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, m, list.length); im.name = name;
    list.forEach((o, i) => { q.setFromAxisAngle(up, o.ang); box.compose(new THREE.Vector3(o.x, o.y ?? 0, o.z), q, sc.set(1, 1, 1)); im.setMatrixAt(i, box); });
    im.instanceMatrix.needsUpdate = true; group.add(im);
  };
  inst(new THREE.BoxGeometry(1.7, 2.1, 0.12), M.glass, win, "pk-windows");
  inst(new THREE.BoxGeometry(1.7, 2.1, 0.08), M.infill, brk, "pk-bricked-windows");
  inst(new THREE.BoxGeometry(3.4, 3.6, 0.1).translate(0, 1.8 + BASE * 0, 0), M.door, docks, "pk-dock-doors");
  // the dock canopy along the main block's Kinzie wall
  const south = edges.find((e) => e.tag.startsWith("m") && facing(e) === "south");
  if (south) {
    const { a, b, n } = south, y = 4.3, D = 2.6;
    quad(M.canopy, [a[0], y, a[1]], [a[0] + n[0] * D, y - 0.25, a[1] + n[1] * D], [b[0] + n[0] * D, y - 0.25, b[1] + n[1] * D], [b[0], y, b[1]]);
    quad(M.canopy, [b[0], y + 0.02, b[1]], [b[0] + n[0] * D, y - 0.23, b[1] + n[1] * D], [a[0] + n[0] * D, y - 0.23, a[1] + n[1] * D], [a[0], y + 0.02, a[1]]);
  }

  for (const [m, v] of buf) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; group.add(mesh);
  }
  return group;
}
