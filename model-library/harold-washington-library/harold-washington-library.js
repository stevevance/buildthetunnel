/*
 * Harold Washington Library Center, the Chicago Public Library's main library, 400 S State St, in the Loop. Hammond, Beeby
 * and Babka (Thomas Beeby), opened October 7, 1991; ten floors. The seven painted aluminum acroteria on the roof (Kent
 * Bloomer, with owls by Raymond Kaskey) were added in 1993. For Chicago Cityscape's Development Map. 54,728 triangles,
 * 13 materials.
 *
 * It replaces OpenStreetMap way 28292694. It does not draw the elevated tracks or the station on Van Buren St.
 *
 * Where the numbers come from (sources: harold-washington-library.md):
 *   - Measured, Cook County's 2022 LiDAR (+-0.3 m), above the street at 593.0 ft NAVD88: the plan and its 1.35 degree turn, the
 *     vault (ridge 55.5 m, eaves 50.2 m), the lower roofs and gable slopes, the tips of the ornaments (51 and 56 m).
 *   - Measured, Cook County's 2025 orthophoto (+-0.4 m): the glazed crossing, roof openings, ornament widths, planting beds.
 *   - Published (Emporis, as quoted by a search result; the page itself was not opened): 125 ft to the cornice line and 182 ft to
 *     the top of the vault. Both agree with the LiDAR.
 *   - Scaled from open photos (+-0.7 m): bay spacing and widths, arches, base, bands, brackets, swags, entrances.
 * Assumed: most of the west side (only its south end shows in an open photo), the north side's street level, the depth of
 * recesses, the exact count of leaves, the bracing behind the ornaments, tree sizes, slight color variation in the masonry.
 * Left out: the building's name and all lettering, flags, medallions' faces, street lamps.
 *
 * Local meters, x east, y up, z south, from "origin" ([lon, lat]). Inside, u runs east and v south along the building's own walls.
 */
export const HAROLD_WASHINGTON_LIBRARY_CENTRE = [-87.6282025, 41.8763137];
export const HAROLD_WASHINGTON_LIBRARY_BBOX = [-87.628670, 41.875710, -87.627710, 41.876870];
const KZ = 111070, kxAt = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const local = ([lon0, lat0]) => { const kx = kxAt(lat0); return (lon, lat) => [(lon - lon0) * kx, (lat0 - lat) * KZ]; };
const TURN = 1.35 * Math.PI / 180;

// OpenStreetMap way 28292694 (its corners), [lon, lat]
const OSM_RING = [[-87.6285714, 41.8758303], [-87.6285923, 41.8768034], [-87.6278453, 41.8768119], [-87.6278385, 41.8758393]];

/* The basemap buildings this model replaces: closed rings of local meters round "origin" */
export function haroldWashingtonLibraryBuildingFootprints(origin = HAROLD_WASHINGTON_LIBRARY_CENTRE) {
  const L = local(origin), r = OSM_RING.flatMap(([lon, lat]) => L(lon, lat));
  return [[...r, r[0], r[1]]];
}
export const haroldWashingtonLibrarySite = haroldWashingtonLibraryBuildingFootprints;

// ---- the building, in meters ----
const HU = 31.5, HV = 54.9;                       // brick wall planes: half width (east-west), half depth (north-south)
const OVER = 1.8, RET = 7;                        // the cornice's overhang; the brick returns on Plymouth Ct
const BASE = 10, BRICK_TOP = 36.8, CORNICE = 38.1;
const APEX = 49.9, CORNER = 43.7;                 // the gables' top line, middle and ends
const VW = 11.7, VR = 15.25, VTOP = 55.5, VEAVE = VTOP - VR + Math.sqrt(VR * VR - VW * VW);   // the vault
const GU = HU - 0.3, GV = HV - 0.3;               // the glass gables' planes
const VEND = { u: 29.6, v: 52.3 }, SKY = 16.1;    // the vault's ends; how far the winter garden's glass reaches
const BANDS = [15, 19.7, 24.4, 29.1];
const BAY = { r0: 4.25, r1: 2.6, y0: 10.4, spring: 28.7, steps: 4, depth: 1.9 };
const lineU = (u) => APEX - (APEX - CORNER) * Math.min(1, Math.abs(u) / GU);
const lineV = (v) => APEX - (APEX - CORNER) * Math.min(1, Math.abs(v) / GV);
const vaultY = (d) => VTOP - VR + Math.sqrt(VR * VR - d * d);

export function buildHaroldWashingtonLibrary({ THREE, origin = HAROLD_WASHINGTON_LIBRARY_CENTRE }) {
  const [cx, cz] = local(origin)(...HAROLD_WASHINGTON_LIBRARY_CENTRE);
  const group = new THREE.Group();
  group.name = "harold-washington-library";
  group.position.set(cx, 0, cz);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build
  const hex = (h, f = 1) => { const c = new THREE.Color(h); return [c.r * f, c.g * f, c.b * f]; };

  // ======== textures, near white where vertex colors tint them ========
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const gray = (v) => { const k = Math.round(255 * v); return "rgb(" + k + "," + k + "," + k + ")"; };
  // masonry in running bond: columns, rows, joint in pixels, darkest block
  const bond = (cols, rows, joint, low, mortar) => canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = mortar; c.fillRect(0, 0, w, h);
    const bw = w / cols, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let i = 0; i <= cols; i++) {
      c.fillStyle = gray(low + rnd() * (1 - low));
      const x = i * bw - (r % 2) * bw / 2;
      c.fillRect(x + joint / 2, r * bh + joint / 2, bw - joint, bh - joint);
    }
  });
  const seams = canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#f4f4f4"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { c.fillStyle = "#cfcfcf"; c.fillRect(i * 64, 0, 5, h); c.fillStyle = "#ffffff"; c.fillRect(i * 64 + 5, 0, 5, h); }
    for (let i = 0; i < 260; i++) { c.fillStyle = "rgba(90,100,90,0.05)"; c.fillRect(rnd() * w, rnd() * h, 3, 14 + rnd() * 40); }
  });
  // a grid of glass panes, n x n to a tile, in slightly different shades
  const panes = (n, frame, shades, bar) => canvas(512, 512, (c, w, h) => {
    c.fillStyle = frame; c.fillRect(0, 0, w, h);
    const s = w / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = shades[Math.floor(rnd() * shades.length)]; c.fillRect(x * s + bar / 2, y * s + bar / 2, s - bar, s - bar); }
  });
  // one tall window: three lights wide, a green spandrel at each floor; the arch cuts its top corners off
  const windowTex = canvas(256, 1024, (c, w, h) => {
    c.fillStyle = "#4b6f62"; c.fillRect(0, 0, w, h);
    const rows = 14, rh = h / rows, xs = [12, 78, 184, 244];
    for (let r = 0; r < rows; r++) for (let i = 0; i < 3; i++) {
      if (r > 2 && r % 3 === 2) { c.fillStyle = "#3b5a4f"; c.fillRect(xs[i] + 4, r * rh + rh * 0.45, xs[i + 1] - xs[i] - 10, rh * 0.5); }
      const hh = r > 2 && r % 3 === 2 ? rh * 0.36 : rh - 7;
      c.fillStyle = ["#26333a", "#2d3c44", "#35464e", "#222d33"][Math.floor(rnd() * 4)]; c.fillRect(xs[i] + 4, r * rh + 4, xs[i + 1] - xs[i] - 10, hh);
    }
  });
  const doorTex = canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#a5843f"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#2c3134";
    for (let i = 0; i < 4; i++) c.fillRect(14 + i * 60, 112, 46, 132);
    for (let i = 0; i < 3; i++) c.fillRect(14 + i * 79, 12, 70, 84);
  });

  /*
   * One bucket of triangles per material. "tile" is the size in meters of one repeat of its texture; texture coordinates come
   * from the position, on whichever plane the triangle faces most, unless given.
   */
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, ...o });
  const M = {
    brick: { tile: 6, mat: std({ map: bond(30, 72, 2, 0.86, "#cbbdb4"), roughness: 0.92 }) },
    ashlar: { tile: 7.2, mat: std({ map: bond(5, 10, 5, 0.84, "#b9aca6"), roughness: 0.9 }) },
    rustic: { tile: 7, mat: std({ map: bond(5, 8, 14, 0.7, "#7d7470"), roughness: 0.95 }) },
    plain: { tile: 1, mat: std({}) },
    metal: { tile: 1, mat: std({ roughness: 0.7, metalness: 0.1 }) },
    roof: { tile: 2.4, mat: std({ map: seams, roughness: 0.75, metalness: 0.05 }) },
    gable: { tile: 6, mat: std({ map: panes(4, "#5c8474", ["#2f3e4b", "#364755", "#40525f", "#2a3743"], 13), roughness: 0.55, metalness: 0.1 }) },
    curtain: { tile: 5.6, mat: std({ map: panes(4, "#456759", ["#32463f", "#3a5048", "#435b52", "#2d3f39"], 13), roughness: 0.55, metalness: 0.1 }) },
    sky: { tile: 6, mat: std({ map: panes(4, "#90a9ac", ["#31465a", "#37506a", "#3f5a74", "#2b3e52"], 9), roughness: 0.5, metalness: 0.1 }) },
    window: { tile: 1, mat: std({ map: windowTex, roughness: 0.6, metalness: 0.1 }) },
    door: { tile: 1, mat: std({ map: doorTex, roughness: 0.6, metalness: 0.15 }) },
    paving: { tile: 6, mat: std({ map: bond(4, 4, 4, 0.92, "#c4c1ba"), roughness: 0.95 }) },
    leaf: { tile: 1, mat: std({ roughness: 1 }) },
  };
  for (const k in M) Object.assign(M[k], { p: [], t: [], c: [] });
  const cosT = Math.cos(TURN), sinT = Math.sin(TURN);
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, f = 1) => [a[0] + b[0] * f, a[1] + b[1] * f, a[2] + b[2] * f];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  // a triangle, counterclockwise from outside, points as [u, y, v]
  const tri = (m, a, b, c, col, uv) => {
    const k = M[m], n = cross(sub(b, a), sub(c, a));
    if (Math.hypot(...n) < 1e-7) return;
    const ax = Math.abs(n[1]) > 0.75 * Math.hypot(...n) ? 1 : Math.abs(n[0]) > Math.abs(n[2]) ? 0 : 2;
    [a, b, c].forEach((q, i) => {
      k.p.push(q[0] * cosT + q[2] * sinT, q[1], -q[0] * sinT + q[2] * cosT);
      if (uv) k.t.push(uv[i][0], uv[i][1]); else k.t.push((ax === 0 ? q[2] : q[0]) / k.tile, (ax === 1 ? q[2] : q[1]) / k.tile);
      k.c.push(...col);
    });
  };
  const quad = (m, a, b, c, d, col, uv) => { tri(m, a, b, c, col, uv && [uv[0], uv[1], uv[2]]); tri(m, a, c, d, col, uv && [uv[0], uv[2], uv[3]]); };
  // a box between two corners
  const box = (m, u0, u1, y0, y1, v0, v1, col) => {
    const P = (i, j, k) => [i ? u1 : u0, j ? y1 : y0, k ? v1 : v0];
    quad(m, P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1), col); quad(m, P(1, 0, 0), P(0, 0, 0), P(0, 1, 0), P(1, 1, 0), col);
    quad(m, P(1, 0, 1), P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), col); quad(m, P(0, 0, 0), P(0, 0, 1), P(0, 1, 1), P(0, 1, 0), col);
    quad(m, P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0), col); quad(m, P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1), col);
  };
  // a straight bar from a to b, w wide (level) and h high
  const beam = (m, a, b, w, h, col, caps = true) => {
    const d = norm(sub(b, a)); let s = cross(d, [0, 1, 0]); s = Math.hypot(...s) < 0.05 ? [1, 0, 0] : norm(s);
    const t = cross(s, d), at = (p, i, j) => add(add(p, s, i * w / 2), t, j * h / 2), R = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) { const [p, q] = [R[i], R[(i + 1) % 4]]; quad(m, at(a, ...p), at(a, ...q), at(b, ...q), at(b, ...p), col); }
    if (caps) { quad(m, ...R.slice().reverse().map((r) => at(a, ...r)), col); quad(m, ...R.map((r) => at(b, ...r)), col); }
  };
  // triangles of a flat outline with holes; f places [x, y], and "flip" turns the face over
  const plate = (m, outline, holes, f, col, flip = false) => {
    const V = (r) => r.map(([x, y]) => new THREE.Vector2(x, y)), all = [outline, ...holes].flat();
    for (const t of THREE.ShapeUtils.triangulateShape(V(outline), holes.map(V))) {
      let [a, b, c] = t.map((i) => all[i]);
      if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) !== flip) [b, c] = [c, b];
      tri(m, f(a), f(b), f(c), col);
    }
  };
  // a slab: an outline of [u, v] between two heights
  const slab = (m, ring, y0, y1, col, bottom = true) => {
    let area = 0; ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; area += p[0] * q[1] - q[0] * p[1]; });
    const r = area > 0 ? ring.slice().reverse() : ring;
    r.forEach((p, i) => { const q = r[(i + 1) % r.length]; quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], col); });
    plate(m, r, [], ([x, y]) => [x, y1, y], col, true);
    if (bottom) plate(m, r, [], ([x, y]) => [x, y0, y], col);
  };
  // a low-detail ellipsoid on three axes
  const blob = (m, c, U, V, W, col, n = 8, k = 5) => {
    const P = (i, j) => { const a = i / n * 2 * Math.PI, b = j / k * Math.PI; return add(add(add(c, U, Math.sin(b) * Math.cos(a)), V, Math.cos(b)), W, Math.sin(b) * Math.sin(a)); };
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
      const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], o = sub(q[2], c), n1 = cross(sub(q[1], q[0]), sub(q[2], q[0])), n2 = cross(sub(q[2], q[0]), sub(q[3], q[0]));
      const s = (Math.hypot(...n1) > Math.hypot(...n2) ? n1 : n2).reduce((x, y, z) => x + y * o[z], 0);
      if (s > 0) quad(m, ...q, col); else quad(m, q[3], q[2], q[1], q[0], col);
    }
  };

  // colors
  const BRICK = hex("#a65848"), PALE = hex("#b87363"), GRANITE = hex("#8f584c"), ROUGH = hex("#8a5145"), TERRA = hex("#a85d4c");
  const GREEN = hex("#5f8a7a"), DARK = hex("#486b5e"), PATINA = hex("#7fae9b"), LIGHT = hex("#a3c6b6"), ROOF = hex("#a5c7b4"), WHITE = [1, 1, 1];

  /*
   * The four fronts. Each has its own frame: s to the right along the wall as you face it, y up, o out from the brick.
   * "half" is half the wall's length and "bays" are the middles of its arched bays.
   */
  const F = {
    E: { along: [0, -1], out: [1, 0], H: HU, half: HV, bays: [-41.6, -20.8, 0, 20.8, 41.6], ext: 1 },
    S: { along: [1, 0], out: [0, 1], H: HV, half: HU, bays: [-18.5, 0, 18.5], ext: 0 },
    N: { along: [-1, 0], out: [0, -1], H: HV, half: HU, bays: [-18.5, 0, 18.5], ext: 0 },
    W: { along: [0, 1], out: [-1, 0], H: HU, half: HV, bays: [], ext: 1 },
  };
  const at = (f) => (s, y, o) => [f.along[0] * s + f.out[0] * (f.H + o), y, f.along[1] * s + f.out[1] * (f.H + o)];
  // a box in a front's frame
  const fbox = (m, f, s0, s1, y0, y1, o0, o1, col) => { const A = at(f), a = A(s0, 0, o0), b = A(s1, 0, o1); box(m, Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1, Math.min(a[2], b[2]), Math.max(a[2], b[2]), col); };
  // half an arch's outline, right foot to left foot, going over the top
  const arch = (s, r, y0, spring, n = 14) => { const q = [[s + r, y0]]; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; q.push([s + r * Math.cos(a), spring + r * Math.sin(a)]); } q.push([s - r, y0]); return q; };
  // the strip between two arch lines (each at its own depth): a stepped reveal or a flat ring
  const strip = (m, A, p, q, op, oq, col) => { for (let i = 0; i < p.length - 1; i++) quad(m, A(...p[i], op), A(...p[i + 1], op), A(...q[i + 1], oq), A(...q[i], oq), typeof col === "function" ? col((p[i][1] + p[i + 1][1]) / 2) : col); };
  // the same outline with its straight jambs cut where the pale bands cross them
  const cutArch = (s, r) => {
    const q = arch(s, r, BAY.y0, BAY.spring), ys = BANDS.filter((y) => y < BAY.spring).flatMap((y) => [y - 0.17, y + 0.17]);
    return [q[0], ...ys.map((y) => [s + r, y]), ...q.slice(1, -1), ...ys.slice().reverse().map((y) => [s - r, y]), q[q.length - 1]];
  };
  const banded = (y) => BANDS.some((b) => Math.abs(b - y) < 0.05) ? PALE : BRICK;

  for (const key in F) {
    const f = F[key], A = at(f), west = key === "W";
    // the parts of the wall that are masonry: all of it, or the two returns on Plymouth Ct
    const runs = west ? [[-f.half, -f.half + RET], [f.half - RET, f.half]] : [[-f.half, f.half]];
    for (const [s0, s1] of runs) {
      // ---- brick, with an arched opening for each bay ----
      plate("brick", [[s0, BASE - 0.1], [s1, BASE - 0.1], [s1, BRICK_TOP], [s0, BRICK_TOP]], f.bays.map((s) => arch(s, BAY.r0, BAY.y0, BAY.spring)), ([s, y]) => A(s, y, 0), BRICK);
      // ---- granite base, with the entrance arches; it stands 0.35 m in front of the brick ----
      const e = 0.35, b0 = s0 === -f.half ? s0 - e : s0, b1 = s1 === f.half ? s1 + e : s1;
      plate("ashlar", [[b0, 0], [b1, 0], [b1, BASE], [b0, BASE]], f.bays.map((s) => arch(s, 1.9, 0, 2.6, 10)), ([s, y]) => A(s, y, e), GRANITE);
      quad("ashlar", A(b0, BASE, e), A(b1, BASE, e), A(b1, BASE, -0.2), A(b0, BASE, -0.2), GRANITE);
      fbox("plain", f, b0 - (s0 === -f.half ? (f.ext ? 0.12 : -0.2) : 0), b1 + (s1 === f.half ? (f.ext ? 0.12 : -0.2) : 0), BASE - 0.45, BASE + 0.06, 0.2, e + 0.12, TERRA);
      // the rough blocks and the woven band above them, stopping at each entrance arch
      let from = b0 - (s0 === -f.half ? (f.ext ? 0.25 : -0.2) : 0);   // (the side fronts carry the corners)
      const to = b1 + (s1 === f.half ? (f.ext ? 0.25 : -0.2) : 0);
      for (const s of [...f.bays, null]) {
        const end = s === null ? to : s - 2.85;
        fbox("rustic", f, from, end, 0, 3.5, 0.2, e + 0.25, ROUGH);
        fbox("plain", f, from, end, 3.45, 4.3, 0.2, e + 0.13, TERRA);
        if (s !== null) from = s + 2.85;
      }
      // pale bands on the brick between the bays
      for (const y of BANDS) {
        let a = s0;
        for (const s of [...f.bays, null]) {
          const half = y <= BAY.spring ? BAY.r0 : Math.sqrt(BAY.r0 ** 2 - (y - BAY.spring) ** 2), end = s === null ? s1 : s - half;
          quad("plain", A(a, y - 0.17, 0.06), A(end, y - 0.17, 0.06), A(end, y + 0.17, 0.06), A(a, y + 0.17, 0.06), PALE);
          if (s !== null) a = s + half;
        }
      }
    }
    // ---- each bay: four brick steps back to the window; the entrance under it ----
    for (const s of f.bays) {
      const n = BAY.steps, dr = (BAY.r0 - BAY.r1) / n, dd = BAY.depth / n;
      for (let i = 0; i < n; i++) {
        const p = cutArch(s, BAY.r0 - i * dr), q = cutArch(s, BAY.r0 - (i + 1) * dr);
        strip("brick", A, p, p, -i * dd, -(i + 1) * dd, banded);
        strip("brick", A, p, q, -(i + 1) * dd, -(i + 1) * dd, banded);
      }
      quad("ashlar", A(s - BAY.r0, BAY.y0, 0), A(s + BAY.r0, BAY.y0, 0), A(s + BAY.r0, BAY.y0 + 0.02, -BAY.depth), A(s - BAY.r0, BAY.y0 + 0.02, -BAY.depth), GRANITE);
      const win = arch(s, BAY.r1, BAY.y0, BAY.spring), top = BAY.spring + BAY.r1, uv = ([x, y]) => [(x - s + BAY.r1) / (2 * BAY.r1), (y - BAY.y0) / (top - BAY.y0)];
      for (let i = 1; i < win.length - 1; i++) { const t = [win[0], win[i], win[i + 1]]; tri("window", ...t.map(([x, y]) => A(x, y, -BAY.depth)), WHITE, t.map(uv)); }
      // real mullions, so the window has depth
      for (const x of [-0.8, 0.8]) fbox("metal", f, s + x - 0.11, s + x + 0.11, BAY.y0, BAY.spring + 2.1, -BAY.depth - 0.1, -BAY.depth + 0.22, GREEN);
      for (const y of [15, 19.7, 24.4, BAY.spring]) fbox("metal", f, s - BAY.r1, s + BAY.r1, y - 0.3, y + 0.3, -BAY.depth - 0.1, -BAY.depth + 0.14, DARK);
      // the entrance: a smooth granite ring, a deep reveal, brass doors
      const o1 = arch(s, 2.9, 0, 2.6, 10), i1 = arch(s, 1.9, 0, 2.6, 10);
      strip("plain", A, o1, i1, 0.72, 0.72, TERRA); strip("plain", A, i1, i1, 0.72, -1.0, GRANITE);
      strip("plain", A, o1.slice().reverse(), o1.slice().reverse(), 0.72, 0.3, TERRA);
      const duv = ([x, y]) => [(x - s + 1.9) / 3.8, y / 4.5];
      for (let i = 1; i < i1.length - 1; i++) { const t = [i1[0], i1[i], i1[i + 1]]; tri("door", ...t.map(([x, y]) => A(x, y, -1.0)), WHITE, t.map(duv)); }
    }
    // ---- piers between the bays: swags, drops, small arched windows, shop windows, lanterns ----
    if (!west) {
      const drop = (s) => {
        fbox("plain", f, s - 0.18, s + 0.18, 11.6, 31.6, -0.05, 0.14, TERRA);
        for (let y = 13; y < 31; y += 4.7) fbox("plain", f, s - 0.32, s + 0.32, y, y + 1.1, -0.05, 0.22, TERRA);
        blob("plain", A(s, 32.0, 0.1), [f.along[0] * 0.6, 0, f.along[1] * 0.6], [0, 0.6, 0], [f.out[0] * 0.3, 0, f.out[1] * 0.3], TERRA, 8, 4);
      };
      const swag = (a, b) => { for (let i = 0; i < 6; i++) { const y = (t) => 32.1 - 0.8 * Math.abs(Math.sin(t * 2 * Math.PI)); beam("plain", A(a + (b - a) * i / 6, y(i / 6 + 0.001), 0.12), A(a + (b - a) * (i + 1) / 6, y((i + 1) / 6), 0.12), 0.3, 0.42, TERRA); } };
      const small = (s) => { const q = arch(s, 0.55, 6.1, 7.6, 6); for (let i = 1; i < q.length - 1; i++) tri("metal", ...[q[0], q[i], q[i + 1]].map(([x, y]) => A(x, y, 0.41)), hex("#2f4a42")); };
      const edges = [-f.half, ...f.bays, f.half];
      for (let i = 0; i < edges.length - 1; i++) {
        const a = edges[i], b = edges[i + 1], first = i === 0, last = i === edges.length - 2, mid = (a + b) / 2;
        if (!first) drop(a + 6); if (!last) drop(b - 6);
        if (first) swag(b - 9.4, b - 6); else if (last) swag(a + 6, a + 9.4); else swag(a + 6, b - 6);
        const c = first ? b - 7.5 : last ? a + 7.5 : mid;
        for (const d of first || last ? [-1, 1] : [-1.9, 0, 1.9]) small(c + d);
        for (const d of first || last ? [0] : [-2.7, 2.7]) fbox("plain", f, c + d - 0.95, c + d + 0.95, 0.9, 3.0, 0.5, 0.67, hex("#2b3033"));
        if (!first && !last) { beam("metal", A(c, 5.4, 0.3), A(c, 6.0, 1.7), 0.14, 0.2, DARK); for (const d of [-0.9, 0.9]) { beam("metal", A(c, 5.9, 1.6), A(c + d, 5.6, 1.6), 0.1, 0.12, DARK); fbox("plain", f, c + d - 0.2, c + d + 0.2, 4.7, 5.5, 1.4, 1.8, hex("#d9d3bd")); } }
      }
    }
  }

  // ======== the west side: glass between the brick returns, green metal at the street ========
  {
    const f = F.W, A = at(f), w = HV - RET, o = -0.7;
    plate("curtain", [[-w, 6.8], [w, 6.8], [w, lineV(w)], [0, APEX], [-w, lineV(w)]], [], ([s, y]) => A(s, y, o), WHITE);
    fbox("metal", f, -w + 0.06, w - 0.06, 0, 6.8, -1.1, -0.45, DARK); fbox("metal", f, -w + 0.06, w - 0.06, 6.6, 7.2, -1.1, -0.25, GREEN);
    for (let s = -42; s <= 42; s += 7) fbox("metal", f, s - 2.4, s + 2.4, 0.1, Math.abs(s) < 8 ? 3.6 : 4.6, -0.8, -0.38, Math.abs(s) < 8 ? hex("#22302c") : hex("#6b7a74"));
    for (const k of [-1, 1]) {
      // the brick returns' inner ends, and the metal wall over them between the glass and the corner
      const s = k * w, q = [A(s, 0, 0), A(s, 0, -1.2), A(s, BRICK_TOP - 0.06, -1.2), A(s, BRICK_TOP - 0.06, 0)];
      quad("brick", ...(k > 0 ? q.slice().reverse() : q), BRICK);
      const a = Math.min(s, k * GV), b = Math.max(s, k * GV);
      plate("metal", [[a, CORNICE - 0.1], [b, CORNICE - 0.1], [b, lineV(b)], [a, lineV(a)]], [], ([x, y]) => A(x, y, -0.3), PATINA);
      quad("metal", ...(k > 0 ? [A(s, CORNICE, -0.3), A(s, CORNICE, -0.7), A(s, lineV(s), -0.7), A(s, lineV(s), -0.3)].reverse() : [A(s, CORNICE, -0.3), A(s, CORNICE, -0.7), A(s, lineV(s), -0.7), A(s, lineV(s), -0.3)]), GREEN);
      beam("metal", A(k * GV, CORNER, -0.55), A(0, APEX, -0.55), 0.7, 0.45, LIGHT);
    }
    // a heavier mullion every four panes
    for (let s = -44.8; s <= 45; s += 5.6) fbox("metal", f, s - 0.08, s + 0.08, 7, lineV(s) - 0.15, o - 0.1, o + 0.17, GREEN);
  }

  // ======== the cornice: brackets, ribbed fascia, scrolled railing ========
  {
    const ring = (d) => { const u = HU + d, v = HV + d, w = HV - RET; return [[-u, v], [u, v], [u, -v], [-u, -v], [-u, -w], [-HU + 1.4, -w], [-HU + 1.4, w], [-u, w]]; };
    slab("metal", ring(OVER - 0.3), BRICK_TOP - 0.05, 37.75, GREEN); slab("metal", ring(OVER), 37.7, CORNICE, PATINA);
    for (const key in F) {
      const f = F[key], A = at(f), runs = key === "W" ? [[-f.half - OVER, -f.half + RET], [f.half - RET, f.half + OVER]] : [[-f.half - OVER, f.half + OVER]];
      for (const [s0, s1] of runs) {
        const n = Math.round((s1 - s0) / 1.5), step = (s1 - s0) / n, o = OVER - 0.2;
        for (const y of [CORNICE + 0.12, CORNICE + 1.05]) beam("metal", A(s0 + 0.2, y, o), A(s1 - 0.2, y, o), 0.1, 0.12, DARK);
        for (let i = 0; i <= n; i++) {
          const s = s0 + i * step;
          if (i < n) { beam("metal", A(s + 0.1, CORNICE + 0.15, o), A(s + step - 0.1, CORNICE + 1.0, o), 0.06, 0.14, GREEN, false); beam("metal", A(s + 0.1, CORNICE + 1.0, o), A(s + step - 0.1, CORNICE + 0.15, o), 0.06, 0.14, GREEN, false); }
          if (i > 0 && i < n || key === "E") beam("metal", A(s, CORNICE, o), A(s, CORNICE + 1.35, o), 0.16, 0.16, GREEN);
          // ribs on the fascia, and a curved bracket under it
          if (i > 0 && i < n) {
            fbox("metal", f, s - 0.07, s + 0.07, BRICK_TOP + 0.05, 37.65, OVER - 0.4, OVER - 0.2, PATINA);
            if (Math.abs(s) < f.half - 0.2) {
              const prof = [[0, 34.9], [0.25, 34.9], [0.55, 35.9], [1.35, 36.5], [1.35, BRICK_TOP], [0, BRICK_TOP]], h = 0.13;
              plate("metal", prof, [], ([x, y]) => A(s + h, y, x), DARK, true); plate("metal", prof, [], ([x, y]) => A(s - h, y, x), DARK);
              for (let j = 0; j < 4; j++) { const [a, b] = [prof[j], prof[j + 1]]; quad("metal", A(s - h, a[1], a[0]), A(s + h, a[1], a[0]), A(s + h, b[1], b[0]), A(s - h, b[1], b[0]), DARK); }
            }
          }
        }
      }
    }
  }

  // ======== the glass gables over the three street fronts, with their crest ========
  for (const key of ["E", "S", "N"]) {
    const f = F[key], A = at(f), w = key === "E" ? GV : GU, line = key === "E" ? lineV : lineU, o = -0.3;
    plate("gable", [[-w, CORNICE - 0.1], [w, CORNICE - 0.1], [w, CORNER], [0, APEX], [-w, CORNER]], [], ([s, y]) => A(s, y, o), WHITE);
    for (const k of [-1, 1]) beam("metal", A(k * w, CORNER, 0), A(0, APEX, 0), 0.9, 0.5, LIGHT);
    const n = Math.round(2 * w / 1.5), step = 2 * w / n;
    for (let i = 3; i <= n - 3; i++) {
      const s = -w + i * step, y = line(s);
      // a mullion with depth, a hanging disc and a finial over it
      if (i % 2) fbox("metal", f, s - 0.05, s + 0.05, CORNICE - 0.05, y - 0.2, o - 0.1, o + 0.16, DARK);
      if (Math.abs(s) < 5.8) continue;
      const c = A(s, y - 0.62, 0.42), T = [f.along[0], 0, f.along[1]];
      blob("metal", c, T.map((q) => q * 0.52), [0, 0.52, 0], [f.out[0] * 0.2, 0, f.out[1] * 0.2], PATINA, 10, 4);
      beam("metal", A(s, y + 0.2, 0.1), A(s, y + 1.05, 0.1), 0.12, 0.12, GREEN);
    }
  }

  // ======== the lower roofs: four quarters, each folded along a valley from its outer corner ========
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const Yu = (u) => APEX - (APEX - CORNER) * u / GU, Yv = (v) => APEX - (APEX - CORNER) * v / GV, vk = VW * GV / GU, w = VW - 0.2;
    const wk = w * GV / GU, one = [[w, w], [GU, w], [GU, GV], [w, wk]].map(([u, v]) => [a * u, Yv(v), b * v]), two = [[w, wk], [GU, GV], [w, GV]].map(([u, v]) => [a * u, Yu(u), b * v]);
    const up = (p) => { if (a * b > 0) p.reverse(); for (let i = 1; i < p.length - 1; i++) tri("roof", p[0], p[i], p[i + 1], ROOF); };
    up(one); up(two);
    // the valley's gutter
    beam("metal", [a * w, Yu(w) + 0.04, b * wk], [a * (GU - 0.6), Yu(GU - 0.6) + 0.04, b * (GV - 1.05)], 0.35, 0.14, LIGHT, false);
  }

  // ======== the vault: four arms meeting over the winter garden ========
  {
    const N = 18, ds = Array.from({ length: N + 1 }, (_, i) => -VW + 2 * VW * i / N);
    // an arm's frame: d across it, t out along it
    const arms = [[(d, y, t) => [d, y, t], VEND.v], [(d, y, t) => [-d, y, -t], VEND.v], [(d, y, t) => [t, y, -d], VEND.u], [(d, y, t) => [-t, y, d], VEND.u]];
    arms.forEach(([P, end], k) => {
      for (let i = 0; i < N; i++) {
        const d0 = ds[i], d1 = ds[i + 1], y0 = vaultY(d0), y1 = vaultY(d1), a0 = Math.abs(d0), a1 = Math.abs(d1);
        const l0 = (d0 + VW) / 6, l1 = (d1 + VW) / 6;   // the glass's grid follows the curve
        quad("sky", P(d0, y0, a0), P(d0, y0, SKY), P(d1, y1, SKY), P(d1, y1, a1), WHITE, [[l0, a0 / 6], [l0, SKY / 6], [l1, SKY / 6], [l1, a1 / 6]]);
        quad("roof", P(d0, y0, SKY), P(d0, y0, end + 0.5), P(d1, y1, end + 0.5), P(d1, y1, SKY), ROOF, [[SKY / 2.4, l0], [(end + 0.5) / 2.4, l0], [(end + 0.5) / 2.4, l1], [SKY / 2.4, l1]]);
        // the end wall, and its arch in three steps
        quad("metal", P(d0, 45.5, end), P(d1, 45.5, end), P(d1, y1, end), P(d0, y0, end), LIGHT);
        const ring = (g0, g1, o, col) => {
          const q = (d, g) => { const r = (VR - g) / VR; return [d * (VW - g) / VW, VTOP - VR + (vaultY(d) - VTOP + VR) * r]; }, S = (p, t) => P(p[0], p[1], t);
          const [p, r, s, u] = [q(d0, g0), q(d1, g0), q(d1, g1), q(d0, g1)];
          quad("metal", S(p, end + o), S(u, end + o), S(s, end + o), S(r, end + o), col); quad("metal", S(u, end + o), S(u, end), S(s, end), S(r, end + o).map((_, j) => S(s, end + o)[j]), col);
        };
        ring(-0.02, 0.6, 0.48, PATINA); ring(0.6, 1.2, 0.3, LIGHT); ring(1.2, 1.7, 0.15, PATINA);
        // a glazing bar every other line, raised off the glass
        if (i && i % 3 === 0 && SKY > a0 + 0.3) beam("metal", P(d0, y0 + 0.05, a0), P(d0, y0 + 0.05, SKY), 0.14, 0.16, LIGHT, false);
      }
      // the walls under the eaves, their molding and gutter
      for (const s of [-1, 1]) {
        const q = [P(s * VW, 45, VW), P(s * VW, 45, end), P(s * VW, VEAVE, end), P(s * VW, VEAVE, VW)];
        quad("metal", ...(s > 0 ? q.reverse() : q), LIGHT);
        beam("metal", P(s * (VW + 0.12), VEAVE - 0.1, VW + 0.1), P(s * (VW + 0.12), VEAVE - 0.1, end + 0.5), 0.55, 0.45, LIGHT);
        beam("metal", P(s * (VW + 0.05), VEAVE - 1.0, VW + 0.1), P(s * (VW + 0.05), VEAVE - 1.0, end + 0.1), 0.25, 0.18, GREEN);
        // the hip between two arms
        if (s > 0) for (let i = N / 2; i < N; i++) beam("metal", P(ds[i], vaultY(ds[i]) + 0.08, ds[i]), P(ds[i + 1], vaultY(ds[i + 1]) + 0.08, ds[i + 1]), 0.42, 0.22, hex("#d3ddd6"), false);
      }
      beam("metal", P(-0.01, VTOP + 0.05, 0.2), P(-0.01, VTOP + 0.05, SKY), 0.18, 0.16, LIGHT, false);
      for (let i = 0; i < N; i++) beam("metal", P(ds[i], vaultY(ds[i]) + 0.04, SKY), P(ds[i + 1], vaultY(ds[i + 1]) + 0.04, SKY), 0.3, 0.2, LIGHT, false);
    });
    // openings with louvers (six on the north arm, four on the south) in raised curbs, and the north arm's gray panels
    const patch = (d0, d1, t0, t1, lift, m, col) => {
      const n = 4, P = (d, h, v) => [d, vaultY(d) + h, v];
      for (let i = 0; i < n; i++) {
        const a = d0 + (d1 - d0) * i / n, b = d0 + (d1 - d0) * (i + 1) / n;
        quad(m, P(a, lift, t0), P(a, lift, t1), P(b, lift, t1), P(b, lift, t0), col);
        quad(m, P(a, -0.1, t1), P(b, -0.1, t1), P(b, lift, t1), P(a, lift, t1), col); quad(m, P(b, -0.1, t0), P(a, -0.1, t0), P(a, lift, t0), P(b, lift, t0), col);
      }
      quad(m, P(d1, -0.1, t1), P(d1, -0.1, t0), P(d1, lift, t0), P(d1, lift, t1), col); quad(m, P(d0, -0.1, t0), P(d0, -0.1, t1), P(d0, lift, t1), P(d0, lift, t0), col);
    };
    for (const [list, w, l] of [[[-32, -25.6, -19.4], 1.0, 2.7], [[19.2, 32.1], 0.8, 2.0]]) for (const v of list) for (const s of [-2.2, 2.2]) {
      patch(s - w - 0.15, s + w + 0.15, v - l - 0.15, v + l + 0.15, 0.22, "metal", LIGHT); patch(s - w, s + w, v - l, v + l, 0.3, "metal", hex("#3a4340"));
      for (let i = 1; i < 6; i++) { const z = v - l + 2 * l * i / 6; beam("metal", [s - w, vaultY(s - w) + 0.36, z], [s + w, vaultY(s + w) + 0.36, z], 0.16, 0.12, hex("#8a968f")); }
    }
    for (const s of [-1, 1]) patch(Math.min(s * 6.3, s * 11.2), Math.max(s * 6.3, s * 11.2), -34.6, -16.6, 0.1, "roof", hex("#a3aaae"));
  }

  /*
   * ======== the acroteria: painted aluminum leaves, each a solid blade with a raised midrib ========
   * leaf: from "base", along "dir", "len" long and "wid" wide; "side" is across the blade; "bend" curls it as it grows.
   */
  const leaf = (base, dir, side, len, wid, bend, col, n = 7) => {
    const nrm = norm(cross(side, dir)), sec = (t, i) => {
      const c = add(add(base, dir, len * t), bend, len * t * t), w = wid / 2 * (0.42 + 1.75 * t) * Math.pow(Math.max(0, 1 - t), 0.85) / 0.68 * (i % 2 ? 0.86 : 1.06), h = 0.07 + 0.3 * w;
      return [add(c, side, w), add(c, nrm, h * (t >= 1 ? 0 : 1)), add(c, side, -w), add(c, nrm, -h * 0.6 * (t >= 1 ? 0 : 1))];
    };
    for (let i = 0; i < n; i++) { const a = sec(i / n, i), b = sec((i + 1) / n, i + 1); for (let j = 0; j < 4; j++) { const k = (j + 1) % 4; quad("metal", a[k], a[j], b[j], b[k], col); } }
  };
  const mix = (up, t, phi, out = 0, O = [0, 0, 0]) => norm([t[0] * Math.sin(phi) + O[0] * out, Math.cos(phi), t[2] * Math.sin(phi) + O[2] * out]);
  const across = (t, phi) => [t[0] * Math.cos(phi), -Math.sin(phi), t[2] * Math.cos(phi)];
  const TINTS = [hex("#6f9f8c"), hex("#83b19e"), hex("#5d8c7a"), hex("#92bcaa")];
  // an owl, k times life-model size, facing O (out), T to its side
  const owl = (c, O, T, k, tone) => {
    const V = (v, f) => v.map((q) => q * f * k);
    blob("metal", c, V(T, 0.75), [0, 1.25 * k, 0], V(O, 0.7), tone, 8, 6);
    const h = add(add(c, [0, 1, 0], 1.45 * k), O, 0.3 * k); blob("metal", h, V(T, 0.55), [0, 0.5 * k, 0], V(O, 0.55), hex("#7f9f96"), 8, 5);
    for (const s of [-1, 1]) {
      blob("metal", add(add(add(c, T, s * 0.8 * k), O, 0.12 * k), [0, 1, 0], -0.05 * k), V(T, 0.3), [0, 1.35 * k, 0], V(O, 0.6), hex("#527a6c"), 7, 5);
      leaf(add(h, T, s * 0.32 * k), norm([T[0] * s * 0.5, 1, T[2] * s * 0.5]), T, 0.75 * k, 0.4 * k, [0, 0, 0], tone, 2);
      blob("metal", add(add(add(h, T, s * 0.22 * k), O, 0.45 * k), [0, 1, 0], 0.08 * k), V(T, 0.13), [0, 0.13 * k, 0], V(O, 0.1), hex("#2d3d37"), 6, 3);
    }
    leaf(add(h, O, 0.45 * k), norm([O[0], -1.2, O[2]]), T, 0.42 * k, 0.25 * k, [0, 0, 0], hex("#3e5a50"), 2);
    // the perch
    blob("metal", add(add(c, O, 0.35 * k), [0, 1, 0], -1.3 * k), V(T, 0.85), [0, 0.25 * k, 0], V(O, 0.6), tone, 8, 3);
  };

  // the four corners: a green block, the owl facing out along the diagonal, a wing of leaves along each front
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const g = 0.12, u0 = GU + g, v0 = GV + g, D = norm([a, 0, b]), side = norm(cross(D, [0, 1, 0]));
    box("roof", Math.min(a * u0, a * (u0 - 3.6)), Math.max(a * u0, a * (u0 - 3.6)), CORNICE - 0.05, CORNER + 0.35, Math.min(b * v0, b * (v0 - 3.6)), Math.max(b * v0, b * (v0 - 3.6)), PATINA);
    const root = [a * (u0 - 0.9), CORNER - 0.6, b * (v0 - 0.9)];
    // the tall blade in the middle, with a pair beside it
    leaf(add(root, D, -0.3), [0, 1, 0], side, 8.2, 3.6, add([0, 0, 0], D, -0.1), TINTS[1], 9);
    for (const [t, O] of [[[-a, 0, 0], [0, 0, b]], [[0, 0, -b], [a, 0, 0]]]) {
      const back = add(root, O, 0.35);
      [[0.06, 7.7, 3.2], [0.2, 6.9, 3.1], [0.37, 6.0, 3.0], [0.58, 5.2, 2.7], [0.86, 4.8, 2.4], [1.2, 5.2, 1.9]].forEach(([phi, len, wid], i) => {
        leaf(add(back, O, -0.08 * i), mix(0, t, phi, 0.06, O), across(t, phi), len, wid, add(add([0, 0.22 * phi, 0], O, 0.05), t, -0.1), TINTS[i % 4], 9);
      });
      // a shorter layer in front, and leaves drooping over the block
      [[0.3, 4.4], [0.75, 3.6], [1.3, 3.0], [1.9, 2.3], [2.45, 1.9]].forEach(([phi, len], i) => leaf(add(add(root, O, 1.05), [0, 1, 0], 0.7), mix(0, t, phi, 0.18, O), across(t, phi), len, 1.6, add([0, 0, 0], O, 0.14), TINTS[(i + 1) % 4], 5));
      beam("metal", add(add(root, t, 3.4), O, -1.0), add(add(root, [0, 1, 0], 4.6), O, -0.3), 0.18, 0.18, DARK);
    }
    owl(add(add(root, D, 1.75), [0, 1, 0], 1.5), D, side, 1.12, hex("#6d9587"));
  }

  // the three centers: State St's owl, and the seed pods on Van Buren and Ida B. Wells
  for (const key of ["E", "S", "N"]) {
    const f = F[key], A = at(f), T = [f.along[0], 0, f.along[1]], O = [f.out[0], 0, f.out[1]], root = A(0, 47.9, 0.65);
    for (const s of [-1, 1]) {
      const t = T.map((q) => q * s);
      [[0.15, 8.3, 3.0], [0.38, 7.7, 3.1], [0.62, 7.0, 3.0], [0.87, 6.5, 2.7], [1.12, 6.3, 2.4], [1.36, 6.4, 1.9]].forEach(([phi, len, wid], i) => leaf(add(root, O, -0.09 * i), mix(0, t, phi), across(t, phi), len, wid, add(add([0, 0.1 * phi, 0], O, 0.05), t, -0.06), TINTS[i % 4], 9));
      [[0.25, 5.2], [0.6, 4.9], [0.95, 4.5], [1.3, 4.2], [1.7, 3.4], [2.2, 2.6]].forEach(([phi, len], i) => leaf(add(root, O, 0.55), mix(0, t, phi, 0.1, O), across(t, phi), len, 2.1, add([0, 0, 0], O, 0.1), TINTS[(i + 2) % 4], 5));
      // the flower at each end
      const c = add(add(root, t, 5.7), [0, 1, 0], 1.5);
      for (let i = 0; i < 9; i++) { const phi = i / 9 * 2 * Math.PI; leaf(add(c, O, 0.35), mix(0, T, phi, 0.35, O), across(T, phi), 1.5, 0.8, [0, 0, 0], TINTS[i % 4], 3); }
      blob("metal", add(c, O, 0.55), T.map((q) => q * 0.4), [0, 0.4, 0], O.map((q) => q * 0.35), TINTS[3], 7, 4);
      // scrolls at the foot
      for (let i = 0; i < 9; i++) { const q = (j) => { const p = j / 9 * 4.6, r = 1.05 - 0.09 * j; return add(add(add(root, t, 1.35 + r * Math.cos(p)), [0, 1, 0], -0.1 + r * Math.sin(p)), O, 1.0); }; beam("metal", q(i), q(i + 1), 0.3, 0.24, LIGHT); }
      // bracing back to the roof
      beam("metal", add(add(root, t, 4.2), [0, 1, 0], 2.2), A(s * 1.2, 50.6, -2.2), 0.2, 0.2, DARK); beam("metal", add(add(root, t, 1.0), [0, 1, 0], 4.4), A(s * 3.2, 51, -2.4), 0.2, 0.2, DARK);
    }
    if (key === "E") owl(add(add(root, O, 1.35), [0, 1, 0], 2.0), O, T, 1.25, hex("#6d9587"));
    else {
      // a cluster of pods
      for (const [x, y, k] of [[0, 2.6, 1], [-0.95, 1.7, 0.8], [0.95, 1.7, 0.8], [0, 1.0, 0.85]]) {
        const c = add(add(add(root, T, x), [0, 1, 0], y), O, 1.05); blob("metal", c, T.map((q) => q * 0.62 * k), [0, 1.0 * k, 0], O.map((q) => q * 0.55 * k), TINTS[3], 8, 5);
        leaf(add(c, [0, 1, 0], 0.85 * k), [0, 1, 0], T, 0.7 * k, 0.4 * k, [0, 0, 0], TINTS[2], 2);
      }
    }
  }

  // ======== the site: sidewalks to the curbs, planting beds, trees ========
  {
    const x0 = -35.2, x1 = 38.2, z0 = -59.6, z1 = 63.4, r = 3.5, ring = [];
    [[x1 - r, z1 - r, 0], [x0 + 2, z1 - 2, 1], [x0 + 2, z0 + 2, 2], [x1 - r, z0 + r, 3]].forEach(([u, v, q]) => { const rr = q % 3 === 0 ? r : 2; for (let i = 0; i <= 6; i++) { const a = (q + i / 6) * Math.PI / 2; ring.push([u + rr * Math.cos(a), v + rr * Math.sin(a)]); } });
    slab("paving", ring, -0.05, 0.14, hex("#c9c4ba"), false);
    const SOIL = hex("#5f6f45"), CURB = hex("#a9a39a");
    const bed = (u0, u1, v0, v1, trees, h) => {
      box("plain", u0, u1, 0.1, 0.42, v0, v1, CURB); box("leaf", u0 + 0.2, u1 - 0.2, 0.3, 0.75, v0 + 0.2, v1 - 0.2, SOIL);
      const long = u1 - u0 > v1 - v0;
      for (let i = 0; i < trees; i++) { const t = (i + 0.5) / trees; tree(long ? u0 + (u1 - u0) * t : (u0 + u1) / 2, long ? (v0 + v1) / 2 : v0 + (v1 - v0) * t, h * (0.88 + rnd() * 0.24)); }
    };
    // a small street tree: a trunk and four rounded clumps
    const tree = (u, v, h) => {
      beam("plain", [u, 0.4, v], [u, h * 0.55, v], 0.22, 0.22, hex("#5b4a3c"), false);
      const w = h * 0.24;
      for (const [x, y, z, k] of [[0, 0.72, 0, 1.1], [0.55, 0.58, 0.3, 0.8], [-0.5, 0.6, -0.35, 0.85], [0.05, 0.56, -0.6, 0.7]]) {
        const q = k * w * (0.92 + rnd() * 0.16); blob("leaf", [u + x * w, h * y, v + z * w], [q, 0, 0.12 * q], [0, q * 1.02, 0], [-0.12 * q, 0, q], hex(["#5d7f43", "#678a49", "#54763d"][Math.floor(rnd() * 3)]), 8, 5);
      }
    };
    for (const [a, b, n] of [[-53, -44.6, 2], [-41.6, -33.1, 2], [-29.6, -20.6, 2], [-17.6, -8.6, 2], [18.9, 26.7, 2], [30.8, 34.2, 1], [46.4, 51, 1]]) bed(35.4, 37.6, a, b, n, 7.2);
    bed(-22.8, -4.4, 59.2, 62.4, 4, 7.6); bed(5.9, 26.9, 59.2, 62.4, 4, 7.6);
  }

  // ======== one mesh per material ========
  for (const k in M) {
    const { p, t, c, mat } = M[k], geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat); mesh.name = "harold-washington-library-" + k; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
