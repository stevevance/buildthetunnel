// Woodlawn Central: the Apostolic Church of God's planned development round its church at 63rd St and Dorchester Ave in
// Woodlawn (6320 S Dorchester), about 8 acres of the church's parking lots and vacant lots in ten sub areas (A to J) on both
// sides of 63rd St, west of the Metra Electric. Gensler (architect) and Sherwood Design Engineers; zoning filed January
// 2026, approved by the Plan Commission in June 2026 and then the City Council; groundbreaking announced August 2026. For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js.
//
// What it draws (each part a named group, its userData.phase set, so phases can be toggled):
//   - Phase 1 (userData.phase = 1), sub area C, the wedge between Dorchester Ave and the Metra Electric from 63rd to 64th:
//     a site-wide 3-storey podium to 36 ft (retail and food along the streets in a glass storefront, masonry back of house
//     on the track side, two parking levels behind copper-toned metal fins), its amenity deck (paving, green roof strips, a
//     lawn, planters), and two 14-storey towers to 160 ft: the hotel (160 keys) across the north end, the residential slab
//     (104 homes; first reported as 231) on the track side, turned with the wedge. Each tower: an 18 ft amenity level in
//     a lighter curtain wall, glass-and-metal window walls 10 ft floor to floor on its long faces inside end pilasters, and a
//     20 ft mechanical screen on top (the hotel's copper, with a dark glass stair core; the residential's white). Canopies at
//     the two lobbies on Dorchester, and a pocket park at the south tip by 64th St.
//   - The later phases (userData.phase = 2: the documents give no order) as plain massing on their sub areas, from Gensler's
//     master-plan massing (June 2026): A, north of 63rd between Kenwood and Dorchester, about 400 homes with retail and
//     parking in five blocks, its two towers 240 ft; B, the theater (under 999 seats); D, the urban farm (a glass house);
//     E, ~120 homes; F, ~90 homes; G, ~190 homes; H, retail; I, ~90 senior homes, stepped.
//   - The church (sub area J, userData.phase = 0, existing: the plan keeps it): OpenStreetMap's footprint (way 183374137) as
//     5 m wings, and the sanctuary as an octagon with a faceted roof rising to its high point at the north-east.
//
// Where the numbers come from (model-library/woodlawn-central/woodlawn-central.md):
//   - The sub areas: the PD's sub-area plan (Chicago YIMBY, 2026-01, "site plans for phase one", by Sherwood Design
//     Engineers), scaled to OpenStreetMap's street centrelines (Kenwood x = -103, Dorchester x = 23-28, Kimbark x = -235,
//     63rd z = -118, 64th z = 82 in this file's frame; 0.582 m per sheet pixel across, 0.597 down), then snapped to the
//     street lines, taking 66 ft rights of way (80 ft on 63rd): measured, +-3 m.
//   - Phase 1: the PD elevations (levels: 2 at 18 ft, the deck at 36 ft, level 5 at 54 ft, 10 ft floors, 13 at 140 ft, the
//     screens' top at 160 ft), the roof plan (deck EL 36'-0", towers EL 160'-0") and the floor plans (Chicago YIMBY, 2026-06,
//     by Gensler), scaled the same way: the hotel 43 x 19 m, set back 2 m from 63rd; the residential slab 62 x 19 m, from
//     70 to 130 m south of 63rd, 3 m in from the track-side edge (+-3 m). Materials from the elevations' notes ("glass &
//     metal window wall with operable units", "aluminum curtain wall @ amenity", "metal panel rain screen @ parking levels",
//     "masonry wall @ BOH", "mechanical penthouse screen") and the news reports (glass, copper-toned metal panels and mesh,
//     white accent panels). The wedge's east edge runs about 13 m west of the Metra Electric's west track (OSM), so the
//     model stays west of the embankment's toe.
//   - The church: OSM's footprint; the 2022 Cook County LiDAR (ISGS DSM - DTM, two lines across it): wings 4-5 m, the
//     sanctuary's roof from about 9 m at the south-west to 17.6 m at the north-east; ground 178.4-180.4 m NAVD88.
//   Assumed: every later-phase block's footprint inside its sub area and its height (read off the massing views, +-20%,
//   except the 240 ft cap for the tallest, from Chicago YIMBY), all colors, the window-wall bay (4.5 m, three lites), the
//   fin spacing (0.9 m), the deck's layout, the lobby canopies, the pocket park, the octagon's size and its roof's apex.
//   Left out: anything outside the PD's sub areas (the streets, their sidewalks and street trees, the 63rd St viaduct and
//   station, which is model-library/station-63rd/station-63rd.js's), the church's parking lot (the city layer's ground), signs, people.
//
//   import * as THREE from "three";
//   import { buildWoodlawnCentral, woodlawnCentralSite } from "./woodlawn-central.js";
//   scene.add(buildWoodlawnCentral({ THREE }));
//   // a phase: group.getObjectByName("woodlawn-central-phase-1").visible = false, or traverse userData.phase
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront); pass { origin: WOODLAWN_CENTRAL_CENTRE } to build round the site. It needs a browser (or another DOM with
// <canvas>) for its textures. Counts (tools export, instances counted): 6,136 triangles, 20 materials, 49 meshes (3 instanced).
export const WOODLAWN_CENTRAL_CENTRE = [-87.5918, 41.7795];   // on Dorchester Ave between 63rd and 64th, by the church
const FILM_ORIGIN = [-87.620063, 41.863968];
const FT = 0.3048;
const GF = 18 * FT, DECK = 36 * FT, L5 = 54 * FT, L13 = 140 * FT, TOP = 160 * FT, FLOOR = 10 * FT;

// The sub areas, in metres round the centre (x east, z south)
const XW = (z) => 34 + (z + 106) * 4 / 178;          // Dorchester's east property line, 63rd to 64th
const XE = (z) => 84 - (z + 106) * 32 / 178;         // the wedge's east edge, ~13 m west of the Metra Electric's west track
const XA = (z) => 13 + (-119 - z) * 14 / 87;         // Dorchester's west property line north of 63rd (the street leans east)
const SUB_AREAS = {
  A: [[-93, -220], [-37, -220], [-37, -198], [XA(-198), -198], [XA(-130), -130], [-93, -130]],
  B: [[38, -168], [91, -168], [91, -130], [38, -130]],
  C: [[XW(-106), -106], [XE(-106), -106], [XE(72), 72], [XW(72), 72]],
  D: [[-93, 92], [-39, 92], [-39, 114], [-93, 114]],
  E: [[-159, 92], [-113, 92], [-113, 152], [-159, 152]],
  F: [[-225, 27], [-165, 27], [-165, 72], [-225, 72]],
  G: [[-163, -49], [-113, -49], [-113, 9], [-163, 9]],
  H: [[-150, -106], [-113, -106], [-113, -52], [-150, -52]],
  I: [[-162, -215], [-113, -215], [-113, -179], [-162, -179]],
  J: [[-93, -106], [15, -106], [15, 72], [-93, 72]],
};
// The later phases' blocks (assumed inside their sub areas): [name, sub area, use, ring or [x0, z0, x1, z1], y0, y1]
const LATER = [
  ["a-tower-west", "A", "residential (~400 homes in A)", [-90, -214, -68, -170], 0, 240 * FT],
  ["a-block-west", "A", "residential", [-90, -166, -62, -134], 0, 46],
  ["a-tower-north", "A", "residential", [-52, -196, -16, -162], 0, 240 * FT],
  ["a-block-middle", "A", "retail and parking", [-58, -158, -24, -134], 0, 34],
  ["a-block-corner", "A", "residential", [-18, -176, 11, -134], 0, 30],
  ["b-theater", "B", "theater (under 999 seats)", [41, -165, 86, -133], 0, 27],
  ["d-urban-farm", "D", "urban farm", [-90, 95, -42, 111], 0, 18],
  ["e-residential", "E", "residential (~120 homes)", [-157, 95, -115, 150], 0, 18],
  ["f-residential", "F", "residential (~90 homes)", [-222, 30, -167, 70], 0, 15],
  ["g-residential", "G", "residential (~190 homes)", [-161, -47, -115, 7], 0, 24],
  ["h-retail", "H", "retail", [-148, -104, -115, -54], 0, 14],
  ["i-senior-low", "I", "senior housing (~90 homes)", [-160, -213, -115, -181], 0, 14],
  ["i-senior-high", "I", "senior housing", [-160, -213, -137, -181], 14, 21],
];
// The church's footprint (OSM way 183374137), and its sanctuary
const CHURCH = [[-89.7, 69], [-89.9, 51], [-77.9, 39], [-91.1, 25.8], [-77.6, 11.2], [-78.3, -37.1], [-65, -51.1], [-59, -51.3],
  [-49.1, -51], [-32.3, -33.5], [-12.3, -33.9], [-11.9, -14.8], [-6.3, -8.8], [-5.9, 0.1], [-11.8, 5.9], [-11.6, 26.2], [15, 50.9],
  [-0.8, 67.6], [-33, 68.1], [-33.4, 54.4], [-41.2, 54.4], [-41.1, 68.2]];
const SANCTUARY = { cx: -45, cz: -4, rx: 27, rz: 21, wall: 9.5, apex: [-32, -18, 17.6] };

function offset(origin) {
  const c = Math.cos(origin[1] * Math.PI / 180);
  return [(WOODLAWN_CENTRAL_CENTRE[0] - origin[0]) * 111320 * c, (origin[1] - WOODLAWN_CENTRAL_CENTRE[1]) * 111070];
}

// the footprints that clear the city layer's buildings and trees: the ten sub areas, as closed flat [x, z, ...] rings
export function woodlawnCentralSite(origin = FILM_ORIGIN) {
  const [ox, oz] = offset(origin);
  return Object.values(SUB_AREAS).map((r) => { const o = []; for (const [x, z] of r) o.push(ox + x, oz + z); o.push(o[0], o[1]); return o; });
}

// a deterministic generator (mulberry32)
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// geometry accumulators: positions, normals, uvs, merged into one mesh per material per group
class Acc {
  constructor() { this.p = []; this.n = []; this.u = []; }
  tri(a, b, c, ua, ub, uc, want) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    if (want && n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; n = n.map((v) => -v); }
    this.p.push(...a, ...b, ...c); this.n.push(...n, ...n, ...n); this.u.push(...ua, ...ub, ...uc);
  }
  quad(a, b, c, d, ua, ub, uc, ud, want) { this.tri(a, b, c, ua, ub, uc, want); this.tri(a, c, d, ua, uc, ud, want); }
  mesh(THREE, mat, name) {
    if (!this.p.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2));
    const m = new THREE.Mesh(g, mat); m.name = name; m.castShadow = m.receiveShadow = true; return m;
  }
}
const signedArea = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const [x0, z0] = r[i], [x1, z1] = r[(i + 1) % r.length]; s += x0 * z1 - x1 * z0; } return s; };
const rect = ([x0, z0, x1, z1]) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
// an oriented rectangle: centre, unit vector along, length, depth; edges 0 and 2 are the long sides
function orect(cx, cz, ax, az, L, D) {
  const bx = -az, bz = ax, h = L / 2, d = D / 2;
  return [[cx - ax * h - bx * d, cz - az * h - bz * d], [cx + ax * h - bx * d, cz + az * h - bz * d], [cx + ax * h + bx * d, cz + az * h + bz * d], [cx - ax * h + bx * d, cz - az * h + bz * d]];
}
// grow (or shrink, d < 0) a convex ring outward by d metres
function grow(r, d) {
  const s = Math.sign(signedArea(r)), n = r.length, out = [];
  const nrm = (i) => { const [x0, z0] = r[i], [x1, z1] = r[(i + 1) % n], l = Math.hypot(x1 - x0, z1 - z0); return [s * (z1 - z0) / l, -s * (x1 - x0) / l]; };
  for (let i = 0; i < n; i++) {
    const a = nrm((i - 1 + n) % n), b = nrm(i), m = [a[0] + b[0], a[1] + b[1]], k = d / (1 + a[0] * b[0] + a[1] * b[1]);
    out.push([r[i][0] + m[0] * k, r[i][1] + m[1] * k]);
  }
  return out;
}
// walls round a ring from y0 to y1, each edge into wallAcc(i); uvs in metres over the tile size [tw, th], v from vy
function walls(r, y0, y1, wallAcc, tw, th, vy = 0) {
  const s = Math.sign(signedArea(r)), n = r.length;
  for (let i = 0; i < n; i++) {
    const acc = wallAcc(i); if (!acc) continue;
    const [x0, z0] = r[i], [x1, z1] = r[(i + 1) % n], len = Math.hypot(x1 - x0, z1 - z0);
    const want = [s * (z1 - z0) / len, 0, -s * (x1 - x0) / len];
    const v0 = (y0 - vy) / th, v1 = (y1 - vy) / th, u1 = len / tw;
    acc.quad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [0, v0], [u1, v0], [u1, v1], [0, v1], want);
  }
}
// a flat cap over a ring at height y, facing up (or down)
function cap(THREE, r, y, acc, tile = 4, down = false) {
  const pts = r.map(([x, z]) => new THREE.Vector2(x, z));
  for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts, [])) {
    const P = (i) => [r[i][0], y, r[i][1]], U = (i) => [r[i][0] / tile, r[i][1] / tile];
    acc.tri(P(a), P(b), P(c), U(a), U(b), U(c), [0, down ? -1 : 1, 0]);
  }
}
function prism(THREE, r, y0, y1, wallAcc, topAcc, tw, th, vy = 0) {
  walls(r, y0, y1, typeof wallAcc === "function" ? wallAcc : () => wallAcc, tw, th, vy);
  if (topAcc) cap(THREE, r, y1, topAcc);
}

// canvas textures, repeating, at most 512 px
function tex(THREE, w, h, draw) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function materials(THREE) {
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...o });
  // the towers' window wall: one bay (4.5 m, three lites) by one floor (10 ft); a spandrel at the slab, one operable unit
  const window = tex(THREE, 384, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7f97a6"); gr.addColorStop(1, "#4d6372"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#59707f"; g.fillRect(w / 3 + 6, h * 0.5, w / 3 - 12, h * 0.32);                      // the operable unit
    g.fillStyle = "#3a3f44"; g.fillRect(0, h * 0.82, w, h * 0.18);                                     // spandrel at the slab
    g.fillStyle = "#cfd0cb"; g.fillRect(0, h * 0.82, w, 4); g.fillRect(0, h - 3, w, 3);
    for (const x of [0, w / 3, 2 * w / 3]) g.fillRect(x - 3, 0, 6, h);                                // mullions
    g.fillRect(0, h * 0.18, w, 3);                                                                     // the transom
  });
  // copper-toned metal fins with dark gaps (the parking levels' rain screen, the towers' ends and screens): 1.2 m by 2.74 m
  const fins = tex(THREE, 256, 256, (g, w, h) => {
    g.fillStyle = "#5e3c29"; g.fillRect(0, 0, w, h);
    const cols = ["#c27b4c", "#d38c5c", "#b26d42", "#c98252"];
    for (let i = 0; i < 4; i++) { g.fillStyle = cols[i]; g.fillRect(i * w / 4 + 6, 0, w / 4 - 12, h); }
    g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, h - 4, w, 4);
  });
  // the ground floor's storefront: 6 m by 5.5 m, mullions every 1.5 m, a transom, a copper fascia
  const store = tex(THREE, 512, 512, (g, w, h) => {
    g.fillStyle = "#43535e"; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, h * 0.4, 0, h); gr.addColorStop(0, "rgba(160,130,90,0)"); gr.addColorStop(1, "rgba(170,140,95,0.45)"); g.fillStyle = gr; g.fillRect(0, h * 0.13, w, h * 0.87);
    g.fillStyle = "#9c5a34"; g.fillRect(0, 0, w, h * 0.13);
    g.fillStyle = "#a3a8aa"; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4 - 4, h * 0.13, 8, h); g.fillRect(0, h * 0.24, w, 6); g.fillRect(0, h - 10, w, 10);
  });
  // the amenity level's curtain wall: 3 m by 5.5 m
  const amenity = tex(THREE, 256, 256, (g, w, h) => {
    g.fillStyle = "#93aab6"; g.fillRect(0, 0, w, h); g.fillStyle = "#d9dbd8"; g.fillRect(0, 0, 6, h); g.fillRect(w / 2 - 3, 0, 6, h); g.fillRect(0, h * 0.3, w, 4); g.fillRect(0, h - 6, w, 6);
  });
  // the later phases' massing: pale, with faint floors and windows, 6 m by 3.3 m
  const mass = tex(THREE, 256, 128, (g, w, h) => {
    g.fillStyle = "#e9e5dd"; g.fillRect(0, 0, w, h); g.fillStyle = "#d6d4ce";
    for (const x of [0.08, 0.58]) g.fillRect(x * w, h * 0.22, 0.34 * w, h * 0.55);
    g.fillStyle = "#d2cdc3"; g.fillRect(0, h - 4, w, 4);
  });
  // the urban farm's glass house: 1.6 m panes
  const glasshouse = tex(THREE, 128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#c7ddd0"); gr.addColorStop(1, "#9dbfa8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f2f4f0"; g.fillRect(0, 0, 5, h); g.fillRect(0, 0, w, 5);
  });
  return {
    window: std({ map: window, roughness: 0.25, metalness: 0.35 }),
    fins: std({ map: fins, roughness: 0.55, metalness: 0.45 }),
    store: std({ map: store, roughness: 0.3, metalness: 0.2 }),
    amenity: std({ map: amenity, roughness: 0.25, metalness: 0.3 }),
    masonry: std({ color: 0x4f4a47, roughness: 0.9 }),
    copper: std({ color: 0xa35f37, roughness: 0.5, metalness: 0.5 }),
    white: std({ color: 0xecebe6, roughness: 0.6 }),
    darkGlass: std({ color: 0x1f272d, roughness: 0.2, metalness: 0.4 }),
    deck: std({ color: 0xd9c3a5, roughness: 0.9 }),
    green: std({ color: 0x6f8f4e, roughness: 1 }),
    lawn: std({ color: 0x7ea055, roughness: 1 }),
    roof: std({ color: 0x8a8984, roughness: 0.9 }),
    mass: std({ map: mass, roughness: 0.85 }),
    massRoof: std({ color: 0xd9d6cf, roughness: 0.9 }),
    glasshouse: std({ map: glasshouse, roughness: 0.2, metalness: 0.1 }),
    brick: std({ color: 0x8a5a44, roughness: 0.9 }),
    churchRoof: std({ color: 0x6b4b3a, roughness: 0.6, metalness: 0.3 }),
    trunk: std({ color: 0x5a4634 }),
    leaves: std({ color: 0x5f7f3e, roughness: 1 }),
    finBlade: std({ color: 0xc27b4c, roughness: 0.5, metalness: 0.5 }),
  };
}

// trees as two instanced meshes (trunks and crowns), from [x, y, z, height]
function trees(THREE, M, list, name) {
  const trunkG = new THREE.CylinderGeometry(0.12, 0.18, 1, 5); trunkG.translate(0, 0.5, 0);
  const crownG = new THREE.IcosahedronGeometry(1, 0);
  const trunks = new THREE.InstancedMesh(trunkG, M.trunk, list.length), crowns = new THREE.InstancedMesh(crownG, M.leaves, list.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  list.forEach(([x, y, z, h], i) => {
    trunks.setMatrixAt(i, m.compose(p.set(x, y, z), q, s.set(1, h * 0.45, 1)));
    const r = h * 0.32; crowns.setMatrixAt(i, m.compose(p.set(x, y + h * 0.62, z), q, s.set(r, r * 1.1, r)));
  });
  trunks.name = `${name}-trunks`; crowns.name = `${name}-crowns`; crowns.castShadow = true;
  const g = new THREE.Group(); g.name = name; g.add(trunks, crowns); return g;
}

function phase1(THREE, M) {
  const A = {}; const acc = (k) => (A[k] ??= new Acc());
  const group = new THREE.Group(); group.name = "woodlawn-central-phase-1";
  // the podium, to 36 ft, over the wedge but for the pocket park at the south tip
  const S = 62, pod = [[XW(-106), -106], [XE(-106), -106], [XE(S), S], [XW(S), S]];   // edges: 63rd, the tracks, the south end, Dorchester
  walls(pod, 0, GF, (i) => acc(i === 1 ? "masonry" : "store"), 6, GF);
  walls(pod, GF, DECK, () => acc("fins"), 1.2, (DECK - GF) / 2, GF);
  cap(THREE, pod, DECK, acc("deck"));
  walls(grow(pod, 0.15), DECK, DECK + 1.1, () => acc("copper"), 4, 4);                // the deck's parapet
  // the fins over the parking levels: blades every 0.9 m, 0.3 m out from the screen
  const fin = new THREE.BoxGeometry(0.12, DECK - GF - 0.3, 0.4), spots = [];
  const sA = Math.sign(signedArea(pod));
  for (let i = 0; i < 4; i++) {
    const [x0, z0] = pod[i], [x1, z1] = pod[(i + 1) % 4], len = Math.hypot(x1 - x0, z1 - z0), nx = sA * (z1 - z0) / len, nz = -sA * (x1 - x0) / len;
    for (let t = 0.6; t < len - 0.5; t += 0.9) spots.push([x0 + (x1 - x0) * t / len + nx * 0.3, z0 + (z1 - z0) * t / len + nz * 0.3, Math.atan2(x1 - x0, z1 - z0)]);
  }
  const blades = new THREE.InstancedMesh(fin, M.finBlade, spots.length); blades.name = "phase-1-podium-fins";
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  spots.forEach(([x, z, a], i) => blades.setMatrixAt(i, m4.compose(new THREE.Vector3(x, (GF + DECK) / 2, z), q.setFromAxisAngle(up, a + Math.PI / 2), one)));
  group.add(blades);
  // the deck: green roof along Dorchester, a lawn between the towers, a green triangle at the south end
  cap(THREE, [[XW(-80) + 0.4, -80], [XW(-80) + 4.4, -80], [XW(58) + 4.4, 58], [XW(58) + 0.4, 58]], DECK + 0.12, acc("green"));
  cap(THREE, rect([44, -74, 60, -50]), DECK + 0.12, acc("lawn"));
  cap(THREE, [[XW(40) + 6, 40], [XE(40) - 1, 40], [XE(58) - 1, 58], [XW(58) + 6, 58]], DECK + 0.12, acc("green"));
  // the towers
  const tower = (name, ring, frame, ends, core) => {
    const t = new THREE.Group(); t.name = name; t.userData = { phase: 1, subArea: "C", height_ft: 160 };
    const B = {}; const b = (k) => (B[k] ??= new Acc());
    prism(THREE, grow(ring, -0.8), DECK, L5, () => b("amenity"), null, 3, L5 - DECK, DECK);
    walls(ring, L5, L13, (i) => b(i % 2 === 0 ? "window" : ends), 4.5, FLOOR, L5);
    const screen = grow(ring, 0.3);
    walls(screen, L13, TOP, () => b(frame === "copper" ? "fins" : "white"), 1.2, (TOP - L13) / 2, L13);
    cap(THREE, screen, TOP, b(frame === "copper" ? "copper" : "white"));
    cap(THREE, grow(ring, -0.6), TOP + 0.05, b("green"));
    // end pilasters on the long faces, proud of the glass
    for (const e of [0, 2]) {
      const [x0, z0] = ring[e], [x1, z1] = ring[e + 1], len = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / len, uz = (z1 - z0) / len;
      const sR = Math.sign(signedArea(ring)), nx = sR * uz, nz = -sR * ux;
      for (const [s0, s1] of [[0, 1.8], [len - 1.8, len]]) {
        const p = (s, o) => [x0 + ux * s + nx * o, z0 + uz * s + nz * o];
        prism(THREE, [p(s0, -0.1), p(s1, -0.1), p(s1, 0.4), p(s0, 0.4)], L5, L13, () => b(frame), null, 2, 2);
      }
    }
    if (core) {   // the hotel's stair core: a dark glass strip up its west and east ends
      for (const e of [1, 3]) {
        const [x0, z0] = ring[e], [x1, z1] = ring[(e + 1) % 4], len = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / len, uz = (z1 - z0) / len;
        const sR = Math.sign(signedArea(ring)), nx = sR * uz, nz = -sR * ux, p = (s, o) => [x0 + ux * s + nx * o, z0 + uz * s + nz * o];
        prism(THREE, [p(len * 0.62, -0.1), p(len * 0.82, -0.1), p(len * 0.82, 0.35), p(len * 0.62, 0.35)], DECK, TOP, () => b("darkGlass"), b("darkGlass"), 2, 2);
      }
    }
    for (const [k, a] of Object.entries(B)) { const mesh = a.mesh(THREE, M[k], `${name}-${k}`); if (mesh) t.add(mesh); }
    return t;
  };
  const hotel = tower("phase-1-hotel-tower", orect(57.5, -94.5, 1, 0, 43, 19), "copper", "fins", true);
  hotel.userData.use = "hotel, 160 keys";
  const ax = -0.177, az = 0.984;   // along the wedge's east edge
  const resi = tower("phase-1-residential-tower", orect(53.5, -6, ax, az, 62, 19), "white", "white", false);
  resi.userData.use = "residential, 104 homes";
  // canopies at the hotel's and the residences' lobbies on Dorchester
  for (const z of [-92, 6]) prism(THREE, rect([XW(z) - 2.6, z - 5, XW(z), z + 5]), 4.3, 4.6, () => acc("copper"), acc("copper"), 2, 2);
  // the pocket park at the south tip
  cap(THREE, [[XW(S), S], [XE(S), S], [XE(72), 72], [XW(72), 72]], 0.08, acc("lawn"));
  const r = rng(6320), list = [];
  for (const [x, z] of [[XW(65) + 3, 65], [XW(68) + 8, 68.5], [XE(64) - 3, 64.5]]) list.push([x, 0, z, 6 + r() * 2]);
  for (let i = 0; i < 6; i++) list.push([i < 3 ? 45 : 59, DECK + 0.1, -72 + (i % 3) * 10, 3.5 + r() * 1.5]);   // planters by the lawn
  group.add(trees(THREE, M, list, "phase-1-trees"));
  for (const [k, a] of Object.entries(A)) { const mesh = a.mesh(THREE, M[k], `phase-1-podium-${k}`); if (mesh) group.add(mesh); }
  group.add(hotel, resi);
  group.userData = { phase: 1, subArea: "C", use: "podium (retail 26,500 sq ft, ~300 parking), hotel, residential" };
  return group;
}

function laterPhases(THREE, M) {
  const group = new THREE.Group(); group.name = "woodlawn-central-later-phases";
  for (const [name, sub, use, box, y0, y1] of LATER) {
    const b = new THREE.Group(); b.name = `later-${name}`; b.userData = { phase: 2, subArea: sub, use, height_m: +y1.toFixed(1) };
    const glass = sub === "D", w = new Acc(), t = new Acc();
    prism(THREE, rect(box), y0, y1, w, t, glass ? 1.6 : 6, glass ? 1.6 : 3.3);
    b.add(w.mesh(THREE, glass ? M.glasshouse : M.mass, `later-${name}-walls`), t.mesh(THREE, glass ? M.glasshouse : M.massRoof, `later-${name}-roof`));
    group.add(b);
  }
  group.userData = { phase: 2, note: "the later phases, as massing; the documents give no order" };
  return group;
}

function church(THREE, M) {
  const g = new THREE.Group(); g.name = "apostolic-church-of-god"; g.userData = { phase: 0, existing: true, subArea: "J" };
  const brick = new Acc(), roof = new Acc(), top = new Acc();
  prism(THREE, CHURCH, 0, 5, brick, top, 4, 4);
  const { cx, cz, rx, rz, wall, apex } = SANCTUARY, oct = [];
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) * Math.PI / 4; oct.push([cx + rx * Math.cos(a), cz + rz * Math.sin(a)]); }
  walls(oct, 0, wall, () => brick, 4, 4);
  for (let i = 0; i < 8; i++) {
    const [x0, z0] = oct[i], [x1, z1] = oct[(i + 1) % 8];
    roof.tri([x0, wall, z0], [x1, wall, z1], [apex[0], apex[2], apex[1]], [0, 0], [1, 0], [0.5, 1], [0, 1, 0]);
  }
  g.add(brick.mesh(THREE, M.brick, "church-walls"), top.mesh(THREE, M.roof, "church-flat-roofs"), roof.mesh(THREE, M.churchRoof, "church-sanctuary-roof"));
  return g;
}

export function buildWoodlawnCentral({ THREE, origin = FILM_ORIGIN } = {}) {
  const M = materials(THREE);
  const root = new THREE.Group(); root.name = "woodlawn-central";
  const [ox, oz] = offset(origin); root.position.set(ox, 0, oz);
  root.add(phase1(THREE, M), laterPhases(THREE, M), church(THREE, M));
  root.userData = { centre: WOODLAWN_CENTRAL_CENTRE, phases: { 0: "existing church", 1: "phase 1 (sub area C)", 2: "later phases (massing)" } };
  return root;
}
