/*
 * The Casino Club, 195 E Delaware Pl, Streeterville, Chicago: the low black-painted brick clubhouse with green copings and a
 * green canopy, beside the former John Hancock Center. Walter Frazier, architect; 1928. For Chicago Cityscape's Development Map.
 * 16,152 triangles, 7 materials, 7 meshes.
 *
 * What it draws, in the building's own frame (its grid turned 1.0 degree counterclockwise from true north):
 *   - The front wing on Delaware Pl, its middle stepped forward round the entrance; the taller ballroom block behind it, whose
 *     north and south walls bow outward; the lower wing at the south-west corner; the service wing and the equipment deck
 *     toward Mies van der Rohe Way.
 *   - White membrane roofs (they were dark until about 2020), thin green copings, three skylights, the two chimneys, ducts,
 *     condensers and vents.
 *   - The west wall's windows, door, tall blind panels and downspout; the front garden with its canopy, clipped trees and beds.
 *
 * Where the numbers come from (sources: casino-club.md):
 *   - Measured, Cook County's 2025 orthophoto (3.6 cm a pixel as fetched; about +-0.3 m), checked against 2017, 2019, 2021 and
 *     2023: the whole plan, the roofs' outlines, skylights, chimneys, ducts, canopy, garden and trees.
 *   - Scaled from one photograph of the west side (Golbez, 2008, CC BY-SA 3.0) by solving for the camera from the measured plan
 *     (points fit within about 0.1-0.3 m): the copings at 6.2 m (front wing), 9.2 m (ballroom) and 5.9 m (south-west wing), all
 *     +-0.8 m, and the west wall's openings and panels. Shadows in the 2025 orthophoto give the same ratios within 7%.
 *   - NOT measured by LiDAR: the State's server timed out on December 24, 2026.
 *   Assumed: the Delaware and Mies van der Rohe Way fronts' windows, doors and trim (no openly licensed photo shows them; they
 *   repeat the west wall's window types); the south wall; the service wing's and deck's heights (6.5 and 4.3 m); chimney, duct,
 *   canopy and tree heights (from shadows, roughly); the fence; the grime. No signs are drawn.
 *
 *   import * as THREE from "three";
 *   import { buildCasinoClub } from "./casino-club.js";
 *   scene.add(buildCasinoClub({ THREE, origin }));
 *
 * It replaces OpenStreetMap ways 143756598 (the clubhouse) and 1282265472 (the canopy). OpenStreetMap draws the clubhouse about
 * 1.3 m west of where five years of county orthophotos show it; the model follows the orthophotos.
 *
 * Coordinates are local meters, x east, z south, y up, from "origin" ([lon, lat]; by default the building's own center).
 * It needs a browser (or another DOM with <canvas>): two textures are painted on canvases.
 */
export const CASINO_CLUB_CENTRE = [-87.622179, 41.898984];
export const CASINO_CLUB_BBOX = [-87.622425, 41.898796, -87.621900, 41.899195];   // west, south, east, north
const TURN = 1.0 * Math.PI / 180;

// the basemap buildings this model replaces, [lon, lat]
const WAYS = [
  [[-87.6219736,41.8988411],[-87.6223925,41.8988359],[-87.6223947,41.8989327],[-87.6223638,41.8989331],[-87.6223681,41.8991261],[-87.6223187,41.8991267],[-87.6223188,41.8991306],[-87.6222701,41.8991312],[-87.6222441,41.8991315],[-87.6222181,41.8991319],[-87.6221652,41.8991325],[-87.6221651,41.8991282],[-87.6221154,41.8991288],[-87.6221155,41.8991333],[-87.6219802,41.8991349],[-87.6219736,41.8988411]],
  [[-87.6222181,41.8991319],[-87.6222193,41.8991756],[-87.6222196,41.8991883],[-87.6222712,41.899188],[-87.6222701,41.8991312],[-87.6222441,41.8991315],[-87.6222181,41.8991319]]
];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
/* The replaced buildings' outlines as closed rings of local meters, [x0, z0, x1, z1, ..., x0, z0], round "origin" */
export function casinoClubBuildingFootprints(origin = CASINO_CLUB_CENTRE) {
  const L = local(origin);
  return WAYS.map((ring) => ring.flatMap(([lon, lat]) => L(lon, lat)));
}
export const casinoClubSite = casinoClubBuildingFootprints;

// ---- heights of the copings, meters above the street ----
const FRONT = 6.2, HALL = 9.2, SW = 5.9, EAST = 6.5, DECK = 4.3;
const DROP = 0.3;                                                   // the roofs lie this far below their copings
// ---- the plan (u east, v south, in the building's frame) ----
const N_V = -15.65;                                                 // the front's middle, stepped forward
const FRONT_PLAN = [[-14, -3.3], [-14, -15.3], [-10.2, -15.3], [-10.2, N_V], [3.35, N_V], [3.35, -15.2], [6.95, -15.2], [6.95, -15.8], [18.05, -15.8], [18.05, -7]];
/* A bowed wall: points along the arc through (u0, v), rising to "rise" in the middle, and (u1, v) */
const bow = (u0, u1, v, rise, n = 16) => {
  const c = Math.abs(u1 - u0) / 2, m = (u0 + u1) / 2, R = (c * c + rise * rise) / (2 * Math.abs(rise)), a = Math.asin(c / R), s = Math.sign(u1 - u0);
  return Array.from({ length: n + 1 }, (_, i) => { const t = -a + (2 * a * i) / n; return [m + s * R * Math.sin(t), v + Math.sign(rise) * (R * Math.cos(t) - (R - Math.abs(rise)))]; });
};
const BOW_N = bow(-11.1, 4.4, -3.35, -1.55), BOW_S = bow(4.2, -10.9, 8.3, 1.9);
const HALL_PLAN = [[-14, 8.3], [-14, -3.35], ...BOW_N, [7.26, -3.35], [7.26, 8.3], ...BOW_S];

export function buildCasinoClub({ THREE, origin = CASINO_CLUB_CENTRE }) {
  const g = new THREE.Group(), [cx, cz] = local(origin)(...CASINO_CLUB_CENTRE);
  g.name = "casino-club"; g.position.set(cx, 0, cz); g.rotation.y = TURN;
  let seed = 19;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)

  // ======== textures: near white, tinted by the vertex colors ========
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const grey = (v) => { v = Math.max(0, Math.min(255, Math.round(v))); return "rgb(" + v + "," + v + "," + v + ")"; };
  // painted brick, 2.4 m square: 32 courses, a bit uneven under the paint
  const brick = canvas(512, 512, (c) => {
    c.fillStyle = grey(168); c.fillRect(0, 0, 512, 512);
    for (let r = 0; r < 32; r++) for (let b = -1; b < 11; b++) { c.fillStyle = grey(208 + rnd() * 44); c.fillRect(b * 51.2 + (r % 2) * 25.6 + 1.5, r * 16 + 1.5, 48.2, 13); }
  });
  // roof membrane, 12 m square: welded seams, dust and a few patches
  const membrane = canvas(1024, 1024, (c) => {
    c.fillStyle = grey(244); c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 60; i++) {
      const x = 90 + rnd() * 844, y = 90 + rnd() * 844, r = 25 + rnd() * 65, q = c.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, "rgba(150,146,134," + (0.05 + rnd() * 0.13).toFixed(3) + ")"); q.addColorStop(1, "rgba(150,146,134,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    for (let i = 0; i < 6; i++) { c.fillStyle = "rgba(120,122,122,0.42)"; c.fillRect(i * 170.67, 0, 3, 1024); }
    for (let i = 0; i < 5; i++) { c.fillStyle = "rgba(120,122,122,0.3)"; c.fillRect((i % 6) * 170.67, 100 + rnd() * 800, 170, 3); }
  });
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, ...o });
  const MAT = { brick: std({ map: brick }), roof: std({ map: membrane }), paint: std({ roughness: 0.75 }), glass: std({ roughness: 0.5, metalness: 0.1 }), metal: std({ roughness: 0.6, metalness: 0.2 }), ground: std({ roughness: 1 }) };
  const BLACK = 0x605f5c, GREEN = 0x465c54, CANOPY = 0x44786c, WHITE = 0xf4f4f0, FRAME = 0xd9dad2, DARKFRAME = 0x1d2021, GLASS = 0x4d5a60, SILVER = 0xb9bdbd, RUST = 0x9a6b45, TAN = 0xa8927a,
    CONC = 0xb9b5a9, LAWN = 0x5d7d42, HEDGE = 0x36552c, SOIL = 0x4c4034;

  // ======== geometry, gathered by material ========
  const B = {}, tint = new THREE.Color();
  /* One flat polygon, fanned from its first corner and turned to face n; uv in tiles */
  const poly = (m, pts, n, hex, uv, f = 1) => {
    const q = (B[m] ??= { p: [], n: [], t: [], c: [] }); tint.setHex(hex).multiplyScalar(f);
    const [a, b, c] = pts, ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], bx = c[0] - a[0], by = c[1] - a[1], bz = c[2] - a[2];
    const flip = (ay * bz - az * by) * n[0] + (az * bx - ax * bz) * n[1] + (ax * by - ay * bx) * n[2] < 0;
    const l = Math.hypot(...n);
    for (let i = 1; i < pts.length - 1; i++) for (const k of flip ? [0, i + 1, i] : [0, i, i + 1]) {
      q.p.push(...pts[k]); q.n.push(n[0] / l, n[1] / l, n[2] / l); q.t.push(...(uv ? uv(pts[k]) : [0, 0])); q.c.push(tint.r, tint.g, tint.b);
    }
  };
  const flat = (m, pts, y, hex, f) => poly(m, pts.map(([u, v]) => [u, y, v]), [0, 1, 0], hex, ([u, , v]) => [u / 12, v / 12], f);
  /* A box between two heights over any four-cornered plan; no bottom */
  const prism = (m, plan, y0, y1, hex, f) => {
    let area = 0; plan.forEach(([u, v], i) => { const [a, b] = plan[(i + 1) % plan.length]; area += u * b - a * v; });
    const ring = area > 0 ? plan : [...plan].reverse();             // (clockwise seen from above)
    ring.forEach((p, i) => { const r = ring[(i + 1) % ring.length], dx = r[0] - p[0], dz = r[1] - p[1];
      poly(m, [[p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]]], [dz, 0, -dx], hex, ([u, y, v]) => [(Math.abs(dx) > Math.abs(dz) ? u : v) / 2.4, y / 2.4], f); });
    flat(m, ring, y1, hex, f);
  };
  const box = (m, u0, u1, v0, v1, y0, y1, hex, f) => prism(m, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], y0, y1, hex, f);
  const cyl = (m, u, v, r0, r1, y0, y1, hex, n = 12) => {
    const at = (i, r, y) => [u + r * Math.cos((2 * Math.PI * i) / n), y, v + r * Math.sin((2 * Math.PI * i) / n)];
    for (let i = 0; i < n; i++) poly(m, [at(i, r0, y0), at(i + 1, r0, y0), at(i + 1, r1, y1), at(i, r1, y1)], [Math.cos((2 * Math.PI * (i + 0.5)) / n), 0, Math.sin((2 * Math.PI * (i + 0.5)) / n)], hex);
    poly(m, Array.from({ length: n }, (_, i) => at(i, r1, y1)), [0, 1, 0], hex);
  };
  /* A strip along an open line of points, mitered at its corners: "out" to the left of travel (outside), "inn" to the right */
  const strip = (m, line, out, inn, y0, y1, hex, closed = false) => {
    const N = line.length, dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const miter = line.map((p, i) => {
      const a = i || closed ? dir(line[(i + N - 1) % N], p) : null, b = i < N - 1 || closed ? dir(p, line[(i + 1) % N]) : null, d0 = a ?? b, d1 = b ?? a;
      const n0 = [d0[1], -d0[0]], n1 = [d1[1], -d1[0]], k = 1 + n0[0] * n1[0] + n0[1] * n1[1]; return [(n0[0] + n1[0]) / k, (n0[1] + n1[1]) / k];
    });
    const off = (i, w) => [line[i][0] + miter[i][0] * w, line[i][1] + miter[i][1] * w];
    for (let i = 0; i < N - (closed ? 0 : 1); i++) {
      const j = (i + 1) % N, d = dir(line[i], line[j]), n = [d[1], 0, -d[0]], [a, b, c, e] = [off(i, out), off(j, out), off(j, -inn), off(i, -inn)];
      const side = (p, r, nn) => poly(m, [[p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]]], nn, hex);
      side(a, b, n); side(e, c, [-n[0], 0, -n[2]]);
      poly(m, [a, b, c, e].map(([u, v]) => [u, y1, v]), [0, 1, 0], hex); poly(m, [a, b, c, e].map(([u, v]) => [u, y0, v]), [0, -1, 0], hex);
    }
    if (!closed) for (const [i, s] of [[0, -1], [N - 1, 1]]) {      // the two ends
      const p = off(i, out), r = off(i, -inn), d = i ? dir(line[i - 1], line[i]) : dir(line[0], line[1]);
      poly(m, [[p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]]], [d[0] * s, 0, d[1] * s], hex);
    }
  };

  /*
   * One straight brick wall from a to b (outside to the left of travel), y0 to y1, with real openings cut through it.
   * An opening is { s0, s1: meters along the wall; y0, y1; kind: "window", "door" or "blind"; cols, rows: its panes; frame: a color }.
   */
  const wall = (a, b, y0, y1, openings = [], shade = 1) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [d[1], 0, -d[0]];
    const at = (s, y, depth = 0) => [a[0] + d[0] * s - n[0] * depth, y, a[1] + d[1] * s - n[2] * depth];
    const uv = ([u, y, v]) => [((u - a[0]) * d[0] + (v - a[1]) * d[1]) / 2.4, y / 2.4];
    const cuts = (k0, k1, lo, hi) => [...new Set([lo, hi, ...openings.flatMap((o) => [o[k0], o[k1]])])].sort((p, q) => p - q);
    const S = cuts("s0", "s1", 0, len), Y = cuts("y0", "y1", y0, y1);
    for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < Y.length - 1; j++) {
      const s = (S[i] + S[i + 1]) / 2, y = (Y[j] + Y[j + 1]) / 2;
      if (openings.some((o) => s > o.s0 && s < o.s1 && y > o.y0 && y < o.y1)) continue;
      poly("brick", [at(S[i], Y[j]), at(S[i + 1], Y[j]), at(S[i + 1], Y[j + 1]), at(S[i], Y[j + 1])], n, BLACK, uv, shade);
    }
    // a bar standing on the wall's plane or behind it, front and four edges
    const bar = (m, s0, s1, h0, h1, front, back, hex) => {
      poly(m, [at(s0, h0, front), at(s1, h0, front), at(s1, h1, front), at(s0, h1, front)], n, hex);
      poly(m, [at(s0, h1, front), at(s1, h1, front), at(s1, h1, back), at(s0, h1, back)], [0, 1, 0], hex);
      poly(m, [at(s0, h0, front), at(s1, h0, front), at(s1, h0, back), at(s0, h0, back)], [0, -1, 0], hex);
      poly(m, [at(s0, h0, front), at(s0, h1, front), at(s0, h1, back), at(s0, h0, back)], [-d[0], 0, -d[1]], hex);
      poly(m, [at(s1, h0, front), at(s1, h1, front), at(s1, h1, back), at(s1, h0, back)], [d[0], 0, d[1]], hex);
    };
    for (const o of openings) {
      const deep = o.kind === "blind" ? 0.14 : 0.3, jamb = (p, nn) => poly("brick", p, nn, BLACK, uv, shade * 0.9);
      jamb([at(o.s0, o.y0), at(o.s0, o.y1), at(o.s0, o.y1, deep), at(o.s0, o.y0, deep)], [d[0], 0, d[1]]);
      jamb([at(o.s1, o.y0), at(o.s1, o.y1), at(o.s1, o.y1, deep), at(o.s1, o.y0, deep)], [-d[0], 0, -d[1]]);
      jamb([at(o.s0, o.y1), at(o.s1, o.y1), at(o.s1, o.y1, deep), at(o.s0, o.y1, deep)], [0, -1, 0]);
      jamb([at(o.s0, o.y0), at(o.s1, o.y0), at(o.s1, o.y0, deep), at(o.s0, o.y0, deep)], [0, 1, 0]);
      const back = [at(o.s0, o.y0, deep), at(o.s1, o.y0, deep), at(o.s1, o.y1, deep), at(o.s0, o.y1, deep)];
      if (o.kind === "blind") {
        poly("brick", back, n, BLACK, uv, shade * 0.94);
        bar("brick", o.s0 - 0.1, o.s1 + 0.1, o.y1 + 0.02, o.y1 + 0.2, -0.07, 0, BLACK);            // the projecting course over it
        continue;
      }
      const fr = o.frame ?? FRAME, w = o.s1 - o.s0, h = o.y1 - o.y0, F = 0.07, front = deep - 0.1;
      poly(o.kind === "door" && !o.glazed ? "paint" : "glass", back, n, o.kind === "door" && !o.glazed ? (o.color ?? GREEN) : GLASS, null, 0.85 + rnd() * 0.3);
      bar("paint", o.s0, o.s0 + F, o.y0, o.y1, front, deep, fr); bar("paint", o.s1 - F, o.s1, o.y0, o.y1, front, deep, fr);
      bar("paint", o.s0 + F, o.s1 - F, o.y1 - F, o.y1, front, deep, fr); bar("paint", o.s0 + F, o.s1 - F, o.y0, o.y0 + F, front, deep, fr);
      for (let i = 1; i < (o.cols ?? 1); i++) bar("paint", o.s0 + (w * i) / o.cols - 0.02, o.s0 + (w * i) / o.cols + 0.02, o.y0 + F, o.y1 - F, front + 0.02, deep, fr);
      for (let j = 1; j < (o.rows ?? 1); j++) bar("paint", o.s0 + F, o.s1 - F, o.y0 + (h * j) / o.rows - 0.02, o.y0 + (h * j) / o.rows + 0.02, front + 0.035, deep, fr);
      if (o.kind === "window") bar("paint", o.s0 - 0.08, o.s1 + 0.08, o.y0 - 0.14, o.y0 - 0.02, -0.1, 0, DARKFRAME);   // the sill
    }
  };
  const win = (s, w, y0, y1, cols, rows, more = {}) => ({ kind: "window", s0: s - w / 2, s1: s + w / 2, y0, y1, cols, rows, ...more });
  const blind = (s, w, y0, y1) => ({ kind: "blind", s0: s - w / 2, s1: s + w / 2, y0, y1 });
  const door = (s, w, y1, more = {}) => ({ kind: "door", s0: s - w / 2, s1: s + w / 2, y0: 0.18, y1, ...more });

  // ======== the front wing on Delaware Pl ========
  const F = FRONT_PLAN, TALL = [1.25, 4.6, 3, 5];
  // the west wall, south to north, from the 2008 photograph (s runs north from v = -3.3)
  wall(F[0], F[1], 0, FRONT, [win(2.45, 2.4, 1.25, 4.65, 3, 5), win(6.7, 0.95, 1.95, 3.4, 2, 3), win(8.7, 1.35, 1.25, 4.2, 2, 5), door(11.2, 1.05, 2.1, { glazed: true, frame: DARKFRAME })]);
  wall(F[1], F[2], 0, FRONT, [win(1.9, 1.6, ...TALL)]);
  wall(F[2], F[3], 0, FRONT);
  // the middle: three tall windows each side of the entrance bay (assumed)
  wall(F[3], F[4], 0, FRONT, [win(1.6, 1.5, ...TALL), win(4.05, 1.5, ...TALL), door(6.8, 1.9, 2.75, { cols: 2, frame: DARKFRAME }), win(9.5, 1.5, ...TALL), win(11.95, 1.5, ...TALL)]);
  wall(F[4], F[5], 0, FRONT);
  wall(F[5], F[6], 0, FRONT, [win(1.8, 1.6, ...TALL)]);
  wall(F[6], F[7], 0, FRONT);
  wall(F[7], F[8], 0, FRONT, [win(2.2, 1.5, ...TALL), win(5.55, 1.5, ...TALL), win(8.9, 1.5, ...TALL)]);
  // Mies van der Rohe Way: the pavilion's side (assumed)
  wall(F[8], F[9], 0, FRONT, [win(2.4, 1.5, ...TALL), win(6.2, 1.5, ...TALL)]);
  flat("roof", [F[0], F[1], F[2], [3.35, -15.3], F[5], F[6], [6.95, -7], [7.26, -7], [7.26, -3.3]], FRONT - DROP, WHITE);
  flat("roof", [[-10.2, -15.3], [-10.2, N_V], [3.35, N_V], [3.35, -15.3]], FRONT - DROP, WHITE);
  flat("roof", [[6.95, -15.8], [18.05, -15.8], [18.05, -7], [6.95, -7]], FRONT - DROP, WHITE);
  strip("paint", F, 0.1, 0.18, FRONT - 0.2, FRONT, GREEN);
  strip("paint", F.slice(1), 0.06, 0, 5.05, 5.2, GREEN);            // a thin green band over the windows (assumed)
  // the plinth along Delaware, open at the entrance (assumed; the west wall has none in the photograph)
  strip("brick", [F[1], F[2], F[3], [-4.95, N_V]], 0.08, 0, 0, 0.55, BLACK); strip("brick", [[-2.25, N_V], ...F.slice(4, 9)], 0.08, 0, 0, 0.55, BLACK);

  // ======== the ballroom block: straight west and east walls, bowed north and south walls ========
  const H = HALL_PLAN;
  // the west wall (s runs north from v = 8.3): four tall panels between piers, the windows inside three of them
  wall(H[0], H[1], 0, HALL, [win(4.6, 1.25, 1.1, 4.0, 2, 4), win(6.8, 1.45, 1.1, 4.6, 2, 5), win(9.1, 1.3, 1.1, 4.1, 2, 4), blind(2.5, 1.45, 5.0, 7.8), blind(4.6, 1.75, 5.0, 7.8), blind(6.8, 1.75, 5.0, 7.8), blind(9.1, 1.75, 5.0, 7.8), blind(10.95, 0.9, 5.0, 7.8)]);
  // the walls over the front wing: blind panels, from the photograph; the rest assumed alike
  const low = FRONT - DROP - 0.4;
  wall(H[1], H[2], low, HALL, [blind(1.45, 1.8, 6.9, 8.3)]);
  for (let i = 2; i < 18; i++) wall(H[i], H[i + 1], low, HALL, i % 4 === 3 || i % 4 === 0 ? [{ kind: "blind", s0: i % 4 === 3 ? 0.15 : 0, s1: Math.hypot(H[i + 1][0] - H[i][0], H[i + 1][1] - H[i][1]) - (i % 4 === 3 ? 0 : 0.15), y0: 6.9, y1: 8.3 }].map((o) => ({ ...o, s0: o.s0 + 0.001, s1: o.s1 - 0.001 })) : []);
  const NE = H.findIndex(([u, v]) => u === 7.26 && v < 0);
  wall(H[NE - 1], H[NE], low, HALL, [blind(1.4, 1.8, 6.9, 8.3)]);
  wall(H[NE], H[NE + 1], low, HALL, [blind(2.6, 2.2, 7.0, 8.3), blind(5.8, 2.2, 7.0, 8.3), blind(9.0, 2.2, 7.0, 8.3)]);
  for (let i = NE + 1; i < H.length; i++) wall(H[i], H[(i + 1) % H.length], SW - DROP - 0.4, HALL);
  flat("roof", H, HALL - DROP + 0.1, WHITE);
  strip("paint", H, 0.1, 0.18, HALL - 0.17, HALL, GREEN, true);
  for (const u of [-11.4, 4.75]) cyl("paint", u, -3.52, 0.07, 0.07, FRONT - DROP, HALL - 0.2, GREEN, 6);     // the downspouts

  // ======== the south-west wing ========
  const W = [[-14, 6.13], [-16.55, 6.13], [-16.55, 17.35], [7.2, 17.35], [7.2, 11.3]];
  wall(W[1], W[0], 0, SW, [door(1.15, 1.5, 2.6, { color: 0x2f3233, frame: DARKFRAME })]);
  wall(W[2], W[1], 0, SW, [win(3.1, 1.0, 3.0, 4.0, 2, 2)]);
  wall(W[3], W[2], 0, SW, [door(3.2, 1.8, 2.5, { color: 0x2f3233, frame: DARKFRAME }), blind(7.4, 2.2, 1.2, 4.4), blind(11.6, 2.2, 1.2, 4.4), blind(15.8, 2.2, 1.2, 4.4), win(20.4, 1.0, 1.6, 3.0, 2, 3)]);
  wall(W[4], W[3], DECK - 0.7, SW);
  flat("roof", [[-14, 6.13], [7.26, 6.13], [7.26, 11.3], [7.2, 11.3], W[3], W[2], W[1]], SW - DROP, WHITE);
  strip("paint", [W[4], W[3], W[2], W[1], W[0]], 0.1, 0.18, SW - 0.2, SW, GREEN);

  // ======== the service wing and the equipment deck on Mies van der Rohe Way (heights and openings assumed) ========
  const M = [[7.3, -7], [18.05, -7], [18.05, 11.3], [7.3, 11.3]];
  wall(M[0], M[1], FRONT - DROP - 0.3, EAST);
  wall(M[1], M[2], 0, EAST, [win(2.2, 1.2, 1.7, 4.2, 2, 4), win(5.3, 1.2, 1.7, 4.2, 2, 4), blind(8.4, 1.6, 1.4, 4.4), win(11.5, 1.2, 1.7, 4.2, 2, 4), door(15.4, 1.3, 2.4, { color: 0x2f3233, frame: DARKFRAME })]);
  wall(M[2], M[3], DECK - 0.7, EAST);
  wall(M[3], [7.3, 8.3], SW - DROP - 0.3, EAST);
  wall([7.3, -3.35], M[0], FRONT - DROP - 0.3, EAST);
  flat("roof", M, EAST - DROP, WHITE);
  strip("paint", [[7.3, -3.35], ...M, [7.3, 8.3]], 0.1, 0.18, EAST - 0.2, EAST, GREEN);
  const D = [[18.05, 11.3], [18.3, 11.3], [18.3, 17.05], [7.2, 17.05]];
  wall(D[0], D[1], 0, DECK);
  wall(D[1], D[2], 0, DECK, [door(2.9, 3.0, 2.9, { color: 0x2f3233, frame: DARKFRAME, rows: 5 })]);
  wall(D[2], D[3], 0, DECK, [door(2.2, 1.2, 2.3, { color: 0x2f3233, frame: DARKFRAME })]);
  flat("roof", [[7.2, 11.3], ...D.slice(1)], DECK - DROP, WHITE, 0.9);
  strip("paint", [[18.3, 11.4], ...D.slice(2)], 0.1, 0.18, DECK - 0.2, DECK, GREEN);

  // ======== on the roofs: places from the 2025 orthophoto, heights from shadows or assumed ========
  const fTop = FRONT - DROP, hTop = HALL - DROP + 0.1, sTop = SW - DROP, eTop = EAST - DROP, dTop = DECK - DROP;
  /* A pyramid skylight on a curb */
  const skylight = (u, v, w, y) => {
    const h = w / 2, r = h - 0.1; box("paint", u - h, u + h, v - h, v + h, y, y + 0.38, SILVER);
    const c = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([a, b]) => [u + a, y + 0.44, v + b]), top = [u, y + 1.0, v];
    c.forEach((p, i) => { const q = c[(i + 1) % 4], n = [p[0] + q[0] - 2 * u, 1.6, p[2] + q[2] - 2 * v]; poly("glass", [p, q, top], n, 0xc3ccce, null, 0.92 + 0.05 * i); });
    c.forEach((p) => { const e = 0.05, d = [p[0] - u, p[2] - v], l = Math.hypot(...d), o = [(-d[1] / l) * e, (d[0] / l) * e];            // the ribs on the four hips
      poly("metal", [[p[0] + o[0], p[1] + 0.06, p[2] + o[1]], [p[0] - o[0], p[1] + 0.06, p[2] - o[1]], [u - o[0], top[1] + 0.06, v - o[1]], [u + o[0], top[1] + 0.06, v + o[1]]], [d[0], l * 2, d[1]], 0xe6e8e6); });
  };
  skylight(-7.5, 2.7, 2.3, hTop); skylight(0.8, 2.45, 2.3, hTop); skylight(-7.35, 14.2, 2.5, sTop);
  // the chimneys: the tall one at the hall's south-east shoulder, its short twin, and the one on the south wall
  box("brick", 4.35, 6.05, 7.6, 9.3, sTop, HALL + 3.6, 0x8d7d6b); box("paint", 4.2, 6.2, 7.45, 9.45, HALL + 3.6, HALL + 3.85, 0xa59a88); cyl("paint", 5.2, 8.45, 0.32, 0.28, HALL + 3.85, HALL + 4.4, 0x6e5646, 8);
  box("brick", -12.4, -11.2, 7.85, 9.05, sTop, HALL + 0.7, 0x8d7d6b); box("paint", -12.5, -11.1, 7.75, 9.15, HALL + 0.7, HALL + 0.88, 0xa59a88);
  box("brick", -1.75, 0.35, 16.0, 17.05, sTop, SW + 0.9, TAN); box("paint", -1.85, 0.45, 15.9, 17.15, SW + 0.9, SW + 1.05, 0x9b826a);
  /* A run of insulated duct with rusty joints, along u or v, on short legs */
  const duct = (u0, u1, v0, v1, y, h = 0.5) => {
    box("metal", u0, u1, v0, v1, y + 0.2, y + 0.2 + h, SILVER);
    const along = u1 - u0 > v1 - v0, L = along ? u1 - u0 : v1 - v0, n = Math.max(1, Math.round(L / 1.1)), e = 0.06;
    for (let i = 0; i < n; i++) { const s = (along ? u0 : v0) + ((i + 0.5) * L) / n;
      along ? box("paint", s - 0.06, s + 0.06, v0 - e, v1 + e, y + 0.02, y + 0.2 + h + e, RUST) : box("paint", u0 - e, u1 + e, s - 0.06, s + 0.06, y + 0.02, y + 0.2 + h + e, RUST); }
  };
  /* A packaged unit or condenser on a sleeper, its fans on top */
  const unit = (u, v, w, d, h, y, fans = 1, hex = 0xc9cbc6) => {
    box("paint", u - w / 2 - 0.08, u + w / 2 + 0.08, v - d / 2 - 0.08, v + d / 2 + 0.08, y, y + 0.16, 0x6d6e6a); box("metal", u - w / 2, u + w / 2, v - d / 2, v + d / 2, y + 0.16, y + h, hex);
    for (let i = 0; i < fans; i++) { const s = ((i + 0.5) / fans - 0.5) * Math.max(w, d), a = w >= d ? [u + s, v] : [u, v + s], r = Math.min(w, d, Math.max(w, d) / fans) * 0.38;
      cyl("paint", a[0], a[1], r, r, y + h, y + h + 0.08, 0x3a3d3e, 12); cyl("metal", a[0], a[1], r * 0.3, r * 0.3, y + h + 0.08, y + h + 0.14, SILVER, 8); }
  };
  // the front wing's east end
  unit(9.0, -11.9, 1.3, 2.0, 1.1, fTop, 0); duct(9.75, 10.35, -13.4, -10.2, fTop); duct(8.3, 9.69, -13.6, -13.0, fTop); duct(10.41, 14.4, -11.9, -11.1, fTop); duct(13.6, 14.4, -11.04, -9.9, fTop); duct(10.41, 13.54, -10.4, -9.9, fTop);
  unit(10.6, -8.75, 2.6, 1.6, 1.3, fTop, 2); duct(12.0, 12.6, -9.7, -8.0, fTop);
  // the service wing: raised old skylight curbs under membrane, the ladder of ducts, the unit
  box("roof", 10.5, 14.0, -1.6, 1.7, eTop, eTop + 0.55, WHITE, 0.95); box("roof", 10.5, 14.0, 2.3, 5.7, eTop, eTop + 0.55, WHITE, 0.95);
  duct(9.0, 9.6, -0.9, 5.4, eTop); duct(9.66, 13.9, 6.0, 6.45, eTop); duct(14.25, 14.75, -2.6, 6.45, eTop); duct(14.81, 17.0, -3.2, -2.75, eTop); duct(14.81, 17.5, 1.85, 2.2, eTop, 0.35); duct(14.81, 17.0, 4.6, 5.0, eTop, 0.35); duct(17.06, 17.5, 4.6, 6.6, eTop, 0.35);
  unit(13.7, 7.35, 2.0, 1.2, 1.1, eTop, 1);
  // the deck: four condensers, a duct, two units
  for (const [u, v] of [[8.35, 12.9], [10.0, 12.9], [8.35, 14.6], [10.0, 14.6]]) unit(u, v, 1.1, 1.1, 1.2, dTop);
  duct(12.0, 12.7, 12.2, 15.8, dTop); duct(12.76, 13.9, 13.8, 14.4, dTop); unit(14.8, 14.1, 1.5, 1.7, 1.5, dTop, 1); unit(13.2, 16.4, 2.2, 0.6, 1.0, dTop, 0);
  box("paint", 15.75, 15.95, 11.3, 16.7, dTop, dTop + 0.3, 0x59605d);
  // vents, hatches and boxes
  for (const [u, v] of [[-9.25, -8.4], [2.05, -8.65]]) { box("paint", u - 0.42, u + 0.42, v - 0.42, v + 0.42, fTop, fTop + 0.7, 0x8a867c); box("metal", u - 0.52, u + 0.52, v - 0.52, v + 0.52, fTop + 0.76, fTop + 0.9, 0xa9a59a); box("paint", u - 0.3, u + 0.3, v - 0.3, v + 0.3, fTop + 0.7, fTop + 0.76, 0x55524b); }
  cyl("metal", -14.6, 16.1, 0.55, 0.55, sTop, sTop + 0.7, 0xe3e4e0, 16); cyl("metal", -14.6, 16.1, 0.7, 0.2, sTop + 0.76, sTop + 1.0, 0xe3e4e0, 16);
  box("metal", -15.6, -14.7, 13.1, 15.2, sTop, sTop + 0.6, 0xe6e7e3); box("metal", -11.85, -11.35, 14.1, 15.5, sTop, sTop + 0.75, 0xa9adac); box("paint", -14.6, -13.7, 9.0, 9.7, sTop, sTop + 0.6, TAN);
  for (const [u, v, y] of [[-10.7, -14.2, fTop], [3.8, -13.5, fTop], [5.9, -12.4, fTop], [4.0, 12.3, sTop], [-9.7, 12.2, sTop], [16.2, -5, eTop], [11, 9.6, eTop]]) cyl("metal", u, v, 0.1, 0.1, y, y + 0.55, 0x77797a, 8);

  // ======== the entrance: a bowed porch and the green barrel canopy out to the sidewalk ========
  const EU = -3.7, A0 = -21.55, A1 = -17.15, R = 2.25, EAVE = 2.45, RISE = 0.95;
  const porch = bow(EU - 1.9, EU + 1.9, N_V - 0.08, -1.35, 10);
  porch.slice(0, -1).forEach((p, i) => { const r = porch[i + 1], n = [r[1] - p[1], 0, p[0] - r[0]];
    if (i < 3 || i > 6) { poly("glass", [[p[0], 0.9, p[1]], [r[0], 0.9, r[1]], [r[0], 2.75, r[1]], [p[0], 2.75, p[1]]], n, GLASS); poly("paint", [[p[0], 0, p[1]], [r[0], 0, r[1]], [r[0], 0.9, r[1]], [p[0], 0.9, p[1]]], n, 0x2c4a41); }
    else poly("paint", [[p[0], 2.45, p[1]], [r[0], 2.45, r[1]], [r[0], 2.75, r[1]], [p[0], 2.75, p[1]]], n, 0x2c4a41); });
  [0, 3, 7, 10].forEach((i) => cyl("paint", porch[i][0], porch[i][1], 0.08, 0.08, 0, 2.75, FRAME, 8));
  strip("paint", porch, 0.16, 0.1, 2.75, 3.0, GREEN);
  porch.slice(0, -1).forEach((p, i) => { const r = porch[i + 1], m = [EU, 3.65, N_V - 0.07]; poly("metal", [[p[0], 3.0, p[1]], [r[0], 3.0, r[1]], m], [(p[0] + r[0]) / 2 - EU, 1.7, -1], 0xb8bfba, null, i % 2 ? 0.94 : 1.04); });
  // the canopy's vault, 14 ribs of cloth, inside and out, its two scalloped ends left open as arches
  const arc = Array.from({ length: 15 }, (_, i) => { const t = Math.PI * (1 - i / 14); return [EU + R * Math.cos(t), EAVE + RISE * Math.sin(t)]; });
  for (let i = 0; i < 14; i++) {
    const [p, q] = [arc[i], arc[i + 1]], n = [-(q[1] - p[1]), q[0] - p[0], 0], f = i % 2 ? 0.93 : 1.05, dn = Math.hypot(...n), o = [(n[0] / dn) * 0.07, (n[1] / dn) * 0.07];
    poly("paint", [[p[0], p[1], A0], [q[0], q[1], A0], [q[0], q[1], A1], [p[0], p[1], A1]], n, CANOPY, null, f);
    poly("paint", [[p[0] - o[0], p[1] - o[1], A0], [q[0] - o[0], q[1] - o[1], A0], [q[0] - o[0], q[1] - o[1], A1], [p[0] - o[0], p[1] - o[1], A1]], n.map((c) => -c), 0x2b5349);
    for (const [v, s] of [[A0, -1], [A1, 1]]) poly("paint", [[p[0], p[1], v], [q[0], q[1], v], [q[0], EAVE - 0.3, v], [p[0], EAVE - 0.3, v]], [0, 0, s], CANOPY, null, 0.82);
  }
  for (const s of [-1, 1]) {
    const u = EU + s * R; poly("paint", [[u, EAVE - 0.3, A0], [u, EAVE - 0.3, A1], [u, EAVE, A1], [u, EAVE, A0]], [s, 0, 0], CANOPY, null, 0.9);
    for (const v of [A0 + 0.3, A1 - 0.3]) cyl("metal", EU + s * (R - 0.15), v, 0.05, 0.05, 0.1, EAVE + 0.05, 0x24282a, 8);
  }

  // ======== the lot: walk, garden, fence, planting ========
  const G = [-14.05, 18.05, -20.85, -15.9];                          // the garden: west, east, north, south
  flat("ground", [[-19.3, -20.85], [-19.3, 17.2], [-16.45, 20.4], [18.3, 20.4], [18.3, 17.05], [-14.0, 17.05], [-14, -20.85]], 0.05, 0x9c9a92);
  flat("ground", [[-14.05, -23.0], [21.6, -23.0], [21.6, -20.85], [-14.05, -20.85]], 0.05, CONC);
  flat("ground", [[18.05, -20.85], [21.6, -20.85], [21.6, 17.05], [18.3, 17.05], [18.3, 11.3], [18.05, 11.3]], 0.05, CONC);
  flat("ground", [[G[0], G[2]], [G[1], G[2]], [G[1], -15.2], [G[0], -15.2]], 0.12, 0x3f4a30);
  box("ground", EU - 1.9, EU + 1.9, -20.8, -15.7, 0, 0.18, 0xa9a598);                                 // the walk under the canopy
  for (const [a, b] of [[-13.6, -6.3], [-1.1, 5.4], [6.0, 17.6]]) { box("ground", a, b, -20.2, -18.0, 0, 0.2, LAWN); box("ground", a, b, -16.9, -16.3, 0, 0.75, HEDGE, 0.8); }
  const shrubs = [];
  for (const [u, v] of [[-9.2, -19.35], [-7.5, -19.35], [0.35, -19.4], [1.95, -19.6]]) {               // the square beds, edged in box
    box("ground", u - 0.55, u + 0.55, v - 0.55, v + 0.55, 0, 0.3, SOIL);
    strip("ground", [[u - 0.6, v - 0.6], [u + 0.6, v - 0.6], [u + 0.6, v + 0.6], [u - 0.6, v + 0.6]], 0.16, 0, 0, 0.42, HEDGE, true);
    for (const [a, b] of [[-0.25, -0.2], [0.25, 0.15], [-0.1, 0.3]]) shrubs.push([u + a, 0.42, v + b, 0.2, 0.9, 0x6d8f4a]);
  }
  // the fence: thin black pickets and rails on a curb, open at the canopy (assumed)
  for (const line of [[[G[0], -15.45], [G[0], G[2]], [EU - R - 0.1, G[2]]], [[EU + R + 0.1, G[2]], [G[1], G[2]], [G[1], -15.95]]]) {
    strip("ground", line, 0.1, 0.1, 0, 0.3, 0x55585a); for (const y of [0.42, 1.32]) strip("metal", line, 0.03, 0.03, y, y + 0.06, 0x1f2224);
    for (let i = 0; i < line.length - 1; i++) { const [a, b] = [line[i], line[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.42);
      for (let k = 0; k <= n; k++) { const u = a[0] + ((b[0] - a[0]) * k) / n, v = a[1] + ((b[1] - a[1]) * k) / n, w = k % 6 ? 0.018 : 0.045; box("metal", u - w, u + w, v - w, v + w, 0.3, k % 6 ? 1.46 : 1.6, 0x1f2224); } }
  }
  // the clipped trees in the garden and the street trees on Mies van der Rohe Way: [u, v, crown radius, crown center height, color]
  const TREES = [[-11.65, -18.75, 1.85, 3.1, 0x7ba13f], [4.75, -18.9, 1.8, 3.1, 0x7ba13f], [8.75, -19.05, 1.15, 2.3, 0x7f9f45], [12.3, -19.05, 1.15, 2.3, 0x6f9440], [16.05, -19.05, 1.15, 2.3, 0x6f9440]];
  const STREET = [[20.9, -8.4, 1.7, 5.0, 0x557a3a], [20.9, -3.4, 1.5, 4.7, 0x5d8240], [20.9, 4.0, 2.1, 5.4, 0x52763a], [20.9, 8.7, 1.8, 5.0, 0x5a7d3c]];
  for (const [u, v, r, y] of [...TREES, ...STREET]) cyl("ground", u, v, 0.13, 0.09, 0.05, y, 0x5b4c3d, 7);
  for (const [u, v] of STREET) box("ground", u - 0.65, u + 0.65, v - 0.65, v + 0.65, 0, 0.1, SOIL);
  for (const [u, v, r, y, hex] of TREES) shrubs.push([u, y, v, r, 0.95, hex]);                         // clipped round: one ball each
  for (const [u, v, r, y, hex] of STREET) for (let i = 0; i < 6; i++) { const t = i * 1.05 + rnd(), q = i ? r * 0.5 : 0; shrubs.push([u + q * Math.cos(t), y + (i ? (rnd() - 0.4) * r * 0.7 : r * 0.35), v + q * Math.sin(t), r * (0.55 + rnd() * 0.12), 0.95, hex]); }
  // the row of wooden covers behind the south wall (Cook County 2025)
  for (let i = 0; i < 5; i++) box("ground", -13.9 + i * 4.35, -9.7 + i * 4.35, 17.95, 19.95, 0, 0.28, 0x9a8d78, i % 2 ? 0.94 : 1.03);

  // ======== one mesh a material, and one for the leaves ========
  let triangles = 0;
  for (const [k, q] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(q.c, 3));
    const mesh = new THREE.Mesh(geo, MAT[k]); mesh.name = "casino-club-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh); triangles += q.p.length / 9;
  }
  const ball = new THREE.IcosahedronGeometry(1, 2), leaf = new THREE.InstancedMesh(ball, new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), shrubs.length);
  const m4 = new THREE.Matrix4(), qn = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  shrubs.forEach(([u, y, v, r, ry, hex], i) => { qn.setFromAxisAngle(up, i * 1.7); m4.compose(new THREE.Vector3(u, y, v), qn, new THREE.Vector3(r, r * ry, r)); leaf.setMatrixAt(i, m4); leaf.setColorAt(i, tint.setHex(hex)); });
  leaf.computeBoundingSphere(); leaf.name = "casino-club-leaves"; leaf.castShadow = leaf.receiveShadow = true; g.add(leaf); triangles += (shrubs.length * ball.attributes.position.count) / 3;
  g.userData = { triangles, drawCalls: g.children.length };
  return g;
}
