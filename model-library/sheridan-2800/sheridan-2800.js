/*
 * 2800 N Sheridan Rd, Chicago: a proposed 28-story, 330 ft apartment tower with shops and a fitness club, at the
 * north-west corner of Diversey Pkwy and Sheridan Rd. Antunovich Associates; approved by City Council on December 16,
 * 2026; not built. It is drawn new, from the November 2026 Plan Commission deck. No signs, people or cars.
 *
 * Every dimension is in feet, in the drawings' own frame: E along the Diversey lot line from the south lot's south-west
 * corner, N along Sheridan, u up from Level 1. `local()` turns that into metres (x east, y up, z south).
 *
 * Measured (refs/measurements.json): the tower's 10-point outline, the slab bands' heights, the printed floor levels and the
 *   lot lines, scaled from the deck's plans and elevations (about +/-1 ft); 330 ft is printed.
 * Assumed (listed in sheridan-2800.md): Level 1 at 181.05 m NAVD88; colors, read from the renderings; the blank garage
 *   walls' finish; planting, furniture and rooftop units; the drop-off wall's color blocks (our own arrangement).
 * Sources, the position check and notes: sheridan-2800.md. About 86,000 triangles and 43 materials.
 *
 *   import { buildSheridan2800, SHERIDAN_2800_CENTRE } from "./sheridan-2800.js";
 *   scene.add(buildSheridan2800({ THREE, origin: SHERIDAN_2800_CENTRE }));
 */
export const SHERIDAN_2800_CENTRE = [-87.6398439, 41.9334304];            // E 97, N 157: about the middle of the two lots
export const SHERIDAN_2800_BBOX = [-87.64022, 41.93295, -87.63939, 41.93387];
export const SHERIDAN_2800_GROUND_NAVD88 = 181.05;                        // Level 1, metres (assumed from the LiDAR ground)
export const SHERIDAN_2800_REPLACES = [210686959];                       // the OpenStreetMap way it stands in for

/* ---- the frame ---- */
const FT = 0.3048, TURN = 1.48 * Math.PI / 180, CT = Math.cos(TURN), ST = Math.sin(TURN);
const ANCHOR = [-87.6394748, 41.9330065], AE = 193.25;                    // the south lot's south-east corner, on the county parcel
/* Feet (E, N) to local metres [x, z] round an origin. */
function local(origin) {
  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180), x0 = (ANCHOR[0] - origin[0]) * kx, z0 = (origin[1] - ANCHOR[1]) * 111070;
  return (e, n) => [x0 + ((e - AE) * CT - n * ST) * FT, z0 - ((e - AE) * ST + n * CT) * FT];
}
const ring = (pts, origin) => { const L = local(origin), r = pts.flatMap(([e, n]) => L(e, n)); return [...r, r[0], r[1]]; };
const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/* An arc of the rounded corner, from a to b degrees (0 = east, counter-clockwise), n pieces. */
const ARC = [158, 37.5];
const arc = (r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [ARC[0] + r * Math.cos(t), ARC[1] + r * Math.sin(t)]; });

/* The ground the model draws, sidewalks included: clears a city layer's trees and boxes. */
export function sheridan2800Site(origin = SHERIDAN_2800_CENTRE) { return [ring([[0, -14], [196, -14], [208, -9], [213, 3], [213, 312], [5, 312], [5, 160], [0, 150]], origin)]; }
/*
 * The buildings' outlines, for hiding the map's own building (way 210686959, only). Kept 5 ft inside the west and north lot
 * lines, because OpenStreetMap draws the neighbors to keep (210326473, 210687006) up to 4 ft over them.
 */
export function sheridan2800BuildingFootprints(origin = SHERIDAN_2800_CENTRE) {
  return [ring([[6, 5], [158, 5], ...arc(29.5, -80, 70, 10), [192.6, 113.8], [160.8, 132.2], [160.8, 150], [6, 150]], origin),
    ring([[10, 172.5], [191.1, 172.5], [191.1, 307], [10, 307]], origin)];
}

/* ---- repeatable variation ---- */
const hash = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const inside = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if ((b > p[1]) !== (e > p[1]) && p[0] < (d - a) * (p[1] - b) / (e - b) + a) c = !c; } return c; };

/* ---- the tower's outline, counter-clockwise from the south-west front's west end, with each wall's top ---- */
const T = [[40.2, 6.2], [100, 27.8], [105.4, 22.4], [154.7, 63.2], [161.1, 59.2], [192.6, 113.8], [131.1, 149.3], [116.6, 123.7], [86.3, 97.4], [76.23, 93.91], [15.8, 73]];
const TOPS = [330, 314, 314, 298, 298, 298, 298, 314, 314, 330, 330];
const BAYS = [6, 1, 6, 1, 6, 7, 3, 4, 1, 6, 7];
const BANDS = [51.3, 70.7, 89.7, 109.2, 128.6, 149.8, 169.2, 188.3, 208.1, 227.1, 248.4, 270];

export function buildSheridan2800({ THREE, origin = SHERIDAN_2800_CENTRE } = {}) {
  const out = new THREE.Group(); out.name = "sheridan-2800";
  const L = local(origin);
  const V = (e, n, u) => { const [x, z] = L(e, n); return [x, u * FT, z]; };

  /* ---- materials: one per look, all matte ---- */
  const M = {}, mat = (k, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: .85, metalness: 0, ...o }); m.name = `sheridan-2800-${k}`; M[k] = m; };
  mat("metal", 0x70767f); mat("metalDark", 0x4d535c);
  ["afc0d1", "9fb2c6", "bfcedb", "8fa3b9", "d0dae3", "c9bfae"].forEach((c, i) => mat(`glass${i}`, parseInt(c, 16), { roughness: .7 }));
  mat("precast", 0xdcd7d0); mat("precastWarm", 0xc9c2b9); mat("stone", 0x27312d); mat("green", 0x3b5047); mat("rib", 0x4c6458);
  mat("shop", 0xc2ab8a, { roughness: .7 }); mat("shopDark", 0x84887f, { roughness: .7 }); mat("clubGlass", 0xbccfdb, { roughness: .7 }); mat("clubGlass2", 0xa6bac8, { roughness: .7 });
  mat("awning", 0xeee6d6, { side: THREE.DoubleSide }); mat("canvas", 0x2f6a50, { side: THREE.DoubleSide }); mat("wood", 0xa87f55); mat("soffit", 0xe6dfd2);
  mat("walk", 0xc9c5bd); mat("drive", 0x8d8a86); mat("paver", 0xb9aa98); mat("roof", 0xb4b4b0); mat("unit", 0x9a9fa3);
  mat("water", 0x4fa9c9, { roughness: .6 }); mat("white", 0xf2f1ec); mat("rail", 0xb9d0d6, { transparent: true, opacity: .38, depthWrite: false, side: THREE.DoubleSide, roughness: .6 });
  mat("sedum", 0x7d9150); mat("sedum2", 0x97a35c); mat("shrub", 0x4f7a3c); mat("leaf", 0x5f8f3f); mat("leafDark", 0x48752f); mat("bloom", 0xe9d3dc); mat("lilac", 0x9a7fb8); mat("trunk", 0x6b5a4a); mat("soil", 0x4d4236); mat("turf", 0x6fa052);
  mat("blockA", 0xd98a3d); mat("blockB", 0xc8553d); mat("blockC", 0x2f7f93); mat("blockD", 0x26415c);

  /* ---- static geometry, gathered per material and merged at the end ---- */
  const B = {};
  const tri = (m, a, b, c) => (B[m] ??= []).push(...V(...a), ...V(...b), ...V(...c));
  const quad = (m, a, b, c, d) => { tri(m, a, b, c); tri(m, a, c, d); };
  const area = (p) => p.reduce((s, [x, y], i) => { const q = p[(i + 1) % p.length]; return s + x * q[1] - q[0] * y; }, 0);
  /* A level polygon at height u; `down` turns it to face the ground. */
  const flat = (m, poly, u, down = false, holes = []) => {
    const o = area(poly) < 0 ? [...poly].reverse() : poly, all = [...o, ...holes.flat()], vv = (p) => new THREE.Vector2(...p);
    for (const f of THREE.ShapeUtils.triangulateShape(o.map(vv), holes.map((h) => h.map(vv)))) {
      let [a, b, c] = f.map((i) => all[i]); if ((area([a, b, c]) < 0) !== down) [b, c] = [c, b];
      tri(m, [...a, u], [...b, u], [...c, u]);
    }
  };
  /* An upright solid on a polygon: sides, a top and, where asked, a bottom. */
  const prism = (m, poly, u0, u1, { top = m, bottom = false } = {}) => {
    const o = area(poly) < 0 ? [...poly].reverse() : poly;
    o.forEach((a, i) => { const b = o[(i + 1) % o.length]; quad(m, [...a, u0], [...b, u0], [...b, u1], [...a, u1]); });
    if (top) flat(top, o, u1); if (bottom) flat(m, o, u0, true);
  };
  const rect = (e0, n0, e1, n1) => [[e0, n0], [e1, n0], [e1, n1], [e0, n1]];
  /* A polygon moved outward by d (negative: inward), with mitred corners. */
  const offset = (poly, d) => poly.map((p, i) => {
    const a = poly[(i + poly.length - 1) % poly.length], b = poly[(i + 1) % poly.length], u = [p[0] - a[0], p[1] - a[1]], w = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lw = Math.hypot(...w);
    const n1 = [u[1] / lu, -u[0] / lu], n2 = [w[1] / lw, -w[0] / lw], k = d / Math.max(.25, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
  /*
   * A wall from a to b, seen from outside with a on the left: s runs along it, o out of it, u up. `box` is a block in that
   * frame; `faces` names the ones to draw (f front, k back, l left, r right, t top, b bottom).
   */
  const wall = (a, b) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [d[1], -d[0]];
    const at = (s, o, u) => [a[0] + d[0] * s + n[0] * o, a[1] + d[1] * s + n[1] * o, u];
    const W = { a, b, d, n, len, at };
    W.box = (m, s0, s1, o0, o1, u0, u1, faces = "flrtb") => {
      if (faces.includes("f")) quad(m, at(s0, o1, u0), at(s1, o1, u0), at(s1, o1, u1), at(s0, o1, u1));
      if (faces.includes("k")) quad(m, at(s1, o0, u0), at(s0, o0, u0), at(s0, o0, u1), at(s1, o0, u1));
      if (faces.includes("r")) quad(m, at(s1, o1, u0), at(s1, o0, u0), at(s1, o0, u1), at(s1, o1, u1));
      if (faces.includes("l")) quad(m, at(s0, o0, u0), at(s0, o1, u0), at(s0, o1, u1), at(s0, o0, u1));
      if (faces.includes("t")) quad(m, at(s0, o1, u1), at(s1, o1, u1), at(s1, o0, u1), at(s0, o0, u1));
      if (faces.includes("b")) quad(m, at(s0, o0, u0), at(s1, o0, u0), at(s1, o1, u0), at(s0, o1, u0));
    };
    W.face = (m, s0, s1, o, u0, u1) => W.box(m, s0, s1, 0, o, u0, u1, "f");
    return W;
  };

  /* ---- repeated parts: a shape in its own frame, drawn as one InstancedMesh per shape and material ---- */
  const shapes = {}, inst = {};
  const shape = (k, tris, soft) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(tris, 3)); if (soft) g.setAttribute("normal", new THREE.Float32BufferAttribute(soft, 3)); else g.computeVertexNormals(); shapes[k] = g; };
  /* Blocks for a shape: [x0, x1, y0, y1, z0, z1, faces], x right, y up, z out. */
  const blocks = (list) => { const t = [], q = (a, b, c, d) => t.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (const [x0, x1, y0, y1, z0, z1, f = "flrtbk"] of list) {
      if (f.includes("f")) q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
      if (f.includes("k")) q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
      if (f.includes("r")) q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
      if (f.includes("l")) q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
      if (f.includes("t")) q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
      if (f.includes("b")) q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
    } return t; };
  /* Place a shape: at (e, n, u), its x axis along direction d (feet frame), scaled by (sx, sy, sz) feet. */
  const put = (k, m, [e, n, u], d = [1, 0], sx = 1, sy = sx, sz = sx) => {
    const X = [d[0] * CT - d[1] * ST, 0, -(d[0] * ST + d[1] * CT)], Z = [-X[2], 0, X[0]], p = V(e, n, u);
    (inst[`${k}|${m}`] ??= []).push(new THREE.Matrix4().set(X[0] * sx * FT, 0, Z[0] * sz * FT, p[0], 0, sy * FT, 0, p[1], X[2] * sx * FT, 0, Z[2] * sz * FT, p[2], 0, 0, 0, 1));
  };
  shape("pane", blocks([[0, 1, 0, 1, 0, 0, "f"]]));
  /* One floor of one bay: the off-center mullion, the narrow panel's transom and the floor line; and its mirror image. */
  const bay = (r) => { const N = r ? [.66, 1] : [0, .34], x = r ? .645 : .325; return blocks([[x, x + .03, 0, 1, 0, .3, "flr"], [N[0], N[1], .295, .325, 0, .22, "ftb"], [0, 1, 0, .045, 0, .32, "ftb"]]); };
  shape("bayL", bay(false)); shape("bayR", bay(true));
  /* A fin: wide at the glass, narrow at its nose. */
  shape("fin", (() => { const p = [[-.85, 0], [-.45, 1], [.45, 1], [.85, 0]], t = []; for (let i = 0; i < 3; i++) { const [a, b] = [p[i], p[i + 1]], q = [[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 1, b[1]], [a[0], 1, a[1]]]; for (const j of [0, 1, 2, 0, 2, 3]) t.push(...q[j]); } return t; })());
  shape("post", blocks([[-.5, .5, 0, 1, -.5, .5, "flrkt"]])); shape("rib", blocks([[-.5, .5, 0, 1, 0, 1, "flr"]]));

  /* ---- the tower's skin ---- */
  /* A pane's tone: slow drifts across the wall, plus a little of its own; now and then a warm, curtained one. */
  const tone = (w, i, f, k) => { if (hash(w * 7 + i, f, k + 9) > .975) return "glass5"; const v = .5 + .2 * Math.sin(i * .9 + w * 2.1 + f * .23) + .17 * Math.sin(f * .52 - i * .4 + w) + (hash(w * 13 + i, f) - .5) * .4 + (hash(w * 13 + i, f, k) - .5) * .16; return `glass${v < .15 ? 3 : v < .38 ? 1 : v < .7 ? 0 : v < .93 ? 2 : 4}`; };
  /* Glass and bars for one wall, over the given floors, from s0 to s1; bays keep their place when the wall is cut short. */
  const glaze = (W, w, n, rows, s0 = 0, s1 = W.len) => {
    const bw = W.len / n;
    for (let i = 0; i < n; i++) {
      const a = Math.max(i * bw, s0), b = Math.min((i + 1) * bw, s1), wd = b - a; if (wd < .3) continue;
      rows.forEach(([u0, u1], j) => {
        const f = Math.round(u0 / 9.7), r = (BANDS.filter((x) => x <= u0 + .1).length + i) % 2 === 1, h = u1 - u0, x = r ? [.66, 1, 0, .66] : [0, .34, .34, 1];
        put("pane", tone(w, i, f, 0), W.at(a + x[2] * wd, 0, u0), W.d, (x[3] - x[2]) * wd, h, 1);
        put("pane", tone(w, i, f, 1), W.at(a + x[0] * wd, 0, u0), W.d, (x[1] - x[0]) * wd, h * .31, 1);
        put("pane", tone(w, i, f, 1), W.at(a + x[0] * wd, 0, u0 + h * .31), W.d, (x[1] - x[0]) * wd, h * .69, 1);
        put(r ? "bayR" : "bayL", "metalDark", W.at(a, 0, u0), W.d, wd, h, 1);
      });
    }
  };
  const fins = (W, n, u0, u1, s0 = 0, s1 = W.len) => { for (let i = 0; i <= n; i++) { const s = Math.min(Math.max(i * W.len / n, .7), W.len - .7); if (s >= s0 - .01 && s <= s1 + .01) put("fin", "metal", W.at(s, 0, u0), W.d, 1, u1 - u0, 1.05); } };
  const T1 = offset(T, 1.5), Tin = offset(T, -1);
  /* A slab-edge cover on wall i: beveled top and bottom, mitred at the corners, closed at its ends. */
  const band = (i, u0, u1, back = null) => {
    const j = (i + 1) % T.length, c = .32, A = T[i], D = T[j], P = T1[i], Q = T1[j];
    quad("metal", [...P, u0 + c], [...Q, u0 + c], [...Q, u1 - c], [...P, u1 - c]);
    quad("metal", [...A, u0], [...D, u0], [...Q, u0 + c], [...P, u0 + c]); quad("metal", [...P, u1 - c], [...Q, u1 - c], [...D, u1], [...A, u1]);
    if (back) { quad("metal", [...A, u1], [...D, u1], [...Tin[j], u1], [...Tin[i], u1]); }
  };
  /* Close a band's end where the next wall is lower. */
  const cap = (i, u0, u1, flip) => { const p = [[...T[i], u0], [...T1[i], u0 + .32], [...T1[i], u1 - .32], [...T[i], u1]]; if (flip) p.reverse(); quad("metal", ...p); };
  const mid = (a, b) => (a + b) / 2, floors = []; floors.push([42, BANDS[0]]);
  for (let i = 0; i + 1 < BANDS.length; i++) floors.push([BANDS[i], mid(BANDS[i], BANDS[i + 1])], [mid(BANDS[i], BANDS[i + 1]), BANDS[i + 1]]);
  const tw = T.map((a, i) => wall(a, T[(i + 1) % T.length]));
  tw.forEach((W, i) => {
    /* the top bay has no band, only its floor lines: 279.5, 289 and, above the terrace level, one tall room */
    const up = [[270, 279.5], [279.5, 289], ...(TOPS[i] === 298 ? [[289, 297]] : TOPS[i] === 314 ? [[289, 297], [297, 313]] : [[289, 297.5], [297.5, 313], [313, 329]])];
    glaze(W, i, BAYS[i], [...floors, ...up]); fins(W, BAYS[i], 42, TOPS[i] - 1);
    for (const u of BANDS) band(i, u - 1.1, u + 1.1);
    band(i, TOPS[i] - 1.7, TOPS[i], true); if (i === 7 || i === 8) band(i, 296.3, 298);          // at the back, the terrace level's edge runs on under the amenity rooms
  });
  cap(1, 328.3, 330, true); cap(9, 328.3, 330); cap(3, 312.3, 314, true); cap(7, 312.3, 314);
  /* The recessed joints between the volumes: a dark strip in each inner corner, full height. */
  for (const [i, u] of [[1, 313], [3, 297]]) { const p = T[i]; const w = tw[i], v = tw[i - 1]; prism("metalDark", [p, w.at(.9, 0, 0).slice(0, 2), [w.at(.9, .55, 0)[0], w.at(.9, .55, 0)[1]], v.at(v.len - .9, .55, 0).slice(0, 2), v.at(v.len - .9, 0, 0).slice(0, 2)], 42, u, { top: null }); }
  /* Corner posts where two walls meet at an outside corner. */
  for (const i of [0, 2, 4, 5, 6, 10]) { const v = tw[(i + 10) % 11], w = tw[i], o = .95, m = offset(T, o)[i], s = i === 0 || i === 10 ? 329 : i === 2 ? 313 : 297; prism("metal", [T[i], v.at(v.len, o, 0).slice(0, 2), m, w.at(0, o, 0).slice(0, 2)], 42, s, { top: null }); }

  /* the tower below Level 3: down to the podium's roof, the dog run, or the sidewalk */
  glaze(tw[0], 0, 6, [[36.9, 42]], 7.8); fins(tw[0], 6, 36.9, 42, 7.8);
  for (const i of [1, 2]) { glaze(tw[i], i, BAYS[i], [[36.9, 42]]); fins(tw[i], BAYS[i], 36.9, 42); }
  glaze(tw[3], 3, 1, [[36.9, 42]]);
  glaze(tw[10], 10, 7, [[19.6, 30.8], [30.8, 42]]); fins(tw[10], 7, 19.6, 42); glaze(tw[9], 9, 6, [[19.6, 30.8], [30.8, 42]], tw[9].len - 6.6);
  glaze(tw[0], 0, 6, [[19.6, 28], [28, 36.9]], 0, 7.8);
  /* Level 2 to 3 of the lobby front and its north-east end, over a tall storefront */
  const ne = tw[4], end = tw[5], eS = 36.75;
  glaze(ne, 4, 6, [[20, 31], [31, 42]]); fins(ne, 6, 20, 42, 7.6); glaze(end, 5, 7, [[20, 31], [31, 42]], 0, eS); fins(end, 7, 20, 42, 0, eS);
  { const o = .95; prism("metal", [T[5], ne.at(ne.len, o, 0).slice(0, 2), offset(T, o)[5], end.at(0, o, 0).slice(0, 2)], 0, 42, { top: null }); }
  for (const [W, n, a, b, k] of [[ne, 6, 7.6, ne.len, 0], [end, 7, 0, eS, 1]]) {
    const bw = W.len / n;
    for (let i = 0; i < n; i++) { const s0 = Math.max(a, i * bw), s1 = Math.min(b, (i + 1) * bw); if (s1 - s0 < .4) continue;
      const door = (k === 0 && i === 5) || (k === 1 && i === 0);
      W.face(i % 2 ? "shop" : "shopDark", s0, s1, 0, 1.2, 9.5); W.face("shop", s0, s1, 0, 9.5, 18.2); W.box("metalDark", s0, s1, 0, .35, 0, 1.2, "ft"); W.box("metalDark", s0, s1, 0, .3, 9.3, 9.7, "ftb");
      for (const t of [.333, .667]) W.box("metalDark", s0 + (s1 - s0) * t - .13, s0 + (s1 - s0) * t + .13, 0, .3, 1.2, 18.2, "flr");
      if (door) { W.box("metalDark", mid(s0, s1) - 3.4, mid(s0, s1) + 3.4, 0, .5, 0, 8.6, "flrt"); for (const x of [-3, .15]) W.face("glass2", mid(s0, s1) + x, mid(s0, s1) + x + 2.85, .6, .5, 8.1); }
    }
    fins(W, n, 0, 18.2, a, b); W.box("metal", a, b, 0, 1.3, 18.2, 20);
  }
  /* The entrance's flat canopy, round the north-east corner */
  { const c = offset(T, 11)[5], p = ne.at(43, 1.35, 0).slice(0, 2), q = ne.at(43, 11, 0).slice(0, 2), r = end.at(27, 11, 0).slice(0, 2), s = end.at(27, 1.35, 0).slice(0, 2), m = offset(T, 1.35)[5];
    const o = [p, q, c, r, s, m]; prism("metalDark", o, 17.6, 19.1, { top: "metal" }); flat("wood", o, 17.55, true); }

  /* ---- roofs of the three volumes ---- */
  const loops = (poly, inn, u, d, m) => poly.forEach((_, i) => { const j = (i + 1) % poly.length; quad(m, [...inn[j], d], [...inn[i], d], [...inn[i], u], [...inn[j], u]); });
  /* A roof behind a parapet: the coping, the parapet's inner face and the deck. */
  const roofed = (poly, top, deck, thick, m, deckMat, coping = true) => { const n = offset(poly, -thick); if (coping) poly.forEach((a, i) => { const j = (i + 1) % poly.length; quad(m, [...a, top], [...poly[j], top], [...n[j], top], [...n[i], top]); }); loops(poly, n, top, deck, m); flat(deckMat, n, deck); return n; };
  const q = T[9], m0 = lerp2(T[1], q, 2 / 7);
  const SW = [T[0], T[1], q, T[10]], AM = [m0, [110.5, 67.2], [107.5, 74.5], [131.3, 94.5], [145, 106], [126, 117.6], T[7], T[8], q];
  roofed(SW, 330, 325.6, 1, "metal", "roof", false);
  /* the tall volume's wall over the terrace and over the green roof */
  { const W = wall(T[1], q); glaze(W, 20, 7, [[297, 313], [313, 329]], 0, W.len * 2 / 7); glaze(W, 20, 7, [[313.4, 329]], W.len * 2 / 7); fins(W, 7, 313.4, 329, W.len * 2 / 7); fins(W, 7, 297, 329, 0, W.len * 1.9 / 7); W.box("metal", .15, W.len - .15, -1, 1.2, 328.3, 330, "ftblr"); }
  for (const [e, n, w, d, h] of [[44, 34, 16, 9, 3.8], [66, 42, 14, 8, 3.6], [38, 55, 9, 9, 3.2], [58, 66, 18, 8, 3.9], [80, 60, 8, 8, 3]]) { prism("unit", rect(e - w / 2, n - d / 2, e + w / 2, n + d / 2), 325.6, 325.6 + h); prism("metalDark", rect(e - w / 2 + 1, n - d / 2 + 1, e + w / 2 - 1, n + d / 2 - 1), 325.6 + h, 325.8 + h); }
  roofed(AM, 314, 312.9, 1, "metal", "sedum");
  for (let i = 0; i < 6; i++) { const W = wall(AM[i], AM[i + 1]), n = Math.max(1, Math.round(W.len / 9));
    for (let k = 0; k < n; k++) { const a = W.len * k / n, b = W.len * (k + 1) / n, bw = b - a; W.face(`glass${[2, 5, 0, 4][(i + k) % 4]}`, a, b, 0, 297, 312.4); W.box("metalDark", a + bw * .33 - .12, a + bw * .33 + .12, 0, .3, 297, 312.4, "flr"); W.box("metalDark", a + bw * .33, b, 0, .22, 303, 303.35, "ftb"); }
    fins(W, n, 297, 312.4); W.box("metal", 0, W.len, 0, 1.1, 312.3, 314); }
  /* the Level 28 terrace */
  const TER = [T[1], T[2], T[3], T[4], T[5], T[6], T[7], ...AM.slice(0, 6).reverse()];
  flat("paver", TER, 297);
  { const n = offset(T, -1); for (const i of [3, 4, 5, 6]) quad("metal", [...n[i + 1], 297], [...n[i], 297], [...n[i], 298], [...n[i + 1], 298]);
    /* the middle front rises past the deck as a glass screen: its inner side */
    const S = wall(n[3], n[2]), J = wall(n[2], n[1]);
    for (let k = 0; k < 6; k++) { const a = S.len * k / 6, b = S.len * (k + 1) / 6; S.face(`glass${[2, 0, 4, 2, 1, 0][k]}`, a, b, 0, 297, 312.4); S.box("metal", b - .5, b + .1, 0, .7, 297, 312.4, "flr"); S.box("metalDark", a + 3.4, a + 3.65, 0, .3, 297, 312.4, "flr"); }
    S.box("metal", 0, S.len, 0, .7, 312.3, 314, "ftb"); J.face("glass1", 0, J.len, 0, 297, 314);
    quad("metal", [...T[3], 297.9], [...n[3], 297.9], [...n[3], 314], [...T[3], 314]);
    /* glass guard and its posts, round the pool end */
    const g = offset(T, -.5); for (const i of [3, 4, 5, 6]) { const a = g[i], b = g[i + 1], W = wall(a, b), c = Math.max(1, Math.round(W.len / 5)); quad("rail", [...a, 298.1], [...b, 298.1], [...b, 302], [...a, 302]); for (let k = 0; k <= c; k++) put("post", "metalDark", W.at(Math.min(Math.max(W.len * k / c, .2), W.len - .2), 0, 298), W.d, .16, 4.1, .16); }
  }

  /* ---- planting ---- */
  const blob = (detail, seed, amp) => { const g = new THREE.IcosahedronGeometry(1, detail).toNonIndexed().attributes.position.array, t = []; for (let i = 0; i < g.length; i += 3) { const x = g[i], y = g[i + 1], z = g[i + 2], k = 1 + amp * (hash(Math.round(x * 50), Math.round(y * 50) + seed, Math.round(z * 50)) - .5); t.push(x * k, y * k, z * k); } return t; };
  const unit = (t) => { const o = []; for (let i = 0; i < t.length; i += 3) { const l = Math.hypot(t[i], t[i + 1], t[i + 2]) || 1; o.push(t[i] / l, t[i + 1] / l, t[i + 2] / l); } return o; };   // round shading for leafy clumps
  for (const [k, d, n] of [["tuft", 0, 3], ["bush", 1, 8]]) { const t = blob(d, n, .5); shape(k, t, unit(t)); }
  /* A street tree about 1 unit tall, in three shapes: trunk, limbs and a crown of leafy clumps, the lower ones darker. */
  const trees = [0, 1, 2].map((v) => {
    const crown = [], low = [], cn = [], ln = [], wood = [], tube = (a, b, r0, r1) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = 5; for (let i = 0; i < n; i++) { const p = i / n * 6.2832, q = (i + 1) / n * 6.2832, P = (c, r, t) => [c[0] + r * Math.cos(t), c[1], c[2] - r * Math.sin(t)]; const A = P(a, r0, p), Q = P(a, r0, q), C = P(b, r1, q), D = P(b, r1, p); wood.push(...A, ...Q, ...C, ...A, ...C, ...D); } };
    tube([0, 0, 0], [0, .42, 0], .016, .011);
    const C = 66; for (let i = 0; i < C; i++) { const f = i / (C - 1), t = i * 2.4 + v, y = .34 + .6 * f, r = .25 * Math.sin(Math.PI * (.2 + .76 * f)) * (.35 + .75 * hash(i, v, 1)), c = [r * Math.cos(t), y, r * Math.sin(t)], k = .046 + .034 * hash(i, v, 2), dark = hash(i, v, 6) > .35 + .6 * f;
      if (i % 9 === 0 && i < 46) tube([0, .27 + .1 * f, 0], c, .008, .003);
      const b = blob(0, i + v * 70, .7), n = unit(b); (dark ? ln : cn).push(...n); for (let j = 0; j < b.length; j += 3) (dark ? low : crown).push(c[0] + b[j] * k * 1.15, c[1] + b[j + 1] * k * .8, c[2] + b[j + 2] * k * 1.15); }
    shape(`crown${v}`, crown, cn); shape(`low${v}`, low, ln); shape(`wood${v}`, wood); return v;
  });
  const tree = (e, n, h, u = .3) => { const v = trees[Math.floor(hash(e, n) * 3)], t = hash(e, n, 5) * 6.28, d = [Math.cos(t), Math.sin(t)]; put(`crown${v}`, "leaf", [e, n, u], d, h); put(`low${v}`, "leafDark", [e, n, u], d, h); put(`wood${v}`, "trunk", [e, n, u], d, h); };
  /* Scatter low plants over a polygon, on a jittered grid. */
  const scatter = (poly, u, step, kinds, r0, r1, hy = .45, seed = 1) => { const es = poly.map((p) => p[0]), ns = poly.map((p) => p[1]); for (let e = Math.min(...es); e < Math.max(...es); e += step) for (let n = Math.min(...ns); n < Math.max(...ns); n += step) { const p = [e + hash(e, n, seed) * step, n + hash(n, e, seed) * step]; if (!inside(p, poly)) continue; const k = kinds[Math.floor(hash(e, n, seed + 2) * kinds.length)], r = r0 + (r1 - r0) * hash(e, n, seed + 4), t = 6.28 * hash(n, e, 3); put("tuft", k, [p[0], p[1], u], [Math.cos(t), Math.sin(t)], r, r * hy, r * .8); } };
  scatter(offset(AM, -2.6), 312.95, 6.5, ["sedum2", "shrub", "sedum2"], 1.3, 2.6, .3, 4);
  /* A raised bed with soil and shrubs. */
  const bed = (poly, u0, u1, m, kinds, step = 2.2, r = [.9, 1.5]) => { prism(m, poly, u0, u1, { top: "soil" }); scatter(offset(poly, -.5), u1, step, kinds, ...r, .95, 7); };

  /* ---- Level 28: pools, loungers and planting ---- */
  shape("lounger", [...blocks([[-1.05, 1.05, .9, 1.2, -1.2, 3.1], [-.9, -.75, 0, .9, 2.6, 2.8, "flrk"], [.75, .9, 0, .9, 2.6, 2.8, "flrk"], [-.9, .9, 0, .9, -1, -.8, "fk"]]), ...(() => { const q = [[-1.05, 1.1, -1.1], [1.05, 1.1, -1.1], [1.05, 2.7, -2.9], [-1.05, 2.7, -2.9]], t = []; for (const o of [[0, 1, 2, 0, 2, 3], [2, 1, 0, 3, 2, 0]]) for (const i of o) t.push(q[i][0], q[i][1] + (o[0] === 2 ? -.15 : .1), q[i][2]); return t; })()]);
  const pool = (poly, u) => { prism("white", offset(poly, 1.2), u, u + .45, { top: null }); const o = offset(poly, 1.2); poly.forEach((a, i) => { const j = (i + 1) % 4; quad("white", [...o[i], u + .45], [...o[j], u + .45], [...poly[j], u + .45], [...a, u + .45]); quad("white", [...poly[j], u + .2], [...a, u + .2], [...a, u + .45], [...poly[j], u + .45]); }); flat("water", poly, u + .2); };
  pool([[147.5, 88.1], [159.2, 81.1], [175.4, 109.8], [164.2, 115.7]], 297); pool([[132, 118], [143.4, 112], [149.8, 124], [138.7, 130]], 297);
  /* loungers in rows along the two outer edges, feet toward the pools; planting between them and the guard */
  for (const [W, a, b] of [[ne, 14, 60], [end, 5, 58]]) { for (let s = a; s < b; s += 4.1) put("lounger", "white", W.at(s, -8.2, 297), W.d.map((x) => -x), 1); const p = [W.at(1.6, -1.4, 0), W.at(W.len - 1.6, -1.4, 0), W.at(W.len - (W === ne ? 3.8 : 1.6), -3.6, 0), W.at(W === ne ? 1.6 : 3.8, -3.6, 0)].map((x) => x.slice(0, 2)); bed(p, 297, 298.35, "metalDark", ["shrub", "leaf", "shrub", "lilac"], 2.1, [1, 1.5]); }
  for (const [e, n] of [[126, 92], [120, 62], [142, 70], [108, 40]]) bed(rect(e - 3, n - 3, e + 3, n + 3), 297, 299, "metalDark", ["shrub", "lilac", "leaf"], 1.8, [1.2, 2]);
  /* tables, chairs and umbrellas */
  const cone = (() => { const t = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832, b = (i + 1) / 8 * 6.2832; t.push(0, 1, 0, Math.cos(b) , 0, -Math.sin(b), Math.cos(a), 0, -Math.sin(a)); t.splice(-9, 9, 0, 1, 0, Math.cos(a), 0, -Math.sin(a), Math.cos(b), 0, -Math.sin(b)); } return t; })(); shape("cone", cone);
  shape("table", blocks([[-1.3, 1.3, 2.3, 2.5, -1.3, 1.3, "flrktb"], [-.12, .12, 0, 2.3, -.12, .12, "flrk"]]));
  shape("chair", blocks([[-.75, .75, 1.35, 1.55, -.75, .75, "flrktb"], [-.75, .75, 1.55, 2.9, -.75, -.6, "flrkt"], [-.7, -.55, 0, 1.35, -.7, .7, "flrk"], [.55, .7, 0, 1.35, -.7, .7, "flrk"]]));
  const cafe = (e, n, u, umbrella = "canvas", t = 0) => { put("table", "wood", [e, n, u], [Math.cos(t), Math.sin(t)]); for (const k of [0, 1, 2]) { const a = t + k * 2.09, c = [Math.cos(a), Math.sin(a)]; put("chair", "wood", [e + c[0] * 2.7, n + c[1] * 2.7, u], [-c[1], c[0]]); } if (umbrella) { put("cone", umbrella, [e, n, u + 7.4], [1, 0], 5.4, 1.9, 5.4); put("post", "wood", [e, n, u + 2.5], [1, 0], .2, 6.6, .2); } };
  for (const [e, n] of [[116, 50], [128, 58], [134, 74]]) cafe(e, n, 297, "awning", e);

  /* ---- the podium on Diversey ---- */
  const PN = 9, front = wall([0, PN], [158, PN]);                                  // the glass line; frames stand 4 ft in front of it
  const piers = [12.2, 40.8, 70.2, 99.5, 128.9, 157.9], CORNER = [-38, 17, 66];    // the drawings' pier lines; the curve's, in degrees
  const pier = (W, s, w, o0, o1, u0, u1) => { W.box("precast", s - w / 2, s + w / 2, o0, o1, u0 + 3, u1, "flr"); W.box("stone", s - w / 2 - .12, s + w / 2 + .12, o0, o1 + .12, u0, u0 + 3, "flrt"); };
  piers.forEach((s) => pier(front, s, 2.7, 0, 4, 0, 19));
  /* a storefront: ribbed panel above, sloped awning, glass with slim bars, a door */
  const ribs = (W, a, b, o, u0, u1, step = 1.1) => { W.face("green", a, b, o, u0, u1); for (let s = a + .5; s < b - .3; s += step) put("rib", "rib", W.at(s, o, u0), W.d, .32, u1 - u0, .3); };
  const shopfront = (W, a, b, { awning = true, door = false, top = 19, lights = 5 } = {}) => {
    ribs(W, a, b, .3, 14.2, top); W.box("green", a, b, 0, .45, 13.6, 14.2, "ftb"); W.box("green", a, b, 0, .35, 0, 1.4, "ft"); W.face("shop", a, b, 0, 1.4, 13.6);
    for (let k = 0; k <= lights; k++) { const s = Math.min(Math.max(a + (b - a) * k / lights, a + .15), b - .15); W.box("green", s - .15, s + .15, 0, .35, 1.4, 13.6, "flr"); }
    for (let k = 0; k < lights; k++) if (hash(a, k, b) > .5) W.face("shopDark", a + (b - a) * k / lights + .15, a + (b - a) * (k + 1) / lights - .15, .09, 1.4, 6 + 3 * hash(k, a));
    if (door) { const c = a + (b - a) * (lights > 3 ? .5 : .5); W.box("green", c - 3.3, c + 3.3, 0, .6, 0, 8.8, "flrt"); for (const x of [-2.9, .15]) W.face("shopDark", c + x, c + x + 2.75, .7, .9, 8.2); }
    if (awning) { const x = 1, u = 14.6; quad("awning", W.at(a + x, 5, 10.9), W.at(b - x, 5, 10.9), W.at(b - x, .5, u), W.at(a + x, .5, u)); quad("awning", W.at(a + x, 5, 10.1), W.at(b - x, 5, 10.1), W.at(b - x, 5, 10.9), W.at(a + x, 5, 10.9)); for (const s of [a + x, b - x]) tri("awning", W.at(s, .5, 10.9), W.at(s, 5, 10.9), W.at(s, .5, u)); }
  };
  for (let i = 0; i < 5; i++) shopfront(front, piers[i] + 1.35, piers[i + 1] - 1.35, { door: i === 0 || i === 2 || i === 4 });
  front.face("precastWarm", 0, 10.85, 0, 0, 19); front.box("green", 3, 8, 0, .3, 0, 8.4, "flrt");                      // the meter room by the west lot line
  front.box("precast", 0, 158, 0, 4.5, 19, 21, "flb"); front.box("precast", 0, 158, -1.5, 4.5, 19, 21, "t");
  /* Level 2: square frames half as wide; the two western bays stand open in front of the dog run */
  const mids = []; for (let i = 0; i < 5; i++) mids.push(piers[i], mid(piers[i], piers[i + 1])); mids.push(157.9);
  mids.forEach((s, i) => front.box("precast", s - 1.1, s + 1.1, i < 2 ? 1.6 : 0, 4, 21, 36.4, i < 2 ? "flrk" : "flr"));
  for (let i = 0; i < 10; i++) { const a = mids[i] + 1.1, b = mids[i + 1] - 1.1;
    if (i < 2) { quad("rail", front.at(a, 2.8, 21.2), front.at(b, 2.8, 21.2), front.at(b, 2.8, 24.8), front.at(a, 2.8, 24.8)); continue; }
    front.box("green", a, b, 0, .4, 21, 22, "ft"); front.box("green", a, b, 0, .4, 34.6, 36.4, "fb"); front.face(i % 3 ? "shop" : "clubGlass2", a, b, 0, 22, 34.6);
    for (const t of [.02, .34, .66, .98]) { const s = a + (b - a) * t; front.box("green", s - .2, s + .2, 0, .4, 22, 34.6, "flr"); } front.box("green", a, b, 0, .3, 25, 25.35, "ftb");
    if (i > 3) for (let s = a + .6; s < b - .3; s += 1.25) { const r = .9 + .6 * hash(s, i); put("tuft", hash(s) > .35 ? "shrub" : "leaf", front.at(s, 3.5 + .5 * hash(i, s), 21.3), [Math.cos(s), Math.sin(s)], r, r * (1 + .5 * hash(s, 2)), r); if (hash(s, 5) > .45) put("tuft", "leaf", front.at(s, 4.7, 20.2 - hash(s, 3)), [1, 0], .6, 1.5, .5); }
  }
  front.box("precast", 10.8, 158, -.6, 4.7, 36.4, 38.3, "fltb"); front.box("precast", 10.8, 47, -.6, 4.7, 36.4, 38.3, "k");
  front.box("precast", 47, 158, -.6, 4.7, 36.9, 38.3, "k");

  /* ---- the rounded corner ---- */
  const N = 36, A1 = 75.4;                                                       // smooth: a piece every 4.6 degrees
  const curve = (m, r, u0, u1, a = -90, b = A1, flip = false, n = Math.max(2, Math.round((b - a) / 4.6))) => { const p = arc(r, a, b, n); for (let i = 0; i < n; i++) { const [x, y] = flip ? [p[i + 1], p[i]] : [p[i], p[i + 1]]; quad(m, [...x, u0], [...y, u0], [...y, u1], [...x, u1]); } };
  const annulus = (m, r0, r1, u, down = false, a = -90, b = A1, n = N) => { const p = arc(r0, a, b, n), q = arc(r1, a, b, n); for (let i = 0; i < n; i++) down ? quad(m, [...p[i], u], [...p[i + 1], u], [...q[i + 1], u], [...q[i], u]) : quad(m, [...q[i], u], [...q[i + 1], u], [...p[i + 1], u], [...p[i], u]); };
  const at = (r, t) => arc(r, t, t, 1)[0], tangent = (t) => [-Math.sin(t * Math.PI / 180), Math.cos(t * Math.PI / 180)];
  /* ground floor: curved glass between three precast piers, ribbed panels above, the slab edge over it */
  curve("shop", 28.5, 1.4, 13.6); curve("green", 28.85, 0, 1.4); annulus("green", 28.5, 28.85, 1.4); curve("green", 28.8, 13.6, 19); annulus("green", 28.5, 28.8, 13.6, true);
  for (let t = -88; t < A1 - 1; t += 2.35) put("rib", "rib", [...at(28.8, t), 14.2], tangent(t), .34, 4.8, .3);
  for (let t = -80; t < A1; t += 9.6) put("rib", "green", [...at(28.5, t), 1.4], tangent(t), .32, 12.2, .35);
  for (const t of CORNER) { const d = tangent(t), c = at(32.5, t), W = wall([c[0] - d[0] * 1.5, c[1] - d[1] * 1.5], [c[0] + d[0] * 1.5, c[1] + d[1] * 1.5]); W.box("precast", 0, 3, -3.9, 0, 3, 19, "flr"); W.box("stone", -.12, 3.12, -3.9, .12, 0, 3, "flrt"); }
  curve("precast", 33.5, 19, 21); annulus("precast", 28.5, 33.5, 19, true); annulus("paver", 19.4, 33.5, 21);
  /* Level 2: glass set back behind a wraparound terrace, slim dark blades and a curved roof edge */
  curve("shop", 19.4, 22, 35.6, -90, A1, false, 24); curve("green", 19.6, 21, 22, -90, A1, false, 24); for (let t = -84; t < A1; t += 13.4) put("rib", "green", [...at(19.4, t), 22], tangent(t), .35, 13, .4);
  front.box("precast", 157.9, 159, -9.5, 0, 21, 36.4, "r");
  curve("rail", 32.6, 21.1, 24.7); for (let t = -86; t < A1; t += 8) put("post", "metalDark", [...at(32.6, t), 21], tangent(t), .16, 3.8, .16);
  for (const t of [-88, -66, -44, -22, 0, 22, 44, 66]) for (const x of [-1.1, 1.1]) put("post", "green", [...at(32, t + x), 21], tangent(t + x), .45, 14.6, 1.5);
  curve("green", 33.4, 35.6, 38, -90, A1); annulus("soffit", 19.4, 33.4, 35.6, true); annulus("green", 28, 33.4, 38); curve("green", 28, 36.9, 38, -90, A1, true);
  for (const t of [-60, -8, 30, 58]) put("bush", "shrub", [...at(24, t), 22.6], [1, 0], 1.5, 2.1, 1.5);
  /* where the curve dies into the tower: close the wedge left between them */
  { const a = at(19.4, A1), b = at(33.4, A1), w = [a, b, T[4]]; flat("paver", w, 21); flat("soffit", w, 35.6, true); flat("green", w, 38); const W = wall(a, T[4]); W.face("shop", 0, W.len, 0, 21, 35.6); }
  /* the podium's roof: pavers by the apartments, planting toward the corner */
  const POD = [[47.9, 9.6], ...arc(27.9, -90, 72, 24), T[4], T[3], T[2], T[1]];
  flat("paver", POD, 36.9);
  const gr = [[113, 11.5], ...arc(26, -90, 36, 14), [160.4, 53], [112.5, 14.5]]; prism("metalDark", gr, 36.9, 37.4, { top: "sedum" }); scatter(offset(gr, -1), 37.4, 3.8, ["sedum2", "shrub", "sedum2", "leaf"], .9, 1.9, .5, 3);

  /* ---- the ground floor behind, the dog run and the garage bridge over the vacated alley ---- */
  const W0 = wall([0, 150], [0, PN]); W0.face("precastWarm", 0, W0.len, 0, 0, 19.6);
  const AL = wall([160.8, 150], [0, 150]); AL.face("precastWarm", 0, AL.len, 0, 0, 19.6);
  for (const [a, b, h] of [[20, 27, 9], [46, 60, 10], [74, 88, 10], [104, 108, 8], [124, 156, 14]]) { AL.box("metalDark", a, b, 0, .25, 0, h, "flrt"); for (let u = 1.6; u < h; u += 1.6) AL.box("metal", a + .4, b - .4, .25, .34, u, u + .2, "ft"); }
  const LE = wall([160.8, 132.2], [160.8, 150]); LE.face("precastWarm", 0, LE.len, 0, 0, 19.6);
  const DOG = [[0, 9.6], [42, 9.6], [40.2, 9.6], T[10], [22, 75.2], [8.8, 113], [8.8, 150], [0, 150]]; DOG.splice(1, 2, [39, 9.6]); flat("paver", DOG, 19.6);
  const run = [[2.5, 12], [35, 12], [14.5, 68], [2.5, 68]]; prism("metalDark", run, 19.6, 19.85, { top: "turf" });
  for (const [e, n] of [[5, 73], [4, 88], [4, 102], [4, 132]]) bed(rect(e - 1.8, n - 3, e + 1.8, n + 3), 19.6, 21.4, "metal", ["shrub", "leaf"], 1.7, [1, 1.7]);
  { const W = wall([.4, 150], [.4, 14]); quad("rail", W.at(0, 0, 19.7), W.at(W.len, 0, 19.7), W.at(W.len, 0, 24), W.at(0, 0, 24)); for (let s = 0; s <= W.len; s += 6.8) put("post", "metalDark", W.at(s, 0, 19.6), W.d, .18, 4.5, .18); }
  for (const [e, n, h] of [[10, 24, 1.4], [22, 34, 2.2], [9, 50, 1.4]]) prism("wood", rect(e - 2, n - 1, e + 2, n + 1), 19.85, 19.85 + h);
  const BR = [[8.8, 172.5], [8.8, 113], [22, 75.2], T[9], T[8], T[7], T[6], [160.8, 132.2], [160.8, 172.5]];
  for (const i of [0, 1]) { const W = wall(BR[i], BR[i + 1]); W.face("precastWarm", 0, W.len, 0, 19.6 - (i ? 0 : .6), 42.7); for (let s = 12; s < W.len - 3; s += 12) W.box("precast", s - .15, s + .15, 0, .12, 19.6, 42.4, "flr"); W.box("precast", 0, W.len, 0, .5, 41, 42.7, "ftblr"); }
  flat("soffit", rect(8.8, 150, 160.8, 172.5), 19, true); { const W = wall([8.8, 150], [160.8, 150]); W.box("precast", 0, W.len, 0, .3, 19, 19.6, "k"); }
  const BE = wall([160.8, 132.2], [160.8, 172.5]); BE.face("clubGlass", 5, 38.5, 0, 21, 40.6); BE.face("metal", 0, 5, 0, 19, 40.6); BE.face("metal", 38.5, BE.len, 0, 19, 40.6);
  BE.box("metal", 0, BE.len - .4, 0, 1.4, 19.05, 21); BE.box("metal", 0, BE.len - .4, 0, 1.4, 40.7, 42.75); for (const s of [5, 16.2, 27.4, 38.5]) BE.box("metal", s - .6, s + .6, 0, 1, 21, 40.6, "flr"); for (const s of [10.6, 21.8, 33]) BE.box("metalDark", s - .15, s + .15, 0, .4, 21, 40.6, "flr"); BE.box("metalDark", 5, 38.5, 0, .3, 30.4, 30.9, "ftb");
  const brIn = roofed(BR, 42.7, 41.5, 1, "precast", "paver"), brG = offset(brIn, -3.5); prism("metalDark", brG, 41.5, 42, { top: "sedum" });
  scatter(offset(brG, -1.4), 42, 7, ["sedum2", "shrub", "sedum2", "leaf"], 1.4, 3, .36, 2);

  /* ---- the north building ---- */
  const X0 = 7.7, X1 = 191.1, GX = 188, S0 = 172.5, N1 = 301.5, N2 = 311.7;
  const blank = (W, u0, u1, s0 = 0, s1 = W.len) => { W.face("precastWarm", s0, s1, 0, u0, u1); for (let s = Math.ceil(s0 / 15) * 15; s < s1 - 2; s += 15) if (s > s0 + 2) W.box("precast", s - .14, s + .14, 0, .11, u0, u1, "flr"); for (const u of [20, 39.6, 58]) if (u > u0 + 3 && u < u1 - 3) W.box("precast", s0, s1, 0, .13, u - .15, u + .15, "ftb"); };
  const fW = wall([X0, N1], [X0, S0]); blank(fW, 0, 72.6); const lW = wall([X0, N2], [X0, N1]); blank(lW, 0, 40.8);
  for (const s of [9.6, 120]) { fW.box("metalDark", s - 4.5, s + 4.5, 0, .25, 18.6, 38.4, "flrtb"); for (let u = 19.6; u < 38; u += 1.5) fW.box("metal", s - 4.1, s + 4.1, .25, .36, u, u + .35, "ft"); }
  const nL = wall([X1, N2], [X0, N2]); blank(nL, 0, 40.8); const nU = wall([X1, N1], [X0, N1]); blank(nU, 39.4, 72.6);
  const sF1 = wall([X0, S0], [X1, S0]), sg = 153.1; blank(sF1, 0, 19, 0, sg); blank(sF1, 41.6, 72.6, 0, 158.3); blank(sF1, 19, 41.6, sg, 158.3); sF1.face("precastWarm", 0, 1.2, 0, 19, 41.6);
  sF1.box("metalDark", 28, 52, 0, .3, 0, 12.5, "flrt"); for (let u = 1.8; u < 12; u += 1.8) sF1.box("metal", 28.5, 51.5, .3, .4, u, u + .22, "ft"); sF1.box("green", 118, 122, 0, .3, 0, 8, "flrt");
  /* the glazed south-east corner, set back under the roof and floor edges */
  const glassGrid = (W, a, b, o, u0, u1, n, m) => { for (let k = 0; k < n; k++) { const s = a + (b - a) * k / n, e = a + (b - a) * (k + 1) / n; W.face(hash(s, u0, 3) > .45 ? m : m === "clubGlass" ? "clubGlass2" : m, s, e, o, u0, u1); } for (let k = 0; k <= n; k++) { const s = Math.min(Math.max(a + (b - a) * k / n, a + .15), b - .15); W.box("green", s - .15, s + .15, o, o + .35, u0, u1, "flr"); } const h = u1 - u0; W.box("green", a, b, o, o + .28, u0 + h * .8, u0 + h * .8 + .3, "ftb"); W.box("green", a, b, o, o + .28, u0 + h * .24, u0 + h * .24 + .25, "ftb"); };
  const cs = wall([166, 176], [GX, 176]), eA = wall([GX, 176], [GX, N1]), sp = [[21, 23], [36.6, 39.6], [58, 60.9], [70, 73]];
  for (const [W, a, b, n] of [[cs, 0, cs.len, 4], [eA, 0, 21, 4]]) { for (const [u0, u1] of sp) W.box("green", a, b, 0, .4, u0, u1, "ftb"); for (const [u0, u1] of [[23, 36.6], [39.6, 58], [60.9, 70]]) glassGrid(W, a, b, 0, u0, u1, n, "clubGlass"); }
  { const r = wall([166, S0], [166, 176]); r.face("precast", 0, r.len, 0, 19, 73); }
  prism("green", rect(187.8, 175.5, 188.55, 176.2), 21, 73, { top: null });
  /* the frame along Sheridan: wide bays, then narrow bays with a fin in each */
  const eF = wall([GX, S0], [GX, N2]), sN = (n) => n - S0, big = [197, 227, 256.3, 271.3, 286.4, 300.2], half = [212, 241.6];
  for (const n of big) { pier(eF, sN(n), 2.7, 0, 3.1, 0, 19); eF.box("precast", sN(n) - 1.3, sN(n) + 1.3, 0, 3.1, 21, 38.6, "flr"); eF.box("precast", sN(n) - 1.3, sN(n) + 1.3, 0, 3.1, 40.6, 72.6, "flr"); }
  pier(eF, sN(310.4), 2.6, 0, 3.1, 0, 19); eF.box("precast", sN(310.4) - 1.3, sN(310.4) + 1.3, 0, 3.1, 21, 38.6, "flr");
  for (const n of half) eF.box("precast", sN(n) - .9, sN(n) + .9, 0, 2.8, 21, 38.6, "flr");
  for (const n of [204.4, 219.4, 234.2, 249, 263.8, 278.8, 293.3, 305.3]) eF.box("precast", sN(n) - .4, sN(n) + .4, 0, 2.4, 21, 38.6, "flr");
  for (const n of [263.8, 278.8, 293.3]) eF.box("precast", sN(n) - .4, sN(n) + .4, 0, 2.4, 40.6, 72.6, "flr");
  for (let i = 0; i < 5; i++) { const a = sN(big[i]) + 1.3, b = sN(big[i + 1]) - 1.3, wide = i < 2;
    for (const [u0, u1] of [[40.6, 41.6], [58, 60.9], [70, 72.6]]) eF.box("green", a, b, 0, .4, u0, u1, "ftb");
    glassGrid(eF, a, b, 0, 41.6, 58, wide ? 5 : 4, "clubGlass"); glassGrid(eF, a, b, 0, 60.9, 70, wide ? 5 : 4, "clubGlass"); }
  for (const [a, b] of [[197, 227], [227, 256.3], [256.3, 271.3], [271.3, 286.4], [286.4, 300.2], [300.2, 310.4]]) { const s0 = sN(a) + 1.3, s1 = sN(b) - 1.3; eF.box("green", s0, s1, 0, .4, 21, 23, "ftb"); eF.box("green", s0, s1, 0, .4, 37, 38.6, "ftb"); eF.face("clubGlass2", s0, s1, 0, 23, 37); eF.box("green", s0, s1, 0, .25, 27, 27.3, "ftb"); }
  /* slab edges: over the ground floor, over Level 2, and the roof's edge, which runs on over the glass corner */
  const slab = (u0, u1, n1, ex = .7) => { const a = [X1 + ex, S0], W = wall(a, [X1 + ex, n1]); W.box("precast", 0, W.len, -(X1 + ex - GX), 0, u0, u1, "frtb"); const S = wall([160.8, S0], a); S.box("precast", 0, S.len, -3.5, .25, u0, u1, "flrtb"); };
  slab(19, 21, N2); slab(38.6, 40.6, N2); slab(72.6, 74.5, N1, 1.1);
  { const W = wall([X0, S0], [160.8, S0]); W.box("precast", 0, W.len, 0, .5, 72.6, 74.5, "flb"); fW.box("precast", 0, fW.len, 0, .5, 72.6, 74.5, "flrb"); nU.box("precast", 0, nU.len, 0, .5, 72.6, 74.5, "flrb"); }
  { const i = offset(rect(X0, S0, X1, N1), .5), o = rect(X0 + 1, S0 + 1, X1 - 1, N1 - 1); i[1] = [X1 + 1, S0 - .25]; i[2] = [X1 + 1, N1]; i.forEach((a, k) => { const j = (k + 1) % 4; quad("precast", [...a, 74.55], [...i[j], 74.55], [...o[j], 74.55], [...o[k], 74.55]); }); loops(i, o, 74.55, 72.8, "precast"); flat("paver", o, 72.8); }
  /* the low strip's roof */
  roofed([[X0, N1], [X1 + .7, N1], [X1 + .7, N2], [X0, N2]], 40.85, 39.8, .8, "precast", "roof");
  /* drop-off: open under the building at the south-east; its ceiling, columns, back wall and the lobby's glass side */
  flat("soffit", rect(160.8, S0, GX, 258), 18.9, true); for (const [e, n] of [[163, 175.5], [186.5, 175.6]]) { const W = wall([e - 1.4, n - 1.4], [e + 1.4, n - 1.4]); W.box("precast", 0, 2.8, -2.8, 0, 3, 18.9, "flrk"); W.box("stone", -.12, 2.92, -2.92, .12, 0, 3, "flrkt"); }
  eF.box("green", 0, sN(258), -1.2, -.4, 15.6, 18.9, "fkb"); for (let s = 1; s < sN(256); s += 1.2) put("rib", "rib", eF.at(s, -.4, 15.7), eF.d, .32, 3.2, .25);
  const DW = wall([160.8, S0], [160.8, 258]); ribs(DW, 0, DW.len, .1, 13.4, 18.9, 1.3); DW.face("white", 0, DW.len, 0, 1.2, 13.4); DW.box("green", 0, DW.len, 0, .4, 0, 1.2, "ft");
  { const S = [["blockC", 7, 14, 1.2, 7.4], ["blockA", 14, 21, 1.2, 10.6], ["blockD", 28, 35, 1.2, 9], ["blockA", 28, 35, 9, 13.4], ["blockB", 35, 42, 5, 13.4], ["blockC", 49, 56, 1.2, 13.4], ["blockD", 56, 63, 6.4, 13.4], ["blockA", 63, 70, 1.2, 5.6], ["blockB", 70, 77, 1.2, 8.4], ["blockC", 77, 84, 7, 13.4]];
    for (const [m, a, b, u0, u1] of S) DW.face(m, a, b, .12, u0, u1); for (let s = 0; s < 86; s += 7) DW.box("green", s, s + .3, 0, .45, 1.2, 13.4, "flr"); }
  shopfront(wall([160.8, 258], [GX, 258]), 0, 27.2, { awning: false, door: true, top: 18.9 });
  for (const [a, b, d] of [[258, 271.3, false], [271.3, 286.4, true], [286.4, 300.2, false], [300.2, 310.4, false]]) shopfront(eF, sN(a) + (a === 258 ? 0 : 1.35), sN(b) - 1.35, { awning: false, door: d, lights: 3 });
  /* the fitness terrace on its roof */
  const R = 72.8; pool([[29.5, 197.6], [51, 197.6], [51, 278], [29.5, 278]], R); pool([[147, 197.6], [166, 197.6], [166, 230], [147, 230]], R);
  { const o = rect(73, 258, 149.5, 290.5); for (let i = 0; i < 4; i++) { const W = wall(o[i], o[(i + 1) % 4]), n = Math.round(W.len / 8); W.box("green", 0, W.len, 0, .3, R, R + 1, "ft"); glassGrid(W, 0, W.len, 0, R + 1, 82.4, n, "clubGlass"); } prism("precast", offset(o, 1.2), 82.4, 84, { top: "roof", bottom: true }); }
  for (const [e, n, w, d, h] of [[88, 275, 12, 8, 2], [132, 274, 10, 8, 2]]) prism("unit", rect(e - w / 2, n - d / 2, e + w / 2, n + d / 2), 84, 84 + h);
  prism("precast", rect(108, 200, 128, 211), R, 82, { top: "roof" }); prism("precast", rect(9.5, 288, 28, 299.5), R, 82, { top: "roof" });
  for (let n = 200; n < 277; n += 4.6) { put("lounger", "white", [20.5, n, R], [0, 1], 1); put("lounger", "white", [60, n, R], [0, -1], 1); } for (let n = 200; n < 230; n += 4.6) { put("lounger", "white", [175.5, n, R], [0, -1], 1); put("lounger", "white", [138, n, R], [0, 1], 1); }
  for (const p of [rect(11, 176, 58, 180), rect(68, 176, 150, 180), rect(182, 200, 186, 296), rect(10, 184, 13.5, 284), rect(152, 292, 178, 296)]) bed(p, R, R + 1.8, "metalDark", ["shrub", "leaf", "shrub", "bloom"], 3, [1.3, 2.2]);
  for (const [e, n] of [[74, 222], [88, 232], [74, 240], [96, 216], [122, 226], [122, 240], [160, 246], [172, 256], [160, 268], [172, 280]]) cafe(e, n, R, hash(e, n) > .3 ? "canvas" : null, e);
  { const g = [[X0 + .5, N1 - .5], [X0 + .5, S0 + .5], [X1 - .4, S0 + .5], [X1 - .4, N1 - .5], [X0 + .5, N1 - .5]]; for (let i = 0; i < 4; i++) { const W = wall(g[i], g[i + 1]), n = Math.round(W.len / 6); quad("rail", W.at(0, 0, 74.65), W.at(W.len, 0, 74.65), W.at(W.len, 0, 77.6), W.at(0, 0, 77.6)); for (let k = 0; k < n; k++) put("post", "metalDark", W.at(W.len * k / n, 0, 74.55), W.d, .18, 3.1, .18); } }

  /* ---- the ground: sidewalks, the alley and the drop-off lane ---- */
  const corner = [[196, -14], [203, -12], [208.5, -7], [212, 0], [213.5, 8]];
  const WALK = [[0, -14], ...corner, [213.5, 150.6], [160.8, 150.6], [160.8, 132.2], [150, 100], [150, 9], [0, 9]]; prism("walk", WALK, 0, .3);
  prism("walk", [[191.2, 176], [213.5, 176], [213.5, 256], [191.2, 256]], 0, .3); prism("walk", [[160.8, 262], [213.5, 262], [213.5, N2], [160.8, N2]], 0, .3);
  prism("drive", [[0, 150.6], [213.5, 150.6], [213.5, 176], [191.2, 176], [191.2, 256], [213.5, 256], [213.5, 262], [160.8, 262], [160.8, 172.5], [0, 172.5]], 0, .12);
  prism("walk", [[161, 173.5], [167, 173.5], [167, 257.5], [161, 257.5]], .12, .34);
  /* street trees in planted beds, where the site plan puts them */
  shape("grate", blocks([[-.5, .5, 0, 1, -.5, .5, "flrkt"]]));
  const plant = (e0, n0, e1, n1) => { bed(rect(e0, n0, e1, n1), .3, .95, "stone", ["shrub", "leaf", "bloom", "shrub"], 1.9, [.8, 1.25]); };
  plant(15, -11.2, 29, -5.8); plant(40, -11.2, 79, -5.8); plant(90, -11.2, 104, -5.8); [22, 47, 72, 97].forEach((e, i) => tree(e, -8.5, 24 + 4 * hash(e, i), .95));
  for (const [a, b] of [[295, 309], [270, 284], [185, 199], [210.5, 224.5], [106, 146], [57, 71], [82, 96]]) plant(205.4, a, 210.8, b);
  [302, 277, 217.5, 192, 139, 114.6, 89, 64].forEach((n, i) => tree(208.1, n, 25 + 5 * hash(n, i), .95));
  { const p = [ne.at(9, 2.4, 0), ne.at(41, 2.4, 0), ne.at(41, 8, 0), ne.at(9, 8, 0)].map((x) => x.slice(0, 2)); bed(p, .3, 1.5, "stone", ["shrub", "leaf", "bloom", "shrub", "leaf"], 2, [.9, 1.5]); }
  bed(rect(193.2, 264, 197.5, 283), .3, 1.3, "stone", ["shrub", "bloom", "leaf"], 2, [.9, 1.4]);
  for (const t of [-46, -26, -8, 10, 30]) { const p = at(41, t); if (p[0] < 205) cafe(p[0], p[1], .3, "canvas", t); }
  for (const e of [30, 52, 64]) cafe(e, 0, .3, "canvas", e);
  for (const [e, n] of [[206, -6], [209, -1], [211, 4.5]]) put("post", "metal", [e, n, .3], [1, 0], .7, 3, .7);

  /* ---- merge and place ---- */
  for (const [k, p] of Object.entries(B)) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, M[k]); m.name = `sheridan-2800-${k}`; m.castShadow = m.receiveShadow = !M[k].transparent; out.add(m); }
  for (const [k, list] of Object.entries(inst)) { const [s, m] = k.split("|"), I = new THREE.InstancedMesh(shapes[s], M[m], list.length); list.forEach((x, i) => I.setMatrixAt(i, x)); I.instanceMatrix.needsUpdate = true; I.name = `sheridan-2800-${s}-${m}`; I.castShadow = I.receiveShadow = true; I.computeBoundingSphere?.(); out.add(I); }
  out.userData = { centre: SHERIDAN_2800_CENTRE, bbox: SHERIDAN_2800_BBOX, groundNavd88: SHERIDAN_2800_GROUND_NAVD88, replaces: SHERIDAN_2800_REPLACES };
  return out;
}
