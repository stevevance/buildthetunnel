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
//   grounds (redrawn 2027-01-01)         the west and south lots, their islands, beds, new trees, fences, equipment yard and trash
//                                        enclosure: the landscape plan of Planned Development 1309 (L-003, August 2023), scaled
//                                        off a scan, +-0.5 m. The east lot, the walks, Ogden Ave's edge and the west end's trees:
//                                        the 2025 county aerial, +-0.3 m; tree heights from the 2022 LiDAR. The expansion was
//                                        still being built in that aerial, so that its lots were built as drawn is assumed, and
//                                        so is lawn on the undeveloped west end (Subarea C), then a builder's yard
//   advertising sign, u 187              plan from the aerial, top 25.7 m from the LiDAR; its faces left blank
//
// Sources: model-library/fifth-third-arena/fifth-third-arena.md. No openly licensed photo of this building was found (Wikimedia
// Commons' "Fifth Third Arena" category is the Cincinnati one).
// Replaces city-wide.js i 33860, the city layer's 6 m box drawn from the same OSM outline.
// Counts: see the sidecar fifth-third-arena.json
//
//   import { buildFifthThirdArena, fifthThirdArenaSite } from "./fifth-third-arena.js";
//   scene.add(buildFifthThirdArena({ THREE, origin: city.origin }));

export const FIFTH_THIRD_ARENA_CENTRE = [-87.6735939, 41.8770583];   // OSM's centre of the outline
export const FIFTH_THIRD_ARENA_BBOX = [-87.676500, 41.876240, -87.671680, 41.877500];   // west, south, east, north, with the grounds
const FILM_ORIGIN = [-87.620063, 41.863968];
const SW = [-87.674924, 41.876694], SE = [-87.672249, 41.876731];    // the outline's south corners (OSM)

const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};
function frame(origin) {
  const L = localiser(origin), F = L(...SW), E = L(...SE);
  const a = Math.atan2(-(E[1] - F[1]), E[0] - F[0]);              // the south wall, north of the film's east
  const c = Math.cos(a), s = Math.sin(a);
  const toFilm = (u, w) => [F[0] + u * c - w * s, F[1] - u * s - w * c];
  return { F, a, toFilm };
}

// What the model replaces, as rings of [u, w]: the whole block between its curbs, Damen Ave to Wood St and Ogden Ave, Van Buren
// St to Jackson Blvd. The OSM outline alone is the building.
const SITE = [[[-129.5, -46], [214.3, -46], [219.8, -41.2], [267.5, 11.3], [267.5, 82], [-129.5, 82]]];
const OUTLINE = [[0, 0], [221.8, 0], [221.3, 70.6], [209.3, 70.6], [209.3, 77.1], [72.4, 76.7], [72.2, 78.8], [32.1, 78.5], [32.1, 76.3], [0.1, 76.1]];   // OSM way 556094621
const rings = (list, origin) => {                                    // closed rings of local metres [x, z, ...]
  const { toFilm } = frame(origin);
  return list.map((ring) => [...ring, ring[0]].flatMap(([u, w]) => toFilm(u, w)));
};
export function fifthThirdArenaSite(origin = FILM_ORIGIN) { return rings(SITE, origin); }
export function fifthThirdArenaBuildingFootprints(origin = FIFTH_THIRD_ARENA_CENTRE) { return rings([OUTLINE], origin); }   // the building only, for `replaces`

const H = { west: 15.85, eastExp: 13.4, main: 12.8, northBand: 10.7, eastBand: 10.9, wing: 4.9, core: 10.8,
  canopy: 3.95, brick: 5.5, base: 4.5, pav1: 4.5, pav2: 9.0, trellis: 8.6 };

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// parking: false leaves out the parking lots (pavement, stalls, islands, lights) and puts lawn and a service drive in their place,
// as Chicago Cityscape's Development Map wants. parkingLots is its older name and still works.
export function buildFifthThirdArena({ THREE, origin = FILM_ORIGIN, parking = true, parkingLots = parking } = {}) {
  const lots = parking && parkingLots;
  const { F, a } = frame(origin);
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
  const STRIPE = M({ color: 0xe8e6df, roughness: 0.8 });
  // the grounds: specks and joints at their real size, colors from the 2025 aerial
  const gr = seeded(77);
  const specks = (base, spread, n, size) => (x, w, h) => {
    x.fillStyle = `rgb(${base})`; x.fillRect(0, 0, w, h);
    for (let k = 0; k < n; k++) { const d = (gr() - 0.5) * spread; x.fillStyle = `rgba(${d > 0 ? "255,255,255" : "0,0,0"},${Math.abs(d)})`; const s = size * (0.4 + gr()); x.fillRect(gr() * w, gr() * h, s, s); }
  };
  const ASPHALT = M({ map: canvasTex(512, 512, specks([84, 86, 88], 0.16, 2600, 9), 12, 12), roughness: 0.97 });
  const LAWN = M({ map: canvasTex(512, 512, specks([84, 106, 60], 0.13, 3200, 14), 14, 14), roughness: 1 });
  const WALK = M({ map: canvasTex(256, 256, (x, w, h) => { specks([196, 191, 180], 0.1, 500, 9)(x, w, h); x.fillStyle = "rgba(70,65,58,0.45)"; for (const k of [0, 128]) { x.fillRect(k, 0, 3, h); x.fillRect(0, k, w, 3); } }, 3, 3), roughness: 0.95 });
  const PAVER = M({ color: 0xa58a72, roughness: 0.95 });                               // the north-west garden's gravel (rendering)
  const KERB = M({ color: 0xcbc7bd, roughness: 0.95 });
  const MULCH = M({ color: 0x5f5f3a, roughness: 1 });
  const LEAVES = [0x4f6f34, 0x5d7f3c, 0x6f8a45].map((color) => M({ color, roughness: 1 }));
  const GOLD = M({ color: 0xb29a3e, roughness: 1 });
  const STRAW = M({ color: 0xa9a268, roughness: 1 });
  const BARK = M({ color: 0x5b4c3e, roughness: 1 });
  const IRON = M({ color: 0x1f2123, roughness: 0.7, metalness: 0.1 });
  const STAINLESS = M({ color: 0x9ca1a4, roughness: 0.55, metalness: 0.2 });
  const TIMBER = M({ color: 0x9a6a43, roughness: 0.85 });
  const BLUE = M({ color: 0x2b5fa8, roughness: 0.9 });
  const TEAL = M({ color: 0x5fb5ab, roughness: 0.8 });
  const PANEL = M({ color: 0xd5d7d6, roughness: 0.8 });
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
  for (const [u0, u1, w0, w1] of [[208, 221.6, 70.15, 70.5], [208, 221.6, 0, 0.35], [221.25, 221.6, 0.35, 10], [221.25, 221.6, 23, 70.15]])   // its coping stops at the core
    block(u0, u1, w0, w1, H.wing, H.wing + 0.5, { base: COPING, roof: COPING });
  block(208, 221.6, 10, 23, H.wing, H.core, { base: SILVER, roof: ROOF, sides: "NSE" });
  for (let k = 0; k < 7; k++) pane(GLASS, "E", 221.6, 27 + k * 6, 31.5 + k * 6, 1.0, 3.7);

  // ---- 3. the grounds (Planned Development 1309's landscape plan, L-003, and the 2025 county aerial) ----
  // Heights: pavement 0.05, lawn 0.09 (base), walks 0.14, kerbs 0.20, beds 0.25. Every slab has sides, so no edge floats.
  const ccw = (pts) => (pts.reduce((s, [x, y], i) => { const [X, Y] = pts[(i + 1) % pts.length]; return s + x * Y - X * y; }, 0) < 0 ? [...pts].reverse() : pts);
  const slab = (m, ring, y1, y0 = -0.04) => {
    const pts = ccw(ring);
    poly(m, pts, y1);
    pts.forEach(([u0, w0], i) => {
      const [u1, w1] = pts[(i + 1) % pts.length], l = Math.hypot(u1 - u0, w1 - w0);
      quad(m, [u0, y0, -w0], [u1, y0, -w1], [u1, y1, -w1], [u0, y1, -w0], [(w1 - w0) / l, 0, (u1 - u0) / l], [[0, y0], [l, y0], [l, y1], [0, y1]]);
    });
  };
  const box = (u0, u1, w0, w1) => [[u0, w0], [u1, w0], [u1, w1], [u0, w1]];
  const inset = (ring, d) => {                                          // a ring moved in by d
    const p = ccw(ring), n = p.length;
    return p.map((b, i) => {
      const a0 = p[(i + n - 1) % n], c0 = p[(i + 1) % n];
      const e = Math.hypot(b[0] - a0[0], b[1] - a0[1]), f = Math.hypot(c0[0] - b[0], c0[1] - b[1]);
      const n1 = [-(b[1] - a0[1]) / e, (b[0] - a0[0]) / e], n2 = [-(c0[1] - b[1]) / f, (c0[0] - b[0]) / f];
      const k = d / Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [b[0] + (n1[0] + n2[0]) * k, b[1] + (n1[1] + n2[1]) * k];
    });
  };
  const inside = ([u, w], ring) => {
    let c = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [x0, y0] = ring[i], [x1, y1] = ring[j];
      if ((y0 > w) !== (y1 > w) && u < (x1 - x0) * (w - y0) / (y1 - y0) + x0) c = !c;
    }
    return c;
  };
  const g = seeded(8817);
  const shrubs = { green: [], gold: [], grass: [] };
  const scatter = (ring, per, mix) => {                                 // shrubs over a bed, `per` a square metre
    const us = ring.map((p) => p[0]), ws = ring.map((p) => p[1]), u0 = Math.min(...us), u1 = Math.max(...us), w0 = Math.min(...ws), w1 = Math.max(...ws);
    const n = Math.round((u1 - u0) * (w1 - w0) * per * 0.95);
    for (let k = 0; k < n; k++) {
      const p = [u0 + (k + 0.2 + 0.6 * g()) / n * (u1 - u0), w0 + g() * (w1 - w0)];
      if (w1 - w0 > u1 - u0) { p[0] = u0 + g() * (u1 - u0); p[1] = w0 + (k + 0.2 + 0.6 * g()) / n * (w1 - w0); }
      if (!inside(p, ring)) continue;
      const t = g(), r = 0.55 + g() * 0.38;
      const kind = t < mix[0] ? "green" : t < mix[1] ? "gold" : "grass";
      shrubs[kind].push([...p, kind === "grass" ? 0.55 : r]);
    }
  };
  const PERENNIAL = [0.4, 0.75], HEDGE = [0.92, 0.97], LOW = [0.55, 0.7];
  const bed = (ring, per = 0.3, mix = PERENNIAL) => {                   // a kerbed planting bed
    slab(KERB, ring, 0.2);
    const r = inset(ring, 0.16);
    slab(MULCH, r, 0.25, 0.1);
    if (mix === HEDGE) slab(LEAVES[0], inset(ring, 0.38), 0.95, 0.2);    // a clipped hedge, as round the original lot
    else scatter(inset(ring, 0.5), per, mix);
  };
  const lotBed = (ring, per, mix) => { if (lots) bed(ring, per, mix); };   // one that goes with the parking lot

  // the Ogden Ave fence: s metres along it from Van Buren St, t metres out toward the street (aerial)
  const OG = [216, -37.5], OD = [0.6738, 0.7389], og = (s, t) => [OG[0] + OD[0] * s + OD[1] * t, OG[1] + OD[1] * s - OD[0] * t];
  const OL = 67.7;
  const lot = [[-23.3, -40.7], [214.6, -40.7], OG, og(OL, 0), [261.6, 80.03], [-23.3, 80.03]];
  const reserve = [[-122.6, -40.7], [-23.3, -40.7], [-23.3, 80.03], [-113.5, 80.03], [-122.6, 71]];
  slab(LAWN, reserve, 0.09);                                            // the undeveloped west end (Subarea C)
  slab(lots ? ASPHALT : LAWN, lot, lots ? 0.05 : 0.09);
  if (!lots) {                                                          // without the lots: a service drive on lawn
    const drive = (r) => slab(ASPHALT, r, 0.13);
    drive(box(-16, -8.8, -40.7, 80)); drive(box(-8.8, 27, -33, -26.3)); drive(box(27, 34, -33, -7.5));
    drive(box(34, 209.3, -14, -7.5)); drive(box(156.8, 163, -40.7, -14));
    drive([[209.3, -14], [222, -14], [236.5, 1], [236.5, 80], [229.4, 80], [229.4, 1], [219.5, -9], [209.3, -9]]);
  }

  // public walks: Jackson, Wood, Ogden, Van Buren with its parkway, Damen
  slab(WALK, box(-122.6, 263, 80, 81.9), 0.14);
  slab(WALK, [[263, 11.3], [265.1, 9.2], [267.3, 11.6], [267.3, 81.9], [263, 81.9]], 0.14);
  slab(WALK, [og(0, 2), og(0, 5), og(OL, 5), og(OL, 2)], 0.14);
  slab(WALK, [[-122.6, -45.8], [214.2, -45.8], og(0, 5), og(0, 2), [214.6, -40.7], [-122.6, -40.7]], 0.14);
  slab(WALK, box(-129.3, -122.6, -45.8, 81.9), 0.14);
  slab(WALK, [[-122.6, 71], [-113.5, 80], [-122.6, 80]], 0.14);
  slab(LAWN, [og(0, 0), [214.6, -40.7], og(0, 2), og(OL, 2), og(OL, 0)], 0.1);   // the grass strip outside Ogden's fence
  // plaza and building walks
  slab(WALK, box(-8.8, 229.2, 76.1, 80), 0.14); slab(WALK, box(209.3, 229.2, 70.4, 76.1), 0.14);
  slab(WALK, box(221.6, 224, 0, 70.4), 0.14); slab(WALK, box(224, 229.2, 60.2, 70.4), 0.14);
  slab(WALK, box(-3.3, 0, -20.7, 76.1), 0.14);                          // along the west wall
  slab(WALK, box(0, 26.2, -20.7, -17.6), 0.14); slab(WALK, box(23.7, 26.2, -17.6, 0), 0.14);
  slab(WALK, box(26.2, 153, -2, 0), 0.14);                              // along the south wall
  slab(WALK, box(224, 229.2, 34.2, 52.6), 0.14);                        // the patio east of the wing
  slab(WALK, [[209.3, 0], [229.8, 0], [229.8, -2.5], [221, -12.8], [219.4, -13.6], [210.6, -13], [209.3, -11.4]], 0.14);
  // Jackson Blvd's beds and the north-west garden
  bed([[0.6, 76.6], [32, 76.6], [32, 79], [34, 79.1], [34, 79.8], [0.6, 79.8]], 0.5); bed(box(73, 104, 77.1, 79.8), 0.45);
  for (const [w0, w1] of [[62.8, 79], [55.4, 60], [47.5, 52.4], [25.3, 44.7]]) bed(box(-8.72, -3.5, w0, w1), 0.45);
  slab(PAVER, box(-8.65, -3.3, 25.36, 76.1), 0.11);
  for (const [w0, w1] of [[58.6, 76], [21.5, 49.6], [-17.4, 18]]) bed(box(-1.6, -0.06, w0, w1), 0.5, LOW);
  // the lot's west edge, its hedge on Van Buren St, and the parkway planters
  bed(box(-23.2, -21.4, -37, 75), 0.35, HEDGE); bed(box(-23.2, -16.4, 75, 79.8), 0.5); bed(box(-23.2, -16.4, -40.4, -37.2), 0.4);
  bed(box(-7.4, 156.6, -40.3, -38.5), 0.42, HEDGE); bed(box(163.2, 213.6, -40.3, -38.9), 0.5, HEDGE);
  for (let k = 0; k < 10; k++) bed(box(0.2 + k * 15.15, 10.8 + k * 15.15, -45.2, -43.5), 0.4, LOW);
  for (const [u0, u1] of [[-33, -23.5], [172, 181], [189, 198.5], [203.5, 208.5]]) bed(box(u0, u1, -45.2, -43.9), 0.4, LOW);
  bed(box(236.6, 261.4, 77.3, 79.7), 0.4, HEDGE); bed([[261, 13], [262.9, 13], [262.9, 79.7], [261.5, 79.7], [261.5, 77], [261, 77]], 0.4, HEDGE);
  for (const w of [23.5, 39, 57, 65, 72.5]) slab(MULCH, box(265.2, 266.7, w - 1.3, w + 1.3), 0.17, 0.1);   // Wood's tree pits
  for (const s of [5, 12]) slab(MULCH, [og(s, 3.6), og(s, 4.7), og(s + 2.8, 4.7), og(s + 2.8, 3.6)], 0.17, 0.1);
  // the new south lot's islands and median (plan)
  lotBed(box(-7.2, -0.4, -26.2, -22.8)); lotBed(box(-7.2, -4, -38.4, -33)); lotBed(box(24.4, 26.9, -26.2, -20.9));
  for (const [u0, u1] of [[24, 26.6], [34.5, 37.5], [59, 61.8], [87, 90], [122.6, 126], [151, 153.8]]) lotBed(box(u0, u1, -38.4, -33));
  for (const [u0, u1] of [[34.5, 37.5], [53.6, 56.6], [64.5, 67.5], [87, 90], [122.6, 126]]) lotBed(box(u0, u1, -26, -14));
  for (const [u0, u1] of [[37.5, 53.6], [67.5, 87], [90, 122.6], [126, 156]]) lotBed(box(u0, u1, -20.7, -19.5), 0.5, HEDGE);
  for (const [u0, u1] of [[28.8, 30.8], [55, 58.5], [68, 71.5], [90.6, 93], [117.5, 121.8], [126.2, 129]]) lotBed(box(u0, u1, -7.6, -2.1));
  lotBed(box(-21.4, -16.2, 36.2, 39)); lotBed(box(-21.4, -16.2, -2, 1)); lotBed(box(-8.6, -3.5, -2, 1));
  // the original lot's (aerial)
  bed(box(153, 157.6, -8.8, -0.8)); bed(box(160.3, 164, -9, -0.8)); bed(box(171.3, 175.5, -9, -0.8));
  lotBed([[163.2, -17.5], [164.4, -16.3], [165.9, -16.3], [167, -17.5], [167, -26.6], [165.9, -27.7], [164.4, -27.7], [163.2, -26.6]], 0.35, LOW);
  lotBed([[183.2, -17], [184.5, -15.9], [187, -15.9], [189.5, -19.2], [212.6, -19.2], [213.6, -20.3], [213.2, -22], [209.4, -26.2], [208, -26.4], [207.4, -25.2], [207.4, -21.7], [188.6, -21.7], [188.6, -22.6], [183.2, -22.6]], 0.35, LOW);
  lotBed([[162.9, -38.8], [162.9, -34.6], [164, -33.5], [166, -33.5], [166.9, -34.6], [166.9, -38.8]]);
  lotBed([[209.9, -38.8], [209.9, -34.4], [211, -33.6], [215.4, -37.2], [214.2, -38.8]]);
  lotBed([og(28, -0.3), og(33.4, -0.3), og(33.4, -4.6), og(32, -5.8), og(29.4, -5.8), og(28, -4.6)]);
  lotBed([[240.6, 68.2], [248, 68.2], [249.2, 69.2], [249.2, 70.4], [248, 71.4], [240.6, 71.4], [239.6, 70.4], [239.6, 69.2]], 0.35, LOW);
  lotBed([[236.2, 57], [249.1, 57], [249.1, 61.2], [248, 62.2], [237.3, 62.2], [236.2, 61.2]]);
  lotBed([[237.2, 40.9], [248.1, 40.9], [249.1, 41.8], [249.1, 42.9], [248.1, 43.8], [237.2, 43.8], [236.2, 42.9], [236.2, 41.8]]);
  lotBed(box(241.5, 243, 43.8, 57), 0.45, LOW); lotBed(box(241.5, 243, 19.3, 40.9), 0.45, LOW);
  lotBed([[236.3, 13.8], [236.3, 6], [237.4, 5.1], [238.6, 5.5], [249.1, 17], [249.1, 18.2], [248, 19.3], [241.5, 19.3], [241.5, 13.8]]);
  for (const [w0, w1] of [[59.3, 62], [50.7, 53.4], [40.6, 43.5]]) lotBed([[261, w0], [261, w1], [256.4, w1], [255.4, w1 - 1], [255.4, w0 + 1], [256.4, w0]]);
  lotBed([og(64, -0.4), og(67.3, -0.4), [261, 16], [256.5, 15]]);
  bed(box(224.4, 226.3, 63, 69.8), 0.5, LOW);
  bed([[209.8, -0.6], [212.6, -0.6], [211.4, -4.6], [212.4, -7.4], [215.4, -8.4], [217.6, -5.8], [218.5, -7], [217.2, -12.9], [210.9, -12.5], [209.8, -11.2]]);   // the south-east garden
  bed([[223, -0.5], [229.4, -0.5], [229.4, -2.3], [225.6, -6.8]]);

  // ---- walls and equipment on the ground ----
  const wall = (m, u0, u1, w0, w1, h) => block(u0, u1, w0, w1, 0, h, { base: m, roof: COPING });
  slab(KERB, box(0.2, 12.4, -17.4, -0.1), 0.18);                        // the equipment yard south of USG Arena: 12 ft screen (plan)
  wall(BRICK, 0, 0.35, -17.6, -0.02, 3.66); wall(BRICK, 0.35, 12.5, -17.6, -17.25, 3.66); wall(DOOR, 12.35, 12.5, -17.25, -0.02, 3.66);
  slab(LAWN, [[12.5, -17.6], [23.7, -17.6], [23.7, 0], [12.5, 0]], 0.1);
  slab(KERB, box(16.1, 23.6, -13.9, -7.1), 0.16);                             // the trash enclosure: 8 ft masonry, metal gate (plan)
  wall(BRICK, 16, 23.66, -14, -13.7, 2.44); wall(BRICK, 16, 23.66, -7.3, -7, 2.44); wall(BRICK, 16, 16.3, -13.7, -7.3, 2.44);
  wall(DOOR, 23.55, 23.65, -13.7, -7.3, 2.3);
  slab(KERB, box(164, 171.3, -9, -0.8), 0.22);                          // the original's equipment (aerial, LiDAR heights)
  slab(KERB, [[179.2, -0.1], [202, -0.1], [202, -12.6], [193.5, -12.6], [188, -9.3], [179.2, -8.9]], 0.2);
  slab(CONCRETE, box(202, 209.3, -12.5, 0), 0.11);                      // the dock

  // ---- 4. repeated parts on the ground ----
  const parts = new Map();                                              // material -> boxes [u, y, w, su, sy, sw, turn]
  const put = (m, u, y, w, su, sy, sw, turn = 0) => { if (!parts.has(m)) parts.set(m, []); parts.get(m).push([u, y, w, su, sy, sw, turn]); };
  const LY = 0.052, LH = 0.022;                                         // paint on the pavement
  const line = (u0, w0, u1, w1, t = 0.11, m = STRIPE) => put(m, (u0 + u1) / 2, LY, (w0 + w1) / 2, Math.hypot(u1 - u0, w1 - w0), LH, t, Math.atan2(w1 - w0, u1 - u0));
  const hatch = (A, B, C, D, n = 5) => {                                // an access aisle: A-B and D-C its long sides
    const mix = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
    line(...A, ...B); line(...D, ...C);
    for (let k = 0; k < n; k++) line(...mix(A, B, k / n), ...mix(D, C, (k + 0.9) / n));
  };
  let spaces = 0;
  const stalls = (P, Q, depth) => {                                     // a row along P-Q, its stalls to the left of it
    const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = Math.max(1, Math.round(l / 2.74)), d = [(Q[0] - P[0]) / l, (Q[1] - P[1]) / l];
    for (let k = 0; k <= n; k++) { const u = P[0] + d[0] * l * k / n, w = P[1] + d[1] * l * k / n; line(u, w, u - d[1] * depth, w + d[0] * depth); }
    spaces += n;
  };
  const access = (u, w) => { put(BLUE, u, LY, w, 1.3, LH, 1.3); put(STRIPE, u - 0.1, LY + 0.02, w, 0.14, LH, 0.8); put(STRIPE, u + 0.1, LY + 0.02, w - 0.28, 0.5, LH, 0.14); };
  const arrow = (u, w, t) => {
    const c = Math.cos(t), s = Math.sin(t), P = (a1, b1) => [u + a1 * c - b1 * s, w + a1 * s + b1 * c];
    line(...P(-1.3, 0), ...P(1, 0), 0.16); line(...P(1.3, 0), ...P(0.5, 0.5), 0.16); line(...P(1.3, 0), ...P(0.5, -0.5), 0.16);
  };
  if (lots) {
    // west of the building (plan: 13 stalls at 9 ft to a bay on the west side)
    stalls([-21.3, 74.8], [-21.3, 39.1], 5.3); stalls([-21.3, 36.1], [-21.3, 1.1], 5.3); stalls([-21.3, -2.1], [-21.3, -37], 5.3);
    stalls([-3.5, 1.2], [-3.5, 25.2], 5.3); stalls([-3.5, -18.6], [-3.5, -2.1], 5.3);
    // south of it
    stalls([24.2, -20.8], [-0.2, -20.8], 5.3); stalls([53.5, -20.8], [37.6, -20.8], 5.3); stalls([64.4, -20.8], [56.7, -20.8], 5.3);
    for (const [u0, u1] of [[67.6, 86.9], [90.1, 122.5], [126.1, 156]]) { stalls([u1, -20.8], [u0, -20.8], 5.3); stalls([u0, -19.4], [u1, -19.4], 5.3); }
    for (const [u0, u1] of [[-3.9, 23.9], [26.7, 34.4], [37.6, 58.9], [61.9, 86.9], [90.1, 122.5], [126.1, 150.9]]) stalls([u0, -38.4], [u1, -38.4], 5.4);
    for (const [u0, u1] of [[71.6, 84.2], [93.1, 117.4], [129.1, 137], [140, 146.2]]) stalls([u1, -2.1], [u0, -2.1], 5.3);
    for (const [u0, u1] of [[31, 34.4], [36.2, 43], [44.8, 51.6]]) stalls([u1, -2.1], [u0, -2.1], 5.3);
    for (const u of [34.4, 43, 51.6, 137, 146.2]) hatch([u, -2.1], [u, -7.4], [u + 1.7, -7.4], [u + 1.7, -2.1]);
    for (const u of [32.7, 38, 41.3, 46.5, 50, 135.5, 141.5]) access(u, -5.6);
    // the original lot (aerial)
    stalls([224.2, 0.6], [224.2, 34], -5); stalls([224.2, 52.8], [224.2, 55.6], -5); stalls([224.2, 57.4], [224.2, 60], -5);
    hatch([224.2, 55.6], [229.2, 55.6], [229.2, 57.4], [224.2, 57.4]); access(226.6, 54.2); access(226.6, 58.7);
    for (const [w0, w1] of [[19.4, 40.8], [43.9, 56.9]]) { stalls([241.4, w0], [241.4, w1], 5.2); stalls([243.1, w1], [243.1, w0], 5.2); }
    stalls([241.4, 13.9], [241.4, 19.4], 5.2);
    for (const [w0, w1] of [[16.5, 40.5], [43.6, 50.6], [53.5, 59.2], [62.1, 72], [74, 77]]) stalls([260.9, w0], [260.9, w1], 5.3);
    hatch([260.9, 72], [255.6, 72], [255.6, 74], [260.9, 74]);
    stalls([...og(1.5, -0.4)], [...og(18, -0.4)], 5.3); stalls([...og(33.6, -0.4)], [...og(63.8, -0.4)], 5.3);
    stalls([...og(20, -0.4)], [...og(22.8, -0.4)], 5.3); stalls([...og(24.8, -0.4)], [...og(27.6, -0.4)], 5.3);
    for (const s of [18, 22.8]) hatch(og(s, -0.4), og(s, -5.7), og(s + 2, -5.7), og(s + 2, -0.4));
    for (const s of [21.4, 26.2]) access(...og(s, -4));
    stalls([183, -21.8], [175, -21.8], 5); stalls([207.2, -21.8], [188.8, -21.8], 5);
    stalls([167, -38.7], [183.4, -38.7], 5.2); stalls([189, -38.7], [209.7, -38.7], 5.2);
    hatch([157.8, -0.8], [157.8, -9], [160.1, -9], [160.1, -0.8], 8); hatch([175.7, -0.8], [175.7, -9], [179, -9], [179, -0.8], 8);
    for (const [u, w, t] of [[-14.2, 60, -Math.PI / 2], [-10.6, 52, Math.PI / 2], [-14.2, -8, -Math.PI / 2], [-10.6, 8, Math.PI / 2], [45, -9.6, 0], [45, -12.2, Math.PI],
      [105, -9.6, 0], [105, -12.2, Math.PI], [20, -28.2, 0], [20, -31.2, Math.PI], [110, -28.2, 0], [110, -31.2, Math.PI], [158.4, -36, Math.PI / 2], [161.4, -36, -Math.PI / 2],
      [231.2, 74, -Math.PI / 2], [234.6, 74, Math.PI / 2], [252.3, 30, Math.PI / 2], [232.6, 30, -Math.PI / 2]]) arrow(u, w, t);
  }
  // fences: 4 ft ornamental metal round the lot (plan, aerial); round the west end, its height assumed
  const pickets = [];
  const fence = (A, B, h = 1.22, gap = 0.4) => {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), t = Math.atan2(B[1] - A[1], B[0] - A[0]), at = (d) => [A[0] + (B[0] - A[0]) * d / l, A[1] + (B[1] - A[1]) * d / l];
    const mid = at(l / 2), n = Math.max(1, Math.round(l / 2.44));
    for (const y of [0.3, h - 0.1]) put(IRON, mid[0], y, mid[1], l, 0.05, 0.04, t);
    for (let k = 0; k <= n; k++) put(IRON, at(l * k / n)[0], 0, at(l * k / n)[1], 0.08, h + 0.08, 0.08, t);
    for (let d = gap / 2; d < l; d += gap) pickets.push([...at(d), h]);
  };
  const W = -40.55;
  fence([-23.35, W], [-23.35, 79.9]); fence([-23.35, W], [-16.3, W]); fence([-23.35, 79.9], [-16.3, 79.9]);
  fence([-8.5, W], [156.7, W]); fence([163.1, W], [214.5, W]); fence([214.5, W], og(0, -0.05)); fence(og(0, -0.05), og(OL, -0.05)); fence(og(OL, -0.05), [263, 13]);
  fence([263.05, 13], [263.05, 79.85]); fence([263.05, 79.85], [236.6, 79.85]);
  fence([-122.5, W], [-23.45, W], 1.83, 0.6); fence([-122.5, W], [-122.5, 27.2], 1.83, 0.6); fence([-122.5, 33], [-122.5, 71], 1.83, 0.6); fence([-122.5, 71], [-113.5, 79.9], 1.83, 0.6);
  fence([-113.5, 79.9], [-23.45, 79.9], 1.83, 0.6); fence([-122.5, 27.2], [-122.5, 33], 1.83, 0.6);   // (the last is the gate on Damen Ave)
  slab(WALK, box(-122.4, -114, 27.2, 33), 0.12);                        // its drive apron
  if (lots) { fence([67.6, -20.1], [86.9, -20.1], 1.83); fence([90.1, -20.1], [122.5, -20.1], 1.83); fence([126.1, -20.1], [156, -20.1], 1.83); }   // the median's 6 ft fence (plan)

  // lot lights, benches, bike racks, bollards and the monument sign
  const light = (u, w, t, two = true) => {
    put(KERB, u, 0.05, w, 0.6, 0.7, 0.6); put(IRON, u, 0.7, w, 0.14, 7.3, 0.14, t);
    for (const s of two ? [-1, 1] : [1]) put(IRON, u + Math.cos(t) * 0.55 * s, 7.9, w + Math.sin(t) * 0.55 * s, 0.9, 0.12, 0.36, t);
  };
  if (lots) {
    for (const u of [36, 66, 88.5, 124.3]) light(u, -18, Math.PI / 2);
    for (const u of [25.3, 60.4, 88.5, 124.3, 152.4]) light(u, -36.6, Math.PI / 2, false);
    for (const w of [70, 37.6, -0.5, -32]) light(-22.3, w, 0, false);
    for (const [u, w, t] of [[244.5, 69.8, 0], [242.4, 59.6, 0], [242.4, 42.4, 0], [239, 11, 0.8], [165.1, -22, 0], [210, -21.5, 0]]) light(u, w, t);
  }
  const bench = (u, w, t, l = 2.2) => { put(TIMBER, u, 0.5, w, l, 0.08, 0.5, t); put(KERB, u, 0.14, w, l - 0.3, 0.36, 0.38, t); };
  for (const w of [66, 71, 75]) bench(-5.2, w, Math.PI / 2, 2.8);       // built-in seats in the garden (2024 minor change)
  bench(-6, 61.4, 0, 3); bench(-6, 53.9, 0, 3); bench(214, 73, 0); bench(219, 73, 0); bench(220, -4, 0.9); bench(220.5, -8, 2.2);
  const racks = (u, w, n, t) => { for (let k = 0; k < n; k++) { const x = u + Math.cos(t) * 0.75 * k, y = w + Math.sin(t) * 0.75 * k; put(STAINLESS, x, 0.1, y - 0, 0.05, 0.85, 0.05); put(STAINLESS, x + Math.sin(t) * 0.7, 0.1, y - Math.cos(t) * 0.7, 0.05, 0.85, 0.05); put(STAINLESS, x + Math.sin(t) * 0.35, 0.92, y - Math.cos(t) * 0.35, 0.75, 0.05, 0.05, t - Math.PI / 2); } };
  racks(-8.2, 46.4, 7, 0); racks(-8.2, 61.9, 2, 0); racks(227.2, 62, 10, Math.PI / 2); racks(197.5, 79.4, 8, 0);
  for (let k = 0; k < 6; k++) put(IRON, 230.1, 0.05, 63 + k * 3, 0.16, 1, 0.16);
  put(STEEL, -20, 0.2, 77.6, 0.61, 4.9, 2.44);                          // the monument sign, 2 x 8 ft (plan), left blank
  // equipment: four units in the yard (assumed), the original's transformer and chillers (aerial, LiDAR)
  for (let k = 0; k < 4; k++) put(RTU, 6.4, 0.18, -3 - k * 3.6, 8, 2.5, 2.3);
  put(RTU, 166.3, 0.22, -5, 2.6, 2.2, 3.4); put(RTU, 169.2, 0.22, -5, 1.6, 1.8, 2.2);
  put(RTU, 184.6, 0.2, -4.7, 7, 2.3, 2.4); put(RTU, 192, 0.2, -5.4, 2.5, 2.5, 7); put(RTU, 197.6, 0.2, -5.6, 5, 6.1, 4.4);
  for (let k = 0; k < 6; k++) put(DARK, 181.8 + k * 1.12, 2.5, -4.7, 0.8, 0.05, 1.6);
  for (let k = 0; k < 6; k++) put(DARK, 192, 2.7, -2.7 - k * 1.1, 1.7, 0.05, 0.8);
  for (const u of [196.4, 198.8]) put(DARK, u, 6.3, -5.6, 1.8, 0.08, 1.8);
  put(RTU, 204, 0.11, -6, 2.5, 3.1, 10.5); put(RTU, 207.3, 0.11, -6, 2.5, 3.1, 10.5);   // the two trailers at the dock
  put(TEAL, 224.9 + 0.8, 2.6, 39.4, 3, 0.14, 6.6); for (const u of [224.4, 227]) for (const w of [36.4, 42.4]) put(IRON, u, 0.14, w, 0.1, 2.5, 0.1);   // the patio's teal canopy
  for (const w of [46, 50]) { put(TIMBER, 225.3, 0.85, w, 1.6, 0.08, 1.6); put(IRON, 225.3, 0.14, w, 0.2, 0.72, 0.2); put(TIMBER, 228, 0.85, w, 1.6, 0.08, 1.6); put(IRON, 228, 0.14, w, 0.2, 0.72, 0.2); }
  // the advertising sign over the expressway, seen edge-on in the aerial: top 25.7 m (LiDAR); blank
  put(STAINLESS, 187, 0.05, -37.4, 1.3, 19.4, 1.3); put(STAINLESS, 187, 19, -31.5, 2.2, 0.9, 16);
  for (const s of [-1, 1]) put(PANEL, 187 + s * 1.1, 19.6, -31.5, 0.3, 6.1, 17);

  // ---- trees: [u, w, height, crown radius] ----
  const trees = [];
  const row = (f, n, h = 5, r = 1.5) => { for (let k = 0; k < n; k++) trees.push([...f(k), h * (0.9 + g() * 0.25), r * (0.9 + g() * 0.25)]); };
  row((k) => [-22.3, 78 - k * 7.7], 15); row((k) => [-6.2, [77, 69.5, 57.6, 50, 41, 34, 27.5][k]], 7);          // the plan's new trees, as planted
  row((k) => [-3 + k * 7.62, -39.4], 21); row((k) => [1.9 + (k >> 1) * 15.15 + (k % 2) * 7.3, -44.3], 20);
  row((k) => [[-31, -25.5][k], -44.4], 2);
  const isl = [[-3.8, -24.5], [25.6, -23.5], [-5.6, -35], [25.3, -35], [36, -35], [60.4, -35], [88.5, -35], [124.3, -35], [152.4, -35], [36, -16], [36, -24], [55.1, -16], [55.1, -24],
    [66, -16], [66, -24], [88.5, -16], [88.5, -24], [124.3, -16], [124.3, -24], [29.8, -4.6], [56.7, -4.6], [69.7, -4.6], [91.8, -4.6], [119.6, -4.6], [127.6, -4.6], [-18.5, 37.6], [-18.5, -0.5], [-6, -0.5]];
  row((k) => isl[k], isl.length);
  row((k) => [14.5, -2.5 - k * 3.6], 4, 4.5, 1.3); row((k) => [4 + k * 6, 78.4], 5, 3.4, 1);
  for (const t of [[155.3, -4, 6.4, 2.3], [162.2, -4.5, 5.6, 2], [173.4, -4.4, 5.6, 2], [226.4, -2.6, 5.6, 2], [211, -3, 4, 1.4], [211.3, -9.6, 4.6, 1.7], [216.4, -10, 4, 1.5],   // the original lot's: 2022 LiDAR
    [165.1, -37, 5.6, 2], [171.2, -40, 6.4, 2.3], [179.6, -40, 5.8, 2.2], [194, -40, 5.5, 2], [203.5, -40, 5.5, 2], [212.4, -37.2, 4.4, 1.6], [165.1, -25.6, 3.8, 1.3], [165.1, -18.6, 4, 1.4],
    [189, -20.4, 4.6, 2.4], [199, -20.4, 3.4, 1.2], [239, 8.2, 6, 2.3], [243, 15.4, 4.6, 2], [242.3, 21, 4.8, 1.8], [242.3, 26.5, 5, 1.9], [242.3, 32, 5, 1.9], [242.3, 37.6, 5.2, 1.9],
    [238.3, 42.4, 5, 2], [238.2, 59.8, 4.8, 1.9], [246.8, 59.7, 5, 1.8], [247.4, 69.8, 4.6, 1.8], [240.8, 69.8, 5.2, 2.2], [258.4, 42.1, 4.8, 1.7], [258.2, 52, 4.2, 1.6], [257.9, 60.7, 5.2, 2.2],
    [242, 78.5, 4.2, 1.5], [251, 78.5, 4.2, 1.5], [262.2, 23.6, 4.2, 1.4], [262.2, 31.4, 4.4, 1.5], [262.2, 46, 4.2, 1.4], [262.2, 53.6, 4.8, 1.6], [262.2, 61.4, 4.6, 1.5], [262.2, 69.2, 4.4, 1.5], [262.2, 77.4, 4.6, 1.5]]) trees.push(t);
  for (let k = 0; k < 9; k++) trees.push([...og(9 + k * 6.5, 1.1), 5.6 + g() * 0.6, 1.9 + g() * 0.4]);
  for (const t of [[-118, 14, 9, 4.6], [-117.5, 5, 9.5, 5], [-118.5, -4, 9, 4.4], [-117, -15.5, 9, 4.8], [-118, -24, 9.5, 4.8], [-118, -33, 9, 4.5],                               // the west end's: aerial, LiDAR east of u -88
    [-93, -6, 10.5, 5.4], [-89.5, -12, 11, 5.6], [-92, -21, 10.5, 5.5], [-91, -32, 10.5, 5.8], [-91, -40, 9.5, 4.8], [-43, -15, 9.8, 5.6], [-32.5, -15.4, 10.7, 5.6], [-41.5, -24, 9.4, 5.4],
    [-41.5, -33.5, 9.8, 5.5], [-42.5, -38.5, 8.4, 4.8], [-75.5, -11.6, 7.7, 3], [-94, 18.5, 6.5, 3.2], [-92.5, 7.5, 7, 3.4], [-91, 74.5, 6.2, 3], [-117, 73, 7, 3.2],
    [-80.8, 70.5, 6.3, 2.6], [-71.2, 70.5, 5.7, 2.4], [-76.6, 74.5, 4.4, 2.2], [-67.6, 75.2, 4.5, 2], [-58, 76, 4.2, 1.9]]) trees.push(t);

  const obj = new THREE.Object3D();
  const many = (geo, m, list, set, shadow = true) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, m, list.length);
    list.forEach((e, i) => { obj.rotation.set(0, 0, 0); set(obj, e); obj.updateMatrix(); im.setMatrixAt(i, obj.matrix); });
    im.castShadow = shadow; im.receiveShadow = true; root.add(im);
  };
  const blob = (detail, seed) => {                                      // a lumpy crown, smooth-shaded
    const geo = new THREE.IcosahedronGeometry(1, detail), p = geo.attributes.position, n = geo.attributes.normal, seen = new Map(), r = seeded(seed);
    for (let i = 0; i < p.count; i++) {
      const v = [p.getX(i), p.getY(i), p.getZ(i)], key = v.map((x) => Math.round(x * 50)).join();
      if (!seen.has(key)) seen.set(key, 0.84 + r() * 0.28);
      const k = seen.get(key); p.setXYZ(i, v[0] * k, v[1] * k, v[2] * k); n.setXYZ(i, ...v);
    }
    return geo;
  };
  const crowns = [[], [], []], side = [[], [], []], trunks = [];
  trees.forEach(([u, w, h, r], i) => {
    const big = r > 2.8, s = crowns[big ? (i % 3 ? 1 : 0) : i % 3], ch = h * (big ? 0.4 : 0.34);
    trunks.push([u, w, h * 0.55, big ? 0.22 : 0.08]);
    s.push([u, h - ch * 1.05, w, r * 0.92, ch, r * 0.92, g() * 6]);
    for (let k = 0; k < (big ? 4 : 1); k++) {
      const q = k * 1.571 + g(), d = r * (big ? 0.55 : 0.35), e = r * (big ? 0.58 : 0.66);
      (big ? s : side[i % 3]).push([u + Math.cos(q) * d, h * (0.5 + g() * 0.16), w + Math.sin(q) * d, e, ch * 0.72, e, g() * 6]);
    }
  });
  const crown = blob(1, 41), setBlob = (o, [u, y, w, su, sy, sw, t]) => { o.position.set(u, y, -w); o.scale.set(su, sy, sw); o.rotation.y = t; };
  many(new THREE.CylinderGeometry(0.7, 1, 1, 5, 1, true), BARK, trunks, (o, [u, w, h, r]) => { o.position.set(u, h / 2, -w); o.scale.set(r, h, r); });
  const low = blob(0, 97);
  crowns.forEach((c, i) => { many(crown, LEAVES[i], c, setBlob); many(low, LEAVES[i], side[i], setBlob); });
  for (const [k, m] of [["green", LEAVES[0]], ["gold", GOLD]]) many(low, m, shrubs[k], (o, [u, w, r]) => { o.position.set(u, 0.22 + r * 0.5, -w); o.scale.set(r, r * 0.85, r); o.rotation.y = u * 7; }, false);
  many(low, STRAW, shrubs.grass, (o, [u, w, r]) => { o.position.set(u, 0.6, -w); o.scale.set(r * 0.7, 0.55, r * 0.7); o.rotation.y = u * 7; }, false);
  many(new THREE.CylinderGeometry(0.014, 0.014, 1, 3, 1, true), IRON, pickets, (o, [u, w, h]) => { o.position.set(u, h / 2 + 0.06, -w); o.scale.set(1, h - 0.1, 1); }, false);
  const paint = (e) => e[4] === LH;                                     // paint is flat: two triangles, not a box
  for (const [m, list] of parts) many(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m, list.filter(paint), (o, [u, y, w, su, sy, sw, t]) => { o.position.set(u, y + sy, -w); o.scale.set(su, 1, sw); o.rotation.y = t; }, false);
  for (const [m, list] of parts) many(new THREE.BoxGeometry(1, 1, 1), m, list.filter((e) => !paint(e)), (o, [u, y, w, su, sy, sw, t]) => { o.position.set(u, y + sy / 2, -w); o.scale.set(su, sy, sw); o.rotation.y = t; });
  root.userData.spaces = spaces;

  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }

  // ---- 5. the rooftop units (instanced) ----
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

  // ---- 6. signs: the January 2026 name, on the north and west walls of USG Arena's block ----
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
