// Target at Clark St and Roosevelt Rd: the South Loop store, 1154 S Clark St, on the NORTH-WEST corner of Clark and Roosevelt
// (even numbers are Clark's west side, and 1154 is north of Roosevelt at 1200 S), east of the Metra Rock Island tracks and
// Roosevelt Collection, on the site of the Nickel Plate depot. For the cab-ride film's aerial over Roosevelt Rd
// (brag-output/2026-11-24-cab-ride-hyde-rogers, t = 136.6-150.1 s), as a shareable module like target-division.js.
//
// How it meets the two levels: Roosevelt Rd is on a viaduct here, 6.75 m above the natural grade (187.4 m against 180.7 m
// NAVD88). The store's floor and its corner entrance (a glass rotunda) are at the viaduct's level; under the store is a
// parking level at grade, entered from the north. North of the store a parking deck stands level with the store's floor
// (187.2 m), with parking under it as well, a ramp up its west side and a second entrance into the store (the vestibule
// and canopy at the deck's south-east). Clark St's west ramp climbs along the east wall from grade to the viaduct.
//
// What it draws: the store (a 64-78 x 94 m box, roof 12.9 m above Roosevelt Rd, its west wall skewed along the tracks), the
// rotunda (7 m radius, top 15.7 m above Roosevelt Rd), red walls with a gray band above, two bullseyes beside the rotunda,
// the east wall's openings, the white roof with five sedum beds and 18 rooftop units, the vestibule and stair blocks on the
// north, the parking deck (stalls, cars, two stair towers, the ramp), the plaza strip and trees along Roosevelt Rd, and
// Clark St's west ramp. It stays north of Roosevelt Rd's sidewalk (z = 163 in survey meters; the roadway belongs to
// roosevelt-road-bridge.js).
//
// Where the numbers come from (model-library/target-clark/target-clark.md):
//   - Measured, Cook County 2022 LiDAR (ISGS DSM and DTM, 2.5 m grid, 3,700 points, model-library/target-clark/refs/lidar-grid.csv):
//     grade 180.9 m (north drive, tracks); Roosevelt Rd 187.4 m at Clark, 188.3 m at the tracks; store roof 200.3 m (median of
//     540 points); the east strip 200.6-201 m; rotunda rim 203.1 m; deck 187.2 m; its stair towers +4.4 m; vestibule block
//     198.7 m; north-east block 201 m with a 203.2 m tower; north-west block 197.4 m; canopy 192 m; the deck ramp 184 m at
//     z = 12 to 187 m at z = 42; Clark's ramp 182 m at the deck's north end to 187.4 m at z = 117-125; rooftop units 1.3-2.1 m.
//   - Measured, OpenStreetMap way 151216593 (Target, "building:levels" 3): the outline, its skewed west wall, the jogs on
//     the north and the rounded south-east corner (a 7.0 m circle about survey 90.7, 149.2: the rotunda).
//   - Measured, USDA NAIP (0.6 m, USGS NAIPPlus): the five sedum beds (13 x 8-9 m, shifted 2.5 m east and 1 m south for the
//     roof's lean), the white membrane, the deck's stall rows, the rotunda's ring.
//   - From Mx. Granger's photograph (Wikimedia Commons, CC0, June 19, 2015): the rotunda (glass below a metal drum under a
//     projecting disc), the red walls with a gray band above, the bullseyes either side of the rotunda, the row of openings
//     along Clark, the taller gray parapet beside the rotunda, the trees along Roosevelt Rd.
//   Assumed: y = 0 at 180.66 m NAVD88 (as roosevelt-collection.js); one flat roof (it really falls about 0.7 m to the west);
//   parapets 0.9 m (1.3 m on Clark, with raised blocks every 7.6 m); the red to 8.2 m above the floor; the diagonal wall
//   behind the rotunda; the rotunda's band heights and canopy ring; the bullseyes' size (3.6 m) and color (white on red);
//   the openings' size and spacing; the west and north walls (gray panels; red and gray above the deck); the vestibule's
//   glass and red canopy; the lower level as open bays between columns on the north and east, solid concrete on the west;
//   the stair blocks as plain gray boxes; the ramp's width (12 m) and parapets; Clark's ramp as 4.4 m of sidewalk and
//   4.3 m of roadway with a tan parapet; which stalls have cars; the trees (8, every 6 m). Left out: wall signs other than
//   the bullseyes, doors, light poles, cart corrals, the lower level's inside, lower Clark St and Clark's east ramp.
//
// 2,490 triangles, 20 materials (see g.userData). Options: parkingLots (on: the deck's stalls and cars and the drive apron
// north of it; the deck itself is a structure and stays), clarkRamp (on), trees (on). Glass and metal are matte.
//
//   import { buildTargetClark, targetClarkSite } from "./target-clark.js";
//   scene.add(buildTargetClark({ THREE, origin: city.origin }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's). The plan below is in
// "survey meters": x east of lon -87.63185, z south of lat 41.86900 (the LiDAR grid's corner). Needs a DOM with <canvas>.
export const TARGET_CLARK_CENTRE = [-87.63113, 41.868];
export const TARGET_CLARK_GROUND_NAVD88 = 180.66;
// city-wide.js boxes this site replaces (tools: model-library/target-clark/refs/generator/survey.mjs)
export const TARGET_CLARK_CITY_BOXES = [788, 796];                    // 788 the deck (70 x 57 m, 7.2 m), 796 the store (78 x 112 m, 10.8 m)
const FILM_ORIGIN = [-87.620063, 41.863968];
const SURVEY = [-87.63185, 41.869], KX0 = 111320 * Math.cos(41.868 * Math.PI / 180), KY = 111070;
const OX = (TARGET_CLARK_CENTRE[0] - SURVEY[0]) * KX0, OZ = (SURVEY[1] - TARGET_CLARK_CENTRE[1]) * KY;   // the center, in survey meters
const lonLat = ([x, z]) => [SURVEY[0] + x / KX0, SURVEY[1] - z / KY];

// ---- the plan (survey meters) ----
const xE = (z) => 95.5 + (z - 45.8) * 0.02122;                           // Clark's wall line
const zS = (x) => 158.2 - (x - 33.7) * 0.03375;                          // Roosevelt's wall line
const NW = [19.6, 64.1], SW = [33.7, 158.2], S2 = [83.7, zS(83.7)], E1 = [xE(142.2), 142.2], NE = [xE(62.9), 62.9], N1 = [71, 62.9];
const STORE = [NW, SW, S2, E1, NE, N1];                                  // counterclockwise on a north-up map: walls face out
const ROT = [90.7, 149.2], ROT_R = 7.0;                                  // the rotunda
const DX0 = 39.5, DX1 = 96, DZ0 = 7.5, DZ1 = 62.9;                       // the parking deck
const RX0 = 27.5, RX1 = 39.5;                                            // its ramp
const CLARK = [95.5, 99.9, 104.2];                                       // Clark's ramp: the wall side, the curb, the outer edge
const SOUTH_EDGE = 163;                                                  // the plaza's edge at Roosevelt Rd's sidewalk
// heights (m above 180.66 m NAVD88)
const FLOOR = 6.75, DECK = 6.55, ROOF = 19.65, PAR = 20.55, PAR_E = 20.95, RED_TOP = FLOOR + 8.2, ROT_TOP = 22.45;
const rampY = (z) => (z >= 125 ? FLOOR : 1.4 + (z - 8) * (FLOOR - 1.4) / 117);   // Clark's west ramp
const plazaY = (x) => FLOOR + (CLARK[1] - x) * 0.0154;                   // Roosevelt Rd's sidewalk, rising to the west
const deckRampY = (z) => (z >= 42 ? DECK : 0.3 + (z - 6) / 36 * (DECK - 0.3));
// the sedum beds and the rooftop units [x0, x1, z0, z1(, height above the roof)]
const BEDS = [[71.3, 84.3, 68.9, 76.7], [71.3, 84.3, 81.1, 89.3], [71.3, 84.3, 94.8, 103.6], [71.3, 84.3, 111.1, 120.3], [71.3, 84.3, 126.1, 135]];
const UNITS = [[62, 71, 76.5, 79.5, 1.6], [87, 95, 76.5, 79.5, 1.8], [39, 46, 79, 82, 1.6], [42, 51, 88.5, 91.5, 1.6], [42, 51, 96.5, 99.5, 1.5],
  [57, 61, 99, 104.5, 1.8], [39, 41.5, 106.5, 109.5, 1.4], [88.5, 95.5, 106.5, 109.5, 1.8], [42, 53, 123.5, 126.5, 2.1], [42, 53, 128.5, 131.5, 2.1],
  [59, 64, 128.5, 131.5, 1.9], [36.5, 44, 133.5, 136.5, 1.7], [89, 91.5, 124, 126.5, 1.6], [89, 91.5, 134, 136.5, 1.9], [49, 51.5, 137.5, 146.5, 1.4],
  [64, 71, 136.5, 139.5, 1.6], [74, 76.5, 143.5, 149.5, 2.0], [28, 30.5, 108, 112, 1.5]];
// the deck's stall rows: [the axis they run along, from, to, where]
const ROWS = [["x", 47.5, 89, 10.6], ["x", 50, 86, 27.2], ["x", 50, 86, 32.2], ["x", 50, 86, 42.6], ["x", 50, 86, 47.6], ["x", 43, 68, 60],
  ["z", 17, 43, 93.3], ["z", 15, 40, 42.4]];
// what the film's own buildings and trees give way to; the buildings' footprints
const SITE = [[17.5, 62], [31.5, 163.2], [104.5, 163.2], [104.5, 3], [24, 3], [24, 62]];
const FOOTPRINTS = [STORE, [[71, 56.5], [71, 62.9], [96, 62.9], [96, 45.6], [90.5, 45.6], [90.5, 56.5]], [[30.5, 58.5], [30.5, 64.5], [41.5, 64.5], [41.5, 58.5]],
  [[DX0, DZ0], [DX0, DZ1], [DX1, DZ1], [DX1, DZ0]], [[RX0, 6], [RX0, 58.5], [RX1, 58.5], [RX1, 6]]];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
const closed = (ring, origin) => { const L = local(origin), r = ring.flatMap((p) => L(...lonLat(p))); return [...r, r[0], r[1]]; };
// The site as flat closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing the city layer's buildings and trees
export function targetClarkSite(origin = FILM_ORIGIN) { return [closed(SITE, origin)]; }
// The buildings' footprints (the store, its north blocks, the deck, the deck's ramp), in the same format, for `replaces`
export function targetClarkFootprints(origin = FILM_ORIGIN) { return FOOTPRINTS.map((r) => closed(r, origin)); }
export const TARGET_CLARK_BBOX = (() => {                                // [W, S, E, N]
  const p = SITE.map(lonLat), lon = p.map((q) => q[0]), lat = p.map((q) => q[1]);
  return [Math.min(...lon), Math.min(...lat), Math.max(...lon), Math.max(...lat)];
})();

export function buildTargetClark({ THREE, origin = FILM_ORIGIN, parkingLots = true, clarkRamp = true, trees = true } = {}) {
  const L = local(origin), [cx, cz] = L(...TARGET_CLARK_CENTRE), g = new THREE.Group();
  g.name = "target-clark";
  g.position.set(cx, 0, cz);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)
  const rgb = (c, f = 1) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v * f)))).join(",")})`;

  // ======== textures: small repeating tiles, the deck's stalls, the bullseye ========
  const TILE = { gray: 6, red: 6, garage: 9, glass: 3 };                 // meters a tile (4 for the plain ones)
  const canvas = (n, draw) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = n; draw(cv.getContext("2d"), n);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const RED = [186, 56, 42], GRAY = [170, 173, 174];
  const panelTex = (col, pw, ph, joint) => canvas(256, (c, n) => {       // panels pw x ph m on a 6 m tile
    const s = n / 6;
    for (let y = 0; y < 6; y += ph) for (let x = 0; x < 6; x += pw) { c.fillStyle = rgb(col, 0.97 + rnd() * 0.06); c.fillRect(x * s, y * s, pw * s, ph * s); }
    c.fillStyle = joint;
    for (let x = 0; x < 6; x += pw) c.fillRect(x * s, 0, 1.5, n);
    for (let y = 0; y < 6; y += ph) c.fillRect(0, y * s, n, 1.5);
  });
  const garageTex = canvas(256, (c, n) => {                              // an open bay between columns, 9 m a tile (y up from the bottom)
    const s = n / 9;
    c.fillStyle = "#b7b2a6"; c.fillRect(0, 0, n, n);
    c.fillStyle = "#24272a"; c.fillRect(0.5 * s, n - 5.1 * s, 8 * s, 4.1 * s);
    c.fillStyle = "#8f8c84"; c.fillRect(0.5 * s, n - 2.0 * s, 8 * s, 0.12 * s); c.fillRect(0.5 * s, n - 1.5 * s, 8 * s, 0.12 * s);
  });
  const glassTex = canvas(128, (c, n) => {                               // glass between mullions every 1.5 m
    const gr = c.createLinearGradient(0, 0, 0, n); gr.addColorStop(0, "#6f8796"); gr.addColorStop(1, "#2e4250");
    c.fillStyle = gr; c.fillRect(0, 0, n, n);
    c.fillStyle = "#c3c7ca"; for (const p of [0, n / 2]) { c.fillRect(p, 0, 3, n); c.fillRect(0, p, n, 3); }
  });
  const signTex = canvas(256, (c, n) => {                                // the bullseye, white on the red wall
    c.fillStyle = rgb(RED); c.fillRect(0, 0, n, n);
    for (const [f, col] of [[0.46, "#f4f2ee"], [0.31, rgb(RED)], [0.155, "#f4f2ee"]]) { c.beginPath(); c.arc(n / 2, n / 2, n * f, 0, Math.PI * 2); c.fillStyle = col; c.fill(); }
  });
  const stalls = [];                                                     // [x, z, along x?] of every stall
  for (const [ax, a, b, w] of ROWS) for (let s = a + 1.35; s < b; s += 2.7) stalls.push(ax === "x" ? [s, w, true] : [w, s, false]);
  const deckTex = canvas(512, (c, n) => {                                // the deck's top: concrete, the stalls' lines
    c.fillStyle = "#b3b0a8"; c.fillRect(0, 0, n, n);
    for (let i = 0; i < 1500; i++) { c.fillStyle = rgb([179, 176, 168], 0.94 + rnd() * 0.1); c.fillRect(rnd() * n, rnd() * n, 3, 3); }
    if (!parkingLots) return;
    const sx = n / (DX1 - DX0), sz = n / (DZ1 - DZ0);
    c.fillStyle = "#eeeeea";
    for (const [x, z, alongX] of stalls) {
      if (alongX) c.fillRect((x - 1.35 - DX0) * sx - 1, (z - 2.5 - DZ0) * sz, 2, 5 * sz);
      else c.fillRect((x - 2.5 - DX0) * sx, (z - 1.35 - DZ0) * sz - 1, 5 * sx, 2);
    }
  });
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  const MAT = {
    red: std({ map: panelTex(RED, 3, 1.5, "rgba(90,20,14,0.45)"), roughness: 0.8 }),
    gray: std({ map: panelTex(GRAY, 1.5, 3, "rgba(60,62,64,0.4)"), roughness: 0.75 }),
    concrete: std({ color: 0xb7b2a6, side: THREE.DoubleSide }),
    tan: std({ color: 0xc8b896, side: THREE.DoubleSide }),
    garage: std({ map: garageTex }),
    glass: std({ map: glassTex, roughness: 0.5, metalness: 0.1, emissive: 0x2a3a46, emissiveIntensity: 0.3 }),
    dark: std({ color: 0x2b3035, roughness: 0.6 }),
    roof: std({ color: 0xdcdad5, side: THREE.DoubleSide }),
    green: std({ color: 0x8c8a58, roughness: 1 }),
    metal: std({ color: 0xc4c7c9, roughness: 0.6, metalness: 0.1, side: THREE.DoubleSide }),
    deck: std({ map: deckTex }),
    pavement: std({ color: 0x55585b }),
    sidewalk: std({ color: 0xbdbab2 }),
    sign: std({ map: signTex, roughness: 0.7 }),
    car0: std({ color: 0xe6e6e3, roughness: 0.6 }), car1: std({ color: 0x2b2e33, roughness: 0.6 }),
    car2: std({ color: 0x9da2a8, roughness: 0.6 }), car3: std({ color: 0x8e2a26, roughness: 0.6 }),
    crown: std({ color: 0x4f7a3a, roughness: 1 }), trunk: std({ color: 0x5b4a3a, roughness: 1 }),
  };

  // ======== the geometry, gathered by material into one mesh each (survey meters in, the center's meters out) ========
  const B = {};
  const bt = (k) => B[k] || (B[k] = { p: [], n: [], t: [] });
  const tri = (k, a, b, c, ta, tb, tc) => {                             // its normal from its winding (counterclockwise = front)
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz); if (l < 1e-9) return;
    nx /= l; ny /= l; nz /= l;
    const q = bt(k);
    for (const [p, t] of [[a, ta], [b, tb], [c, tc]]) { q.p.push(p[0] - OX, p[1], p[2] - OZ); q.n.push(nx, ny, nz); q.t.push(t[0], t[1]); }
  };
  const quad = (k, a, b, c, d, uv) => { tri(k, a, b, c, uv[0], uv[1], uv[2]); tri(k, a, c, d, uv[0], uv[2], uv[3]); };
  // a wall from A to B (it faces to the right of that direction), from y0 to y1 (each a number, or [at A, at B])
  const wall = (k, A, Bp, y0, y1) => {
    const [a0, b0] = Array.isArray(y0) ? y0 : [y0, y0], [a1, b1] = Array.isArray(y1) ? y1 : [y1, y1];
    const len = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]), s = TILE[k] || 4;
    quad(k, [A[0], a0, A[1]], [Bp[0], b0, Bp[1]], [Bp[0], b1, Bp[1]], [A[0], a1, A[1]], [[0, a0 / s], [len / s, b0 / s], [len / s, b1 / s], [0, a1 / s]]);
  };
  // a flat polygon at heights y(x, z), facing up
  const flat = (k, pts, y) => {
    const s = TILE[k] || 4, tris = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const t of tris) {
      let [a, b, c] = t.map((i) => [pts[i][0], y(pts[i][0], pts[i][1]), pts[i][1]]);
      if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b];
      tri(k, a, b, c, [a[0] / s, a[2] / s], [b[0] / s, b[2] / s], [c[0] / s, c[2] / s]);
    }
  };
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x0, z1], [x1, z1], [x1, z0]];
  const box = (k, x0, x1, z0, z1, y0, y1, top = k) => {
    const r = rect(x0, x1, z0, z1);
    r.forEach((a, i) => wall(k, a, r[(i + 1) % 4], y0, y1));
    if (top) flat(top, r, () => y1);
  };
  // a three.js geometry, moved to (x, y, z), its texture scaled
  const addGeo = (k, geo, x, y, z, su = 1, sv = 1) => {
    const gq = geo.index ? geo.toNonIndexed() : geo, P = gq.attributes.position, N = gq.attributes.normal, U = gq.attributes.uv, q = bt(k);
    for (let i = 0; i < P.count; i++) {
      q.p.push(P.getX(i) + x - OX, P.getY(i) + y, P.getZ(i) + z - OZ); q.n.push(N.getX(i), N.getY(i), N.getZ(i)); q.t.push(U.getX(i) * su, U.getY(i) * sv);
    }
  };
  const cyl = (k, r, y0, y1, open = false, su = 1, sv = 1) => addGeo(k, new THREE.CylinderGeometry(r, r, y1 - y0, 40, 1, open), ROT[0], (y0 + y1) / 2, ROT[1], su, sv);
  // a street wall: concrete below `base`, red to RED_TOP and gray above it (or all gray)
  const facade = (A, Bp, base, top, red = true) => {
    wall("concrete", A, Bp, 0, base);
    if (red) { wall("red", A, Bp, base, RED_TOP); wall("gray", A, Bp, RED_TOP, top); } else wall("gray", A, Bp, base, top);
  };

  // ---- the store's walls ----
  const P125 = [xE(125), 125];
  facade(NW, SW, FLOOR, PAR, false);                                     // the tracks' side
  facade(SW, S2, [plazaY(SW[0]), plazaY(S2[0])], PAR);                   // Roosevelt Rd
  facade(S2, E1, FLOOR, PAR + 1.2);                                      // the diagonal behind the rotunda
  facade(E1, P125, FLOOR, PAR_E); facade(P125, NE, [FLOOR, rampY(NE[1])], PAR_E);   // Clark St, down its ramp
  facade(NE, N1, DECK, PAR); facade(N1, NW, DECK, PAR);                  // the deck's side
  // the openings along Clark (following the ramp), the raised parapet blocks
  for (let z = 121.5; z > 68; z -= 6.5) wall("dark", [xE(z + 1.5) + 0.06, z + 1.5], [xE(z - 1.5) + 0.06, z - 1.5], rampY(z) + 0.7, rampY(z) + 3.1);
  for (let z = 128; z > 66; z -= 7.6) box("gray", xE(z) - 0.5, xE(z) + 0.02, z - 1.9, z + 1.9, PAR_E - 0.1, PAR_E + 0.7);
  // the bullseyes, either side of the rotunda
  {
    const y = FLOOR + 4.4, h = 1.8, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], zs = zS(77) + 0.07, xs = xE(134) + 0.07;
    quad("sign", [77 - h, y - h, zs], [77 + h, y - h, zs], [77 + h, y + h, zs], [77 - h, y + h, zs], uv);
    quad("sign", [xs, y - h, 134 + h], [xs, y - h, 134 - h], [xs, y + h, 134 - h], [xs, y + h, 134 + h], uv);
  }

  // ---- the roof inside its parapets, the beds, the units ----
  const inset = (ring, d) => {                                           // each edge moved in by d (mitered)
    let area = 0; ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; area += p[0] * q[1] - q[0] * p[1]; });
    const sgn = area > 0 ? 1 : -1, n = ring.length, lines = ring.map((p, i) => {
      const q = ring[(i + 1) % n], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
      return [[p[0] - dz / l * sgn * d, p[1] + dx / l * sgn * d], [dx / l, dz / l]];
    });
    return lines.map(([p2, d2], i) => {
      const [p1, d1] = lines[(i + n - 1) % n], den = d1[0] * d2[1] - d1[1] * d2[0];
      const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den;
      return [p1[0] + d1[0] * t, p1[1] + d1[1] * t];
    });
  };
  {
    const inner = inset(STORE, 0.35), tops = [PAR, PAR, PAR + 1.2, PAR_E, PAR, PAR];
    flat("roof", inner, () => ROOF);
    STORE.forEach((a, i) => {
      const j = (i + 1) % STORE.length;
      wall("roof", inner[j], inner[i], ROOF, tops[i]);
      flat("metal", [a, STORE[j], inner[j], inner[i]], () => tops[i]);
    });
  }
  for (const [x0, x1, z0, z1] of BEDS) box("green", x0, x1, z0, z1, ROOF, ROOF + 0.15);
  for (const [x0, x1, z0, z1, h] of UNITS) box("metal", x0, x1, z0, z1, ROOF, ROOF + h);

  // ---- the rotunda: glass, a metal drum, a neck, the disc; a canopy ring over the doors ----
  cyl("glass", ROT_R, FLOOR - 0.2, 16.2, true, 15, 3.2);
  cyl("metal", ROT_R + 1.3, FLOOR + 3.3, FLOOR + 3.7);
  cyl("metal", ROT_R + 0.1, 16.2, 21.4, true);
  cyl("dark", ROT_R - 0.6, 21.4, 21.9, true);
  cyl("metal", ROT_R + 1.6, 21.9, ROT_TOP);

  // ---- the north blocks: the vestibule and its canopy, the north-east stair block and tower, the north-west block ----
  box("red", 71, 90.5, 56.5, 63.4, DECK, 18.05, "roof");
  wall("glass", [89, 56.44], [72.5, 56.44], DECK, DECK + 4.3);
  box("red", 76.5, 91, 53.5, 56.5, DECK + 4.45, DECK + 4.95, "metal");
  box("gray", 90.5, DX1, 45.6, 63.4, DECK, 20.4, "roof");
  box("gray", 90.5, DX1, 45.6, 54, 20.4, ROT_TOP, "roof");
  box("gray", 30.5, 41.5, 58.5, 64.5, 0, 16.75, "roof");

  // ---- the parking deck: open bays below, the top, parapets, stair towers, the ramp ----
  wall("garage", [DX1, DZ0], [DX0, DZ0], 0, DECK);
  wall("garage", [DX1, DZ1], [DX1, DZ0], 0, DECK);
  wall("concrete", [DX0, DZ0], [DX0, DZ1], 0, DECK);
  quad("deck", [DX0, DECK, DZ1], [DX1, DECK, DZ1], [DX1, DECK, DZ0], [DX0, DECK, DZ0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  box("concrete", DX0, DX1, DZ0, DZ0 + 0.25, DECK, DECK + 1.1);
  box("concrete", DX1 - 0.25, DX1, DZ0, 45.6, DECK, DECK + 1.1);
  box("concrete", DX0, DX0 + 0.25, DZ0, 43, DECK, DECK + 1.1);
  box("gray", DX0, 46, DZ0, 12, 0, DECK + 4.4, "roof");
  box("gray", 91.5, DX1, DZ0, 14.5, 0, DECK + 4.5, "roof");
  flat("pavement", rect(RX0, RX1, 6, 42), (x, z) => deckRampY(z));
  flat("pavement", rect(RX0, RX1, 42, 58.5), () => DECK);
  wall("concrete", [RX0, 6], [RX0, 42], 0, [1.3, DECK + 1]); wall("concrete", [RX0, 42], [RX0, 58.5], 0, DECK + 1);
  wall("concrete", [RX0, 58.5], [30.5, 58.5], 0, DECK + 1);
  wall("concrete", [RX1, 42], [RX1, 6], 0, [DECK, 0.3]);
  if (parkingLots) {
    flat("pavement", rect(24, CLARK[2], 3, DZ0), () => 0.28);            // the drive apron north of the deck
    for (const [x, z, alongX] of stalls) {
      if (rnd() > 0.55) continue;
      const k = `car${Math.floor(rnd() * 4)}`, a = alongX ? 0.9 : 2.2, b = alongX ? 2.2 : 0.9;
      box(k, x - a, x + a, z - b, z + b, DECK + 0.25, DECK + 1.6);
    }
  }

  // ---- Roosevelt Rd's plaza strip, Clark's west ramp ----
  const plaza = [[32.2, 155], [32.2, SOUTH_EDGE], [CLARK[1], SOUTH_EDGE], [CLARK[1], 125], [80, 125], [80, 155]];
  flat("sidewalk", plaza, (x) => plazaY(x));
  wall("concrete", [32.2, SOUTH_EDGE], [CLARK[1], SOUTH_EDGE], 0, [plazaY(32.2), FLOOR]);
  wall("concrete", [32.2, 155], [32.2, SOUTH_EDGE], 0, plazaY(32.2));
  wall("concrete", [CLARK[1], 125], [CLARK[0], 125], 0, FLOOR);
  if (clarkRamp) {
    flat("sidewalk", rect(CLARK[0], CLARK[1], 8, 125), (x, z) => rampY(z));
    flat("pavement", rect(CLARK[1], CLARK[2], 8, 125), (x, z) => rampY(z));
    flat("pavement", rect(CLARK[1], CLARK[2], 125, SOUTH_EDGE), () => FLOOR);
    wall("tan", [CLARK[2], SOUTH_EDGE], [CLARK[2], 125], 0, FLOOR + 1); wall("tan", [CLARK[2], 125], [CLARK[2], 8], 0, [FLOOR + 1, 2.4]);
    wall("tan", [CLARK[2], 8], [CLARK[0], 8], 0, 1.4);
    wall("concrete", [CLARK[1], SOUTH_EDGE], [CLARK[2], SOUTH_EDGE], 0, FLOOR);
  } else wall("concrete", [CLARK[1], SOUTH_EDGE], [CLARK[1], 125], 0, FLOOR);
  if (trees) for (let x = 40; x <= 82; x += 6) {
    const y = plazaY(x), r = 2.0 + rnd() * 0.6;
    addGeo("trunk", new THREE.CylinderGeometry(0.14, 0.2, 3.4, 6), x, y + 1.7, 160.4);
    addGeo("crown", new THREE.IcosahedronGeometry(r, 1), x, y + 3.2 + r * 0.8, 160.4);
  }

  // ======== one mesh a material ========
  let triangles = 0;
  for (const [k, q] of Object.entries(B)) {
    if (!q.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, MAT[k]);
    mesh.name = `target-clark-${k}`;
    mesh.castShadow = true; mesh.receiveShadow = true;
    g.add(mesh);
    triangles += q.p.length / 9;
  }
  g.userData = { triangles, drawCalls: g.children.length, groundNavd88: TARGET_CLARK_GROUND_NAVD88 };
  return g;
}
