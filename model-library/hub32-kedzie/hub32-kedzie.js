// Hub32 (136 N Kedzie Ave, the south-west corner of Lake St and Kedzie Ave, East Garfield Park), the CTA's Kedzie station
// on the Green Line beside it, and the streets round them, for the cab-ride film and Chicago Cityscape's Development Map.
// v4 (2026-12-23): Hub32 rebuilt from the drawings filed with its zoning ordinance; the building moved about 9 m east onto
// its lot; the station's house, stairs, lifts and bridge put where they are; the streets, walks and planting added. The
// centre, exports and v3's roof (open over the tracks) and clearances over the streets are kept.
//
// Hub32 is PROPOSED (December 2026): 51 affordable homes in five stories by The Michaels Organization, KMW Communities and
// TruDelta, designed by Brooks + Scarpa with Studio Dwell. City Council rezoned it on November 14, 2025 (O2025-0020567) and
// approved its funding and land sale on April 15, 2026 (SO2026-0024073).
//
// Local metres: x east, y up, z south; y = 0 is the street (182.9 m NAVD88). HUB32_KEDZIE_CENTRE is on the L's axis, 6 m
// WEST of Kedzie Ave's centre line (which is at x 6 to 8 here; v1 to v3 wrongly took it for x = 0).
//
//   1. The Lake St elevated, 300 m, as in v2 and v3: bents about every 50 ft, plate girders, ties, rails, walkways. Its
//      span over Kedzie Ave now runs from s -2.6 to 16.4 m, clear of the roadway.
//   2. The station. Places from OpenStreetMap (ways 1496322564 to 1496322584, 193771509 to 193771514, 1480419331) checked on
//      Cook County's 2025 aerial; heights from the 2022 LiDAR. Measured: the roof over Kedzie Ave, x -2 to 16, 11.7 to 12.7 m
//      up; the station house south of it, over the street between the two stairs, 10.9 m; the bridge over the tracks at x -13
//      to -10, 15.7 m; its two lifts 22.4 m; the street lift 17.3 m; the low room east of it 10.4 m. Two covered street stairs
//      (42 steps) stand at Kedzie's curbs, x 1.6 and 13.95, their feet 32 to 33 m south of the axis; two 27-step stairs climb
//      from the platforms to the bridge; two exit stairs come down to Lake St. Assumed: undersides, posts, the lifts' brick,
//      the glass's colours by pane; the exit stairs stand 1.4 m farther out than mapped, to clear the platform's edge.
//   3. Hub32, in feet in its own frame (u north from its south face, d west from its east face), read off sheets A0.00,
//      A3.31, A3.41, A3.60, A4.00 and A4.01 (September 25, 2025). Floors: 1st 0, 2nd 14.5, 3rd 25.7, 4th 36.8, 5th 48 ft;
//      5th-floor ceiling 57'-8" and rooftop structure 80 ft are printed in the ordinance; the others are scaled from the
//      elevations' level marks (about 0.3 ft either way). Metal walls stop at 61.5 ft, the white brick at 65 ft. Upper floors
//      183 ft long, 68.8 ft deep, 94.7 ft at the Lake St end; the ground floor's garage reaches the slanted lot line.
//      Setbacks: 7 ft on the 3rd floor, 11 ft on the 4th and 5th, the tower 6.8 ft. Every window on all four sides is where
//      the elevations show it. Assumed: rooftop units, stair penthouses, planting, furniture, interiors; the wood lining from
//      the rendering. Not drawn anywhere, so left plain: the wing's south wall above the alley, and the setbacks' returns.
//      The garage's door is on its south side, off the alley, as the site plan has it: Lake St gets a plain wall.
//   4. The streets, from the 2025 aerial (curbs, lane lines, crosswalks, the green bike lane by the stair) and OpenStreetMap
//      (the Lake Street Bikeway under the L); along the lot, the project's site plan (plaza, planters, trees, curb). Assumed:
//      the yellow centre lines, light poles, benches' places. No parking lots, no neighbouring buildings.
//
// The building stands on its lot by Cook County's 2025 parcels. The walk between its east wall and the west stair is 3.9 m
// wide here (3.1 m from the property line); the site plan scales to 4.6 m (3.9 m), as it draws the stair narrower than it is.
// Sources and images: model-library/hub32-kedzie/hub32-kedzie.md
//   Size: about 131,000 triangles, 50 materials; one mesh per material per frame, InstancedMesh for repeated parts, canvas
//   textures up to 512 px.
//
//   import { buildHub32Kedzie, hub32KedzieSite } from "./hub32-kedzie.js";
//   scene.add(buildHub32Kedzie({ THREE, origin: city.origin }));   // only: "building" draws Hub32 alone

export const HUB32_KEDZIE_CENTRE = [-87.7063, 41.884367];   // on the line's axis, 6 m west of Kedzie Ave's centre line
export const HUB32_KEDZIE_BBOX = [-87.70815, 41.88347, -87.70445, 41.88502];   // [west, south, east, north]: the whole module
const FILM_ORIGIN = [-87.620063, 41.863968];

const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};
// The line's frame: s along it (east), t across it (south), metres from the centre. The line's parts are drawn in a
// group turned by -ANG, so inside it x = s and z = t.
const ANG = 4.43 * Math.PI / 180, CA = Math.cos(ANG), SA = Math.sin(ANG);
const toXZ = (s, t) => [s * CA - t * SA, s * SA + t * CA];

// Heights, metres above the street
const TIE = 6.1, PLAT = 7.4, CANOPY = 10.7, ROOF = 12.5;
const BRIDGE = 12.1, BRIDGE_TOP = 15.7, LIFT = 22.4, LIFT_STREET = 17.3, MEZZ_TOP = 10.95;   // over-track bridge, lifts, station house
const TRACK_T = 2.9, PLAT_IN = 4.4, PLAT_OUT = 8.9, PLAT_T = 7.2, PLAT_W = 3.4;
const LINE_S = [-150, 150], PLAT_S = [-58, 73], CANOPY_S = [-34, 54.5], HOUSE_S = [-1.8, 15.6], SPAN = [-2.6, 16.4];
const MEZZ_S = [1.2, 16.2], MEZZ_T = [10.1, 17.1], BRIDGE_S = [-13, -10], STAIR_X = [1.6, 13.95];   // STAIR_X: the street stairs' centres
const BENT = 15.24;                                          // 50 ft

// Hub32's lot, in plain local metres (x east, z south) from the centre, from Cook County's parcels: PINs 16-11-412-033, -032
// and the end of the alley, -060 and part of -062. The building's frame: its south-east corner and its turn (1.2 degrees).
const HUB = {
  lot: [[-3.28, 12.11], [-2.02, 72.11], [-28.5, 72.55], [-29.1, 40.9], [-33.4, 40.6], [-33.6, 13.6], [-17.24, 11.03]],
  o: [-2.80, 71.12], rot: 0.021,
};

const SITE_LINE = [[LINE_S[0], LINE_S[1], -PLAT_T - PLAT_W, PLAT_T + PLAT_W], [MEZZ_S[0] - 1, 24, PLAT_OUT, 36]];   // [s0, s1, t0, t1]: the L; the house and stairs

export function hub32KedzieSite(origin = FILM_ORIGIN) {     // closed rings of local metres [x, z, ...]
  const [cx, cz] = localiser(origin)(...HUB32_KEDZIE_CENTRE);
  const line = SITE_LINE.map(([s0, s1, t0, t1]) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1], [s0, t0]]
    .flatMap(([s, t]) => { const [x, z] = toXZ(s, t); return [x + cx, z + cz]; }));
  const lot = [...HUB.lot, HUB.lot[0]].flatMap(([x, z]) => [x + cx, z + cz]);
  return [...line, lot];
}

// Hub32's footprints for the Development Map's `replaces`: [{ ring: [[lon, lat], ...], height }]
export function hub32KedzieFootprints() {
  const [lon0, lat0] = HUB32_KEDZIE_CENTRE, KX = 111320 * Math.cos(lat0 * Math.PI / 180), KY = 111070;
  const ll = ([x, z]) => [+(lon0 + x / KX).toFixed(7), +(lat0 - z / KY).toFixed(7)];
  return [{ name: "Hub32", ring: [...HUB.lot, HUB.lot[0]].map(ll), height: 19.8 }];
}

// Seeded random (mulberry32): no Math.random.
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Geometry targets: { p: positions, u: uvs }. UVs are in metres on the face (world-scale), unless given.
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
// A quad a-b-c-d facing n (the winding is fixed to face n).
function quad(T, a, b, c, d, n, uvs) {
  const cr = cross(sub(b, a), sub(c, a));
  let uv;
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  if (uvs) uv = (v, i) => uvs[i];
  else if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], uvq = vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...uvq[i]); }
}
// An axis-aligned box.
function box(T, x0, x1, y0, y1, z0, z1) {
  [x0, x1] = [Math.min(x0, x1), Math.max(x0, x1)]; [y0, y1] = [Math.min(y0, y1), Math.max(y0, y1)]; [z0, z1] = [Math.min(z0, z1), Math.max(z0, z1)];
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0];
  quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
// A square-section member from a to b, w across (horizontal) and h deep.
function beam(T, a, b, w, h = w) {
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const s = unit(cross(d, ref)), u = cross(s, d);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
  const neg = (v) => v.map((x) => -x);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s);
  quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u);
  quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
  quad(T, c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), neg(d));
  quad(T, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d);
}

export function buildHub32Kedzie({ THREE, origin = FILM_ORIGIN, only = null } = {}) {
  const [cx, cz] = localiser(origin)(...HUB32_KEDZIE_CENTRE);
  const group = new THREE.Group();
  group.name = "hub32-kedzie";
  group.position.set(cx, 0, cz);
  const lineG = new THREE.Group();
  lineG.name = "hub32-kedzie-line";
  lineG.rotation.y = -ANG;
  const plainG = new THREE.Group();
  plainG.name = "hub32-kedzie-plain";
  const hubG = new THREE.Group();
  hubG.name = "hub32-kedzie-building";
  hubG.position.set(HUB.o[0], 0, HUB.o[1]);
  hubG.rotation.y = HUB.rot;
  group.add(lineG, plainG, hubG);

  // Canvas textures (only with a DOM)
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => { const c = new THREE.Color(hex).multiplyScalar(k); return "#" + c.getHexString(); };
  const canvasTex = (w, h, draw, rx = 1, ry = 1) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  // Running-bond brick, 6 bricks by 20 courses per tile (1.29 x 1.354 m)
  const brickTex = (base, mortar, seed, vary) => canvasTex(256, 256, (g, w, h) => {
    const r = rng(seed), bw = w / 6, bh = h / 20;
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 20; j++) for (let i = -1; i < 6; i++) {
      g.fillStyle = shade(base, 1 + (r() - 0.5) * vary);
      g.fillRect(i * bw + (j % 2) * bw / 2 + 1, j * bh + 1, bw - 2, bh - 2);
    }
  }, 1 / 1.29, 1 / 1.354);
  const longBrick = canvasTex(512, 512, (g, w, h) => {         // long white bricks, 0.4 x 0.085 m, uneven in tone
    const r = rng(11); g.fillStyle = "#b3aea4"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 24; j++) for (let i = -1; i < 5; i++) { g.fillStyle = shade(0xeeebe4, 0.86 + r() * 0.17); g.fillRect(i * 102.4 + (j % 3) * 34 + 1.5, j * 21.33 + 1.5, 99.5, 18.5); }
  }, 1 / 2.05, 1 / 2.05);
  const metalTex = canvasTex(128, 64, (g, w, h) => {           // vertical ribs, 4 in 1.2 m: a lit side, a flat, a shaded side
    for (let x = 0; x < w; x++) { const t = (x % 32) / 32, k = t < 0.12 ? 1.3 : t < 0.55 ? 1.04 : t < 0.68 ? 0.62 : 0.84; g.fillStyle = shade(0x716862, k); g.fillRect(x, 0, 1, h); }
  }, 1 / 1.2, 1 / 1.2);
  const panelTex = canvasTex(256, 256, (g, w, h) => {          // fiber-cement panels, 1.22 x 3.05 m, tight joints
    const r = rng(21);
    for (let i = 0; i < 4; i++) { g.fillStyle = shade(0xe6e4de, 0.97 + r() * 0.05); g.fillRect(i * 64, 0, 64, h); g.fillStyle = "#b9b6ae"; g.fillRect(i * 64, 0, 2, h); }
    g.fillStyle = "#b9b6ae"; g.fillRect(0, 0, w, 2);
  }, 1 / 4.88, 1 / 3.05);
  const glassTex = canvasTex(64, 128, (g, w, h) => {           // window glass: sky above, darker below
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "#87959c"); v.addColorStop(0.5, "#4d575e"); v.addColorStop(1, "#2c3237");
    g.fillStyle = v; g.fillRect(0, 0, w, h);
  });
  const woodTex = canvasTex(256, 256, (g, w, h) => {           // boards, 0.15 m
    const r = rng(8);
    for (let i = 0; i < 8; i++) { g.fillStyle = shade(0xb98a5c, 0.88 + r() * 0.24); g.fillRect(i * 32, 0, 32, h); g.fillStyle = "rgba(70,40,20,.45)"; g.fillRect(i * 32, 0, 1.5, h);
      for (let k = 0; k < 5; k++) { g.fillStyle = "rgba(90,55,30,.12)"; g.fillRect(i * 32 + r() * 30, 0, 1 + r() * 2, h); } }
  }, 1 / 1.2, 1 / 1.2);
  const paverTex = canvasTex(256, 256, (g, w, h) => {          // plaza pavers in long, staggered pieces
    const r = rng(4), c = ["#c9c1b4", "#b7aea1", "#d6cfc3", "#a89f93", "#c2b8a8"];
    g.fillStyle = "#968e83"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { g.fillStyle = c[Math.floor(r() * 5)]; g.fillRect(i * 64 + (j % 4) * 16 + 1, j * 32 + 1, 62, 30); }
  }, 1 / 2.4, 1 / 2.4);
  const walkTex = canvasTex(128, 128, (g, w, h) => {           // concrete walk, joints every 1.5 m
    const r = rng(6); g.fillStyle = "#c4c0b6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "90,85,75" : "235,232,225"},.10)`; g.fillRect(r() * w, r() * h, 2, 2); }
    g.fillStyle = "#a39e93"; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h);
  }, 1 / 1.5, 1 / 1.5);
  const leafTex = (c, seed) => canvasTex(128, 128, (g, w, h) => {   // leaves with gaps between them
    const r = rng(seed); g.clearRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) { g.fillStyle = shade(c, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const steelTex = canvasTex(128, 128, (g, w, h) => {         // tan paint with weathering streaks
    const r = rng(7);
    g.fillStyle = "#b59a72"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = shade(0xb59a72, 0.82 + r() * 0.3); g.fillRect(r() * w, r() * h, 2 + r() * 5, 10 + r() * 50); }
  }, 1 / 3, 1 / 3);
  const meshTex = canvasTex(64, 64, (g, w, h) => {            // wire mesh: 4 cells per 0.2 m
    g.clearRect(0, 0, w, h); g.fillStyle = "#24463a";
    for (let i = 0; i < 4; i++) { g.fillRect(i * 16, 0, 3, h); g.fillRect(0, i * 16, w, 3); }
  }, 1 / 0.2, 1 / 0.2);
  const kedzieTex = canvasTex(512, 128, (g, w, h) => {        // the station-name sign
    g.fillStyle = "#151515"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#009b3a"; g.fillRect(0, 0, 44, h); g.fillRect(w - 44, 0, 44, h);
    g.fillStyle = "#ffffff"; g.font = "bold 76px Helvetica, Arial, sans-serif"; g.textBaseline = "middle"; g.fillText("Kedzie", 62, h / 2 + 4);
    g.font = "bold 34px Helvetica, Arial, sans-serif"; g.fillText("3200W", 330, h / 2 - 18); g.fillText("200N", 344, h / 2 + 22);
  });

  // Matte everything (roughness >= 0.5, metalness <= 0.2) for the Development Map.
  const M = {};
  const mat = (name, color, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0.1, ...extra }));
  const tmat = (name, color, map, extra = {}) => mat(name, map ? 0xffffff : color, { map, ...extra });
  const glassy = (op) => ({ roughness: 0.5, metalness: 0.1, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false });
  // the L
  tmat("steel", 0xb59a72, steelTex, { roughness: 0.75, metalness: 0.15 });
  mat("concrete", 0xa9a59c, { roughness: 0.95, metalness: 0 });
  mat("ties", 0x4a3b2e, { roughness: 0.95, metalness: 0 });
  mat("rail", 0x6d6a66, { roughness: 0.5, metalness: 0.2 });
  mat("insulator", 0x8a4a2a, { roughness: 0.6, metalness: 0 });
  mat("grating", 0x6a6a66, { roughness: 0.8, metalness: 0.2 });
  mat("pipe", 0xc9cbc8, { roughness: 0.6, metalness: 0.2 });   // galvanised railing
  // the station
  mat("platform", 0xb9b4aa, { roughness: 0.95, metalness: 0 });
  mat("edge", 0x3f6fb4, { roughness: 0.9, metalness: 0 });     // the blue strip at the platform edge (photos)
  mat("edgeLine", 0xf0f0ea, { roughness: 0.9, metalness: 0 });
  mat("white", 0xe6e8e6, { roughness: 0.6, metalness: 0.15 });  // white columns, trusses, beams
  mat("canopyRoof", 0x8c9296, { roughness: 0.6, metalness: 0.2 });
  mat("soffit", 0xc9cccb, { roughness: 0.7, metalness: 0.1 });
  mat("fascia", 0x9da3a6, { roughness: 0.6, metalness: 0.2 });
  mat("lightFix", 0xfff8e8, { roughness: 0.6, metalness: 0, emissive: 0xfff2d6, emissiveIntensity: 0.5 });
  mat("green", 0x24463a, { roughness: 0.6, metalness: 0.2 });   // dark-green steel: railings, frames
  tmat("mesh", 0x24463a, meshTex, hasDom ? { side: THREE.DoubleSide, alphaTest: 0.5, transparent: false, roughness: 0.7 } : { side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
  mat("glass", 0x8fa8b4, glassy(0.35));
  mat("glassRed", 0xc8362e, glassy(0.6));
  mat("glassYellow", 0xe8c23a, glassy(0.6));
  mat("glassGreen", 0x3fa656, glassy(0.6));
  mat("glassBlue", 0x2f62b8, glassy(0.6));
  mat("bench", 0x3a3c3e, { roughness: 0.6, metalness: 0.2 });
  tmat("sign", 0x151515, kedzieTex, { roughness: 0.6, metalness: 0 });
  tmat("liftBrick", 0x8a5a44, brickTex(0x8a5a44, "#b0a596", 3, 0.25), { roughness: 0.9, metalness: 0 });
  mat("step", 0x7d8186, { roughness: 0.8, metalness: 0.1 });
  // Hub32
  tmat("brick", 0xe9e5dc, longBrick, { roughness: 0.9, metalness: 0 });   // white brick
  tmat("metal", 0x716862, metalTex, { roughness: 0.65, metalness: 0.15 });                             // dark warm-grey ribbed metal
  mat("metalPlain", 0x5a524d, { roughness: 0.6, metalness: 0.2 });
  tmat("panel", 0xe6e4de, panelTex, { roughness: 0.85, metalness: 0 });
  tmat("window", 0x3e4c58, glassTex, { roughness: 0.5, metalness: 0.1 });
  mat("shopGlass", 0x9fb4bf, { ...glassy(0.28), side: THREE.FrontSide });
  mat("frame", 0x26282a, { roughness: 0.6, metalness: 0.2 });
  tmat("wood", 0xb98a5c, woodTex, { roughness: 0.8, metalness: 0 });
  mat("woodWall", 0xcfae84, { roughness: 0.85, metalness: 0, emissive: 0x6b4a26, emissiveIntensity: 0.35 });
  mat("soffitWarm", 0xd8bf98, { roughness: 0.9, metalness: 0, emissive: 0xa8875a, emissiveIntensity: 0.75 });
  mat("interior", 0xe8d9bd, { roughness: 0.95, metalness: 0, emissive: 0x9a7a4a, emissiveIntensity: 0.5 });
  mat("concreteWall", 0xc3c0b8, { roughness: 0.95, metalness: 0 });
  mat("coping", 0xcfcdc6, { roughness: 0.85, metalness: 0.05 });
  mat("roof", 0xb9b9b4, { roughness: 0.95, metalness: 0 });
  mat("equipment", 0xa7aaa8, { roughness: 0.7, metalness: 0.2 });
  // ground and planting
  tmat("paver", 0xc2b9ac, paverTex, { roughness: 0.95, metalness: 0 });
  tmat("walk", 0xc4c0b6, walkTex, { roughness: 0.95, metalness: 0 });
  mat("asphalt", 0x55565a, { roughness: 0.97, metalness: 0 });
  mat("paint", 0xeeeeea, { roughness: 0.9, metalness: 0 });
  mat("paintYellow", 0xe0b432, { roughness: 0.9, metalness: 0 });
  mat("greenLane", 0x4f9a5c, { roughness: 0.95, metalness: 0 });
  mat("grass", 0x6d7f45, { roughness: 1, metalness: 0 });
  const leafy = hasDom ? { alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, metalness: 0 } : { roughness: 1, metalness: 0 };
  tmat("leaf", 0x5f7f3c, leafTex(0x5f7f3c, 31), leafy); tmat("leafB", 0x7a8f45, leafTex(0x7a8f45, 32), leafy);
  // names the drawing code uses for looks shared with the station
  Object.assign(M, { letters: M.edgeLine, floor: M.platform, blind: M.soffit, columnSteel: M.wood, garageDoor: M.frame, yellow: M.paintYellow, soil: M.ties });

  const LB = {}, PB = {};
  const L = (m) => (LB[m] ??= T0());     // the line's frame (x = s, z = t)
  const P = (m) => (PB[m] ??= T0());     // plain local metres (x east, z south)
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  // Repeat one part: places are [x, y, z, rotY, scale]
  const dummy = new THREE.Object3D();
  const inst = (parent, name, m, T, places) => {
    if (!places.length) return;
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x, y, z); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "hub32-kedzie-" + name;
    parent.add(im);
    tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };

  // ---------------------------------------------------------------- 1. The elevated (line frame)
  const [S0, S1] = LINE_S;
  // cross girders framed flush with the track girders (not stacked under them), so trucks clear them: the user, 2026-12-08,
  // "the support structure is too low to the road ... trucks would hit it"; bottoms about 4.7 m (15.3 ft) over Lake St and
  // 4.5 m (14.8 ft) over Kedzie Ave (assumed: no posted clearance read)
  const GT = TIE - 0.18, GD = 1.2, CG_TOP = GT, CG_BOT = GT - 1.25;   // track girders' top, cross girders
  const SPAN_GD = 1.4, SPAN_CG_BOT = GT - 1.4;
  const girderI = (T, s0, s1, g, top, depth, fw) => {
    box(T, s0, s1, top - 0.03, top, g - fw, g + fw);
    box(T, s0, s1, top - depth + 0.03, top - 0.03, g - 0.012, g + 0.012);
    box(T, s0, s1, top - depth, top - depth + 0.03, g - fw, g + fw);
  };
  const outside = [[S0, SPAN[0]], [SPAN[1], S1]];
  const stiff = [], stiffSpan = [], brace = [], tiePl = [], insul = [];
  for (const sg of [-1, 1]) {
    const tc = sg * TRACK_T, t3 = tc - sg * 1.45;
    for (const g of [tc - 0.75, tc + 0.75]) {
      for (const [a, b] of outside) {
        girderI(L("steel"), a, b, g, GT, GD, 0.2);
        for (let s = a + 0.75; s < b; s += 1.52) stiff.push([s, 0, g]);
      }
      girderI(L("steel"), SPAN[0], SPAN[1], g, GT, SPAN_GD, 0.23);
      for (let s = SPAN[0] + 0.75; s < SPAN[1]; s += 1.52) if (s < SPAN[1] - 0.5) stiffSpan.push([s, 0, g]);
    }
    for (const [a, b] of outside) for (let s = a; s + 3.8 <= b; s += 3.8) brace.push([s, 0, tc]);
    for (let s = S0 + 0.3, i = 0; s < S1; s += 0.6, i++) { tiePl.push([s, 0, tc]); if (i % 5 === 2) insul.push([s, 0, t3]); }
    for (const r of [-0.75, 0.75]) {                                   // running rails: foot, web, head
      box(L("rail"), S0, S1, TIE, TIE + 0.02, tc + r - 0.075, tc + r + 0.075);
      box(L("rail"), S0, S1, TIE + 0.02, TIE + 0.13, tc + r - 0.01, tc + r + 0.01);
      box(L("rail"), S0, S1, TIE + 0.13, TIE + 0.17, tc + r - 0.036, tc + r + 0.036);
    }
    box(L("rail"), S0, S1, TIE + 0.09, TIE + 0.21, t3 - 0.04, t3 + 0.04);           // third rail
    // walkway and pipe railing outside the station
    for (const [a, b] of [[S0, PLAT_S[0]], [PLAT_S[1], S1]]) {
      box(L("grating"), a, b, TIE - 0.06, TIE - 0.02, sg * 4.45, sg * 5.25);
      for (const y of [0.55, 1.05]) box(L("pipe"), a, b, TIE + y - 0.025, TIE + y + 0.025, sg * 5.3 - 0.025, sg * 5.3 + 0.025);
    }
  }
  inst(lineG, "stiffeners", "steel", part((T) => box(T, -0.01, 0.01, GT - GD + 0.02, GT - 0.04, -0.17, 0.17)), stiff);
  inst(lineG, "stiffeners-span", "steel", part((T) => box(T, -0.012, 0.012, GT - SPAN_GD + 0.02, GT - 0.04, -0.2, 0.2)), stiffSpan);
  inst(lineG, "bracing", "steel", part((T) => {
    beam(T, [0.1, GT - GD + 0.1, -0.75], [3.7, GT - GD + 0.1, 0.75], 0.09);
    beam(T, [0.1, GT - GD + 0.1, 0.75], [3.7, GT - GD + 0.1, -0.75], 0.09);
  }), brace);
  inst(lineG, "ties", "ties", part((T) => box(T, -0.115, 0.115, TIE - 0.18, TIE, -1.55, 1.55)), tiePl);
  inst(lineG, "insulators", "insulator", part((T) => box(T, -0.07, 0.07, TIE, TIE + 0.09, -0.07, 0.07)), insul);
  const wpost = [];
  for (const sg of [-1, 1]) for (const [a, b] of [[S0, PLAT_S[0]], [PLAT_S[1], S1]]) for (let s = a + 1; s < b; s += 2) wpost.push([s, TIE - 0.02, sg * 5.3]);
  inst(lineG, "walkway-posts", "pipe", part((T) => box(T, -0.025, 0.025, 0, 1.08, -0.025, 0.025)), wpost);

  // Bents: H columns on pedestals, knee braces, a plate cross girder; in the station, carried out under the platforms
  const bentPart = ({ cgBot, cgTop, ch, station }) => part((T) => {
    const ext = station ? PLAT_OUT + 0.1 : 6.3;
    for (const t of [-5.6, 5.6]) {
      const sg = Math.sign(t), fl = ch < 0.3 ? 0.03 : 0.04;
      box(T, -ch, -ch + fl, 0.5, cgBot, t - ch, t + ch);
      box(T, ch - fl, ch, 0.5, cgBot, t - ch, t + ch);
      box(T, -ch + fl, ch - fl, 0.5, cgBot, t - 0.012, t + 0.012);
      box(T, -ch - 0.12, ch + 0.12, cgBot - 0.05, cgBot, t - ch - 0.12, t + ch + 0.12);
      beam(T, [0, cgBot - 1.2, t - sg * ch], [0, cgBot, t - sg * 1.6], 0.16);
      if (station) {
        beam(T, [0, cgBot - 1.0, t + sg * ch], [0, cgBot, sg * (PLAT_OUT - 0.2)], 0.16);
        for (const tp of [5.0, 8.6]) box(T, -0.12, 0.12, cgTop, PLAT - 0.65, sg * tp - 0.12, sg * tp + 0.12);
      }
    }
    box(T, -0.18, 0.18, cgTop - 0.05, cgTop - 0.02, -ext, ext);
    box(T, -0.012, 0.012, cgBot + 0.03, cgTop - 0.03, -ext, ext);
    box(T, -0.18, 0.18, cgBot, cgBot + 0.03, -ext, ext);
  });
  const bents = [], stBents = [];
  const bentAt = [];
  for (let k = 1; SPAN[1] + k * BENT <= S1; k++) bentAt.push(SPAN[1] + k * BENT);
  for (let k = 1; SPAN[0] - k * BENT >= S0; k++) bentAt.push(SPAN[0] - k * BENT);
  for (const s of bentAt) (s > PLAT_S[0] - 1 && s < PLAT_S[1] + 1 ? stBents : bents).push([s, 0, 0]);
  inst(lineG, "bents", "steel", bentPart({ cgBot: CG_BOT, cgTop: CG_TOP, ch: 0.225, station: false }), bents);
  inst(lineG, "bents-station", "steel", bentPart({ cgBot: CG_BOT, cgTop: CG_TOP, ch: 0.225, station: true }), stBents);
  inst(lineG, "bents-span", "steel", bentPart({ cgBot: SPAN_CG_BOT, cgTop: CG_TOP, ch: 0.35, station: true }), SPAN.map((s) => [s, 0, 0]));
  inst(lineG, "pedestals", "concrete", part((T) => { for (const t of [-5.6, 5.6]) box(T, -0.45, 0.45, 0, 0.5, t - 0.45, t + 0.45); }),
    [...bents, ...stBents, ...SPAN.map((s) => [s, 0, 0])]);

  // ---------------------------------------------------------------- 2. The station (line frame)
  const r = rng(32);
  const houseGap = (a, b, gaps) => {           // split [a, b] around gaps [[g0, g1], ...]
    let out = [[a, b]];
    for (const [g0, g1] of gaps) out = out.flatMap(([p, q]) => [[p, Math.min(q, g0)], [Math.max(p, g1), q]]).filter(([p, q]) => q - p > 0.2);
    return out;
  };
  const RAIL_GAPS = { "-1": [[HOUSE_S[0] - 0.2, HOUSE_S[1] + 0.2], [-16, 0.5], [38.2, 40.2]], 1: [[HOUSE_S[0] - 0.2, HOUSE_S[1] + 0.2], [-16, 0.5], [19.8, 54.4], [-33.5, -31.5]] };
  const colPl = [], lightPl = [], signPl = [], wbPl = [], benchPl = [], binPl = [], lampPl = [], railPl = [];
  for (const sg of [-1, 1]) {
    const tin = sg * PLAT_IN, tout = sg * PLAT_OUT, tc = sg * (PLAT_IN + PLAT_OUT) / 2;
    // deck, stringers, edge strip
    box(L("platform"), PLAT_S[0], PLAT_S[1], PLAT - 0.35, PLAT, tin, tout);
    box(L("platform"), PLAT_S[0], PLAT_S[1], PLAT - 0.75, PLAT - 0.35, tin, tin + sg * 0.15);
    for (const tp of [5.0, 8.6]) box(L("steel"), PLAT_S[0], PLAT_S[1], PLAT - 0.65, PLAT - 0.35, sg * tp - 0.15, sg * tp + 0.15);
    box(L("edge"), PLAT_S[0], PLAT_S[1], PLAT, PLAT + 0.012, tin + sg * 0.1, tin + sg * 0.7);
    box(L("edgeLine"), PLAT_S[0], PLAT_S[1], PLAT, PLAT + 0.012, tin, tin + sg * 0.1);
    for (const s of [PLAT_S[0] + 0.5, PLAT_S[1] - 0.5]) for (const tp of [5.0, 8.6]) box(L("steel"), s - 0.15, s + 0.15, 0, PLAT - 0.65, sg * tp - 0.15, sg * tp + 0.15);
    // outer railing: dark-green posts and rails, mesh panels (photos 5, 6)
    for (const [a, b] of houseGap(PLAT_S[0], PLAT_S[1], RAIL_GAPS[sg])) {
      for (let s = a + 0.05; s < b; s += 1.9) railPl.push([s, PLAT, tout - sg * 0.05]);
      for (const y of [0.1, 1.05]) box(L("green"), a, b, PLAT + y, PLAT + y + 0.06, tout - sg * 0.1, tout);
      quad(L("mesh"), [a, PLAT + 0.16, tout - sg * 0.05], [b, PLAT + 0.16, tout - sg * 0.05], [b, PLAT + 1.05, tout - sg * 0.05], [a, PLAT + 1.05, tout - sg * 0.05], [0, 0, sg]);
    }
    for (const s of PLAT_S) {                                       // end fences
      box(L("green"), s - 0.03, s + 0.03, PLAT + 1.05, PLAT + 1.11, tin + sg * 0.8, tout);
      quad(L("mesh"), [s, PLAT + 0.1, tin + sg * 0.8], [s, PLAT + 0.1, tout - sg * 0.15], [s, PLAT + 1.05, tout - sg * 0.15], [s, PLAT + 1.05, tin + sg * 0.8], [1, 0, 0]);
    }
    // canopies: columns on the platform's middle, transverse beams, a butterfly deck, deep fascias, strip lights
    const tA = sg * (PLAT_IN - 0.3), tB = sg * (PLAT_OUT + 0.3);
    for (const [s0, s1] of [[CANOPY_S[0], HOUSE_S[0]], [HOUSE_S[1], CANOPY_S[1]]]) {
      for (let s = s0 + 1.9; s < s1; s += 7.6) colPl.push([s, 0, tc]);
      for (let s = s0 + 1.9; s < s1; s += 3.8) for (const d of [-1.2, 1.2]) lightPl.push([s, 0, tc + d]);
      for (let s = s0 + 5.7; s < s1 - 1; s += 15.2) signPl.push([s, CANOPY - 1.25, tc, sg > 0 ? 0 : Math.PI]);
      const yE = CANOPY, yC = CANOPY - 0.22;
      for (const [te, top] of [[tA, [0, 1, 0]], [tB, [0, 1, 0]]]) {
        quad(L("canopyRoof"), [s0, yE, te], [s1, yE, te], [s1, yC, tc], [s0, yC, tc], top);
        quad(L("soffit"), [s0, yE - 0.12, te], [s1, yE - 0.12, te], [s1, yC - 0.12, tc], [s0, yC - 0.12, tc], [0, -1, 0]);
        box(L("fascia"), s0, s1, CANOPY - 0.5, CANOPY + 0.05, te, te - sg * 0.08 * Math.sign(te - tc) * sg);
      }
      for (const s of [s0, s1]) box(L("fascia"), s - 0.04, s + 0.04, CANOPY - 0.5, CANOPY + 0.05, tA, tB);
      for (const d of [-1.6, 0, 1.6]) box(L("white"), s0, s1, CANOPY - 0.55, CANOPY - 0.35, tc + d - 0.07, tc + d + 0.07);
    }
    // windbreaks (glass, green frames) with benches, between canopy columns; benches and bins elsewhere
    for (const s of [-26.3, 32.9, 48.1]) { wbPl.push([s, PLAT, sg * 7.85, sg > 0 ? 0 : Math.PI]); benchPl.push([s, PLAT, sg * 7.95, sg > 0 ? 0 : Math.PI]); }
    for (const s of [-18.7, 25.3, 40.5]) benchPl.push([s, PLAT, sg * 8.3, sg > 0 ? 0 : Math.PI]);
    for (const s of [-22.5 + 1.2, 21.5 + 1.2, 44.3 + 1.2, 59, -45]) binPl.push([s, PLAT, sg * 8.4]);
    for (const s of [-54, -45.5, 60, 67.6]) lampPl.push([s, PLAT, sg * 8.55, sg > 0 ? 0 : Math.PI]);
  }
  inst(lineG, "canopy-columns", "white", part((T) => { box(T, -0.15, 0.15, PLAT, CANOPY - 0.55, -0.15, 0.15); box(T, -0.25, 0.25, PLAT, PLAT + 0.04, -0.25, 0.25); }), colPl);
  inst(lineG, "canopy-beams", "white", part((T) => {
    box(T, -0.1, 0.1, CANOPY - 0.8, CANOPY - 0.3, -0.6, 0.6);
    for (const d of [-1, 1]) beam(T, [0, CANOPY - 0.55, d * 0.6], [0, CANOPY - 0.3, d * 2.75], 0.2, 0.2);
  }), colPl);
  inst(lineG, "canopy-lights", "lightFix", part((T) => box(T, -0.6, 0.6, CANOPY - 0.66, CANOPY - 0.56, -0.12, 0.12)), lightPl);
  inst(lineG, "rail-posts", "green", part((T) => box(T, -0.035, 0.035, 0, 1.11, -0.035, 0.035)), railPl);
  const signPart = (Tf, Ts, W, H) => {        // a double-sided sign on hangers, facing +z (and -z)
    box(Tf, -W / 2 - 0.05, W / 2 + 0.05, -H / 2 - 0.05, H / 2 + 0.05, -0.015, 0.015);
    for (const x of [-W / 3, W / 3]) box(Tf, x - 0.02, x + 0.02, H / 2, 0.75, -0.02, 0.02);
    quad(Ts, [-W / 2, -H / 2, 0.035], [W / 2, -H / 2, 0.035], [W / 2, H / 2, 0.035], [-W / 2, H / 2, 0.035], [0, 0, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad(Ts, [W / 2, -H / 2, -0.035], [-W / 2, -H / 2, -0.035], [-W / 2, H / 2, -0.035], [W / 2, H / 2, -0.035], [0, 0, -1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  };
  { const Tf = T0(), Ts = T0(); signPart(Tf, Ts, 2.4, 0.6); inst(lineG, "sign-frames", "frame", Tf, signPl); inst(lineG, "signs", "sign", Ts, signPl); }
  inst(lineG, "windbreak-glass", "glass", part((T) => {
    quad(T, [-1.8, 0.15, 0.65], [1.8, 0.15, 0.65], [1.8, 2.2, 0.65], [-1.8, 2.2, 0.65], [0, 0, -1]);
    for (const x of [-1.8, 1.8]) quad(T, [x, 0.15, -0.65], [x, 0.15, 0.65], [x, 2.2, 0.65], [x, 2.2, -0.65], [1, 0, 0]);
  }), wbPl);
  inst(lineG, "windbreak-frames", "green", part((T) => {
    for (const x of [-1.8, 1.8]) for (const z of [-0.65, 0.65]) box(T, x - 0.04, x + 0.04, 0, 2.3, z - 0.04, z + 0.04);
    box(T, -1.84, 1.84, 2.22, 2.3, 0.61, 0.69);
    for (const x of [-1.8, 1.8]) box(T, x - 0.04, x + 0.04, 2.22, 2.3, -0.65, 0.65);
  }), wbPl);
  inst(lineG, "benches", "bench", part((T) => {
    box(T, -0.9, 0.9, 0.42, 0.47, -0.22, 0.2); box(T, -0.9, 0.9, 0.47, 0.9, 0.2, 0.25);
    for (const x of [-0.8, 0.8]) box(T, x - 0.03, x + 0.03, 0, 0.42, -0.2, 0.2);
  }), benchPl);
  inst(lineG, "bins", "bench", part((T) => { box(T, -0.25, 0.25, 0, 0.95, -0.25, 0.25); box(T, -0.28, 0.28, 0.95, 1.0, -0.28, 0.28); }), binPl);
  inst(lineG, "lamp-posts", "green", part((T) => { box(T, -0.06, 0.06, 0, 3.8, -0.06, 0.06); box(T, -0.04, 0.04, 3.7, 3.78, -1.0, 0); }), lampPl);
  inst(lineG, "lamp-heads", "lightFix", part((T) => box(T, -0.18, 0.18, 3.55, 3.7, -1.15, -0.75)), lampPl);

  // The station house over Kedzie Ave: a shallow vault on white tube trusses; coloured glass walls at platform level
  const HT = PLAT_OUT + 1.2, ySpring = 12.1, yTop = ROOF;   // a shallow arch, 0.4 m of rise (the user, 2026-12-08)
  const topY = (t) => ySpring + (yTop - ySpring) * (1 - (t / HT) ** 2);
  const botY = (t) => 11.3 + 0.3 * (1 - (t / HT) ** 2);
  const ribs = [];
  for (let s = HOUSE_S[0]; s <= HOUSE_S[1] + 0.01; s += (HOUSE_S[1] - HOUSE_S[0]) / 4) ribs.push([s, 0, 0]);
  inst(lineG, "house-trusses", "white", part((T) => {
    const N = 12;
    for (let i = 0; i < N; i++) {
      const t0 = -HT + (2 * HT * i) / N, t1 = -HT + (2 * HT * (i + 1)) / N;
      beam(T, [0, topY(t0), t0], [0, topY(t1), t1], 0.16);
      beam(T, [0, botY(t0), t0], [0, botY(t1), t1], 0.12);
      beam(T, [0, i % 2 ? topY(t0) : botY(t0), t0], [0, i % 2 ? botY(t1) : topY(t1), t1], 0.08);
    }
  }), ribs);
  {
    const N = 16;
    for (let i = 0; i < N; i++) {
      const t0 = -HT + (2 * HT * i) / N, t1 = -HT + (2 * HT * (i + 1)) / N;
      if (Math.max(Math.abs(t0), Math.abs(t1)) < PLAT_IN - 0.3 || t0 * t1 < 0) continue;   // open over the tracks (the user, 2026-12-08)
      quad(L("canopyRoof"), [HOUSE_S[0] - 0.3, topY(t0) + 0.1, t0], [HOUSE_S[1] + 0.3, topY(t0) + 0.1, t0], [HOUSE_S[1] + 0.3, topY(t1) + 0.1, t1], [HOUSE_S[0] - 0.3, topY(t1) + 0.1, t1], [0, 1, 0]);
      quad(L("soffit"), [HOUSE_S[0] - 0.3, topY(t0) + 0.06, t0], [HOUSE_S[1] + 0.3, topY(t0) + 0.06, t0], [HOUSE_S[1] + 0.3, topY(t1) + 0.06, t1], [HOUSE_S[0] - 0.3, topY(t1) + 0.06, t1], [0, -1, 0]);
    }
    for (const sg of [-1, 1]) {
      box(L("white"), HOUSE_S[0] - 0.3, HOUSE_S[1] + 0.3, ySpring - 0.4, ySpring + 0.15, sg * HT - 0.12, sg * HT + 0.12);        // edge beams
      box(L("white"), HOUSE_S[0], HOUSE_S[1], 10.95, 11.15, sg * (PLAT_OUT - 0.1) - 0.1, sg * (PLAT_OUT - 0.1) + 0.1);
      for (let s = HOUSE_S[0]; s <= HOUSE_S[1] + 0.01; s += (HOUSE_S[1] - HOUSE_S[0]) / 4) {                                                                  // tube columns
        box(L("white"), s - 0.14, s + 0.14, PLAT, botY(sg * (PLAT_OUT - 0.1)), sg * (PLAT_OUT - 0.1) - 0.14, sg * (PLAT_OUT - 0.1) + 0.14);
        beam(L("white"), [s, 11.0, sg * (PLAT_OUT - 0.1)], [s, ySpring - 0.2, sg * HT], 0.12);
      }
      // coloured glass walls on the outer sides, open where the stair meets the platform
      const tw = sg * (PLAT_OUT - 0.05), cols = ["glassRed", "glassYellow", "glassGreen", "glassBlue", "glass", "glass"];
      const rows = [PLAT + 0.1, 8.6, 9.8, 10.95];
      for (const [a, b] of houseGap(HOUSE_S[0] + 0.15, HOUSE_S[1] - 0.15, sg > 0 ? [[4.2, 13.2]] : [])) {
        const n = Math.max(1, Math.round((b - a) / 1.3)), w = (b - a) / n;
        for (let i = 0; i <= n; i++) box(L("white"), a + i * w - 0.04, a + i * w + 0.04, PLAT, 10.95, tw - 0.04, tw + 0.04);
        for (const y of rows) box(L("white"), a, b, y - 0.04, y + 0.04, tw - 0.04, tw + 0.04);
        for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
          const m = j < 2 ? cols[Math.floor(r() * cols.length)] : "glass";
          quad(L(m), [a + i * w, rows[j], tw], [a + (i + 1) * w, rows[j], tw], [a + (i + 1) * w, rows[j + 1], tw], [a + i * w, rows[j + 1], tw], [0, 0, sg]);
        }
      }
    }
  }
  // Lifts: two from the platforms up to the bridge over the tracks (west of Kedzie), one from the street to the station
  // house (south side, east of Kedzie). Places from OpenStreetMap; tops from the 2022 LiDAR.
  const lift = (s0, s1, t0, t1, y0, top, doorY, doorSide) => {
    box(L("liftBrick"), s0, s1, y0, top - 0.6, t0, t1);
    box(L("green"), s0 - 0.1, s1 + 0.1, top - 0.6, top, t0 - 0.1, t1 + 0.1);
    const x = doorSide > 0 ? s1 + 0.02 : s0 - 0.02, tm = (t0 + t1) / 2, n = [doorSide, 0, 0];
    for (const y of doorY) quad(L("frame"), [x, y, tm - 0.6], [x, y, tm + 0.6], [x, y + 2.2, tm + 0.6], [x, y + 2.2, tm - 0.6], n);
    const ts = Math.abs(t1) > Math.abs(t0) ? t1 : t0, sg = Math.sign(ts), z = ts + sg * 0.02, sm = (s0 + s1) / 2;
    quad(L("glass"), [sm - 0.5, y0 + 1, z], [sm + 0.5, y0 + 1, z], [sm + 0.5, top - 1.2, z], [sm - 0.5, top - 1.2, z], [0, 0, sg]);
  };
  lift(-15.6, -13.05, 7.9, 11, PLAT - 0.7, LIFT, [PLAT], -1); lift(-15.6, -13.05, -11, -7.9, PLAT - 0.7, LIFT, [PLAT], -1);
  lift(19.9, 23.1, 8.95, 11.9, 0, LIFT_STREET, [0.15, PLAT], -1);

  // A covered stair: a runs down it, b across; at(a, b) gives [x, z]. Glass sides on dark-green steel, a grey roof.
  const stair = (B, at, yTop, flights, { w = 2.4, top = 1.2, mid = 1.5, tread = 0.28, rise, foot = 0 }) => {
    const bx = (m, a0, a1, y0, y1, b0, b1) => { const [p, q] = [at(a0, b0), at(a1, b1)]; box(B(m), p[0], q[0], y0, y1, p[1], q[1]); };
    const V = (a, b, y) => { const [x, z] = at(a, b); return [x, y, z]; }, hb = w / 2, [ox, oz] = at(0, 0), [px, pz] = at(0, 1), nb = [px - ox, 0, pz - oz];
    let a = 0, y = yTop; const segs = [], legs = [];
    const flat = (l) => { segs.push([a, y, a + l, y]); bx("platform", a, a + l, y - 0.3, y, -hb, hb); a += l; };
    if (top) flat(top);
    flights.forEach((n, i) => {
      const a0 = a, y0 = y;
      for (let k = 0; k < n; k++) { y -= rise; bx("step", a, a + tread, y - 0.2, y, -hb, hb); a += tread; }
      segs.push([a0, y0, a, y]); if (i + 1 < flights.length) { legs.push([a + 0.1, y], [a + mid - 0.1, y]); flat(mid); }
    });
    if (foot) segs.push([a, y, a + foot, y]);
    for (const [la, ly] of legs) for (const b of [-hb - 0.1, hb + 0.1]) if (ly - 0.3 > 0.5 && yTop < 8) bx("green", la - 0.1, la + 0.1, 0, ly - 0.3, b - 0.1, b + 0.1);
    for (const [a0, y0, a1, y1] of segs) {
      const k = Math.max(1, Math.round((a1 - a0) / 1.6)), open = foot && a0 >= a - 0.01;
      for (const b of [-hb - 0.1, hb + 0.1]) {
        if (!open) beam(B("green"), V(a0, b, y0 - 0.25), V(a1, b, y1 - 0.25), 0.12, 0.4);                                   // stringer
        beam(B("green"), V(a0, b, y0 + 2.6), V(a1, b, y1 + 2.6), 0.12, 0.15);                                              // eave
        if (!open) {
          beam(B("green"), V(a0, b, y0 + 1.05), V(a1, b, y1 + 1.05), 0.07, 0.07);                                          // rail
          quad(B("glass"), V(a0, b, y0), V(a1, b, y1), V(a1, b, y1 + 2.5), V(a0, b, y0 + 2.5), nb.map((v) => v * Math.sign(b)));
        }
        for (let i = 0; i <= k; i++) { const p = a0 + (a1 - a0) * i / k, yy = y0 + (y1 - y0) * i / k; bx("green", p - 0.04, p + 0.04, yy - 0.05, yy + 2.6, b - 0.04, b + 0.04); }
      }
      quad(B("canopyRoof"), V(a0, -hb - 0.25, y0 + 2.75), V(a1, -hb - 0.25, y1 + 2.75), V(a1, hb + 0.25, y1 + 2.75), V(a0, hb + 0.25, y0 + 2.75), [0, 1, 0]);
      quad(B("soffit"), V(a0, -hb - 0.25, y0 + 2.69), V(a1, -hb - 0.25, y1 + 2.69), V(a1, hb + 0.25, y1 + 2.69), V(a0, hb + 0.25, y0 + 2.69), [0, -1, 0]);
    }
    return a;
  };
  // the two street stairs, at Kedzie's curbs, down to the south from the station house (42 steps each)
  for (const x of STAIR_X) { const z0 = (MEZZ_T[1] + x * SA) / CA; stair(P, (a, b) => [x + b, z0 + a], PLAT, [21, 21], { rise: (PLAT - 0.18) / 42, foot: 1.9 }); }
  // platform to bridge (27 steps), and the two exit stairs from the platforms' outer ends to Lake St's sidewalks
  for (const sg of [-1, 1]) {
    stair(L, (a, b) => [BRIDGE_S[1] + a, sg * 10.1 + b], BRIDGE, [14, 13], { w: 1.5, top: 0.2, mid: 1.2, rise: (BRIDGE - PLAT - 0.03) / 27 });
    const s0 = sg > 0 ? -32.5 : 39.2;
    box(L("platform"), s0 - 1, s0 + 0.2, PLAT - 0.3, PLAT, sg * PLAT_OUT, sg * 9.72);
    stair(L, (a, b) => [s0 - a, sg * 10.42 + b], PLAT, [21, 21], { w: 1.4, top: 1.0, mid: 1.4, rise: (PLAT - 0.18) / 42 });
    // the platform widens beside the bridge, on posts at the curb
    box(L("platform"), -16, 0.5, PLAT - 0.35, PLAT, sg * PLAT_OUT, sg * 11.15); box(L("steel"), -16, 0.5, PLAT - 0.65, PLAT - 0.35, sg * 10.7, sg * 11);
    for (const s of [-15.7, -8, 0.2]) box(L("steel"), s - 0.13, s + 0.13, 0, PLAT - 0.65, sg * 10.72, sg * 10.98);
    for (const y of [0.1, 1.05]) box(L("green"), -13, 0.5, PLAT + y, PLAT + y + 0.06, sg * 11.05, sg * 11.12);
    quad(L("mesh"), [-13, PLAT + 0.16, sg * 11.08], [0.5, PLAT + 0.16, sg * 11.08], [0.5, PLAT + 1.05, sg * 11.08], [-13, PLAT + 1.05, sg * 11.08], [0, 0, sg]);
  }
  // the bridge over the tracks (roof 15.7 m, measured): white tube trusses, glass, a flat grey roof
  {
    const [a, b] = BRIDGE_S, T = 11.1, y0 = BRIDGE, y1 = BRIDGE_TOP;
    box(L("platform"), a, b, y0 - 0.25, y0, -T, T); for (const s of [a + 0.1, b - 0.1]) box(L("white"), s - 0.1, s + 0.1, y0 - 0.6, y0 - 0.25, -T, T);
    box(L("canopyRoof"), a - 0.2, b + 0.2, y1 - 0.12, y1, -T - 0.2, T + 0.2); box(L("soffit"), a - 0.15, b + 0.15, y1 - 0.2, y1 - 0.13, -T - 0.15, T + 0.15);
    const N = 8;
    for (const [s, n] of [[a, -1], [b, 1]]) {
      for (const [p, q] of n > 0 ? [[-9.2, 9.2]] : [[-7.8, 7.8]]) quad(L("glass"), [s, y0, p], [s, y0, q], [s, y1 - 0.2, q], [s, y1 - 0.2, p], [n, 0, 0]);
      for (let i = 0; i <= N; i++) {
        const t = -T + 2 * T * i / N; box(L("white"), s - 0.08, s + 0.08, y0, y1 - 0.2, t - 0.08, t + 0.08);
        if (i < N && i > 0 && i < N - 1) beam(L("white"), [s, i % 2 ? y0 + 0.1 : y1 - 0.3, t], [s, i % 2 ? y1 - 0.3 : y0 + 0.1, t + 2 * T / N], 0.09);
      }
      for (const y of [y0 + 1.1, y1 - 0.3]) box(L("white"), s - 0.06, s + 0.06, y - 0.06, y + 0.06, -T, T);
    }
    for (const sg of [-1, 1]) quad(L("glass"), [a, y0, sg * T], [b, y0, sg * T], [b, y1 - 0.2, sg * T], [a, y1 - 0.2, sg * T], [0, 0, sg]);
    for (const sg of [-1, 1]) for (const s of [a + 0.15, b - 0.15]) box(L("white"), s - 0.12, s + 0.12, PLAT, y0 - 0.25, sg * 9.05 - 0.12, sg * 9.05 + 0.12);
  }
  // the station house on Kedzie's south side: over the street between the two stairs, at the platform's level (roof 10.9 m, measured)
  {
    const [a, b] = MEZZ_S, [t0, t1] = MEZZ_T, y1 = MEZZ_TOP;
    box(L("platform"), HOUSE_S[0], b, PLAT - 0.35, PLAT, PLAT_OUT, t0); box(L("platform"), a, b, PLAT - 0.35, PLAT, t0, t1);
    for (const t of [t0 + 0.2, (t0 + t1) / 2, t1 - 0.2]) box(L("steel"), a, b, PLAT - 1.05, PLAT - 0.35, t - 0.12, t + 0.12);
    for (const s of [a + 0.3, b - 0.3]) { box(L("steel"), s - 0.12, s + 0.12, PLAT - 1.05, PLAT - 0.35, t0 + 0.32, t1 - 0.32); for (const t of [t0 + 1.2, t1 - 0.3]) { box(L("steel"), s - 0.16, s + 0.16, 0, PLAT - 1.05, t - 0.16, t + 0.16); box(L("concrete"), s - 0.35, s + 0.35, 0, 0.45, t - 0.35, t + 0.35); } }
    box(L("canopyRoof"), a - 0.35, b + 0.35, y1, y1 + 0.12, t0 + 0.25, t1 + 0.35); box(L("fascia"), a - 0.35, b + 0.35, y1 - 0.4, y1 - 0.01, t0 + 0.25, t1 + 0.35);
    const cols = ["glassRed", "glassYellow", "glassGreen", "glassBlue", "glass", "glass"], rows = [PLAT + 0.1, 8.6, 9.8, y1 - 0.42];
    const gw = (p, q, n) => {                                                                     // the same glass wall as beside the platforms
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.max(1, Math.round(len / 1.3)), at = (i) => [p[0] + (q[0] - p[0]) * i / k, p[1] + (q[1] - p[1]) * i / k];
      for (let i = 0; i <= k; i++) { const [s, t] = at(i); box(L("white"), s - 0.04, s + 0.04, PLAT, y1 - 0.4, t - 0.04, t + 0.04); }
      for (const y of rows) box(L("white"), Math.min(p[0], q[0]) - 0.03, Math.max(p[0], q[0]) + 0.03, y - 0.04, y + 0.04, Math.min(p[1], q[1]) - 0.03, Math.max(p[1], q[1]) + 0.03);
      for (let i = 0; i < k; i++) for (let j = 0; j < 3; j++) { const [s0, z0] = at(i), [s1, z1] = at(i + 1); quad(L(j < 2 ? cols[Math.floor(r() * cols.length)] : "glass"), [s0, rows[j], z0], [s1, rows[j], z1], [s1, rows[j + 1], z1], [s0, rows[j + 1], z0], n); }
    };
    const ss = STAIR_X.map((x) => x * CA + (MEZZ_T[1] + x * SA) / CA * SA);
    gw([Math.max(a, ss[0] + 1.35), t1 - 0.05], [ss[1] - 1.35, t1 - 0.05], [0, 0, 1]);
    gw([a + 0.05, t0 + 0.3], [a + 0.05, t1 - 0.05], [-1, 0, 0]); gw([b - 0.05, t0 + 1.9], [b - 0.05, t1 - 0.05], [1, 0, 0]);
    box(L("platform"), b, 19.9, PLAT - 0.35, PLAT, PLAT_OUT, 11.8); box(L("canopyRoof"), b + 0.35, 19.85, 10.4, 10.52, PLAT_OUT + 0.35, 11.9);                    // the link to the street lift
    quad(L("glass"), [b, PLAT, 11.75], [19.9, PLAT, 11.75], [19.9, 10.3, 11.75], [b, 10.3, 11.75], [0, 0, 1]); for (const s of [b + 0.2, 18, 19.7]) box(L("white"), s - 0.06, s + 0.06, PLAT, 10.4, 11.69, 11.81);
    // the long low room beside the south platform, east of the lift (roof 10.4 m, measured)
    box(L("fascia"), 23.2, 54.2, PLAT - 0.35, 10.3, PLAT_OUT + 0.36, 11.1); box(L("canopyRoof"), 23.12, 54.3, 10.3, 10.42, PLAT_OUT + 0.36, 11.2);
    for (let s = 25; s < 54; s += 7) box(L("steel"), s - 0.13, s + 0.13, 0, PLAT - 0.35, 10.6, 10.86);
    // a name sign over each street stair's foot
    for (const x of STAIR_X) {
      const zf = (MEZZ_T[1] + x * SA) / CA + 1.2 + 42 * 0.28 + 1.5 + 1.9;
      box(P("green"), x - 1.35, x + 1.35, 2.62, 3.2, zf - 0.08, zf + 0.02);
      quad(P("sign"), [x - 1.1, 2.66, zf + 0.04], [x + 1.1, 2.66, zf + 0.04], [x + 1.1, 3.16, zf + 0.04], [x - 1.1, 3.16, zf + 0.04], [0, 0, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    }
  }

  // ---------------------------------------------------------------- 3. Hub32 (proposed; its own frame, in feet)
  // u runs north from the building's south face, d west from its east face; y in feet too. Every number is read off the
  // drawings filed with the zoning ordinance (sheets A0.00, A3.31, A3.41, A3.60, A4.00, A4.01).
  const HB = {}, H = (m) => (HB[m] ??= T0());
  const FT = 0.3048;
  const face = (side, at) => {                 // a wall plane: p along it (u or d, feet), y feet, w metres outward
    const n = { E: [1, 0, 0], W: [-1, 0, 0], N: [0, 0, -1], S: [0, 0, 1] }[side];
    const pt = side === "E" || side === "W" ? (p, y, w = 0) => [-at * FT + n[0] * w, y * FT, -p * FT] : (p, y, w = 0) => [-p * FT, y * FT, -at * FT + n[2] * w];
    const al = side === "E" || side === "W" ? [0, 0, -1] : [-1, 0, 0];           // the way p grows
    return { n, pt, al, side, at };
  };
  const neg = (v) => v.map((x) => -x);
  const fq = (m, f, p0, p1, y0, y1, w = 0, uvs) => quad(H(m), f.pt(p0, y0, w), f.pt(p1, y0, w), f.pt(p1, y1, w), f.pt(p0, y1, w), f.n, uvs);
  const fb = (m, f, p0, p1, y0, y1, w0, w1) => { const a = f.pt(p0, y0, w0), b = f.pt(p1, y1, w1); box(H(m), a[0], b[0], a[1], b[1], a[2], b[2]); };
  const hbox = (m, u0, u1, d0, d1, y0, y1) => box(H(m), -d0 * FT, -d1 * FT, y0 * FT, y1 * FT, -u0 * FT, -u1 * FT);
  const flatq = (m, u0, u1, d0, d1, y, up = 1) => quad(H(m), [-d0 * FT, y * FT, -u0 * FT], [-d1 * FT, y * FT, -u0 * FT], [-d1 * FT, y * FT, -u1 * FT], [-d0 * FT, y * FT, -u1 * FT], [0, up, 0]);
  const wr = rng(136);
  // one window: reveals cut into the wall, a dark frame with the low meeting rail, glass; some have a blind half down
  const windowAt = (m, f, a, b, y0, y1) => {
    const D = 0.2, up = [0, 1, 0];
    quad(H(m), f.pt(a, y1), f.pt(b, y1), f.pt(b, y1, -D), f.pt(a, y1, -D), neg(up));
    quad(H("coping"), f.pt(a, y0), f.pt(b, y0), f.pt(b, y0, -D), f.pt(a, y0, -D), up);
    quad(H(m), f.pt(a, y0), f.pt(a, y1), f.pt(a, y1, -D), f.pt(a, y0, -D), f.al);
    quad(H(m), f.pt(b, y0), f.pt(b, y1), f.pt(b, y1, -D), f.pt(b, y0, -D), neg(f.al));
    fq("window", f, a, b, y0, y1, -D, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    const k = 0.2, w0 = -D, w1 = -D + 0.07;
    fb("frame", f, a, b, y0, y0 + k, w0, w1); fb("frame", f, a, b, y1 - k, y1, w0, w1);
    fb("frame", f, a, a + k, y0 + k, y1 - k, w0, w1); fb("frame", f, b - k, b, y0 + k, y1 - k, w0, w1);
    fb("frame", f, a + k, b - k, y0 + 3.35, y0 + 3.35 + k, w0, w1);
    if (wr() < 0.3) fq("blind", f, a + k, b - k, y1 - k - 1.2 - wr() * 2.2, y1 - k, -D + 0.015);
  };
  // a wall with its windows cut out; windows of one floor share their sill and head
  const wall = (m, f, p0, p1, y0, y1, wins = []) => {
    let y = y0;
    const rows = [...new Set(wins.map((w) => w[2]))].sort((a, b) => a - b);
    for (const r0 of rows) {
      const row = wins.filter((w) => w[2] === r0).sort((a, b) => a[0] - b[0]), r1 = row[0][3];
      if (r0 > y) fq(m, f, p0, p1, y, r0);
      let p = p0;
      for (const [a, b] of row) { if (a > p) fq(m, f, p, a, r0, r1); windowAt(m, f, a, b, r0, r1); p = b; }
      if (p < p1) fq(m, f, p, p1, r0, r1);
      y = r1;
    }
    if (y < y1) fq(m, f, p0, p1, y, y1);
  };
  // the projecting window box: dark metal outside, wood inside, one wood cheek splayed from the window's edge out to c
  const boxWindow = (f, a, b, c, y0, y1, proj = 0.66) => {
    const s = c > b ? 1 : -1, lo = Math.min(a, c) - 0.45, hi = Math.max(b, c) + 0.45, yb = y0 - 0.75, yt = y1 + 0.55, t = 0.22;
    fb("metalPlain", f, lo, hi, yt - t, yt, 0, proj); fb("metalPlain", f, lo, hi, yb, yb + t, 0, proj);
    fb("metalPlain", f, lo, lo + t, yb + t, yt - t, 0, proj); fb("metalPlain", f, hi - t, hi, yb + t, yt - t, 0, proj);
    const i0 = lo + t, i1 = hi - t, j0 = yb + t, j1 = yt - t, e = 0.012, W = H("wood");
    quad(W, f.pt(i0, j1 - 0.05, e), f.pt(i1, j1 - 0.05, e), f.pt(i1, j1 - 0.05, proj - 0.03), f.pt(i0, j1 - 0.05, proj - 0.03), [0, -1, 0]);
    quad(W, f.pt(i0, j0 + 0.05, e), f.pt(i1, j0 + 0.05, e), f.pt(i1, j0 + 0.05, proj - 0.03), f.pt(i0, j0 + 0.05, proj - 0.03), [0, 1, 0]);
    const near = s > 0 ? i0 + 0.05 : i1 - 0.05, far = s > 0 ? i1 : i0, from = s > 0 ? b + 0.05 : a - 0.05;
    quad(W, f.pt(near, j0, e), f.pt(near, j1, e), f.pt(near, j1, proj - 0.03), f.pt(near, j0, proj - 0.03), f.al.map((v) => v * s));
    const nn = f.n.map((v, i) => v * 0.8 - f.al[i] * s * 0.6);
    quad(W, f.pt(from, j0, e), f.pt(far, j0, proj - 0.03), f.pt(far, j1, proj - 0.03), f.pt(from, j1, e), nn);
  };
  // storefront glazing: glass, mullions, a transom, sill and head
  const glaze = (f, p0, p1, y0, y1, step = 4.4, tr = 9.8) => {
    fq("shopGlass", f, p0, p1, y0, y1, -0.06);
    const n = Math.max(1, Math.round((p1 - p0) / step)), k = 0.11;
    for (let i = 0; i <= n; i++) { const p = p0 + (p1 - p0) * i / n; fb("frame", f, Math.max(p0, p - k), Math.min(p1, p + k), y0, y1, -0.1, 0.02); }
    for (const y of [y0 + 0.15, tr, y1 - 0.15]) fb("frame", f, p0, p1, y - 0.13, y + 0.13, -0.09, 0.01);
  };
  const S2 = [15, 22.8], S3 = [26.2, 34], S4 = [37.5, 45.3], S5 = [49, 56.8];           // sill and head, floors 2 to 5 (feet)
  const one = (r, ...at) => at.map((a) => [a, a + 3.1, ...r]);
  const two = (r, ...at) => at.flatMap((a) => [[a, a + 3.4, ...r], [a + 3.95, a + 7.35, ...r]]);
  const E0 = face("E", 0), SOF = 12.3, HI = 65, LOW = 61.5, TOWER_Y = 80;
  // ---- Kedzie Ave (east elevation)
  wall("brick", E0, 0, 183, SOF, 26, [...one(S2, 4, 58.8, 71.3, 78.5, 90.4, 100.2, 109, 120.9, 149, 160.2), ...two(S2, 18.2, 42, 135.3)]);
  wall("brick", E0, 0, 53, 26, 38.1, [...one(S3, 6.4), ...two(S3, 23, 39)]);
  wall("brick", E0, 0, 39.2, 38.1, HI, [...one(S4, 8.3, 30.7), ...two(S4, 18.2), ...one(S5, 7.5, 19.2), ...two(S5, 28.6)]);
  const nWin3 = [[117, 138.8, 26.6, 33.6]];                                             // the community room's window wall
  {
    const box3 = [[120, 122.6, ...S4], [145.8, 148.4, ...S4], [172.2, 174.9, ...S4], [116.8, 119.4, ...S5], [138, 140.8, ...S5], [161.9, 164.6, ...S5]];
    wall("metal", E0, 113.5, 183, 34.6, LOW, [...box3, ...two(S4, 130.8), ...one(S4, 162), ...one(S5, 134.2, 151, 176.8)]);
    boxWindow(E0, 120, 122.6, 125.2, ...S4); boxWindow(E0, 145.8, 148.4, 151.8, ...S4); boxWindow(E0, 172.2, 174.9, 178.4, ...S4);
    boxWindow(E0, 116.8, 119.4, 122.6, ...S5); boxWindow(E0, 138, 140.8, 144, ...S5); boxWindow(E0, 161.9, 164.6, 167.9, ...S5);
    wall("metal", E0, 140, 183, 26, 34.6, [...one(S3, 146), [160.3, 162.7, ...S3], ...one(S3, 174)]);
    boxWindow(E0, 160.3, 162.7, 156.4, ...S3);
    fq("metal", E0, 113.5, 115.4, 26, 34.6);
    // the window wall, in a shallow projecting frame
    const [[a, b, y0, y1]] = nWin3, F2 = face("E", 0);
    for (const [q0, q1, r0, r1] of [[115.4, 140, 33.6, 35], [115.4, 140, 24.4, 26.6], [115.4, 117, 26.6, 33.6], [138.8, 140, 26.6, 33.6]]) fb("metalPlain", F2, q0, q1, r0, r1, -0.1, 0.45);
    fq("window", F2, a, b, y0, y1, 0.12, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    for (const p of [117.15, 121.4, 126, 131, 136, 138.65]) fb("frame", F2, p - 0.15, p + 0.15, y0, y1, 0.12, 0.24);
  }
  // the third floor's front, 7 ft back behind the long terrace; the fourth and fifth, 11 ft back; the tower, 6.8 ft back
  const E7 = face("E", 7), E11 = face("E", 11), ET = face("E", 6.8);
  wall("metal", E7, 53, 113.5, 25.7, 37.8, [...one(S3, 56.8, 71.7, 92.8, 109.6), [101.2, 103.8, ...S3], ...two(S3, 78)]);
  boxWindow(E7, 101.2, 103.8, 96, ...S3, 0.5);
  wall("metal", E11, 39.2, 81.4, 36.9, LOW, [...one(S4, 43.4, 58.7, 77.5), ...two(S4, 67.8), ...one(S5, 53.4, 77.5), ...two(S5, 67.8)]);
  boxWindow(E11, 67.8, 75.15, 62, S4[0], S5[1], 1.1);
  wall("metal", E11, 103.8, 113.5, 36.9, LOW, [...two(S4, 105), ...two(S5, 105)]);
  wall("metal", ET, 81.4, 103.8, 37, TOWER_Y, [[90.6, 93.4, ...S4], [97.8, 100.8, ...S5]]);
  boxWindow(ET, 90.6, 93.4, 95.6, ...S4, 0.45); boxWindow(ET, 97.8, 100.8, 93.6, ...S5, 0.45);
  for (const [s, at] of [["S", 81.4], ["N", 103.8]]) { fq("metal", face(s, at), 6.8, 11, 37, LOW); fq("metal", face(s, at), 6.8, 30.2, LOW, TOWER_Y); }
  fq("metal", face("W", 30.2), 81.4, 103.8, 60.3, TOWER_Y);
  // returns between the setbacks
  fq("brick", face("N", 53), 0, 7, 25.7, 38.1); fq("brick", face("N", 39.2), 0, 11, 36.9, HI); fq("brick", face("N", 39.2), 11, 68.8, LOW - 1.2, HI);
  fq("metal", face("S", 113.5), 0, 11, 25.7, LOW);
  // ---- Maypole Ave (south elevation, s from the west: d = 68.6 - s)
  const sD = (w) => w.map(([a, b, ...r]) => [70.4 - b, 70.4 - a, ...r]);
  wall("brick", face("S", 0), 0, 68.8, SOF, HI, sD([...one(S2, 5, 30, 43.6), ...two(S2, 15.8, 52.8), ...one(S3, 28.5, 37.8, 54, 62), ...two(S3, 16),
    ...one(S4, 4.6, 38.5, 55.1), ...two(S4, 19), ...one(S5, 5.9, 39, 56.4), ...two(S5, 21.2)]));
  // ---- Lake St (north elevation, d from the east)
  {
    const N = face("N", 183), nD = (w) => w.map(([a, b, ...r]) => [(a - 1.5) * 1.013, (b - 1.5) * 1.013, ...r]), bx = [[7, 9.6, 12.6, S5], [35.2, 37.9, 41.4, S5], [78.4, 81, 83.6, S5], [21.5, 24.2, 27.6, S4], [63.8, 66.4, 69.8, S4], [9.6, 12.3, 14.8, S3], [63, 65.7, 68.3, S3], [85.5, 88.2, 90.6, S3]];
    wall("brick", N, 0, 94.7, SOF, 26, nD([...one(S2, 7, 19.5, 54, 66.6, 79.2, 91), ...two(S2, 36.6)]));
    wall("metal", N, 0, 94.7, 26, LOW, nD([...bx.map(([a, b, , r]) => [a, b, ...r]), ...one(S3, 17.8, 73.8), ...two(S3, 31.8, 51), ...one(S4, 10.4, 77.4), ...two(S4, 32.4, 48.7),
      ...one(S5, 18, 65), [31.2, 33.4, ...S5], ...two(S5, 52)]));
    for (const [a, b, c, r] of bx) { const [[p, q]] = nD([[a, b]]); boxWindow(N, p, q, (c - 1.5) * 1.013, ...r); }
  }
  // ---- the rear (west elevation, v from the north: u = 183 - v)
  const vU = (w) => w.map(([a, b, ...r]) => [183 - b, 183 - a, ...r]);
  {
    const W1 = face("W", 94.7), W2 = face("W", 68.8), bx = [[3.8, 6.5, 8.2, S5], [53, 55.7, 51.2, S5], [40.4, 43.1, 45.8, S4], [7.4, 10, 3.6, S3], [53.4, 56.1, 58.9, S3]];
    wall("brick", W1, 119.3, 183, 14.5, 26, vU([...two(S2, 20.1), ...one(S2, 39.6, 54.7)]));
    wall("metal", W1, 119.3, 183, 26, LOW, vU([...bx.map(([a, b, , r]) => [a, b, ...r]), ...two(S5, 20.5), ...one(S5, 41.8), ...one(S4, 5.4, 55.2), ...two(S4, 21), ...two(S3, 17.6), ...one(S3, 43.4)]));
    for (const [a, b, c, r] of bx) boxWindow(W1, 183 - b, 183 - a, 183 - c, ...r);
    wall("panel", W2, 0, 119.3, SOF, HI, vU([...one(S2, 64.2, 74, 101.2, 113.4, 125, 147.5, 160.1), ...two(S2, 85, 136.1), ...one(S3, 71.7, 96, 110.4, 123.5, 147.4, 160, 173.6), ...two(S3, 82.2, 133.5),
      ...one(S4, 70, 101.2, 113.4, 121.7, 147.5, 158), ...two(S4, 80.6, 130.1), ...one(S5, 71.8, 110.8, 122.8, 147.5, 156), ...two(S5, 83, 98.1, 133.4)]));
    fq("brick", face("S", 119.3), 57.3, 94.7, 14.5, 26); fq("metal", face("S", 119.3), 68.8, 94.7, 26, LOW);     // no drawing shows this side: plain
  }
  // ---- roofs, parapets, copings, the elevator's overrun; the tower is an open-topped screen round the machinery
  flatq("roof", 0, 39.2, 0, 68.8, 61.8); flatq("roof", 39.2, 81.4, 11, 68.8, 60.3); flatq("roof", 81.4, 103.8, 6.8, 68.8, 60.3); flatq("roof", 103.8, 113.5, 11, 68.8, 60.3);
  flatq("roof", 113.5, 119.3, 0, 68.8, 60.3); flatq("roof", 119.3, 183, 0, 94.7, 60.3);
  const par = (u0, u1, d0, d1, y0, top, m) => { hbox(m, u0, u1, d0, d1, y0, top - 0.02); hbox("coping", u0 - 0.12, u1 + 0.12, d0 - 0.12, d1 + 0.12, top - 0.02, top + 0.2); };
  const q = 0.06, th = 0.9;
  par(q, 39.2 - q, q, th, 61.8, HI, "brick"); par(q, 39.2 - q, 68.8 - th, 68.8 - q, 61.8, HI, "panel"); par(q, th, th + 0.14, 68.8 - th - 0.14, 61.8, HI, "brick"); par(39.2 - th, 39.2 - q, th + 0.14, 68.8 - th - 0.14, 61.8, HI, "brick");
  par(39.4, 119.3 - q, 68.8 - th, 68.8 - q, 60.3, HI, "panel");
  par(39.4, 81.2, 11 + q, 11 + th, 60.3, LOW, "metalPlain"); par(104, 113.3, 11 + q, 11 + th, 60.3, LOW, "metalPlain");
  par(113.5 + q, 183 - q, q, th, 60.3, LOW, "metalPlain"); par(183 - th, 183 - q, th + 0.14, 94.7 - th - 0.14, 60.3, LOW, "metalPlain");
  par(119.3 + q, 183 - q, 94.7 - th, 94.7 - q, 60.3, LOW, "metalPlain"); par(119.3 + q, 119.3 + th, 69, 94.7 - th - 0.14, 60.3, LOW, "metalPlain"); par(113.5 + q, 113.5 + th, th + 0.14, 11, 60.3, LOW, "metalPlain");
  par(81.4 + q, 103.8 - q, 6.8 + q, 6.8 + th, 60.3, TOWER_Y, "metalPlain"); par(81.4 + q, 103.8 - q, 30.2 - th, 30.2 - q, 60.3, TOWER_Y, "metalPlain");
  par(81.4 + q, 81.4 + th, 6.8 + th + 0.14, 30.2 - th - 0.14, 60.3, TOWER_Y, "metalPlain"); par(103.8 - th, 103.8 - q, 6.8 + th + 0.14, 30.2 - th - 0.14, 60.3, TOWER_Y, "metalPlain");
  hbox("metalPlain", 120, 141, 28, 38, 60.3, 63.4); hbox("coping", 119.8, 141.2, 27.8, 38.2, 63.4, 63.6);
  hbox("panel", 20, 28, 48, 60, 61.8, 69.5); hbox("coping", 19.8, 28.2, 47.8, 60.2, 69.5, 69.7);
  hbox("panel", 146, 154, 31, 47, 60.3, 68); hbox("coping", 145.8, 154.2, 30.8, 47.2, 68, 68.2);
  const rtu = [];                                                                     // rooftop units (assumed: the roof plan says they'll be coordinated)
  for (const d of [46, 51, 56]) for (let u = 48; u < 112; u += 6.5) rtu.push([-d * FT, 60.3 * FT, -u * FT]);
  for (const d of [66, 72, 78]) for (let u = 128; u < 176; u += 6.5) rtu.push([-d * FT, 60.3 * FT, -u * FT]);
  for (const [u, d] of [[87, 14], [87, 22], [97, 14], [97, 22]]) rtu.push([-d * FT, 60.3 * FT, -u * FT, 0, 2]);
  inst(hubG, "rooftop-units", "equipment", part((T) => { box(T, -0.42, 0.42, 0.12, 0.98, -0.42, 0.42); for (const x of [-0.35, 0.35]) box(T, x - 0.05, x + 0.05, 0, 0.12, -0.42, 0.42); }), rtu);
  inst(hubG, "rooftop-fans", "frame", part((T) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 6; T.p.push(0, 1.0, 0, 0.33 * Math.cos(b), 1.0, 0.33 * Math.sin(b), 0.33 * Math.cos(a), 1.0, 0.33 * Math.sin(a)); T.u.push(0, 0, 0, 0, 0, 0); } }), rtu);

  // ---- the ground floor: glass, the deep entrance recess and its angled columns
  flatq("soffitWarm", 0, 183, 0, 68.8, SOF, -1); flatq("soffitWarm", 119.3, 183, 68.8, 94.7, SOF + 1.6, -1);
  glaze(face("E", 8), 0.6, 40.4, 0.4, SOF); glaze(face("S", 0.6), 8, 54, 0.4, SOF);                                   // the restaurant, 8 ft back
  fq("concreteWall", face("S", 0.02), 54, 68.8, 0, SOF);
  glaze(face("N", 40.4), 8, 18.6, 0.4, SOF, 3.5);
  glaze(face("E", 18.6), 40.4, 74, 0.4, SOF);                                                                         // the shop, 18.6 ft back
  fq("woodWall", face("E", 18.6), 74, 86.9, 0, SOF); fq("woodWall", face("S", 86.9), 11, 18.6, 0, SOF); glaze(face("S", 86.9), 0.6, 11, 0.4, SOF, 3.5);
  glaze(face("E", 0.6), 86.9, 147.6, 0.4, SOF); fq("concreteWall", face("E", 0.6), 147.6, 155.2, 0, SOF); glaze(face("E", 0.6), 155.2, 163, 0.4, SOF, 3.9);
  fq("concreteWall", face("N", 163.05), 0.6, 3.4, 0, SOF); fq("concreteWall", face("E", 3.4), 163, 181.6, 0, SOF);
  fb("frame", face("E", 3.4), 163.6, 181, 9.6, 12, 0, 0.05);                                                          // the louver over the gas meters
  for (let i = 0; i < 8; i++) fb("equipment", face("E", 3.4), 165 + i * 1.05, 165.7 + i * 1.05, 1.2, 2.7, 0.05, 0.28);
  fb("equipment", face("E", 3.4), 164.6, 174, 0.8, 1, 0.08, 0.2);
  // the garage follows the lot's slanted line on Lake St: from (193, 3.4) to (202.6, 99.7)
  const slant = (d) => 193 + (d - 3.4) * 9.6 / 96.3, gTop = 15.4;
  const gp = (d, y, w = 0) => [-d * FT, y * FT, -slant(d) * FT - w];
  const sq = (m, d0, d1, y0, y1, w = 0) => quad(H(m), gp(d0, y0, w), gp(d1, y0, w), gp(d1, y1, w), gp(d0, y1, w), [0, 0, -1]);
  glaze(face("E", 3.4), 181.6, 193, 0.4, SOF, 3.8); fq("panel", face("E", 3.4), 181.6, 193, SOF, gTop);
  sq("shopGlass", 3.6, 20, 0.4, SOF, -0.05); sq("concreteWall", 20, 99.7, 0, gTop); sq("concreteWall", 3.4, 20, SOF, gTop);
  for (let i = 0; i <= 4; i++) { const d = 3.6 + 16.4 * i / 4, a = gp(d - 0.11, 0.4, -0.08), b = gp(d + 0.11, SOF, 0.03); box(H("frame"), a[0], b[0], a[1], b[1], a[2], b[2]); }
  for (const y of [0.55, 7.6, 9.8, SOF - 0.15]) beam(H("frame"), gp(3.6, y), gp(20, y), 0.08, 0.08);
  fq("concreteWall", face("W", 99.7), 119.3, slant(99.7), 0, gTop);
  { // the garage's roof beyond the upper floors, and its parapet
    const R = H("roof"), yr = 14.3;
    quad(R, [-3.4 * FT, yr * FT, -183 * FT], [-99.7 * FT, yr * FT, -183 * FT], gp(99.7, yr), gp(3.4, yr), [0, 1, 0]);
    flatq("roof", 119.3, 183, 94.7, 99.7, yr);
    beam(H("coping"), gp(3.4, gTop + 0.08, -0.12), gp(99.9, gTop + 0.08, -0.12), 0.3, 0.06);
    fb("coping", face("W", 99.7), 119.3, slant(99.7), gTop, gTop + 0.2, -0.3, 0.03);
    quad(H("concreteWall"), gp(3.4, yr, -0.27), gp(99.7, yr, -0.27), gp(99.7, gTop, -0.27), gp(3.4, gTop, -0.27), [0, 0, 1]);
    fq("concreteWall", face("E", 98.8), 119.3, slant(98.8), yr, gTop);
  }
  // the garage's door is on its south side, off the loading area and the alley (site plan), not on Lake St
  const GS = face("S", 119.3);
  fq("concreteWall", GS, 57.3, 63, 0, 14.5); fq("concreteWall", GS, 79, 99.7, 0, 14.5); fq("concreteWall", GS, 63, 79, 9.5, 14.5); fq("concreteWall", GS, 94.7, 99.7, 14.5, gTop);
  for (const p of [63, 79]) quad(H("concreteWall"), GS.pt(p, 0), GS.pt(p, 9.5), GS.pt(p, 9.5, -1.2), GS.pt(p, 0, -1.2), p === 63 ? GS.al : neg(GS.al));
  quad(H("concreteWall"), GS.pt(63, 9.5), GS.pt(79, 9.5), GS.pt(79, 9.5, -1.2), GS.pt(63, 9.5, -1.2), [0, -1, 0]);
  fq("garageDoor", GS, 63, 79, 0, 9.5, -1.2);
  // the rear walls at the street level
  fq("concreteWall", face("W", 68.8), 0, 91.2, 0, SOF); fq("concreteWall", face("N", 91.2), 57.3, 68.8, 0, SOF); fq("concreteWall", face("W", 57.3), 91.2, 119.3, 0, SOF);
  for (const [f, p, w] of [[face("W", 68.8), 20.5, 3.2], [face("W", 68.8), 31.6, 3.2], [face("W", 68.8), 46, 3.2], [face("W", 57.3), 100, 7]]) { fq("frame", f, p, p + w, 0.1, 7.2, 0.03); }
  // the trash enclosure and the transformer in the loading area
  for (const [a, b, c, e] of [[0.1, 0.8, 68.9, 82.7], [0.8, 13.9, 82, 82.7], [13.9, 14.6, 68.9, 82.7]]) { hbox("concreteWall", a, b, c, e, 0, 7); }
  hbox("green", 54, 61.5, 73, 79, 0.3, 5); for (const u of [51, 57.5, 64]) for (const d of [70.6, 81.4]) hbox("yellow", u - 0.25, u + 0.25, d - 0.25, d + 0.25, 0, 3.4);
  // lit rooms behind the glass: back and side walls, floors
  const room = (u0, u1, d0, d1) => { fq("interior", face("E", d1), u0, u1, 0.2, SOF - 0.1); fq("interior", face("N", u0), d0, d1, 0.2, SOF - 0.1); fq("interior", face("S", u1), d0, d1, 0.2, SOF - 0.1); flatq("floor", u0, u1, d0, d1, 0.35); };
  room(1.2, 40, 8.4, 50); room(41, 86.5, 19, 44); room(87.3, 147, 1, 18); room(155.4, 162.8, 1, 12); room(182, 193.5, 4.5, 20);
  for (let i = 0; i < 6; i++) hbox("wood", 5 + (i % 3) * 11, 8 + (i % 3) * 11, 14 + (i > 2 ? 14 : 0), 17 + (i > 2 ? 14 : 0), 2.4, 2.6);
  hbox("wood", 100, 103, 5, 13, 0.4, 3.6);
  // the angled columns (three on the plan; where they lean from the east elevation and the rendering)
  const lean = (T, u0, d0, u1, d1, r0) => {
    const a = [-d0 * FT, 0, -u0 * FT], b = [-d1 * FT, SOF * FT, -u1 * FT], N = 14;
    for (let i = 0; i < N; i++) { const p = (k) => [Math.cos(k * 2 * Math.PI / N) * r0, Math.sin(k * 2 * Math.PI / N) * r0], [x0, z0] = p(i), [x1, z1] = p(i + 1);
      quad(T, [a[0] + x0, a[1], a[2] + z0], [a[0] + x1, a[1], a[2] + z1], [b[0] + x1, b[1], b[2] + z1], [b[0] + x0, b[1], b[2] + z0], [x0 + x1, 0, z0 + z1]); }
  };
  lean(H("columnSteel"), 43.5, 7, 38.5, 3.5, 0.19); lean(H("columnSteel"), 59.2, 7.5, 55, 3.5, 0.19); lean(H("columnSteel"), 61.6, 7.5, 66.4, 3.5, 0.19);
  // HUB 32 on the tower: raised white letters, a tall H, UB beside its top and an outlined 32 below (rendering)
  {
    const w0 = 0.04, w1 = 0.2, L1 = (a, b, y0, y1) => fb("letters", ET, a, b, y0, y1, w0, w1), k = 0.62;
    L1(90.3, 91.5, 67.6, 76); L1(93, 93.75, 67.6, 76); L1(91.5, 93, 71.4, 72.2);
    L1(94.7, 94.7 + k, 72.6, 76); L1(96.5, 96.5 + k, 72.6, 76); L1(94.7 + k, 96.5, 72.6, 72.6 + k);
    L1(98, 98 + k, 72.6, 76); for (const y of [72.6, 74.05, 76 - k]) L1(98 + k, 99.8, y, y + k); L1(99.8, 99.8 + k, 73.0, 74.1); L1(99.8, 99.8 + k, 74.6, 75.6);
    const o = 0.17, out = (pts) => { for (let i = 0; i < pts.length; i++) { const [a, y0] = pts[i], [b, y1] = pts[(i + 1) % pts.length]; L1(Math.min(a, b), Math.max(a, b) + o, Math.min(y0, y1), Math.max(y0, y1) + o); } };
    out([[94.7, 67.6], [97.1, 67.6], [97.1, 71.2], [94.7, 71.2], [94.7, 70.5], [96.4, 70.5], [96.4, 69.8], [95.3, 69.8], [95.3, 69.1], [96.4, 69.1], [96.4, 68.3], [94.7, 68.3]]);
    out([[98, 67.6], [100.4, 67.6], [100.4, 68.3], [98.7, 68.3], [98.7, 69.1], [100.4, 69.1], [100.4, 71.2], [98, 71.2], [98, 70.5], [99.7, 70.5], [99.7, 69.8], [98, 69.8]]);
  }
  // ---- the terraces: third floor (long, 7 ft deep), fourth floor (with its tree), ledges at the fifth
  flatq("paver", 53, 113.5, 0, 7, 25.7); flatq("paver", 39.2, 53, 0, 11, 36.9); flatq("paver", 53, 81.4, 7, 11, 36.95); flatq("paver", 103.8, 113.5, 7, 11, 36.95);
  hbox("brick", 53, 113.5, 0.06, 0.7, 25.7, 27.3); hbox("coping", 52.9, 113.5, -0.1, 0.85, 27.3, 27.5);
  fq("brick", E0, 53, 113.5, 26, 27.3);
  hbox("brick", 39.2, 53 - 0.06, 0.06, 0.7, 36.9, 38.05); hbox("brick", 52.3, 52.94, 0.7, 7, 36.9, 38.05); hbox("coping", 39.2, 53.1, -0.1, 0.85, 38.1, 38.3); hbox("coping", 52.2, 53.1, 0.85, 7, 38.1, 38.3);
  hbox("metalPlain", 53, 81.2, 7.06, 7.6, 36.9, 37.75); hbox("metalPlain", 104, 113.4, 7.06, 7.6, 36.9, 37.75);
  hbox("soil", 53.4, 113, 0.75, 3, 25.72, 27.1); hbox("soil", 39.6, 52.2, 0.75, 3.6, 36.92, 37.9); hbox("soil", 53.4, 81, 7.65, 9.4, 36.97, 37.6); hbox("soil", 104.2, 113.2, 7.65, 9.4, 36.97, 37.6);
  const shrubs = [], vines = [], sr = rng(51), hp = (u, d, y) => [-d * FT, y * FT, -u * FT];
  for (let u = 54; u < 113; u += 1.35) shrubs.push([...hp(u, 1.6 + sr() * 0.8, 27 + sr() * 0.4), sr() * 6.3, 0.32 + sr() * 0.2]);
  for (let u = 40.3; u < 52; u += 1.3) shrubs.push([...hp(u, 1.8 + sr() * 0.8, 37.9 + sr() * 0.4), sr() * 6.3, 0.36 + sr() * 0.22]);
  for (const [a, b] of [[54, 81], [105, 113]]) for (let u = a; u < b; u += 1.6) shrubs.push([...hp(u, 8.3, 37.7), sr() * 6.3, 0.26 + sr() * 0.18]);
  for (const [u, y, n] of [[56, 37.4, 6], [59, 37.4, 4], [66, 37.4, 3], [107, 37.4, 6], [110.5, 37.4, 4]]) for (let i = 0; i < n * 1.4; i++) vines.push([...hp(u + sr() * 1.6, 6.7, y - i * 0.5), sr() * 6, 0.25 - i * 0.012]);
  for (const [u, n] of [[66, 7], [68, 5], [89, 7], [91, 4]]) for (let i = 0; i < n * 1.4; i++) vines.push([...hp(u + sr() * 1.4, -0.35, 27 - i * 0.5), sr() * 6, 0.25 - i * 0.012]);
  const terraceTree = hp(46.5, 5, 37);

  // ---------------------------------------------------------------- 4. The street (plain frame: x east, z south)
  // Curbs, walks and markings traced from Cook County's 2025 aerial; in front of the lot, the project's site plan.
  const RD = 0.03, PT = 0.065, WK = 0.15;                                            // asphalt, paint, sidewalk tops
  const lk = (s, t) => { const [x, z] = toXZ(s, t); return [x, -z]; };               // Lake St's frame to [east, north]
  const round = (pts) => pts.flatMap(([x, y, r], i) => {                             // round the corners that carry a radius
    if (!r) return [[x, y]];
    const [ax, ay] = pts[i - 1], [bx, by] = pts[(i + 1) % pts.length], la = Math.hypot(ax - x, ay - y), lb = Math.hypot(bx - x, by - y);
    const p = [x + (ax - x) * r / la, y + (ay - y) * r / la], q = [x + (bx - x) * r / lb, y + (by - y) * r / lb];
    return Array.from({ length: 11 }, (_, k) => { const t = k / 10, a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t; return [a * p[0] + b * x + c * q[0], a * p[1] + b * y + c * q[1]]; });
  });
  const poly = (m, pts, y, holes = []) => {
    const V = (a) => a.map(([x, n]) => new THREE.Vector2(x, n)), all = [pts, ...holes].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(V(pts), holes.map(V))) {
      const t = f.map((i) => all[i]), T = P(m), cw = (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) < 0;
      for (const [x, n] of cw ? [t[0], t[2], t[1]] : t) { T.p.push(x, y, -n); T.u.push(x, -n); }
    }
  };
  const offset = (path, w) => path.map((p, i) => {                                   // a path moved w to its left
    const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] - (b[1] - a[1]) / l * w, p[1] + (b[0] - a[0]) / l * w];
  });
  const curb = (path, side) => {                                                     // a curb's face and its top strip
    const inn = offset(path, 0.18 * side);
    for (let i = 0; i + 1 < path.length; i++) {
      const [a, b] = [path[i], path[i + 1]], n = [-(b[1] - a[1]) * -side, 0, -(b[0] - a[0]) * -side];
      quad(P("coping"), [a[0], 0, -a[1]], [b[0], 0, -b[1]], [b[0], WK, -b[1]], [a[0], WK, -a[1]], n);
      quad(P("coping"), [a[0], WK, -a[1]], [b[0], WK, -b[1]], [inn[i + 1][0], WK, -inn[i + 1][1]], [inn[i][0], WK, -inn[i][1]], [0, 1, 0]);
    }
    return inn;
  };
  const kw = (y) => -2.02 - (y + 72.11) * 0.021;                                     // Kedzie's west property line (parcels): x at north y
  // the hub's feet to [east, north]
  const hw = (u, d) => { const x = -d * FT, z = -u * FT; return [HUB.o[0] + x * Math.cos(HUB.rot) + z * Math.sin(HUB.rot), -(HUB.o[1] - x * Math.sin(HUB.rot) + z * Math.cos(HUB.rot))]; };
  const curbs = {
    sw: round([[-48, -76.7], [1.55, -77.5, 4.5], [1.75, -44.5], [1.95, -42], [2.7, -39.4], [3.35, -37], [3.5, -34], [3.5, -9.75, 4.5], lk(-150, 9.5)]),
    nw: round([lk(-150, -9.5), [2.75, 9.3, 3.5], [2.55, 32]]),
    ne: round([[10.6, 32], [10.95, 8.65, 3.5], lk(150, -9.5)]),
    se: round([lk(150, 9.5), [12.75, -10.5, 4], [12.65, -36], [12.9, -39], [13.9, -42.5], [14.2, -45], [14.5, -85.1, 4.5], [45, -86.3]]),
    se2: round([[45, -92.6], [14.7, -91.6, 4], [14.8, -98]]),
    sw2: round([[1.5, -98], [1.4, -87.2, 4], [-48, -86.3]]),
  };
  poly("asphalt", [...curbs.sw, ...curbs.nw, ...curbs.ne, ...curbs.se, ...curbs.se2, ...curbs.sw2], RD);
  const inn = Object.fromEntries(Object.entries(curbs).map(([k, p]) => [k, curb(p, k === "sw" ? 1 : k === "x" ? -1 : 1)]));
  // south-west: the project's own walk and plaza, joined to the lot; planters cut out
  const lotNE = [-3.28, -12.11], lotSE = [-2.02, -72.11], alongW = (x) => -72.62 + (x + 34.4) * 0.0158;
  const capsule = (u0, u1, d0, d1) => { const a = []; for (let i = 0; i <= 10; i++) { const t = i / 10; a.push(hw(u0 + 6 * (1 - Math.sin(t * Math.PI / 2)), d0 + (d1 - d0) * t)); } for (let i = 0; i <= 10; i++) { const t = i / 10; a.push(hw(u1 - 6 * (1 - Math.cos(t * Math.PI / 2)), d1 + (d0 - d1) * t)); } return a; };
  const bedK = capsule(32, 96.6, -9.2, -14.2), bedM = [hw(-10, 0), hw(-10, 84), hw(-19.2, 84), hw(-19.2, 0)], bedM2 = [hw(-10, 98), hw(-10, 150), hw(-19.2, 150), hw(-19.2, 98)];
  const plazaN = hw(100, 0)[1];
  // the plaza's pavers run from the curb to the building, u 0 to 100; plain concrete elsewhere
  const cut = (path, y) => { const i = path.findIndex((p, k) => k && (path[k - 1][1] - y) * (p[1] - y) <= 0 && Math.abs(p[0] - path[k - 1][0]) < 3), a = path[i - 1], b = path[i], t = (y - a[1]) / (b[1] - a[1]); return [i, [a[0] + (b[0] - a[0]) * t, y]]; };
  const yS = hw(0, 0)[1], [i0, c0] = cut(inn.sw, yS), [i1, c1] = cut(inn.sw, plazaN);
  poly("paver", [c0, ...inn.sw.slice(i0, i1), c1, hw(100, 0.6), hw(86.9, 0.6), hw(86.9, 18.6), hw(40.4, 18.6), hw(40.4, 8), hw(0, 8)], WK, [bedK]);
  poly("walk", [...inn.sw.slice(0, i0), c0, hw(0, 68.8), hw(0, 84), [-34.4, alongW(-34.4)], [-48, -72.85]], WK, [bedM, bedM2]);
  poly("walk", [c1, ...inn.sw.slice(i1), lk(-150, 12.2), lk(-35, 12.2), hw(202.6, 99.7), hw(193, 3.4), hw(163, 3.4), hw(163, 0.6), hw(100, 0.6)], WK);
  // the loading area behind the building, off the alley
  poly("walk", [hw(0, 68.8), hw(91.2, 68.8), hw(91.2, 57.3), hw(119.3, 57.3), hw(119.3, 99.7), hw(118.5, 103), hw(117, 84), hw(0, 84)], WK - 0.03);
  poly("walk", [hw(119.3, 63), hw(119.3, 79), hw(123.2, 79), hw(123.2, 63)], WK - 0.03);
  poly("walk", [...inn.nw, [-4.2, 32], [-3.7, 12.5], lk(-150, -12.2)], WK);
  poly("walk", [...inn.ne, lk(150, -12.2), [15.7, 11.05], [15.3, 32]], WK);
  const bedE = [[18.8, -82], [45, -82.9], [45, -85.6], [19, -84.8]];
  poly("walk", [...inn.se, [45, -80.6], [18.2, -79.7], [18.1, -73], [17.5, -47.2], [16.85, -13.9], lk(150, 12.2)], WK, [bedE]);
  poly("walk", [...inn.se2, [18.5, -98], [18.4, -95.3], [45, -96.2]], WK);
  poly("walk", [...inn.sw2, [-48, -89.3], [-1.6, -90.2], [-1.5, -98]], WK);
  for (const b of [bedK, bedM, bedM2, bedE]) poly("grass", b, WK - 0.02);
  // paint: a straight stripe w wide from a to b, dashed if given [on, off]
  const stripe = (m, a, b, w, dash) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l, [on, off] = dash || [l, 1];
    for (let s = 0; s < l - 0.05; s += on + off) { const e = Math.min(l, s + on), c = (t, k) => [a[0] + dx * t - dy * k * w / 2, PT, -(a[1] + dy * t + dx * k * w / 2)]; quad(P(m), c(s, -1), c(e, -1), c(e, 1), c(s, 1), [0, 1, 0]); }
  };
  const kx = (x, y) => [x - (y + 60) * 0.018, y];                                    // Kedzie's markings lean with the street
  // Kedzie has one travel lane each way, with a bike lane and a strip along the curb on each side. The street's bike lane
  // lines are dashed here; they're drawn solid, with bike symbols, because five rows of dashes read as six lanes.
  for (const x of [3.65, 5.4, 11.3, 12.85]) stripe("paint", kx(x, -75.5), kx(x, -45), 0.12);
  stripe("paint", kx(5.4, -45), [5.25, -42], 0.12); stripe("paint", [5.25, -42], [4.95, -13.5], 0.12); stripe("paint", kx(11.3, -45), [10.6, -13.5], 0.12);
  const bikeMark = (x, y, up) => {                                                   // a bike and an arrow, up = 1 northbound, -1 southbound
    const q = (a, b) => [x + a * up, y + b * up], line = (a, b, w = 0.07) => stripe("paint", q(...a), q(...b), w);
    for (const cx of [-0.3, 0.3]) for (let i = 0; i < 10; i++) { const w = (k) => [cx + Math.cos(k * Math.PI / 5) * 0.2, Math.sin(k * Math.PI / 5) * 0.4]; line(w(i), w(i + 1)); }
    for (const [a, b] of [[[-0.3, 0], [-0.14, 0.75]], [[-0.14, 0.75], [0.2, 0.75]], [[0.2, 0.9], [0.3, 0]], [[-0.14, 0.75], [0, 0]], [[0, 0], [0.2, 0.75]], [[-0.3, 0], [0, 0]]]) line(a, b);
    line([0, 1.7], [0, 2.9], 0.12); line([-0.3, 2.45], [0, 2.95], 0.12); line([0.3, 2.45], [0, 2.95], 0.12);
  };
  for (const y of [-71, -51]) { bikeMark(kx(4.52, y)[0], y, -1); bikeMark(kx(12.07, y)[0], y, 1); }
  stripe("greenLane", [4.45, -34], [4.15, -17], 1.15);
  for (const o of [-0.12, 0.12]) { stripe("paintYellow", kx(8.35 + o, -75.5), [7.75 + o, -14], 0.1); stripe("paintYellow", [6.75 + o, 17], [6.5 + o, 32], 0.1); }
  stripe("greenLane", [3.55, 16.6], [3.3, 32], 1.2); stripe("greenLane", [2.95, 14.4], [6.5, 14.4], 3); stripe("paint", [4.45, 16.6], [4.2, 32], 0.12); stripe("paint", [9.9, 16], [9.65, 32], 0.12);
  stripe("paint", [7.95, -13.7], [12.5, -13.95], 0.5); stripe("paint", [2.95, 12.6], [6.5, 12.35], 0.4);
  // crosswalks: ladder bars across Maypole Ave (both sides) and Kedzie Ave, as in the aerial; two lines at Lake St
  for (let y = -78.4; y > -86.8; y -= 1.22) stripe("paint", [-1.1, y], [0.9, y], 0.6);
  for (let y = -86; y > -91.6; y -= 1.22) stripe("paint", [17.2, y], [19.2, y], 0.6);
  for (let i = 0; i < 9; i++) { const x = 2.9 + i * 1.35, y = -89.7 - i * 0.62; stripe("paint", [x - 0.45, y - 1.1], [x + 0.35, y + 1.1], 0.6); }
  stripe("paint", [-2.4, -77.7], [-2.4, -86.6], 0.4); stripe("paint", [20.6, -85.9], [20.6, -91.6], 0.4);
  for (const o of [-1, 1]) {
    stripe("paint", [3.6, -12.2 + o], [12.6, -12.7 + o], 0.15); stripe("paint", [2.9, 11.2 + o * 0.9], [10.8, 10.6 + o * 0.9], 0.15);
    stripe("paint", [-1.2 + o, -7.6], [-1.2 + o, 8.2], 0.15); stripe("paint", [15.6 + o, -8.6], [15.6 + o, 6.6], 0.15);
  }
  for (const sg of [-1, 1]) for (const [a, b] of [[-150, -5], [19, 150]]) {           // the Lake Street Bikeway, outside the L's columns
    stripe("paint", lk(a, sg * 7.0), lk(b, sg * 7.0), 0.12); stripe("paint", lk(a, sg * 6.4), lk(b, sg * 6.4), 0.12);
  }
  stripe("paintYellow", lk(-150, 0.12), lk(-5, 0.12), 0.1); stripe("paintYellow", lk(-150, -0.12), lk(-5, -0.12), 0.1); stripe("paintYellow", lk(19, 0.12), lk(150, 0.12), 0.1); stripe("paintYellow", lk(19, -0.12), lk(150, -0.12), 0.1);
  // ---- planting and furniture
  const at = ([x, n], y = WK, ...r) => [x, y, -n, ...r];
  const tr = rng(77), trees = [hw(37.6, -11.8), hw(62.7, -11.8), hw(91, -11.8), hw(-15, 10.4), hw(-15, 36), hw(-15, 59.6), hw(-15, 104),
    [17, -17.5], [17.1, -25], [17.2, -33], [17.8, -54.5], [24, -83.4], [31, -83.6], [38, -83.9]].map((p, i) => at(p, WK - 0.03, i * 2.1, 0.86 + tr() * 0.3));
  const leaves = (n, R, h, r0, seed) => {                                            // a crown of overlapping leafy blobs, with smooth normals
    const T = { p: [], u: [], n: [] }, rr = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), yy = h + (rr() - 0.4) * R * 1.3 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, r = r0 * (0.8 + rr() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = r * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i));
        T.p.push(cx + v[0] * w, yy + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * 3 * r0 + i * 0.37, uv.getY(j) * 2 * r0 + i * 0.21);
        const m = [v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8], l = Math.hypot(...m); T.n.push(m[0] / l, m[1] / l, m[2] / l);
      }
    }
    return T;
  };
  const trunk = part((T) => { beam(T, [0, 0, 0], [0.05, 2.6, 0.03], 0.2); for (const [x, z] of [[0.9, 0.3], [-0.7, 0.6], [0.1, -0.95], [-0.3, 0.1]]) beam(T, [0.05, 2.3, 0.03], [x, 4.4, z], 0.1); });
  const terrace = [terraceTree[0], terraceTree[1], terraceTree[2]];
  inst(plainG, "tree-trunks", "ties", trunk, trees); inst(hubG, "terrace-trunk", "ties", trunk, [[...terrace, 0.4, 0.72]]);
  inst(plainG, "tree-crowns", "leaf", leaves(15, 2.4, 4.7, 0.92, 5), trees.filter((_, i) => i % 2 === 0)); inst(plainG, "tree-crowns-b", "leafB", leaves(15, 2.2, 4.9, 0.92, 9), trees.filter((_, i) => i % 2));
  inst(hubG, "terrace-crown", "leaf", leaves(16, 2.5, 4.4, 0.85, 14), [[...terrace, 0.4, 0.72]]);
  const shrub = leaves(2, 0.8, 0.5, 0.78, 3), beds = [], br = rng(9);
  inst(hubG, "terrace-shrubs", "leaf", shrub, shrubs.filter((_, i) => i % 3)); inst(hubG, "terrace-shrubs-b", "leafB", shrub, shrubs.filter((_, i) => i % 3 === 0)); inst(hubG, "vines", "leaf", shrub, vines);
  for (let u = 36; u < 94; u += 2.9) for (const d of [-10.6, -12.9]) beds.push(at(hw(u + br(), d + br() * 0.5), WK - 0.03, br() * 6, 0.34 + br() * 0.25));
  for (let d = 3; d < 148; d += 4.6) if (d < 82 || d > 100) for (const u of [-12.4, -17.2]) beds.push(at(hw(u + br(), d + br()), WK - 0.03, br() * 6, 0.32 + br() * 0.25));
  inst(plainG, "bed-shrubs", "leafB", shrub, beds);
  inst(plainG, "plaza-benches", "platform", part((T) => { box(T, -0.95, 0.95, 0.12, 0.46, -0.27, 0.27); box(T, -0.8, 0.8, 0, 0.12, -0.18, 0.18); }), [[24, -7.6], [48, -7.6], [72, -7.6], [50, 5], [78, 6]].map(([u, d]) => at(hw(u, d), WK, 1.55)));
  const pole = part((T) => { box(T, -0.08, 0.08, 0, 8.6, -0.08, 0.08); beam(T, [0, 8.4, 0], [2.3, 8.9, 0], 0.08); box(T, 2.0, 2.7, 8.78, 8.92, -0.13, 0.13); });
  inst(plainG, "street-lights", "pipe", pole, [at([14.95, -44.5], WK, Math.PI), at([15.05, -70], WK, Math.PI), at([1.05, -58]), at([1.9, 27]), at([11.5, 20], WK, Math.PI)]);
  inst(plainG, "bus-stop-poles", "pipe", part((T) => { box(T, -0.03, 0.03, 0, 2.6, -0.03, 0.03); box(T, -0.02, 0.02, 1.95, 2.55, -0.2, 0.2); }), [at(hw(16, -13.6)), at([15, -41.5])]);

  // ---------------------------------------------------------------- merge: one mesh per material per frame
  for (const [g, bufs, tag] of [[lineG, LB, "line"], [plainG, PB, "plain"], [hubG, HB, "building"]]) {
    for (const [name, T] of Object.entries(bufs)) {
      if (!T.p.length) continue;
      const mesh = new THREE.Mesh(geoOf(T), M[name]);
      mesh.name = `hub32-kedzie-${tag}-${name}`;
      g.add(mesh);
      tris += T.p.length / 9;
    }
  }
  if (only === "building") group.remove(lineG, plainG);          // for straight-on comparisons with the elevations
  const used = new Set();
  group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, groundNAVD88: 182.9 };
  return group;
}
