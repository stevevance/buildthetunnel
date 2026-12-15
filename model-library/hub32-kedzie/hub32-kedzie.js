// Hub32 (132-136 N Kedzie Ave, the south-west corner of Lake St and Kedzie Ave, East Garfield Park) and the CTA's Kedzie
// station on the Green Line beside it, for the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable
// module like damen-green-line.js. About 7 km west of the film's origin, so the film can see it only from far above
// (the 360 view over Chicago/Halsted), if at all. v2 (2026-12-08): the detail raised from v1's boxes; same centre,
// heights and exports.
//
// Hub32 is PROPOSED, not built (December 2026): a 100% affordable mixed-use building by The Michaels Organization, KMW
// Communities and TruDelta Real Estate, designed by Brooks + Scarpa and Studio Dwell; the City's East Garfield Park RFQ
// winner (March 2023, then seven stories and 63 units), revised to five stories, 51 units, 3,800 sq ft of retail and a
// 12-car garage off Lake St (City Council rezoning November 2025; Community Development Commission TIF funds, February
// 2026). No construction start was reported. It is drawn from the revised rendering, site plan, east and west elevations
// and 4th-floor plan (Chicago YIMBY, November 2025; kept in model-library/hub32-kedzie/private/), on its lot: the city-owned
// vacant land between Lake St and Maypole Ave (the 2022 LiDAR reads only trees there).
//
// What it draws:
//   1. The Lake St elevated, 300 m: from 150 m west of Kedzie Ave to 150 m east, cut clean at both ends. Bents every
//      50 ft (15.24 m): two built-up H columns at the curbs on concrete pedestals, knee braces, a plate cross girder
//      (carried out under the platforms in the station, with brackets and platform posts); over Kedzie Ave a 24 m clear
//      span on heavier bents with deep plate girders. Under each track two plate girders with stiffeners and lateral
//      X bracing; open ties every 0.6 m; running rails (head, web, foot); the third rail between the tracks on
//      insulators; outside the station a grated walkway with a galvanised pipe railing. Painted tan, as at Damen.
//      Repeated parts are InstancedMeshes.
//   2. The Kedzie station (rebuilt 1994-96 in the Green Line's renovation), from the seven Commons photos: two side
//      platforms with a blue edge strip; canopies on square white columns with transverse beams, a butterfly deck,
//      deep fascias and strip lights; dark-green railings with wire-mesh panels; glass windbreaks with benches; bins;
//      the black-and-green "Kedzie 3200W 200N" signs; lamp posts on the open ends. Over Kedzie Ave the station house:
//      a shallow arched roof (0.4 m rise) on white tubular trusses, open over the tracks, walled at platform level in a grid of red, yellow, green, blue
//      and clear glass. A brick lift tower beside each platform (NW and SE) and, on Kedzie's west sidewalk, a glazed
//      stair enclosure down from each platform (as in the Hub32 rendering) ending in a glazed fare house at the street.
//   3. Hub32: a two-story white-brick base with storefront glazing and recessed entrances along Kedzie; a five-story
//      white-brick block at the Maypole Ave end; three upper stories in dark corrugated metal, flush with Kedzie at the
//      Lake St end and set back 4 m behind a planted terrace in the middle; the dark stair tower with "HUB 32"; windows
//      recessed in their walls with sills, about 40% of them on the metal in projecting wood surrounds; two glass
//      balconies; the garage door on Lake St; the one-story rear part; parapets with copings and rooftop units. The
//      west side follows the west elevation: windows with wood surrounds on the metal, punched windows on the brick,
//      and plain white-brick party walls at the ground floor and the lot lines.
//   Brick (white for Hub32, red-brown for the lifts), corrugated metal and the L's steel carry small canvas textures
//   (built only where a DOM exists; plain colours otherwise).
//
// Where the numbers come from (local metres, the street at y = 0 = 182.9 m NAVD88, measured):
//   - Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 less IL_Cook_DTM_2022): a 1 m grid over 448 x 267 m
//     (model-library/hub32-kedzie/refs/lidar-grid.py, lidar-fit.py, lidar-grid.png) and three point sections (lidar-*.csv). Measured:
//     the line's axis, 4.43 degrees south of east heading east, crossing Kedzie Ave's centre at 41.884367 N; the ties
//     6.0 to 6.2 m above the street all 300 m; the two tracks' decks centred 5.8 m apart; the platforms 7.3 to 7.5 m up
//     at their uncovered ends, from 52 m west of Kedzie Ave to 72 m east, their outer edges 8.9 m from the axis; the
//     canopies 10.6 to 10.8 m up, from 32 m west to 56 m east; the roof over Kedzie Ave 12.1 to 12.7 m up, 24 m along
//     and 20 m across; two towers 15.6 m up (NW of the roof and SE of it: taken as the lifts). Not measurable: undersides,
//     girder depths, anything under the canopies. The Hub32 lot reads 0 m (vacant) in 2022.
//   - The photos (model-library/hub32-kedzie/refs/commons/, see SOURCES.md): the canopy's form, columns and fittings, the railings,
//     signs, benches, the coloured glass of the station house, the white tube trusses, the blue edge strip, the walkway
//     and its pipe railing. Colours and proportions read from them, not measured.
//   - Hub32 (assumed from the drawings, scaled by the plan's dimensions): the lot 195 ft (59.4 m) along Kedzie Ave and
//     129.4 ft (39.4 m) deep at Maypole Ave, narrowing to 83.4 ft (25.4 m) by Lake St; the upper floors 21.5 m deep and
//     25.4 m at the Lake St end (4th-floor plan); five stories, the ground floor 4.6 m and the others 3.1 m (17.6 m to
//     the parapet), the tower 19.5 m (east elevation's proportions); the block lengths along Kedzie (16 m white block,
//     11 m terrace, 5.5 m tower) from the rendering.
//   - Assumed: Lake St and Kedzie Ave 80 ft (24.4 m) between property lines; the bents' 50 ft spacing and their members'
//     sizes (typical of Chicago's 1890s L, not measured here); the platforms' inner edges 1.5 m from the track centres
//     (the LiDAR's platform centres, 7.2 m out, would leave a gap no car could serve); the third rail's side; the canopy
//     columns every 7.6 m; the station house's vault and glass layout (photographed from one end only); the stairs as
//     glazed enclosures on both sides (the rendering shows the south one) and the fare houses at their feet; the lifts'
//     brick; the window counts on Hub32's sides not drawn in the elevations.
//   - OpenStreetMap could not be reached from the droplet in v1, and v2 did not retry: the plan is from the LiDAR and
//     the Hub32 site plan.
//   Left out: trains, people, cars, trees, the street, the platform's fare equipment and the turnstiles.
//   Reference images: model-library/hub32-kedzie/hub32-kedzie.md
//   Size: 65,396 triangles, 37 materials (v1: 3,324 and 17); one merged mesh per material per frame, InstancedMesh for
//   repeated parts (ties, stiffeners, bracing, bents, insulators, posts, canopy parts, signs, benches, trusses, rooftop
//   units), canvas textures at most 512 px. Builds in about 0.3 s (Node) to 0.9 s (headless Chrome, with textures).
//
//   import * as THREE from "three";
//   import { buildHub32Kedzie, hub32KedzieSite } from "./hub32-kedzie.js";
//   scene.add(buildHub32Kedzie({ THREE, origin: city.origin }));

export const HUB32_KEDZIE_CENTRE = [-87.7063, 41.884367];   // on the line's axis, over Kedzie Ave's centre line
export const HUB32_KEDZIE_BBOX = [-87.70815, 41.88364, -87.70445, 41.88502];   // [west, south, east, north]: the whole module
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
const TIE = 6.1, PLAT = 7.4, CANOPY = 10.7, ROOF = 12.5, LIFT = 15.6;
const TRACK_T = 2.9, PLAT_IN = 4.4, PLAT_OUT = 8.9, PLAT_T = 7.2, PLAT_W = 3.4;
const LINE_S = [-150, 150], PLAT_S = [-52, 72], CANOPY_S = [-32, 56], HOUSE_S = [-12, 12], SPAN = [-12, 12];
const BENT = 15.24;                                          // 50 ft

// Hub32's lot, in plain local metres (x east, z south) from the centre: Kedzie Ave's west line at x = -12.2, Lake St's
// south line 12.2 m south of the axis, Maypole Ave's north line 59.4 m further south along Kedzie.
const KEDZIE_W = -12.2, LAKE_T = 12.2;
const lakeZ = (x) => (LAKE_T + x * SA) / CA;          // z of Lake St's south line at x
const MAYPOLE_Z = lakeZ(KEDZIE_W) + 59.4;
const HUB = {
  lot: [[KEDZIE_W, lakeZ(KEDZIE_W)], [KEDZIE_W, MAYPOLE_Z], [KEDZIE_W - 39.4, MAYPOLE_Z], [KEDZIE_W - 39.4, MAYPOLE_Z - 30],
        [KEDZIE_W - 25.4, MAYPOLE_Z - 30], [KEDZIE_W - 25.4, lakeZ(KEDZIE_W - 25.4)]],
};

const SITE_LINE = [[LINE_S[0], LINE_S[1], -PLAT_T - PLAT_W, PLAT_T + PLAT_W]];   // [s0, s1, t0, t1]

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
  return [{ name: "Hub32", ring: [...HUB.lot, HUB.lot[0]].map(ll), height: 17.6 }];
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

export function buildHub32Kedzie({ THREE, origin = FILM_ORIGIN } = {}) {
  const [cx, cz] = localiser(origin)(...HUB32_KEDZIE_CENTRE);
  const group = new THREE.Group();
  group.name = "hub32-kedzie";
  group.position.set(cx, 0, cz);
  const lineG = new THREE.Group();
  lineG.name = "hub32-kedzie-line";
  lineG.rotation.y = -ANG;
  const plainG = new THREE.Group();
  plainG.name = "hub32-kedzie-plain";
  group.add(lineG, plainG);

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
  const metalTex = canvasTex(64, 64, (g, w, h) => {           // vertical corrugation, 4 ribs per 0.6 m
    for (let x = 0; x < w; x++) { const k = 0.82 + 0.3 * Math.abs(Math.sin((x / 16) * Math.PI)); g.fillStyle = shade(0x57534e, k); g.fillRect(x, 0, 1, h); }
  }, 1 / 0.6, 1 / 0.6);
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
  const hubTex = canvasTex(256, 256, (g, w, h) => {           // "HUB 32" on the tower
    g.fillStyle = "#4a4743"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f4f2ec"; g.font = "bold 112px Helvetica, Arial, sans-serif"; g.textBaseline = "middle";
    g.fillText("H", 18, 70); g.fillText("UB", 104, 70); g.fillText("32", 104, 190);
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
  tmat("brick", 0xe9e5dc, brickTex(0xeae6dd, "#c9c4ba", 11, 0.08), { roughness: 0.9, metalness: 0 });   // white brick
  tmat("metal", 0x57534e, metalTex, { roughness: 0.6, metalness: 0.2 });   // dark corrugated panels
  mat("window", 0x2c3a44, { roughness: 0.5, metalness: 0.1 });
  mat("shopGlass", 0x51697a, { roughness: 0.5, metalness: 0.1 });
  mat("frame", 0x26282a, { roughness: 0.6, metalness: 0.2 });   // window frames, mullions, garage door
  mat("wood", 0xb07a46, { roughness: 0.8, metalness: 0 });
  mat("coping", 0xcfcdc6, { roughness: 0.8, metalness: 0.1 });
  mat("roof", 0x8f8f8a, { roughness: 0.95, metalness: 0 });
  mat("planting", 0x5d7d3e, { roughness: 1, metalness: 0 });
  mat("equipment", 0xa7aaa8, { roughness: 0.7, metalness: 0.2 });
  tmat("hubSign", 0x4a4743, hubTex, { roughness: 0.6, metalness: 0.2 });

  const LB = {}, PB = {};
  const L = (m) => (LB[m] ??= T0());     // the line's frame (x = s, z = t)
  const P = (m) => (PB[m] ??= T0());     // plain local metres (x east, z south)
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    g.computeVertexNormals();
    return g;
  };
  // Repeat one part: places are [x, y, z, rotY]
  const dummy = new THREE.Object3D();
  const inst = (parent, name, m, T, places) => {
    if (!places.length) return;
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0], i) => { dummy.position.set(x, y, z); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "hub32-kedzie-" + name;
    parent.add(im);
    tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };

  // ---------------------------------------------------------------- 1. The elevated (line frame)
  const [S0, S1] = LINE_S;
  // cross girders framed flush with the track girders (not stacked under them), so trucks clear them: Steven, 2026-12-08,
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
      for (let s = SPAN[0] + 0.75; s < SPAN[1]; s += 1.52) stiffSpan.push([s, 0, g]);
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
  inst(lineG, "stiffeners", "steel", part((T) => box(T, -0.01, 0.01, GT - GD + 0.03, GT - 0.03, -0.17, 0.17)), stiff);
  inst(lineG, "stiffeners-span", "steel", part((T) => box(T, -0.012, 0.012, GT - SPAN_GD + 0.03, GT - 0.03, -0.2, 0.2)), stiffSpan);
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
    box(T, -0.18, 0.18, cgTop - 0.03, cgTop, -ext, ext);
    box(T, -0.012, 0.012, cgBot + 0.03, cgTop - 0.03, -ext, ext);
    box(T, -0.18, 0.18, cgBot, cgBot + 0.03, -ext, ext);
  });
  const bents = [], stBents = [];
  for (let k = 1; SPAN[1] + k * BENT <= S1; k++) for (const s of [SPAN[1] + k * BENT, SPAN[0] - k * BENT])
    (s > PLAT_S[0] - 1 && s < PLAT_S[1] + 1 ? stBents : bents).push([s, 0, 0]);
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
  const LIFT_S = { "-1": -15.5, 1: 16 };
  const stairS = (sg) => { const xc = -9.8, z = (sg * PLAT_OUT + xc * SA) / CA; return xc * CA + z * SA; };   // s where each stair meets its platform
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
    const ls = LIFT_S[sg];
    for (const [a, b] of houseGap(PLAT_S[0], PLAT_S[1], [[HOUSE_S[0] - 0.2, HOUSE_S[1] + 0.2], [ls - 1.9, ls + 1.9]])) {
      for (let s = a + 0.05; s < b; s += 1.9) railPl.push([s, PLAT, tout - sg * 0.05]);
      for (const y of [0.1, 1.05]) box(L("green"), a, b, PLAT + y, PLAT + y + 0.06, tout - sg * 0.1, tout);
      quad(L("mesh"), [a, PLAT + 0.16, tout - sg * 0.05], [b, PLAT + 0.16, tout - sg * 0.05], [b, PLAT + 1.05, tout - sg * 0.05], [a, PLAT + 1.05, tout - sg * 0.05], [0, 0, sg]);
    }
    for (const s of PLAT_S) {                                       // end fences
      box(L("green"), s - 0.03, s + 0.03, PLAT + 1.05, PLAT + 1.11, tin + sg * 0.8, tout);
      quad(L("mesh"), [s, PLAT + 0.1, tin + sg * 0.8], [s, PLAT + 0.1, tout], [s, PLAT + 1.05, tout], [s, PLAT + 1.05, tin + sg * 0.8], [1, 0, 0]);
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
    for (const s of [-48, -40.4, 60, 67.6]) lampPl.push([s, PLAT, sg * 8.55, sg > 0 ? 0 : Math.PI]);
  }
  inst(lineG, "canopy-columns", "white", part((T) => { box(T, -0.15, 0.15, PLAT, CANOPY - 0.55, -0.15, 0.15); box(T, -0.25, 0.25, PLAT, PLAT + 0.04, -0.25, 0.25); }), colPl);
  inst(lineG, "canopy-beams", "white", part((T) => {
    box(T, -0.1, 0.1, CANOPY - 0.8, CANOPY - 0.3, -0.6, 0.6);
    for (const d of [-1, 1]) beam(T, [0, CANOPY - 0.55, d * 0.6], [0, CANOPY - 0.2, d * 2.85], 0.2, 0.3);
  }), colPl);
  inst(lineG, "canopy-lights", "lightFix", part((T) => box(T, -0.6, 0.6, CANOPY - 0.66, CANOPY - 0.56, -0.12, 0.12)), lightPl);
  inst(lineG, "rail-posts", "green", part((T) => box(T, -0.035, 0.035, 0, 1.11, -0.035, 0.035)), railPl);
  const signPart = (Tf, Ts, W, H) => {        // a double-sided sign on hangers, facing +z (and -z)
    box(Tf, -W / 2 - 0.05, W / 2 + 0.05, -H / 2 - 0.05, H / 2 + 0.05, -0.015, 0.015);
    for (const x of [-W / 3, W / 3]) box(Tf, x - 0.02, x + 0.02, H / 2, 0.75, -0.02, 0.02);
    quad(Ts, [-W / 2, -H / 2, 0.02], [W / 2, -H / 2, 0.02], [W / 2, H / 2, 0.02], [-W / 2, H / 2, 0.02], [0, 0, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad(Ts, [W / 2, -H / 2, -0.02], [-W / 2, -H / 2, -0.02], [-W / 2, H / 2, -0.02], [W / 2, H / 2, -0.02], [0, 0, -1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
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
  const HT = PLAT_OUT + 1.2, ySpring = 12.1, yTop = ROOF;   // a shallow arch, 0.4 m of rise (Steven, 2026-12-08)
  const topY = (t) => ySpring + (yTop - ySpring) * (1 - (t / HT) ** 2);
  const botY = (t) => 11.3 + 0.3 * (1 - (t / HT) ** 2);
  const ribs = [];
  for (let s = HOUSE_S[0]; s <= HOUSE_S[1] + 0.01; s += 3) ribs.push([s, 0, 0]);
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
      if (Math.max(Math.abs(t0), Math.abs(t1)) < PLAT_IN - 0.3 || t0 * t1 < 0) continue;   // open over the tracks (Steven, 2026-12-08)
      quad(L("canopyRoof"), [HOUSE_S[0] - 0.3, topY(t0) + 0.1, t0], [HOUSE_S[1] + 0.3, topY(t0) + 0.1, t0], [HOUSE_S[1] + 0.3, topY(t1) + 0.1, t1], [HOUSE_S[0] - 0.3, topY(t1) + 0.1, t1], [0, 1, 0]);
      quad(L("soffit"), [HOUSE_S[0] - 0.3, topY(t0) + 0.06, t0], [HOUSE_S[1] + 0.3, topY(t0) + 0.06, t0], [HOUSE_S[1] + 0.3, topY(t1) + 0.06, t1], [HOUSE_S[0] - 0.3, topY(t1) + 0.06, t1], [0, -1, 0]);
    }
    for (const sg of [-1, 1]) {
      box(L("white"), HOUSE_S[0] - 0.3, HOUSE_S[1] + 0.3, ySpring - 0.4, ySpring + 0.15, sg * HT - 0.12, sg * HT + 0.12);        // edge beams
      box(L("white"), HOUSE_S[0], HOUSE_S[1], 10.95, 11.15, sg * (PLAT_OUT - 0.1) - 0.1, sg * (PLAT_OUT - 0.1) + 0.1);
      for (let s = HOUSE_S[0]; s <= HOUSE_S[1] + 0.01; s += 6) {                                                                  // tube columns
        box(L("white"), s - 0.14, s + 0.14, PLAT, botY(sg * (PLAT_OUT - 0.1)), sg * (PLAT_OUT - 0.1) - 0.14, sg * (PLAT_OUT - 0.1) + 0.14);
        beam(L("white"), [s, 11.0, sg * (PLAT_OUT - 0.1)], [s, ySpring - 0.2, sg * HT], 0.12);
      }
      // coloured glass walls on the outer sides, open where the stair meets the platform
      const tw = sg * (PLAT_OUT - 0.05), st = stairS(sg), cols = ["glassRed", "glassYellow", "glassGreen", "glassBlue", "glass", "glass"];
      const rows = [PLAT + 0.1, 8.6, 9.8, 10.95];
      for (const [a, b] of houseGap(HOUSE_S[0] + 0.15, HOUSE_S[1] - 0.15, [[st - 1.4, st + 1.4]])) {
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
  // Lift towers (brick, measured 15.6 m), a glazed strip on the street side, a dark-green cap
  for (const sg of [-1, 1]) {
    const ls = LIFT_S[sg], t0 = sg * (PLAT_OUT + 0.05), t1 = sg * (PLAT_OUT + 3.6);
    box(L("liftBrick"), ls - 1.8, ls + 1.8, 0, LIFT - 0.6, t0, t1);
    box(L("green"), ls - 1.9, ls + 1.9, LIFT - 0.6, LIFT, t0, t1 + sg * 0.1);
    quad(L("glass"), [ls - 0.6, 1.0, t1 + sg * 0.02], [ls + 0.6, 1.0, t1 + sg * 0.02], [ls + 0.6, LIFT - 1.2, t1 + sg * 0.02], [ls - 0.6, LIFT - 1.2, t1 + sg * 0.02], [0, 0, sg]);
    quad(L("frame"), [ls - 0.55, 0, t1 + sg * 0.02], [ls + 0.55, 0, t1 + sg * 0.02], [ls + 0.55, 2.2, t1 + sg * 0.02], [ls - 0.55, 2.2, t1 + sg * 0.02], [0, 0, sg]);
  }

  // ---------------------------------------------------------------- Stairs and fare houses (plain frame, Kedzie's west sidewalk)
  for (const sg of [-1, 1]) {
    const xc = -9.8, x0 = xc - 1.2, x1 = xc + 1.2, z0 = (sg * PLAT_OUT + xc * SA) / CA;
    const rise = 0.176, tread = 0.28, n = 21, segs = [];
    let z = z0 - sg * 0.3, y = PLAT;
    const flat = (len) => { segs.push([z, y, z + sg * len, y]); box(P("platform"), x0, x1, y - 0.3, y, z, z + sg * len); z += sg * len; };
    const flight = () => {
      const za = z, ya = y;
      for (let i = 0; i < n; i++) { y -= rise; box(P("step"), x0, x1, y - 0.2, y, z, z + sg * tread); z += sg * tread; }
      segs.push([za, ya, z, y]);
    };
    flat(1.8); flight(); flat(1.5);
    const zl = z; flight();
    for (const x of [x0 + 0.15, x1 - 0.15]) for (const dz of [0, -sg * 1.5]) box(P("green"), x - 0.12, x + 0.12, 0, PLAT - rise * n - 0.3, zl + dz - 0.12, zl + dz + 0.12);
    for (const [za, ya, zb, yb] of segs) {
      const len = Math.abs(zb - za), yAt = (zz) => ya + (yb - ya) * (zz - za) / (zb - za);
      for (const [x, nx] of [[x0 - 0.1, -1], [x1 + 0.1, 1]]) {
        beam(P("green"), [x, ya - 0.25, za], [x, yb - 0.25, zb], 0.12, 0.4);                      // stringer
        beam(P("green"), [x, ya + 2.65, za], [x, yb + 2.65, zb], 0.12, 0.15);                      // eave
        quad(P("glass"), [x, ya, za], [x, yb, zb], [x, yb + 2.6, zb], [x, ya + 2.6, za], [nx, 0, 0]);
        const k = Math.max(1, Math.round(len / 1.6));
        for (let i = 0; i <= k; i++) { const zz = za + (zb - za) * i / k; box(P("green"), x - 0.04, x + 0.04, yAt(zz) - 0.05, yAt(zz) + 2.6, zz - 0.04, zz + 0.04); }
      }
      quad(P("canopyRoof"), [x0 - 0.2, ya + 2.75, za], [x1 + 0.2, ya + 2.75, za], [x1 + 0.2, yb + 2.75, zb], [x0 - 0.2, yb + 2.75, zb], [0, 1, 0]);
      quad(P("soffit"), [x0 - 0.2, ya + 2.7, za], [x1 + 0.2, ya + 2.7, za], [x1 + 0.2, yb + 2.7, zb], [x0 - 0.2, yb + 2.7, zb], [0, -1, 0]);
    }
    // the fare house at the stair's foot: glass on a dark-green frame, a flat roof with a deep fascia
    const fa = z, fb = z + sg * 5.5, fx0 = -12.0, fx1 = -7.4, [za, zb] = [Math.min(fa, fb), Math.max(fa, fb)];
    box(P("concrete"), fx0, fx1, 0, 0.12, za, zb);
    box(P("green"), fx0 - 0.15, fx1 + 0.15, 3.0, 3.5, za - 0.15, zb + 0.15);
    for (const [xa, xb] of [[fx0, fx1]]) {
      quad(P("glass"), [xb, 0.12, za], [xb, 0.12, zb], [xb, 3.0, zb], [xb, 3.0, za], [1, 0, 0]);
      quad(P("glass"), [xa, 0.12, za], [xa, 0.12, zb], [xa, 3.0, zb], [xa, 3.0, za], [-1, 0, 0]);
      quad(P("glass"), [xa, 0.12, fb], [xb, 0.12, fb], [xb, 3.0, fb], [xa, 3.0, fb], [0, 0, sg]);
      for (let zz = za; zz <= zb + 0.01; zz += (zb - za) / 4) for (const x of [xa, xb]) box(P("green"), x - 0.05, x + 0.05, 0.12, 3.0, zz - 0.05, zz + 0.05);
      for (let x = xa; x <= xb + 0.01; x += (xb - xa) / 3) box(P("green"), x - 0.05, x + 0.05, 0.12, 3.0, fb - 0.05, fb + 0.05);
      for (const x of [xa, xb]) box(P("green"), x - 0.05, x + 0.05, 2.3, 2.38, za, zb);
      quad(P("frame"), [xc - 0.9, 0.12, fb + sg * 0.03], [xc + 0.9, 0.12, fb + sg * 0.03], [xc + 0.9, 2.3, fb + sg * 0.03], [xc - 0.9, 2.3, fb + sg * 0.03], [0, 0, sg]);
    }
    // a name sign on the fare house's fascia (street side)
    const Ts = T0(), Tf = T0();
    quad(Ts, [fx1 + 0.17, 3.05, (za + zb) / 2 + sg * 1.2], [fx1 + 0.17, 3.05, (za + zb) / 2 - sg * 1.2], [fx1 + 0.17, 3.45, (za + zb) / 2 - sg * 1.2], [fx1 + 0.17, 3.45, (za + zb) / 2 + sg * 1.2], [1, 0, 0],
      sg > 0 ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[1, 0], [0, 0], [0, 1], [1, 1]]);
    P("sign").p.push(...Ts.p); P("sign").u.push(...Ts.u);
  }

  // ---------------------------------------------------------------- 3. Hub32 (proposed; plain frame)
  const xE = KEDZIE_W, DB = 21.5, xB = xE - DB, xG = xE - 25.4, xW = xE - 39.4;
  const zN = lakeZ(KEDZIE_W) + 1.0, zS = MAYPOLE_Z, zA = zS - 16, zT1 = zA - 11, zT0 = zT1 - 5.5, zR = zS - 30;
  const G = 4.6, F = 3.1, TOP = G + 4 * F, TOWER = 19.5;
  const FL = [0, G, G + F, G + 2 * F, G + 3 * F];          // floor levels 1-5
  // A wall on a vertical plane from foot point o = [x, z] along unit d = [dx, dz] for len, facing n = (dz, -dx), y0..y1,
  // with recessed openings in rows: [{ y0, y1, wins: [[u0, u1, kind]] }]; kinds: w (window), s (window in a wood
  // surround), shop (storefront), door (recessed entrance), garage.
  const facade = (m, o, d, len, y0, y1, rows = [], depth = 0.22) => {
    const n = [d[1], 0, -d[0]], d3 = [d[0], 0, d[1]];
    const pt = (u, y, w = 0) => [o[0] + d[0] * u + n[0] * w, y, o[1] + d[1] * u + n[2] * w];
    const wq = (T, u0, u1, v0, v1, w = 0, nn = n) => quad(T, pt(u0, v0, w), pt(u1, v0, w), pt(u1, v1, w), pt(u0, v1, w), nn);
    const fbox = (T, u0, u1, v0, v1, w0, w1) => {
      wq(T, u0, u1, v0, v1, w1); wq(T, u0, u1, v0, v1, w0, n.map((x) => -x));
      quad(T, pt(u0, v1, w0), pt(u1, v1, w0), pt(u1, v1, w1), pt(u0, v1, w1), [0, 1, 0]);
      quad(T, pt(u0, v0, w0), pt(u1, v0, w0), pt(u1, v0, w1), pt(u0, v0, w1), [0, -1, 0]);
      quad(T, pt(u0, v0, w0), pt(u0, v1, w0), pt(u0, v1, w1), pt(u0, v0, w1), d3.map((x) => -x));
      quad(T, pt(u1, v0, w0), pt(u1, v1, w0), pt(u1, v1, w1), pt(u1, v0, w1), d3);
    };
    const W = P(m);
    const opening = (u0, u1, v0, v1, kind) => {
      const dep = kind === "door" ? 1.2 : kind === "shop" ? 0.35 : kind === "garage" ? 0.15 : depth;
      quad(W, pt(u0, v1, 0), pt(u1, v1, 0), pt(u1, v1, -dep), pt(u0, v1, -dep), [0, -1, 0]);
      quad(W, pt(u0, v0, 0), pt(u1, v0, 0), pt(u1, v0, -dep), pt(u0, v0, -dep), [0, 1, 0]);
      quad(W, pt(u0, v0, 0), pt(u0, v1, 0), pt(u0, v1, -dep), pt(u0, v0, -dep), d3);
      quad(W, pt(u1, v0, 0), pt(u1, v1, 0), pt(u1, v1, -dep), pt(u1, v0, -dep), d3.map((x) => -x));
      if (kind === "garage") { wq(P("frame"), u0, u1, v0, v1, -dep); return; }
      wq(P(kind === "shop" || kind === "door" ? "shopGlass" : "window"), u0, u1, v0, v1, -dep);
      const Fr = P("frame"), wf = -dep + 0.04;
      fbox(Fr, u0, u1, v0, v0 + 0.06, -dep, wf); fbox(Fr, u0, u1, v1 - 0.06, v1, -dep, wf);
      fbox(Fr, u0, u0 + 0.06, v0, v1, -dep, wf); fbox(Fr, u1 - 0.06, u1, v0, v1, -dep, wf);
      if (kind === "shop" || kind === "door") {
        const k = Math.max(1, Math.round((u1 - u0) / 1.5));
        for (let i = 1; i < k; i++) { const um = u0 + (u1 - u0) * i / k; fbox(Fr, um - 0.04, um + 0.04, v0, v1, -dep, wf); }
        const vt = Math.min(v0 + 3.0, v1 - 0.4); fbox(Fr, u0, u1, vt - 0.04, vt + 0.04, -dep, wf);
      } else {
        if (u1 - u0 > 1.5) { const um = (u0 + u1) / 2; fbox(Fr, um - 0.03, um + 0.03, v0, v1, -dep, wf); }
        fbox(P("coping"), u0 - 0.05, u1 + 0.05, v0 - 0.06, v0, -0.02, 0.06);                         // sill
      }
      if (kind === "s") {                                                                           // wood surround
        const Wd = P("wood");
        fbox(Wd, u0 - 0.14, u1 + 0.14, v1, v1 + 0.14, -0.02, 0.32); fbox(Wd, u0 - 0.14, u1 + 0.14, v0 - 0.14, v0, -0.02, 0.32);
        fbox(Wd, u0 - 0.14, u0, v0, v1, -0.02, 0.32); fbox(Wd, u1, u1 + 0.14, v0, v1, -0.02, 0.32);
      }
    };
    rows = rows.slice().sort((a, b) => a.y0 - b.y0);
    let y = y0;
    for (const row of rows) {
      if (row.y0 > y) wq(W, 0, len, y, row.y0);
      let u = 0;
      for (const [u0, u1, kind] of row.wins.slice().sort((a, b) => a[0] - b[0])) {
        if (u0 > u) wq(W, u, u0, row.y0, row.y1);
        opening(u0, u1, row.y0, row.y1, kind); u = u1;
      }
      if (u < len) wq(W, u, len, row.y0, row.y1);
      y = row.y1;
    }
    if (y < y1) wq(W, 0, len, y, y1);
    return { pt, fbox, wq };
  };
  // Window rows: n windows w wide on a p rhythm, centred on the wall; kind from a seeded draw
  const winRow = (floorY, len, { w = 1.4, h = 1.9, p = 3.6, sill = 0.9, wood = 0, seed = 1, shift = 0 }) => {
    const n = Math.max(1, Math.floor((len - 0.6) / p)), rr = rng(seed), st = (len - n * p) / 2 + (p - w) / 2 + shift;
    const wins = [];
    for (let i = 0; i < n; i++) { const u0 = st + i * p; if (u0 > 0.3 && u0 + w < len - 0.3) wins.push([u0, u0 + w, rr() < wood ? "s" : "w"]); }
    return { y0: floorY + sill, y1: floorY + sill + h, wins };
  };
  const shopRow = (len, segs) => ({ y0: 0.15, y1: 3.9, wins: segs.filter(([a, b]) => a >= 0.2 && b <= len - 0.2) });
  const upper = (len, o) => [2, 3, 4].map((f) => winRow(FL[f], len, { ...o, seed: (o.seed || 1) + f }));
  const KED = [0, 1], SOUTH = [-1, 0], NORTH = [1, 0], WEST = [0, -1];

  // Kedzie front: the two-story white base from Lake St to the white block, storefronts and recessed entrances
  {
    const len = zA - zN, segs = [];
    for (let u = 0.6; u + 6.6 < len; u += 7.6) {
      const c = u + 3.3, z = zN + c, kind = (z > zT0 && z < zT1) || Math.abs(z - (zT1 + zA) / 2) < 3.8 ? "door" : "shop";
      segs.push([u, u + 6.6, kind]);
    }
    facade("brick", [xE, zN], KED, len, 0, G + F, [shopRow(len, segs), winRow(FL[1], len, { w: 1.6, h: 1.8, p: 4.2, seed: 2 })]);
    box(P("frame"), xE - 0.05, xE + 0.25, G - 0.35, G - 0.1, zN, zA);                       // the storefronts' metal band
  }
  // the north block (dark metal, flush with Kedzie): Kedzie, Lake St and west faces; its podium on Lake St and the west
  facade("metal", [xE, zN], KED, zT0 - zN, G + F, TOP, upper(zT0 - zN, { wood: 0.45, seed: 10 }), 0.18);
  facade("metal", [xG, zN], NORTH, xE - xG, G + F, TOP, upper(xE - xG, { wood: 0.4, seed: 20 }), 0.18);
  facade("brick", [xG, zN], NORTH, xE - xG, 0, G + F, [
    { y0: 0.15, y1: 3.4, wins: [[3.0, 7.4, "garage"], [15.5, 22.0, "shop"]] }, winRow(FL[1], xE - xG, { w: 1.6, h: 1.8, p: 4.2, seed: 21 })]);
  facade("metal", [xG, zT0], WEST, zT0 - zN, G + F, TOP, upper(zT0 - zN, { wood: 0.5, seed: 30 }), 0.18);
  facade("brick", [xG, zT0], WEST, zT0 - zN, 0, G + F, [winRow(FL[1], zT0 - zN, { w: 1.4, h: 1.8, p: 4.2, seed: 31 })]);
  facade("brick", [xG, zR], WEST, zR - zT0, 0, G);                                        // party wall at the lot line
  facade("metal", [xB, zT0], SOUTH, xB - xG, G, TOP, [2, 3, 4].map((f) => ({ y0: FL[f] + 0.9, y1: FL[f] + 2.8, wins: [[1.3, 2.7, "w"]] })), 0.18);
  // the middle: dark metal set back 4 m behind a planted terrace; the bar's west side
  facade("metal", [xE - 4, zT1], KED, zA - zT1, G + F, TOP, upper(zA - zT1, { wood: 0.5, seed: 40, p: 3.4 }), 0.18);
  facade("metal", [xB, zA], WEST, zA - zT0, G + F, TOP, upper(zA - zT0, { wood: 0.45, seed: 50 }), 0.18);
  facade("brick", [xB, zA], WEST, zA - zT0, G, G + F, [winRow(FL[1], zA - zT0, { w: 1.4, h: 1.8, p: 4.2, seed: 51 })]);
  box(P("planting"), xE - 4, xE - 0.3, G + F, G + F + 0.35, zT1, zA);
  quad(P("glass"), [xE - 0.15, G + F, zT1], [xE - 0.15, G + F, zA], [xE - 0.15, G + F + 1.1, zA], [xE - 0.15, G + F + 1.1, zT1], [1, 0, 0]);
  box(P("coping"), xE - 0.3, xE, G + F - 0.05, G + F + 0.08, zT1, zA);
  // the white block at Maypole Ave: irregular punched windows (as in the rendering), all five stories
  {
    const rows = [shopRow(16, [[0.8, 7.4, "shop"], [8.6, 15.2, "shop"]])];
    for (let f = 1; f <= 4; f++) rows.push(winRow(FL[f], 16, { w: 1.0, h: 2.1, p: 2.9, seed: 60 + f, shift: ((f * 37) % 5 - 2) * 0.35 }));
    facade("brick", [xE, zA], KED, 16, 0, TOP, rows, 0.25);
    const rs = [shopRow(DB, [[0.8, 6.8, "shop"], [8.0, 14.0, "door"]])];
    for (let f = 1; f <= 4; f++) rs.push(winRow(FL[f], DB, { w: 1.0, h: 2.1, p: 3.1, seed: 70 + f, shift: ((f * 53) % 5 - 2) * 0.3 }));
    facade("brick", [xE, zS], SOUTH, DB, 0, TOP, rs, 0.25);
    const rw = []; for (let f = 1; f <= 4; f++) rw.push(winRow(FL[f], 16, { w: 1.0, h: 2.1, p: 3.2, seed: 80 + f }));
    facade("brick", [xB, zS], WEST, 16, G, TOP, rw, 0.25);
    facade("brick", [xE - 4, zA], NORTH, 4, G + F, TOP, [2, 3, 4].map((f) => ({ y0: FL[f] + 0.9, y1: FL[f] + 3.0, wins: [[1.4, 2.6, "w"]] })), 0.25);
  }
  // the tower with HUB 32 (from the podium's top), a strip of windows on Kedzie
  {
    const tx0 = xE - 6, tx1 = xE + 0.3;
    facade("metal", [tx1, zT0], KED, zT1 - zT0, G + F, TOWER, [2, 3].map((f) => ({ y0: FL[f] + 0.7, y1: FL[f] + 2.6, wins: [[2.25, 3.25, "w"]] })), 0.18);
    facade("metal", [tx1, zT1], SOUTH, tx1 - tx0, G + F, TOWER);
    facade("metal", [tx0, zT1], WEST, zT1 - zT0, TOP, TOWER);
    facade("metal", [tx0, zT0], NORTH, tx1 - tx0, TOP, TOWER);
    quad(P("hubSign"), [tx1 + 0.02, 15.0, zT1 - 0.5], [tx1 + 0.02, 15.0, zT0 + 0.5], [tx1 + 0.02, 19.0, zT0 + 0.5], [tx1 + 0.02, 19.0, zT1 - 0.5], [1, 0, 0],
      [[0, 0], [1, 0], [1, 1], [0, 1]]);
    box(P("roof"), tx0, tx1, TOWER - 0.05, TOWER, zT0, zT1);
    box(P("coping"), tx0 - 0.05, tx1 + 0.05, TOWER, TOWER + 0.12, zT0 - 0.05, zT1 + 0.05);
  }
  // the one-story rear part (retail and garage): storefront on Maypole Ave, party walls on the lot lines
  facade("brick", [xB, zS], SOUTH, xB - xW, 0, G, [shopRow(xB - xW, [[1.0, 8.0, "shop"], [9.2, 16.2, "shop"]])]);
  facade("brick", [xW, zS], WEST, zS - zR, 0, G);
  facade("brick", [xW, zR], NORTH, xG - xW, 0, G);
  // roofs, parapets and copings, rooftop units
  const roofRect = (x0, x1, z0, z1, y, wall, par = 0.6) => {
    box(P("roof"), x0, x1, y - 0.05, y, z0, z1);
    for (const [a, b, c, d] of [[x0, x1, z0, z0 + 0.25], [x0, x1, z1 - 0.25, z1], [x0, x0 + 0.25, z0, z1], [x1 - 0.25, x1, z0, z1]]) {
      box(P(wall), a, b, y, y + par, c, d);
      box(P("coping"), a - 0.03, b + 0.03, y + par, y + par + 0.08, c - 0.03, d + 0.03);
    }
  };
  roofRect(xB, xE, zA, zS, TOP, "brick");
  roofRect(xB, xE - 4, zT0, zA, TOP, "metal");
  roofRect(xG, xE, zN, zT0, TOP, "metal");
  roofRect(xW, xB, zR, zS, G, "brick", 0.5);
  roofRect(xG, xB, zT0, zR, G, "brick", 0.5);
  const rtu = [];
  for (const [x, z] of [[xB + 5, zN + 6], [xB + 5, zN + 13], [xB + 11, zN + 9], [xB + 6, zT1 + 3], [xB + 8, zA + 6], [xB + 14, zA + 10]]) rtu.push([x, TOP, z]);
  inst(plainG, "rooftop-units", "equipment", part((T) => { box(T, -1.1, 1.1, 0, 1.2, -0.65, 0.65); box(T, -0.9, 0.9, 1.2, 1.3, -0.5, 0.5); }), rtu);
  // two glass balconies on the north block's Kedzie front (rendering)
  for (const [f, z] of [[3, zT0 - 4.2], [4, zT0 - 4.2]]) {
    box(P("coping"), xE, xE + 1.5, FL[f] - 0.2, FL[f], z - 1.9, z + 1.9);
    quad(P("glass"), [xE + 1.48, FL[f], z - 1.9], [xE + 1.48, FL[f], z + 1.9], [xE + 1.48, FL[f] + 1.1, z + 1.9], [xE + 1.48, FL[f] + 1.1, z - 1.9], [1, 0, 0]);
    for (const zz of [z - 1.9, z + 1.9]) quad(P("glass"), [xE, FL[f], zz], [xE + 1.5, FL[f], zz], [xE + 1.5, FL[f] + 1.1, zz], [xE, FL[f] + 1.1, zz], [0, 0, 1]);
    box(P("frame"), xE + 1.44, xE + 1.52, FL[f] + 1.1, FL[f] + 1.15, z - 1.9, z + 1.9);
  }

  // ---------------------------------------------------------------- merge: one mesh per material per frame
  for (const [g, bufs, tag] of [[lineG, LB, "line"], [plainG, PB, "plain"]]) {
    for (const [name, T] of Object.entries(bufs)) {
      if (!T.p.length) continue;
      const mesh = new THREE.Mesh(geoOf(T), M[name]);
      mesh.name = `hub32-kedzie-${tag}-${name}`;
      g.add(mesh);
      tris += T.p.length / 9;
    }
  }
  const used = new Set();
  group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, groundNAVD88: 182.9 };
  return group;
}
