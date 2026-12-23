// The hotel at 25 S. Halsted St, Greektown/West Loop, Chicago (Crowne Plaza Chicago West Loop), for Chicago Cityscape's
// Real-Time Development Map: a 14-floor slab of balconies over a one-story base, between Halsted St and the Kennedy
// Expressway. Its entrance drive, on the north side, is shared with 727 W. Madison and drawn by that model; only the glass canopy
// over it is here. Without fullWalk, Monroe St's walk stops partway, where the bridge approach begins. An existing building; its names and signs are left out.
//
// Local metres: x east, y up, z south; y = 0 is Halsted St's ground, about 181.0 m NAVD88. The building is drawn in feet in its
// own frame: u east, v north, h up, from the lot's south-west corner by the County's parcel; the frame is turned 1.04 degrees.
//
//   MEASURED
//   - Place and plan: Cook County's 2025 aerial and the 2022 LiDAR, which agree within a foot: the base is 200 by 150 ft, the
//     tower 200 by 67 ft. The County's parcel (PIN 17-16-100-048) is the same size but drawn about 3 ft further west and north.
//   - Heights: the LiDAR: base 14.5 ft, tower roof 146.6 ft, rooftop enclosure 172.7 ft, entrance canopy 14.5 to 17.8 ft.
//   - Rooftop units, ducts, the open service court, tree pits: the aerial.
//   COUNTED OR SCALED from photos taken in 2018, 2019 and 2021: 14 floors of balconies (9 ft each), 8 panel piers a side with 7
//     double bays and 2 half bays, the blank ends' five equal strips, panel rows (5.9 ft), the base's bands and storefronts.
//   ASSUMED: the balconies' back walls, unit heights, the service court's walls and gate, the east half of the north
//     front, planters and flowers. The ground is drawn flat; Monroe St really climbs about 3 ft toward its bridge.
//
// Sources and notes: model-library/crowne-plaza-west-loop/crowne-plaza-west-loop.md
//   Size: about 21,000 triangles, 35 materials; one mesh per material, InstancedMesh for trees and planters, canvas textures up to 1024 px.
//
//   import { buildCrownePlazaWestLoop, crownePlazaWestLoopSite } from "./crowne-plaza-west-loop.js";
//   scene.add(buildCrownePlazaWestLoop({ THREE, origin: city.origin }));

const FT = 0.3048, TURN = 1.04 * Math.PI / 180, MID = [103, 72];           // the middle of the building, building feet
export const CROWNE_PLAZA_WEST_LOOP_CENTRE = [-87.6468396, 41.8807959];
export const CROWNE_PLAZA_WEST_LOOP_BBOX = [-87.64725, 41.88054, -87.64646, 41.88112];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const toXZ = ([u, v]) => { const a = (u - MID[0]) * FT, b = (v - MID[1]) * FT; return [a * CT - b * ST, -(a * ST + b * CT)]; };

const UE = 203.4;                                                          // where the site stops on the east: the building's wall
const NW_ = [-5.3, 152.9], NE_ = [UE, 150.55];                             // and on the north: the edge of the shared drive, which the 727 W. Madison model draws
const edgeV = (u) => NW_[1] + (u - NW_[0]) / (NE_[0] - NW_[0]) * (NE_[1] - NW_[1]);
const SITE = [[-2, -3.4], [UE, -3.4], NE_, [-2, edgeV(-2)]];
const CANOPY = [[106.5, edgeV(106.5)], [157.5, edgeV(157.5)], [157.5, 173], [106.5, 173]];   // the glass canopy reaches out over that drive

// The lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function crownePlazaWestLoopSite(origin = CROWNE_PLAZA_WEST_LOOP_CENTRE) {
  const C = CROWNE_PLAZA_WEST_LOOP_CENTRE, cx = (C[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - C[1]) * KY;
  return [SITE, CANOPY].map((r) => [...r, r[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; }));
}
export const crownePlazaWestLoopBuildingFootprints = crownePlazaWestLoopSite;   // the name the Development Map's list uses

// ---- plan and heights, feet
const U0 = 3.4, U1 = 203.4, S0 = -3, N1 = 146.7;                            // the base
const TS = 64.5, TN = 131.5, DEEP = 4.5;                                    // the tower, and how deep its balconies are
const ROOF = 14.5, CAP = 15.2, F0 = 20, FL = 9, NF = 14, TOP = F0 + FL * NF, TROOF = 146.6, EDGE = 148.2;   // base roof and parapet, first balcony, tower
const PIER = 12.3, PITCH = 24.7, END = (U1 - U0 - 7 * PITCH - PIER) / 2;     // piers and bays along the tower's long sides
const COURT = [6, 24.5, 52, 45];                                            // the open service court: u, v, u, v

const rng = (seed) => () => {                                               // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
// Everything below takes points as [u, h, v]; z = -v is applied when a mesh is made. a-b-c-d faces n; uvs default to feet on the face
function quad(T, a, b, c, d, n, uvs) {
  const f = (p) => [p[0], p[1], -p[2]], N = f(n), cr = cross(sub(f(b), f(a)), sub(f(c), f(a)));
  if (cr[0] * N[0] + cr[1] * N[1] + cr[2] * N[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  const vs = [a, b, c, d], uv = Math.abs(n[1]) > 0.7 ? (p) => [p[0], p[2]] : (p) => [p[0] * -n[2] + p[2] * n[0], p[1]];   // left to right as seen from outside
  const q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(vs[i][0], vs[i][1], -vs[i][2]); T.u.push(...q[i]); }
}
function box(T, u0, u1, h0, h1, v0, v1, skip = "") {                        // skip: faces nobody sees, of "e w t b n s"
  const on = (f) => !skip.includes(f);
  if (on("e")) quad(T, [u1, h0, v0], [u1, h0, v1], [u1, h1, v1], [u1, h1, v0], [1, 0, 0]);
  if (on("w")) quad(T, [u0, h0, v0], [u0, h0, v1], [u0, h1, v1], [u0, h1, v0], [-1, 0, 0]);
  if (on("t")) quad(T, [u0, h1, v0], [u1, h1, v0], [u1, h1, v1], [u0, h1, v1], [0, 1, 0]);
  if (on("b")) quad(T, [u0, h0, v0], [u1, h0, v0], [u1, h0, v1], [u0, h0, v1], [0, -1, 0]);
  if (on("n")) quad(T, [u0, h0, v1], [u1, h0, v1], [u1, h1, v1], [u0, h1, v1], [0, 0, 1]);
  if (on("s")) quad(T, [u0, h0, v0], [u1, h0, v0], [u1, h1, v0], [u0, h1, v0], [0, 0, -1]);
}
function beam(T, a, b, w, t = w) {                                          // a square-section member from a to b
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = unit(cross(s, d)), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * t / 2);
  for (const [i, j, n] of [[1, 0, s], [-1, 0, neg(s)], [0, 1, u], [0, -1, neg(u)]]) {
    const p = i ? [i, -1] : [-1, j], q = i ? [i, 1] : [1, j];
    quad(T, c(a, ...p), c(b, ...p), c(b, ...q), c(a, ...q), n);
  }
  quad(T, c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), neg(d)); quad(T, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d);
}
function drum(T, u, v, h0, h1, r0, r1, n = 12, cap = true) {                // a round post, pot or fan
  for (let i = 0; i < n; i++) {
    const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, m = (a + b) / 2, p = (t, r, h) => [u + Math.cos(t) * r, h, v + Math.sin(t) * r];
    quad(T, p(a, r0, h0), p(b, r0, h0), p(b, r1, h1), p(a, r1, h1), [Math.cos(m), 0, Math.sin(m)]);
    if (cap) { T.p.push(u, h1, -v, p(a, r1, h1)[0], h1, -p(a, r1, h1)[2], p(b, r1, h1)[0], h1, -p(b, r1, h1)[2]); T.u.push(0, 0, 0, 1, 1, 1); }
  }
}
const NORMAL = { S: [0, 0, -1], N: [0, 0, 1], E: [1, 0, 0], W: [-1, 0, 0] };
// A rectangle on a wall facing `side` in the plane c, from s0 to s1 along it (u for S and N, v for E and W); rect: texture corners
function flat(T, side, c, s0, s1, h0, h1, rect) {
  const at = (s, h) => side === "S" || side === "N" ? [s, h, c] : [c, h, s], flip = side === "N" || side === "W";
  const uvs = rect && ((l, b, r, t) => (flip ? [[r, b], [l, b], [l, t], [r, t]] : [[l, b], [r, b], [r, t], [l, t]]))(...rect);
  quad(T, at(s0, h0), at(s1, h0), at(s1, h1), at(s0, h1), NORMAL[side], uvs);
}
const outward = (side) => (side === "N" || side === "E" ? 1 : -1);

export function buildCrownePlazaWestLoop({ THREE, origin = CROWNE_PLAZA_WEST_LOOP_CENTRE, fullWalk = false } = {}) {   // fullWalk: Monroe St's walk and trees all the way to the expressway
  const C = CROWNE_PLAZA_WEST_LOOP_CENTRE, group = new THREE.Group(), body = new THREE.Group();
  group.name = "crowne-plaza-west-loop"; group.position.set((C[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - C[1]) * KY);
  const o0 = toXZ([0, 0]);
  body.name = "crowne-plaza-west-loop-body"; body.position.set(o0[0], 0, o0[1]); body.rotation.y = TURN; group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const canvasTex = (w, h, draw, rx = 1, ry = 1) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const CREAM = 0xd9d6c8, TAUPE = 0x988c83, DARK = 0x3b4650;
  // The tower's panels: on the left a pier of the long sides, 21 rows; on the right a strip of the blank ends, 18 rows
  const panelTex = canvasTex(256, 1024, (g) => {
    const r = rng(25), strip = (x, rows, square, dull) => {
      const h = 1024 / rows;
      for (let j = 0; j < rows; j++) {
        const k = 0.97 + r() * 0.05, low = j >= rows - 2, high = dull && j < 2;
        g.fillStyle = shade(TAUPE, k); g.fillRect(x, j * h, 128, h);
        g.fillStyle = j === square ? shade(DARK, 1) : shade(low || high ? TAUPE : CREAM, k * (low || high ? 1.03 : 1)); g.fillRect(x + 30, j * h, 68, h);
        g.fillStyle = "rgba(50,44,40,.55)"; g.fillRect(x, j * h, 128, 2);
      }
      g.fillStyle = "rgba(50,44,40,.5)"; for (const q of [0, 29, 97, 126]) g.fillRect(x + q, 0, 2, 1024);
      for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(70,60,50,.05)"; g.fillRect(x + r() * 124, r() * 900, 3 + r() * 6, 60 + r() * 120); }   // faint streaks
    };
    strip(0, 21, 1, false); strip(128, 18, 2, true);
  });
  // The rooms behind the balconies: glass doors in dark frames beside a plain wall, dim at the top where the floor above shades them
  const roomTex = canvasTex(512, 512, (g) => {
    const r = rng(14);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
      const x = i * 128, y = j * 256;
      g.fillStyle = "#a59d92"; g.fillRect(x, y, 128, 256);
      g.fillStyle = "#24272a"; g.fillRect(x + 10, y + 34, 108, 222);
      for (const q of [15, 66]) {
        const v = g.createLinearGradient(0, y + 38, 0, y + 252); v.addColorStop(0, "#39444c"); v.addColorStop(1, "#5e6d76");
        g.fillStyle = v; g.fillRect(x + q, y + 39, 47, 210);
        if (r() < 0.62) { g.fillStyle = r() < 0.5 ? "rgba(214,206,190,.62)" : "rgba(190,186,178,.45)"; const w = 14 + r() * 32; g.fillRect(x + q + (q > 40 ? 47 - w : 0), y + 39, w, 210); }
      }
      const s = g.createLinearGradient(0, y, 0, y + 150); s.addColorStop(0, "rgba(16,16,18,.72)"); s.addColorStop(1, "rgba(16,16,18,.12)");
      g.fillStyle = s; g.fillRect(x, y, 128, 256);
    }
  });
  // The patterned block on the balconies' side walls: interlocking pale lines over dark openings, a 3 ft tile
  const screenTex = canvasTex(128, 128, (g) => {
    g.fillStyle = "#33312f"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "#8d877e"; g.lineWidth = 7;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const x = i * 64, y = j * 64; g.strokeRect(x + 4, y + 4, 56, 56);
      g.beginPath(); if ((i + j) % 2) { g.moveTo(x + 32, y); g.lineTo(x + 32, y + 40); g.moveTo(x + 18, y + 40); g.lineTo(x + 46, y + 40); } else { g.moveTo(x, y + 32); g.lineTo(x + 40, y + 32); g.moveTo(x + 40, y + 18); g.lineTo(x + 40, y + 46); } g.stroke();
    }
  }, 1 / 3, 1 / 3);
  const railTex = canvasTex(256, 256, (g) => {                              // 4 ft of railing, 3.5 ft tall: painted bars, so they blur with distance instead of shimmer
    g.clearRect(0, 0, 256, 256); g.fillStyle = "#26282a";
    for (let i = 0; i < 12; i++) g.fillRect(i * 21.33 + 7, 0, 5, 256);
    g.fillRect(0, 0, 256, 18); g.fillRect(0, 40, 256, 9); g.fillRect(0, 226, 256, 12); g.fillRect(0, 0, 12, 256);
  });
  const brickTex = canvasTex(512, 512, (g) => {                             // long thin tan brick: 6 by 32 to a 6 ft tile
    const r = rng(68); g.fillStyle = "#7b6d5b"; g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 32; j++) for (let i = -1; i < 6; i++) { g.fillStyle = shade(0x9f8f78, 0.86 + r() * 0.26); g.fillRect(i * 85.33 + (j % 2) * 42.7 + 1, j * 16 + 1, 83, 14); }
  }, 1 / 6, 1 / 6);
  // The base's panels, 8 ft wide by its whole height: cream, taupe, cream, then taupe down to the ground
  const baseTex = canvasTex(256, 512, (g) => {
    const y = (h) => 512 * (1 - h / CAP), band = (a, b, c) => { g.fillStyle = shade(c, 1); g.fillRect(0, y(a), 256, y(b) - y(a)); g.fillStyle = "rgba(50,44,40,.6)"; g.fillRect(0, y(a), 256, 3); };
    band(15.2, 13.4, CREAM); band(13.4, 10.9, TAUPE); band(10.9, 9.3, CREAM); band(9.3, 4.9, TAUPE); band(4.9, 3.7, CREAM); band(3.7, 0, TAUPE);
    g.fillStyle = "rgba(50,44,40,.55)"; g.fillRect(0, 0, 3, 512); g.fillStyle = "rgba(40,34,30,.2)"; g.fillRect(0, y(0.9), 256, 60);
  }, 1 / 8, 1 / CAP);
  const shopTex = canvasTex(512, 256, (g) => {                              // storefront glass, a 12.35 ft bay by 9.3 ft
    const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, "#353b3f"); v.addColorStop(0.55, "#5a6265"); v.addColorStop(1, "#40464a");
    g.fillStyle = v; g.fillRect(0, 0, 512, 256); g.fillStyle = "rgba(240,205,140,.28)"; for (const x of [60, 190, 330, 440]) g.fillRect(x, 92, 34, 8);
    g.fillStyle = "rgba(205,200,186,.22)"; g.fillRect(8, 64, 60, 192); g.fillRect(420, 64, 84, 192);
    g.fillStyle = "#1f2123"; for (const x of [0, 126, 253, 380, 504]) g.fillRect(x, 0, 8, 256); g.fillRect(0, 0, 512, 8); g.fillRect(0, 58, 512, 7); g.fillRect(0, 240, 512, 16);
  });
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, 1 / w, 1 / w);
  const paverTex = (hex, seed) => canvasTex(256, 256, (g) => {              // the drive's stone blocks, 0.5 by 1 ft
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { g.fillStyle = shade(hex, 0.84 + r() * 0.32); g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30, 14); }
  }, 1 / 8, 1 / 8);
  const whiteRoof = canvasTex(1024, 512, (g) => {                           // the tower's white membrane, with the aerial's dark drain stains
    const r = rng(3); g.fillStyle = "#e3e2dc"; g.fillRect(0, 0, 1024, 512);
    for (let i = 1; i < 16; i++) { g.fillStyle = "rgba(120,115,105,.16)"; g.fillRect(i * 64, 0, 2, 512); }
    for (const [x0, y0, x1, y1, n] of [[90, 90, 360, 150, 40], [660, 150, 980, 80, 45], [230, 260, 460, 300, 36], [80, 350, 200, 430, 22], [820, 260, 950, 420, 26], [420, 330, 520, 380, 16]])
      for (let i = 0; i < n; i++) { const t = r(); g.fillStyle = `rgba(118,98,70,${0.05 + r() * 0.12})`; g.beginPath(); g.ellipse(x0 + (x1 - x0) * t + (r() - 0.5) * 30, y0 + (y1 - y0) * t + (r() - 0.5) * 26, 8 + r() * 26, 3 + r() * 9, 0, 0, 7); g.fill(); }
  });
  const ribTex = canvasTex(64, 64, (g) => { g.fillStyle = "#4d4f52"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#393b3e"; g.fillRect(0, 0, 20, 64); }, 1 / 1.2, 1);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });

  const M = {};                                                             // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  mat("panel", TAUPE, panelTex); mat("room", 0x55585a, roomTex, { roughness: 0.6 }); mat("screen", 0x55514c, screenTex);
  mat("rail", 0x2b2d2f, railTex, { transparent: true, opacity: hasDom ? 1 : 0.5, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6 });
  mat("brick", 0x9f8f78, brickTex); mat("base", TAUPE, baseTex); mat("cream", CREAM); mat("taupe", TAUPE);
  mat("shop", 0x46535c, shopTex, { roughness: 0.5, metalness: 0.05 }); mat("dark", 0x2e3032, null, { roughness: 0.65, metalness: 0.1 });
  mat("concrete", 0xc2bdb1); mat("soffit", 0x8f8a81); mat("whiteRoof", 0xe3e2dc, whiteRoof); mat("curbwhite", 0xd4d3cd);
  mat("greyRoof", 0xa3a8a4, speckle(0xa3a8a4, 4, true, 10)); mat("brownRoof", 0x5b5650, speckle(0x5b5650, 5, true, 10)); mat("strip", 0x8b8e90);
  mat("rib", 0x4d4f52, ribTex, { roughness: 0.65, metalness: 0.15 }); mat("signpanel", 0x35373a, null, { roughness: 0.7 });
  mat("unit", 0xb6b3aa, null, { roughness: 0.7, metalness: 0.1 }); mat("duct", 0xa3adb3, null, { roughness: 0.6, metalness: 0.2 }); mat("fan", 0x36383a);
  mat("steel", 0x74797d, null, { roughness: 0.6, metalness: 0.2 });
  mat("canopy", 0x8fc0c0, null, { transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, roughness: 0.5, metalness: 0.1 });
  mat("walk", 0xc9c7c1, speckle(0xc9c7c1, 7, true, 5)); mat("curb", 0xaaa69c); mat("asphalt", 0x55534f, speckle(0x55534f, 8, false, 8));
  mat("paver", 0x4c4d50, paverTex(0x5f6266, 12));
  mat("awning", 0xcbbf9f); mat("soil", 0x4f4335); mat("bark", 0x5d4c3c); mat("pot", 0x4e5355, null, { roughness: 0.7 }); mat("dumpster", 0x4a5d50);
  const leafy = hasDom ? { alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 } : { roughness: 1 };
  mat("leaf", 0x64833f, leafTex(0x64833f, 31), leafy); mat("bloom", 0xb8433a, leafTex(0xb8433a, 33), leafy);

  const B = {}, G = (m) => (B[m] ??= T0());
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p.map((v) => v * FT), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D();
  const inst = (name, m, T, places) => {                                    // one part repeated: [u, h, v, turn, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([u, h, v, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(u * FT, h * FT, -v * FT); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "crowne-plaza-west-loop-" + name; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };
  const plate = (m, ring, h, holes = []) => {                               // a level surface from a plan outline
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [ring, ...holes].flat(), T = G(m);
    for (const f of THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V))) {
      let [a, b, c] = f.map((i) => all[i]); if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) [b, c] = [c, b];
      for (const q of [a, b, c]) { T.p.push(q[0], h, -q[1]); T.u.push(q[0], q[1]); }
    }
  };
  const rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];

  // ---------------------------------------------------------------- the tower's long sides: piers and balconies
  const pick = rng(398);
  const piers = Array.from({ length: 8 }, (_, i) => U0 + END + i * PITCH);
  for (const side of ["S", "N"]) {
    const c = side === "S" ? TS : TN, o = outward(side), back = c - o * DEEP;
    for (const p of piers) {
      flat(G("panel"), side, c, p, p + PIER, F0, TOP, [0, 0, 0.5, 1]);
      for (const [q, e] of [[p, "W"], [p + PIER, "E"]]) {                   // the pier's side walls: a pale edge, then the patterned block
        const s = [c, c - o * 0.7, back].sort((a, b) => a - b), i = o > 0 ? 1 : 0;
        flat(G("concrete"), e, q, s[i], s[i + 1], F0, TOP); flat(G("screen"), e, q, s[1 - i], s[2 - i], F0, TOP);
      }
    }
    const bays = [[U0, piers[0], 1], ...piers.slice(0, 7).map((p, i) => [p + PIER, piers[i + 1], 2]), [piers[7] + PIER, U1, 1]];
    bays.forEach(([a, b, rooms], bi) => {
      const openW = bi === 0, openE = bi === 8, mid = (a + b) / 2;
      if (rooms === 2) box(G("concrete"), mid - 0.3, mid + 0.3, F0, TOP, Math.min(back, c - o * 0.9), Math.max(back, c - o * 0.9), "tb" + (o > 0 ? "s" : "n"));   // the fin between two rooms
      for (let f = 0; f < NF; f++) {
        const h = F0 + f * FL, w = (b - a) / rooms;
        for (let k = 0; k < rooms; k++) { const i = Math.floor(pick() * 4), j = Math.floor(pick() * 2); flat(G("room"), side, back, a + k * w, a + (k + 1) * w, h, h + FL - 0.65, [i / 4, j / 2, (i + 1) / 4, (j + 1) / 2]); }
        const e0 = openW ? a - 0.12 : a, e1 = openE ? b + 0.12 : b, v = [back, c + o * 0.15].sort((p, q) => p - q);
        box(G("concrete"), e0, e1, h - 0.65, h, v[0], v[1], "b" + (o > 0 ? "s" : "n") + (openW ? "" : "w") + (openE ? "" : "e"));
        quad(G("soffit"), [e0, h - 0.65, v[0]], [e1, h - 0.65, v[0]], [e1, h - 0.65, v[1]], [e0, h - 0.65, v[1]], [0, -1, 0]);
        flat(G("rail"), side, c + o * 0.02, a, b, h + 0.05, h + 3.55, [0, 0, (b - a) / 4, 1]);
        flat(G("dark"), side, c + o * 0.1, a, b, h + 3.42, h + 3.6); quad(G("dark"), [a, h + 3.6, c], [b, h + 3.6, c], [b, h + 3.6, c + o * 0.1], [a, h + 3.6, c + o * 0.1], [0, 1, 0]);
        if (openW || openE) flat(G("rail"), openW ? "W" : "E", openW ? a + 0.05 : b - 0.05, v[0] + 0.15, v[1] - 0.15, h + 0.05, h + 3.55, [0, 0, DEEP / 4, 1]);
      }
      quad(G("soffit"), [a, TOP - 0.02, Math.min(back, c)], [b, TOP - 0.02, Math.min(back, c)], [b, TOP - 0.02, Math.max(back, c)], [a, TOP - 0.02, Math.max(back, c)], [0, -1, 0]);
    });
  }
  // The blank ends: five equal strips, brick and panel in turn; the panels stand a little proud and stop below the roof
  const V0 = TS + DEEP, SW = (TN - TS - 2 * DEEP) / 5, STRIP = F0 + 18 * 5.9;
  for (const [side, u] of [["W", U0], ["E", U1]]) {
    const o = outward(side);
    flat(G("brick"), side, u, V0, V0 + 5 * SW, F0, TOP);
    for (const v of [V0 + SW, V0 + 3 * SW]) {
      flat(G("panel"), side, u + o * 0.25, v, v + SW, F0, STRIP, [0.5, 0, 1, 1]);
      flat(G("taupe"), "S", v, Math.min(u, u + o * 0.25), Math.max(u, u + o * 0.25), F0, STRIP); flat(G("taupe"), "N", v + SW, Math.min(u, u + o * 0.25), Math.max(u, u + o * 0.25), F0, STRIP);
      quad(G("taupe"), [u, STRIP, v], [u + o * 0.25, STRIP, v], [u + o * 0.25, STRIP, v + SW], [u, STRIP, v + SW], [0, 1, 0]);
    }
    for (const v of [V0, V0 + 5 * SW]) box(G("concrete"), Math.min(u, u + o * 0.06), Math.max(u, u + o * 0.06), F0, TOP, v - 0.35, v + 0.35, "tb" + (o > 0 ? "w" : "e"));   // pale corner edges
  }
  box(G("dark"), U0 + 0.4, U1 - 0.4, ROOF, F0 - 0.3, TS + 0.4, TN - 0.4, "tb");   // the dark band the tower stands on
  box(G("concrete"), U0, U1, F0 - 0.62, F0 - 0.01, TS, TN, "tb");

  // ---- the tower's roof
  const OV = 0.8, ring = (h0, h1, a, b, m) => { box(G(m), U0 - a, U1 + a, h0, h1, TS - a, TN + a, "tb"); if (b !== null) plateRing(m, h1, a, b); };
  const plateRing = (m, h, a, b) => plate(m, rect(U0 - a, TS - a, U1 + a, TN + a), h, [rect(U0 - b, TS - b, U1 + b, TN + b)]);
  ring(TOP - 1, EDGE, OV, -0.9, "dark"); plate("dark", rect(U0 - OV, TS - OV, U1 + OV, TN + OV), TOP - 1);
  { const T = G("dark"), n = T.p.length - 18, p = T.p.slice(n); for (let i = 0; i < 18; i += 9) T.p.splice(n + i, 9, ...p.slice(i, i + 3), ...p.slice(i + 6, i + 9), ...p.slice(i + 3, i + 6)); }   // that last plate is the eave's underside: face it down
  for (const [s, c, a, b] of [["N", TS + 0.9, U0, U1], ["S", TN - 0.9, U0, U1], ["E", U0 + 0.9, TS, TN], ["W", U1 - 0.9, TS, TN]]) flat(G("curbwhite"), s, c, a, b, TROOF - 0.1, EDGE);
  quad(G("whiteRoof"), [U0, TROOF, TS], [U1, TROOF, TS], [U1, TROOF, TN], [U0, TROOF, TN], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  for (const r of [[14, 82.5, 57, 84.5], [63, 82.5, 102, 84.5], [146, 82.5, 191, 84.5], [9.5, 79, 12.5, 116], [193, 79, 196, 116]]) box(G("strip"), r[0], r[2], TROOF, TROOF + 0.12, r[1], r[3], "b");
  const RTU = (T, F, u, v, w, d, h, base, fans = 2) => {                    // a rooftop unit on its curb, with fan openings on top
    box(T, u - w / 2, u + w / 2, base + 0.7, base + h, v - d / 2, v + d / 2, ""); box(G("strip"), u - w / 2 + 0.3, u + w / 2 - 0.3, base, base + 0.7, v - d / 2 + 0.3, v + d / 2 - 0.3, "tb");
    const r = Math.min(w, d) * 0.28; for (let i = 0; i < fans; i++) { const q = (i - (fans - 1) / 2) * Math.max(w, d) / Math.max(2, fans); drum(F, u + (w >= d ? q : 0), v + (w >= d ? 0 : q), base + h - 0.05, base + h + 0.18, r, r, 10); }
    box(G("fan"), u - w / 2 - 0.03, u + w / 2 + 0.03, base + h * 0.35, base + h * 0.8, v - d * 0.36, v + d * 0.36, "tbns");   // louvers
  };
  const U = G("unit"), D = G("duct"), F = G("fan");
  for (const [u, v0, v1, h] of [[60.3, 70.5, 88, 4], [104.6, 70.5, 84, 4], [155, 72, 89, 4]]) {   // three long air handlers and their ducts
    box(U, u - 2, u + 2, TROOF + 0.8, TROOF + h, v0, v1, "b"); box(G("strip"), u - 1.6, u + 1.6, TROOF, TROOF + 0.8, v0 + 1, v1 - 1, "tb");
    for (let v = v0 + 2; v < v1 - 1; v += 3) box(F, u - 2.04, u + 2.04, TROOF + 1.4, TROOF + 3.2, v, v + 1.6, "tbns");
  }
  for (const r of [[59, 88, 61.6, 97.5], [61.6, 95, 65.5, 97.5], [63.6, 91.5, 65.5, 103], [103.2, 84, 106, 94], [153.6, 89, 156.6, 97.5], [156.6, 96.8, 166, 99.6], [163.6, 92, 166, 103]]) box(D, r[0], r[2], TROOF + 0.9, TROOF + 3, r[1], r[3], "");
  for (const [u, v, w, d] of [[71, 83.5, 6, 3.4], [95, 80, 5, 3.4], [165.5, 85.5, 6, 3.6]]) RTU(U, F, u, v, w, d, 3.4, TROOF);
  for (const [u, v] of [[11, 107.5], [11, 86], [42, 101.5], [42, 93], [17, 93], [90.5, 101.5], [90.5, 93], [116, 104.5], [160.5, 101.5], [188.5, 101.5], [188.5, 93], [194.5, 108], [194.5, 86.5]]) { drum(U, u, v, TROOF, TROOF + 1.6, 0.9, 0.9, 10); drum(U, u, v, TROOF + 1.6, TROOF + 2.3, 1.7, 1.1, 10); }
  // the enclosure on top, dark ribbed metal, with the plain panels its signs hang on
  box(G("rib"), 111, 144.5, TROOF, 172, 71, 98.7, "tb"); box(G("dark"), 110.6, 144.9, 172, 172.9, 70.6, 99.1, "b"); plate("strip", rect(111.6, 71.6, 143.9, 98.1), 172.95);
  for (const [v, s] of [[70, "s"], [99.8, "n"]]) { const a = s === "s" ? 69 : 98.7, b = s === "s" ? 71 : 100.7; box(G("signpanel"), 114, 141.5, TROOF + 5, 173.6, a, b, ""); for (const u of [117, 127.7, 138.5]) box(G("steel"), u - 0.25, u + 0.25, TROOF, TROOF + 5, v - 0.25, v + 0.25, "tb"); }
  beam(G("steel"), [140, 172.9, 90], [140, 184, 90], 0.22); beam(G("steel"), [137.6, 181, 90], [142.4, 181, 90], 0.14); beam(G("steel"), [138.4, 179, 90], [141.6, 179, 90], 0.14);
  const flood = (u, v, du, dv) => {                                         // the floodlights that lean out over the parapet
    const a = [u, EDGE, v], b = [u + du * 3, EDGE + 1.7, v + dv * 3]; beam(G("dark"), a, b, 0.22); const e = [b[0] + du * 1.1, b[1] - 0.4, b[2] + dv * 1.1]; beam(G("dark"), [b[0] - du * 0.5, b[1] + 0.25, b[2] - dv * 0.5], e, 1.5, 0.7);
  };
  for (const p of piers) { flood(p + PIER / 2, TS - OV + 0.3, 0, -1); flood(p + PIER / 2, TN + OV - 0.3, 0, 1); }
  for (const v of [81, 98, 115]) { flood(U0 - OV + 0.3, v, -1, 0); flood(U1 + OV - 0.3, v, 1, 0); }

  // ---------------------------------------------------------------- the base
  const BASE = (side, c, a, b, h0 = 0, h1 = CAP) => flat(G("base"), side, c, a, b, h0, h1);
  const pierBox = (side, c, a, b) => {                                      // a storefront pier: taupe with one cream panel at mid height
    const o = outward(side), lo = Math.min(c, c - o * 0.9), hi = Math.max(c, c - o * 0.9), S = side === "N" || side === "S";
    const bx = (m, h0, h1, k) => (S ? box(G(m), a - k, b + k, h0, h1, lo - (o < 0 ? k : 0), hi + (o > 0 ? k : 0), "tb" + (o > 0 ? "s" : "n")) : box(G(m), lo - (o < 0 ? k : 0), hi + (o > 0 ? k : 0), h0, h1, a - k, b + k, "tb" + (o > 0 ? "w" : "e")));
    bx("taupe", 0, 4.4, 0); bx("cream", 4.4, 6.4, 0); bx("taupe", 6.4, 9.3, 0);
  };
  const glazed = (side, c, a, b, n, pw = 1.7) => {                          // n storefront bays between piers, glass set back, a soffit over it
    const o = outward(side), w = (b - a) / n, g = c - o * 0.85;
    for (let i = 0; i < n; i++) flat(G("shop"), side, g, a + i * w, a + (i + 1) * w, 0, 9.3, [0, 0, 1, 1]);
    for (let i = 0; i <= n; i++) pierBox(side, c, i ? a + i * w - pw / 2 - (i === n ? pw / 2 : 0) : a, i < n ? a + i * w + pw / 2 + (i ? 0 : pw / 2) : b);
    const s = [c, g].sort((p, q) => p - q);
    if (side === "N") quad(G("soffit"), [a, 9.3, s[0]], [b, 9.3, s[0]], [b, 9.3, s[1]], [a, 9.3, s[1]], [0, -1, 0]); else quad(G("soffit"), [s[0], 9.3, a], [s[1], 9.3, a], [s[1], 9.3, b], [s[0], 9.3, b], [0, -1, 0]);
    BASE(side, c, a, b, 9.3, CAP);
  };
  BASE("S", S0, U0, U1); BASE("E", U1, S0, N1);                             // Monroe St and the expressway: closed panels
  for (const [a, b] of [[8, 14], [52, 58]]) { flat(G("dark"), "E", U1 + 0.06, a, b, 9.9, 13); for (let i = 1; i < 6; i++) box(G("strip"), U1, U1 + 0.22, 9.9 + i * 0.5, 10 + i * 0.5, a + 0.15, b - 0.15, "w"); }   // louvers
  flat(G("steel"), "E", U1 + 0.08, 58, 61.4, 0.1, 7.3); flat(G("dark"), "E", U1 + 0.05, 57.7, 61.7, 0.1, 7.6);   // the door toward the expressway
  for (const u of [30, 78, 126, 172]) { flat(G("dark"), "S", S0 - 0.05, u, u + 6, 6, 8.6); for (let i = 1; i < 5; i++) box(G("strip"), u + 0.1, u + 5.9, 6 + i * 0.5, 6.1 + i * 0.5, S0 - 0.2, S0, "n"); }
  for (const [u, v, du, dv] of [[24, S0, 0, -1], [90, S0, 0, -1], [160, S0, 0, -1], [U1, 24, 1, 0], [U1, 70, 1, 0], [U1, 110, 1, 0]]) beam(G("dark"), [u, 12.4, v], [u + du * 1.6, 11.9, v + dv * 1.6], 1, 0.7);   // wall lights
  // Halsted St: panels, the service court's opening, panels, two glazed bays, the cut-back corner
  BASE("W", U0, S0, COURT[1]); BASE("W", U0, COURT[1], COURT[3], 11.4, CAP); BASE("W", U0, COURT[3], 99); glazed("W", U0, 99, 131, 2, 2.2);
  const CU = 17, CV = 131, SF = 9.3;                                        // the corner entrance, cut back under the roof
  BASE("W", U0, 131, N1, SF, CAP); BASE("N", N1, U0, CU, SF, CAP);
  plate("soffit", [[U0, 131], [CU, 131], [CU, N1], [U0, N1]], SF);
  { const T = G("soffit"), n = T.p.length - 18, p = T.p.slice(n); for (let i = 0; i < 18; i += 9) T.p.splice(n + i, 9, ...p.slice(i, i + 3), ...p.slice(i + 6, i + 9), ...p.slice(i + 3, i + 6)); }
  quad(G("shop"), [CU, 0, N1 - 0.8], [U0 + 0.8, 0, CV], [U0 + 0.8, SF, CV], [CU, SF, N1 - 0.8], [-0.7, 0, 0.72], [[1.1, 0], [0, 0], [0, 1], [1.1, 1]]);
  { const a = [CU, N1 - 0.8], b = [U0 + 0.8, CV], P = (t, out) => [a[0] + (b[0] - a[0]) * t - out * 0.7, a[1] + (b[1] - a[1]) * t + out * 0.72];   // its doors
    for (const t of [0.3, 0.42, 0.54, 0.66]) { const p = P(t, 0.1), q = P(t, 0.1); beam(G("dark"), [p[0], 0, p[1]], [q[0], SF, q[1]], 0.35); }
    for (const t of [0.4, 0.44]) { const p = P(t, 0.35); beam(G("steel"), [p[0], 2.6, p[1]], [p[0], 5, p[1]], 0.14); } }
  for (const [h0, h1, m] of [[0, 4.4, "taupe"], [4.4, 6.4, "cream"], [6.4, SF, "taupe"]]) box(G(m), U0, U0 + 2.2, h0, h1, N1 - 2.2, N1, "tb");
  // the drive: storefronts, the entrance under the canopy, then closed panels with two doors
  glazed("N", N1, CU, 106, 7); BASE("N", N1, 106, 158, 9.3, CAP); BASE("N", N1, 158, U1);
  { const g = N1 - 5; flat(G("shop"), "N", g, 108, 156, 0, 9.3, [0, 0, 4, 1]); flat(G("taupe"), "E", 107.7, g, N1, 0, 9.3); flat(G("taupe"), "W", 156.3, g, N1, 0, 9.3);
    quad(G("soffit"), [106, 9.3, g], [158, 9.3, g], [158, 9.3, N1], [106, 9.3, N1], [0, -1, 0]); pierBox("N", N1, 106, 108.5); pierBox("N", N1, 155.5, 158); pierBox("N", N1, 122.5, 124); pierBox("N", N1, 140, 141.5);
    drum(G("dark"), 132, g + 1.4, 0.2, 8.6, 3.6, 3.6, 16, false); drum(G("dark"), 132, g + 1.4, 8.6, 9.3, 3.9, 3.9, 16);   // the round door
    for (const u of [114, 117.2, 146.8, 150]) { box(G("dark"), u - 1.5, u + 1.5, 0.2, 7.6, g, g + 0.25, "bs"); flat(G("steel"), "N", g + 0.3, u + 1, u + 1.15, 2.8, 5); } }
  for (const u of [166, 188]) { flat(G("dark"), "N", N1 + 0.05, u, u + 6.4, 0.1, 7.6); flat(G("steel"), "N", N1 + 0.08, u + 0.3, u + 3.1, 0.2, 7.3); flat(G("steel"), "N", N1 + 0.08, u + 3.3, u + 6.1, 0.2, 7.3); }
  for (const [a, b] of [[17.5, 28], [41.5, 52.5], [53.5, 64.8], [66, 77.2], [91, 102]]) {   // cloth awnings over the storefronts
    for (const [d, n] of [[0, 1], [-0.12, -1]]) quad(G("awning"), [a, 10.2 + d, N1 + 0.02], [b, 10.2 + d, N1 + 0.02], [b, 9 + d, N1 + 3.5], [a, 9 + d, N1 + 3.5], [0, n, 0]);
    box(G("awning"), a, b, 8.2, 9, N1 + 3.42, N1 + 3.5, "tb");
  }
  // its roof: brown on the north strip, gray to the south, a low parapet and the court's well
  const HOLE = rect(...COURT);
  plate("greyRoof", rect(U0, S0, U1, TS + 0.4), ROOF, [HOLE]); plate("brownRoof", rect(U0, TN - 0.4, U1, N1), ROOF);
  const par = (a, b, c, d) => box(G("curbwhite"), a, c, ROOF, CAP, b, d, "b");
  par(U0 + 0.03, S0 + 0.03, U1 - 0.03, S0 + 1); par(U0 + 0.03, S0 + 1, U0 + 1, TS); par(U1 - 1, S0 + 1, U1 - 0.03, TS); par(U0 + 0.03, N1 - 1, U1 - 0.03, N1 - 0.03); par(U0 + 0.03, TN, U0 + 1, N1 - 1); par(U1 - 1, TN, U1 - 0.03, N1 - 1);
  for (const u of [76.5, 161.5]) box(G("strip"), u, u + 0.5, ROOF, ROOF + 0.25, S0 + 1, TS, "b");
  for (const [s, c, a, b] of [["N", COURT[1], COURT[0], COURT[2]], ["S", COURT[3], COURT[0], COURT[2]], ["W", COURT[2], COURT[1], COURT[3]]]) { flat(G("taupe"), s, c, a, b, 0, ROOF + 0.66); flat(G("curbwhite"), { N: "S", S: "N", W: "E" }[s], s === "N" ? c - 0.6 : c + 0.6, a, b, ROOF, ROOF + 0.7); }
  box(G("curbwhite"), COURT[0], COURT[2] + 0.6, ROOF + 0.68, ROOF + 0.72, COURT[1] - 0.6, COURT[1], "b"); box(G("curbwhite"), COURT[0], COURT[2] + 0.6, ROOF + 0.68, ROOF + 0.72, COURT[3], COURT[3] + 0.6, "b"); box(G("curbwhite"), COURT[2], COURT[2] + 0.6, ROOF + 0.68, ROOF + 0.72, COURT[1], COURT[3], "b");
  flat(G("taupe"), "E", COURT[0], COURT[1], COURT[3], 11.4, CAP); quad(G("soffit"), [U0, 11.4, COURT[1]], [COURT[0], 11.4, COURT[1]], [COURT[0], 11.4, COURT[3]], [U0, 11.4, COURT[3]], [0, -1, 0]); plate("curbwhite", rect(U0, COURT[1], COURT[0], COURT[3]), CAP - 0.02);
  flat(G("taupe"), "N", COURT[1], U0, COURT[0], 0, 11.4); flat(G("taupe"), "S", COURT[3], U0, COURT[0], 0, 11.4);
  plate("asphalt", rect(-5, COURT[1], COURT[2], COURT[3]), 0.3); box(G("dumpster"), 23, 38, 0.42, 7.5, 38, 43.6, "b"); box(G("steel"), 38, 42, 0.42, 5, 38.8, 42.8, "b"); flat(G("dark"), "W", COURT[2] - 0.05, 30, 40, 0.42, 10);
  // rooftop units and ducts, from the aerial
  for (const [u, v, w, d] of [[14.5, 139, 7, 4.6], [54, 139.5, 6.6, 5], [80.5, 138.5, 4.8, 7], [95.5, 140.3, 7, 6], [109.5, 140.3, 6, 5], [142.5, 138.5, 5, 6], [166.5, 140.5, 7, 6], [177.5, 140, 6.4, 5], [187.5, 138.8, 5, 6], [195, 138.4, 5, 6]]) RTU(U, F, u, v, w, d, 4, ROOF);
  for (const r of [[18, 139.5, 27, 142], [23, 132, 27.5, 139.5], [30, 135.5, 46, 137.8], [30, 132, 32.4, 135.5], [59, 132, 61.4, 141], [61.4, 139.4, 76, 142], [73.4, 132, 77.4, 139.4], [113, 139.4, 120.6, 141.6], [117, 132, 120.6, 139.4], [140.6, 131.9, 143, 135.6], [184.6, 131.9, 187, 136]]) box(D, r[0], r[2], ROOF + 0.8, ROOF + 2.9, r[1], r[3], "");
  for (const [u, v, w, d] of [[107.6, 55, 5, 7.4], [70.8, 42.2, 6, 7], [85.8, 42.4, 5, 6.4], [116.5, 18.4, 7, 6.4], [146, 16.4, 5.6, 6], [158, 19.4, 4.6, 6.4], [187.5, 17.6, 7.4, 4.6], [195.4, 53.4, 5.4, 6], [49, 55.6, 5, 9], [81.2, 13.2, 5, 7], [137.5, 56.6, 4.6, 6]]) RTU(U, F, u, v, w, d, 4.2, ROOF);
  for (const u of [12.3, 21.6, 27.8, 36]) { box(U, u - 2.1, u + 2.1, ROOF + 1, ROOF + 4.6, 50, 60.5, ""); box(G("strip"), u - 1.8, u + 1.8, ROOF, ROOF + 1, 51, 59.5, "tb"); for (const v of [52, 55.2, 58.4]) drum(F, u, v, ROOF + 4.55, ROOF + 4.8, 1.2, 1.2, 10); }
  for (const r of [[83, 57, 100, 59.4], [97.5, 59.4, 108.6, 61.8], [83, 59.4, 85.4, 62.4], [149, 14.8, 151.4, 21.6], [185, 10.2, 188, 15.4], [188, 10.2, 200.6, 13], [195, 56.4, 197.8, 63.8]]) box(D, r[0], r[2], ROOF + 0.9, ROOF + 3, r[1], r[3], "");
  for (const r of [[64.6, 11, 67.4, 17], [67, 3.8, 70.8, 9.6], [153.4, 53, 157.6, 61.4]]) box(D, r[0], r[2], ROOF, ROOF + 2.6, r[1], r[3], "b");
  for (const [u, v, r] of [[17, 13, 3], [42.4, 13.6, 2.1], [42.4, 6.4, 1.2], [48, 6.8, 1.2], [57, 17.4, 1.5], [92.5, 26.8, 1.3], [57, 56.4, 1.4], [57, 51.6, 1.4], [62, 58.8, 1.2], [67.4, 59.6, 1.2], [127, 0.8, 1.1], [158.8, 3.2, 0.9]]) { drum(U, u, v, ROOF, ROOF + 1.4, r * 0.6, r * 0.6, 12); drum(U, u, v, ROOF + 1.4, ROOF + 2.4, r, r * 0.55, 12); }

  // ---------------------------------------------------------------- the entrance canopy: glass on tapering ribs and four round posts
  const K0 = 107, K1 = 157, KV0 = 147.4, KV1 = 172.6, KH = (v) => 14.6 + (v - KV0) / (KV1 - KV0) * 3.4;
  for (const u of [113, 151]) for (const v of [152, 163]) drum(G("steel"), u, v, 0, KH(v) - 1.4, 0.75, 0.75, 14, false);
  for (const v of [152, 163]) box(G("steel"), K0 + 1, K1 - 1, KH(v) - 1.9, KH(v) - 0.9, v - 0.5, v + 0.5, "");
  for (let i = 0; i < 7; i++) { const u = K0 + 1.6 + i * (K1 - K0 - 3.2) / 6; beam(G("steel"), [u, KH(KV0) - 0.8, KV0 + 0.4], [u, KH(163) - 0.75, 163], 0.42, 0.9); beam(G("steel"), [u, KH(163) - 0.65, 163], [u, KH(KV1) - 0.45, KV1 - 0.8], 0.36, 0.55);
    for (const v of [150, 158, 166, 171]) box(G("steel"), u - 0.55, u + 0.55, KH(v) - 0.42, KH(v) - 0.12, v - 0.12, v + 0.12, "b"); }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {                 // 18 sheets with open joints
    const a = K0 + i * (K1 - K0) / 6 + 0.08, b = K0 + (i + 1) * (K1 - K0) / 6 - 0.08, v0 = KV0 + j * (KV1 - KV0) / 3 + 0.08, v1 = KV0 + (j + 1) * (KV1 - KV0) / 3 - 0.08;
    quad(G("canopy"), [a, KH(v0), v0], [b, KH(v0), v0], [b, KH(v1), v1], [a, KH(v1), v1], [0, 1, 0]);
  }

  // ---------------------------------------------------------------- ground: the drive, its pale bands, the sidewalks
  const WK = 0.328, DR = 0.131;                                             // 10 and 4 cm: the 727 W. Madison model's walk and drive, which these meet
  plate("paver", [[CU, N1 - 5.2], [UE, N1 - 5.2], NE_, [CU, edgeV(CU)]], DR);
  // Halsted St's walk, wide and level at the drive's mouth; Monroe St's walk with rounded corners
  const arc = (cx, cy, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const WEND = 112.6;                                                       // Monroe St's walk stops here unless fullWalk: other models draw the bridge approach
  const curbRing = [[-5.3, COURT[1]], ...arc(5.7, -4.5, 11, 180, 270), ...(fullWalk ? [[193, -15.5], ...arc(193, -5.1, 10.4, 270, 360), [U1, S0]] : [[WEND, -15.5], [WEND, S0]]), [U0, S0], [U0, COURT[1]]];
  const upper = [[-5.3, COURT[3]], [U0, COURT[3]], [U0, 131], [CU, 131], [CU, edgeV(CU)], NW_];
  const inset = (r, d) => r.map((p, i) => { const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], n1 = unit([-(p[1] - a[1]), p[0] - a[0], 0]), n2 = unit([-(b[1] - p[1]), b[0] - p[0], 0]), k = d / Math.max(0.3, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k]; });
  const pits = (fullWalk ? [40, 66, 91, 116.3, 146, 171.3] : [40, 66, 91]).map((u) => rect(u - 2.4, -14, u + 2.4, -9)), pitsW = [rect(-4.4, 85, -0.6, 92), rect(-4.4, 109.5, -0.6, 116)];
  plate("walk", curbRing, WK, pits); plate("walk", upper, WK, pitsW);
  for (const r of [...pits, ...pitsW]) plate("soil", r, WK - 0.1);
  for (const [r, n] of [[curbRing, fullWalk ? 20 : 11], [upper, 0]]) {                      // the curb: a pale stone edge and its face to the street
    const seg = n ? r.slice(0, n) : [r[5], r[0]], q = inset(r, 0.55), qs = n ? q.slice(0, n) : [q[5], q[0]];
    for (let i = 1; i < seg.length; i++) { const a = seg[i - 1], b = seg[i]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.01) continue; quad(G("curb"), [a[0], WK + 0.06, a[1]], [b[0], WK + 0.06, b[1]], [qs[i][0], WK + 0.06, qs[i][1]], [qs[i - 1][0], WK + 0.06, qs[i - 1][1]], [0, 1, 0]); quad(G("curb"), [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], WK + 0.06, b[1]], [a[0], WK + 0.06, a[1]], [b[1] - a[1], 0, -(b[0] - a[0])]); }
  }
  // ---- planting, pots, lamps
  const leaves = (n, R, h, r0, seed, fine = 1) => {                                   // overlapping leafy blobs with smooth normals
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.4) * R * 1.3 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]);
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 0.9 * fine + i * 0.37, uv.getY(j) * s * 0.6 * fine + i * 0.21); T.n.push(...m);
      }
    }
    return T;
  };
  const trees = [[40, 1.05], [66, 0.8], [91, 0.95], [116.3, 0.75], [171.3, 0.9]].filter(([u]) => fullWalk || u < WEND).map(([u, k], i) => [u, WK - 0.1, -11.5, i * 2.1, k]).concat([[-2.5, WK - 0.1, 88.5, 1, 1.15], [-2.5, WK - 0.1, 112.8, 3, 0.7]]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 9, 0.1], 0.55); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8]]) beam(T, [0.15, 8.4, 0.1], [x, 14, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(15, 6.4, 15, 2.5, 5, 1.5), trees);
  const pots = [[14.2, WK, 151.2, 0, 1.1], [11, WK, 150.6, 2, 0.9], [1, WK, 149.6, 1, 1.1], [3.6, WK, 150, 3, 0.95]];
  inst("pots", "pot", part((T) => { drum(T, 0, 0, 0, 2.9, 0.75, 1.25, 12); }), pots);
  inst("pot-leaves", "leaf", leaves(4, 1.35, 3.4, 0.95, 3, 3), pots); inst("pot-flowers", "bloom", leaves(5, 1.6, 3.8, 0.45, 8, 4), pots);
  inst("bollards", "dark", part((T) => drum(T, 0, 0, 0, 3.2, 0.28, 0.28, 8)), [[2, WK - 0.05, COURT[1] - 0.9], [2, WK - 0.05, COURT[3] + 0.9]]);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `crowne-plaza-west-loop-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size };
  return group;
}
