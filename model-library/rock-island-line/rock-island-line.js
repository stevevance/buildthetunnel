// Metra's Rock Island District main line through the South Loop, from Polk St (the throat of LaSalle Street Station)
// under the Roosevelt Rd viaduct to 18th St, and a Rock Island District train to run on it: an MP36PH-3S locomotive and
// stainless bilevel gallery cars, the last a cab car. For the film's aerial "river shot" (t = 136.6-150.1 s), where the
// tracks run between Roosevelt Collection and the Target, 500-900 m from the camera.
//
//   import { buildRockIslandLine, rockIslandTrack, buildMetraTrain, rockIslandLineSite } from "./rock-island-line.js";
//   scene.add(buildRockIslandLine({ THREE, origin: city.origin }));
//   const train = buildMetraTrain({ THREE, cars: 6 });      // children: the locomotive, then the cars, front first
//   const track = rockIslandTrack(city.origin);             // [[x, y, z], ...] every 5 m, north to south, y = top of rail
//
// Coordinates: local metres, y up, x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070.
//
// Measured
//   - The centreline is OSM's west main track ("Joliet Sub District", operator Metra: ways 56237888, 56237837,
//     626352348, 626352346, 56237820, 1436819900, 56237827, 56237826), lat 41.87204 to 41.85674, 1,710 m.
//   - Southbound is the west track: south of 16th St OSM tags both mains railway:preferred_direction=forward, and the
//     west one (56237826/7) is drawn north to south, the east one (56237829/30) south to north: right-hand running.
//   - Tracks: three from Polk St to south of Roosevelt Rd, two from there to 18th St; OSM's tracks sit 4.0-4.2 m apart
//     (4.1 m here). In OSM the east (third) track runs on to 41.86157 (16th St) before it joins the second.
//   - Track bed, 2022 Cook County LiDAR (DTM = DSM along the west track): 184.6 m NAVD88 at Polk St (LaSalle's approach
//     is on fill, +3.9 m over the film's 180.66 m datum), 180.3-180.8 m from 9th St to 14th St (at grade: within 0.4 m
//     of the datum, so under Roosevelt Rd the line is neither in a cut nor on fill), then up to 183.1-183.5 m on fill
//     from 15th St to the bridge over 18th St (+2.8 m). The film's ground is flat, so the whole bed is drawn at grade.
// Assumed
//   - Fitted to the neighbours, which are simpler than the ground: the line is nudged west of OSM by up to 2.5 m at
//     Roosevelt Rd (so the east track clears the viaduct's pier, which the bridge model draws square to the road at
//     x = -940.9) and by up to 3.9 m near 14th St (to clear the south-west corner of the bridge model's Clark St ramp
//     site); and the third track joins the second 180 m south of Roosevelt Rd instead of at 16th St, for that ramp.
//   - The bed: ballast 1.7 m beyond the outer track centres, 0.14 m thick; wooden ties (painted on); rails 0.19 m high.
//     No switches, signals, bridges (18th St) or stations.
//   - The train: MP36PH-3S (20.7 m, 3.2 m wide, 4.7 m tall) and gallery cars (25.9 m, 3.0 m wide, 4.84 m tall) to
//     their published sizes as remembered, not checked; shapes and livery from the photographs in
//     model-library/rock-island-line/rock-island-line.md: dark blue locomotive with a red-orange stripe that drops to the nose, thin white
//     and light blue stripes, "Metra" in white; fluted stainless cars with a low row of big windows and a high row of
//     small ones, centre doors and a blue Metra plate; red and white diagonal stripes on the cab car's end.
// Sources: model-library/rock-island-line/rock-island-line.md (OSM, the 2022 LiDAR, four Wikimedia Commons photographs).
// Counts: the line 6,840 triangles and 3 materials; the train (6 cars) 2,092 triangles and 10 materials.
// It needs a browser (or another DOM with <canvas>): the ties and the liveries are painted on canvas textures.
const FILM_ORIGIN = [-87.620063, 41.863968];
export const ROCK_ISLAND_LINE_CENTRE = [-87.63135, 41.8645];
export const ROCK_ISLAND_LINE_GROUND_NAVD88 = 180.66;
const BED_Y = 0.14, TIE_Y = BED_Y + 0.02;
export const ROCK_ISLAND_RAIL_Y = TIE_Y + 0.19;              // top of rail above the film's ground
const SPACING = 4.1, SHOULDER = 1.7, STEP = 5, GAUGE = 1.435;
const Z3A = -290, Z3B = -180;                                 // film z where the third track starts to close on the second, and joins it
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KXF = kx(FILM_ORIGIN[1]);
// OSM's west main track, north to south [lon, lat]
const W_LL = [[-87.6321727, 41.8720441], [-87.6321581, 41.8718236], [-87.6321455, 41.8714932], [-87.6321427, 41.8712132], [-87.6320889, 41.8700736],
  [-87.6320781, 41.8699298], [-87.6320567, 41.869764], [-87.6320299, 41.8696162], [-87.6319548, 41.8692107], [-87.6317938, 41.8683319], [-87.631708, 41.8678565],
  [-87.631649, 41.8675909], [-87.631629, 41.8675206], [-87.6315873, 41.8673731], [-87.6315263, 41.8672], [-87.6314773, 41.8670675], [-87.6313164, 41.866702],
  [-87.6308282, 41.8656154], [-87.6306995, 41.8652479], [-87.6306512, 41.8650122], [-87.6306298, 41.8646966], [-87.6305922, 41.8634261], [-87.6305815, 41.8629807],
  [-87.6305868, 41.862713], [-87.6306145, 41.8623971], [-87.6306523, 41.8619187], [-87.6306558, 41.8618818], [-87.6306647, 41.861694], [-87.6306907, 41.8614286],
  [-87.6307117, 41.8611536], [-87.6307343, 41.8609194], [-87.6307765, 41.8604609], [-87.630791, 41.8603553], [-87.6307963, 41.8602674], [-87.6308143, 41.8601252],
  [-87.6308802, 41.8597267], [-87.6308934, 41.8595511], [-87.6308765, 41.8589075], [-87.6308615, 41.8582602], [-87.6308524, 41.8578668], [-87.6308495, 41.8576732],
  [-87.630832, 41.8571136], [-87.6308156, 41.8567394]];

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const hann = (u) => (Math.abs(u) >= 1 ? 0 : 0.5 * (1 + Math.cos(Math.PI * u)));
// how far west of OSM the line is drawn at film z, to fit the neighbours (see "Assumed")
const nudge = (z) => 2.5 * hann((z + 365) / 200) + 3.9 * hann((z + 105) / 100);
function resample(p, step) {
  const out = [p[0]]; let need = step;
  for (let i = 0; i + 1 < p.length; i++) {
    let [ax, az] = p[i]; const [bx, bz] = p[i + 1]; let seg = Math.hypot(bx - ax, bz - az);
    while (seg >= need) { const f = need / seg; ax += (bx - ax) * f; az += (bz - az) * f; out.push([ax, az]); seg -= need; need = step; }
    need -= seg;
  }
  return out;
}
const smooth = (p) => p.map((q, i) => (i === 0 || i === p.length - 1 ? q : [(p[i - 1][0] + 2 * q[0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * q[1] + p[i + 1][1]) / 4]));
// the unit normal that points east of a line running south
const normals = (p) => p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [dz / l, -dx / l]; });
const d3 = (z) => { const f = clamp01((z - Z3A) / (Z3B - Z3A)); return SPACING * (2 - f * f * (3 - 2 * f)); };   // the third track's offset from the west track
let LINE = null;
// the west (southbound) track in film-local metres, every 5 m, smoothed; its normals; the last index the third track reaches
function line() {
  if (LINE) return LINE;
  let p = resample(W_LL.map(([lon, lat]) => [(lon - FILM_ORIGIN[0]) * KXF, (FILM_ORIGIN[1] - lat) * KZ]), STEP).map(([x, z]) => [x - nudge(z), z]);
  for (let k = 0; k < 16; k++) p = smooth(p);
  p = resample(p, STEP);
  let i3 = 0; p.forEach((q, i) => { if (q[1] <= Z3B) i3 = i; });
  return (LINE = { p, n: normals(p), i3 });
}
const off = (L, d, n = L.p.length) => L.p.slice(0, n).map((q, i) => { const k = d(i); return [q[0] + L.n[i][0] * k, q[1] + L.n[i][1] * k]; });
const TRACKS = () => { const L = line(); return { southbound: L.p, northbound: off(L, () => SPACING), east: off(L, (i) => d3(L.p[i][1]), L.i3 + 1) }; };
// film-local [x, z] to local metres round another origin
const conv = (origin) => {
  if (origin[0] === FILM_ORIGIN[0] && origin[1] === FILM_ORIGIN[1]) return (p) => p;
  const ko = kx(origin[1]);
  return ([x, z]) => [(FILM_ORIGIN[0] + x / KXF - origin[0]) * ko, (origin[1] - (FILM_ORIGIN[1] - z / KZ)) * KZ];
};
/*
 * The option `raised` (for a map whose streets are at y = 0): the line on its real fill south of about 15th St. BED_AT is the top of the
 * ballast at [film z, y], from the 2022 LiDAR less 179.05 m NAVD88 (the st-charles-air-line model's datum); its first 110 m, where the real
 * ground is already 1.4-1.7 m over that datum, are a ramp down to the level part instead. 4.19 across the St. Charles Air Line and
 * the freight line (film z 337-442), so that all three have the top of rail at 4.40 where they cross.
 */
const BED_AT = [[22, BED_Y], [47, 0.32], [87, 0.95], [127, 1.6], [167, 2.2], [207, 2.8], [247, 3.3], [287, 3.72], [337, 4.19], [452, 4.19], [517, 4.4], [2000, 4.4]];
const bedAt = (z) => { let i = 1; while (i < BED_AT.length - 1 && BED_AT[i][0] < z) i++; const [a, b] = [BED_AT[i - 1], BED_AT[i]]; return a[1] + (b[1] - a[1]) * clamp01((z - a[0]) / (b[0] - a[0])); };
// how far the raised line is above the level one: the profile, averaged over 40 m so that no grade changes sharply (still flat over the crossings)
const rise = (z) => { let s = 0; for (let k = -4; k <= 4; k++) s += bedAt(z + k * (z > 337 && z < 452 ? Math.min(5, (z - 337) / 4, (452 - z) / 4) : 5)); return Math.max(0, s / 9 - BED_Y); };
const LOT_WALL_Z = 449, LOT_WALL_X = -883.2;                // the retaining wall along the lots between 16th and 18th St (LiDAR): where it starts, and its line
const BRIDGE_18TH = [679, 699];                             // film z of the abutments' faces at 18th St (LiDAR)
// The centreline of a main track, north to south, every 5 m at top of rail: "southbound" (the west track, outbound
// trains), "northbound" (the second track, 4.1 m east) or "east" (the third track, Polk St to south of Roosevelt Rd)
// raised: true follows the track of buildRockIslandLine({ raised: true })
export function rockIslandTrack(origin = FILM_ORIGIN, which = "southbound", { raised = false } = {}) {
  const t = TRACKS()[which] || TRACKS().southbound, c = conv(origin);
  return (which === "southbound" ? t : resample(t, STEP)).map((q) => { const [x, z] = c(q); return [x, ROCK_ISLAND_RAIL_Y + (raised ? rise(q[1]) : 0), z]; });
}
const bedEdges = () => {
  const L = line(), ids = L.p.map((_, i) => i).filter((i) => i % 2 === 0 || i === L.p.length - 1);
  const west = ids.map((i) => [L.p[i][0] - L.n[i][0] * SHOULDER, L.p[i][1] - L.n[i][1] * SHOULDER]);
  const east = ids.map((i) => { const d = (i <= L.i3 ? d3(L.p[i][1]) : SPACING) + SHOULDER; return [L.p[i][0] + L.n[i][0] * d, L.p[i][1] + L.n[i][1] * d]; });
  return { west, east };
};
// The track bed's outline as one closed ring of local metres [x, z, ...]: clear the city layer's boxes and trees inside
export function rockIslandLineSite(origin = FILM_ORIGIN) {
  const { west, east } = bedEdges(), c = conv(origin), r = [...west, ...east.reverse()].flatMap((q) => c(q));
  return [[...r, r[0], r[1]]];
}
// What it replaces on a basemap: the bed itself (the same ring as the site), and a small OSM building (way 1481589954) just south of 18th St,
// which reaches under the tracks and would stand up through the raised line's fill
const BY_18TH = [[-87.630812, 41.857588], [-87.630811, 41.857562], [-87.630656, 41.857568], [-87.630658, 41.857594], [-87.630812, 41.857588]];
export function rockIslandLineFootprints(origin = ROCK_ISLAND_LINE_CENTRE) {
  return [...rockIslandLineSite(origin), BY_18TH.flatMap(([lon, lat]) => [+((lon - origin[0]) * kx(origin[1])).toFixed(2), +((origin[1] - lat) * KZ).toFixed(2)])];
}
export const ROCK_ISLAND_LINE_BBOX = (() => {                 // [W, S, E, N]
  const { west, east } = bedEdges(), xs = [...west, ...east].map((q) => q[0]), zs = [...west, ...east].map((q) => q[1]);
  return [FILM_ORIGIN[0] + Math.min(...xs) / KXF, FILM_ORIGIN[1] - Math.max(...zs) / KZ, FILM_ORIGIN[0] + Math.max(...xs) / KXF, FILM_ORIGIN[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();

// ---------- geometry helpers: everything is merged into one mesh per material ----------
const mk = () => ({ pos: [], uv: [], idx: [] });
function quad(b, p0, p1, p2, p3, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) {
  const o = b.pos.length / 3; b.pos.push(...p0, ...p1, ...p2, ...p3); uv.forEach((q) => b.uv.push(q[0], q[1])); b.idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
}
function fan(b, pts) { const o = b.pos.length / 3; pts.forEach((p) => { b.pos.push(...p); b.uv.push(0, 0); }); for (let i = 1; i + 1 < pts.length; i++) b.idx.push(o, o + i, o + i + 1); }
function strip(b, P, Q, vs = null) {                           // a ribbon between two lines of points; vs: the texture's v at each station
  const o = b.pos.length / 3;
  P.forEach((p, i) => { b.pos.push(...p, ...Q[i]); b.uv.push(0, vs ? vs[i] : 0, 1, vs ? vs[i] : 0); });
  for (let i = 0; i + 1 < P.length; i++) { const a = o + 2 * i; b.idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
}
function box(b, w, h, d, x, y, z) {
  const x0 = x - w / 2, x1 = x + w / 2, y0 = y - h / 2, y1 = y + h / 2, z0 = z - d / 2, z1 = z + d / 2;
  quad(b, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); quad(b, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
  quad(b, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); quad(b, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
  quad(b, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); quad(b, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
}
function axle(b, r, len, z, seg = 10) {                        // a wheelset: a drum across the track, standing on the rail
  const o = b.pos.length / 3, ring = (i) => { const a = (i / seg) * 2 * Math.PI; return [r + r * Math.cos(a), z + r * Math.sin(a)]; };
  for (let i = 0; i <= seg; i++) { const [y, zz] = ring(i); b.pos.push(-len / 2, y, zz, len / 2, y, zz); b.uv.push(0, 0, 0, 0); }
  for (let i = 0; i < seg; i++) { const a = o + 2 * i; b.idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  for (const s of [-1, 1]) fan(b, Array.from({ length: seg }, (_, i) => { const [y, zz] = ring(i); return [(s * len) / 2, y, zz]; }));
}
function toMesh(THREE, b, mat, name) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2)); g.setIndex(b.idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.name = name; return m;
}
const canvas = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; return [cv, cv.getContext("2d")]; };
const texture = (THREE, cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const seeded = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

// ---------- the line ----------
export function buildRockIslandLine({ THREE, origin = FILM_ORIGIN, raised = false } = {}) {
  const group = new THREE.Group(); group.name = "rock-island-line";
  const L = line(), c = conv(origin), T = TRACKS(), { west, east } = bedEdges();
  const at = (q, y) => { const [x, z] = c(q); return [x, raised ? y + rise(q[1]) : y, z]; };
  const lifted = (n) => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n });
  // the ballast bed: one slab under all the tracks, its sides and its square ends
  const bed = mk(), top = (e) => e.map((q) => at(q, BED_Y)), foot = (e) => e.map((q) => at(q, -0.05));
  strip(bed, top(west), top(east)); strip(bed, foot(west), top(west)); strip(bed, top(east), foot(east));
  for (const i of [0, west.length - 1]) quad(bed, at(west[i], BED_Y), at(east[i], BED_Y), at(east[i], -0.05), at(west[i], -0.05));
  group.add(toMesh(THREE, bed, new THREE.MeshStandardMaterial({ color: 0xb0aaa0, roughness: 1, side: THREE.DoubleSide, ...(raised ? {} : lifted(2)) }), "ballast"));
  // each track: a strip painted with its ties, and two rails
  const [cv, g] = canvas(64, 64), rnd = seeded(7);             // 3 m across, 2 m (four ties) along
  g.fillStyle = "#b0aaa0"; g.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 260; i++) { g.fillStyle = rnd() < 0.5 ? "#9b958b" : "#c0bab0"; g.fillRect(Math.floor(rnd() * 64), Math.floor(rnd() * 64), 2, 2); }
  for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? "#7a7067" : "#857d72"; g.fillRect(4, k * 16 + 4, 56, 7); }
  const tieTex = texture(THREE, cv); tieTex.wrapT = THREE.RepeatWrapping;
  const ties = mk(), rails = mk();
  const lay = (pts, tie) => {
    const y = raised ? tie - 0.025 : tie;                          // the rails' foot: the top of rail is the same either way
    const ids = pts.map((_, i) => i).filter((i) => i % 2 === 0 || i === pts.length - 1), n = (i) => L.n[Math.min(i, L.n.length - 1)];
    const edge = (d, yy) => ids.map((i) => at([pts[i][0] + n(i)[0] * d, pts[i][1] + n(i)[1] * d], yy));
    let s = 0; const vs = ids.map((i, k) => { if (k) s += Math.hypot(pts[i][0] - pts[ids[k - 1]][0], pts[i][1] - pts[ids[k - 1]][1]); return s / 2; });
    strip(ties, edge(-1.5, tie), edge(1.5, tie), vs);
    for (const o of [-GAUGE / 2 - 0.037, GAUGE / 2 + 0.037]) {
      strip(rails, edge(o - 0.037, y + 0.19), edge(o + 0.037, y + 0.19)); strip(rails, edge(o - 0.05, y), edge(o - 0.037, y + 0.19)); strip(rails, edge(o + 0.037, y + 0.19), edge(o + 0.05, y));
    }
  };
  // raised: the ties stand 4.5 cm over the ballast, instead of being pulled toward the camera, which hid the other railroads' rails where they cross
  const ty = raised ? BED_Y + 0.045 : TIE_Y;
  lay(T.southbound, ty); lay(T.northbound, ty); lay(T.east, ty - 0.008);
  group.add(toMesh(THREE, ties, new THREE.MeshStandardMaterial({ map: tieTex, roughness: 1, side: THREE.DoubleSide, ...(raised ? {} : lifted(4)) }), "ties"));
  group.add(toMesh(THREE, rails, new THREE.MeshStandardMaterial({ color: 0x98948f, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide }), "rails"));
  if (raised) embankment(THREE, group, L, c);
  group.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
  return group;
}

/*
 * The raised line's fill: ballast shoulders, grassed slopes (1 up in 1.5), retaining walls along Clark St north of the junction and along the
 * lots south of it, and the girder bridge over 18th St. d is metres east of the west track; h is above the map's ground.
 */
function embankment(THREE, group, L, c) {
  const soil = mk(), grass = mk(), wall = mk(), steel = mk(), E = SPACING + SHOULDER, W = -SHOULDER, bed = (z) => rise(z) + BED_Y, berm = (z) => bed(z) - 0.45;
  const P = (z, d, h) => { let i = 0; while (i < L.p.length - 2 && L.p[i + 1][1] < z) i++; const a = L.p[i], b = L.p[i + 1], f = (z - a[1]) / (b[1] - a[1]), n = L.n[i], m = L.n[i + 1]; const [x, zz] = c([a[0] + (b[0] - a[0]) * f + d * (n[0] + (m[0] - n[0]) * f), z + d * (n[1] + (m[1] - n[1]) * f)]); return [x, h, zz]; };
  const Z = [L.p[0][1], L.p[L.p.length - 1][1]], start = 22, end = Z[1];
  const wd = (z) => { let i = 0; while (i < L.p.length - 1 && L.p[i][1] < z) i++; return LOT_WALL_X - L.p[i][0]; };   // the lots' wall is straight, so its distance from the track varies
  /* One stretch of fill from z0 to z1. east: null for a slope, or how far out its wall stands; caps: a wall across the end */
  const run = (z0, z1, east, caps) => {
    const n = Math.max(1, Math.ceil((z1 - z0) / 5)), zs = Array.from({ length: n + 1 }, (_, i) => z0 + (z1 - z0) * i / n), row = (f) => zs.map(f), out = (z) => Math.max(0, berm(z)) * 1.5, top = (z) => Math.max(0.02, berm(z)), eb = (z) => (east ? east(z) : E + 1.7);
    strip(soil, row((z) => P(z, W - 0.7, top(z))), row((z) => P(z, W, bed(z)))); strip(soil, row((z) => P(z, E, bed(z))), row((z) => P(z, E + 0.7, top(z))));
    strip(soil, row((z) => P(z, W - 1.7, top(z))), row((z) => P(z, W - 0.7, top(z)))); strip(soil, row((z) => P(z, E + 0.7, top(z))), row((z) => P(z, eb(z), top(z))));
    strip(grass, row((z) => P(z, W - 1.7 - out(z), 0)), row((z) => P(z, W - 1.7, top(z))));
    if (east) {
      const cap = (z) => top(z) + 0.18; strip(wall, row((z) => P(z, eb(z) + 0.3, cap(z))), row((z) => P(z, eb(z) + 0.3, 0))); strip(wall, row((z) => P(z, eb(z), cap(z))), row((z) => P(z, eb(z) + 0.3, cap(z)))); strip(wall, row((z) => P(z, eb(z), top(z) - 0.1)), row((z) => P(z, eb(z), cap(z))));
      for (const z of [z0, z1]) quad(wall, P(z, eb(z), 0), P(z, eb(z) + 0.3, 0), P(z, eb(z) + 0.3, cap(z)), P(z, eb(z), cap(z)));
    } else strip(grass, row((z) => P(z, eb(z), top(z))), row((z) => P(z, eb(z) + out(z), 0)));
    // the ends: a wall across the fill, up to the ballast between the shoulders
    zs.forEach((z, i) => { if ((i === 0 && caps[0]) || (i === n && caps[1])) { const o = wall.pos.length / 3; [[W - 1.7 - out(z), 0], [W - 1.7, top(z)], [W - 0.7, top(z)], [W, bed(z)], [E, bed(z)], [E + 0.7, top(z)], [eb(z), top(z)], [east ? eb(z) : eb(z) + out(z), 0]].forEach(([d, h]) => { wall.pos.push(...P(z, d, h)); wall.uv.push(0, 0); }); for (let k = 1; k < 7; k++) wall.idx.push(o, o + k, o + k + 1); } });
  };
  const near = () => E + 1.3, [a, b] = BRIDGE_18TH;
  run(start, 262, near, [false, true]); run(262, LOT_WALL_Z, null, [false, false]); run(LOT_WALL_Z, a, wd, [true, true]); run(b, end, wd, [true, true]);
  /* the bridge over 18th St: a plate girder each side and a shallow floor under the ballast, on the abutments that end the fill */
  const beam = (d0, d1, h0, h1) => { const s = [a - 0.7, (a + b) / 2, b + 0.7], q = (d, h) => s.map((z) => P(z, d, bed(z) + h)); strip(steel, q(d0, h0), q(d0, h1)); strip(steel, q(d0, h1), q(d1, h1)); strip(steel, q(d1, h1), q(d1, h0)); strip(steel, q(d1, h0), q(d0, h0)); for (const z of [s[0], s[2]]) quad(steel, P(z, d0, bed(z) + h0), P(z, d1, bed(z) + h0), P(z, d1, bed(z) + h1), P(z, d0, bed(z) + h1)); };
  beam(W - 1, E + 1, -0.54, -0.42);
  strip(soil, [a, b].map((z) => P(z, W - 0.75, bed(z) - 0.415)), [a, b].map((z) => P(z, W, bed(z)))); strip(soil, [a, b].map((z) => P(z, E, bed(z))), [a, b].map((z) => P(z, E + 0.75, bed(z) - 0.415)));
  for (const [d, s] of [[W - 1, -1], [E + 1, 1]]) {
    beam(d - 0.18, d + 0.18, -0.54, 1.45); beam(d - 0.36, d + 0.36, 1.45, 1.56);
    for (let z = a + 0.4; z < b; z += 1.7) { const o = d + s * 0.18, q = (zz, dd, h) => P(zz, dd, bed(zz) + h); quad(steel, q(z, o, -0.5), q(z, o + s * 0.16, -0.5), q(z, o + s * 0.16, 1.45), q(z, o, 1.45)); quad(steel, q(z + 0.12, o, -0.5), q(z + 0.12, o + s * 0.16, -0.5), q(z + 0.12, o + s * 0.16, 1.45), q(z + 0.12, o, 1.45)); quad(steel, q(z, o + s * 0.16, -0.5), q(z + 0.12, o + s * 0.16, -0.5), q(z + 0.12, o + s * 0.16, 1.45), q(z, o + s * 0.16, 1.45)); }
  }
  const std = (color, roughness = 1) => new THREE.MeshStandardMaterial({ color, roughness, side: THREE.DoubleSide });
  for (const [m, mat, name] of [[soil, std(0xa69f92), "shoulders"], [grass, std(0x7a8050), "slopes"], [wall, std(0xb9b2a3, 0.95), "walls"], [steel, std(0x553a2c, 0.85), "girders"]]) group.add(toMesh(THREE, m, mat, name));
}

// ---------- the train ----------
export const METRA_LOCO_LEN = 20.73, METRA_CAR_LEN = 25.91;      // over the couplers
const GAP = 0.45;                                               // from a coupler's face to the body's end
// a side's painter: zf metres back from the vehicle's front end, y metres above the rail; flip for the side whose front is at the texture's right
function painter(W, H, len, y0, y1, flip) {
  const [cv, g] = canvas(W, H), X = (zf) => (flip ? 1 - zf / len : zf / len) * W, Y = (y) => (1 - (y - y0) / (y1 - y0)) * H;
  const rect = (za, zb, ya, yb, col) => { g.fillStyle = col; g.fillRect(Math.min(X(za), X(zb)), Y(yb), Math.abs(X(zb) - X(za)), Y(ya) - Y(yb)); };
  const text = (s, zf, y, h, col, font = "italic bold") => { g.fillStyle = col; g.font = `${font} ${Math.round((h / (y1 - y0)) * H)}px Helvetica, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, X(zf), Y(y)); };
  return { cv, g, X, Y, rect, text, mPx: H / (y1 - y0) };
}
function locoSide(flip) {
  const Lb = METRA_LOCO_LEN - 2 * GAP, { cv, g, X, Y, rect, text, mPx } = painter(1024, 192, Lb, 1.1, 4.55, flip);
  rect(0, Lb, 1.1, 4.55, "#22397f");
  rect(3.3, Lb, 3.5, 4.55, "#141c3c");                          // the dark upper body, with its grilles
  for (const [a, bb] of [[6.2, 9.4], [10.3, 13.6], [14.4, 18.6]]) { rect(a, bb, 3.65, 4.3, "#0a0f20"); for (let y = 3.72; y < 4.3; y += 0.11) rect(a + 0.05, bb - 0.05, y, y + 0.03, "#2a3454"); }
  const yc = (zf) => { const f = clamp01((6 - zf) / 5.7), e = f * f * (3 - 2 * f); return 2.72 - 1.2 * e; };   // the stripe drops to the nose
  const stripe = (dy, w, col) => { g.strokeStyle = col; g.lineWidth = w * mPx; g.lineJoin = "round"; g.beginPath(); for (let zf = 0; zf <= Lb + 0.01; zf += 0.2) { const x = X(zf), y = Y(yc(zf) + dy); zf ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
  stripe(0, 0.34, "#e8432b"); stripe(0.27, 0.08, "#f4f4f1"); stripe(-0.26, 0.09, "#5b9be0");
  text("Metra", 12.2, 1.95, 0.78, "#f4f4f1");
  text("412", 4.1, 3.2, 0.3, "#f4f4f1", "bold");
  rect(1.7, 2.85, 3.25, 3.95, "#0d1218"); rect(3.05, 3.1, 1.3, 3.95, "#16224f"); rect(3.6, 3.65, 1.3, 3.95, "#16224f");   // the cab window, the cab door's edges
  rect(0, Lb, 1.1, 1.28, "#15171a");                            // the sill
  return cv;
}
function carSide(flip, number) {
  const Lb = METRA_CAR_LEN - 2 * GAP, { cv, g, X, Y, rect, text } = painter(1024, 128, Lb, 1.0, 4.25, flip);
  rect(0, Lb, 1.0, 4.25, "#c2c6c8");
  for (const [a, bb] of [[1.0, 1.88], [2.84, 3.28], [3.92, 4.25]]) for (let y = a; y < bb; y += 0.085) rect(0, Lb, y, y + 0.03, "#a2a7aa");   // the flutes
  rect(0, Lb, 1.0, 1.06, "#7b8083");
  const win = (za, zb, ya, yb) => { rect(za - 0.05, zb + 0.05, ya - 0.05, yb + 0.05, "#8b9093"); rect(za, zb, ya, yb, "#27343b"); };
  for (const z0 of [1.55, 13.75]) for (let k = 0; k < 5; k++) win(z0 + k * 1.95, z0 + k * 1.95 + 1.6, 1.98, 2.76);   // the main floor
  for (let k = 0; k < 17; k++) win(1.55 + k * 1.3, 1.55 + k * 1.3 + 0.92, 3.36, 3.84);                              // the gallery
  rect(11.5, 13.5, 1.0, 3.1, "#6d7275");                        // the centre doors
  for (const z0 of [11.58, 12.54]) { rect(z0, z0 + 0.88, 1.06, 3.02, "#b3b8ba"); rect(z0 + 0.2, z0 + 0.68, 2.05, 2.75, "#27343b"); }
  rect(21.6, 23.5, 1.3, 1.8, "#1f4ea0"); text("Metra", 22.55, 1.56, 0.36, "#ffffff");                              // the Metra plate
  text(number, 2.3, 1.62, 0.24, "#30363a", "bold");
  return cv;
}
function cabEnd() {                                             // 3.0 m across, 1.0 to 4.25 m up: the end with the engineer's cab
  const W = 192, H = 208, [cv, g] = canvas(W, H), X = (x) => ((x + 1.5) / 3) * W, Y = (y) => (1 - (y - 1) / 3.25) * H;
  const rect = (xa, xb, ya, yb, col) => { g.fillStyle = col; g.fillRect(X(xa), Y(yb), X(xb) - X(xa), Y(ya) - Y(yb)); };
  rect(-1.5, 1.5, 1, 4.25, "#c2c6c8");
  for (const [xa, xb, dir] of [[-1.5, -0.48, 1], [0.48, 1.5, -1]]) {
    rect(xa, xb, 1.0, 3.3, "#f2f2ee"); g.save(); g.beginPath(); g.rect(X(xa), Y(3.3), X(xb) - X(xa), Y(1.0) - Y(3.3)); g.clip();
    g.strokeStyle = "#d2232a"; g.lineWidth = 14;
    for (let k = -6; k < 12; k++) { g.beginPath(); g.moveTo(X(xa) - 80, Y(1.0) - k * 34); g.lineTo(X(xa) - 80 + 300, Y(1.0) - k * 34 - dir * 190); g.stroke(); }
    g.restore();
  }
  rect(-0.42, 0.42, 1.0, 3.25, "#aeb3b6"); rect(-0.26, 0.26, 2.3, 3.0, "#27343b");            // the end door
  for (const s of [-1, 1]) { rect(s * 0.95 - 0.38, s * 0.95 + 0.38, 3.48, 4.02, "#1a242a"); rect(s * 1.36 - 0.07, s * 1.36 + 0.07, 4.08, 4.2, "#d2232a"); }
  g.fillStyle = "#fff6cf"; for (const s of [-1, 1]) { g.beginPath(); g.arc(X(s * 0.13), Y(3.72), 6, 0, 2 * Math.PI); g.fill(); }
  return cv;
}
function truck(dark, zc, r, wheelbase = 2.6) {
  for (const s of [-1, 1]) { axle(dark, r, 1.6, zc + (s * wheelbase) / 2); box(dark, 0.2, 0.34, wheelbase + 1.3, s * 1.02, r + 0.14, zc); }
  box(dark, 2.2, 0.3, 0.7, 0, r + 0.2, zc);
}
// A Rock Island District train: one MP36PH-3S and `cars` gallery cars, the last a cab car; the locomotive leads
// (outbound). The group's children are the vehicles from the front; each one's origin is its middle at top of rail,
// +z toward the train's front, with userData.from (metres from the train's nose to its front coupler) and
// userData.len; group.userData.len is the train's length. layout: string them out along -z behind the locomotive.
export function buildMetraTrain({ THREE, cars = 6, layout = false } = {}) {
  const train = new THREE.Group(); train.name = "metra-rock-island-train";
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.1, side: THREE.DoubleSide, ...o });
  const M = {
    locoL: std({ map: texture(THREE, locoSide(true)) }), locoR: std({ map: texture(THREE, locoSide(false)) }),
    carL: std({ map: texture(THREE, carSide(true, "6142")), roughness: 0.55, metalness: 0.2 }), carR: std({ map: texture(THREE, carSide(false, "6142")), roughness: 0.55, metalness: 0.2 }),
    cabEnd: std({ map: texture(THREE, cabEnd()) }), steel: std({ color: 0xa9adaf, roughness: 0.6, metalness: 0.2 }), dark: std({ color: 0x24262a, roughness: 0.9 }),
    blue: std({ color: 0x1b2a5e }), glass: std({ color: 0x10161c, roughness: 0.5 }), lamp: std({ color: 0xfff3cf, emissive: 0xffe9b0, emissiveIntensity: 0.9 }),
  };
  const finish = (v, parts) => { for (const [b, mat, name] of parts) if (b.idx.length) v.add(toMesh(THREE, b, mat, name)); v.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return v; };
  function loco() {
    const v = new THREE.Group(); v.name = "locomotive";
    const Lb = METRA_LOCO_LEN - 2 * GAP, F = Lb / 2, R = -F, hw = 1.6, sideL = mk(), sideR = mk(), blue = mk(), glass = mk(), dark = mk(), lamp = mk();
    const P = [[R, 1.1], [R, 4.55], [F - 2.9, 4.55], [F - 2.45, 4.42], [F - 1.2, 3.05], [F - 0.3, 2.4], [F, 1.75], [F, 1.1]];   // the side's outline [z, y]
    const sidePoly = (b, x, u) => { const o = b.pos.length / 3; P.forEach(([z, y]) => { b.pos.push(x, y, z); b.uv.push(u(z), (y - 1.1) / 3.45); }); for (let i = 1; i + 1 < P.length; i++) b.idx.push(o, o + i, o + i + 1); };
    sidePoly(sideL, -hw, (z) => (z - R) / Lb); sidePoly(sideR, hw, (z) => (F - z) / Lb);
    P.forEach(([z, y], i) => { const [z2, y2] = P[(i + 1) % P.length]; quad(i === 3 ? glass : i === 7 ? dark : blue, [-hw, y, z], [hw, y, z], [hw, y2, z2], [-hw, y2, z2]); });
    box(lamp, 0.5, 0.16, 0.08, 0, 4.4, F - 2.62); for (const s of [-1, 1]) box(lamp, 0.2, 0.16, 0.06, s * 0.95, 1.95, F - 0.1);   // headlight, ditch lights
    box(dark, 2.9, 0.55, 0.35, 0, 0.6, F + 0.1); box(dark, 2.8, 0.72, 5.2, 0, 0.72, 0);                                          // the plow, the fuel tank
    box(dark, 1.3, 0.22, 1.5, 0, 4.66, F - 8.2); for (const z of [-3.6, -5.8, -8]) box(dark, 1.9, 0.14, 1.9, 0, 4.62, z);         // the exhaust, the fans
    truck(dark, 6.3, 0.51, 2.75); truck(dark, -6.3, 0.51, 2.75);
    return finish(v, [[sideL, M.locoL, "side-left"], [sideR, M.locoR, "side-right"], [blue, M.blue, "body"], [glass, M.glass, "windscreen"], [dark, M.dark, "under"], [lamp, M.lamp, "lamps"]]);
  }
  function car(cab) {
    const v = new THREE.Group(); v.name = cab ? "cab-car" : "coach";
    const Lb = METRA_CAR_LEN - 2 * GAP, z1 = Lb / 2, z0 = -z1, sideL = mk(), sideR = mk(), steel = mk(), dark = mk(), end = mk();
    quad(sideR, [1.5, 1, z1], [1.5, 1, z0], [1.5, 4.25, z0], [1.5, 4.25, z1]); quad(sideL, [-1.5, 1, z0], [-1.5, 1, z1], [-1.5, 4.25, z1], [-1.5, 4.25, z0]);
    const roof = [[1.5, 4.25], [1.2, 4.68], [0.45, 4.84], [-0.45, 4.84], [-1.2, 4.68], [-1.5, 4.25]];
    for (let i = 0; i + 1 < roof.length; i++) quad(steel, [roof[i][0], roof[i][1], z1], [roof[i][0], roof[i][1], z0], [roof[i + 1][0], roof[i + 1][1], z0], [roof[i + 1][0], roof[i + 1][1], z1]);
    quad(dark, [-1.5, 1, z0], [1.5, 1, z0], [1.5, 1, z1], [-1.5, 1, z1]);
    for (const z of [z1, z0]) {
      fan(steel, roof.map(([x, y]) => [x, y, z]));
      quad(cab && z === z0 ? end : steel, [1.5, 1, z], [-1.5, 1, z], [-1.5, 4.25, z], [1.5, 4.25, z]);
      if (!(cab && z === z0)) box(dark, 1.25, 2.25, GAP, 0, 2.25, z + Math.sign(z) * (GAP / 2));                               // the diaphragm round the end door
    }
    for (const z of [3.6, -3.6]) box(dark, 2.3, 0.55, 3.2, 0, 0.72, z);                                                          // under the floor
    truck(dark, 9.05, 0.46); truck(dark, -9.05, 0.46);
    return finish(v, [[sideL, M.carL, "side-left"], [sideR, M.carR, "side-right"], [steel, M.steel, "shell"], [dark, M.dark, "under"], [end, M.cabEnd, "cab-end"]]);
  }
  let from = 0;
  const add = (v, len, kind) => { v.userData = { len, from, kind }; from += len; train.add(v); };
  add(loco(), METRA_LOCO_LEN, "locomotive");
  for (let i = 0; i < cars; i++) add(car(i === cars - 1), METRA_CAR_LEN, i === cars - 1 ? "cab-car" : "coach");
  if (layout) train.children.forEach((v) => { v.position.z = -(v.userData.from + v.userData.len / 2); });
  train.userData.len = from;
  return train;
}
