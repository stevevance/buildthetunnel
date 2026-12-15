/*
 * Terminal 2 at Chicago O'Hare International Airport (C. F. Murphy Associates, opened 1962; renovated in the late
 * 1980s), as it stands today: the headhouse (Building #4: ticketing hall and baggage claim between Terminal 1 to the
 * north-west and Terminal 3 to the south-east), the Concourse E/F link and its junction, Concourse E (gates E1-E17,
 * running west-south-west) and Concourse F (gates F4-F28, running south), with a retracted jet bridge at each gate.
 * Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 *
 * Nothing of Terminal 2 has been demolished or closed off for the O'Hare Global Terminal yet: OpenStreetMap (as of
 * 2026-12-13) maps every part as standing, and the Global Terminal's construction starts about 2029, after the new
 * satellite Concourses D and E open (model-library/ohare-global-terminal/ohare-global-terminal.js). So everything is drawn.
 *
 * Builder option `phase`: "today" (default: Terminal 2 drawn) or "built" (nothing drawn: the Global Terminal, in
 * model-library/ohare-global-terminal/ohare-global-terminal.js, has replaced it). ohareTerminal2BuildingFootprints(origin, { phase }) honours it.
 * Builder option `jetBridges` (default true): the 36 retracted jet bridges. The two lines up with the Global Terminal
 * where they touch: its landside wall runs between the north-west and east corners of the same OSM way (163500141)
 * that is this model's headhouse ring.
 *
 * NOT DRAWN: aircraft, the apron, taxiways and paving, the main parking garage, the Terminal 5 parking garage, the ATS
 * people mover and its stations, the roadway viaducts (the upper-level departures roadway included), the control
 * towers (the Concourse E/F tower stands on the junction's roof and is left out), cargo and hangar areas, Terminals 1
 * and 3 (Terminal 1's module draws the curved T1-T2 connector up to this headhouse's north-west wall), people and
 * cars. There is no surface parking.
 *
 * Coordinates: local metres, x east, y up, z south, about OHARE_TERMINAL_2_CENTRE; correct for any origin. y = 0 is
 * the apron round the concourses, 199.0 m NAVD88 (2022 Cook County LiDAR bare earth, 199.0-199.3 m beside
 * Concourses E and F and the link). The landside curb along the headhouse is lower, 197.8 m (y -1.2), so the
 * headhouse walls go down to y -1.5; the upper departures roadway deck (not drawn) is at about 202.9 m (y +3.9).
 *
 * MEASURED
 *   - Footprints: OSM ways 163500141 (Terminal 2 (Building #4), the headhouse: 234 m along the landside wall, 50 m
 *     deep), 163500105 (Concourse E/F & E/F Link: the link and the triangular junction), 163500104 (Concourse E,
 *     about 165 m x 17 m) and 163500106 (Concourse F, 155 m x 20 m), simplified to 0.5 m (model-library/ohare-terminal-2/refs/
 *     osm-local.json, make-data.py).
 *   - Gates: the 38 OSM aeroway=gate nodes (E2-E17, F4-F28). The two marked level 0 (F24, F25, boarding from the
 *     apron at the tip of F) get no bridge; the other 36 each get one.
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus DTM, a 5 m grid of 10,088 points; model-library/ohare-terminal-2/refs/
 *     lidar-grid.csv, lidar-sections.txt), above the apron (199.0 m): the headhouse roof 12.3 m (DSM median 211.3 m),
 *     with a central monitor 15 m wide along its whole length at 17.0 m (216.0 m); the canopy over the departures
 *     curb, 10 m deep, at 11.1 m (210.1 m); Concourses E and F and the link 8.1 m (207.1 m); a raised block 21 m
 *     deep along the junction's south-west (apron) side at 12.3 m (211.3 m); Concourse E's centre spine 10.1 m
 *     (209.1 m); rooftop units to about 12 m on both concourses.
 * FROM PHOTOS (model-library/ohare-terminal-2/ohare-terminal-2.md)
 *   - Glass walls with a white metal fascia on the headhouse and concourses; the ticketing hall lit by a glazed
 *     clerestory down its middle (the monitor); a white canopy over the departures curb; concourses with a dark
 *     apron level under a glass gate level; light grey jet bridges on round rotundas.
 * ASSUMED
 *   - Bands: headhouse glass from 1.0 m to 10.6 m, fascia 10.6-12.3 m, its two end walls solid panels; concourses
 *     dark panels to 3.4 m, glass 3.4-7.0 m, fascia 7.0-8.1 m; the monitor's clerestory glass to 16.0 m; mullions
 *     every 3.0 m. The canopy 0.7 m deep, cantilevered (its supports stand on the roadway, not drawn).
 *   - The junction's raised block, set 1.2 m in from the junction's apron wall; Concourse E's spine 6 m wide.
 *   - Skylights (6 x 3 m) in two rows on the headhouse roof and along Concourse F; rooftop units 4 x 2.4 x 2.2 m.
 *   - Jet bridges: rotunda at the gate door, tunnel 2.8 m wide at 3.6-6.3 m, up to 15 m long, retracted along the wall
 *     towards the larger free gap; cab 3.4 m wide; one wheel leg.
 *
 * Sources: model-library/ohare-terminal-2/ohare-terminal-2.md. Counts are on the group as userData.counts (and in
 * model-library/ohare-terminal-2/stills/ohare-terminal-2.json): "today" 16,996 triangles, 7 materials, 1,179 instances (36 jet
 * bridges in four parts, 975 mullions, 38 skylights, 22 rooftop units); "built" nothing. No textures.
 * Lint: `node tools/scene-lint.mjs --query devmap-models=ohare-terminal-2 --station ohare-terminal-2`.
 */
export const OHARE_TERMINAL_2_CENTRE = [-87.90641, 41.97521];
// [west, south, east, north]: Concourse E's west tip to the headhouse's east corner, Concourse F's tip to the canopy
export const OHARE_TERMINAL_2_BBOX = [-87.90925, 41.97283, -87.90358, 41.97745];

// ---- Local metres about REF (x east, z south), moved to any origin by shift() ----
const REF = [-87.9060, 41.9755];
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(REF[0] - origin[0]) * k, (origin[1] - REF[1]) * 111070];
}

// OSM way 163500141 (Terminal 2 (Building #4)), 12 points
const HEAD = [[188.49,-69.03],[160.63,-27.27],[82.83,-81.61],[77.57,-74.22],[70.92,-73.48],[41.36,-92.67],[40.4,-100.37],[45.11,-107.84],[-32.67,-161.62],[-3.82,-202.26],[64.54,-153.94],[183.2,-71.98]];
// OSM way 163500105 (Concourse E/F & Concourse E/F Link), 26 points
const LINK = [[59.64,-80.73],[52.3,-69.49],[57.12,-66.13],[42.5,-44.81],[39.99,-46.33],[39.11,-44.68],[36.31,-46.66],[34.56,-43.96],[42.4,-38.89],[38.21,-31.84],[40.49,-29.98],[38.57,-27.17],[37.13,-27.92],[36.02,-26.32],[32.82,-27.88],[15.78,-3.53],[3.83,15.07],[3.21,110.8],[-10.2,110.93],[-101.94,47.77],[-98.43,39.02],[-100.64,33.4],[-15.28,1.6],[39.5,-78.2],[44.45,-74.34],[52.05,-85.93]];
// OSM way 163500104 (Concourse E), 18 points
const CONC_E = [[-98.43,39.02],[-101.94,47.77],[-115.81,53.04],[-114.76,56.08],[-117.82,57.13],[-116.91,60.03],[-137.98,66.81],[-247.9,107.94],[-248.86,105.07],[-251.94,106.12],[-256.94,94.42],[-253.55,93.23],[-254.74,90.81],[-124.25,42.07],[-123.75,41.92],[-122.76,44.53],[-119.69,43.33],[-118.38,46.48]];
// OSM way 163500106 (Concourse F), 8 points
const CONC_F = [[4.69,265.7],[-15.86,266.12],[-16.32,129.49],[-13.32,129.46],[-13.35,125.9],[-10.36,125.86],[-10.2,110.93],[3.21,110.8]];
// OSM aeroway=gate nodes: [ref, x, z, level]
const GATES = [["E10",-175.42,61.39,"1"],["E11",-199.18,89.64,"0;1"],["E12",-214.11,75.59,"1"],["E13",-214.82,95.43,"1"],["E14",-236.52,83.97,"1"],["E15",-232.11,101.86,"1"],["E16",-255.22,93.82,"1"],["E17",-251.4,105.94,"1"],["E2",35.57,-72.6,"1"],["E3",12.47,-38.82,"1"],["E4",-14.08,-0.26,"1"],["E5",-49.6,14.23,"1"],["E6",-88.2,28.86,"1"],["E7",-137.98,66.81,"1"],["E8",-124.25,42.07,"1"],["E9",-172.08,79.58,"1"],["F10",-13.34,126.82,"1"],["F11",3.19,112.17,"1"],["F12",-16.24,137.97,"1"],["F14",-16.02,165.17,"1"],["F15",3.85,178.45,"1"],["F16",-15.86,190.71,"1"],["F17",3.96,191.2,"1"],["F18",-15.62,231.9,"1"],["F20/22",-15.58,244.17,"1"],["F21",4.35,230.88,"1"],["F23",4.43,238.16,"1"],["F24",-15.79,263.62,"0"],["F25",2.08,265.79,"0"],["F26",-11.83,266.11,"1"],["F27",1.71,265.78,"1"],["F28",-7.61,266.01,"1"],["F4",48.91,-54.24,"1"],["F5",16.38,-4.4,"1"],["F6",10.72,4.04,"1"],["F7",3.76,32.29,"1"],["F9",3.35,97.02,"1"],["F19",4.13,207.81,"1"]];

// ---- Heights (metres above the apron, 199.0 m NAVD88) ----
const H = { headBase: -1.5, headGlass: 1.0, headFascia: 10.6, headRoof: 12.3, monGlass: 16.0, monRoof: 17.0,
  canopy0: 10.4, canopy1: 11.1, cBase: -0.6, cGlass: 3.4, cFascia: 7.0, cRoof: 8.1, hubFascia: 11.3, hubRoof: 12.3,
  spineFascia: 9.4, spineRoof: 10.1 };

// ---- The headhouse frame: a along the landside wall from its north corner, n into the building (south-west) ----
const HN = [-3.82, -202.26], HE = [188.49, -69.03];
const HL = Math.hypot(HE[0] - HN[0], HE[1] - HN[1]);
const UA = [(HE[0] - HN[0]) / HL, (HE[1] - HN[1]) / HL], UN = [-UA[1], UA[0]];
const hXZ = (a, n) => [HN[0] + a * UA[0] + n * UN[0], HN[1] + a * UA[1] + n * UN[1]];
const rect = (f, a0, a1, n0, n1) => [f(a0, n0), f(a1, n0), f(a1, n1), f(a0, n1)];
const MONITOR = rect(hXZ, 4, 226, 20, 35);
const CANOPY = rect(hXZ, 1.5, HL - 1.5, -10, 0.3);   // its inner 0.3 m sunk into the landside wall

// ---- The junction's raised block, along the link ring's apron (south-west) edge ----
const HUB = (() => {
  const p = [-97.59, 50.8], q = [-15.04, 107.8], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = [d[1], -d[0]];
  const f = (s, t) => [p[0] + s * d[0] + t * m[0], p[1] + s * d[1] + t * m[1]];
  return rect(f, 6, l - 4, 1.2, 22);
})();

// ---- Concourse E's centre spine ----
const SPINE = (() => {
  const c = [-100.2, 43.4], d = [-0.941, 0.338], m = [-d[1], d[0]];
  const f = (s, t) => [c[0] + s * d[0] + t * m[0], c[1] + s * d[1] + t * m[1]];
  return rect(f, 15, 155, -3, 3);
})();

// ---- Geometry helpers (triangle soups of [x, y, z]) ----
const tri = (s, a, b, c) => s.push(...a, ...b, ...c);
const quad = (s, a, b, c, d) => { tri(s, a, b, c); tri(s, a, c, d); };
function inside([x, z], r) {
  let c = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [x1, z1] = r[i], [x2, z2] = r[j];
    if ((z1 > z) !== (z2 > z) && x < x1 + (z - z1) * (x2 - x1) / (z2 - z1)) c = !c;
  }
  return c;
}
function segDist([x, z], [ax, az], [bx, bz]) {
  const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L));
  return [Math.hypot(x - ax - t * dx, z - az - t * dz), t];
}
const onRing = (p, r, tol) => r.some((a, i) => segDist(p, a, r[(i + 1) % r.length])[0] < tol);
// outward unit normal of segment p->q of ring r
function outward(p, q, r) {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l];
  const m = [(p[0] + q[0]) / 2 + 0.2 * n[0], (p[1] + q[1]) / 2 + 0.2 * n[1]];
  return inside(m, r) ? [-n[0], -n[1]] : n;
}
// one wall quad facing out of ring r
function wall(s, p, q, r, y0, y1) {
  const o = outward(p, q, r);
  if (o[0] * -(q[1] - p[1]) + o[1] * (q[0] - p[0]) < 0) [p, q] = [q, p];
  quad(s, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]);
}
// flat roof cap over ring r at height y, facing up
function cap(THREE, s, r, y) {
  const idx = THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), []);
  for (const [i, j, k] of idx) {
    const a = r[i], b = r[j], c = r[k];
    const up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0;
    const A = [a[0], y, a[1]], B = [b[0], y, b[1]], C = [c[0], y, c[1]];
    up ? tri(s, A, B, C) : tri(s, A, C, B);
  }
}
// a closed box (slab) under ring r from y0 to y1: walls, top and bottom
function slab(THREE, s, r, y0, y1) {
  r.forEach((p, i) => wall(s, p, r[(i + 1) % r.length], r, y0, y1));
  cap(THREE, s, r, y1);
  const b = []; cap(THREE, b, r, y0);
  for (let i = 0; i < b.length; i += 9) s.push(...b.slice(i, i + 3), ...b.slice(i + 6, i + 9), ...b.slice(i + 3, i + 6));
}
// mullion placements [x, z, angle, y0, y1] every `step` along the segments of ring r (skipping `skip(p, q)`)
function mullionsOn(r, step, y0, y1, out, skip = () => false) {
  r.forEach((p, i) => {
    const q = r[(i + 1) % r.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (l < 2 || skip(p, q)) return;
    const o = outward(p, q, r), n = Math.max(1, Math.round(l / step));
    for (let k = 0; k <= n; k++) {
      const t = (0.4 + k * (l - 0.8) / n) / l;
      out.push([p[0] + (q[0] - p[0]) * t + 0.02 * o[0], p[1] + (q[1] - p[1]) * t + 0.02 * o[1], Math.atan2(o[0], o[1]), y0, y1]);
    }
  });
}

// ---- Jet bridges: one per gate (not the apron-level ones), retracted along the nearest concourse wall ----
function jetBridges() {
  const rings = [CONC_E, CONC_F, LINK, HEAD];
  const placed = [];   // per gate: ring index, segment, position along it
  for (const [ref, x, z, level] of GATES) {
    if (level === "0") continue;
    let best = null;
    rings.forEach((r, ri) => r.forEach((p, i) => {
      const q = r[(i + 1) % r.length], [d, t] = segDist([x, z], p, q);
      if (!best || d < best.d) best = { d, t, ri, i, p, q };
    }));
    const L = Math.hypot(best.q[0] - best.p[0], best.q[1] - best.p[1]);
    placed.push({ ref, ...best, s: best.t * L, L });
  }
  // greedy: each bridge goes towards the larger free stretch of its wall, stopping short of rotundas and other tunnels
  const busy = placed.map((g) => [g.ri, g.i, g.s - 2.4, g.s + 2.4]);
  const out = [];
  for (const g of placed) {
    const same = busy.filter(([ri, i]) => ri === g.ri && i === g.i);
    const free = (dir) => {
      let lim = dir > 0 ? g.L - g.s : g.s;
      for (const [, , a, b] of same) {
        if (a <= g.s && g.s <= b) continue;
        const d = dir > 0 ? a - g.s : g.s - b;
        if (d > 0) lim = Math.min(lim, d);
      }
      return lim;
    };
    const fwd = free(1), back = free(-1), dir = fwd >= back ? 1 : -1;
    const len = Math.max(4, Math.min(15, Math.max(fwd, back) - 4.6));
    busy.push([g.ri, g.i, dir > 0 ? g.s + 1.6 : g.s - len - 3.2, dir > 0 ? g.s + len + 3.2 : g.s - 1.6]);
    const r = rings[g.ri], o = outward(g.p, g.q, r);
    const u = [(g.q[0] - g.p[0]) / g.L * dir, (g.q[1] - g.p[1]) / g.L * dir];
    const x = g.p[0] + (g.q[0] - g.p[0]) * g.s / g.L, z = g.p[1] + (g.q[1] - g.p[1]) * g.s / g.L;
    out.push({ ref: g.ref, x, z, u, o, len });
  }
  return out;
}
// unit bridge, local frame: +x along the wall (retracting), +z out from the wall, y up; tunnel length 1 m (scaled)
function bridgeParts() {
  const box = (s, x0, x1, y0, y1, z0, z1) => {
    const P = (x, y, z) => [x, y, z];
    quad(s, P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1));
    quad(s, P(x1, y0, z0), P(x0, y0, z0), P(x0, y1, z0), P(x1, y1, z0));
    quad(s, P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1));
    quad(s, P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0));
    quad(s, P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0));
    quad(s, P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1));
  };
  const cyl = (s, cx, cz, r, y0, y1, n = 10) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const A = [cx + r * Math.sin(a), cz + r * Math.cos(a)], B = [cx + r * Math.sin(b), cz + r * Math.cos(b)];
      quad(s, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]);
      tri(s, [cx, y1, cz], [A[0], y1, A[1]], [B[0], y1, B[1]]);
    }
  };
  // fixed: the rotunda drum on its column at the door, and the short stub into the wall
  const fixed = [];
  cyl(fixed, 0, 2.3, 1.9, 3.3, 6.6);
  cyl(fixed, 0, 2.3, 0.45, -0.3, 3.3, 8);
  box(fixed, -1.3, 1.3, 3.7, 6.2, -0.4, 0.8);
  // tunnel (scaled along x by its length, starting at x = 1.2), the cab, the wheel leg and bogie
  const tunnel = []; box(tunnel, 0, 1, 3.6, 6.3, 0.9, 3.7);
  const cab = []; box(cab, 0, 3.2, 3.25, 6.45, 0.6, 4.0);   // its floor 0.15 m below the mullions' feet (3.4 m)
  const leg = []; box(leg, -0.3, 0.3, -0.3, 3.65, 2.0, 2.6); box(leg, -1.3, 1.3, 0.15, 0.95, 1.6, 3.0);
  return { fixed, tunnel, cab, leg };
}

export function buildOhareTerminal2({ THREE, origin = OHARE_TERMINAL_2_CENTRE, phase = "today", jetBridges: bridges = true } = {}) {
  const group = new THREE.Group();
  group.name = "ohare-terminal-2";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = { triangles: 0, materials: 0, instances: 0, phase };
  if (phase === "built") return group;   // the Global Terminal has replaced it

  const M = (name, color, roughness, metalness) => new THREE.MeshStandardMaterial({ name: `t2-${name}`, color, roughness, metalness });
  const mat = {
    glass: M("glass", 0x3e505d, 0.55, 0.15),
    sky: M("skylight", 0x86a2b3, 0.5, 0.1),
    panel: M("panel", 0x4b4e51, 0.85, 0.1),
    fascia: M("fascia", 0xdcdedb, 0.6, 0.15),
    roof: M("roof", 0xb9bab5, 0.95, 0.0),
    metal: M("metal", 0x8c9093, 0.6, 0.2),
    bridge: M("jet-bridge", 0xc8cbc8, 0.6, 0.15),
  };
  const soup = Object.fromEntries(Object.keys(mat).map((k) => [k, []]));
  const segs = (r, fn) => r.forEach((p, i) => fn(p, r[(i + 1) % r.length]));
  const conc = [CONC_E, CONC_F, LINK];
  // a concourse segment shared with another ring (or the headhouse) is inside: no wall
  const shared = (r) => (p, q) => {
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    return [HEAD, ...conc].some((o) => o !== r && onRing(m, o, 0.8));
  };
  const mull = [];

  // headhouse: banded walls (glass long sides, solid ends), roof, monitor, canopy
  segs(HEAD, (p, q) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const end = Math.abs(((q[0] - p[0]) * UA[0] + (q[1] - p[1]) * UA[1]) / l) < 0.5 && l > 20;
    if (end) wall(soup.panel, p, q, HEAD, H.headBase, H.headFascia);
    else {
      wall(soup.panel, p, q, HEAD, H.headBase, H.headGlass);
      wall(soup.glass, p, q, HEAD, H.headGlass, H.headFascia);
    }
    wall(soup.fascia, p, q, HEAD, H.headFascia, H.headRoof);
  });
  mullionsOn(HEAD, 3.0, H.headGlass, H.headFascia, mull, (p, q) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    return Math.abs(((q[0] - p[0]) * UA[0] + (q[1] - p[1]) * UA[1]) / l) < 0.5 && l > 20;
  });
  cap(THREE, soup.roof, HEAD, H.headRoof);
  segs(MONITOR, (p, q) => {
    wall(soup.glass, p, q, MONITOR, H.headRoof - 0.3, H.monGlass);
    wall(soup.fascia, p, q, MONITOR, H.monGlass, H.monRoof);
  });
  mullionsOn(MONITOR, 3.0, H.headRoof - 0.2, H.monGlass, mull);
  cap(THREE, soup.roof, MONITOR, H.monRoof);
  slab(THREE, soup.fascia, CANOPY, H.canopy0, H.canopy1);

  // concourses E and F and the link: dark apron level, glass gate level, fascia, roof
  for (const r of conc) {
    const sk = shared(r);
    segs(r, (p, q) => {
      if (sk(p, q)) return;
      wall(soup.panel, p, q, r, H.cBase, H.cGlass);
      wall(soup.glass, p, q, r, H.cGlass, H.cFascia);
      wall(soup.fascia, p, q, r, H.cFascia, H.cRoof);
    });
    mullionsOn(r, 3.0, H.cGlass, H.cFascia, mull, sk);
    cap(THREE, soup.roof, r, H.cRoof);
  }
  for (const [r, f, top] of [[HUB, H.hubFascia, H.hubRoof], [SPINE, H.spineFascia, H.spineRoof]]) {
    segs(r, (p, q) => {
      wall(soup.glass, p, q, r, H.cRoof - 0.3, f);
      wall(soup.fascia, p, q, r, f, top);
    });
    mullionsOn(r, 3.0, H.cRoof - 0.2, f, mull);
    cap(THREE, soup.roof, r, top);
  }

  // merged static meshes, one per material
  let triangles = 0, instances = 0;
  const used = new Set();
  for (const [k, s] of Object.entries(soup)) {
    if (!s.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(s, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat[k]); m.name = `t2-${k}`;
    group.add(m); triangles += s.length / 9; used.add(k);
  }

  // instanced parts
  const geo = (s) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(s, 3)); g.computeVertexNormals(); return g; };
  const dummy = new THREE.Object3D();
  function instanced(name, g, m, list, set) {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(g, m, list.length); im.name = name;
    list.forEach((it, i) => { dummy.position.set(0, 0, 0); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); set(it); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.instanceMatrix.needsUpdate = true;
    group.add(im); triangles += g.index ? g.index.count / 3 * list.length : g.attributes.position.count / 3 * list.length;
    instances += list.length; used.add(m.uuid);
  }
  // mullions: 0.12 m wide, 0.24 m deep, scaled to their band
  instanced("t2-mullions", new THREE.BoxGeometry(0.12, 1, 0.24).translate(0, 0.5, 0), mat.metal, mull, ([x, z, a, y0, y1]) => {
    dummy.position.set(x, y0, z); dummy.rotation.y = a; dummy.scale.set(1, y1 - y0, 1);
  });
  // skylights: two rows on the headhouse roof, one along Concourse F
  const sky = [];
  for (let a = 14; a <= 220; a += 14) for (const n of [12, 42]) sky.push([...hXZ(a, n), Math.atan2(UA[0], UA[1]), H.headRoof]);
  for (let z = 122; z <= 258; z += 18) sky.push([-6.0, z, 0, H.cRoof]);
  instanced("t2-skylights", new THREE.BoxGeometry(3, 0.7, 6).translate(0, 0.25, 0), mat.sky, sky, ([x, z, a, y]) => {
    dummy.position.set(x, y, z); dummy.rotation.y = a;
  });
  // rooftop units: on the headhouse's landside roof band, between F's skylights, beside E's spine
  const ru = [];
  for (let a = 20; a <= 215; a += 26) ru.push([...hXZ(a, 7.5), Math.atan2(UA[0], UA[1]), H.headRoof]);
  for (let z = 131; z <= 250; z += 18) ru.push([-6.0, z, 0, H.cRoof]);
  for (let s = 24; s <= 150; s += 21) { const t = (s / 21) % 2 ? 6.2 : -6.2; ru.push([-100.2 - 0.941 * s - 0.338 * t, 43.4 + 0.338 * s - 0.941 * t, Math.atan2(-0.941, 0.338), H.cRoof]); }
  instanced("t2-rooftop-units", new THREE.BoxGeometry(2.4, 2.2, 4).translate(0, 0.95, 0), mat.metal, ru, ([x, z, a, y]) => {
    dummy.position.set(x, y, z); dummy.rotation.y = a;
  });

  const bridgeList = bridges ? jetBridges() : [];
  if (bridgeList.length) {
    const parts = bridgeParts();
    // turned so local +z points out of the wall; local +x is then e = (o.z, -o.x). A part spanning [0, w] along local x
    // that should cover [d0, d0 + w] along u (the retracting direction) starts at d0 if u = e, else at d0 + w (no mirroring)
    const place = (b, d0, w, sx = 1) => {
      const fwd = b.u[0] * b.o[1] - b.u[1] * b.o[0] > 0, d = fwd ? d0 : d0 + w;
      dummy.position.set(b.x + b.u[0] * d, 0, b.z + b.u[1] * d);
      dummy.rotation.y = Math.atan2(b.o[0], b.o[1]);
      dummy.scale.set(sx, 1, 1);
    };
    instanced("t2-jet-bridge-rotundas", geo(parts.fixed), mat.bridge, bridgeList, (b) => place(b, 0, 0));
    instanced("t2-jet-bridge-tunnels", geo(parts.tunnel), mat.bridge, bridgeList, (b) => place(b, 1.2, b.len, b.len));
    instanced("t2-jet-bridge-cabs", geo(parts.cab), mat.panel, bridgeList, (b) => place(b, 0.9 + b.len, 3.2));
    instanced("t2-jet-bridge-legs", geo(parts.leg), mat.panel, bridgeList, (b) => place(b, b.len - 0.3, 0));
  }
  const mats = new Set();
  group.traverse((o) => { if (o.material) mats.add(o.material); });
  group.userData.counts = { triangles: Math.round(triangles), materials: mats.size, instances, jetBridges: bridgeList.length, phase };
  return group;
}

// The ground the model stands on, for clearing the city layer: the hull of the buildings and the jet bridges,
// [[x, z], ...] in local metres round origin.
export function ohareTerminal2Site(origin = OHARE_TERMINAL_2_CENTRE) {
  const [ox, oz] = shift(origin);
  const pts = [HEAD, CONC_E, CONC_F, LINK, CANOPY].flat();
  for (const b of jetBridges()) for (const d of [0, b.len + 5]) pts.push([b.x + b.u[0] * d + b.o[0] * 5, b.z + b.u[1] * d + b.o[1] * 5]);
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], hi = [];
  for (const p of pts) { while (lo.length > 1 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of pts.slice().reverse()) { while (hi.length > 1 && cross(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  return [...lo.slice(0, -1), ...hi.slice(0, -1)].map(([x, z]) => [x + ox, z + oz]);
}

// Every building the model draws, for the Development Map's `replaces` (so it can hide the basemap's own copies):
// flat closed rings [x, z, x, z, ...] of local metres round origin, the same form as lakeShore400BuildingFootprints().
// The headhouse, the link and junction, Concourses E and F, and the departures canopy; none with phase "built".
export function ohareTerminal2BuildingFootprints(origin = OHARE_TERMINAL_2_CENTRE, { phase = "today" } = {}) {
  if (phase === "built") return [];
  const [ox, oz] = shift(origin);
  return [HEAD, LINK, CONC_E, CONC_F, CANOPY].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
