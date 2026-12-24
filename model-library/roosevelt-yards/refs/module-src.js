// The Roosevelt Rd rail yards: the two coach yards on the west bank of the Chicago River's South Branch, between Canal St
// and the river, from Polk St south to 16th St, with Roosevelt Rd crossing over them on its viaduct:
//   - Amtrak's Chicago maintenance facility (the 14th Street Coach Yard) on the east, by the river: yard tracks on both
//     sides of Roosevelt Rd, the Car Shop, the 16th Street Diesel Shop and car washer at the south end, two long
//     open-sided service-and-inspection sheds, and smaller shops;
//   - Metra's 14th Street yard (the BNSF line's coach yard, dispatched by BNSF) on the west, by Canal St: the Metra Car
//     Shop, the Consolidated Control Facility, the car washing facility north of Roosevelt Rd;
//   - between them the main tracks into Union Station (Amtrak's and BNSF's Chicago Subdivisions).
// For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), which sees them from 250-330 m up over The 78,
// 600-1,300 m away, while the train is in the tunnel under Roosevelt Rd and the river; a shareable module like
// north-ave-yard.js.
//
// What it draws: the yard land in zones (ballast, the darker Metra yard, worn concrete and asphalt by the shops, a white road,
// the white paving along the river wall); 246 tracks (a ballast strip painted with ties, two rails), with greasy crossovers in
// the north throat; service roads; the low service platforms between the tracks, yellow in Metra's yard and tan in Amtrak's;
// the buildings as extruded footprints with doors where tracks enter them, and their skylights, fans, pipes and air handlers;
// crew footbridges and the Car Shop's skybridge; signal and pipe bridges; lighting towers; parked cars and trucks; stacked
// rail and ties, wheelsets, two tanks, weeds; and (option `trains`) the trains standing in the yards: Amtrak Superliners,
// single-level cars and locomotives, Metra gallery cars and locomotives, all instanced boxes with painted bands.
//
// Where the numbers come from (measured unless under "Assumed"):
//   - Tracks, buildings' footprints and names, service roads, footbridges: OpenStreetMap (December 2026, through the
//     Chicago Cityscape CLI): railway=rail ways, clipped to Canal St, Polk St (41.8717) and 16th St (41.8597); the
//     Canadian National's St. Charles Air Line (on its own viaduct over the yard's south end) and tunnels under the
//     buildings north of Polk St are left out.
//   - Heights: Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022, as 1 m rasters): each building's
//     roof is the median of the surface over its footprint (Metra Car Shop 13.8 m, Amtrak Car Shop 9.7 m, Diesel Shop
//     13.2 m, the unnamed Amtrak shop north of it 15.1 m, the washers 7.1 and 7.6 m). The two service-and-inspection
//     sheds are not in OpenStreetMap: they are the LiDAR surface's long blocks 7.3-7.4 m up (202 x 18 m south of
//     Roosevelt Rd, 91 x 18 m north of it), as rectangles. The lighting towers are the LiDAR's isolated returns more
//     than 17 m up on the yard land (19 of them, 17-25 m).
//   - The ground: the track bed is 179.2 m NAVD88 south of Roosevelt Rd and 178.1 m north of it; Canal St is 180.3-
//     182.4 m; Roosevelt Rd's deck is 184.7-186.7 m (6-8 m over the tracks); the river is 175.6 m.
//   - Amtrak's trains: where the spring 2022 LiDAR's surface stands 2.6-6.4 m over a yard track for 20 m or more (36
//     stretches), and one more from the 2025 orthophoto beside the Car Shop, drawn a car short so it clears the shop's corner.
//   - Metra's trains, car by car, the platforms, crossovers, parked rows, stacks, tanks, roof units' positions and sizes, the
//     bridges over the tracks, the white road and the riverside strip: Cook County's 2025 orthophoto (CookOrtho2025), to
//     about 1-2 m (data-extra.js). Heights of the footbridges (7.9 m), tanks (7.6 m) and signal and pipe bridges: the LiDAR.
//   Assumed: the yard is drawn flat at `level` (it really falls 1 m to the north and sits 1-4 m below Canal St);
//   which cars make up each Amtrak train, all the cars' simplified shapes and liveries, their shades and vents; the zones'
//   simplified outlines, oil, dust and stains; the platforms' height (0.32 m); the roof units' heights and the pipe runs
//   between the Car Shop's curbs; the vehicles' colors; the stacks' pieces, the weeds, the fence along Canal St; the signal
//   heads (unlit) and the bridges' trusses, whose legs are moved clear of the tracks; roof edges and wall grime; the locomotive at the south end of
//   Metra's trains; the buildings' flat roofs, wall and roof colours and door sizes; the sheds' open sides and columns;
//   the footbridges' section and the skybridge's windows; the towers' design; the service roads' width (5 m).
//   Left out: the St. Charles Air Line's and B&OCT's viaducts and bridges at 16th St, Roosevelt Rd's viaduct (its own
//   model; nothing but tracks and ground stands within 20 m of its centreline), the Union Station power plant (its own
//   model, off the site), switch stands, the wash racks' equipment, the lots east of the diesel shop (off the site).
//   Reference images and plots: model-library/roosevelt-yards/roosevelt-yards.md.
//
// Counts: 116,830 triangles (instances counted), 24 materials with trains; 67,726 and 23 without.
//
//   import * as THREE from "three";
//   import { buildRooseveltYards, rooseveltYardsSite } from "./roosevelt-yards.js";
//   scene.add(buildRooseveltYards({ THREE }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Options: trains (true): the standing trains; level (0.15): the yard ground's height;
// lightGround (false): the film's ground is darker than the train roofs, as in the photos; true gives the ground, roads, ballast
// and ties the pale colors of commit 98c308c, which Chicago Cityscape's Development Map needs so the yard doesn't read as a
// dark hole on its light map. EXPORT FOR THE DEVELOPMENT MAP WITH lightGround: true.
// It needs a browser (or another DOM with <canvas>): the ties and roof seams are painted on canvas textures.
// This file is assembled from refs/module-src.js, the data block that generate-data.py writes and refs/data-extra.js
// (model-library/roosevelt-yards/refs/build-module.sh); change those, not this file.
const FILM_ORIGIN = [-87.620063, 41.863968];
/*__DATA__*/
const GAUGE = 1.435, TIE_EVERY = 0.6, GAP = 0.7;
const C0 = ROOSEVELT_YARDS_CENTRE[0], C1 = ROOSEVELT_YARDS_CENTRE[1];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// a data list [dLon, dLat, ...] as [[x, z], ...] in local metres
const pts = (L, a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(L(C0 + a[i] / 1e6, C1 + a[i + 1] / 1e6)); return o; };
const flat2 = (p) => p.flatMap(([x, z]) => [+x.toFixed(2), +z.toFixed(2)]);

// The yard land, as closed rings of local metres [x0, z0, x1, z1, ..., x0, z0], for clearing the city layer's buildings
// and trees. (The Union Station power plant's parcel and the ComEd substation north of it are not in it.)
export function rooseveltYardsSite(origin = FILM_ORIGIN) {
  const L = local(origin);
  return SITE.map((r) => flat2(pts(L, r)));
}
// [west, south, east, north]
export const ROOSEVELT_YARDS_BBOX = (() => {
  let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
  const river = RIVER_STRIP.map((r) => r.map((v, i) => (i % 2 ? -v / 0.11107 : v / 0.082906)));   // (metres back to the data's units)
  for (const r of [...SITE, ...BUILDINGS.map((b) => b[4]), ...river]) for (let i = 0; i < r.length; i += 2) { w = Math.min(w, r[i]); e = Math.max(e, r[i]); s = Math.min(s, r[i + 1]); n = Math.max(n, r[i + 1]); }
  return [C0 + w / 1e6, C1 + s / 1e6, C0 + e / 1e6, C1 + n / 1e6].map((v) => +v.toFixed(6));
})();
// the OpenStreetMap buildings this model draws (and so replaces), as closed rings of local metres
export function rooseveltYardsBuildingFootprints(origin = ROOSEVELT_YARDS_CENTRE) {
  const L = local(origin);
  return BUILDINGS.filter((b) => b[0] > 0).map((b) => flat2(pts(L, b[4])));
}

// the vehicles: [x0, x1, y0, y1, half width, color] boxes, y from the top of rail, the front toward +x
// (a 7th entry, true: only the box's two long sides; ["fan", x, y0, radius, height, color]: a round roof fan)
const STEEL = 0xb6babc, GLASS = 0x1b232b, TRUCK = 0x25272a, ROOF = 0xe0e5e6, LOCO_ROOF = 0x3a3d40, VENT = 0x8c9194, A_BLUE = 0x17477f, A_RED = 0xc4122f, M_BLUE = 0x1f55a8, M_ORANGE = 0xe0601f;
const running = (h) => [[-h + 2.0, -h + 4.7, 0.02, 1.0, 1.3, TRUCK], [h - 4.7, h - 2.0, 0.02, 1.0, 1.3, TRUCK], [-h + 5.2, h - 5.2, 0.5, 1.0, 1.15, 0x3a3d40]];
const posts = (h, n, y0, y1, hw) => Array.from({ length: n }, (_, i) => { const x = -h + 2 * h * (i + 1) / (n + 1); return [x - 0.16, x + 0.16, y0, y1, hw, STEEL, true]; });   // (the wall between windows)
const ends = (h, y0, y1) => [[-h - 0.06, -h + 0.1, y0, y1, 0.48, 0x2e3336], [h - 0.1, h + 0.06, y0, y1, 0.48, 0x2e3336]];   // (the end doors)
const fans = (xs, y) => xs.map((x) => ["fan", x, y, 0.55, 0.1, 0x6e7376]);
// (the painted bands stop 3 cm short of the car ends, or they flicker against the end walls)
const VEH = {
  // Metra's gallery car: 25.9 m over its couplers, fluted stainless, two rows of windows, a thin blue line
  gallery: { len: 25.9, parts: [[-12.65, 12.65, 1.0, 4.55, 1.5, STEEL], [-12.6, 12.6, 4.55, 4.82, 1.45, ROOF], [-11.4, 11.4, 1.9, 2.65, 1.55, GLASS], [-11.4, 11.4, 3.35, 3.95, 1.55, 0x24303a], [-12.62, 12.62, 2.85, 3.0, 1.55, M_BLUE], ...posts(11.4, 9, 1.88, 2.67, 1.57), ...posts(11.4, 9, 3.33, 3.97, 1.57), ...ends(12.65, 1.2, 3.3),
    [-6.45, -5.55, 4.82, 4.94, 0.3, VENT], [5.55, 6.45, 4.82, 4.94, 0.3, VENT], ...running(12.65)] },
  // Metra's locomotive (F40PH-3 size): blue below, an orange stripe, silver above
  mloco: { len: 17.2, parts: [[-8.6, 8.6, 1.0, 2.3, 1.55, M_BLUE], [-8.6, 8.6, 2.3, 2.55, 1.56, M_ORANGE], [-8.6, 8.6, 2.55, 4.45, 1.5, 0xc7cacb], [-8.4, 7.4, 4.45, 4.7, 1.42, LOCO_ROOF], [7.9, 8.65, 3.2, 3.95, 1.3, GLASS], ...fans([-6.2, -4.6, -3.0], 4.7), ...running(8.6)] },
  // Amtrak's Superliner: 25.9 m, two levels, a blue band at the upper windows over a red line
  superliner: { len: 25.9, parts: [[-12.95, 12.95, 0.6, 4.75, 1.55, STEEL], [-12.9, 12.9, 4.75, 4.92, 1.45, ROOF], [-12.92, 12.92, 3.3, 4.1, 1.6, A_BLUE], [-11.5, 11.5, 3.45, 3.95, 1.65, GLASS], [-12.92, 12.92, 3.16, 3.3, 1.6, A_RED], [-6, 6, 1.7, 2.25, 1.6, GLASS], ...posts(6, 4, 1.68, 2.27, 1.62), ...ends(12.95, 2.8, 4.7), ...running(12.95)] },
  // Amtrak's single-level cars (Amfleet, Horizon, Venture): 26 m, a blue window band over a red line
  single: { len: 26.0, parts: [[-13, 13, 1.0, 3.75, 1.55, STEEL], [-12.9, 12.9, 3.75, 4.0, 1.45, ROOF], [-12.97, 12.97, 2.35, 3.15, 1.6, A_BLUE], [-11.3, 11.3, 2.5, 3.0, 1.65, GLASS], [-12.97, 12.97, 2.22, 2.35, 1.6, A_RED], ...ends(13, 1.2, 3.3), ...running(13)] },
  // Amtrak's locomotive (P42 or Charger size): blue below a red line, silver above
  aloco: { len: 21.0, parts: [[-10.5, 10.5, 1.0, 2.3, 1.52, A_BLUE], [-10.5, 10.5, 2.3, 2.43, 1.53, A_RED], [-10.5, 10.5, 2.43, 4.3, 1.5, 0xc4c8ca], [-10.2, 9.0, 4.3, 4.45, 1.42, LOCO_ROOF], [9.8, 10.55, 3.0, 3.8, 1.25, GLASS], ...fans([-8.2, -6.4, -4.6], 4.45), ...running(10.5)] },
};
const BOX_FACES = [[0, 3, 2, 1], [4, 5, 6, 7], [3, 7, 6, 2], [0, 1, 5, 4], [1, 2, 6, 5], [0, 4, 7, 3]];
// a seeded run of numbers in 0..1
const seeded = (n) => () => ((n = (n * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);

export function buildRooseveltYards({ THREE, origin = FILM_ORIGIN, trains = true, level = 0.15, lightGround = false }) {
  const L = local(origin), g = new THREE.Group(), Y = level;
  const cm = (x, z) => L(C0 + x / 82906, C1 - z / 111070);             // metres from the centre (data-extra.js) to local metres
  const cmLine = (a, k = 0) => { const o = []; for (let i = k; i < a.length; i += 2) o.push(cm(a[i], a[i + 1])); return o; };
  g.name = "roosevelt-yards";
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, ...extra });
  const lifted = (n) => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n });   // (so flat layers don't flicker from far off)
  const mesh = (pos, mat, uv = null, name = "", cols = null) => {
    if (!pos.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    if (uv) geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    if (cols) geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.name = name; g.add(m); return m;
  };
  const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);
  // a polyline's points moved `o` metres to its right
  const offsetLine = (p, o) => p.map((q, i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [q[0] - (b[1] - a[1]) / d * o, q[1] + (b[0] - a[0]) / d * o];
  });
  const ribbon = (arr, p, o0, o1, y) => {
    const a = offsetLine(p, o0), b = offsetLine(p, o1);
    for (let i = 0; i + 1 < p.length; i++) quad(arr, [a[i][0], y, a[i][1]], [b[i][0], y, b[i][1]], [b[i + 1][0], y, b[i + 1][1]], [a[i + 1][0], y, a[i + 1][1]]);
  };
  // a flat polygon (an open ring of [x, z]) at height y, as triangles (and their planar uv, a repeat every `rep` metres)
  const cap = (arr, p, y, uv = null, rep = 1) => {
    for (const t of THREE.ShapeUtils.triangulateShape(p.map(([x, z]) => new THREE.Vector2(x, z)), [])) for (const i of t) {
      arr.push(p[i][0], y, p[i][1]);
      if (uv) uv.push(p[i][0] / rep, p[i][1] / rep);
    }
  };
  const open = (ring) => { const p = pts(L, ring); p.pop(); return p; };
  const canvasTex = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"));
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };

  // ---- pieces with a color of their own, merged into one mesh a group: { pos, col } ----
  const tint = new THREE.Color(), bucket = () => ({ pos: [], col: [] });
  const face = (B, hex, tone, ...v) => { tint.setHex(hex).multiplyScalar(tone); for (const p of v) { B.pos.push(p[0], p[1], p[2]); B.col.push(tint.r, tint.g, tint.b); } };
  const hexa = (B, P, hex, tone = 1) => { for (const f of BOX_FACES) face(B, hex, tone, P[f[0]], P[f[1]], P[f[2]], P[f[0]], P[f[2]], P[f[3]]); };
  // a box from y0 up, sx along its nose, turned by yaw
  const box = (B, x, y0, z, sx, sy, sz, yaw, hex, tone = 1) => {
    const c = Math.cos(yaw), s = Math.sin(yaw), P = [];
    for (const w of [-sz / 2, sz / 2]) for (const [u, y] of [[-sx / 2, y0], [sx / 2, y0], [sx / 2, y0 + sy], [-sx / 2, y0 + sy]]) P.push([x + u * c + w * s, y, z - u * s + w * c]);
    hexa(B, P, hex, tone);
  };
  // a square bar of width w from a to b, any direction
  const bar = (B, a, b, w, hex, tone = 1) => {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const r = Math.abs(d.y) > 0.99 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(-d.z, 0, d.x).normalize(), u = new THREE.Vector3().crossVectors(r, d), P = [];
    for (const k of [-w / 2, w / 2]) for (const [e, j] of [[a, -w / 2], [b, -w / 2], [b, w / 2], [a, w / 2]]) P.push([e[0] + r.x * k + u.x * j, e[1] + r.y * k + u.y * j, e[2] + r.z * k + u.z * j]);
    hexa(B, P, hex, tone);
  };
  const drum = (B, x, y0, z, r, h, hex, n = 12, tone = 1) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, p = [x + r * Math.cos(a), z + r * Math.sin(a)], q = [x + r * Math.cos(b), z + r * Math.sin(b)];
      face(B, hex, tone, [p[0], y0, p[1]], [p[0], y0 + h, p[1]], [q[0], y0 + h, q[1]], [p[0], y0, p[1]], [q[0], y0 + h, q[1]], [q[0], y0, q[1]], [x, y0 + h, z], [q[0], y0 + h, q[1]], [p[0], y0 + h, p[1]]);
    }
  };
  // a raised strip between two offsets of a line, from y0 to y1, its tone changing a little piece by piece
  const curb = (B, p, o0, o1, y0, y1, hex, rnd, vary = 0.05) => {
    const a = offsetLine(p, o0), b = offsetLine(p, o1), up = (q, y) => [q[0], y, q[1]];
    for (let i = 0; i + 1 < p.length; i++) {
      const t = 1 - vary * 2 * rnd(), Q = (m, n) => face(B, hex, t * 0.9, up(m, y0), up(n, y0), up(n, y1), up(m, y0), up(n, y1), up(m, y1));
      face(B, hex, t, up(a[i], y1), up(b[i], y1), up(b[i + 1], y1), up(a[i], y1), up(b[i + 1], y1), up(a[i + 1], y1));
      Q(a[i], a[i + 1]); Q(b[i], b[i + 1]);
      if (i === 0) Q(a[0], b[0]);
      if (i === p.length - 2) Q(a[i + 1], b[i + 1]);
    }
  };
  // a line in the centre's metres cut into pieces of `step` metres or less, as runs that keep 20 m from Roosevelt Rd's centreline
  const clearOfBridge = (a, k = 0, step = 7) => {
    const runs = [[]];
    const add = (x, z) => { if (Math.abs(z + 145.4) < 20.2) { if (runs[runs.length - 1].length) runs.push([]); } else runs[runs.length - 1].push(cm(x, z)); };
    add(a[k], a[k + 1]);
    for (let i = k; i + 3 < a.length; i += 2) {
      const n = Math.max(1, Math.ceil(Math.hypot(a[i + 2] - a[i], a[i + 3] - a[i + 1]) / step));
      for (let j = 1; j <= n; j++) add(a[i] + (a[i + 2] - a[i]) * j / n, a[i + 1] + (a[i + 3] - a[i + 1]) * j / n);
    }
    return runs.filter((r) => r.length > 1);
  };
  const paint = std(0xffffff, { vertexColors: true, roughness: 0.92 });
  const group = (B, name, mat = paint) => mesh(B.pos, mat, null, name, B.col);

  // ---- the ground in zones: yard ballast, the darker Metra yard, worn concrete and asphalt by the shops, roads, the riverside ----
  // (lightGround: the pale ground, roads, ballast and ties the Development Map needs, so the yard isn't a dark hole there)
  const TONE = lightGround
    ? { yard: 0xcbc6bc, metra: 0xcbc6bc, apron: 0xcbc6bc, lot: 0xcbc6bc, road: 0xa9a69f, main: ["#bdb8ae", "#857d72"], side: ["#bdb8ae", "#857d72"], grease: ["#a19b90", "#6f685e"] }
    : { yard: 0x8b8e83, metra: 0x74776c, apron: 0xaeaca0, lot: 0x84877f, road: 0x7d7b75, main: ["#8a8076", "#4e463e"], side: ["#92948b", "#5a564e"], grease: ["#45483f", "#22251f"] };
  const grime = canvasTex(512, 512, (c) => {                              // (soft blotches of dust and oil, 80 m to a repeat; assumed)
    const rnd = seeded(41); c.fillStyle = "#f7f6f3"; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 420; i++) {
      const x = rnd() * 512, y = rnd() * 512, r = 14 + rnd() * 80, dark = rnd() < 0.62;
      for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
        if (x + dx + r < 0 || x + dx - r > 512 || y + dy + r < 0 || y + dy - r > 512) continue;
        const f = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r), k = dark ? "84,72,58" : "255,255,255";
        f.addColorStop(0, "rgba(" + k + ",0.06)"); f.addColorStop(1, "rgba(" + k + ",0)"); c.fillStyle = f; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  });
  const zone = (polys, y, color, lift, name, dirty = !lightGround) => {
    const pos = [], uv = []; for (const p of polys) cap(pos, p, y, uv, 80);
    return mesh(pos, std(color, { roughness: 1, map: dirty ? grime : null, ...lifted(lift) }), uv, name);
  };
  zone(SITE.map(open), Y, TONE.yard, 1, "ground");
  zone([cmLine(METRA_YARD)], Y + 0.02, TONE.metra, 1.3, "metra-yard-ground");
  zone(APRONS.map((a) => cmLine(a)), Y + 0.03, TONE.apron, 1.5, "aprons");
  zone([cmLine(WEST_LOT)], Y + 0.03, TONE.lot, 1.5, "west-lot");
  zone(RIVER_STRIP.map((a) => cmLine(a)), Y + 0.04, 0xd8d5cf, 1.7, "riverside-strip", false);
  const roads = [], whiteRoad = [];
  for (const r of ROADS) ribbon(roads, pts(L, r), -2.5, 2.5, Y + 0.05);
  mesh(roads, std(TONE.road, { roughness: 1, ...lifted(2) }), null, "service-roads");
  ribbon(whiteRoad, cmLine(WHITE_ROAD), -2, 2, Y + 0.06);
  mesh(whiteRoad, std(0xf4f2ec, { roughness: 1, ...lifted(2.4) }), null, "white-road");
  {
    const B = bucket(), rnd = seeded(5);
    for (const e of RIVER_EDGE) for (const p of clearOfBridge(e, 0, 12)) curb(B, p, 0, 1.5, Y - 0.3, Y + 0.35, 0xf6f4ef, rnd, 0.03);
    group(B, "river-curb");
  }

  // ---- the tracks: a ballast strip painted with its ties, and two rails ----
  const lines = TRACKS.map(([cls, inside, a]) => {
    const p = pts(L, a), cum = [0];
    for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    return { cls, inside, p, cum, len: cum[cum.length - 1] };
  });
  const at = (ln, s) => {
    s = Math.min(Math.max(s, 0), ln.len);
    let i = 1; while (i < ln.cum.length - 1 && ln.cum[i] < s) i++;
    const a = ln.p[i - 1], b = ln.p[i], t = (s - ln.cum[i - 1]) / ((ln.cum[i] - ln.cum[i - 1]) || 1);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const beds = [0, 1].map(() => ({ pos: [], uv: [], col: [] })), rail = [];   // the main line's, and the yards'
  const RAIL_TOP = Y + 0.3;
  const bedTone = seeded(77);
  lines.forEach(({ cls, p, cum }, k) => {
    const { pos: strip, uv: stripUv, col: stripCol } = beds[cls === 0 ? 0 : 1], tone = lightGround ? 1 : 0.88 + 0.16 * bedTone();
    const y = Y + 0.1 + 0.006 * (k % 5);                                // (lifted a little differently, so crossings don't flicker)
    ribbon(strip, p, -1.6, 1.6, y);
    for (let i = 0; i + 1 < p.length; i++) { const v0 = cum[i] / TIE_EVERY, v1 = cum[i + 1] / TIE_EVERY; stripUv.push(0, v0, 1, v0, 1, v1, 0, v0, 1, v1, 0, v1); for (let j = 0; j < 18; j++) stripCol.push(tone); }
    for (const o of [-GAUGE / 2, GAUGE / 2]) {
      ribbon(rail, p, o - 0.04, o + 0.04, RAIL_TOP);
      const a = offsetLine(p, o - 0.04), b = offsetLine(p, o + 0.04);
      for (let i = 0; i + 1 < p.length; i++) for (const e of [a, b]) quad(rail, [e[i][0], y, e[i][1]], [e[i + 1][0], y, e[i + 1][1]], [e[i + 1][0], RAIL_TOP, e[i + 1][1]], [e[i][0], RAIL_TOP, e[i][1]]);
    }
  });
  const tieTex = ([ballast, tie], oily) => canvasTex(64, 32, (c) => {
    c.fillStyle = ballast; c.fillRect(0, 0, 64, 32);                      // ballast, 3.2 m across (20 px a metre)
    c.fillStyle = tie; c.fillRect(6, 10, 52, 13);                         // a tie, 2.6 m long (one every TIE_EVERY)
    if (oily) { const f = c.createLinearGradient(20, 0, 44, 0); f.addColorStop(0, "rgba(38,33,28,0)"); f.addColorStop(0.5, "rgba(38,33,28,0.4)"); f.addColorStop(1, "rgba(38,33,28,0)"); c.fillStyle = f; c.fillRect(20, 0, 24, 32); }
  });
  mesh(beds[0].pos, std(0xffffff, { map: tieTex(TONE.main, !lightGround), vertexColors: true, roughness: 1, ...lifted(3) }), beds[0].uv, "track-beds-main", beds[0].col);
  mesh(beds[1].pos, std(0xffffff, { map: tieTex(TONE.side, false), vertexColors: true, roughness: 1, ...lifted(3) }), beds[1].uv, "track-beds-yard", beds[1].col);
  mesh(rail, std(0x8c8f91, { roughness: 0.55, metalness: 0.2, ...lifted(4) }), null, "rails");

  // ---- the greasy crossovers: a dark band on each track's stretch inside a box of CROSSOVERS ----
  {
    const pos = [], uv = [], [ox, oz] = cm(0, 0);
    for (const ln of lines) for (const [x0, z0, x1, z1] of CROSSOVERS) {
      let run = [];
      const end = () => { if (run.length > 2) { const a = run[0], b = run[run.length - 1], v = Math.hypot(b[0] - a[0], b[1] - a[1]) / TIE_EVERY; ribbon(pos, [a, b], -1.45, 1.45, Y + 0.14); uv.push(0, 0, 1, 0, 1, v, 0, 0, 1, v, 0, v); } run = []; };
      for (let s = 0; s <= ln.len; s += 0.8) {
        const [x, z] = at(ln, s);
        if (x - ox > x0 && x - ox < x1 && z - oz > z0 && z - oz < z1) run.push([x, z]); else end();
      }
      end();
    }
    mesh(pos, std(0xffffff, { map: tieTex(TONE.grease, false), roughness: 0.9, ...lifted(3.5) }), uv, "crossovers");
  }
  // ---- the service platforms between the tracks: low worn strips, yellow in Metra's yard, tan in Amtrak's ----
  {
    const B = bucket(), rnd = seeded(23);
    for (const [w, kind, ...a] of PLATFORMS) {
      const tone = 0.94 + 0.08 * rnd(), hex = tint.setHex(kind === 1 ? 0xdcb878 : 0xc4b78f).multiplyScalar(tone).getHex();
      for (const p of clearOfBridge(a)) curb(B, p, -w / 2, w / 2, Y, Y + 0.32, hex, rnd, 0.06);
    }
    group(B, "service-platforms", std(0xffffff, { vertexColors: true, roughness: 0.95, ...lifted(4) }));
  }

  // ---- the buildings: OpenStreetMap's footprints (and the LiDAR's two sheds) raised to their LiDAR roofs ----
  const boxes = { steel: [], door: [] };                                 // [x, y, z, length, height, width, yaw], instanced below
  const wallUv = { 1: [], 2: [], 3: [] }, coping = bucket();
  const walls = { 1: [], 2: [], 3: [] }, roofs = { 1: [], 2: [], 3: [] }, roofUv = { 1: [], 2: [], 3: [] };
  for (const [, , h, kind0, ring] of BUILDINGS) {
    const p = open(ring), kind = kind0 || 1, top = Y + h, shed = kind === 3;
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], y0 = shed ? top - 1.8 : Y - 0.5;
      quad(walls[kind], [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], top, b[1]], [a[0], top, a[1]]);
      const wide = Math.hypot(b[0] - a[0], b[1] - a[1]) / 8;
      wallUv[kind].push(0, 0, wide, 0, wide, 1, 0, 0, wide, 1, 0, 1);
      if (!shed && h > 7 && wide > 0.1) box(coping, (a[0] + b[0]) / 2, top - 0.1, (a[1] + b[1]) / 2, wide * 8 + 0.3, 0.55 + 0.01 * (i % 3), 0.35, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), kind === 2 ? 0x9c9788 : 0xc6c5bf);
      if (shed) {                                                        // (open sides: a fascia on columns every 12 m or so)
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / 12));
        for (let k = 0; k < n; k++) boxes.steel.push([a[0] + (b[0] - a[0]) * k / n, Y + (h - 1.8) / 2, a[1] + (b[1] - a[1]) * k / n, 0.45, h - 1.8, 0.45, 0]);
      }
    }
    cap(roofs[kind], p, top, roofUv[kind], 48);
  }
  const seamTex = canvasTex(768, 768, (c) => {                           // 48 m to a repeat: a seam every 6 m, faint ponding stains (assumed)
    const rnd = seeded(9); c.fillStyle = "#ffffff"; c.fillRect(0, 0, 768, 768);
    for (let i = 0; i < 70; i++) {
      const r = 15 + rnd() * 70, x = r + rnd() * (768 - 2 * r), y = r + rnd() * (768 - 2 * r), f = c.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, "rgba(120,112,98,0.06)"); f.addColorStop(0.8, "rgba(120,112,98,0.045)"); f.addColorStop(1, "rgba(120,112,98,0)"); c.fillStyle = f; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    for (let k = 0; k < 8; k++) { c.fillStyle = "#d3d1cb"; c.fillRect(k * 96, 0, 3, 768); c.fillStyle = "#e9e7e3"; c.fillRect(k * 96 + 47, 0, 2, 768); }
  });
  const wallTex = canvasTex(256, 256, (c) => {                           // 8 m wide, the wall's height: panel joints, streaks, a dirty foot (assumed)
    const rnd = seeded(15); c.fillStyle = "#ffffff"; c.fillRect(0, 0, 256, 256);
    for (let k = 0; k < 8; k++) { c.fillStyle = "rgba(60,58,54," + (0.03 + 0.05 * rnd()).toFixed(3) + ")"; c.fillRect(k * 32, 0, 32, 256); c.fillStyle = "rgba(50,50,50,0.2)"; c.fillRect(k * 32, 0, 2, 256); }
    for (let k = 0; k < 26; k++) { const x = rnd() * 250, l = 40 + rnd() * 150, f = c.createLinearGradient(0, 0, 0, l); f.addColorStop(0, "rgba(70,60,48,0.12)"); f.addColorStop(1, "rgba(70,60,48,0)"); c.fillStyle = f; c.fillRect(x, 0, 2 + rnd() * 5, l); }
    const f = c.createLinearGradient(0, 200, 0, 256); f.addColorStop(0, "rgba(58,52,44,0)"); f.addColorStop(1, "rgba(58,52,44,0.45)"); c.fillStyle = f; c.fillRect(0, 200, 256, 56);
  });
  const WALL = { 1: 0xa9afb3, 2: 0xb5a991, 3: 0x8e9398 }, ROOFC = { 1: 0xe2e0da, 2: 0xa8a698, 3: 0xecebe6 };
  for (const k of [1, 2, 3]) {
    mesh(walls[k], std(WALL[k], { map: wallTex, roughness: 0.85 }), wallUv[k], "walls-" + k);
    mesh(roofs[k], std(ROOFC[k], { map: seamTex, roughness: 0.9 }), roofUv[k], "roofs-" + k);
  }
  group(coping, "roof-edges");
  // ---- roof equipment: skylights, curbs and pipe runs, fans, air handlers, each on its own building's roof ----
  {
    const B = bucket(), ROOF_Y = { car: Y + 9.7, diesel: Y + 13.2, metra: Y + 13.8, shed: Y + 7.4 }, SINK = 0.08;   // (each base goes a little into its roof, so they don't flicker)
    const put = (x, z, y0, sx, sy, sz, hex, tone) => { const [a, b] = cm(x, z); box(B, a, y0, b, sx, sy, sz, 0, hex, tone); };
    SKYLIGHTS.forEach(([x, z, w, l, on], i) => {
      const y = ROOF_Y[on];
      put(x, z, y - SINK, w + 0.5, 0.35 + SINK, l + 0.5, 0xa9adac);
      put(x, z, y + 0.35, w, 0.25, l, 0x768f9f, 0.94 + 0.03 * (i % 4));
      for (const k of [-0.25, 0, 0.25]) put(x, z + k * l, y + 0.6, w, 0.06, 0.12, 0xb9c4c9);
    });
    for (const [x, z] of CURBS) { put(x, z, ROOF_Y.car - SINK, 1.7, 0.5 + SINK, 1.7, 0x9a9d9c); put(x, z, ROOF_Y.car + 0.5, 1.2, 0.3, 1.2, 0x5b6062); }
    CURB_PIPES.forEach(([i, j], n) => {                                   // (each a leg along x, then one along z)
      const [x0, z0] = CURBS[i], [x1, z1] = CURBS[j], y = ROOF_Y.car - SINK / 2 - 0.02 + 0.02 * n * 0.5;
      if (Math.abs(x1 - x0) > 0.5) put((x0 + x1) / 2, z0, y - 0.12, Math.abs(x1 - x0) + 0.3, 0.42, 0.3, 0x4a4d4e);
      if (Math.abs(z1 - z0) > 0.5) put(x1, (z0 + z1) / 2, y - 0.115, 0.3, 0.42, Math.abs(z1 - z0), 0x4a4d4e);
    });
    for (const [x, z] of FANS) { const [a, b] = cm(x, z); box(B, a, ROOF_Y.diesel - SINK, b, 2.4, 0.3 + SINK, 2.4, 0, 0xb4b6b3); drum(B, a, ROOF_Y.diesel + 0.3, b, 0.9, 0.6, 0x7f8486, 14); drum(B, a, ROOF_Y.diesel + 0.9, b, 0.6, 0.05, 0x33383b, 14); }
    for (const [x, z, w, l] of METRA_ROOF_UNITS) {
      const long = w > l;
      put(x, z, ROOF_Y.metra - SINK, w, 1.8 + SINK, l, 0xa8a89e);
      put(x, z, ROOF_Y.metra + 1.8, w * 0.94, 0.08, l * 0.94, 0xbdbcb2);
      for (const k of [-0.28, 0, 0.28]) { const [a, b] = cm(x + (long ? k * w : 0), z + (long ? 0 : k * l)); drum(B, a, ROOF_Y.metra + 1.88, b, 1, 0.12, 0x4c5051, 14); }
    }
    for (const [x, z] of SHED_VENTS) { put(x, z, ROOF_Y.shed - SINK, 3, 0.85 + SINK, 2.5, 0x9ea3a5); put(x, z, ROOF_Y.shed + 0.85, 3.4, 0.15, 2.9, 0x6f7577); }
    group(B, "roof-equipment");
  }
  // doors where tracks enter a building: a dark opening at each end of the track's stretch inside
  for (const ln of lines) if (ln.inside) for (const [s, s2] of [[0, 1], [ln.len, ln.len - 1]]) {
    const a = at(ln, s), b = at(ln, s2);
    boxes.door.push([a[0], Y + 2.9, a[1], 0.5, 5.6, 4.6, Math.atan2(-(b[1] - a[1]), b[0] - a[0])]);
  }
  // ---- crew footbridges: an enclosed walkway on posts, its top 7.9 m up; the Car Shop's skybridge is wider, with a pale blue-gray roof ----
  const sky = bucket();
  FOOTBRIDGES.forEach((f, k) => {
    const p = pts(L, f), wide = k === SKYBRIDGE;
    for (let i = 0; i + 1 < p.length; i++) {
      const a = p[i], b = p[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, yaw = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
      if (!wide) { boxes.steel.push([x, Y + 6.7, z, d + 0.4, 2.4, 2.4, yaw]); continue; }
      box(sky, x, Y + 5.5, z, d, 2.2, 3.7, yaw, 0x8d9aa1);
      box(sky, x, Y + 6.45, z, d - 0.6, 0.7, 3.8, yaw, 0x2b353b);          // (a window band; assumed)
      box(sky, x, Y + 7.7, z, d + 0.3, 0.2, 4.1, yaw, 0xa3b8c2);
      for (let s = 1; s < d / 3; s++) { const t = s * 3 / d; box(sky, a[0] + (b[0] - a[0]) * t, Y + 7.9, a[1] + (b[1] - a[1]) * t, 0.1, 0.06, 4.1, yaw, 0x8ea3ad); }   // (roof seams)
    }
    for (const q of [p[0], p[p.length - 1]]) boxes.steel.push([q[0], Y + 2.75, q[1], 0.7, 5.5, 0.7, 0]);
  });
  group(sky, "skybridge");
  const unit = new THREE.BoxGeometry(1, 1, 1), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  const steelMat = std(0x7d8286, { roughness: 0.7, metalness: 0.2 });
  const instBoxes = (list, mat, name) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(unit, mat, list.length); im.name = name;
    list.forEach(([x, y, z, sx, sy, sz, yaw], i) => { m4.compose(new THREE.Vector3(x, y, z), q4.setFromAxisAngle(UP, yaw), new THREE.Vector3(sx, sy, sz)); im.setMatrixAt(i, m4); });
    g.add(im);
  };
  instBoxes(boxes.steel, steelMat, "steel");
  instBoxes(boxes.door, std(0x22252a, { roughness: 0.9 }), "doors");

  // ---- the lighting towers: a tapered pole, a ring of floodlights on top ----
  {
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.42, 1, 6).translate(0, 0.5, 0), steelMat, LIGHTS.length);
    const head = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.5, 1.5, 0.5, 10), steelMat, LIGHTS.length);
    const lamp = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.3, 1.3, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffe9b8, emissiveIntensity: 0.9, roughness: 0.6 }), LIGHTS.length);
    pole.name = "light-poles"; head.name = "light-heads"; lamp.name = "light-lamps";
    LIGHTS.forEach(([dx, dy, h], i) => {
      const [x, z] = L(C0 + dx / 1e6, C1 + dy / 1e6);
      m4.compose(new THREE.Vector3(x, Y, z), q4.identity(), new THREE.Vector3(1, h, 1)); pole.setMatrixAt(i, m4);
      m4.makeTranslation(x, Y + h + 0.1, z); head.setMatrixAt(i, m4);
      m4.makeTranslation(x, Y + h - 0.2, z); lamp.setMatrixAt(i, m4);
    });
    g.add(pole, head, lamp);
  }

  // ---- parked cars and trucks: real rows, assumed colors ----
  {
    const B = bucket(), rnd = seeded(311);
    const MIX = [[0.30, 0xb9bbbb], [0.55, 0x2a2c2e], [0.75, 0x6d7072], [0.85, 0xd9d9d6], [0.93, 0x7a2420], [1.01, 0x2f4a6b]];
    for (const [lot, x0, z0, x1, z1, n, deg] of CAR_ROWS) for (let i = 0; i < n; i++) {
      const t = n > 1 ? i / (n - 1) : 0.5, [x, z] = cm(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t), yaw = deg * Math.PI / 180 + (rnd() - 0.5) * 0.05 + (rnd() < 0.3 ? Math.PI : 0), c = Math.cos(yaw), s = -Math.sin(yaw);
      if (lot === "carShopTrucks") {
        box(B, x - 0.9 * c, Y + 0.55, z - 0.9 * s, 4.7, 2.05, 2.3, yaw, 0xd4d4d0, 0.95 + 0.05 * rnd());
        box(B, x + 2.35 * c, Y + 0.4, z + 2.35 * s, 1.75, 1.7, 2.1, yaw, 0xc9cac7);
        box(B, x + 2.6 * c, Y + 1.25, z + 2.6 * s, 1.3, 0.6, 2.14, yaw, 0x22282c);
        for (const k of [-2, 2]) box(B, x + k * c, Y, z + k * s, 0.85, 0.75, 2.0, yaw, 0x1c1d1e);
        continue;
      }
      const u = rnd(), hex = MIX.find((m) => u < m[0])[1];
      box(B, x, Y + 0.3, z, 4.5, 0.65, 1.8, yaw, hex);
      box(B, x - 0.2 * c, Y + 0.95, z - 0.2 * s, 2.4, 0.42, 1.6, yaw, 0x1d2327);   // (its windows)
      box(B, x - 0.2 * c, Y + 1.37, z - 0.2 * s, 2.0, 0.1, 1.5, yaw, hex);          // (its roof)
      for (const k of [-1.4, 1.4]) box(B, x + k * c, Y, z + k * s, 0.62, 0.5, 1.7, yaw, 0x1c1d1e);
    }
    group(B, "parked-vehicles");
  }

  // ---- yard clutter: stacked rail, ties and track panels, wheelsets, two tanks, weeds ----
  {
    const B = bucket(), rnd = seeded(97);
    for (const [what, x0, z0, x1, z1, h, hexText] of STACKS) {
      const hex = +hexText, w = x1 - x0, d = z1 - z0;
      if (what === "wheelsets") {
        for (let r = 0; r < 18; r++) for (let k = 0; k < 3; k++) {
          const [x, z] = cm(x0 + 1.5 + k * (w - 3) / 2, z0 + 0.6 + r * (d - 1.2) / 17), t = 0.85 + 0.3 * rnd();
          bar(B, [x - 1.1, Y + 0.45, z], [x + 1.1, Y + 0.45, z], 0.18, hex, t);
          for (const e of [-0.72, 0.72]) for (const turn of [0, Math.PI / 4]) {      // (a wheel: two crossed squares, eight points)
            const q = 0.63, P = []; for (const o of [-0.06 + turn * 0.02, 0.06 - turn * 0.02]) for (let c = 0; c < 4; c++) { const a = turn - Math.PI * 0.75 + c * Math.PI / 2; P.push([x + e + o, Y + 0.45 + Math.sin(a) * q * 0.71, z + Math.cos(a) * q * 0.71]); }
            hexa(B, P, hex, t * 0.9);
          }
        }
        continue;
      }
      const alongX = w >= d, len = Math.max(w, d), wide = Math.min(w, d), segs = Math.max(1, Math.round(len / 11)), thin = /rail/.test(what), rows = Math.max(3, Math.round(wide / (thin ? 0.75 : 1.1)));
      for (let s = 0; s < segs; s++) for (let r = 0; r < rows; r++) {
        if (rnd() < 0.1) continue;                                        // (gaps in the stack)
        const u = (s + 0.5) / segs * len + (rnd() - 0.5) * 0.8, v = (r + 0.5) / rows * wide, [x, z] = alongX ? cm(x0 + u, z0 + v) : cm(x0 + v, z0 + u);
        box(B, x, Y, z, len / segs * (0.78 + 0.16 * rnd()), h * (0.55 + 0.45 * rnd()), wide / rows * (thin ? 0.45 : 0.75), (alongX ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.03, hex, 0.8 + 0.4 * rnd());
      }
    }
    for (const [x0, z0, d, h] of TANKS) {
      const [x, z] = cm(x0, z0);
      drum(B, x, Y, z, d / 2, h, 0xc9cac6, 24); drum(B, x, Y + h, z, d / 2 - 0.25, 0.2, 0xb4b5b0, 24); drum(B, x, Y + h + 0.2, z, 0.45, 0.35, 0x8b8e8c, 10);
      drum(B, x, Y, z, d / 2 + 0.3, 0.25, 0xa7a69e, 24);
    }
    const weeds = [];
    for (const [x0, z0] of WEEDS) {
      cap(weeds, Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 2 * Math.PI, r = 0.7 + 0.45 * rnd(); return cm(x0 + 2 * r * Math.cos(a), z0 + 6 * r * Math.sin(a)); }), Y + 0.07);
      for (let i = 0; i < 26; i++) {                                       // (tufts)
        const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.8, [x, z] = cm(x0 + 2 * r * Math.cos(a), z0 + 6 * r * Math.sin(a)), q = 0.2 + 0.25 * rnd(), h = 0.25 + 0.5 * rnd(), t = 0.8 + 0.4 * rnd();
        const P = [[x - q, Y, z - q], [x + q, Y, z - q], [x + q, Y, z + q], [x - q, Y, z + q]];
        for (let k = 0; k < 4; k++) face(B, 0x5d6647, t, P[(k + 1) % 4], P[k], [x, Y + h, z]);
      }
    }
    mesh(weeds, std(0x5d6647, { roughness: 1, ...lifted(2.6) }), null, "weeds");
    group(B, "yard-clutter");
  }

  // ---- signal and pipe bridges: a light truss on legs that stand between the tracks ----
  {
    const B = bucket(), segs = lines.flatMap(({ p }) => p.slice(1).map((b, i) => [p[i], b]));
    const toTrack = (x, z) => { let m = Infinity; for (const [a, b] of segs) { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)); } return m; };
    for (const [kind, gx0, gz0, gx1, gz1, h] of GANTRIES) for (const dz of kind === "pipe" && gz0 < 100 ? [-1.5, 1.5] : [0]) {
      const [x0, z] = cm(gx0, gz0 + dz), [x1] = cm(gx1, gz1), hex = kind === "pipe" ? 0x5e4a3e : 0x5b5f60, top = Y + h, low = top - 1;
      const spans = Math.max(1, Math.ceil((x1 - x0) / 26)), legs = [];
      for (let i = 0; i <= spans; i++) {                                  // (the nearest spot 1.8 m or more from every track, else the best there is)
        const want = x0 + (x1 - x0) * i / spans; let best = [-1, want];
        for (let k = 0; k <= 40; k++) { const x = want + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.25, d = Math.min(toTrack(x, z - 0.6), toTrack(x, z + 0.6)); if (d >= 1.8) { best = [d, x]; break; } if (d > best[0]) best = [d, x]; }
        legs.push(best[1]);
      }
      const a = Math.min(...legs) - 0.3, b = Math.max(...legs) + 0.3, n = Math.max(2, Math.round((b - a) / 3));
      for (const x of legs) for (const e of [-0.6, 0.6]) { box(B, x, Y, z + e, 0.4, low - Y, 0.4, 0, hex, 0.92); box(B, x, Y, z + e, 0.8, 0.35, 0.8, 0, 0x9a978d); }
      for (const e of [-0.6, 0.6]) {
        for (const y of [low + 0.08, top - 0.08]) bar(B, [a, y, z + e], [b, y, z + e], 0.16, hex);
        for (let i = 0; i <= n; i++) bar(B, [a + (b - a) * i / n, low + 0.1, z + e], [a + (b - a) * i / n, top - 0.1, z + e], 0.1, hex, 0.95);
        for (let i = 0; i < n; i++) bar(B, [a + (b - a) * i / n, i % 2 ? top - 0.1 : low + 0.1, z + e], [a + (b - a) * (i + 1) / n, i % 2 ? low + 0.1 : top - 0.1, z + e], 0.08, hex, 0.88);
      }
      for (let i = 0; i <= n; i++) bar(B, [a + (b - a) * i / n, top - 0.06, z - 0.55], [a + (b - a) * i / n, top - 0.06, z + 0.55], 0.08, hex, 0.9);
      if (kind === "pipe") for (const [e, w, c] of [[-0.25, 0.3, 0x6b5344], [0.2, 0.22, 0x7a7d7b]]) bar(B, [a, low + w / 2, z + e], [b, low + w / 2, z + e], w, c);
      else {
        box(B, (a + b) / 2, top - 0.03, z, b - a, 0.05, 0.9, 0, 0x6f7374);     // (its walkway)
        const over = []; for (const [p, q] of segs) if ((p[1] - z) * (q[1] - z) < 0) { const x = p[0] + (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1]); if (x > a + 0.5 && x < b - 0.5 && over.every((o) => Math.abs(o - x) > 2)) over.push(x); }
        for (const x of over) { bar(B, [x, top, z + 0.5], [x, top + 0.5, z + 0.5], 0.1, hex); box(B, x, top + 0.4, z + 0.5, 0.4, 1.0, 0.3, 0, 0x1d1f20); }   // (a signal head over each track, unlit; assumed)
      }
    }
    // the fence along Canal St (assumed), open where a service road crosses it
    const F = clearOfBridge(FENCE, 0, 4), way = ROADS.flatMap((r) => pts(L, r));
    for (const p of F) for (let i = 0; i < p.length; i++) {
      const near = (q) => way.some((w) => Math.hypot(w[0] - q[0], w[1] - q[1]) < 5);
      if (near(p[i])) continue;
      box(B, p[i][0], Y, p[i][1], 0.09, 2.1, 0.09, 0, 0x6d7275);
      if (i + 1 < p.length && !near(p[i + 1])) for (const y of [0.15, 1.1, 2.05]) bar(B, [p[i][0], Y + y, p[i][1]], [p[i + 1][0], Y + y, p[i + 1][1]], 0.06, 0x6d7275);
    }
    group(B, "signal-and-pipe-bridges");
  }

  // ---- the trains standing in the yards ----
  let vehicles = 0;
  if (trains) {
    const fleet = { gallery: [], mloco: [], superliner: [], single: [], aloco: [] }, SHADES = [0.88, 0.95, 1, 1.04], shade = seeded(1201);
    const put = (ln, type, sc, flip, sooty = false) => {
      const half = VEH[type].len / 2 - 2.6, a = at(ln, sc - half), b = at(ln, sc + half);   // (square to the chord between its trucks)
      fleet[type].push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]) + (flip ? Math.PI : 0), sooty ? 0 : 1 + Math.floor(shade() * 2.999)]);
    };
    // Metra's, car by car from the 2025 orthophoto: cars from the end away from the locomotives, then the locomotives
    const joined = (a, b) => { const p = [...lines[a].p, ...lines[b].p.slice(1)], cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, cum, len: cum[cum.length - 1] }; };
    for (const [ti, s0, s1, nl, nc, end, pitch] of METRA_RUNS) {
      const ln = Array.isArray(ti) ? joined(...ti) : lines[ti], s = (d) => (end ? s0 + d : s1 - d);
      for (let i = 0; i < nc; i++) put(ln, "gallery", s(pitch * (i + 0.5)), !end, nl > 0 && i === nc - 1);
      for (let i = 0; i < nl; i++) put(ln, "mloco", s(pitch * nc + 17.6 * (i + 0.5)), !end);
    }
    // Amtrak's, where the LiDAR and the orthophoto show them
    [...RUNS, ...AMTRAK_EXTRA_RUNS].forEach(([ti, s0, s1], k) => {
      if (lines[ti].cls !== 1) return;
      const ln = lines[ti], amtrak = ln.cls === 1, room = s1 - s0, seed = (ti * 7 + k * 13) % 10;
      const car = amtrak ? (seed < 5 ? "superliner" : "single") : "gallery", loco = amtrak ? "aloco" : "mloco";
      let nl = room < 58 ? (amtrak ? Math.floor((room + GAP) / (VEH[loco].len + GAP)) : 0) : (amtrak && room > 230 ? 2 : 1);
      const nc = room < 58 && amtrak ? 0 : Math.floor((room - nl * (VEH[loco].len + GAP) + GAP) / (VEH[car].len + GAP));
      // Metra's locomotive stands at the south (outbound) end; Amtrak's at either end
      const locoAtStart = amtrak ? seed % 2 === 0 : at(ln, s0)[1] > at(ln, s1)[1];
      const seq = [...Array(nl).fill(loco), ...Array(Math.max(nc, 0)).fill(car)];
      if (!locoAtStart) seq.reverse();
      let s = s0 + (room - seq.reduce((t, v) => t + VEH[v].len + GAP, -GAP)) / 2;
      seq.forEach((v, i) => { put(ln, v, s + VEH[v].len / 2, v === loco && locoAtStart, v !== loco && (seq[i - 1] === loco || seq[i + 1] === loco)); s += VEH[v].len + GAP; });
    });
    const vehMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.15 });
    for (const [type, all] of Object.entries(fleet)) SHADES.forEach((tone, n) => {   // (four shades of each, the darkest beside a locomotive)
      const list = all.filter((v) => v[3] === n);
      if (!list.length) return;
      const B = bucket();
      for (const part of VEH[type].parts) {
        if (part[0] === "fan") { const [, x, y, r, h, hex] = part; drum(B, x, y, 0, r, h, hex, 10); continue; }
        const [x0, x1, y0, y1, hw, hex, sides] = part;
        const P = [[x0, y0, -hw], [x1, y0, -hw], [x1, y1, -hw], [x0, y1, -hw], [x0, y0, hw], [x1, y0, hw], [x1, y1, hw], [x0, y1, hw]];
        for (const f of sides ? BOX_FACES.slice(0, 2) : BOX_FACES) face(B, hex, tone, P[f[0]], P[f[1]], P[f[2]], P[f[0]], P[f[2]], P[f[3]]);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(B.pos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(B.col, 3));
      geo.computeVertexNormals();
      const im = new THREE.InstancedMesh(geo, vehMat, list.length); im.name = "trains-" + type + "-" + n;
      list.forEach(([x, z, yaw], i) => { m4.compose(new THREE.Vector3(x, RAIL_TOP, z), q4.setFromAxisAngle(UP, yaw), new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m4); });
      g.add(im); vehicles += list.length;
    });
  }

  // counts (instances counted)
  let tris = 0; const mats = new Set();
  g.traverse((o) => {
    if (!o.isMesh) return;
    const n = o.isInstancedMesh ? o.count : 1, geo = o.geometry;
    tris += n * (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
  });
  g.userData.counts = { triangles: Math.round(tris), materials: mats.size, tracks: lines.length, buildings: BUILDINGS.length, lights: LIGHTS.length, vehicles };
  return g;
}
