// Wells Street Tower, 701 S Wells St, Chicago: a condominium tower of 2002 on a parking base that fills its lot, between Wells St and the alley.
//
// Own frame: u east, v south, metres from the lot's centre, turned 0.96 degrees. y = 0 is the Wells St sidewalk (180.6 m NAVD88, 2022 LiDAR DTM):
// no lift is needed on a map whose flat ground is 180.8 (strictly -0.2 m).
// MEASURED (2022 LiDAR, 2025 county aerial; about 0.5 m in plan and 0.3 m in height): base 30.7 x 48.6 m, roof +22.0; tower 22.3 x 38.3 m; main roof
//   +104.6, lower south roof +101.0; the balcony strips' places and depths; canopy's place, depth and height; roof units and penthouse in plan; trees.
//   OpenStreetMap's outline lies 0.8 m west and about 2 m north of both the LiDAR's and the aerial's, so it isn't used for the walls.
// FROM ITS SHADOW: the penthouse, about 4 m over the main roof (+108.5). Published heights say 118 m; see the notes.
// FROM RECORDS: floors numbered 8 to 34 without a 13 above the base, parking, concrete and masonry walls.
// ASSUMED: everything seen only from the street: window and pier rhythm, colors, balcony slabs and rails, the base's walls, doors, lobby.
// Sources, details and notes: wells-street-tower.md. The exact triangle and material counts: wells-street-tower.json.
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), C0 = [-87.6333003, 41.8731901], KX = kx(C0[1]);
export const WELLS_STREET_TOWER_CENTRE = C0;
export const WELLS_STREET_TOWER_BBOX = [C0[0] - 23 / KX, C0[1] - 26 / KY, C0[0] + 17 / KX, C0[1] + 26 / KY].map((v) => +v.toFixed(6));
const TH = 0.96 * Math.PI / 180, CO = Math.cos(TH), SI = Math.sin(TH), HU = 15.35, HV = 24.3, CURB = -20.6;
const WAY = [[-87.6334995, 41.8734274], [-87.6334927, 41.8729874], [-87.6331197, 41.872992], [-87.6331296, 41.8734337]];                   // OpenStreetMap way 148788172
const ring = (origin, pts) => { const dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY; return [...pts, pts[0]].flatMap(([u, v]) => [u * CO + v * SI + dx, -u * SI + v * CO + dz]); };
/** What this model stands in for: the mapped building, and the walls as measured. */
export function wellsStreetTowerBuildingFootprints(origin = C0) { return [[...WAY, WAY[0]].flatMap(([a, b]) => [(a - origin[0]) * kx(origin[1]), (origin[1] - b) * KY]), ring(origin, [[-HU, -HV], [HU, -HV], [HU, HV], [-HU, HV]])]; }
/** The building with its sidewalk, for clearing the city layer's buildings and trees. */
export function wellsStreetTowerSite(origin = C0) { return [ring(origin, [[CURB, -HV], [HU, -HV], [HU, HV], [CURB, HV]])]; }

const BASE = 22, ROOF = 104.6, LOW = 101, PENT = 108.5, FH = (LOW - BASE) / 25;                       // 25 floors (8-33, no 13) up to the south roof, then floor 34
const TW = -11.2, TE = 11.1, TN = -19.9, TS = 18.4, STEP = 8.9;                                       // the tower's walls, and the step between its roofs

/** walks: the Wells St sidewalk along the lot, with its trees and beds. */
export function buildWellsStreetTower({ THREE, origin = C0, walks = true }) {
  const root = new THREE.Group(); root.name = "wells-street-tower"; root.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const g = new THREE.Group(); g.rotation.y = TH; root.add(g);
  let seed = 701; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // ---- materials ----
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const M = {}, std = (name, color, o = {}, s = 1) => { M[name] = { mat: new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, name: "wst-" + name, ...o }), s }; };
  const plain = (base, n, blots, a, joints = 0, streaks = 0) => tex(512, 512, (c, w) => {
    c.fillStyle = base; c.fillRect(0, 0, w, w);
    for (let i = 0; i < blots; i++) { const x = rnd() * w, y = rnd() * w, r = 30 + rnd() * 70, q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, (rnd() < 0.6 ? "rgba(70,62,50," : "rgba(255,255,250,") + a + ")"); q.addColorStop(1, "rgba(128,120,110,0)"); c.fillStyle = q; c.fillRect(0, 0, w, w); }
    for (let i = 0; i < n; i++) { c.fillStyle = (rnd() < 0.55 ? "rgba(30,26,20," : "rgba(255,252,244,") + (0.12 * rnd()).toFixed(3) + ")"; c.fillRect(rnd() * w, rnd() * w, 2, 2); }
    for (let i = 0; i < streaks; i++) { c.fillStyle = `rgba(70,64,54,${(0.05 * rnd()).toFixed(3)})`; c.fillRect(rnd() * w, rnd() * w * 0.6, 2 + rnd() * 5, 60 + rnd() * 200); }
    if (joints) { c.fillStyle = "rgba(70,66,60,.4)"; for (let i = 0; i < joints; i++) { c.fillRect(i * w / joints, 0, 2, w); c.fillRect(0, i * w / joints, w, 2); } }
  });
  std("conc", 0xffffff, { map: plain("#d2cabc", 1500, 14, 0.05, 0, 36) }, 9);
  std("slab", 0xffffff, { map: plain("#e0dace", 1200, 10, 0.05, 0, 20) }, 9);
  std("sill", 0xffffff, { map: plain("#b9a892", 1500, 12, 0.05, 0, 20) }, 6);
  std("base", 0xffffff, { map: plain("#c6b9a4", 2000, 16, 0.06, 4, 30) }, 6);
  std("block", 0xffffff, { map: plain("#a89f90", 2500, 18, 0.07, 16, 30) }, 6.4);
  std("roof", 0xffffff, { map: plain("#b9b4a4", 3000, 24, 0.07, 3) }, 12);
  std("white", 0xffffff, { map: plain("#eceae4", 1500, 16, 0.04, 3) }, 12);
  std("strip", 0x8d897a); std("deck", 0xffffff, { map: plain("#bfc1bd", 3000, 24, 0.07, 8) }, 6);
  std("walk", 0xffffff, { map: plain("#c4beb2", 2500, 12, 0.05, 4) }, 6); std("curb", 0xb4afa4);
  // one window (two panes and a mullion) per picture; three states of blind, so the faces don't read as a flat grid
  const win = (k) => tex(128, 128, (c, w) => {
    const q = c.createLinearGradient(0, 0, 0, w); q.addColorStop(0, "#7f97a3"); q.addColorStop(0.55, "#57707c"); q.addColorStop(1, "#465c66"); c.fillStyle = q; c.fillRect(0, 0, w, w);
    c.fillStyle = "rgba(226,222,210,.72)"; if (k === 1) c.fillRect(0, 0, w, 44); if (k === 2) { c.fillRect(0, 0, 30, w); c.fillRect(98, 0, 30, w); }
    c.fillStyle = "#4a4e50"; c.fillRect(0, 0, w, 5); c.fillRect(0, w - 5, w, 5); c.fillRect(0, 0, 4, w); c.fillRect(w - 4, 0, 4, w); c.fillRect(61, 0, 6, w);
  });
  for (let k = 0; k < 3; k++) std("win" + k, 0xffffff, { map: win(k), roughness: 0.55, metalness: 0.1 });
  std("rail", 0xffffff, { side: THREE.DoubleSide, alphaTest: 0.35, roughness: 0.7, map: tex(128, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = "#a3a8a8"; for (let i = 0; i < 8; i++) c.fillRect(i * 16, 0, 7, h); c.fillRect(0, h - 6, w, 6); }) });
  std("louver", 0xffffff, { roughness: 0.7, map: tex(32, 256, (c, w, h) => { for (let y = 0; y < h; y++) { const k = 0.5 + 0.5 * Math.sin(y * Math.PI / 8); c.fillStyle = `rgb(${[92, 95, 96].map((q) => Math.round(q + 60 * k)).join(",")})`; c.fillRect(0, y, w, 1); } }) }, 1.6);
  std("steel", 0x7b8183, { roughness: 0.6, metalness: 0.15 }); std("void", 0x2a2c2d); std("glass", 0x6b8590, { roughness: 0.5, metalness: 0.1 }); std("canopy", 0xa9bbbd, { roughness: 0.55 });
  std("unit", 0xc4c7c5, { roughness: 0.6, metalness: 0.15 }); std("fan", 0x3c4043); std("pipe", 0xe6e4dc); std("door", 0x8c8f8e, { roughness: 0.7 });
  std("leaf", 0x66803f, { flatShading: true }); std("leaf2", 0x567235, { flatShading: true }); std("bark", 0x5d4d3e); std("mulch", 0x54452f); std("shrub", 0x5a6e3a, { flatShading: true });
  // ---- geometry, one batch per material ----
  const B = {};
  const face = (m, pts, n, uv) => {                                                   // a flat quad facing the axis direction n
    const a = [0, 1, 2].map((i) => pts[1][i] - pts[0][i]), b = [0, 1, 2].map((i) => pts[2][i] - pts[0][i]);
    if ((a[1] * b[2] - a[2] * b[1]) * n[0] + (a[2] * b[0] - a[0] * b[2]) * n[1] + (a[0] * b[1] - a[1] * b[0]) * n[2] < 0) { pts = [...pts].reverse(); if (uv) uv = [...uv].reverse(); }
    const t = B[m] || (B[m] = { p: [], n: [], u: [], i: [] }), k = t.p.length / 3, s = M[m].s, up = n[1] !== 0;
    pts.forEach((q, j) => { t.p.push(...q); t.n.push(...n); t.u.push(...(uv ? uv[j] : [(up ? q[0] : q[0] * n[2] - q[2] * n[0]) / s, (up ? -q[2] : q[1]) / s])); });
    t.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  const box = (m, u0, u1, y0, y1, v0, v1, skip = "b", top = m) => {                   // skip: faces left out, of b t w e n s
    const q = (o, tag, ...p) => { if (!skip.includes(tag)) face(tag === "t" ? top : m, p, o); };
    q([0, -1, 0], "b", [u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]); q([0, 1, 0], "t", [u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1]);
    q([-1, 0, 0], "w", [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]); q([1, 0, 0], "e", [u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0]);
    q([0, 0, -1], "n", [u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0]); q([0, 0, 1], "s", [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]);
  };
  const floor = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], [0, 1, 0]);
  // a wall: s runs along it, d outward from its plane P
  const OUT = { W: [-1, 0, 0], E: [1, 0, 0], N: [0, 0, -1], S: [0, 0, 1] }, BACK = { W: "e", E: "w", N: "s", S: "n" };
  const at = (sd, P, s, y, d) => (sd === "W" ? [P - d, y, s] : sd === "E" ? [P + d, y, s] : sd === "N" ? [s, y, P - d] : [s, y, P + d]);
  const wbox = (sd, P, m, s0, s1, y0, y1, d0, d1, skip = "") => { const a = at(sd, P, s0, y0, d0), b = at(sd, P, s1, y1, d1); box(m, Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1, Math.min(a[2], b[2]), Math.max(a[2], b[2]), skip + BACK[sd]); };
  const pane = (sd, P, m, s0, s1, y0, y1, d = 0, ru = 1) => face(m, [at(sd, P, s0, y0, d), at(sd, P, s1, y0, d), at(sd, P, s1, y1, d), at(sd, P, s0, y1, d)], OUT[sd], [[0, 0], [ru, 0], [ru, 1], [0, 1]]);
  const quad = (sd, P, m, s0, s1, y0, y1, d = 0) => face(m, [at(sd, P, s0, y0, d), at(sd, P, s1, y0, d), at(sd, P, s1, y1, d), at(sd, P, s0, y1, d)], OUT[sd]);
  const fl = (i) => BASE + i * FH;                                                     // i = 0 is floor 8; 25 is floor 34

  // ---- the tower's walls: piers, slab bands, sills, windows; full-height doors behind the balconies ----
  const wall = (sd, P, s0, s1, n, floors, zones = []) => {
    const w = (s1 - s0) / n, inZone = (s) => zones.some(([a, b]) => s > a && s < b), topY = fl(floors) + (floors === 26 ? ROOF + 1 - fl(26) : 1);
    for (let i = 0; i < floors; i++) {
      const y = fl(i), head = (i === 25 ? ROOF : fl(i + 1)) - 0.45;
      wbox(sd, P, "slab", s0, s1, i ? y - 0.45 : y, y + 0.05, 0, 0.16, "wens".replace({ W: "w", E: "e", N: "n", S: "s" }[sd], ""));
      for (let j = 0; j < n; j++) {
        const a = s0 + j * w, b = a + w, door = i > 0 && i < 25 && inZone((a + b) / 2), lo = door ? y + 0.05 : y + 0.6, r = rnd();
        if (!door) wbox(sd, P, "sill", a, b, y + 0.05, y + 0.6, 0, 0.1, "bwens".replace({ W: "w", E: "e", N: "n", S: "s" }[sd], ""));
        pane(sd, P, "win" + (r < 0.5 ? 0 : r < 0.78 ? 1 : 2), a, b, lo, head);
      }
    }
    wbox(sd, P, "slab", s0, s1, topY - 1.45, topY, 0, 0.16, "wens".replace({ W: "w", E: "e", N: "n", S: "s" }[sd], ""));
    for (let j = 1; j < n; j++) { const s = s0 + j * w; wbox(sd, P, "conc", s - 0.32, s + 0.32, BASE, topY - 0.15, 0, 0.3, "b"); }
  };
  // balcony strips where the LiDAR and aerial show them: [side, wall, from, to, depth, number side by side]
  const strips = [["W", TW, -19.3, 7.2, 1.7, 5], ["E", TE, -7.1, 17.7, 2.3, 5], ["S", TS, -10.6, -6, 2, 1], ["S", TS, 6.6, 10.5, 2, 1]];
  const zone = (sd) => strips.filter((q) => q[0] === sd).map((q) => [q[2], q[3]]);
  wall("W", TW, TN, STEP, 9, 26, zone("W")); wall("W", TW, STEP, TS, 3, 25, zone("W"));
  wall("E", TE, TN, STEP, 9, 26, zone("E")); wall("E", TE, STEP, TS, 3, 25, zone("E"));
  wall("N", TN, TW, TE, 7, 26); wall("S", TS, TW, TE, 7, 25, zone("S"));
  for (const [u, v, y] of [[TW, TN, ROOF], [TE, TN, ROOF], [TW, TS, LOW], [TE, TS, LOW]]) { const a = Math.sign(u), b = Math.sign(v); box("conc", u - (a < 0 ? 0.34 : 0.6), u + (a < 0 ? 0.6 : 0.34), BASE, y + 1.06, v - (b < 0 ? 0.34 : 0.6), v + (b < 0 ? 0.6 : 0.34)); }
  for (const u of [TW, TE]) box("conc", u - (u < 0 ? 0.34 : 0.4), u + (u < 0 ? 0.4 : 0.34), BASE, ROOF + 1.06, STEP - 0.4, STEP + 0.4);
  for (const [sd, P, s0, s1, D, n] of strips) {
    const w = (s1 - s0) / n;
    for (let i = 1; i < 25; i++) for (let j = 0; j < n; j++) {
      const a = s0 + j * w + 0.08, b = s0 + (j + 1) * w - 0.08, y = fl(i), ru = Math.round((b - a) / 1.1), rs = 1.1;
      wbox(sd, P, "slab", a, b, y - 0.2, y + 0.01, 0.17, D);
      pane(sd, P, "rail", a + 0.05, b - 0.05, y + 0.08, y + rs, D - 0.07, ru);
      for (const s of [a + 0.05, b - 0.05]) { const c = [at(sd, P, s, y + 0.08, 0.32), at(sd, P, s, y + 0.08, D - 0.07), at(sd, P, s, y + rs, D - 0.07), at(sd, P, s, y + rs, 0.32)]; face("rail", c, sd === "S" ? [1, 0, 0] : [0, 0, 1], [[0, 0], [2, 0], [2, 1], [0, 1]]); }
      wbox(sd, P, "steel", a, b, y + rs, y + rs + 0.06, D - 0.11, D - 0.03);
    }
    for (let j = 1; j < n; j++) wbox(sd, P, "conc", s0 + j * w - 0.08, s0 + j * w + 0.08, fl(1) - 0.2, fl(25) - 0.3, 0.31, D - 0.15, "");
  }

  // ---- roofs ----
  const parapet = (u0, u1, v0, v1, y, top, skip = "") => { const t = 0.35; if (!skip.includes("w")) face("slab", [[u0 + t, y, v0], [u0 + t, y, v1], [u0 + t, top, v1], [u0 + t, top, v0]], [1, 0, 0]); if (!skip.includes("e")) face("slab", [[u1 - t, y, v0], [u1 - t, y, v1], [u1 - t, top, v1], [u1 - t, top, v0]], [-1, 0, 0]); if (!skip.includes("n")) face("slab", [[u0, y, v0 + t], [u1, y, v0 + t], [u1, top, v0 + t], [u0, top, v0 + t]], [0, 0, 1]); if (!skip.includes("s")) face("slab", [[u0, y, v1 - t], [u1, y, v1 - t], [u1, top, v1 - t], [u0, top, v1 - t]], [0, 0, -1]);
    if (!skip.includes("w")) floor("white", u0, u0 + t, v0, v1, top + 0.02); if (!skip.includes("e")) floor("white", u1 - t, u1, v0, v1, top + 0.02); if (!skip.includes("n")) floor("white", u0 + t, u1 - t, v0, v0 + t, top + 0.02); if (!skip.includes("s")) floor("white", u0 + t, u1 - t, v1 - t, v1, top + 0.02); };
  floor("roof", TW, TE, TN, STEP, ROOF); parapet(TW, TE, TN, STEP, ROOF, ROOF + 1);
  floor("strip", TW, TE, STEP, TS, LOW); parapet(TW, TE, STEP, TS, LOW, LOW + 1, "n");
  face("conc", [[TW, LOW, STEP], [TE, LOW, STEP], [TE, ROOF + 1, STEP], [TW, ROOF + 1, STEP]], [0, 0, 1]);                                   // floor 34's wall over the south roof
  for (const u of [-8.6, -4.4, 2.6, 7]) { pane("S", STEP, "win0", u - 1.3, u + 1.3, LOW + 0.3, LOW + 2.6, 0.06); wbox("S", STEP, "slab", u - 1.5, u + 1.5, LOW + 2.62, LOW + 2.8, 0, 0.12); }
  box("white", TW + 1.1, -0.9, LOW, LOW + 0.14, STEP + 1, TS - 0.9); box("white", 0.1, TE - 1, LOW, LOW + 0.14, STEP + 1, TS - 0.9);
  for (let i = 0; i < 13; i++) { const u = -9 + rnd() * 18, v = STEP + 1.6 + rnd() * 6; if (Math.abs(u + 0.4) > 0.9) box("pipe", u - 0.08, u + 0.08, LOW + 0.14, LOW + 0.55, v - 0.08, v + 0.08); }
  for (const [u0, u1, v0, v1] of [[-10.1, -8.9, -18.4, 2], [-7.8, -4.4, 1.5, 7.9], [5, 9.6, 1, 7.9], [-2.3, 4.2, -18, -1.6]]) box("deck", u0, u1, ROOF, ROOF + 0.09, v0, v1);           // pale walkway and plinth pads
  box("block", -3.3, 4.4, ROOF, PENT, -0.3, 8.5, "b", "white"); box("slab", -3.42, 4.52, PENT - 0.35, PENT + 0.15, -0.42, 8.53, "bt"); box("door", -1.4, -0.4, ROOF + 0.1, ROOF + 2.2, -0.36, -0.3, "bs"); box("unit", -2.6, -1.6, PENT, PENT + 0.6, 0.4, 1.4);
  const fans = [], cyl = (u, v, y, r, h) => fans.push([u, y, v, r, h]);
  for (const u of [-6.25, 6.25]) for (const v0 of [-16.4, -9.4]) { box("unit", u - 1.1, u + 1.1, ROOF + 0.35, ROOF + 1.9, v0, v0 + 6, ""); for (let i = 0; i < 5; i++) { for (const q of [-0.52, 0.52]) cyl(u + q, v0 + 0.6 + i * 1.2, ROOF + 1.9, 0.43, 0.12); for (const q of [-0.9, 0.9]) box("steel", u + q - 0.06, u + q + 0.06, ROOF, ROOF + 0.35, v0 + 0.54 + i * 1.2, v0 + 0.66 + i * 1.2); } }
  for (const [m, a] of Object.entries({ pipe: [[-4.5, -4.25, -16.6, -5.5], [-3.6, -3.35, -16.6, -6], [4.2, 4.45, -15.2, -5], [-4.25, 2, -16.6, -16.35], [2, 2.25, -16.6, -14.2], [2.25, 4.2, -15.2, -14.95]], unit: [[-7.9, -5.4, -2.3, 0.2], [1.9, 3.3, -14.3, -12.6], [-9.2, -8.2, 4.8, 7]] })) for (const [u0, u1, v0, v1] of a) box(m, u0, u1, m === "unit" ? ROOF + 0.1 : ROOF + 0.4, ROOF + (m === "unit" ? 1.5 : 0.62), v0, v1, m === "unit" ? "b" : "");
  for (const [u0, v0, v1] of [[-4.5, -16.6, -5.5], [-3.6, -16.6, -6], [4.2, -15.2, -5]]) for (let v = v0 + 0.5; v < v1; v += 2.6) box("steel", u0 + 0.05, u0 + 0.2, ROOF, ROOF + 0.4, v, v + 0.15);
  for (const [u, v, s] of [[-8.9, 2.6, 0.7], [-7.9, 2.7, 0.7], [-6.9, 2.6, 0.8], [-8.7, 4.4, 0.8], [-7.2, 4.4, 0.8], [7.4, -0.9, 1], [6.6, 1.2, 1], [8.6, 1, 0.8], [6.6, 2.8, 0.9], [8.1, 3.6, 0.9], [7, 5.4, 1], [9, 5.4, 0.8]]) { box("unit", u - s / 2, u + s / 2, ROOF + 0.09, ROOF + 0.09 + s, v - s / 2, v + s / 2); cyl(u, v, ROOF + 0.09 + s, s * 0.36, 0.1); }

  // ---- the base: seven levels, its north and south walls blank against the neighbours ----
  quad("N", -HV + 0.03, "block", -HU, HU, -0.4, BASE + 1); quad("S", HV - 0.03, "block", -HU, HU, -0.4, BASE + 1);
  for (const [u0, u1, v0, v1] of [[-HU, TW, -HV, HV], [TE, HU, -HV, HV], [TW, TE, -HV, TN], [TW, TE, TS, HV]]) floor("deck", u0, u1, v0, v1, BASE);
  parapet(-HU, HU, -HV, HV, BASE, BASE + 1);
  const LV = [4.9, 7.75, 10.6, 13.45, 16.3, 19.15, BASE], N = 8, W = 2 * HV / N;
  for (const [sd, P, mat] of [["W", -HU, "base"], ["E", HU, "block"]]) {
    quad(sd, P, "void", -HV, HV, LV[0], BASE, -0.25);
    for (let i = 0; i < 7; i++) wbox(sd, P, mat, -HV, HV, LV[i] - (i ? 0.35 : 0.9), i === 6 ? BASE + 1 : LV[i] + 1, -0.25, i && i < 6 ? -0.03 : 0.1, i === 6 || !i ? "" : "ns");
    for (let j = 0; j <= N; j++) { const s = -HV + j * W, a = Math.max(-HV, s - 0.5), b = Math.min(HV, s + 0.5); wbox(sd, P, mat, a, b, -0.4, BASE + 0.7, -0.25, 0.22, "b"); }
    for (let j = 0; j < N; j++) for (let i = 0; i < 6; i++) {                                     // screens in the garage openings on Wells St, every other bay open on the alley
      const a = -HV + j * W + 0.5, b = a + W - 1; if (sd === "E" && j % 2) { wbox(sd, P, "steel", a, b, LV[i] + 1.35, LV[i] + 1.43, -0.22, -0.16, "ns"); continue; }
      quad(sd, P, "louver", a, b, LV[i] + 1, LV[i + 1] - 0.35, -0.17); for (let q = 1; q < 4; q++) { const s = a + (b - a) * q / 4; wbox(sd, P, "steel", s - 0.04, s + 0.04, LV[i] + 1, LV[i + 1] - 0.35, -0.17, -0.1, "bt"); }
    }
  }
  // ground floor on Wells St: glass bays, the lobby in the fourth, garage doors in the last two
  for (let j = 0; j < N; j++) {
    const a = -HV + j * W + 0.5, b = a + W - 1, mid = (a + b) / 2;
    if (j >= 6) { quad("W", -HU, "void", a, b, -0.4, 4, -0.24); quad("W", -HU, "door", a + 0.3, b - 0.3, 0, 3.2, -0.15); for (let y = 0.5; y < 3.2; y += 0.54) wbox("W", -HU, "steel", a + 0.3, b - 0.3, y, y + 0.03, -0.15, -0.12, "ns"); wbox("W", -HU, "base", a, b, 3.2, 4, -0.24, 0.02, "ns"); } else {
      quad("W", -HU, "glass", a, b, 0.45, 4, -0.18); wbox("W", -HU, "base", a, b, -0.4, 0.45, -0.24, 0.02, "bns");
      for (let q = 0; q <= 4; q++) { const s = a + (b - a) * q / 4; wbox("W", -HU, "steel", s - 0.05, s + 0.05, 0.45, 4, -0.18, -0.08, "bt"); } wbox("W", -HU, "steel", a, b, 2.9, 2.98, -0.18, -0.09, "ns");
      if (j === 3) { wbox("W", -HU, "steel", mid - 1.25, mid + 1.25, 0, 2.7, -0.18, 0.08, "b"); for (const q of [-0.58, 0.58]) { wbox("W", -HU, "glass", mid + q - 0.5, mid + q + 0.5, 0.1, 2.55, 0.08, 0.11, "b"); wbox("W", -HU, "pipe", mid + q * 0.25 - 0.02, mid + q * 0.25 + 0.02, 0.9, 1.6, 0.11, 0.17, ""); } }
    }
    quad("E", HU, "block", a, b, -0.4, 4, -0.15);                                                  // the alley: block wall, two roll-up doors and a service door
    if (j === 1 || j === 5) { wbox("E", HU, "door", a + 0.7, b - 0.7, 0.25, 3.5, -0.15, -0.08, "b"); for (let y = 0.7; y < 3.5; y += 0.45) wbox("E", HU, "steel", a + 0.7, b - 0.7, y, y + 0.03, -0.08, -0.06, "ns"); }
    if (j === 3 || j === 6) wbox("E", HU, "steel", mid - 0.5, mid + 0.5, 0.25, 2.4, -0.15, -0.08, "b");
  }
  // the canopy over the Wells St walk: measured place and height, assumed make
  const C = [-22.8, 10.5]; box("canopy", -HU - 1.62, -HU - 0.24, 4.42, 4.48, C[0], C[1], ""); box("steel", -HU - 1.74, -HU - 1.6, 4.3, 4.56, C[0], C[1], ""); for (let i = 0; i <= 22; i++) { const v = C[0] + (C[1] - C[0]) * i / 22; box("steel", -HU - 1.6, -HU - 0.1, 4.34, 4.54, v - 0.035, v + 0.035, "we"); }
  // the base's roof: terraces' screens, units along the alley edge, planters
  for (const v of [-13.5, -6.9, 0.2, 7.2, 13]) box("steel", -HU + 0.36, TW - 0.31, BASE, BASE + 1.7, v - 0.05, v + 0.05);
  for (const u of [-5, 1.5]) box("steel", u - 0.05, u + 0.05, BASE, BASE + 1.7, -HV + 0.36, TN - 0.31);
  for (const [v, l] of [[2.4, 1.3], [4.6, 1.2], [6.6, 1.3], [8.6, 1], [11.6, 2.2], [14.8, 1.2]]) { box("unit", HU - 1.9, HU - 0.7, BASE + 0.1, BASE + 1.3, v, v + l); cyl(HU - 1.3, v + l / 2, BASE + 1.3, 0.42, 0.1); }
  for (const [u0, u1, v0, v1] of [[-14.8, -14, -21, -14.5], [-14.8, -14, -5.5, -1], [-14.8, -14, 8.5, 12], [-9, -3, 22.8, 23.7], [3, 9, 22.8, 23.7]]) { box("sill", u0, u1, BASE, BASE + 0.6, v0, v1, "b", "mulch"); }
  const leaves = { leaf: [], leaf2: [], shrub: [] }, stems = [], bush = (u0, u1, v0, v1, y) => { const L = Math.max(u1 - u0, v1 - v0), n = Math.round(L / 0.75), alongU = u1 - u0 > v1 - v0; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; leaves.shrub.push([alongU ? u0 + t * (u1 - u0) : (u0 + u1) / 2, y + 0.22, alongU ? (v0 + v1) / 2 : v0 + t * (v1 - v0), 0.34 + rnd() * 0.16]); } };
  for (const q of [[-14.8, -14, -21, -14.5], [-14.8, -14, -5.5, -1], [-14.8, -14, 8.5, 12], [-9, -3, 22.8, 23.7], [3, 9, 22.8, 23.7]]) bush(...q, BASE + 0.6);
  // ---- the sidewalk strip ----
  if (walks) {
    box("walk", CURB + 0.2, -HU + 0.02, -0.4, 0, -HV, HV, "be"); box("curb", CURB, CURB + 0.2, -0.4, 0.01, -HV, HV, "be");
    for (const v of [-22, -17, -11.5, 2, 8.5]) { const u = -19.3, h = v < 0 ? 7.6 : 5.2, r = h * 0.25; floor("mulch", u - 0.75, u + 0.75, v - 1.2, v + 1.2, 0.05); stems.push([u, 0, v, h * 0.55]); for (let i = 0; i < 6; i++) { const a = i * 1.05 + rnd(), q = i ? r * 0.55 : 0; leaves[rnd() < 0.5 ? "leaf" : "leaf2"].push([u + Math.cos(a) * q, h * (i ? 0.56 + rnd() * 0.22 : 0.78), v + Math.sin(a) * q, r * (i ? 0.56 + rnd() * 0.12 : 0.62)]); } }
    box("mulch", -20.1, -18.6, 0, 0.16, 3.6, 6.9); bush(-20.1, -18.6, 3.6, 6.9, 0.1);
    for (const v of [-5, 11.5]) { box("steel", -19.5, -19.1, 0, 0.95, v, v + 0.4); box("steel", -19.33, -19.27, 0, 0.85, v + 1.6, v + 1.66); box("steel", -19.33, -19.27, 0, 0.85, v + 2.3, v + 2.36); box("steel", -19.33, -19.27, 0.85, 0.91, v + 1.6, v + 2.36, ""); }
  }
  // ---- meshes ----
  const mesh = (geo, name) => { const m = new THREE.Mesh(geo, M[name].mat); m.name = "wst-" + name; m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e3 = new THREE.Euler(), inst = (geo, name, n) => { const im = new THREE.InstancedMesh(geo, M[name].mat, n); im.castShadow = im.receiveShadow = true; im.name = "wst-" + name; g.add(im); return im; };
  for (const [name, L] of Object.entries(leaves)) if (L.length) { const im = inst(new THREE.IcosahedronGeometry(1, name === "shrub" ? 0 : 1), name, L.length); L.forEach(([x, y, z, r], i) => im.setMatrixAt(i, m4.compose(new THREE.Vector3(x, y, z), q4.setFromEuler(e3.set(rnd() * 3, rnd() * 3, 0)), new THREE.Vector3(r, r * 0.9, r)))); }
  if (stems.length) { const im = inst(new THREE.CylinderGeometry(0.09, 0.14, 1, 6), "bark", stems.length); stems.forEach(([x, y, z, h], i) => im.setMatrixAt(i, m4.makeScale(1, h, 1).setPosition(x, y + h / 2, z))); }
  const fm = inst(new THREE.CylinderGeometry(1, 1, 1, 12), "fan", fans.length); fans.forEach(([x, y, z, r, h], i) => fm.setMatrixAt(i, m4.makeScale(r, h, r).setPosition(x, y + h / 2, z)));
  for (const [name, b] of Object.entries(B)) { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); geo.setIndex(b.i); mesh(geo, name); }
  return root;
}
