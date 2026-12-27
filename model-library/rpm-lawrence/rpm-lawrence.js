// CTA's rebuilt Lawrence Red Line station, 4800 north at 1200 west, Uptown, Chicago: opened July 20, 2025 with Argyle, Berwyn and
// Bryn Mawr. The island platform and its canopy bridge W. Lawrence Ave; the stationhouse stands on the north side, an exit-only
// house on the south side. Built on model-library/rpm-kit (its dimensions and their status: rpm-kit/DIMENSIONS.md).
//
// Measured: platform and canopy ends, elevator roof, roof unit, curbs of Lawrence Ave (2025 county aerial); piers and the main house's
//   outline (CTA's plan board 1, within 2 m); the south exit's stairs (OpenStreetMap).
// Scaled from CTA's renderings, good to 10-15%: both fronts, the light ceiling, screens, floodlights, bins.
// Assumed: heights of the line (the kit's), the south exit's size behind its front, how its stairs join, stairs and escalator
//   widths, the sides and backs of both houses, the lobby, people. All listed in rpm-lawrence.md, with the sources.
// THE TALL BAY. The rendering scales to 8.1 m wide and 5.9 m high, over the girders' 5.0 m soffit. It stands between the girders:
//   their webs are 7.5 m apart at 5.9 m, so the bay is drawn 7.32 m wide, clear of the concrete by about 7 cm a side.
// The red-outlined white rectangles on CTA's renderings only mark possible places for later "neighborhood identifier" art: not drawn.
// Tom Torluemke's mosaic and art glass are seeded shapes in similar colors, never his images.
// 53,588 triangles, 32 materials (2026-12-26).
//
// Frame: kit metres until the end (x north along the line, z east of its axis, y up from the street), then turned to the map.

import { rpmKit, sectionFrame, crossDims, RPM_STATIONS } from "../rpm-kit/rpm-kit.js";

export const RPM_LAWRENCE_CENTRE = [-87.65847, 41.96935];
const KZ = 111070, C = 0.12;                                       // C: the sidewalks' and floors' height above the street
const NORTH = -21.0, SOUTH = -45.4, CURB_N = -26.5, CURB_S = -41.1;  // the two fronts and Lawrence Ave's curbs (kit x)
// the two houses' outlines, clockwise from above in kit [x, z]
const MAIN = [[-19.4, 5.33], [-19.4, 8.7], [-5, 8.7], [0, 5.3], [12.8, 5.3], [12.8, -8.9], [-19.4, -8.9], [-19.4, -5.33], [NORTH, -5.33], [NORTH, 5.33]];
const EXIT = [[-63.1, -3.95], [-55.2, -3.95], [-55.2, -8.8], [SOUTH, -8.8], [SOUTH, 8.8], [-55.2, 8.8], [-55.2, 3.95], [-63.1, 3.95]];

function toMap(origin) {                                           // kit [x, z] -> metres round origin [east, south]
  const f = sectionFrame("lawrence", origin), [e, n] = f.axis, [px, , pz] = f.position;
  return ([x, z]) => [+(px + x * e + z * n).toFixed(2), +(pz - x * n + z * e).toFixed(2)];
}
const ring = (pts, origin) => { const m = toMap(origin); return [...pts, pts[0]].flatMap(m); };
const EXTENT = () => { const [a, b] = sectionFrame("lawrence").range; return [[a - 0.2, -13.1], [b + 0.2, -13.1], [b + 0.2, 13.1], [a - 0.2, 13.1]]; };
export const RPM_LAWRENCE_BBOX = (() => {                          // west, south, east, north
  const p = EXTENT().map(toMap(RPM_LAWRENCE_CENTRE)), k = 111320 * Math.cos(RPM_LAWRENCE_CENTRE[1] * Math.PI / 180), E = p.map((q) => q[0]), S = p.map((q) => q[1]);
  return [RPM_LAWRENCE_CENTRE[0] + Math.min(...E) / k, RPM_LAWRENCE_CENTRE[1] - Math.max(...S) / KZ, RPM_LAWRENCE_CENTRE[0] + Math.max(...E) / k, RPM_LAWRENCE_CENTRE[1] - Math.min(...S) / KZ].map((v) => +v.toFixed(6));
})();
// The ground the model stands on: the line from end to end, as flat closed rings round origin
export function rpmLawrenceSite(origin = RPM_LAWRENCE_CENTRE) { const [a, b] = sectionFrame("lawrence").range; return [ring([[a, -10.8], [b, -10.8], [b, 10.8], [a, 10.8]], origin)]; }
export function rpmLawrenceBuildingFootprints(origin = RPM_LAWRENCE_CENTRE) { return [ring(MAIN, origin), ring(EXIT, origin)]; }

export function buildRpmLawrence({ THREE, origin = RPM_LAWRENCE_CENTRE, ground = false, people = true } = {}) {
  const K = rpmKit({ THREE }), { M, D, place, labels } = K, st = RPM_STATIONS.lawrence, c = crossDims("lawrence"), f = sectionFrame("lawrence", origin), S = new THREE.Group();
  const add = (g, x = 0, y = 0, z = 0, r = 0) => { S.add(place(g, x, y, z, r)); return g; };
  const asphalt = new THREE.MeshStandardMaterial({ name: "lawrence-asphalt", color: 0x5c5d5f, roughness: 0.95, side: THREE.DoubleSide }), yellow = new THREE.MeshStandardMaterial({ name: "lawrence-yellow", color: 0xd9a92e, roughness: 0.9, side: THREE.DoubleSide });
  const taupe = new THREE.MeshStandardMaterial({ name: "lawrence-taupe-metal", color: 0x8d857c, roughness: 0.6, side: THREE.DoubleSide });
  const slats = document.createElement("canvas"); slats.width = slats.height = 64; { const x = slats.getContext("2d"); x.fillStyle = "#77736d"; x.fillRect(0, 0, 64, 64); x.fillStyle = "#3a3835"; for (let i = 0; i < 4; i++) x.fillRect(0, i * 16, 64, 7); }
  const slatTex = new THREE.CanvasTexture(slats); slatTex.colorSpace = THREE.SRGBColorSpace; slatTex.anisotropy = 8; slatTex.wrapS = slatTex.wrapT = THREE.RepeatWrapping;
  const louver = new THREE.MeshStandardMaterial({ name: "lawrence-louver", map: slatTex, emissive: 0xffffff, emissiveMap: slatTex, emissiveIntensity: 0.12, roughness: 0.7, side: THREE.DoubleSide });
  // the light ceiling changes color: these are the ones in Steven Vance's photos of July 25, 2025
  const glow = [["red", "#f0321e"], ["orange", "#ff6a1f"], ["white", "#fbf1fb"], ["magenta", "#e06cf0"], ["warm", "#efeecb"]].map(([k, v]) => new THREE.MeshStandardMaterial({ name: "lawrence-light-" + k, color: v, emissive: v, emissiveIntensity: k === "warm" ? 0.45 : 0.75, side: THREE.DoubleSide }));
  const ident = (seed, w, h) => labels.art("lawrence-id-" + seed, { palette: ["#1a1712", "#f6e7a6", "#fff4c8", "#e9cf7a"], motif: "shards", seed, w, h });      // the lit art panels: shapes only
  const N = -Math.PI / 2, SX = Math.PI / 2;                        // N: a front that faces south, over the street; SX: one that faces north

  // ---- the line, platform and canopy ----
  S.add(K.section("lawrence", { ground }));
  const [pa, pb] = st.platform, pm = (pa + pb) / 2, [ca, cb] = st.canopy, cm = (ca + cb) / 2, EL = -9.2;
  const holes = [[7.8, 14.1, -1.8, -0.2, "x+"], [16.6, 24.4, 0.22, 1.7, "x+"], [EL - 1.75, EL + 1.75, -1.25, 1.25, "x+"], [-54.3, -48.2, -1.05, 1.05, "x+"]];
  const can = add(K.canopy({ name: "Lawrence", length: cb - ca, split: [[EL - 2.1, EL + 2.4], [7.4, 14.6], [16.2, 24.9], [-54.7, -47.8]].map((q) => q.map((v) => v - cm)), splitAt: 2.05, units: [70.5 - cm] }), cm, D.surface, 0);
  const cols = (can.userData.columns || []).map((x) => x + cm - pm);
  add(K.platform({ length: pb - pa, width: c.platformWidth, gap: c.gap, name: st.name, address: st.address, avoid: cols, openings: holes.map((h) => [h[0] - pm, h[1] - pm, h[2], h[3], h[4]]) }), pm, D.deck, 0);

  // ---- stairs, escalator and elevator from the main house ----
  const rise = D.surface - C;
  add(K.stairs({ rise, width: 1.55, walls: 2.8, cap: D.surface - 0.3 - C }), -3.8, C, -1.0);
  add(K.escalator({ rise, width: 0.9, walls: 2.6, cap: D.surface - 0.3 - C }), 5.5, C, 0.96);
  add(K.elevator({ rise, doors: ["x-", "x+"] }), EL, C, 0);

  // ---- walls: a run of panel wall from p to q, its face to the left of travel seen from above (z down the page) ----
  const wall = (p, q, h, o = {}) => { const dx = q[0] - p[0], dz = q[1] - p[1], w = Math.hypot(dx, dz); return add(K.panelWall({ width: w, height: h, ...o }), (p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(-dz, dx)); };
  const slab = (b, k, x0, x1, z0, z1, y0, y1, t = 2.4) => b.box(k, x0, x1, y0, y1, z0, z1, t);

  // ==== the main stationhouse ====
  const H = 4.2;
  wall([-19.4, -8.9], [-19.4, -5.33], H, { trim: true }); wall([-19.4, 5.33], [-19.4, 8.7], H, { trim: true });
  const vent = (x) => ({ x0: x - 1.1, x1: x + 1.1, y0: 2.6, y1: 3.5 }), door = (x) => ({ x0: x - 0.5, x1: x + 0.5, y0: 0.02, y1: 2.2 });
  wall([-19.4, 8.7], [-5, 8.7], H, { openings: [vent(-3), door(3.6)] }); wall([-5, 8.7], [0, 5.3], H); wall([0, 5.3], [12.8, 5.3], H, { openings: [vent(1), door(4.6)] });
  wall([12.8, 5.3], [12.8, -8.9], H); wall([12.8, -8.9], [-19.4, -8.9], H, { openings: [vent(-9), door(-4), vent(4), vent(9)] });
  wall([-5, 8.7], [2, 8.7], 1.5, { thickness: 0.25 });             // the low wall that carries the east side on, on CTA's plan
  { const b = K.builder("house");
    for (const [x, z] of [[-15.2, 8.52], [7.4, 5.12]]) { slab(b, M.ribbed, x - 1.1, x + 1.1, z - 0.05, z, 2.6, 3.5, 0.6); }
    slab(b, M.black, -9.1, -8.1, 8.47, 8.52, 0.02, 2.2); slab(b, M.black, 10.5, 11.5, 5.07, 5.12, 0.02, 2.2);
    for (const x of [5.7, -7.3, -12.3]) slab(b, M.ribbed, x - 1.1, x + 1.1, -8.72, -8.67, 2.6, 3.5, 0.6); slab(b, M.black, 0.2, 1.2, -8.72, -8.67, 0.02, 2.2);
    // the roof, in strips round the stairs, escalator and elevator
    const r0 = H - 0.34, r1 = H - 0.2; slab(b, M.roof, -19.1, 12.5, -8.6, -2.2, r0, r1); slab(b, M.roof, -19.1, 12.5, 2.2, 5.0, r0, r1); slab(b, M.roof, -19.1, -5.0, 5.0, 8.4, r0, r1); slab(b, M.roof, -16.6, -11.3, -2.2, 2.2, r0, r1); slab(b, M.roof, -7.1, -4.2, -2.2, 2.2, r0, r1);
    b.quad(M.roof, [-5, r1 - 0.01, 5.0], [-5, r1 - 0.01, 8.4], [-0.1, r1 - 0.01, 5.0], [-0.1, r1 - 0.01, 5.0]);
    // rooftop vents and a unit, in the slots beside the girders (assumed)
    for (const x of [-12, -2, 8]) slab(b, M.metal, x - 0.5, x + 0.5, -3.4, -2.6, r1, r1 + 0.5);
    // the lobby: terrazzo, white walls, a lit ceiling
    b.quad(M.terrazzo, [-20.75, C + 0.02, 3.6], [12.4, C + 0.02, 3.6], [12.4, C + 0.02, -3.6], [-20.75, C + 0.02, -3.6], 2);
    const PT = [D.panelW * 4, D.panelH * 8]; for (const z of [-3.6, 3.6]) { b.quad(M.soffitWhite, [-20.6, C, z], [-11, C, z], [-11, 3.62, z], [-20.6, 3.62, z]); b.quad(M.white, [-11, C, z], [12.4, C, z], [12.4, 3.62, z], [-11, 3.62, z], PT); }
    b.quad(M.white, [12.4, C, -3.6], [12.4, C, 3.6], [12.4, 3.62, 3.6], [12.4, 3.62, -3.6], PT);
    b.quad(M.soffitWhite, [-16.6, 3.62, -3.6], [-11.2, 3.62, -3.6], [-11.2, 3.62, 3.6], [-16.6, 3.62, 3.6]); for (const s of [-1, 1]) b.quad(M.soffitWhite, [-11.2, 3.62, s * 2.2], [12.4, 3.62, s * 2.2], [12.4, 3.62, s * 3.6], [-11.2, 3.62, s * 3.6]);
    b.quad(M.soffitWhite, [-16.6, 3.62, -3.5], [-16.6, 3.62, 3.5], [-16.6, 5.5, 3.5], [-16.6, 5.5, -3.5]);                       // the tall vestibule's back wall
    for (const x of [-15.2, -13.2]) for (const z of [-1.8, 1.8]) slab(b, M.light, x - 0.08, x + 0.08, z - 1.0, z + 1.0, 3.55, 3.6); for (const x of [-8, -3, 2, 7]) for (const s of [-1, 1]) slab(b, M.light, x - 0.8, x + 0.8, s * 2.9 - 0.07, s * 2.9 + 0.07, 3.55, 3.6);
    for (const x of [-19.6, -18, -17.2]) slab(b, M.light, x - 0.07, x + 0.07, -2.6, 2.6, 5.4, 5.45);
    // "The Theater of Life" (glass mosaic, corridor wall) and "The Ties That Bind" (art glass round the elevator): colors only
    const life = labels.art("life", { palette: ["#4a3733", "#966d4c", "#b6955b", "#6c7890", "#c9972f", "#7d3b2c", "#b9ab97"], motif: "shards", seed: 7 });
    K.board(b, life, [-13.9, 1.95, -3.52], 4.6, 1.8, 0, { thick: 0.08, k: M.stainless });
    const ties = labels.art("ties", { palette: ["#957156", "#a99165", "#c6a659", "#4f6f9f", "#827a91", "#7f9a63", "#d5a99d"], motif: "waves", seed: 3, w: 512, h: 380 });
    for (const s of [-1, 1]) { K.board(b, ties, [EL, C + 1.5, s * 1.36], 3.3, 2.6, s > 0 ? 0 : Math.PI, { thick: 0.06 }); K.board(b, ties, [EL - 1.86, C + 1.5, s * 1.08], 0.56, 2.6, N, { thick: 0.06 }); }
    K.board(b, ties, [EL - 1.86, C + 2.62, 0], 1.58, 0.36, N, { thick: 0.06 });
    for (const s of [-1, 1]) b.quad(M.soffitWhite, [-20.45, C, s * 3.485], [-16.55, C, s * 3.485], [-16.55, 5.5, s * 3.485], [-20.45, 5.5, s * 3.485]);     // the vestibule's side walls
    b.quad(M.soffitWhite, [-20.45, 5.5, -3.485], [-16.6, 5.5, -3.485], [-16.6, 5.5, 3.485], [-20.45, 5.5, 3.485]);
    K.board(b, labels.text("Enter here", "#141416"), [-20.47, C + 2.08, 0], 1.0, 0.22, N, { thick: 0.05 });
    S.add(b.done()); }
  add(K.turnstiles({ n: 4 }), -15.0, C + 0.02, -1.25, N); add(K.kiosk(), -15.0, C + 0.02, 2.3); add(K.farecardMachines({ n: 2 }), -18.6, C + 0.02, 3.2, Math.PI);

  // ==== its front: x here is east along the front, y up from the sidewalk, z out over it ====
  { const F = new THREE.Group(), T = 5.85, BH = 3.66, put = (g, x, y, z, r = 0) => F.add(place(g, x, y, z, r));
    const pw = (x0, x1, y0, y1, z, o = {}) => put(K.panelWall({ width: x1 - x0, height: y1 - y0, base: 0, coping: 0, y0, ...o }), (x0 + x1) / 2, 0, z);
    pw(-BH, BH, 4.85, T, 0, { coping: 0.1, trim: true }); pw(-BH, -2.5, 3.05, 4.85, 0); pw(3.15, BH, 0, 4.85, 0, { base: 0.36 });            // the raised white hood: a top band, a short left leg, a full right leg
    pw(-5.33, -3.16, 0, 2.62, -0.08, { base: 0.36, coping: 0.1, trim: true }); pw(BH, 5.33, 0, 2.62, -0.08, { base: 0.36, coping: 0.1, trim: true });
    const bays = [{ w: 1.55, door: true }, { w: 0.8, solid: true }, { w: 1.55, door: true }, { w: 0.8, solid: true }, { w: 1.55, door: true }];
    put(K.storefront({ bays, doorHeight: 2.22, height: 4.86 }), 0, 0, -0.42);
    put(K.roundelSign({ size: 1.3, name: st.name }), 0, 3.06, -0.4);
    const b = K.builder("front"), li = (x0, x1, y0, y1) => b.box(M.light, x0, x1, y0, y1, 0.005, 0.05);
    for (const x of [-1.175, 1.175]) { b.box(taupe, x - 0.35, x + 0.35, 0.4, 2.47, -0.36, -0.33); b.box(taupe, x - 0.35, x + 0.35, 2.66, 4.76, -0.41, -0.38); }
    // the black reveal round the glass, and the lines of light on its edge
    b.box(M.black, -2.5, 3.15, 4.72, 4.849, -0.5, -0.02); b.box(M.black, 3.06, 3.149, 0, 4.72, -0.5, -0.02, 1, "y-"); b.box(M.black, -2.499, -2.41, 3.05, 4.72, -0.5, -0.02); b.box(M.black, -3.15, -2.41, 2.95, 3.049, -0.5, -0.02); b.box(M.black, -3.159, -3.07, 0, 2.95, -0.5, -0.1, 1, "y-");
    li(-2.5, 3.2, 4.86, 4.91); li(-2.55, -2.5, 3.1, 4.91); li(-BH, -2.5, 3.06, 3.1); li(3.16, 3.2, 0.4, 4.86); b.box(M.light, -3.21, -3.17, 0.4, 2.5, -0.075, -0.03);
    b.box(M.light, -BH, BH, T + 0.02, T + 0.07, 0.07, 0.11); b.box(M.light, -5.33, -3.72, 2.64, 2.69, -0.01, 0.03); b.box(M.light, 3.72, 5.33, 2.64, 2.69, -0.01, 0.03);      // and along the tops
    for (const [q0, q1] of [[-2.38, -1.56], [1.56, 3.04]]) b.quad(glow[4], [q0, 2.7, -0.75], [q1, 2.7, -0.75], [q1, 4.74, -0.75], [q0, 4.74, -0.75]);      // the pale lit panes over the side doors
    K.board(b, ident(51, 128, 256), [4.45, 1.45, -0.02], 0.85, 1.75, 0, { thick: 0.08 });
    // the bay's ribbed sides, back and roof, between the girders; a pale box over it, up to their decks
    for (const s of [-1, 1]) b.box(M.ribbed, s * 3.56 - 0.05, s * 3.56 + 0.05, 2.5, 5.7, -4.42, -0.31, 0.6); b.box(M.ribbed, -3.5, 3.5, 4.02, 5.7, -4.62, -4.52, 0.6); b.box(M.roof, -3.6, 3.6, 5.7, 5.78, -4.62, -0.31, 2.4);
    b.box(M.concrete, -2.0, 2.0, 5.79, 6.3, -3.6, -0.6, 3);
    for (const s of [-1, 1]) { b.box(M.white, s * 5.2 - 0.12, s * 5.2 + 0.12, 0, 2.5, -1.62, -0.39, [D.panelW * 4, D.panelH * 8], "y-"); b.box(M.roof, Math.min(s * 3.6, s * 5.3), Math.max(s * 3.6, s * 5.3), 2.46, 2.5, -1.6, -0.39, 2.4); }
    // the door button's post, and the matting inside the doors
    b.box(M.stainless, -1.38, -0.98, 0, 1.25, 0.2, 0.42, 1, "y-"); b.box(M.black, -1.38, -0.98, 1.25, 1.36, 0.18, 0.44); b.box(M.black, -1.23, -1.13, 0.86, 0.96, 0.42, 0.435);
    F.add(b.done()); put(K.signPost({ text: "No smoking" }), 1.25, 0, 0.7);
    S.add(place(F, NORTH, C, 0, N)); }

  // ==== the exit house south of Lawrence Ave: exit only, two gates ====
  { const F = new THREE.Group(), put = (g, x, y, z, r = 0) => F.add(place(g, x, y, z, r)), W = 3.6;                          // x here is west along the front (it faces north)
    const pw = (x0, x1, h, o) => put(K.panelWall({ width: x1 - x0, height: h, trim: true, ...o }), (x0 + x1) / 2, 0, 0);
    pw(-8.8, -1.05, W, { openings: [{ x0: -6.85 + 4.925, x1: -2.05 + 4.925, y0: 0, y1: 2.9 }] });
    pw(0.6, 7.4, W, { openings: [{ x0: 2.4 - 4.0, x1: 6.5 - 4.0, y0: 0, y1: 2.9 }] }); pw(7.4, 8.8, 2.62, {});
    // each gate: the double emergency door beside a full-height rotogate
    put(K.exitGates({ width: 2.9, height: 2.86, rotogates: [] }), -5.38, 0, -0.42); put(K.exitGates({ width: 1.7, height: 2.86, rotogates: [0], door: false }), -2.95, 0, -0.42);
    put(K.exitGates({ width: 1.6, height: 2.86, rotogates: [0], door: false }), 3.22, 0, -0.42); put(K.exitGates({ width: 2.3, height: 2.86, rotogates: [] }), 5.3, 0, -0.42);
    const b = K.builder("exit-front"), stop = K.slot("lawrence-stop", 384, 88, (x, w, h) => { x.fillStyle = "#1c1b1d"; x.fillRect(0, 0, w, h); x.fillStyle = "#d0112b"; x.beginPath(); x.arc(44, h / 2, 31, 0, 7); x.fill(); x.fillStyle = "#fff"; x.fillRect(22, h / 2 - 6, 44, 12); x.textBaseline = "middle"; x.font = "bold 36px Helvetica, Arial, sans-serif"; x.fillText("Stop! No entry", 90, 28, 280); x.font = "28px Helvetica, Arial, sans-serif"; x.fillText("Enter across street", 90, 64, 280); });
    for (const [q0, q1, y] of [[-8.8, -1.05, W], [0.6, 7.4, W], [7.44, 8.8, 2.62]]) b.box(M.light, q0, q1, y + 0.02, y + 0.07, 0.07, 0.11); for (const q of [-1.05, 0.55]) b.box(M.light, q, q + 0.05, 0.42, W, 0.005, 0.05);      // lines of light along the tops and beside the recess
    for (const [q, seed] of [[-7.85, 52], [8.1, 53]]) K.board(b, ident(seed, 128, 128), [q, 1.6, 0.05], 0.75, 0.8, 0, { thick: 0.08 });
    K.board(b, stop, [-2.95, 2.72, -0.2], 1.5, 0.34, 0, { thick: 0.05 }); K.board(b, stop, [3.22, 2.72, -0.2], 1.4, 0.33, 0, { thick: 0.05 });
    const li = (x0, x1, y0, y1) => b.box(M.light, x0, x1, y0, y1, 0.005, 0.04); li(-6.9, -2.0, 2.9, 2.94); li(2.35, 6.55, 2.9, 2.94); for (const x of [-6.9, -2.04, 2.35, 6.51]) li(x, x + 0.04, 0.42, 2.9);
    // the black recessed bay with the roundel, rising into the louvers
    b.box(M.black, -1.0, 0.55, 0.75, 4.0, -0.55, -0.5); b.box(M.granite, -1.05, 0.6, 0, 0.75, -0.5, -0.12, 1); b.sign(K.slot("lawrence-disc", 276, 512, (x) => { x.fillStyle = "#6f6861"; x.fillRect(0, 0, 276, 512); x.fillStyle = "#c9c8c5"; x.beginPath(); x.arc(138, 256, 108, 0, 7); x.fill(); x.strokeStyle = "#5a5752"; x.lineWidth = 8; x.beginPath(); x.arc(138, 256, 96, 0, 7); x.stroke();
      x.fillStyle = "#4b4844"; x.font = "italic bold 92px Helvetica, Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("cta", 136, 260); }), [-0.225, 2.125, -0.47], 1.27, 2.35, 0);
    // the dark louvers between the girders, over the low front
    b.box(louver, -3.4, 3.4, W - 0.1, 6.72, -9.4, -0.75, 0.6);
    b.box(taupe, 7.18, 7.38, 2.45, 3.44, -9.62, -0.31);             // the step between the two roofs
    // roofs, floor, lobby walls and lights
    b.box(M.roof, -8.54, -3.44, 3.3, 3.4, -9.6, -0.32, 2.4); b.box(M.roof, 3.44, 7.2, 3.3, 3.4, -9.6, -0.32, 2.4); b.box(M.roof, 7.22, 8.54, 2.36, 2.44, -9.6, -0.32, 2.4);
    b.quad(M.terrazzo, [-8.5, 0.02, -0.1], [8.5, 0.02, -0.1], [8.5, 0.02, -9.6], [-8.5, 0.02, -9.6], 2);
    b.quad(M.white, [-1.9, 0.02, -0.7], [-1.9, 0.02, -9.6], [-1.9, 3.28, -9.6], [-1.9, 3.28, -0.7], [3.04, 2.16]); b.quad(M.white, [2.2, 0.02, -0.7], [2.2, 0.02, -9.6], [2.2, 3.28, -9.6], [2.2, 3.28, -0.7], [3.04, 2.16]);
    for (const x of [-5.4, -3.2, 4.6]) for (const z of [-2, -4.6, -7.2]) b.box(M.light, x - 0.7, x + 0.7, 3.2, 3.24, z - 0.06, z + 0.06);
    F.add(b.done()); S.add(place(F, SOUTH, C, 0, SX));
    // sides and back: the front's white panels turn the corner, then plain metal, as in the rendering's alley side
    const m = K.builder("exit-sides"), box = (x0, x1, y1, z0, z1, skip = "") => { m.box(M.granite, x0, x1, 0, 0.5, z0, z1, 1, "y+y-" + skip); m.box(taupe, x0, x1, 0.5, y1, z0, z1, 1, "y-" + skip); };
    wall([SOUTH - 1.2, 8.8], [SOUTH - 0.31, 8.8], W, {}); wall([SOUTH - 0.31, -8.8], [SOUTH - 1.2, -8.8], 2.62, {});
    box(-55.2, SOUTH - 1.21, W + 0.06, 8.6, 8.79); box(-55.2, SOUTH - 1.21, 2.6, -8.79, -8.6); for (const s of [-1, 1]) { if (s > 0) box(-55.2, -55.02, W, 3.95, 8.59); else { box(-55.2, -55.02, W, -7.38, -3.95); box(-55.2, -55.02, 2.6, -8.59, -7.381); } box(-63.1, -55.21, 4.9, s * 3.86 - 0.09, s * 3.86 + 0.09, "x+"); }
    box(-63.1, -62.92, 4.9, -3.76, 3.76); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) m.box(M.black, -62.2 + i * 1.3, -62.17 + i * 1.3, 0.5, 4.88, s * 3.96 - 0.012, s * 3.96 + 0.012); for (let x = -54; x < -47; x += 1.3) m.box(M.black, x, x + 0.03, 0.5, W, 8.78, 8.82);
    // the stairs: from each gate's lobby up to a landing at 2.6, then back north over them to the platform
    const LY = 2.6, n = 15, x0 = -54.4, x1 = -59.0; for (const s of [-1, 1]) { const za = s * 3.0 - 0.72, zb = s * 3.0 + 0.72; for (let i = 0; i < n; i++) { const X = x0 + (x1 - x0) * i / (n - 1), Y = C + (LY - C) * i / n, Y2 = C + (LY - C) * (i + 1) / n; m.quad(M.granite, [X, Y, za], [X, Y, zb], [X, Y2, zb], [X, Y2, za]); if (i < n - 1) { const X2 = x0 + (x1 - x0) * (i + 1) / (n - 1); m.quad(M.granite, [X2, Y2, za], [X, Y2, za], [X, Y2, zb], [X2, Y2, zb]); } }
      for (const z of [za + 0.06, zb - 0.06]) m.rod(M.stainless, [x0, C + 0.95, z], [x1, LY + 0.95, z], 0.025, 5); }
    m.box(M.granite, -62.9, x1, LY - 0.25, LY, -3.75, 3.75, 1);
    S.add(m.done()); add(K.stairs({ rise: D.surface - LY, width: 1.7, slope: (D.surface - LY) / 11.5, walls: 2.6, cap: D.surface - 0.3 - LY }), -61.2, LY, 0); }

  // ==== the street: sidewalks, curbs, the light ceiling, screens, floodlights, furniture ====
  { const b = K.builder("street"), walk = (x0, x1, z0, z1) => b.box(M.platform, x0, x1, -0.04, C, z0, z1, 1.5, "y-");
    walk(CURB_N + 0.18, -20.7, -12, 12); walk(-20.7, -19.4, -12, -5.33); walk(-20.7, -19.4, 5.33, 12); walk(-44.95 - 0.45, CURB_S - 0.18, -12, 12); b.box(M.concrete, CURB_N, CURB_N + 0.179, -0.04, C + 0.005, -12, 12, 3, "y-"); b.box(M.concrete, CURB_S - 0.179, CURB_S, -0.04, C + 0.005, -12, 12, 3, "y-");
    b.box(asphalt, CURB_S, CURB_N, -0.04, 0.015, -13, 13, 1, "y-"); for (const z of [-9.5, 0, 9.5]) b.box(yellow, -33.86, -33.74, 0.016, 0.026, z - 1.5, z + 1.5, 1, "y-"); for (let x = CURB_S + 0.7; x < CURB_N - 0.6; x += 1.25) b.box(M.soffitWhite, x, x + 0.6, 0.016, 0.026, -12.8, -10.2, 1, "y-");      // a dashed center line, and the crosswalk west of the line
    b.box(M.granite, -24.9, -23.9, C, C + 0.012, -5.2, 5.2, 1, "y-"); b.box(M.granite, -43.0, -42.0, C, C + 0.012, -5.6, 6.6, 1, "y-");   // bands of unit pavers
    // fins of light across the slot between the girders, curb to curb
    for (let i = 0; i < 17; i++) { const x = -23.4 - i * 1.25; b.box(M.metal, x - 0.15, x + 0.15, 6.2, 6.42, -2.3, 2.3, 9, "y-"); const k = glow[[1, 1, 0, 1, 0, 0, 3, 2, 2, 2, 2, 3, 0, 0, 1, 1, 0][i]]; for (const [z0, z1] of [[-2.3, -0.03], [0.03, 2.3]]) b.quad(k, [x - 0.15, 6.2, z0], [x + 0.15, 6.2, z0], [x + 0.15, 6.2, z1], [x - 0.15, 6.2, z1]); }
    for (const s of [-1, 1]) { b.box(M.metal, -43.7, -23.1, 6.45, 6.55, s * 1.5 - 0.05, s * 1.5 + 0.05, 9); for (let i = 0; i < 6; i++) b.box(M.metal, -43.2 + i * 3.9 - 0.02, -43.2 + i * 3.9 + 0.02, 6.55, 9.2, s * 1.5 - 0.02, s * 1.5 + 0.02, 9, "y-y+"); }
    // parked bicycles: wheels, frame, bars and saddle
    const bike = (x, z, k) => { for (const d of [-0.52, 0.52]) b.geo(M.black, new THREE.TorusGeometry(0.33, 0.022, 5, 16), [x + d, C + 0.36, z], [0, 0, 0]); const r = (p, q, m = k, t = 0.024) => b.rod(m, [x + p[0], C + p[1], z + (p[2] || 0)], [x + q[0], C + q[1], z + (q[2] || 0)], t, 5);
      r([-0.52, 0.36], [-0.15, 0.82]); r([-0.52, 0.36], [0, 0.34]); r([0, 0.34], [-0.17, 0.92]); r([0, 0.34], [0.4, 0.82]); r([-0.15, 0.8], [0.38, 0.86]); r([0.36, 1.0], [0.52, 0.36]); r([0.36, 1.0, -0.24], [0.36, 1.0, 0.24], M.black, 0.018); r([-0.3, 0.95], [-0.06, 0.95], M.black, 0.045); };
    bike(-43.15, -1.35, taupe); bike(-43.05, -3.4, M.red); bike(-43.2, -4.4, M.black); bike(-23.35, -8.95, taupe); bike(-23.5, -9.95, M.stainless);
    S.add(b.done()); }
  for (const s of [-1, 1]) {
    add(K.hangingScreens({}), -24.5, D.soffit, s * 6.3, N); add(K.hangingScreens({}), -43.4, D.soffit, s * 6.0, SX);
    for (const x of [-25.6, -34, -42.2, -10, 2, 24, 44, 64, -72]) add(K.floodlight(), x, D.soffit, s * (x < -20 && x > -45 ? 4.5 : 7.6), SX);
  }
  add(K.binPair(), -25.6, C, -5.3, N); add(K.binPair(), -42.4, C, -9.6, SX);
  add(K.hoops({ n: 4 }), -23.4, C + 0.02, -9.2, SX); add(K.bikeRack({ n: 6, spacing: 1.0 }), -43.1, C + 0.02, -3.6, SX);
  for (const [x, z] of [[-25.7, -8.4], [-25.7, 8.3], [-25.7, 10.4], [-41.9, 9.4], [-41.9, 11]]) add(K.bollard(), x, C, z);
  if (people) {
    add(K.crowd({ n: 5, width: 17, depth: 3.0, seed: 23 }), -23.9, C + 0.025, 0.8, SX); add(K.crowd({ n: 4, width: 13, depth: 1.4, seed: 8 }), -43.3, C + 0.025, 2.8, SX);
    add(K.crowd({ n: 4, width: 26, depth: 3.2, seed: 9 }), -28, D.surface + 0.02, 0); add(K.crowd({ n: 4, width: 22, depth: 3.2, seed: 12 }), 46, D.surface + 0.02, 0);
  }
  const g = new THREE.Group(); g.name = "rpm-lawrence"; S.updateMatrixWorld(true);
  g.add(K.bake(S, "rpm-lawrence")); g.position.set(...f.position); g.rotation.y = f.rotationY; return g;
}
