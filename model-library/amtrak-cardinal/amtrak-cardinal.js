/*
 * Amtrak's Cardinal (trains 50 and 51, New York - Washington - Cincinnati - Indianapolis - Chicago) as it runs in 2026,
 * for the Red Line Extension 360 scene (tools/rle-111th-360): a Siemens ALC-42 Charger and its single-level cars, all in
 * Amtrak's Phase VII livery. Not part of the CrossTowner network and not in any film.
 *
 * Where it runs past the RLE: on the Union Pacific's Villa Grove Subdivision between Thornton (Dolton Junction) and 80th
 * Street (Wikipedia, "Cardinal (train)", route details), which is the two-track UP line beside the RLE's guideway from
 * about 99th Street to 115th Street. UP's merger application to the Surface Transportation Board (FD 36873, April 30,
 * 2026, app. vol. 2, p. 764, footnote 113) confirms it: "The Cardinal also operates on UP lines for 7.4 miles in Chicago
 * between XEF-81st Street and Dolton Junction Stations." It runs three times a week each way (westbound Tuesday,
 * Thursday and Saturday from New York; eastbound Tuesday, Thursday and Saturday from Chicago).
 *
 * The consist (Wikipedia, "Cardinal (train)", as of March 2025, citing Trains News Wire): a P42DC or ALC-42 locomotive,
 * a Viewliner II baggage-dormitory car, a Viewliner II sleeping car, an Amfleet II cafe/lounge car and 3 Amfleet II
 * coaches. The model draws the ALC-42, which has replaced the P42DC on Amtrak's long-distance trains since 2023 (all 125,
 * numbers 300-424, are delivered). The car order behind the locomotive is assumed (baggage-dorm, sleeper, cafe, coaches,
 * the usual order on Amtrak's single-level long-distance trains), and so are the car numbers: they are real number
 * series (ALC-42 300-424, Viewliner II baggage-dorm 69000-69009 and sleepers 62500-62524, Amfleet II coaches 25000-25124
 * and cafes 28000-28024), not the cars of any one day's train.
 *
 * Where the looks come from (photos on Wikimedia Commons; not copied into the model):
 *   - ALC-42 in Phase VII: "Siemens ALC-42 on Lake Shore Limited at Framingham June 2026" (no. 374, front three-quarter)
 *     and "Amtrak ALC-42 locomotive on Lake Shore Limited in Wellesley MA June 2026" (no. 374, side). Midnight Blue nose
 *     and front of the body, Amtrak Red hood around the windscreen sweeping back over the cab, a white diagonal, Amtrak
 *     Blue behind it, white-red-grey sill stripes, the X-braced cooling intake.
 *   - Amfleet II in Phase VII: "Amtrak Amfleet II coach 25107 in Phase VII paint at Boston South Station March 2025".
 *     Fluted stainless; a Midnight Blue band over the windows; at the vestibule end a green (coach class) panel behind a
 *     white diagonal, "Coach Class", the wheelchair symbol; the logo and number in the band; a red sill stripe.
 *   - Viewliner in Phase VII: "Amtrak Viewliner I sleeper 62019 in Phase VII paint at Boston South Station March 2025"
 *     (a red, first class, panel; "First Class Sleeper"; a lighter blue band end behind a thin white diagonal) and "Amtrak
 *     Viewliner baggage car in Phase VII livery ... Secaucus Junction June 2026" (an Amtrak Blue band with white arcs at
 *     its ends and the logo on its side), the Viewliner II's shape and windows from "Viewliner II Wilmington DE".
 *   - Colours: Amtrak's description of Phase VII (Amtrak Blue, Amtrak Red and Midnight Blue separated by white arcs) and
 *     the photos; red, green and light blue panels mark first class, coach and business class (Trains, March 6, 2025).
 * Assumed: the cafe car's Phase VII look (no photo found: drawn with the band and no class panel) and the baggage-dorm's
 * (drawn like the baggage car). Every dimension not listed under CARDINAL_DIMENSIONS's sources is read from the photos.
 *
 * Use:
 *   import { buildAmtrakCardinal } from "../amtrak-cardinal/amtrak-cardinal.js";
 *   const train = buildAmtrakCardinal({ THREE });          // the locomotive and 6 cars
 *   train.position.set(x, railTop, z); train.rotation.y = heading; scene.add(train);
 *   train.userData.length                                    // metres, front coupler to rear coupler
 *
 * Conventions (as in rle-kit.js): metres, y up. The origin is at the top of rail, on the track centreline, at the front
 * coupler face of the locomotive; the train faces +x and runs back along -x, standard gauge, so +z is its right-hand side.
 * Nothing is random. Textures are drawn on canvas in code (a browser, or another DOM with <canvas>), so there are no
 * external files. Everything is MeshStandardMaterial; the signs (logos, numbers, words) share one canvas atlas with an
 * alpha test, so glTF exports them as alphaMode MASK.
 *
 * Options (defaults in brackets):
 *   coaches [3], sleepers [1], bagDorm [true], cafe [true]: the car count, in the order baggage-dorm, sleepers, cafe,
 *     coaches; or
 *   consist: the cars behind the locomotive in order, each a type ("bagDorm", "sleeper", "cafe", "coach") or
 *     { type, number, name (a sleeper's river name, e.g. "Portage River"), flip (true puts the car's vestibule end toward
 *     the rear) }; it overrides the counts.
 *   locoNumber ["330"], merge [true] (one mesh per material for the whole train; false gives one group per vehicle, each
 *     merged, positioned along -x), markers [true] (red marker lights on the last car's rear end), wheelSegments [14].
 * Returns a THREE.Group named "amtrak-cardinal", with userData { length, vehicles: [{ type, number, x0, x1 }] } (x0 the
 * front coupler face, x1 the rear one, both <= 0).
 *
 * Size: the default train (the locomotive and 6 cars, 177.85 m) is about 10,000 triangles in 15 materials (one mesh
 * each when merged): the locomotive about 2,650, each car about 1,250 to 1,300. As a binary glTF it is about 1.1 MB,
 * most of it the sign atlas and the two stainless textures.
 *
 * Version 2 (December 4, 2026, Steven: "it's still blocky and I know the charger has a smooth front"): the cab is
 * lofted through 12 stations of one rounded section (chargerSection) with smooth normals shared across the colour
 * bands; the nose rounds in plan; the red hood's lower edge is one diagonal on the painted side; the bumper and plow
 * are shaped in plan, the headlights are slanted pods with round lamps; the bodies' roofs shade smoothly.
 */

// ---- dimensions (metres) ----
export const CARDINAL_DIMENSIONS = {
  gauge: 1.435,
  // ALC-42 (Wikipedia, "Siemens Charger"): 71.5 ft long, 10 ft wide, 14.4 ft high, 40.8 ft between truck centres, 3 m
  // wheelbase per truck, 1,250 mm new wheels
  alc42: { length: 21.79, halfWidth: 1.525, truckCentres: 12.44, wheelbase: 3.0, wheelRadius: 0.62 },
  // Amfleet II (Wikipedia, "Amfleet"): 85 ft 4 in long, 10 ft 6 in wide, 12 ft 8 in high, floor 51.5 in
  amfleet: { length: 26.01, halfWidth: 1.6, truckCentres: 18.14, wheelbase: 2.59, wheelRadius: 0.457 },
  // Viewliner II (Wikipedia, "Viewliner"): 85.33 ft long, 10 ft 6 in wide, 14 ft high, floor 51 in
  viewliner: { length: 26.01, halfWidth: 1.6, truckCentres: 18.14, wheelbase: 2.59, wheelRadius: 0.457 },
  bodyInset: 0.42,          // a car's coupler face to its body's end (the diaphragm between): assumed
  coupler: 0.876,           // AAR coupler centreline above the rail (34.5 in)
};

// ---- the Phase VII palette (sRGB hex), matched to the photos ----
export const CARDINAL_PALETTE = {
  midnight: "#1d2a4e",      // Midnight Blue: the nose, the locomotive's front, the cars' window bands
  amtrakBlue: "#2d5ca0",    // Amtrak Blue: the locomotive's rear, the cars' band ends, the baggage band
  red: "#c8102e",           // Amtrak Red: the hood, sill stripes, the sleeper's first class panel
  white: "#f3f3f1",
  coachGreen: "#17a673",    // the coach class panel
  stainless: "#c9cdd0", sill: "#6f7479", under: "#2b2d31", glass: "#1b232b", black: "#141519",
};

// the default cars behind the locomotive, with illustrative numbers from each type's series
export const CARDINAL_CONSIST = [
  { type: "bagDorm", number: "69005" },
  { type: "sleeper", number: "62511" },
  { type: "cafe", number: "28009" },
  { type: "coach", number: "25041" },
  { type: "coach", number: "25093" },
  { type: "coach", number: "25118" },
];

// ---- cross-sections: the right half [[z, y], ...] from the bottom centre up to the top centre ----
// Amfleet: Budd's tubular body (tumblehome below the windows, a rounded roof); the flat facet from 1.90 to 2.85 m
// carries the window band
const AMFLEET = [[0, 1.0], [1.30, 1.0], [1.50, 1.12], [1.53, 1.18], [1.58, 1.35], [1.60, 1.90], [1.60, 2.85],
  [1.55, 3.20], [1.42, 3.50], [1.20, 3.72], [0.85, 3.84], [0, 3.87]];
// Viewliner: flat sides from 1.10 to 3.80 m (fluted below the band, smooth above), a rounded roof edge
const VIEWLINER = [[0, 1.0], [1.45, 1.0], [1.60, 1.10], [1.60, 3.80], [1.50, 4.08], [1.25, 4.24], [0, 4.27]];
/*
 * ALC-42: one section shape for the body and every station of the cab, 16 points from the bottom centre round to the
 * roof's centre, for a half width hw, a roof height top and a roof-corner radius rt: a small chamfer at the bottom, a
 * flat side split at the sill stripes (1.42, 1.54, 1.58) and at 2.30, 2.85 and 3.30 for the paint, then a quarter round
 * to the roof (points 10 to 14) and the roof's flat middle (14 to 15). Where the side is too short for a split (the
 * nose), the split crowds up just under the roof corner, so every station keeps the same 16 points.
 */
function chargerSection(hw, top, rt) {
  const ys = top - rt, pts = [[0, 1.15], [hw - 0.07, 1.15], [hw - 0.02, 1.17], [hw, 1.22]];
  [1.42, 1.54, 1.58, 2.30, 2.85, 3.30].forEach((y, k) => pts.push([hw, Math.min(y, ys - (6 - k) * 0.004)]));
  for (const a of [0, 22.5, 45, 67.5, 90]) { const r = (a * Math.PI) / 180; pts.push([hw - rt + rt * Math.cos(r), ys + rt * Math.sin(r)]); }
  pts.push([0, top]);
  return pts;
}
// the body: flat sides from 1.22 to 3.78 m, a 0.52 m round to the roof at 4.30
const ALC42 = chargerSection(1.525, 4.30, 0.52);
/*
 * The cab, front to back, as [x, half width, roof height, roof-corner radius] (read from the ALC-42 photos): the nose
 * rounds out in plan over its first 0.4 m; its top rises gently to the foot of the windscreen at x -1.05 (y 3.05), the
 * windscreen leans back about 46 degrees to x -1.95 (y 3.98), and the roof curves over to full height by x -2.7. From
 * x -1.95 back the side is flat at the body's half width, so the body's painted side starts there (CAB_SIDE).
 */
const ALC42_CAB = [
  [-0.40, 1.00, 2.52, 0.30], [-0.43, 1.18, 2.60, 0.34], [-0.50, 1.30, 2.67, 0.38], [-0.62, 1.38, 2.73, 0.42],
  [-0.80, 1.43, 2.80, 0.45], [-1.05, 1.465, 3.05, 0.48], [-1.35, 1.49, 3.42, 0.50], [-1.65, 1.505, 3.75, 0.52],
  [-1.95, 1.525, 3.98, 0.53], [-2.30, 1.525, 4.16, 0.53], [-2.70, 1.525, 4.27, 0.52], [-3.20, 1.525, 4.30, 0.52],
].map(([x, hw, top, rt]) => ({ x, pts: chargerSection(hw, top, rt) }));
const CAB_SIDE = 8;                         // the station (x -1.95) where the flat, painted side begins
// per-point normals [nz, ny] of a right-half section (bottom centre round to top centre), for smooth shading round it
function sectionNormals(pts) {
  const seg = (a, b) => { const dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy) || 1; return [dy / l, -dz / l]; };
  return pts.map((p, j) => {
    const a = j > 0 ? seg(pts[j - 1], p) : null, b = j < pts.length - 1 ? seg(p, pts[j + 1]) : null;
    const n = a && b ? [a[0] + b[0], a[1] + b[1]] : a || b, l = Math.hypot(...n) || 1;
    return [n[0] / l, n[1] / l];
  });
}
const AMFLEET_N = sectionNormals(AMFLEET), VIEWLINER_N = sectionNormals(VIEWLINER), ALC42_N = sectionNormals(ALC42);

// materials, textures and the sign atlas, made once per three.js (a scene that builds the train twice shares them)
const KITS = new WeakMap();

export function buildAmtrakCardinal({ THREE, coaches = 3, sleepers = 1, bagDorm = true, cafe = true, consist, locoNumber = "330",
  merge = true, markers = true, wheelSegments = 14 } = {}) {
  if (!THREE) throw new Error("amtrak-cardinal: pass { THREE }");
  const K = cardinalKit(THREE), D = CARDINAL_DIMENSIONS;

  // the cars in order: the consist given, or the counts
  let cars = consist;
  if (!cars) {
    const coachNumbers = CARDINAL_CONSIST.filter((c) => c.type === "coach").map((c) => c.number);
    cars = [];
    if (bagDorm) cars.push({ type: "bagDorm", number: "69005" });
    for (let i = 0; i < sleepers; i++) cars.push({ type: "sleeper", number: String(62511 + i) });
    if (cafe) cars.push({ type: "cafe", number: "28009" });
    // coaches past the third get numbers stepped through the 25000-25124 series
    for (let i = 0; i < coaches; i++) cars.push({ type: "coach", number: coachNumbers[i] || String(25000 + ((i * 37) % 125)) });
  }
  cars = cars.map((c) => (typeof c === "string" ? { type: c } : { ...c }));
  for (const c of cars) if (!["bagDorm", "sleeper", "cafe", "coach"].includes(c.type)) throw new Error(`amtrak-cardinal: no car type "${c.type}"`);

  // lay the vehicles out back from the front coupler (x = 0), coupler face to coupler face
  const vehicles = [{ type: "alc42", number: String(locoNumber), length: D.alc42.length }];
  for (const c of cars) vehicles.push({ ...c, number: String(c.number || ""), length: (c.type === "coach" || c.type === "cafe" ? D.amfleet : D.viewliner).length });
  let x = 0;
  for (const v of vehicles) { v.x0 = x; v.x1 = x - v.length; x = v.x1; }
  const length = -x;

  const g = new THREE.Group(); g.name = "amtrak-cardinal";
  const one = merge ? builder(THREE, K.M, "amtrak-cardinal") : null;
  vehicles.forEach((v, i) => {
    const B = one || builder(THREE, K.M, `amtrak-${v.type}-${v.number}`);
    B.at(merge ? v.x0 : 0);
    const last = i === vehicles.length - 1;
    if (v.type === "alc42") alc42(B, K, v);
    else if (v.type === "coach" || v.type === "cafe") amfleet(B, K, v, { last, markers });
    else viewliner(B, K, v, { last, markers });
    running(B, v, wheelSegments);
    if (!merge) { const part = B.done(); part.position.x = v.x0; g.add(part); }
  });
  if (merge) for (const m of one.done().children.slice()) g.add(m);
  g.userData = { length, vehicles: vehicles.map(({ type, number, x0, x1 }) => ({ type, number, x0, x1 })) };
  return g;
}

/* ======== the ALC-42 Charger ======== */
function alc42(B, K, v) {
  const D = CARDINAL_DIMENSIONS.alc42, L = D.length, hw = D.halfWidth, xr = -L + 0.40;   // xr: the body's rear end
  /*
   * The cab: lofted through its 12 stations with smooth normals, each band of the section (j, between points j and
   * j + 1) coloured by where it is: the nose (ahead of x -0.95), the windscreen's length (-0.95 to -1.85) or the cab
   * behind it. The nose: Midnight Blue, its top the black cowl under the windscreen. Beside the windscreen: the sill
   * stripes low on the side, the red hood from 2.85 m up over the roof's corners, the windscreen in the roof's middle.
   * Behind x -1.95 (CAB_SIDE) the side is the body's painted panel, whose red edge rises in one diagonal from 2.85 m
   * there to the roof at x -4.7; the loft keeps the roof's red corners and Midnight Blue middle.
   */
  const cabMat = (i, j) => {
    const xm = (ALC42_CAB[i].x + ALC42_CAB[i + 1].x) / 2, nose = xm > -0.95, screen = !nose && xm > -1.85;
    if (j === 0) return "under";
    if (j <= 2) return "midnight";
    if (i >= CAB_SIDE && j <= 9) return null;            // the flat side: painted with the body's (below)
    if (j <= 5) return nose ? "midnight" : ["sill", "red", "white"][j - 3];
    if (j <= 7) return "midnight";
    if (j <= 9) return nose ? "midnight" : "red";
    if (j <= 13) return nose ? (j <= 11 ? "midnight" : "black") : "red";
    return nose ? "black" : screen ? "glass" : "midnight";
  };
  B.loftSmooth(ALC42_CAB, cabMat);
  /*
   * The nose's face: Midnight Blue, a white chevron (a V, lowest on the centreline) and the black cowl above it. Each
   * region is split at z = 0 so that both halves are convex.
   */
  const vee = (y, side) => [-0.11 * side, 1, y];          // under the line y = y0 + 0.11 |z| on one side (side 1: z >= 0)
  const half = (side) => [-side, 0, 0];                   // z >= 0 (side 1) or z <= 0 (side -1)
  B.capRegions(ring(ALC42_CAB[0].pts), ALC42_CAB[0].x, 1, [1, -1].flatMap((sd) => [
    { k: "midnight", hp: [half(sd), vee(2.34, sd)] },
    { k: "white", hp: [half(sd), flip(vee(2.34, sd)), vee(2.41, sd)] },
    { k: "black", hp: [half(sd), flip(vee(2.41, sd))] },
  ]));
  // the body behind the cab: bottom, sill chamfer, then the roof's shoulders and roof coloured along their length (the
  // hood's tail, its white sliver, Midnight Blue, the white diagonal carried over the roof, Amtrak Blue)
  B.strip("under", -3.20, xr, ALC42.slice(0, 2), 0, ALC42_N.slice(0, 2));
  B.strip("sill", -3.20, xr, ALC42.slice(1, 4), 0, ALC42_N.slice(1, 4));
  for (const [k, xa, xb] of [["red", -3.20, -4.70], ["white", -4.70, -4.95], ["midnight", -4.95, -12.00], ["white", -12.00, -12.20], ["blue", -12.20, xr]]) {
    B.strip(k, xa, xb, ALC42.slice(10, 15), 0, ALC42_N.slice(10, 15));
    B.strip(xa > -5 ? "midnight" : k, xa, xb, ALC42.slice(14), 0, ALC42_N.slice(14));
  }
  // the flat side (both sides), painted in regions that tile it: the sill stripes, the hood's tail and a white sliver,
  // Midnight Blue to the diagonal, a white diagonal, Amtrak Blue behind
  const H1 = [[-1.95, 2.85], [-4.70, 3.78]], H2 = [[-2.20, 2.85], [-4.95, 3.78]];   // the hood's lower edge (the white sliver between)
  const D1 = [[-10.60, 1.58], [-12.00, 3.78]], D2 = [[-10.80, 1.58], [-12.20, 3.78]]; // the white diagonal
  const FRONT = [0, 3.78], REAR = [-30, 2];                                          // points on either side of the lines
  // the panel: from the cab's flat side (CAB_SIDE) to the rear, its top following the roof corner's foot as it rises
  const top = ALC42_CAB.slice(CAB_SIDE).map((S) => [S.x, S.pts[10][1]]);
  B.paint([[xr, 1.22], [ALC42_CAB[CAB_SIDE].x, 1.22], ...top, [xr, 3.78]], hw, [
    { k: "sill", hp: [yBelow(1.42)] },
    { k: "red", hp: [yAbove(1.42), yBelow(1.54)] },
    { k: "white", hp: [yAbove(1.54), yBelow(1.58)] },
    { k: "red", hp: [yAbove(1.58), toward(H1, FRONT)] },
    { k: "white", hp: [yAbove(1.58), toward(H1, REAR), toward(H2, FRONT)] },
    { k: "midnight", hp: [yAbove(1.58), toward(H2, REAR), toward(D1, FRONT)] },
    { k: "white", hp: [yAbove(1.58), toward(D1, REAR), toward(D2, FRONT)] },
    { k: "blue", hp: [yAbove(1.58), toward(D2, REAR)] },
  ]);
  // on the sides: the cab door's window, a small window, the cooling intakes (the big one X-braced), the rear grille
  const zo = hw + 0.012;
  B.box2("glass", -3.72, -4.18, 2.95, 3.45, hw, zo + 0.004);
  B.box2("glass", -7.05, -7.25, 3.05, 3.55, hw, zo);
  B.box2("black", -8.00, -8.60, 1.95, 3.35, hw, zo);
  B.box2("black", -12.40, -14.20, 1.70, 3.60, hw, zo);
  for (const [p, q] of [[[-12.48, 1.78], [-14.12, 3.52]], [[-14.12, 1.78], [-12.48, 3.52]]]) for (const s of [1, -1]) B.side("blue", bar(p, q, 0.11), s * (zo + 0.006), s);
  B.box2("black", -14.40, -14.90, 2.55, 3.55, hw, zo);
  B.box2("black", -18.20, -20.90, 2.75, 3.70, hw, zo);
  // the logo behind the cab door and the big number on the blue
  for (const s of [1, -1]) {
    B.sign(K.lab.logoStack(), -6.40, 2.58, s * (hw + 0.008), 1.70, 0.90, s);
    B.sign(K.lab.bigNumber(v.number), -15.65, 3.10, s * (hw + 0.008), 0.80, 0.37, s);
  }
  // the roof: a hatch behind the cab, the radiator fans' housing at the rear
  B.box("midnight", -5.0, -8.5, 4.29, 4.35, -0.9, 0.9);
  B.box("under", -15.6, -20.9, 4.29, 4.39, -1.0, 1.0);
  for (const xf of [-16.6, -18.3, -20.0]) B.geo("black", new K.THREE.CylinderGeometry(0.55, 0.55, 0.02, 16), [xf, 4.40, 0]);
  // the rear end: a door, tail lights
  B.capRegions(ring(ALC42), xr, -1, [{ k: "blue", hp: [] }]);
  B.box("black", xr - 0.02, xr, 1.45, 3.45, -0.42, 0.42);
  for (const s of [1, -1]) B.box("marker", xr - 0.03, xr, 3.55, 3.70, s * 1.05 - 0.08, s * 1.05 + 0.08);
  // the front: headlight pods, the logo, the bumper with its red and white stripes, the pilot
  const xf = ALC42_CAB[0].x;
  const T3 = K.THREE;
  // a plan shape [[x, z], ...] extruded up from y0 to y1; and points round an arc in plan (centre, radius, angles)
  const plan = (k, pts, y0, y1) => B.geo(k, new T3.ExtrudeGeometry(new T3.Shape(pts.map(([x, z]) => new T3.Vector2(x, -z))),
    { depth: y1 - y0, bevelEnabled: false }), [0, y0, 0], [-Math.PI / 2, 0, 0]);
  const arc = (cx, cz, r, a0, a1, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });
  for (const s of [1, -1]) {
    // the headlight "eyes", slanting up toward the outside, two round lamps in each
    const eye = new T3.Shape([[0.45, 1.82], [0.97, 1.93], [0.97, 2.20], [0.45, 2.10]].map(([z, y]) => new T3.Vector2(-s * z, y)));
    B.geo("black", new T3.ExtrudeGeometry(eye, { depth: 0.03, bevelEnabled: false }), [xf, 0, 0], [0, Math.PI / 2, 0]);
    for (const [zc, yc] of [[0.60, 1.99], [0.84, 2.04]]) B.geo("headlight", new T3.CylinderGeometry(0.065, 0.065, 0.02, 14), [xf + 0.035, yc, s * zc], [0, 0, Math.PI / 2]);
    // the two lamps at the foot of the windscreen, square to the sloping cowl
    B.geo("headlight", new T3.CylinderGeometry(0.06, 0.06, 0.03, 12), [-0.88, 2.90, s * 0.18], [0, 0, -Math.PI / 4]);
  }
  B.signX(K.lab.logoStack(), xf + 0.01, 2.00, 0, 0.72, 0.38, 1);
  // the bumper, rounded at its front corners like the nose above it, with its red and white stripes
  plan("midnight", [[-0.62, -1.32], ...arc(-0.55, -1.07, 0.25, -Math.PI / 2, 0), ...arc(-0.55, 1.07, 0.25, 0, Math.PI / 2), [-0.62, 1.32]], 0.95, 1.45);
  B.box("red", -0.29, -0.31, 1.22, 1.34, -0.55, 0.55);
  B.box("white", -0.29, -0.31, 1.34, 1.37, -0.55, 0.55);
  // the pilot: a plow, its front a shallow V
  plan("sill", [[-0.70, -1.28], [-0.42, -1.28], [-0.13, -0.40], [-0.13, 0.40], [-0.42, 1.28], [-0.70, 1.28]], 0.20, 0.95);
  B.box("under", 0, -0.30, 0.78, 0.97, -0.17, 0.17);                                   // the coupler's head
  // under the body: the frame, the fuel tank between the trucks
  B.box("under", -0.62, xr, 0.98, 1.15, -1.40, 1.40);
  B.box("sill", -7.20, -14.40, 0.45, 0.98, -1.30, 1.30);
}

/* ======== an Amfleet II coach or cafe ======== */
function amfleet(B, K, v, { last, markers }) {
  const D = CARDINAL_DIMENSIONS, L = D.amfleet.length, e = D.bodyInset, Lb = L - 2 * e, zf = 1.60;
  const X = (s) => (v.flip ? -L + e + s : -e - s);              // s: metres from the body's vestibule end
  // the body: fluted stainless all round but the band's facet, a red stripe low on the side
  B.strip("under", -e, -L + e, AMFLEET.slice(0, 2), 0, AMFLEET_N.slice(0, 2));
  B.strip("fluted", -e, -L + e, AMFLEET.slice(1, 3), 0, AMFLEET_N.slice(1, 3));
  B.strip("red", -e, -L + e, AMFLEET.slice(2, 4), 0, AMFLEET_N.slice(2, 4));
  B.strip("fluted", -e, -L + e, AMFLEET.slice(3, 6), 0, AMFLEET_N.slice(3, 6));
  B.strip("fluted", -e, -L + e, AMFLEET.slice(6), 0, AMFLEET_N.slice(6));
  for (const [x, f] of [[-e, 1], [-L + e, -1]]) B.capRegions(ring(AMFLEET), x, f, [{ k: "smooth", hp: [] }]);
  // the band: a class panel behind a white diagonal at the vestibule end (coaches green; the cafe none), Midnight Blue,
  // a thin white diagonal near the far end and Amtrak Blue beyond it
  const coach = v.type === "coach";
  const band = coach
    ? { cuts: [[1.95, 3.95, 0.28], [Lb - 3.0, Lb - 3.6, 0.12]], colors: ["green", "midnight", "blue"] }
    : { cuts: [[1.90, 2.50, 0.12], [Lb - 1.9, Lb - 2.5, 0.12]], colors: ["blue", "midnight", "blue"] };
  B.paintRows(X, Lb, zf, [{ y0: 1.90, y1: 2.85, ...band }]);
  // the windows: 13 along the band (the cafe has its counter where the middle two would be)
  for (let i = 0; i < 13; i++) {
    if (!coach && (i === 6 || i === 7)) continue;
    const s0 = 4.6 + i * 1.52;
    B.box2("glass", X(s0), X(s0 + 1.12), 2.10, 2.70, zf, zf + 0.016);
  }
  // the vestibule's door (it follows the body's curve, standing 12 mm proud) with its window
  const [d0, d1] = [X(0.75), X(1.65)];
  B.strip("smooth", d0, d1, slice(AMFLEET, 1.15, 3.05), 0.012);
  B.box2("glass", X(0.93), X(1.47), 2.20, 2.95, zf + 0.012, zf + 0.03);
  // the signs: the logo and number in the band; "Coach Class" and the wheelchair symbol on the green, or "Cafe"
  for (const s of [1, -1]) {
    const z = s * (zf + 0.008);
    B.sign(K.lab.logoStack(), X(4.18), 2.40, z, 0.80, 0.425, s);
    B.sign(K.lab.number(v.number), X(4.18), 2.0, z, 0.62, 0.145, s);
    if (coach) {
      B.sign(K.lab.text("Coach Class"), X(2.95), 2.66, z, 1.1, 0.17, s);
      B.sign(K.lab.wheelchair(), X(2.25), 2.28, z, 0.32, 0.32, s);
    } else B.sign(K.lab.text("Café"), X(15.0), 2.42, z, 1.1, 0.17, s);
  }
  // two roof vents over the vestibule end
  for (const s of [1.9, 3.1]) B.box("smooth", X(s), X(s + 0.6), 3.83, 3.92, -0.35, 0.35);
  carEnds(B, L, e, last && markers, 3.55);
  // under the floor: equipment boxes between the trucks
  const c = -L / 2;
  for (const [a, b] of [[-6.8, -4.0], [-3.6, 0.4], [0.8, 3.0], [3.4, 6.6]]) B.box("under", c + a, c + b, 0.55, 1.0, -1.1, 1.1);
}

/* ======== a Viewliner II sleeper or baggage-dormitory ======== */
function viewliner(B, K, v, { last, markers }) {
  const D = CARDINAL_DIMENSIONS, L = D.viewliner.length, e = D.bodyInset, Lb = L - 2 * e, zf = 1.60;
  const X = (s) => (v.flip ? -L + e + s : -e - s);
  // the body: the flat sides are painted below; the roof smooth stainless
  B.strip("under", -e, -L + e, VIEWLINER.slice(0, 2), 0, VIEWLINER_N.slice(0, 2));
  B.strip("sill", -e, -L + e, VIEWLINER.slice(1, 3), 0, VIEWLINER_N.slice(1, 3));
  B.strip("smooth", -e, -L + e, VIEWLINER.slice(3), 0, VIEWLINER_N.slice(3));
  for (const [x, f] of [[-e, 1], [-L + e, -1]]) B.capRegions(ring(VIEWLINER), x, f, [{ k: "smooth", hp: [] }]);
  const sleeper = v.type === "sleeper";
  // the side, bottom to top: a red sill stripe, fluted stainless, the band, smooth stainless. The sleeper's band has the
  // red first class panel at the vestibule end and a lighter blue far end; the baggage-dorm's is Amtrak Blue with white
  // arcs near both ends (as the Viewliner baggage cars are painted)
  const band = sleeper
    ? { cuts: [[2.0, 4.0, 0.30], [Lb - 4.4, Lb - 5.0, 0.12]], colors: ["red", "midnight", "blue"] }
    : { cuts: [[1.9, 2.5, 0.12], [Lb - 1.9, Lb - 2.5, 0.12]], colors: ["midnight", "blue", "midnight"] };
  B.paintRows(X, Lb, zf, [
    { y0: 1.10, y1: 1.17, k: "red" }, { y0: 1.17, y1: 1.85, k: "fluted" }, { y0: 1.85, y1: 2.80, ...band }, { y0: 2.80, y1: 3.80, k: "smooth" },
  ]);
  // the windows: lower ones in the band, upper berths' windows above them
  const win = (s0, w, upper) => {
    B.box2("glass", X(s0), X(s0 + w), 1.98, 2.62, zf, zf + 0.016);
    if (upper) B.box2("glass", X(s0 + (w - 0.95) / 2), X(s0 + (w + 0.95) / 2), 3.08, 3.45, zf, zf + 0.016);
  };
  if (sleeper) {
    for (let i = 0; i < 4; i++) win(4.7 + i * 1.70, 1.30, false);         // bedrooms
    for (let i = 0; i < 7; i++) win(11.6 + i * 1.42, 1.05, true);         // roomettes
  } else {
    for (let i = 0; i < 5; i++) win(2.7 + i * 1.42, 1.05, true);          // the crew's dormitory rooms
    // the baggage section's double door, with its two small windows
    const [b0, b1] = [Lb - 8.6, Lb - 6.4];
    B.box2("smooth", X(b0), X(b1), 1.20, 3.42, zf, zf + 0.012);
    B.box2("black", X((b0 + b1) / 2 - 0.015), X((b0 + b1) / 2 + 0.015), 1.20, 3.42, zf + 0.012, zf + 0.016);
    for (const s of [b0 + 0.35, b1 - 0.70]) B.box2("glass", X(s), X(s + 0.35), 2.65, 3.15, zf + 0.012, zf + 0.02);
  }
  // the vestibule's side door, with its window
  B.box2("smooth", X(0.55), X(1.45), 1.15, 3.40, zf, zf + 0.012);
  B.box2("glass", X(0.75), X(1.25), 2.35, 3.05, zf + 0.012, zf + 0.022);
  // the signs
  for (const s of [1, -1]) {
    const z = s * (zf + 0.008);
    if (sleeper) {
      B.sign(K.lab.logoStack(), X(4.25), 2.34, z, 0.80, 0.425, s);
      B.sign(K.lab.number(v.number), X(4.25), 1.97, z, 0.52, 0.12, s);
      B.sign(K.lab.text("First Class Sleeper"), X(2.6), 2.62, z, 1.5, 0.23, s);
      B.sign(K.lab.wheelchair(), X(2.45), 2.18, z, 0.30, 0.30, s);
      if (v.name) B.sign(K.lab.plate(v.name), X(13.0), 1.45, z, 0.9, 0.14, s);
    } else {
      B.sign(K.lab.logoInline(), X(12.4), 2.33, z, 2.9, 0.79, s);
      B.sign(K.lab.number(v.number), X(Lb - 3.6), 2.0, z, 0.62, 0.145, s);
      B.sign(K.lab.text("Baggage"), X(Lb - 3.9), 2.66, z, 1.1, 0.17, s);
    }
  }
  carEnds(B, L, e, last && markers, 3.75);
  // the grey skirt between the trucks
  const c = -L / 2;
  B.box("sill", c - 7.4, c + 7.4, 0.62, 1.0, -1.45, 1.45);
}

/* ======== shared parts ======== */
// a car's ends: diaphragms out to the coupler faces, couplers, the last car's marker lights
function carEnds(B, L, e, markers, markerY) {
  for (const [x0, x1] of [[-0.01, -e], [-L + e, -L + 0.01]]) B.box("black", x0, x1, 1.25, 3.55, -0.56, 0.56);
  for (const [x0, x1] of [[0, -0.40], [-L + 0.40, -L]]) B.box("under", x0, x1, 0.80, 0.95, -0.15, 0.15);
  if (markers) for (const s of [1, -1]) B.box("marker", -L + e - 0.03, -L + e, markerY, markerY + 0.15, s * 1.15 - 0.08, s * 1.15 + 0.08);
}

// the trucks: wheels on the rails (tread centres 0.75 m either side of the centreline), axles, side frames, bolsters
function running(B, v, seg) {
  const D = CARDINAL_DIMENSIONS, T = v.type === "alc42" ? D.alc42 : v.type === "coach" || v.type === "cafe" ? D.amfleet : D.viewliner;
  const THREE = B.THREE, r = T.wheelRadius, c = -T.length / 2, loco = v.type === "alc42";
  const wheel = new THREE.CylinderGeometry(r, r, 0.14, seg), axle = new THREE.CylinderGeometry(0.085, 0.085, 1.56, 8);
  for (const xt of [c + T.truckCentres / 2, c - T.truckCentres / 2]) {
    for (const dx of [-T.wheelbase / 2, T.wheelbase / 2]) {
      for (const s of [1, -1]) B.geo("wheel", wheel, [xt + dx, r, s * 0.75], [Math.PI / 2, 0, 0]);
      B.geo("under", axle, [xt + dx, r, 0], [Math.PI / 2, 0, 0]);
    }
    const half = T.wheelbase / 2 + (loco ? 0.55 : 0.40), top = loco ? r + 0.40 : r + 0.32;
    B.box2("under", xt - half, xt + half, r - 0.22, top, 0.90, 1.03);
    B.box("under", xt - 0.32, xt + 0.32, r + 0.05, top + 0.08, -1.10, 1.10);
    if (loco) for (const dx of [-1.2, 1.2]) for (const s of [1, -1]) B.geo("sill", new THREE.CylinderGeometry(0.13, 0.13, 0.28, 10), [xt + dx, top + 0.14, s * 0.97]);
  }
  wheel.dispose(); axle.dispose();
}

/* ======== 2D helpers: convex polygons clipped by half-planes a*x + b*y <= c ======== */
const yBelow = (y) => [0, 1, y];
const yAbove = (y) => [0, -1, -y];
const flip = ([a, b, c]) => [-a, -b, -c];               // the other side of a half-plane's line
// the half-plane on the side of line pq that holds point t
function toward([p, q], t) {
  const n = [q[1] - p[1], -(q[0] - p[0])], c = n[0] * p[0] + n[1] * p[1];
  return n[0] * t[0] + n[1] * t[1] - c <= 0 ? [n[0], n[1], c] : [-n[0], -n[1], -c];
}
function clip(poly, [a, b, c]) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const P = poly[i], Q = poly[(i + 1) % poly.length], dp = a * P[0] + b * P[1] - c, dq = a * Q[0] + b * Q[1] - c;
    if (dp <= 0) out.push(P);
    if ((dp < 0 && dq > 0) || (dp > 0 && dq < 0)) { const t = dp / (dp - dq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
  }
  return out;
}
// a bar of width w from p to q, as a polygon
function bar(p, q, w) {
  const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), nx = (-dy / l) * w / 2, ny = (dx / l) * w / 2;
  return [[p[0] + nx, p[1] + ny], [p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny]];
}
// a section's whole ring [[z, y], ...] from its right half
const ring = (half) => [...half, ...half.slice(1, -1).reverse().map(([z, y]) => [-z, y])];
// the part of a right-half section between heights y0 and y1 (where it rises)
function slice(half, y0, y1) {
  const out = [];
  for (let i = 0; i < half.length - 1; i++) {
    const [za, ya] = half[i], [zb, yb] = half[i + 1];
    if (yb <= ya) continue;
    const at = (y) => [za + ((y - ya) / (yb - ya)) * (zb - za), y];
    if (ya <= y0 && y0 < yb) out.push(at(y0));
    if (ya > y0 && ya < y1) out.push([za, ya]);
    if (ya < y1 && y1 <= yb) { out.push(at(y1)); break; }
  }
  return out;
}

/* ======== geometry: a builder that bins triangles by material and merges them (as rle-kit.js's) ======== */
function builder(THREE, M, name) {
  const bins = new Map();
  let ox = 0;                                        // every vertex is moved along x by this (the vehicle's place)
  const bin = (k) => {
    const m = typeof k === "string" ? M[k] : k;
    if (!m) throw new Error(`amtrak-cardinal: no material "${k}"`);
    if (!bins.has(m)) bins.set(m, { p: [], n: [], uv: [] });
    return bins.get(m);
  };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const B = {
    THREE,
    at(x) { ox = x; },
    tri(k, a, b, c, ua = [0, 0], ub = [1, 0], uc = [0, 1]) {
      const o = bin(k), n = norm(cross(sub(b, a), sub(c, a)));
      for (const [p, u] of [[a, ua], [b, ub], [c, uc]]) { o.p.push(p[0] + ox, p[1], p[2]); o.n.push(...n); o.uv.push(u[0], u[1]); }
    },
    // a triangle with its own vertex normals (smooth shading); slivers with no area are dropped
    triN(k, a, b, c, na, nb, nc, ua = [0, 0], ub = [1, 0], uc = [0, 1]) {
      if (Math.hypot(...cross(sub(b, a), sub(c, a))) < 1e-9) return;
      const o = bin(k);
      for (const [p, n, u] of [[a, na, ua], [b, nb, ub], [c, nc, uc]]) { o.p.push(p[0] + ox, p[1], p[2]); o.n.push(...n); o.uv.push(u[0], u[1]); }
    },
    // a quad a-b-c-d, counter-clockwise seen from its front; uvs [[u, v] x 4]
    quad(k, a, b, c, d, uvs = [[0, 0], [1, 0], [1, 1], [0, 1]]) { B.tri(k, a, b, c, uvs[0], uvs[1], uvs[2]); B.tri(k, a, c, d, uvs[0], uvs[2], uvs[3]); },
    box(k, x0, x1, y0, y1, z0, z1) {
      if (x0 > x1) [x0, x1] = [x1, x0]; if (y0 > y1) [y0, y1] = [y1, y0]; if (z0 > z1) [z0, z1] = [z1, z0];
      const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
      B.quad(k, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [[0, 0], [dz, 0], [dz, dy], [0, dy]]);
      B.quad(k, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [[0, 0], [dz, 0], [dz, dy], [0, dy]]);
      B.quad(k, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [[0, 0], [dx, 0], [dx, dy], [0, dy]]);
      B.quad(k, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [[0, 0], [dx, 0], [dx, dy], [0, dy]]);
      B.quad(k, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [[0, 0], [dx, 0], [dx, dz], [0, dz]]);
      B.quad(k, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [[0, 0], [dx, 0], [dx, dz], [0, dz]]);
    },
    // a box on the right-hand side (z0..z1 > 0) and its mirror on the left
    box2(k, x0, x1, y0, y1, z0, z1) { B.box(k, x0, x1, y0, y1, z0, z1); B.box(k, x0, x1, y0, y1, -z1, -z0); },
    // any three.js geometry, placed by position and rotation
    geo(k, g, pos = [0, 0, 0], rot = [0, 0, 0]) {
      const m = new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(1, 1, 1));
      const h = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(m);
      if (!h.attributes.normal) h.computeVertexNormals();
      const o = bin(k), p = h.attributes.position, n = h.attributes.normal, uv = h.attributes.uv;
      for (let i = 0; i < p.count; i++) { o.p.push(p.getX(i) + ox, p.getY(i), p.getZ(i)); o.n.push(n.getX(i), n.getY(i), n.getZ(i)); o.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0); }
      h.dispose();
    },
    // an open polyline of a right-half section [[z, y], ...] (rising round the section) run along x from xa to xb, and
    // its mirror; dz stands it off the body (a door). u runs along x, v round the section, 1 per metre. nrm (the
    // section's per-point normals [nz, ny], from sectionNormals) shades it smoothly round the section
    strip(k, xa, xb, pts, dz = 0, nrm = null) {
      if (xa > xb) [xa, xb] = [xb, xa];
      let run = 0;
      for (let j = 0; j < pts.length - 1; j++) {
        const [zA, yA] = pts[j], [zB, yB] = pts[j + 1], l = Math.hypot(zB - zA, yB - yA);
        const za = zA > 0 ? zA + dz : zA, zb = zB > 0 ? zB + dz : zB;
        const uv = [[xa, run], [xb, run], [xb, run + l], [xa, run + l]];
        if (nrm) {
          for (const s of [1, -1]) {
            const V = [[xa, yA, s * za], [xb, yA, s * za], [xb, yB, s * zb], [xa, yB, s * zb]];
            const N = [nrm[j], nrm[j], nrm[j + 1], nrm[j + 1]].map(([nz, ny]) => [0, ny, s * nz]);
            const o = s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2];
            for (let t = 0; t < 6; t += 3) B.triN(k, V[o[t]], V[o[t + 1]], V[o[t + 2]], N[o[t]], N[o[t + 1]], N[o[t + 2]], uv[o[t]], uv[o[t + 1]], uv[o[t + 2]]);
          }
        } else {
          B.quad(k, [xa, yA, za], [xb, yA, za], [xb, yB, zb], [xa, yB, zb], uv);
          B.quad(k, [xa, yA, -za], [xa, yB, -zb], [xb, yB, -zb], [xb, yA, -za], [uv[0], uv[3], uv[2], uv[1]]);
        }
        run += l;
      }
    },
    /*
     * Like loft, but smooth: each grid point's normal comes from its neighbours along x and round the section, and the
     * bands that meet there share it, so the shading runs on across colour boundaries.
     */
    loftSmooth(stations, mat) {
      const n = stations.length, m = stations[0].pts.length;
      const P = (i, j) => [stations[i].x, stations[i].pts[j][1], stations[i].pts[j][0]];
      // outward: (towards the front) x (up round the section)
      const N = stations.map((S, i) => S.pts.map((_, j) => norm(cross(sub(P(Math.max(0, i - 1), j), P(Math.min(n - 1, i + 1), j)),
        sub(P(i, Math.min(m - 1, j + 1)), P(i, Math.max(0, j - 1)))))));
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < m - 1; j++) {
        const k = mat(i, j), idx = [[i + 1, j], [i, j], [i, j + 1], [i + 1, j + 1]];
        if (!k) continue;                                    // a band drawn some other way
        const uv = idx.map(([a, b]) => [stations[a].x, b / (m - 1)]);
        for (const s of [1, -1]) {
          const V = idx.map(([a, b]) => { const p = P(a, b); return [p[0], p[1], s * p[2]]; });
          const Nn = idx.map(([a, b]) => [N[a][b][0], N[a][b][1], s * N[a][b][2]]);
          const o = s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2];
          for (let t = 0; t < 6; t += 3) B.triN(k, V[o[t]], V[o[t + 1]], V[o[t + 2]], Nn[o[t]], Nn[o[t + 1]], Nn[o[t + 2]], uv[o[t]], uv[o[t + 1]], uv[o[t + 2]]);
        }
      }
    },
    // sections [{ x, pts }] from front (larger x) to rear, all with the same number of points, lofted; mat(i, j) names
    // the material of span i (between stations i and i + 1) and band j (between points j and j + 1)
    loft(stations, mat) {
      for (let i = 0; i < stations.length - 1; i++) {
        const S = stations[i], T = stations[i + 1];
        for (let j = 0; j < S.pts.length - 1; j++) {
          const k = mat(i, j), [a, b, c, d] = [[T.x, T.pts[j]], [S.x, S.pts[j]], [S.x, S.pts[j + 1]], [T.x, T.pts[j + 1]]];
          const v = (q, s) => [q[0], q[1][1], s * q[1][0]], uv = [[T.x, 0], [S.x, 0], [S.x, 1], [T.x, 1]];
          B.quad(k, v(a, 1), v(b, 1), v(c, 1), v(d, 1), uv);
          B.quad(k, v(a, -1), v(d, -1), v(c, -1), v(b, -1), [uv[0], uv[3], uv[2], uv[1]]);
        }
      }
    },
    // a convex polygon [[x, y], ...] on the plane z, facing +z (facing 1) or -z (-1); uv = (x, y)
    side(k, poly, z, facing) {
      if (poly.length < 3) return;
      let A = 0; poly.forEach(([x, y], i) => { const [x2, y2] = poly[(i + 1) % poly.length]; A += x * y2 - x2 * y; });
      const pts = (A > 0) === (facing > 0) ? poly : poly.slice().reverse();
      for (let i = 1; i < pts.length - 1; i++) B.tri(k, [pts[0][0], pts[0][1], z], [pts[i][0], pts[i][1], z], [pts[i + 1][0], pts[i + 1][1], z], pts[0], pts[i], pts[i + 1]);
    },
    // a flat side panel (the convex polygon rect, [[x, y], ...]) at z = +-hw, painted in regions [{ k, hp: [half-planes] }]
    paint(rect, hw, regions) {
      for (const r of regions) {
        const poly = r.hp.reduce((p, h) => (p.length ? clip(p, h) : p), rect);
        for (const s of [1, -1]) B.side(r.k, poly, s * hw, s);
      }
    },
    // a car's flat side at z = +-zf in rows up its height, each one material ({ y0, y1, k }) or a band cut by white
    // diagonals ({ y0, y1, cuts: [[s at the bottom, s at the top, white width], ...], colors: [one more than the cuts] });
    // s runs from the vestibule end of the body (0) to its far end (sMax), X(s) gives x
    paintRows(X, sMax, zf, rows) {
      for (const row of rows) {
        const rect = [[0, row.y0], [sMax, row.y0], [sMax, row.y1], [0, row.y1]], near = [-1e3, (row.y0 + row.y1) / 2], far = [1e3, near[1]];
        const regions = [];
        if (row.k) regions.push({ k: row.k, hp: [] });
        else {
          const lines = row.cuts.map(([sb, st, w]) => [[[sb, row.y0], [st, row.y1]], [[sb + w, row.y0], [st + w, row.y1]]]);
          row.colors.forEach((k, i) => {
            const hp = [];
            if (i > 0) hp.push(toward(lines[i - 1][1], far));
            if (i < lines.length) hp.push(toward(lines[i][0], near));
            regions.push({ k, hp });
            if (i < lines.length) regions.push({ k: "white", hp: [toward(lines[i][0], far), toward(lines[i][1], near)] });
          });
        }
        for (const r of regions) {
          const poly = r.hp.reduce((p, h) => (p.length ? clip(p, h) : p), rect).map(([s, y]) => [X(s), y]);
          for (const sg of [1, -1]) B.side(r.k, poly, sg * zf, sg);
        }
      }
    },
    // an end cap: the convex ring [[z, y], ...] at x, facing +x (1) or -x (-1), painted in regions (half-planes in z, y)
    capRegions(rng, x, facing, regions) {
      for (const r of regions) {
        const poly = r.hp.reduce((p, h) => (p.length ? clip(p, h) : p), rng);
        for (let i = 1; i < poly.length - 1; i++) {
          const v = (q) => [x, q[1], q[0]];
          let a = v(poly[0]), b = v(poly[i]), c = v(poly[i + 1]);
          if (Math.sign(cross(sub(b, a), sub(c, a))[0]) !== facing) [b, c] = [c, b];
          B.tri(r.k, a, b, c, [a[2], a[1]], [b[2], b[1]], [c[2], c[1]]);
        }
      }
    },
    // a sign from the atlas ({ mat, uv: [u0, v0, u1, v1] }), w x h centred on (cx, cy) on the plane z, facing +z (1) or
    // -z (-1), reading along +x or -x
    sign(lab, cx, cy, z, w, h, facing) {
      const [u0, v0, u1, v1] = lab.uv, s = facing;
      B.quad(lab.mat, [cx - s * w / 2, cy - h / 2, z], [cx + s * w / 2, cy - h / 2, z], [cx + s * w / 2, cy + h / 2, z], [cx - s * w / 2, cy + h / 2, z],
        [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
    },
    // a sign on the plane x, centred on (cy, cz), facing +x (1) or -x (-1)
    signX(lab, x, cy, cz, w, h, facing) {
      const [u0, v0, u1, v1] = lab.uv, s = facing;
      B.quad(lab.mat, [x, cy - h / 2, cz + s * w / 2], [x, cy - h / 2, cz - s * w / 2], [x, cy + h / 2, cz - s * w / 2], [x, cy + h / 2, cz + s * w / 2],
        [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
    },
    done() {
      const g = new THREE.Group(); g.name = name;
      for (const [m, o] of bins) {
        if (!o.p.length) continue;
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3));
        geo.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
        geo.setAttribute("uv", new THREE.Float32BufferAttribute(o.uv, 2));
        geo.computeBoundingSphere();
        const mesh = new THREE.Mesh(geo, m); mesh.name = `${name}-${m.name.replace(/^amtrak-/, "")}`;
        mesh.castShadow = mesh.receiveShadow = true;
        g.add(mesh);
      }
      bins.clear();
      return g;
    },
  };
  return B;
}

/* ======== materials, textures, and the sign atlas ======== */
function cardinalKit(THREE) {
  if (KITS.has(THREE)) return KITS.get(THREE);
  const P = CARDINAL_PALETTE, FONT = "Helvetica, Arial, sans-serif";
  const cv = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
  const tex = (c, repeat = true) => {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const std = (name, o) => new THREE.MeshStandardMaterial({ name: `amtrak-${name}`, roughness: 0.6, metalness: 0, side: THREE.DoubleSide, ...o });
  const col = (hex) => new THREE.Color(hex);
  // fluted stainless, 1 m of height per tile (v up): a rib every 5 cm along the car, lit on top, shaded below
  const fluted = cv(16, 256, (x, w, h) => {
    x.fillStyle = P.stainless; x.fillRect(0, 0, w, h);
    for (let j = 0; j < 20; j++) {
      const y = j * 12.8;
      x.fillStyle = "rgba(255,255,255,0.40)"; x.fillRect(0, y, w, 3);
      x.fillStyle = "rgba(0,0,0,0.18)"; x.fillRect(0, y + 7, w, 3);
    }
  });
  // smooth stainless: faint brushing along the car, 2 m per tile
  const smooth = cv(256, 64, (x, w, h) => {
    x.fillStyle = P.stainless; x.fillRect(0, 0, w, h);
    for (let j = 0; j < h; j++) { const t = Math.sin(j * 12.9898) * 43758.5453; x.fillStyle = `rgba(${t - Math.floor(t) < 0.5 ? "0,0,0" : "255,255,255"},0.05)`; x.fillRect(0, j, w, 1); }
  });
  const M = {
    fluted: std("fluted", { map: tex(fluted), roughness: 0.38, metalness: 0.45 }),
    smooth: std("stainless", { map: tex(smooth), roughness: 0.32, metalness: 0.45 }),
    midnight: std("midnight", { color: col(P.midnight), roughness: 0.35 }),
    blue: std("blue", { color: col(P.amtrakBlue), roughness: 0.35 }),
    red: std("red", { color: col(P.red), roughness: 0.4 }),
    white: std("white", { color: col(P.white), roughness: 0.4 }),
    green: std("green", { color: col(P.coachGreen), roughness: 0.4 }),
    sill: std("sill", { color: col(P.sill), roughness: 0.55, metalness: 0.2 }),
    under: std("under", { color: col(P.under), roughness: 0.7, metalness: 0.2 }),
    wheel: std("wheel", { color: col("#5d6064"), roughness: 0.4, metalness: 0.6 }),
    glass: std("glass", { color: col(P.glass), roughness: 0.1, metalness: 0.4 }),
    black: std("black", { color: col(P.black), roughness: 0.75 }),
    headlight: std("headlight", { color: 0xffffff, emissive: 0xfff4dc, emissiveIntensity: 1.0 }),
    marker: std("marker", { color: 0xc0201a, emissive: 0xa00000, emissiveIntensity: 0.9 }),
  };

  // the signs, drawn once each into one 2048 x 2048 atlas (white on clear; the alpha test cuts them out)
  const AW = 2048, AH = 2048, atlas = cv(AW, AH, () => {});
  M.labels = std("labels", { map: tex(atlas, false), alphaTest: 0.5, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const slot = { x: 0, y: 0, row: 0 }, keys = {};
  const lab = (key, w, h, draw) => {
    if (keys[key]) return keys[key];
    if (slot.x + w + 4 > AW) { slot.x = 0; slot.y += slot.row; slot.row = 0; }
    if (slot.y + h + 4 > AH) throw new Error("amtrak-cardinal: the sign atlas is full");
    const x = atlas.getContext("2d"), ax = slot.x + 2, ay = slot.y + 2;
    x.save(); x.translate(ax, ay); x.beginPath(); x.rect(0, 0, w, h); x.clip(); draw(x, w, h); x.restore();
    slot.x += w + 4; slot.row = Math.max(slot.row, h + 4); M.labels.map.needsUpdate = true;
    return (keys[key] = { mat: M.labels, uv: [(ax + 1) / AW, 1 - (ay + h - 1) / AH, (ax + w - 1) / AW, 1 - (ay + 1) / AH] });
  };
  /*
   * Amtrak's travel mark, in the box (ox, oy, w, h) (about 2.5 : 1): three curved blades, each with a blunt end at the
   * left, sweeping up to a point at the upper right, the lower ones starting further right. Traced from the coach 25107
   * photo: per blade, the blunt end's top and bottom corners, the tip, and the top and bottom edges' curve controls.
   */
  const travelmark = (x, ox, oy, w, h) => {
    const p = (u, v) => [ox + u * w, oy + v * h];
    x.fillStyle = "#ffffff";
    const blades = [
      [[0.00, 0.11], [0.12, 0.36], [0.62, 0.10], [0.30, -0.03], [0.36, 0.22]],
      [[0.17, 0.42], [0.31, 0.66], [0.83, 0.11], [0.45, 0.17], [0.56, 0.40]],
      [[0.37, 0.74], [0.54, 1.00], [1.00, 0.02], [0.62, 0.38], [0.78, 0.55]],
    ];
    for (const [top, bottom, tip, cTop, cBottom] of blades) {
      x.beginPath(); x.moveTo(...p(...top));
      x.quadraticCurveTo(...p(...cTop), ...p(...tip));
      x.quadraticCurveTo(...p(...cBottom), ...p(...bottom));
      x.closePath(); x.fill();
    }
  };
  // the "AMTRAK" wordmark: bold, its letters stretched wide (as Amtrak's are) and closely spaced, `width` px wide
  const word = (x, cx, cy, px, width) => {
    x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `bold ${px}px ${FONT}`;
    const gap = px * 0.07; x.letterSpacing = `${gap}px`;
    const sx = width / (x.measureText("AMTRAK").width);
    x.save(); x.translate(cx, cy); x.scale(sx, 1); x.fillText("AMTRAK", gap / 2, 0); x.restore();
  };
  const L = {
    // the wordmark over the travel mark, as on the locomotive's side and nose and the cars' bands (640 x 340)
    logoStack: () => lab("logoStack", 640, 340, (x, w, h) => { word(x, 376, 46, 74, 500); travelmark(x, 10, 88, 620, 248); }),
    // the travel mark beside the wordmark, as on the baggage cars (1100 x 300)
    logoInline: () => lab("logoInline", 1100, 300, (x, w, h) => { travelmark(x, 40, 40, 290, 230); word(x, 690, 160, 170, 690); }),
    number: (n) => lab(`num|${n}`, 400, 94, (x, w, h) => {
      x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `bold 78px ${FONT}`; x.fillText(n, w / 2, h / 2 + 3, w - 8);
    }),
    bigNumber: (n) => lab(`bignum|${n}`, 300, 140, (x, w, h) => {
      x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `bold 122px ${FONT}`; x.fillText(n, w / 2, h / 2 + 5, w - 8);
    }),
    text: (t) => lab(`txt|${t}`, 660, 102, (x, w, h) => {
      x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `italic 600 70px ${FONT}`; x.fillText(t, w / 2, h / 2 + 3, w - 10);
    }),
    plate: (t) => lab(`plate|${t}`, 520, 80, (x, w, h) => {
      x.fillStyle = P.amtrakBlue; x.fillRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `italic 600 52px ${FONT}`; x.fillText(t, w / 2, h / 2 + 2, w - 16);
    }),
    // the wheelchair symbol, white on a Midnight Blue disc
    wheelchair: () => lab("wheelchair", 128, 128, (x, w, h) => {
      x.fillStyle = P.midnight; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill();
      x.strokeStyle = "#ffffff"; x.fillStyle = "#ffffff"; x.lineWidth = 9; x.lineCap = "round";
      x.beginPath(); x.arc(58, 24, 9, 0, 7); x.fill();
      x.beginPath(); x.moveTo(56, 40); x.lineTo(56, 72); x.lineTo(82, 72); x.lineTo(92, 96); x.stroke();
      x.beginPath(); x.arc(56, 82, 24, Math.PI * 0.55, Math.PI * 1.65); x.stroke();
    }),
  };
  const kit = { THREE, M, lab: L };
  KITS.set(THREE, kit);
  return kit;
}
