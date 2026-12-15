/*
 * The Halsted St and Chicago Ave viaducts, Chicago, as the cab-ride film draws them: the two streets meet on one deck over
 * the railroad at Chicago/Halsted (800 N / 800 W), each climbing to it between retaining walls and crossing the tracks on
 * steel girders and open concrete piers. Halsted has one lane each way with raised bike lanes, stays up north of Chicago
 * Ave and crosses the North Branch on its bascule bridge (leaves down), then comes down on fill; Chicago Ave has a red bus
 * lane and a lane each way, comes down east of the viaduct and crosses the river at street level. On the decks: street
 * lights, the intersection's signals, CTA's four bus stops and a #8 bus at the northbound one. Pulled out of the film's
 * inline scene (assets/cab-ride.js, "the Halsted St and Chicago Ave viaducts", VIA_DECK) for Chicago Cityscape's
 * Development Map (Steven, 2026-12-10, preferring it to the LiDAR-measured module that was here, commit 77f7a35); the
 * film keeps its own copy.
 *
 * Coordinates: local metres round CHICAGO_HALSTED_VIADUCTS_CENTRE, x east, y up, z south; the builder places the group at
 * the centre's offset from `origin`. y = 0 is grade at the ramps' feet, 180.5 m NAVD88 (the datum of
 * assets/chicago-halsted-station.js). Inside, everything is built in the film's frame (its origin FILM_ORIGIN) and the
 * group is moved onto the centre at the end.
 *
 * As in the film (see its notes there):
 *   - Halsted on its real line (OSM's ways, 2026-11-28, as HAL_LINE); Chicago Ave straight along z -3600.
 *   - The deck 8.4 m up (ASSUMED: the 2022 LiDAR reads 6.2-6.9 m; the film keeps the height its station was designed to),
 *     16 m wide; ramps 110 m long; Halsted's south ramp on fill (LiDAR); north of Chicago Ave it comes down to the river
 *     (deck 6.4 / 6.0 / 5.0 m at the south bank, mid-span and north bank, LiDAR) and to grade 185 m past it.
 *   - Spans wherever the deck is 4.6 m or more up and over the whole railway; piers about 28 m apart, their columns kept off
 *     the tracks, platforms and stairs; over the railway a skewed line of columns 14 m out each side of the line.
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
// Halsted St's real centreline from Erie St to north of the river, [z, x] in the film's frame (OSM, 2026-11-28)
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
const LINE_D0 = 15250, LINE = [[-2156.47,-3348.06],[-2159.45,-3352.07],[-2162.41,-3356.1],[-2165.36,-3360.14],[-2168.29,-3364.19],[-2171.21,-3368.25],[-2174.11,-3372.32],[-2177,-3376.4],[-2179.87,-3380.49],[-2182.72,-3384.6],[-2185.55,-3388.72],[-2188.37,-3392.86],[-2191.16,-3397],[-2193.94,-3401.16],[-2196.7,-3405.33],[-2199.43,-3409.51],[-2202.16,-3413.71],[-2204.86,-3417.91],[-2207.55,-3422.13],[-2210.23,-3426.35],[-2212.89,-3430.58],[-2215.55,-3434.82],[-2218.19,-3439.07],[-2220.82,-3443.32],[-2223.44,-3447.58],[-2226.05,-3451.84],[-2228.66,-3456.11],[-2231.26,-3460.38],[-2233.86,-3464.65],[-2236.45,-3468.92],[-2239.04,-3473.2],[-2241.62,-3477.48],[-2244.21,-3481.76],[-2246.8,-3486.04],[-2249.38,-3490.32],[-2251.97,-3494.6],[-2254.56,-3498.88],[-2257.15,-3503.15],[-2259.75,-3507.42],[-2262.35,-3511.69],[-2264.95,-3515.96],[-2267.57,-3520.22],[-2270.19,-3524.48],[-2272.82,-3528.74],[-2275.46,-3532.98],[-2278.11,-3537.22],[-2280.79,-3541.44],[-2283.48,-3545.65],[-2286.2,-3549.85],[-2288.95,-3554.03],[-2291.72,-3558.18],[-2294.53,-3562.32],[-2297.38,-3566.43],[-2300.26,-3570.52],[-2303.17,-3574.59],[-2306.11,-3578.63],[-2309.09,-3582.65],[-2312.09,-3586.64],[-2315.13,-3590.61],[-2318.2,-3594.56],[-2321.29,-3598.49],[-2324.42,-3602.39],[-2327.59,-3606.26],[-2330.8,-3610.09],[-2334.07,-3613.87],[-2337.39,-3617.61],[-2340.79,-3621.28],[-2344.26,-3624.88],[-2347.81,-3628.4],[-2351.45,-3631.83],[-2355.17,-3635.17],[-2358.97,-3638.41],[-2362.85,-3641.57],[-2366.8,-3644.64],[-2370.8,-3647.63],[-2374.86,-3650.55],[-2378.97,-3653.4],[-2383.12,-3656.19],[-2387.3,-3658.93],[-2391.52,-3661.62],[-2395.76,-3664.26],[-2400.02,-3666.88],[-2404.3,-3669.45],[-2408.6,-3672.01],[-2412.92,-3674.53],[-2417.24,-3677.04],[-2421.58,-3679.53],[-2425.92,-3682],[-2430.28,-3684.45],[-2434.64,-3686.89],[-2439.02,-3689.3],[-2443.4,-3691.71],[-2447.8,-3694.09],[-2452.2,-3696.46],[-2456.61,-3698.8],[-2461.04,-3701.13],[-2465.47,-3703.43],[-2469.92,-3705.72],[-2474.38,-3707.97],[-2478.85,-3710.21],[-2483.34,-3712.42],[-2487.83,-3714.61],[-2492.34,-3716.77],[-2496.85,-3718.92],[-2501.38,-3721.04],[-2505.91,-3723.15],[-2510.45,-3725.24],[-2515,-3727.31],[-2519.56,-3729.36],[-2524.12,-3731.41],[-2528.69,-3733.44],[-2533.26,-3735.46],[-2537.84,-3737.47],[-2542.42,-3739.47],[-2547,-3741.46],[-2551.59,-3743.45],[-2556.18,-3745.43],[-2560.77,-3747.41],[-2565.36,-3749.38],[-2569.96,-3751.35],[-2574.56,-3753.3],[-2579.17,-3755.24],[-2583.78,-3757.16],[-2588.41,-3759.05],[-2593.05,-3760.91],[-2597.71,-3762.72],[-2602.39,-3764.49],[-2607.08,-3766.21],[-2611.8,-3767.87],[-2616.53,-3769.47],[-2621.29,-3771.01]];
const CH = { d: 15461.5, platFrom: 15347, platTo: 15523.5 }, PORTAL2 = 15023, JOIN_D = 16060;
const PLAT_IN = 3.65, PLAT_OUT = 8.6, OFF = 2.15, TRENCH = 5.65;
// the line at d, `side` metres to its right (the film's at(), in plan)
const at = (d, side = 0) => {
  const f = Math.min(Math.max((d - LINE_D0) / 5, 0), LINE.length - 1.0001), i = Math.floor(f), t = f - i, a = LINE[i], b = LINE[i + 1];
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
  return { x: a[0] + (b[0] - a[0]) * t - tz * side, z: a[1] + (b[1] - a[1]) * t + tx * side };
};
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
    let lo = Infinity, hi = -Infinity;
    for (let s = st.s0; s <= st.s1; s += 0.5) for (const lat of [-HALF, 0, HALF]) {
      const [x, z] = st.xz(s, lat);
      if (NORTH.has(x, z, 3)) { lo = Math.min(lo, s); hi = Math.max(hi, s); }
    }
    let a = st.s0, b = st.s1;
    while (st.h(a - 0.5) >= HMIN) a -= 0.5;
    while (st.h(b + 0.5) >= HMIN && !(st.bank && b + 0.5 > st.bank[0])) b += 0.5;
    st.lo = Math.min(lo - 3, st.cc - HALF, Math.max(a, st.bridge0 ?? -Infinity)); st.hi = Math.max(hi + 3, st.cc + HALF, b);
    st.on = st.s0 - RAMP; while (st.h(st.on) < 0.25) st.on += 0.5;
    st.off = st.end ?? st.s1 + RAMP; while (st.h(st.off) < 0.25) st.off -= 0.5;
  }
  // where the station's mezzanine meets Halsted's east edge (from the line's centre to 9.1 m out each side), as s
  const station = [1, -1].map((sg) => {
    const ss = [0, PLAT_OUT + 0.5].map((lat) => { let d = CH.d, p = at(d, sg * lat); while (d < LINE_D0 + 640 && p.x > VIA_X(p.z) + HALF) { d += 0.25; p = at(d, sg * lat); } return H.sOf(p.x, p.z); });
    return [Math.min(...ss) - 0.7, Math.max(...ss) + 0.7];
  });
  return { HX, HALF, CZ, H, C, station };
};
const P0 = plan();
const RIVER_BRIDGE = { a: [-2084, VIA_CZ], b: [-1972, -3610] };

// ---------- exports for the map ----------
const SITE = (() => {
  const rect = (st, s0, s1) => { const L = [], R = []; for (let s = s0; ; s = Math.min(s + 10, s1)) { L.push(st.xz(s, -P0.HALF)); R.push(st.xz(s, P0.HALF)); if (s >= s1) break; } return [...L, ...R.reverse()]; };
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
export function buildChicagoHalstedViaducts({ THREE, origin = CHICAGO_HALSTED_VIADUCTS_CENTRE, lights = true, signals = true, busStops = true, bus = true,
  stationOpening = true, halstedEastOpening = null } = {}) {
  const { HX, HALF, CZ, H, C } = plan();
  const DECK = VIA_DECK;
  const SLAB = 0.28, DEPTH = 1.4, PAR_W = 0.4, PAR_H = 0.7, CURB = 0.15, RAIL = 0.6, BAND = SLAB + CURB + PAR_H, BIKE = 1.4;
  const GIRDERS = [-7.2, -4.8, -2.4, 0, 2.4, 4.8, 7.2];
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
  for (const st of [H, C]) st.breaks = [st.lo, st.hi, st.on, st.off, ...[HALF, HALF - PAR_W, st.other.curb].flatMap((k) => [st.cc - k, st.cc + k]), ...st.gaps[1].flat(), ...(st.bank || [])];
  const sampleS = (st, from, to) => {
    const v = [from, to, ...st.breaks];
    for (const [r0, r1] of [[st.s0 - RAMP, st.s0], [st.s1, st.end ?? st.s1 + RAMP]]) for (let s = r0; s <= r1 + 1e-6; s += 8) v.push(s);
    return [...new Set(v.filter((s) => s >= from && s <= to).map((s) => Math.round(s * 1000) / 1000))].sort((a, b) => a - b);
  };
  const strip = (mat, st, [from, to], latA, yA, latB, yB, tile = 1, vA = 0, vB = 1, swap = false) => {
    if (to - from < 0.01) return;
    const ss = sampleS(st, from, to), Y = (y, s) => typeof y === "function" ? y(s) : st.h(s) + y, F = (v, s) => typeof v === "function" ? v(s) : v;
    const T = (u, v) => swap ? [v, u] : [u, v];
    for (let i = 1; i < ss.length; i++) {
      const a = ss[i - 1], b = ss[i];
      quad(mat, st.P(a, latA, Y(yA, a)), st.P(b, latA, Y(yA, b)), st.P(b, latB, Y(yB, b)), st.P(a, latB, Y(yB, a)),
        T(a / tile, F(vA, a)), T(b / tile, F(vA, b)), T(b / tile, F(vB, b)), T(a / tile, F(vB, a)));
    }
  };
  const minus = (ranges, [c0, c1]) => ranges.flatMap(([a, b]) => b <= c0 || a >= c1 ? [[a, b]] : [[a, Math.min(b, c0)], [Math.max(a, c1), b]].filter(([p, q]) => q - p > 0.01));

  /* the look (matte: roughness >= 0.5, metalness <= 0.2) */
  const canvas = (w, h) => { const cv = typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h); return [cv, cv.getContext("2d")]; };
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
    c.fillStyle = "#4b4e51"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 60; i++) { c.fillStyle = hash(i) < 0.5 ? "rgba(20, 20, 20, 0.12)" : "rgba(140, 140, 136, 0.1)"; c.fillRect(hash(i + 0.1) * w, hash(i + 0.2) * h, 3, 3); }
  };
  const yellow2 = (c, x, L) => { c.fillStyle = "#e0b43a"; c.fillRect(x - 4, 0, 2, L); c.fillRect(x + 2, 0, 2, L); };
  const hRoad = std({ map: tex(H.curb * 2 * PX, 12 * PX, (c) => {
    const W = H.curb * 2 * PX, L = 12 * PX, x = (lat) => (lat + H.curb) * PX;
    asphalt(c, W, L); yellow2(c, x(0), L);
  }) });
  const BUSL = 3.2;
  const cRoad = std({ map: tex(C.curb * 2 * PX, 48 * PX, (c) => {
    const W = C.curb * 2 * PX, L = 48 * PX, x = (lat) => (lat + C.curb) * PX;
    asphalt(c, W, L);
    c.fillStyle = "#a3282b"; c.fillRect(x(-C.curb), 0, BUSL * PX, L); c.fillRect(x(C.curb - BUSL), 0, BUSL * PX, L);
    c.fillStyle = "#e8e8e2"; c.fillRect(x(-C.curb + BUSL) - 1, 0, 3, L); c.fillRect(x(C.curb - BUSL) - 2, 0, 3, L);
    yellow2(c, x(0), L);
    const words = (cx, cy, flip) => {
      c.save(); c.translate(cx, cy); if (flip) c.rotate(Math.PI); c.scale(1, 2.6);
      c.fillStyle = "#efefe8"; c.font = "bold 16px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      ["ONLY", "BUS", "CTA"].forEach((w, i) => c.fillText(w, 0, (i - 1) * 23)); c.restore();
    };
    const yAt = (s) => L * (1 - (((s % 48) + 48) % 48) / 48);
    words(x(C.curb - BUSL / 2), yAt(C.cc - 25), false); words(x(-C.curb + BUSL / 2), yAt(C.cc + 25), true);
  }) });
  const plainRoad = std({ color: 0x4b4e51 }), white = std({ color: 0xe8e8e2 });
  const walkMat = std({ map: tex(48, 48, (c) => { c.fillStyle = "#bfbeb6"; c.fillRect(0, 0, 48, 48); c.fillStyle = "rgba(80, 80, 72, 0.45)"; c.fillRect(0, 0, 2, 48); }) });
  const bikeMat = std({ map: tex(32, 32, (c) => { c.fillStyle = "#3f8a52"; c.fillRect(0, 0, 32, 32); c.fillStyle = "#e6e6df"; c.fillRect(0, 0, 32, 4); }) });
  const poleMat = std({ color: 0x9ba1a5, roughness: 0.5, metalness: 0.15 }), headMat = std({ color: 0x7a8085, roughness: 0.5, metalness: 0.15 });
  const signalMat = std({ color: 0x1b1d1f, roughness: 0.6 });

  /* the decks: roadway, curbs, sidewalks (and Halsted's bike lanes), the deck's edge, the parapet and its railing */
  for (const st of [H, C]) {
    const o = st.other, cc = st.cc, L = [[0, st.len]];
    const roadCut = [cc - o.curb, cc + o.curb], edgeCut = [cc - HALF, cc + HALF], inner = [cc - HALF + PAR_W, cc + HALF - PAR_W];
    const walkCut = st === H ? roadCut : inner, parCut = st === H ? inner : edgeCut;
    for (const r of minus(L, roadCut)) strip(st === H ? hRoad : cRoad, st, r, -st.curb, 0.02, st.curb, 0.02, st === H ? 12 : 48, 0, 1, true);
    for (const sg of [-1, 1]) {
      for (const r of minus(L, roadCut)) strip(concrete, st, r, sg * st.curb, 0.02, sg * st.curb, CURB);
      for (const r of minus(L, walkCut)) {
        const w = st === H ? st.curb + BIKE : st.curb;
        if (st === H) strip(bikeMat, st, r, sg * st.curb, CURB, sg * w, CURB, 4);
        strip(walkMat, st, r, sg * w, CURB, sg * (HALF - PAR_W), CURB, 1.5);
      }
      for (const r of minus([[st.on, st.off]], edgeCut)) strip(bandMat, st, r, sg * HALF, -SLAB, sg * HALF, CURB, 6, 0, (SLAB + CURB) / BAND);
      let par = minus([[st.on, st.off]], parCut);
      for (const g of st.gaps[sg]) par = minus(par, g);
      // where the parapet is left out, the sidewalk runs on over its footing to the deck's edge
      for (const g of st.gaps[sg]) for (const r of minus([g], parCut)) strip(walkMat, st, r, sg * (HALF - PAR_W), CURB, sg * HALF, CURB, 1.5);
      for (const r of par) {
        strip(bandMat, st, r, sg * HALF, CURB, sg * HALF, CURB + PAR_H, 6, (SLAB + CURB) / BAND, 1);
        strip(concrete, st, r, sg * HALF, CURB + PAR_H, sg * (HALF - PAR_W), CURB + PAR_H);
        strip(concrete, st, r, sg * (HALF - PAR_W), CURB, sg * (HALF - PAR_W), CURB + PAR_H);
        strip(railMat, st, r, sg * (HALF - PAR_W / 2), CURB + PAR_H, sg * (HALF - PAR_W / 2), CURB + PAR_H + RAIL, 3);
        for (const s of r) if (Math.abs(Math.abs(s - cc) - HALF) > 0.01) quad(concrete, st.P(s, sg * HALF, st.h(s) + CURB), st.P(s, sg * (HALF - PAR_W), st.h(s) + CURB), st.P(s, sg * (HALF - PAR_W), st.h(s) + CURB + PAR_H), st.P(s, sg * HALF, st.h(s) + CURB + PAR_H));
      }
      // below the edge: the ramps' retaining walls, form-lined, down to the ground
      for (const r of [[st.on, st.lo], [st.bank ? st.bank[1] : st.hi, st.off]]) strip(linerMat, st, r, sg * HALF, () => 0, sg * HALF, -SLAB, 2.4, 0, (s) => (st.h(s) - SLAB) / 2.4);
    }
  }
  // the intersection: plain asphalt between the curbs, a crosswalk across each street beside it, and a stop line
  quad(plainRoad, V(HX - H.curb, DECK + 0.02, CZ - C.curb), V(HX + H.curb, DECK + 0.02, CZ - C.curb), V(HX + H.curb, DECK + 0.02, CZ + C.curb), V(HX - H.curb, DECK + 0.02, CZ + C.curb));
  for (const st of [H, C]) for (const k of [-1, 1]) {
    const s = st.cc + k * (st.other.curb + 1.8), y = st.h(s) + 0.04;
    for (let lat = -st.curb + 0.5; lat < st.curb - 0.3; lat += 1.2) quad(white, st.P(s - 1.5, lat, y), st.P(s + 1.5, lat, y), st.P(s + 1.5, lat + 0.6, y), st.P(s - 1.5, lat + 0.6, y));
    const sb = st.cc + k * (st.other.curb + 4.0), l0 = k < 0 ? 0.15 : -st.curb, l1 = k < 0 ? st.curb : -0.15;
    quad(white, st.P(sb - 0.25, l0, y), st.P(sb + 0.25, l0, y), st.P(sb + 0.25, l1, y), st.P(sb - 0.25, l1, y));
  }

  /* the structure over the railway: girders and cross frames under a slab, abutments with bearings, open piers */
  const TRACKS = (d) => d < JOIN_D ? [-10.5, -OFF, OFF, 10.5] : [-14.5, -10.5, -OFF, OFF];
  const posts = [];                                               // the film's overhead frames' posts, every 30 m, TRENCH + 0.25 m out
  for (let d = PORTAL2 + 12; d < LINE_D0 + 640; d += 30) for (const sg of [-1, 1]) { if (d < LINE_D0) continue; const p = at(d, sg * (TRENCH + 0.25)); if (Math.hypot(p.x - HX, p.z - CZ) < 250) posts.push(p); }
  const COL_R = 0.45;
  const colFree = (x, z) => {
    if (posts.some((p) => Math.hypot(p.x - x, p.z - z) < 1.6)) return false;
    const q = NORTH.has(x, z, 0);
    if (!q) return true;
    if (TRACKS(q.d).some((t) => Math.abs(q.lat - t) < 3.2)) return false;
    return !(q.d > CH.platFrom - 3 && q.d < CH.platTo + 3 && Math.abs(q.lat) > PLAT_IN - 0.5 - COL_R && Math.abs(q.lat) < PLAT_OUT + 0.6 + COL_R);
  };
  const pierAt = (st, s) => {
    const ok = [];
    for (let e = -HALF + 0.9; e <= HALF - 0.9 + 1e-6; e += 0.25) { const [x, z] = st.xz(s, e); if (colFree(x, z)) ok.push(e); }
    if (!ok.length) return null;
    const a = ok[0], b = ok[ok.length - 1];
    if (b - a >= 4.5) {
      const m = ok.reduce((k, e) => Math.abs(e - (a + b) / 2) < Math.abs(k - (a + b) / 2) ? e : k, a), cols = m - a >= 4.5 && b - m >= 4.5 ? [a, m, b] : [a, b];
      return { score: 100 - 6 * Math.max(a + HALF, HALF - b) + cols.length, cols };
    }
    const e = ok.reduce((k, e) => Math.abs(e) < Math.abs(k) ? e : k);
    return { score: 40 - 6 * Math.abs(e), cols: [e] };
  };
  const SKEW = 14;
  for (const st of [H, C]) {
    st.skew = [];
    for (const L of [-SKEW, SKEW]) {
      const cross = (e) => {
        let prev = null;
        for (let s = st.lo; s <= st.hi; s += 0.5) {
          const [x, z] = st.xz(s, e), r = NORTH.has(x, z, 8), l = r ? r.lat : null;
          if (l !== null && prev && Math.sign(l - L) !== Math.sign(prev[1] - L)) return prev[0] + (L - prev[1]) / (l - prev[1]) * (s - prev[0]);
          prev = l === null ? null : [s, l];
        }
        return null;
      };
      const e0 = -HALF + 0.35, e1 = HALF - 0.35, s0 = cross(e0), s1 = cross(e1);
      if (s0 === null || s1 === null || (st === C && Math.abs((s0 + s1) / 2 - st.cc) < HALF)) continue;
      st.skew.push({ e0, s0, e1, s1, at: (e) => s0 + (e - e0) / (e1 - e0) * (s1 - s0) });
    }
  }
  const chain = (st, from, to) => {
    const cand = [{ s: from, cost: 0 }];
    for (let s = from + 12; s <= to - 12; s += 0.5) {
      if (Math.abs(s - st.cc) < HALF + 3) continue;
      const p = pierAt(st, s);
      if (p) cand.push({ s, p, cost: Infinity });
    }
    cand.push({ s: to, cost: Infinity });
    for (let i = 1; i < cand.length; i++) for (let j = i - 1; j >= 0 && cand[i].s - cand[j].s <= 45; j--) {
      const span = cand[i].s - cand[j].s;
      if (span < 12) continue;
      const c = cand[j].cost + 0.05 * (span - 28) ** 2 + (span > 34 ? 50 * (span - 34) : 0) + (cand[i].p ? 0.3 * (120 - cand[i].p.score) : 0);
      if (c < cand[i].cost) { cand[i].cost = c; cand[i].prev = cand[j]; }
    }
    const out = [];
    for (let k = cand[cand.length - 1].prev; k && k.p; k = k.prev) out.unshift({ s: k.s, ...k.p });
    return out;
  };
  for (const st of [H, C]) {
    const cc = st.cc, edgeCut = [cc - HALF, cc + HALF];
    const runs = st === H ? [[st.lo, st.hi]] : [[st.lo, cc - 7.2], [cc + 7.2, st.hi]];
    st.piers = runs.flatMap(([a, b]) => {
      const out = []; let from = a;
      for (const [p, q] of st.skew.map((k) => [Math.min(k.s0, k.s1), Math.max(k.s0, k.s1)]).filter(([p, q]) => q > a && p < b).sort((x, y) => x[0] - y[0])) { out.push(...chain(st, from, p)); from = q; }
      return [...out, ...chain(st, from, b)];
    });
    const spans = st.bank ? [...runs, [st.bank[0] + 0.9, st.bank[1]]] : runs;
    for (const [a, b] of spans) for (const e of GIRDERS) {
      const r = [a === st.lo ? a - 0.6 : a, b === st.hi || (st.bank && b === st.bank[1]) ? b + 0.6 : b], outer = Math.abs(e) > 7, sg = Math.sign(e);
      if (outer) {
        strip(fasciaMat, st, r, e + sg * 0.02, -DEPTH + 0.05, e + sg * 0.02, -SLAB - 0.04, 2);
        strip(paintDark, st, r, e - sg * 0.02, -DEPTH + 0.05, e - sg * 0.02, -SLAB - 0.04);
      } else strip(paintDark, st, r, e, -DEPTH + 0.05, e, -SLAB - 0.04);
      strip(outer ? paint : paintDark, st, r, e - 0.225, -DEPTH, e + 0.225, -DEPTH);
    }
    strip(soffit, st, [st.lo - 0.9, st.hi + 0.9], -HALF, -SLAB, HALF, -SLAB);
    if (st.bank) strip(soffit, st, [st.bank[0] + 0.9, st.bank[1] + 0.9], -HALF, -SLAB, HALF, -SLAB);
    for (const sg of [-1, 1]) for (const r of minus(st.bank ? [[st.lo, st.hi], [st.bank[0] + 0.9, st.bank[1]]] : [[st.lo, st.hi]], edgeCut)) {
      strip(drip, st, r, sg * (HALF - 0.12), -SLAB - 0.005, sg * (HALF - 0.08), -SLAB - 0.005);
      for (let s = Math.ceil((r[0] - 1) / 2) * 2 + 1; s < r[1] - 0.3; s += 2) {
        const h = st.h(s);
        quad(paint, st.P(s, sg * 7.22, h - DEPTH + 0.05), st.P(s, sg * 7.42, h - DEPTH + 0.05), st.P(s, sg * 7.42, h - SLAB - 0.04), st.P(s, sg * 7.22, h - SLAB - 0.04));
      }
    }
    for (const [a, b] of spans) {                                  // cross frames, at most 8 m apart between supports
      const sup = [a, ...st.piers.map((p) => p.s).filter((s) => s > a && s < b), b];
      for (let k = 1; k < sup.length; k++) {
        const n = Math.ceil((sup[k] - sup[k - 1]) / 8);
        for (let j = 1; j < n; j++) {
          const s = sup[k - 1] + (j / n) * (sup[k] - sup[k - 1]), h = st.h(s), y0 = h - DEPTH + 0.12, y1 = h - SLAB - 0.15, w = 0.05;
          for (let g = 1; g < GIRDERS.length; g++) {
            if (st.skew.some((k) => Math.abs(s - k.at((GIRDERS[g - 1] + GIRDERS[g]) / 2)) < 1.6)) continue;
            const l0 = GIRDERS[g - 1] + 0.05, l1 = GIRDERS[g] - 0.05, n2 = Math.hypot(l1 - l0, y1 - y0), ol = (y1 - y0) / n2 * w, oy = (l1 - l0) / n2 * w;
            quad(paintDark, st.P(s, l0 + ol, y1 + oy), st.P(s, l1 + ol, y0 + oy), st.P(s, l1 - ol, y0 - oy), st.P(s, l0 - ol, y1 - oy));
            quad(paintDark, st.P(s, l0 - ol, y0 + oy), st.P(s, l1 - ol, y1 + oy), st.P(s, l1 + ol, y1 - oy), st.P(s, l0 + ol, y0 - oy));
            quad(paintDark, st.P(s - w, l0, y0), st.P(s - w, l1, y0), st.P(s + w, l1, y0), st.P(s + w, l0, y0));
          }
        }
      }
    }
    for (const [sa, dir] of [[st.lo, 1], [st.hi, -1], ...(st.bank ? [[st.bank[1], -1]] : [])]) {   // the abutments
      const h = st.h(sa), seat = h - DEPTH - 0.12;
      const wall = (s, y0, y1) => quad(linerMat, st.P(s, -HALF, y0), st.P(s, HALF, y0), st.P(s, HALF, y1), st.P(s, -HALF, y1), [-HALF / 2.4, y0 / 2.4], [HALF / 2.4, y0 / 2.4], [HALF / 2.4, y1 / 2.4], [-HALF / 2.4, y1 / 2.4]);
      wall(sa, 0, seat); wall(sa - dir * 0.9, seat, h - SLAB);
      quad(concrete, st.P(sa, -HALF, seat), st.P(sa, HALF, seat), st.P(sa - dir * 0.9, HALF, seat), st.P(sa - dir * 0.9, -HALF, seat));
      for (const e of GIRDERS) boxS(bearingMat, st, sa - dir * 0.3 - 0.22, sa - dir * 0.3 + 0.22, e - 0.26, e + 0.26, seat, seat + 0.12);
    }
    for (const k of st.skew) {                                     // the skewed piers: a cap as deep as the girders, on round columns
      const a = st.P(k.at(GIRDERS[0]), GIRDERS[0], 0), b = st.P(k.at(GIRDERS[6]), GIRDERS[6], 0), len = a.distanceTo(b), n = Math.ceil(len / 7), h = st.h((k.s0 + k.s1) / 2);
      const m = a.clone().lerp(b, 0.5), dx = (b.x - a.x) / len, dz = (b.z - a.z) / len;
      put(concrete, BOX, facing(m.x, (h - DEPTH - 0.05 + h - SLAB) / 2, m.z, dx, dz, 1.4, DEPTH - SLAB + 0.05, len));
      for (let i = 0; i < n; i++) {
        const c = a.clone().lerp(b, (i + 0.5) / n);
        if (colFree(c.x, c.z)) put(concrete, COL, facing(c.x, (h - DEPTH - 0.05) / 2, c.z, 1, 0, 1, h - DEPTH - 0.05, 1));
      }
    }
    for (const p of st.piers) {
      const h = st.h(p.s);
      boxS(concrete, st, p.s - 0.7, p.s + 0.7, -HALF + 0.35, HALF - 0.35, h - DEPTH - 0.05, h - SLAB);
      for (const e of p.cols) put(concrete, COL, frame(st, p.s, e, (h - DEPTH - 0.05) / 2, 1, h - DEPTH - 0.05, 1));
    }
  }

  /* on the decks: street lights, the intersection's signals, CTA's bus stops, and a bus */
  if (lights) {
    const LIGHT = 9.1, ARM = 2.4;
    for (const st of [H, C]) for (const sg of [-1, 1]) for (let s = st.on + 6 + (sg > 0 ? 15 : 0); s < st.off - 4; s += 30) {
      if (Math.abs(s - st.cc) < HALF + 9 || st.gaps[sg].some(([a, b]) => s > a - 2 && s < b + 2)) continue;
      const lat = sg * (HALF - PAR_W - 0.3), y0 = st.h(s) + CURB;
      put(poleMat, BOX, frame(st, s, lat, y0 + 0.3, 0.36, 0.6, 0.36));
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
    const CORNER = 6.9, base = DECK + CURB;
    for (const [sx, sz, ax, az, lit] of [[1, -1, -1, 0, greenHead], [-1, 1, 1, 0, greenHead], [-1, -1, 0, 1, redHead], [1, 1, 0, -1, redHead]]) {
      const px = HX + sx * CORNER, pz = CZ + sz * CORNER, fx = ax ? 0 : -sx, fz = ax ? -sz : 0;
      put(poleMat, POLE, facing(px, base + 3, pz, 1, 0, 1.6, 6, 1.6));
      put(poleMat, BOX, facing(px, base + 0.25, pz, 1, 0, 0.5, 0.5, 0.5));
      const ARM2 = 6.2, ya = base + 5.75;
      put(poleMat, BOX, facing(px + ax * ARM2 / 2, ya, pz + az * ARM2 / 2, ax || 0.0001, az, 0.14, 0.14, ARM2));
      for (const k of [2.4, 5.2]) {
        const hx = px + ax * k, hz = pz + az * k, m = facing(hx, ya - 0.75, hz, fx, fz);
        put(signalMat, BOX, facing(hx, ya - 0.75, hz, fx, fz, 0.36, 1.05, 0.26));
        face(lit, m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.135)), 0.58, 1.3);
      }
      for (const [dx, dz, mat] of [[-sx, 0, handHead], [0, -sz, walkHead]]) {
        const m = facing(px + dx * 0.25, base + 2.7, pz + dz * 0.25, dx || 0.0001, dz);
        put(signalMat, BOX, m.clone().scale(V(0.42, 0.42, 0.24)));
        face(mat, m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.125)), 0.36, 0.36);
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
      const s = st.stop[sg], lat = sg * (st === H ? st.curb + BIKE + 0.3 : st.curb + 0.35), y = st.h(s) + CURB;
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
    const s = H.stop[1] + 1.0 - BL / 2, lat = H.curb / 2, y = H.h(s) + 0.02;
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
    deck: DECK, counts: { triangles: Math.round(tris), materials: mats.size, piers: { halsted: H.piers.length + H.skew.length, chicago: C.piers.length + C.skew.length } } };
  return out;
}
