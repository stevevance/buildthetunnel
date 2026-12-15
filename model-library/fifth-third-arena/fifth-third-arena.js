// Fifth Third Arena, renamed the Blackhawks Ice Center in January 2026 (1801 W Jackson Blvd, Near West Side): the
// Chicago Blackhawks' practice and community ice arena, as it stands at the end of 2026, for the cab-ride film
// (brag-output/2026-11-24-cab-ride-hyde-rogers). It sits on the old Malcolm X College site between Jackson Blvd and the
// Eisenhower, Damen Ave to Wood St, about 400 m south of the United Center (model-library/project-1901/project-1901.js) and across Jackson
// Blvd from the new Malcolm X College (model-library/malcolm-x-college/malcolm-x-college.js).
//
// The building: the original arena (two rinks, opened 2017; McHugh Construction) and its $65 million expansion to the
// west (Generator Studio, Kansas City; McHugh; about 135,000 sq ft; two more rinks: USG Arena, 2,000 seats at the west
// end, and Rink 3, with Centennial Hall between; Plan Commission August 2023; open to the public March 2026).
//
// Plan: OpenStreetMap way 556094621, which already has the expansion: 221.6 x 76-79 m, turned 1.06 degrees off the
// film's east (the street grid). Everything is drawn in a frame on its south-west corner: u east along the south wall,
// w north (three.js x = u, z = -w).
//
// Dimensions (measured = 2022 LiDAR, roof medians over a 6 m grid, ground 180.81 m NAVD88; OSM = the outline):
//   original arena, u 106.5-208          main roof 12.8 m (measured; units to 16.4 m), north band 10.7 m and east
//                                        band 10.9 m (measured); west wall at u 106.5 (measured, +-3 m)
//   east wing, u 208-221.6               4.9 m, green roof (measured; the green is NAIP's); a core 10.8 m (measured)
//   entrance canopy, north-east          3.95 m (measured), 12 m wide (measured, +-3 m)
//   north-east notch, entrance recess    OSM
//   expansion, u 0-106.5                 built after the LiDAR flight, so not measured: 52 ft (15.85 m) over the west
//                                        rink and 44 ft (13.4 m) against the old arena, as reported by Urbanize and
//                                        Chicago YIMBY from the 2023 application; where the step falls (u 55) assumed
//   entrance pavilion, u 32-72           OSM's 2.5 m bump north; its heights (4.5 m, 9.0 m), the terrace and the steel
//                                        trellis (8.6-9.2 m, 4-5 m out) assumed from Daniel Schell's February 2025
//                                        photo and the Generator Studio rendering
//   brick base 5.5 m, panel colors       assumed from the photos and the rendering
//   original's facades                   assumed (no open photo): dark base, silver metal panels, a two-storey glass
//                                        corner at the north-east entrance
//   signs                                "BLACKHAWKS ICE CENTER / PRESENTED BY FIFTH THIRD BANK" from the January 2026
//                                        rebrand release; where they are and how big, assumed. The Blackhawks emblem
//                                        is left out
//   rooftop units                        the original's line of six from the LiDAR; the rest assumed
//   lots                                 the east lot is OSM's (way 556094622); the stall layout is assumed. The west
//                                        lot (219 spaces per the 2023 application, temporary) is placed and sized
//                                        from the rendering, assumed. Drives from OSM (ways 1539349133, 1539349134)
//
// Sources: model-library/fifth-third-arena/fifth-third-arena.md. No openly licensed photo of this building was found (Wikimedia
// Commons' "Fifth Third Arena" category is the Cincinnati one).
// Replaces city-wide.js i 33860, the city layer's 6 m box drawn from the same OSM outline.
// Counts: see NOTES.md (triangles, materials, draw calls).
//
//   import { buildFifthThirdArena, fifthThirdArenaSite } from "./fifth-third-arena.js";
//   scene.add(buildFifthThirdArena({ THREE, origin: city.origin }));

export const FIFTH_THIRD_ARENA_CENTRE = [-87.6735939, 41.8770583];   // OSM's centre of the outline
const FILM_ORIGIN = [-87.620063, 41.863968];
const SW = [-87.674924, 41.876694], SE = [-87.672249, 41.876731];    // the outline's south corners (OSM)
const EAST_LOT = [[-87.672178, 41.877425], [-87.672174, 41.87728], [-87.672246, 41.877278], [-87.672247, 41.877213],
  [-87.672168, 41.877213], [-87.672167, 41.877047], [-87.672236, 41.877046], [-87.672224, 41.876743], [-87.672161, 41.876742],
  [-87.672163, 41.876678], [-87.672416, 41.876491], [-87.67242, 41.876539], [-87.672711, 41.876532], [-87.672717, 41.876615],
  [-87.67301, 41.876608], [-87.673115, 41.876606], [-87.673121, 41.876421], [-87.67304, 41.876418], [-87.672914, 41.876411],
  [-87.672909, 41.876371], [-87.672336, 41.876382], [-87.671777, 41.876857], [-87.671796, 41.877434]];   // OSM way 556094622

const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};
function frame(origin) {
  const L = localiser(origin), F = L(...SW), E = L(...SE);
  const a = Math.atan2(-(E[1] - F[1]), E[0] - F[0]);              // the south wall, north of the film's east
  const c = Math.cos(a), s = Math.sin(a);
  const toFilm = (u, w) => [F[0] + u * c - w * s, F[1] - u * s - w * c];
  const toLocal = (x, z) => { const dx = x - F[0], dz = z - F[1]; return [dx * c - dz * s, -dx * s - dz * c]; };
  return { F, a, L, toFilm, toLocal };
}

// What the model replaces, as [u0, u1, w0, w1]: the building, the west lot and drive, the south drive and the east lot,
// from 1 m in from Damen Ave's curb to Wood St's sidewalk, Van Buren St's sidewalk to Jackson Blvd's.
const SITE = [[-116, 261, -38, 83]];
export function fifthThirdArenaSite(origin = FILM_ORIGIN) {          // closed rings of local metres [x, z, ...]
  const { toFilm } = frame(origin);
  return SITE.map(([u0, u1, w0, w1]) => {
    const r = [toFilm(u0, w0), toFilm(u1, w0), toFilm(u1, w1), toFilm(u0, w1)].flat();
    return [...r, r[0], r[1]];
  });
}

const H = { west: 15.85, eastExp: 13.4, main: 12.8, northBand: 10.7, eastBand: 10.9, wing: 4.9, core: 10.8,
  canopy: 3.95, brick: 5.5, base: 4.5, pav1: 4.5, pav2: 9.0, trellis: 8.6 };

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// parkingLots: false leaves out the west and east lots and their stall stripes (Chicago Cityscape's development map draws the
// arena without them)
export function buildFifthThirdArena({ THREE, origin = FILM_ORIGIN, parkingLots = true }) {
  const { F, a, L, toLocal } = frame(origin);
  const root = new THREE.Group();
  root.name = "fifth-third-arena";
  root.position.set(F[0], 0, F[1]);
  root.rotation.y = a;

  // ---- materials (one per look) ----
  const canvasTex = (w, h, draw, rx, ry) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / rx, 1 / ry); t.anisotropy = 4;
    return t;
  };
  const rnd = seeded(5301);
  const ribs = canvasTex(512, 512, (x, w, h) => {                     // 6 x 6 m: 1.2 m panels, 0.3 m ribs
    for (let k = 0; k < 5; k++) { const v = 228 + Math.round(rnd() * 18); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(0, k * h / 5, w, h / 5); }
    x.fillStyle = "rgba(0,0,0,0.16)"; for (let k = 0; k < 20; k++) x.fillRect(k * w / 20, 0, 3, h);
    x.fillStyle = "rgba(0,0,0,0.28)"; for (let k = 0; k < 5; k++) x.fillRect(0, k * h / 5, w, 3);
  }, 6, 6);
  const brickTex = canvasTex(256, 256, (x, w, h) => {                 // 2 x 2 m: 0.6 x 0.2 m bricks
    x.fillStyle = "#2f3032"; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 10; r++) for (let k = -1; k < 4; k++) {
      const v = 70 + Math.round(rnd() * 22); x.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
      x.fillRect(k * 77 + (r % 2) * 38 + 2, r * 25.6 + 2, 73, 22);
    }
  }, 2, 2);
  const glassTex = canvasTex(512, 512, (x, w, h) => {                 // 6 x 4.5 m: 1.5 m mullions, 2.25 m transoms
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5d7486"); g.addColorStop(1, "#2c3a46");
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#8d949a"; for (let k = 0; k < 4; k++) x.fillRect(k * 128, 0, 6, h); for (let k = 0; k < 2; k++) x.fillRect(0, k * 256, w, 6);
  }, 6, 4.5);
  const M = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...o });
  const BRICK = M({ map: brickTex, roughness: 0.9 });                 // the expansion's dark grey brick base
  const CREAM = M({ map: ribs, color: 0xe2dac8, roughness: 0.55, metalness: 0.15 });   // the expansion's metal panels
  const SILVER = M({ map: ribs, color: 0xb3b8bd, roughness: 0.5, metalness: 0.25 });   // the original's metal panels
  const DARK = M({ color: 0x34373b, roughness: 0.6, metalness: 0.2 });                // the original's base, the wing
  const GLASS = M({ map: glassTex, roughness: 0.15, metalness: 0.4 });
  const ROOF = M({ color: 0xdedfdc, roughness: 0.9 });                                 // white membrane (NAIP)
  const GREEN = M({ color: 0x6f8346, roughness: 1 });                                  // the wing's green roof (NAIP)
  const RTU = M({ color: 0x9a9fa3, roughness: 0.6, metalness: 0.3 });
  const STEEL = M({ color: 0x3b2f27, roughness: 0.5, metalness: 0.4 });               // the trellis, dark bronze
  const COPING = M({ color: 0x8c9094, roughness: 0.5, metalness: 0.3 });
  const CONCRETE = M({ color: 0xbdb9b1, roughness: 0.95 });
  const ASPHALT = M({ color: 0x3e4043, roughness: 0.95 });
  const STRIPE = M({ color: 0xe8e6df, roughness: 0.8 });
  const PLANT = M({ color: 0x55703a, roughness: 1 });
  const DOOR = M({ color: 0x55595d, roughness: 0.6, metalness: 0.3 });

  // ---- merged geometry, one mesh per material; points are [u, y, -w] ----
  const bins = new Map();
  const bin = (m) => { let b = bins.get(m); if (!b) bins.set(m, (b = { p: [], n: [], t: [] })); return b; };
  const quad = (m, A, B, C, D, n, T) => {
    const b = bin(m);
    for (const k of [0, 1, 2, 0, 2, 3]) { b.p.push(...[A, B, C, D][k]); b.n.push(...n); b.t.push(...T[k]); }
  };
  const face = (m, side, f, a0, a1, y0, y1) => {
    if (side === "N") quad(m, [a1, y0, -f], [a0, y0, -f], [a0, y1, -f], [a1, y1, -f], [0, 0, -1], [[-a1, y0], [-a0, y0], [-a0, y1], [-a1, y1]]);
    else if (side === "S") quad(m, [a0, y0, -f], [a1, y0, -f], [a1, y1, -f], [a0, y1, -f], [0, 0, 1], [[a0, y0], [a1, y0], [a1, y1], [a0, y1]]);
    else if (side === "E") quad(m, [f, y0, -a0], [f, y0, -a1], [f, y1, -a1], [f, y1, -a0], [1, 0, 0], [[a0, y0], [a1, y0], [a1, y1], [a0, y1]]);
    else quad(m, [f, y0, -a1], [f, y0, -a0], [f, y1, -a0], [f, y1, -a1], [-1, 0, 0], [[-a1, y0], [-a0, y0], [-a0, y1], [-a1, y1]]);
  };
  const top = (m, u0, u1, w0, w1, y) => quad(m, [u0, y, -w0], [u1, y, -w0], [u1, y, -w1], [u0, y, -w1], [0, 1, 0], [[u0, w0], [u1, w0], [u1, w1], [u0, w1]]);
  const block = (u0, u1, w0, w1, y0, y1, { base, upper = base, split = y0, roof, sides = "NSEW" }) => {
    for (const sd of sides) {
      const [f, a0, a1] = sd === "N" ? [w1, u0, u1] : sd === "S" ? [w0, u0, u1] : sd === "E" ? [u1, w0, w1] : [u0, w0, w1];
      if (split > y0) face(base, sd, f, a0, a1, y0, Math.min(split, y1));
      if (y1 > split) face(upper, sd, f, a0, a1, Math.max(split, y0), y1);
    }
    if (roof) top(roof, u0, u1, w0, w1, y1);
  };
  const coping = (u0, u1, w0, w1, y, t = 0.35, h = 0.6) => {
    block(u0, u1, w1 - t, w1, y, y + h, { base: COPING, roof: COPING });
    block(u0, u1, w0, w0 + t, y, y + h, { base: COPING, roof: COPING });
    block(u0, u0 + t, w0 + t, w1 - t, y, y + h, { base: COPING, roof: COPING, sides: "EW" });
    block(u1 - t, u1, w0 + t, w1 - t, y, y + h, { base: COPING, roof: COPING, sides: "EW" });
  };
  const pane = (m, side, f, a0, a1, y0, y1, off = 0.05) =>              // a window or door just proud of a wall
    face(m, side, side === "N" || side === "E" ? f + off : f - off, a0, a1, y0, y1);
  const poly = (m, pts, y) => {                                         // a flat polygon of [u, w]
    const tris = THREE.ShapeUtils.triangulateShape(pts.map(([u, w]) => new THREE.Vector2(u, w)), []);
    const b = bin(m);
    for (let [i, j, k] of tris) {
      const [A, B, C] = [pts[i], pts[j], pts[k]];
      if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) < 0) [j, k] = [k, j];
      for (const q of [i, j, k]) { b.p.push(pts[q][0], y, -pts[q][1]); b.n.push(0, 1, 0); b.t.push(pts[q][0], pts[q][1]); }
    }
  };

  // ---- 1. the expansion (west): USG Arena's block to 52 ft, Rink 3's to 44 ft, the brick base below ----
  const exp = { base: BRICK, upper: CREAM, split: H.brick, roof: ROOF };
  block(0, 32, 0, 76.1, 0, H.west, exp);                                // USG Arena, west of the pavilion
  block(32, 55, 0, 70, 0, H.west, exp);                                 // and behind it
  block(55, 72, 0, 70, 0, H.eastExp, exp);                              // Rink 3, behind the pavilion
  block(72, 106.5, 0, 76.5, 0, H.eastExp, exp);                         // and east of it, to the old arena
  coping(0, 32, 0, 76.1, H.west); coping(32, 55, 0, 70, H.west); coping(55, 72, 0, 70, H.eastExp); coping(72, 106.5, 0, 76.5, H.eastExp);
  pane(DOOR, "W", 0, 50, 58, 0, 5.0);                                   // the big door on Damen Ave's side
  pane(DOOR, "S", 0, 60, 66, 0, 4.6); pane(DOOR, "S", 0, 84, 88, 0, 4.2);   // loading doors, south side
  pane(GLASS, "N", 76.1, 2, 12, 0.4, 4.6);                              // storefront at the north-west corner
  // the entrance pavilion (OSM's bump), its terrace and the steel trellis over the open-air patio
  block(32, 72, 70, 78.8, 0, H.pav1, { base: GLASS, roof: CONCRETE, sides: "NEW" });
  block(32, 72, 70, 74, H.pav1, H.pav2, { base: GLASS, roof: ROOF, sides: "NEW" });
  block(36, 68, 78.8, 83, 4.2, H.pav1, { base: DARK, roof: CONCRETE, sides: "NEW" });   // the terrace, cantilevered
  block(32, 72, 78.8, 78.9, 3.8, 4.2, { base: DARK, sides: "N" });     // the pavilion's head under the terrace
  for (const [u0, u1, w0, w1] of [[36, 68, 82.9, 83], [36, 36.1, 74, 83], [67.9, 68, 74, 83]])
    block(u0, u1, w0, w1, H.pav1, H.pav1 + 1.1, { base: GLASS });        // glass rail
  const st = (u0, u1, w0, w1, y0, y1) => block(u0, u1, w0, w1, y0, y1, { base: STEEL, roof: STEEL });
  st(35, 69, 83.6, 84.1, H.trellis, H.trellis + 0.6);                   // front beam
  for (const u of [35, 68.6]) st(u, u + 0.4, 70, 84.1, H.trellis, H.trellis + 0.6);
  for (let k = 1; k < 13; k++) { const u = 35 + k * 2.6; st(u, u + 0.22, 70, 83.6, H.trellis + 0.15, H.trellis + 0.6); }
  for (const u of [37, 66.6]) { st(u, u + 0.4, 82.4, 82.8, H.pav1, H.trellis); st(u, u + 0.4, 82.4, 82.8, 0, 4.2); }

  // ---- 2. the original arena (2017) ----
  const orig = { base: DARK, upper: SILVER, split: H.base, roof: ROOF };
  block(106.5, 190, 0, 71, 0, H.main, orig);
  block(106.5, 208, 71, 77, 0, H.northBand, orig);
  block(190, 208, 0, 71, 0, H.eastBand, orig);
  coping(106.5, 190, 0, 71, H.main, 0.35, 0.4);
  pane(GLASS, "N", 77, 112, 184, 0.6, 3.9);                             // ground-floor windows on Jackson Blvd
  pane(GLASS, "N", 77, 185, 207.8, 0.3, 10.1);                          // the two-storey glass corner at the entrance
  pane(GLASS, "E", 208, 71, 76.8, 0.3, 10.1);                           // and its side, in the notch
  block(181, 193, 77, 81, H.canopy - 0.35, H.canopy, { base: DARK, roof: DARK });   // entrance canopy (LiDAR)
  for (const u of [120, 128, 136]) pane(DOOR, "S", 0, u, u + 4, 0, 4.2);  // loading doors on the south side
  // the east wing and its core
  block(208, 221.6, 0, 70.5, 0, H.wing, { base: DARK, roof: GREEN, sides: "NSE" });
  coping(208, 221.6, 0, 70.5, H.wing, 0.35, 0.5);
  block(208, 221.6, 10, 23, H.wing, H.core, { base: SILVER, roof: ROOF, sides: "NSE" });
  for (let k = 0; k < 7; k++) pane(GLASS, "E", 221.6, 27 + k * 6, 31.5 + k * 6, 1.0, 3.7);

  // ---- 3. the ground: Jackson Blvd's walk and planting, the drives, the two lots ----
  top(CONCRETE, -12, 221.6, 76, 82, 0.06);                              // the north walk
  top(PLANT, 13, 31, 76.3, 79, 0.09); top(PLANT, 74, 104, 76.7, 79.4, 0.09); top(PLANT, 112, 180, 77.2, 79.4, 0.09);
  top(CONCRETE, -12, 0, -5.4, 76, 0.06);                                // the walk along the west wall
  top(ASPHALT, -20, -12, -29, 82, 0.05);                                // the west drive (OSM), Van Buren St to Jackson
  if (parkingLots) top(ASPHALT, -114, -20, -12, 60, 0.05);              // the west lot (assumed)
  top(PLANT, -114, -20, 60, 76, 0.07);                                  // and its lawn to Jackson Blvd (assumed)
  top(ASPHALT, -12, 150, -12.4, -5.4, 0.05);                            // the south drive (OSM)
  top(CONCRETE, -12, 150, -5.4, 0, 0.06);                               // the loading apron
  if (parkingLots) poly(ASPHALT, EAST_LOT.map(([lon, lat]) => toLocal(...L(lon, lat))), 0.05);   // the east lot (OSM)

  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }

  // ---- 4. repeated parts: rooftop units and stall stripes (instanced) ----
  const inst = (m, list) => {
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, list.length), o = new THREE.Object3D();
    list.forEach(([u, y, w, su, sy, sw], i) => { o.position.set(u, y + sy / 2, -w); o.scale.set(su, sy, sw); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.castShadow = im.receiveShadow = true; root.add(im);
  };
  const units = [];
  for (let k = 0; k < 6; k++) units.push([148, H.main, 18 + k * 8, 4, 3.4, 5]);   // the LiDAR's line of units
  for (const [u, w] of [[125, 40], [170, 25], [170, 50], [130, 15]]) units.push([u, H.main, w, 2.5, 1.8, 2.5]);
  for (const [u, w] of [[20, 20], [20, 45], [42, 30]]) units.push([u, H.west, w, 3.5, 2.4, 4.5]);
  for (const [u, w] of [[85, 20], [85, 45], [96, 60]]) units.push([u, H.eastExp, w, 3.5, 2.4, 4.5]);
  inst(RTU, units);
  const stripes = [];
  const rowU = (u0, u1, w0, w1) => { for (let w = w0; w <= w1; w += 2.75) stripes.push([(u0 + u1) / 2, 0.05, w, u1 - u0, 0.025, 0.12]); };
  const rowW = (w0, w1, u0, u1) => { for (let u = u0; u <= u1; u += 2.75) stripes.push([u, 0.05, (w0 + w1) / 2, 0.12, 0.025, w1 - w0]); };
  if (parkingLots) {
  for (const [u0, u1] of [[-114, -109], [-102, -92], [-85, -75], [-68, -58], [-51, -41], [-34, -29]]) rowU(u0, u1, -10, 58);   // west lot
  for (const [u0, u1] of [[222.5, 228], [235.5, 246.5], [253.5, 259]]) rowU(u0, u1, 2, 68);                                 // east lot
  for (const [w0, w1] of [[-5.5, -0.5], [-23, -12.5], [-35.5, -30]]) rowW(w0, w1, 152, 215);                               // south of it
  }
  inst(STRIPE, stripes);

  // ---- 5. signs: the January 2026 name, on the north and west walls of USG Arena's block ----
  const signMat = (() => {
    const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 148;
    const x = cv.getContext("2d"); x.textAlign = "center"; x.textBaseline = "middle";
    const fit = (text, px, y, color) => {
      x.font = `bold ${px}px Helvetica, Arial, sans-serif`;
      const s = Math.min(1, 990 / x.measureText(text).width);
      x.save(); x.translate(512, y); x.scale(s, 1); x.fillStyle = color; x.fillText(text, 0, 0); x.restore();
    };
    fit("BLACKHAWKS ICE CENTER", 92, 52, "#141414");
    fit("PRESENTED BY FIFTH THIRD BANK", 34, 122, "#1d6f42");
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.35, roughness: 0.6 });
  })();
  const sign = (x, z, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(29, 4.2), signMat);
    m.position.set(x, 12.2, z); m.rotation.y = ry; root.add(m);
  };
  sign(16, -76.1 - 0.08, Math.PI);                                      // facing Jackson Blvd
  sign(-0.08, -38, -Math.PI / 2);                                       // facing Damen Ave and the west lot
  return root;
}
