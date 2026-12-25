/*
 * The Halsted St and Chicago Ave viaducts, Chicago, as the cab-ride film draws them: the two streets meet on one deck over
 * the railroad at Chicago/Halsted (800 N / 800 W), each climbing to it between retaining walls and crossing the tracks on
 * steel girders and open concrete piers. Halsted has two lanes each way with turn lanes and raised bike lanes, stays up north of Chicago
 * Ave and crosses the North Branch on its bascule bridge (leaves down), then comes down on fill; Chicago Ave has a red bus
 * lane and a lane each way, with turn lanes, comes down east of the viaduct and crosses the river at street level. On the decks: street
 * lights, the intersection's signals, CTA's four bus stops and a #8 bus at the northbound one. Pulled out of the film's
 * inline scene (assets/cab-ride.js, "the Halsted St and Chicago Ave viaducts", VIA_DECK) for Chicago Cityscape's
 * Development Map (Steven, 2026-12-10, preferring it to the LiDAR-measured module that was here, commit 77f7a35); since
 * 2026-12-25 the film draws this model too (canvas, framePosts and foot are its options).
 *
 * Redrawn December 24, 2026 after CDOT's aerial photo of that month and its June 2024 plans (WIDTHS): the pale concrete
 * decks, Halsted's flare toward Chicago Ave, the cut-back corners, the lanes and their markings, and the hatched median down
 * the south ramp. Chicago Ave's lanes east of Halsted are the plan's: in the photo that side wasn't finished. The 2022 LiDAR
 * agrees with the widths south of Chicago Ave (13-14.3 m east of the street's line, about 10 m west).
 *
 * Coordinates: local metres round CHICAGO_HALSTED_VIADUCTS_CENTRE, x east, y up, z south; the builder places the group at
 * the centre's offset from `origin`. y = 0 is grade at the ramps' feet, 180.5 m NAVD88 (the datum of
 * assets/chicago-halsted-station.js). Inside, everything is built in the film's frame (its origin FILM_ORIGIN) and the
 * group is moved onto the centre at the end.
 *
 * As in the film (see its notes there):
 *   - Halsted on its real line (OSM's ways, 2026-11-28, as HAL_LINE); Chicago Ave straight along z -3600.
 *   - The deck 8.4 m up (ASSUMED: the 2022 LiDAR reads 6.2-6.9 m; the film keeps the height its station was designed to),
 *     16 m wide at the ends and up to 32 m at the crossing (WIDTHS); ramps 110 m long; Halsted's south ramp on fill (LiDAR); north of Chicago Ave it comes down to the river
 *     (deck 6.4 / 6.0 / 5.0 m at the south bank, mid-span and north bank, LiDAR) and to grade 185 m past it.
 *   - Spans wherever the deck is 4.6 m or more up and over the whole railway; piers about 28 m apart, their columns kept off
 *     the tracks, platforms and stairs; over the railway, rows along it (2026-12-25): the middle of the island, and beyond the one freight track.
 *   - The rail corridor and its tracks, the station's platforms and the overhead's frame posts that the piers keep clear of,
 *     from the film's alignment (model-library/chicago-halsted-station/scripts/standalone-probe-viaduct.mjs, .json).
 *   - Halsted's east parapet opens where the Chicago/Halsted station's mezzanine meets it (stationOpening).
 * No surface parking lots in the model. Counts: see userData.counts.
 */
export const CHICAGO_HALSTED_VIADUCTS_CENTRE = [-87.64776, 41.89640];
export const CHICAGO_HALSTED_VIADUCTS_GROUND_NAVD88 = 180.5;

const C0 = CHICAGO_HALSTED_VIADUCTS_CENTRE, KX = 111320 * Math.cos(C0[1] * Math.PI / 180), KZ = 111070;
const FILM_ORIGIN = [-87.620063, 41.863968], FKX = 111320 * Math.cos(FILM_ORIGIN[1] * Math.PI / 180);
// the film's frame to local metres: x scaled (the two frames' metres east differ by 0.04%), and shifted
const SX = KX / FKX, FX0 = (FILM_ORIGIN[0] - C0[0]) * KX, FZ0 = (C0[1] - FILM_ORIGIN[1]) * KZ;
const fromFilm = ([x, z]) => [FX0 + x * SX, FZ0 + z];
const toLL = ([x, z]) => [C0[0] + x / KX, C0[1] - z / KZ];
const lonLat = (lon, lat) => ({ x: (lon - FILM_ORIGIN[0]) * FKX, z: (FILM_ORIGIN[1] - lat) * KZ });   // into the film's frame
const smooth = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };

// ---------- from the film ----------
const VIA_DECK = 8.4, VIA_HALF = 8, VIA_CZ = -3600;
// Halsted St's real centreline from Erie St to north of the river, [z, x] in the film's frame, from OSM's Halsted ways
// (2026-11-28): the at-grade street (ways 337517720, 990135815, 621300836), the middle of the two one-way carriageways round
// the station (464711479/621625478 and the viaduct ways 242897402-621625482), the bascule bridge (24231504) and the street
// north of it (624683181, 623095622, 242897403). It meets the city's at-grade Halsted at both ends with no jog
const HAL_LINE = [[-3241.2, -2290.0], [-3297.8, -2290.6], [-3324.4, -2291.3], [-3397.9, -2293.0], [-3443.5, -2293.9], [-3510.5, -2293.4],
  [-3557, -2294.5], [-3602.7, -2295.2], [-3650, -2296.2], [-3722, -2300.3], [-3753.9, -2301.3], [-3804, -2303.1], [-3896.8, -2306.5],
  [-3935, -2307.8], [-4018.4, -2310.5]];
const VIA_X = (z) => {
  if (z >= HAL_LINE[0][0]) return HAL_LINE[0][1];
  for (let i = 1; i < HAL_LINE.length; i++) if (z >= HAL_LINE[i][0]) {
    const [z0, x0] = HAL_LINE[i - 1], [z1, x1] = HAL_LINE[i];
    return x0 + (x1 - x0) * (z - z0) / (z1 - z0);
  }
  return HAL_LINE[HAL_LINE.length - 1][1];
};
// the X1's line (the film's alignment), [x, z] every 5 m from d = 15250; the station's numbers along it; the film's
// north portal's end (PORTAL2) and where the line joins the UP North's tracks (JOIN_D)
const LINE_D0 = 15250, LINE = [[-2156.51,-3348.43],[-2159.56,-3352.39],[-2162.6,-3356.36],[-2165.64,-3360.33],[-2168.67,-3364.3],[-2171.7,-3368.28],[-2174.72,-3372.27],[-2177.73,-3376.26],[-2180.72,-3380.27],[-2183.71,-3384.28],[-2186.68,-3388.3],[-2189.63,-3392.33],[-2192.57,-3396.38],[-2195.49,-3400.44],[-2198.39,-3404.51],[-2201.27,-3408.6],[-2204.13,-3412.7],[-2206.96,-3416.82],[-2209.77,-3420.96],[-2212.56,-3425.11],[-2215.32,-3429.28],[-2218.05,-3433.46],[-2220.76,-3437.67],[-2223.44,-3441.89],[-2226.09,-3446.13],[-2228.71,-3450.38],[-2231.31,-3454.66],[-2233.87,-3458.95],[-2236.41,-3463.26],[-2238.91,-3467.59],[-2241.39,-3471.93],[-2243.85,-3476.28],[-2246.29,-3480.65],[-2248.71,-3485.03],[-2251.12,-3489.41],[-2253.53,-3493.79],[-2255.95,-3498.16],[-2258.39,-3502.53],[-2260.85,-3506.88],[-2263.33,-3511.22],[-2265.81,-3515.56],[-2268.28,-3519.91],[-2270.71,-3524.28],[-2273.08,-3528.68],[-2275.4,-3533.11],[-2277.69,-3537.56],[-2279.97,-3542],[-2282.28,-3546.44],[-2284.65,-3550.84],[-2287.1,-3555.2],[-2289.64,-3559.5],[-2292.28,-3563.75],[-2295,-3567.95],[-2297.8,-3572.09],[-2300.67,-3576.18],[-2303.62,-3580.22],[-2306.63,-3584.21],[-2309.72,-3588.15],[-2312.88,-3592.02],[-2316.11,-3595.84],[-2319.41,-3599.6],[-2322.78,-3603.29],[-2326.22,-3606.92],[-2329.73,-3610.48],[-2333.3,-3613.97],[-2336.94,-3617.4],[-2340.65,-3620.75],[-2344.42,-3624.04],[-2348.25,-3627.26],[-2352.13,-3630.41],[-2356.07,-3633.49],[-2360.06,-3636.5],[-2364.1,-3639.44],[-2368.18,-3642.33],[-2372.31,-3645.15],[-2376.49,-3647.9],[-2380.71,-3650.58],[-2384.98,-3653.18],[-2389.29,-3655.72],[-2393.62,-3658.21],[-2397.97,-3660.67],[-2402.33,-3663.13],[-2406.67,-3665.61],[-2411,-3668.11],[-2415.31,-3670.65],[-2419.61,-3673.2],[-2423.91,-3675.75],[-2428.22,-3678.29],[-2432.54,-3680.8],[-2436.88,-3683.28],[-2441.24,-3685.72],[-2445.63,-3688.12],[-2450.04,-3690.48],[-2454.48,-3692.79],[-2458.93,-3695.06],[-2463.4,-3697.29],[-2467.9,-3699.48],[-2472.41,-3701.65],[-2476.93,-3703.77],[-2481.47,-3705.87],[-2486.02,-3707.94],[-2490.58,-3709.99],[-2495.16,-3712.01],[-2499.74,-3714],[-2504.34,-3715.97],[-2508.94,-3717.92],[-2513.55,-3719.86],[-2518.16,-3721.78],[-2522.78,-3723.71],[-2527.38,-3725.66],[-2531.97,-3727.64],[-2536.54,-3729.67],[-2541.09,-3731.76],[-2545.6,-3733.9],[-2550.1,-3736.08],[-2554.6,-3738.28],[-2559.09,-3740.46],[-2563.61,-3742.6],[-2568.16,-3744.68],[-2572.73,-3746.7],[-2577.33,-3748.67],[-2581.95,-3750.58],[-2586.58,-3752.46],[-2591.23,-3754.31],[-2595.89,-3756.12],[-2600.55,-3757.92],[-2605.23,-3759.7],[-2609.91,-3761.46],[-2614.59,-3763.22],[-2619.27,-3764.97],[-2623.96,-3766.72]];
// the one freight track, metres right of the line, at the same points (the approved Low Line layout, 2026-12-25: the film's
// assets/low-line-route.js, as is LINE)
const FREIGHT = [9.87,9.87,9.86,9.85,9.84,9.84,9.83,9.84,9.87,9.91,9.97,10.04,10.12,10.19,10.23,10.25,10.23,10.19,10.14,10.09,10.04,9.99,9.96,9.94,9.94,9.94,9.95,9.97,9.99,10.01,10.02,10.03,10.02,10.01,9.99,9.97,9.95,9.95,9.97,10,10.04,10.07,10.06,10.03,9.97,9.9,9.85,9.83,9.85,9.89,9.95,10.01,10.05,10.07,10.07,10.05,10.01,9.96,9.91,9.85,9.79,9.73,9.65,9.56,9.44,9.3,9.14,8.94,8.73,8.49,8.24,7.98,7.72,7.47,7.23,7.02,6.86,6.76,6.72,6.72,6.75,6.78,6.81,6.81,6.78,6.75,6.71,6.67,6.65,6.65,6.66,6.68,6.7,6.73,6.75,6.76,6.77,6.76,6.76,6.74,6.72,6.7,6.68,6.67,6.67,6.67,6.69,6.72,6.75,6.78,6.79,6.79,6.76,6.73,6.69,6.66,6.65,6.66,6.68,6.71,6.74,6.76,6.77,6.77,6.76,6.74,6.72,6.69,6.67,6.65,6.65];
const CH = { d: 15462, platFrom: 15347.5, platTo: 15524 }, PORTAL2 = 15021.5, RAMP_END = 15218, JOIN_D = 16058.5;
const PLAT_IN = 3.65, PLAT_OUT = 8.6, OFF = 2.15, TRENCH = 5.65;
// the line at d, `side` metres to its right (the film's at(), in plan)
const at = (d, side = 0) => {
  const f = Math.min(Math.max((d - LINE_D0) / 5, 0), LINE.length - 1.0001), i = Math.floor(f), t = f - i, a = LINE[i], b = LINE[i + 1];
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
  return { x: a[0] + (b[0] - a[0]) * t - tz * side, z: a[1] + (b[1] - a[1]) * t + tx * side };
};
// how far each of our two tracks is from the line (they spread round the station's island, as in the film), and the freight track
const quint = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * x * (x * (x * 6 - 15) + 10); };
const ours = (d) => OFF + (d < RAMP_END || d > CH.platTo + 130 ? 0 : 3.3 * quint((d - RAMP_END) / (CH.platFrom - RAMP_END)) * (1 - quint((d - CH.platTo) / 130)));
const freight = (d) => { const f = Math.min(Math.max((d - LINE_D0) / 5, 0), FREIGHT.length - 1.0001), i = Math.floor(f); return FREIGHT[i] + (FREIGHT[i + 1] - FREIGHT[i]) * (f - i); };
// the film's rail corridor here (NORTH_A): 15 m each side of the line, narrowing on the right toward the UP's join.
// has(x, z, m): where a point within m of it lies along and across the line ({ d, lat }), or false
const NORTH = { has: (x, z, m) => {
  let bi = 0, bd = Infinity;
  for (let i = 0; i < LINE.length; i++) { const dd = (x - LINE[i][0]) ** 2 + (z - LINE[i][1]) ** 2; if (dd < bd) { bd = dd; bi = i; } }
  const i = Math.min(bi, LINE.length - 2), a = LINE[i], b = LINE[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
  const rx = x - a[0], rz = z - a[1], d = LINE_D0 + i * 5 + rx * tx + rz * tz, lat = -rx * tz + rz * tx;
  if (d < LINE_D0 - 20 || d > LINE_D0 + (LINE.length - 1) * 5 + 20) return false;
  return lat > -15 - m && lat < 15 - 5 * smooth((d - JOIN_D) / 60) + m && { d, lat };
} };

// ---------- the plan: the two streets (the film's street(), without THREE) ----------
const RAMP = 110, HMIN = 4.6;
const street = (ax, az, bx, bz, s0, s1, curb, off = () => 0) => {
  const len = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / len, uz = (bz - az) / len;
  return { len, ux, uz, s0, s1, curb, off, gaps: { [-1]: [], [1]: [] },
    xz: (s, lat) => [ax + ux * s - uz * (lat + off(s)), az + uz * s + ux * (lat + off(s))],
    dir: (s) => { const k = off(s + 0.5) - off(s - 0.5), dx = ux - uz * k, dz = uz + ux * k, m = Math.hypot(dx, dz); return [dx / m, dz / m]; },
    h: (s) => VIA_DECK * smooth((s - (s0 - RAMP)) / RAMP) * (1 - smooth((s - s1) / RAMP)),
    sOf: (x, z) => (x - ax) * ux + (z - az) * uz };
};
/*
 * The streets' widths, from CDOT's revised design (the overall plan and cross-sections of the June 2024 meeting) checked
 * against CDOT's aerial photo of December 2026: how far the deck's edges, the curbs and the yellow line stand from the
 * street's line, [metres past the crossing, metres to the right], straight between. Halsted runs north, Chicago Ave east.
 * Good to about 1 m; the ends blend into the streets as they were.
 */
const table = (T) => (d) => { if (d <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (d <= T[i][0]) { const [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * (d - a) / (b - a); } return T[T.length - 1][1]; };
const WIDTHS = {
  H: { cut: [-27, 26],
    edge: { [-1]: [[-225, -8], [-180, -9.6], [-27, -9.6], [26, -15], [76, -15.3], [105, -14.3], [137, -10.6], [152, -8]], [1]: [[-225, 8], [-175, 12.6], [-135, 13.3], [-88, 14.6], [-27, 14.6], [26, 17.5], [50, 17.2], [76, 16.1], [97, 14.1], [137, 9.8], [152, 8]] },
    curb: { [-1]: [[-225, -4.2], [-180, -3.85], [-55, -3.85], [-36, -5.9], [-27, -5.9], [26, -9.2], [97, -8.6], [137, -6.2], [152, -5]], [1]: [[-225, 4.2], [-160, 7.5], [-135, 8.8], [-104, 10.3], [-27, 10.3], [26, 9.6], [70, 9.6], [126, 5.2], [152, 5]] },
    yellow: [[-225, 0], [-160, 1.6], [-130, 3], [-85, 3.2], [-55, 1.4], [-27, 0.9], [26, 3.1], [90, 3.7], [137, 0]] },
  C: { cut: [-29, 28],
    edge: { [-1]: [[-175, -8], [-139, -12.7], [-101, -13.3], [-61, -17.3], [-51, -17.9], [-29, -17.9], [28, -14.2], [83, -14.2], [163, -13.5], [200, -8]], [1]: [[-175, 8], [-139, 10.4], [-29, 10.4], [28, 14.4], [62, 14.4], [82, 12.5], [95, 11.2], [170, 11.2], [200, 8]] },
    curb: { [-1]: [[-175, -6], [-139, -8.5], [-29, -8.5], [28, -11.2], [163, -10.6], [200, -6]], [1]: [[-175, 6], [-139, 7.4], [163, 7.4], [200, 6]] },
    yellow: [[-101, 0], [-61, -1.3], [-29, -1.3], [28, 0.9], [55, 0.9], [90, -1.3], [130, 0]] } };
const plan = () => {
  const HX = VIA_X(VIA_CZ), HALF = VIA_HALF, CZ = VIA_CZ;
  // Halsted, south to north, on its real line; north of Chicago Ave on to the river and down to grade past it
  const H = street(HX, -3270, HX, -3990, 220, 420, 3.3, (s) => VIA_X(-3270 - s) - HX);
  H.bank = [484, 534]; H.end = 720; H.bridge0 = -3270 - -3550;
  {
    const K = [[H.s1, VIA_DECK], [H.bank[0], 6.4], [(H.bank[0] + H.bank[1]) / 2, 6.0], [H.bank[1], 5.0], [H.end, 0]], h0 = H.h;
    H.h = (s) => {
      if (s <= K[0][0]) return h0(s);
      if (s >= H.end) return 0;
      let i = 1; while (s > K[i][0]) i++;
      return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (s - K[i - 1][0]) / (K[i][0] - K[i - 1][0]);
    };
  }
  const C = street(-2640, CZ, -2080, CZ, 220, 450, 6.0);         // Chicago Ave, west to east
  H.other = C; C.other = H;
  for (const st of [H, C]) {
    st.cc = st.sOf(HX, CZ);
    const W = WIDTHS[st === H ? "H" : "C"], f = (T) => { const g = table(T); return (s) => g(s - st.cc); };
    st.edge = { [-1]: f(W.edge[-1]), [1]: f(W.edge[1]) }; st.k = { [-1]: f(W.curb[-1]), [1]: f(W.curb[1]) }; st.yellow = f(W.yellow);
    st.cut = W.cut.map((d) => st.cc + d);
    st.knots = [...W.edge[-1], ...W.edge[1], ...W.curb[-1], ...W.curb[1], ...W.yellow].map(([d]) => st.cc + d);
    let lo = Infinity, hi = -Infinity;
    for (let s = st.s0; s <= st.s1; s += 0.5) for (const lat of [st.edge[-1](s), 0, st.edge[1](s)]) {
      const [x, z] = st.xz(s, lat);
      if (NORTH.has(x, z, 3)) { lo = Math.min(lo, s); hi = Math.max(hi, s); }
    }
    let a = st.s0, b = st.s1;
    while (st.h(a - 0.5) >= HMIN) a -= 0.5;
    while (st.h(b + 0.5) >= HMIN && !(st.bank && b + 0.5 > st.bank[0])) b += 0.5;
    st.lo = Math.min(lo - 3, st.cut[0] - 1, Math.max(a, st.bridge0 ?? -Infinity)); st.hi = Math.max(hi + 3, st.cut[1] + 1, b);
    st.on = st.s0 - RAMP; while (st.h(st.on) < 0.25) st.on += 0.5;
    st.off = st.end ?? st.s1 + RAMP; while (st.h(st.off) < 0.25) st.off -= 0.5;
  }
  // where the station's mezzanine meets Halsted's east edge (from the line's centre to 9.1 m out each side), as s
  const station = [1, -1].map((sg) => {
    const ss = [0, PLAT_OUT + 0.5].map((lat) => { let d = CH.d, p = at(d, sg * lat); while (d < LINE_D0 + 640 && p.x > VIA_X(p.z) + H.edge[1](H.sOf(p.x, p.z))) { d += 0.25; p = at(d, sg * lat); } return H.sOf(p.x, p.z); });
    return [Math.min(...ss) - 0.7, Math.max(...ss) + 0.7];
  });
  return { HX, HALF, CZ, H, C, station };
};
const P0 = plan();
const RIVER_BRIDGE = { a: [-2084, VIA_CZ], b: [-1972, -3610] };

// ---------- exports for the map ----------
const SITE = (() => {
  const rect = (st, s0, s1) => { const L = [], R = []; for (let s = s0; ; s = Math.min(s + 10, s1)) { L.push(st.xz(s, st.edge[-1](s))); R.push(st.xz(s, st.edge[1](s))); if (s >= s1) break; } return [...L, ...R.reverse()]; };
  const [ax, az] = RIVER_BRIDGE.a, [bx, bz] = RIVER_BRIDGE.b, len = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / len, uz = (bz - az) / len, W = VIA_HALF;
  const rb = [[ax + uz * W, az - ux * W], [bx + uz * W, bz - ux * W], [bx - uz * W, bz + ux * W], [ax - uz * W, az + ux * W]];
  return [rect(P0.H, 0, P0.H.len), rect(P0.C, 0, P0.C.len), rb].map((ring) => ring.map(fromFilm));
})();
const offset = (origin) => { const k = 111320 * Math.cos(origin[1] * Math.PI / 180); return [(C0[0] - origin[0]) * k, (origin[1] - C0[1]) * KZ]; };
const ring = (poly, origin) => { const [ox, oz] = offset(origin); const r = poly.flatMap(([x, z]) => [x + ox, z + oz]); return [...r, r[0], r[1]]; };
// The footprint (both streets end to end, their ramps and decks, and the Chicago Ave river bridge) as closed rings of local
// metres [x, z, ...] round origin: cut the flat street and clear the city layer's boxes and trees inside
export function chicagoHalstedViaductsSite(origin = CHICAGO_HALSTED_VIADUCTS_CENTRE) { return SITE.map((p) => ring(p, origin)); }
export const CHICAGO_HALSTED_VIADUCTS_BBOX = (() => {             // [W, S, E, N]
  const ll = SITE.flat().map(toLL), lo = ll.map((p) => p[0]), la = ll.map((p) => p[1]);
  return [Math.min(...lo), Math.min(...la), Math.max(...lo), Math.max(...la)].map((v) => +v.toFixed(6));
})();
// Halsted's east edge, where the Chicago/Halsted station's mezzanine meets it: its x at a z, both in the film's frame
export const chicagoHalstedEastEdge = (z) => VIA_X(z) + P0.H.edge[1](-3270 - z);
// The basemap buildings this replaces, as closed rings round origin: the Chicago Ave bridge's house on the North Branch
// (OSM 1316043705), which the river bridge's deck overlaps by about 12 m² (checked 2026-12-10; on Halsted the nearest,
// 681-695 N Green, stands 1.9 m off the deck)
const BRIDGE_HOUSE = [[-87.6445141, 41.8963744], [-87.6445134, 41.8963494], [-87.6445722, 41.8963485], [-87.644579, 41.8963484], [-87.6445797, 41.8963733], [-87.6445259, 41.8963742]];
export function chicagoHalstedViaductsBuildingFootprints(origin = CHICAGO_HALSTED_VIADUCTS_CENTRE) {
  return [ring(BRIDGE_HOUSE.map(([lon, lat]) => [(lon - C0[0]) * KX, (C0[1] - lat) * KZ]), origin)];
}

// ---------- the model ----------
// stationOpening: Halsted's east parapet left out where the Chicago/Halsted station's mezzanine meets it (as in the film);
// halstedEastOpening: [latS, latN], another gap there; busStops, bus: CTA's stops and the #8 bus at the northbound one
// For the film: canvas(w, h) -> [canvas, context], to draw the textures larger; framePosts, its overhead frames' posts as
// [{ x, z }] in the film's frame (instead of the ones worked out here); foot, how far the walls and columns run on down below y 0
const plainCanvas = (w, h) => { const cv = typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h); return [cv, cv.getContext("2d")]; };
export function buildChicagoHalstedViaducts({ THREE, origin = CHICAGO_HALSTED_VIADUCTS_CENTRE, lights = true, signals = true, busStops = true, bus = true,
  stationOpening = true, halstedEastOpening = null, canvas = plainCanvas, framePosts = null, foot = 0 } = {}) {
  const { HX, HALF, CZ, H, C } = plan();
  const DECK = VIA_DECK;
  const SLAB = 0.28, DEPTH = 1.4, PAR_W = 0.4, PAR_H = 0.7, CURB = 0.15, RAIL = 0.6, BAND = SLAB + CURB + PAR_H;
  const NG = 9, GIRDERS = Array.from({ length: NG }, (_, i) => i);      // nine girders, spread evenly between the deck's edges wherever they are
  const girder = (st, i) => (s) => { const a = st.edge[-1](s) + 0.8, b = st.edge[1](s) - 0.8; return a + (b - a) * i / (NG - 1); };
  const inset = (st, sg, d) => (s) => st.edge[sg](s) - sg * d;         // d metres in from the deck's edge on side sg
  const hash = (n) => { const x = Math.sin(n * 74.7 + 13.9) * 43758.5453; return x - Math.floor(x); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const group = new THREE.Group();
  const batches = new Map();
  const bat = (mat) => { if (!batches.has(mat)) batches.set(mat, { p: [], uv: [] }); return batches.get(mat); };
  const quad = (mat, a, b, c, d, ta = [0, 0], tb = [1, 0], tc = [1, 1], td = [0, 1]) => {
    const B = bat(mat);
    for (const [q, t] of [[a, ta], [b, tb], [c, tc], [a, ta], [c, tc], [d, td]]) { B.p.push(q.x, q.y, q.z); B.uv.push(t[0], t[1]); }
  };
  const put = (mat, geo, m) => {
    const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(m), p = g.attributes.position, uv = g.attributes.uv, B = bat(mat);
    for (let i = 0; i < p.count; i++) { B.p.push(p.getX(i), p.getY(i), p.getZ(i)); B.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0); }
  };
  const BOX = new THREE.BoxGeometry(1, 1, 1), COL = new THREE.CylinderGeometry(0.45, 0.45, 1, 12, 1, true);
  const POLE = new THREE.CylinderGeometry(0.075, 0.12, 1, 8, 1, true);
  const WHEEL = new THREE.CylinderGeometry(0.5, 0.5, 0.3, 12).rotateX(Math.PI / 2);
  for (const st of [H, C]) st.P = (s, lat, y) => { const [x, z] = st.xz(s, lat); return V(x, y, z); };

  // the gaps in Halsted's east parapet
  if (stationOpening) H.gaps[1].push(...P0.station);
  if (halstedEastOpening) H.gaps[1].push(halstedEastOpening.map((lat) => H.sOf(HX, lonLat(-87.6478, lat).z)).sort((a, b) => a - b));
  const frame = (st, s, lat, y, sx = 1, sy = 1, sz = 1) => { const [dx, dz] = st.dir(s); return new THREE.Matrix4().makeBasis(V(dx, 0, dz), V(0, 1, 0), V(-dz, 0, dx)).setPosition(st.P(s, lat, y)).scale(V(sx, sy, sz)); };
  const facing = (x, y, z, fx, fz, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().makeBasis(V(fz, 0, -fx), V(0, 1, 0), V(fx, 0, fz)).setPosition(x, y, z).scale(V(sx, sy, sz));
  const boxS = (mat, st, s0, s1, l0, l1, y0, y1) => put(mat, BOX, frame(st, (s0 + s1) / 2, (l0 + l1) / 2, (y0 + y1) / 2, s1 - s0, y1 - y0, l1 - l0));
  const seg = (mat, st, s, l0, y0, l1, y1, t) => put(mat, BOX, frame(st, s, (l0 + l1) / 2, (y0 + y1) / 2)
    .multiply(new THREE.Matrix4().makeRotationX(-Math.atan2(y1 - y0, l1 - l0))).scale(V(t, t, Math.hypot(l1 - l0, y1 - y0))));
  for (const st of [H, C]) st.breaks = [st.lo, st.hi, st.on, st.off, ...st.cut, ...st.knots, ...st.gaps[1].flat(), ...(st.bank || [])];
  const sampleS = (st, from, to) => {
    const v = [from, to, ...st.breaks];
    for (let s = 0; s <= st.len; s += 12) v.push(s);
    for (const [r0, r1] of [[st.s0 - RAMP, st.s0], [st.s1, st.end ?? st.s1 + RAMP]]) for (let s = r0; s <= r1 + 1e-6; s += 8) v.push(s);
    return [...new Set(v.filter((s) => s >= from && s <= to).map((s) => Math.round(s * 1000) / 1000))].sort((a, b) => a - b);
  };
  // a ribbon along a street between two lines, each a distance to the right (a number, or a function of s) and a height
  const strip = (mat, st, [from, to], latA, yA, latB, yB, tile = 1, vA = 0, vB = 1, swap = false) => {
    if (to - from < 0.01) return;
    const ss = sampleS(st, from, to), Y = (y, s) => typeof y === "function" ? y(s) : st.h(s) + y, F = (v, s) => typeof v === "function" ? v(s) : v;
    const T = (u, v) => swap ? [v, u] : [u, v];
    for (let i = 1; i < ss.length; i++) {
      const a = ss[i - 1], b = ss[i];
      quad(mat, st.P(a, F(latA, a), Y(yA, a)), st.P(b, F(latA, b), Y(yA, b)), st.P(b, F(latB, b), Y(yB, b)), st.P(a, F(latB, a), Y(yB, a)),
        T(a / tile, F(vA, a)), T(b / tile, F(vA, b)), T(b / tile, F(vB, b)), T(a / tile, F(vB, a)));
    }
  };
  const minus = (ranges, [c0, c1]) => ranges.flatMap(([a, b]) => b <= c0 || a >= c1 ? [[a, b]] : [[a, Math.min(b, c0)], [Math.max(a, c1), b]].filter(([p, q]) => q - p > 0.01));

  /* the look (matte: roughness >= 0.5, metalness <= 0.2) */
  const tex = (w, h, draw) => { const [cv, c] = canvas(w, h); draw(c); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide, ...o });
  const linerMat = std({ map: tex(256, 256, (c) => {
    c.fillStyle = "#bdbcb2"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 16; i++) {
      const x = i * 16;
      c.fillStyle = `rgba(62, 62, 56, ${0.3 + 0.15 * hash(i)})`; c.fillRect(x, 0, 4, 256);
      for (let y = 0; y < 256; y += 8) {
        c.fillStyle = `rgba(255, 255, 248, ${0.04 + 0.14 * hash(i * 31 + y)})`; c.fillRect(x + 5 + 3 * hash(i + y * 0.37), y, 7, 8);
        c.fillStyle = `rgba(60, 60, 55, ${0.1 * hash(i * 17 + y)})`; c.fillRect(x + 12, y, 3, 8);
      }
    }
    c.fillStyle = "rgba(55, 55, 50, 0.5)"; c.fillRect(0, 253, 256, 3);
  }) });
  const bandMat = std({ map: tex(384, 72, (c) => {
    c.fillStyle = "#c9c8bf"; c.fillRect(0, 0, 384, 72);
    for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(90, 90, 80, ${0.06 * hash(i)})`; c.fillRect(hash(i + 0.3) * 384, hash(i + 0.6) * 72, 18, 4); }
    const y = (m) => 72 - (m / BAND) * 72;
    c.fillStyle = "rgba(45, 47, 45, 0.6)"; c.fillRect(0, y(SLAB) - 1, 384, 2);
    c.fillStyle = "rgba(25, 27, 25, 0.75)"; c.fillRect(0, y(0.05), 384, 3);
    c.fillStyle = "rgba(45, 47, 45, 0.5)"; c.fillRect(0, 0, 2, y(SLAB));
  }) });
  const railMat = std({ color: 0x23272a, roughness: 0.55, metalness: 0.2, alphaTest: 0.5, map: tex(512, 104, (c) => {
    c.clearRect(0, 0, 512, 104); c.fillStyle = "#fff";
    c.fillRect(0, 0, 512, 8); c.fillRect(0, 86, 512, 7); c.fillRect(0, 0, 12, 104);
    for (let x = 22; x < 512; x += 20) c.fillRect(x, 0, 4, 93);
  }) });
  const fasciaMat = std({ roughness: 0.55, metalness: 0.2, map: tex(128, 68, (c) => {
    c.fillStyle = "#506069"; c.fillRect(0, 0, 128, 68);
    c.fillStyle = "rgba(0, 0, 0, 0.32)"; c.fillRect(0, 0, 128, 5); c.fillRect(0, 63, 128, 5);
    c.fillStyle = "rgba(255, 255, 255, 0.16)"; c.fillRect(59, 0, 4, 68);
    c.fillStyle = "rgba(0, 0, 0, 0.3)"; c.fillRect(63, 0, 6, 68);
  }) });
  const paint = std({ color: 0x506069, roughness: 0.55, metalness: 0.2 });
  const paintDark = std({ color: 0x323b41, roughness: 0.7, metalness: 0.2, emissive: 0x323b41, emissiveIntensity: 0.35 });
  const concrete = std({ color: 0xbebdb3 }), soffit = std({ color: 0x8e908a, emissive: 0x8e908a, emissiveIntensity: 0.22 }), drip = std({ color: 0x2a2c2b });
  const bearingMat = std({ color: 0x2b2c2c, roughness: 0.8 });
  const PX = 20;
  const asphalt = (c, w, h) => {
    c.fillStyle = "#666a6d"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 60; i++) { c.fillStyle = hash(i) < 0.5 ? "rgba(20, 20, 20, 0.12)" : "rgba(140, 140, 136, 0.1)"; c.fillRect(hash(i + 0.1) * w, hash(i + 0.2) * h, 3, 3); }
  };
  /*
   * The decks are concrete with a sawn joint every 4.5 m, as in CDOT's photo; the ramps on fill are asphalt, their grays kept
   * near each other (Steven, 2026-12-25: the change was too drastic). The lines
   * are drawn as geometry just above, because the lanes change width along the way.
   */
  const deckMat = std({ map: tex(256, 256, (c) => {
    c.fillStyle = "#8d908f"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) { c.fillStyle = hash(i) < 0.5 ? "rgba(70, 72, 72, 0.07)" : "rgba(235, 235, 228, 0.09)"; c.fillRect(hash(i + 0.1) * 256, hash(i + 0.2) * 256, 5, 5); }
    c.fillStyle = "rgba(70, 72, 72, 0.4)"; c.fillRect(0, 0, 3, 256);
  }) });
  const asphaltMat = std({ map: tex(256, 256, (c) => asphalt(c, 256, 256)) });
  const white = std({ color: 0xeeeee8 }), yellowMat = std({ color: 0xdcae34 }), redMat = std({ color: 0xa3383a }), gridMat = std({ color: 0x6d7375, roughness: 0.7 });
  const mark = (w, h, draw) => std({ alphaTest: 0.5, map: tex(w, h, (c) => { c.clearRect(0, 0, w, h); c.fillStyle = "#eeeee8"; c.strokeStyle = "#eeeee8"; draw(c); }) });
  const wordsMat = (words) => mark(128, 256, (c) => { c.save(); c.scale(1, 2.2); c.font = "bold 40px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; words.forEach((w, i) => c.fillText(w, 64, 116 / words.length * (i + 0.5), 122)); c.restore(); });
  const onlyMat = wordsMat(["ONLY"]), busMatW = wordsMat(["ONLY", "BUS", "CTA"]);
  const arrowMat = (dir) => mark(128, 256, (c) => {                 // a turn arrow: up the lane, then to one side
    c.translate(64, 0); c.scale(dir, 1); c.lineWidth = 18; c.beginPath(); c.moveTo(20, 250); c.lineTo(20, 130); c.quadraticCurveTo(20, 80, -14, 80); c.stroke();
    c.beginPath(); c.moveTo(-60, 80); c.lineTo(-10, 34); c.lineTo(-10, 126); c.fill();
  });
  const leftMat = arrowMat(1), rightMat = arrowMat(-1);
  const walkMat = std({ map: tex(48, 48, (c) => { c.fillStyle = "#bfbeb6"; c.fillRect(0, 0, 48, 48); c.fillStyle = "rgba(80, 80, 72, 0.45)"; c.fillRect(0, 0, 2, 48); }) });
  const bikeMat = std({ map: tex(32, 32, (c) => { c.fillStyle = "#a9aca6"; c.fillRect(0, 0, 32, 32); c.fillStyle = "#eeeee8"; c.fillRect(0, 0, 32, 2); c.fillRect(0, 30, 32, 2); }) });
  const poleMat = std({ color: 0x9ba1a5, roughness: 0.5, metalness: 0.15 }), headMat = std({ color: 0x7a8085, roughness: 0.5, metalness: 0.15 });
  const signalMat = std({ color: 0x1b1d1f, roughness: 0.6 });

  /* the decks: roadway, curbs, sidewalks (and Halsted's raised bike lanes), the deck's edge, the parapet and its railing */
  const PAINT = 0.055;                                             // the lines' height; the roadway's is 0.02
  // Halsted's bike lanes on the sidewalk, 1.8 m wide with white edge lines: how far behind the curb they start (behind the bus stop at Chicago Ave)
  const bikeOff = { [-1]: table([[-55, 1.7], [26, 1.0], [137, 0.5], [152, 0.3]]), [1]: table([[-27, 0.4], [26, 2.9], [50, 2.9], [80, 1.2], [137, 0.4]]) };
  for (const st of [H, C]) {
    const L = [[0, st.len]], onDeck = [[st.lo, st.bank ? st.bank[0] : st.hi]];
    for (const r of minus(onDeck, st.cut)) strip(deckMat, st, r, st.k[-1], 0.02, st.k[1], 0.02, 4.5, 0, 4);
    for (const r of minus(L, [st.lo, st.bank ? st.bank[1] : st.hi])) strip(asphaltMat, st, r, st.k[-1], 0.02, st.k[1], 0.02, 6, 0, 3);
    if (st.bank) strip(gridMat, st, st.bank, st.k[-1], 0.02, st.k[1], 0.02);
    for (const sg of [-1, 1]) {
      for (const r of minus(L, st.cut)) {
        strip(concrete, st, r, st.k[sg], 0.02, st.k[sg], CURB);
        strip(walkMat, st, r, st.k[sg], CURB, inset(st, sg, PAR_W), CURB, 1.5);
        if (st === H) { const b = (d) => (s) => st.k[sg](s) + sg * (bikeOff[sg](s - st.cc) + d); strip(bikeMat, st, r, b(0), CURB + 0.03, b(1.8), CURB + 0.03, 4); }
      }
      for (const r of minus([[st.on, st.off]], st.cut)) strip(bandMat, st, r, st.edge[sg], -SLAB, st.edge[sg], CURB, 6, 0, (SLAB + CURB) / BAND);
      let par = minus([[st.on, st.off]], st.cut);
      for (const g of st.gaps[sg]) par = minus(par, g);
      // where the parapet is left out, the sidewalk runs on over its footing to the deck's edge
      for (const g of st.gaps[sg]) for (const r of minus([g], st.cut)) strip(walkMat, st, r, inset(st, sg, PAR_W), CURB, st.edge[sg], CURB, 1.5);
      for (const r of par) {
        const inn = inset(st, sg, PAR_W), mid = inset(st, sg, PAR_W / 2);
        strip(bandMat, st, r, st.edge[sg], CURB, st.edge[sg], CURB + PAR_H, 6, (SLAB + CURB) / BAND, 1);
        strip(concrete, st, r, st.edge[sg], CURB + PAR_H, inn, CURB + PAR_H);
        strip(concrete, st, r, inn, CURB, inn, CURB + PAR_H);
        strip(railMat, st, r, mid, CURB + PAR_H, mid, CURB + PAR_H + RAIL, 3);
        for (const s of r) if (!st.cut.some((k) => Math.abs(s - k) < 0.01)) { const h = st.h(s) + CURB; quad(concrete, st.P(s, st.edge[sg](s), h), st.P(s, inn(s), h), st.P(s, inn(s), h + PAR_H), st.P(s, st.edge[sg](s), h + PAR_H)); }
      }
      // below the edge: the ramps' retaining walls, form-lined, down to the ground
      for (const r of [[st.on, st.lo], [st.bank ? st.bank[1] : st.hi, st.off]]) strip(linerMat, st, r, st.edge[sg], () => -foot, st.edge[sg], -SLAB, 2.4, -foot / 2.4, (s) => (st.h(s) - SLAB) / 2.4);
    }
  }

  /*
   * The crossing: the streets' curbs turn into each other on 8 m curves, and the deck's corners are cut back (a curve on the
   * south-west). Plan points are [x, z] in the film's frame, all at the deck's height.
   */
  const at2 = (st, s, lat) => st.xz(s, lat), up = ([x, z], y) => V(x, DECK + y, z);
  const fill = (mat, ring, y, tile) => {                           // a level plate from an outline
    const pts = ring.map(([x, z]) => new THREE.Vector2(x, z));
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(pts, [])) {
      const q = [ring[i], ring[j], ring[k]], flip = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]) > 0; if (flip) q.reverse();
      const B = bat(mat); for (const p of q) { B.p.push(p[0], DECK + y, p[1]); B.uv.push((p[0] - HX) / tile, (p[1] - CZ) / tile); }
    }
  };
  const outline = [], roadway = [];
  // north-east, south-east, south-west, north-west: [Halsted's side, Chicago Ave's side]
  for (const [hs, cs] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) {
    const sh = H.cut[cs < 0 ? 1 : 0], sc = C.cut[hs > 0 ? 1 : 0], hk = at2(H, sh, H.k[hs](sh)), ck = at2(C, sc, C.k[cs](sc)), he = at2(H, sh, H.edge[hs](sh)), ce = at2(C, sc, C.edge[cs](sc));
    const R = 8, ox = hk[0] + hs * R, oz = ck[1] + cs * R, curb = [hk];
    for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; curb.push([ox - hs * Math.cos(a) * R, oz - cs * Math.sin(a) * R]); }
    curb.push(ck);
    const back = [ce];                                              // the deck's edge from Chicago Ave round to Halsted
    if (hs < 0 && cs < 0) back.push([HX - 24.5, ce[1]]);
    if (hs < 0 && cs > 0) for (let i = 1; i < 10; i++) { const t = i / 10, u = 1 - t; back.push([u * u * ce[0] + 2 * u * t * he[0] + t * t * he[0], u * u * ce[1] + 2 * u * t * ce[1] + t * t * he[1]]); }
    back.push(he);
    fill(walkMat, [...curb, ...back], CURB, 1.5);
    for (let i = 1; i < curb.length; i++) quad(concrete, up(curb[i - 1], 0.02), up(curb[i], 0.02), up(curb[i], CURB), up(curb[i - 1], CURB));
    let run = 0;
    for (let i = 1; i < back.length; i++) {                         // its edge, parapet, railing and edge girder
      const a = back[i - 1], b = back[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]); let n = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
      if (n[0] * (HX - a[0]) + n[1] * (CZ - a[1]) < 0) n = n.map((q) => -q);
      const off = (p, d) => [p[0] + n[0] * d, p[1] + n[1] * d], u0 = run / 6, u1 = (run + len) / 6; run += len;
      quad(bandMat, up(a, -SLAB), up(b, -SLAB), up(b, CURB + PAR_H), up(a, CURB + PAR_H), [u0, 0], [u1, 0], [u1, 1], [u0, 1]);
      quad(concrete, up(a, CURB + PAR_H), up(b, CURB + PAR_H), up(off(b, PAR_W), CURB + PAR_H), up(off(a, PAR_W), CURB + PAR_H));
      quad(concrete, up(off(a, PAR_W), CURB), up(off(b, PAR_W), CURB), up(off(b, PAR_W), CURB + PAR_H), up(off(a, PAR_W), CURB + PAR_H));
      quad(railMat, up(off(a, PAR_W / 2), CURB + PAR_H), up(off(b, PAR_W / 2), CURB + PAR_H), up(off(b, PAR_W / 2), CURB + PAR_H + RAIL), up(off(a, PAR_W / 2), CURB + PAR_H + RAIL), [u0 * 2, 0], [u1 * 2, 0], [u1 * 2, 1], [u0 * 2, 1]);
      quad(fasciaMat, up(off(a, 0.78), -DEPTH), up(off(b, 0.78), -DEPTH), up(off(b, 0.78), -SLAB), up(off(a, 0.78), -SLAB), [u0 * 3, 0], [u1 * 3, 0], [u1 * 3, 1], [u0 * 3, 1]);
    }
    // (south-east and north-west run the other way round, so the rings close in order)
    const flip = hs * cs > 0;
    outline.push(...(flip ? back : [...back].reverse())); roadway.push(...(flip ? [...curb].reverse() : curb));
  }
  fill(deckMat, roadway, 0.02, 4.5); fill(soffit, outline, -SLAB, 4);

  /*
   * The lines. Halsted north of Chicago Ave: right turn, two lanes and a left turn south, two lanes north; south of it, two
   * lanes south, a left turn and two lanes north. Chicago Ave: a red bus lane and one through lane each way, left turns, and
   * a westbound right turn. Halsted's follow CDOT's photo; Chicago Ave's east side wasn't striped yet, so its are the plan's.
   */
  const line = (mat, st, d0, d1, lat, w = 0.12, dash = 0, gap = 0) => { for (let d = d0; d < d1 - 0.2; d += dash ? dash + gap : d1 - d0) strip(mat, st, [st.cc + d, st.cc + Math.min(d1, d + (dash || d1 - d0))], (s) => lat(s) - w / 2, PAINT, (s) => lat(s) + w / 2, PAINT); };
  const paintOn = (mat, st, d, lat, dir, w, l) => { const s = st.cc + d, q = lat(s), y = st.h(s) + PAINT, a = dir * l / 2, b = dir * w / 2; quad(mat, st.P(s - a, q - b, y), st.P(s - a, q + b, y), st.P(s + a, q + b, y), st.P(s + a, q - b, y)); };
  for (const st of [H, C]) for (const [d0, d1] of st === H ? [[-95, -19], [21, 380]] : [[-330, -21], [24, 205]]) for (const e of [-0.15, 0.15]) line(yellowMat, st, d0, d1, (s) => st.yellow(s) + e);
  for (const e of [-0.9, 0.9]) line(yellowMat, H, -165, -95, (s) => H.yellow(s) + e, 0.15);          // the flush median down the ramp, hatched
  for (let d = -162; d < -98; d += 7) { const s = H.cc + d, y = (q) => H.h(q) + PAINT; quad(yellowMat, H.P(s, H.yellow(s) - 0.85, y(s)), H.P(s + 0.4, H.yellow(s) - 0.85, y(s + 0.4)), H.P(s + 2.4, H.yellow(s) + 0.85, y(s + 2.4)), H.P(s + 2, H.yellow(s) + 0.85, y(s + 2))); }
  for (const e of [-0.15, 0.15]) line(yellowMat, H, -320, -165, (s) => H.yellow(s) + e);
  const Yl = (st, d) => (s) => st.yellow(s) + d, Kb = (st, sg, d) => (s) => st.k[sg](s) - sg * d;
  line(white, H, 21, 72, Yl(H, -3.05)); line(white, H, 21, 60, Yl(H, -9.45)); line(white, H, 24, 108, Yl(H, -6.1), 0.12, 3, 6); line(white, H, 24, 100, Kb(H, 1, 3.35), 0.12, 3, 6); line(white, H, 74, 92, Yl(H, -3.05), 0.12, 1, 2);
  line(white, H, -72, -19, Yl(H, 3.05)); line(white, H, -132, -19, Kb(H, 1, 3.35)); line(white, H, -92, -22, (s) => (H.yellow(s) + H.k[-1](s)) / 2, 0.12, 3, 6);
  for (const [d, m] of [[33, leftMat], [44, onlyMat], [58, leftMat]]) paintOn(m, H, d, Yl(H, -1.52), -1, 1.7, 3.8);
  for (const [d, m] of [[33, rightMat], [44, onlyMat]]) paintOn(m, H, d, Yl(H, -10.9), -1, 1.7, 3.8);
  for (const [d, m] of [[-31, leftMat], [-42, onlyMat], [-56, leftMat]]) paintOn(m, H, d, Yl(H, 1.52), 1, 1.7, 3.8);
  strip(redMat, H, [H.cc - 132, H.cc - 19], Kb(H, 1, 3.35), 0.04, H.k[1], 0.04);          // the northbound curb lane is a bus lane (Steven, 2026-12-25; not yet painted in the photo)
  for (const d of [-115, -80, -45]) paintOn(busMatW, H, d, Kb(H, 1, 1.675), 1, 2.4, 7);
  {
    const BUSL = 3.35, turn = table([[150, 3.05], [185, 0]]), north = (s) => C.k[-1](s) + (s > C.cc ? turn(s - C.cc) : 0);      // the westbound right-turn lane is outside the bus lane
    for (const [d0, d1] of [[-330, -21], [24, 205]]) {
      strip(redMat, C, [C.cc + d0, C.cc + d1], north, 0.04, (s) => north(s) + BUSL, 0.04); strip(redMat, C, [C.cc + d0, C.cc + d1], (s) => C.k[1](s) - BUSL, 0.04, C.k[1], 0.04);
      line(white, C, d0, d1, (s) => north(s) + BUSL); line(white, C, d0, d1, (s) => C.k[1](s) - BUSL);
    }
    line(white, C, 24, 170, (s) => north(s)); line(white, C, -75, -21, Yl(C, 3.05)); line(white, C, 24, 75, Yl(C, -3.05));
    for (const d of [-120, -80, -40, 45, 85, 125]) { paintOn(busMatW, C, d, (s) => C.k[1](s) - BUSL / 2, 1, 2.4, 7); paintOn(busMatW, C, d, (s) => north(s) + BUSL / 2, -1, 2.4, 7); }
    for (const [d, m] of [[-33, leftMat], [-45, onlyMat]]) paintOn(m, C, d, Yl(C, 1.52), 1, 1.7, 3.8);
    for (const [d, m] of [[36, leftMat], [48, onlyMat]]) paintOn(m, C, d, Yl(C, -1.52), -1, 1.7, 3.8);
    for (const [d, m] of [[36, rightMat], [48, onlyMat]]) paintOn(m, C, d, (s) => C.k[-1](s) + 1.5, -1, 1.7, 3.8);
  }
  // a crosswalk of bars across each leg, and its stop line on the side the traffic comes from
  for (const [st, d, k] of [[H, 15.1, 1], [H, -12.8, -1], [C, -15.4, -1], [C, 17.6, 1]]) {
    const s = st.cc + d, sk = st.cut[k > 0 ? 1 : 0], a = st.k[-1](sk), b = st.k[1](sk), y = DECK + PAINT;
    for (let lat = a + 0.4; lat < b - 0.6; lat += 1.2) quad(white, st.P(s - 1.5, lat, y), st.P(s + 1.5, lat, y), st.P(s + 1.5, lat + 0.6, y), st.P(s - 1.5, lat + 0.6, y));
    const sb = s + k * 3.6, l0 = k < 0 ? st.yellow(sk) + 0.3 : a, l1 = k < 0 ? b : st.yellow(sk) - 0.3;
    quad(white, st.P(sb - 0.3, l0, y), st.P(sb + 0.3, l0, y), st.P(sb + 0.3, l1, y), st.P(sb - 0.3, l1, y));
  }

  /* the structure over the railway: girders and cross frames under a slab, abutments with bearings, open piers */
  const TRACKS = (d) => [-ours(d), ours(d), freight(d)];
  const posts = framePosts ? framePosts.filter((p) => Math.hypot(p.x - HX, p.z - CZ) < 250) : [], columns = [];   // the film's overhead frames' posts, every 30 m: 2.8 m outside our west track and the freight track
  if (!framePosts) for (let d = PORTAL2 + 12; d < LINE_D0 + 640; d += 30) for (const lat of [-ours(d) - 2.8, freight(d) + 2.8]) { if (d < LINE_D0) continue; const p = at(d, lat); if (Math.hypot(p.x - HX, p.z - CZ) < 250) posts.push(p); }
  const COL_R = 0.45;
  const colFree = (x, z, mid = false) => {                      // (mid: one of the row down the middle of the island)
    if (posts.some((p) => Math.hypot(p.x - x, p.z - z) < 1.6)) return false;
    const q = NORTH.has(x, z, 0);
    if (!q) return true;
    if (TRACKS(q.d).some((t) => Math.abs(q.lat - t) < 2.87)) return false;
    if (q.lat > ours(q.d) && q.lat < freight(q.d)) return false;     // none between our east track and the freight track (Steven, 2026-12-25)
    return mid || !(q.d > CH.platFrom - 3 && q.d < CH.platTo + 3 && Math.abs(q.lat) < ours(q.d) - 1.7 + 0.6 + COL_R);   // (the island)
  };
  const pierAt = (st, s) => {
    const ok = [], w0 = st.edge[-1](s), w1 = st.edge[1](s);
    for (let e = w0 + 0.9; e <= w1 - 0.9 + 1e-6; e += 0.25) { const [x, z] = st.xz(s, e); if (colFree(x, z)) ok.push(e); }
    if (!ok.length) return null;
    const a = ok[0], b = ok[ok.length - 1], near = (q) => ok.reduce((k, e) => Math.abs(e - q) < Math.abs(k - q) ? e : k);
    if (b - a >= 4.5) {                                             // columns about 7 m apart across the deck
      const n = Math.max(1, Math.round((b - a) / 7)), cols = [];
      for (let i = 0; i <= n; i++) { const e = near(a + (b - a) * i / n); if (!cols.length || e - cols[cols.length - 1] > 3) cols.push(e); }
      return { score: 100 - 6 * Math.max(a - w0, w1 - b) + cols.length, cols };
    }
    const e = near((w0 + w1) / 2);
    return { score: 40 - 6 * Math.abs(e), cols: [e] };
  };
  // rows of columns along the railway (Steven, 2026-12-25): down the middle of the island, and 9.5 ft from the freight track's middle on
  // Bally's side; on the other side, Chicago Ave has a row beside our west track, and Halsted the slanted end of its solid ramp
  const ROWS = [{ west: true, lat: (d) => -ours(d) - 3.2 }, { ramp: true, lat: (d) => -ours(d) - 3.7 }, { mid: true, lat: (d) => ours(d) > 3.25 ? 0 : null }, { lat: (d) => freight(d) + 2.95 }];
  for (const st of [H, C]) {
    st.skew = [];
    for (const row of ROWS) {
      if (st === H ? row.west : row.ramp) continue;
      const cross = (e) => {
        let prev = null;
        for (let s = st.lo; s <= st.hi; s += 0.5) {
          const [x, z] = st.xz(s, e(s)), r = NORTH.has(x, z, 8), L = r ? row.lat(r.d) : null, l = L === null ? null : r.lat - L;
          if (l !== null && prev && Math.sign(l) !== Math.sign(prev[1])) return prev[0] - prev[1] / (l - prev[1]) * (s - prev[0]);
          prev = l === null ? null : [s, l];
        }
        return null;
      };
      const in_ = row.ramp ? 0 : 0.8, s0 = cross(inset(st, -1, in_)), s1 = cross(inset(st, 1, in_));   // where it passes under the outer girders
      if (s0 === null || s1 === null || (st === C && Math.abs((s0 + s1) / 2 - st.cc) < 15)) continue;
      st.skew.push({ ...row, s0, s1, at: (i) => s0 + i / (NG - 1) * (s1 - s0) });   // at girder i
    }
  }
  const chain = (st, from, to) => {
    const cand = [{ s: from, cost: 0 }];
    for (let s = from + 12; s <= to - 12; s += 0.5) {
      if (Math.abs(s - st.cc) < 17) continue;
      const p = pierAt(st, s);
      if (p) cand.push({ s, p, cost: Infinity });
    }
    cand.push({ s: to, cost: Infinity });
    for (let i = 1; i < cand.length; i++) for (let j = i - 1; j >= 0 && cand[i].s - cand[j].s <= 45; j--) {
      const span = cand[i].s - cand[j].s;
      if (span < 12) continue;
      const c = cand[j].cost + 0.05 * (span - 22) ** 2 + (span > 34 ? 50 * (span - 34) : 0) + (cand[i].p ? 0.3 * (120 - cand[i].p.score) : 0);
      if (c < cand[i].cost) { cand[i].cost = c; cand[i].prev = cand[j]; }
    }
    const out = [];
    for (let k = cand[cand.length - 1].prev; k && k.p; k = k.prev) out.unshift({ s: k.s, ...k.p });
    return out;
  };
  for (const st of [H, C]) {
    const cc = st.cc, edgeCut = st.cut;
    const runs = st === H ? [[st.lo, st.hi]] : [[st.lo, cc - 11.5], [cc + 15.2, st.hi]];
    st.piers = runs.flatMap(([a, b]) => {
      const out = []; let from = a;
      for (const [p, q] of st.skew.map((k) => [Math.min(k.s0, k.s1), Math.max(k.s0, k.s1)]).filter(([p, q]) => q > a && p < b).sort((x, y) => x[0] - y[0])) { out.push(...chain(st, from, p)); from = q; }
      return [...out, ...chain(st, from, b)];
    });
    const spans = st.bank ? [...runs, [st.bank[0] + 0.9, st.bank[1]]] : runs;
    for (const [a, b] of spans) for (const i of GIRDERS) {
      const r = [a === st.lo ? a - 0.6 : a, b === st.hi || (st.bank && b === st.bank[1]) ? b + 0.6 : b], outer = i === 0 || i === NG - 1, sg = i ? 1 : -1, e = girder(st, i), by = (d) => (s) => e(s) + d;
      for (const q of outer ? minus([r], edgeCut) : [r]) {          // (at the crossing the outer girders run inside the deck, with no face to see)
        if (outer) {
          strip(fasciaMat, st, q, by(sg * 0.02), -DEPTH + 0.05, by(sg * 0.02), -SLAB - 0.04, 2);
          strip(paintDark, st, q, by(-sg * 0.02), -DEPTH + 0.05, by(-sg * 0.02), -SLAB - 0.04);
        } else strip(paintDark, st, q, e, -DEPTH + 0.05, e, -SLAB - 0.04);
        strip(outer ? paint : paintDark, st, q, by(-0.225), -DEPTH, by(0.225), -DEPTH);
      }
    }
    const under = st.bank ? [[st.lo - 0.9, st.hi + 0.9], [st.bank[0] + 0.9, st.bank[1] + 0.9]] : [[st.lo - 0.9, st.hi + 0.9]];
    for (const r of minus(under, edgeCut)) strip(soffit, st, r, st.edge[-1], -SLAB, st.edge[1], -SLAB);
    for (const sg of [-1, 1]) for (const r of minus(st.bank ? [[st.lo, st.hi], [st.bank[0] + 0.9, st.bank[1]]] : [[st.lo, st.hi]], edgeCut)) {
      strip(drip, st, r, inset(st, sg, 0.12), -SLAB - 0.005, inset(st, sg, 0.08), -SLAB - 0.005);
      for (let s = Math.ceil((r[0] - 1) / 2) * 2 + 1; s < r[1] - 0.3; s += 2) {
        const h = st.h(s), g = inset(st, sg, 0.8)(s);
        quad(paint, st.P(s, g + sg * 0.03, h - DEPTH + 0.05), st.P(s, g + sg * 0.22, h - DEPTH + 0.05), st.P(s, g + sg * 0.22, h - SLAB - 0.04), st.P(s, g + sg * 0.03, h - SLAB - 0.04));
      }
    }
    for (const [a, b] of spans) {                                  // cross frames, at most 8 m apart between supports
      const sup = [a, ...st.piers.map((p) => p.s).filter((s) => s > a && s < b), b];
      for (let k = 1; k < sup.length; k++) {
        const n = Math.ceil((sup[k] - sup[k - 1]) / 8);
        for (let j = 1; j < n; j++) {
          const s = sup[k - 1] + (j / n) * (sup[k] - sup[k - 1]), h = st.h(s), y0 = h - DEPTH + 0.12, y1 = h - SLAB - 0.15, w = 0.05;
          for (let g = 1; g < GIRDERS.length; g++) {
            if (st.skew.some((k) => Math.abs(s - k.at(g - 0.5)) < 1.6)) continue;
            const l0 = girder(st, g - 1)(s) + 0.05, l1 = girder(st, g)(s) - 0.05, n2 = Math.hypot(l1 - l0, y1 - y0), ol = (y1 - y0) / n2 * w, oy = (l1 - l0) / n2 * w;
            quad(paintDark, st.P(s, l0 + ol, y1 + oy), st.P(s, l1 + ol, y0 + oy), st.P(s, l1 - ol, y0 - oy), st.P(s, l0 - ol, y1 - oy));
            quad(paintDark, st.P(s, l0 - ol, y0 + oy), st.P(s, l1 - ol, y1 + oy), st.P(s, l1 + ol, y1 - oy), st.P(s, l0 + ol, y0 - oy));
            quad(paintDark, st.P(s - w, l0, y0), st.P(s - w, l1, y0), st.P(s + w, l1, y0), st.P(s + w, l0, y0));
          }
        }
      }
    }
    for (const [sa, dir] of [[st.lo, 1], [st.hi, -1], ...(st.bank ? [[st.bank[1], -1]] : [])]) {   // the abutments
      const h = st.h(sa), seat = h - DEPTH - 0.12;
      const wall = (s, y0, y1) => { const a = st.edge[-1](s), b = st.edge[1](s); quad(linerMat, st.P(s, a, y0), st.P(s, b, y0), st.P(s, b, y1), st.P(s, a, y1), [a / 2.4, y0 / 2.4], [b / 2.4, y0 / 2.4], [b / 2.4, y1 / 2.4], [a / 2.4, y1 / 2.4]); };
      wall(sa, -foot, seat); wall(sa - dir * 0.9, seat, h - SLAB);
      quad(concrete, st.P(sa, st.edge[-1](sa), seat), st.P(sa, st.edge[1](sa), seat), st.P(sa - dir * 0.9, st.edge[1](sa), seat), st.P(sa - dir * 0.9, st.edge[-1](sa), seat));
      for (const i of GIRDERS) { const e = girder(st, i)(sa); boxS(bearingMat, st, sa - dir * 0.3 - 0.22, sa - dir * 0.3 + 0.22, e - 0.26, e + 0.26, seat - 0.03, seat + 0.14); }
    }
    for (const k of st.skew) {                                     // the skewed piers: a cap as deep as the girders, on round columns
      if (k.ramp) {                                                // the solid ramp on from its square end to the slanted one: its two sides and its face, up to the deck
        const top = (s) => st.h(s) - SLAB - 0.01;
        for (const [sg, s1] of [[-1, k.s0], [1, k.s1]]) if (s1 > st.lo) strip(linerMat, st, [st.lo, s1], st.edge[sg], () => -foot, st.edge[sg], -SLAB, 2.4, -foot / 2.4, (s) => (st.h(s) - SLAB) / 2.4);
        const a = st.edge[-1](k.s0), b = st.edge[1](k.s1), w = Math.hypot(b - a, k.s1 - k.s0) / 2.4;
        quad(linerMat, st.P(k.s0, a, -foot), st.P(k.s1, b, -foot), st.P(k.s1, b, top(k.s1)), st.P(k.s0, a, top(k.s0)), [0, -foot / 2.4], [w, -foot / 2.4], [w, top(k.s1) / 2.4], [0, top(k.s0) / 2.4]);
        continue;
      }
      const a = st.P(k.s0, girder(st, 0)(k.s0), 0), b = st.P(k.s1, girder(st, NG - 1)(k.s1), 0), len = a.distanceTo(b), n = Math.ceil(len / 7), h = st.h((k.s0 + k.s1) / 2);
      const m = a.clone().lerp(b, 0.5), dx = (b.x - a.x) / len, dz = (b.z - a.z) / len;
      put(concrete, BOX, facing(m.x, (h - DEPTH - 0.05 + h - SLAB + 0.06) / 2, m.z, dx, dz, 1.4, DEPTH - SLAB + 0.11, len));   // (its top up in the slab)
      for (let i = 0; i < n; i++) {
        const c = a.clone().lerp(b, (i + 0.5) / n), r = NORTH.has(c.x, c.z, 8);
        if (r && k.lat(r.d) !== null) { const q = at(r.d, k.lat(r.d)); c.x = q.x; c.z = q.z; }   // (on the row itself, which curves; the cap is straight)
        if (!colFree(c.x, c.z, k.mid)) continue;
        columns.push({ x: c.x, z: c.z, r: COL_R });
        put(concrete, COL, facing(c.x, (h - DEPTH - 0.05 - foot) / 2, c.z, 1, 0, 1, h - DEPTH - 0.05 + foot, 1));
      }
    }
    for (const p of st.piers) {
      const h = st.h(p.s);
      boxS(concrete, st, p.s - 0.7, p.s + 0.7, st.edge[-1](p.s) + 0.35, st.edge[1](p.s) - 0.35, h - DEPTH - 0.05, h - SLAB + 0.06);
      for (const e of p.cols) {
        const [x, z] = st.xz(p.s, e); columns.push({ x, z, r: COL_R });
        put(concrete, COL, frame(st, p.s, e, (h - DEPTH - 0.05 - foot) / 2, 1, h - DEPTH - 0.05 + foot, 1));
      }
    }
  }

  /* on the decks: street lights, the intersection's signals, CTA's bus stops, and a bus */
  if (lights) {
    const LIGHT = 9.1, ARM = 2.4;
    for (const st of [H, C]) for (const sg of [-1, 1]) for (let s = st.on + 6 + (sg > 0 ? 15 : 0); s < st.off - 4; s += 30) {
      if ((s > st.cut[0] - 3 && s < st.cut[1] + 3) || st.gaps[sg].some(([a, b]) => s > a - 2 && s < b + 2)) continue;
      const lat = inset(st, sg, PAR_W + 0.3)(s), y0 = st.h(s) + CURB;
      put(poleMat, BOX, frame(st, s, lat, y0 + 0.28, 0.36, 0.64, 0.36));
      put(poleMat, POLE, frame(st, s, lat, y0 + (LIGHT + 0.6) / 2, 1, LIGHT - 0.6, 1));
      seg(poleMat, st, s, lat, y0 + LIGHT - 0.35, lat - sg * ARM, y0 + LIGHT + 0.2, 0.09);
      put(headMat, BOX, frame(st, s, lat - sg * (ARM + 0.3), y0 + LIGHT + 0.14, 0.34, 0.14, 0.8));
    }
  }
  const face = (mat, m, w, h) => quad(mat, V(-w / 2, -h / 2, 0).applyMatrix4(m), V(w / 2, -h / 2, 0).applyMatrix4(m), V(w / 2, h / 2, 0).applyMatrix4(m), V(-w / 2, h / 2, 0).applyMatrix4(m));
  if (signals) {
    const headTex = (lit) => tex(64, 160, (c) => {
      c.fillStyle = "#f0c000"; c.fillRect(0, 0, 64, 160);
      c.fillStyle = "#16181a"; c.fillRect(5, 5, 54, 150);
      ["#ff3b2f", "#ffb000", "#3dffa0"].forEach((col, i) => { c.fillStyle = i === lit ? col : "#2c2f31"; c.beginPath(); c.arc(32, 31 + i * 49, 19, 0, Math.PI * 2); c.fill(); });
    });
    const greenHead = new THREE.MeshBasicMaterial({ map: headTex(2) }), redHead = new THREE.MeshBasicMaterial({ map: headTex(0) });
    const pedTex = (walk) => tex(48, 48, (c) => {
      c.fillStyle = "#16181a"; c.fillRect(0, 0, 48, 48); c.fillStyle = walk ? "#f4f4ee" : "#ff8a1e";
      if (walk) { c.beginPath(); c.arc(24, 10, 4, 0, 7); c.fill(); c.fillRect(21, 15, 6, 15); c.fillRect(17, 29, 4, 14); c.fillRect(27, 29, 4, 14); }
      else { c.fillRect(17, 16, 14, 18); for (let k = 0; k < 4; k++) c.fillRect(17 + k * 3.6, 6, 2.6, 12); c.fillRect(31, 22, 6, 4); }
    });
    const walkHead = new THREE.MeshBasicMaterial({ map: pedTex(true) }), handHead = new THREE.MeshBasicMaterial({ map: pedTex(false) });
    const base = DECK + CURB;
    for (const [sx, sz, ax, az, lit] of [[1, -1, -1, 0, greenHead], [-1, 1, 1, 0, greenHead], [-1, -1, 0, 1, redHead], [1, 1, 0, -1, redHead]]) {
      const px = H.xz(H.cut[sz < 0 ? 1 : 0], H.k[sx](H.cut[sz < 0 ? 1 : 0]))[0] + sx * 3.4, pz = CZ + C.k[sz](C.cut[sx > 0 ? 1 : 0]) + sz * 3.4, fx = ax ? 0 : -sx, fz = ax ? -sz : 0;
      put(poleMat, POLE, facing(px, base + 3, pz, 1, 0, 1.6, 6, 1.6));
      put(poleMat, BOX, facing(px, base + 0.23, pz, 1, 0, 0.5, 0.54, 0.5));
      const ARM2 = 12.5, ya = base + 5.75;
      put(poleMat, BOX, facing(px + ax * ARM2 / 2, ya, pz + az * ARM2 / 2, ax || 0.0001, az, 0.14, 0.14, ARM2));
      for (const k of [5.6, 8.8, 12]) {
        const hx = px + ax * k, hz = pz + az * k, m = facing(hx, ya - 0.75, hz, fx, fz);
        put(signalMat, BOX, facing(hx, ya - 0.75, hz, fx, fz, 0.36, 1.05, 0.26));
        face(lit, m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.16)), 0.58, 1.3);
      }
      for (const [dx, dz, mat] of [[-sx, 0, handHead], [0, -sz, walkHead]]) {
        const m = facing(px + dx * 0.25, base + 2.7, pz + dz * 0.25, dx || 0.0001, dz);
        put(signalMat, BOX, m.clone().scale(V(0.42, 0.42, 0.24)));
        face(mat, m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.15)), 0.36, 0.36);
      }
    }
  }
  const STOPS = [[-87.647606, 41.896724, H, 1, "8", "Halsted", "Northbound"], [-87.647853, 41.896104, H, -1, "8", "Halsted", "Southbound"],
    [-87.647269, 41.896297, C, 1, "66", "Chicago", "Eastbound"], [-87.648183, 41.896518, C, -1, "66", "Chicago", "Westbound"]];
  for (const [lon, lat0, st, sg] of STOPS) { const q = lonLat(lon, lat0); (st.stop ||= {})[sg] = st.sOf(q.x, q.z); }
  if (busStops) {
    const stopTex = (route, name, dir) => tex(120, 180, (c) => {
      c.fillStyle = "#ffffff"; c.fillRect(0, 0, 120, 180);
      c.fillStyle = "#0b5aa6"; c.fillRect(0, 0, 120, 46);
      c.textAlign = "center"; c.fillStyle = "#ffffff"; c.font = "bold 24px Arial, Helvetica, sans-serif"; c.fillText("CTA", 60, 24);
      c.font = "bold 13px Arial, Helvetica, sans-serif"; c.fillText("BUS STOP", 60, 40);
      c.fillStyle = "#111"; c.fillRect(14, 54, 92, 64); c.fillStyle = "#fff"; c.font = "bold 52px Arial, Helvetica, sans-serif"; c.fillText(route, 60, 106);
      c.fillStyle = "#111"; c.font = "bold 19px Arial, Helvetica, sans-serif"; c.fillText(name, 60, 144);
      c.font = "14px Arial, Helvetica, sans-serif"; c.fillText(dir, 60, 166);
      c.strokeStyle = "#9a9a9a"; c.lineWidth = 3; c.strokeRect(1.5, 1.5, 117, 177);
    });
    for (const [, , st, sg, route, name, dir] of STOPS) {
      const s = st.stop[sg], lat = st.k[sg](s) + sg * 0.35, y = st.h(s) + CURB;
      put(poleMat, BOX, frame(st, s, lat, y + 1.45, 0.06, 2.9, 0.06));
      const mat = new THREE.MeshStandardMaterial({ map: stopTex(route, name, dir), roughness: 0.6 });
      for (const k of [-1, 1]) {
        const ds = -sg * k * 0.012, w = 0.225 * sg * k;
        quad(mat, st.P(s + ds, lat - w, y + 2.15), st.P(s + ds, lat + w, y + 2.15), st.P(s + ds, lat + w, y + 2.83), st.P(s + ds, lat - w, y + 2.83));
      }
    }
  }
  if (bus) {                                                      // a 40-foot CTA bus waiting at the #8's northbound stop
    const BL = 12.2, BW = 2.59, B0 = 0.3, B1 = 3.2;
    const busTex = tex(1024, 512, (c) => {
      const side = (x0, frontRight, doors) => {
        const X = (m) => x0 + (frontRight ? m : BL - m) / BL * 512, Y = (y) => 256 - (y - B0) / (B1 - B0) * 256;
        const rect = (m0, m1, y0, y1, col) => { c.fillStyle = col; const a = X(m0), b = X(m1); c.fillRect(Math.min(a, b), Y(y1), Math.abs(b - a), Y(y0) - Y(y1)); };
        rect(0, BL, B0, B1, "#f3f4f1"); rect(0, BL, 3.02, B1, "#d4d7d8");
        rect(0.4, BL - 0.15, 1.3, 2.72, "#1f2a31");
        for (let m = 1.6; m < BL - 1; m += 1.45) rect(m, m + 0.07, 1.3, 2.72, "#e9ebe8");
        rect(0, BL, 0.5, 0.8, "#0b5ca8"); rect(0, BL, 0.84, 0.92, "#c8212f");
        if (doors) for (const [m0, m1] of [[BL - 1.85, BL - 0.65], [4.5, 5.7]]) { rect(m0, m1, 0.36, 2.78, "#cfd3d4"); rect(m0 + 0.06, m1 - 0.06, 0.42, 2.72, "#25313a"); rect((m0 + m1) / 2 - 0.02, (m0 + m1) / 2 + 0.02, 0.42, 2.72, "#cfd3d4"); }
        c.fillStyle = "#151617";
        for (const m of [BL - 2.25, BL - 9.25]) { c.beginPath(); c.ellipse(X(m), 256, 0.66 / BL * 512, 0.7 / (B1 - B0) * 256, 0, Math.PI, 0); c.fill(); }
        c.fillStyle = "#0b5ca8"; c.font = "bold 26px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.fillText("CTA", X(BL * 0.42), Y(1.08));
      };
      side(0, true, true); side(512, false, false);
      const end = (x0, front) => {
        const X = (w) => x0 + w / BW * 256, Y = (y) => 512 - (y - B0) / (B1 - B0) * 256, rect = (w0, w1, y0, y1, col) => { c.fillStyle = col; c.fillRect(X(w0), Y(y1), X(w1) - X(w0), Y(y0) - Y(y1)); };
        rect(0, BW, B0, B1, "#f3f4f1"); rect(0, BW, 0.5, 0.8, "#0b5ca8"); rect(0, BW, B0, 0.46, "#2b2e30");
        if (front) {
          rect(0.08, BW - 0.08, 1.05, 2.45, "#1c262d"); rect(0.2, BW - 0.2, 2.55, 2.95, "#0d0d0d");
          c.fillStyle = "#ffb21e"; c.font = "bold 30px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("8  Halsted", X(BW / 2), Y(2.75));
          for (const w of [0.18, BW - 0.48]) rect(w, w + 0.3, 0.62, 0.78, "#f6f2dc");
        } else {
          rect(0.35, BW - 0.35, 1.1, 2.0, "#9ea4a6"); rect(BW / 2 - 0.35, BW / 2 + 0.35, 2.55, 2.95, "#0d0d0d");
          c.fillStyle = "#ffb21e"; c.font = "bold 30px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("8", X(BW / 2), Y(2.75));
          for (const w of [0.1, BW - 0.3]) rect(w, w + 0.2, 0.95, 1.6, "#b3191c");
        }
      };
      end(0, true); end(256, false);
      c.fillStyle = "#d9dcdc"; c.fillRect(512, 256, 512, 256); c.fillStyle = "#b9bdbe"; c.fillRect(560, 300, 160, 168);
    });
    const busMat = std({ map: busTex, roughness: 0.5 }), dark = std({ color: 0x161718 }), roofMat = std({ color: 0xc4c8c9, roughness: 0.6 });
    busTex.wrapS = busTex.wrapT = THREE.ClampToEdgeWrapping;
    const s = H.stop[1] + 1.0 - BL / 2, lat = H.k[1](s) - 1.7, y = H.h(s) + 0.02;
    const M = frame(H, s, lat, y), P = (x, yy, z) => V(x, yy, z).applyMatrix4(M);
    const uv = (px, py) => [px / 1024, 1 - py / 512];
    const r4 = (a, b, c2, d, x0, y0, x1, y1) => quad(busMat, a, b, c2, d, uv(x0, y1), uv(x1, y1), uv(x1, y0), uv(x0, y0));
    const x = BL / 2, z = BW / 2;
    r4(P(-x, B0, z), P(x, B0, z), P(x, B1, z), P(-x, B1, z), 0, 0, 512, 256);
    r4(P(x, B0, -z), P(-x, B0, -z), P(-x, B1, -z), P(x, B1, -z), 512, 0, 1024, 256);
    r4(P(x, B0, z), P(x, B0, -z), P(x, B1, -z), P(x, B1, z), 0, 256, 256, 512);
    r4(P(-x, B0, -z), P(-x, B0, z), P(-x, B1, z), P(-x, B1, -z), 256, 256, 512, 512);
    r4(P(-x, B1, z), P(x, B1, z), P(x, B1, -z), P(-x, B1, -z), 512, 256, 1024, 512);
    quad(dark, P(-x, B0, z), P(x, B0, z), P(x, B0, -z), P(-x, B0, -z));
    for (const ax of [x - 2.25, x - 9.25]) for (const k of [-1, 1]) put(dark, WHEEL, M.clone().multiply(new THREE.Matrix4().makeTranslation(ax, 0.5, k * (z - 0.2))));
    put(roofMat, BOX, M.clone().multiply(new THREE.Matrix4().makeTranslation(-x + 2.6, B1 + 0.18, 0)).scale(V(3.6, 0.36, 2.0)));
  }

  /* on across the North Branch: the Chicago Ave bridge at street level (its leaves down, its girders 1.6 m deep) */
  {
    const wallMat = std({ color: 0xa9aaa2, roughness: 0.95 }), roadMat = std({ color: 0x45484b, roughness: 1 }), underMat = std({ color: 0x5b5d59, roughness: 1 });
    const railing = std({ color: 0x3f5560, roughness: 0.6, metalness: 0.2, transparent: true, opacity: 0.55 });
    const [ax, az] = RIVER_BRIDGE.a, [bx, bz] = RIVER_BRIDGE.b, len = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / len, uz = (bz - az) / len, n = Math.ceil(len / 4);
    const P = (i, lat, y) => { const s2 = (i / n) * len; return V(ax + ux * s2 - uz * lat, y, az + uz * s2 + ux * lat); };
    const band = (f, mat) => { for (let i = 0; i < n; i++) { const [a, b] = f(i), [c, d] = f(i + 1); quad(mat, a, c, d, b); } };
    band((i) => [P(i, -VIA_HALF, 0.03), P(i, VIA_HALF, 0.03)], roadMat);
    band((i) => [P(i, -VIA_HALF, -1.6), P(i, VIA_HALF, -1.6)], underMat);
    for (const lat of [-VIA_HALF, VIA_HALF]) {
      band((i) => [P(i, lat, -1.6), P(i, lat, 0.03)], wallMat);
      band((i) => [P(i, lat * 0.97, 0.03), P(i, lat * 0.97, 1.15)], railing);
    }
  }

  for (const [mat, B] of batches) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2)); g.computeVertexNormals();
    group.add(new THREE.Mesh(g, mat));
  }
  // from the film's frame onto the centre, then to its offset from origin
  const [ox, oz] = offset(origin);
  const out = new THREE.Group(); out.name = "chicago-halsted-viaducts";
  group.position.set(FX0 + ox, 0, FZ0 + oz); group.scale.set(SX, 1, 1); out.add(group);
  let tris = 0; const mats = new Set();
  out.traverse((o) => { if (o.isMesh) { tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; mats.add(o.material); } });
  out.userData = { centre: CHICAGO_HALSTED_VIADUCTS_CENTRE, bbox: CHICAGO_HALSTED_VIADUCTS_BBOX, groundNavd88: CHICAGO_HALSTED_VIADUCTS_GROUND_NAVD88,
    deck: DECK, columns, counts: { triangles: Math.round(tris), materials: mats.size, piers: { halsted: H.piers.length + H.skew.length, chicago: C.piers.length + C.skew.length } } };
  return out;
}
