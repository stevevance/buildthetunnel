/*
 * 400 Lake Shore (400 N. Lake Shore Drive, Streeterville; the former Chicago Spire site at the mouth of the Chicago
 * River), Related Midwest, designed by SOM (Stantec architect of record). Made for Chicago Cityscape's Real-Time
 * Development Map; standalone, not in the film.
 *
 * STATE DRAWN: December 2026. The first tower is the NORTH tower (permit address 462 E. North Water St; OSM way
 * 1361811949), not the south one: 72 stories, 635 apartments (127 affordable). It topped out with its crown in July
 * 2026 (SOM and Related Midwest releases, 2026-07-21/23) and the last facade glass went in late July 2026 (Sun-Times,
 * 2026-08-10); interiors and grounds continue, delivery spring 2027. So it is drawn with its exterior finished and no
 * crane (the crane's removal date is not confirmed). The SOUTH tower (a ~60-story "near-twin" 75 ft to the south;
 * Sun-Times) has not started and won't until at least a year after the north tower leases up: it is drawn only as a
 * faint, outlined placeholder massing (option southTower, default true; the group's child "south-tower-placeholder").
 * DuSable Park (east of Lake Shore Drive, a Park District project Related co-funds, not yet built) is not drawn.
 *
 * Coordinates: local metres, x east, y up, z south, about LAKE_SHORE_400_CENTRE (the north tower's centre); correct
 * for any origin. y = 0 is street grade, 179.4 m NAVD88 (2022 Cook County LiDAR bare earth on the site; flat to
 * +-0.4 m). The development map has no terrain: everything sits on a flat y = 0.
 *
 * MEASURED
 *   - The north tower's footprint: OSM way 1361811949 (an elongated hexagon, about 60 m east-west by 30-33 m).
 *   - The south entrance canopy: OSM way 1491872307 (building=roof).
 *   - The site: Cook County parcels 17-10-221-085, -086 and -084 (parcel_2025); North Water St ends at its west edge.
 *   - Height 857 ft = 261.2 m to the top of the crown, 72 stories, crown 83 ft (25.3 m) above the highest occupied
 *     floor (SOM topping-out release, 2026-07-23). (OSM and Wikipedia's 875 ft / 267 m is the 2020 approval.)
 * ASSUMED (from photos: SOM/Dave Burk July 2026, Commons June 2026 and Dec 2025; see model-library/lake-shore-400/lake-shore-400.md)
 *   - Setbacks: the tower's east end steps back in 11 "cascading" tiers of 2.6 m (about two bays) every ~10 m from
 *     150 m up to the crown, so the top is about half the base's length; the west end rises straight. ENR: "stepped
 *     massing on the towers' eastern facades", in the upper half.
 *   - Faceted bay-window curtain wall: a 0.4 m sawtooth every 3 m, a vertical metal fin at each bay's nose, blue-grey
 *     glass. Floors: a 6.5 m lobby, then 3.23 m. A 2-storey (11 m) light stone base with a recessed glass lobby; the
 *     crown's top is an open well. Terraces are pale paving with a metal coping at each step.
 *   - Grounds: paving round the tower and in the plaza between the towers (the end of North Water St), lawns and trees
 *     on the north side (Sun-Times: plantings on the north side), canopy at 6 m. The south tower's lot is a fenced
 *     gravel lot.
 *   - South tower placeholder: the north tower's plan turned 12 degrees, 22.9 m (75 ft) south, 233 m (765 ft,
 *     Wikipedia), simply tapered. Not a design.
 *
 * Sources: model-library/lake-shore-400/lake-shore-400.md. 11,317 triangles (about 7,000 of them instanced bay fins and trees), 15 mesh
 * materials plus one line material (the placeholder's outline), one 512 px canvas texture (the curtain wall).
 */
export const LAKE_SHORE_400_CENTRE = [-87.61488, 41.88987];
// [west, south, east, north] covering the whole model, placeholder included
export const LAKE_SHORE_400_BBOX = [-87.61539, 41.88916, -87.61431, 41.89021];

// Geometry below is in local metres about REF (x east, z south, k = 111320 * cos(41.8895))
const REF = [-87.6150, 41.8895];
const TOWER = [[-19.6, -43.4], [-14.4, -27.2], [-13.7, -25.0], [-7.3, -25.0], [-4.7, -24.9], [1.4, -24.9], [3.9, -24.8],
  [7.6, -25.7], [39.9, -43.8], [35.4, -58.4], [20.4, -57.0], [0.8, -55.1], [-3.6, -53.9]];            // OSM 1361811949
const CANOPY = [[-7.3, -25.0], [-7.1, -12.2], [9.3, -12.5], [9.6, -25.8], [7.6, -25.7], [3.9, -24.8], [1.4, -24.9],
  [1.4, -20.4], [-4.7, -20.5], [-4.7, -24.9]];                                                          // OSM 1491872307
const LOT_N = [[-32.5, -76.7], [54.6, -78.6], [55.6, 20.1], [18.6, 3.0], [-10.4, 3.3], [-10.5, -17.1], [-31.2, -16.6]];
const LOT_S = [[-30.6, 3.5], [-10.4, 3.4], [18.6, 3.0], [55.6, 20.1], [57.4, 36.8], [-31.2, 38.0]];   // 086 + 084
const SITE = [[-32.5, -76.7], [54.6, -78.6], [55.6, 20.1], [57.4, 36.8], [-31.2, 38.0], [-30.6, 3.5], [-31.2, -16.6]];

const H_TOP = 261.2, H_ROOF = 235.9, H_BASE = 11.0, H_LOBBY = 6.5, FLOOR = 3.23, BAY = 3.0, FACET = 0.4;
const STEP_FROM = 150, STEPS = 11, STEP_CUT = 2.6;
const COL = {
  glass: 0x5f7f99, lobby: 0x405868, stone: 0xcfc8bb, metal: 0xc9ced2, fin: 0xb9c0c6, roof: 0x5c6064,
  terrace: 0xb7b2a8, canopy: 0xd8d8d4, paving: 0xc2bdb3, lawn: 0x7e9a5a, gravel: 0x9d9689, fence: 0x3f5a48,
  trunk: 0x5a4a3c, leaves: 0x5f7f45, ghost: 0xcfd8e0,
};

const kOf = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// shift from REF-local metres to origin-local metres
const shift = (origin) => [(REF[0] - origin[0]) * kOf(origin[1]), (origin[1] - REF[1]) * 111070];
const area = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
// rings are kept with negative signed area, so (-dz, dx) is the outward normal of an edge
const orient = (r) => (area(r) > 0 ? r.slice().reverse() : r.slice());
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// keep the part of a convex ring with dot(p, u) <= lim
function clip(r, u, lim) {
  const out = [], d = (p) => p[0] * u[0] + p[1] * u[1] - lim;
  for (let i = 0; i < r.length; i++) {
    const p = r[i], q = r[(i + 1) % r.length], dp = d(p), dq = d(q);
    if (dp <= 0) out.push(p);
    if ((dp < 0 && dq > 0) || (dp > 0 && dq < 0)) { const t = dp / (dp - dq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
  }
  return out.filter((p, i) => Math.hypot(p[0] - out[(i + 1) % out.length][0], p[1] - out[(i + 1) % out.length][1]) > 0.05);
}
// offset a convex, outward-oriented ring by d (negative = inward)
function offset(r, d) {
  const n = r.length, L = [];
  for (let i = 0; i < n; i++) { const p = r[i], q = r[(i + 1) % n], len = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / len, nz = (q[0] - p[0]) / len; L.push([p[0] + nx * d, p[1] + nz * d, q[0] - p[0], q[1] - p[1]]); }
  return L.map((a, i) => {
    const b = L[(i + n - 1) % n], den = b[2] * a[3] - b[3] * a[2];
    if (Math.abs(den) < 1e-9) return [a[0], a[1]];
    const t = ((a[0] - b[0]) * a[3] - (a[1] - b[1]) * a[2]) / den;
    return [b[0] + b[2] * t, b[1] + b[3] * t];
  });
}
// the faceted bay-window plan: every edge split into ~BAY lengths, each with its middle pushed out by FACET
function facet(r) {
  const out = [], noses = [];
  for (let i = 0; i < r.length; i++) {
    const p = r[i], q = r[(i + 1) % r.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const n = Math.max(1, Math.round(len / BAY)), nx = -(q[1] - p[1]) / len, nz = (q[0] - p[0]) / len;
    for (let j = 0; j < n; j++) {
      const a = [p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n], t = (j + 0.5) / n;
      const m = [p[0] + (q[0] - p[0]) * t + nx * FACET, p[1] + (q[1] - p[1]) * t + nz * FACET];
      out.push(a, m); noses.push([m[0], m[1], Math.atan2(nx, nz)]);
    }
  }
  return { ring: out, noses };
}

// per-material triangle soup (flat shaded)
class Soup {
  constructor() { this.p = []; this.uv = []; }
  tri(a, b, c, ta = [0, 0], tb = [0, 0], tc = [0, 0]) { this.p.push(...a, ...b, ...c); this.uv.push(...ta, ...tb, ...tc); }
  // vertical walls round a ring from y0 to y1; uv in metres scaled by (su, sv)
  walls(r, y0, y1, su = 1, sv = 1) {
    let s = 0;
    for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u0 = s / su, u1 = (s + l) / su;
      const A = [p[0], y0, p[1]], B = [q[0], y0, q[1]], C = [q[0], y1, q[1]], D = [p[0], y1, p[1]];
      this.tri(A, B, C, [u0, y0 / sv], [u1, y0 / sv], [u1, y1 / sv]); this.tri(A, C, D, [u0, y0 / sv], [u1, y1 / sv], [u0, y1 / sv]);
      s += l;
    }
  }
  // a flat cap facing up (or down) at y
  cap(THREE, r, y, down = false) {
    const idx = THREE.ShapeUtils.triangulateShape(r.map((p) => new THREE.Vector2(p[0], p[1])), []);
    for (const [i, j, k] of idx) {
      let a = r[i], b = r[j], c = r[k];
      const ny = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]);
      if ((ny < 0) !== down) [b, c] = [c, b];
      this.tri([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [a[0] / 20, a[1] / 20], [b[0] / 20, b[1] / 20], [c[0] / 20, c[1] / 20]);
    }
  }
  mesh(THREE, mat, name) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.name = name; return m;
  }
}

// the curtain wall: 4 panes (each half a bay) by 4 floors per tile, blue-grey glass, light mullions, darker slab lines
function glassTexture(THREE) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d"), rnd = rng(400), pw = 512 / 4, fh = 512 / 4;
  for (let f = 0; f < 4; f++) for (let i = 0; i < 4; i++) {
    const v = rnd(), grd = g.createLinearGradient(0, f * fh, 0, (f + 1) * fh);
    const base = [100 + v * 28, 140 + v * 26, 184 + v * 22];
    grd.addColorStop(0, `rgb(${base[0] + 22},${base[1] + 22},${base[2] + 18})`); grd.addColorStop(1, `rgb(${base[0] - 10},${base[1] - 8},${base[2] - 6})`);
    g.fillStyle = grd; g.fillRect(i * pw, f * fh, pw, fh);
  }
  g.fillStyle = "rgb(84,104,122)"; for (let f = 0; f < 4; f++) g.fillRect(0, f * fh + fh - 7, 512, 7);    // slab edge
  g.fillStyle = "rgb(214,220,224)"; for (let i = 0; i < 4; i++) g.fillRect(i * pw, 0, 6, 512);          // mullions
  for (let f = 0; f < 4; f++) g.fillRect(0, f * fh + fh - 8, 512, 1);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// the north tower's tiers: [ring, bottom, top], east end cut back STEP_CUT per tier from STEP_FROM up
function tiers() {
  const r = orient(TOWER), a = TOWER[0], b = TOWER[8], len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const east = Math.max(...r.map((p) => p[0] * u[0] + p[1] * u[1])), dh = (H_TOP - STEP_FROM) / (STEPS + 1), out = [];
  for (let k = 0; k <= STEPS; k++) {
    const y0 = k === 0 ? H_BASE : STEP_FROM + (k - 1) * dh, y1 = STEP_FROM + k * dh;
    out.push([orient(k === 0 ? r : clip(r, u, east - k * STEP_CUT)), y0, k === STEPS ? H_TOP : y1]);
  }
  return out;
}

export function buildLakeShore400({ THREE, origin = LAKE_SHORE_400_CENTRE, southTower = true, grounds = true } = {}) {
  const [ox, oz] = shift(origin), L = (r) => r.map((p) => [p[0] + ox, p[1] + oz]);
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, ...extra });
  const M = {
    glass: std(0xffffff, { map: glassTexture(THREE), roughness: 0.3, metalness: 0.15 }), lobby: std(COL.lobby, { roughness: 0.3, metalness: 0.3 }),
    stone: std(COL.stone), metal: std(COL.metal, { roughness: 0.45, metalness: 0.5 }), fin: std(COL.fin, { roughness: 0.4, metalness: 0.55 }),
    roof: std(COL.roof), terrace: std(COL.terrace), canopy: std(COL.canopy, { roughness: 0.5 }), paving: std(COL.paving), lawn: std(COL.lawn),
    gravel: std(COL.gravel), fence: std(COL.fence), trunk: std(COL.trunk), leaves: std(COL.leaves, { flatShading: true }),
    ghost: std(COL.ghost, { transparent: true, opacity: 0.16, depthWrite: false }),
  };
  for (const [n, m] of Object.entries(M)) m.name = `lake-shore-400-${n}`;
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Soup()]));
  const group = new THREE.Group(); group.name = "lake-shore-400";

  // ---- the north tower
  const T = tiers().map(([r, y0, y1]) => [L(r), y0, y1]), fins = [];
  const base = T[0][0];
  S.lobby.walls(offset(base, -1.2), 0, H_LOBBY);                                       // recessed lobby glass under a 2-storey stone band
  S.stone.walls(base, H_LOBBY, H_BASE, 3, 3); S.stone.cap(THREE, base, H_LOBBY, true);
  for (const p of base) S.stone.walls([[-0.8, -0.8], [-0.8, 0.8], [0.8, 0.8], [0.8, -0.8]].map(([a, b]) => [p[0] + a, p[1] + b]), 0, H_LOBBY);   // corner piers
  T.forEach(([r, y0, y1], k) => {
    const { ring, noses } = facet(r), last = k === T.length - 1;
    S.glass.walls(ring, y0, y1, 2 * BAY, 4 * FLOOR);
    S.metal.walls(offset(r, FACET + 0.08), y1 - 0.7, y1);                                // coping at each step
    if (last) {                                                                          // the crown: an open screen round a mechanical well
      const inner = offset(r, -1.6), outer = offset(r, FACET + 0.08);
      S.metal.walls(inner.slice().reverse(), y0 + 1, y1); S.roof.cap(THREE, inner, y0 + 1);
      for (let i = 0; i < r.length; i++) {                                               // the rim between the screen and the well
        const j = (i + 1) % r.length, a = [outer[i][0], y1, outer[i][1]], b = [outer[j][0], y1, outer[j][1]], c = [inner[j][0], y1, inner[j][1]], e = [inner[i][0], y1, inner[i][1]];
        S.metal.tri(a, c, b); S.metal.tri(a, e, c);
      }
    } else S.terrace.cap(THREE, offset(r, FACET + 0.08), y1);
    for (const [x, z, a] of noses) fins.push([x, z, a, y0, y1 - y0]);
  });
  // ---- the south entrance canopy (OSM), 6 m up, 0.6 m deep
  const can = L(orient(CANOPY));
  S.canopy.walls(can, H_LOBBY - 0.6, H_LOBBY); S.canopy.cap(THREE, can, H_LOBBY); S.canopy.cap(THREE, can, H_LOBBY - 0.6, true);

  // ---- grounds
  const rnd = rng(1946), trees = [];
  if (grounds) {
    S.paving.cap(THREE, L(orient(LOT_N)), 0.03);
    S.gravel.cap(THREE, L(orient(LOT_S)), 0.05);
    for (const bed of [[[-28, -74], [8, -74.8], [8, -63], [-22, -50]], [[14, -75], [51, -75.8], [51, -38], [42, -60]]]) S.lawn.cap(THREE, L(orient(bed)), 0.08);
    const fence = L([[-30.6, 3.5], [18.6, 3.0], [55.6, 20.1]]);                          // construction fence on the plaza side
    for (let i = 0; i < fence.length - 1; i++) {
      const [p, q] = [fence[i], fence[i + 1]];
      S.fence.walls([p, q], 0, 2.4); S.fence.walls([q, p], 0, 2.4);
    }
    for (const [x0, z0, x1, z1, n] of [[-26, -70, 6, -70.5, 6], [16, -71, 48, -71.8, 6], [-24, -60, -14, -66, 2], [50, -30, 52, 12, 6]]) {
      for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; trees.push([x0 + (x1 - x0) * t + (rnd() - 0.5) * 2 + ox, z0 + (z1 - z0) * t + (rnd() - 0.5) * 2 + oz, 0.8 + rnd() * 0.4]); }
    }
  }

  // ---- the south tower: a faint placeholder massing (not started; not a design)
  if (southTower) {
    const c = [10, -41], a = 12 * Math.PI / 180, dz = 22.9 + (-25.0 - (-58.4));             // 75 ft gap south of the north tower's south face
    const rot = orient(TOWER.map(([x, z]) => { const X = x - c[0], Z = z - c[1]; return [c[0] + X * Math.cos(a) - Z * Math.sin(a), c[1] + dz + X * Math.sin(a) + Z * Math.cos(a)]; }));
    const r0 = L(rot), r1 = L(offset(rot, -4)), gs = new Soup();
    gs.walls(r0, 0, 150); gs.walls(r1, 150, 233); gs.cap(THREE, r0, 150); gs.cap(THREE, r1, 233);
    const gm = gs.mesh(THREE, M.ghost, "south-tower-placeholder-massing"), edges = new THREE.Group();
    edges.name = "south-tower-placeholder";
    const lm = new THREE.LineBasicMaterial({ color: 0x8fa3b5, transparent: true, opacity: 0.55 }); lm.name = "lake-shore-400-ghost-edges";
    const lp = [];
    for (const [r, y0, y1] of [[r0, 0, 150], [r1, 150, 233]]) for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length]; lp.push(p[0], y0, p[1], q[0], y0, q[1], p[0], y1, p[1], q[0], y1, q[1], p[0], y0, p[1], p[0], y1, p[1]);
    }
    const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
    edges.add(gm, new THREE.LineSegments(lg, lm)); gm.renderOrder = 2; group.add(edges);
  }

  for (const [k, s] of Object.entries(S)) if (s.p.length) group.add(s.mesh(THREE, M[k], `lake-shore-400-${k}`));

  // ---- instanced parts: the bay fins, the trees
  const fg = new THREE.BoxGeometry(1, 1, 1); fg.translate(0, 0.5, 0.5);
  const fm = new THREE.InstancedMesh(fg, M.fin, fins.length), d = new THREE.Object3D(); fm.name = "lake-shore-400-fins";
  fins.forEach(([x, z, a, y, h], i) => { d.position.set(x, y, z); d.rotation.set(0, a, 0); d.scale.set(0.12, h, 0.32); d.updateMatrix(); fm.setMatrixAt(i, d.matrix); });
  group.add(fm);
  if (trees.length) {
    const tg = new THREE.CylinderGeometry(0.16, 0.22, 3.2, 6); tg.translate(0, 1.6, 0);
    const cg = new THREE.IcosahedronGeometry(2.6, 1); cg.scale(1, 1.15, 1); cg.translate(0, 5.6, 0);
    const tm = new THREE.InstancedMesh(tg, M.trunk, trees.length), cm = new THREE.InstancedMesh(cg, M.leaves, trees.length);
    tm.name = "lake-shore-400-tree-trunks"; cm.name = "lake-shore-400-tree-crowns";
    trees.forEach(([x, z, s], i) => { d.position.set(x, 0, z); d.rotation.set(0, s * 7, 0); d.scale.set(s, s, s); d.updateMatrix(); tm.setMatrixAt(i, d.matrix); cm.setMatrixAt(i, d.matrix); });
    group.add(tm, cm);
  }
  return group;
}

// The project site (both towers' lots and the plaza), one closed ring of local metres round origin: clears the city layer
export function lakeShore400Site(origin = LAKE_SHORE_400_CENTRE) {
  const [ox, oz] = shift(origin);
  return SITE.map(([x, z]) => [x + ox, z + oz]);
}

// OSM's buildings on the site (the north tower, way 1361811949, and its entrance canopy, way 1491872307) as flat closed
// rings [x, z, x, z, ...] of local metres round origin, so the map can hide the basemap's own copies of them
export function lakeShore400BuildingFootprints(origin = LAKE_SHORE_400_CENTRE) {
  const [ox, oz] = shift(origin);
  return [TOWER, CANOPY].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
