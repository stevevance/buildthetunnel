// Malcolm X College, 1900 W Jackson Blvd, Near West Side: the college's campus and School of Health Sciences as built,
// for the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like obama-center.js and
// salt-shed.js. One of the City Colleges of Chicago (the owner); design architect CannonDesign, architect of record
// Moody Nolan. City Colleges gives January 2016 for the opening, $251 million, 544,000 sq ft and a 1,200-car parking
// structure. It stands on the block from Damen Ave to Wood St and Jackson Blvd to Adams St, just south of the United
// Center's lots (the 1901 Project's Music Hall is across Adams St). The film sees it from above, about 3 km
// south-west of the aerial shot over Chicago/Halsted, so this is a massing model with its roofs and its main
// facades' rhythm, not a detailed one.
//
// What it draws:
//   - the tower: a slab 68.5 x 25.5 m and 40.0 m to its parapet (ten floors), its long sides glass with rows of
//     sunshade fins, its ends stone with a strip of glass; a louvered penthouse to 44 m; "Malcolm X" on the east end
//     and at the west end of the south side;
//   - the Jackson Blvd bar: 100 x 25 m and 20.0 m high, turned 12 degrees off the street grid, from Damen Ave to the
//     tower, glass in a dark stone frame, plant on its roof;
//   - the north bars (20.0 m): along the north side from Damen Ave to a wing that reaches toward Adams St, and a
//     narrow link beside the tower;
//   - the west wing on Damen Ave (16.0 m, a planted roof) and the low wing at Damen Ave and Adams St (5.0 m, a
//     planted roof);
//   - the base between them (11.0 m): its middle a roof terrace with a glass lantern (15 m), its north-east wing
//     white-roofed with plant;
//   - the podium south and east of the tower (7.0 m, a planted roof), the entrance canopy on its east side, and the
//     link to the garage (6.2 m);
//   - the parking garage east of the plaza: 136 x 39.5 m and 17.3 m to its parapet, parking on the roof, two stair
//     towers (21.5 m), and a lower part to Jackson Blvd (96 x 37 m, 7.0 m);
//   - the ground, at y = 0.06: the sidewalks on the college's sides of Jackson Blvd, Damen Ave and Adams St, the
//     entrance plaza, the plaza between the college and the garage with its planting beds, and the lawn along
//     Jackson Blvd.
//
// Where the numbers come from:
//   - Footprints: OpenStreetMap, November 2026, through the Chicago Cityscape CLI (way 388287815, the college; way
//     398847067, the garage; way 218662509, the grounds). OSM draws the college as one outline; the parts inside it
//     are from the LiDAR.
//   - Heights and the parts: Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 over IL_Cook_DTM_2022, sampled on 4 m
//     and 7 m grids; ground 180.8 m NAVD88; model-library/malcolm-x-college/refs/lidar-malcolm-x-college-4m-grid.txt). Every
//     height above is a measured roof or parapet level.
//   - Roofs (white membrane, planted roofs, the terrace, the garage's decks) and the plazas: the USGS NAIP Plus aerial
//     (model-library/malcolm-x-college/refs/naip-malcolm-x-college.jpg).
//   - Facades and colors: two Wikimedia Commons photographs (model-library/malcolm-x-college/malcolm-x-college.md): the tower and the
//     podium from Jackson Blvd in June 2016 (glass with sunshade fins, ochre-brown stone ends, a tan stone podium, a
//     brown entrance canopy, a louvered penthouse); the bar's west end from Damen Ave in August 2024 (glass in a dark
//     brown stone frame; tan stone with rows of windows beyond).
//   Assumed: the facades no photograph shows (the north sides, the north-east wing, the low wing: tan stone with rows
//   of windows or plain); the garage's facade (precast spandrels over open levels) and that its lower south part is
//   two parking levels; floor heights (3.7 m over a 5.5 m ground floor); the fins' spacing; the walks' widths (3 m on
//   Jackson Blvd and Adams St, 2.5 m on Damen Ave) and the plazas' outlines, read off the 0.6 m aerial.
//   Left out: the college's emblem (the signs carry the name as plain text), the slot in the low wing's roof, the
//   paved lot north of the garage, trees, people, cars, lights and street furniture. The film's ground is flat.
//   Reference images: model-library/malcolm-x-college/malcolm-x-college.md
//   Size: 262 triangles, 20 materials (one mesh per material; canvas textures of 1024 px at most).
//
//   import * as THREE from "three";
//   import { buildMalcolmXCollege, malcolmXCollegeSite } from "./malcolm-x-college.js";
//   scene.add(buildMalcolmXCollege({ THREE }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Pass { origin: MALCOLM_X_COLLEGE_CENTRE } to have the campus's middle at (0, 0, 0). It needs a
// browser (or another DOM with <canvas>): every facade, roof and sign is painted on a canvas in code. No Math.random.

export const MALCOLM_X_COLLEGE_CENTRE = [-87.674403, 41.878135];     // the middle of the campus (college and garage)
const FILM_ORIGIN = [-87.620063, 41.863968];

const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};
// Everything below is measured in the film's own metres (from FILM_ORIGIN); for another origin the whole model moves
// by the difference between the two origins' positions for the campus's middle.
const shift = (origin) => {
  const a = localiser(FILM_ORIGIN)(...MALCOLM_X_COLLEGE_CENTRE), b = localiser(origin)(...MALCOLM_X_COLLEGE_CENTRE);
  return [b[0] - a[0], b[1] - a[1]];
};

// What the model replaces, as [x0, x1, z0, z1] in the film's metres: the college and its walks from Damen Ave's curb
// to the garage's east wall, Jackson Blvd's sidewalk to Adams St's, less the West Side Community Church (1901 W Adams
// St, in the notch on the north side), which is not the college's and stays as it is.
const SITE = [
  [-4678, -4333, -1562, -1509],          // the Jackson Blvd side: the bar, the tower, the podium, the plaza, the garage
  [-4678, -4617.5, -1640, -1562],        // Damen Ave to the church's west wall
  [-4617.5, -4571, -1592, -1562],        // south of the church
  [-4571, -4333, -1645, -1562],          // east of the church: the north wing, the drive, the garage
];
export function malcolmXCollegeSite(origin = FILM_ORIGIN) {         // the same as closed rings of local metres [x, z, ...]
  const [ox, oz] = shift(origin);
  return SITE.map(([x0, x1, z0, z1]) => [x0 + ox, z0 + oz, x1 + ox, z0 + oz, x1 + ox, z1 + oz, x0 + ox, z1 + oz, x0 + ox, z0 + oz]);
}

// Heights, metres above the street (the 2022 LiDAR)
const H = { tower: 40.0, penthouse: 44.0, bar: 20.0, plant: 23.5, wing: 16.0, base: 11.0, lantern: 15.0, podium: 7.0, low: 5.0,
  dock: 4.0, link: 6.2, canopy: 5.0, garage: 17.3, garageLow: 7.0, core: 21.5 };
const WALK = 0.06;                                                  // the walks, above the film's ground
const BAR_SW = [-4666.7, -1512.9], BAR_NW = [-4671.9, -1537.4];     // the Jackson Blvd bar's west end (OSM), in film metres
const TOWER = [-4570.5, -4502, -1562, -1536.5];                     // the tower, [x0, x1, z0, z1]

export function buildMalcolmXCollege({ THREE, origin = FILM_ORIGIN }) {
  const group = new THREE.Group();
  group.name = "malcolm-x-college";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  const SUN = new THREE.Vector3(0.42, 0.78, 0.46).normalize();     // from the south-east, high (the film's)
  const lit = (nx, nz) => 0.74 + 0.34 * Math.max(0, nx * SUN.x + nz * SUN.z);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const WHITE = [1, 1, 1];
  const STONE = "#b9996b", BROWN = "#76584b", OCHRE = "#8d6a4f";   // the podium's tan stone, the bar's dark frame, the tower's ends

  // stone panels 1.5 m x 0.75 m
  const panels = (c, w, h, base, joint) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h); c.fillStyle = joint;
    for (let x = 0; x < w; x += 1.5) c.fillRect(x, 0, 0.05, h);
    for (let y = 0; y < h; y += 0.75) c.fillRect(0, y, w, 0.05);
  };
  // a curtain wall from (x0, y0) to (x1, y1): sky-colored glass, a mullion every 1.5 m, a spandrel at each floor in
  // `floors`, and (fins) the sunshades' lines every 1.23 m
  const curtain = (c, x0, y0, x1, y1, floors, fins) => {
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "#557a9b"); g.addColorStop(1, "#8db0cb");
    c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    c.fillStyle = "rgba(215,225,232,0.3)"; for (let x = x0 + 1.5; x < x1 - 0.1; x += 1.5) c.fillRect(x, y0, 0.1, y1 - y0);
    c.fillStyle = "rgba(40,52,64,0.5)"; for (const y of floors) if (y > y0 && y < y1) c.fillRect(x0, y - 0.25, x1 - x0, 0.5);
    if (fins) for (let y = y0 + 0.9; y < y1 - 0.3; y += 1.233) {
      c.fillStyle = "rgba(22,30,38,0.4)"; c.fillRect(x0, y - 0.2, x1 - x0, 0.2);
      c.fillStyle = "rgba(228,231,233,0.7)"; c.fillRect(x0, y, x1 - x0, 0.14);
    }
  };
  const FLOORS = (first, n) => Array.from({ length: n }, (_, i) => first + i * 3.7);
  // Each facade or roof: one tile covers w x h metres, painted in metres with y up. fit: a whole number of tiles along
  // each wall; full: the tile's height is the wall's.
  const TILES = {
    stone: { w: 6, h: 3, paint: (c) => panels(c, 6, 3, STONE, "rgba(110,84,52,0.3)") },
    brown: { w: 6, h: 3, paint: (c) => panels(c, 6, 3, BROWN, "rgba(40,26,20,0.3)") },
    ribbon: { w: 6, h: 4, paint: (c) => {                           // tan stone, a row of windows each floor
      panels(c, 6, 4, STONE, "rgba(110,84,52,0.3)");
      c.fillStyle = "#3f566a"; c.fillRect(0, 1.0, 6, 1.9);
      c.fillStyle = "#c9d0d4"; for (let x = 0; x < 6; x += 1.5) c.fillRect(x, 1.0, 0.08, 1.9);
    } },
    towerglass: { w: 68.5, h: 40, px: [1024, 512], full: true, paint: (c) => {   // the tower's long sides
      c.fillStyle = BROWN; c.fillRect(0, 0, 68.5, 40);
      curtain(c, 1, 5.5, 67.5, 38.8, FLOORS(5.5, 10), true);
      c.fillStyle = "#31465a"; c.fillRect(1, 0, 66.5, 5.3);          // the ground floor's glass, in shade
      c.fillStyle = "rgba(200,210,218,0.4)"; for (let x = 1; x < 67.5; x += 3) c.fillRect(x, 0, 0.12, 5.3);
    } },
    towerend: { w: 25.5, h: 40, px: [256, 512], full: true, paint: (c) => {      // its ends: stone, a strip of glass by the south corner
      panels(c, 25.5, 40, OCHRE, "rgba(60,40,26,0.3)");
      curtain(c, 18.8, 5.5, 24.6, 38.8, FLOORS(5.5, 10), false);
    } },
    barglass: { w: 100, h: 20, px: [1024, 256], full: true, paint: (c) => {      // the bar's long sides: glass in a dark stone frame
      c.fillStyle = BROWN; c.fillRect(0, 0, 100, 20);
      curtain(c, 1, 0.5, 99, 19, FLOORS(4.2, 5), true);
    } },
    barend: { w: 25, h: 20, px: [256, 256], full: true, paint: (c) => {
      c.fillStyle = BROWN; c.fillRect(0, 0, 25, 20);
      curtain(c, 1.2, 0.5, 23.8, 18.8, FLOORS(4.2, 5), true);
    } },
    podium: { w: 9, h: 7, fit: true, full: true, paint: (c) => {    // tan stone, a glazed opening each bay
      panels(c, 9, 7, STONE, "rgba(110,84,52,0.3)");
      c.fillStyle = "#3a4a56"; c.fillRect(1.5, 0.3, 6, 3.1);
      c.fillStyle = "#c9d0d4"; for (let x = 1.5; x <= 7.51; x += 1.5) c.fillRect(x - 0.04, 0.3, 0.08, 3.1);
      c.fillStyle = "rgba(90,66,40,0.5)"; c.fillRect(0, 6.75, 9, 0.25);
    } },
    glass: { w: 3, h: 3.1, paint: (c) => { curtain(c, 0, 0, 3, 3.1, [0.1], false); } },
    roofw: { w: 8, h: 8, paint: (c) => { c.fillStyle = "#dedcd5"; c.fillRect(0, 0, 8, 8); c.fillStyle = "#d0cec7"; c.fillRect(0, 0, 8, 0.1); c.fillRect(0, 0, 0.1, 8); } },
    sedum: { w: 8, h: 8, paint: (c) => {
      c.fillStyle = "#6f9150"; c.fillRect(0, 0, 8, 8);
      for (let i = 0; i < 90; i++) { c.fillStyle = hash(i * 0.7) < 0.5 ? "#668a4a" : "#80a15c"; c.beginPath(); c.arc(8 * hash(i * 0.31), 8 * hash(i * 0.53), 0.3 + 0.5 * hash(i * 0.77), 0, 7); c.fill(); }
    } },
    terrace: { w: 12, h: 12, paint: (c) => {                        // the roof terrace: pavers, a planted bed
      c.fillStyle = "#cfc9bb"; c.fillRect(0, 0, 12, 12);
      c.fillStyle = "#bdb7a9"; for (let k = 0; k < 12; k++) { c.fillRect(k, 0, 0.05, 12); c.fillRect(0, k, 12, 0.05); }
      c.fillStyle = "#7c9c58"; c.fillRect(1.5, 2, 3.5, 7);
    } },
    louver: { w: 4, h: 2, paint: (c) => { c.fillStyle = "#a9acad"; c.fillRect(0, 0, 4, 2); c.fillStyle = "rgba(60,64,68,0.35)"; for (let y = 0; y < 2; y += 0.2) c.fillRect(0, y, 4, 0.05); } },
    garage: { w: 9, h: 3.4, paint: (c) => {                         // an open parking level: a precast spandrel, a column each bay
      c.fillStyle = "#3a3b3c"; c.fillRect(0, 0, 9, 3.4); c.fillStyle = "#c9c6be"; c.fillRect(0, 0, 9, 1.15); c.fillRect(0, 0, 0.5, 3.4);
      c.fillStyle = "rgba(90,88,82,0.4)"; c.fillRect(0, 1.1, 9, 0.05);
    } },
    gdeck: { w: 18.3, h: 2.7, px: [512, 64], paint: (c) => {        // the garage's top deck: two rows of stalls and the aisle between
      c.fillStyle = "#a3a4a2"; c.fillRect(0, 0, 18.3, 2.7); c.fillStyle = "#e8e8e6"; c.fillRect(0, 0, 5.5, 0.14); c.fillRect(12.8, 0, 5.5, 0.14);
    } },
    core: { w: 3, h: 3, paint: (c) => { c.fillStyle = "#bfc0bd"; c.fillRect(0, 0, 3, 3); c.fillStyle = "rgba(70,72,74,0.3)"; c.fillRect(0, 0, 3, 0.05); c.fillRect(0, 0, 0.05, 3); } },
    walk: { w: 6, h: 6, paint: (c) => {                             // concrete, a joint every 1.5 m
      c.fillStyle = "#c4c1b8"; c.fillRect(0, 0, 6, 6); c.fillStyle = "#b4b1a8";
      for (let k = 0; k < 6; k += 1.5) { c.fillRect(k, 0, 0.06, 6); c.fillRect(0, k, 6, 0.06); }
    } },
    lawn: { w: 8, h: 8, paint: (c) => {
      c.fillStyle = "#7ea05c"; c.fillRect(0, 0, 8, 8);
      for (let i = 0; i < 60; i++) { c.fillStyle = hash(i * 0.9) < 0.5 ? "#769a55" : "#88a965"; c.beginPath(); c.arc(8 * hash(i * 0.37), 8 * hash(i * 0.59), 0.4 + 0.5 * hash(i * 0.71), 0, 7); c.fill(); }
    } },
  };
  const tileTexture = (T) => {
    const [pw, ph] = T.px || [256, 256], cv = document.createElement("canvas");
    cv.width = pw; cv.height = ph;
    const c = cv.getContext("2d");
    c.scale(pw / T.w, ph / T.h); c.translate(0, T.h); c.scale(1, -1);
    T.paint(c);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };

  /* ---- geometry: one mesh per tile ---- */
  const acc = {};
  const put = (k, v, c, u, w) => { const g = acc[k] || (acc[k] = { pos: [], col: [], uvs: [] }); g.pos.push(v[0], v[1], v[2]); g.col.push(c[0], c[1], c[2]); g.uvs.push(u, w); };
  // A, B along the bottom, C above B, D above A
  const quad = (k, A, B, C, D, cl, ch, u0, u1, vA, vB, vC, vD) => {
    put(k, A, cl, u0, vA); put(k, B, cl, u1, vB); put(k, C, ch, u1, vC);
    put(k, A, cl, u0, vA); put(k, C, ch, u1, vC); put(k, D, ch, u0, vD);
  };
  // a ring of [x, z] points (not closed), turned clockwise seen from above, so each wall's normal points out
  const cw = (pts) => { let a = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a < 0 ? [...pts].reverse() : pts; };
  // The ring's walls from y0 to y1 in tile `side` (a key; or a function of each wall's ends and number giving a key or
  // { k, u0, u1 }), tinted `tint`, a little darker toward the foot (grad).
  const wall = (ring, y0, y1, side, tint = WHITE, grad = 0.92) => {
    const r = cw(ring); let run = 0;
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 0.05) return;
      let s = typeof side === "function" ? side(a, b, i) : side;
      if (typeof s === "string") s = { k: s };
      const T = TILES[s.k], k = lit((b[1] - a[1]) / len, -(b[0] - a[0]) / len), lo = tint.map((v) => v * k * grad), hi = tint.map((v) => v * k);
      const u0 = s.u0 ?? (T.fit ? 0 : run / T.w), u1 = s.u1 ?? (T.fit ? Math.max(1, Math.round(len / T.w)) : (run + len) / T.w);
      const v0 = T.full ? 0 : y0 / T.h, v1 = T.full ? 1 : y1 / T.h;
      quad(s.k, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], lo, hi, u0, u1, v0, v0, v1, v1);
      run += len;
    });
  };
  const cap = (ring, y, key, tint = WHITE) => {                      // its flat top
    const T = TILES[key], contour = ring.map(([x, z]) => new THREE.Vector2(x, z)), c = tint.map((v) => v * 1.06);
    for (const t of THREE.ShapeUtils.triangulateShape(contour, [])) for (const i of t) put(key, [ring[i][0], y, ring[i][1]], c, ring[i][0] / T.w, ring[i][1] / T.h);
  };
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];   // north-west, north-east, south-east, south-west
  const box = (x0, x1, z0, z1, y0, y1, side, top, tint) => { const r = rect(x0, x1, z0, z1); wall(r, y0, y1, side, tint); if (top) cap(r, y1, top, tint); };
  const whole = (k) => ({ k, u0: 0, u1: 1 });                      // one tile stretched over a whole wall
  // a sign: `text` on a panel from A to B (left to right as it is read), y0 to y1
  const sign = (name, text, A, B, y0, y1, bg, fg, shade) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), cv = document.createElement("canvas");
    cv.height = 128; cv.width = Math.min(1024, Math.round(128 * L / (y1 - y0)));
    const c = cv.getContext("2d");
    c.fillStyle = bg; c.fillRect(0, 0, cv.width, 128);
    c.fillStyle = fg; c.font = '700 92px Georgia, "Times New Roman", serif'; c.textBaseline = "middle"; c.textAlign = "center";
    const tw = c.measureText(text).width, s = Math.min(1, cv.width * 0.94 / tw);
    c.translate(cv.width / 2, 68); c.scale(s, 1); c.fillText(text, 0, 0);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([A[0], y0, A[1], B[0], y0, B[1], B[0], y1, B[1], A[0], y0, A[1], B[0], y1, B[1], A[0], y1, A[1]], 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(shade, shade, shade), side: THREE.DoubleSide }));
    m.name = name; group.add(m);
  };

  /* ---- 1. the Jackson Blvd bar: a rectangle turned 12 degrees, from its west end on Damen Ave (OSM) to the tower ---- */
  const depth = Math.hypot(BAR_NW[0] - BAR_SW[0], BAR_NW[1] - BAR_SW[1]);                       // 25 m
  const N = [(BAR_NW[0] - BAR_SW[0]) / depth, (BAR_NW[1] - BAR_SW[1]) / depth], U = [-N[1], N[0]];   // across it (north), along it (east)
  const bar = (t, s) => [BAR_SW[0] + U[0] * t + N[0] * s, BAR_SW[1] + U[1] * t + N[1] * s];     // t along from the west end, s across from the south side
  const barEast = TOWER[0] + 0.5, tS = (barEast - BAR_SW[0]) / U[0], tN = (barEast - BAR_NW[0]) / U[0];   // its east end, just inside the tower
  const northEdge = (x, inset) => bar((x - BAR_NW[0]) / U[0], depth - inset)[1];              // z of its north side at x (inset: that far inside)
  {
    const ring = [bar(0, depth), bar(tN, depth), bar(tS, 0), bar(0, 0)];
    wall(ring, 0, H.bar, (a, b, i) => whole(i === 3 ? "barend" : i === 1 ? "brown" : "barglass"));
    cap(ring, H.bar, "roofw");
    const plant = [bar(28, 17), bar(78, 17), bar(78, 8), bar(28, 8)];                        // the plant on its roof
    wall(plant, H.bar, H.plant, "louver"); cap(plant, H.plant, "louver");
  }

  /* ---- 2. the tower, its penthouse and its signs ---- */
  {
    const [x0, x1, z0, z1] = TOWER;
    box(x0, x1, z0, z1, 0, H.tower, (a, b, i) => whole(i % 2 ? "towerend" : "towerglass"), "roofw");
    box(-4545, -4506, -1559, -1546, H.tower, H.penthouse, "louver", "louver");
    sign("sign-tower-east", "Malcolm X", [x1 + 0.15, -1547.5], [x1 + 0.15, -1560], 33.6, 37.2, OCHRE, "#ffffff", lit(1, 0));
    sign("sign-tower-south", "Malcolm X", [x0 + 1.5, z1 + 0.15], [x0 + 12.5, z1 + 0.15], 27, 30.5, BROWN, "#ffffff", lit(0, 1));
    box(x0 - 4.5, x0 + 0.5, -1582.5, -1556, 0, H.bar, "brown", "roofw");                      // the narrow link on its west side
  }

  /* ---- 3. the north bars (20 m): Damen Ave to the north wing, one ring ---- */
  {
    const ring = [[-4674, -1600.7], [-4616, -1600.7], [-4616, -1591], [-4562.5, -1591], [-4562.5, -1626], [-4541, -1626], [-4541, -1582], [-4674, -1582]];
    wall(ring, 0, H.bar, "ribbon"); cap(ring, H.bar, "roofw");
    box(-4646, -4622, -1596, -1585, H.bar, H.bar + 4.5, "louver", "louver");                  // plant
    box(-4569.8, -4541.5, -1633.5, -1625.5, 0, H.dock, "stone", "roofw");                     // the low piece at its north end
  }

  /* ---- 4. the west wing on Damen Ave (16 m) and the low wing at Adams St (5 m), both with planted roofs ---- */
  {
    const wing = [[-4664.3, -1583], [-4647, -1583], [-4647, northEdge(-4647, 1)], [-4655.7, -1539.3]];
    wall(wing, 0, H.wing, "ribbon"); cap(wing, H.wing, "sedum");
    const low = [[-4675, -1631.3], [-4657.3, -1632], [-4657.1, -1629.2], [-4636.5, -1629.5], [-4636.2, -1613.6], [-4617.4, -1613.8], [-4616.7, -1600], [-4668.7, -1600]];
    wall(low, 0, H.low, "stone"); cap(low, H.low, "sedum");
  }

  /* ---- 5. the base (11 m) between the bars: the roof terrace and its lantern, the north-east wing ---- */
  {
    const xT = TOWER[0], ring = [[-4648, -1583], [-4542, -1583], [-4542, -1634], [-4502, -1634], [-4502, -1561], [xT, -1561],
      [xT, northEdge(xT, 1)], [-4648, northEdge(-4648, 1)]];
    wall(ring, 0, H.base, "ribbon");
    cap([[-4648, -1583], [xT, -1583], [xT, northEdge(xT, 1)], [-4648, northEdge(-4648, 1)]], H.base, "terrace");
    cap(rect(xT, -4502, -1583, -1561), H.base, "roofw");
    cap(rect(-4542, -4502, -1634, -1583), H.base, "roofw");
    box(-4633, -4620, -1577, -1564, H.base, H.lantern, "glass", "roofw");                     // the lantern over the atrium
    box(-4518, -4509, -1610, -1586, H.base, 14.5, "louver", "louver");                        // plant on the north-east wing
  }

  /* ---- 6. the podium (7 m, planted), the entrance canopy and the link to the garage ---- */
  {
    const ring = [[-4542.3, -1537.5], [-4503, -1537.5], [-4503, -1568], [-4486.2, -1568], [-4484.7, -1515], [-4537, -1520.1]];
    wall(ring, 0, H.podium, "podium"); cap(ring, H.podium, "sedum");
    box(-4486.5, -4478.5, -1552, -1530, H.canopy - 0.5, H.canopy, "brown", "brown", [0.8, 0.8, 0.8]);
    box(-4486, -4472.3, -1568, -1557.5, 0, H.link, "glass", "roofw");
  }

  /* ---- 7. the parking garage: five levels and the roof, the lower part to Jackson Blvd, two stair towers ---- */
  box(-4472.5, -4336, -1596, -1556.5, 0, H.garage, "garage", "gdeck");
  box(-4431, -4335, -1557.5, -1519.5, 0, H.garageLow, "garage", "gdeck");
  box(-4347, -4335.6, -1596.4, -1588, 0, H.core, "core", "roofw");
  box(-4472.9, -4462, -1566, -1556.1, 0, H.core, "core", "roofw");

  /* ---- 8. the ground: sidewalks, the two plazas and their beds, the lawn along Jackson Blvd ---- */
  {
    // OpenStreetMap's center lines: Jackson Blvd (-1500.1 at Damen Ave, falling north to the east), Adams St
    const jackson = (x) => -1500.1 - (x + 4682.7) * 0.01831, adams = (x) => -1641.4 - (x + 4656.7) * 0.01961;
    const strip = (x0, x1, line, from, to) => cap([[x0, line(x0) + from], [x1, line(x1) + from], [x1, line(x1) + to], [x0, line(x0) + to]], WALK, "walk");
    strip(-4677.5, -4333.5, jackson, -12, -9);                                                // Jackson Blvd's north sidewalk
    strip(-4677.5, -4618, adams, 3.5, 6.5); strip(-4570.5, -4333.5, adams, 3.5, 6.5);         // Adams St's south sidewalk (not past the church)
    cap(rect(-4677.5, -4675, -1634.5, -1512.2), WALK, "walk");                                // Damen Ave's east sidewalk
    cap([[-4576, -1536.4], [-4542.5, -1536.4], [-4537.2, -1520.3], [-4537.2, jackson(-4537.2) - 12], [-4576, jackson(-4576) - 12]], WALK, "walk");   // the entrance plaza
    cap(rect(-4484.5, -4431.5, -1557, jackson(-4458) - 12), WALK, "walk");                    // the plaza between the college and the garage
    cap(rect(-4472, -4440, -1549, -1527), WALK + 0.04, "sedum");                              // its planting beds
    cap([[-4664, northEdge(-4664, depth) + 0.6], [-4576.5, northEdge(-4576.5, depth) + 0.6], [-4576.5, jackson(-4576.5) - 12]], WALK - 0.01, "lawn");   // the lawn in front of the bar
  }

  for (const [k, g] of Object.entries(acc)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.pos, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(g.col, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.uvs, 2));
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, map: tileTexture(TILES[k]), side: THREE.DoubleSide }));
    mesh.name = k;
    group.add(mesh);
  }
  group.userData.site = malcolmXCollegeSite(origin);
  return group;
}
