/*
 * The Illinois Quantum and Microelectronics Park (IQMP) on the former U.S. Steel South Works site, 8080 S. DuSable
 * Lake Shore Dr: its first phase, PsiQuantum's 80,700 sq ft development building (3733 E. 87th St), as it will look when
 * finished (due 2027; its shell was complete by June 2026). Architect Lamar Johnson Collaborative (LJC); general
 * contractor Clayco; developers Related Midwest and CRG. For Chicago Cityscape's Development Map, and the closing aerial of the South
 * Chicago cab ride film. Drawn: the computing hall (a precast box, two rows of windows and two big doors in its west end), the
 * one-storey office pavilion along its north side with a wing running north from the north-east corner (glass between Corten
 * piers, a flared Corten roof edge, a planted roof, three clerestories), the walled cryoplant and tank yard on its west side,
 * rooftop units, the entry court, drop-off loop, truck apron and access drive to E. 87th St, and the ground: it carries on what
 * south-works-ground draws round the site, with prairie by the buildings, the park's lawn and path, dirt tracks, bushes and trees.
 *
 * NOT DRAWN: the rest of the 128-acre master plan (later PsiQuantum halls, IBM, Infleqtion, Diraq and others: not started),
 * the Advocate hospital (its own model, advocate-south-works-hospital), Steelworkers Park, the Army Corps of Engineers dock
 * east of the building, the slip and river walls, the construction yard and its trailers, PsiQuantum's sign by the entrance.
 * No surface parking (nothing for a parking option to hide). No people or cars.
 *
 * Coordinates: local metres, x east, y up, z south, about QUANTUM_PARK_SOUTH_WORKS_CENTRE; correct for any origin. y = 0 is
 * the ground round the building, 181.7 m NAVD88 (2022 Cook County LiDAR bare earth; refs/lidar-ew.csv, lidar-ns.csv). The hall
 * is set out in its own frame, turned 30.1 degrees from east: u along its long side (east-north-east), v across it, toward
 * the river.
 *
 * MEASURED
 *   - Outline: OSM way 1567192087, traced from 2026 imagery: the hall, u -47.4 to 46.0 by v -4.6 to 58.7 (93.4 x 63.3 m), and
 *     the pavilion's roof edge north of it, whose wing runs due north, 14 m wide.
 *   - Ground: 181.7 m NAVD88, flat to 0.1 m round the building; a 1 m swale 150 m north is assumed regraded.
 *   - Ground cover, bushes and the lakefront path: south-works-ground's own 4 m cells and the South Chicago film's bushes, from
 *     the 2025 Cook County orthophoto (COVER, written by refs/build-cover.mjs). The aerial is from before the building, so away
 *     from it the land is as it stood then.
 *   - Roads: OSM ways 1567192092, 1567192091, 1545608574 (the drive to E. 87th St), 1567192093 and 1567192094 (the drop-off
 *     loop) and 1567192096 (the spur to the truck apron).
 * MEASURED ON A PHOTO (LJC's drone photo of the shell, undated, about spring 2026: a camera fitted to OSM's outline, good to about 0.3 m;
 * refs/photo-fit.py)
 *   - The hall's walls: 10.7 m to the parapet on the west, 8.9 m on the river side, where the last 9 m of roof slopes down.
 *   - The west end: windows 2.1 m wide every 3.35 m (the precast panels' width), 5.4 to 8.25 m and 1.15 to 4.1 m up; doors
 *     6.6 x 4.3 m and 6.0 x 6.3 m; the smaller doors. The river side: four pairs of small openings, three doors.
 *   - The cryoplant's yard: u -90 to -47.4, v -4.6 to 16.6; its north wall 5.6 m high, with pilasters and two openings; the
 *     footings of its other walls; a separate slab under its east 27 m.
 * FROM THE DESIGN (LJC's renderings, March 2025, and its campus aerials)
 *   - The pavilion: about half the hall's height; the flared Corten edge; round-cornered glass openings between Corten piers;
 *     the run of fins; the planted roof; one clerestory over the entrance and two on the wing, each a roof corner lifted toward
 *     the north-west with glass under it; the terrace at the wing's end. The hall's north wall in horizontal ribs. The
 *     entry court's pavers, Corten bollards, benches and beds.
 * ASSUMED
 *   - The pavilion: glass 4.1 m, roof edge 5.5 m, clerestories to 8.4 m; where each pier stands along it, and its east side.
 *   - The hall's north and east walls: 10.7 m, like the west; two doors in the east wall. Frames, doors and colors.
 *   - The cryoplant: a metal-clad building, 7.4 m, on the separate slab, and tanks on the rest (three of liquid nitrogen, two
 *     of helium); walls the same height on all sides, with two gates. Only the north wall stood in the photo.
 *   - Everything on the roofs. Curbs, walks, how far the prairie reaches, its plants, and the trees (seeded; drawn like the
 *     Drive's young street trees). The drives' gray, close to the neighboring streets'.
 *
 * Sources: model-library/quantum-park-south-works/quantum-park-south-works.md. Counts are on the group as userData.counts:
 * 44,006 triangles, 21 materials, 1,963 instances, seven canvas textures of at most 512 px. Canvas textures are left out in Node. Options:
 * `landscape` (ground, roads, walks, plants, trees) and `rooftop` (both on). Check: `node tools/model-views.mjs --model
 * quantum-park-south-works --check --tier M --devmap`.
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
// the hall, in the building frame (OSM_FOOTPRINT's long block): walls to `top`, the river-side parapet to `low`; the roof
// drops from `bend` to the river side
const HALL = { u0: -47.4, u1: 46.0, v0: -4.6, v1: 58.7, top: 10.7, low: 8.9, bend: 49.8, roofN: 10.15, roofS: 8.4 };
const BAY = 3.353;   // the precast panels, and the west windows' spacing
// the pavilion's roof edge, [x, z, corner radius]: OSM_FOOTPRINT's north side, its two ends carried on inside the hall
const PAV = [[-23.9, 15, 0], [-24.4, -5.9, 3.2], [16.5, -30.5, 9], [21.4, -38.5, 7], [23.3, -67.2, 2.6], [37.3, -66.5, 2.6], [37.4, -20, 0]];
const PAV_Y = { glass: 4.1, roof: 5.28, lip: 5.5 };
// the cryoplant's yard, in the building frame
const YARD = { u0: -90, u1: -47.4, v0: -4.6, v1: 16.6, h: 5.6, split: -76.2, plant: 7.4 };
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
// The ground there, from south-works-ground's own data (written by refs/build-cover.mjs): its 4 m cells, the lakefront path, bushes
const COVER = {"box":[-162.57,-189.14,97.92,130.86],"rows":["e9fe2cjde4dac2d2j6cj3c2dj3d2c4ail8e2l6","e9d2j2d2e4djd2cj11c2d2c2d2c2j3l9el7","e4dedajcjade7d2c2j3cj4c2j2cd3cd2cj3cl9el7","e2a3j3d2cje9djcj7c2j4d3c2d2jajcl8del7","cjaj4d2e2d3e6d2cj2a2j4c2j5cdcd4j2cjl7edl7","jc2j4de3djbcde2d3c2j2a2j11c2jd4cj3il6el8","d2cjcjaj2d4j2d6c3j7aj4cjcjcd4j4l7el8","d3c2j3acd2ecad2c2d4cj6ibj2c3j3ajd2c2j4l6el8","cd2j2c3j2d2ecj2dc2d3cj5c2jaja2j3bij2cd3c3alil4el8","jc2j2dcj4c2adjcdcd2cjaj3ad2cjc2b2j3ijd2e2d2c2jil5d2l7","cj2cd3j2d3cjcd2c2dcjc2jcajd2c4jaj4acded3c3l7el7","cj2cd2jaj3cdj2d2cd3jc2jcjac2jcjcja2jcjajcdjd3c2ji2l4el7","dcjajc2j3ajc2jcdcajcbiabc2jc2jc3ja2jcj2ajdj2e2dc2lil4el7","c3bjdj2cjajc2d2edj2ibajaj2c2j3cj4cj4ac2jded2cl6del6","a2j2cdjc3j4d2edc2jac2j3d2jcjc2jc4j2cajcdcd2cjl7el6","ajc2j2c2dcaj3cd3edc2djc2jd2jc2dcjc2jc3jcjc3ijdcal6del5","c4j11cd2ed2c2jc4d3cdcj5cj2cj2c2jidcjil6edl4","c4j10c4ed3j2c2d5cdcdcj2c2j2cjidc2jc3l7del4","jc2jc2j8c4ed3c4d3jcdc2dcjcdj3c3dcjc4l8el4","j4c2j9c3d4c4jac4j2c3d2j2c3d2cj3cdjl7del3","j5cj5cj12cj4d2jaj4cd2jc2d2c5dcjl8el3","j4c2j22badjaj3cdcjcd2cdc3j3cjl8el3","j4c2j16a3j3aic2j3aj6c4j2cjc2jl8edl2","j13dcj3aj4aj7cj3aj2c2j2cj2c8jl7del2","j13c2j3a3j8c3j6cd2c2j2dc7jl7del2","j15a4ja2j2aj3aj2c2j4cde2c2dj6c2jcl8el2","j6cj6a4j4aj2aj4a2j5cdedc2d2j2c2j2cj3al7el2","j4ac2j2a8j3a2j4cj9d3j2dc3j10l7el2","jajcjc2jaba7j7c2jaj3aj4cd2cjdjc3j7cjl7el2","ja4j2a4ja6j2a2j6aja2jc2j2d2cd2c4jcj4c2jl7el2","j5cja2bja7ja3j2abaj2c2a2cd2jdjad3cjc3j3c3jail5el2","a2j3c2a2ba12b2j2cd2c2j3c2j3c2jcdaj7c2jal6d2l","jaj4cjaba2j2a6j3cde2cjcdc2a2cajcdj2cdc4j4c2j2l7el","a4j4a10d3e6ce3dj2aj2cdj4cdc3j3c3jal7el","a6j3a2g2bajde15j2aj2aj3cjcdc3j3cjcj3l6de","ja4baiab3acde17jaj6c4d7j2cj3l7e","j2ag4bj2cde20dcdcj4c8d3cj3a2l8","jcagbajce25j7cjc10j2cj2l8","bdc2de28j7c2d5j4dj6l7","defe30dj3c3d7j4dcj2cjal7","e3fe8d3e5d2e12j2c2d8j5c2j2c2jl7","e12d6e2d2e12j2cd9c7j2c2jl7","e7d13e2de11jcjd16j2cja2l6","e9d11ed2e11cd19ca2jal6","e8d7cd2eded3e11d10j8dcjajal6","e8d5c3d9e10d10c9j4al6","e5d2e2d4c4d4ed2e9f5d7c9ja4bl4d","e5d3e2d4c3d4e19d5b10gaga2l4f","e7d7c4d4e21d2b12ga2l3ef","e7d6cd3cd4e3de18a12bab2l2dfe","e6d12c2d2edede18b13gba2lf2d","e7d11c2d4e19a3g12ajef2e2","e7d12c4de18a6d2g8jef2ef2","e7d8c2dc3d3e17a7d2e2c6efeldfe","e7d4c4d9e16a8d2e5f4edjle2","e8d2c5d8e17a8d2e5f3edcale2","e8d3c2d10e17a8d2e5f2edcablde","e9d14e16a9d2e2f2edcj2dedlde","e9d14e16a9d2e3ja4ce2cjle","e9d15e15a9d2feb2aj3a4cf2","e9d14e16a9e2j2a7bajef2","e9d14e16a8e2a2j2ab4ajdef3","e10d14e15a5jcedb3a2b4ade2f4","e11d4e2d7e15a5cfcba2b5a2ef7","e11d3e2d5ede16a4jfdbj3ab3aj2f8","e11de4de22da2jfdbaj3abe4f9","e38fed2fea3j2a2df13","e37f6ja4j2cf14","e39f3ja3jce2f14e","e35cjcef2jb2aje2f15e2","e31dj3cef2eja2je2f19","e28dcj3ce4cja3def7ef12","e13f3e10j3cd6c4j2acef20","e9fe11c2de2de2d2c4dc4j3acef19","e17d2c2def2edcj3c3d2c5hjajdf18j","e15d3e2f2e2dj2aj4c7dchj3cef15dj2","e10d2e4fe2dc2j5baj3c3d2c2dc2hj2hdf13dj4","e7d2e3fe2djaj3cj8c4dedcd3ch3jcef10ej6","e2d4e5dj2a5j2cj3c9d4e2hjch4e2f7ej8","d3e4dcdcja7j2c2jcdedc6ded2eca2hj2h4ef5dj9"],"path":[67.1,-179,64.4,-167.1,64.3,-159.1,65.9,-151.1,67.9,-143.1,70.3,-135.1,74.3,-127.1,78.3,-119.1,80.9,-111.1,85.4,-99.2],"bush":[-147.5,-136.1,9,-143.5,-156.1,9,-99.4,-150.1,9,-85.4,-136.1,9,-79.4,-92.1,5,-77.4,-136.1,9,-71.4,-120.1,9,-69.4,-152.1,9,-65.3,-136.1,9,-63.3,-98.1,9,-63.3,-158.1,8,-55.3,-148.1,9,-55.3,-130.1,6,-53.3,-140.1,8,-45.3,-100.1,9,-37.3,-156.1,9,-31.3,-104.1,8,-17.2,-98.1,6,-7.2,-154.1,9,6.8,-136.1,8,-149.5,-40.1,9,-143.5,-42.1,9,-141.5,-48.1,9,-141.5,-72.1,9,-133.5,-70.1,9,-119.5,-70.1,9,-111.4,-78.1,9,-93.4,-86.1,9,-83.4,-64.1,9,-81.4,-58.1,9,-79.4,-76.1,9,-71.4,-62.1,9,-59.3,-80.1,9,-57.3,-64.1,9,-51.3,-66.1,7,-33.3,-52.1,9,-33.3,-66.1,8,-27.3,-48.1,9,-25.3,-58.1,9,-15.2,-56.1,9,-15.2,-30.1,8,-3.2,-52.1,9,-3.2,-82.1,9,28.8,-4.1,9,-15.2,11.9,9,-9.2,17.9,7,-7.2,43.9,9,-7.2,11.9,9,4.8,35.9,9,32.9,21.9,9]};
// south-works-ground's colours for those cells, for its tracks and paths, and for leaves
const LAND = { a: 0x8a8a63, b: 0x71804f, c: 0xa89f7c, d: 0xa9a396, e: 0xbbb09b, f: 0xcfc8ba, g: 0x5d6d42, h: 0xac917c, i: 0x8b8781, j: 0x98966e, l: 0x6f9250 }, TRACK = 0xbdb29c, PATH = 0xd8d2c2;
const LEAF = [0x64813f, 0x587539, 0x758f4b, 0x6b7c45];
// two dirt tracks and a third that south-works-ground stops at the site's edge, carried on to the drive they meet
const TRACKS = [[[-152, -76], [-140.9, -55.5]], [[-153, -50], [-140.9, -55.5]], [[-90, 119], [-75, 114], [-53.2, 102.4]]];
const hash = (n) => { const v = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return v - Math.floor(v); };      // 0 to 1, always the same for the same number
const ease = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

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

// a ring of [x, z, corner radius] with its corners rounded, one point each 15 degrees
function roundRing(pts) {
  const n = pts.length, out = [];
  pts.forEach(([x, z, r], i) => {
    if (!r) { out.push([x, z]); return; }
    const p = pts[(i + n - 1) % n], q = pts[(i + 1) % n], a = norm([p[0] - x, p[1] - z]), b = norm([q[0] - x, q[1] - z]);
    const half = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) / 2, t = r / Math.tan(half), m = norm([a[0] + b[0], a[1] + b[1]]), c = [x + m[0] * (r / Math.sin(half)), z + m[1] * (r / Math.sin(half))];
    const s = [x + a[0] * t - c[0], z + a[1] * t - c[1]], e = [x + b[0] * t - c[0], z + b[1] * t - c[1]], turn = Math.atan2(s[0] * e[1] - s[1] * e[0], s[0] * e[0] + s[1] * e[1]), k = Math.max(2, Math.ceil(Math.abs(turn) / (Math.PI / 12)));
    for (let j = 0; j <= k; j++) { const w = (turn * j) / k; out.push([c[0] + s[0] * Math.cos(w) - s[1] * Math.sin(w), c[1] + s[0] * Math.sin(w) + s[1] * Math.cos(w)]); }
  });
  return out;
}
// what's left of [from, to] between the spans
function gaps([from, to], spans) {
  const out = []; let at = from;
  for (const [a, b] of spans) { if (a - at > 0.05) out.push([at, a]); at = Math.max(at, b); }
  if (to - at > 0.05) out.push([at, to]);
  return out;
}

// paving, x, z: the entry court between the drop-off loop and the pavilion's west face, and the truck apron at the hall's
// west end
const COURT = [[-34.2, -19.5], [-22, -9], [-22, 7], UV(-45.9, -4.7), [-58.5, 9.8], [-38.2, -3.9], [-34, -10.5]];
const APRON = [[-47.5, 17], [-47.5, 60.5], [-52, 63.5], [-63, 63.5], [-66.5, 57], [-72, 40], [-76, 30], [-76, 17]].map(([u, v]) => UV(u, v));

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
  const speckle = (g, s, n, r, cols, size) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; const k = size * (0.4 + r()); g.fillRect(r() * s, r() * s, k, k); } };
  const T = {
    // smooth precast: four panels of slightly different gray, a joint between each
    precast: canvasTexture(THREE, 512, BAY * 4, (g, s) => {
      const r = rng(11), tone = ["#b9bbba", "#b4b6b6", "#bcbdbc", "#b6b8b8"];
      tone.forEach((c, i) => { g.fillStyle = c; g.fillRect((i * s) / 4, 0, s / 4, s); });
      speckle(g, s, 5000, r, ["rgba(255,255,255,.07)", "rgba(60,64,66,.05)"], 3);
      g.fillStyle = "#8d9193"; for (let i = 0; i < 4; i++) g.fillRect((i * s) / 4 - 0.8, 0, 1.6, s);
      g.fillRect(s - 0.8, 0, 0.8, s);
    }),
    // the north wall's precast: uneven horizontal ribs
    ribs: canvasTexture(THREE, 512, BAY * 2, (g, s) => {
      g.fillStyle = "#a3a4a2"; g.fillRect(0, 0, s, s);
      for (let half = 0; half < 2; half++) {
        const r = rng(40 + half);
        for (let y = 0; y < s;) {
          const h = 12 + r() * 20, x = (half * s) / 2;
          g.fillStyle = ["#c2c3bf", "#b8b9b5", "#aeafab", "#bdbeba"][Math.floor(r() * 4)]; g.fillRect(x, y, s / 2, h);
          g.fillStyle = "#8b8c89"; g.fillRect(x, y + h - 3, s / 2, 3); y += h;
        }
      }
      g.fillStyle = "#7f8180"; g.fillRect(0, 0, 2, s); g.fillRect(s / 2 - 1, 0, 2, s);
    }),
    // glass: sky at the top, the lit room behind it lower down
    glass: canvasTexture(THREE, 256, 8.2, (g, s) => {
      const f = g.createLinearGradient(0, 0, 0, s / 2);
      f.addColorStop(0, "#8fa5b0"); f.addColorStop(0.35, "#6d8591"); f.addColorStop(0.7, "#5c6f78"); f.addColorStop(1, "#4d5a5f");
      for (const y of [0, s / 2]) { g.save(); g.translate(0, y); g.fillStyle = f; g.fillRect(0, 0, s, s / 2); g.restore(); }
      const r = rng(5);
      for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${200 + r() * 40},${180 + r() * 30},${140 + r() * 30},${0.05 + r() * 0.12})`; g.fillRect(r() * s, (r() < 0.5 ? 0 : s / 2) + 34 + r() * 50, 8 + r() * 26, 14 + r() * 26); }
    }),
    sedum: canvasTexture(THREE, 256, 9, (g, s) => {
      g.fillStyle = "#73814a"; g.fillRect(0, 0, s, s);
      speckle(g, s, 1500, rng(21), ["#8d9a52", "#5f7040", "#a4a15a", "#7c8b4b", "#93824f", "#697b45"], 7);
    }),
    paver: canvasTexture(THREE, 256, 4.8, (g, s) => {
      const r = rng(9), n = 8;
      g.fillStyle = "#8f8c86"; g.fillRect(0, 0, s, s);
      for (let j = 0; j < n; j++) for (let i = -1; i < 4; i++) { const v = 176 + r() * 30; g.fillStyle = `rgb(${v},${v - 3},${v - 9})`; g.fillRect((i + (j % 2 ? 0.5 : 0.15)) * (s / 4) + 1, (j * s) / n + 1, s / 4 - 2, s / n - 2); }
    }),
    concrete: canvasTexture(THREE, 256, 9, (g, s) => {
      g.fillStyle = "#c1bcb2"; g.fillRect(0, 0, s, s); speckle(g, s, 1500, rng(31), ["rgba(255,255,255,.08)", "rgba(90,84,76,.07)"], 5);
      g.fillStyle = "#a39e94"; for (const k of [0, s / 2]) { g.fillRect(k, 0, 1.6, s); g.fillRect(0, k, s, 1.6); }
    }),
  };
  const tex = (k, plain) => (T[k] ? [0xffffff, { map: T[k] }] : [plain, {}]);
  const TM = (name, k, plain, rough, metal = 0) => { const [c, e] = tex(k, plain); return M(name, c, rough, metal, e); };
  const mats = {
    precast: TM("precast", "precast", 0xabadad, 0.92),
    ribs: TM("precast-ribbed", "ribs", 0xa3a4a1, 0.95),
    glass: TM("glass", "glass", 0x6c8592, 0.5, 0.1),
    sedum: TM("planted-roof", "sedum", 0x73814a, 1),
    paver: TM("pavers", "paver", 0xb5b2aa, 0.95),
    cover: M("cover", 0xffffff, 1),
    track: M("track", TRACK, 1),
    path: M("path", PATH, 1),
    corten: M("corten", 0xa45a30, 0.85, 0.15, { side: THREE.DoubleSide }),
    frame: M("frame", 0x3a3836, 0.6, 0.2),
    door: M("door", 0x8b9196, 0.65, 0.15),
    coping: M("coping", 0xc9cccc, 0.6, 0.2),
    roof: M("roof", 0xdedfdc, 0.95),
    cladding: M("cryoplant-cladding", 0xb9c1c6, 0.6, 0.15),
    tank: M("tank", 0xeceeee, 0.55, 0.1),
    unit: M("rooftop-unit", 0xa3a9ac, 0.7, 0.15),
    asphalt: M("asphalt", 0x7d8082, 1),
    concrete: TM("concrete", "concrete", 0xc1bcb2, 0.95),
    trunk: M("tree-trunk", 0x6b5e4e, 1),
    leaf: M("leaves", 0xffffff, 1, 0, { flatShading: true }),
    plant: M("plants", 0xffffff, 1),
  };

  // ---- merged geometry, one buffer per material; UVs in metres (planar: plan for flat faces, along the wall else) ----
  const buf = {};
  let slide = 0;   // metres to move a wall's texture along it, so the drawn joints fall between the windows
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
      else { const l = Math.hypot(n[0], n[2]) || 1; B.u.push((q[0] * -n[2] + q[2] * n[0]) / l + slide, q[1]); }
    }
  };
  const quad = (k, a, b, c, d, n) => { put(k, a, b, c, n); put(k, a, c, d, n); };
  // a triangle or quad whose normal comes from its own corners, turned toward `to`
  const face = (k, to, a, b, c, d) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    if (n[0] * to[0] + n[1] * to[1] + n[2] * to[2] < 0) n = n.map((x) => -x);
    put(k, a, b, c, n); if (d) put(k, a, c, d, n);
  };
  // a prism on a ring of [x, z] from y0 to y1; walls `wall`, top `top` (null: none), bottom `bot` (null: none)
  const prism = (ring, y0, y1, wall, top, bot = null) => {
    const r = ccw(ring);
    if (wall) for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length], [nx, nz] = norm([q[1] - p[1], p[0] - q[0]]);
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
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(matrix);
    const P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i += 3) {
      const v = (j) => [P.getX(i + j), P.getY(i + j), P.getZ(i + j)];
      const n = [(N.getX(i) + N.getX(i + 1) + N.getX(i + 2)) / 3, (N.getY(i) + N.getY(i + 1) + N.getY(i + 2)) / 3, (N.getZ(i) + N.getZ(i + 1) + N.getZ(i + 2)) / 3];
      put(k, v(0), v(1), v(2), n);
    }
  };
  const P3 = (u, y, v) => { const [x, z] = UV(u, v); return [x, y, z]; };
  const D3 = (u, y, v) => [u * CT + v * ST, y, -u * ST + v * CT];     // a direction in the building frame
  const rect = (u0, u1, v0, v1) => [UV(u0, v0), UV(u1, v0), UV(u1, v1), UV(u0, v1)];
  const slab = (k, u0, u1, v0, v1, y0, y1, top = k) => prism(rect(u0, u1, v0, v1), y0, y1, k, top);
  const cyl = (r, h, n = 14) => new THREE.CylinderGeometry(r, r, h, n, 1);
  const at3 = (u, y, v, m = new THREE.Matrix4()) => { const [x, , z] = P3(u, 0, v); return new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(TH)).multiply(m); };

  // ---- instanced parts: boxes placed in the building frame, or (at) in x, z ----
  const inst = {};
  const box = (k, u, y, v, su, sy, sv, rotY = 0) => { const [x, z] = UV(u, v); (inst[k] ||= []).push({ x, y, z, sx: su, sy, sz: sv, rotY: TH + rotY }); };
  const boxAt = (k, x, y, z, sx, sy, sz, rotY = 0) => (inst[k] ||= []).push({ x, y, z, sx, sy, sz, rotY });

  /*
   * A wall of the hall from s to e ([u, v], the outside on the left going that way), y0 to y1, with openings cut in it:
   * { a, b, y0, y1, k, d }: from a to b metres along, filled with k, d metres back.
   */
  const wall = (k, s, e, y1, holes = [], joint = 0) => {
    const L = Math.hypot(e[0] - s[0], e[1] - s[1]), d = [(e[0] - s[0]) / L, (e[1] - s[1]) / L], n = [d[1], -d[0]], N = D3(n[0], 0, n[1]), A = D3(d[0], 0, d[1]);
    const P = (a, y, back = 0) => P3(s[0] + d[0] * a - n[0] * back, y, s[1] + d[1] * a - n[1] * back);
    const [x0, , z0] = P(joint, 0), al = x0 * -N[2] + z0 * N[0]; slide = -al;
    const cuts = [...new Set([0, L, ...holes.flatMap((h) => [h.a, h.b])])].sort((p, q) => p - q);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const a = cuts[i], b = cuts[i + 1], here = holes.filter((h) => h.a < b - 1e-6 && h.b > a + 1e-6).sort((p, q) => p.y0 - q.y0);
      let y = 0;
      for (const h of [...here, { y0: y1, y1 }]) { if (h.y0 > y + 1e-6) quad(k, P(a, y), P(b, y), P(b, h.y0), P(a, h.y0), N); y = Math.max(y, h.y1); }
    }
    for (const { a, b, y0, y1: t, k: fill, d: back = 0.25 } of holes) {
      quad(fill, P(a, y0, back), P(b, y0, back), P(b, t, back), P(a, t, back), N);
      quad(k, P(a, y0), P(a, y0, back), P(a, t, back), P(a, t), A);
      quad(k, P(b, y0), P(b, y0, back), P(b, t, back), P(b, t), A.map((x) => -x));
      quad(k, P(a, t), P(b, t), P(b, t, back), P(a, t, back), [0, -1, 0]);
      if (y0 > 0) quad("coping", P(a, y0), P(b, y0), P(b, y0, back), P(a, y0, back), [0, 1, 0]);
    }
    slide = 0;
    return { P, L };
  };

  // ---- the computing hall ----
  const H = HALL;
  {
    // west end, from the river side north: a = H.v1 - v
    const w = (v0, v1, y0, y1, k = "glass", d) => ({ a: H.v1 - v1, b: H.v1 - v0, y0, y1, k, d }), holes = [];
    const pane = (v0, v1, y0, y1) => { holes.push(w(v0, v1, y0, y1)); const v = (v0 + v1) / 2, y = (y0 + y1) / 2; box("frame", H.u0 + 0.21, y, v, 0.08, y1 - y0, 0.07); box("frame", H.u0 + 0.21, y0 + (y1 - y0) * 0.68, v, 0.06, 0.07, v1 - v0); };
    for (let i = 0; i < 9; i++) {
      const c = 17.7 + BAY * i;
      pane(c - 1.05, c + 1.05, 5.4, 8.25);
      if (i === 7) { pane(c - 1.05, c + 1.05, 2.96, 4.1); holes.push(w(c - 0.15, c + 0.85, 0, 2.2, "door", 0.15)); }
      else pane(c - 1.05, c + 1.05, 1.15, 4.1);
    }
    pane(13.84, 15.38, 5.4, 8.25); pane(-4.0, -2.05, 5.4, 8.15); pane(-0.43, 1.57, 5.4, 8.15);
    holes.push(w(-3.4, -1.4, 0, 2.1, "door", 0.15), w(0.9, 2.0, 0, 2.1, "door", 0.15), w(2.7, 9.3, 0, 4.3, "door", 0.35), w(51.1, 57.1, 0, 6.3, "door", 0.35));
    // the panels' joints fall halfway between the windows
    wall("precast", [H.u0, H.v1], [H.u0, H.v0], H.top, holes, H.v1 - (17.7 + BAY / 2));
    for (const [v0, v1, y1] of [[2.7, 9.3, 4.3], [51.1, 57.1, 6.3]]) for (let y = 0.55; y < y1; y += 0.6) box("frame", H.u0 + 0.33, y, (v0 + v1) / 2, 0.06, 0.04, v1 - v0);   // the big doors' sections
    // north wall, behind the pavilion and the entry court
    wall("ribs", [H.u0, H.v0], [H.u1, H.v0], H.top, [], 0);
    // east wall: two doors, assumed
    wall("precast", [H.u1, H.v0], [H.u1, H.v1], H.top, [{ a: 14, b: 15.1, y0: 0, y1: 2.2, k: "door", d: 0.15 }, { a: 47.6, b: 49.6, y0: 0, y1: 2.2, k: "door", d: 0.15 }], 0);
    // the river side: a = H.u1 - u. Four pairs of small openings one over the other, and three doors
    const s = (u, r, y0, y1, k) => ({ a: H.u1 - u - r, b: H.u1 - u + r, y0, y1, k, d: 0.15 });
    wall("precast", [H.u1, H.v1], [H.u0, H.v1], H.low, [...[4.4, 11.6, 21.2, 27.6].flatMap((u) => [s(u, 0.36, 5.75, 6.45, "frame"), s(u, 0.36, 6.95, 7.65, "frame")]), ...[-45.2, -12.7, -2.6].map((u) => s(u, 0.5, 0, 2.15, "door"))], 0);
    // roof: nearly flat, then down to the river side
    const inA = H.u0 + 0.3, inB = H.u1 - 0.3, inN = H.v0 + 0.3, inS = H.v1 - 0.3;
    quad("roof", P3(inA, H.roofN, inN), P3(inB, H.roofN, inN), P3(inB, H.roofN - 0.15, H.bend), P3(inA, H.roofN - 0.15, H.bend), [0, 1, 0]);
    quad("roof", P3(inA, H.roofN - 0.15, H.bend), P3(inB, H.roofN - 0.15, H.bend), P3(inB, H.roofS, inS), P3(inA, H.roofS, inS), D3(0, 1, 0.17));
    // parapets' inner faces and copings
    const lip = (a, b, c, d, y, to, base) => {
      quad("roof", P3(...[c[0], base, c[1]]), P3(d[0], base, d[1]), P3(d[0], y, d[1]), P3(c[0], y, c[1]), D3(to[0], 0, to[1]));
      quad("coping", P3(a[0], y, a[1]), P3(b[0], y, b[1]), P3(d[0], y, d[1]), P3(c[0], y, c[1]), [0, 1, 0]);
    };
    lip([H.u0, H.v0], [H.u1, H.v0], [inA, inN], [inB, inN], H.top, [0, 1], H.roofN - 0.2);
    lip([H.u0, H.v1], [H.u0, H.v0], [inA, inS], [inA, inN], H.top, [1, 0], H.roofS - 0.2);
    lip([H.u1, H.v0], [H.u1, H.v1], [inB, inN], [inB, inS], H.top, [-1, 0], H.roofS - 0.2);
    lip([H.u1, H.v1], [H.u0, H.v1], [inB, inS], [inA, inS], H.low, [0, -1], H.roofS - 0.2);
    // the west and east parapets' ends above the river side's lower one
    for (const [a, b] of [[H.u0, inA], [inB, H.u1]]) quad("precast", P3(a, H.low, H.v1), P3(b, H.low, H.v1), P3(b, H.top, H.v1), P3(a, H.top, H.v1), D3(0, 0, 1));
    for (const [u, to] of [[inA, 1], [inB, -1]]) quad("roof", P3(u, H.low, H.v1), P3(u, H.low, inS), P3(u, H.top, inS), P3(u, H.top, H.v1), D3(to, 0, 0));
  }

  // ---- the office pavilion: everything along its roof edge, by distance s from the hall's wall at the entrance ----
  const edge = roundRing(PAV), START = 15 - 8.62;     // (the roof edge's first 6.4 m are inside the hall)
  const cum = [0]; for (let i = 1; i < edge.length; i++) cum.push(cum[i - 1] + Math.hypot(edge[i][0] - edge[i - 1][0], edge[i][1] - edge[i - 1][1]));
  const END = cum[cum.length - 1] - START - 7.05;     // (nor its last 7 m)
  const insets = new Map(), inset = (d) => { if (!insets.has(d)) insets.set(d, d ? offset(edge, -d) : edge); return insets.get(d); };
  // the point s metres along, d metres in from the edge (negative: out), and the way out there
  const along = (s, d) => {
    const t = Math.min(Math.max(s + START, 0), cum[cum.length - 1] - 1e-6); let i = 0; while (cum[i + 1] <= t) i++;
    const f = (t - cum[i]) / (cum[i + 1] - cum[i]), r = inset(d), a = r[i], b = r[i + 1], e = norm([b[0] - a[0], b[1] - a[1]]);
    return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, out: [e[1], -e[0]], dir: e };
  };
  const stops = (s0, s1) => [s0, ...cum.map((c) => c - START).filter((c) => c > s0 + 1e-4 && c < s1 - 1e-4), s1];
  // a band following the edge from s0 to s1: its outer face at inset d0, and, given d1, its top, bottom and ends
  const band = (k, s0, s1, d0, y0, y1, d1 = null, top = k) => {
    const S = stops(s0, s1), pt = (s, d, y) => { const p = along(s, d); return [p.x, y, p.z]; };
    for (let i = 0; i + 1 < S.length; i++) {
      const a = S[i], b = S[i + 1] - 1e-5, o = along((a + b) / 2, d0).out;
      quad(k, pt(a, d0, y0), pt(b, d0, y0), pt(b, d0, y1), pt(a, d0, y1), [o[0], 0, o[1]]);
      if (d1 !== null) {
        quad(top, pt(a, d0, y1), pt(b, d0, y1), pt(b, d1, y1), pt(a, d1, y1), [0, 1, 0]);
        if (y0 > 0.3) quad(k, pt(a, d0, y0), pt(b, d0, y0), pt(b, d1, y0), pt(a, d1, y0), [0, -1, 0]);
      }
    }
    if (d1 !== null) for (const [s, g] of [[s0, -1], [s1 - 1e-5, 1]]) { const e = along(s, d0).dir; quad(k, pt(s, d0, y0), pt(s, d1, y0), pt(s, d1, y1), pt(s, d0, y1), [e[0] * g, 0, e[1] * g]); }
  };
  const PY = PAV_Y, GL = 1.0;                          // the glass line, in from the roof edge
  band("glass", -0.3, END + 0.3, GL, 0, PY.glass + 0.1);
  // the roof edge: the soffit flares out and up to a thin nose, then slopes back to the lip round the planted roof
  {
    const prof = [[1.1, PY.glass - 0.02], [0.3, PY.glass + 0.22], [0, PY.glass + 0.62], [0.1, PY.glass + 1.0], [0.55, PY.lip], [0.95, PY.lip], [0.95, PY.roof - 0.15]];
    const S = stops(-2, END + 2);
    for (let j = 0; j + 1 < prof.length; j++) for (let i = 0; i + 1 < S.length; i++) {
      const [d0, y0] = prof[j], [d1, y1] = prof[j + 1], a = along(S[i], d0), b = along(S[i + 1] - 1e-5, d0), c = along(S[i + 1] - 1e-5, d1), e = along(S[i], d1), o = a.out;
      face("corten", j === 5 ? [-o[0], 0, -o[1]] : [o[0], [-3, -1, 0, 1, 5][j], o[1]], [a.x, y0, a.z], [b.x, y0, b.z], [c.x, y1, c.z], [e.x, y1, e.z]);
    }
    prism(inset(0.95), PY.roof - 0.1, PY.roof, null, "sedum");
  }
  // Corten piers between the glass, with the round corners of each opening; [from, to], metres along
  const PIERS = [[-0.2, 3.4], [24.5, 29.5], [38.5, 41], [62.2, 66.6], [111.5, 114.5], [123, 127], [135.5, 139.5], [147.5, END + 0.2]];
  const FINS = [[47, 59.5]];
  const inPier = (s, m = 0) => PIERS.some(([a, b]) => s > a - m && s < b + m), inFins = (s) => FINS.some(([a, b]) => s > a - 0.2 && s < b + 0.2), fillets = [];
  for (const [a, b] of PIERS) {
    band("corten", a, b, 0.42, -0.03, PY.glass + 0.12, 1.15);
    for (const [s, g] of [[a, -1], [b, 1]]) {
      if (s < 0.5 || s > END - 0.5) continue;
      const p = along(s + g * 0.01, GL - 0.12), rot = -Math.atan2(p.dir[1], p.dir[0]);
      fillets.push({ ...p, y: PY.glass + 0.1, rot, sx: g, sy: -1 }, { ...p, y: -0.03, rot, sx: g, sy: 1 });
    }
  }
  for (let s = 0.75; s < END; s += 1.5) {
    if (inPier(s, 0.25) || inFins(s)) continue;
    const p = along(s, GL - 0.05); boxAt("frame", p.x, PY.glass / 2, p.z, 0.07, PY.glass + 0.1, 0.16, -Math.atan2(p.dir[1], p.dir[0]));
  }
  for (const [a, b] of FINS) for (let s = a; s <= b; s += 0.78) { const p = along(s, 0.62); boxAt("corten", p.x, PY.glass / 2 + 0.05, p.z, 0.12, PY.glass + 0.16, 0.62, -Math.atan2(p.dir[1], p.dir[0])); }
  // a transom, and the base
  for (const [a, b] of gaps([0, END], PIERS.map(([p, w]) => [p + 0.15, w - 0.15]))) { band("frame", a, b, GL - 0.06, 2.75, 2.83, GL + 0.05); band("frame", a, b, GL - 0.08, -0.02, 0.14, GL + 0.05); }
  // the entrance: two pairs of doors in a frame, in the west face
  { const p = along(8.2, GL - 0.1), rot = -Math.atan2(p.dir[1], p.dir[0]); boxAt("frame", p.x, 1.3, p.z, 4.0, 2.6, 0.14, rot); for (const g of [-0.95, 0.95]) for (const h of [-0.44, 0.44]) boxAt("door", p.x + p.dir[0] * (g + h) + p.out[0] * 0.06, 1.18, p.z + p.dir[1] * (g + h) + p.out[1] * 0.06, 0.74, 2.1, 0.06, rot); }

  // clerestories: a corner a of the roof lifted to `top`, falling to b and d; glass under the two raised sides
  const PEAKS = [
    { a: [-21.6, -4.4], b: [-10.2, -11.2], d: [-21.3, 5.4], top: 8.4 },
    { a: [25.2, -64.6], b: [35.2, -64.2], d: [24.8, -52.6], top: 8.2 },
    { a: [24.7, -50.4], b: [34.9, -49.9], d: [24.3, -41.2], top: 7.7 },
  ];
  for (const { a, b, d, top } of PEAKS) {
    const y = PY.roof + 0.1, th = 0.24, A = [a[0], top, a[1]], B = [b[0], y, b[1]], C = [d[0], y, d[1]];
    // the lifted roof reaches out past its glass
    const mid = [(a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3], grow = (p, k) => [mid[0] + (p[0] - mid[0]) * k, p[1], mid[1] + (p[2] - mid[1]) * k];
    const R = [grow(A, 1.12), grow(B, 1.05), grow(C, 1.05)], low = R.map((p) => [p[0], p[1] - th, p[2]]);
    face("corten", [0, 1, 0], ...R); face("corten", [0, -1, 0], ...low);
    for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; face("corten", [(R[i][0] + R[j][0]) / 2 - mid[0], 0, (R[i][2] + R[j][2]) / 2 - mid[1]], R[i], R[j], low[j], low[i]); }
    for (const E of [B, C]) {
      const foot = PY.roof - 0.05, to = [(A[0] + E[0]) / 2 - mid[0], 0, (A[2] + E[2]) / 2 - mid[1]];
      face("glass", to, [A[0], foot, A[2]], [E[0], foot, E[2]], [E[0], y - 0.1, E[2]], [A[0], top - 0.14, A[2]]);
      const L = Math.hypot(E[0] - A[0], E[2] - A[2]), rot = -Math.atan2(E[2] - A[2], E[0] - A[0]);
      for (let s = 0.06; s < L - 1.2; s += 2.1) { const f = s / L, h = (top - 0.12) * (1 - f) + (y - 0.1) * f - foot; boxAt("frame", A[0] + (E[0] - A[0]) * f, foot + h / 2, A[2] + (E[2] - A[2]) * f, 0.08, h, 0.14, rot); }
    }
  }

  // ---- the cryoplant's yard: precast walls, the plant on its slab, the tanks ----
  {
    const Y = YARD, t = 0.25;
    slab("concrete", Y.u0 + 0.1, Y.u1 + 0.05, Y.v0 + 0.15, Y.v1 - 0.1, 0, 0.16);
    // a wall along u with gaps for doors: [from, to, the opening's top]
    const run = (v0, gap) => {
      let u = Y.u0;
      for (const [a, b, h] of [...gap, [Y.u1 + 0.1, 0, 0]]) { slab("precast", u, a, v0, v0 + t, 0, Y.h, "coping"); if (b) { slab("precast", a, b, v0, v0 + t, h, Y.h, "coping"); prism(rect(a, b, v0, v0 + t), h, h + 0.01, null, null, "precast"); slab("door", a - 0.06, b + 0.06, v0 + 0.08, v0 + 0.16, 0, h + 0.05); } u = b; }
    };
    run(Y.v0 + 0.05, [[-63.3, -62.1, 2.75], [-50.9, -49, 2.75]]);
    run(Y.v1 - t, [[-86, -80, 4.4], [-60, -54, 4.4]]);
    slab("precast", Y.u0, Y.u0 + t, Y.v0 + 0.05 + t, Y.v1 - t, 0, Y.h, "coping");
    // pilasters on the walls' inside
    for (let u = Y.u0 + 3.5; u < Y.split - 0.5; u += 3.5) box("coping", u, 2.85, Y.v0 + 0.05 + t + 0.12, 0.3, 5.3, 0.3);
    for (let v = Y.v0 + 3.8; v < Y.v1 - 1; v += 3.5) box("coping", Y.u0 + t + 0.12, 2.85, v, 0.3, 5.3, 0.3);
    // the plant
    const p = { u0: Y.split, u1: Y.u1 - 1.4, v0: Y.v0 + 0.75, v1: Y.v1 - 0.9 };
    slab("cladding", p.u0, p.u1, p.v0, p.v1, 0.1, Y.plant, "roof");
    for (const [a, b, c, d] of [[p.u0 - 0.08, p.u1 + 0.08, p.v0 - 0.08, p.v0 + 0.2], [p.u0 - 0.08, p.u1 + 0.08, p.v1 - 0.2, p.v1 + 0.08], [p.u0 - 0.08, p.u0 + 0.2, p.v0 + 0.2, p.v1 - 0.2], [p.u1 - 0.2, p.u1 + 0.08, p.v0 + 0.2, p.v1 - 0.2]]) slab("coping", a, b, c, d, Y.plant - 0.25, Y.plant + 0.3);
    for (let u = p.u0 + 3; u < p.u1 - 2; u += 5.4) for (const v of [p.v0 - 0.02, p.v1 + 0.02]) box("frame", u + 1.2, 6.35, v, 3.4, 0.9, 0.12);
    for (const v of [0, 5.4, 10.8]) box("frame", p.u0 - 0.02, 3.2, v + 0.7, 0.12, 2.6, 2.6);
    // liquid nitrogen, upright; helium, lying along v on saddles
    const cap = new THREE.SphereGeometry(1.5, 14, 5, 0, Math.PI * 2, 0, Math.PI / 2);
    for (const v of [0.2, 4.7, 9.2]) { addGeo("tank", cyl(1.5, 8.2), at3(-87.2, 4.9, v)); addGeo("tank", cap, at3(-87.2, 9, v)); for (const g of [-0.9, 0.9]) for (const h of [-0.9, 0.9]) box("frame", -87.2 + g, 0.5, v + h, 0.22, 0.9, 0.22); box("frame", -85.55, 1.5, v, 0.5, 1.6, 0.7); }
    const lie = new THREE.Matrix4().makeRotationX(Math.PI / 2), end = new THREE.SphereGeometry(1.25, 14, 8);
    for (const u of [-82.6, -79]) { addGeo("tank", cyl(1.25, 11), at3(u, 2.2, 4.6, lie)); for (const g of [-5.5, 5.5]) addGeo("tank", end, at3(u, 2.2, 4.6 + g, new THREE.Matrix4().makeScale(1, 1, 0.45))); for (const g of [-3.8, 3.8]) box("concrete", u, 0.65, 4.6 + g, 2, 1.1, 0.5); }
    for (const v of [12.4, 14.2]) box("unit", -88, 1.75, v, 1.8, 3.2, 1.3);       // vaporizers
    // pipes: from the tanks into the plant, and from the plant into the hall
    const lay = new THREE.Matrix4().makeRotationZ(Math.PI / 2);
    for (const v of [11.1, 11.6]) { addGeo("coping", cyl(0.13, 9.8, 8), at3(-81, 3.7, v, lay)); for (const u of [-85.6, -81, -77.4]) box("frame", u, 1.85, v, 0.12, 3.5, 0.12); }
    for (const v of [11.2, 12, 12.8]) addGeo("coping", cyl(0.22, 1.7, 8), at3(-48.1, 6.5, v, lay));
    if (rooftop) {
      for (const u of [-72.5, -66.5, -60.5]) { box("unit", u, Y.plant + 1.0, 4, 4.4, 1.9, 5.2); for (const g of [-1.2, 1.2]) addGeo("frame", cyl(0.95, 0.2, 14), at3(u, Y.plant + 2.0, 4 + g)); }
      for (const v of [0, 3, 6, 9]) addGeo("coping", cyl(0.35, 3, 10), at3(-52.5, Y.plant + 1.4, v));
    }
  }

  // ---- the hall's rooftop (all assumed): air handlers on curbs with ducts, exhaust fans, a walkway ----
  if (rooftop) {
    const y = H.roofN - 0.1;
    for (const [u, v] of [[-32, 9], [-6, 9], [20, 9], [-32, 33], [-6, 33], [20, 33]]) {
      box("coping", u, y + 0.2, v, 8.4, 0.6, 2.8); box("unit", u, y + 1.55, v, 8.2, 2.1, 2.6);
      for (const g of [-2.6, 0]) addGeo("frame", cyl(0.8, 0.14, 14), at3(u + g, y + 2.66, v));
      box("coping", u + 5.7, y + 0.95, v, 3.2, 0.9, 1.3); box("coping", u + 6.7, y + 0.6, v, 1.2, 1.2, 1.5);
    }
    const r = rng(3733);
    for (let i = 0; i < 9; i++) { const u = -40 + i * 9.6 + r() * 2; addGeo("unit", cyl(0.55, 0.9, 10), at3(u, y + 0.35, 20.5 + (i % 3) * 1.4)); addGeo("coping", cyl(0.75, 0.16, 10), at3(u, y + 0.86, 20.5 + (i % 3) * 1.4)); }
    box("door", 0, y + 0.02, 26, 82, 0.1, 1.0);
  }

  // ---- landscape ----
  /*
   * The site's ground, one picture painted the way south-works-ground paints its own, from the same cells, so the two run
   * together with no edge. Round the buildings, the court, the loop and the drives it turns to prairie, in the same colours.
   */
  const pairs = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const cells = COVER.rows.map((row) => [...row.matchAll(/([a-z])(\d*)/g)].map(([, c, n]) => c.repeat(+(n || 1))).join("")), [X0, Z0, X1, Z1] = COVER.box, GW = cells[0].length, GH = cells.length, CW = (X1 - X0) / GW, CH = (Z1 - Z0) / GH;
  const cellAt = (x, z) => cells[Math.max(0, Math.min(GH - 1, Math.floor((z - Z0) / CH)))][Math.max(0, Math.min(GW - 1, Math.floor((x - X0) / CW)))];
  const ground = (roadLines) => {
    const V = SITE.map(([x, z]) => new THREE.Vector2(x, -z)), g = new THREE.ShapeGeometry(new THREE.Shape(V)); g.rotateX(-Math.PI / 2); g.translate(0, 0.05, 0);
    const P = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < P.count; i++) uv.setXY(i, (P.getX(i) - X0) / (X1 - X0), 1 - (P.getZ(i) - Z0) / (Z1 - Z0));
    const mesh = new THREE.Mesh(g, mats.cover); mesh.name = "cover"; root.add(mesh);
    if (typeof document === "undefined") { mats.cover.color.set(LAND.j); return; }
    const rnd = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
    const drift = (x, z, k, s) => { const u = x / k + 500, v = z / k + 500, i = Math.floor(u), j = Math.floor(v), a = ease(0, 1, u - i), b = ease(0, 1, v - j), q = (m, n) => rnd(i + m + s, j + n - s); return (q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - b) + (q(0, 1) * (1 - a) + q(1, 1) * a) * b; };
    // how far each cell is from the buildings and paving, from the drives, and from the site's edge
    const ringDist = (p, r) => { let d = Infinity; for (let i = 0; i < r.length; i++) d = Math.min(d, segDist(p, r[i], r[(i + 1) % r.length])); return d; }, lineDist = (p, L) => { let d = Infinity; for (let i = 1; i < L.length; i++) d = Math.min(d, segDist(p, L[i - 1], L[i])); return d; };
    const built = [edge, COURT, APRON, rect(H.u0, H.u1, H.v0, H.v1), rect(YARD.u0, YARD.u1, YARD.v0, YARD.v1)], near = [];
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
      const p = [X0 + (i + 0.5) * CW, Z0 + (j + 0.5) * CH], b = Math.min(...built.map((r) => inRing(p, r) ? 0 : ringDist(p, r)), lineDist(p, roadLines[4]));
      near.push([b, Math.min(...roadLines.slice(0, 4).map((L) => lineDist(p, L))), inRing(p, SITE) ? ringDist(p, SITE) : 0, cells[j][i] === "l" ? 0 : 1]);
    }
    const N = 6, w = GW * N, h = GH * N, canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d"), image = ctx.createImageData(w, h), px = image.data, rgb = (c) => [c >> 16, (c >> 8) & 255, c & 255], kind = cells.map((r) => [...r].map((c) => rgb(LAND[c]))), PRAIRIE = [LAND.g, LAND.b, LAND.a, LAND.j, LAND.c].map(rgb);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      // the same jitter as south-works-ground's, at its 1.33 m a pixel
      const X = x >> 1, Y = y >> 1, fx = Math.min(Math.max((x + 0.5) / N - 0.5 + (rnd(X, Y) - 0.5) * 0.7, 0), GW - 1.001), fy = Math.min(Math.max((y + 0.5) / N - 0.5 + (rnd(Y, X + 9173) - 0.5) * 0.7, 0), GH - 1.001);
      const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, at = j * GW + i, o = (y * w + x) * 4, blend = (k, f) => (f(k[0]) * (1 - u) + f(k[1]) * u) * (1 - v) + (f(k[2]) * (1 - u) + f(k[3]) * u) * v;
      const four = [near[at], near[at + 1], near[at + GW], near[at + GW + 1]], D = (n) => blend(four, (q) => q[n]), mx = X0 + (x + 0.5) / N * CW, mz = Z0 + (y + 0.5) / N * CH;
      const n = drift(mx, mz, 17, 3) - 0.5, plant = Math.max(1 - ease(20, 60, D(0) + n * 44), 0.9 * (1 - ease(5, 17, D(1) + n * 12))) * ease(2, 16, D(2) + n * 10) * D(3);
      const t = Math.min(3.999, Math.max(0, (0.62 * drift(mx, mz, 13, 40) + 0.38 * drift(mx, mz, 4.2, 90)) * 5.4 - 0.4)), T = Math.floor(t), l = 0.95 + 0.1 * rnd(X + 77, Y + 31), m = 0.9 + 0.2 * rnd(x + 5, y + 811);
      const c = [kind[j][i], kind[j][i + 1], kind[j + 1][i], kind[j + 1][i + 1]];
      for (let k = 0; k < 3; k++) px[o + k] = Math.min(255, blend(c, (q) => q[k]) * l * (1 - plant) + (PRAIRIE[T][k] * (1 - t + T) + PRAIRIE[T + 1][k] * (t - T)) * m * plant);
      px[o + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; mats.cover.map = map; T.cover = map;
  };
  const roadLines = ROADS.map((R) => R.p.map(ll)), plants = [], tufts = [], trees = [], bushes = [];
  const green = (r, dry = 0.4) => (r() < dry ? [0xa89f6c, 0x98966e, 0xb3a878, 0x8a8a63] : LEAF)[Math.floor(r() * 4)];
  const plantAt = (x, y, z, w, h, c) => plants.push([x, y, z, w, h, c]), tuft = (x, y, z, w, h, c) => tufts.push([x, y, z, w, h, c]);
  {
    const r = rng(55), roof = inset(1.9);
    for (let i = 0; i < 420; i++) { const p = [-24 + r() * 62, -67 + r() * 75]; if (inRing(p, roof) && p[0] * ST + p[1] * CT < H.v0 - 0.8 && !PEAKS.some((k) => inRing(p, [[k.a[0] - 1, k.a[1] - 1], [k.b[0] + 1, k.b[1] - 1], [k.b[0] + 1, k.b[1] + 1], [k.d[0], k.d[1] + 1.5], [k.d[0] - 1, k.d[1] + 1]]))) plantAt(p[0], PY.roof + 0.05, p[1], 0.35 + r() * 0.45, 0.2 + r() * 0.25, green(r, 0.35)); }
  }
  if (landscape) {
    ground(roadLines);
    const strip = (k, q, w, y) => { for (let i = 0; i + 1 < q.length; i++) { const at = (j) => { const a = q[Math.max(0, j - 1)], b = q[Math.min(q.length - 1, j + 1)], d = norm([b[0] - a[0], b[1] - a[1]]), p = q[j]; return [[p[0] - d[1] * w / 2, y, p[1] + d[0] * w / 2], [p[0] + d[1] * w / 2, y, p[1] - d[0] * w / 2]]; }, [a, b] = at(i), [c, d] = at(i + 1); quad(k, a, b, d, c, [0, 1, 0]); } };
    for (const q of TRACKS) strip("track", q, 3.6, 0.07);
    strip("path", pairs(COVER.path), 2.4, 0.07);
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
        // curbs both sides, left out where another road or the paving joins
        for (const g of [-1, 1]) {
          const a = [p[0] + np[0] * (h + 0.1) * g, p[1] + np[1] * (h + 0.1) * g], b = [q[0] + nq[0] * (h + 0.1) * g, q[1] + nq[1] * (h + 0.1) * g], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.5)), rot = -Math.atan2(b[1] - a[1], b[0] - a[0]);
          for (let m = 0; m < n; m++) {
            const f = (m + 0.5) / n, c = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
            if (inRing(c, COURT) || inRing(c, APRON) || roadLines.some((l, j) => j !== i && l.some((e, t) => t > 0 && segDist(c, l[t - 1], e) < ROADS[j].w / 2 + 1.1))) continue;
            boxAt("concrete", c[0], 0.12, c[1], L / n + 0.02, 0.26, 0.2, rot);
          }
        }
      }
    }
    // the loop's two ends, rounded where its pieces meet
    for (const [x, z] of [roadLines[4].at(-1), roadLines[5].at(-1)]) prism(Array.from({ length: 14 }, (_, k) => [x + 2.9 * Math.cos((k * Math.PI) / 7), z + 2.9 * Math.sin((k * Math.PI) / 7)]), 0, 0.16, null, "asphalt");
    // the entry court's pavers; the truck apron at the west end; a gravel margin round the hall
    prism(COURT, 0, 0.27, "concrete", "paver");
    prism(APRON, 0, 0.22, "concrete", "concrete");
    prism(rect(H.u0 + 0.5, H.u1 + 1.4, H.v0 + 0.5, H.v1 + 1.4), 0, 0.09, null, "concrete");
    // the walk along the pavilion's north side, and the terrace round the wing's end with its low Corten wall
    band("concrete", 17.6, 68.5, -2.9, 0, 0.27, GL);
    band("corten", 68.5, 97, -5.2, 0, 0.75, -4.95); band("concrete", 68.5, 97, -4.95, 0, 0.27, GL, "paver");
    // the court: Corten bollards, benches, and beds of grasses along the hall's north wall
    for (let i = 0; i < 8; i++) { const [x, z] = UV(-45 + i * 2.5, -13.2 - 1.2 * Math.sin(i * 0.4)); boxAt("corten", x, 0.75, z, 0.22, 1.05, 0.22, TH); }
    for (const u of [-43, -38, -33]) { box("concrete", u, 0.48, -10, 3, 0.45, 0.6); }
    slab("corten", -46.2, -27.6, -9.1, -5.1, 0.2, 0.55, "sedum");
    const r = rng(8080);
    for (let i = 0; i < 90; i++) { const [x, z] = UV(-46 + r() * 18, -8.8 + r() * 3.4); tuft(x, 0.5, z, 0.45 + r() * 0.35, 0.6 + r() * 0.5, green(r)); }
    for (const u of [-44, -39.5, -35, -30.5]) { const [x, z] = UV(u, -7.1); trees.push([x, z, 0.62]); }
    // grasses in the meadow by the building
    for (let i = 0; i < 620; i++) {
      const d = 4 + 34 * r() * r(), p = along(14 + r() * 100, 0), x = p.x + p.out[0] * d, z = p.z + p.out[1] * d;
      if (inRing([x, z], SITE) && !inRing([x, z], edge) && !inRing([x, z], COURT) && !inRing([x, z], offset(rect(H.u0, H.u1, H.v0, H.v1), 2)) && roadLines.every((L) => L.every((e, k) => k === 0 || segDist([x, z], L[k - 1], e) > 5))) tuft(x, 0.02, z, 0.5 + r() * 0.6, 0.55 + r() * 0.65, green(r, 0.6));
    }
    // trees: along the drive (9 m off its centre) and in groups in the meadow, kept off buildings, roads and paving
    const keepOut = [offset(edge, 6), offset(rect(H.u0, H.u1, H.v0, H.v1), 6), offset(rect(YARD.u0, YARD.u1, YARD.v0, YARD.v1), 4), COURT, APRON];
    const clear = (p, m) => inRing(p, SITE) && !keepOut.some((k) => inRing(p, k)) && roadLines.every((L) => L.every((a, k) => k === 0 || segDist(p, L[k - 1], a) > m));
    for (const L of [roadLines[0], roadLines[1], roadLines[2]]) for (let k = 1; k < L.length; k++) {
      const a = L[k - 1], b = L[k], len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = norm([b[0] - a[0], b[1] - a[1]]);
      for (let s = 6; s < len; s += 15) for (const sd of [-9, 9]) {
        if (r() < 0.38) continue;                          // few and uneven, like the young trees on the Drive
        const f = s + (r() - 0.5) * 7, o = sd + (r() - 0.5) * 3, p = [a[0] + d[0] * f + d[1] * o, a[1] + d[1] * f - d[0] * o];
        if (clear(p, 6) || (p[1] < -175 && roadLines.every((Ln) => Ln.every((c, j) => j === 0 || segDist(p, Ln[j - 1], c) > 6)))) trees.push(p);
      }
    }
    for (let g = 0; g < 22; g++) {
      const c = [-140 + r() * 220, -165 + r() * 270];
      for (let t = 0; t < 4; t++) {
        const p = [c[0] + (r() - 0.5) * 18, c[1] + (r() - 0.5) * 18];
        if (clear(p, 7) && !"def".includes(cellAt(...p)) && trees.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 6)) trees.push(p);
      }
    }
    // the bushes south-works-ground leaves out here, where they still have room
    for (let i = 0; i < COVER.bush.length; i += 3) { const [x, z, k] = COVER.bush.slice(i, i + 3); if (clear([x, z], 6)) bushes.push([x, z, k]); }
  }

  // ---- emit: the merged meshes, then the instanced ones ----
  for (const [k, B] of Object.entries(buf)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.u, 2));
    const mesh = new THREE.Mesh(g, mats[k]);
    mesh.name = k;
    root.add(mesh);
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), tint = new THREE.Color();
  const many = (name, geometry, material, list, place) => { if (!list.length) return; const im = new THREE.InstancedMesh(geometry, material, list.length); list.forEach((v, i) => place(im, v, i)); im.name = name; root.add(im); };
  const unit = new THREE.BoxGeometry(1, 1, 1);
  for (const [mat, L] of Object.entries(inst)) many(`${mat}-parts`, unit, mats[mat], L, (im, b, i) => im.setMatrixAt(i, m4.compose(p3.set(b.x, b.y, b.z), q.setFromAxisAngle(Y, b.rotY), s3.set(b.sx, b.sy, b.sz))));
  // the openings' round corners: the piece between a corner and a 1.1 m quarter-round, 0.2 m thick, mirrored by scale (Corten
  // is double-sided)
  {
    const R = 1.1, pts = [new THREE.Vector2(0, 0), new THREE.Vector2(R, 0)];
    for (let i = 1; i < 6; i++) { const a = -Math.PI / 2 - (i * Math.PI) / 12; pts.push(new THREE.Vector2(R + R * Math.cos(a), R + R * Math.sin(a))); }
    pts.push(new THREE.Vector2(0, R));
    const fg = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.2, bevelEnabled: false, curveSegments: 1 });
    fg.translate(0, 0, -0.26);
    many("corten-corners", fg, mats.corten, fillets, (im, f, i) => im.setMatrixAt(i, m4.compose(p3.set(f.x, f.y, f.z), q.setFromAxisAngle(Y, f.rot), s3.set(f.sx, f.sy, 1))));
  }
  {
    // a clump of grass: nine blades leaning out from its foot, seen from both sides, all lit from above (a double-sided material
    // would turn their backs dark)
    const g = new THREE.BufferGeometry(), p = [], n = [];
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4, w = i % 2 ? 0.36 : 0.22, out = i % 2 ? 1 : 0.55, top = i % 2 ? 0.6 : 1, c = Math.cos(a), t = Math.sin(a);
      const A = [-t * w, 0, c * w], B = [t * w, 0, -c * w], C = [c * out, top, t * out]; p.push(...A, ...B, ...C, ...B, ...A, ...C); for (let k = 0; k < 6; k++) n.push(0, 1, 0);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array(108).fill(0), 2));
    many("grasses", g, mats.plant, tufts, (im, [x, y, z, w, h, c], i) => { im.setMatrixAt(i, m4.compose(p3.set(x, y, z), q.setFromAxisAngle(Y, x * 7 + z), s3.set(w, h, w))); im.setColorAt(i, tint.set(c)); });
  }
  many("plants", new THREE.IcosahedronGeometry(1, 0), mats.plant, plants, (im, [x, y, z, w, h, c], i) => { im.setMatrixAt(i, m4.compose(p3.set(x, y + h * 0.35, z), q.setFromAxisAngle(Y, x * 7 + z), s3.set(w, h, w))); im.setColorAt(i, tint.set(c)); });
  // trees and bushes drawn as south-lake-shore-drive and south-works-ground draw theirs: the same shapes, sizes and greens
  if (trees.length) {
    const ball = new THREE.IcosahedronGeometry(1, 1), trunk = new THREE.CylinderGeometry(0.07, 0.12, 1, 5, 1, true); trunk.translate(0, 0.5, 0);
    const T2 = trees.map(([x, z, k = 1]) => { const h = hash(x * 1.3 + z); return { x, z, h: (4.6 + 2.6 * hash(h * 91)) * (k < 1 ? 0.8 : 1), r: (1.6 + 0.9 * hash(h * 71)) * (k < 1 ? 0.75 : 1), c: h }; });
    many("trees-trunks", trunk, mats.trunk, T2, (im, t, i) => im.setMatrixAt(i, m4.compose(p3.set(t.x, 0, t.z), q.identity(), s3.set(1, t.h * 0.6, 1))));
    many("trees-crowns", ball, mats.leaf, T2.flatMap((t) => [[t.x, t.h * 0.62, t.z, t.r, t.h * 0.34, t.c], [t.x + t.r * 0.35, t.h * 0.76, t.z - t.r * 0.3, t.r * 0.68, t.h * 0.24, t.c]]), (im, [x, y, z, w, h, c], i) => { im.setMatrixAt(i, m4.compose(p3.set(x, y, z), q.setFromAxisAngle(Y, c * 40), s3.set(w, h, w))); im.setColorAt(i, tint.set(LEAF[Math.floor(hash(c * 17) * 4)])); });
  }
  many("bushes", new THREE.IcosahedronGeometry(1, 0), mats.leaf, bushes, (im, [x, z, k], i) => {
    const h = hash(x * 1.9 + z), w = 1.1 + 0.13 * k + 0.6 * h; im.setMatrixAt(i, m4.compose(p3.set(x, w * 0.45, z), q.setFromEuler(new THREE.Euler(h * 3, h * 50, 0)), s3.set(w * (1 + 0.4 * hash(h * 9)), w * (0.75 + 0.4 * hash(h * 17)), w))); im.setColorAt(i, tint.set(LEAF[Math.floor(hash(h * 29) * 4)]));
  });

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
  root.userData.counts = { triangles, materials: used.size, instances, textures: Object.values(T).filter(Boolean).length };
  return root;
}

// The landscaped site round the building, one ring of [x, z] local metres round origin: clears the city layer's
// buildings and trees
export function quantumParkSouthWorksSite(origin = QUANTUM_PARK_SOUTH_WORKS_CENTRE) {
  const [ox, oz] = shift(origin);
  return SITE.map(([x, z]) => [x + ox, z + oz]);
}

// The computing hall, the office pavilion and the cryoplant's yard for the Development Map's `replaces`: flat closed rings
// [x, z, x, z, ...] of local metres round origin, the same form as lakeShore400BuildingFootprints(). x east, z south.
export function quantumParkSouthWorksBuildingFootprints(origin = QUANTUM_PARK_SOUTH_WORKS_CENTRE) {
  const [ox, oz] = shift(origin), block = (b) => [[b.u0, b.v0], [b.u1, b.v0], [b.u1, b.v1], [b.u0, b.v1]].map(([u, v]) => UV(u, v));
  return [block(HALL), PAV.map(([x, z]) => [x, z]), block(YARD)].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}

// OSM's footprint, [x, z] local metres round CENTRE (for checks)
export const quantumParkSouthWorksOsmFootprint = () => OSM_FOOTPRINT.map(ll);
