/*
 * CREATE GS19, the 71st Street grade separation (75th Street Corridor Improvement Project), as it will be when done
 * (Q3 2027): CSX's Blue Island Subdivision (the "Western Avenue Corridor", which Metra SouthWest Service shares) carried
 * on a steel girder bridge over a lowered 71st St between Hamilton and Bell Avenues (Chicago Lawn / West Englewood).
 * Construction began October 2022; by July 2026 the bridge, its stone-faced walls and the raised tracks were in place
 * and 71st St ran under it at a temporary grade; the final lowering of the road follows (CREATE fact sheet, July 2026;
 * 75th St CIP quarterly updates 2025). Standalone (not in the film); made for Chicago Cityscape's Real-Time
 * Development Map, beside model-library/forest-hill-flyover/forest-hill-flyover.js.
 *
 * THE JOINT WITH FOREST HILL: this model starts on the line z = 58.31 (lat 41.764235, local z = -742.5 in the Forest
 * Hill model), 46 m south of the bridge, where Forest Hill now ends. There the two CSX mains (centreline [0.95, 58.31],
 * tracks +-2.25 m), the two connection tracks ([7.98, 58.31] and [11.02, 58.31]), the top of rail (+5.3 m, level),
 * the 11.8 m walled fill with its coping, the ballast, rails and ties, and every colour are Forest Hill's. Each model
 * runs 2 m past the joint (this one to z = 60.31, on Forest Hill's lines), so placing each at its own centre on the
 * map (about 1 m apart there, as the map's metre scale differs from 111,070 m per degree) leaves no gap.
 *
 * Coordinates: local metres, x east, y up, z south, round GS19_71ST_STREET_CENTRE (where the CSX centreline crosses
 * 71st St). y = 0 is 71st St's grade at the ends of the work (Oakley and Hamilton Avenues), 184.0 m NAVD88 (2022 LiDAR
 * bare earth, 183.9-184.1). The map has no terrain, so heights are ground-relative: this is the local ground, as
 * Forest Hill's ends are (its y = 0 is 185.8 m at the junction, 900 m south). At the joint both put the top of rail at
 * +5.3 m over this ground, 189.3 m NAVD88.
 *
 * MEASURED
 *   - Track lines: OpenStreetMap (CSX 1451022207/-209 south of 71st, bridges 1451022202/-204/-206, 1451476505/-506
 *     north; connection 1451022205, 1451476502/-503), the mains as one centreline at Forest Hill's 4.5 m spacing (OSM
 *     4.1-4.8 m); 71st St's line: OSM 435359661. Three tracks cross 71st St (OSM bridge=yes, layer 1): the two mains
 *     and the connection track, which joins the east main 110 m north of 71st St.
 *   - The bridge's length along the tracks: OSM's bridge ways, 41.76465 to 41.76487 (24 m), so a 20.8 m opening.
 *   - Ground: 2022 LiDAR (predates construction): 71st St 184.0 m at Oakley and Hamilton, 185.4 m where it humped over
 *     the old at-grade crossing; the old CSX bed 185.0 m at 71st St rising to 187.7-188.0 m at the 69th St viaduct
 *     (69th St under it at 182.0 m).
 * ASSUMED
 *   - Top of rail 189.3 m NAVD88 (+5.3 m) over 71st St, level to 32 m north of it, then easing down to the 2022 bed at
 *     69th St (+4.1 m), where this model ends at the 69th St viaduct's south abutment (that bridge is not modeled).
 *     From the July 2026 fact-sheet photo, the girder band and the clearance under it scale to about 7 m from top of
 *     rail to the final road, which with a girder deck like Forest Hill's (0.92 m deck/ballast, 2.0 m plate girders)
 *     puts the road at 181.8 m: 71st St lowered 2.2 m below its ends (3.6 m below the old hump), 4.6 m (15 ft)
 *     clearance. The split between raising the tracks and lowering the road is not published.
 *   - Road: four 11 ft lanes (13.4 m curb to curb), 3.7 m sidewalks against stone-faced retaining walls 20.8 m apart;
 *     level under the bridge, 6.6% at most down the ramps, back to grade 7 m east of Bell Ave and 60 m west of Hamilton.
 *   - The walls within 40 m of 71st St: quarry-stone formliner (the fact-sheet photo and 75thcip.org's rendering), dark
 *     grey; farther out, Forest Hill's precast modular panels. A 1.1 m handrail on the bridge and the road walls.
 *   - Bridge: one span, six plate girders under a ballasted deck (as Forest Hill's viaduct), grey paint.
 *   - Colours; the lane markings; the ground apron (6 m beside the dip, so the flat map can't show the pit through it).
 *
 * Sources: model-library/gs19-71st-street/gs19-71st-street.md. 22,078 triangles (8,868 of them instanced ties), 15 materials (one canvas texture,
 * 512 px, on the stone walls).
 */
export const GS19_71ST_STREET_CENTRE = [-87.67863, 41.76476];
// [west, south, east, north] covering the whole model
export const GS19_71ST_STREET_BBOX = [-87.6795, 41.7642, -87.6777, 41.7683];

const COL = {                                             // Forest Hill's colours, plus the street and the stone walls
  steel: 0x8a9196, conc: 0xb9b5ac, wall: 0xc6c2b8, coping: 0xa8a49b, deck: 0x9c988f, ballast: 0x8e8983,
  oldballast: 0x7d766d, ties: 0x4d4035, rail: 0x6a5b4f, railing: 0x6f767b,
  stone: 0x8a8781, asphalt: 0x55575a, sidewalk: 0xbdb9b0, paintY: 0xd9b23a, paintW: 0xe6e4dd, apron: 0xa3aa93,
};
const H0 = 5.3, H_END = 4.1, Z_LEVEL = -32;               // top of rail: +5.3 m to 32 m north of 71st, then down to the 2022 bed
const TRACK = 2.25, GAUGE = 0.7535, RAIL_H = 0.16, TIE_W = 2.6, TIE_T = 0.18, TIE_D = 0.23, TIE_STEP = 0.75;
const D_TOP = 0.62, D_BOT = 0.92, GIRDER = 2.0, HALF = 5.3, WALL = 5.9, CWALL = 2.6;   // as Forest Hill
const ABUT = 10.4, CURB = 6.7, LOW = -2.2, STONE = 40;    // half the opening, half the roadway, road low point, stone zone
const FT_W = -64, FT_E = 70;                              // where the dip meets the street's grade (x along 71st)

// paths, local metres (from OSM; the first points are Forest Hill's last ones)
const CL = [[0.969, 60.31], [0.95, 58.31], [-3.2, -388.74]];   // the two mains' centreline, 2 m south of the joint to 69th St
const C0 = [[8.0, 60.31], [7.98, 58.31], [7.07, 11.78]], C1 = [[11.08, 60.31], [11.02, 58.31], [7.07, 11.78]];   // the connection tracks to their switch
const TH = [[7.07, 11.78], [6.58, -12.45], [3.68, -109.56]];                         // the third track over 71st St
const z71 = (x) => -0.40 - 0.01364 * x;                   // 71st St's centreline
const ss = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const T = (z) => (z >= Z_LEVEL ? H0 : H0 - (H0 - H_END) * ss((Z_LEVEL - z) / (Z_LEVEL - CL[1][1])));
export function gs1971stStreetRoad(x) {                    // the road's height (y) at x along 71st St
  if (x < -14) return LOW * (1 - ss((-14 - x) / (-14 - FT_W)));
  if (x > 16) return LOW * (1 - ss((x - 16) / (FT_E - 16)));
  return LOW;
}
const yR = gs1971stStreetRoad;

// a polyline [[x, z], ...] with chainage s and a frame at any s (r = the right-hand side, looking along it)
function path(pts) {
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = s[s.length - 1];
  const at = (q) => {
    q = Math.min(len, Math.max(0, q));
    let i = 1; while (i < s.length - 1 && s[i] < q) i++;
    const a = pts[i - 1], b = pts[i], L = s[i] - s[i - 1], t = (q - s[i - 1]) / L;
    const tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
    return { x: a[0] + t * (b[0] - a[0]), z: a[1] + t * (b[1] - a[1]), tx, tz, rx: -tz, rz: tx };
  };
  // s where the path crosses a line z = zf(x) (paths here run north-south, so z is monotonic)
  const sAt = (zf) => { let lo = 0, hi = len; const sg = Math.sign(at(len).z - at(0).z); for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, f = at(m); if ((f.z - zf(f.x)) * sg < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
  return { len, at, sAt };
}

export function buildGs1971stStreet({ THREE, origin = GS19_71ST_STREET_CENTRE, apron = true } = {}) {
  const bins = {};
  const tri = (m, a, b, c) => (bins[m] ||= []).push(...a, ...b, ...c);
  const quad = (m, a, b, c, d, out) => {                  // a quad facing `out` (its winding is flipped to match)
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) [b, d] = [d, b];
    tri(m, a, b, c); tri(m, a, c, d);
  };
  const P = (f, lat, y) => [f.x + f.rx * lat, y, f.z + f.rz * lat];

  /*
   * Sweep a closed cross-section along a path from s0 to s1 (Forest Hill's sweep). sec(s, f) returns [[lat, y], ...]
   * (the same count every time); edges lists [i, j, material]; caps (a material) closes both ends.
   */
  function sweep(pth, s0, s1, step, sec, edges, caps, off = 0) {
    if (s1 - s0 < 0.01) return;
    const n = Math.max(1, Math.ceil((s1 - s0) / step)), st = [];
    for (let k = 0; k <= n; k++) { const s = s0 + (s1 - s0) * k / n, f = pth.at(s); f.x += f.rx * off; f.z += f.rz * off; st.push([f, sec(s, f)]); }
    for (let k = 0; k < n; k++) {
      const [fa, pa] = st[k], [fb, pb] = st[k + 1];
      const cx = pa.reduce((t, p) => t + p[0], 0) / pa.length, cy = pa.reduce((t, p) => t + p[1], 0) / pa.length;
      for (const [i, j, m] of edges) {
        const ex = pa[j][0] - pa[i][0], ey = pa[j][1] - pa[i][1]; let nx = ey, ny = -ex;
        const mx = (pa[i][0] + pa[j][0]) / 2 - cx, my = (pa[i][1] + pa[j][1]) / 2 - cy;
        if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
        quad(m, P(fa, ...pa[i]), P(fa, ...pa[j]), P(fb, ...pb[j]), P(fb, ...pb[i]), [fa.rx * nx, ny, fa.rz * nx]);
      }
    }
    if (caps) for (const [[f, pp], sg] of [[st[0], -1], [st[n], 1]]) {
      const cx = pp.reduce((t, p) => t + p[0], 0) / pp.length, cy = pp.reduce((t, p) => t + p[1], 0) / pp.length, c = P(f, cx, cy);
      for (let i = 0; i < pp.length; i++) quad(caps, c, P(f, ...pp[i]), P(f, ...pp[(i + 1) % pp.length]), c, [f.tx * sg, 0, f.tz * sg]);
    }
  }
  // a ribbon between two lateral lines along a path, facing `out` (a fixed direction or a function of the frame)
  function ribbon(pth, s0, s1, step, a, b, m, out) {
    const n = Math.max(1, Math.ceil((s1 - s0) / step));
    for (let k = 0; k < n; k++) {
      const sa = s0 + (s1 - s0) * k / n, sb = s0 + (s1 - s0) * (k + 1) / n, fa = pth.at(sa), fb = pth.at(sb);
      const o = typeof out === "function" ? out(fa) : out;
      quad(m, P(fa, ...a(sa, fa)), P(fa, ...b(sa, fa)), P(fb, ...b(sb, fb)), P(fb, ...a(sb, fb)), o);
    }
  }

  const cl = path(CL), c0 = path(C0), c1 = path(C1), th = path(TH), road = path([[FT_W - 6, z71(FT_W - 6)], [FT_E + 6, z71(FT_E + 6)]]);
  const h = (pth) => (s) => T(pth.at(s).z);                // top of rail along a path
  const faceS = (x) => z71(x) + ABUT, faceN = (x) => z71(x) - ABUT;   // the abutments' street faces
  const stS = (x) => z71(x) + STONE, stN = (x) => z71(x) - STONE;     // the stone zone's ends

  // ---- the fills: Forest Hill's walled fill, split where the walls turn to stone ---------------------------------
  const fillSec = (half, hp) => (s) => { const t = hp(s) - D_TOP; return [[-half, 0], [half, 0], [half, t + 0.15], [half - 0.4, t + 0.15], [half - 0.4, t], [-half + 0.4, t], [-half + 0.4, t + 0.15], [-half, t + 0.15]]; };
  const fe = (w) => [[1, 2, w], [2, 3, "coping"], [3, 4, w], [4, 5, "oldballast"], [5, 6, w], [6, 7, "coping"], [7, 0, w]];
  function fill(pth, s0, s1, half, caps) {                 // s0 < s1; walls are stone where |z - z71| < STONE
    const a = pth.sAt(stS), b = pth.sAt(stN), sec = fillSec(half, h(pth));
    const cuts = [s0, ...[a, b].filter((s) => s > s0 && s < s1), s1];
    for (let i = 1; i < cuts.length; i++) {
      const mid = pth.at((cuts[i - 1] + cuts[i]) / 2), inStone = Math.abs(mid.z - z71(mid.x)) < STONE;
      sweep(pth, cuts[i - 1], cuts[i], 4, sec, fe(inStone ? "stone" : "wall"), caps && (i === cuts.length - 1 || (caps === "both" && i === 1)) ? (inStone ? "stone" : "wall") : null);
    }
  }
  const clS = cl.sAt(faceS), clN = cl.sAt(faceN);
  fill(cl, 0, clS - 0.5, WALL, null);
  fill(cl, clN + 0.5, cl.len, WALL, "end");               // capped at 69th St
  fill(c0, 0, c0.len, CWALL, null);
  fill(c1, 0, c1.len, CWALL, null);
  fill(th, 0, th.sAt(faceS) - 0.5, CWALL, null);
  fill(th, th.sAt(faceN) + 0.5, th.len, CWALL, "end");    // capped where it meets the east main

  // ---- the abutments: stone faces across the whole fill, road to coping ------------------------------------------
  const XW = -6.0, XE = 10.1;
  for (const [zf, sg] of [[faceS, 1], [faceN, -1]]) {     // sg: +1 the south abutment (its back runs south)
    const top = (x) => T(zf(x)) - D_TOP + 0.15, bot = LOW + 0.14;
    const A = (x, y, back = 0) => [x, y, zf(x) + sg * back];
    quad("stone", A(XW, bot), A(XE, bot), A(XE, top(XE)), A(XW, top(XW)), [0, 0, -sg]);
    quad("coping", A(XW, top(XW)), A(XE, top(XE)), A(XE, top(XE), 1.2), A(XW, top(XW), 1.2), [0, 1, 0]);
    for (const x of [XW, XE]) quad("stone", A(x, bot), A(x, bot, 1.2), A(x, top(x), 1.2), A(x, top(x)), [x < 0 ? -1 : 1, 0, 0]);
  }

  // ---- the bridge: plate girders, deck, coping, handrails --------------------------------------------------------
  const b0 = clS - 0.6, b1 = clN + 0.6, hc = h(cl), DW = -HALF, DE = 9.6;   // the span runs b0 -> b1 along cl (north)
  const GIRDERS = [-4.05, -1.47, 1.11, 3.69, 6.27, 8.85];
  for (const g of GIRDERS) sweep(cl, b0, b1, 4, (s) => { const t = hc(s) - D_BOT, bt = t - GIRDER; return [[g - 0.3, bt], [g + 0.3, bt], [g + 0.3, bt + 0.05], [g + 0.04, bt + 0.05], [g + 0.04, t], [g - 0.04, t], [g - 0.04, bt + 0.05], [g - 0.3, bt + 0.05]]; },
    [[0, 1, "steel"], [1, 2, "steel"], [2, 3, "steel"], [3, 4, "steel"], [5, 6, "steel"], [6, 7, "steel"], [7, 0, "steel"]], "steel");
  sweep(cl, b0, b1, 4, (s) => [[DW, hc(s) - D_BOT], [DE, hc(s) - D_BOT], [DE, hc(s) - D_TOP], [DW, hc(s) - D_TOP]], [[0, 1, "deck"], [1, 2, "deck"], [3, 0, "deck"]], null);
  for (const [l0, l1] of [[DW, DW + 0.4], [DE - 0.4, DE]]) {
    sweep(cl, b0, b1, 4, (s) => [[l0, hc(s) - D_TOP], [l1, hc(s) - D_TOP], [l1, hc(s) - D_TOP + 0.3], [l0, hc(s) - D_TOP + 0.3]], [[0, 1, "coping"], [1, 2, "coping"], [2, 3, "coping"], [3, 0, "coping"]], null);
    const l = (l0 + l1) / 2;
    for (const [dy, r] of [[1.5, 0.04], [0.95, 0.03]]) sweep(cl, b0, b1, 4, (s) => { const y = hc(s) - D_TOP + dy; return [[l - r, y - 2 * r], [l + r, y - 2 * r], [l + r, y], [l - r, y]]; }, [[0, 1, "railing"], [1, 2, "railing"], [2, 3, "railing"], [3, 0, "railing"]], null);
  }

  // ---- ballast and rails (Forest Hill's sections) ---------------------------------------------------------------
  sweep(cl, 0, cl.len, 4, (s) => { const t = hc(s); return [[-4.9, t - D_TOP], [4.9, t - D_TOP], [3.9, t - 0.22], [-3.9, t - 0.22]]; }, [[1, 2, "ballast"], [2, 3, "ballast"], [3, 0, "ballast"]], null);
  const railSec = (yb) => [[-0.036, yb], [0.036, yb], [0.036, yb + RAIL_H], [-0.036, yb + RAIL_H]];
  const railE = [[1, 2, "rail"], [2, 3, "rail"], [3, 0, "rail"]];
  for (const t of [-TRACK, TRACK]) for (const g of [-GAUGE, GAUGE]) sweep(cl, 0, cl.len, 4, (s) => railSec(hc(s) - RAIL_H), railE, null, t + g);
  for (const p of [c0, c1, th]) {
    const hp = h(p);
    sweep(p, 0, p.len, 4, (s) => [[-2.0, hp(s) - D_TOP + 0.01], [2.0, hp(s) - D_TOP + 0.01], [1.4, hp(s) - RAIL_H - 0.03], [-1.4, hp(s) - RAIL_H - 0.03]], [[1, 2, "oldballast"], [2, 3, "oldballast"], [3, 0, "oldballast"]], null);
    for (const g of [-GAUGE, GAUGE]) sweep(p, 0, p.len, 4, (s) => railSec(hp(s) - RAIL_H), railE, null, g);
  }

  // ---- 71st St: the lowered road, sidewalks, retaining walls, handrails, apron -----------------------------------
  const rx = (s) => road.at(s).x, sx = (x) => x - (FT_W - 6);   // road chainage <-> x (the road runs due east, 0.8 deg off)
  const up = [0, 1, 0];
  ribbon(road, 0, road.len, 2, (s) => [-CURB, yR(rx(s)) + 0.03], (s) => [CURB, yR(rx(s)) + 0.03], "asphalt", up);
  const dip = [sx(FT_W), sx(FT_E)];
  for (const sg of [-1, 1]) {
    ribbon(road, ...dip, 2, (s) => [sg * CURB, yR(rx(s)) + 0.18], (s) => [sg * ABUT, yR(rx(s)) + 0.18], "sidewalk", up);
    ribbon(road, ...dip, 2, (s) => [sg * CURB, yR(rx(s)) + 0.03], (s) => [sg * CURB, yR(rx(s)) + 0.18], "sidewalk", (f) => [-sg * f.rx, 0, -sg * f.rz]);
    for (const [s0, s1] of [[dip[0], sx(XW)], [sx(XE), dip[1]]]) {      // the walls beside the road, outside the fill
      ribbon(road, s0, s1, 2, (s) => [sg * ABUT, yR(rx(s)) + 0.17], (s) => [sg * ABUT, 0.3], "stone", (f) => [-sg * f.rx, 0, -sg * f.rz]);
      ribbon(road, s0, s1, 2, (s) => [sg * ABUT, 0.3], (s) => [sg * (ABUT + 0.4), 0.3], "coping", up);
      ribbon(road, s0, s1, 2, (s) => [sg * (ABUT + 0.4), 0.3], (s) => [sg * (ABUT + 0.4), 0], "stone", (f) => [sg * f.rx, 0, sg * f.rz]);
      if (apron) ribbon(road, s0, s1, 2, (s) => [sg * (ABUT + 0.4), 0.02], (s) => [sg * (ABUT + 6.4), 0.02], "apron", up);
      for (const [dy, r] of [[1.37, 0.035], [0.85, 0.025]]) sweep(road, s0, s1, 2, () => [[sg * (ABUT + 0.2) - r, 0.3 + dy - 2 * r], [sg * (ABUT + 0.2) + r, 0.3 + dy - 2 * r], [sg * (ABUT + 0.2) + r, 0.3 + dy], [sg * (ABUT + 0.2) - r, 0.3 + dy]], [[0, 1, "railing"], [1, 2, "railing"], [2, 3, "railing"], [3, 0, "railing"]], null);
    }
    // lane markings: a double yellow centre line, dashed white lane lines
    ribbon(road, 0, road.len, 4, (s) => [sg * 0.08, yR(rx(s)) + 0.045], (s) => [sg * 0.18, yR(rx(s)) + 0.045], "paintY", up);
    for (let s = 2; s + 3 < road.len; s += 9) ribbon(road, s, s + 3, 3, (q) => [sg * 3.29, yR(rx(q)) + 0.045], (q) => [sg * 3.41, yR(rx(q)) + 0.045], "paintW", up);
  }

  // ---- merge: one mesh per material (the stone walls get a texture and planar UVs); then the instanced parts -------
  const g = new THREE.Group(); g.name = "gs19-71st-street";
  let stoneMap = null;
  if (typeof document !== "undefined") {                   // quarry-stone formliner, 2.4 m square, 4 courses (seeded)
    const cv = document.createElement("canvas"); cv.width = cv.height = 512; const cx = cv.getContext("2d");
    let seed = 1971; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    cx.fillStyle = "#5e5c58"; cx.fillRect(0, 0, 512, 512);
    for (let r = 0; r < 4; r++) {
      let x = r % 2 ? -60 : 0;
      while (x < 512) {
        const w = 150 + Math.floor(rnd() * 130), v = 128 + Math.floor(rnd() * 40);
        for (const dx of [0, -512, 512]) {
          cx.fillStyle = `rgb(${v},${v - 2},${v - 6})`; cx.fillRect(x + dx + 3, r * 128 + 3, w - 6, 122);
          for (let k = 0; k < 14; k++) { const sv = v + Math.floor((rnd() - 0.5) * 34); cx.fillStyle = `rgba(${sv},${sv - 2},${sv - 5},0.55)`; cx.fillRect(x + dx + 6 + rnd() * (w - 30), r * 128 + 6 + rnd() * 100, 10 + rnd() * 26, 8 + rnd() * 18); }
        }
        x += w;
      }
    }
    stoneMap = new THREE.CanvasTexture(cv); stoneMap.wrapS = stoneMap.wrapT = THREE.RepeatWrapping;
    if (THREE.SRGBColorSpace) stoneMap.colorSpace = THREE.SRGBColorSpace;
  }
  const mats = {}, mat = (k) => (mats[k] ||= new THREE.MeshStandardMaterial({
    name: `gs19-${k}`, color: k === "stone" && stoneMap ? 0xffffff : COL[k], map: k === "stone" ? stoneMap : null,
    roughness: k === "rail" || k === "steel" ? 0.6 : 0.92, metalness: k === "rail" ? 0.4 : 0, side: THREE.FrontSide }));
  for (const [k, v] of Object.entries(bins)) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    if (k === "stone") { const uv = []; for (let i = 0; i < v.length; i += 3) uv.push((v[i] + v[i + 2]) / 2.4, v[i + 1] / 2.4); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat(k)); mesh.name = `gs19-${k}`; g.add(mesh);
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const inst = (name, geo, m, list) => {                   // list: [x, y, z, angle about y, sx, sy, sz]
    const im = new THREE.InstancedMesh(geo, mat(m), list.length); im.name = `gs19-${name}`;
    list.forEach(([x, y, z, a, sx2 = 1, sy = 1, sz = 1], i) => { q.setFromAxisAngle(Y, a); im.setMatrixAt(i, m4.compose(pos.set(x, y, z), q, sc.set(sx2, sy, sz))); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); g.add(im);
  };
  const tieGeo = new THREE.BufferGeometry(), w = TIE_W / 2, d = TIE_D / 2, t2 = TIE_T / 2;   // Forest Hill's tie
  tieGeo.setAttribute("position", new THREE.Float32BufferAttribute([-w, t2, -d, -w, t2, d, w, t2, d, -w, t2, -d, w, t2, d, w, t2, -d,
    -w, -t2, d, w, -t2, d, w, t2, d, -w, -t2, d, w, t2, d, -w, t2, d, w, -t2, -d, -w, -t2, -d, -w, t2, -d, w, -t2, -d, -w, t2, -d, w, t2, -d], 3));
  tieGeo.computeVertexNormals();
  const ties = [], ang = (f) => Math.atan2(-f.rz, f.rx);
  // ties start at the joint, not in the 2 m overlap with Forest Hill (doubled ties would show there)
  for (const t of [-TRACK, TRACK]) for (let s = 2.3; s < cl.len; s += TIE_STEP) { const f = cl.at(s); ties.push([f.x + f.rx * t, hc(s) - RAIL_H - t2, f.z + f.rz * t, ang(f)]); }
  for (const p of [c0, c1, th]) for (let s = p === th ? 0.3 : 2.3; s < p.len; s += TIE_STEP) { const f = p.at(s); ties.push([f.x, T(f.z) - RAIL_H - t2, f.z, ang(f)]); }
  inst("ties", tieGeo, "ties", ties);
  const posts = [], stiff = [];
  for (let s = b0 + 0.4; s < b1; s += 2.4) { const f = cl.at(s); for (const l of [DW + 0.2, DE - 0.2]) posts.push([f.x + f.rx * l, hc(s) - D_TOP + 0.9, f.z + f.rz * l, ang(f)]); }
  for (const [s0, s1] of [[dip[0], sx(XW)], [sx(XE), dip[1]]]) for (let s = s0 + 0.5; s < s1; s += 2.4) { const f = road.at(s); for (const sg of [-1, 1]) posts.push([f.x + f.rx * sg * (ABUT + 0.2), 0.9, f.z + f.rz * sg * (ABUT + 0.2), ang(f)]); }
  for (let s = b0 + 1; s < b1; s += 2) { const f = cl.at(s); for (const l of [GIRDERS[0] - 0.04, GIRDERS[5] + 0.04]) stiff.push([f.x + f.rx * l, hc(s) - D_BOT - GIRDER / 2, f.z + f.rz * l, ang(f), 1, GIRDER - 0.1, 1]); }
  inst("posts", new THREE.CylinderGeometry(0.045, 0.045, 1.2, 4, 1, true), "railing", posts);
  inst("stiffeners", new THREE.BoxGeometry(0.04, 1, 0.16), "steel", stiff);
  const joints = [];                                       // the precast panels' joints, every 3 m, outside the stone zone
  for (const [a, b] of [[0, cl.sAt(stS)], [cl.sAt(stN), cl.len]]) for (let s = a + 1.5; s < b; s += 3) {
    const f = cl.at(s), ht = hc(s) - D_TOP + 0.15;
    for (const sg of [-1, 1]) joints.push([f.x + f.rx * sg * (WALL + 0.01), ht / 2, f.z + f.rz * sg * (WALL + 0.01), ang(f) + (sg < 0 ? Math.PI : 0), 1, ht, 1]);
  }
  inst("wall-joints", new THREE.PlaneGeometry(0.06, 1).rotateY(Math.PI / 2), "coping", joints);

  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180);
  g.position.set((GS19_71ST_STREET_CENTRE[0] - origin[0]) * kx, 0, (origin[1] - GS19_71ST_STREET_CENTRE[1]) * 111070);
  g.userData = { centre: GS19_71ST_STREET_CENTRE, bbox: GS19_71ST_STREET_BBOX, groundNavd88: 184.0, topOfRailNavd88: 189.3 };
  return g;
}

// The structure's footprint (the fills and the bridge, +-1 m), as one closed ring of local metres round origin
export function gs1971stStreetSite(origin = GS19_71ST_STREET_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), ox = (GS19_71ST_STREET_CENTRE[0] - origin[0]) * k, oz = (origin[1] - GS19_71ST_STREET_CENTRE[1]) * 111070;
  const cl = path(CL), Lt = [], Rt = [];
  for (let s = 0; s <= cl.len + 0.01; s += 10) {
    const f = cl.at(s), east = f.z > -110 ? 14.6 - Math.max(0, (58.31 - f.z) / 168) * 7.7 : WALL + 1;   // wider where the third track runs
    Lt.push([ox + f.x - f.rx * (WALL + 1), oz + f.z - f.rz * (WALL + 1)]); Rt.push([ox + f.x + f.rx * east, oz + f.z + f.rz * east]);
  }
  return [...Lt, ...Rt.reverse()];
}
