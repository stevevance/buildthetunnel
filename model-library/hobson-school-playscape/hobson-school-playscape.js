// Hobson School Natural Playscape, Naperville, Illinois (proposed): the play yard of Hobson School, a parents' co-op
// school since the 1960s in a 1920s brick schoolhouse at 800 S Hobson Rd, inside the Goodrich Woods Forest Preserve. The
// concept plan turns the yard round the school into a natural playscape that flows into the woods. Standalone model (not
// in any film); built to the Development Map rules (matte materials, clean edges, centre, bbox and footprints exported).
//
// What it draws, placed by each item's spot on the labeled concept plan (private/plan-and-rendering.png), fitted to the
// school's OpenStreetMap footprint:
//   - The 1920s school (OSM way 395804323): tan brick walls, red brick quoins and band courses, a flat roof inside a
//     parapet, two chimneys and a vent, arched upper windows; an existing wooden deck with stairs on the west side and a
//     red board-and-batten lean-to shed on the north side. The Hobson School parking lot (OSM way 395804322), as context
//     (option `parking`, on by default; the Development Map turns it off). Hobson Road (OSM ways 1068861032, 1068861033,
//     1091667737; 3 then 4 lanes at an assumed 3.65 m each) and the school's driveway to it (OSM way 723174181, 6 m
//     assumed), draped on the LiDAR (option `road`, on by default; the Development Map has its own roads). v3 adds
//     Johnson Drive, Hobson Oaks Drive and the Southern DuPage Regional Trail (see STREETS); every street runs to the
//     ground's edge and is clipped there.
//   - Left yard (tan mulch): Parent Arbor, gutter barrel, counter with storage, locust water troughs, mud counter with
//     sinks, shade unit and Sand Play Gazebo in an orange sand area with a locust log border; raised bed of prairie
//     grasses, mini woods trail, Music Deck (the ring deck round a tree), Locust Log Ring, Fun Woods Gateway, peapods, log
//     balance beam, parent benches, HQ Hut, 3 swings, New Play Structure (two timber towers, bridge, ladder, green
//     slide), monkey bars, treasure shelves, rain event basin and Zen chalkboard, mosaics, tree portal, tree cookies
//     gather, woodsy counter.
//   - Right yard (lawn, rising toward the far end): Extra Hill Bump, Raised Fairy Garden, AC screening, Nest Lookout, a
//     rock-lined dry creek with two bridges to a gravel French-drain pad, mud kitchen counters, the existing red
//     playhouse, shed counter, Good Mud!, Living Willow Hut, loose part storage bins, log scramble, New Woodsy Spot,
//     Plateau Deck with a flag pole and chime wall.
//   - Houses (v4, option `context`): the five OSM buildings in the model, heights from the LiDAR (parts/houses.js).
//   - Ground (v4: x -82..120, z -132..54; v3): a woods floor on a clean 2 m grid rectangle (x -60..120, z -110..54); each surface a smooth (Chaikin-rounded) outline cut
//     into 1 m pieces only to drape it on the LiDAR, lifted 4-10 cm over the woods floor. No cell-shaped edges.
//   - Trees ringing the yard where the plan draws them, and the forest preserve beyond, where the LiDAR finds canopy.
//
// Where the numbers come from (hobson-school-playscape.md):
//   - Building footprint, parking lot: OpenStreetMap (measured). Building long axis at a bearing of 344 degrees.
//   - Ground: ISGS DuPage County 2022 LiDAR DTM, every 2 m (parts/lidar-grid.js; measured). y = 0 is the bare earth at
//     the centre (213.56 m NAVD88); the yard falls from about +0.5 m at the building's north side to -1 m (left yard) and
//     -2 m (right lawn's near end); the right lawn rises about 1.4 m toward its far end (measured).
//   - Roof: LiDAR DSM over the footprint, lower quartile 5.6-6.1 m (most returns there hit overhanging trees), so the
//     roof at 5.9 m (measured, approximate); parapet 0.6 m, chimneys, windows, bands, deck and shed from photo 5 (assumed
//     sizes).
//   - Tree heights: LiDAR canopy (first return minus bare earth) near each tree, 7-24 m (measured); crown shapes assumed.
//   - Plan placement: the plan is fitted so its school block matches the OSM footprint: plan up = bearing 344 degrees
//     (the plan's own north arrow is drawn loosely, about 30 degrees off), 0.05 m per pixel of the 2x plan crop
//     (assumed scale: the yard is then about 50 x 40 m). Every item's size comes from the plan at that scale, and every
//     height is assumed (typical play-equipment sizes). Extra Hill Bump (0.9 m) and the plateau (0.6 m) are assumed grades.
//
// Counts: printed by the builder in group.userData.counts (see hobson-school-playscape.md for the last run).
// Origin: local metres, x east, y up (0 = 213.56 m NAVD88), z south: x = (lon - lon0)*111320*cos(lat0), z = (lat0 - lat)*111070.

import { HOBSON_LIDAR as L } from "./parts/lidar-grid.js";
import { HOBSON_HOUSES } from "./parts/houses.js";

export const HOBSON_SCHOOL_PLAYSCAPE_CENTRE = [-88.12014, 41.75222];      // the school building, OSM way 395804323
const [LON0, LAT0] = HOBSON_SCHOOL_PLAYSCAPE_CENTRE;
const KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 111070;
const toLonLat = ([x, z]) => [+(LON0 + x / KX).toFixed(7), +(LAT0 - z / KZ).toFixed(7)];
const EXTENT = { x0: -82, x1: 120, z0: -132, z1: 54 };   // v4: wide enough for the five OSM houses                       // the drawn ground and forest
export const HOBSON_SCHOOL_PLAYSCAPE_BBOX = [...toLonLat([EXTENT.x0, EXTENT.z1]), ...toLonLat([EXTENT.x1, EXTENT.z0])];

// OSM footprints in local metres (from the ways' nodes, measured)
const SCHOOL = [[-6.2, -5.1], [3.5, -7.9], [6.4, 3.4], [3.3, 3.9], [4.1, 6.5], [-2.4, 8.0]];
const PARKING = [[7.9, -18.1], [-11.9, -14.8], [-15.3, -34.5], [7.4, -38.6]];

// The concept plan's pixels (the 2x crop of the plan half) to local metres: plan up = bearing 344 degrees.
const S = 0.05, U0 = 800, V0 = 360, ROT = 16 * Math.PI / 180, CR = Math.cos(ROT), SR = Math.sin(ROT);
const P = (u, v) => { const du = (u - U0) * S, dv = (v - V0) * S; return [du * CR + dv * SR, -du * SR + dv * CR]; };
const poly = (pts) => pts.map(([u, v]) => P(u, v));

// The plan's surfaces (plan pixels)
const SAND = poly([[480, 275], [625, 275], [640, 300], [640, 440], [605, 470], [600, 520], [470, 518], [462, 470], [470, 330]]);
const LEFT = poly([[430, 250], [500, 205], [690, 205], [690, 525], [905, 525], [905, 560], [940, 650], [1000, 740], [1040, 800],
  [1060, 880], [1050, 950], [950, 985], [830, 970], [700, 945], [560, 890], [460, 830], [360, 840], [280, 780], [255, 640],
  [300, 520], [380, 460], [400, 330]]);
const LAWN = poly([[910, 195], [1060, 165], [1150, 140], [1215, 100], [1270, 130], [1300, 250], [1330, 420], [1310, 620],
  [1290, 800], [1250, 880], [1170, 905], [1120, 880], [1140, 800], [1150, 700], [1120, 620], [1040, 600], [960, 570], [910, 525]]);
const OVAL = { c: P(1075, 710), a: 65 * S, b: 95 * S };                     // the French-drain gravel pad (plan axes)
const CREEK = poly([[895, 555], [910, 610], [930, 660], [955, 700], [990, 722], [1015, 728]]);
const OUTLINE = poly([[400, 180], [1000, 140], [1250, 80], [1340, 200], [1345, 880], [1200, 975], [950, 1000], [700, 960],
  [440, 875], [270, 845], [240, 620], [300, 470], [370, 300]]);

export function hobsonSchoolPlayscapeSite(origin = HOBSON_SCHOOL_PLAYSCAPE_CENTRE) {
  const [dx, dz] = offset(origin);
  return OUTLINE.map(([x, z]) => [x + dx, z + dz]);
}
export function hobsonSchoolPlayscapeBuildingFootprints() { return [SCHOOL.map(toLonLat)]; }
function offset(origin) {
  return [(LON0 - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - LAT0) * 111070];
}

const inPoly = (x, z, pts) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i], [xj, zj] = pts[j];
    if ((zi > z) !== (zj > z) && x < xi + (z - zi) * (xj - xi) / (zj - zi)) c = !c;
  }
  return c;
};
const inOval = (x, z) => { const dx = x - OVAL.c[0], dz = z - OVAL.c[1]; const u = dx * CR - dz * SR, v = dx * SR + dz * CR; return (u / OVAL.a) ** 2 + (v / OVAL.b) ** 2 < 1; };
const distLine = (x, z, pts) => {
  let d = 1e9;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i], ux = bx - ax, uz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz)));
    d = Math.min(d, Math.hypot(x - ax - t * ux, z - az - t * uz));
  }
  return d;
};

// Chaikin corner cutting (2 passes rounds the plan's hand-drawn outlines); `sharp` lists vertices kept as corners
function chaikin(pts, iters = 2, sharp = [], closed = true) {
  let P = pts.map((p, i) => ({ p, s: sharp.includes(i) || (!closed && (i === 0 || i === pts.length - 1)) }));
  for (let it = 0; it < iters; it++) {
    const out = [], n = P.length;
    for (let i = 0; i < n; i++) {
      const v = P[i];
      if (v.s) { out.push(v); continue; }
      const a = P[(i + n - 1) % n].p, b = P[(i + 1) % n].p;
      out.push({ p: [0.75 * v.p[0] + 0.25 * a[0], 0.75 * v.p[1] + 0.25 * a[1]] }, { p: [0.75 * v.p[0] + 0.25 * b[0], 0.75 * v.p[1] + 0.25 * b[1]] });
    }
    P = out;
  }
  return P.map((v) => v.p);
}
// A ribbon outline round an open polyline: width a number, or a function of the point's index
function ribbon(line, width) {
  const L = [], Rt = [];
  line.forEach((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], d = Math.hypot(dx, dz);
    const w = (typeof width === "function" ? width(p) : width) / 2, nx = -dz / d * w, nz = dx / d * w;
    L.push([p[0] + nx, p[1] + nz]); Rt.push([p[0] - nx, p[1] - nz]);
  });
  return [...L, ...Rt.reverse()];
}
// Streets from OSM (local metres, each run past the model's edge; the builder clips them to the ground's rectangle).
// Widths: OSM has lanes but no width tags, so 3.65 m a lane (assumed); residential streets as noted (assumed).
const lanes = (n) => n * 3.65;
const STREETS = [
  // Hobson Road, secondary: ways 1068861031 (2 lanes), 1068861032 (3), 1068861033 and 1091667737 (4), 1068861034 (5)
  { line: [[-155.0, -17.9], [-117.4, -27.6], [-88.0, -34.6], [-63.2, -40.5], [-13.3, -52.4], [-6.4, -54.1], [12.4, -58.5],
    [33.2, -63.2], [41.0, -65.0], [107.1, -80.0], [118.1, -82.5], [172.3, -94.6]], mat: "asphalt", lift: 0.08,
    width: ([x]) => lanes(x < -88 ? 2 + Math.max(0, (x + 98) / 10) : x < 12 ? 3 : x < 107 ? 3 + Math.min(1, (x - 2) / 10) : 4 + Math.min(1, (x - 107) / 10)) },
  // Johnson Drive, residential: the divided entry (ways 878972137 and 878972138, one way each, 5.5 m assumed), then way
  // 22106986 (2 lanes, 9 m assumed) north
  { line: [[33.2, -63.2], [30.4, -75.3], [25.1, -101.1], [27.6, -103.8]], mat: "asphalt", lift: 0.06, width: 5.5 },
  { line: [[41.0, -65.0], [37.4, -77.5], [30.9, -101.5], [27.6, -103.8]], mat: "asphalt", lift: 0.06, width: 5.5 },
  { line: [[27.6, -103.8], [23.3, -126.1], [22.4, -134.5]], mat: "asphalt", lift: 0.06, width: 9.0 },
  // Hobson Oaks Drive, residential, lanes=1: ways 1089944021 and 1089944022 (one way each, 6 m assumed), then 22108183 south
  { line: [[107.1, -80.0], [110.3, -66.9], [113.7, -53.2], [118.8, -48.2]], mat: "asphalt", lift: 0.06, width: 6.0 },
  { line: [[118.8, -48.2], [122.1, -53.6], [120.1, -65.2], [119.5, -68.9], [118.1, -82.5]], mat: "asphalt", lift: 0.06, width: 6.0 },
  { line: [[118.8, -48.2], [122.2, -26.5], [122.7, -15.3], [123.2, -11.8]], mat: "asphalt", lift: 0.06, width: 7.3 },
  // Southern DuPage Regional Trail, cycleway: ways 1091667735 and 1091667736, 3 m (assumed)
  { line: [[125.5, -70.3], [119.5, -68.9], [110.3, -66.9], [105.1, -65.7], [31.1, -49.3], [1.7, -40.9], [-4.0, -39.5], [-8.4, -38.5],
    [-25.3, -35.8], [-65.6, -29.6]], mat: "trail", lift: 0.07, width: 3.0 },
  // the school's driveway, way 723174181 (service; joins Hobson Road at node 6783097825), 6 m (assumed)
  { line: [[-6.4, -54.1], [-4.9, -43.6], [-4.0, -39.5], [1.2, -16.6]], mat: "asphalt", lift: 0.05, width: 6.0, driveway: true },
];


// Ground: the LiDAR bare earth, plus the plan's two designed grades (assumed)
const grid = (arr, scale, x, z) => {
  const fx = Math.max(0, Math.min(L.nx - 1.001, (x - L.x0) / L.step)), fz = Math.max(0, Math.min(L.nz - 1.001, (z - L.z0) / L.step));
  const i = Math.floor(fx), j = Math.floor(fz), a = fx - i, b = fz - j, n = L.nx;
  return (arr[j * n + i] * (1 - a) * (1 - b) + arr[j * n + i + 1] * a * (1 - b) + arr[(j + 1) * n + i] * (1 - a) * b + arr[(j + 1) * n + i + 1] * a * b) * scale;
};
const HILL = P(985, 275), PLATEAU = P(1150, 162);
const H = (x, z) => grid(L.ground_cm, 0.01, x, z)
  + 0.9 * Math.exp(-((x - HILL[0]) ** 2 + (z - HILL[1]) ** 2) / 4.5)
  + 0.6 * Math.exp(-((((x - PLATEAU[0]) ** 2 + (z - PLATEAU[1]) ** 2) / 9) ** 2));
const canopyMax = (x, z, r) => {
  let m = 0;
  for (let dz = -r; dz <= r; dz += 1) for (let dx = -r; dx <= r; dx += 1) m = Math.max(m, grid(L.canopy_dm, 0.1, x + dx, z + dz));
  return m;
};

function rng(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function buildHobsonSchoolPlayscape({ THREE, origin = HOBSON_SCHOOL_PLAYSCAPE_CENTRE, parking = true, road = true, context = true, forest = true, seed = 1923 } = {}) {
  const t0 = typeof performance !== "undefined" ? performance.now() : 0;
  const V3 = THREE.Vector3, M4 = THREE.Matrix4, Q = THREE.Quaternion, YAX = new V3(0, 1, 0), ONE = new V3(1, 1, 1);
  const group = new THREE.Group();
  group.name = "hobson-school-playscape";
  const [ox, oz] = offset(origin);
  group.position.set(ox, 0, oz);

  // One matte material per look
  const COLORS = {
    forestFloor: 0x6f5a3e, mulch: 0xc9a77c, sand: 0xe8a548, lawn: 0x7fc24a, gravel: 0xa9a6b8, asphalt: 0x55565a,
    creekBed: 0x8d97a3, stone: 0x8e9aa6, timber: 0xc79a62, deck: 0x8a5a36, log: 0x7a6650, cedar: 0x9b5b34,
    red: 0xa8302a, white: 0xf2efe6, greenSteel: 0x2f7d4a, slide: 0x3cb043, brickTan: 0xc9ab7d, brickRed: 0x9a4a32,
    roof: 0x4a4744, glass: 0x2c3540, roofGrey: 0x8f9093, sail: 0x4fae5c, bark: 0x5b4636, leafA: 0x3f8f3a, leafB: 0x5aa83f,
    leafC: 0x2f7438, willow: 0x8ab24a, steel: 0x8c9196, chalk: 0x2f3b36, prairie: 0xb9b06a, flag: 0xf2c230,
    barrel: 0x3a8fd0, trail: 0xbfb39a, houseA: 0xd8cfbd, houseB: 0xa7b2b8, houseRoof: 0x5a524c, plant: 0x4fbf5a, mosaic: 0x3fb3a8, rubber: 0x2a2a2a, mud: 0x5a4330,
  };
  const MAT = {};
  for (const [name, color] of Object.entries(COLORS)) MAT[name] = new THREE.MeshStandardMaterial({ name, color, roughness: 0.9, metalness: 0 });
  MAT.steel.roughness = 0.6; MAT.steel.metalness = 0.2; MAT.greenSteel.roughness = 0.6; MAT.glass.roughness = 0.5;

  const buckets = {};
  const push = (name, geo) => {
    if (!MAT[name]) throw new Error("no material " + name);
    for (const k of Object.keys(geo.attributes)) if (k !== "position" && k !== "normal") geo.deleteAttribute(k);
    (buckets[name] ||= []).push(geo);
  };

  // A frame: local coordinates on the ground at (x, z), turned by ry (ROT lines its x up with the plan's right)
  const frame = (x, z, ry = ROT, y = H(x, z)) => {
    const F = new M4().compose(new V3(x, y, z), new Q().setFromAxisAngle(YAX, ry), ONE);
    const put = (name, geo, pos, quat = new Q(), scale = ONE) => { geo.applyMatrix4(F.clone().multiply(new M4().compose(new V3(...pos), quat, scale))); push(name, geo); };
    const f = {
      y, put,
      box: (name, w, h, d, lx, ly, lz, ry2 = 0) => put(name, new THREE.BoxGeometry(w, h, d), [lx, ly + h / 2, lz], new Q().setFromAxisAngle(YAX, ry2)),
      cyl: (name, r, h, lx, ly, lz, seg = 8, r2 = r) => put(name, new THREE.CylinderGeometry(r, r2, h, seg), [lx, ly + h / 2, lz]),
      bar: (name, r, a, b, seg = 6) => {
        const A = new V3(...a), B = new V3(...b), d = B.clone().sub(A), len = d.length();
        put(name, new THREE.CylinderGeometry(r, r, len, seg), A.clone().add(B).multiplyScalar(0.5).toArray(), new Q().setFromUnitVectors(YAX, d.normalize()));
      },
      plank: (name, w, t, a, b) => {   // a board of width w and thickness t from a to b (its width horizontal)
        const A = new V3(...a), B = new V3(...b), d = B.clone().sub(A), len = d.length();
        const yaw = Math.atan2(-d.z, d.x), pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
        put(name, new THREE.BoxGeometry(len, t, w), A.clone().add(B).multiplyScalar(0.5).toArray(), new Q().setFromEuler(new THREE.Euler(0, yaw, pitch, "YZX")));
      },
    };
    return f;
  };
  const W = frame(0, 0, 0, 0);   // world coordinates
  const at = (u, v, ry = ROT, dy = 0) => { const [x, z] = P(u, v); return frame(x, z, ry, H(x, z) + dy); };
  const logOnGround = (a, b, r = 0.18, lift = 0) => W.bar("log", r, [a[0], H(...a) + r + lift, a[1]], [b[0], H(...b) + r + lift, b[1]], 7);
  const logsAlong = (pts, r, piece = 1.6, gap = 0.12, lift = 0) => {
    for (let i = 1; i < pts.length; i++) {
      const [ax, az] = pts[i - 1], [bx, bz] = pts[i], len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / piece));
      for (let k = 0; k < n; k++) {
        const t1 = k / n + gap / len / 2, t2 = (k + 1) / n - gap / len / 2;
        logOnGround([ax + (bx - ax) * t1, az + (bz - az) * t1], [ax + (bx - ax) * t2, az + (bz - az) * t2], r, lift);
      }
    }
  };
  const instances = [];
  const inst = (name, geo, list) => instances.push({ name, geo, list });
  const R = rng(seed);

  // ---- Ground -------------------------------------------------------------------------------------------------
  // The woods floor: a clean 1 m grid over the whole rectangle. Each yard surface, the parking lot, the driveway and
  // Hobson Road: a smooth outline (Chaikin-rounded where the plan curves), cut into 1 m squares only to drape it on the
  // LiDAR ground (each piece triangulated, every vertex at the ground's height), lifted a few cm over the woods floor.
  const meshCells = (cells, step, lift) => {   // cells: [i, j] on a grid of `step`; returns an indexed BufferGeometry
    const idx = new Map(), pos = [], index = [];
    const vert = (i, j) => { const k = i + "," + j; if (!idx.has(k)) { const x = i * step, z = j * step; idx.set(k, pos.length / 3); pos.push(x, H(x, z) + lift, z); } return idx.get(k); };
    for (const [i, j] of cells) { const a = vert(i, j), b = vert(i + 1, j), c = vert(i + 1, j + 1), d = vert(i, j + 1); index.push(a, d, b, b, d, c); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(index); g.computeVertexNormals();
    return g;
  };
  const clipBox = (pts, x0, z0, x1, z1) => {   // Sutherland-Hodgman: the polygon cut to one grid square
    let out = pts;
    for (const [inside, cut] of [
      [(p) => p[0] >= x0, (a, b) => [x0, a[1] + (b[1] - a[1]) * (x0 - a[0]) / (b[0] - a[0])]],
      [(p) => p[0] <= x1, (a, b) => [x1, a[1] + (b[1] - a[1]) * (x1 - a[0]) / (b[0] - a[0])]],
      [(p) => p[1] >= z0, (a, b) => [a[0] + (b[0] - a[0]) * (z0 - a[1]) / (b[1] - a[1]), z0]],
      [(p) => p[1] <= z1, (a, b) => [a[0] + (b[0] - a[0]) * (z1 - a[1]) / (b[1] - a[1]), z1]]]) {
      const src = out; out = [];
      for (let i = 0; i < src.length; i++) {
        const a = src[(i + src.length - 1) % src.length], b = src[i], ia = inside(a), ib = inside(b);
        if (ib) { if (!ia) out.push(cut(a, b)); out.push(b); } else if (ia) out.push(cut(a, b));
      }
      if (!out.length) return out;
    }
    return out.filter((p, i) => { const q = out[(i + out.length - 1) % out.length]; return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) > 1e-6; });
  };
  const drape = (pts, lift, step = 1) => {
    const vmap = new Map(), pos = [], index = [];
    const V = (x, z) => { const k = Math.round(x * 1000) + "," + Math.round(z * 1000); let i = vmap.get(k); if (i === undefined) { i = pos.length / 3; vmap.set(k, i); pos.push(x, H(x, z) + lift, z); } return i; };
    const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
    for (let z = Math.floor(Math.min(...zs) / step) * step; z < Math.max(...zs); z += step) for (let x = Math.floor(Math.min(...xs) / step) * step; x < Math.max(...xs); x += step) {
      const piece = clipBox(pts, x, z, x + step, z + step);
      if (piece.length < 3) continue;
      for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(piece.map(([px, pz]) => new THREE.Vector2(px, pz)), [])) {
        const A = piece[a], B = piece[b], C = piece[c], up = (B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]);
        if (Math.abs(up) < 1e-9) continue;
        if (up > 0) index.push(V(...A), V(...B), V(...C)); else index.push(V(...A), V(...C), V(...B));
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(index); g.computeVertexNormals();
    return g;
  };
  {
    const cells = [];   // 2 m squares, on the LiDAR grid's own nodes
    for (let j = EXTENT.z0 / 2; j < EXTENT.z1 / 2; j++) for (let i = EXTENT.x0 / 2; i < EXTENT.x1 / 2; i++) cells.push([i, j]);
    push("forestFloor", meshCells(cells, 2, 0));
    push("mulch", drape(chaikin(LEFT, 2, [2, 3, 4]), 0.04));
    push("lawn", drape(chaikin(LAWN, 2, [0, 17]), 0.06));
    push("sand", drape(chaikin(SAND, 2), 0.08));
    const oval = []; for (let k = 0; k < 40; k++) { const t = k * Math.PI / 20, u = OVAL.a * Math.cos(t), v = OVAL.b * Math.sin(t); oval.push([OVAL.c[0] + u * CR + v * SR, OVAL.c[1] - u * SR + v * CR]); }
    push("gravel", drape(oval, 0.08));
    push("creekBed", drape(ribbon(chaikin(CREEK, 2, [], false), 1.2), 0.1));
    if (parking) push("asphalt", drape(PARKING, 0.04));
    for (const st of STREETS) {
      if (!road && !st.driveway) continue;
      const outline = clipBox(ribbon(chaikin(st.line, 2, [], false), st.width), EXTENT.x0, EXTENT.z0, EXTENT.x1, EXTENT.z1);
      if (outline.length >= 3) push(st.mat, drape(outline, st.lift));
    }
  }

  // ---- The school (OSM footprint; roof from the LiDAR; the rest from photo 5) -------------------------------------
  {
    const base = Math.min(...SCHOOL.map(([x, z]) => H(x, z))) - 0.15, ROOF = 5.9, TOP = 6.5;
    const n = SCHOOL.length;
    for (let i = 0; i < n; i++) {
      const [ax, az] = SCHOOL[i], [bx, bz] = SCHOOL[(i + 1) % n], len = Math.hypot(bx - ax, bz - az);
      const ux = (bx - ax) / len, uz = (bz - az) / len, nx = uz, nz = -ux;      // outward normal (the ring runs clockwise on the map)
      const yaw = Math.atan2(-uz, ux), mx = (ax + bx) / 2, mz = (az + bz) / 2;
      const f = frame(mx, mz, yaw, 0);   // local x along the wall, local -z outward... (z = -normal)
      const out = (nx * Math.sin(yaw) + nz * Math.cos(yaw)) > 0 ? 1 : -1;      // which local z points out
      f.box("brickTan", len, TOP - base, 0.3, 0, base, -0.15 * out);
      for (const y of [0.75, 2.95]) f.box("brickRed", len + 0.12, 0.22, 0.06, 0, y, 0.03 * out);
      f.box("brickRed", len + 0.12, 0.35, 0.08, 0, ROOF - 0.45, 0.04 * out);
      f.box("white", len + 0.1, 0.08, 0.42, 0, TOP, -0.15 * out);           // parapet coping
      const nw = Math.floor(len / 2.4);
      for (let k = 0; k < nw; k++) {
        const lx = -len / 2 + (k + 0.5) * len / nw;
        if (len < 4 && k > 0) continue;
        f.box("white", 1.05, 1.55, 0.05, lx, 0.95, 0.02 * out);
        f.box("glass", 0.85, 1.4, 0.05, lx, 1.02, 0.04 * out);
        f.box("white", 1.05, 1.45, 0.05, lx, 3.3, 0.02 * out);
        f.box("glass", 0.85, 1.35, 0.05, lx, 3.35, 0.04 * out);
        const arch = new THREE.CylinderGeometry(0.52, 0.52, 0.06, 10, 1, false, -Math.PI / 2, Math.PI);
        f.put("brickRed", arch, [lx, 4.75, 0.03 * out], new Q().setFromAxisAngle(new V3(1, 0, 0), Math.PI / 2));
      }
    }
    for (const [x, z] of SCHOOL) frame(x, z, -ROT, 0).box("brickRed", 0.62, TOP - base, 0.62, 0, base, 0);
    const shape = new THREE.Shape(SCHOOL.map(([x, z]) => new THREE.Vector2(x, -z)));
    const roof = new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false });
    roof.rotateX(-Math.PI / 2); roof.translate(0, ROOF, 0); push("roof", roof);
    const b = frame(0, 0, -ROT, 0);
    b.box("brickRed", 0.8, 1.7, 0.8, -2.2, ROOF, -4.2); b.box("brickRed", 0.8, 1.4, 0.8, 1.8, ROOF, 3.6);
    b.cyl("steel", 0.3, 0.8, 0.6, ROOF, 0.2, 10);
    // the existing wooden deck and stair, west side near the north corner (photos 2 and 5; sizes assumed)
    const wx = -5.3, wz = -2.0, dk = frame(wx - 1.5 * 0.96, wz + 1.5 * 0.278, -ROT, 0), dy = 1.1, gy = H(wx - 1.4, wz);
    dk.box("deck", 2.6, 0.12, 2.6, 0, dy, 0);
    for (const [px, pz] of [[-1.2, -1.2], [-1.2, 1.2], [1.2, -1.2], [1.2, 1.2]]) dk.box("deck", 0.12, dy + 1.0 - gy, 0.12, px, gy, pz);
    for (const [a, b2] of [[[-1.25, -1.25], [-1.25, 1.25]], [[-1.25, -1.25], [1.25, -1.25]]]) dk.plank("deck", 0.08, 0.08, [a[0], dy + 1.0, a[1]], [b2[0], dy + 1.0, b2[1]]);
    for (let s = 0; s < 6; s++) dk.box("deck", 1.0, 0.06, 0.3, -0.4, dy - (s + 1) * (dy - gy) / 6, 1.45 + s * 0.28);
    // the red board-and-batten lean-to shed on the north wall (photo 5; placed where the plan has nothing; assumed)
    const sh = frame(-1.4 - 1.0 * 0.276, -6.5 - 1.0 * 0.961, -ROT, 0), sy = H(-1.4, -7.6);
    sh.box("red", 3.6, 2.2, 1.9, 0, sy, 0);
    sh.plank("roofGrey", 2.3, 0.08, [-1.95, sy + 2.25, 0], [1.95, sy + 2.25, 0]);
    for (let k = 0; k < 9; k++) sh.box("red", 0.06, 2.2, 0.03, -1.6 + k * 0.4, sy, -0.97);
    sh.box("white", 1.2, 1.9, 0.04, 0.6, sy, -0.97);
  }

  // ---- Left yard --------------------------------------------------------------------------------------------------
  { // Parent Arbor (plan u 500-690, v 200-265): a 9.5 x 3.2 m timber pergola
    const f = at(595, 232);
    for (const x of [-4.6, -2.3, 0, 2.3, 4.6]) for (const z of [-1.45, 1.45]) f.box("timber", 0.16, 2.6, 0.16, x, -0.1, z);
    for (const z of [-1.45, 1.45]) f.box("timber", 9.8, 0.26, 0.16, 0, 2.5, z);
    for (let k = 0; k < 17; k++) f.box("timber", 0.07, 0.18, 3.7, -4.8 + k * 0.6, 2.76, 0);
    for (const x of [-3.4, -1.1, 1.1, 3.4]) f.box("timber", 1.6, 0.06, 0.45, x, 0.42, -1.0);   // benches under it
  }
  at(505, 290).cyl("barrel", 0.33, 0.9, 0, 0, 0, 12);                                      // gutter barrel
  { const f = at(478, 330); f.box("timber", 0.7, 0.85, 2.6, 0, 0, 0); f.box("deck", 0.8, 0.05, 2.7, 0, 0.85, 0); }   // counter with storage
  for (const [a, b] of [[[525, 300], [590, 322]], [[540, 335], [600, 352]]]) {             // locust water troughs on short legs
    const A = P(...a), B = P(...b);
    logOnGround(A, B, 0.22, 0.3);
    for (const p of [A, B]) W.box("log", 0.12, 0.35, 0.12, p[0], H(...p), p[1]);
  }
  { // mud counter with sinks along the sand's east edge (u 628-648, v 280-440)
    const f = at(638, 360);
    f.box("timber", 0.7, 0.85, 7.8, 0, -0.05, 0); f.box("deck", 0.8, 0.05, 7.9, 0, 0.8, 0);
    for (const z of [-2.6, 0, 2.6]) f.cyl("steel", 0.22, 0.06, 0, 0.83, z, 12);
  }
  { // shade unit: a square sail on a green steel post
    const f = at(605, 395, ROT + Math.PI / 4);
    f.cyl("greenSteel", 0.07, 2.8, 0, 0, 0, 8);
    f.put("sail", new THREE.BoxGeometry(3.0, 0.03, 3.0), [0, 2.8, 0], new Q().setFromEuler(new THREE.Euler(0.12, 0, 0.08)));
  }
  { // Sand Play Gazebo: octagonal timber gazebo, cedar roof
    const f = at(530, 428, ROT + Math.PI / 8);
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; f.box("timber", 0.14, 2.3, 0.14, 2.0 * Math.cos(a), 0, 2.0 * Math.sin(a)); }
    f.put("cedar", new THREE.ConeGeometry(2.7, 1.3, 8), [0, 2.95, 0], new Q().setFromAxisAngle(YAX, Math.PI / 8));
    f.cyl("timber", 2.15, 0.12, 0, 2.25, 0, 8);
    f.cyl("deck", 0.9, 0.5, 0, 0, 0, 8);                                                   // a round sand table inside
  }
  logsAlong(poly([[462, 470], [470, 518], [600, 520], [605, 470], [640, 440]]), 0.16, 1.5);   // locust log border
  logsAlong(poly([[470, 330], [462, 470]]), 0.16, 1.5);
  { // raised bed of prairie grasses (u 480-570, v 490-512)
    const f = at(525, 500); f.box("timber", 4.4, 0.45, 1.0, 0, -0.05, 0);
    for (let k = 0; k < 9; k++) f.put("prairie", new THREE.ConeGeometry(0.28, 0.8, 6), [-2 + k * 0.5, 0.8, (k % 2 ? 0.2 : -0.2)]);
  }
  { // mini woods trail: stepping stones
    const pts = poly([[330, 330], [390, 400], [440, 450], [470, 478]]), list = [];
    for (let i = 1; i < pts.length; i++) {
      const [ax, az] = pts[i - 1], [bx, bz] = pts[i], n = Math.round(Math.hypot(bx - ax, bz - az) / 1.0);
      for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * k / n + (R() - 0.5) * 0.4, z = az + (bz - az) * k / n + (R() - 0.5) * 0.4; list.push([x, H(x, z) + 0.04, z, 0.28 + R() * 0.12, 1, 0.28 + R() * 0.12, R() * 6]); }
    }
    inst("stone", new THREE.CylinderGeometry(1, 1, 0.12, 8), list);
  }
  { // Music Deck: the ring deck round a tree (photo 3)
    const ring = new THREE.LatheGeometry([new THREE.Vector2(0.45, 0), new THREE.Vector2(2.2, 0), new THREE.Vector2(2.2, 0.25), new THREE.Vector2(0.45, 0.25), new THREE.Vector2(0.45, 0)], 28);
    at(450, 550).put("deck", ring, [0, 0, 0]);
  }
  { // Locust Log Ring: six logs round a stone fire ring
    const f = at(400, 705, ROT);
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, b = (k + 1) * Math.PI / 3, r = 2.3; f.bar("log", 0.22, [r * Math.cos(a), 0.2, r * Math.sin(a)], [r * Math.cos(b), 0.2, r * Math.sin(b)], 7); }
    f.cyl("stone", 0.6, 0.3, 0, -0.05, 0, 10);
  }
  { // Fun Woods Gateway: two upright locust logs and a lintel
    const f = at(320, 748, ROT + 1.2);
    f.cyl("log", 0.17, 2.5, -1.0, -0.1, 0, 7); f.cyl("log", 0.17, 2.5, 1.0, -0.1, 0, 7);
    f.bar("log", 0.15, [-1.3, 2.4, 0], [1.3, 2.4, 0], 7);
  }
  { // peapods: three green pods to sit in
    const f = at(425, 790);
    for (const [x, z, a] of [[-0.9, 0, 0.3], [0.3, -0.5, 1.1], [0.8, 0.7, 2.0]]) f.put("plant", new THREE.SphereGeometry(1, 10, 6), [x, 0.25, z], new Q().setFromAxisAngle(YAX, a), new V3(0.9, 0.35, 0.4));
  }
  logsAlong(poly([[455, 790], [510, 828], [560, 850], [640, 862], [700, 880], [780, 902], [840, 915]]), 0.17, 1.8, 0.1, 0.12);   // log balance beam
  for (const [u, v, a] of [[330, 600, 1.3], [650, 868, 0.3]]) {                           // parent benches
    const f = at(u, v, ROT + a);
    f.box("timber", 1.8, 0.06, 0.45, 0, 0.42, 0); f.box("timber", 1.8, 0.4, 0.05, 0, 0.5, -0.22);
    for (const x of [-0.75, 0.75]) f.box("deck", 0.08, 0.42, 0.42, x, 0, 0);
  }
  { // HQ Hut (u 590-745, v 600-670): open timber shelter with a gable roof and a table
    const f = at(668, 635);
    for (const x of [-3.6, 0, 3.6]) for (const z of [-1.6, 1.6]) f.box("timber", 0.18, 2.4, 0.18, x, -0.1, z);
    for (const z of [-1.6, 1.6]) f.box("timber", 7.6, 0.22, 0.18, 0, 2.3, z);
    for (const s of [-1, 1]) f.put("cedar", new THREE.BoxGeometry(8.2, 0.1, 2.25), [0, 2.95, s * 0.95], new Q().setFromAxisAngle(new V3(1, 0, 0), s * 0.55));
    f.box("timber", 2.4, 0.06, 0.9, 0, 0.72, 0);
    for (const x of [-1, 1]) f.box("timber", 0.08, 0.72, 0.8, x, 0, 0);
    for (const z of [-0.75, 0.75]) f.box("timber", 2.4, 0.05, 0.3, 0, 0.42, z);
  }
  { // 3 swings (u 500-655, v 720-780): green steel A-frames, one beam
    const f = at(578, 750);
    for (const x of [-3.7, 0, 3.7]) for (const s of [-1, 1]) f.bar("greenSteel", 0.05, [x, 0, s * 1.2], [x, 2.5, 0]);
    f.bar("greenSteel", 0.06, [-3.8, 2.5, 0], [3.8, 2.5, 0]);
    for (const x of [-2.4, -1.2, 1.85]) {
      for (const s of [-0.22, 0.22]) f.bar("steel", 0.015, [x + s, 2.48, 0], [x + s, 0.48, 0], 4);
      f.box("rubber", 0.5, 0.04, 0.22, x, 0.45, 0);
    }
  }
  { // New Play Structure (u 700-800, v 690-840): two timber towers, a bridge, a ladder, a green slide
    const f = at(740, 765);
    const tower = (cz, deck, roofed) => {
      for (const x of [-1.1, 1.1]) for (const z of [-1.1, 1.1]) f.box("timber", 0.14, roofed ? 3.2 : deck + 1.0, 0.14, x, -0.1, cz + z);
      f.box("deck", 2.35, 0.1, 2.35, 0, deck, cz);
      for (const [x, z, w, d] of [[-1.1, 0, 0.06, 2.2], [1.1, 0, 0.06, 2.2]]) f.box("timber", w, 0.1, d, x, deck + 0.9, cz + z);
      if (roofed) for (const s of [-1, 1]) f.put("cedar", new THREE.BoxGeometry(2.8, 0.08, 1.6), [s * 0.62, 3.45, cz], new Q().setFromAxisAngle(new V3(0, 0, 1), -s * 0.6));
    };
    tower(-2.65, 1.5, true); tower(2.5, 1.2, false);
    f.plank("timber", 0.9, 0.08, [0, 1.55, -1.5], [0, 1.25, 1.35]);
    for (const x of [-0.45, 0.45]) f.plank("timber", 0.05, 0.08, [x, 2.4, -1.5], [x, 2.1, 1.35]);
    for (const s of [-0.3, 0.3]) f.bar("timber", 0.05, [1.2, 1.55, -2.65 + s], [2.6, -0.05, -2.65 + s]);      // ladder up to tower A
    for (let k = 1; k < 5; k++) f.bar("timber", 0.03, [1.2 + k * 0.28, 1.55 - k * 0.32, -2.95], [1.2 + k * 0.28, 1.55 - k * 0.32, -2.35]);
    f.plank("slide", 0.6, 0.06, [1.2, 1.25, 2.5], [3.9, 0.25, 2.5]);                            // the slide and its sides
    for (const s of [-0.32, 0.32]) f.plank("slide", 0.04, 0.3, [1.2, 1.38, 2.5 + s], [3.9, 0.38, 2.5 + s]);
  }
  { // monkey bars (u 840, v 635-700)
    const f = at(842, 668);
    for (const x of [-0.35, 0.35]) { f.bar("steel", 0.04, [x, 2.1, -1.65], [x, 2.1, 1.65]); for (const z of [-1.65, 1.65]) f.bar("steel", 0.045, [x, 0, z], [x, 2.1, z]); }
    for (let k = 0; k < 9; k++) f.bar("steel", 0.02, [-0.35, 2.1, -1.4 + k * 0.35], [0.35, 2.1, -1.4 + k * 0.35], 4);
  }
  { // treasure shelves against the building's south wall
    const f = at(785, 548);
    f.box("timber", 2.2, 1.2, 0.05, 0, 0, -0.2);
    for (const x of [-1.08, 1.08]) f.box("timber", 0.05, 1.2, 0.42, x, 0, 0);
    for (const y of [0.05, 0.42, 0.8, 1.17]) f.box("timber", 2.2, 0.04, 0.42, 0, y, 0);
  }
  { const f = at(872, 540); f.box("chalk", 1.8, 1.0, 0.05, 0, 0.5, 0); for (const x of [-0.95, 0.95]) f.box("timber", 0.08, 1.7, 0.08, x, 0, 0); }   // Zen chalkboard
  at(830, 540).cyl("stone", 0.55, 0.25, 0, -0.02, 0, 10, 0.65);                           // rain event basin
  { const f = at(655, 505); f.box("mosaic", 1.4, 0.9, 0.06, 0, 0.5, 0); for (const x of [-0.75, 0.75]) f.box("timber", 0.08, 1.45, 0.08, x, 0, 0); }   // mosaics
  { // tree portal: two willow arches
    const f = at(905, 845, ROT + 0.6);
    for (const z of [-0.4, 0.4]) f.put("log", new THREE.TorusGeometry(1.05, 0.08, 5, 12, Math.PI), [0, 0, z]);
  }
  { // tree cookies gather: log slices to sit and step on
    const list = [];
    for (let k = 0; k < 18; k++) { const [x, z] = P(850 + R() * 110, 862 + R() * 80); const h = 0.1 + R() * 0.3; list.push([x, H(x, z) - 0.02, z, 0.18 + R() * 0.14, h, 0.18 + R() * 0.14, R() * 6]); }
    inst("timber", new THREE.CylinderGeometry(1, 1, 1, 9).translate(0, 0.5, 0), list);
  }
  { const f = at(985, 935, ROT - 0.4); f.box("timber", 1.8, 0.8, 0.6, 0, -0.05, 0); f.box("deck", 1.9, 0.05, 0.7, 0, 0.75, 0); }   // woodsy counter

  // ---- Right yard -------------------------------------------------------------------------------------------------
  { // Raised Fairy Garden along the building's east wall (u 912-945, v 200-505), with tiny houses
    const f = at(928, 352);
    f.box("timber", 1.6, 0.5, 15.2, 0, -0.1, 0);
    for (let k = 0; k < 12; k++) f.put("plant", new THREE.IcosahedronGeometry(0.32 + R() * 0.15, 0), [(R() - 0.5) * 0.9, 0.55, -7 + k * 1.25]);
    for (const z of [-4.5, 0.8, 5.2]) { f.box("red", 0.3, 0.28, 0.3, 0.2, 0.4, z); f.put("roofGrey", new THREE.ConeGeometry(0.26, 0.22, 4), [0.2, 0.79, z], new Q().setFromAxisAngle(YAX, Math.PI / 4)); }
  }
  { // AC screening: a timber trellis
    const f = at(958, 432);
    for (const z of [-1.7, 0, 1.7]) f.box("timber", 0.1, 1.9, 0.1, 0, -0.05, z);
    for (let k = 0; k < 6; k++) f.box("timber", 0.04, 0.05, 3.5, 0, 0.3 + k * 0.3, 0);
    for (let k = 0; k < 10; k++) f.box("timber", 0.04, 1.8, 0.04, 0.03, 0, -1.6 + k * 0.36);
  }
  { // Nest Lookout: a small platform with a woven nest rim
    const f = at(948, 522);
    for (const x of [-0.7, 0.7]) for (const z of [-0.7, 0.7]) f.box("timber", 0.12, 1.2, 0.12, x, -0.1, z);
    f.cyl("deck", 0.95, 0.1, 0, 1.1, 0, 12);
    f.put("log", new THREE.TorusGeometry(0.95, 0.16, 6, 16), [0, 1.35, 0], new Q().setFromAxisAngle(new V3(1, 0, 0), Math.PI / 2));
  }
  { // the dry creek: rocks along both banks and in the bed
    const list = [];
    for (let i = 1; i < CREEK.length; i++) {
      const [ax, az] = CREEK[i - 1], [bx, bz] = CREEK[i], len = Math.hypot(bx - ax, bz - az), n = Math.round(len / 0.4), nx = -(bz - az) / len, nz = (bx - ax) / len;
      for (let k = 0; k < n; k++) for (const s of [-0.65, 0.65, (R() - 0.5) * 0.6]) {
        const x = ax + (bx - ax) * k / n + nx * s, z = az + (bz - az) * k / n + nz * s, r = 0.14 + R() * 0.14;
        list.push([x, H(x, z) + r * 0.3, z, r, r * 0.7, r * 1.1, R() * 6]);
      }
    }
    inst("stone", new THREE.IcosahedronGeometry(1, 0), list);
  }
  const bridge = (u, v, i) => { // a small plank bridge across the creek at plan (u, v); i = the creek segment it crosses
    const [ax, az] = CREEK[i], [bx, bz] = CREEK[i + 1], [x, z] = P(u, v);
    const f = frame(x, z, Math.atan2(-(bz - az), bx - ax) + Math.PI / 2, H(x, z));
    f.plank("timber", 1.0, 0.08, [-1.4, 0.05, 0], [0, 0.32, 0]); f.plank("timber", 1.0, 0.08, [0, 0.32, 0], [1.4, 0.05, 0]);
    for (const s of [-0.5, 0.5]) { f.plank("timber", 0.06, 0.06, [-1.3, 0.9, s], [1.3, 0.9, s]); for (const x2 of [-1.2, 0, 1.2]) f.box("timber", 0.07, 0.9, 0.07, x2, 0, s); }
  };
  bridge(915, 625, 1); bridge(992, 722, 4);
  { // mud kitchen counters at the gravel pad's south edge
    const f = at(1075, 778, ROT - 0.2);
    f.box("timber", 2.4, 0.85, 0.6, 0, -0.05, 0); f.box("deck", 2.5, 0.05, 0.7, 0, 0.8, 0);
    f.box("timber", 0.6, 0.85, 1.6, -1.5, -0.05, -0.8); f.cyl("steel", 0.2, 0.06, 0.5, 0.82, 0, 12);
  }
  { // the existing red playhouse (photos 1 and 2): red boards, white trim, a pale roof
    const f = at(1100, 852);
    const s = new THREE.Shape([new THREE.Vector2(-1.2, 0), new THREE.Vector2(1.2, 0), new THREE.Vector2(1.2, 1.9), new THREE.Vector2(0, 2.75), new THREE.Vector2(-1.2, 1.9)]);
    const body = new THREE.ExtrudeGeometry(s, { depth: 3.0, bevelEnabled: false }); body.translate(0, 0, -1.5);
    f.put("red", body, [0, -0.1, 0], new Q().setFromAxisAngle(YAX, Math.PI / 2));
    for (const sg of [-1, 1]) f.put("roofGrey", new THREE.BoxGeometry(3.3, 0.07, 1.65), [0, 2.32, sg * 0.66], new Q().setFromAxisAngle(new V3(1, 0, 0), sg * 0.62));
    for (const [x, z] of [[-1.5, -1.2], [-1.5, 1.2], [1.5, -1.2], [1.5, 1.2]]) f.box("white", 0.1, 1.95, 0.1, x, -0.1, z);
    f.box("white", 0.05, 1.6, 0.95, 1.52, 0, 0.3); f.box("glass", 0.05, 1.45, 0.75, 1.54, 0.02, 0.3);      // door
    f.box("white", 0.05, 0.75, 0.85, 1.52, 1.0, -0.7); f.box("glass", 0.05, 0.6, 0.7, 1.54, 1.07, -0.7);  // window
  }
  { const f = at(1100, 908, ROT + 0.1); f.box("timber", 2.0, 0.8, 0.6, 0, -0.05, 0); f.box("deck", 2.1, 0.05, 0.7, 0, 0.75, 0); }   // shed counter
  { // Good Mud!: a mud pit inside a ring of stumps
    const f = at(1205, 700);
    f.cyl("mud", 1.15, 0.08, 0, -0.02, 0, 16);
    for (let k = 0; k < 7; k++) { const a = k * 2 * Math.PI / 7; f.cyl("log", 0.2, 0.3 + (k % 3) * 0.12, 1.45 * Math.cos(a), -0.05, 1.45 * Math.sin(a), 8); }
  }
  { // Living Willow Hut: five crossing willow hoops make a dome
    const f = at(1195, 752);
    for (let k = 0; k < 5; k++) f.put("willow", new THREE.TorusGeometry(1.9, 0.09, 5, 14, Math.PI), [0, -0.05, 0], new Q().setFromAxisAngle(YAX, k * Math.PI / 5));
    for (let k = 0; k < 14; k++) { const a = R() * Math.PI * 2, e = 0.25 + R() * 1.1; f.put("willow", new THREE.IcosahedronGeometry(0.28, 0), [1.85 * Math.cos(e) * Math.cos(a), 1.85 * Math.sin(e), 1.85 * Math.cos(e) * Math.sin(a)]); }
  }
  for (const [u, v] of [[1175, 822], [1198, 840], [1216, 860], [1236, 878]]) {              // loose part storage bins
    const f = at(u, v, ROT + 0.55); f.box("deck", 0.9, 0.6, 0.6, 0, -0.05, 0); f.box("greenSteel", 0.95, 0.05, 0.65, 0, 0.55, 0);
  }
  { // log scramble along the lawn's east edge: lying logs and stumps
    const pts = poly([[1195, 215], [1200, 300], [1213, 380], [1222, 470], [1235, 560], [1245, 640], [1250, 690]]);
    logsAlong(pts, 0.21, 1.9, 0.35, 0.0);
    for (let i = 1; i < pts.length; i++) {
      const [x, z] = pts[i], off = (i % 2 ? 0.7 : -0.6);
      W.cyl("log", 0.24, 0.35 + (i % 3) * 0.25, x + off * CR, H(x, z) - 0.05, z - off * SR, 8);
    }
  }
  { // New Woodsy Spot: a thicket of shrubs
    const list = [];
    for (let k = 0; k < 16; k++) { const a = R() * Math.PI * 2, r = Math.sqrt(R()); const [x, z] = P(1285 + Math.cos(a) * r * 45, 455 + Math.sin(a) * r * 105); const s = 0.6 + R() * 0.6; list.push([x, H(x, z) + s * 0.5, z, s, s * 0.85, s, R() * 6]); }
    inst("leafC", new THREE.IcosahedronGeometry(1, 1), list);
  }
  { // Plateau Deck on the hilltop, the flag pole and the chime wall
    const f = at(1150, 162);
    f.cyl("deck", 1.8, 0.35, 0, -0.1, 0, 16);
    const g = at(1213, 128, 0);
    g.cyl("steel", 0.05, 6.0, 0, -0.1, 0, 8); g.box("flag", 1.0, 0.65, 0.02, 0.52, 5.2, 0);
    const c = at(1245, 150, ROT + 1.3);
    for (const x of [-0.95, 0.95]) c.box("timber", 0.12, 2.3, 0.12, x, -0.1, 0);
    c.box("timber", 2.1, 0.14, 0.14, 0, 2.2, 0);
    for (let k = 0; k < 7; k++) { const len = 0.5 + (k % 4) * 0.15; c.cyl("steel", 0.03, len, -0.75 + k * 0.25, 2.1 - len, 0, 6); }
  }

  // ---- Houses (OSM buildings in the model other than the school; heights in parts/houses.js) --------------------
  if (context) {
    HOBSON_HOUSES.forEach((h, n) => {
      const wall = n % 2 ? "houseB" : "houseA";
      const [cx, cz, ang, Lh, Wh] = h.obb, gc = H(cx, cz), base = Math.min(...h.fp.map(([x, z]) => H(x, z))) - 0.1, eave = gc + h.eave, top = gc + h.ridge;
      const shape = new THREE.Shape(h.fp.map(([x, z]) => new THREE.Vector2(x, -z)));
      const body = new THREE.ExtrudeGeometry(shape, { depth: eave - base, bevelEnabled: false });
      body.rotateX(-Math.PI / 2); body.translate(0, base, 0); push(wall, body);
      // the roof on the footprint's oriented box, 0.4 m eaves; ridge along the longer side; hip or gable
      const long = Lh >= Wh, a = (long ? Lh : Wh) / 2 + 0.4, b = (long ? Wh : Lh) / 2 + 0.4, rise = top - eave, rh = h.roof === "hip" ? Math.max(0.2, a - b) : a;
      const c = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b]], r1 = [-rh, rise, 0], r2 = [rh, rise, 0];
      const tri = (...v) => v.flat(), roof = [], gable = [];
      roof.push(...tri(c[0], r1, r2), ...tri(c[0], r2, c[1]), ...tri(c[2], r2, r1), ...tri(c[2], r1, c[3]));
      (h.roof === "hip" ? roof : gable).push(...tri(c[1], r2, c[2]), ...tri(c[3], r1, c[0]));
      const yaw = -(ang + (long ? 0 : Math.PI / 2)), F = new M4().compose(new V3(cx, eave, cz), new Q().setFromAxisAngle(YAX, yaw), ONE);
      for (const [mat, arr] of [["houseRoof", roof], [wall, gable]]) {
        if (!arr.length) continue;
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
        g.computeVertexNormals(); g.applyMatrix4(F); push(mat, g);
      }
    });
  }

  // ---- Trees ------------------------------------------------------------------------------------------------------
  const trees = [];
  const PLAN_TREES = [[450, 248], [420, 450], [350, 548], [330, 612], [305, 700], [325, 795], [400, 790], [468, 855], [610, 905],
    [715, 925], [880, 958], [1065, 945], [1190, 932], [1270, 800], [1288, 735], [1305, 665], [1320, 595], [1345, 455], [1305, 345],
    [1255, 290], [1240, 232], [1225, 180], [1222, 125], [1010, 190], [960, 612], [860, 800], [950, 790], [470, 655], [450, 550]];
  const SMALL = [[805, 855], [830, 880], [975, 860], [1000, 885]];
  for (const [u, v] of PLAN_TREES) { const [x, z] = P(u, v); trees.push([x, z, Math.max(9, Math.min(22, canopyMax(x, z, 3)))]); }
  for (const [u, v] of SMALL) { const [x, z] = P(u, v); trees.push([x, z, 5.5 + R() * 1.5]); }
  if (forest) {
    const near = (x, z) => [[0, 0], [2.5, 0], [-2.5, 0], [0, 2.5], [0, -2.5]].some(([a, b]) => inPoly(x + a, z + b, OUTLINE) || inPoly(x + a, z + b, SCHOOL) || inPoly(x + a, z + b, PARKING) || HOBSON_HOUSES.some((h) => inPoly(x + a, z + b, h.fp)))
      || STREETS.some((st) => distLine(x, z, st.line) < (typeof st.width === "function" ? 7.5 : st.width / 2) + 2.5);
    for (let z = EXTENT.z0 + 2; z < EXTENT.z1 - 1; z += 5.5) for (let x = EXTENT.x0 + 2; x < EXTENT.x1 - 1; x += 5.5) {
      const tx = x + (R() - 0.5) * 3.5, tz = z + (R() - 0.5) * 3.5;
      if (near(tx, tz)) continue;
      const h = canopyMax(tx, tz, 2);
      if (h < 5) continue;
      trees.push([tx, tz, Math.min(24, h)]);
    }
  }
  {
    const trunks = [], crowns = [[], [], []], farTrunks = [], farCrowns = [[], [], []];   // far: beyond 55 m, cheaper shapes
    for (const [x, z, h] of trees) {
      const g = H(x, z), cr = Math.max(1.4, h * (0.17 + R() * 0.07)), tr = 0.12 + h * 0.016, k = Math.floor(R() * 3);
      const far = Math.hypot(x, z) > 55;
      (far ? farTrunks : trunks).push([x, g - 0.2, z, tr, h * 0.8, tr, R() * 6]);
      (far ? farCrowns : crowns)[k].push([x, g + h - cr * 0.8, z, cr, cr * 0.8, cr, R() * 6]);
      if (h > 11 && Math.hypot(x, z) < 55) crowns[(k + 1) % 3].push([x + (R() - 0.5) * cr, g + h - cr * 1.5, z + (R() - 0.5) * cr, cr * 0.75, cr * 0.6, cr * 0.75, R() * 6]);
    }
    inst("bark", new THREE.CylinderGeometry(0.7, 1, 1, 6).translate(0, 0.5, 0), trunks);
    ["leafA", "leafB", "leafC"].forEach((m, i) => inst(m, new THREE.IcosahedronGeometry(1, 1), crowns[i]));
    inst("bark", new THREE.CylinderGeometry(0.7, 1, 1, 5, 1, true).translate(0, 0.5, 0), farTrunks);       // 5 sides, no caps: 10 triangles
    ["leafA", "leafB", "leafC"].forEach((m, i) => inst(m, new THREE.IcosahedronGeometry(1, 0), farCrowns[i].map(([x, y, z, a, b, c, r]) => [x, y - a * 0.25, z, a * 1.45, b * 1.35, c * 1.45, r])));   // 20 triangles; wider, so the far woods read as woods
  }

  // ---- Merge: one mesh per material, then the instanced parts ---------------------------------------------------
  for (const [name, geos] of Object.entries(buckets)) {
    let nv = 0, ni = 0;
    for (const g of geos) { if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); if (!g.attributes.normal) g.computeVertexNormals(); nv += g.attributes.position.count; ni += g.index.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = new Uint32Array(ni);
    let vo = 0, io = 0;
    for (const g of geos) {
      pos.set(g.attributes.position.array, vo * 3); nor.set(g.attributes.normal.array, vo * 3);
      const ix = g.index.array; for (let i = 0; i < ix.length; i++) idx[io + i] = ix[i] + vo;
      vo += g.attributes.position.count; io += ix.length;
    }
    const m = new THREE.BufferGeometry();
    m.setAttribute("position", new THREE.BufferAttribute(pos, 3)); m.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); m.setIndex(new THREE.BufferAttribute(idx, 1));
    const mesh = new THREE.Mesh(m, MAT[name]); mesh.name = name; group.add(mesh);
  }
  const Mx = new M4(), q = new Q();
  for (const { name, geo, list } of instances) {
    if (!list.length) continue;
    for (const k of Object.keys(geo.attributes)) if (k !== "position" && k !== "normal") geo.deleteAttribute(k);
    const mesh = new THREE.InstancedMesh(geo, MAT[name], list.length); mesh.name = name + "-instances";
    list.forEach(([x, y, z, sx, sy, sz, ry], i) => mesh.setMatrixAt(i, Mx.compose(new V3(x, y, z), q.setFromAxisAngle(YAX, ry), new V3(sx, sy, sz))));
    mesh.instanceMatrix.needsUpdate = true; mesh.computeBoundingSphere?.(); group.add(mesh);
  }

  let tris = 0; const used = new Set();
  group.traverse((o) => { if (o.isMesh) { const g = o.geometry, n = o.isInstancedMesh ? o.count : 1; tris += n * (g.index ? g.index.count : g.attributes.position.count) / 3; used.add(o.material.name); } });
  group.userData.counts = { triangles: Math.round(tris), materials: used.size, trees: trees.length, ms: Math.round((typeof performance !== "undefined" ? performance.now() : 0) - t0) };
  group.userData.centre = HOBSON_SCHOOL_PLAYSCAPE_CENTRE; group.userData.bbox = HOBSON_SCHOOL_PLAYSCAPE_BBOX;
  return group;
}
