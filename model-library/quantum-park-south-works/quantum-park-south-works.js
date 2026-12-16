/*
 * The Illinois Quantum and Microelectronics Park (IQMP) on the former U.S. Steel South Works site, 8080 S. DuSable
 * Lake Shore Dr: its first phase, PsiQuantum's anchor facility (an 80,700 sq ft building with offices, a computing
 * hall and a cryoplant; permits at 3733 E. 87th St), as it will look when finished (due 2027). Architect Lamar Johnson
 * Collaborative; general contractor Clayco; developers Related Midwest and CRG. Made for Chicago Cityscape's
 * Real-Time Development Map; standalone, not in the film. Drawn: the computing hall (a tall box in ribbed precast
 * panels, on the river side), the one-storey office pavilion wrapped round its north side (glass behind a deep Corten
 * fascia and Corten wall panels and fins, a green roof, two Corten clerestory peaks), the cryoplant north-east of it
 * (a metal-clad box with liquid nitrogen and helium tanks on a pad, and a pipe bridge to the hall), rooftop units,
 * and round them the prairie meadow, the drop-off loop, the access drive to E. 87th St, walks and trees.
 *
 * NOT DRAWN: the rest of the 128-acre master plan (later PsiQuantum halls, IBM, Infleqtion, Diraq and other
 * buildings: not started), PsiQuantum's two-storey Phase Two office (rendered, not started), the Advocate hospital
 * at 8000 S. DuSable Lake Shore Dr (its own model, advocate-south-works-hospital), Steelworkers Park, the Army Corps
 * of Engineers dock east of the building, the slip and river walls, two small OSM buildings west and north of the site
 * (ways 1567192088 and 1567192098, apparently construction-site structures) and the staging roads beside them. No
 * surface parking (none is drawn, so there is nothing for a parking option to hide). No people or cars.
 *
 * Coordinates: local metres, x east, y up, z south, about QUANTUM_PARK_SOUTH_WORKS_CENTRE; correct for any origin.
 * y = 0 is the ground round the building, 181.7 m NAVD88 (2022 Cook County LiDAR bare earth, 181.6-181.8 along two
 * lines across the site; model-library/quantum-park-south-works/refs/lidar-ew.csv, lidar-ns.csv). The building is set out in its own
 * frame, turned 30.1 degrees from east to fit OSM's construction footprint: u along the long side (east-north-east),
 * v across it (south-south-east, towards the river).
 *
 * MEASURED
 *   - Footprint: OSM way 1567192087 (building=construction, construction=industrial), traced from 2026 imagery: a
 *     main block u -47.4 to 46.0 (93.4 m) by v -4.6 to 58.7 (63.3 m), a strip on its north side v -17.3 to -4.6 from
 *     u -18 to 30 with a chamfer to the north-east corner, the north-west corner notched, and a 14 m wide arm running
 *     north 40 m from the north-east corner (drawn as the cryoplant).
 *   - Ground: 181.7 m NAVD88, flat to within 0.1 m round the building; a 1 m swale 150 m north (the roads cross it
 *     at y = 0.1, so they float up to 1.2 m there: the swale is assumed regraded).
 *   - Roads: OSM ways 1567192092 (the drive along the west side), 1567192091 and 1545608574 (on to E. 87th St),
 *     1567192093 and 1567192094 (the drop-off loop west of the building) and 1567192096 (a spur to the south-west).
 * FROM THE DESIGN (Lamar Johnson Collaborative renderings, October 2025, "PsiQuantum Phase One", "PsiQuantum Campus"
 * and the campus aerials; model-library/quantum-park-south-works/quantum-park-south-works.md)
 *   - The split: a tall grey computing hall in horizontally ribbed panels behind a long one-storey glass pavilion
 *     with a deep Corten fascia, Corten wall panels between the glass, runs of Corten fins, a planted roof and two
 *     glazed Corten clerestory peaks. Materials: Corten steel, bird-friendly glass, textured precast (Plan Commission,
 *     2024). The cryoplant as a plain box beside the hall's east end (campus aerial). Prairie meadow round it all.
 * ASSUMED
 *   - The hall is the main block from v 10 to the south wall (92.2 x 48.7 m, about 48,300 sq ft), 15.0 m to the roof
 *     (from the renderings: about three times the pavilion), coping to 15.8 m; three 4 x 5 m doors in its east wall.
 *   - The pavilion is the rest of the footprint (about 1,950 m2 under the roof): glass 1.0 m inside the fascia line,
 *     0 to 3.95 m; the roof slab 3.9 to 5.2 m with a Corten fascia and soffit; a Corten upstand to 5.5 m; mullions
 *     every 1.5 m; 3 m Corten wall panels every 13 m; fins at 0.9 m on the west end. Clerestory peaks to 8.2 m.
 *   - Cryoplant: x 24-37, z -66 to -32 (inside OSM's arm), 10 m high; three LN2 tanks (3.2 m across, 13 m) and two
 *     horizontal helium tanks on a pad east of it; a pipe bridge at 6.5 m to the hall. Rooftop units placed by a seed.
 *   - Roads 7.3 m wide (the loop 6 m), walks 3 m; trees along the drive and in groups in the meadow (seeded).
 *
 * Sources: model-library/quantum-park-south-works/quantum-park-south-works.md. Counts are on the group as userData.counts (and in
 * model-library/quantum-park-south-works/stills/quantum-park-south-works.json): 15,142 triangles (407 instances), 13 materials, two
 * canvas textures (256 px precast ribs, 512 px meadow; none in Node). Options: `landscape` (meadow, roads, walks, trees)
 * and `rooftop` (both on). Lint: `node tools/scene-lint.mjs --query devmap-models=quantum-park-south-works
 * --station quantum-park-south-works`.
 */
export const QUANTUM_PARK_SOUTH_WORKS_CENTRE = [-87.5308, 41.7344];
// [west, south, east, north]: the building, the cryoplant, the landscaped site and the access drive to E. 87th St
export const QUANTUM_PARK_SOUTH_WORKS_BBOX = [-87.53265, 41.73315, -87.52975, 41.7381];

const [LON0, LAT0] = QUANTUM_PARK_SOUTH_WORKS_CENTRE;
const KX = 111320 * Math.cos((LAT0 * Math.PI) / 180), KZ = 111070;
const ll = ([lon, lat]) => [(lon - LON0) * KX, (LAT0 - lat) * KZ];
// where CENTRE lies in the frame of origin
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
// the building's frame: u along the long side, v across it
const TH = (30.1 * Math.PI) / 180, CT = Math.cos(TH), ST = Math.sin(TH);
const UV = (u, v) => [u * CT + v * ST, -u * ST + v * CT];

// OSM way 1567192087, [lon, lat]
const OSM_FOOTPRINT = [
  [-87.5299656, 41.7341506], [-87.5309363, 41.7337289], [-87.5312198, 41.7340925], [-87.5313204, 41.7342215],
  [-87.5310871, 41.7343228], [-87.5310936, 41.734453], [-87.530601, 41.7346743], [-87.5305543, 41.7347335],
  [-87.5305286, 41.7347858], [-87.5305192, 41.7350053], [-87.5303511, 41.7349984], [-87.5303496, 41.734643],
];
// the parts, in the building frame [u, v] (fit to OSM_FOOTPRINT)
const HALL = { u0: -46.8, u1: 45.4, v0: 10.0, v1: 58.7, h: 15.0, cope: 15.8 };
const PAV = [[-47.4, 10.4], [-47.4, -4.6], [-25.0, -4.5], [-18.2, -17.3], [29.6, -18.1], [45.9, -4.6], [45.9, 10.4]];
const PAV_Y = { glass: 3.95, slab0: 3.9, slab1: 5.2, lip: 5.5 };
// cryoplant, in x, z (north-aligned like OSM's arm)
const CRYO = { x0: 24, x1: 37, z0: -66, z1: -32, h: 10 };
// roads: OSM ways [lon, lat], width, height of the surface
const ROADS = [
  { id: 1567192092, w: 7.3, y: 0.1, p: [[-87.5312407, 41.733218], [-87.5314407, 41.7334779], [-87.5322097, 41.7345108], [-87.5324965, 41.7349001]] },
  { id: 1567192091, w: 7.3, y: 0.15, p: [[-87.5324965, 41.7349001], [-87.5306608, 41.7356224], [-87.5306824, 41.7357683]] },
  { id: 1545608574, w: 7.3, y: 0.1, p: [[-87.5313179, 41.7380432], [-87.5312818, 41.7379161], [-87.5312697, 41.7378766], [-87.5311209, 41.7373725], [-87.5307449, 41.7361097], [-87.5307063, 41.735955], [-87.5306824, 41.7357683]] },
  { id: 1567192096, w: 6, y: 0.15, p: [[-87.5310608, 41.7336559], [-87.5314407, 41.7334779]] },
  { id: 1567192093, w: 6, y: 0.15, p: [[-87.5322097, 41.7345108], [-87.5320964, 41.7344536], [-87.5320185, 41.7344314], [-87.531792, 41.7343669], [-87.5316371, 41.7343227], [-87.5315285, 41.7343456], [-87.5312835, 41.7344619], [-87.5312501, 41.7345014], [-87.5312668, 41.7345513], [-87.5313308, 41.7346406], [-87.5313865, 41.7346593], [-87.5314422, 41.7346468], [-87.5317995, 41.7345133]] },
  { id: 1567192094, w: 5, y: 0.2, p: [[-87.5317995, 41.7345133], [-87.531818, 41.734464], [-87.5318208, 41.7344141], [-87.531792, 41.7343669]] },
];
// the landscaped site (meadow), x, z: kept off the Army Corps dock (south-east) and the river wall (south)
const SITE = [[-150, -175], [85, -175], [85, 12], [60, 40], [10, 82], [-30, 118], [-150, 118]];

// seeded variation (mulberry32)
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const area = (r) => r.reduce((s, [x, z], i) => { const [x2, z2] = r[(i + 1) % r.length]; return s + x * z2 - x2 * z; }, 0) / 2;
const ccw = (r) => (area(r) > 0 ? r : [...r].reverse());
// offset a ring (area > 0) outward by d (inward if d < 0)
function offset(ring, d) {
  const r = ccw(ring), n = r.length;
  return r.map((p, i) => {
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n];
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]]);
    const n1 = [e1[1], -e1[0]], n2 = [e2[1], -e2[0]];
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), k = d / Math.max(0.3, m[0] * n1[0] + m[1] * n1[1]);
    return [p[0] + m[0] * k, p[1] + m[1] * k];
  });
}
function norm([x, z]) { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; }
function inRing([x, z], r) {
  let c = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, zi] = r[i], [xj, zj] = r[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
}
function segDist([x, z], [ax, az], [bx, bz]) {
  const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(x - ax - t * dx, z - az - t * dz);
}

function canvasTexture(THREE, size, tile, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / tile, 1 / tile);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function buildQuantumParkSouthWorks({ THREE, origin = QUANTUM_PARK_SOUTH_WORKS_CENTRE, landscape = true, rooftop = true } = {}) {
  const root = new THREE.Group();
  root.name = "quantum-park-south-works";
  const [ox, oz] = shift(origin);
  root.position.set(ox, 0, oz);

  // ---- materials: one per look ----
  const M = (name, color, rough, metal = 0, extra = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
    m.name = `qp-${name}`;
    return m;
  };
  const ribs = canvasTexture(THREE, 256, 4, (g, s) => {
    // ribbed precast: 0.4 m ribs, a joint each 4 m
    g.fillStyle = "#a7a8a5"; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 10; i++) {
      const y0 = (i * s) / 10;
      g.fillStyle = "#b6b7b3"; g.fillRect(0, y0, s, s / 30);
      g.fillStyle = "#8b8c89"; g.fillRect(0, y0 + s / 10 - s / 40, s, s / 40);
    }
    g.fillStyle = "#7d7e7b"; g.fillRect(0, 0, 2, s);
  });
  const meadowTex = canvasTexture(THREE, 512, 18, (g, s) => {
    g.fillStyle = "#9c9a62"; g.fillRect(0, 0, s, s);
    const r = rng(87);
    const cols = ["#b3a466", "#7f8a4c", "#c2b27a", "#6d7a43", "#a99256", "#8f9a5a"];
    for (let i = 0; i < 2600; i++) {
      const x = r() * s, y = r() * s, l = 3 + r() * 7;
      g.strokeStyle = cols[Math.floor(r() * cols.length)]; g.lineWidth = 1 + r() * 1.5;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 3, y - l); g.stroke();
    }
  });
  const mats = {
    corten: M("corten", 0xa65d32, 0.85, 0.15, { side: THREE.DoubleSide }),
    glass: M("glass", 0x6c8592, 0.5, 0.1),
    frame: M("frame", 0x37312c, 0.6, 0.2),
    precast: M("precast", ribs ? 0xffffff : 0xa3a4a1, 0.9, 0, ribs ? { map: ribs } : {}),
    roof: M("roof", 0xcfcfca, 0.95),
    sedum: M("sedum", 0x6e7d45, 1),
    cladding: M("cryoplant-cladding", 0xc4c9cc, 0.6, 0.15),
    tank: M("tank", 0xe4e6e6, 0.55, 0.1),
    unit: M("rooftop-unit", 0x8e9497, 0.7, 0.15),
    asphalt: M("asphalt", 0x4b4c4e, 1),
    concrete: M("concrete", 0xbcb7ad, 0.95),
    meadow: M("meadow", meadowTex ? 0xffffff : 0x9c9a62, 1, 0, meadowTex ? { map: meadowTex } : {}),
    crown: M("tree-crown", 0x6f9446, 1),
  };

  // ---- merged geometry, one buffer per material; UVs in metres (planar: plan for flat faces, along the wall else) ----
  const buf = {};
  const put = (k, a, b, c, n) => {
    const B = (buf[k] ||= { p: [], n: [], u: [] });
    const nl = Math.hypot(n[0], n[1], n[2]) || 1;
    n = [n[0] / nl, n[1] / nl, n[2] / nl];
    // fix winding to the normal
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cx = e1[1] * e2[2] - e1[2] * e2[1], cy = e1[2] * e2[0] - e1[0] * e2[2], cz = e1[0] * e2[1] - e1[1] * e2[0];
    if (cx * n[0] + cy * n[1] + cz * n[2] < 0) [b, c] = [c, b];
    for (const q of [a, b, c]) {
      B.p.push(q[0], q[1], q[2]); B.n.push(n[0], n[1], n[2]);
      if (Math.abs(n[1]) > 0.7) B.u.push(q[0], -q[2]);
      else { const l = Math.hypot(n[0], n[2]) || 1; B.u.push((q[0] * -n[2] + q[2] * n[0]) / l, q[1]); }
    }
  };
  const quad = (k, a, b, c, d, n) => { put(k, a, b, c, n); put(k, a, c, d, n); };
  // a prism on a ring of [x, z] from y0 to y1; walls `wall`, top `top` (null: none), bottom `bot` (null: none)
  const prism = (ring, y0, y1, wall, top, bot = null, inward = false) => {
    const r = ccw(ring), sg = inward ? -1 : 1;
    if (wall) for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length], [nx, nz] = norm([sg * (q[1] - p[1]), -sg * (q[0] - p[0])]);
      quad(wall, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], [nx, 0, nz]);
    }
    const tris = THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const [a, b, c] of tris) {
      const A = r[a], Bp = r[b], C = r[c];
      if (top) put(top, [A[0], y1, A[1]], [Bp[0], y1, Bp[1]], [C[0], y1, C[1]], [0, 1, 0]);
      if (bot) put(bot, [A[0], y0, A[1]], [Bp[0], y0, Bp[1]], [C[0], y0, C[1]], [0, -1, 0]);
    }
  };
  // a three.js geometry placed by a matrix, into a material's buffer
  const addGeo = (k, geo, matrix) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(matrix);
    const P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i += 3) {
      const v = (j) => [P.getX(i + j), P.getY(i + j), P.getZ(i + j)];
      const n = [(N.getX(i) + N.getX(i + 1) + N.getX(i + 2)) / 3, (N.getY(i) + N.getY(i + 1) + N.getY(i + 2)) / 3, (N.getZ(i) + N.getZ(i + 1) + N.getZ(i + 2)) / 3];
      put(k, v(0), v(1), v(2), n);
    }
  };
  const ring = (uvRing) => uvRing.map(([u, v]) => UV(u, v));

  // ---- instanced parts: boxes placed in the building frame ----
  const inst = {};
  const box = (k, u, y, v, su, sy, sv, rotY = 0) => (inst[k] ||= []).push({ u, y, v, su, sy, sv, rotY });

  // ---- the computing hall ----
  const hallRing = [[HALL.u0, HALL.v0], [HALL.u1, HALL.v0], [HALL.u1, HALL.v1], [HALL.u0, HALL.v1]];
  prism(ring(hallRing), 0, HALL.h, "precast", "roof");
  // coping, 0.1 m proud of the wall, sunk 0.1 m into its top
  {
    const outer = ring(offset(hallRing, 0.1)), inner = ring(offset(hallRing, -0.35));
    prism(outer, HALL.h - 0.1, HALL.cope, "frame", null);
    prism(inner, HALL.h - 0.1, HALL.cope, "frame", null, null, true);
    for (let i = 0; i < 4; i++) {
      const a = outer[i], b = outer[(i + 1) % 4], c = inner[(i + 1) % 4], d = inner[i];
      quad("frame", [a[0], HALL.cope, a[1]], [b[0], HALL.cope, b[1]], [c[0], HALL.cope, c[1]], [d[0], HALL.cope, d[1]], [0, 1, 0]);
    }
  }
  // three loading doors in the east wall, 0.08 m proud
  for (const v of [28, 37, 46]) box("frame", HALL.u1 + 0.04, 2.5, v, 0.16, 5, 4);
  // a dark plinth band on the south and west walls (0.06 m proud), and the PsiQuantum entry portal on the west wall
  for (const [u0, u1, v0, v1] of [[HALL.u0 - 0.2, HALL.u1 + 0.2, HALL.v1 - 0.1, HALL.v1 + 0.06], [HALL.u0 - 0.06, HALL.u0 + 0.1, HALL.v0 + 0.5, HALL.v1 - 0.15]])
    box("frame", (u0 + u1) / 2, 0.45, (v0 + v1) / 2, u1 - u0, 0.9, v1 - v0);

  // ---- the office pavilion ----
  const pavGlass = offset(PAV, -1.0);
  prism(ring(pavGlass), 0, PAV_Y.glass, "glass", null);
  prism(ring(PAV), PAV_Y.slab0, PAV_Y.slab1, "corten", "sedum", "corten");
  {
    const outer = ring(offset(PAV, 0.08)), inner = ring(offset(PAV, -0.3));
    prism(outer, PAV_Y.slab1 - 0.1, PAV_Y.lip, "corten", null);
    prism(inner, PAV_Y.slab1 - 0.1, PAV_Y.lip, "corten", null, null, true);
    const n = outer.length, o = ccw(outer), i2 = ccw(inner);
    for (let i = 0; i < n; i++) {
      const a = o[i], b = o[(i + 1) % n], c = i2[(i + 1) % n], d = i2[i];
      quad("corten", [a[0], PAV_Y.lip, a[1]], [b[0], PAV_Y.lip, b[1]], [c[0], PAV_Y.lip, c[1]], [d[0], PAV_Y.lip, d[1]], [0, 1, 0]);
    }
  }
  // mullions every 1.5 m, Corten wall panels every 13 m, fins on the west end: along the glass line, except the
  // edge under the hall
  const fillets = [];
  {
    const r = ccw(pavGlass);
    for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length];
      if (p[1] > 9 && q[1] > 9) continue;
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]), d = norm([q[0] - p[0], q[1] - p[1]]), nrm = [d[1], -d[0]];
      const rot = -Math.atan2(d[1], d[0]);
      const at = (s, out) => [p[0] + d[0] * s + nrm[0] * out, p[1] + d[1] * s + nrm[1] * out];
      const panels = [];
      for (let s = 6.5; s < len - 3; s += 13) panels.push(s);
      for (let s = 0.75; s < len - 0.3; s += 1.5) {
        if (panels.some((c) => Math.abs(s - c) < 1.7)) continue;
        const [u, v] = at(s, 0.06);
        box("frame", u, PAV_Y.glass / 2 - 0.05, v, 0.08, PAV_Y.glass + 0.1, 0.16, rot);
      }
      for (const s of panels) {
        const [u, v] = at(s, 0.35);
        box("corten", u, PAV_Y.slab0 / 2 + 0.02, v, 3, PAV_Y.slab0 + 0.1, 0.5, rot);
        // the openings' rounded corners: fillets each side of the panel, under the soffit and at the foot
        for (const sx of [-1, 1]) {
          const [fu, fv] = at(s + sx * 1.5, 0);
          fillets.push({ u: fu, v: fv, y: PAV_Y.slab0 + 0.05, rot, sx, sy: -1 }, { u: fu, v: fv, y: -0.05, rot, sx, sy: 1 });
        }
      }
      // fins: the west end and the notch
      if (Math.max(p[0], q[0]) < -15) for (let s = 0.6; s < len - 0.3; s += 0.9) {
        if (panels.some((c) => Math.abs(s - c) < 2)) continue;
        const [u, v] = at(s, 0.55);
        box("corten", u, PAV_Y.slab0 / 2 + 0.02, v, 0.14, PAV_Y.slab0 + 0.1, 0.6, rot);
      }
    }
  }
  // clerestory peaks: asymmetric gables, the ridge across the pavilion; glazed gable ends
  const peak = (u0, ua, u1, v0, v1, top) => {
    const y0 = PAV_Y.lip - 0.4;
    const P = (u, y, v) => { const [x, z] = UV(u, v); return [x, y, z]; };
    const nL = norm([-(top - y0), ua - u0]), nR = norm([top - y0, u1 - ua]);
    const sl = (un, yn) => { const [x, z] = UV(un, 0); const [x0, z0] = UV(0, 0); return [x - x0, yn, z - z0]; };
    quad("corten", P(u0, y0, v0), P(ua, top, v0), P(ua, top, v1), P(u0, y0, v1), sl(nL[0], nL[1]));
    quad("corten", P(ua, top, v0), P(u1, y0, v0), P(u1, y0, v1), P(ua, top, v1), sl(nR[0], nR[1]));
    const [nx, nz] = UV(0, -1), [bx, bz] = UV(0, 1);
    put("glass", P(u0 + 0.4, y0, v0 + 0.35), P(ua, top - 0.35, v0 + 0.35), P(u1 - 0.4, y0, v0 + 0.35), [nx, 0, nz]);
    put("glass", P(u0 + 0.4, y0, v1 - 0.35), P(ua, top - 0.35, v1 - 0.35), P(u1 - 0.4, y0, v1 - 0.35), [bx, 0, bz]);
  };
  peak(-44, -35, -31, -3.2, 8.5, 8.2);
  peak(13, 23, 27, -16.4, 6.5, 8.0);

  // ---- the cryoplant, its tank yard and the pipe bridge ----
  const cryoRing = [[CRYO.x0, CRYO.z0], [CRYO.x1, CRYO.z0], [CRYO.x1, CRYO.z1], [CRYO.x0, CRYO.z1]];
  prism(cryoRing, 0, CRYO.h, "cladding", "roof");
  prism(offset(cryoRing, 0.08), CRYO.h - 0.1, CRYO.h + 0.6, "frame", null);
  prism(offset(cryoRing, -0.25), CRYO.h - 0.1, CRYO.h + 0.6, "frame", null, null, true);
  {
    const o = ccw(offset(cryoRing, 0.08)), i2 = ccw(offset(cryoRing, -0.25)), y = CRYO.h + 0.6;
    for (let i = 0; i < 4; i++) quad("frame", [o[i][0], y, o[i][1]], [o[(i + 1) % 4][0], y, o[(i + 1) % 4][1]], [i2[(i + 1) % 4][0], y, i2[(i + 1) % 4][1]], [i2[i][0], y, i2[i][1]], [0, 1, 0]);
  }
  // louvre bands on the east and west walls (0.1 m proud)
  for (const x of [CRYO.x0 - 0.05, CRYO.x1 + 0.05]) for (const zc of [-58, -49, -40])
    (inst.frameXZ ||= []).push({ x, y: 6.5, z: zc, sx: 0.2, sy: 2.4, sz: 6 });
  // the tank pad, and the tanks sunk 0.1 m into it
  prism([[39, -65], [54, -65], [54, -33], [39, -33]], 0, 0.2, "concrete", "concrete");
  const cyl = new THREE.CylinderGeometry(1.6, 1.6, 13, 16, 1);
  const cap = new THREE.SphereGeometry(1.6, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  for (const z of [-60, -55, -50]) {
    addGeo("tank", cyl, new THREE.Matrix4().makeTranslation(43.5, 0.1 + 6.5, z));
    addGeo("tank", cap, new THREE.Matrix4().makeTranslation(43.5, 13.1, z));
  }
  const hcyl = new THREE.CylinderGeometry(1.4, 1.4, 12, 16, 1);
  for (const z of [-44, -39.5]) {
    const m = new THREE.Matrix4().makeRotationZ(Math.PI / 2).premultiply(new THREE.Matrix4().makeTranslation(47.5, 2.6, z));
    addGeo("tank", hcyl, m);
    for (const x of [43, 52]) (inst.frameXZ ||= []).push({ x, y: 0.75, z, sx: 0.5, sy: 1.3, sz: 2.2 });
  }
  // pipe bridge: from the cryoplant's south wall to the hall's east end, at 6.5 m
  {
    const a = [33, -31.6], [bu, bv] = [44.9, 14], b = UV(bu, bv);
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
    const pipe = new THREE.CylinderGeometry(0.28, 0.28, L, 10, 1);
    for (const off of [-0.45, 0.45]) {
      const m = new THREE.Matrix4().makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeRotationY(ang))
        .premultiply(new THREE.Matrix4().makeTranslation((a[0] + b[0]) / 2 + Math.cos(ang) * off, 6.5, (a[1] + b[1]) / 2 - Math.sin(ang) * off));
      addGeo("frame", pipe, m);
    }
    // supports north of the pavilion, and the rack beam under the pipes
    for (const t of [0.12, 0.32]) {
      const x = a[0] + dx * t, z = a[1] + dz * t;
      (inst.frameXZ ||= []).push({ x, y: 3.1, z, sx: 0.35, sy: 6.2, sz: 0.35 });
      (inst.frameXZ ||= []).push({ x, y: 6.1, z, sx: 1.8, sy: 0.25, sz: 0.4, rotY: ang });
    }
  }

  // ---- rooftop: units on the hall and the cryoplant (sizes and places from a seed) ----
  if (rooftop) {
    const r = rng(3733);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const u = -36 + i * 23 + (r() - 0.5) * 4, v = 20 + j * 14 + (r() - 0.5) * 3, su = 4 + r() * 2, sv = 2.4 + r();
      box("unit", u, HALL.h + 0.9, v, su, 2.0, sv);
    }
    for (let i = 0; i < 8; i++) box("unit", -40 + i * 11 + r() * 2, HALL.h + 0.55, 13.5, 1.4, 1.3, 1.4);
    for (const z of [-60, -52, -44, -38]) (inst.unitXZ ||= []).push({ x: 30.5, y: CRYO.h + 1.2, z, sx: 6, sy: 2.6, sz: 3.6 });
  }

  // ---- landscape: meadow, roads, walks, trees ----
  const roadLines = ROADS.map((R) => R.p.map(ll));
  if (landscape) {
    prism(SITE, 0, 0.05, null, "meadow");
    for (const [i, R] of ROADS.entries()) {
      const pts = roadLines[i], h = R.w / 2;
      const side = pts.map((p, k) => {
        const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], d = norm([b[0] - a[0], b[1] - a[1]]);
        return [d[1], -d[0]];
      });
      for (let k = 0; k < pts.length - 1; k++) {
        const p = pts[k], q = pts[k + 1], np = side[k], nq = side[k + 1];
        quad("asphalt", [p[0] + np[0] * h, R.y, p[1] + np[1] * h], [q[0] + nq[0] * h, R.y, q[1] + nq[1] * h],
          [q[0] - nq[0] * h, R.y, q[1] - nq[1] * h], [p[0] - np[0] * h, R.y, p[1] - np[1] * h], [0, 1, 0]);
      }
    }
    // the entry court (a raised plaza) between the loop and the pavilion's north-west corner, and a walk along the north face
    prism([[-50, -16], [-36, -16], [-21, -9], [-20, 6], [-38, 17], [-50, 17]], 0, 0.32, "concrete", "concrete");
    prism(ring([[-21, -21.5], [30, -22.3], [36.5, -18.6], [30, -17.6], [-18.6, -16.8]]), 0, 0.26, "concrete", "concrete");
    // trees: along the drive (9 m off its centre) and in groups in the meadow, kept off buildings and roads
    const r = rng(8080);
    const keepOut = [ring(offset(PAV, 6)), ring(offset(hallRing, 6)), offset(cryoRing, 5), [[36, -68], [57, -68], [57, -30], [36, -30]]];
    const clear = (p, m) => inRing(p, SITE) && !keepOut.some((k) => inRing(p, k)) && roadLines.every((L) => L.every((a, k) => k === 0 || segDist(p, L[k - 1], a) > m));
    const trees = [];
    for (const L of [roadLines[0], roadLines[1], roadLines[2]]) for (let k = 1; k < L.length; k++) {
      const a = L[k - 1], b = L[k], len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = norm([b[0] - a[0], b[1] - a[1]]);
      for (let s = 6; s < len; s += 15) for (const sd of [-9, 9]) {
        const p = [a[0] + d[0] * s + d[1] * sd, a[1] + d[1] * s - d[0] * sd];
        if (clear(p, 7) || (p[1] < -175 && roadLines.every((Ln) => Ln.every((c, j) => j === 0 || segDist(p, Ln[j - 1], c) > 7)))) trees.push(p);
      }
    }
    for (let g = 0; g < 14; g++) {
      const c = [-140 + r() * 220, -165 + r() * 270];
      for (let t = 0; t < 4; t++) {
        const p = [c[0] + (r() - 0.5) * 18, c[1] + (r() - 0.5) * 18];
        if (clear(p, 8) && trees.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 6)) trees.push(p);
      }
    }
    const crown = new THREE.IcosahedronGeometry(1, 1), trunk = new THREE.CylinderGeometry(0.18, 0.25, 1, 6, 1);
    const mC = new THREE.InstancedMesh(crown, mats.crown, trees.length), mT = new THREE.InstancedMesh(trunk, mats.frame, trees.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3();
    trees.forEach(([x, z], i) => {
      const h = 8.5 + r() * 4, w = 2.2 + r() * 1.2;
      mC.setMatrixAt(i, m4.compose(p3.set(x, h - w * 1.15, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6), s3.set(w, w * 1.15, w)));
      mT.setMatrixAt(i, m4.compose(p3.set(x, (h - 1.6 * w) / 2 - 0.05, z), q.identity(), s3.set(1, h - 1.6 * w + 0.1, 1)));
    });
    mC.name = "trees-crowns"; mT.name = "trees-trunks";
    root.add(mC, mT);
  }

  // ---- emit the merged meshes ----
  for (const [k, B] of Object.entries(buf)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.u, 2));
    const mesh = new THREE.Mesh(g, mats[k]);
    mesh.name = k;
    root.add(mesh);
  }
  // instanced boxes: in the building frame (`box`) or in x, z (`...XZ`)
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const groups = {};
  for (const [k, L] of Object.entries(inst)) {
    const mat = k.replace(/XZ$/, "");
    for (const b of L) (groups[mat] ||= []).push(k.endsWith("XZ") ? b : { x: UV(b.u, b.v)[0], z: UV(b.u, b.v)[1], y: b.y, sx: b.su, sy: b.sy, sz: b.sv, rotY: TH + (b.rotY || 0) });
  }
  for (const [mat, L] of Object.entries(groups)) {
    const im = new THREE.InstancedMesh(unit, mats[mat], L.length);
    L.forEach((b, i) => im.setMatrixAt(i, m4.compose(p3.set(b.x, b.y, b.z), q.setFromAxisAngle(Y, b.rotY || 0), s3.set(b.sx, b.sy, b.sz))));
    im.name = `${mat}-parts`;
    root.add(im);
  }

  // fillets: the spandrel between a corner and a 1.1 m quarter-round, 0.2 m thick, 0.35-0.55 m out from the glass
  // (local z points inward), mirrored by scale (the Corten material is double-sided)
  {
    const R = 1.1, pts = [new THREE.Vector2(0, 0), new THREE.Vector2(R, 0)];
    for (let i = 1; i < 6; i++) { const a = -Math.PI / 2 - (i * Math.PI) / 12; pts.push(new THREE.Vector2(R + R * Math.cos(a), R + R * Math.sin(a))); }
    pts.push(new THREE.Vector2(0, R));
    const fg = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.2, bevelEnabled: false, curveSegments: 1 });
    fg.translate(0, 0, -0.55);
    const im = new THREE.InstancedMesh(fg, mats.corten, fillets.length);
    fillets.forEach((f, i) => {
      const [x, z] = UV(f.u, f.v);
      im.setMatrixAt(i, m4.compose(p3.set(x, f.y, z), q.setFromAxisAngle(Y, TH + f.rot), s3.set(f.sx, f.sy, 1)));
    });
    im.name = "corten-fillets";
    root.add(im);
  }

  // counts
  let triangles = 0, instances = 0;
  const used = new Set();
  root.traverse((o) => {
    if (!o.isMesh) return;
    used.add(o.material);
    const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    triangles += n * (o.isInstancedMesh ? o.count : 1);
    if (o.isInstancedMesh) instances += o.count;
  });
  root.userData.counts = { triangles, materials: used.size, instances, textures: [ribs, meadowTex].filter(Boolean).length };
  return root;
}

// The landscaped site round the building, one ring of [x, z] local metres round origin: clears the city layer's
// buildings and trees
export function quantumParkSouthWorksSite(origin = QUANTUM_PARK_SOUTH_WORKS_CENTRE) {
  const [ox, oz] = shift(origin);
  return SITE.map(([x, z]) => [x + ox, z + oz]);
}

// The computing hall, the office pavilion and the cryoplant (OSM way 1567192087, as split by the model) for the
// Development Map's `replaces`: flat closed rings [x, z, x, z, ...] of local metres round origin, the same form as
// lakeShore400BuildingFootprints(). x east, z south.
export function quantumParkSouthWorksBuildingFootprints(origin = QUANTUM_PARK_SOUTH_WORKS_CENTRE) {
  const [ox, oz] = shift(origin);
  const hall = [[HALL.u0, HALL.v0], [HALL.u1, HALL.v0], [HALL.u1, HALL.v1], [HALL.u0, HALL.v1]].map(([u, v]) => UV(u, v));
  const pav = PAV.map(([u, v]) => UV(u, v));
  const cryo = [[CRYO.x0, CRYO.z0], [CRYO.x1, CRYO.z0], [CRYO.x1, CRYO.z1], [CRYO.x0, CRYO.z1]];
  return [hall, pav, cryo].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}

// OSM's footprint, [x, z] local metres round CENTRE (for checks)
export const quantumParkSouthWorksOsmFootprint = () => OSM_FOOTPRINT.map(ll);
