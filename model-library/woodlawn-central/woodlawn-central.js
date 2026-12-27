// Woodlawn Central: the Apostolic Church of God's planned development round its church at 63rd St and Dorchester Ave in
// Woodlawn (6320 S Dorchester), about 8 acres of the church's parking lots and vacant lots in ten sub areas (A to J) on both
// sides of 63rd St, west of the Metra Electric. Gensler (architect) and Sherwood Design Engineers; zoning filed January
// 2026, approved by the Plan Commission in June 2026 and then the City Council; groundbreaking announced August 2026. For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js.
//
// What it draws (each part a named group, its userData.phase set, so phases can be toggled):
//   - Phase 1 (userData.phase = 1), sub area C, the wedge between Dorchester Ave and the Metra Electric from 63rd to 64th (refined 2026-12-27
//     from Gensler's June 2026 elevations, plans and renderings): shops 16 ft high in glass set back under two parking levels of folded copper
//     panels and slit windows, masonry on the track side; the deck at 36 ft with the plan's beds and lawn; the hotel (160 keys), a front bar on
//     63rd and a shorter one behind, with windows and folded panels that swap sides floor by floor; the residences (104 homes), a pale grid of
//     glass and copper turned with the tracks. Each tower stands on columns over a glass amenity floor, has eight floors of rooms to 140 ft and a
//     copper penthouse to 160 ft between two glass-ended stairs. A plaza at the south tip, and the plans' street trees.
//   - The later phases (userData.phase = 2: the documents give no order) on their sub areas, from Gensler's
//     master-plan massing (June 2026): A, north of 63rd between Kenwood and Dorchester, about 400 homes with retail and
//     parking in five blocks, its two towers 240 ft; B, the theater (under 999 seats); D, the urban farm (a glass house);
//     E, ~120 homes; F, ~90 homes; G, ~190 homes; H, retail; I, ~90 senior homes, stepped.
//   - The church (sub area J, userData.phase = 0, existing: the plan keeps it): model-library/apostolic-church-of-god.
//
// Where the numbers come from (model-library/woodlawn-central/woodlawn-central.md):
//   - The sub areas: the PD's sub-area plan (Chicago YIMBY, 2026-01, "site plans for phase one", by Sherwood Design
//     Engineers), scaled to OpenStreetMap's street centrelines (Kenwood x = -103, Dorchester x = 23-28, Kimbark x = -235,
//     63rd z = -118, 64th z = 82 in this file's frame; 0.582 m per sheet pixel across, 0.597 down), then snapped to the
//     street lines, taking 66 ft rights of way (80 ft on 63rd): measured, +-3 m.
//   - Phase 1: the elevations' levels (shops 16 ft, parking at 16 and 26, the deck 36, rooms from 54 by tens to 124, roof 140, penthouse 160) and
//     the plans, scaled at 0.1373 m per pixel of the 1,572 px wide sheet from the 63rd and 64th St property lines (+-0.5 m): the hotel 46.4 m
//     long, the residences 62 x 21.3 m, the stairs and spines, the podium's two notches on Dorchester, the deck's beds. The bays, the uses along
//     Dorchester and the materials are the west elevation's; the colors are the renderings'.
//   Assumed: every later-phase block's footprint inside its sub area and its height (read off the massing views, +-20%,
//   except the 240 ft cap for the tallest, from Chicago YIMBY), which
//   rooms have a pale folded bay, the panels' depths (0.45 m), the planting and tables, everything on the later phases' fronts
//   and roofs (Gensler shows plain blocks).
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
// <canvas>) for its textures. Counts: 64,519 triangles, 31 materials (the church included).
import { buildApostolicChurchOfGod } from "../apostolic-church-of-god/apostolic-church-of-god.js";
export const WOODLAWN_CENTRAL_CENTRE = [-87.5918, 41.7795];   // on Dorchester Ave between 63rd and 64th, by the church
const FILM_ORIGIN = [-87.620063, 41.863968];
const FT = 0.3048;
const GF = 16 * FT, L3 = 26 * FT, DECK = 36 * FT, L5 = 54 * FT, L13 = 140 * FT, TOP = 160 * FT;   // the elevations' levels
const FLOORS = [54, 64, 74, 84, 94, 104, 114, 124, 137.5].map((v) => v * FT);                       // the towers' eight room floors, and the fascia over them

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
  ["i-senior-high", "I", "senior housing", [-159.4, -212.4, -137, -181.6], 14, 21],
];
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
  // the urban farm's glass house: 1.6 m panes
  const glasshouse = tex(THREE, 128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#c7ddd0"); gr.addColorStop(1, "#9dbfa8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f2f4f0"; g.fillRect(0, 0, 5, h); g.fillRect(0, 0, w, 5);
  });
  return {
    metal: std({ vertexColors: true, roughness: 0.62, metalness: 0.08 }),
    glass: std({ vertexColors: true, roughness: 0.18, metalness: 0.3 }),
    pale: std({ vertexColors: true, roughness: 0.35, metalness: 0.1 }),
    matte: std({ vertexColors: true, roughness: 0.92 }),
    glasshouse: std({ map: glasshouse, roughness: 0.2, metalness: 0.1 }),
    trunk: std({ color: 0x5a4634 }),
    leaves: std({ color: 0xffffff, roughness: 1 }),
    shrub: std({ color: 0xffffff, roughness: 1 }),
  };
}

// trees as two instanced meshes (trunks and crowns), from [x, y, z, height]
function trees(THREE, M, list, name) {
  const trunkG = new THREE.CylinderGeometry(0.12, 0.18, 1, 5); trunkG.translate(0, 0.5, 0);
  const crownG = new THREE.IcosahedronGeometry(1, 1), CL = [[0, 0.66, 0, 0.27], [0.17, 0.56, 0.08, 0.2], [-0.15, 0.58, 0.12, 0.2], [0.02, 0.52, -0.17, 0.19]], C = new THREE.Color();
  const trunks = new THREE.InstancedMesh(trunkG, M.trunk, list.length), crowns = new THREE.InstancedMesh(crownG, M.leaves, list.length * CL.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  list.forEach(([x, y, z, h], i) => {
    trunks.setMatrixAt(i, m.compose(p.set(x, y, z), q.identity(), s.set(1, h * 0.55, 1)));
    CL.forEach(([dx, dy, dz, k], j) => { const a = i * 2.4, c = Math.cos(a), n = Math.sin(a), R = h * k; crowns.setMatrixAt(i * CL.length + j, m.compose(p.set(x + h * (dx * c - dz * n), y + h * dy, z + h * (dx * n + dz * c)), q.setFromAxisAngle(Y, a + j), s.set(R, R * 0.92, R))); crowns.setColorAt(i * CL.length + j, C.setHSL(0.25 + 0.02 * Math.sin(i * 7 + j), 0.42, 0.17 + 0.03 * Math.sin(i * 3 + j * 2))); });
  });
  trunks.name = `${name}-trunks`; crowns.name = `${name}-crowns`; crowns.castShadow = crowns.receiveShadow = trunks.castShadow = true;
  const g = new THREE.Group(); g.name = name; g.add(trunks, crowns); return g;
}

// a batch of coloured quads: everything on phase 1 is a few of these, coloured per vertex, so that it needs only a few materials
class Paint {
  constructor(THREE) { this.p = []; this.n = []; this.c = []; this.C = new THREE.Color(); }
  quad(a, b, c, d, want, col, col2 = col) {       // a and b the lower edge (col), c and d the upper (col2)
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map((k) => k / l);
    const flip = n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0; if (flip) n = n.map((k) => -k);
    const A = this.C.set(col).toArray(), B = this.C.set(col2).toArray(), V = [[a, A], [b, A], [c, B], [d, B]];
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { this.p.push(...V[i][0]); this.n.push(...n); this.c.push(...V[i][1]); }
  }
  cap(THREE, r, y, col, up = 1) { for (const t of THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), [])) { const [a, b, c] = t.map((i) => [r[i][0], y, r[i][1]]); this.tri(a, b, c, [0, up, 0], col); } }
  tri(a, b, c, n, col) {
    const cr = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), C = this.C.set(col).toArray();
    for (const v of cr * n[1] < 0 ? [a, c, b] : [a, b, c]) { this.p.push(...v); this.n.push(...n); this.c.push(...C); }
  }
  mesh(THREE, mat, name) {
    const g = new THREE.BufferGeometry(); for (const [k, a] of [["position", this.p], ["normal", this.n], ["color", this.c]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, 3));
    const m = new THREE.Mesh(g, mat); m.name = name; m.castShadow = m.receiveShadow = true; return m;
  }
}
// one wall of a ring: P(s, o, y) is the point s metres along it, o metres out from it, at height y
function face(r, i) {
  const s = Math.sign(signedArea(r)), [x0, z0] = r[i], [x1, z1] = r[(i + 1) % r.length], len = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / len, uz = (z1 - z0) / len, nx = s * uz, nz = -s * ux;
  return { len, n: [nx, 0, nz], u: [ux, 0, uz], P: (a, o, y) => [x0 + ux * a + nx * o, y, z0 + uz * a + nz * o] };
}
// a panel on a wall from s0 (o0 out) to s1 (o1 out): flat when they're the same, folded when not
const panel = (b, F, s0, o0, s1, o1, y0, y1, col, col2) => b.quad(F.P(s0, o0, y0), F.P(s1, o1, y0), F.P(s1, o1, y1), F.P(s0, o0, y1), F.n, col, col2);
// the side of a fold, at s, between o0 and o1, facing along the wall (dir 1) or back (-1)
const side = (b, F, s, o0, o1, y0, y1, dir, col) => b.quad(F.P(s, o0, y0), F.P(s, o1, y0), F.P(s, o1, y1), F.P(s, o0, y1), F.u.map((k) => k * dir), col);
// a bar on a wall, five faces: its front, its two ends, its top and its underside
function bar(b, F, s0, s1, o0, o1, y0, y1, col) {
  panel(b, F, s0, o1, s1, o1, y0, y1, col); side(b, F, s0, o0, o1, y0, y1, -1, col); side(b, F, s1, o0, o1, y0, y1, 1, col);
  b.quad(F.P(s0, o0, y1), F.P(s1, o0, y1), F.P(s1, o1, y1), F.P(s0, o1, y1), [0, 1, 0], col); b.quad(F.P(s0, o0, y0), F.P(s1, o0, y0), F.P(s1, o1, y0), F.P(s0, o1, y0), [0, -1, 0], col);
}
const COPPER = { flat: 0xbd7a58, light: 0xd79f79, deep: 0xa2684c, ledge: 0x935c43, column: 0x614038, top: 0xcd9670 }, PALE = { face: 0xe9e4d9, shade: 0xd6d0c4, wood: 0xcf9f6c };
const mixHex = (a, b, k) => { let o = 0; for (const s of [16, 8, 0]) o |= Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k) << s; return o; };

function phase1(THREE, M) {
  const group = new THREE.Group(); group.name = "woodlawn-central-phase-1"; group.userData = { phase: 1, subArea: "C", use: "podium (retail 26,500 sq ft, ~300 parking), hotel, residential" };
  const r = rng(6320), pick = (a) => a[Math.floor(r() * a.length)];
  const G = (px, py, e) => { const z = -106 + (px - 130) * 0.1373; return [e !== undefined ? XE(z) - e : XW(z) + (1202 - py) * 0.1373, z]; };   // a point on the amenity plan (its pixels), or e metres in from the track-side edge
  const parts = (name, meta) => { const g = new THREE.Group(), b = { metal: new Paint(THREE), glass: new Paint(THREE), matte: new Paint(THREE) }; g.name = name; g.userData = { phase: 1, subArea: "C", ...meta }; return { ...b, g, done() { for (const k in b) if (b[k].p.length) g.add(b[k].mesh(THREE, M[k], name + "-" + k)); group.add(g); } }; };
  // a pane, the sky in its upper part, with the operable unit's bars
  const pane = (T, F, s0, s1, o, y0, y1, bars = true) => {
    const k = r(), lo = mixHex(0x4a6271, 0x6b8494, k), hi = mixHex(0x7f9db1, 0xa3bdcb, r()); panel(T.glass, F, s0, o, s1, o, y0, y1, lo, hi); if (!bars) return;
    const w = s1 - s0, m = s0 + w * (k < 0.5 ? 0.36 : 0.64); panel(T.metal, F, m - 0.04, o + 0.05, m + 0.04, o + 0.05, y0, y1, 0x3c4246); const [a, c] = k < 0.5 ? [s0, m - 0.04] : [m + 0.04, s1]; panel(T.metal, F, a, o + 0.05, c, o + 0.05, y0 + 0.85, y0 + 0.93, 0x3c4246);
  };
  // a row of the podium's folded copper panels: a flat, a fold back to the wall, and a slit of glass; every other bay turned round
  const folds = (T, F, y0, y1, s0, s1, bay, turn) => {
    const n = Math.max(1, Math.round((s1 - s0) / bay)), w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * w, at = (k) => turn ? a + w * (1 - k) : a + w * k, tone = mixHex(COPPER.deep, COPPER.light, 0.25 + 0.5 * r()), f = 0.42 + 0.12 * r(), g = 0.84, d = turn ? -1 : 1;
      const P = (k0, o0, k1, o1, col, b = T.metal) => { const [u, v, p, q] = turn ? [at(k1), at(k0), o1, o0] : [at(k0), at(k1), o0, o1]; panel(b, F, u, p, v, q, y0, y1, col); };
      P(0, 0.45, f, 0.45, tone); P(f, 0.45, g, 0.04, mixHex(tone, 0x6a4030, 0.16)); P(g, 0.04, 1, 0.04, r() < 0.8 ? 0x4b6373 : 0x7f9caf, T.glass);
      side(T.metal, F, at(0), 0.04, 0.45, y0, y1, -d, COPPER.deep); side(T.metal, F, at(1), 0.04, 0.45, y0, y1, -d, COPPER.deep);
    }
  };
  // a corner closed between two walls whose panels stand proud of it: two faces, out to o
  const corner = (b, ring, i, o, y0, y1, col) => { const A = face(ring, (i + ring.length - 1) % ring.length), F = face(ring, i); panel(b, A, A.len - 0.12, o, A.len + o, o, y0, y1, col); panel(b, F, -o, o, 0.12, o, y0, y1, col); };
  const ledge = (b, ring, y, h, out, col, skip = []) => ring.forEach((_, i) => { if (skip.includes(i)) return; const F = face(ring, i), e = (i % 3) * 0.012; bar(b, F, -out + e, F.len + out - e, -0.05, out - e, y - e, y + h + e, col); });
  const storefront = (T, F, s0, s1, o, y0, y1, frame = 0x2c3033) => {
    const n = Math.max(1, Math.round((s1 - s0) / 1.55)), w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) { panel(T.glass, F, s0 + i * w, o, s0 + (i + 1) * w, o, y0, y1, mixHex(0x8f7a5c, 0x5d6a70, r()), mixHex(0x4c626f, 0x6d8696, r())); panel(T.metal, F, s0 + i * w - 0.05, o + 0.07, s0 + i * w + 0.05, o + 0.07, y0, y1, frame); }
    panel(T.metal, F, s1 - 0.1, o + 0.07, s1, o + 0.07, y0, y1, frame); panel(T.metal, F, s0, o + 0.1, s1, o + 0.1, y0 + (y1 - y0) * 0.68, y0 + (y1 - y0) * 0.68 + 0.1, frame); panel(T.metal, F, s0, o + 0.1, s1, o + 0.1, y0, y0 + 0.18, frame);
  };

  /* ---- the podium: shops under two floors of parking behind folded copper, over the whole wedge but the plaza at its south tip ---- */
  const pod = [[XW(-106), -106], [XE(-106), -106], [XE(58.3) + 0.2, 58.3], [XW(55), 55], G(1066, 1158), G(1060, 1202), G(922, 1202), G(738, 1168), G(735, 1202)];   // edges: 63rd, the tracks, the south end, then Dorchester with its two notches
  {
    const T = parts("phase-1-podium", { use: "retail, food market, lobbies, ~300 parking" });
    pod.forEach((_, i) => { const F = face(pod, i); if (F.len < 9) { for (const [a, b] of [[GF, L3], [L3, DECK]]) panel(T.metal, F, 0, 0.4, F.len, 0.4, a, b, COPPER.flat); return; } folds(T, F, GF + 0.25, L3 - 0.05, 0, F.len, 3.7, false); folds(T, F, L3 + 0.2, DECK - 0.1, 0, F.len, 3.35, true); });
    pod.forEach(([x, z], i) => corner(T.metal, pod, i, 0.45, GF, DECK, COPPER.flat));
    ledge(T.metal, pod, GF, 0.28, 0.62, COPPER.ledge); ledge(T.metal, pod, L3 - 0.08, 0.26, 0.6, COPPER.ledge); ledge(T.metal, pod, DECK - 0.12, 0.5, 0.62, COPPER.ledge);
    T.matte.cap(THREE, grow(pod, 0.3), GF + 0.02, PALE.shade, -1);
    // the ground floor. 63rd St: glass, 0.8 m under the parking; the hotel's corner is cut back 4.5 m behind columns
    const zc = -86.4, line = (a, b) => face([a, b, [70, 0]], 0);
    storefront(T, line([XW(-105) + 4.5, -105.2], [XE(-105) - 0.8, -105.2]), 0, XE(-105) - XW(-105) - 5.3, 0, 0.1, GF);
    const west = (a, b) => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, 0, (b[1] - a[1]) / len], n = [-u[2], 0, u[0]]; return { len, u, n, P: (s, o, y) => [a[0] + u[0] * s + n[0] * o, y, a[1] + u[2] * s + n[2] * o] }; };   // a wall that faces west, drawn from north to south
    { const F = west([XW(-105.2) + 4.5, -105.2], [XW(zc) + 4.5, zc]); storefront(T, F, 0, F.len, 0, 0.1, GF); const J = face([[XW(zc) + 0.6, zc], [XW(zc) + 4.5, zc], [XW(zc) + 2, zc + 9]], 0); panel(T.matte, J, 0, 0, J.len, 0, 0, GF, PALE.wood); }
    const path = [[XW(zc) + 0.6, zc], [XW(-22.7) + 0.6, -22.7], [G(738, 1168)[0] + 0.6, -22.3], [XW(3) + 0.6, 3.2], [XW(21.9) + 0.6, 21.9], [G(1066, 1158)[0] + 0.6, 22.8], [XW(55) + 0.6, 54.6]];
    const uses = [[-65, "store"], [-52.5, "copper"], [-46, "door"], [-27, "store"], [-20.4, "ramp"], [0, "store"], [6.5, "door"], [23, "copper"], [99, "store"]];   // along Dorchester, north to south, by z of each stretch's end (the west elevation)
    for (let i = 0; i + 1 < path.length; i++) {
      const F = west(path[i], path[i + 1]), zAt = (z) => F.len * (z - path[i][1]) / (path[i + 1][1] - path[i][1]); let z0 = path[i][1];
      if (Math.abs(F.u[2]) < 0.5) { panel(T.metal, F, 0, 0, F.len, 0, 0, GF, COPPER.deep); continue; }
      for (const [z1, use] of uses) {
        if (z1 <= z0) continue; const e = Math.min(z1, path[i + 1][1]), s0 = zAt(z0), s1 = zAt(e); if (s1 - s0 < 0.3) { z0 = e; continue; }
        if (use === "store") storefront(T, F, s0, s1, 0, 0.1, GF);
        else if (use === "copper") folds(T, F, 0.1, GF, s0, s1, 3.4, false);
        else { panel(T.matte, F, s0, 0, s1, 0, 0, GF, 0xb8b2a6); const m = (s0 + s1) / 2, h = Math.min(2.9, (s1 - s0) / 2 - 0.3); if (h > 0.8) { panel(T.metal, F, m - h, 0.06, m + h, 0.06, 0, 3.9, use === "ramp" ? 0x24272a : 0x6d7074); if (use === "door") for (let k = 1; k < 6; k++) panel(T.metal, F, m - h, 0.1, m + h, 0.1, k * 0.65, k * 0.65 + 0.05, 0x565a5e); } }
        z0 = e; if (z0 >= path[i + 1][1]) break;
      }
    }
    { const F = face(pod, 2); storefront(T, F, 0.6, F.len - 0.6, -0.7, 0.1, GF); }
    { const F = face(pod, 1); panel(T.matte, F, 0, 0, F.len, 0, 0, GF, 0xa9a498, 0xbab5a9); for (let s = 7.5; s < F.len; s += 7.5) panel(T.matte, F, s, 0.05, s + 0.08, 0.05, 0, GF, 0x8f8b81); for (const s of [22, 49, 96]) panel(T.metal, F, s, 0.07, s + 2.2, 0.07, 0, 2.5, 0x6b5a50); }   // the back of house: masonry, its joints and doors
    const post = (x, z, y0, y1, w, col) => { const F = rect([x - w / 2, z - w / 2, x + w / 2, z + w / 2]); for (let i = 0; i < 4; i++) panel(T.metal, face(F, i), 0, 0, w, 0, y0, y1, col); };
    for (const z of [-105.1, -97, -88.5]) post(XW(z) + 0.7, z, 0, GF, 0.95, COPPER.column); for (const x of [46, 57.5, 69, 82.4]) post(x, -105.45, 0, GF, 0.8, COPPER.column);
    // the deck: paving, raised beds as the plan lays them out
    T.matte.cap(THREE, pod, DECK + 0.05, 0xd8c4a8);
    const E = 0.5, beds = [
      [G(273, 0, E), G(655, 0, E), G(648, 990), G(620, 984), G(620, 978), G(273, 978)], [G(662, 0, E), G(1190, 0, E), G(1190, 0, E + 1.5), G(662, 0, E + 1.5)], [G(335, 1033), G(528, 1033), G(528, 1087), G(335, 1087)],
      [G(292, 1171), G(729, 1171), G(729, 1198), G(292, 1198)], [G(934, 1172), G(1036, 1192), G(1036, 1198), G(934, 1198)], [G(134, 980), G(144, 980), G(144, 1103), G(134, 1103)], [G(134, 1168), G(144, 1168), G(144, 1198), G(134, 1198)], [G(134, 872), G(144, 872), G(144, 916), G(134, 916)],
      [G(1300, 1092), G(1320, 0, E), G(1322, 1092), G(1304, 1190), G(1284, 1186)].filter((_, i) => i !== 0), [G(1128, 1163), G(1282, 1190), G(1282, 1181), G(1128, 1154)]];
    const shrubs = [], trees2 = [];
    beds.forEach((b, i) => {
      const lawn = i === 2, y = DECK + (lawn ? 0.25 : 0.55); for (let k = 0; k < b.length; k++) panel(T.matte, face(b, k), 0, 0, face(b, k).len, 0, DECK + 0.05, y, 0xb9b0a0); T.matte.cap(THREE, b, y, lawn ? 0x7fa052 : 0x6d8a48);
      if (lawn) return; const xs = b.map((q) => q[0]), zs = b.map((q) => q[1]), inside = (x, z) => { let c = false; for (let a = 0, d = b.length - 1; a < b.length; d = a++) if ((b[a][1] > z) !== (b[d][1] > z) && x < (b[d][0] - b[a][0]) * (z - b[a][1]) / (b[d][1] - b[a][1]) + b[a][0]) c = !c; return c; };
      const area = Math.abs(signedArea(b)) / 2, n = Math.round(area / 2.4); for (let k = 0, t = 0; k < n && t < n * 12; t++) { const x = Math.min(...xs) + r() * (Math.max(...xs) - Math.min(...xs)), z = Math.min(...zs) + r() * (Math.max(...zs) - Math.min(...zs)); if (!inside(x, z)) continue; k++; shrubs.push([x, y, z, 0.35 + 0.45 * r()]); }
    });
    for (let z = -80; z < -24; z += 6.2) trees2.push([XW(z) + 2.4, DECK + 0.5, z + r() * 2, 4.4 + 1.6 * r()]); for (let z = -78; z < -38; z += 8.5) for (const e of [4, 10]) if (r() < 0.8) trees2.push([XE(z) - e, DECK + 0.5, z + 3 * r(), 4.6 + 2 * r()]);
    for (const [x, y] of [[1312, 1110], [1305, 1160], [1215, 1172], [1150, 1160]]) trees2.push([G(x, y)[0], DECK + 0.5, G(x, y)[1], 4 + r()]);
    // on the deck: tables and benches (assumed)
    for (let k = 0; k < 14; k++) { const x = 44 + 14 * r(), z = -82 + 58 * r(); if (x > 44 && x < 62 && z > -79 && z < -49) continue; const q = rect([x - 0.45, z - 0.45, x + 0.45, z + 0.45]); T.matte.cap(THREE, q, DECK + 0.8, 0xf0ece2); for (let e = 0; e < 4; e++) panel(T.matte, face(q, e), 0, 0, 0.9, 0, DECK + 0.05, DECK + 0.8, 0x8d857a); }
    // the plaza at the south tip, and the trees the plans draw along Dorchester and 63rd
    T.matte.cap(THREE, [[XW(55), 55.4], [XE(58.3), 58.7], [XE(72), 72], [XW(72), 72]], 0.09, 0xc9c1b2);
    for (const [x, y] of [[1362, 360], [1398, 350], [1362, 412], [1398, 404]]) { const [tx, tz] = [XW(62) + (443 - y) * 0.1373, -106 + (x - 137) * 0.1373]; trees2.push([tx, 0.05, tz, 6 + r()]); T.matte.cap(THREE, rect([tx - 1, tz - 1, tx + 1, tz + 1]), 0.14, 0x6d8a48); }
    for (const x of [215, 270, 356, 411, 464, 599, 669, 791, 852, 1032, 1094, 1154, 1213, 1264, 1323, 1389]) { const z = -106 + (x - 137) * 0.1373; trees2.push([XW(z) - 2.9, 0.05, z, 7 + 2 * r()]); }
    group.add(trees(THREE, M, trees2, "phase-1-trees"), shrubsMesh(THREE, M, shrubs)); T.done();
  }

  /* ---- a tower's parts ---- */
  const LAST = FLOORS.length - 1;
  // a stair shaft: a copper box with a glass end, the flights showing through it
  const shaft = (T, F, s0, s1, out, y0) => {
    const w = s1 - s0; for (const [s, d] of [[s0, -1], [s1, 1]]) side(T.metal, F, s, -0.2, out, y0, TOP, d, COPPER.flat);
    panel(T.glass, F, s0 + 0.35, out - 0.12, s1 - 0.35, out - 0.12, y0, TOP - 0.4, 0x46606f, 0x7c9db0); for (const [a, b] of [[s0, s0 + 0.35], [s1 - 0.35, s1]]) { panel(T.metal, F, a, out, b, out, y0, TOP, COPPER.top); side(T.metal, F, a === s0 ? b : a, out - 0.12, out, y0, TOP, a === s0 ? 1 : -1, COPPER.deep); } panel(T.metal, F, s0 + 0.35, out, s1 - 0.35, out, TOP - 0.4, TOP, COPPER.top);
    const L = [DECK, ...FLOORS.slice(0, LAST), L13], a = s0 + 1, b = s1 - 1;
    for (let i = 0; i + 1 < L.length; i++) { const m = (L[i] + L[i + 1]) / 2, o = out - 0.05, fl = (u, v, p, q) => T.matte.quad(F.P(u, o, p), F.P(v, o, q), F.P(v, o, q + 0.28), F.P(u, o, p + 0.28), F.n, 0xa9bcc6); if (L[i] >= y0 - 0.1) { fl(a, b, L[i], m); fl(b, a, m, L[i + 1] - 0.28); } }
    for (let k = 1; k < 4; k++) panel(T.metal, F, s0 + w * k / 4 - 0.035, out - 0.01, s0 + w * k / 4 + 0.035, out - 0.01, y0, TOP - 0.4, 0x4a5257); for (const y of [...FLOORS.slice(0, LAST), L13, TOP - 3]) if (y > y0) panel(T.metal, F, s0 + 0.35, out - 0.005, s1 - 0.35, out - 0.005, y - 0.05, y + 0.05, 0x4a5257);
  };
  const penthouse = (T, ring, col) => { const y0 = L13 - 1.2; ring.forEach((_, i) => { const F = face(ring, i), n = Math.max(1, Math.round(F.len / 1.3)), w = F.len / n; for (let k = 0; k < n; k++) panel(T.metal, F, k * w, 0, (k + 1) * w, 0.09, y0, TOP, mixHex(col, COPPER.light, 0.35 * r())); }); T.matte.cap(THREE, grow(ring, -0.1), TOP - 0.35, 0xe7e3da); ledge(T.metal, ring, TOP - 0.35, 0.4, 0.14, COPPER.top); };
  const amenity = (T, ring, frame) => ring.forEach((_, i) => { const F = face(ring, i); storefront(T, F, 0, F.len, 0, DECK + 0.05, 51.5 * FT, frame); });
  const fascia = (T, ring, col, shade, skip) => ring.forEach((_, i) => { if (skip?.includes(i)) return; const F = face(ring, i), out = 0.42; for (const [a, b] of [[51.5 * FT, L5], [FLOORS[LAST], 143.5 * FT]]) { const e = i * 0.006; bar(T.metal, F, -out + e, F.len + out - e, -0.2, out - e, a - e, b + e, i % 2 ? shade : col); } });
  const roofBeds = (T, ring) => { T.matte.cap(THREE, ring, 141.5 * FT, 0x9b978e); T.matte.cap(THREE, grow(ring, -1), 141.5 * FT + 0.12, 0x738f4c); };
  const post = (T, x, z, w, col) => { const F = rect([x - w / 2, z - w / 2, x + w / 2, z + w / 2]); for (let i = 0; i < 4; i++) panel(T.metal, face(F, i), 0, 0, w, 0, DECK + 0.05, 51.5 * FT, col); };

  /* ---- the hotel: a front bar on 63rd, a shorter one behind it, a stair at each end between them, a penthouse over the back ---- */
  {
    const T = parts("phase-1-hotel-tower", { use: "hotel, 160 keys", height_ft: 160 }), x0 = 34.5, x1 = 80.9, zf = -104.4, zm = -94.3, zs = -88, zb = -86.2;
    const front = rect([x0, zf, x1, zm]), back = rect([x0 + 4, zm, x1 - 4.4, zb]);
    const rooms = (F, n, y0, y1, turn) => { const w = F.len / n; for (let i = 0; i < n; i++) { const a = i * w, tone = mixHex(COPPER.flat, COPPER.light, 0.2 + 0.7 * r()), g = 0.56 + 0.05 * r(); if (turn) { panel(T.metal, F, a, 0.4, a + w * (1 - g), 0.05, y0, y1, tone); side(T.metal, F, a, 0.05, 0.4, y0, y1, -1, COPPER.deep); pane(T, F, a + w * (1 - g), a + w, 0.05, y0, y1); } else { pane(T, F, a, a + w * g, 0.05, y0, y1); panel(T.metal, F, a + w * g, 0.05, a + w, 0.4, y0, y1, tone); side(T.metal, F, a + w, 0.05, 0.4, y0, y1, 1, COPPER.deep); } } };
    for (let f = 0; f < LAST; f++) {
      const y0 = FLOORS[f] + 0.12, y1 = FLOORS[f + 1] - 0.12; rooms(face(front, 0), 12, y0, y1, f % 2); rooms(face(back, 2), 10, y0, y1, f % 2);
      for (const i of [1, 3]) { const F = face(front, i), near = i === 3; const [a, b] = near ? [F.len - 2.1, F.len] : [0, 2.1]; pane(T, F, a, b, 0.05, y0, y1, false); folds(T, F, y0, y1, near ? 0 : 2.1, near ? F.len - 2.1 : F.len, 2.7, f % 2); const B = face(back, i); panel(T.metal, B, 0, 0.05, B.len, 0.05, y0, y1, COPPER.flat); }
      if (f) for (const [ring, edges] of [[front, [0, 1, 3]], [back, [2]]]) for (const i of edges) { const F = face(ring, i); bar(T.metal, F, -0.45, F.len + 0.45, 0, 0.5 - i * 0.012, FLOORS[f] - 0.12 - i * 0.004, FLOORS[f] + 0.12 + i * 0.004, COPPER.ledge); }
    }
    for (const i of [0, 1]) corner(T.metal, front, i, 0.09, L5, FLOORS[LAST], 0x3c4246); for (const i of [2, 3]) corner(T.metal, back, i, 0.42, L5, FLOORS[LAST], COPPER.flat);
    fascia(T, front, COPPER.top, COPPER.top, [2]); fascia(T, back, COPPER.flat, COPPER.flat, [0]); roofBeds(T, front); T.matte.cap(THREE, back, 141.5 * FT, 0x9b978e);
    T.matte.cap(THREE, front, 51.5 * FT + 0.05, PALE.wood, -1); T.matte.cap(THREE, back, 51.5 * FT + 0.05, PALE.wood, -1);
    amenity(T, [[x0 + 3, zf + 3], [x1 - 2, zf + 3], [x1 - 2, zm], [x1 - 5, zm], [x1 - 5, zb - 0.6], [x0 + 4.6, zb - 0.6], [x0 + 4.6, zm], [x0 + 3, zm]], 0x35383a);
    for (let k = 0; k < 7; k++) post(T, x0 + 0.9 + k * (x1 - x0 - 1.8) / 6, zf + 0.9, 0.95, COPPER.column); for (const x of [x0 + 0.9, x1 - 0.9]) post(T, x, zm - 0.8, 0.95, COPPER.column);
    const W = rect([x0 + 0.9, zm, x1 - 1.3, zs]); for (const i of [1, 3]) shaft(T, face(W, i), 0, face(W, i).len, 0, DECK);
    for (const [xa, xb] of [[x0 + 0.9, x0 + 4], [x1 - 4.4, x1 - 1.3]]) { const Q = rect([xa, zm, xb, zs]); panel(T.metal, face(Q, 2), 0, 0, xb - xa, 0, DECK, TOP, COPPER.flat); panel(T.metal, face(Q, 0), 0, 0, xb - xa, 0, L13, TOP, COPPER.flat); }
    penthouse(T, rect([x0 + 1.5, zm + 0.05, x1 - 1.9, zb - 0.3]), COPPER.flat); T.done();
  }

  /* ---- the residences: a pale slab turned with the tracks, a copper spine down its middle that sticks out at both ends as the stairs ---- */
  {
    const T = parts("phase-1-residential-tower", { use: "residential, 104 homes", height_ft: 160 }), ax = -0.1906, az = 0.9817, cx = 52.8, cz = -7.1, L = 62, D = 21.3, body = orect(cx, cz, ax, az, L, D), ex = az, ez = -ax;   // ex, ez: toward the tracks
    const off = 1.9, W = 7, spine = orect(cx + ex * off, cz + ez * off, ax, az, L + 7.8, W);
    const homes = (F, s0, s1, bay, y0, y1) => {
      const n = Math.max(1, Math.round((s1 - s0) / bay)), w = (s1 - s0) / n; let wide = -9;
      for (let i = 0; i < n; i++) {
        const a = s0 + i * w, box = r() < 0.13 && i - wide > 2, g = 0.6, tone = pick([COPPER.flat, COPPER.flat, COPPER.light, 0xb07a50, 0xc58a4e, 0x8a5a45]); if (box) wide = i;
        if (box) { pane(T, F, a, a + w * g, 0.05, y0, y1); panel(T.metal, F, a + w * g, 0.05, a + w, 0.5, y0, y1, PALE.face); side(T.metal, F, a + w, 0.05, 0.5, y0, y1, 1, PALE.shade); } else { pane(T, F, a + 0.08, a + w * g, 0.05, y0, y1); panel(T.metal, F, a + w * g, 0.12, a + w, 0.12, y0, y1, tone); }
        bar(T.metal, F, a - 0.07, a + 0.07, 0, i % 4 ? 0.26 : 0.36, y0, y1, PALE.face);
      }
      bar(T.metal, F, s1 - 0.07, s1 + 0.07, 0, 0.36, y0, y1, PALE.face);
    };
    const sEnd = [];                              // where the spine meets each end wall
    for (const i of [1, 3]) { const F = face(body, i), q = spine.map(([x, z]) => (x - body[i][0]) * F.u[0] + (z - body[i][1]) * F.u[2]); sEnd[i] = [Math.min(...q), Math.max(...q)]; }
    for (let f = 0; f < LAST; f++) {
      const y0 = FLOORS[f] + 0.1, y1 = FLOORS[f + 1] - 0.1; for (const i of [0, 2]) homes(face(body, i), 0, face(body, i).len, 2.45, y0, y1); for (const i of [1, 3]) { const F = face(body, i); homes(F, 0, sEnd[i][0], 2.4, y0, y1); homes(F, sEnd[i][1], F.len, 2.4, y0, y1); }
      if (f) for (const i of [0, 1, 2, 3]) { const F = face(body, i); for (const [a, b] of i % 2 ? [[-0.4, sEnd[i][0]], [sEnd[i][1], F.len + 0.4]] : [[-0.4, F.len + 0.4]]) bar(T.metal, F, a, b, 0, 0.42 - i * 0.012, FLOORS[f] - 0.1 - i * 0.004, FLOORS[f] + 0.1 + i * 0.004, PALE.face); }
    }
    for (const i of [0, 1, 2, 3]) corner(T.metal, body, i, 0.3, L5, FLOORS[LAST], PALE.face);
    fascia(T, body, PALE.face, PALE.face); roofBeds(T, body); T.matte.cap(THREE, body, 51.5 * FT + 0.05, PALE.wood, -1);
    const am = orect(cx + ex * 0.6, cz + ez * 0.6, ax, az, L - 5, D - 5); amenity(T, am, 0x8f9496);
    for (const s of [0, 2]) { const F = face(body, s); for (let k = 0; k < 8; k++) { const p = F.P(1 + k * (F.len - 2) / 7, -1, 0); post(T, p[0], p[2], 0.75, PALE.face); } }
    for (const i of [1, 3]) { const F = face(body, i); shaft(T, F, sEnd[i][0], sEnd[i][1], 3.9, DECK); }
    penthouse(T, orect(cx + ex * off, cz + ez * off, ax, az, L + 6.6, W - 0.1), COPPER.flat); T.done();
  }
  return group;
}

// low planting: one instanced clump, in three greens
function shrubsMesh(THREE, M, list) {
  const g = new THREE.IcosahedronGeometry(1, 0), m = new THREE.InstancedMesh(g, M.shrub, list.length), k = new THREE.Matrix4(), c = new THREE.Color(), tones = [0x4f6b30, 0x64783a, 0x8a8550, 0x3f5a2a];
  list.forEach(([x, y, z, s], i) => { m.setMatrixAt(i, k.makeScale(s, s * 0.75, s).setPosition(x, y + s * 0.3, z)); m.setColorAt(i, c.set(tones[i % 4])); }); m.name = "phase-1-shrubs"; m.castShadow = m.receiveShadow = true; return m;
}

// The later phases: Gensler shows them as plain blocks. Here they have muted walls, windows, shopfronts, balconies and green roofs, all assumed, and paler than
// phase 1 so that they still read as ideas. By name: the wall's color, the base's, and what the front is like
const LOOK = {
  "a-tower-west": [0xd9d2c4, 0xb9a795, "homes"], "a-block-west": [0xcdb09a, 0xb39a88, "homes"], "a-tower-north": [0xcfd3d2, 0xaeb3b2, "homes"], "a-block-middle": [0xd8cbb6, 0xb8a992, "homes"], "a-block-corner": [0xcba58e, 0xb08f7b, "homes"],
  "b-theater": [0xc4a591, 0xa88b79, "theater"], "e-residential": [0xcfb8a4, 0xb49d8a, "homes"], "f-residential": [0xd6cdbd, 0xb7ab99, "homes"], "g-residential": [0xc9ab97, 0xaf9381, "homes"], "h-retail": [0xd5cab7, 0xb5a893, "shops"],
  "i-senior-low": [0xcdb6a0, 0xb39c87, "homes"], "i-senior-high": [0xd9d1c3, 0xb9ad9b, "homes"],
};
function laterPhases(THREE, M) {
  const group = new THREE.Group(); group.name = "woodlawn-central-later-phases"; const r = rng(63);
  for (const [name, sub, use, box, y0, y1] of LATER) {
    const g = new THREE.Group(); g.name = `later-${name}`; g.userData = { phase: 2, subArea: sub, use, height_m: +y1.toFixed(1) };
    if (sub === "D") {                            // the urban farm: a glass house of growing floors
      const w = new Acc(), t = new Acc(), b = new Paint(THREE); prism(THREE, rect(box), y0, y1, w, t, 1.6, 1.6); const ring = rect(box);
      ring.forEach((_, i) => { const F = face(ring, i); for (let y = 4.5; y < y1 - 1; y += 4.5) { bar(b, F, -0.1 + i * 0.006, F.len + 0.1 - i * 0.006, 0, 0.18 - i * 0.006, y - i * 0.004, y + 0.35 + i * 0.004, 0xe4e6e0); for (let s = 1; s < F.len - 2; s += 2.6) panel(b, F, s, 0.06, s + 1.9, 0.06, y + 0.5, y + 1.3 + 0.7 * r(), 0x86a873, 0x9dbd86); } });
      ledgeRing(b, ring, y1 - 0.1, 0.5, 0.15, 0xe4e6e0); g.add(w.mesh(THREE, M.glasshouse, `later-${name}-walls`), t.mesh(THREE, M.glasshouse, `later-${name}-roof`), b.mesh(THREE, M.matte, `later-${name}-frame`)); group.add(g); continue;
    }
    const [wall, base, kind] = LOOK[name], b = new Paint(THREE), gl = new Paint(THREE), ring = rect(box), pale = mixHex(wall, 0xf4f0e8, 0.55), ground = y0 === 0 ? 5 : 0, n = Math.max(1, Math.round((y1 - y0 - ground - 0.6) / 3.3)), fh = (y1 - y0 - ground - 0.6) / n;
    const win = (F, s0, s1, a, c, o = 0.05) => { const k = r(); panel(gl, F, s0, o, s1, o, a, c, mixHex(0x7d919b, 0x93a5ad, k), mixHex(0xa3b6bf, 0xbccbd1, k)); };
    ring.forEach((_, i) => {
      const F = face(ring, i); if (ground) panel(b, F, 0, 0, F.len, 0, 0, ground, base); panel(b, F, 0, 0, F.len, 0, y0 + ground, y1, wall);
      if (ground) { const m = Math.max(1, Math.round((F.len - 2) / 5)), w = (F.len - 2) / m; for (let k = 0; k < m; k++) win(F, 1 + k * w + 0.4, 1 + (k + 1) * w - 0.4, 0.4, 4, 0.06); bar(b, F, -0.3 + i * 0.006, F.len + 0.3 - i * 0.006, 0, 0.35 - i * 0.006, ground - 0.35 - i * 0.004, ground + i * 0.004, pale); }
      if (kind === "theater") {                   // a mostly closed hall: tall panels in two tones, a glazed lobby across the 63rd St front
        const m = Math.round(F.len / 2.6), w = F.len / m; for (let k = 0; k < m; k++) if (r() < 0.55) panel(b, F, k * w + 0.08, 0.05, (k + 1) * w - 0.08, 0.05, ground + 0.4, y1 - 0.8, mixHex(wall, r() < 0.5 ? 0x9a7b6a : 0xe4d3c4, 0.4)); if (i === 2) { panel(b, F, 6.4, 0.1, F.len - 6.4, 0.1, ground + 0.6, 15.6, pale); const c = 9, u = (F.len - 14) / c; for (let k = 0; k < c; k++) win(F, 7 + k * u + 0.12, 7 + (k + 1) * u - 0.12, ground + 1, 15, 0.16); }
      } else {
        const m = Math.max(2, Math.round((F.len - 1) / (kind === "shops" ? 5 : 3.7))), w = (F.len - 1) / m, stack = i % 2 ? 1 : 0;
        for (let f = 0; f < n; f++) { const a = y0 + ground + f * fh; for (let k = 0; k < m; k++) { const s = 0.5 + k * w, wide = (k + stack) % 3 === 1; win(F, s + (wide ? 0.35 : 0.85), s + w - (wide ? 0.35 : 0.85), a + (wide ? 0.35 : 0.9), a + fh - 0.45); if (wide && kind === "homes" && f && y1 > 16 && name !== "i-senior-low") bar(b, F, s + 0.3, s + w - 0.3, 0, 1.15, a + 0.06, a + 0.95, pale); } }
        for (let f = 4; f < n; f += 4) bar(b, F, -0.12 + i * 0.006, F.len + 0.12 - i * 0.006, 0, 0.16 - i * 0.006, y0 + ground + f * fh - 0.15 - i * 0.004, y0 + ground + f * fh + 0.02 + i * 0.004, pale);
      }
    });
    // the roof: a green roof inside a parapet, and a penthouse where there's room
    ledgeRing(b, ring, y1 - 0.5, 1.4, 0.12, pale); b.cap(THREE, ring, y1, 0xc9c4b9); b.cap(THREE, grow(ring, -1.6), y1 + 0.15, name === "h-retail" || name === "b-theater" ? 0xdedad0 : 0x93a878);
    const [x0, z0, x1, z1] = box; if (x1 - x0 > 14 && z1 - z0 > 14 && name !== "i-senior-low") { const q = rect([x0 + (x1 - x0) * 0.35, z0 + (z1 - z0) * 0.35, x0 + (x1 - x0) * 0.62, z0 + (z1 - z0) * 0.62]); q.forEach((_, i) => { const F = face(q, i); panel(b, F, 0, 0, F.len, 0, y1, y1 + 3.4, base); }); b.cap(THREE, q, y1 + 3.4, 0xd6d1c6); }
    g.add(b.mesh(THREE, M.matte, `later-${name}-walls`), gl.mesh(THREE, M.pale, `later-${name}-windows`)); group.add(g);
  }
  group.userData = { phase: 2, note: "the later phases: Gensler's massing, with assumed fronts; the documents give no order" };
  return group;
}
// a band round a ring's top, from inside its wall to out metres beyond it
function ledgeRing(b, ring, y, h, out, col) { ring.forEach((_, i) => { const F = face(ring, i), e = i * 0.006; bar(b, F, -out + e, F.len + out - e, -0.4, out - e, y - e, y + h + e, col); b.quad(F.P(0.4, -0.4, y), F.P(F.len - 0.4, -0.4, y), F.P(F.len - 0.4, -0.4, y + h), F.P(0.4, -0.4, y + h), F.n.map((v) => -v), col); }); }

function church(THREE) {
  const g = new THREE.Group(); g.name = "woodlawn-central-church"; g.userData = { phase: 0, existing: true, subArea: "J" };
  g.add(buildApostolicChurchOfGod({ THREE, origin: WOODLAWN_CENTRAL_CENTRE })); return g;
}

export function buildWoodlawnCentral({ THREE, origin = FILM_ORIGIN } = {}) {
  const M = materials(THREE);
  const root = new THREE.Group(); root.name = "woodlawn-central";
  const [ox, oz] = offset(origin); root.position.set(ox, 0, oz);
  root.add(phase1(THREE, M), laterPhases(THREE, M), church(THREE));
  root.userData = { centre: WOODLAWN_CENTRAL_CENTRE, phases: { 0: "existing church", 1: "phase 1 (sub area C)", 2: "later phases (massing)" } };
  return root;
}
