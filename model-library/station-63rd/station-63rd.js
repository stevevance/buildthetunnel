// 63rd St: Metra's station on the Metra Electric main line at 63rd St, in Woodlawn, between Dorchester and Blackstone
// Aves (Metra and the South Shore Line call there; built by the Illinois Central in 1903 as "Woodlawn"). On the X1 it is
// the stop south of 59th (University of Chicago), with 67th after it (the CrossTowner GTFS's crosstownerstation-63rd-street,
// named "63rd"). For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers): scenery in the opening's aerial
// (t = 0-5 s); the train never stops here. Built as the station is today: no Metra, CDOT or City reconstruction design for
// 63rd St was found (Metra's Metra Electric station programme names 59th/60th, not 63rd).
//
// The setting, measured:
//   - Tracks: OpenStreetMap (November 2026; the film's intro rails, city.introArea, are the same ways to 0.1 m): four
//     Metra Electric main tracks (ways 1467886289-1467886306, 1434240408-14, electrified), and east of them two of CN's
//     (1467886285-88, 1467886307-10; the film draws only the outer one). Straight here, bearing 9.8 degrees east of north;
//     the 63rd St bridge (bridge=yes, layer 1) from 14.8 m to 51.5 m north of the GTFS stop, 36.7 m long, its ends square
//     to 63rd St; the 64th St bridge 145-177 m south.
//   - Platforms: OSM ways 315946281 (west) and 315946283: two islands, the west one between the western pair of tracks
//     (3.6-128.5 m south of the stop), the east one between the eastern pair (3.2-130.8 m), each 4.7 m wide: their edges
//     1.7 m from each track's centre (as the film's islands). Shelters: OSM roofs 1529201211 and 822860241, 10 x 2.6 m,
//     at 32-44 m. Stairs: OSM steps 1529201200/1529201197 down off each platform's north end, a walk, then steps in a
//     tunnel (542923988/9, layer -1) under the stair houses (buildings 1529201196/5, 3.7 x 8 m) down to the bridge's south
//     abutment, and footways (542923990/1) under the bridge to 63rd St's south sidewalk.
//   - Heights: Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022 / DSM_2022). y = 0 is 63rd St under the bridge, 178.5 m
//     NAVD88 (178.4-178.7 at the deck's edges; 179.0-179.7 west of it, 178.6-179.0 east). Along the west island: the
//     bed 183.5-183.9, the ballast by the rails 183.9 (rail top taken as 184.05: RAIL 5.55), the platforms' deck 185.2-185.35
//     (DSM; 1.25 m over the rail), the bridge deck 184.15-184.2. Across mid-platform: the top 4.5-4.7 m over the ground
//     (179.2 west, 179.4 east). The DTM under the deck reads 179.5-182 (the piers, smeared): not used.
//   - Look, from two open photos (Commons, model-library/station-63rd/refs/): timber platforms, weathered grey decking on timber posts
//     with a dark fascia, a yellow edge, Metra's blue name signs on two posts, small glazed shelters with a blue band.
//
// Assumed (not measured): the bridge's girders 1.3 m deep (as the film draws them), so 4.1 m under it; steel columns
// under it in three rows (63rd St's two curbs, 16 m apart, and its median, where OSM splits it in two), every 4.6 m;
// the stair houses 3.0 m tall, tan, a door facing the platform; the two doorways in the south abutment (2.4 x 2.7 m,
// lit inside), 15 m of sidewalk under the bridge between them and the curb; the platform posts every 3 m; light poles;
// the names in the film's style (teal, "63rd", not Metra's blue). Left out: the catenary's portals (the film draws the
// wires), the unexplained third tunnel stair between CN's tracks (OSM 1529201201), fare machines, people.
//
// Sources: OpenStreetMap contributors (ODbL); ISGS / Cook County 2022 LiDAR; the CrossTowner GTFS (this repo); Wikimedia
// Commons photos by Zol87 and Adam Moss (CC BY-SA 2.0). model-library/station-63rd/station-63rd.md.
//
//   import { buildStation63rd, station63rdSite } from "./station-63rd.js";
//   scene.add(buildStation63rd({ THREE }));                              // with its setting: fill, tracks, bridge, street
//   scene.add(buildStation63rd({ THREE, film: true, railY: 5.33 }));     // only the station, on a scene's own embankment
//   style: "crosstowner" draws the platforms as the Rogers Park film's CrossTowner stops (islandStation in its cab-ride.js): concrete
//   decks, a long flat canopy edged in teal, hanging name signs, benches and wind screens. Assumed: there is no design for 63rd St.
//   looks: { ballast, grass, asphalt, rail, tie, tieShape } draws the setting in a scene's own materials, with real ties
//
// Coordinates: local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront): x = (lon - lon0) 111320 cos(lat0), z = (lat0 - lat) 111070. Pass { origin: STATION_63RD_CENTRE } to have
// the GTFS stop at (0, 0, 0). Needs a <canvas> (the signs). Counts (group.userData): 7,900 triangles and 24 materials
// standalone (the GLB); fewer in the film, without the setting.

const FILM_ORIGIN = [-87.620063, 41.863968];
export const STATION_63RD_CENTRE = [-87.590475, 41.780241];       // the CrossTowner GTFS stop, on the west island's line
const [S_LON, S_LAT] = STATION_63RD_CENTRE, KS = 111320 * Math.cos(S_LAT * Math.PI / 180);
const RAIL = 5.55;                                                 // rail top over 63rd St, measured (above)

// the tracks, metres from the stop (x east, z south), north to south (OSM)
const T1 = [[7.8, -138.9], [-7.5, -51.5], [-13.9, -14.7], [-37.3, 120.8], [-41.6, 145.4]];     // Metra Electric, westmost
const T2 = [[16.9, -146.1], [0.9, -51.5], [-5.9, -14.7], [-29.2, 122.4], [-33.4, 145.4]];
const T3 = [[19.8, -140.2], [4.4, -51.5], [-2.0, -14.7], [-7.4, 17.2], [-29.3, 145.4]];
const T4 = [[27.7, -139.4], [12.6, -51.5], [6.3, -14.8], [0.5, 18.5], [-21.3, 145.4]];
const CN1 = [[28.2, -118.8], [17.0, -51.5], [10.2, -14.8], [-17.1, 145.4]];                      // CN's inner (not in the film)
const CN2 = [[34.8, -108.9], [24.6, -51.6], [18.3, -14.8], [-8.9, 145.3]];                      // CN's outer
const xAt = (T, z) => {
  if (z <= T[0][1]) return T[0][0] + (T[1][0] - T[0][0]) * (z - T[0][1]) / (T[1][1] - T[0][1]);
  for (let i = 1; i < T.length; i++) if (z <= T[i][1] || i === T.length - 1) return T[i - 1][0] + (T[i][0] - T[i - 1][0]) * (z - T[i - 1][1]) / (T[i][1] - T[i - 1][1]);
};
const ROT = Math.atan2(-0.172, 1);                                 // a box turned to the line: its local z runs south along it
const E = 1.7 / Math.cos(ROT);                                     // a platform edge's x offset, 1.7 m square to a track
const ISL = [{ a: T1, b: T2, z0: 3.6, z1: 128.5, shelter: 37.5 }, { a: T3, b: T4, z0: 3.2, z1: 130.8, shelter: 39.5 }];
const ABUT_S = -14.75, ABUT_N = -51.5, CURB_S = -29.5, CURB_N = -45.5;   // the bridge's ends; 63rd St's curbs (assumed)

const toFilm = (origin) => {
  const ko = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return (x, z) => [(S_LON + x / KS - origin[0]) * ko, (origin[1] - S_LAT + z / 111070) * 111070];
};

// the embankment round the station, clear of the city layer's buildings and trees (only its top: the land west of the
// toe is Woodlawn Central's), and the sidewalk under the bridge
export function station63rdSite(origin = FILM_ORIGIN) {
  const f = toFilm(origin), r = [f(xAt(T1, -52) - 3, -52), f(xAt(CN2, -52) + 3, -52), f(xAt(CN2, 140) + 3, 140), f(xAt(T1, 140) - 3, 140)].flat();
  return [[...r, r[0], r[1]]];
}

// the islands in a scene's metres, for its riders: place(island 0 (west) or 1, metres south of the stop, 0..1 across from the west edge) -> [x, z]
export function station63rdPlaces(origin = FILM_ORIGIN) {
  const f = toFilm(origin);
  return { islands: ISL.map((I) => [I.z0, I.z1]), place: (i, z, k) => { const I = ISL[i], a = xAt(I.a, z) + E, b = xAt(I.b, z) - E; return f(a + (b - a) * k, z); }, canopy: (i) => [ISL[i].z0 + 9, ISL[i].z1 - 22], post: 8.5 * Math.cos(ROT) };
}

export function buildStation63rd({ THREE, origin = FILM_ORIGIN, film = false, railY = film ? 5.33 : RAIL, looks = null, style = "today" } = {}) {
  const group = new THREE.Group(); group.name = "station-63rd";
  const ko = 111320 * Math.cos(origin[1] * Math.PI / 180);
  group.position.set((S_LON - origin[0]) * ko, 0, (origin[1] - S_LAT) * 111070);
  group.scale.set(ko / KS, 1, 1);                                  // (x in the origin's metres: exact on the film's rails)
  const BED = railY - (film ? 0.03 : 0.15), PLAT = railY + (film ? 1.1 : 1.25), DECK_U = BED - 1.3;

  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, side: THREE.DoubleSide, ...o });
  const M = {
    deck: std(0x958e83), fascia: std(0x4a433b), yellow: new THREE.MeshBasicMaterial({ color: 0xf4c400, side: THREE.DoubleSide }),
    timber: std(0x3b352f), glass: std(0xa9c4cc, { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.35, depthWrite: false }),
    white: std(0xe4e6e3, { roughness: 0.6 }), blue: std(0x1d4f91, { roughness: 0.6 }), roof: std(0xd2d5d3, { roughness: 0.7 }),
    house: std(0x9a8a74), houseRoof: std(0x45474a), door: std(0x1f2326, { roughness: 0.5 }),
    lit: std(0xf3e2bf, { emissive: 0xf3dcb0, emissiveIntensity: 0.6 }), concrete: std(0xa3a69f, { roughness: 0.95 }),
    steel: std(0x3e4447, { roughness: 0.5, metalness: 0.5 }), column: std(0x4b5550, { roughness: 0.7, metalness: 0.3 }),
    lamp: std(0xffffff, { emissive: 0xfff4dc, emissiveIntensity: 0.9 }),
  };
  const signTex = (() => {
    const cv = document.createElement("canvas"); cv.width = 512; cv.height = 128;
    const c = cv.getContext("2d");
    c.fillStyle = "#0B7285"; c.fillRect(0, 0, 512, 128);
    c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 84px Helvetica, Arial, sans-serif";
    c.fillText("63rd", 256, 68);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  })();
  M.sign = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6, emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: 0.25 });

  // one merged mesh per material
  const parts = new Map(), o3 = new THREE.Object3D();
  const L = (mat) => { let l = parts.get(mat); if (!l) parts.set(mat, l = { pos: [], uv: [] }); return l; };
  const quad = (mat, a, b, c, d, uv = [0, 0, 1, 0, 1, 1, 0, 1]) => {
    const l = L(mat); l.pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    l.uv.push(uv[0], uv[1], uv[2], uv[3], uv[4], uv[5], uv[0], uv[1], uv[4], uv[5], uv[6], uv[7]);
  };
  const addGeo = (mat, geo) => {
    const n = geo.index ? geo.toNonIndexed() : geo; o3.updateMatrix(); n.applyMatrix4(o3.matrix);
    const l = L(mat); l.pos.push(...n.attributes.position.array); l.uv.push(...n.attributes.uv.array);
  };
  const box = (mat, x, y, z, w, h, d, rot = ROT) => { o3.position.set(x, y, z); o3.rotation.set(0, rot, 0); addGeo(mat, new THREE.BoxGeometry(w, h, d)); };
  const plane = (mat, x, y, z, w, h, rot) => { o3.position.set(x, y, z); o3.rotation.set(0, rot, 0); addGeo(mat, new THREE.PlaneGeometry(w, h)); };
  const beam = (mat, a, b, w, h) => {
    o3.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o3.rotation.set(0, 0, 0); o3.lookAt(b[0], b[1], b[2]);
    addGeo(mat, new THREE.BoxGeometry(w, h, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])));
  };
  const insts = [];                                                // repeated parts: [geometry, material, [[x, y, z, rot]]]
  const inst = (geo, mat) => { const r = [geo, mat, []]; insts.push(r); return r[2]; };
  // a strip between lateral functions a(z) and b(z) from z0 to z1 at heights ya, yb
  const strip = (mat, z0, z1, a, b, ya, yb, n = 8) => {
    for (let i = 0; i < n; i++) {
      const p = z0 + (z1 - z0) * i / n, q = z0 + (z1 - z0) * (i + 1) / n;
      quad(mat, [a(p), ya, p], [b(p), yb, p], [b(q), yb, q], [a(q), ya, q]);
    }
  };

  /* ---- the two island platforms: timber decks on posts, the fascia, the yellow edges; a shelter on each; at the north
          end steps down to a walk and the stair house over the stairs down to 63rd St; light poles and name signs ---- */
  const posts = inst(new THREE.BoxGeometry(0.22, 1, 0.22), M.timber);
  const poles = inst(new THREE.CylinderGeometry(0.07, 0.09, 1, 6), M.steel);
  const heads = inst(new THREE.BoxGeometry(0.35, 0.14, 0.9), M.lamp);
  const NEW = style === "crosstowner", grainy = looks?.concrete ?? ((c) => std(c));
  const N = NEW && { deck: grainy(0x9da19c), face: std(0x3a3d3f), teal: new THREE.MeshBasicMaterial({ color: 0x15a3bb, side: THREE.DoubleSide }), roof: std(0xc3c9cb, { roughness: 0.8, emissive: 0xc3c9cb, emissiveIntensity: 0.12 }), steel: std(0x2b2f31, { roughness: 0.6 }), rail: std(0x2f5fa8, { roughness: 0.55 }), wood: std(0x8a6a47), light: std(0xffffff, { emissive: 0xfff6e2, emissiveIntensity: 0.9 }) };
  for (const I of ISL) {
    const lo = (z) => xAt(I.a, z) + E, hi = (z) => xAt(I.b, z) - E, mid = (z) => (lo(z) + hi(z)) / 2;
    const { z0, z1 } = I;
    strip(NEW ? N.deck : M.deck, z0, z1, lo, hi, PLAT, PLAT, NEW ? 24 : 8);
    strip(M.yellow, z0, z1, (z) => lo(z) + 0.05, (z) => lo(z) + 0.65, PLAT + 0.012, PLAT + 0.012);
    strip(M.yellow, z0, z1, (z) => hi(z) - 0.65, (z) => hi(z) - 0.05, PLAT + 0.012, PLAT + 0.012);
    const under = NEW ? BED - 0.02 : PLAT - 0.4, side = NEW ? N.face : M.fascia;
    for (const e of [lo, hi]) strip(side, z0, z1, e, e, under, PLAT, NEW ? 24 : 4);
    for (const z of [z0, z1]) quad(side, [lo(z), under, z], [hi(z), under, z], [hi(z), PLAT, z], [lo(z), PLAT, z]);
    if (NEW) {
      const c0 = z0 + 9, c1 = z1 - 22, R = PLAT + 3.35, inn = (f, k) => (z) => f(z) + k, run = Math.cos(ROT), xz = (z, u) => [mid(z) + u * Math.cos(ROT), z - u * Math.sin(ROT)];
      const a = inn(lo, 0.82), b = inn(hi, -0.82);   // (2.5 m clear of each track's middle)
      strip(N.roof, c0, c1, a, b, R, R, 24); strip(N.roof, c0, c1, a, b, R + 0.14, R + 0.14, 24);
      for (const e of [a, b]) strip(N.teal, c0, c1, e, e, R - 0.14, R + 0.17, 24);
      for (const z of [c0, c1]) quad(N.teal, [a(z), R - 0.14, z], [b(z), R - 0.14, z], [b(z), R + 0.17, z], [a(z), R + 0.17, z]);
      const gap = 8.5 * run, n = Math.floor((c1 - c0 - 2) / gap);
      for (let i = 0; i <= n; i++) {
        const z = c0 + 1 + i * gap; box(N.steel, mid(z), PLAT + 1.67, z, 0.2, 3.34, 0.2);
        if (i === n) break; const m = z + gap / 2;
        box(N.light, mid(m), R - 0.04, m, 0.16, 0.05, 3.2);
        if (i % 2 === 0) {                                          // the name, facing each track
          for (const s of [-1, 1]) plane(M.sign, mid(m) + s * 0.03 * Math.cos(ROT), PLAT + 2.45, m - s * 0.03 * Math.sin(ROT), 2.9, 0.72, ROT + s * Math.PI / 2);
          for (const v of [-1.2, 1.2]) box(N.steel, mid(m) + v * Math.sin(ROT), PLAT + 3.08, m + v * Math.cos(ROT), 0.04, 0.56, 0.04);
        } else if (i % 4 === 1) {                                   // a bench, back to back seats
          box(N.wood, mid(m), PLAT + 0.45, m, 0.95, 0.06, 2.2); box(N.steel, mid(m), PLAT + 0.7, m, 0.05, 0.45, 2.2); for (const v of [-0.8, 0.8]) box(N.steel, mid(m) + v * Math.sin(ROT), PLAT + 0.21, m + v * Math.cos(ROT), 0.7, 0.42, 0.07);
        } else {                                                    // a wind screen
          box(M.glass, mid(m), PLAT + 1.2, m, 0.03, 1.9, 3.4); for (const v of [-1.72, 0, 1.72]) box(N.steel, mid(m) + v * Math.sin(ROT), PLAT + 1.15, m + v * Math.cos(ROT), 0.06, 2.3, 0.06);
        }
      }
      for (const z of [z0 + 4, z1 - 14, z1 - 4]) { poles.push([mid(z), PLAT + 2.2, z, ROT, 4.4]); heads.push([mid(z), PLAT + 4.4, z, ROT, 1]); }
      /* metal picket fences across the ends (Steven, 2026-12-27): all of the south one, and either side of the steps at the north one */
      const across = (z, u0, u1) => { const at = (u, y, sx, sy) => { const [x, w] = xz(z, u); box(N.rail, x, PLAT + y, w, sx, sy, 0.045); }, w = u1 - u0, n = Math.max(1, Math.round(w / 1.4)), k = Math.round(w / 0.15);
        for (let i = 0; i <= n; i++) at(u0 + w * i / n, 0.56, 0.06, 1.12); for (const [y, h] of [[0.14, 0.035], [0.98, 0.035], [1.12, 0.055]]) at((u0 + u1) / 2, y, w, h); for (let i = 1; i < k; i++) at(u0 + w * i / k, 0.56, 0.018, 0.84); };
      const halfW = (z) => (hi(z) - lo(z)) / 2 * Math.cos(ROT) - 0.85;   // (8 ft from each track's middle)
      across(z1 - 0.12, -halfW(z1), halfW(z1)); for (const [a, b] of [[-halfW(z0), -0.98], [0.98, halfW(z0)]]) if (b - a > 0.2) across(z0 + 0.12, a, b);
    }
    const H = PLAT - 0.4 - BED;                                    // the posts under the deck, in bents every 3 m
    if (!NEW) for (let z = z0 + 0.5; z < z1; z += 3) for (const f of [0.08, 0.5, 0.92]) posts.push([lo(z) + (hi(z) - lo(z)) * f, BED + H / 2, z, ROT, H]);
    if (!NEW) {
    // the shelter (10 x 2.6 m): glass round white posts, a roof with a blue band, a bench; open in the middle of each side
    const zs = I.shelter, xs = mid(zs), cs = Math.cos(ROT), sn = Math.sin(ROT);
    const at = (u, v) => [xs + u * cs + v * sn, zs - u * sn + v * cs];    // u across (east), v along (south), from its middle
    for (const v of [-5, -2.5, 0, 2.5, 5]) for (const u of [-1.3, 1.3]) { const [x, z] = at(u, v); box(M.white, x, PLAT + 1.3, z, 0.1, 2.6, 0.1); }
    for (const u of [-1.3, 1.3]) for (const [v0, v1] of [[-5, -1], [1, 5]]) { const [x, z] = at(u, (v0 + v1) / 2); box(M.glass, x, PLAT + 1.25, z, 0.03, 2.2, v1 - v0); }
    for (const v of [-5, 5]) { const [x, z] = at(0, v); box(M.glass, x, PLAT + 1.25, z, 2.6, 2.2, 0.03); }
    box(M.blue, xs, PLAT + 2.75, zs, 3.0, 0.3, 10.6); box(M.roof, xs, PLAT + 2.92, zs, 3.1, 0.04, 10.7);
    { const [x, z] = at(-0.9, 2.8); box(M.timber, x, PLAT + 0.45, z, 0.45, 0.08, 3.2); const [x2, z2] = at(-0.9, -2.8); box(M.timber, x2, PLAT + 0.45, z2, 0.45, 0.08, 3.2); }
    // the light poles, and the name signs on two posts (as Metra's stand), back to back, facing each track
    for (const z of [10, 25, 55, 75, 95, 118]) { poles.push([mid(z), PLAT + 2.2, z, ROT, 4.4]); heads.push([mid(z), PLAT + 4.4, z, ROT, 1]); }
    for (const z of [17, 64, 106]) {
      const x = mid(z);
      for (const dv of [-1.15, 1.15]) box(M.steel, x + dv * Math.sin(ROT), PLAT + 1.25, z + dv * Math.cos(ROT), 0.08, 2.5, 0.08);
      plane(M.sign, x + 0.03 * Math.cos(ROT), PLAT + 2.2, z - 0.03 * Math.sin(ROT), 2.4, 0.6, ROT + Math.PI / 2);
      plane(M.sign, x - 0.03 * Math.cos(ROT), PLAT + 2.2, z + 0.03 * Math.sin(ROT), 2.4, 0.6, ROT - Math.PI / 2);
    }
    }
    // north end: steps down to the bed (to about 2.6 m off the end), a walk on to the stair house's door
    const n = Math.max(5, Math.round((PLAT - BED) / 0.17)), rise = (PLAT - BED) / n, going = 2.6 / n;
    for (let i = 0; i < n - 1; i++) {
      const zt = z0 - (i + 0.5) * going, top = PLAT - (i + 1) * rise;
      box(M.concrete, mid(zt), (top + BED) / 2, zt, 1.8, top - BED, going + 0.01);
    }
    for (const s of [-0.95, 0.95]) {
      const xa = mid(z0) + s, xb = mid(z0 - 2.6) + s;
      if (NEW) {                                                   // blue, with pickets, as at 93rd St (Steven, 2026-12-27)
        const L = (u, h) => [xa + (xb - xa) * u, (PLAT + (BED - PLAT) * u) + h, z0 + 0.12 - 2.72 * u];
        for (const [h, w] of [[0.14, 0.035], [0.98, 0.035], [1.12, 0.055]]) beam(N.rail, L(0, h), L(1, h), 0.045, w);
        for (let i = 0; i <= 18; i++) { const post = i % 9 === 0, [x, y, z] = L(i / 18, post ? 0.56 : 0.56); box(N.rail, x, y, z, post ? 0.06 : 0.018, post ? 1.12 : 0.84, post ? 0.06 : 0.018); }
        continue;
      }
      beam(M.steel, [xa, PLAT + 0.95, z0 + 0.3], [xb, BED + 0.95, z0 - 2.6], 0.05, 0.05);
      box(M.steel, xb, BED + 0.48, z0 - 2.6, 0.05, 0.95, 0.05);
    }
    const zh1 = -2.6, zh0 = -10.6;                                 // the stair house (OSM: 3.7 x 8 m)
    strip(M.concrete, zh1, z0 - 2.6, (z) => mid(z) - 1.1, (z) => mid(z) + 1.1, BED + 0.05, BED + 0.05, 2);
    const zc = (zh0 + zh1) / 2;
    box(M.house, mid(zc), BED + 1.5, zc, 3.7, 3.0, 8.0);
    box(M.houseRoof, mid(zc), BED + 3.06, zc, 4.0, 0.14, 8.3);
    box(M.door, mid(zh1), BED + 1.1, zh1 + 0.03, 1.6, 2.2, 0.06);
    box(M.blue, mid(zh1), BED + 2.55, zh1 + 0.05, 2.4, 0.35, 0.05);
  }

  /* ---- 63rd St: the bridge's south abutment, with the two doorways the stairs come down to, the sidewalk under the
          bridge between it and the curb, and the columns under the deck ---- */
  const xw = xAt(T1, ABUT_S) - 3.6, xe = xAt(CN2, ABUT_S) + 3.6, doors = [xAt(T1, ABUT_S) + 4.4, xAt(T3, ABUT_S) + 4.4];   // the tunnel stairs' feet (-9.5, 2.4)
  const WALL_TOP = film ? DECK_U : BED, DW = 2.4, DH = 2.7, zf = ABUT_S;
  const wallSeg = (x0, x1, y0, y1) => { if (x1 - x0 > 0.01) box(M.concrete, (x0 + x1) / 2, (y0 + y1) / 2, zf + 0.4, x1 - x0, y1 - y0, 0.8, 0); };
  let xc = xw;
  for (const xd of doors) {
    wallSeg(xc, xd - DW / 2, 0, WALL_TOP); wallSeg(xd - DW / 2, xd + DW / 2, DH, WALL_TOP); xc = xd + DW / 2;
    box(M.lit, xd, DH / 2, zf + 2.4, DW, DH, 0.05, 0);                                     // lit inside: the stair's foot
    for (const s of [-1, 1]) box(M.concrete, xd + s * (DW / 2 + 0.1), DH / 2, zf + 1.6, 0.2, DH, 1.6, 0);
    box(M.concrete, xd, DH + 0.1, zf + 1.6, DW + 0.4, 0.2, 1.6, 0);
    box(M.steel, xd, DH + 0.05, zf - 0.04, DW + 0.5, 0.12, 0.1, 0);                           // a steel frame round it
    plane(M.sign, xd, DH + 0.55, zf - 0.03, 1.8, 0.45, Math.PI);                              // the name over it, facing 63rd St
  }
  wallSeg(xc, xe, 0, WALL_TOP);
  box(M.concrete, (xw + xe) / 2, 0.075, (zf + CURB_S) / 2, xe - xw, 0.15, zf - CURB_S, 0);   // the sidewalk under the bridge
  const cols = inst(new THREE.BoxGeometry(0.4, 1, 0.4), M.column);
  for (const zr of [CURB_S - 0.6, (CURB_S + CURB_N) / 2, CURB_N + 0.6]) for (let x = xAt(T1, zr) - 1; x < xAt(CN2, zr) + 1.5; x += 4.6) cols.push([x, DECK_U / 2, zr, 0, DECK_U]);

  /* ---- standalone: the setting (the film draws its own embankment, tracks, bridges, streets and ground) ---- */
  if (!film) {
    const grass = looks?.grass ?? std(0x6f7a4e), asphalt = looks?.asphalt ?? std(0x3c3e40), bed = looks?.ballast ?? std(0xb0aaa0), railM = looks?.rail ?? M.steel, gird = std(0x4b5550, { roughness: 0.7, metalness: 0.3 });
    const tieTex = (() => {
      const cv = document.createElement("canvas"); cv.width = 64; cv.height = 32; const c = cv.getContext("2d"), px = (m) => m / 2.6 * 64;
      c.fillStyle = "#b0aaa0"; c.fillRect(0, 0, 64, 32); c.fillStyle = "#857d72"; c.fillRect(px(0.05), 0, px(2.5), 13);
      c.fillStyle = "#c3c9cd"; for (const o of [1.3 - 0.7175, 1.3 + 0.7175]) c.fillRect(px(o - 0.04), 0, Math.max(1, px(0.08)), 32);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
    })();
    const ballast = std(0xffffff, { map: tieTex }), ties = looks?.tie && inst(looks.tieShape, looks.tie);   // (looks: a scene's own gravel, ties, rails, grass and pavement, so the setting matches what it runs into)
    const Z0 = -110, Z1 = 145, lw = (z) => xAt(T1, z) - 3.2, le = (z) => xAt(CN2, z) + 3.2;
    const spans = [[Z0, ABUT_N], [ABUT_S, Z1]];
    strip(bed, Z0, Z1, lw, le, BED, BED, 12);                                       // the top (ballast and walkways)
    for (const [a, b] of spans) {
      strip(grass, a, b, (z) => lw(z) - 2.6, lw, -0.05, BED, 6); strip(grass, a, b, le, (z) => le(z) + 2.6, BED, -0.05, 6);
    }
    for (const e of [lw, le]) strip(gird, ABUT_N, ABUT_S, e, e, DECK_U, BED + 0.3, 2);       // the plate girders over 63rd St
    strip(M.concrete, ABUT_N, ABUT_S, lw, le, DECK_U + 0.02, DECK_U + 0.02, 2);               // its soffit
    quad(M.concrete, [lw(ABUT_N), 0, ABUT_N], [le(ABUT_N), 0, ABUT_N], [le(ABUT_N), BED, ABUT_N], [lw(ABUT_N), BED, ABUT_N]);   // the north abutment
    for (const zz of [ABUT_N, ABUT_S]) for (const [e, s] of [[lw, -1], [le, 1]]) quad(M.concrete, [e(zz), -0.05, zz], [e(zz) + s * 2.6, -0.05, zz], [e(zz), BED, zz], [e(zz), BED, zz]);
    for (const T of [T1, T2, T3, T4, CN1, CN2]) {                  // each track: ties painted on a strip (or real ones), and its two rails
      if (ties) for (let z = Z0; z < Z1; z += 0.6) { const x = xAt(T, z); ties.push([x, railY - 0.14, z, Math.atan2(xAt(T, z + 0.5) - xAt(T, z - 0.5), 1) - Math.PI / 2, 1]); }
      for (let z = Z0; z < Z1; z += 15) {
        const z2 = Math.min(z + 15, Z1), a = xAt(T, z), b = xAt(T, z2), len = Math.hypot(b - a, z2 - z), v = len / 0.6;
        if (!ties) quad(ballast, [a - 1.3, BED + 0.03, z], [a + 1.3, BED + 0.03, z], [b + 1.3, BED + 0.03, z2], [b - 1.3, BED + 0.03, z2], [0, 0, 1, 0, 1, v, 0, v]);
        for (const o of [-0.7175, 0.7175]) beam(railM, [a + o, railY - 0.08, z], [b + o, railY - 0.08, z2], 0.08, 0.15);
      }
    }
    quad(asphalt, [-90, 0.04, CURB_N], [90, 0.04, CURB_N], [90, 0.04, CURB_S], [-90, 0.04, CURB_S]);   // 63rd St
    box(M.concrete, 0, 0.075, CURB_S + 2.25, 180, 0.15, 4.5, 0); box(M.concrete, 0, 0.075, CURB_N - 2.5, 180, 0.15, 5, 0);
  }

  for (const [mat, l] of parts) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(l.pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(l.uv, 2));
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat); group.add(m);
  }
  for (const [geo, mat, list] of insts) {
    const im = new THREE.InstancedMesh(geo, mat, list.length), q = new THREE.Object3D();
    list.forEach(([x, y, z, r, h], i) => { q.position.set(x, y, z); q.rotation.set(0, r, 0); q.scale.set(1, h, 1); q.updateMatrix(); im.setMatrixAt(i, q.matrix); });
    group.add(im);
  }
  let tris = 0; const mats = new Set();
  group.traverse((o) => { if (!o.isMesh) return; mats.add(o.material); const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; tris += n * (o.isInstancedMesh ? o.count : 1); });
  group.userData = { triangles: Math.round(tris), materials: mats.size };
  return group;
}
