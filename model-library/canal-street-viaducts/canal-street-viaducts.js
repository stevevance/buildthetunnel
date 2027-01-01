// Canal St's raised roadway, Chicago, from Van Buren St to Roosevelt Rd, with the raised part of Harrison St and the ramps down Van Buren,
// Harrison, Polk and Taylor Sts to Clinton St. Canal runs about 3 m above the ground beside Union Station's south tracks. The buildings
// along it open onto it, so on a flat map each must be lifted to its street (LIFTS below).
//
// Coordinates: local metres from CANAL_STREET_VIADUCTS_CENTRE, x east, z south, y up. y = 0 is the ground around, 180.8 m NAVD88 (Clinton St).
// Measured: every elevation, the 2022 Cook County LiDAR's bare earth along each street's center line, every 12 m or less (+-0.1 m); center lines,
//   OpenStreetMap; curbs and walls, the 2025 county aerial (+-0.7 m; Harrison St east of Canal St +-0.3 m).
// Assumed: walls, openings, railings and lamps, which no photo was used for; lane lines (the aerial shows Canal St north of Harrison St torn up for
//   rebuilding, so this is its finished state); the last 25 m at Roosevelt Rd, eased down 0.6 m to meet the ground.
// Left out: the Congress Pkwy ramps that cross Canal St, the Harrison St bridge, the rail yards, and Canal St north of Van Buren St (it stays up there).
// Sources: canal-street-viaducts.md.
//
//   scene.add(buildCanalStreetViaducts({ THREE, origin }));
// Options: plinths (true): the lower walls of the Old Post Office and Canal Station, which their own models leave out.
export const CANAL_STREET_VIADUCTS_CENTRE = [-87.6393, 41.8716];
export const CANAL_STREET_VIADUCTS_GROUND_NAVD88 = 180.8;
const C0 = CANAL_STREET_VIADUCTS_CENTRE, KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(C0[1]);
export const CANAL_STREET_VIADUCTS_BBOX = [C0[0] - 132 / KX, C0[1] - 456 / KY, C0[0] + 236 / KX, C0[1] + 602 / KY].map((v) => +v.toFixed(6));
/** How far to lift each building's model, whose y = 0 is its street, so it stands on these decks (metres). */
export const LIFTS = { "serverfarm-ch1": 3.4, "canal-station": 3.4, "us-customs-house": 3.05, "usps-chicago-pdc": 2.76, "old-post-office": 2.7, "southgate-market": 1.8, "the-maxwell": 1.6, "canal-street-stores": 0.55, "portillos-taylor-street": 0.8, "usps-vehicle-maintenance": 3.25 };
export function canalStreetViaductsBuildingFootprints() { return []; }
export const canalStreetViaductsSite = canalStreetViaductsBuildingFootprints;                                                       // streets: they replace no building

const table = (T) => (t) => { if (t <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (t <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (t - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[T.length - 1][1]; };
const G = CANAL_STREET_VIADUCTS_GROUND_NAVD88, elev = (T) => table(T.map(([t, h]) => [t, h - G]));
// elevations along each street, NAVD88 (2022 LiDAR); Canal by z, the others by x
const CANAL = elev([[-312, 183.7], [-261, 183.8], [-188, 183.9], [-107, 184.1], [-28, 184.2], [107, 184.2], [162, 184.1], [204, 184.0], [227, 183.7], [252, 183.3], [276, 182.8], [300, 182.4], [324, 181.9], [371, 181.6], [430, 181.42], [455, 180.84]]);
const NORTHBOUND = elev([[-598, 182.95], [-574, 183.0], [-539, 182.4], [-515, 182.3], [-491, 181.5], [-466, 180.84], [-418, 180.84], [-394, 181.5], [-370, 182.5], [-345, 183.1], [-312, 183.7]]);   // past the post office
const SOUTHBOUND = elev([[-598, 182.7], [-574, 182.7], [-528, 182.8], [-482, 183.2], [-412, 183.4], [-346, 183.1], [-312, 183.3]]);
const HARRISON = elev([[-127, 180.82], [-113, 181.3], [-99, 181.7], [-67, 182.5], [-36, 183.3], [-18, 183.7], [19, 183.9], [92, 184.2], [153, 183.9], [201, 183.7], [232, 184.0]]);
const POLK = elev([[-122, 180.84], [-108, 181.2], [-83, 182.0], [-58, 182.8], [-34, 183.5], [-5, 184.1]]);
const TAYLOR = elev([[-116, 180.84], [-101, 181.2], [-76, 182.1], [-52, 182.8], [-28, 183.4], [0, 184.0], [16, 184.2], [39, 184.6], [62, 185.3], [98, 186.28], [107, 186.32]]);
const VANBUREN = elev([[-128, 180.86], [-111, 181.3], [-88, 181.7], [-66, 182.2], [-43, 182.7], [-26, 183.0], [24, 183.25], [62, 183.4], [99, 183.7], [127, 184.2]]);
// Canal St's cross-section by z: outer edge and curb on the west, curb and outer edge on the east
const WO = table([[-312, -27.2], [-245, -27], [-160, -23.8], [-70, -21.7], [0, -20], [100, -16.8], [180, -13.8], [300, -8.8], [400, -5.8], [455, -5.6]]), WC = table([[-312, -19.5], [-245, -18.2], [-160, -16.8], [-70, -13.8], [0, -10.8], [100, -8], [180, -7.5], [300, -3.8], [400, -1.2], [455, -1]]);
const EC = table([[-312, -2.4], [-290, -1.8], [-245, 0.6], [-160, 1.6], [-70, 3.4], [-40, 8.8], [100, 12.4], [180, 13], [300, 12.8], [400, 17], [455, 17.4]]), EO = table([[-312, 3.6], [-245, 4.8], [-160, 6.6], [-62, 8.9], [-40, 13.7], [100, 15.8], [180, 16], [300, 20], [400, 21.6], [455, 21.4]]);

// building outlines [lon, lat] and how high their streets stand: the Old Main Post Office and Canal Station (OpenStreetMap, as in their own models)
const PLINTHS = [[[[-87.6393635,41.8766486],[-87.6380729,41.8766688],[-87.6380126,41.8745174],[-87.639303,41.8744973]],2.7],[[[-87.6391414,41.8719199],[-87.6383083,41.8719371],[-87.6382649,41.8705272],[-87.6390942,41.8705154],[-87.6391094,41.8709732],[-87.6390525,41.8709742],[-87.6390687,41.8714602],[-87.6391262,41.8714592]],3.4]];

export function buildCanalStreetViaducts({ THREE, origin = C0, plinths = true }) {
  const g = new THREE.Group(); g.name = "canal-street-viaducts"; g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  let seed = 77; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const tex = (w, h, draw) => { if (typeof document === "undefined") return null; const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const speck = (c, w, h, n, a, l) => { for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.6 ? "rgba(40,36,32," + a * rnd() + ")" : "rgba(255,250,240," + a * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * l); } };
  const roadTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#8b8a86"; c.fillRect(0, 0, w, h); speck(c, w, h, 2600, 0.07, 3); });
  const walkTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#c6bfb2"; c.fillRect(0, 0, w, h); speck(c, w, h, 900, 0.1, 4); c.fillStyle = "rgba(80,72,62,.4)"; for (let i = 0; i < 4; i++) { c.fillRect(i * 64, 0, 1.5, h); c.fillRect(0, i * 64, w, 1.5); } });   // 6 m
  const wallTex = tex(256, 128, (c, w, h) => { c.fillStyle = "#b9b1a2"; c.fillRect(0, 0, w, h); speck(c, w, h, 1100, 0.14, 26); c.fillStyle = "rgba(70,62,52,.5)"; c.fillRect(0, 0, 2, h); c.fillRect(w / 2, 0, 1.5, h); });   // 12 x 6 m
  const M = {}, mat = (n, color, map, s) => { M[n] = { m: new THREE.MeshStandardMaterial({ color, map: map || null, roughness: 0.95, name: "canal-" + n }), s, p: [], n: [], t: [] }; };
  mat("road", "#ffffff", roadTex, [14, 14]); mat("walk", "#ffffff", walkTex, [6, 6]); mat("wall", "#ffffff", wallTex, [12, 6]); mat("dark", "#34363a", null, [1, 1]); mat("white", "#e9e7e0", null, [1, 1]); mat("yellow", "#d8a83c", null, [1, 1]); mat("steel", "#5b6163", null, [1, 1]);
  const quad = (m, P, hint, uv) => { const k = M[m], [a, b, c, d] = P, e = b.map((v, i) => v - a[i]), f = d.map((v, i) => v - a[i]), q = c.map((v, i) => v - b[i]), h = Math.hypot(...f) > 1e-6 ? f : q; let n = [e[1] * h[2] - e[2] * h[1], e[2] * h[0] - e[0] * h[2], e[0] * h[1] - e[1] * h[0]]; const l = Math.hypot(...n); if (l < 1e-7) return; const flip = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0; n = n.map((v) => v / l * (flip ? -1 : 1));
    const Q = uv || P.map((p) => [p[0], -p[2]]); for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { k.p.push(...P[i]); k.n.push(...n); k.t.push(Q[i][0] / k.s[0], Q[i][1] / k.s[1]); } };
  const UP = [0, 1, 0];
  // A street: ax "z" runs along z (offsets are x), "x" along x (offsets are z). Every edge and height is a function of the station t
  const street = (ax, h) => { const P = ax === "z" ? (t, o, y) => [o, y, t] : (t, o, y) => [t, y, o], out = (s) => (ax === "z" ? [s, 0, 0] : [0, 0, s]);
    const cuts = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };
    const top = (m, a, b, o0, o1, dy) => { const T = cuts(a, b, 8); for (let i = 1; i < T.length; i++) { const s = T[i - 1], e = T[i]; quad(m, [P(s, o0(s), h(s) + dy), P(e, o0(e), h(e) + dy), P(e, o1(e), h(e) + dy), P(s, o1(s), h(s) + dy)], UP); } };
    const face = (m, a, b, o, y0, y1, side) => { const T = cuts(a, b, 8); for (let i = 1; i < T.length; i++) { const s = T[i - 1], e = T[i]; quad(m, [P(s, o(s), y0(s)), P(e, o(e), y0(e)), P(e, o(e), y1(e)), P(s, o(s), y1(s))], out(side), [[s, y0(s)], [e, y0(e)], [e, y1(e)], [s, y1(s)]]); } };
    const K = (o, d) => (t) => o(t) + d;
    return { top, face,
      road: (a, b, o0, o1) => top("road", a, b, o0, o1, -0.14),
      // a sidewalk with its curb: c the curb's side, w the outer edge
      walk: (a, b, c, w, side) => { top("walk", a, b, c, w, 0); face("walk", a, b, c, (t) => h(t) - 0.15, h, -side); },
      // the wall under an outer edge down to the ground, with a parapet and a rail; bays: dark openings between piers
      wall: (a, b, w, side, { rail = true, bays = false } = {}) => { const p = (t) => h(t) + 0.45; face("wall", a, b, w, () => 0, rail ? p : h, side); if (rail) { face("wall", a, b, K(w, -0.3 * side), h, p, -side); const T = cuts(a, b, 8); for (let i = 1; i < T.length; i++) { const s = T[i - 1], e = T[i]; quad("wall", [P(s, w(s), p(s)), P(e, w(e), p(e)), P(e, w(e) - 0.3 * side, p(e)), P(s, w(s) - 0.3 * side, p(s))], UP); }
          for (const dy of [0.62, 1.05]) for (const d of [0.03, -0.03]) face("steel", a, b, K(w, (-0.15 + d) * side), (t) => h(t) + dy, (t) => h(t) + dy + 0.07, d > 0 ? side : -side); for (const t of cuts(a, b, 2.5)) for (const d of [0.04, -0.04]) face("steel", t - 0.04, t + 0.04, K(w, (-0.15 + d) * side), h, (q) => h(q) + 1.12, d > 0 ? side : -side); }
        if (bays) for (let t = a + 1; t + 6 <= b; t += 7.5) if (Math.min(h(t), h(t + 6)) > 2) face("dark", t, t + 6, K(w, 0.04 * side), () => 0, (q) => h(q) - 0.95, side); },
      end: (t, o0, o1, side) => { const n = ax === "z" ? [0, 0, side] : [side, 0, 0]; quad("wall", [P(t, o0, 0), P(t, o1, 0), P(t, o1, h(t)), P(t, o0, h(t))], n, [[o0, 0], [o1, 0], [o1, h(t)], [o0, h(t)]]); },
      line: (m, a, b, o, w, dash = 0) => { for (let t = a; t < b - 0.5; t += dash ? dash * 3 : b - a) top(m, t, Math.min(b, t + (dash || b - a)), K(o, -w / 2), K(o, w / 2), -0.115); },
      zebra: (t, o0, o1) => { for (let o = Math.min(o0, o1) + 0.6; o < Math.max(o0, o1) - 0.6; o += 1.25) top("white", t - 1.5, t + 1.5, () => o, () => o + 0.6, -0.112); },
      lamps: (a, b, step, o, side) => { for (let t = a; t <= b; t += step) lamp(P(t, o(t), h(t)), ax === "z" ? [-side, 0] : [0, -side]); } }; };
  const lampAt = [], lamp = (p, d) => lampAt.push([p, d]);
  const mid = (f, a, k = 0.5) => (t) => f(t) + (a(t) - f(t)) * k, C = (v) => () => v;

  // ---- Canal St, Harrison St to Roosevelt Rd ----
  const S = street("z", CANAL), zN = -322, zS = 455, xc = mid(WC, EC);
  S.road(zN, zS, (z) => (z < -301 || (z > -60 && z < -33) || (z > 193 && z < 220) ? WO(z) : WC(z) - (z < -186 ? 2.6 : z > 25 && z < 121 ? 4.6 : 0)), (z) => (z < -303 || (z > 191 && z < 213) || (z > -63 && z < -37) ? EO(z) : EC(z) + (z < 126 ? 2.4 : 0)));
  for (const [a, b, rail] of [[-186, -126, true], [-126, -60, false], [-33, 25.6, true], [120.4, 193, true], [220, 455, true]]) { S.walk(a, b, WC, WO, -1); S.wall(a, b, WO, -1, { rail: rail && b < 330 }); }
  for (const [a, b] of [[-186, -126], [-33, 25.6], [126, 193], [220, 320]]) S.lamps(a + 8, b, 30, (z) => WC(z) - 0.8, -1);
  for (const [a, b, rail] of [[126, 191, true], [213, 260, true], [260, 455, false]]) { S.walk(a, b, EC, EO, 1); S.wall(a, b, EO, 1, { rail, bays: rail }); }
  S.lamps(140, 185, 30, (z) => EC(z) + 0.8, 1);                                            // southgate-market has its own, south of Taylor St
  S.wall(-63, -37, EO, 1, { rail: false });                                                                                // under the post office's truck gate
  for (const [a, b] of [[-296, -65], [-29, 188], [225, 446]]) { for (const d of [-0.16, 0.16]) S.line("yellow", a, b, (z) => xc(z) + d, 0.12); for (const k of [0.27, 0.73]) S.line("white", a, b, mid(WC, EC, k), 0.12, 3); }
  for (const z of [-299, -62.5, -31, 190.5, 222.5]) S.zebra(z, WC(z), EC(z));

  // ---- Canal St past the post office: two one-way roadways; the northbound one dips under the Congress Pkwy ramps ----
  { const N = street("z", NORTHBOUND), n0 = table([[-598, -33], [-540, -34], [-466, -33], [-418, -32.6], [-345, -30], [-322, -26]]), n1 = table([[-598, -16], [-560, -21], [-540, -23], [-466, -22.5], [-394, -20.5], [-345, -17], [-322, -4]]);
    N.road(-598, -322, n0, n1); N.wall(-556, -322, n1, 1, { rail: true }); N.line("white", -556, -330, mid(n0, n1), 0.12, 3);
    const B = street("z", SOUTHBOUND); for (const [a, b] of [[-598, -466], [-412, -322]]) { const e0 = C(-51.5), c0 = C(-48.4), e1 = b < -400 ? n0 : table([[-412, -32.8], [-345, -30.2], [-322, -26.2]]); B.road(a, b, c0, e1); B.walk(a, b, c0, e0, -1); B.wall(a, b, e0, -1, { rail: false }); B.line("white", a, b, mid(c0, e1), 0.12, 3);
      B.face("wall", a, b, e1, (z) => Math.min(NORTHBOUND(z) - 0.2, SOUTHBOUND(z)), (z) => SOUTHBOUND(z) - 0.14, 1); if (b < -400) { B.end(b, -51.5, -33, 1); B.end(a, -51.5, -33, -1); } else B.end(a, -51.5, -33, -1); } N.end(-598, -33, -16, -1); }

  // ---- the cross streets: north curb and edge, south curb and edge, by z ----
  const cross = (h, x0, x1, nO, nC, sC, sO, o = {}) => { const X = street("x", h), f = (v) => (typeof v === "number" ? C(v) : v); X.road(x0, x1, f(o.roadN ?? nC), f(o.roadS ?? sC));
    if (!o.noN) { X.walk(x0, x1, f(nC), f(nO), -1); X.wall(x0, x1, f(nO), -1, { rail: o.rail !== false, bays: o.bays }); } if (!o.noS) { X.walk(x0, x1, f(sC), f(sO), 1); X.wall(x0, x1, f(sO), 1, { rail: o.rail !== false, bays: o.bays }); }
    const m = (nC + sC) / 2; for (const d of [-0.16, 0.16]) X.line("yellow", x0 + 6, x1 - 6, C(m + d), 0.12); return X; };
  { const X = cross(HARRISON, -127, -27, -322.2, -318.6, -306, -302.6, { noS: true, rail: false }); X.lamps(-110, -40, 32, C(-319.4), -1); X.zebra(-30, -318.6, -306);
    X.face("wall", -127, -27, C(-304.6), C(0), (x) => HARRISON(x) - 0.14, 1); X.top("road", -127, -27, C(-306), C(-304.6), -0.14); }
  // Harrison St from Canal St to the bridge. It isn't square to Canal: every edge drifts north going east (2025 aerial, +-0.3 m). This model draws both
  // sidewalks whole, out to the post office's wall on the north and the mail plant's terrace wall on the south, and lifts them onto the bridge's
  { const nO = table([[4, -322.1], [107, -324.3], [117, -324.9], [190, -325.4], [232, -325.9]]), nC = table([[4, -319.8], [25, -320], [90, -320.6], [150, -321.1], [200, -321.8], [232, -322.2]]);
    const sC = table([[4, -305], [50, -305.4], [90, -306.3], [130, -307.2], [170, -308.1], [200, -308.6], [232, -308.75]]), sO = table([[4, -301.9], [197, -305.5], [232, -305.1]]);
    const on = table([[205, 0], [232, 1]]), hR = (x) => HARRISON(x) + 0.14 * on(x), hW = (x) => hR(x) + 0.3 * on(x), X = street("x", hR), Y = street("x", hW), m = mid(nC, sC);   // on: up to the bridge's road and walks
    X.road(4, 232, nC, sC); for (const d of [-0.16, 0.16]) X.line("yellow", 10, 231, (x) => m(x) + d, 0.12); X.zebra(6.5, nC(6.5), sC(6.5));
    for (const [c, w, k] of [[nC, nO, -1], [sC, sO, 1]]) { Y.top("walk", 4, 232, c, w, 0); Y.face("walk", 4, 232, c, (x) => hR(x) - 0.15, hW, -k); }
    for (const [a, b, rail] of [[4, 107, false], [107, 117, true], [117, 190, false], [190, 232, true]]) Y.wall(a, b, nO, -1, { rail });                     // buildings stand against the rest
    Y.wall(4, 197, sO, 1, { rail: false }); Y.wall(197, 232, sO, 1); X.end(232, -325.9, -305.1, 1); Y.lamps(20, 230, 34, (x) => nC(x) - 0.8, -1); }
  { const X = cross(POLK, -122, -20.5, -59.8, -55.5, -37.2, -33.2, { rail: false }); X.lamps(-108, -30, 32, C(-36.4), 1); X.zebra(-23, -55.5, -37.2); }
  { const X = cross(TAYLOR, -116, -13.2, 193, 197, 215.4, 219.6, { rail: false }); X.lamps(-100, -20, 32, C(196.2), -1); X.zebra(-16, 197, 215.4); }
  { const X = cross(TAYLOR, 15.9, 98.4, 191, 193.6, 210.4, 213, { bays: true }); X.road(98.4, 107, C(193.6), C(213)); X.walk(98.4, 107, C(193.6), C(191), -1); X.wall(98.4, 107, C(191), -1, { bays: true }); X.end(107, 191, 213, 1);   // past 98.4 it opens south, onto southgate-market's garage ramp
    X.lamps(30, 90, 30, C(192.8), -1); X.zebra(18.5, 193.6, 210.4); }
  { const X = cross(VANBUREN, -128, -51.5, -584.6, -580.8, -565.4, -561.8, { rail: false }); X.lamps(-110, -56, 27, C(-581.6), -1); X.zebra(-54, -580.8, -565.4); }
  { const X = cross(VANBUREN, -16, 127, -592, -588, -567.6, -563.6); X.end(127, -592, -563.6, 1); X.lamps(0, 120, 30, C(-588.8), -1); X.zebra(-13.5, -588, -567.6); }

  // ---- the lower walls of two buildings whose models start at the street ----
  if (plinths) { const ring = (pts, y1) => { const A = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? 1 : -1; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / L * A, 0, -(q[0] - p[0]) / L * A];
        quad("wall", [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], n, [[0, 0], [L, 0], [L, y1], [0, y1]]); const N = Math.floor(L / 9); if (N > 3) for (let k = 0; k < N; k++) { const at = (s) => [p[0] + (q[0] - p[0]) * s / L + n[0] * 0.05, p[1] + (q[1] - p[1]) * s / L + n[2] * 0.05], a = at((k + 0.5) * L / N - 2.6), b = at((k + 0.5) * L / N + 2.6); quad("dark", [[a[0], 0.3, a[1]], [b[0], 0.3, b[1]], [b[0], y1 - 0.6, b[1]], [a[0], y1 - 0.6, a[1]]], n); } }); };
    const ll = ([lon, lat]) => [(lon - C0[0]) * KX, (C0[1] - lat) * KY]; for (const [pts, y] of PLINTHS) ring(pts.map(ll), y); }

  for (const k of Object.values(M)) { if (!k.p.length) continue; const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(k.t, 2)); const m = new THREE.Mesh(b, k.m); m.name = k.m.name; m.castShadow = m.receiveShadow = true; g.add(m); }
  { const parts = [[new THREE.CylinderGeometry(0.07, 0.11, 9, 6).translate(0, 4.5, 0)], [new THREE.BoxGeometry(2.2, 0.09, 0.09).translate(1.1, 8.9, 0)], [new THREE.BoxGeometry(0.7, 0.14, 0.3).translate(2.2, 8.85, 0)]], o = new THREE.Object3D();
    for (const [geo] of parts) { const I = new THREE.InstancedMesh(geo, M.steel.m, lampAt.length); I.name = "canal-lamps"; lampAt.forEach(([p, d], i) => { o.position.set(p[0], p[1], p[2]); o.rotation.y = Math.atan2(-d[1], d[0]); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); g.add(I); } }
  return g;
}
