// The North Ave yard: Union Pacific's small yard on the east side of its main line (the Harvard Subdivision, which carries
// Metra's UP North and UP Northwest) between Division St and North Ave, on the Near North Side: a fan of tracks on the
// railroad's embankment between the main line (and the Kennedy Expressway beyond it, to the west) and Elston Ave and
// the Salt Shed (to the east), with freight and maintenance-of-way cars standing on it. For the cab-ride film
// (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js and marcey-1840.js.
//
// What it draws:
//   - The yard's ground: a ballast shelf beside the main line, level with the line's bed, from Division St (where it is a
//     single spur, 5 m wide) widening to 45-60 m between Blackhawk St and North Ave and narrowing again to the leads at
//     the North Ave bridge, its east edge a short, steep grassed slope down to the street (2.5 m out), its ends walls.
//   - The tracks: 18 OpenStreetMap ways (yard tracks, the industrial lead and the spur to Division St), each a ballast
//     strip painted with its ties and two rails; where they cross at the switches they simply overlap. (A scene can
//     leave some out: `skip`.)
//   - Cars standing in the yard, as plain boxes on dark trucks (instanced): a cut of covered hoppers, one of gondolas
//     (dark inside), four boxcars, and a maintenance-of-way train: a yellow ballast regulator and four ballast hoppers.
//   - A signal bridge across the main line and the yard's east lead, about a quarter of the way from North Ave to
//     Division St: a truss on two posts (the west one down the side of the embankment), a walkway on its south face,
//     and on the walkway a signal head over each track (standing on it, clear of overhead wires below).
//
// Where the numbers come from:
//   - The tracks: OpenStreetMap (November 2026, through the Chicago Cityscape CLI), the Union Pacific ways tagged
//     railway=rail with service=yard or spur between Division St and North Ave (way ids below), clipped at Division St.
//     Abandoned and razed ones are left out.
//   - The ground: Cook County's 2022 LiDAR (ISGS, IL_Cook_DTM_2022 and IL_Cook_DSM_2022, sampled in cross-sections
//     and as a 0.5 m grid over the yard): the yard is level with the main line to within 0.3-0.5 m (182.5-182.9 m
//     NAVD88 against 182.9-183.1 m on the main line), 2.3-2.6 m above Elston Ave and the Salt Shed's grounds (179.6-
//     180.3 m). The east edge (OUTER) is where the bare earth falls 1 m below the main line, traced every 28 m from North
//     Ave to Division St; it falls to the street over 6-12 m. The 2019 NAIP aerial (USGS NAIP Plus) shows the same edge.
//   - The cars: the 2022 LiDAR (returns 3-5 m over the yard's middle tracks, in strings of car lengths) and the 2019
//     NAIP aerial (a string of dark cars on a middle track, rust-colored work equipment on the easternmost).
//   Assumed: which cars stand where, their types, colors and simplified shapes; that the yard is drawn level with the
//   film's bed (it is 0.3-0.5 m lower) so that it meets the line's embankment without a step; the edge slope's width;
//   the signal bridge, which Steven placed from a recent aerial: neither the 2019 NAIP aerial nor the 2022 LiDAR shows
//   one across the tracks here (the nearest structures are a highway sign bridge over the Kennedy 260 m south of North
//   Ave and a billboard at the yard's north-east corner), so its position, span and design are all assumed.
//   Left out: the light tower and the billboard at the north-east corner, the yard's switch stands, and the leads north
//   of North Ave (they cross it on their own bridges beside the main line's).
//   Reference images: model-library/north-ave-yard/north-ave-yard.md.
//
//   import * as THREE from "three";
//   import { buildNorthAveYard, northAveYardSite } from "./north-ave-yard.js";
//   scene.add(buildNorthAveYard({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Options, for fitting it to a scene's railroad:
//   level(x, z)   the ground's height at a point: the yard's top, and the signal bridge's feet (default 4.3 m)
//   inner         the yard's west edge, south to north, as [[x, z], ...]: where it meets the main line's embankment
//                 (default INNER, a line 8 m east of the main line's easternmost track)
//   skip          OpenStreetMap way ids (keys of NORTH_AVE_YARD_TRACKS) to leave out, e.g. ones a scene's own tracks need
// It needs a browser (or another DOM with <canvas>): the ties are painted on a canvas texture.
const FILM_ORIGIN = [-87.620063, 41.863968];

// ---- the tracks: OpenStreetMap's ways, by id, as [lon, lat] from south to north (clipped at Division St) ----
export const NORTH_AVE_YARD_TRACKS = {
  59195944: [[-87.661561, 41.908165], [-87.661693, 41.908281], [-87.661771, 41.908358], [-87.662129, 41.908732], [-87.662684, 41.909324], [-87.662955, 41.909613], [-87.663138, 41.909812], [-87.663253, 41.909931], [-87.663429, 41.910084]],
  59195947: [[-87.661168, 41.907794], [-87.661286, 41.907947], [-87.661406, 41.908094], [-87.661571, 41.908272], [-87.661849, 41.908568], [-87.662528, 41.909288], [-87.662875, 41.909649], [-87.66302, 41.909775]],
  59195948: [[-87.661268, 41.907995], [-87.66138, 41.90813], [-87.661687, 41.908458], [-87.66219, 41.90899], [-87.662583, 41.909411], [-87.662683, 41.909507], [-87.662816, 41.909622]],
  59195949: [[-87.661149, 41.907805], [-87.661268, 41.907995], [-87.661429, 41.908222], [-87.66155, 41.908372], [-87.661695, 41.908539], [-87.661924, 41.90878], [-87.662196, 41.909065], [-87.662317, 41.90918], [-87.662465, 41.909307], [-87.662583, 41.909411]],
  59195964: [[-87.662369, 41.909282], [-87.662487, 41.909382], [-87.662662, 41.90955], [-87.662786, 41.909663], [-87.662971, 41.909814], [-87.663213, 41.910006], [-87.663372, 41.910135], [-87.663536, 41.91029]],
  59195968: [[-87.660871, 41.90749], [-87.660894, 41.90755], [-87.660937, 41.907653], [-87.661001, 41.907769], [-87.661081, 41.907885], [-87.661186, 41.908021], [-87.661323, 41.908188], [-87.6615, 41.908398]],
  59195971: [[-87.661044, 41.907587], [-87.661119, 41.907719], [-87.661168, 41.907794], [-87.661244, 41.907883], [-87.661326, 41.90797], [-87.661655, 41.908302], [-87.661884, 41.908537], [-87.662402, 41.909089], [-87.663012, 41.909739], [-87.663088, 41.909814], [-87.663222, 41.909928]],
  59195975: [[-87.663835, 41.910536], [-87.663877, 41.910598]],
  59195976: [[-87.661326, 41.90797], [-87.661441, 41.908071], [-87.661561, 41.908165], [-87.661789, 41.908339], [-87.661905, 41.908437], [-87.662007, 41.908536], [-87.662245, 41.908786], [-87.662725, 41.909299], [-87.663175, 41.909783], [-87.66361, 41.910252], [-87.663706, 41.910367], [-87.663835, 41.910536]],
  59195977: [[-87.662346, 41.909264], [-87.662369, 41.909282], [-87.662816, 41.909622], [-87.66302, 41.909775], [-87.663222, 41.909928], [-87.663429, 41.910084], [-87.663511, 41.91016], [-87.66361, 41.910252]],
  59195982: [[-87.661248, 41.907523], [-87.661366, 41.907674], [-87.661527, 41.907865], [-87.661763, 41.908112], [-87.662049, 41.908391], [-87.662679, 41.909006], [-87.662913, 41.909238], [-87.66308, 41.909414], [-87.663222, 41.909582], [-87.663372, 41.909767], [-87.663515, 41.909962], [-87.663666, 41.910195], [-87.663861, 41.910499], [-87.663926, 41.910598]],
  59195998: [[-87.663497, 41.910017], [-87.663596, 41.91016], [-87.663763, 41.910367], [-87.663861, 41.910499]],
  59196003: [[-87.660432, 41.905828], [-87.660468, 41.906011], [-87.660507, 41.90621], [-87.660554, 41.906383]],
  59196004: [[-87.660566, 41.906413], [-87.660646, 41.906649], [-87.660777, 41.906992], [-87.660866, 41.907202], [-87.660941, 41.907367], [-87.661044, 41.907587], [-87.661149, 41.907805], [-87.66129, 41.90808], [-87.661392, 41.90825], [-87.6615, 41.908398], [-87.661724, 41.908641], [-87.662033, 41.908969], [-87.662175, 41.909116], [-87.662346, 41.909264]],
  59196005: [[-87.660858, 41.907017], [-87.660942, 41.907147], [-87.661022, 41.90725], [-87.661134, 41.907383], [-87.661248, 41.907523]],
  59198593: [[-87.660554, 41.906383], [-87.660566, 41.906413], [-87.660618, 41.906546], [-87.66069, 41.906696], [-87.660772, 41.906855], [-87.660858, 41.907017], [-87.660979, 41.907223], [-87.661073, 41.907362], [-87.661185, 41.90752], [-87.661306, 41.907674], [-87.661411, 41.907805], [-87.661587, 41.907993], [-87.661758, 41.90817], [-87.661982, 41.908389], [-87.662216, 41.908617], [-87.662453, 41.908844], [-87.662663, 41.909047], [-87.662855, 41.909238], [-87.663036, 41.90943], [-87.663201, 41.909623], [-87.663351, 41.909814], [-87.663497, 41.910017], [-87.663652, 41.910253], [-87.663835, 41.910536]],
  1013569112: [[-87.660257, 41.90375], [-87.660293, 41.904439], [-87.660324, 41.904965], [-87.660342, 41.905231], [-87.660366, 41.905451], [-87.660401, 41.905665], [-87.660432, 41.905828]],
  1013569114: [[-87.660213, 41.90375], [-87.660234, 41.904252], [-87.660267, 41.904846], [-87.660295, 41.905224], [-87.660311, 41.905421], [-87.660339, 41.905595], [-87.660375, 41.905768], [-87.66043, 41.906001], [-87.660473, 41.90615], [-87.660554, 41.906383]],
};
// the yard's east edge, from the North Ave bridge to Division St (2022 LiDAR; the ends 2.5 and 5 m out from INNER)
const OUTER = [[-87.663859, 41.910636], [-87.663678, 41.910398], [-87.663346, 41.910151], [-87.663032, 41.9099], [-87.662706, 41.909648], [-87.662441, 41.909401], [-87.662133, 41.909149], [-87.661789, 41.908902], [-87.661614, 41.908651], [-87.661402, 41.908399], [-87.661179, 41.908152], [-87.660962, 41.9079], [-87.660835, 41.907649], [-87.660491, 41.90715], [-87.660617, 41.906898], [-87.660569, 41.906651], [-87.660497, 41.906399], [-87.660406, 41.906152], [-87.660346, 41.905901], [-87.660145, 41.903746]];
// its west edge, south to north, every 20 m: 8 m east of the main line's easternmost track (the film's corridor edge)
const INNER = [[-87.660205, 41.903744], [-87.660214, 41.903924], [-87.660224, 41.904104], [-87.660234, 41.904284], [-87.660244, 41.904464], [-87.660254, 41.904644], [-87.660264, 41.904824], [-87.660277, 41.905005], [-87.660292, 41.905186], [-87.660312, 41.905367], [-87.660339, 41.905549], [-87.660374, 41.90573], [-87.660416, 41.905911], [-87.660468, 41.90609], [-87.660527, 41.906268], [-87.660594, 41.906444], [-87.66067, 41.906618], [-87.660752, 41.90679], [-87.660842, 41.90696], [-87.66094, 41.907128], [-87.661045, 41.907294], [-87.661159, 41.907456], [-87.66128, 41.907616], [-87.661409, 41.907772], [-87.661544, 41.907924], [-87.661684, 41.908073], [-87.661827, 41.90822], [-87.661973, 41.908365], [-87.66212, 41.908508], [-87.662267, 41.908651], [-87.662414, 41.908793], [-87.662559, 41.908936], [-87.662702, 41.90908], [-87.662842, 41.909225], [-87.662978, 41.909371], [-87.663107, 41.90952], [-87.663231, 41.909671], [-87.663348, 41.909825], [-87.66346, 41.909982], [-87.663569, 41.910142], [-87.663675, 41.910303], [-87.663781, 41.910464], [-87.663886, 41.910626]];
// the signal bridge's two feet, west and east (assumed: see above; 17 m west and 14.5 m east of the film's centerline,
// between two of its overhead's frames), and its signal heads, as fractions of the span from the west foot: over the
// main line's four tracks as the film draws them (the UP Northwest's two moved 4 m west) and the yard's east lead
const SIGNAL_BRIDGE = [[-87.66295, 41.908921], [-87.662644, 41.90909]];
const SIGNALS = [0.079, 0.206, 0.471, 0.608, 0.870];
const TIE_EVERY = 0.65, GAUGE = 1.435, SLOPE_OUT = 2.5;
// the cars: [track id, meters along it from its south end to the first car's middle, car type, how many]
const CARS = { hopper: { len: 17.7, w: 3.15, y0: 1.05, y1: 4.6, color: 0xa29f97 }, gondola: { len: 16.2, w: 3.1, y0: 1.05, y1: 2.9, color: 0x4a3a31 },
  boxcar: { len: 15.6, w: 3.1, y0: 1.1, y1: 4.7, color: 0x7b3a2a }, ballast: { len: 12.8, w: 3.1, y0: 1.0, y1: 3.5, color: 0x8b5233 },
  regulator: { len: 9.5, w: 3.0, y0: 0.7, y1: 3.4, color: 0xd9a21e } };
const CUTS = [[59195971, 70, "hopper", 7], [59195947, 60, "gondola", 5], [59195976, 125, "boxcar", 4],
  [59195949, 40, "regulator", 1], [59195949, 51.5, "ballast", 4]];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// a polyline [[x, z], ...] resampled every `step` meters, with its cumulative length
function resample(pts, step) {
  const out = [[...pts[0], 0]];
  let s = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i], L = Math.hypot(bx - ax, bz - az);
    if (L < 1e-6) continue;
    const n = Math.max(1, Math.ceil(L / step));
    for (let k = 1; k <= n; k++) out.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n, s + L * k / n]);
    s += L;
  }
  return out;
}
// the point `f` (0 to 1) of the way along a resampled polyline
const alongFrac = (r, f) => {
  const s = f * r[r.length - 1][2];
  let i = 1; while (i < r.length - 1 && r[i][2] < s) i++;
  const a = r[i - 1], b = r[i], t = b[2] > a[2] ? (s - a[2]) / (b[2] - a[2]) : 0;
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
};
// the yard's outline: N pairs of [inner, outer] points from Division St to North Ave, matched by the fraction of the way
// along each edge
function edges(L, inner, N) {
  const ri = resample(inner || INNER.map((p) => L(...p)), 5), ro = resample(OUTER.map((p) => L(...p)).reverse(), 5);
  return Array.from({ length: N + 1 }, (_, i) => [alongFrac(ri, i / N), alongFrac(ro, i / N)]);
}

// The ground the yard covers, as one closed ring of local meters [x0, z0, x1, z1, ..., x0, z0], out to the foot of its
// slope, for clearing OpenStreetMap's buildings and keeping trees off.
export function northAveYardSite(origin = FILM_ORIGIN, inner = null) {
  const E = edges(local(origin), inner, 120), r = [];
  for (const [a] of E) r.push(a[0], a[1]);
  for (let i = E.length - 1; i >= 0; i--) {
    const [a, b] = E[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    r.push(b[0] + (b[0] - a[0]) / d * SLOPE_OUT, b[1] + (b[1] - a[1]) / d * SLOPE_OUT);
  }
  r.push(r[0], r[1]);
  return [r];
}

export function buildNorthAveYard({ THREE, origin = FILM_ORIGIN, level = () => 4.3, inner = null, skip = [] }) {
  const L = local(origin), g = new THREE.Group();
  g.name = "north-ave-yard";
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide, ...extra });
  const ballast = std(0xcbc6bc, { roughness: 1 }), slope = std(0xaab08c, { roughness: 1 }), conc = std(0xb9b9b2);
  // a mesh from a flat list of triangles' corners [x, y, z, ...]
  const mesh = (pos, mat, uv = null) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    if (uv) geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); g.add(m); return m;
  };
  const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);

  // ---- the ground: the shelf between the edges, the slope down from the east edge, walls across its ends ----
  const E = edges(L, inner, 170), top = [], side = [], ends = [];
  const P = ([x, z], dy = 0) => [x, level(x, z) + dy, z];
  const foot = ([a, b]) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [b[0] + (b[0] - a[0]) / d * SLOPE_OUT, -0.1, b[1] + (b[1] - a[1]) / d * SLOPE_OUT]; };
  for (let i = 0; i + 1 < E.length; i++) {
    const [a0, b0] = E[i], [a1, b1] = E[i + 1];
    quad(top, P(a0), P(a1), P(b1), P(b0));
    quad(side, P(b0), P(b1), foot(E[i + 1]), foot(E[i]));
  }
  for (const k of [0, E.length - 1]) {
    const [a, b] = E[k], f = foot(E[k]);
    quad(ends, P(a), P(b), [b[0], -0.1, b[1]], [a[0], -0.1, a[1]]);
    ends.push(...P(b), ...f, b[0], -0.1, b[1]);
  }
  mesh(top, ballast); mesh(side, slope); mesh(ends, conc);

  // ---- the tracks: a ballast strip painted with its ties, and two rails ----
  const tieTex = (() => {
    const cv = document.createElement("canvas"); cv.width = 64; cv.height = 32;
    const c = cv.getContext("2d");
    c.fillStyle = "#bdb8ae"; c.fillRect(0, 0, 64, 32);                 // ballast, 3.2 m across (20 px a meter)
    c.fillStyle = "#857d72"; c.fillRect(6, 10, 52, 12);                 // a tie, 2.6 m long and 0.24 m wide (every TIE_EVERY)
    const t = new THREE.CanvasTexture(cv);
    t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  })();
  const stripMat = std(0xffffff, { map: tieTex, roughness: 1 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xb9c0c3, roughness: 0.35, metalness: 0.5 });
  const lines = {};
  Object.entries(NORTH_AVE_YARD_TRACKS).forEach(([id, ll], k) => {
    if (skip.includes(+id)) return;
    const r = resample(ll.map((p) => L(...p)), 2);
    lines[id] = r;
    const pos = [], uv = [], lift = 0.03 + 0.004 * (k % 5);              // (lifted a little differently, so crossings don't flicker)
    const dirAt = (i) => { const a = r[Math.max(0, i - 1)], b = r[Math.min(r.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    const off = (i, o, dy) => { const [ux, uz] = dirAt(i), x = r[i][0] - uz * o, z = r[i][1] + ux * o; return new THREE.Vector3(x, level(x, z) + dy, z); };
    for (let i = 0; i + 1 < r.length; i++) {
      const v0 = r[i][2] / TIE_EVERY, v1 = r[i + 1][2] / TIE_EVERY;
      const a = off(i, -1.6, lift), b = off(i, 1.6, lift), c = off(i + 1, 1.6, lift), d = off(i + 1, -1.6, lift);
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z);
      uv.push(0, v0, 1, v0, 1, v1, 0, v0, 1, v1, 0, v1);
    }
    mesh(pos, stripMat, uv);
    for (const o of [-GAUGE / 2, GAUGE / 2]) {
      const idx = r.map((_, i) => i).filter((i) => i % 3 === 0 || i === r.length - 1);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(idx.map((i) => off(i, o, lift + 0.12))), idx.length * 2, 0.055, 5, false), railMat));
    }
  });

  // ---- the cars: boxes on dark trucks, each square to the chord of the track under it ----
  const cars = CUTS.filter(([id]) => lines[id]).flatMap(([id, s0, type, n]) => Array.from({ length: n }, (_, i) => ({ r: lines[id], s: s0 + i * (CARS[type].len + 0.6), c: CARS[type] })));
  const at = (r, s) => alongFrac(r, Math.min(Math.max(s / r[r.length - 1][2], 0), 1));
  const box = new THREE.BoxGeometry(1, 1, 1);
  const bodies = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0.1 }), cars.length);
  const voids = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0x1d1a17, roughness: 1 }), cars.length);
  const trucks = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0x24221f, roughness: 0.9 }), cars.length * 2);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  let nv = 0;
  cars.forEach(({ r, s, c }, i) => {
    const [ax, az] = at(r, s - c.len / 2), [bx, bz] = at(r, s + c.len / 2), [mx, mz] = at(r, s);
    const yaw = Math.atan2(-(bz - az), bx - ax), y = level(mx, mz) + 0.03 + 0.19;   // (on the rails' tops)
    q.setFromAxisAngle(UP, yaw);
    const place = (mesh, k, along, h0, h1, w, len) => {
      m4.compose(new THREE.Vector3(mx + Math.cos(yaw) * along, y + (h0 + h1) / 2, mz - Math.sin(yaw) * along), q, new THREE.Vector3(len, h1 - h0, w));
      mesh.setMatrixAt(k, m4);
    };
    place(bodies, i, 0, c.y0, c.y1, c.w, c.len);
    bodies.setColorAt(i, col.setHex(c.color).multiplyScalar(0.9 + 0.2 * ((i * 0.618) % 1)));
    if (c === CARS.gondola) place(voids, nv++, 0, c.y1 - 0.02, c.y1 + 0.005, c.w - 0.24, c.len - 0.3);   // (open: dark inside)
    for (const e of [-1, 1]) place(trucks, i * 2 + (e > 0), e * (c.len / 2 - 2.2), 0.1, c.y0, 2.6, 2.7);
  });
  voids.count = nv;
  g.add(bodies, voids, trucks);
  // the regulator's cab: a smaller box on its front end
  {
    const reg = cars.find((q) => q.c === CARS.regulator);
    if (reg) {
      const c = reg.c, [ax, az] = at(reg.r, reg.s - c.len / 2), [bx, bz] = at(reg.r, reg.s + c.len / 2), [mx, mz] = at(reg.r, reg.s);
      const yaw = Math.atan2(-(bz - az), bx - ax), cab = new THREE.Mesh(box, new THREE.MeshStandardMaterial({ color: 0x2b3236, roughness: 0.3, metalness: 0.4 }));
      cab.position.set(mx + Math.cos(yaw) * 2.2, level(mx, mz) + 0.22 + c.y1 + 0.5, mz - Math.sin(yaw) * 2.2);
      cab.rotation.y = yaw; cab.scale.set(2.6, 1.0, 2.6); g.add(cab);
    }
  }

  // ---- the signal bridge: two posts, a box truss 1.1 m deep and 1.2 m tall, a walkway, and a signal head per track ----
  {
    const [w, e] = SIGNAL_BRIDGE.map((p) => L(...p)), span = Math.hypot(e[0] - w[0], e[1] - w[1]);
    const ux = (e[0] - w[0]) / span, uz = (e[1] - w[1]) / span;
    const south = ux > 0 ? [-uz, ux] : [uz, -ux];                         // across the span, toward the south (+z): its face
    const mid = [(w[0] + e[0]) / 2, (w[1] + e[1]) / 2], rail = level(...mid) + 0.22;
    const B0 = rail + 6.6, B1 = B0 + 1.2, DEPTH = 1.1;
    const steelMat = std(0x5c6366, { roughness: 0.6, metalness: 0.4 });
    const beams = [];                                                     // [x, y, z, length, sizeY, sizeZ, yaw]
    const yaw = Math.atan2(-uz, ux);
    const pt = (t, o) => [w[0] + ux * t + south[0] * o, w[1] + uz * t + south[1] * o];
    for (const o of [-DEPTH / 2, DEPTH / 2]) for (const y of [B0, B1]) { const [x, z] = pt(span / 2, o); beams.push([x, y, z, span + 0.6, 0.22, 0.22, yaw]); }
    const bays = Math.round(span / 1.5);
    for (let i = 0; i <= bays; i++) for (const o of [-DEPTH / 2, DEPTH / 2]) { const [x, z] = pt(i * span / bays, o); beams.push([x, (B0 + B1) / 2, z, 0.1, 1.2, 0.1, yaw]); }
    const posts = [], heads = [], lamps = [];
    for (const [t, p] of [[0, w], [span, e]]) {
      const y0 = level(...p);
      for (const o of [-0.45, 0.45]) { const [x, z] = pt(t, o); posts.push([x, (y0 + B1) / 2, z, 0.35, B1 - y0, 0.35, yaw]); }
      const [x, z] = pt(t, 0); posts.push([x, y0 + 0.3, z, 1.4, 0.6, 1.6, yaw]);   // (a concrete footing)
    }
    // the walkway on the south face, at the bottom chord, with a handrail
    { const [x, z] = pt(span / 2, DEPTH / 2 + 0.45); beams.push([x, B0 - 0.05, z, span, 0.06, 0.9, yaw]); }
    { const [x, z] = pt(span / 2, DEPTH / 2 + 0.88); beams.push([x, B0 + 1.0, z, span, 0.05, 0.05, yaw]); }
    const all = [...beams, ...posts];
    const inst = new THREE.InstancedMesh(box, steelMat, all.length);
    all.forEach(([x, y, z, sx2, sy, sz2, a], i) => { m4.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, a), new THREE.Vector3(sx2, sy, sz2)); inst.setMatrixAt(i, m4); });
    g.add(inst);
    // the heads: a black target standing on the walkway, facing south, a lit lamp (green over ours, red elsewhere)
    const faceYaw = Math.atan2(south[0], south[1]);
    const target = new THREE.InstancedMesh(box, std(0x161718, { roughness: 0.7 }), SIGNALS.length);
    const lampGeo = new THREE.CircleGeometry(0.13, 16);
    SIGNALS.forEach((f, i) => {
      const [x, z] = pt(f * span, DEPTH / 2 + 0.95);
      m4.compose(new THREE.Vector3(x, B0 + 0.8, z), new THREE.Quaternion().setFromAxisAngle(UP, faceYaw), new THREE.Vector3(0.75, 1.5, 0.12));
      target.setMatrixAt(i, m4);
      const ours = i === 2 || i === 3;
      for (const [k, on] of [[0, !ours], [1, ours]]) {
        const lamp = new THREE.Mesh(lampGeo, new THREE.MeshStandardMaterial({ color: 0x111111, emissive: on ? (k ? 0x35ff7a : 0xff3322) : 0x000000, emissiveIntensity: on ? 2.2 : 0 }));
        lamp.position.set(x + south[0] * 0.07, B0 + 1.15 - k * 0.55, z + south[1] * 0.07);
        lamp.rotation.y = faceYaw; g.add(lamp);
      }
    });
    g.add(target);
  }
  return g;
}
