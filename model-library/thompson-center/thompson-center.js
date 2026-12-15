/*
 * The James R. Thompson Center (100 W. Randolph St., the Loop; Murphy/Jahn, 1985; formerly the State of Illinois
 * Center), on the block bounded by Lake St (north), Clark St (east), Randolph St (south) and LaSalle St (west). Made for
 * Chicago Cityscape's Real-Time Development Map; standalone, not in the film. Google is renovating it as its Chicago
 * headquarters (opening planned for 2028) and keeps the form, so this is the building as it stands, nothing invented.
 * The Dubuffet sculpture ("Monument with Standing Beast") is artwork and is left out. There is no surface parking.
 *
 * Coordinates: local metres, x east, y up, z south, about THOMPSON_CENTER_CENTRE (the map's project dot); correct for
 * any origin. y = 0 is street grade, 180.8 m NAVD88 (2022 Cook County LiDAR bare earth across the block, 180.5-181.4).
 * The street grid here is turned 1.15 degrees clockwise from true north; the model is built in that "block frame"
 * (u along the Lake St wall, w along the LaSalle St wall, from the building's north-west corner) and turned to fit.
 *
 * MEASURED
 *   - Footprint: OSM way 230926922 ("Google Center", building=construction): the LaSalle wall 113.6 m, the Lake wall
 *     99.5 m, the Clark wall 62.0 m, and the curved south-east face, a true circular arc (fit residual under 0.1 m) of
 *     radius 114.1 m centred 4 m east of the building's north-west corner. Street centrelines: OSM ways 48785109
 *     (LaSalle), 48785112 / 435706056 (Clark), 1028896248-50 (Randolph), 1137194392 (Lake).
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus DTM; model-library/thompson-center/refs/lidar-heights.png and lidar-*.csv):
 *     main roof 72.5 m, flat; the sloped south-east face is concentric with the footprint arc at every height
 *     (radius 114.1 m at the colonnade top, 107.9 at 30.5 m, 99.6 at 49.5 m, 92.2 at 68.5 m, 90.7 at the roof),
 *     about 72 degrees from horizontal, with narrow terraces (0.7-1.3 m deep) at 30.5, 49.5 and 68.5 m; the
 *     colonnade's top at about 11.5 m. Where the cone passes inside the Clark wall (above 59 m) the north-east corner
 *     steps back with it, as the LiDAR shows (2-3 m off near that corner; noted below).
 *   - Rotunda: a cylinder 50 m across (LiDAR, both axes), centred 12 m east and 33 m north of the map dot, cut by a
 *     plane that falls toward Clark & Randolph from 93 m (north-west edge) to 76 m (south-east edge).
 * ASSUMED (from the Commons photos in model-library/thompson-center/refs/; see SOURCES.md)
 *   - 17 storeys at 4.26 m (72.5 / 17). The curtain wall: 1.5 m vertical ribs, a 1.0 m opaque spandrel per floor in
 *     white and pale blue panels with a few salmon ones, blue-grey vision glass with lighter panels.
 *   - Colonnade: round salmon-red columns 1.1 m across, 9 m tall, about every 9 m along the arc, LaSalle and Clark;
 *     a 2.5 m salmon-and-white checkered band on top (9-11.5 m); storefronts recessed 6 m behind the arc and 4 m
 *     behind the straight walls. The Lake St side has no arcade (the L runs over Lake St; not drawn).
 *   - Rotunda skin: pale glass with white ribs every 1.5 m and bands every 3 m; a white rim; a ribbed glass skylight.
 *   - Curbs (OSM centrelines, roadway widths assumed): LaSalle 16 m, Clark 11.6 m, Randolph 17 m, Lake 13 m. The
 *     plaza and sidewalks are one granite-grid paving; nine square concrete planters with shrubs ring the plaza.
 *
 * Sources: model-library/thompson-center/thompson-center.md. Counts are on the group as userData.counts (and in the
 * thompson-center.json sidecar): 2,886 triangles (48 instances: 30 columns, 9 planters, 9 shrubs), 12 materials,
 * six canvas textures of at most 512 px.
 */
export const THOMPSON_CENTER_CENTRE = [-87.6319, 41.88487];
// [west, south, east, north]: the block from curb to curb (building, plaza, sidewalks)
export const THOMPSON_CENTER_BBOX = [-87.63245, 41.88454, -87.63101, 41.8857];

// OSM way 230926922, the building's ground footprint, [lon, lat], closed
const FOOTPRINT_LL = [[-87.632139, 41.8846013], [-87.632035, 41.8846104], [-87.6320111, 41.884614],
  [-87.6319169, 41.8846281], [-87.6317716, 41.8846605], [-87.6316194, 41.8847088], [-87.6315808, 41.8847257],
  [-87.6314972, 41.8847624], [-87.6314423, 41.8847912], [-87.6313873, 41.8848201], [-87.6313364, 41.8848518],
  [-87.6312837, 41.8848867], [-87.631238, 41.8849241], [-87.6312024, 41.8849532], [-87.6311922, 41.8849615],
  [-87.6311238, 41.8850261], [-87.6311173, 41.8850323], [-87.6310946, 41.885058], [-87.6310734, 41.8850819],
  [-87.6310786, 41.8852651], [-87.6310841, 41.8854744], [-87.6310879, 41.8855958], [-87.6310892, 41.8856401],
  [-87.6311075, 41.8856398], [-87.6313885, 41.8856353], [-87.6316731, 41.8856307], [-87.6316898, 41.8856305],
  [-87.6317175, 41.8856301], [-87.6317461, 41.8856298], [-87.6317558, 41.8856296], [-87.6318394, 41.8856285],
  [-87.6320539, 41.8856246], [-87.6322903, 41.8856208], [-87.6322891, 41.8855746], [-87.6322846, 41.8854098],
  [-87.6322825, 41.8853308], [-87.6322781, 41.8851681], [-87.6322757, 41.8850793], [-87.6322715, 41.8849235],
  [-87.6322658, 41.8847129], [-87.6322627, 41.884598], [-87.632139, 41.8846013]];

// ---- The block frame: u east along the Lake St wall, w south along the LaSalle St wall, from the NW corner ----
const P0 = [-32.3, -83.4];                       // the building's NW corner, local metres about the centre (OSM)
const EU = [0.99978, -0.0211], EW = [0.0211, 0.99978];   // the grid's axes in local x, z (1.15 degrees)
const B = (u, w) => [P0[0] + u * EU[0] + w * EW[0], P0[1] + u * EU[1] + w * EW[1]];
const BD = (du, dw) => [du * EU[0] + dw * EW[0], du * EU[1] + dw * EW[1]];
const UE = 99.5;                                  // the Clark St wall (u); the LaSalle wall is u = 0, Lake is w = 0
const C = [4.0, -0.5];                            // centre of the footprint arc and of the sloped face's cone
const R0 = 114.1, R_STORE = 108, U_IN = 4, W_IN = 0.3, ARC_N = 64;
const Y_ARC = 9, Y_BAND = 11.5, Y_ROOF = 72.5, FLOOR = Y_ROOF / 17;
// The sloped south-east face, [height, radius about C], bottom to top (LiDAR); equal heights are terraces
const PROFILE = [[Y_ARC, R0], [Y_BAND, R0], [30.5, 107.9], [30.5, 106.6], [49.5, 99.6], [49.5, 98.9], [68.5, 92.2],
  [68.5, 91.3], [Y_ROOF, 90.7]];
const ROT = { c: [12, -33], r: 25, top: 84.5, slope: 0.34, dir: [0.617, 0.787], n: 72 };   // rotunda (LiDAR)
const CURB = { u0: -13.3, u1: 103.3, w0: -6.5, w1: 119.8 };                                // the block, curb to curb
const COL = {
  glass: 0x5d7a92, roof: 0x8b8d8c, terrace: 0xb9b6ae, column: 0xb55a4c, metal: 0xdfe2e3, paving: 0xbdb8ae,
  planter: 0x77726b, shrub: 0x5d7c45,
};

// Deterministic variation (no Math.random)
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const hex = (c) => "#" + c.toString(16).padStart(6, "0");

// The arc of radius r about C inside the box u in [uMin, uMax], w >= wMin: its east and west end angles
function thetaE(r, uMax = UE, wMin = 0) {
  const du = uMax - C[0], corner = Math.hypot(du, wMin - C[1]);
  return r > corner ? Math.acos(du / r) : Math.asin((wMin - C[1]) / r);
}
const thetaW = (r, uMin = 0) => Math.acos((uMin - C[0]) / r);
const arcPt = (r, t) => [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t)];
// That box cut by the disc of radius r, as a ring of [u, w] (the plan of the building at one height)
function rectDisc(r, uMin = 0, uMax = UE, wMin = 0, n = ARC_N) {
  const out = [[uMin, wMin]];
  const du = uMax - C[0];
  if (r > Math.hypot(du, wMin - C[1])) out.push([uMax, wMin]);
  const a = thetaE(r, uMax, wMin), b = thetaW(r, uMin);
  for (let i = 0; i <= n; i++) out.push(arcPt(r, a + (b - a) * i / n));
  return out;
}
const wWest = (r, uMin = 0) => C[1] + Math.sqrt(r * r - (uMin - C[0]) ** 2);
const wEast = (r, uMax = UE) => C[1] + Math.sqrt(Math.max(0, r * r - (uMax - C[0]) ** 2));
const uNorth = (r) => C[0] + Math.sqrt(r * r - C[1] * C[1]);
const CORNER_R = Math.hypot(UE - C[0], C[1]);    // the cone passes inside the NE corner above this radius's height
// The height where it does (the Clark wall's top at the corner), and the profile with that point added for the loft
const Y_STAR = (() => {
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const [y0, r0] = PROFILE[i], [y1, r1] = PROFILE[i + 1];
    if (r0 > CORNER_R && r1 <= CORNER_R) return y0 + (y1 - y0) * (r0 - CORNER_R) / (r0 - r1);
  }
  return Y_ROOF;
})();
const PROFILE_L = [...PROFILE.filter(([, r]) => r > CORNER_R), [Y_STAR, CORNER_R], ...PROFILE.filter(([, r]) => r <= CORNER_R)];

// Canvas textures (at most 512 px), repeating
function canvasTex(THREE, w, h, draw) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  draw(cv.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
// The curtain wall: 12 m (8 ribs) by two floors. Spandrels white and pale blue with a few salmon; blue-grey glass
const TILE_GLASS = [12, 2 * FLOOR];
function drawGlass(g, W, H) {
  const bay = W / 8, fl = H / 2, sp = fl * (1.0 / FLOOR);
  for (let f = 0; f < 2; f++) {
    const y0 = H - (f + 1) * fl;                  // the floor's top row (v runs up the canvas's rows from the bottom)
    for (let b = 0; b < 8; b++) {
      const k = hash(b, f + 3);
      g.fillStyle = k > 0.72 ? "#8ba3b6" : k > 0.4 ? "#6e889d" : "#5e788e";   // vision glass
      g.fillRect(b * bay, y0, bay, fl - sp);
      const s = hash(b + 11, f);
      g.fillStyle = (b + f) % 2 ? "#e6e5df" : (s > 0.8 ? "#cf8a74" : "#a9bccb");   // spandrel panels
      g.fillRect(b * bay, y0 + fl - sp, bay, sp);
    }
    g.fillStyle = "#eef0f0"; g.fillRect(0, y0 + fl - sp - 2, W, 3);              // the floor line
  }
  for (let b = 0; b <= 8; b++) {                 // the vertical ribs, a light face and a shadow edge
    g.fillStyle = "#e4e8ea"; g.fillRect(b * bay - 2, 0, 4, H);
    g.fillStyle = "rgba(30,40,50,0.35)"; g.fillRect(b * bay + 2, 0, 2, H);
  }
}
// The colonnade's top band: 1.25 m salmon and white squares, two rows (10 m by 2.5 m)
function drawFascia(g, W, H) {
  const s = H / 2;
  for (let r = 0; r < 2; r++) for (let i = 0; i < W / s; i++) {
    g.fillStyle = (i + r) % 2 ? "#ebe7df" : "#cc7461"; g.fillRect(i * s, r * s, s, s);
  }
  g.fillStyle = "#8d8a86"; for (let i = 0; i <= W / s; i++) g.fillRect(i * s - 1, 0, 2, H);
  g.fillRect(0, s - 1, W, 2);
}
// The storefronts: dark glass in salmon frames (3 m by 9 m)
function drawStore(g, W, H) {
  g.fillStyle = "#34495a"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#5b7487"; g.fillRect(0, 0, W, H * (2.5 / 9));
  g.fillStyle = "#c0685a";
  g.fillRect(0, 0, 5, H); g.fillRect(W - 5, 0, 5, H);
  for (const y of [2.5, 5.5]) g.fillRect(0, H * (1 - y / 9) - 3, W, 6);
}
// The rotunda: pale glass, white ribs every 1.5 m and bands every 3 m (6 m square)
function drawRot(g, W, H) {
  g.fillStyle = "#93aabb"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#a9bdcb"; g.fillRect(0, 0, W / 2, H / 2); g.fillRect(W / 2, H / 2, W / 2, H / 2);
  g.fillStyle = "#eef1f2";
  for (let i = 0; i < 4; i++) g.fillRect(i * W / 4 - 2, 0, 4, H);
  for (let i = 0; i < 2; i++) g.fillRect(0, i * H / 2 - 2, W, 4);
}
// The skylight seen from above: glass, rings and radial ribs, over the whole 50 m cap
function drawSky(g, W, H) {
  g.fillStyle = "#8ea6b8"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#e9edef"; g.lineWidth = 3;
  for (let r = W * 0.08; r < W / 2; r += W * 0.06) { g.beginPath(); g.arc(W / 2, H / 2, r, 0, Math.PI * 2); g.stroke(); }
  for (let a = 0; a < 36; a++) {
    const t = a * Math.PI / 18; g.beginPath(); g.moveTo(W / 2 + Math.cos(t) * W * 0.08, H / 2 + Math.sin(t) * W * 0.08);
    g.lineTo(W / 2 + Math.cos(t) * W / 2, H / 2 + Math.sin(t) * W / 2); g.stroke();
  }
  g.fillStyle = "#dfe4e6"; g.beginPath(); g.arc(W / 2, H / 2, W * 0.07, 0, Math.PI * 2); g.fill();
}
// Granite paving, 1.5 m squares (6 m tile)
function drawPaving(g, W, H) {
  const s = W / 4;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const k = hash(i + 40, j); g.fillStyle = k > 0.66 ? "#c4bfb5" : k > 0.33 ? "#bab5ab" : "#b2ada3";
    g.fillRect(i * s, j * s, s, s);
  }
  g.fillStyle = "#9e998f"; for (let i = 0; i <= 4; i++) { g.fillRect(i * s - 1, 0, 2, H); g.fillRect(0, i * s - 1, W, 2); }
}

// Triangle buckets, one per material; winding follows each vertex normal so faces point out
class Bucket {
  constructor() { this.p = []; this.n = []; this.uv = []; }
  tri(a, b, c, na, nb, nc, ta, tb, tc) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const x = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const s = (na[0] + nb[0] + nc[0]) * x[0] + (na[1] + nb[1] + nc[1]) * x[1] + (na[2] + nb[2] + nc[2]) * x[2];
    if (s < 0) { [b, c] = [c, b]; [nb, nc] = [nc, nb]; [tb, tc] = [tc, tb]; }
    this.p.push(...a, ...b, ...c); this.n.push(...na, ...nb, ...nc); this.uv.push(...ta, ...tb, ...tc);
  }
  quad(a, b, c, d, na, nb, nc, nd, ta, tb, tc, td) { this.tri(a, b, c, na, nb, nc, ta, tb, tc); this.tri(a, c, d, na, nc, nd, ta, tc, td); }
  // A flat polygon from a 2D contour (and holes): to3 maps [s, t] to a point, uv maps [s, t] to texture coordinates
  poly(contour, holes, normal, to3, uv) {
    const tris = this.THREE.ShapeUtils.triangulateShape(contour.map(([s, t]) => new this.THREE.Vector2(s, t)),
      holes.map((h) => h.map(([s, t]) => new this.THREE.Vector2(s, t))));
    const all = [...contour, ...holes.flat()];
    for (const [i, j, k] of tris) this.tri(to3(all[i]), to3(all[j]), to3(all[k]), normal, normal, normal, uv(all[i]), uv(all[j]), uv(all[k]));
  }
  get count() { return this.p.length / 9; }
}
const norm3 = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };

export function buildThompsonCenter({ THREE, origin = THOMPSON_CENTER_CENTRE, plaza = true } = {}) {
  const group = new THREE.Group();
  group.name = "thompson-center";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);

  const mat = (name, color, o = {}) => Object.assign(new THREE.MeshStandardMaterial({
    color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, map: o.map ?? null }), { name });
  const tex = (w, h, d) => canvasTex(THREE, w, h, d);
  const M = {
    glass: mat("tc-curtain-wall", 0xffffff, { map: tex(512, 512, drawGlass), rough: 0.55, metal: 0.15 }),
    fascia: mat("tc-colonnade-band", 0xffffff, { map: tex(256, 64, drawFascia), rough: 0.7 }),
    store: mat("tc-storefront", 0xffffff, { map: tex(128, 384, drawStore), rough: 0.55, metal: 0.1 }),
    rot: mat("tc-rotunda-glass", 0xffffff, { map: tex(256, 256, drawRot), rough: 0.55, metal: 0.15 }),
    sky: mat("tc-skylight", 0xffffff, { map: tex(512, 512, drawSky), rough: 0.55, metal: 0.15 }),
    roof: mat("tc-roof", COL.roof), terrace: mat("tc-terrace", COL.terrace), metal: mat("tc-white-metal", COL.metal, { rough: 0.6, metal: 0.1 }),
    column: mat("tc-columns", COL.column, { rough: 0.6, metal: 0.1 }),
    paving: mat("tc-paving", 0xffffff, { map: tex(256, 256, drawPaving) }),
    planter: mat("tc-planters", COL.planter), shrub: mat("tc-shrubs", COL.shrub),
  };
  const bk = {}; const get = (k) => (bk[k] ||= Object.assign(new Bucket(), { THREE }));
  const P3 = ([u, w], y) => { const [x, z] = B(u, w); return [x, y, z]; };
  const N3 = (du, dw, dy = 0) => { const [x, z] = BD(du, dw); return norm3([x, dy, z]); };
  const UP = [0, 1, 0], DOWN = [0, -1, 0];

  // ---- The sloped south-east face: a cone about C, lofted between profile heights and clipped by the walls ----
  // A band between two [y, r] rings; u texture = arc length, v = height, so floors stay level on the slope
  function loft(b, [y0, r0], [y1, r1], box0 = [0, UE, 0], box1 = box0, tile = TILE_GLASS, vOff = 0) {
    const a0 = thetaE(r0, box0[1], box0[2]), b0 = thetaW(r0, box0[0]);
    const a1 = thetaE(r1, box1[1], box1[2]), b1 = thetaW(r1, box1[0]);
    let lo = null;
    for (let i = 0; i <= ARC_N; i++) {
      const t0 = a0 + (b0 - a0) * i / ARC_N, t1 = a1 + (b1 - a1) * i / ARC_N;
      const p = P3(arcPt(r0, t0), y0), q = P3(arcPt(r1, t1), y1);
      const nP = y1 === y0 ? UP : N3(Math.cos(t0) * (y1 - y0), Math.sin(t0) * (y1 - y0), r0 - r1);
      const nQ = y1 === y0 ? UP : N3(Math.cos(t1) * (y1 - y0), Math.sin(t1) * (y1 - y0), r0 - r1);
      const tp = [r0 * t0 / tile[0], (y0 - vOff) / tile[1]], tq = [r1 * t1 / tile[0], (y1 - vOff) / tile[1]];
      if (lo) b.quad(lo.p, p, q, lo.q, lo.nP, nP, nQ, lo.nQ, lo.tp, tp, tq, lo.tq);
      lo = { p, q, nP, nQ, tp, tq };
    }
  }
  for (let i = 0; i < PROFILE_L.length - 1; i++) {
    const [ya] = PROFILE_L[i], [yb] = PROFILE_L[i + 1];
    const k = i === 0 ? "fascia" : ya === yb ? "terrace" : "glass";
    loft(get(k), PROFILE_L[i], PROFILE_L[i + 1], [0, UE, 0], [0, UE, 0], k === "fascia" ? [10, 2.5] : TILE_GLASS, k === "fascia" ? Y_ARC : 0);
  }

  // ---- The straight walls (vertical planes) ----
  const yStar = Y_STAR;
  const upper = PROFILE.slice(1);                 // from the band's top up
  const tG = ([s, y]) => [s / TILE_GLASS[0], y / TILE_GLASS[1]];
  // LaSalle wall, u = 0
  get("glass").poly([[0, Y_BAND], ...upper.map(([y, r]) => [wWest(r), y]), [0, Y_ROOF]], [], N3(-1, 0),
    ([w, y]) => P3([0, w], y), tG);
  // Clark wall, u = UE, up to where the cone passes inside the corner
  get("glass").poly([[0, Y_BAND], ...upper.filter(([, r]) => r > CORNER_R).map(([y, r]) => [wEast(r), y]), [0, yStar]], [],
    N3(1, 0), ([w, y]) => P3([UE, w], y), tG);
  // Lake wall, w = 0, full height from the ground (no arcade on Lake St)
  get("glass").poly([[0, 0], [UE, 0], [UE, yStar], ...upper.filter(([, r]) => r <= CORNER_R).map(([y, r]) => [uNorth(r), y]),
    [0, Y_ROOF]], [], N3(0, -1), ([u, y]) => P3([u, 0], y), tG);
  // The colonnade band on the straight walls
  const tF = ([s, y]) => [s / 10, (y - Y_ARC) / 2.5];
  get("fascia").poly([[0, Y_ARC], [wWest(R0), Y_ARC], [wWest(R0), Y_BAND], [0, Y_BAND]], [], N3(-1, 0), ([w, y]) => P3([0, w], y), tF);
  get("fascia").poly([[0, Y_ARC], [wEast(R0), Y_ARC], [wEast(R0), Y_BAND], [0, Y_BAND]], [], N3(1, 0), ([w, y]) => P3([UE, w], y), tF);

  // ---- The roof and the colonnade's ceiling ----
  get("roof").poly(rectDisc(PROFILE[PROFILE.length - 1][1]), [], UP, (p) => P3(p, Y_ROOF), ([u, w]) => [u / 20, w / 20]);
  const inner = rectDisc(R_STORE, U_IN, UE - U_IN, W_IN);
  get("metal").poly(rectDisc(R0), [inner.slice().reverse()], DOWN, (p) => P3(p, Y_ARC), ([u, w]) => [u / 10, w / 10]);
  // Storefronts behind the columns: the arc at R_STORE, then the LaSalle and Clark sides
  const tS = (s, y) => [s / 3, y / 9];
  {
    const a = thetaE(R_STORE, UE - U_IN, W_IN), b = thetaW(R_STORE, U_IN), s = get("store");
    for (let i = 0; i < ARC_N; i++) {
      const t0 = a + (b - a) * i / ARC_N, t1 = a + (b - a) * (i + 1) / ARC_N;
      const n0 = N3(Math.cos(t0), Math.sin(t0)), n1 = N3(Math.cos(t1), Math.sin(t1));
      const p0 = arcPt(R_STORE, t0), p1 = arcPt(R_STORE, t1);
      s.quad(P3(p0, 0), P3(p1, 0), P3(p1, Y_ARC), P3(p0, Y_ARC), n0, n1, n1, n0,
        tS(R_STORE * t0, 0), tS(R_STORE * t1, 0), tS(R_STORE * t1, Y_ARC), tS(R_STORE * t0, Y_ARC));
    }
    const wl = wWest(R_STORE, U_IN), wr = wEast(R_STORE, UE - U_IN);
    s.poly([[W_IN, 0], [wl, 0], [wl, Y_ARC], [W_IN, Y_ARC]], [], N3(-1, 0), ([w, y]) => P3([U_IN, w], y), ([w, y]) => tS(w, y));
    s.poly([[W_IN, 0], [wr, 0], [wr, Y_ARC], [W_IN, Y_ARC]], [], N3(1, 0), ([w, y]) => P3([UE - U_IN, w], y), ([w, y]) => tS(w, y));
    // the arcades' north ends, at the Lake St wall's back face
    s.poly([[0, 0], [U_IN, 0], [U_IN, Y_ARC], [0, Y_ARC]], [], N3(0, 1), ([u, y]) => P3([u, W_IN], y), ([u, y]) => tS(u, y));
    s.poly([[UE - U_IN, 0], [UE, 0], [UE, Y_ARC], [UE - U_IN, Y_ARC]], [], N3(0, 1), ([u, y]) => P3([u, W_IN], y), ([u, y]) => tS(u, y));
  }

  // ---- The rotunda: a cylinder cut by a plane falling toward Clark & Randolph, with a ribbed skylight ----
  {
    const { c, r, top, slope, dir, n } = ROT, yb = Y_ROOF - 0.3, rim = 0.8;
    const yTop = (x, z) => top - slope * ((x - c[0]) * dir[0] + (z - c[1]) * dir[1]);
    const ring = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, x = c[0] + r * Math.cos(a), z = c[1] + r * Math.sin(a);
      ring.push({ a, x, z, y: yTop(x, z), nr: [Math.cos(a), 0, Math.sin(a)] });
    }
    const rs = get("rot"), rm = get("metal"), sk = get("sky"), tR = (a, y) => [a * r / 6, y / 6];
    for (let i = 0; i < n; i++) {
      const p = ring[i], q = ring[i + 1];
      rs.quad([p.x, yb, p.z], [q.x, yb, q.z], [q.x, q.y - rim, q.z], [p.x, p.y - rim, p.z], p.nr, q.nr, q.nr, p.nr,
        tR(p.a, yb), tR(q.a, yb), tR(q.a, q.y - rim), tR(p.a, p.y - rim));
      rm.quad([p.x, p.y - rim, p.z], [q.x, q.y - rim, q.z], [q.x, q.y, q.z], [p.x, p.y, p.z], p.nr, q.nr, q.nr, p.nr,
        [0, 0], [1, 0], [1, 1], [0, 1]);
    }
    const nTop = norm3([slope * dir[0], 1, slope * dir[1]]);
    const cen = [c[0], top, c[1]], tK = (x, z) => [(x - c[0] + r) / (2 * r), 1 - (z - c[1] + r) / (2 * r)];
    for (let i = 0; i < n; i++) {
      const p = ring[i], q = ring[i + 1];
      sk.tri(cen, [p.x, p.y, p.z], [q.x, q.y, q.z], nTop, nTop, nTop, tK(c[0], c[1]), tK(p.x, p.z), tK(q.x, q.z));
    }
  }

  // ---- The plaza and sidewalks, curb to curb, 0.15 m high ----
  if (plaza) {
    const pv = get("paving"), { u0, u1, w0, w1 } = CURB, h = 0.15;
    pv.poly([[u0, w0], [u1, w0], [u1, w1], [u0, w1]], [], UP, (p) => P3(p, h), ([u, w]) => [u / 6, w / 6]);
    const sides = [[[u0, w0], [u1, w0], N3(0, -1)], [[u1, w0], [u1, w1], N3(1, 0)], [[u1, w1], [u0, w1], N3(0, 1)], [[u0, w1], [u0, w0], N3(-1, 0)]];
    for (const [a, b, nn] of sides) pv.quad(P3(a, -0.1), P3(b, -0.1), P3(b, h), P3(a, h), nn, nn, nn, nn, [0, 0], [1, 0], [1, 0.03], [0, 0.03]);
  }

  // ---- Merge each bucket into one mesh ----
  let tris = 0;
  const used = new Set();
  for (const [k, b] of Object.entries(bk)) {
    if (!b.count) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    const m = new THREE.Mesh(g, M[k]); m.name = `thompson-center-${k}`; group.add(m);
    tris += b.count; used.add(k);
  }

  // ---- Instanced: the colonnade's columns, the plaza's planters and shrubs ----
  const dummy = new THREE.Object3D();
  const inst = (geo, material, list, name, k) => {
    const im = new THREE.InstancedMesh(geo, material, list.length); im.name = name;
    list.forEach(([x, y, z, s = 1, ry = 0], i) => { dummy.position.set(x, y, z); dummy.scale.set(s, s, s); dummy.rotation.set(0, ry, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    group.add(im); used.add(k);
    tris += list.length * (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
  };
  const cols = [];
  {
    const rc = R0 - 0.7, a = thetaE(rc), b = thetaW(rc), len = rc * (b - a), n = Math.round(len / 9);
    for (let i = 0; i <= n; i++) { const [x, z] = B(...arcPt(rc, a + (b - a) * i / n)); cols.push([x, Y_ARC / 2, z]); }
    const wl = wWest(rc) - 4, wr = wEast(rc) - 4;
    for (let i = 1, n2 = Math.round(wl / 9); i < n2; i++) { const [x, z] = B(0.7, wl * i / n2); cols.push([x, Y_ARC / 2, z]); }
    for (let i = 1, n3 = Math.round(wr / 9); i < n3; i++) { const [x, z] = B(UE - 0.7, wr * i / n3); cols.push([x, Y_ARC / 2, z]); }
  }
  inst(new THREE.CylinderGeometry(0.55, 0.55, Y_ARC, 12, 1, true), M.column, cols, "thompson-center-columns", "column");
  if (plaza) {
    const pl = [], sh = [];
    for (let i = 0; i < 9; i++) {
      const t = (36 + i * 6.2) * Math.PI / 180, [x, z] = B(...arcPt(R0 + 9, t));
      pl.push([x, 0.5, z, 1, t]); sh.push([x, 1.15, z, 0.85 + 0.2 * hash(i, 7), i]);
    }
    inst(new THREE.BoxGeometry(2, 0.7, 2), M.planter, pl, "thompson-center-planters", "planter");
    inst(new THREE.IcosahedronGeometry(0.9, 0), M.shrub, sh, "thompson-center-shrubs", "shrub");
  }
  group.userData.counts = { triangles: Math.round(tris), materials: used.size };
  return group;
}

// The block's offset from the reference centre to origin, local metres
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(THOMPSON_CENTER_CENTRE[0] - origin[0]) * k, (origin[1] - THOMPSON_CENTER_CENTRE[1]) * 111070];
}

// The block from curb to curb (building, plaza and sidewalks), one ring of [x, z] local metres round origin: clears the
// city layer's buildings and trees
export function thompsonCenterSite(origin = THOMPSON_CENTER_CENTRE) {
  const [ox, oz] = shift(origin), { u0, u1, w0, w1 } = CURB;
  return [[u0, w0], [u1, w0], [u1, w1], [u0, w1]].map(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
}

// The building's footprint (OSM way 230926922) for the Development Map's `replaces`, so it can hide the basemap's own
// extrusion there: flat closed rings [x, z, x, z, ...] of local metres round origin, the same form as
// lakeShore400BuildingFootprints(). x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070.
export function thompsonCenterBuildingFootprints(origin = THOMPSON_CENTER_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const ring = FOOTPRINT_LL[0][0] === FOOTPRINT_LL[FOOTPRINT_LL.length - 1][0] && FOOTPRINT_LL[0][1] === FOOTPRINT_LL[FOOTPRINT_LL.length - 1][1]
    ? FOOTPRINT_LL : [...FOOTPRINT_LL, FOOTPRINT_LL[0]];
  return [ring.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * 111070])];
}
