// CTA's rebuilt Bryn Mawr Red Line station, Chicago (opened July 20, 2025), as it stands today: the main stationhouse north of
// Bryn Mawr Ave, the auxiliary entrance south of it, the Hollywood Ave entrance at the platform's north end, the platform and
// canopy, the line's own section, and the street and sidewalks at the entrances. The planned under-L trail isn't drawn.
//
// Built on ../rpm-kit/rpm-kit.js, in its frame: x north along the line, z east of the axis, y = 0 the roads (sidewalks 0.12 higher), metres.
// MEASURED (OpenStreetMap, 2025 county aerial): the stationhouses' outlines, stairs, escalator, elevators, platform and canopy ends,
//   curbs. SCALED off CTA's renderings and May 2025 photos: the three fronts. ASSUMED: house walls 4.4 high, the landings' heights,
//   the stair shafts, interiors, where the artworks hang, Hollywood Ave's north curb, furniture, people.
// Sources and notes: rpm-bryn-mawr.md. The detail list: refs/DETAILS-2026-12-26.md. About 69,000 triangles, 35 materials.
//
// buildRpmBrynMawr({ THREE, origin, ground = false (passed to the kit's section()), people = true })

import { rpmKit, sectionFrame, crossDims, RPM_STATIONS } from "../rpm-kit/rpm-kit.js";

export const RPM_BRYN_MAWR_CENTRE = [-87.6588, 41.9838];
export const RPM_BRYN_MAWR_BBOX = [-87.65910, 41.98311, -87.65862, 41.98565];

// outlines in kit metres [x, z], from OSM ways 1466905805, 1466905806 (its back half after CTA's board 8) and 1466905811, squared up
const MAIN = [[-2.5, -11], [-2.5, 6.5], [29.3, 6.5], [29.3, 2], [39, 2], [39, -2], [29.3, -2], [29.3, -11]];
const AUX = [[-29.4, -4.4], [-29.4, 4.4], [-34, 4.4], [-43, 4.3], [-46.5, 1.7], [-46.5, -1.7], [-43, -4.3], [-34, -4.4]];
const HOLLY = [[169.3, -11.9], [169.3, 6.4], [151.3, 6.4], [151.3, -1.2], [146.8, 2.1], [142, 2.1], [142, -2.1], [144.5, -2.1], [147, -3.6], [151.3, -6.5], [151.3, -11.9]];
const FRONT = [-7, -29.4, 172.8], BOX = 4.4;                       // the three fronts, and the entrance boxes' half width
const ROAD = [-22.7, -13.1], ROAD2 = [179.3, 193], EDGE = [-15, 11.5];
const TOP = 4.4, CANOPY = [-29.3, 151.4];

const toWorld = (origin, pts) => { const f = sectionFrame("bryn-mawr", origin), s = Math.sin(f.rotationY), c = Math.cos(f.rotationY);
  return pts.map(([x, z]) => [f.position[0] + x * c + z * s, f.position[2] - x * s + z * c]); };
export function rpmBrynMawrSite(origin = RPM_BRYN_MAWR_CENTRE) {
  const [a, b] = sectionFrame("bryn-mawr", origin).range, [w, e] = EDGE, k = 12;
  return toWorld(origin, [[a, -k], [-34, -k], [-34, w], [-2.5, w], [-2.5, -k], [169.3, -k], [169.3, w], [193, w], [193, -k], [b, -k], [b, k], [193, k], [193, e], [169.3, e], [169.3, k], [-2.5, k], [-2.5, e], [-34, e], [-34, k], [a, k]]);
}
export function rpmBrynMawrBuildingFootprints(origin = RPM_BRYN_MAWR_CENTRE) {
  const box = (x0, x1) => [[x0, -BOX], [x0, BOX], [x1, BOX], [x1, -BOX]];
  return [MAIN, box(-7, -2.5), AUX, [[-27.7, -6.9], [-27.7, 6.9], [-34, 6.9], [-34, -6.9]], HOLLY, box(172.8, 169.3)].map((p) => toWorld(origin, p));
}

export function buildRpmBrynMawr({ THREE, origin = RPM_BRYN_MAWR_CENTRE, ground = false, people = true } = {}) {
  const K = rpmKit({ THREE }), { D, M, place } = K, f = sectionFrame("bryn-mawr", origin), st = RPM_STATIONS["bryn-mawr"], c = crossDims("bryn-mawr"), S = new THREE.Group();
  // Heights below are written from the sidewalk (y = 0). W lifts what stands on it by LIFT, so that the roads lie on the ground like the other
  // stations', and tapers to nothing at the platform's surface, so that the line and platform (addLine) keep their level at the seams.
  const LIFT = 0.12, W = new THREE.Group(); W.position.y = LIFT; W.scale.y = 1 - LIFT / D.surface; S.add(W);
  const add = (g, x = 0, y = 0, z = 0, r = 0) => { W.add(place(g, x, y, z, r)); return g; }, addLine = (g, x = 0, y = 0, z = 0, r = 0) => { S.add(place(g, x, y, z, r)); return g; };
  const N = -Math.PI / 2, U = Math.PI / 2;                        // N faces south (the main front), U faces north (the other two)

  // ---- this station's own looks ----
  const hash = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  const flat = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name: "brynmawr-" + name, color, roughness: 0.6, side: THREE.DoubleSide, ...o });
  const speckle = (name, base, spread, n, o = {}) => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = base; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < n; i++) { const v = hash(i * 1.7) > 0.5 ? 255 : 0; x.fillStyle = "rgba(" + v + "," + v + "," + v + "," + (hash(i * 3.1) * spread).toFixed(3) + ")"; x.fillRect(hash(i * 5.3) * 256, hash(i * 7.9) * 256, 1 + hash(i) * 3, 1 + hash(i + 9) * 3); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return new THREE.MeshStandardMaterial({ name: "brynmawr-" + name, map: t, roughness: 0.9, side: THREE.DoubleSide, ...o }); };
  const L = {
    road: speckle("asphalt", "#5c5b5a", 0.09, 5000), floor: speckle("floor-granite", "#a3a29e", 0.3, 6000, { roughness: 0.5 }),
    pil: flat("column-stone", "#cbb794", { roughness: 0.85 }), deco: flat("column-ornament", "#bfab88", { roughness: 0.85 }), char: flat("charcoal", "#3a3c41"), shaft: flat("shaft-metal", "#74777a"),
    mark: flat("marking-white", "#dcdbd6", { roughness: 0.9 }), yellow: flat("marking-yellow", "#d2a72c", { roughness: 0.9 }), box: flat("call-box", "#667079"),
  };

  { const cv = document.createElement("canvas"); cv.width = 472; cv.height = 512; const x = cv.getContext("2d"); x.fillStyle = "#3f4145"; x.fillRect(0, 0, 472, 512); x.strokeStyle = "#8a8782"; x.lineWidth = 6; x.strokeRect(8, 8, 456, 496);
    x.strokeStyle = "#a5604b"; x.lineWidth = 17; x.beginPath(); x.arc(236, 205, 122, 0, 7); x.stroke(); x.fillStyle = "#d9d5cc";
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, l = i % 4 === 0 ? 178 : i % 2 === 0 ? 150 : 100, p = (t, r) => [236 + Math.sin(t) * r, 205 - Math.cos(t) * r]; x.beginPath(); x.moveTo(...p(a, l)); x.lineTo(...p(a + 0.2, 50)); x.lineTo(...p(a - 0.2, 50)); x.closePath(); x.fill(); }
    x.save(); x.translate(236, 440); x.rotate(Math.PI); x.font = "bold 54px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("BRYN MAWR", 0, 0, 420); x.restore();
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; L.compass = new THREE.MeshStandardMaterial({ name: "brynmawr-compass", map: t, roughness: 0.8, side: THREE.DoubleSide }); }

  // ---- helpers ----
  const slab = (b, k, poly, y0, y1, holes = [], tile = 1.5) => { const s = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, z)));
    for (const [x0, x1, z0, z1] of holes) s.holes.push(new THREE.Path([[x0, z0], [x0, z1], [x1, z1], [x1, z0]].map((p) => new THREE.Vector2(...p))));
    const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile);
    b.geo(k, g, [0, y1, 0], [Math.PI / 2, 0, 0]); };
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const fillet = (p, radii) => p.flatMap((v, i) => { const r = radii[i]; if (!r) return [v]; const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length];
    const to = (q) => { const l = Math.hypot(q[0] - v[0], q[1] - v[1]); return [v[0] + (q[0] - v[0]) * r / l, v[1] + (q[1] - v[1]) * r / l]; }, A = to(a), B = to(b);
    return [0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => { const t = j / 8, u = 1 - t; return [u * u * A[0] + 2 * u * t * v[0] + t * t * B[0], u * u * A[1] + 2 * u * t * v[1] + t * t * B[1]]; }); });
  const sgn = (p) => Math.sign(p.reduce((a, [x, z], i) => { const [u, v] = p[(i + 1) % p.length]; return a + x * v - u * z; }, 0));
  const offset = (p, d) => { const s = sgn(p), n = p.map(([x, z], i) => { const [u, v] = p[(i + 1) % p.length], l = Math.hypot(u - x, v - z); return [s * (v - z) / l, -s * (u - x) / l]; }), k = p.length;
    return p.map(([x, z], i) => { const a = n[(i + k - 1) % k], b = n[i], q = 1 + a[0] * b[0] + a[1] * b[1]; return [x + d * (a[0] + b[0]) / q, z + d * (a[1] + b[1]) / q]; }); };
  const PAN = [3.04, 2.16];                                       // one repeat of the kit's white panels
  // A house's walls: white panels on a granite base, white inside, a black coping. gaps: { edge: [[from, to, sill, head], ...] } in metres along that edge
  const walls = (b, p, top, gaps = {}) => { const inn = offset(p, -0.25), out = offset(p, 0.07), low = offset(p, 0.03);
    p.forEach((a, i) => { const j = (i + 1) % p.length, e = p[j], len = Math.hypot(e[0] - a[0], e[1] - a[1]), at = (q, t) => [q[i][0] + (q[j][0] - q[i][0]) * t / len, q[i][1] + (q[j][1] - q[i][1]) * t / len], ccw = sgn(p) < 0;
      const face = (q, k, t0, t1, y0, y1, o, tile = PAN) => { if (t1 - t0 < 0.01 || y1 - y0 < 0.01) return; if (!o) [t0, t1] = [t1, t0]; const A = at(q, t0), B = at(q, t1);
        b.quad(k, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], 1, [[t0 / tile[0], y0 / tile[1]], [t1 / tile[0], y0 / tile[1]], [t1 / tile[0], y1 / tile[1]], [t0 / tile[0], y1 / tile[1]]]); };
      const run = (t0, t1, y0, y1) => { if (y0 < 0.42) face(low, M.granite, t0, t1, y0, Math.min(0.42, y1), ccw, [1, 1]); face(p, M.white, t0, t1, Math.max(y0, 0.42), y1, ccw); face(inn, M.white, t0, t1, y0, y1, !ccw); };
      let t = 0; for (const [g0, g1, sill, head] of [...(gaps[i] || []), [len, len, 0, top]]) { run(t, g0, 0, top); if (g1 > g0) { run(g0, g1, 0, sill); run(g0, g1, head, top);
        const jamb = (s, u, y0, y1) => { const A = at(p, s), B = at(inn, u); b.quad(M.black, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]); }; jamb(g0, g0, sill, head); jamb(g1, g1, sill, head); } t = g1; }
      const O = [out[i], out[j]], I = [inn[i], inn[j]], band = (P, Q, y0, y1, o) => { const [m, n] = o ? [0, 1] : [1, 0]; b.quad(M.black, [P[m][0], y0, P[m][1]], [P[n][0], y0, P[n][1]], [Q[n][0], y1, Q[n][1]], [Q[m][0], y1, Q[m][1]]); };
      band(O, O, top - 0.12, top + 0.1, ccw); band(O, I, top + 0.1, top + 0.1, ccw); band(I, I, top, top + 0.1, !ccw); }); };
  const lamp = (b, x, z, y, l = 1.2) => b.box(M.light, x - l / 2, x + l / 2, y - 0.03, y, z - 0.07, z + 0.07, 1, "y+");
  const house = (p, gaps, holes, lights, H = 4.4) => { const b = K.builder("house"); walls(b, p, H, gaps); const q = offset(p, -0.27);
    slab(b, M.roof, q, H - 0.22, H - 0.05, holes, 3); slab(b, M.soffitWhite, q, H - 0.42, H - 0.3, holes); slab(b, L.floor, offset(p, -0.26), 0.005, 0.03, [], 2.4);
    for (const [x, z] of lights) lamp(b, x, z, H - 0.43); add(b.done()); };
  const pane = (b, x0, x1, y0, y1, z) => b.quad(M.glass, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
  // A sloping shaft over a stair or escalator: stations [x, bottom, top]; roofed until roofTo; glass: panes between black ribs
  const shaft = (pts, half, { roofTo = null, glass = false, z = 0, white = false } = {}) => { const b = K.builder("shaft"), k = glass ? M.glass : white ? M.white : L.shaft;
    for (let i = 0; i + 1 < pts.length; i++) { const [x0, a0, t0] = pts[i], [x1, a1, t1] = pts[i + 1];
      for (const s of [-1, 1]) { b.quad(k, [x0, a0, z + s * half], [x1, a1, z + s * half], [x1, t1, z + s * half], [x0, t0, z + s * half], 1, [[x0, a0], [x1, a1], [x1, t1], [x0, t0]].map(([u, v]) => [u / PAN[0], v / PAN[1]]));
        if (glass) { b.box(M.black, x0 - 0.05, x0 + 0.05, a0, t0, z + s * half - 0.05, z + s * half + 0.05);
          b.quad(M.black, [x0, t0 - 0.16, z + s * (half + 0.03)], [x1, t1 - 0.16, z + s * (half + 0.03)], [x1, t1, z + s * (half + 0.03)], [x0, t0, z + s * (half + 0.03)]); } }
      if (roofTo === null || Math.max(x0, x1) <= Math.max(roofTo, pts[0][0]) && Math.min(x0, x1) >= Math.min(roofTo, pts[0][0])) for (const [dy, kk] of [[0.08, glass ? M.roof : L.shaft], [0, glass ? M.metal : L.shaft]]) {
        const h = half + 0.08, q = [[x0, t0 + dy, z - h], [x0, t0 + dy, z + h], [x1, t1 + dy, z + h], [x1, t1 + dy, z - h]]; b.quad(kk, ...(((x1 > x0) === (dy > 0)) ? q : q.reverse())); } }
    add(b.done()); };

  // ---- the line, the platform and its canopy ----
  addLine(K.section("bryn-mawr", { ground }));
  const [pa, pb] = st.platform, pm = (pa + pb) / 2, cm = (CANOPY[0] + CANOPY[1]) / 2;
  const ESC = [28.3, 35.4], STR = [43.2, 49.3], HST = [127.1, 133], EL = 4.2, EL2 = 153.4;      // openings in the platform; the elevators
  const can = addLine(K.canopy({ name: "Bryn Mawr", length: CANOPY[1] - CANOPY[0], units: [-22.9 - cm], split: [[EL - 2.6, EL + 2.6], [ESC[0] - 0.6, ESC[1] + 0.6], [STR[0] - 0.6, STR[1] + 0.6], [HST[0] - 0.6, HST[1] + 0.6]].map((r) => r.map((x) => x - cm)) }), cm, D.surface, 0);
  addLine(K.platform({ length: pb - pa, width: c.platformWidth, gap: c.gap, name: st.name, address: st.address, avoid: can.userData.columns.map((x) => x + cm - pm),
    openings: [[ESC[0] - pm, ESC[1] - pm, -0.95, 0.95, "x+"], [STR[0] - pm, STR[1] - pm, -1.05, 1.05, "x+"], [HST[0] - pm, HST[1] - pm, -1.05, 1.05, "x-"], [EL - 1.75 - pm, EL + 1.75 - pm, -1.25, 1.25, "x+"]] }), pm, D.deck, 0);

  // ---- an entrance: the front on z = 0 facing +z, a glass box behind it between white corner blocks ----
  const entry = (depth, { louver = false, panels = false } = {}) => { const g = new THREE.Group(), b = K.builder("entry"), B = BOX, DH = 2.35, T = 3.1, W = 3.42, G = 4.4, bay = [[-3.55, -1.7], [-0.95, 0.95], [1.7, 3.55]];
    for (const s of [-1, 1]) { const x0 = s > 0 ? 3.55 : -B, x1 = s > 0 ? B : -3.55;
      b.box(M.white, x0, x1, 0.42, T, -0.85, 0, PAN, "y-"); b.box(M.granite, x0 - 0.02, x1 + 0.02, 0, 0.42, -0.87, 0.02, 1, "y-");
      const a = s > 0 ? B - 0.3 : -B, e = s > 0 ? B : -B + 0.3; b.box(M.white, a, e, 0.42, T, -depth, -0.85, PAN, "y-z+"); b.box(M.granite, a, e, 0, 0.42, -depth, -0.87, 1, "y-z+");
      b.box(M.black, s > 0 ? a : e, s * (B + 0.06), T, W, -depth, -0.3);                                        // the band, round the corner
      const z = s * 1; for (let i = 0; i <= 3; i++) b.box(M.black, s * B - (s > 0 ? 0.12 : 0), s * B + (s > 0 ? 0 : 0.12), W, G, -depth + i * (depth - 0.1) / 3, -depth + 0.1 + i * (depth - 0.1) / 3, 1, "y-y+");
      b.quad(M.glass, [s * (B - 0.06), W, -depth], [s * (B - 0.06), W, 0], [s * (B - 0.06), G, 0], [s * (B - 0.06), G, -depth]);
      // the historic column: a granite base, a tapering tan stone shaft, a cap, and a stepped ornament hanging from it (Steven Vance's photos, July 25, 2025)
      const m = s * 1.325, w0 = 0.345, w1 = 0.3, zf = 0.12, v = (x, y, zz) => [m + x, y, zz];
      b.box(M.granite, m - 0.375, m + 0.375, 0, 0.42, -0.3, 0.17, 1, "y-");
      b.quad(L.pil, v(-w0, 0.42, zf), v(w0, 0.42, zf), v(w1, 2.92, zf), v(-w1, 2.92, zf)); b.quad(L.pil, v(w0, 0.42, zf), v(w0, 0.42, -0.3), v(w1, 2.92, -0.3), v(w1, 2.92, zf)); b.quad(L.pil, v(-w0, 0.42, -0.3), v(-w0, 0.42, zf), v(-w1, 2.92, zf), v(-w1, 2.92, -0.3)); b.quad(L.pil, v(w0, 0.42, -0.3), v(-w0, 0.42, -0.3), v(-w1, 2.92, -0.3), v(w1, 2.92, -0.3));
      b.box(L.pil, m - 0.375, m + 0.375, 2.92, T, -0.3, 0.16);
      [[0.27, 0.09], [0.185, 0.22], [0.105, 0.42], [0.045, 0.66]].forEach(([w, l], i) => b.box(L.deco, m - w, m + w, 2.92 - l, 2.919, zf - 0.02, zf + 0.03 + i * 0.022)); for (const w of [-0.29, 0.29]) b.box(L.deco, m + w - 0.075, m + w + 0.075, 2.95, 3.07, 0.15, 0.2);
      for (const y of [1.05, 1.68, 2.2]) b.box(L.deco, m - 0.29, m + 0.29, y, y + 0.012, zf - 0.02, zf + 0.004);            // the stones' joints
      if (panels) b.box(L.char, s * (B + 0.02), s * (B + 1.05), 0, 2.5, -1.0, -0.9); }
    b.box(M.black, -B - 0.06, B + 0.06, T, W, -0.3, 0.08);                                                       // the band over the doors
    for (const [x0, x1] of bay) { const m = (x0 + x1) / 2; for (const x of [x0, x1 - 0.1]) b.box(M.black, x, x + 0.1, 0, T, -0.24, -0.06, 1, "y-y+");
      b.box(M.black, x0 + 0.1, x1 - 0.1, DH, DH + 0.12, -0.24, -0.06, 1, "x-x+"); pane(b, x0 + 0.1, x1 - 0.1, DH + 0.12, T, -0.15);
      for (const [d0, d1] of [[x0 + 0.11, m - 0.01], [m + 0.01, x1 - 0.11]]) { b.box(M.black, d0, d0 + 0.09, 0.02, DH - 0.01, -0.18, -0.1); b.box(M.black, d1 - 0.09, d1, 0.02, DH - 0.01, -0.18, -0.1); b.box(M.black, d0 + 0.09, d1 - 0.09, 0.02, 0.3, -0.18, -0.1, 1, "x-x+"); b.box(M.black, d0 + 0.09, d1 - 0.09, DH - 0.12, DH - 0.01, -0.18, -0.1, 1, "x-x+"); pane(b, d0 + 0.09, d1 - 0.09, 0.3, DH - 0.12, -0.14);
        const h = d1 < m + 0.01 ? d1 - 0.05 : d0 + 0.05; b.box(M.stainless, h - 0.02, h + 0.02, 0.9, 1.25, -0.09, -0.05); } }
    for (const x of [-B, -3.6, -1.75, -0.95, 0.85, 1.65, 3.5, B - 0.1]) b.box(M.black, x, x + 0.1, W, G, -0.1, 0.02, 1, "y-y+"); pane(b, -B + 0.05, B - 0.05, W, G, -0.04);
    b.box(M.roof, -B - 0.04, B + 0.04, G + 0.02, G + 0.3, -depth + 0.06, -0.02, 3, "z+"); b.box(M.soffitWhite, -B + 0.12, B - 0.12, G - 0.06, G, -depth, -0.12, 1, "y+");
    for (const x of [-2.6, 0, 2.6]) lamp(b, x, -depth * 0.55, G - 0.07, 0.9); b.box(L.floor, -B + 0.3, B - 0.3, 0.005, 0.03, -depth - 0.3, -0.25, 2.4, "y-");
    if (louver) { b.box(M.under, -0.6, 0.6, 0.002, 0.012, 1.3, 2.6, 1, "y-"); b.quad(L.compass, [-0.6, 0.034, 2.6], [0.6, 0.034, 2.6], [0.6, 0.034, 1.3], [-0.6, 0.034, 1.3], 1, [[0, 0], [1, 0], [1, 1], [0, 1]]); }      // the compass set in the sidewalk before the main doors
    else b.box(M.under, -0.4, 0.4, 0.002, 0.012, 1.0, 1.5, 1, "y-");                                             // the grate before the doors
    b.box(L.box, 4.55, 4.95, 0, 1.75, 0.06, 0.36, 1, "y-"); b.box(M.black, 4.6, 4.9, 1.2, 1.5, 0.35, 0.38, 1, "z-");  // the call box
    if (louver) { const a = 4.0, y0 = G + 0.32, y1 = 6.75, y2 = 7.05; for (let y = y0, i = 0; y < y2 - 0.02; y += 0.16, i++) { const t = Math.max(0, (y - y1 + 0.35) / 0.65), w = a - 0.45 * t * t; b.box(M.black, -w, w, y, y + 0.1, -1.9, -1.7); b.box(M.under, -w + 0.05, w - 0.05, y + 0.1, Math.min(y + 0.16, y2), -1.9, -1.78, 1, "y-y+"); } }
    g.add(b.done(), place(K.entryCanopy({ width: 9.8, depth: 1.9, thick: 0.5, back: 0, lights: 5 }), 0, G + 0.02, 0.09), place(K.nameSign({ name: st.name, width: 1.45 }), 0, 3.05, 0.12)); return g; };
  add(entry(4.5, { louver: true }), FRONT[0], 0, 0, N); add(entry(3.5, { panels: true }), FRONT[2], 0, 0, U);

  // ---- the main stationhouse ----
  house([[-2.5, -11], [-2.5, 6.5], [29.3, 6.5], [29.3, -11]], { 0: [[2.3, 5.8, 0.8, 3.1], [6.75, 15.25, 0, 4.0]], 2: [[4.6, 8.4, 1.9, 3.96]] }, [[EL - 1.75, EL + 1.75, -1.25, 1.25], [19.5, 29, -1, 1]],
    [[1, -8], [1, -3], [1, 3.6], [8, -8], [8, -4], [8, 4], [14, -7], [14, -3], [14, 4], [20, -7], [20, 4], [26, -7], [26, 4]]);
  const w = K.builder("window"); w.quad(M.glass, [-2.4, 0.8, -8.7], [-2.4, 0.8, -5.2], [-2.4, 3.1, -5.2], [-2.4, 3.1, -8.7]);
  for (const z of [-8.7, -7.55, -6.4, -5.28]) w.box(M.black, -2.52, -2.32, 0.8, 3.1, z, z + 0.08); for (const y of [0.8, 2.3, 3.02]) w.box(M.black, -2.51, -2.33, y, y + 0.08, -8.7, -5.2); add(w.done());
  add(K.elevator({ rise: D.surface }), EL, 0, 0);
  add(K.escalator({ rise: D.surface }), 16.4, 0, 0);
  const LM = 1.9, a1 = Math.atan2(2.3, 4.2), land = K.builder("landing");
  add(K.stairs({ rise: LM, landing: 0, width: 2.2 }), 23.2, 0, -3.5, -a1);
  slab(land, M.granite, [[25.55, -0.97], [27, 0.5], [29.2, 1.6], [34.65, 1.6], [34.65, -1.6], [30, -1.6], [26.6, -2.9]], LM - 0.3, LM);
  add(K.stairs({ rise: D.surface - LM, width: 1.8, cap: D.surface - LM }), 34.6, LM, 0);
  const eh = (x) => Math.max(0, Math.min(9.5, (x - 17.6) * 0.577)), sh = (x) => LM + (x - 34.6) * 0.52;
  shaft([20, 23, 26, 28.3, 32, 35.5].map((x) => [x, Math.max(TOP - 0.06, eh(x) - 1.1), Math.max(TOP + 0.02, Math.min(9.15, eh(x) + 2.5))]), 0.98, { roofTo: 28.3 });
  shaft([[29.36, 0, 4.9], [34.6, 0, 4.9], [39, 0, 6.7]], 1.98, { white: true });                        // the stair's own wing, white like the house; its roof climbs with it
  for (const s of [-1, 1]) land.quad(M.white, [39, 0, s * 1.08], [39, 0, s * 1.98], [39, 6.7, s * 1.98], [39, 6.7, s * 1.08], 1, [[0, 0], [0.3, 0], [0.3, 3.1], [0, 3.1]]);
  land.quad(M.white, [38.99, 0, -1.1], [38.99, 0, 1.1], [38.99, sh(39) - 0.85, 1.1], [38.99, sh(39) - 0.85, -1.1], 1, [[0, 0], [0.72, 0], [0.72, 1.5], [0, 1.5]]);
  for (const s of [-1, 1]) for (const v of [0.12, 0.6, 1.07]) land.box(M.stainless, pa + 0.06, pa + 0.1, D.surface + v, D.surface + v + 0.04, s * 1.3, s * 2.95);      // guards each side of the south stair
  for (const s of [-1, 1]) for (const z of [1.32, 2.1, 2.9]) land.box(M.stainless, pa + 0.055, pa + 0.105, D.surface - 0.02, D.surface + 1.1, s * z - 0.025, s * z + 0.025, 1, "y-");
  shaft([39.02, 41, 43.2, 46, 49.3].map((x) => [x, sh(x) - 0.9, Math.min(9.15, sh(x) + 2.5)]), 1.1, { roofTo: 43.2 });
  // fare control, just inside the doors (cab-07), and Today's mosaic on the corridor's east wall
  add(K.turnstiles({ n: 5 }), -0.4, 0.03, -1.2, U); add(K.kiosk(), 0.4, 0.03, 3.4, N); add(K.farecardMachines({ n: 3 }), -0.9, 0.03, -8.4, N);
  for (const [z0, z1] of [[-10.7, -3.7]]) for (const y of [0.5, 1.05]) land.box(M.stainless, 0.9, 0.95, y, y + 0.05, z0, z1);
  const CONGER = ["#2f7fc0", "#e9c24a", "#c4405a", "#2aa79a", "#e26a2c", "#1f2f6b", "#6fb7d8"], HARG = ["#7fbf9b", "#d9d98a", "#2f7f78", "#c98a4a", "#b7d9c0", "#d2456a", "#cfe3c4"], HARG2 = ["#dfe0a0", "#c9d08a", "#e07a4a", "#3d8f8a", "#d8476a", "#eceac0"];
  K.board(land, K.labels.art("today-mosaic", { palette: CONGER, motif: "circles", seed: 5, w: 512, h: 160 }), [13, 1.75, 6.2], 6.4, 2.0, Math.PI, { thick: 0.05 });
  // Today in glass round the elevator at the platform; Avian Listening beside Hollywood's
  const y = D.surface + 1.55; for (const s of [-1, 1]) K.board(land, K.labels.art("today-end", { palette: CONGER, motif: "blocks", seed: 3, w: 256, h: 256 }), [EL + s * 1.79, y, 0], 2.3, 2.5, s * U, { thick: 0.05 });
  K.board(land, K.labels.art("today-side", { palette: CONGER, motif: "circles", seed: 8, w: 340, h: 256 }), [EL, y, -1.29], 3.3, 2.5, Math.PI, { thick: 0.05 });

  // ---- the auxiliary entrance ----
  const HA = 4.9; house(AUX, { 0: [[0.05, 8.75, 0, 4.2]] }, [[-44.3, -29.7, -1.2, 1.2]], [[-31.5, -3], [-31.5, 3], [-35, -3], [-35, 3], [-39, -3], [-39, 3]], HA);
  const x = K.builder("aux"); for (const s of [-1, 1]) { walls(x, rect(-34, -27.7, s > 0 ? 4.45 : -6.9, s > 0 ? 6.9 : -4.45), 3.05); x.box(M.roof, -33.72, -27.98, 2.84, 2.92, s > 0 ? 4.73 : -6.62, s > 0 ? 6.62 : -4.73, 3, "y-");
    for (const yy of [3.6, 4.15]) { x.box(M.black, -33.8, -28.6, yy, yy + 0.05, s * 6.5 - 0.025, s * 6.5 + 0.025); x.box(M.black, -28.65, -28.6, yy, yy + 0.05, Math.min(s * 4.6, s * 6.5), Math.max(s * 4.6, s * 6.5)); }
    for (let q = 0; q <= 4; q++) x.box(M.black, -33.8 + q * 1.3 - 0.025, -33.8 + q * 1.3 + 0.025, 3.0, 4.2, s * 6.5 - 0.025, s * 6.5 + 0.025);
    x.box(L.pil, -29.95, -29.42, 0.03, HA - 0.45, s * 2.1 - 0.35, s * 2.1 + 0.35, 1, "y-y+"); for (let q = -2; q <= 2; q++) x.box(L.deco, -29.42, -29.39, 0.03, HA - 0.45, s * 2.1 + q * 0.14 - 0.01, s * 2.1 + q * 0.14 + 0.01, 1, "x-"); }
  x.box(M.white, -31.3, -31, 0.42, 2.9, -10, -6.95, PAN, "y-"); x.box(M.granite, -31.33, -30.97, 0, 0.42, -10.03, -6.95, 1, "y-"); x.box(M.black, -31.35, -30.95, 2.88, 3.1, -10.05, -6.97);
  const LA = 2.2; slab(x, M.granite, [[-40.1, -3.4], [-40.1, 3.4], [-43, 3.4], [-46, 1.5], [-46, -1.5], [-43, -3.4]], LA - 0.3, LA); x.box(M.white, -40, -35.8, 0.03, LA - 0.32, -1.1, 1.1, PAN, "y-");
  add(x.done()); for (const s of [-1, 1]) add(K.stairs({ rise: LA, landing: 0, width: 1.8 }), -36.3, 0, s * 2.2, Math.PI);
  add(K.stairs({ rise: D.surface - LA, width: 1.9, cap: D.surface - LA + 0.4 }), -44.15, LA, 0);
  const ah = (v) => LA + (v + 44.15) * 0.518; shaft([-44.3, -41, -38, -35.2, -32.6, -30.3].map((v) => [v, Math.max(HA - 0.06, ah(v) - 0.6), Math.max(HA + 0.1, ah(v) + 2.7)]), 1.22, { glass: true });
  add(K.exitGates({ width: 5.3, height: 4.12, rotogates: [], header: 2.35 }), -29.2, 0.01, 0, U);        // the middle; the turnstiles beside it are entrances too, so they carry no exit signs
  const tg = K.builder("turnstile"), gr = (a, e, lo, hi) => tg.quad(M.grille, [a, lo, 0], [e, lo, 0], [e, hi, 0], [a, hi, 0], 1, [[a, 0], [e, 0], [e, 1], [a, 1]]);
  for (const s of [-1, 1]) { const m = s * 3.5, a = Math.min(s * 2.69, s * 4.35), e = Math.max(s * 2.69, s * 4.35); gr(a, e, 2.45, 4.12); for (const v of [2.39, 4.08]) tg.box(M.stainless, a, e, v - 0.06, v + 0.06, -0.05, 0.05); for (const v of [a + 0.04, e - 0.04]) tg.box(M.stainless, v - 0.04, v + 0.04, 0, 2.33, -0.05, 0.05);
    tg.cyl(M.stainless, m, -0.6, 0.05, 0, 2.35, 8); for (let q = 0; q < 3; q++) for (let i = 0; i < 11; i++) { const an = q * 2.094 + 0.5, yy = 0.2 + i * 0.19; tg.rod(M.stainless, [m, yy, -0.6], [m + Math.cos(an) * 0.66, yy, -0.6 + Math.sin(an) * 0.66], 0.018, 4); }
    tg.box(L.box, s * 2.55 - 0.13, s * 2.55 + 0.13, 0, 1.25, 0.1, 0.5, 1, "y-"); }
  add(tg.done(), -29.2, 0.01, 0, U);
  add(K.entryCanopy({ width: 10.4, depth: 2.2, thick: 0.5, back: 0, lights: 5 }), -29.38, 4.52, 0, U);
  const lv = K.builder("louvers"); for (let v = 5.04; v < 7.7; v += 0.16) { lv.box(M.black, -31, -30.8, v, v + 0.1, -2.7, 2.7); lv.box(M.under, -31, -30.88, v + 0.1, v + 0.16, -2.65, 2.65, 1, "y-y+"); } lv.box(M.black, -31.05, -30.78, 4.5, 5.04, -2.7, 2.7); add(lv.done());

  // ---- the Hollywood Ave entrance: its stairs, and its elevator tower past the platform's end ----
  house(HOLLY, { 0: [[2.2, 4.4, 0.8, 3.1], [7.75, 16.05, 0, 4.0]], 5: [[1.0, 3.2, 1.75, 3.96]] }, [[EL2 - 1.8, EL2 + 1.8, -1.5, 1.5]], [[167, -8], [167, -3], [167, 3], [161, -8], [161, -3], [161, 3], [155.5, -8], [156.5, 4], [149, -2], [144, 0]]);
  const LH = 1.8, hh = (v) => LH + (142 - v) * 0.52; const hw = K.builder("holly"); hw.quad(M.glass, [169.2, 0.8, -7.5], [169.2, 0.8, -9.7], [169.2, 3.1, -9.7], [169.2, 3.1, -7.5]);
  for (const z of [-9.7, -8.65, -7.58]) hw.box(M.black, 169.12, 169.32, 0.8, 3.1, z, z + 0.08); for (const v of [0.8, 2.3, 3.02]) hw.box(M.black, 169.13, 169.31, v, v + 0.08, -9.7, -7.5);
  add(K.stairs({ rise: LH, landing: 0, width: 1.9 }), 154.7, 0, -3.3, Math.PI);
  slab(hw, M.granite, [[151.55, -4.4], [151.55, -1.75], [146.7, 1.7], [142.05, 1.7], [142.05, -1.7], [144.6, -1.8], [147.1, -3.3], [150.8, -5.8]], LH - 0.3, LH);
  add(K.stairs({ rise: D.surface - LH, width: 1.8, cap: D.surface - LH }), 141.96, LH, 0, Math.PI);
  shaft([141.9, 139, 136, 133, 130, 127.1].map((v) => [v, Math.max(0, hh(v) - 0.9), Math.min(9.15, hh(v) + 2.5)]), 1.1, { roofTo: 133 });
  add(K.elevator({ rise: D.surface, width: 2.9, depth: 3.5, doors: ["z-", "z+"] }), EL2, 0, 0, N);
  const T0 = TOP - 0.05, T1 = 12.4; for (const s of [-1, 1]) { hw.quad(M.glass, [155.4, T0, s * 2.4], [157, T0, s * 2.4], [157, T1, s * 2.4], [155.4, T1, s * 2.4]); hw.quad(M.glass, [151.6, T0, s * 2.4], [155.4, T0, s * 2.4], [155.4, 9.4, s * 2.4], [151.6, 9.4, s * 2.4]);
    K.board(hw, K.labels.art("avian-side", { palette: s > 0 ? HARG : HARG2, motif: "waves", seed: 4 + s, w: 384, h: 300 }), [153.62, 10.95, s * 2.4], 3.4, 2.7, s > 0 ? 0 : Math.PI, { both: true, thick: 0.05 });
    K.board(hw, K.labels.art("avian-end", { palette: s > 0 ? HARG2 : HARG, motif: "waves", seed: 9 + s, w: 128, h: 300 }), [151.5, 10.95, s * 1.97], 0.8, 2.8, N, { both: true, thick: 0.05 });
    for (const v of [151.6, 155.4, 157]) hw.box(M.stainless, v - 0.05, v + 0.05, T0, T1, s * 2.4 - 0.06, s * 2.4 + 0.06); for (const v of [6.9, 9.4, T1]) hw.box(M.stainless, 151.6, 157, v - 0.05, v + 0.05, s * 2.4 - 0.05, s * 2.4 + 0.05); }
  hw.quad(M.glass, [157, T0, -2.4], [157, T0, 2.4], [157, T1, 2.4], [157, T1, -2.4]); for (const v of [-0.8, 0.8]) hw.box(M.stainless, 156.96, 157.04, T0, T1, v - 0.04, v + 0.04); for (const v of [6.9, 9.4, T1]) hw.box(M.stainless, 156.95, 157.05, v - 0.05, v + 0.05, -2.4, 2.4);
  // the information pylon (ident-13), and fare control
  hw.box(L.box, 174.9, 175.1, 0, 2.6, -7.2, -6.3, 1, "y-"); K.board(hw, K.labels.text("Bryn Mawr", "#5d666e"), [175.13, 2.35, -6.75], 0.8, 0.22, U, { thick: 0.02 }); hw.box(M.black, 175.1, 175.12, 0.9, 2.05, -7.08, -6.42, 1, "x-");
  add(hw.done()); add(land.done()); add(K.turnstiles({ n: 4 }), 166.2, 0.03, -0.8, U); add(K.kiosk(), 165.6, 0.03, 3.2, U); add(K.farecardMachines({ n: 2 }), 168.2, 0.03, -5.6, U);

  // ---- the streets ----
  const r = K.builder("street"), [zw, ze] = EDGE, kerb = 0.12, road = 0.105;
  const paveS = [[-2.5, zw], [-13.1, zw], [-13.1, 8.7], [-2.5, 8.7]], paveA = [[-27.7, zw], [-22.7, zw], [-22.7, 8.7], [-34, 8.7], [-34, 6.95], [-27.7, 6.95]], paveH = [[169.3, -12.4], [179.3, -12.4], [179.3, 8.9], [169.3, 8.9]];
  slab(r, M.platform, fillet(paveS, { 2: 3 }), -kerb, 0); slab(r, M.platform, fillet(paveA, { 2: 3 }), -kerb, 0); slab(r, M.platform, fillet(paveH, { 1: 2.5, 2: 3 }), -kerb, 0);
  slab(r, L.road, [[-2.5, 8.7], [-10.1, 8.7], [-13.1, 5.7], [-13.1, zw], [-22.7, zw], [-22.7, 5.7], [-25.7, 8.7], [-34, 8.7], [-34, ze], [-2.5, ze]], -0.3, -road, [], 1.7);
  slab(r, L.road, [[179.3, zw], [193, zw], [193, ze], [169.3, ze], [169.3, 8.9], [176.3, 8.9], [179.3, 5.9], [179.3, -9.9], [176.8, -12.4], [169.3, -12.4], [169.3, zw]], -0.3, -road, [], 1.7);
  for (const v of [185.8, 186.1]) r.box(L.yellow, v, v + 0.1, -road, -road + 0.012, zw, ze, 1, "y-"); for (const v of [182.2, 189.4]) for (const z of [-12, -4.8, 2.4, 9.4]) r.box(L.mark, v, v + 0.12, -road, -road + 0.012, z - 0.95, z + 0.95, 1, "y-");
  add(r.done());

  // ---- furniture and people ----
  add(K.binPair(), -10.2, 0, -7.6, N); add(K.bikeRack({ n: 4 }), -4.6, 0.01, -9.6, 0); add(K.signPost(), -7.4, 0, -5.9, N); for (const z of [7.6]) for (const v of [-10, -7.5]) add(K.bollard(), v, 0, z);
  for (const z of [-5.6, -4.4, 4.4, 5.6]) add(K.hoops({ n: 1 }), -26.2, 0, z, 0); add(K.bikeRack({ n: 2 }), -26.2, 0.01, 6.6, 0); add(K.binPair(), -25.6, 0, -7.2, U); add(K.bikeRack({ n: 3 }), -29.2, 0.01, -8.5, 0);
  add(K.bikeRack({ n: 5 }), 172.2, 0.01, -10, 0); add(K.signPost(), 173.6, 0, 4.1, U); add(K.bollard(), 175.5, 0, 7.8); add(K.binPair(), 175.4, 0, 6.2, U);
  for (const s of [-1, 1]) { addLine(K.hangingScreens({}), -6.6, D.soffit, s * c.zc, N); addLine(K.floodlight(), -10.5, D.soffit, s * c.zc); addLine(K.hangingScreens({}), -25.6, D.soffit, s * c.zc, U); addLine(K.floodlight(), -20.5, D.soffit, s * c.zc); addLine(K.hangingScreens({}), 175.6, D.soffit, s * c.zc, U); }
  if (people) { const P = [[4, 13, 2.6, 4, -10, 0.02, -2], [3, 6, 2, 7, -24.6, 0.02, 0.5], [4, 9, 3, 12, 176, 0.02, 0]]; for (const [n, wd, dp, sd, X, Y, Z] of P) add(K.crowd({ n, width: wd, depth: dp, seed: sd }), X, Y, Z, U);
    add(K.crowd({ n: 5, width: 30, depth: 3.6, seed: 9 }), 70, D.surface + 0.02, 0); add(K.crowd({ n: 3, width: 18, depth: 3.6, seed: 15 }), -14, D.surface + 0.02, 0); add(K.crowd({ n: 3, width: 14, depth: 3.6, seed: 21 }), 112, D.surface + 0.02, 0); }

  const g = K.bake(S, "rpm-bryn-mawr"); g.position.set(...f.position); g.rotation.y = f.rotationY; return g;
}
