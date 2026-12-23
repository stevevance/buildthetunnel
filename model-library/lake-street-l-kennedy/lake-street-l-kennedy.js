/*
 * The Lake Street 'L' over the Kennedy Expressway, Chicago: the CTA Green and Pink Lines' two-track elevated structure (1893, with a
 * later through-girder bridge where the expressway passes under Lake St), from just west of Halsted St to just east of Desplaines St.
 * For Chicago Cityscape's Development Map. Its feet reach flat ground at y = 0.
 *
 * Datum: y = 0 is 180.8 m NAVD88. The structure climbs eastward: top of rail 6.6 m to 9.1 m.
 *
 * Measured: the tracks (OpenStreetMap), the rail's height every 8 m and the edge girders' tops (2022 Cook County LiDAR), each column,
 * cross girder and brace panel's place (Cook County's 2025 orthophoto, by eye, +/- 0.4 m). Scaled from photos (+/- 10%): girder depths,
 * columns, footings, pylons. Assumed: third rail's side, footwalk's planks, members inside the deck, both cut ends.
 * Lists, numbers and sources: lake-street-l-kennedy.md and refs/measurements.json. Counts: see the check's result there. Tier M.
 *
 *   import { buildLakeStreetLKennedy } from "./lake-street-l-kennedy.js";
 *   scene.add(buildLakeStreetLKennedy({ THREE, origin }));     // { pylons: false } leaves out the street bridge's light pylons
 *
 * Local metres from `origin` ([lon, lat]): x east, y up, z south. It needs a browser: the textures are painted on canvases.
 */
export const LAKE_STREET_L_KENNEDY_CENTRE = [-87.6458884, 41.8856942];
export const LAKE_STREET_L_KENNEDY_BBOX = [-87.647678, 41.885582, -87.644098, 41.885815];     // west, south, east, north

const PLAN = [-87.6460, 41.8818];                                   // the plan frame's zero: x east, n north
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const local = (o) => ([lon, lat]) => [(lon - o[0]) * kx(o[1]), (o[1] - lat) * KY];
const lerp = (t) => (x) => { let i = 1; while (i < t.length - 1 && x > t[i][0]) i++; const [a, b] = [t[i - 1], t[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };

const AXIS = [[-143, 429.8], [-121, 430.25], [-62.3, 431.5], [59.9, 433.3], [180, 434.95]];                                       // midway between the tracks, n
const RAIL = [[-143, 6.59], [-110, 6.72], [-62, 6.8], [-30, 6.97], [2, 7.12], [26, 7.42], [50, 7.72], [74, 8.05], [98, 8.37], [130, 8.71], [157, 9.06]]; // top of rail
const DECK = [[-56, 0], [-50, 0.15], [-45, 0.35], [-40, 0.5], [-30, 0.7], [-20, 0.8], [-10, 0.9], [20, 0.9], [28, 0.8], [36, 0.6], [44, 0.35], [52, 0.1], [60, 0]]; // how far Lake St humps up over the expressway: the footings' tops follow it
const axis = lerp(AXIS), rail = lerp(RAIL), deck = (x) => (x <= -56 || x >= 60 ? 0 : lerp(DECK)(x) + 0.16);
const WEST = -138.5, EAST = 157, TRACK = 1.85, EDGE = 7.3;
const STREET = [-99.7, -87.4, -73.7, 77.6, 91.2, 108, 121.7, 136.9, 154];                                                         // ordinary bents
const HALSTED = [-135.3, -129.1, -114.7, -108.4], LONG = [-62.3, -58.5, -43.3, -28.2, -13, 2.2, 15.9, 32.7, 46.9, 61];            // cross girders of the two bridges
const PIERS = [[-62.3, -62.3], [-46.6, -46.4], [-28, -27.9], [-5.6, -3.4], [23.1, 25.6], [38.4, 40.6], [59.3, 59.3]];             // the long bridge's columns [north, south]

// Every column: plan x and n, its side, kind, half-width of its footing, and whether a light pylon stands behind it
export const LAKE_STREET_L_KENNEDY_COLUMNS = [
  ...STREET.flatMap((x) => [1, -1].map((s) => ({ x, n: axis(x) + s * EDGE, side: s, kind: "street", foot: 0.38 }))),
  ...[HALSTED[0], HALSTED[3]].flatMap((x) => [1, -1].map((s) => ({ x, n: axis(x) + s * EDGE, side: s, kind: "halsted", foot: 0.4 }))),
  ...PIERS.flatMap((p, i) => [1, -1].map((s, k) => ({ x: p[k], n: axis(p[k]) + s * EDGE, side: s, kind: "long", foot: 0.36, pylon: i > 0 && i < 6 }))),
];
export const lakeStreetLKennedyBuildingFootprints = () => [];       // OpenStreetMap maps no part of it as a building
// The ground it covers: the strip between the footings, for clearing generic trees and buildings
export function lakeStreetLKennedySite(origin = LAKE_STREET_L_KENNEDY_CENTRE) {
  const [ox, oz] = local(origin)(PLAN), xs = [WEST, -121, -62.3, 59.9, EAST], r = [...xs.map((x) => [x, axis(x) - 8]), ...xs.slice().reverse().map((x) => [x, axis(x) + 8])];
  const a = r.flatMap(([x, n]) => [x + ox, oz - n]); return [[...a, a[0], a[1]]];
}

const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildLakeStreetLKennedy({ THREE, origin = LAKE_STREET_L_KENNEDY_CENTRE, pylons = true } = {}) {
  const root = new THREE.Group(); root.name = "lake-street-l-kennedy";
  const [ox, oz] = local(origin)(PLAN);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const P = (x, off, up = 0) => V(x + ox, rail(x) + up, oz - axis(x) - off);                      // along the line, off to the north, up from the top of rail

  /* ---- textures ---- */
  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const rgba = (r, g, b, a) => `rgba(${r},${g},${b},${a})`;
  const speck = (g, w, h, n, seed, tone, a, r = 0.05) => { for (let i = 0; i < n; i++) { g.fillStyle = rgba(...tone, a * rnd(i, seed)); g.beginPath(); g.ellipse(rnd(i, seed, 1) * w, rnd(i, seed, 2) * h, (0.2 + rnd(i, seed, 3)) * r * w, (0.2 + rnd(i, seed, 4)) * r * h, 0, 0, 7); g.fill(); } };
  const RUST = [128, 72, 36], SOOT = [70, 56, 42], PALE = [244, 226, 188];
  // Four panels of plate between stiffeners: rivet lines with rust running from them, soot along the top and bottom
  const plate = tex(1024, 256, (g, w, h) => {
    g.fillStyle = "#dcc296"; g.fillRect(0, 0, w, h);
    speck(g, w, h, 60, 1, PALE, 0.28, 0.07); speck(g, w, h, 46, 2, SOOT, 0.1, 0.08);
    for (let k = 0; k < 4; k++) { g.fillStyle = rgba(...(rnd(k, 9) > 0.5 ? PALE : SOOT), 0.08 + 0.06 * rnd(k, 8)); g.fillRect(k * 256, 0, 256, h); }
    let q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, rgba(...SOOT, 0.42)); q.addColorStop(0.16, rgba(...SOOT, 0.05)); q.addColorStop(0.75, rgba(...RUST, 0.02)); q.addColorStop(1, rgba(...RUST, 0.42)); g.fillStyle = q; g.fillRect(0, 0, w, h);
    const streak = (x, y, len, a, ww) => { const s = g.createLinearGradient(0, y, 0, y + len); s.addColorStop(0, rgba(...RUST, a)); s.addColorStop(1, rgba(...RUST, 0)); g.fillStyle = s; g.fillRect(x, y, ww, len); };
    for (let i = 0; i < 44; i++) streak(rnd(i, 21) * w, 14 + rnd(i, 22) * 40, 30 + rnd(i, 23) * 150, 0.1 + 0.24 * rnd(i, 24), 2 + rnd(i, 25) * 5);
    const rivet = (x, y) => { g.fillStyle = rgba(90, 62, 36, 0.6); g.fillRect(x - 2, y - 1, 5, 5); g.fillStyle = rgba(250, 234, 200, 0.8); g.fillRect(x - 2, y - 2, 3, 3); };
    for (let k = 0; k < 4; k++) for (let y = 12; y < h - 6; y += 13) { rivet(k * 256 + 24, y); rivet(k * 256 + 232, y); if (rnd(k, y, 3) > 0.86) streak(k * 256 + 22, y, 60, 0.4, 5); }
    for (let x = 8; x < w; x += 16) { rivet(x, 9); rivet(x, h - 10); }
  });
  // Flanges, columns and small members: paint with two rows of rivets
  const strap = tex(256, 64, (g, w, h) => { g.fillStyle = "#d3b888"; g.fillRect(0, 0, w, h); speck(g, w, h, 30, 5, RUST, 0.3, 0.05); speck(g, w, h, 24, 6, PALE, 0.3, 0.06); for (let x = 8; x < w; x += 21) for (const y of [14, 50]) { g.fillStyle = rgba(...RUST, 0.6); g.fillRect(x, y, 6, 6); g.fillStyle = rgba(248, 230, 194, 0.7); g.fillRect(x, y - 1, 4, 3); } });
  const wear = (base, seed) => tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 90, seed, [255, 250, 238], 0.12, 0.05); speck(g, w, h, 90, seed + 1, [84, 66, 50], 0.1, 0.045); });
  const planks = tex(128, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = 104 + rnd(i, 31) * 44; g.fillStyle = `rgb(${v},${v * 0.93},${v * 0.84})`; g.fillRect(i * 16, 0, 16, h); g.fillStyle = "#4d463e"; g.fillRect(i * 16, 0, 2, h); } });

  const M = {}, mat = (name, map, color = 0xffffff, metres = 1) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.92, metalness: 0 }); M[name].name = name; M[name].userData.metres = metres; };
  mat("plate", plate, 0xffffff, 6.2); mat("plate-under", plate, 0xa89880, 6.2);                     // edge and outer cross girders; those under the deck, darker
  mat("strap", strap, 0xffffff, 1.4); mat("strap-under", strap, 0xa3937c, 1.4);
  mat("steel", wear("#cdb285", 41)); mat("steel-under", wear("#97836a", 43));
  mat("ties", wear("#6b5b4d", 45)); mat("guard", wear("#5b4d42", 47), 0xffffff, 2); mat("walk", planks, 0xffffff, 1.6);
  mat("rail", null, 0x9c8f84); mat("railhead", null, 0xc9c6c0); mat("third", null, 0x7d6659); mat("cover", null, 0xb7ab95);
  mat("footing", wear("#b9b1a1", 49), 0xffffff, 1.5); mat("pylon", wear("#c3beb1", 51), 0xffffff, 3); mat("red", wear("#a8443a", 53), 0xffffff, 3);
  mat("cable", null, 0x3d3b3a); mat("grating", wear("#a7a8a4", 55)); mat("lens", null, 0xf4ead2);

  /* ---- sections pushed along the line: they share their corners at every change of direction or grade, so no slits open ---- */
  const G = {}, I = {}, KNOTS = [...AXIS, ...RAIL].map((p) => p[0]);
  const quad = (m, a, b, c, d, out, uv) => {
    const g = (G[m] ??= { p: [], n: [], u: [] }), n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(), flip = n.dot(out) < 0; if (flip) n.negate();
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { const p = [a, b, c, d][i]; g.p.push(p.x, p.y, p.z); g.n.push(n.x, n.y, n.z); g.u.push(...uv[i]); }
  };
  // a rectangle w wide, from up0 to up1 against the top of rail, from x0 to x1
  const sweep = (m, x0, x1, off, w, up0, up1) => {
    const xs = [...new Set([x0, ...KNOTS.filter((k) => k > x0 + 0.05 && k < x1 - 0.05), x1])].sort((a, b) => a - b), s = M[m].userData.metres;
    const ring = (x) => [P(x, off - w / 2, up0), P(x, off + w / 2, up0), P(x, off + w / 2, up1), P(x, off - w / 2, up1)], out = [V(0, -1, 0), V(0, 0, -1), V(0, 1, 0), V(0, 0, 1)];
    for (let i = 1; i < xs.length; i++) { const A = ring(xs[i - 1]), B = ring(xs[i]), u0 = xs[i - 1] / s, u1 = xs[i] / s; for (let k = 0; k < 4; k++) { const j = (k + 1) % 4, v = k === 3 ? [1, 0] : [0, 1]; quad(m, A[k], B[k], B[j], A[j], out[k], [[u0, v[0]], [u1, v[0]], [u1, v[1]], [u0, v[1]]]); } }
    for (const [x, o] of [[x0, -1], [x1, 1]]) quad(m, ...ring(x), V(o, 0, 0), [[0, 0], [0.1, 0], [0.1, 1], [0, 1]]);
  };
  const beam = (x0, x1, off, up0, up1, fl, web, flange, t = 0.05) => {                             // an I girder along the line
    sweep(web, x0, x1, off, 0.05, up0 + 0.02, up1 - 0.02); sweep(flange, x0 - 0.01, x1 + 0.01, off, fl, up0, up0 + t); sweep(flange, x0 - 0.01, x1 + 0.01, off, fl, up1 - t, up1);
  };

  /* ---- repeated boxes, each stretched from a to b ---- */
  const put = (m, mx) => (I[m] ??= []).push(mx), UP = V(0, 1, 0);
  const bar = (m, a, b, w, h = w) => {
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const side = Math.abs(d.y) > 0.999 ? V(0, 0, 1) : d.clone().cross(UP).normalize(), top = side.clone().cross(d);
    put(m, new THREE.Matrix4().makeBasis(d.clone().multiplyScalar(L), top.multiplyScalar(h), side.multiplyScalar(w)).setPosition(a.clone().add(b).multiplyScalar(0.5)));
  };
  const post = (m, x, n, y0, y1, wx, wn = wx) => put(m, new THREE.Matrix4().makeScale(wx, y1 - y0, wn).setPosition(x + ox, (y0 + y1) / 2, oz - n));
  // an I girder across the line, with its web's stiffeners; off0..off1
  const across = (x, off0, off1, up0, up1, dark = false, fl = 0.36) => {
    const web = dark ? "plate-under" : "plate", st = dark ? "steel-under" : "steel", y = rail(x), n = axis(x), z = (o) => oz - n - o;
    for (const s of [-1, 1]) quad(web, V(x + ox + s * 0.025, y + up0, z(off0)), V(x + ox + s * 0.025, y + up0, z(off1)), V(x + ox + s * 0.025, y + up1, z(off1)), V(x + ox + s * 0.025, y + up1, z(off0)), V(s, 0, 0), [[off0 / 6.2, 0], [off1 / 6.2, 0], [off1 / 6.2, 1], [off0 / 6.2, 1]]);
    for (const u of [up0, up1]) post(st, x, n + (off0 + off1) / 2, y + u - 0.03, y + u + 0.03, fl, off1 - off0 + 0.04);
    for (let o = Math.ceil((off0 + 0.2) / 1.55) * 1.55; o < off1 - 0.1; o += 1.55) post(st, x, n + o, y + up0 + 0.02, y + up1 - 0.02, fl * 0.72, 0.045);
  };

  /* ---- the tracks ---- */
  for (let x = WEST + 0.2, i = 0; x < EAST - 0.1; x += 0.58, i++) for (const s of [-1, 1]) {
    const j = 0.05 * (rnd(i, s) - 0.5), long = i % 6 === 0 ? 0.16 : 0, a = P(x + j, s * (TRACK - 1.22), -0.25), b = P(x + j, s * (TRACK + 1.22 + long), -0.25); bar("ties", a, b, 0.21, 0.2);
  }
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { sweep("rail", WEST, EAST, s * TRACK + r, 0.13, -0.16, -0.125); sweep("rail", WEST, EAST, s * TRACK + r, 0.035, -0.13, -0.035); sweep("railhead", WEST, EAST, s * TRACK + r, 0.072, -0.04, 0); }
    sweep("guard", WEST, EAST, s * (TRACK - 1.03), 0.15, -0.17, 0.0); sweep("guard", WEST, EAST, s * (TRACK + 1.0), 0.15, -0.17, 0.0);
    sweep("third", WEST + 0.3, EAST - 0.3, s * (TRACK + 1.24), 0.07, -0.02, 0.12); sweep("cover", WEST + 0.3, EAST - 0.3, s * (TRACK + 1.24), 0.17, 0.17, 0.2);
    for (let x = WEST + 0.2; x < EAST - 0.1; x += 3.48) post("footing", x, axis(x) + s * (TRACK + 1.24), rail(x) - 0.17, rail(x) + 0.175, 0.09, 0.05);       // insulators, on the longer ties
  }
  sweep("walk", WEST, EAST, 0, 1.36, -0.16, -0.09);                                                // the footwalk between the tracks, on the ties' ends

  /* ---- four girders under the tracks, and their bracing ---- */
  const S0 = -1.62, S1 = -0.32, SO = [-(TRACK + 0.75), -(TRACK - 0.75), TRACK - 0.75, TRACK + 0.75];
  SO.forEach((o, i) => { const outer = i === 0 || i === 3; beam(WEST, EAST, o, S0, S1, 0.3, outer ? "plate" : "plate-under", outer ? "strap" : "strap-under"); });
  const crossings = [...HALSTED, ...STREET.slice(0, 3), ...LONG, ...STREET.slice(3)];
  const spans = [[WEST, crossings[0]], ...crossings.slice(1).map((x, i) => [crossings[i], x]), [crossings.at(-1), EAST]];
  spans.forEach(([a, b]) => {
    const n = Math.max(1, Math.round((b - a) / 3.4)), h = (b - a) / n;
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
      const x = a + i * h, f = i % 2 ? 1 : -1; bar("steel-under", P(x + 0.1, s * TRACK - f * 0.72, -1.42), P(x + h - 0.1, s * TRACK + f * 0.72, -1.42), 0.09, 0.08);
      if (i) { bar("steel-under", P(x, s * TRACK - 0.74, -0.62), P(x, s * TRACK + 0.74, -0.62), 0.08, 0.1); if (i % 2) bar("steel-under", P(x, -1.1, -1.3), P(x, 1.1, -1.3), 0.09, 0.12); }
    }
    for (let x = a + 1.55; x < b - 0.8; x += 1.55) for (const s of [-1, 1]) bar("steel", P(x, s * (SO[3] + 0.065), S0 + 0.03), P(x, s * (SO[3] + 0.065), S1 - 0.03), 0.09, 0.045);   // stiffeners outside
  });
  for (const x of [WEST + 0.06, EAST - 0.06]) across(x, SO[0], SO[3], S0 + 0.06, S1 - 0.06, true, 0.1);   // the cut ends, closed by a plate

  /* ---- columns ---- */
  const footing = (c, top, w) => { post("footing", c.x, c.n, -0.12, top - 0.1, w); post("footing", c.x, c.n, top - 0.1, top, w - 0.12); post("steel", c.x, c.n, top, top + 0.045, w - 0.17); };
  const laced = (c, y0, y1) => {                                                                   // two channels tied by zigzag bars
    for (const s of [-1, 1]) { post("steel", c.x + s * 0.17, c.n, y0, y1, 0.06, 0.4); for (const q of [-1, 1]) post("steel", c.x + s * 0.135, c.n + q * 0.18, y0, y1, 0.09, 0.035); }
    const n = Math.max(2, Math.round((y1 - y0 - 0.9) / 0.48)), h = (y1 - y0 - 0.9) / n;
    for (let i = 0; i < n; i++) for (const q of [-1, 1]) { const f = (i % 2 ? 1 : -1) * 0.13, z = oz - c.n - q * 0.21; bar("steel", V(c.x + ox - f, y0 + 0.45 + i * h, z), V(c.x + ox + f, y0 + 0.45 + (i + 1) * h, z), 0.025, 0.07); }
    for (const q of [-1, 1]) for (const [a, b] of [[y0, y0 + 0.45], [y1 - 0.45, y1]]) post("steel", c.x, c.n + q * 0.205, a, b, 0.41, 0.03);          // batten plates at both ends
  };
  const builtUp = (c, y0, y1) => { post("steel", c.x, c.n, y0, y1, 0.36, 0.05); for (const s of [-1, 1]) post("steel", c.x + s * 0.19, c.n, y0, y1, 0.05, 0.4); };
  for (const c of LAKE_STREET_L_KENNEDY_COLUMNS) {
    const R = rail(c.x), w = c.foot * 2;
    if (c.kind === "street") {
      footing(c, 0.95, w); laced(c, 0.97, R - 1.9);
      const y = R - 1.9, arc = [0, 1, 2, 3, 4].map((i) => { const t = i / 4 * Math.PI / 2; return [0.2 + 1.55 * (1 - Math.cos(t)), y - 1.7 * (1 - Math.sin(t))]; });      // curved knee braces
      for (const dx of [-0.13, 0.13]) for (let i = 1; i < 5; i++) { const at = ([o, h]) => V(c.x + ox + dx, h, oz - c.n + c.side * o); bar("steel", at(arc[i - 1]), at(arc[i]), 0.06, 0.13); }
    } else if (c.kind === "halsted") { footing(c, 0.85, w); builtUp(c, 0.87, R - 1.71); post("steel", c.x, c.n, R - 1.83, R - 1.74, 0.56); }
    else {
      const d = deck(c.x), top = R - 2.2; footing(c, d + 0.32, w); builtUp(c, d + 0.34, top + 0.04); post("steel", c.x, c.n, top - 0.1, top - 0.01, 0.58);
      if (pylons && c.pylon) {                                                                    // the street bridge's light pylons, behind the columns
        const s = c.side, z = (o) => oz - c.n - s * o, H = R + 0.95, B = -0.12, X = c.x + ox, u = [[0, 0], [0.4, 0], [0.4, 2], [0, 2]];
        post("footing", c.x, c.n + s * 0.8, B, d + 0.14, 1.3, 0.8);
        const hull = (m, bot, up, y0, y1, caps = true) => { const r = ([hw, o0, o1], y) => [V(X - hw, y, z(o0)), V(X + hw, y, z(o0)), V(X + hw, y, z(o1)), V(X - hw, y, z(o1))], a = r(bot, y0), b = r(up, y1), o = [V(0, 0, s), V(1, 0, 0), V(0, 0, -s), V(-1, 0, 0)]; for (let k = 0; k < 4; k++) quad(m, a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k], o[k], u); if (caps) { quad(m, ...b, V(0, 1, 0), u); quad(m, ...a, V(0, -1, 0), u); } };
        hull("pylon", [0.5, 0.37, 0.93], [0.42, 0.37, 0.88], d + 0.1, H - 0.03); hull("red", [0.05, 0.84, 0.93], [0.36, 0.82, 1.2], d + 1.5, H - 0.4); hull("red", [0.44, 0.72, 1.42], [0.47, 0.72, 1.55], H - 0.42, H);
        post("lens", c.x, c.n + s * 1.31, H - 0.46, H - 0.4, 0.5, 0.15);
      }
    }
  }

  /* ---- cross girders on the street's columns ---- */
  for (const x of STREET) { across(x, -EDGE - 0.32, EDGE + 0.32, -1.9, -0.44); for (const s of [-1, 1]) { post("steel", x, axis(x) + s * (EDGE + 0.33), rail(x) - 1.9, rail(x) - 0.44, 0.34, 0.05); post("steel", x, axis(x) + s * EDGE, rail(x) - 1.94, rail(x) - 1.87, 0.52); } }

  /* ---- the two bridges: deep edge girders, cross girders between them, trussed frames and flat bracing ---- */
  const bridge = (xs, x0, x1, up0, up1, sub) => {
    for (const s of [-1, 1]) {
      beam(x0, x1, s * EDGE, up0, up1, 0.44, "plate", "strap", 0.06);
      for (let x = Math.ceil(x0 / 1.55) * 1.55; x < x1 - 0.1; x += 1.55) for (const q of Math.round(x / 1.55) % 2 ? [1, -1] : [s]) bar("steel", P(x, s * EDGE + q * 0.07, up0 + 0.04), P(x, s * EDGE + q * 0.07, up1 - 0.04), 0.12, 0.05);
      for (const x of [x0 - 0.01, x1 + 0.01]) bar("steel", P(x, s * EDGE, up0 + 0.03), P(x, s * EDGE, up1 - 0.03), 0.4, 0.05);
    }
    xs.forEach((x, i) => {
      across(x, -EDGE + 0.02, EDGE - 0.02, -1.7, -0.42); if (!i) return;
      const a = xs[i - 1], n = x - a < 7 ? 1 : sub, h = (x - a) / n;
      for (let k = 0; k < n; k++) {
        const p = a + k * h, q = p + h;
        for (const s of [-1, 1]) { const f = (i * sub + k) % 2 ? [EDGE - 0.1, SO[3] + 0.1] : [SO[3] + 0.1, EDGE - 0.1]; bar("steel", P(p + 0.2, s * f[0], -1.52), P(q - 0.2, s * f[1], -1.52), 0.13, 0.09); if (n > 1 && k !== 1) bar("steel", P(p + 0.2, s * f[1], -1.4), P(q - 0.2, s * f[0], -1.4), 0.1, 0.08); }
        if (k) { for (const s of [-1, 1]) { bar("steel", P(p, s * SO[3], -0.6), P(p, s * EDGE, -0.6), 0.12, 0.12); bar("steel", P(p, s * SO[3], -0.7), P(p, s * (EDGE - 0.1), up0 + 0.2), 0.1, 0.1); } bar("steel", P(p, -EDGE, -1.6), P(p, EDGE, -1.6), 0.14, 0.12); }
      }
    });
  };
  bridge(HALSTED, -135.55, -108.1, -1.75, 0.4, 3); bridge(LONG, -62.6, 61.25, -2.2, -0.05, 3);
  // Laced struts tying each pair of the long bridge's columns, seen from above between the tracks and the edge girders
  for (const [xn, xs] of PIERS) {
    const N = 20, at = (t, d, up) => { const x = xs + (xn - xs) * t, p = P(x, -EDGE + 2 * EDGE * t, up); p.x += d; return p; };
    for (const d of [-0.3, 0.3]) bar("steel", at(0.01, d, -1.93), at(0.99, d, -1.93), 0.1, 0.24);
    for (let i = 1; i < N - 1; i++) bar("steel", at(i / N, i % 2 ? 0.28 : -0.28, -1.87), at((i + 1) / N, i % 2 ? -0.28 : 0.28, -1.87), 0.07, 0.05);
  }

  /* ---- four small railed platforms beside the tracks, and the cables along the south side ---- */
  for (const [x, s] of [[-62.4, 1], [-90, -1], [12.6, -1], [73, 1]]) {
    const L = 1.25, a = 2.72, b = 5.25, R = (dx, o, u) => P(x + dx, s * o, u);
    bar("grating", R(-L, (a + b) / 2, -0.24), R(L, (a + b) / 2, -0.24), b - a, 0.06);
    for (const dx of [-0.9, 0.9]) { bar("steel", R(dx, 2.6, -0.36), R(dx, b - 0.05, -0.36), 0.1, 0.18); bar("steel", R(dx, 2.62, -1.35), R(dx, b - 0.5, -0.42), 0.08); }
    for (const [p, q] of [[[-L + 0.04, a + 0.5], [-L + 0.04, b - 0.04]], [[-L + 0.04, b - 0.04], [L - 0.04, b - 0.04]], [[L - 0.04, b - 0.04], [L - 0.04, a + 0.5]]]) for (const u of [0.35, 0.86]) bar("grating", R(...p, u), R(...q, u), 0.045);
    for (const [dx, o] of [[-L + 0.04, a + 0.5], [-L + 0.04, b - 0.04], [0, b - 0.04], [L - 0.04, b - 0.04], [L - 0.04, a + 0.5]]) bar("grating", R(dx, o, -0.25), R(dx, o, 0.88), 0.05);
  }
  for (const [x0, x1, off, up] of [[WEST, -135.6, 7.52, -1.2], [-135.5, -108.15, 7.6, -1.2], [-108.1, -62.6, 7.72, -1.2], [-62.55, 61.2, 7.6, -1.2], [61.25, EAST, 7.72, -1.2]]) { if (x0 === WEST) continue; for (const k of [0, 1]) sweep("cable", x0, x1, -off, 0.05, up - k * 0.16, up - k * 0.16 + 0.05); }
  for (let x = -134; x < 61; x += 6.2) if (x < -108.5 || x > -62) bar("cable", P(x, -7.3, -1.24), P(x, -7.64, -1.24), 0.06, 0.34);      // hangers on the edge girders

  /* ---- build the meshes ---- */
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); for (const [k, a, s] of [["position", g.p, 3], ["normal", g.n, 3], ["uv", g.u, 2]]) b.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; root.add(k); }
  const unit = new THREE.BoxGeometry(1, 1, 1);
  for (const [m, list] of Object.entries(I)) { const k = new THREE.InstancedMesh(unit, M[m], list.length); k.name = `${m}-parts`; list.forEach((x, i) => k.setMatrixAt(i, x)); k.castShadow = k.receiveShadow = true; root.add(k); }
  return root;
}
