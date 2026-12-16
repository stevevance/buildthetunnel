/*
 * The Adler Planetarium, 1300 S DuSable Lake Shore Dr, at the end of Northerly Island's peninsula. The 1930 Art Deco
 * planetarium by Ernest A. Grunsfeld Jr.: a twelve-sided drum of rainbow granite with a pier on each corner carrying a
 * bronze zodiac plaque (plain panels here, no artwork), a real recessed bay in each open face with bronze-framed
 * windows, the west entrance bay of three tall bronze surrounds, the frieze, cornice and stepped-back coping, a
 * twelve-sided upper stage and the copper dome (verdigris, standing-seam ribs, crown cap) on a stepped base. Wrapped
 * round the lake (east) half, the 1999 Sky Pavilion (Lohan Associates): a half ring of matte dark glass with mullions
 * and transoms, a short upright wall and a raked glass skirt below a flat roof, with glass gable ends on its north and
 * south sides. All of it stands on a granite terrace with grass berms round three sides and the grand stair on the
 * west, up from the paved plaza at the end of the esplanade. The Doane Observatory (east, by the lake) is drawn
 * plainly (option `observatory`). No parking (none is drawn). Made for Chicago Cityscape's Real-Time Development Map;
 * standalone, not in the film.
 *
 * The Development Map has no shadow maps, so shade and wear are baked into vertex colours (multiplied with the
 * textures): contact shadows at the foot of every wall and round the drum on the terrace, the undersides of the
 * frieze, cornice and the upper stage's band, the recesses' backs, jambs and soffits, inside corners beside the
 * piers, the roof beside the drum, the dome's foot at its base ring; seeded water streaks down from the coping,
 * browner splash staining at the foot, green-grey runoff from the copper on the upper stage, worn paving. The dome's
 * canvas carries its panel courses, ribs, darker runoff streaks and lighter bloom (all seeded; no Math.random).
 *
 * Coordinates: local metres, x east, y up, z south, about ADLER_PLANETARIUM_CENTRE (the dome's centre); correct for any
 * origin. y = 0 is the lawn grade round the terrace, 183.6 m NAVD88 (2022 Cook County LiDAR bare earth, north, south and
 * east lawns 183.6-183.7).
 *
 * MEASURED
 *   - Footprints, OSM: way 24825591 (the whole building: the drum's west faces and the Sky Pavilion's half ring of
 *     radius 52 m about the dome's centre, its straight ends at x = 0), way 766703208 (the 1930 drum: twelve corners at
 *     23.7 m, its flats facing the compass points), way 686342956 (the dome, 26.6 m across), way 91526195 (Doane
 *     Observatory, 12.5 m round). The rings are kept as lon/lat below.
 *   - Heights, 2022 LiDAR (ISGS DSM and DTM, sections E-W and N-S through the dome at 2 m; refs/lidar-*.csv,
 *     refs/lidar_summary.py): terrace 187.7 m (y 4.1); west plaza 184.0 m (y 0.4); west stair from x -37 to -25 with a
 *     landing near 185.6 m; drum roof 194.2 m (y 10.6); dome top 210.2 m (y 26.6); the Sky Pavilion's roof
 *     194.1-194.2 m with its raked edge falling to 188.9 m at r 51; berms falling from 187 m at the terrace's edge to
 *     the lawn 6-8 m out; Doane Observatory's top 193.5 m (y 9.9).
 *   - The dome's profile, fitted to both sections (r: height above grade, east and west, north and south averaged):
 *     r 2: 26.2, r 4: 25.7, r 6: 24.8, r 8: 23.6, r 10: 21.4, r 12: 17.3; the roof (10.6) from r 14. A sphere of
 *     radius 12.2 m centred on the springing line at y 14.4 fits within 0.3 m from r 2 to r 12 (the old 11.5 m
 *     hemisphere on a 15.1 m tier was 1-2.7 m off at r 10-12).
 * ASSUMED (from the Commons photos in refs/photos/; see adler-planetarium.md)
 *   - Drum walls to the frieze (9.5-9.95 m, 0.3 m proud) and the cornice (9.9-10.6 m, 0.55 m proud), the coping ring
 *     10.5-11.1 m set back 0.5 m; corner piers 1.8 m wide, 0.3 m proud of the corners, to 9.42 m.
 *   - Bays 0.45 m deep, 5.8 m wide, 5.0-9.0 m, two bronze windows 1.1 m by 3.3 m each (one on the north and south
 *     half-faces); the west entrance bay 8.8 m wide and 0.9 m deep from the terrace to 9.0 m, three openings 1.9 m wide
 *     with doors to 2.7 m and windows above.
 *   - Zodiac plaques 1.3 m square, one per open corner pier (six; the pavilion encloses the rest), centred 8.6 m up.
 *   - Upper stage: twelve sides, corners at 13.6 m, to a band at 13.45-14.15 m; the dome's base a granite step (r 13.0,
 *     to 14.55 m) and a copper ring (r 12.55, to 14.95 m); 24 ribs 0.14 m wide, 0.07 m proud; copper panels about
 *     1.1 m in 34 courses; a crown cap 2.5 m across to 26.85 m (the DSM's 2 m cells smooth the very top).
 *   - Sky Pavilion: glass wall 3.9-5.8 m at r 51, raked glass to r 44 at 10.4 m, flat roof from there to the drum;
 *     mullions every 3 m, transoms at the foot, mid-height, the knee and halfway up the rake; floor at the terrace.
 *     The terrace's west part runs to x -25 and z +-51.7; stair 30 m wide.
 *   - Plaza x -110 to -36.5, z -32 to 32 (the esplanade's end; the DSM reads it flat at 184.0 m).
 *   - Doane Observatory: a 6.2 m drum to 6 m and a 3.9 m dome (to the LiDAR top).
 *
 * Sources: model-library/adler-planetarium/adler-planetarium.md. Counts are on the group as userData.counts:
 * 22,647 triangles (with the plaza and observatory), 12 materials, 3 canvas textures in a browser (granite 512 px, the
 * dome's copper 1024 x 512 px, paving 256 px); in Node none, and the vertex colours still carry the shade and wear.
 */
export const ADLER_PLANETARIUM_CENTRE = [-87.6068, 41.86636];
// [west, south, east, north]: the plaza's west end to the observatory, berm to berm
export const ADLER_PLANETARIUM_BBOX = [-87.60815, 41.86580, -87.60575, 41.86692];

// ---- OSM rings (lon, lat), open (the first point not repeated) ----
const OSM_BUILDING = [ // way 24825591, the whole building
  [-87.6068967, 41.8667944], [-87.606888, 41.8667542], [-87.6068793, 41.866714], [-87.6068705, 41.8666766],
  [-87.6068586, 41.8666284], [-87.6068201, 41.8666289], [-87.6067836, 41.8666293], [-87.6067854, 41.8666078],
  [-87.6067896, 41.8665697], [-87.6068181, 41.8665688], [-87.6068752, 41.866567], [-87.6068984, 41.8665575],
  [-87.6069887, 41.8665205], [-87.6070063, 41.8665133], [-87.6070795, 41.8664141], [-87.6070787, 41.866406],
  [-87.6070773, 41.8663607], [-87.6070758, 41.8663129], [-87.6070731, 41.8662994], [-87.6070008, 41.8662055],
  [-87.6068915, 41.8661619], [-87.6068656, 41.8661515], [-87.6068154, 41.8661527], [-87.6067788, 41.8661539],
  [-87.606777, 41.8661227], [-87.6067753, 41.8660939], [-87.6067936, 41.8660934], [-87.6068119, 41.8660928],
  [-87.6068467, 41.8660921], [-87.6068541, 41.8660452], [-87.6068595, 41.8660106], [-87.6068632, 41.8659869],
  [-87.6068769, 41.8659284], [-87.6068026, 41.8659237], [-87.6068027, 41.8658955], [-87.6067443, 41.8658967],
  [-87.6067037, 41.8659007], [-87.6066478, 41.8659095], [-87.6065989, 41.865921], [-87.6065403, 41.8659379],
  [-87.6064785, 41.8659616], [-87.6064215, 41.8659899], [-87.606371, 41.8660219], [-87.6063159, 41.866065],
  [-87.6062795, 41.8661008], [-87.6062488, 41.8661386], [-87.6062259, 41.866175], [-87.6062065, 41.8662128],
  [-87.6061925, 41.8662517], [-87.6061825, 41.8662882], [-87.6061772, 41.8663264], [-87.6061739, 41.8663704],
  [-87.6061767, 41.8664107], [-87.6061853, 41.8664517], [-87.6061977, 41.8664897], [-87.6062135, 41.8665233],
  [-87.606235, 41.8665627], [-87.6062623, 41.8665987], [-87.6062871, 41.8666294], [-87.6063212, 41.866661],
  [-87.6063522, 41.866688], [-87.6063911, 41.8667158], [-87.6064496, 41.8667463], [-87.6064841, 41.8667624],
  [-87.6064975, 41.8667676], [-87.6065233, 41.8667777], [-87.6065459, 41.866786], [-87.6065696, 41.8667947],
  [-87.6066314, 41.8668103], [-87.6066898, 41.8668212], [-87.6067307, 41.866827], [-87.6067814, 41.8668292],
  [-87.606825, 41.8668288], [-87.6068234, 41.8667991],
];
const OSM_DRUM = [ // way 766703208, the 1930 building
  [-87.6067896, 41.8665697], [-87.6067323, 41.8665702], [-87.6065998, 41.8665129], [-87.6065274, 41.86642],
  [-87.6065244, 41.8663098], [-87.6065937, 41.8662123], [-87.6067185, 41.8661538], [-87.6067788, 41.8661539],
  [-87.6068154, 41.8661527], [-87.6068656, 41.8661515], [-87.6068915, 41.8661619], [-87.6070008, 41.8662055],
  [-87.6070731, 41.8662994], [-87.6070758, 41.8663129], [-87.6070773, 41.8663607], [-87.6070787, 41.866406],
  [-87.6070795, 41.8664141], [-87.6070063, 41.8665133], [-87.6069887, 41.8665205], [-87.6068984, 41.8665575],
  [-87.6068752, 41.866567], [-87.6068181, 41.8665688],
];
const OSM_DOANE = [ // way 91526195, Doane Observatory
  [-87.6058877, 41.8663175], [-87.6058658, 41.8663259], [-87.6058390, 41.8663516], [-87.6058358, 41.866387],
  [-87.6058607, 41.8664173], [-87.6059045, 41.8664313], [-87.6059511, 41.8664238], [-87.6059832, 41.8663976],
  [-87.6059891, 41.8663623], [-87.6059665, 41.8663311], [-87.6059238, 41.8663153],
];

const LAT0 = ADLER_PLANETARIUM_CENTRE[1], KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 111070;
const toLocal = ([lon, lat]) => [(lon - ADLER_PLANETARIUM_CENTRE[0]) * KX, (LAT0 - lat) * KZ];
// the origin's offset from the centre, in local metres
const shift = (origin) => [(ADLER_PLANETARIUM_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180),
  (origin[1] - ADLER_PLANETARIUM_CENTRE[1]) * 111070];


// ---- dimensions (see the header) ----
const TERRACE = 4.1, PLAZA = 0.4, SINK = 0.2;
const DRUM_R = 23.7, FLAT = DRUM_R * Math.cos(Math.PI / 12);
const BAND1 = { r: 24.0, y0: 9.5, y1: 9.95 }, BAND2 = { r: 24.25, y0: 9.9, y1: 10.6 }; // the frieze and the cornice
const PARAPET = { out: 23.2, in: 22.5, y0: 10.5, y1: 11.1 }; // the stepped-back coping above the cornice
const ROOF = 10.6;
const UPPER = { r: 13.6, top: 13.5, band: { r: 14.05, y0: 13.45, y1: 14.15 } }; // the upper stage under the dome
const RING = { r: 13.0, y0: 14.05, y1: 14.55 }, TRIM = { r: 12.55, y0: 14.45, y1: 14.95 }; // the dome's stepped base
const DOME = { R: 12.2, y: 14.4, cap: 1.1, capTop: 26.85 }; // sphere centre at the springing line; the crown cap
const PIER = { out: 0.3, back: 0.6, half: 0.9, top: 9.42 }; // the corner piers
const PIER_U = PIER.half / Math.cos(Math.PI / 12); // how far a pier reaches along a face from its corner
const ROT = Math.PI / 12; // corners at 15 + 30k degrees: flats face the compass points
const PAV = { r0: 21, wall: 51, rake: 44, base: 3.9, eave: 5.8, roof: 10.4 };
const POD = { west: -25, half: 51.7, r: 51.7 };
const STAIR = { x0: -37, x1: -25, half: 15 };
const PLAZA_BOX = { x0: -110, x1: -36.5, z0: -32, z1: 32 };
const DOANE = { x: 73.6, z: -1.5, r: 6.2, top: 6.0, dome: 3.9 };

// ---- seeded noise (no Math.random) ----
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
// a hash of two integers to [0, 1)
const hh = (a, b = 0) => {
  let s = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
  s = Math.imul(s ^ (s >>> 13), 1274126177); s ^= s >>> 16;
  return (s >>> 0) / 4294967296;
};
const clamp01 = (v) => Math.max(0, Math.min(1, v));
// a slight per-vertex mottle, from the position
const mottle = (p, amp = 0.05) => 1 - amp / 2 + amp * hh(Math.round(p[0] * 7 + p[1] * 3), Math.round(p[2] * 7 - p[1] * 5));

// ---- canvas textures (plain colours when there's no document, e.g. in Node) ----
function canvasTex(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
// rainbow granite ashlar, one tile = 4 m wide by 2 m high (four 0.5 m courses of blocks 1-2 m long), warm red-brown
// to pink, mottled with dark mica and pale feldspar
const granite = (g, n) => {
  const r = rng(1930), cols = ["#b49a8f", "#ab9085", "#bca398", "#a2887d", "#b7998c", "#a68b80", "#c2a99d", "#aa9187"];
  const ch = n / 4;
  for (let row = 0; row < 4; row++) {
    let x = row % 2 ? -n / 8 : 0;
    while (x < n) {
      const w = n / 4 * (0.5 + r() * 0.5);
      g.fillStyle = cols[Math.floor(r() * cols.length)];
      g.fillRect(x, row * ch, w, ch);
      for (let k = 0; k < 4; k++) { // soft blotches of the rainbow granite
        g.fillStyle = r() < 0.5 ? "rgba(120,70,60,0.12)" : "rgba(215,190,180,0.12)";
        g.beginPath(); g.ellipse(x + r() * w, row * ch + r() * ch, 6 + r() * 18, 4 + r() * 10, r() * 3, 0, 7); g.fill();
      }
      for (let k = 0; k < 160; k++) { // grains
        const t = r();
        g.fillStyle = t < 0.4 ? "rgba(60,40,40,0.28)" : t < 0.75 ? "rgba(205,150,140,0.22)" : "rgba(238,226,216,0.25)";
        g.fillRect(x + r() * w, row * ch + r() * ch, 1 + r() * 2.5, 1 + r() * 2.5);
      }
      g.fillStyle = "rgba(70,52,46,0.45)"; g.fillRect(x, row * ch, 1.5, ch);
      x += w;
    }
    g.fillStyle = "rgba(70,52,46,0.45)"; g.fillRect(0, row * ch, n, 1.5);
  }
};
// the dome's copper, the whole dome on one canvas: u round the dome, v from the springing (bottom) to the crown (top).
// Courses of flat-lock panels (about 1.1 m, 24 ribs), verdigris with darker runoff streaks and lighter bloom, seeded
const DOME_RIBS = 24;
const copper = (g, W, H) => {
  const r = rng(1999), NC = 34;
  for (let c = 0; c < NC; c++) {
    const yTop = H - (c + 1) * H / NC, e = (c + 0.5) / NC * Math.PI / 2;
    const n = DOME_RIBS * Math.max(1, Math.round(3 * Math.cos(e))), pw = W / n, off = (c % 2) * pw / 2;
    for (let k = -1; k < n; k++) {
      const t = r(), j = (r() - 0.5) * 10; // grey-green verdigris, low contrast as in the photos
      let col = [136 + j, 152 + j, 146 + j * 0.8];
      if (t < 0.1) col = [110 + j, 124 + j, 118 + j];
      else if (t > 0.9) col = [168 + j, 178 + j, 172 + j];
      g.fillStyle = `rgb(${col.map(Math.round).join(",")})`;
      g.fillRect(off + k * pw, yTop, pw + 1, H / NC + 1);
      g.fillStyle = "rgba(38,58,52,0.35)"; g.fillRect(off + k * pw, yTop, 1, H / NC); // the panel's side joint
    }
    g.fillStyle = "rgba(38,58,52,0.4)"; g.fillRect(0, yTop, W, 2); // the course above laps over this one
    g.fillStyle = "rgba(220,235,226,0.18)"; g.fillRect(0, yTop + H / NC - 1, W, 1);
  }
  for (let k = 0; k < 40; k++) { // lighter bloom
    const x = r() * W, y = r() * H * 0.9, rad = 10 + r() * 40;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, "rgba(196,214,204,0.28)"); gr.addColorStop(1, "rgba(196,214,204,0)");
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, 2 * rad, 2 * rad);
  }
  for (let k = 0; k < 170; k++) { // runoff streaks, dark and (fewer) pale, running down toward the springing
    const x = r() * W, y = r() * H * 0.85, len = 30 + r() * 190, w = 1 + r() * 4, pale = r() < 0.25;
    const gr = g.createLinearGradient(0, y, 0, y + len), c = pale ? "190,212,200" : "44,68,62";
    gr.addColorStop(0, `rgba(${c},${(0.12 + r() * 0.22).toFixed(2)})`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.fillRect(x, y, w, len);
  }
  for (let k = 0; k < DOME_RIBS; k++) { // the standing-seam ribs: a lit crest and a shadow on the side away from the sun
    const x = k / DOME_RIBS * W;
    g.fillStyle = "rgba(30,48,42,0.4)"; g.fillRect(x + 2, 0, 3, H);
    g.fillStyle = "rgba(200,220,210,0.3)"; g.fillRect(x - 1, 0, 2, H);
  }
  const ao = g.createLinearGradient(0, H - 34, 0, H); // shadow where the dome meets its base ring
  ao.addColorStop(0, "rgba(20,32,28,0)"); ao.addColorStop(1, "rgba(20,32,28,0.55)");
  g.fillStyle = ao; g.fillRect(0, H - 34, W, 34);
};
// paving: 1.5 m light granite squares, one tile = 6 m
const paving = (g, n) => {
  const r = rng(1300);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v = Math.floor(r() * 14);
    g.fillStyle = `rgb(${186 + v},${180 + v},${170 + v})`;
    g.fillRect(i * n / 4, j * n / 4, n / 4, n / 4);
  }
  g.fillStyle = "#8f8a82";
  for (let i = 0; i < 4; i++) { g.fillRect(i * n / 4, 0, 2, n); g.fillRect(0, i * n / 4, n, 2); }
};

// ---- geometry helpers: plain arrays of positions, uvs, vertex colours (baked shade and wear) and normals ----
// a vertex: { p: [x,y,z], uv: [u,v], c: [r,g,b] (else the bucket's col(p)), n: [x,y,z] (else the face's normal) }
const V = (p, uv = [0, 0], c, n) => ({ p, uv, c, n });
class Bucket {
  constructor() { this.p = []; this.u = []; this.c = []; this.n = []; this.col = (p) => { const m = mottle(p, 0.04); return [m, m, m]; }; }
  // a triangle; with a hint [x,y,z], wound so its face points the hint's way
  tri(a, b, c, hint) {
    let u = [b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]], v = [c.p[0] - a.p[0], c.p[1] - a.p[1], c.p[2] - a.p[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (hint && n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { [b, c] = [c, b]; n = n.map((x) => -x); }
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    for (const q of [a, b, c]) {
      this.p.push(...q.p); this.u.push(...q.uv); this.c.push(...(q.c || this.col(q.p))); this.n.push(...(q.n || n));
    }
  }
  quad(a, b, c, d, hint) { this.tri(a, b, c, hint); this.tri(a, c, d, hint); }
  // a vertical wall from (x0,z0) to (x1,z1), y0..y1 split at the heights in ys, facing the hint; uv in metres
  wall(x0, z0, x1, z1, y0, y1, u0, hint, ys = []) {
    const L = Math.hypot(x1 - x0, z1 - z0), rows = rowsIn(ys, y0, y1);
    for (let j = 0; j < rows.length - 1; j++) {
      const [ya, yb] = [rows[j], rows[j + 1]];
      this.quad(V([x0, ya, z0], [u0, ya]), V([x1, ya, z1], [u0 + L, ya]), V([x1, yb, z1], [u0 + L, yb]), V([x0, yb, z0], [u0, yb]), hint);
    }
    return u0 + L;
  }
  // a horizontal convex polygon of [x,z], facing up (or down)
  cap(pts, y, down = false) {
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]];
      this.tri(V([a[0], y, a[1]], a), V([b[0], y, b[1]], b), V([c[0], y, c[1]], c), [0, down ? -1 : 1, 0]);
    }
  }
  // the flat ring between two polygons with matching corners, facing down: the underside of a projecting band
  under(outer, inner, y) {
    for (let i = 0; i < outer.length; i++) {
      const j = (i + 1) % outer.length, [a, b, c, d] = [outer[i], outer[j], inner[j], inner[i]];
      this.quad(V([a[0], y, a[1]], a), V([b[0], y, b[1]], b), V([c[0], y, c[1]], c), V([d[0], y, d[1]], d), [0, -1, 0]);
    }
  }
  // a convex prism over a ring of [x,z]: walls facing out from the ring's centroid (rows at ys), and the top
  prism(ring, y0, y1, top = true, ys = [], smooth = false) {
    const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    let u = 0;
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length];
      if (!smooth) { u = this.wall(a[0], a[1], b[0], b[1], y0, y1, u, [(a[0] + b[0]) / 2 - cx, 0, (a[1] + b[1]) / 2 - cz], ys); continue; }
      const na = nrm([a[0] - cx, 0, a[1] - cz]), nb = nrm([b[0] - cx, 0, b[1] - cz]), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const rows = rowsIn(ys, y0, y1);
      for (let j = 0; j < rows.length - 1; j++) {
        const [ya, yb] = [rows[j], rows[j + 1]];
        this.quad(V([a[0], ya, a[1]], [u, ya], undefined, na), V([b[0], ya, b[1]], [u + L, ya], undefined, nb),
          V([b[0], yb, b[1]], [u + L, yb], undefined, nb), V([a[0], yb, a[1]], [u, yb], undefined, na), [(a[0] + b[0]) / 2 - cx, 0, (a[1] + b[1]) / 2 - cz]);
      }
      u += L;
    }
    if (top) this.cap(ring, y1);
  }
  mesh(THREE, mat, name) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    const m = new THREE.Mesh(g, mat); m.name = name; return m;
  }
}
const nrm = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
// the row heights in ys strictly between y0 and y1, with the ends
const rowsIn = (ys, y0, y1) => [y0, ...[...new Set(ys)].filter((y) => y > y0 + 0.02 && y < y1 - 0.02).sort((a, b) => a - b), y1];
// a regular polygon's corners, in wall order (each wall faces outward)
const poly = (n, R, rot = 0, cx = 0, cz = 0) => Array.from({ length: n }, (_, i) => {
  const a = rot - i * 2 * Math.PI / n;
  return [cx + R * Math.cos(a), cz + R * Math.sin(a)];
});
// a face of a polygon centred on (0,0), in its own frame: u along the face from corner A, y up, d out from its plane
function faceFrame(A, B, i, uOff) {
  const W = Math.hypot(B[0] - A[0], B[1] - A[1]), t = [(B[0] - A[0]) / W, (B[1] - A[1]) / W];
  let n = [t[1], -t[0]];
  if (n[0] * (A[0] + B[0]) + n[1] * (A[1] + B[1]) < 0) n = [-n[0], -n[1]];
  return { A, t, n, W, i, uOff };
}
const L2W = (F, u, y, d) => [F.A[0] + F.t[0] * u + F.n[0] * d, y, F.A[1] + F.t[1] * u + F.n[1] * d];
// a grid of quads on a face, [u0,u1] by the rows, at depth d, each vertex shaded by shade(F, u, y, part)
function faceGrid(b, F, u0, u1, rows, d, du, shade, part) {
  const nu = Math.max(1, Math.ceil((u1 - u0) / du));
  for (let i = 0; i < nu; i++) {
    const ua = u0 + (u1 - u0) * i / nu, ub = u0 + (u1 - u0) * (i + 1) / nu;
    for (let j = 0; j < rows.length - 1; j++) {
      const P = [[ua, rows[j]], [ub, rows[j]], [ub, rows[j + 1]], [ua, rows[j + 1]]];
      const [a, bb, c, e] = P.map(([u, y]) => V(L2W(F, u, y, d), [u + F.uOff, y], shade(F, u, y, part)));
      b.quad(a, bb, c, e, [F.n[0], 0, F.n[1]]);
    }
  }
}
// a face with a real recess (a bay) cut into it: the wall round it, the jambs, head, sill and back wall
function faceWithBay(b, F, y0, y1, ys, bay, du, shade) {
  const R = (a, z) => rowsIn(ys, a, z);
  if (!bay) return faceGrid(b, F, 0, F.W, R(y0, y1), 0, du, shade, "wall");
  const { u0, u1, y0: by0, y1: by1, depth: D } = bay;
  if (by0 > y0) faceGrid(b, F, 0, F.W, R(y0, by0), 0, du, shade, "wall");
  faceGrid(b, F, 0, F.W, R(by1, y1), 0, du, shade, "wall");
  faceGrid(b, F, 0, u0, R(by0, by1), 0, du, shade, "wall");
  faceGrid(b, F, u1, F.W, R(by0, by1), 0, du, shade, "wall");
  faceGrid(b, F, u0, u1, R(by0, by1), -D, du, shade, "back");
  const t3 = [F.t[0], 0, F.t[1]];
  for (const [u, s] of [[u0, 1], [u1, -1]]) { // the jambs, rows for the shade
    const rows = R(by0, by1);
    for (let j = 0; j < rows.length - 1; j++) {
      const P = [[0, rows[j]], [-D, rows[j]], [-D, rows[j + 1]], [0, rows[j + 1]]];
      const [a, bb, c, e] = P.map(([d, y]) => V(L2W(F, u, y, d), [d + F.uOff, y], shade(F, u, y, "jamb")));
      b.quad(a, bb, c, e, t3.map((x) => x * s));
    }
  }
  const flat = (y, part, hint) => { // the head (soffit, facing down) and the sill (facing up)
    const P = [[u0, 0], [u1, 0], [u1, -D], [u0, -D]];
    const [a, bb, c, e] = P.map(([u, d]) => V(L2W(F, u, y, d), [u + F.uOff, d], shade(F, u, y, part)));
    b.quad(a, bb, c, e, hint);
  };
  flat(by1, "head", [0, -1, 0]);
  if (by0 > TERRACE + 0.05) flat(by0, "sill", [0, 1, 0]); // none where the bay opens on the terrace
}

export function buildAdlerPlanetarium({ THREE, origin = ADLER_PLANETARIUM_CENTRE, plaza = true, observatory = true } = {}) {
  const group = new THREE.Group(); group.name = "adler-planetarium";
  // matte everywhere (roughness >= 0.5, metalness <= 0.2), or MapLibre's lights streak white
  const M = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.85, metalness: 0, vertexColors: true, ...o });
  const tGranite = canvasTex(THREE, 512, 512, granite), tCopper = canvasTex(THREE, 1024, 512, copper), tPave = canvasTex(THREE, 256, 256, paving);
  if (tGranite) tGranite.repeat.set(1 / 4, 1 / 2);
  if (tPave) tPave.repeat.set(1 / 6, 1 / 6);
  if (tCopper) tCopper.wrapT = THREE.ClampToEdgeWrapping;
  const mat = {
    granite: M("adler-rainbow-granite", tGranite ? 0xffffff : 0xa98676, { map: tGranite }),
    stone: M("adler-terrace-granite", 0x9b8d84),
    pave: M("adler-plaza-paving", tPave ? 0xffffff : 0xbab3a8, { map: tPave }),
    grass: M("adler-berm-grass", 0x6f8a4a, { roughness: 1 }),
    copper: M("adler-dome-copper", tCopper ? 0xf2f4f3 : 0x7f978e, { map: tCopper, roughness: 0.6, metalness: 0.2 }),
    trim: M("adler-dome-base-copper", 0x4c5d55, { roughness: 0.65, metalness: 0.2 }),
    glass: M("adler-dark-glass", 0x4a5c62, { roughness: 0.55, metalness: 0.1 }),
    roof: M("adler-roof-membrane", 0x8a8a86, { roughness: 0.95 }),
    concrete: M("adler-observatory-wall", 0xb5b1a8),
    // instanced only (no vertex colours)
    bronze: M("adler-bronze", 0x5a4630, { roughness: 0.6, metalness: 0.2, vertexColors: false }),
    frame: M("adler-pavilion-frame", 0x5a675f, { roughness: 0.6, metalness: 0.2, vertexColors: false }),
    obsDome: M("adler-observatory-dome", 0xc9cdd0, { roughness: 0.6, metalness: 0.2, vertexColors: false }),
  };
  const B = Object.fromEntries(Object.keys(mat).map((k) => [k, new Bucket()]));
  // contact shadow at the foot of a wall standing on y = g, over h metres
  const foot = (y, g, h = 0.8, k0 = 0.68) => k0 + (1 - k0) * clamp01((y - g) / h);
  B.stone.col = (p) => { const k = foot(p[1], p[1] < 1.5 && p[0] < -30 ? PLAZA : 0) * mottle(p); return [k, k * 0.98, k * 0.96]; };
  B.concrete.col = (p) => { const k = foot(p[1], 0, 0.7) * mottle(p); return [k, k, k * 0.98]; };
  B.grass.col = (p) => { const k = 0.92 + 0.12 * hh(Math.round(p[0] / 3), Math.round(p[2] / 3)); return [k, k, k]; };
  B.roof.col = (p) => { const r = Math.hypot(p[0], p[2]), k = (r < 26 ? 0.55 + 0.45 * clamp01((r - 23) / 3) : 1) * mottle(p, 0.06); return [k, k, k]; };
  B.glass.col = (p) => { // matte dark glass: the upright wall darker (it faces the ground), the raked glass catching the sky
    const y = p[1], k = y <= PAV.eave + 0.01 ? 0.7 + 0.16 * clamp01((y - TERRACE) / (PAV.eave - TERRACE)) : 0.9 + 0.12 * clamp01((y - PAV.eave) / (PAV.roof - PAV.eave));
    return [k, k, k];
  };

  // ---- terrace (podium): the west rectangle and the east half disc as one ring, granite sides to the terrace ----
  const podium = [[POD.west, POD.half], [POD.west, -POD.half], [0, -POD.half]];
  const ARC = 48;
  for (let i = 1; i < ARC; i++) { const a = -Math.PI / 2 + i * Math.PI / ARC; podium.push([POD.r * Math.cos(a), POD.r * Math.sin(a)]); }
  podium.push([0, POD.half]);
  B.stone.prism(podium, -0.3, TERRACE, false, [0.1, 0.9]);
  // the terrace's paving: the east half disc (under the pavilion) in one fan, the open west part as a 1.25 m grid
  // carrying the baked contact shadow round the drum and along the pavilion's gable ends
  B.pave.cap([[0, -POD.half], ...podium.slice(3, -1), [0, POD.half]], TERRACE);
  const outside = (x, z) => { let s = -1e9; for (let k = 0; k < 12; k++) s = Math.max(s, x * Math.cos(k * Math.PI / 6) + z * Math.sin(k * Math.PI / 6)); return s - FLAT; };
  const paveShade = (x, z) => {
    let k = 0.6 + 0.4 * clamp01(outside(x, z) / 2.5);
    if (Math.abs(z) > PAV.r0 && x > -2.5) k *= 0.78 + 0.22 * clamp01(-x / 2.5); // beside the gable glass
    k *= 0.95 + 0.08 * hh(Math.round(x * 2), Math.round(z * 2)); // worn and stained slabs
    return [k, k, k * 0.98];
  };
  const NX = 20, NZ = 83, dx = -POD.west / NX, dz = 2 * POD.half / NZ;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    const xa = POD.west + i * dx, za = -POD.half + j * dz, xb = xa + dx, zb = za + dz;
    if (outside((xa + xb) / 2, (za + zb) / 2) < -1.5) continue; // inside the drum
    const P = [[xa, za], [xb, za], [xb, zb], [xa, zb]];
    const [a, b, c, d] = P.map(([x, z]) => V([x, TERRACE, z], [x, z], paveShade(x, z)));
    B.pave.quad(a, b, c, d, [0, 1, 0]);
  }

  // ---- berms: a grass skirt from the terrace's edge (sunk inside it) down to the lawn, round all but the stair ----
  const path = [[POD.west, -STAIR.half - 0.5], [POD.west, -POD.half], ...podium.slice(2, -1), [0, POD.half], [POD.west, POD.half], [POD.west, STAIR.half + 0.5]];
  const OUT = 8, IN = 0.3;
  const norms = path.map((p, i) => { // outward normals, mitred at the corners
    const a = path[Math.max(i - 1, 0)], b = path[Math.min(i + 1, path.length - 1)];
    const n1 = i > 0 ? [-(p[1] - a[1]), p[0] - a[0]] : null, n2 = i < path.length - 1 ? [-(b[1] - p[1]), b[0] - p[0]] : null;
    const nn = (v) => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l]; };
    const A = n1 && nn(n1), C = n2 && nn(n2);
    if (!A) return C; if (!C) return A;
    const s = nn([A[0] + C[0], A[1] + C[1]]), d = s[0] * A[0] + s[1] * A[1];
    return [s[0] / d, s[1] / d];
  });
  const flip = (norms[1][0] * path[1][0] + norms[1][1] * path[1][1]) < 0 ? -1 : 1;
  let bu = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const [p, q] = [path[i], path[i + 1]], [n, m] = [norms[i], norms[i + 1]];
    const pi = [p[0] - flip * n[0] * IN, TERRACE - 0.7, p[1] - flip * n[1] * IN], qi = [q[0] - flip * m[0] * IN, TERRACE - 0.7, q[1] - flip * m[1] * IN];
    const po = [p[0] + flip * n[0] * OUT, -0.2, p[1] + flip * n[1] * OUT], qo = [q[0] + flip * m[0] * OUT, -0.2, q[1] + flip * m[1] * OUT];
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    B.grass.quad(V(pi, [bu, 0]), V(qi, [bu + L, 0]), V(qo, [bu + L, 8]), V(po, [bu, 8]), [0, 1, 0]);
    bu += L;
  }

  // ---- the west stair: two flights and a landing, one extruded profile, granite cheeks either side ----
  const prof = new THREE.Shape(); prof.moveTo(STAIR.x0, -0.3);
  // the last tread is 0.1 m under the terrace and runs 0.3 m into it, so neither shares the terrace's plane
  const flights = [[STAIR.x0, PLAZA, -34, 2.0, 10], [-30.5, 2.0, STAIR.x1 + 0.3, TERRACE - 0.1, 13]];
  let y = PLAZA;
  for (const [xa, ya, xb, yb, n] of flights) {
    prof.lineTo(xa, y);
    const run = (xb - xa) / n, rise = (yb - ya) / n;
    for (let k = 0; k < n; k++) { y = ya + rise * (k + 1); prof.lineTo(xa + run * k, y); prof.lineTo(xa + run * (k + 1), y); }
  }
  prof.lineTo(STAIR.x1 + 0.3, -0.3); prof.closePath();
  const sg = new THREE.ExtrudeGeometry(prof, { depth: 2 * STAIR.half + 1, bevelEnabled: false });
  sg.translate(0, 0, -STAIR.half - 0.5);
  { // baked shade: darker by the cheeks and toward the foot, worn treads in the middle a little lighter
    const pos = sg.attributes.position, cs = [];
    for (let i = 0; i < pos.count; i++) {
      const z = Math.abs(pos.getZ(i)), yy = pos.getY(i);
      const k = (0.78 + 0.22 * clamp01((STAIR.half + 0.5 - z) / 1.5)) * (0.88 + 0.12 * clamp01((yy - PLAZA) / 3));
      cs.push(k, k, k * 0.97);
    }
    sg.setAttribute("color", new THREE.Float32BufferAttribute(cs, 3));
  }
  const stair = new THREE.Mesh(sg, mat.stone); stair.name = "adler-west-stair";
  for (const s of [-1, 1]) { // cheek walls, 0.15 m above the treads' line
    const zc = s * (STAIR.half + 1.15); // 15.3-17.0 m, overlapping the stair's 15.5 m side by 0.2 m
    B.stone.prism([[STAIR.x0 - 0.1, zc - 0.85], [STAIR.x1 + 0.3, zc - 0.85], [STAIR.x1 + 0.3, zc + 0.85], [STAIR.x0 - 0.1, zc + 0.85]], -0.3, TERRACE + 0.6, true, [0.1, PLAZA + 0.1, 0.9, 1.3]);
  }

  // ---- the plaza ----
  if (plaza) {
    const { x0, x1, z0, z1 } = PLAZA_BOX;
    B.pave.prism([[x0, z0], [x0, z1], [x1, z1], [x1, z0]], -0.3, PLAZA);
  }

  // ---- the 1930 drum: twelve faces of rainbow granite, corner piers, recessed bays, frieze, cornice, coping ----
  const drum = poly(12, DRUM_R, ROT);
  const bronzeAt = []; // [local frame, u, y, d, width, height, depth] for the instanced bronze
  const panes = []; // [frame, u0, u1, y0, y1, d] dark glass
  // the baked shade and wear of the drum's walls
  const drumShade = (F, u, yy, part) => {
    let k = 1;
    const yb = yy - TERRACE, yt = BAND1.y0 - yy;
    const base = clamp01(yb / 0.9);
    k *= 0.64 + 0.36 * base; // contact shadow and splash staining at the foot
    if (part === "wall" || part === "jamb") k *= 0.7 + 0.3 * clamp01(yt / 1.3); // under the frieze and cornice
    if (part === "wall") k *= 0.8 + 0.2 * clamp01((Math.min(u, F.W - u) - PIER_U) / 0.9); // inside corners by the piers
    if (part === "back") k *= 0.6 + 0.18 * clamp01((F.bay.y1 - yy) / 1.6);
    if (part === "jamb") k *= 0.74;
    if (part === "head") k *= 0.5;
    if (part === "sill") k *= 0.9;
    // water streaks down from the coping, one chance in two per 0.6 m column
    const col = Math.round((u + F.uOff) / 0.6);
    if (part !== "head" && hh(col, 11) > 0.5) {
      const L = 0.8 + 3.2 * hh(col, 12), str = 0.05 + 0.13 * hh(col, 13);
      if (yt < L) k *= 1 - str * (1 - clamp01(yt) / L);
    }
    const m = 0.97 + 0.06 * hh(Math.round((u + F.uOff) * 10), Math.round(yy * 10));
    return [k * m, k * m * (0.965 + 0.035 * base), k * m * (0.94 + 0.06 * base)]; // browner at the foot
  };
  const DRUM_ROWS = [TERRACE + 0.15, TERRACE + 0.45, TERRACE + 0.9, 5.6, 6.8, 7.8, 8.2, 8.6, 9.0, 9.25];
  let uOff = 0;
  for (let i = 0; i < 12; i++) {
    const F = faceFrame(drum[i], drum[(i + 1) % 12], i, uOff); uOff += F.W + 1.3;
    const mid = L2W(F, F.W / 2, 0, 0), west = mid[0] < 0.5;
    let bay = null;
    if (Math.abs(F.n[0]) > 0.99 && F.n[0] < 0) { // the west face: the entrance, three bronze-framed openings
      bay = { u0: F.W / 2 - 4.4, u1: F.W / 2 + 4.4, y0: TERRACE, y1: 9.0, depth: 0.9 };
      for (const k of [-1, 0, 1]) {
        const uc = F.W / 2 + k * 2.9;
        panes.push([F, uc - 0.95, uc + 0.95, TERRACE + 0.02, 8.75, -bay.depth + 0.07]);
        // the surround (four bars), a transom over the doors and two mullions in the window above
        bronzeAt.push([F, uc, (TERRACE + 8.85) / 2, -bay.depth + 0.04, 0.22, 8.85 - TERRACE, 0.24]);
        bronzeAt.push([F, uc - 1.05, (TERRACE + 8.85) / 2, -bay.depth + 0.04, 0.2, 8.85 - TERRACE, 0.24]);
        bronzeAt.push([F, uc + 1.05, (TERRACE + 8.85) / 2, -bay.depth + 0.04, 0.2, 8.85 - TERRACE, 0.24]);
        bronzeAt.push([F, uc, 8.8, -bay.depth + 0.04, 2.3, 0.2, 0.24]);
        bronzeAt.push([F, uc, TERRACE + 2.7, -bay.depth + 0.04, 2.1, 0.3, 0.3]);
        bronzeAt.push([F, uc, TERRACE + 4.6, -bay.depth + 0.04, 2.1, 0.12, 0.24]);
        bronzeAt.push([F, uc, TERRACE + 6.6, -bay.depth + 0.04, 2.1, 0.12, 0.24]);
      }
    } else if (west) { // the other open faces: a recessed bay with two tall bronze windows (one on the half-faces)
      const half = Math.abs(F.n[0]) < 0.1; // the north and south flats, half inside the Sky Pavilion
      let uc = F.W / 2, w = 5.8;
      if (half) { uc = (-3.2 - F.A[0]) / F.t[0]; w = 3.2; }
      bay = { u0: uc - w / 2, u1: uc + w / 2, y0: 5.0, y1: 9.0, depth: 0.45 };
      for (const du of half ? [0] : [-1.35, 1.35]) {
        panes.push([F, uc + du - 0.55, uc + du + 0.55, 5.35, 8.65, -bay.depth + 0.07]);
        bronzeAt.push([F, uc + du - 0.62, 7.0, -bay.depth + 0.04, 0.16, 3.46, 0.24]);
        bronzeAt.push([F, uc + du + 0.62, 7.0, -bay.depth + 0.04, 0.16, 3.46, 0.24]);
        bronzeAt.push([F, uc + du, 8.7, -bay.depth + 0.04, 1.4, 0.16, 0.24]);
        bronzeAt.push([F, uc + du, 5.3, -bay.depth + 0.04, 1.4, 0.16, 0.3]);
        bronzeAt.push([F, uc + du, 7.0, -bay.depth + 0.04, 1.1, 0.1, 0.24]);
      }
    }
    F.bay = bay;
    faceWithBay(B.granite, F, TERRACE - SINK, BAND1.y0 + 0.1, bay ? [...DRUM_ROWS, bay.y0, bay.y1] : DRUM_ROWS, bay, west ? 0.6 : 3, drumShade);
  }
  // corner piers, proud of the corners, on the open (west) side; a bronze zodiac plaque high on each (plain panels)
  const pierCol = (p) => { const k = foot(p[1], TERRACE, 0.9, 0.62) * (p[1] > PIER.top - 0.01 ? 0.92 : 1) * mottle(p); return [k, k * 0.98, k * 0.96]; };
  B.granite.col = pierCol;
  const plaques = [];
  for (let i = 0; i < 12; i++) {
    const a = ROT - i * Math.PI / 6, c = [Math.cos(a), Math.sin(a)], t = [-c[1], c[0]];
    if (c[0] > 0) continue; // inside the Sky Pavilion
    const P = (d, s) => [c[0] * (DRUM_R + d) + t[0] * s, c[1] * (DRUM_R + d) + t[1] * s];
    B.granite.prism([P(PIER.out, -PIER.half), P(PIER.out, PIER.half), P(-PIER.back, PIER.half), P(-PIER.back, -PIER.half)], TERRACE - SINK, PIER.top, true,
      [TERRACE + 0.2, TERRACE + 0.5, TERRACE + 0.9, PIER.top - 0.4]);
    plaques.push([c, DRUM_R + PIER.out]);
  }
  // the frieze band and the cornice, each with its underside, and the stepped-back coping above
  const b1 = poly(12, BAND1.r, ROT), b2 = poly(12, BAND2.r, ROT), drumFlat = poly(12, DRUM_R, ROT);
  B.granite.col = (p) => { const k = (p[1] < BAND1.y0 + 0.05 ? 0.62 : 0.96) * mottle(p); return [k, k, k]; };
  B.granite.prism(b1, BAND1.y0, BAND1.y1, false);
  B.granite.under(b1, drumFlat, BAND1.y0);
  B.granite.col = (p) => { const k = (p[1] < BAND2.y0 + 0.05 ? 0.58 : p[1] > BAND2.y1 - 0.05 ? 1 : 0.9) * mottle(p); return [k, k, k]; };
  B.granite.prism(b2, BAND2.y0, BAND2.y1, false, [BAND2.y0 + 0.25]);
  B.granite.under(b2, b1, BAND2.y0);
  const pOut = poly(12, PARAPET.out, ROT), pIn = poly(12, PARAPET.in, ROT);
  for (let i = 0; i < 12; i++) { // the cornice's top, out to the coping
    const [a, b, c, d] = [b2[i], b2[(i + 1) % 12], pOut[(i + 1) % 12], pOut[i]];
    B.granite.quad(V([a[0], BAND2.y1, a[1]], a), V([b[0], BAND2.y1, b[1]], b), V([c[0], BAND2.y1, c[1]], c), V([d[0], BAND2.y1, d[1]], d), [0, 1, 0]);
  }
  // the drum's flat roof inside the coping: membrane, darker toward the coping and the upper stage
  B.roof.col = (p) => { const r = Math.hypot(p[0], p[2]), k = r < 15 || r > 21 ? 0.72 : 0.9; return [k, k, k]; };
  B.roof.cap(pIn, ROOF);
  B.roof.col = (p) => { const r = Math.hypot(p[0], p[2]), k = (r < 26 ? 0.55 + 0.45 * clamp01((r - 23) / 3) : 1) * mottle(p, 0.06); return [k, k, k]; };
  B.granite.col = (p) => { const k = (p[1] < PARAPET.y0 + 0.2 ? 0.8 : 1) * mottle(p); return [k, k, k]; };
  B.granite.prism(pOut, PARAPET.y0, PARAPET.y1, false);
  for (let i = 0; i < 12; i++) { // inner face (toward the dome) and the coping's top
    const [a, b] = [pIn[i], pIn[(i + 1) % 12]], [c, d] = [pOut[i], pOut[(i + 1) % 12]];
    B.granite.wall(a[0], a[1], b[0], b[1], PARAPET.y0, PARAPET.y1, 0, [-(a[0] + b[0]), 0, -(a[1] + b[1])]);
    B.granite.quad(V([c[0], PARAPET.y1, c[1]], c), V([d[0], PARAPET.y1, d[1]], d), V([b[0], PARAPET.y1, b[1]], b), V([a[0], PARAPET.y1, a[1]], a), [0, 1, 0]);
  }

  // ---- the upper stage: twelve faces stepped back under the dome, stained green by the copper's runoff ----
  const up = poly(12, UPPER.r, ROT);
  const upperShade = (F, u, yy) => {
    let k = foot(yy, ROOF, 0.7, 0.7) * (0.72 + 0.28 * clamp01((UPPER.band.y0 - yy) / 0.9));
    const yt = UPPER.band.y0 - yy, col = Math.round((u + F.uOff) / 0.5);
    let g = 0.15; // a general wash
    if (hh(col, 21) > 0.3) { const L = 0.6 + 2.4 * hh(col, 22); if (yt < L) g += (0.35 + 0.55 * hh(col, 23)) * (1 - clamp01(yt) / L); }
    k *= 0.97 + 0.06 * hh(Math.round((u + F.uOff) * 10), Math.round(yy * 10));
    return [k * (1 - 0.26 * g), k * (1 - 0.08 * g), k * (1 - 0.13 * g)];
  };
  uOff = 0;
  for (let i = 0; i < 12; i++) {
    const F = faceFrame(up[i], up[(i + 1) % 12], 100 + i, uOff); uOff += F.W + 0.7;
    faceGrid(B.granite, F, 0, F.W, rowsIn([ROOF + 0.25, ROOF + 0.7, 12.0, 12.8, 13.2], ROOF - SINK, UPPER.band.y0 + 0.1), 0, 0.5, upperShade, "wall");
  }
  const ub = poly(12, UPPER.band.r, ROT), upFlat = poly(12, UPPER.r, ROT);
  B.granite.col = (p) => { const k = (p[1] < UPPER.band.y0 + 0.05 ? 0.55 : 0.92) * mottle(p); return [k * 0.88, k * 0.97, k * 0.94]; };
  B.granite.prism(ub, UPPER.band.y0, UPPER.band.y1, true);
  B.granite.under(ub, upFlat, UPPER.band.y0);
  // the dome's stepped base: a round granite step, then a copper ring
  B.granite.col = (p) => { const k = (p[1] > RING.y1 - 0.05 ? 0.75 : 0.85) * mottle(p); return [k * 0.86, k * 0.96, k * 0.93]; };
  B.granite.prism(poly(48, RING.r), RING.y0, RING.y1, true, [], true);
  B.trim.col = (p) => { const k = (p[1] < TRIM.y0 + 0.2 ? 0.7 : 1) * mottle(p, 0.08); return [k, k, k]; };
  B.trim.prism(poly(48, TRIM.r), TRIM.y0, TRIM.y1, true, [TRIM.y0 + 0.2], true);

  // ---- the dome: the LiDAR profile (a sphere of 12.2 m on the springing line at 14.4 m, top 26.6 m), copper
  // courses on the canvas, 24 standing-seam ribs from the base ring to the crown cap ----
  const RS = 72, ER = 22, eTop = Math.acos(DOME.cap / DOME.R), e0 = -0.01;
  const sph = (rho, th, e) => [rho * Math.cos(e) * Math.cos(th), DOME.y + rho * Math.sin(e), rho * Math.cos(e) * Math.sin(th)];
  const domeCol = (p) => { const k = (0.74 + 0.26 * clamp01((p[1] - TRIM.y1) / 1.4)) * mottle(p, 0.08); return [k, k, k]; };
  B.copper.col = domeCol;
  const eAt = (j) => e0 + (eTop - e0) * j / ER;
  for (let i = 0; i < RS; i++) for (let j = 0; j < ER; j++) {
    const [ta, tb] = [i * 2 * Math.PI / RS, (i + 1) * 2 * Math.PI / RS], [ea, eb] = [eAt(j), eAt(j + 1)];
    const vtx = (th, e) => { const p = sph(DOME.R, th, e); return V(p, [th / (2 * Math.PI), clamp01(e / (Math.PI / 2))], undefined, nrm([p[0], p[1] - DOME.y, p[2]])); };
    const a = vtx(ta, ea), b = vtx(tb, ea), c = vtx(tb, eb), d = vtx(ta, eb), mid = sph(1, (ta + tb) / 2, (ea + eb) / 2);
    B.copper.quad(a, b, c, d, [mid[0], mid[1] - DOME.y, mid[2]]);
  }
  const eR0 = Math.asin((TRIM.y1 - 0.1 - DOME.y) / DOME.R);
  for (let k = 0; k < DOME_RIBS; k++) {
    const th = k * 2 * Math.PI / DOME_RIBS, u = k / DOME_RIBS;
    for (let j = 0; j < ER; j++) {
      const [ea, eb] = [eR0 + (eTop - 0.02 - eR0) * j / ER, eR0 + (eTop - 0.02 - eR0) * (j + 1) / ER];
      const al = (e) => 0.07 / (DOME.R * Math.cos(e)); // half the rib's 0.14 m, as an angle round the axis
      const o = (s, e, rho) => V(sph(rho, th + s * al(e), e), [u, e / (Math.PI / 2)]);
      const out = sph(1, th, (ea + eb) / 2);
      B.copper.quad(o(-1, ea, DOME.R + 0.07), o(1, ea, DOME.R + 0.07), o(1, eb, DOME.R + 0.07), o(-1, eb, DOME.R + 0.07), [out[0], out[1] - DOME.y, out[2]]);
      for (const s of [-1, 1]) {
        const side = [-Math.sin(th) * s, 0, Math.cos(th) * s];
        B.copper.quad(o(s, ea, DOME.R - 0.03), o(s, ea, DOME.R + 0.07), o(s, eb, DOME.R + 0.07), o(s, eb, DOME.R - 0.03), side);
      }
    }
  }
  // the crown: a low copper cap over the oculus, its rim proud of the dome
  const capY0 = DOME.y + DOME.R * Math.sin(eTop) - 0.25;
  B.trim.col = (p) => { const k = (p[1] < capY0 + 0.1 ? 0.75 : 1) * mottle(p, 0.08); return [k, k, k]; };
  B.trim.prism(poly(24, DOME.cap + 0.15), capY0, DOME.capTop - 0.12, false, [], true);
  B.trim.prism(poly(24, DOME.cap - 0.2), DOME.capTop - 0.2, DOME.capTop, true, [], true);
  B.trim.cap(poly(24, DOME.cap + 0.15), DOME.capTop - 0.12);

  // ---- bronze (instanced): the plaques on the piers, the entrance surrounds, the window frames ----
  const o3 = new THREE.Object3D();
  const bronze = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat.bronze, plaques.length + bronzeAt.length);
  bronze.name = "adler-zodiac-plaques-and-bronze";
  let bi = 0;
  for (const [c, r] of plaques) { // 1.3 m square, centred 8.6 m up, 0.12 m proud of the pier's face
    o3.position.set(c[0] * (r + 0.01), 8.6, c[1] * (r + 0.01)); o3.rotation.set(0, Math.atan2(c[0], c[1]), 0);
    o3.scale.set(1.3, 1.3, 0.22); o3.updateMatrix(); bronze.setMatrixAt(bi++, o3.matrix);
  }
  for (const [F, u, yy, d, w, h, dep] of bronzeAt) {
    const p = L2W(F, u, yy, d);
    o3.position.set(p[0], p[1], p[2]); o3.rotation.set(0, Math.atan2(F.n[0], F.n[1]), 0);
    o3.scale.set(w, h, dep); o3.updateMatrix(); bronze.setMatrixAt(bi++, o3.matrix);
  }
  // the dark glass in the drum's openings
  for (const [F, u0, u1, y0, y1, d] of panes) {
    const P = [[u0, y0], [u1, y0], [u1, y1], [u0, y1]];
    const [a, b, c, e] = P.map(([u, yy]) => V(L2W(F, u, yy, d), [u, yy], [0.62, 0.64, 0.66]));
    B.glass.quad(a, b, c, e, [F.n[0], 0, F.n[1]]);
  }

  // ---- the Sky Pavilion: half ring, angles -90 to 90 degrees from east ----
  const N = 48, at = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  let gu = 0;
  for (let i = 0; i < N; i++) {
    const a0 = -Math.PI / 2 + i * Math.PI / N, a1 = a0 + Math.PI / N;
    const [w0, w1, k0, k1, f0, f1] = [at(PAV.wall, a0), at(PAV.wall, a1), at(PAV.rake, a0), at(PAV.rake, a1), at(PAV.r0, a0), at(PAV.r0, a1)];
    const [s0, s1] = [at(26, a0), at(26, a1)];
    const L = Math.hypot(w1[0] - w0[0], w1[1] - w0[1]), am = (a0 + a1) / 2, out = [Math.cos(am), 0, Math.sin(am)];
    B.glass.quad(V([w0[0], PAV.base, w0[1]], [gu, 0]), V([w1[0], PAV.base, w1[1]], [gu + L, 0]), V([w1[0], PAV.eave, w1[1]], [gu + L, 1]), V([w0[0], PAV.eave, w0[1]], [gu, 1]), out);
    B.glass.quad(V([w0[0], PAV.eave, w0[1]], [gu, 0]), V([w1[0], PAV.eave, w1[1]], [gu + L, 0]), V([k1[0], PAV.roof, k1[1]], [gu + L, 1]), V([k0[0], PAV.roof, k0[1]], [gu, 1]), [out[0], 1, out[2]]);
    // the roof, split 2-3 m out from the drum to carry its shadow
    B.roof.quad(V([k0[0], PAV.roof, k0[1]]), V([k1[0], PAV.roof, k1[1]]), V([s1[0], PAV.roof, s1[1]]), V([s0[0], PAV.roof, s0[1]]), [0, 1, 0]);
    B.roof.quad(V([s0[0], PAV.roof, s0[1]]), V([s1[0], PAV.roof, s1[1]]), V([f1[0], PAV.roof, f1[1]]), V([f0[0], PAV.roof, f0[1]]), [0, 1, 0]);
    gu += L;
  }
  for (const s of [-1, 1]) { // the gable ends, in the plane x = 0, facing west
    const e = [[PAV.r0, PAV.base], [PAV.wall, PAV.base], [PAV.wall, PAV.eave], [PAV.rake, PAV.roof], [PAV.r0, PAV.roof]];
    const P = e.map(([r, yy]) => V([0, yy, s * r]));
    for (let i = 1; i < P.length - 1; i++) B.glass.tri(P[0], P[i], P[i + 1], [-1, 0, 0]);
  }
  // mullions every 3 m round the wall (upright and raked), transoms round it, and the gable ends' mullions
  const nM = Math.round(Math.PI * PAV.wall / 3);
  const rakeL = Math.hypot(PAV.wall - PAV.rake, PAV.roof - PAV.eave), dr = (PAV.wall - PAV.rake) / rakeL, dy = (PAV.roof - PAV.eave) / rakeL;
  const UP = new THREE.Vector3(0, 1, 0), ax = new THREE.Vector3();
  const mUp = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 1, 0.15), mat.frame, 2 * (nM - 1) + 2 * 9 + 4 * nM);
  mUp.name = "adler-pavilion-mullions";
  let mi = 0;
  for (let i = 1; i < nM; i++) {
    const a = -Math.PI / 2 + i * Math.PI / nM;
    o3.rotation.set(0, 0, 0); o3.quaternion.identity(); o3.scale.set(1, PAV.eave - PAV.base, 1);
    o3.position.set(PAV.wall * Math.cos(a), (PAV.base + PAV.eave) / 2, PAV.wall * Math.sin(a));
    o3.updateMatrix(); mUp.setMatrixAt(mi++, o3.matrix);
    const rm = (PAV.wall + PAV.rake) / 2;
    o3.quaternion.setFromUnitVectors(UP, ax.set(-dr * Math.cos(a), dy, -dr * Math.sin(a))); o3.scale.set(1, rakeL, 1);
    o3.position.set(rm * Math.cos(a), (PAV.eave + PAV.roof) / 2, rm * Math.sin(a));
    o3.updateMatrix(); mUp.setMatrixAt(mi++, o3.matrix);
  }
  // transoms: at the foot (above the terrace), mid-height, the knee, halfway up the rake and at the roof's edge
  const rings = [[PAV.wall, TERRACE + 0.15], [PAV.wall, (TERRACE + PAV.eave) / 2], [PAV.wall, PAV.eave],
    [(PAV.wall + PAV.rake) / 2 + 0.0, (PAV.eave + PAV.roof) / 2]];
  for (const [r, yy] of rings) for (let i = 0; i < nM; i++) {
    const a0 = -Math.PI / 2 + i * Math.PI / nM, a1 = a0 + Math.PI / nM;
    const p0 = at(r, a0), p1 = at(r, a1), L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    o3.quaternion.setFromUnitVectors(UP, ax.set((p1[0] - p0[0]) / L, 0, (p1[1] - p0[1]) / L)); o3.scale.set(1, L + 0.1, 1);
    o3.position.set((p0[0] + p1[0]) / 2, yy, (p0[1] + p1[1]) / 2); o3.updateMatrix(); mUp.setMatrixAt(mi++, o3.matrix);
  }
  for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { // gable-end mullions, 3 m apart, centred on the glass
    const r = PAV.r0 + 3 + 3 * k, top = r <= PAV.rake ? PAV.roof : PAV.eave + (PAV.wall - r) * (PAV.roof - PAV.eave) / (PAV.wall - PAV.rake);
    o3.quaternion.identity(); o3.scale.set(1, top - PAV.base, 1);
    o3.position.set(0, (top + PAV.base) / 2, s * r); o3.updateMatrix(); mUp.setMatrixAt(mi++, o3.matrix);
  }
  mUp.count = mi;

  // ---- Doane Observatory ----
  let obsDome = null;
  if (observatory) {
    B.concrete.prism(poly(24, DOANE.r, 0, DOANE.x, DOANE.z), -0.2, DOANE.top, true, [0.15, 0.7]);
    const og = new THREE.SphereGeometry(DOANE.dome, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2 * 1.08);
    og.translate(DOANE.x, DOANE.top, DOANE.z);
    obsDome = new THREE.Mesh(og, mat.obsDome); obsDome.name = "adler-doane-dome";
  }

  // ---- assemble ----
  for (const [k, b] of Object.entries(B)) if (b.p.length) group.add(b.mesh(THREE, mat[k], "adler-" + k));
  bronze.count = bi;
  group.add(stair, bronze, mUp);
  if (obsDome) group.add(obsDome);
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);

  let tris = 0; const used = new Set();
  group.traverse((o) => {
    if (!o.isMesh) return;
    used.add(o.material);
    const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    tris += n * (o.isInstancedMesh ? o.count : 1);
  });
  group.userData.counts = { triangles: Math.round(tris), materials: used.size, textures: [tGranite, tCopper, tPave].filter(Boolean).length };
  return group;
}


// the footprint that clears the city layer's buildings and trees: the terrace, berms, stair, plaza and observatory
export function adlerPlanetariumSite(origin = ADLER_PLANETARIUM_CENTRE) {
  const [ox, oz] = shift(origin);
  // the plaza, the berms' outer edge (the terrace plus 8 m) and a box round the observatory
  const r = POD.r + 8, pts = [[PLAZA_BOX.x0, PLAZA_BOX.z0], [PLAZA_BOX.x0, PLAZA_BOX.z1], [-34, PLAZA_BOX.z1], [-34, r], [0, r]];
  for (let i = 1; i < 24; i++) {
    const a = Math.PI / 2 - i * Math.PI / 24;
    if (Math.abs(Math.sin(a)) < 0.16) { if (a > 0) pts.push([r * Math.cos(a), 9], [82, 9], [82, -12]); continue; }
    pts.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  pts.push([0, -r], [-34, -r], [-34, PLAZA_BOX.z0]);
  return [...pts, pts[0]].flatMap(([x, z]) => [x + ox, z + oz]);
}

// the OSM building outlines the model replaces (the whole building, the 1930 drum, Doane Observatory)
export function adlerPlanetariumBuildingFootprints(origin = ADLER_PLANETARIUM_CENTRE, { observatory = true } = {}) {
  const [ox, oz] = shift(origin);
  const rings = [OSM_BUILDING, OSM_DRUM, ...(observatory ? [OSM_DOANE] : [])];
  return rings.map((r) => [...r, r[0]].map(toLocal).flatMap(([x, z]) => [x + ox, z + oz]));
}
