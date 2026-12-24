// 875 N Michigan Ave (the John Hancock Center until 2018): SOM's X-braced tube (Bruce Graham, architect; Fazlur Khan,
// structural engineer; completed 1969), the tapered dark tower with the two white antennas at the north end of the
// downtown skyline. For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module.
// Version 2, 2026-12-23: the 11 details Steven approved (refs/DETAILS-2026-12-23.md).
// 17,401 triangles and 16 materials with the sunken plaza, 16,117 and 15 with the flat one; one mesh a material.
//
// What it draws, in the tower's own frame (its grid turned 1.0 degree counterclockwise from true north):
//   - The tapered tube, 80.77 x 50.29 m at grade to 48.77 x 30.48 m at the flat roof, 337.4 m, the long faces north and
//     south. The floors are painted on canvases in true meters: parking (to the 12th) with louvers under the windows,
//     offices (13-41), dark mechanical floors (42-43), the tall 44th, homes (45-92), the observatory floors, and the
//     crown: dark panels, a pale band, a thin black cap.
//   - The frame as raised bars, in one dark gray but the X's, lighter to show from far off: five X's and a half X on top on each face, a tie at every node, five
//     vertical columns a face, the outer two running into the corners at the roof, and the sloping corner columns.
//   - The roof: the black penthouse, its gear, and the long rig overhanging the southwest corner.
//   - The antennas: white tapering drums, lattices round a gray core, dishes and platforms; the east tip at 459.0 m.
//   - The base: a gray granite ground floor, a tall glass second floor set back behind the columns, slim canopies.
//   - The plaza on Michigan Ave with its D-shaped sunken court. The option "plaza":
//       "flat" (the default)  the court paved at grade, its steps only as tones. It's the default because the film
//                             passes no option, and its ground is flat at y = 0, which would hide a pit.
//       "sunken"              the court 4.4 m down, with steps, storefronts and the copper canopy. The scene's ground
//                             must be lower than that, or have a hole there.
//
// Where the numbers come from (more in 875-north-michigan.md):
//   Measured or published
//   - Footprint, center, turn, penthouse outline, canopies, antenna positions: OpenStreetMap, November 27, 2026. Sizes:
//     80.77 x 50.29 m at the base (SkyscraperPage), 160 x 100 ft at the top.
//   - Roof 337.4 m, flat to its edge; penthouse 343.6 m, gear to 346 m; the court's outline (56 x 18 m) and depth
//     (4.4 m): Cook County LiDAR, 2022.
//   - East antenna's tip: 459.0 m (FCC, ASR 1009012). West: 424.3 m (its published 285 ft over the roof; no FCC record).
//   - Read off photographs, by solving for the camera (two photos, about 3 px off on 1125 x 1500; they agree within
//     about 4 m): the ties at 142, 203.5, 257.5 and 306 m, the half X's peak at 328 m, the crown's bands, the 42nd-44th
//     floors, the antennas' sections, the rig's length (21 m) and place. The tie at 73 m and the braces' foot at 6 m
//     are inferred from the slope of the braces above.
//   - Columns: lines 12.19 m apart on the broad faces, 7.62 m on the narrow. Six bays at the base, the corner bays wider
//     (16.0 and 9.9 m) and closing to nothing at the roof: counted on the west face (hancock-base-2022-lemay.jpg); the
//     other faces assumed alike.
//   Assumed: the bars' widths and how proud they stand; floor levels between the ones above; panes a bay (6 and 4); the
//   blinds; light grime; the ground and second floors' heights (5 and 6 m); doors, mullions and outriggers; the rooftop
//   units and masts; the dishes and platforms; the steps' count (12) and curve; the storefronts in the court's wall; the
//   copper canopy's place and curve; the umbrellas, tables, railings, planters and trees; all colors, by eye from
//   photographs. No signs, names or artwork are drawn, though the real base and umbrellas have them.
//
//   import * as THREE from "three";
//   import { buildNorthMichigan875, northMichigan875Site } from "./875-north-michigan.js";
//   scene.add(buildNorthMichigan875({ THREE }));                       // or { THREE, origin, plaza: "sunken" }
//
// Coordinates are local meters, x east, z south, y up, from "origin" ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Pass { origin: NORTH_MICHIGAN_875_CENTRE } to have the tower's center at (0, 0, 0). It needs a browser
// (or another DOM with <canvas>): the facades are painted on canvas textures.
export const NORTH_MICHIGAN_875_CENTRE = [-87.623098, 41.898821];   // the center of the tube, +-1 m
const FILM_ORIGIN = [-87.620063, 41.863968];
const TURN = 1.0 * Math.PI / 180;                                     // the grid, counterclockwise from true north

// ---- the tube, in the tower's frame: u east, n north (z = -n), meters from the center ----
const BASE_W = 80.77, BASE_D = 50.29, TOP_W = 48.77, TOP_D = 30.48;
const ROOF = 337.4, PENT = 343.6;
const halfW = (y) => (BASE_W + (TOP_W - BASE_W) * (y / ROOF)) / 2;
const halfD = (y) => (BASE_D + (TOP_D - BASE_D) * (y / ROOF)) / 2;
// the X-braces' nodes at the corners; over the last, a half X that meets at mid-face at APEX
const TIES = [6, 73, 142, 203.5, 257.5, 306], APEX = 328;
const GRANITE = 5, SECOND = 11;                                       // tops of the granite ground floor and the glass second floor
const DARK0 = 327.4, BAND0 = 333.4, CAP0 = 336.4;                     // the crown: dark panels, the pale band, the black cap
// a floor's level: straight lines between the levels that photographs fix [floor, m]
const LEVELS = [[1, 0], [2, GRANITE], [3, SECOND], [21, 73], [38, 142], [42, 158], [44, 166], [45, 172], [56, 203.5], [75, 257.5], [93, 306], [98, DARK0]];
const level = (n) => {
  const i = Math.max(1, LEVELS.findIndex(([f]) => f >= n)), [a, ya] = LEVELS[i - 1], [b, yb] = LEVELS[i];
  return ya + ((yb - ya) * (n - a)) / (b - a);
};
const SPLIT = 172;                                                    // the facade's two canvases meet here, the 45th floor's level
// the antennas: OpenStreetMap's mast nodes [lon, lat]
const ANT_W = [-87.6232861, 41.8988133], ANT_E = [-87.6229116, 41.8988192];
const TIP_E = 459.0, TIP_W = 424.3;
// city-file outlines (film frame, meters east and south of the center): the penthouse and the canopies
const PENTHOUSE = [[-22.3, -6.5], [-18.9, -8.5], [15, -8.8], [15.3, 7.9], [-12.6, 8.2], [-12.6, 10.6], [-15.8, 10.6], [-22.3, 7.4]];
const CANOPIES = [
  [[-13.6, -25.9], [-13.7, -31.1], [0.3, -31.3], [0.4, -26.2]],                                   // north door (1282265436)
  [[-12.9, 26.6], [-12.7, 31.3], [13.7, 31], [13.6, 26.1]],                                       // south door (1282265437)
  [[-41.4, -14.7], [-44.5, -14.6], [-43.9, 15.9], [-40.8, 15.9]],                                 // Michigan Ave (1282293649)
  [[-62.3, 28.3], [-62.7, 27.5], [-59.1, 25.6], [-54.3, 19.8], [-52.1, 13.2], [-51, 10], [-49.3, 10.5], [-50, 13.4],
    [-51.9, 17.9], [-54.3, 21.9], [-56.9, 25.1], [-60.2, 27.4]],                                  // the curved one (1282293648)
];
// the sunken court (film frame): a D, its straight side along Michigan Ave at x, w wide, h half its length, deep
const COURT = { x: -66, w: 18, h: 28, deep: 4.4, steps: 12, tread: 0.5 };
// The site (film frame offsets from the center): the tower, its plaza to Michigan Ave's sidewalk and the canopies; not
// the parking helix to the east
const SITE = [[-67, -33], [46, -33], [46, 33], [-67, 33]];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The site as a closed ring of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's buildings
export function northMichigan875Site(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...NORTH_MICHIGAN_875_CENTRE), r = SITE.flatMap(([x, z]) => [cx + x, cz + z]);
  return [[...r, r[0], r[1]]];
}

// plaza: "flat" (the default: the court is paved at grade, for a scene whose ground is flat at y = 0, like the film's) or
// "sunken" (the court at its real depth, 4.4 m, with its steps; the ground under it must be lower or have a hole)
export function buildNorthMichigan875({ THREE, origin = FILM_ORIGIN, plaza = "flat" }) {
  const sunken = plaza === "sunken";
  const L = local(origin), [cx, cz] = L(...NORTH_MICHIGAN_875_CENTRE), g = new THREE.Group();
  g.name = "875-north-michigan";
  g.position.set(cx, 0, cz); g.rotation.y = TURN;                     // everything below is in the tower's frame (x = u, z = -n)
  // film-frame offsets (meters east, south of the center) to the tower's frame [u, n]
  const toUN = (dx, dz) => [dx * Math.cos(TURN) - dz * Math.sin(TURN), -(dx * Math.sin(TURN) + dz * Math.cos(TURN))];
  const lonlatUN = (ll) => { const [x, z] = L(...ll); return toUN(x - cx, z - cz); };
  let seed = 23;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)
  const rgb = (c, s = 1) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v * s)))).join(",")})`;

  // ======== the facade: two canvas pairs (color, and the sky the glass reflects), below and above SPLIT. Each holds the
  // broad face at its full base width on the left and the narrow face on the right, in true meters, so the columns and
  // panes stay vertical and the sloping corners cut them off ========
  const CS = 1024, BROAD = Math.round(CS * 0.6);
  const ALUM = [70, 68, 66], ALUM_E = [48, 51, 56];
  const canvas = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; return cv; };
  const tex = (cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  // [first floor, last floor, kind]
  const KINDS = [[1, 12, "park"], [13, 41, "office"], [42, 43, "mech"], [44, 44, "sky"], [45, 92, "home"], [93, 97, "obs"]];
  const paint = (y0, y1) => {
    const cvD = canvas(CS, CS), cvE = canvas(CS, CS), cD = cvD.getContext("2d"), cE = cvE.getContext("2d");
    const row = (y) => ((y1 - y) / (y1 - y0)) * CS;
    cD.fillStyle = rgb(ALUM); cD.fillRect(0, 0, CS, CS); cE.fillStyle = rgb(ALUM_E); cE.fillRect(0, 0, CS, CS);
    const both = (d, e, x, y, w, h) => { cD.fillStyle = d; cD.fillRect(x, y, w, h); cE.fillStyle = e; cE.fillRect(x, y, w, h); };
    for (const [x0, wpx, base, bay, panes] of [[0, BROAD, BASE_W, 12.1925, 6], [BROAD, CS - BROAD, BASE_D, 7.62, 4]]) {
      const pane = bay / panes, half = Math.ceil(base / 2 / pane), px = (m) => x0 + (m / base + 0.5) * wpx;
      const span = (m0, m1) => { const a = Math.max(x0, px(m0)), b = Math.min(x0 + wpx, px(m1)); return [a, b - a]; };
      for (let n = 3; n < 98; n++) {
        const lo = level(n), hi = level(n + 1); if (hi <= y0 || lo >= y1) continue;
        const kind = KINDS.find(([a, b]) => n >= a && n <= b)[2], h = hi - lo;
        const [sill, head] = { park: [0.36, 0.86], office: [0.3, 0.86], mech: [0.08, 0.9], sky: [0.1, 0.9], home: [0.34, 0.86], obs: [0.26, 0.86] }[kind];
        const top = row(lo + h * head), gh = row(lo + h * sill) - top;
        const tone = 0.92 + rnd() * 0.16;                             // floors differ a little
        // a shadow line under each spandrel, and light grime on the panels (assumed)
        both("rgba(20,20,22,0.35)", "rgba(10,10,12,0.35)", x0, row(lo + h) - 0.5, wpx, 1);
        let blind = false;
        for (let i = -half; i < half; i++) {
          const [x, w] = span(i * pane + 0.12, (i + 1) * pane - 0.12); if (w <= 0) continue;
          const s = tone * (0.84 + rnd() * 0.32);
          if (rnd() < 0.3) { cD.fillStyle = rnd() < 0.5 ? "rgba(30,28,26,0.10)" : "rgba(170,165,155,0.08)"; const [a, b] = span(i * pane, (i + 1) * pane); cD.fillRect(a, row(hi), b, row(lo) - row(hi)); }
          if (kind === "mech") {
            both(rgb([27, 27, 29], s), rgb([20, 21, 24], s), x, top, w, gh);
          } else if (kind === "park") {                               // windows, with louvers in the panel below
            both(rgb([50, 46, 42], s), rgb([74, 80, 90], s), x, top, w, gh);
            for (const f of [0.1, 0.19, 0.28]) both("rgb(44,43,42)", "rgb(22,23,25)", x, row(lo + h * f), w, 1);
          } else {
            const pale = kind === "home" ? 0.72 : kind === "office" ? 0.35 : kind === "sky" ? 0 : 0.15;
            both(rgb([52, 47, 42], s), rgb(kind === "sky" ? [120, 126, 132] : kind === "office" ? [104, 108, 112] : [74, 78, 84], s), x, top, w, gh);
            if (rnd() < 0.55) blind = rnd() < pale;                    // curtains and blinds, a few panes at a time
            if (blind) {
              const d = 0.6 + rnd() * 0.4;
              both(rgb([172, 165, 151], s), rgb([132, 130, 125], s), x, top, w, gh * d);
            }
          }
        }
      }
      if (y1 > DARK0) {
        const bar = (a, b, d, e) => { both(d, e, x0, row(b), wpx, row(a) - row(b)); };
        bar(DARK0, BAND0, rgb([58, 57, 56]), rgb([28, 29, 32]));
        for (let i = -half; i < half; i++) {
          const s = 0.9 + rnd() * 0.2, [x, w] = span(i * pane + 0.1, (i + 1) * pane - 0.1); if (w <= 0) continue;
          both(rgb([38, 37, 37], s), rgb([24, 25, 28], s), x, row(BAND0 - 0.4), w, row(DARK0 + 0.5) - row(BAND0 - 0.4));
          both(rgb([172, 184, 176], s), rgb([170, 184, 184], s), x, row(CAP0), w, row(BAND0) - row(CAP0));
        }
        bar(CAP0, ROOF, "#1c1c1d", "#141517");
      }
    }
    return [tex(cvD), tex(cvE)];
  };
  const [loD, loE] = paint(0, SPLIT), [hiD, hiE] = paint(SPLIT, ROOF);
  const one = (w, h, draw) => { const cv = canvas(w, h); draw(cv.getContext("2d"), w, h); const t = tex(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const speckle = (c, w, h, base) => {                                // gray granite, black and white grains
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h * 0.12; i++) { const v = rnd(); c.fillStyle = v < 0.45 ? "rgba(50,50,52,0.45)" : v < 0.8 ? "rgba(225,222,216,0.45)" : "rgba(120,116,112,0.5)"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 1.6, 1 + rnd() * 1.6); }
  };
  const granite = one(256, 256, (c, w, h) => { speckle(c, w, h, "#9c9a96"); c.fillStyle = "rgba(60,60,60,0.55)"; c.fillRect(0, 0, w, 1); c.fillRect(0, 0, 1, h); });
  const paving = one(256, 256, (c, w, h) => {                         // granite paving in 1.5 m squares (4 a tile)
    speckle(c, w, h, "#a5a29d");
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = rnd(); c.fillStyle = v < 0.5 ? `rgba(40,40,40,${0.12 * v})` : `rgba(255,250,240,${0.12 * (v - 0.5)})`; c.fillRect(i * 64, j * 64, 64, 64); c.fillStyle = "rgba(70,68,66,0.5)"; c.fillRect(i * 64, j * 64, 64, 1); c.fillRect(i * 64, j * 64, 1, 64); }
  });

  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, vertexColors: true, side: THREE.DoubleSide, ...o });
  const skin = (map, emissiveMap) => std({ map, emissive: 0xffffff, emissiveMap, emissiveIntensity: 0.34, roughness: 0.7, metalness: 0.05 });
  const MAT = {
    facadeLo: skin(loD, loE), facadeHi: skin(hiD, hiE),
    frame: std({ color: 0x5d5b57, emissive: 0x3c3f45, emissiveIntensity: 0.34, roughness: 0.65, metalness: 0.08 }),   // braces, ties, columns: the panels' color
    brace: std({ color: 0x8b8882, emissive: 0x62656a, emissiveIntensity: 0.4, roughness: 0.6, metalness: 0.08 }),   // the X's alone, lighter than the panels so they show from far off (Steven, 2026-12-23)
    dark: std({ color: 0x1f1f20, roughness: 0.6, metalness: 0.2 }),     // the penthouse, the cap, the rig, railings, umbrellas
    roof: std({ color: 0x6f6d69, roughness: 0.9 }),
    white: std({ color: 0xf0f1ee, roughness: 0.5, emissive: 0xe8eaec, emissiveIntensity: 0.16 }),   // the antennas' drums, the whip
    lattice: std({ color: 0xe8eae9, roughness: 0.55, emissive: 0xe2e4e6, emissiveIntensity: 0.14 }),
    core: std({ color: 0xaeb3b6, roughness: 0.7, emissive: 0xb8bdc2, emissiveIntensity: 0.1 }),   // the feed lines inside the masts
    pave: std({ map: paving, roughness: 0.95 }),
    granite: std({ map: granite, roughness: 0.75 }),
    glass: std({ color: 0x2e3439, roughness: 0.3, metalness: 0.2, emissive: 0x596168, emissiveIntensity: 0.2 }),   // the storefronts
    soffit: std({ color: 0xd8d6d0, roughness: 0.9 }),
    steel: std({ color: 0xb9bcbd, roughness: 0.5, metalness: 0.2 }),    // the handrails
    copper: std({ color: 0xb0683f, roughness: 0.5, metalness: 0.2 }),
    leaf: std({ color: 0x5f7f3c, roughness: 0.95 }),
    bark: std({ color: 0x5b4c3e, roughness: 0.95 }),
  };

  // ======== the geometry, gathered by material into one mesh each ========
  const B = {};
  const bt = (k) => B[k] || (B[k] = { p: [], n: [], t: [], c: [] });
  const P = (u, y, n) => [u, y, -n];
  const tri = (k, a, b, c, ta = [0, 0], tb = [0, 0], tc = [0, 0], s = 1) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const q = bt(k);
    for (const [p, t] of [[a, ta], [b, tb], [c, tc]]) { q.p.push(p[0], p[1], p[2]); q.n.push(nx, ny, nz); q.t.push(t[0], t[1]); q.c.push(s, s, s); }
  };
  const quad = (k, a, b, c, d, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], s = 1) => { tri(k, a, b, c, uv[0], uv[1], uv[2], s); tri(k, a, c, d, uv[0], uv[2], uv[3], s); };
  const addGeo = (k, geo, s = 1) => {
    const gg = geo.index ? geo.toNonIndexed() : geo, q = bt(k), Ps = gg.attributes.position, Ns = gg.attributes.normal, Ts = gg.attributes.uv;
    for (let i = 0; i < Ps.count; i++) {
      q.p.push(Ps.getX(i), Ps.getY(i), Ps.getZ(i)); q.n.push(Ns.getX(i), Ns.getY(i), Ns.getZ(i));
      q.t.push(Ts ? Ts.getX(i) : 0, Ts ? Ts.getY(i) : 0); q.c.push(s, s, s);
    }
    geo.dispose(); if (gg !== geo) gg.dispose();
  };
  const cyl = (k, u, n, y0, y1, r0, r1 = r0, seg = 16, caps = true, s = 1) => {
    const geo = new THREE.CylinderGeometry(r1, r0, y1 - y0, seg, 1, !caps); geo.translate(u, (y0 + y1) / 2, -n); addGeo(k, geo, s);
  };
  const up = new THREE.Vector3(0, 1, 0);
  const rod = (k, a, b, r, seg = 4, s = 1) => {                        // a cylinder from a to b ([u, y, n])
    const A = new THREE.Vector3(...P(...a)), Bv = new THREE.Vector3(...P(...b)), d = Bv.clone().sub(A), l = d.length();
    const geo = new THREE.CylinderGeometry(r, r, l, seg, 1, true);
    geo.applyMatrix4(new THREE.Matrix4().compose(A.clone().add(Bv).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(up, d.normalize()), new THREE.Vector3(1, 1, 1)));
    addGeo(k, geo, s);
  };
  // a flat polygon ([u, n], optional holes) at height y, texture in meters / tile
  const flat = (k, pts, y, tile = 6, s = 1, holes = []) => {
    const all = [...pts, ...holes.flat()];
    const tris = THREE.ShapeUtils.triangulateShape(pts.map(([u, n]) => new THREE.Vector2(u, n)), holes.map((h) => h.map(([u, n]) => new THREE.Vector2(u, n))));
    for (const [a, b, c] of tris) tri(k, P(all[a][0], y, all[a][1]), P(all[b][0], y, all[b][1]), P(all[c][0], y, all[c][1]),
      [all[a][0] / tile, all[a][1] / tile], [all[b][0] / tile, all[b][1] / tile], [all[c][0] / tile, all[c][1] / tile], s);
  };
  const prism = (k, pts, y0, y1, s = 1) => {                          // walls, top and bottom
    for (let i = 0; i < pts.length; i++) {
      const [u0, n0] = pts[i], [u1, n1] = pts[(i + 1) % pts.length];
      quad(k, P(u0, y0, n0), P(u1, y0, n1), P(u1, y1, n1), P(u0, y1, n0), undefined, s * 0.9);
    }
    flat(k, pts, y1, 6, s); flat(k, pts, y0, 6, s * 0.6);
  };

  const box = (k, u, y, n, w, h, d, s = 1, ry = 0) => { const geo = new THREE.BoxGeometry(w, h, d); geo.rotateY(ry); geo.translate(u, y, -n); addGeo(k, geo, s); };

  // ======== the tube ========
  // a point on face f, x meters right of its middle (seen from outside), at height y, o meters proud of it
  const wide = (f) => f === "S" || f === "N";
  const half = (f, y) => (wide(f) ? halfW(y) : halfD(y));
  const fm = (f, x, y, o = 0) => {
    const w = halfW(y) + o, d = halfD(y) + o;
    return f === "S" ? P(x, y, -d) : f === "N" ? P(-x, y, d) : f === "E" ? P(w, y, x) : P(-w, y, -x);
  };
  const SIDES = ["S", "N", "E", "W"];
  for (const f of SIDES) {
    const base = wide(f) ? BASE_W : BASE_D, u = (x) => (wide(f) ? (x / base + 0.5) * 0.6 : 0.6 + (x / base + 0.5) * 0.4);
    for (const [k, y0, y1, c0, c1] of [["facadeLo", SECOND, SPLIT, 0, SPLIT], ["facadeHi", SPLIT, ROOF, SPLIT, ROOF]]) {
      const a = half(f, y0), b = half(f, y1), v = (y) => (y - c0) / (c1 - c0);
      quad(k, fm(f, -a, y0), fm(f, a, y0), fm(f, b, y1), fm(f, -b, y1), [[u(-a), v(y0)], [u(a), v(y0)], [u(b), v(y1)], [u(-b), v(y1)]]);
    }
  }
  // a raised bar on face f: [x, y] of its four corners, counterclockwise from the lower left, o proud, its sides going back to "back"
  const bar = (k, f, c, o, s = 1, back = 0) => {
    const F = c.map(([x, y]) => fm(f, x, y, o)), Bk = c.map(([x, y]) => fm(f, x, y, back));
    quad(k, ...F, undefined, s);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(k, Bk[i], Bk[j], F[j], F[i], undefined, s * (i === 2 ? 1.08 : 0.82)); }
  };
  const HB = 0.7;                                                     // half the braces' width
  const COL = 0.56, CORNER = 0.64;                                    // how proud the columns and the corners stand
  for (const f of SIDES) {
    const e = (y, o) => half(f, y) + o;                               // the corner, o proud: where the neighbor's strip meets it
    // the ties at the nodes, and the edge beam over the glass second floor
    for (const y of [SECOND + 0.9, ...TIES.slice(1)]) { const d = y < 20 ? 0.85 : HB; bar("frame", f, [[-e(y, 0), y - d], [e(y, 0), y - d], [e(y, 0), y + d], [-e(y, 0), y + d]], 0.28, 0.97); }
    // the X's, and the half X on top
    for (let i = 0; i < TIES.length; i++) {
      const y0 = TIES[i], top = i === TIES.length - 1, y1 = top ? APEX : TIES[i + 1];
      const w0 = half(f, y0), w1 = top ? 0 : half(f, y1), d = HB / Math.cos(Math.atan2(y1 - y0, w0 + w1)), back = i ? 0 : -1.4;
      bar("brace", f, [[-w0, y0 - d], [w1, y1 - d], [w1, y1 + d], [-w0, y0 + d]], 0.38, 1, back);
      bar("brace", f, [[-w1, y1 - d], [w0, y0 - d], [w0, y0 + d], [-w1, y1 + d]], 0.47, 1, back);
    }
    // the vertical columns: four bays between the outer two, which run into the corners at the roof
    const bay = wide(f) ? 12.1925 : 7.62, cw = wide(f) ? 0.62 : 0.52;
    for (let i = -2; i <= 2; i++) {
      const s = 0.95 + rnd() * 0.1, x = i * bay, yt = Math.abs(i) === 2 ? 325 : CAP0 + 0.1, yb = GRANITE - 0.1;
      bar("frame", f, [[x - cw, yb], [x + cw, yb], [x + cw, yt], [x - cw, yt]], COL, s, -1.4);
    }
    // the corner columns
    for (const sg of [-1, 1]) {
      const a = (y) => sg * (half(f, y) - 1.0), b = (y) => sg * e(y, CORNER), y0 = GRANITE - 0.1, y1 = CAP0 + 0.1;
      const c = [[a(y0), y0], [b(y0), y0], [b(y1), y1], [a(y1), y1]];
      quad("frame", ...c.map(([x, y]) => fm(f, x, y, CORNER)), undefined, 1.02);
      quad("frame", fm(f, a(y0), y0, -1.4), fm(f, a(y0), y0, CORNER), fm(f, a(y1), y1, CORNER), fm(f, a(y1), y1, -1.4), undefined, 0.8);
    }
    // the black cap
    const c = CORNER + 0.1;
    quad("dark", fm(f, -e(CAP0, c), CAP0, c), fm(f, e(CAP0, c), CAP0, c), fm(f, e(ROOF, c), ROOF, c), fm(f, -e(ROOF, c), ROOF, c));
    quad("dark", fm(f, -e(CAP0, c), CAP0, c), fm(f, e(CAP0, c), CAP0, c), fm(f, e(CAP0, 0), CAP0, 0), fm(f, -e(CAP0, 0), CAP0, 0), undefined, 0.8);
  }
  const rect = (y, o) => { const w = halfW(y) + o, d = halfD(y) + o; return [[-w, -d], [w, -d], [w, d], [-w, d]]; };
  const ring = (k, y, o0, o1, y1 = y, s = 1) => { const a = rect(y, o0), b = rect(y1, o1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(k, P(a[i][0], y, a[i][1]), P(a[j][0], y, a[j][1]), P(b[j][0], y1, b[j][1]), P(b[i][0], y1, b[i][1]), undefined, s); } };

  // ======== the roof: flat to its edge ========
  ring("dark", ROOF, CORNER + 0.1, -1.1);
  flat("roof", rect(ROOF, -1.1), ROOF, 6);
  prism("dark", PENTHOUSE.map(([x, z]) => toUN(x, z)), ROOF - 0.5, PENT);
  // gear on the penthouse to 346 m, and a few small units and masts on the roof (assumed)
  for (const [u, n, w, h, d, s] of [[-7, 2, 8, 2.4, 5, 1.9], [4.5, -2, 6, 1.8, 6, 1.6], [9.5, 3, 3, 2.2, 3, 2.2]]) box("dark", u, PENT + h / 2 - 0.05, n, w, h, d, s);
  for (const [u, n, w, h, d] of [[19, 6, 3, 1.8, 4], [19.5, -7, 2.5, 1.4, 2.5], [4, 12, 5, 1.6, 2], [-8, 12, 3, 1.2, 2]]) box("roof", u, ROOF + h / 2 - 0.05, n, w, h, d, 0.85);
  for (let k = 0; k < 12; k++) { const u = -18 + rnd() * 36, n = (rnd() < 0.5 ? -1 : 1) * (10 + rnd() * 3), h = 2 + rnd() * 4; rod("lattice", [u, ROOF - 0.2, n], [u, ROOF + h, n], 0.09, 4); }
  // the long dark rig at the southwest corner, overhanging the west edge (probably for window washing)
  {
    const u0 = -29.4, u1 = -8.5, nn = [-15.6, -13.8], yy = [339.2, 340.9], N = 12, du = (u1 - u0) / N;
    for (const n of nn) for (const y of yy) rod("dark", [u0, y, n], [u1, y, n], 0.13, 4, 1.4);
    for (let i = 0; i <= N; i++) {
      const u = u0 + i * du;
      for (const n of nn) { rod("dark", [u, yy[0], n], [u, yy[1], n], 0.08, 4, 1.4); if (i < N) rod("dark", [u, yy[i % 2], n], [u + du, yy[1 - (i % 2)], n], 0.07, 4, 1.4); }
      for (const y of yy) rod("dark", [u, y, nn[0]], [u, y, nn[1]], 0.08, 4, 1.4);
    }
    box("dark", (u0 + u1) / 2, yy[0] + 0.12, -14.7, u1 - u0, 0.16, 1.5, 1.6);
    for (const u of [-20, -11.5]) { box("dark", u, ROOF + 0.95, -13.4, 1.6, 2, 2.2, 1.5); }
  }

  // ======== the antennas ========
  // a square lattice mast "w" wide from y0 to y1: four legs, a zigzag on each face every "p" meters, and inside it a gray
  // bundle of feed lines: the real steel is dense, and drawn as an empty frame it looked hollow (Steven, 2026-11-27)
  const lattice = (u, n, y0, y1, w, p = 2.4) => {
    const h = w / 2, C = [[-h, -h], [h, -h], [h, h], [-h, h]];
    box("core", u, (y0 + y1) / 2, n, w * 0.5, y1 - y0, w * 0.5);
    for (const [du, dn] of C) rod("lattice", [u + du, y0 - 0.2, n + dn], [u + du, y1, n + dn], 0.14, 5);
    const steps = Math.max(1, Math.round((y1 - y0) / p)), dy = (y1 - y0) / steps;
    for (let f = 0; f < 4; f++) {
      const [au, an] = C[f], [bu, bn] = C[(f + 1) % 4];
      for (let j = 0; j < steps; j++) {
        const ya = y0 + j * dy, yb = ya + dy, [pu, pn] = j % 2 ? [au, an] : [bu, bn], [qu, qn] = j % 2 ? [bu, bn] : [au, an];
        rod("lattice", [u + pu, ya, n + pn], [u + qu, yb, n + qn], 0.085, 3);
        rod("lattice", [u + au, yb, n + an], [u + bu, yb, n + bn], 0.07, 3);
      }
    }
  };
  const dish = (u, n, y, a, r, off) => {                              // a dish on a bracket, facing outward at angle a
    const cu = Math.cos(a), cn = Math.sin(a);
    rod("lattice", [u, y, n], [u + cu * off, y, n + cn * off], 0.12, 4);
    const geo = new THREE.CylinderGeometry(r, r * 0.55, 0.6, 12); geo.rotateZ(-Math.PI / 2); geo.rotateY(a); geo.translate(u + cu * off, y, -(n + cn * off)); addGeo("white", geo);
  };
  const deck = (u, n, y, r) => { cyl("lattice", u, n, y, y + 0.25, r, r, 12, true, 0.9); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, b = a + Math.PI / 6, q = (t, h) => [u + r * 0.96 * Math.cos(t), y + h, n + r * 0.96 * Math.sin(t)]; rod("lattice", q(a, 0.1), q(a, 1.2), 0.05, 3); rod("lattice", q(a, 1.2), q(b, 1.2), 0.05, 3); } };
  const [eu, en] = lonlatUN(ANT_E), [wu, wn] = lonlatUN(ANT_W);
  // east: the tapering drum, the lattice, its collar, the slim top
  cyl("white", eu, en, ROOF - 0.7, 368.5, 2.0, 1.55, 18, false); cyl("white", eu, en, 368.5, 370.5, 1.55, 1.0, 18, true);
  lattice(eu, en, 370.3, 429, 2.0);
  cyl("lattice", eu, en, 429, 431, 1.45, 1.45, 12, true, 0.75);
  cyl("white", eu, en, 431, 446, 0.5, 0.42, 10, true); cyl("white", eu, en, 446, TIP_E, 0.22, 0.06, 8, true);
  deck(eu, en, 356, 2.9); deck(eu, en, 398, 1.9);
  // west: the drum with its ring of panel antennas, the lattice, two slim tubes on top
  cyl("white", wu, wn, ROOF - 0.7, 365.5, 2.0, 1.55, 18, false); cyl("white", wu, wn, 365.5, 367.5, 1.55, 1.0, 18, true);
  lattice(wu, wn, 367.3, 408, 2.1);
  cyl("lattice", wu, wn, 408, 408.4, 1.4, 1.4, 8, true);
  for (const d of [-0.62, 0.62]) cyl("white", wu + d, wn, 408.3, TIP_W, 0.36, 0.36, 8, true);
  for (let y = 411; y < TIP_W; y += 3) rod("lattice", [wu - 0.62, y, wn], [wu + 0.62, y, wn], 0.12, 4);
  deck(wu, wn, 352, 3.1); deck(wu, wn, 360, 3.1);
  for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; box("lattice", wu + 2.9 * Math.cos(a), 356, wn + 2.9 * Math.sin(a), 0.35, 8, 0.7, 1, a); }
  for (const [u, n, y, a, r, off] of [[eu, en, 351, 2.6, 1.2, 2.5], [eu, en, 362, -0.5, 0.9, 2.3], [eu, en, 364, 4.1, 0.9, 2.3], [wu, wn, 348, 0.4, 1.3, 2.6], [wu, wn, 347, 3.5, 1.1, 2.6], [wu, wn, 364, -1.2, 0.9, 2.3], [wu, wn, 377, 0.2, 0.7, 1.9], [eu, en, 384, 3.3, 0.7, 1.9]]) dish(u, n, y, a, r, off);
  for (const y of [391, 393.5]) { rod("lattice", [wu, y, wn], [wu + 4.6, y, wn - 0.6], 0.1, 4); for (const d of [2.6, 3.6, 4.5]) rod("lattice", [wu + d, y - 1, wn - d * 0.13], [wu + d, y + 1, wn - d * 0.13], 0.07, 4); }

  // ======== the base: the granite ground floor and the glass second floor, set back behind the columns ========
  const wallQ = (k, f, x0, x1, y0, y1, w, s = 1) => {                 // an upright rectangle on a plane w outside face f's foot
    const pt = (x, y) => (f === "S" ? P(x, y, -(BASE_D / 2 + w)) : f === "N" ? P(-x, y, BASE_D / 2 + w) : f === "E" ? P(BASE_W / 2 + w, y, x) : P(-(BASE_W / 2 + w), y, -x));
    quad(k, pt(x0, y0), pt(x1, y0), pt(x1, y1), pt(x0, y1), [[x0 / 3, y0 / 3], [x1 / 3, y0 / 3], [x1 / 3, y1 / 3], [x0 / 3, y1 / 3]], s);
  };
  const OUT = 0.75;                                                   // the granite stands just outside the columns
  for (const f of SIDES) {
    const h = (wide(f) ? BASE_W : BASE_D) / 2 + OUT, bay = wide(f) ? 12.1925 : 7.62, xs = [-h, -2 * bay, -bay, 0, bay, 2 * bay, h];
    for (let i = 0; i < 6; i++) {
      const a = xs[i], b = xs[i + 1], m = Math.min(2.2, (b - a) * 0.17), door = (i === 2 || i === 3) && f !== "E", lo = door ? 0 : 0.6, hi = 3.9;
      wallQ("granite", f, a, a + m, 0, GRANITE, OUT); wallQ("granite", f, b - m, b, 0, GRANITE, OUT);
      wallQ("granite", f, a + m, b - m, hi, GRANITE, OUT); if (lo) wallQ("granite", f, a + m, b - m, 0, lo, OUT);
      wallQ("glass", f, a + m - 0.6, b - m + 0.6, lo - 0.05, hi + 0.3, OUT - 0.4, 0.95 + rnd() * 0.2);
      const n = Math.max(2, Math.round((b - a - 2 * m) / 2));
      for (let j = 0; j <= n; j++) { const x = a + m + ((b - a - 2 * m) * j) / n; wallQ("dark", f, x - 0.06, x + 0.06, lo, hi, OUT - 0.3); }
    }
    const g2 = h - OUT - 1.6;                                          // the second floor's glass, 1.6 m behind the frame
    wallQ("glass", f, -g2, g2, GRANITE, SECOND + 0.3, -1.6, 1.25);
    for (let x = -Math.floor(g2 / 2) * 2; x <= g2; x += 2) wallQ("dark", f, x - 0.07, x + 0.07, GRANITE, SECOND, -1.5);
    wallQ("dark", f, -g2, g2, 8.9, 9.05, -1.49);
  }
  {
    const a = rect(0, OUT), b = rect(0, -1.7), c = rect(SECOND, 0);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad("granite", P(a[i][0], GRANITE, a[i][1]), P(a[j][0], GRANITE, a[j][1]), P(b[j][0], GRANITE, b[j][1]), P(b[i][0], GRANITE, b[i][1]), [[0, 0], [20, 0], [20, 1], [0, 1]]);
      quad("soffit", P(c[i][0], SECOND, c[i][1]), P(c[j][0], SECOND, c[j][1]), P(b[j][0], SECOND, b[j][1]), P(b[i][0], SECOND, b[i][1]));
    }
  }
  // the canopies: slim dark slabs on outriggers from the wall, no posts
  CANOPIES.forEach((c, k) => {
    const pts = c.map(([x, z]) => toUN(x, z));
    if (k === 3) { prism("dark", pts, 3.3, 3.5, 1.3); for (const i of [0, 3, 6, 9]) { const q = pts[i], r = pts[(i + 2) % pts.length], u = q[0] * 0.8 + r[0] * 0.2, n = q[1] * 0.8 + r[1] * 0.2; rod("dark", [u, 0, n], [u, 3.35, n], 0.11, 6, 1.3); } return; }
    prism("dark", pts, 4.45, 4.6, 1.3);
    const [p0, p1, p2, p3] = pts, wall = k === 2 ? [p0, p3] : [p0, p3], tip = [p1, p2], N = k === 2 ? 12 : 6;
    for (let i = 0; i <= N; i++) {
      const t = 0.02 + (0.96 * i) / N, mix = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], w = mix(...wall), o = mix(...tip);
      const l = Math.hypot(w[0] - o[0], w[1] - o[1]), q = [w[0] + ((w[0] - o[0]) / l) * 0.9, w[1] + ((w[1] - o[1]) / l) * 0.9];   // into the wall
      rod("dark", [q[0], 4.72, q[1]], [o[0], 4.66, o[1]], 0.1, 4, 1.4);
    }
  });

  // ======== the plaza and its court ========
  const site = SITE.map(([x, z]) => toUN(x, z)), SEG = 32, { x: X0, w: CWD, h: CHL, deep, steps, tread } = COURT;
  const zs = Array.from({ length: SEG + 1 }, (_, i) => CHL * Math.sin(((i / SEG) * 2 - 1) * Math.PI / 2));
  const east = (z) => X0 + CWD * Math.sqrt(Math.max(0, 1 - (z / CHL) ** 2));
  // the edge of step i at z: the steps curve round the court, deeper toward its ends
  const edge = (i, z) => Math.min(east(z), X0 + tread * i + 4.5 * (z / CHL) ** 2 * (i / steps));
  const rise = deep / steps, at = (x, y, z) => { const [u, n] = toUN(x, z); return P(u, y, n); };
  const courtY = (x, z) => { let i = 0; while (i < steps && x > edge(i, z)) i++; return sunken ? -rise * i : 0; };
  const rim = zs.map((z) => toUN(east(z), z));
  flat("pave", site, 0.04, 6, 1, [rim]);
  const uvq = (pts) => pts.map(([x, z]) => [x / 6, z / 6]);
  for (let j = 0; j < SEG; j++) {
    const za = zs[j], zb = zs[j + 1];
    for (let i = 0; i <= steps; i++) {
      // tread i lies between edges i-1 and i; the last is the court's floor. Flat: the same pattern at grade, in tones
      const xa0 = i ? edge(i - 1, za) : X0, xb0 = i ? edge(i - 1, zb) : X0, xa1 = i === steps ? east(za) : edge(i, za), xb1 = i === steps ? east(zb) : edge(i, zb);
      const y = sunken ? -rise * i : 0.03, s = i === steps ? (sunken ? 0.9 : 0.78) : i % 2 ? 1.0 : sunken ? 0.95 : 0.88;
      if (i === 0) continue;                                           // (edge 0 is the straight side itself)
      if (sunken && xa0 < east(za) + 1e-6 && (xa1 > xa0 || xb1 > xb0 || i === 1)) quad("granite", at(xa0, y + rise, za), at(xb0, y + rise, zb), at(xb0, y, zb), at(xa0, y, za), [[za / 3, 0], [zb / 3, 0], [zb / 3, 0.12], [za / 3, 0.12]], 0.72);
      if (xa1 - xa0 < 1e-4 && xb1 - xb0 < 1e-4) continue;
      quad("pave", at(xa0, y, za), at(xb0, y, zb), at(xb1, y, zb), at(xa1, y, za), uvq([[xa0, za], [xb0, zb], [xb1, zb], [xa1, za]]), s);
    }
    if (sunken) {                                                      // the curved wall: granite, with the storefronts under it
      const ea = east(za), eb = east(zb), v = (y) => y / 3, shop = Math.abs(za + zb) / 2 < 17;
      const w = (k, y0, y1, d, s) => quad(k, at(ea - d, y0, za), at(eb - d, y0, zb), at(eb - d, y1, zb), at(ea - d, y1, za), [[za / 3, v(y0)], [zb / 3, v(y0)], [zb / 3, v(y1)], [za / 3, v(y1)]], s);
      w("granite", -deep, 0.04, 0, 0.9);
      if (shop) { w("glass", -deep + 0.1, -1.2, 0.12, 1); rod("dark", [...(([u, n]) => [u, -deep, n])(toUN(ea - 0.15, za))], [...(([u, n]) => [u, -1.2, n])(toUN(ea - 0.15, za))], 0.09, 4); }
    }
    // the railing round the curved side: black posts and rails, a stainless handrail
    const a = toUN(east(za) + 0.25, za), b = toUN(east(zb) + 0.25, zb);
    rod("dark", [a[0], 0, a[1]], [a[0], 1.05, a[1]], 0.05, 4);
    for (const y of [0.35, 0.7]) rod("dark", [a[0], y, a[1]], [b[0], y, b[1]], 0.02, 4);
    rod("steel", [a[0], 1.07, a[1]], [b[0], 1.07, b[1]], 0.045, 5);
  }
  if (sunken) {
    // the site's edge down to the court's floor, so the pit reads as cut into it
    for (let i = 0; i < 4; i++) { const a = site[i], b = site[(i + 1) % 4], l = Math.hypot(a[0] - b[0], a[1] - b[1]) / 3; quad("granite", P(a[0], -deep - 0.1, a[1]), P(b[0], -deep - 0.1, b[1]), P(b[0], 0.04, b[1]), P(a[0], 0.04, a[1]), [[0, 0], [l, 0], [l, 1.5], [0, 1.5]], 0.8); }
    // two handrails down the steps
    for (const z of [-7, 7]) {
      const p = (i, h) => { const x = edge(i, z), [u, n] = toUN(x, z); return [u, -rise * i + h, n]; };
      rod("steel", p(0, 1), p(steps, 1), 0.045, 5); for (const i of [0, 4, 8, 12]) rod("dark", p(i, i ? -0.05 : 0), p(i, 1), 0.04, 4);
    }
    // the copper canopy over the restaurant's door, at the court's south end by the wall (its place and curve assumed)
    const N = 16, Mx = 10, path = (t) => [-51.2 - 6.2 * t ** 1.5, -deep + 4.3 * Math.sin(Math.min(1, t * 1.7) * Math.PI / 2) + 0.7 * t, 17 - 13 * t];
    const pt = (i, j) => { const t = i / N, [x, y, z] = path(t), r = 0.35 + 1.9 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.14)) ** 0.8, a = Math.PI * (j / Mx); return at(x - r * Math.cos(a) * 0.9, Math.max(-deep, y - r + r * Math.sin(a)), z + r * Math.cos(a) * 0.35); };
    for (let i = 0; i < N; i++) for (let j = 0; j < Mx; j++) quad("copper", pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), undefined, 0.9 + rnd() * 0.2);
  }
  // black umbrellas over the tables (plain: the real ones carry a name)
  for (const [x, z] of [[-55.5, 13.5], [-58.6, 11], [-55, 8.8], [-58.4, 6.2], [-54.6, 4], [-58, 1.4], [-54.2, -0.8], [-57.6, -3.4]]) {
    const y = courtY(x, z), [u, n] = toUN(x, z);
    cyl("bark", u, n, y, y + 2.9, 0.04, 0.04, 5, false); cyl("dark", u, n, y + 2.25, y + 2.95, 1.9, 0.04, 4, false, 1.2);
    cyl("dark", u, n, y + 0.7, y + 0.76, 0.6, 0.6, 10, true); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.6; box("dark", u + 1.05 * Math.cos(a), y + 0.42, n + 1.05 * Math.sin(a), 0.45, 0.86, 0.45, 1.3, a); }
  }
  // young trees: on the court's north steps, and in low granite planters along the north and south walks (places assumed)
  const tree = (x, z, h, y = 0) => {
    const [u, n] = toUN(x, z); rod("bark", [u, y - 0.05, n], [u, y + h * 0.62, n], 0.09, 5);
    for (let k = 0; k < 6; k++) {
      const a = k * 1.05 + rnd(), r = k ? h * 0.17 : 0, R = h * (0.17 + rnd() * 0.06), geo = new THREE.IcosahedronGeometry(R, 1), q = geo.attributes.position;
      const off = {}; for (let i = 0; i < q.count; i++) { const key = [q.getX(i), q.getY(i), q.getZ(i)].map((v) => v.toFixed(2)).join(); const f = (off[key] ||= 0.8 + rnd() * 0.4); q.setXYZ(i, q.getX(i) * f, q.getY(i) * f * 1.1, q.getZ(i) * f); }
      const nm = geo.attributes.normal; for (let i = 0; i < q.count; i++) { const l = Math.hypot(q.getX(i), q.getY(i), q.getZ(i)); nm.setXYZ(i, q.getX(i) / l, q.getY(i) / l, q.getZ(i) / l); }
      geo.translate(u + r * Math.cos(a), y + h * (0.6 + (k % 3) * 0.12), -(n + r * Math.sin(a))); addGeo("leaf", geo, 0.8 + rnd() * 0.45);
    }
  };
  for (const [x, z] of [[-63.2, -11], [-60.8, -14.5], [-63.4, -17], [-60.5, -19.5], [-63.6, -22]]) tree(x, z, 5 + rnd() * 1.2, courtY(x, z));
  for (const z of [-30.2, 30.2]) for (const x of [-34, -25, 24, 33]) {
    const [u, n] = toUN(x, z); box("granite", u, 0.24, n, 5, 0.48, 1.8, 1, TURN); box("leaf", u, 0.55, n, 4.6, 0.3, 1.4, 0.9, TURN);
    tree(x, z, 5.6 + rnd() * 1.4, 0.4);
  }

  // ======== one mesh a material ========
  let triangles = 0;
  for (const [k, q] of Object.entries(B)) {
    if (!q.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(q.c, 3));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, MAT[k]);
    mesh.name = `875-north-michigan-${k}`;
    mesh.castShadow = true; mesh.receiveShadow = true;
    g.add(mesh);
    triangles += q.p.length / 9;
  }
  g.userData = { triangles, drawCalls: g.children.length };
  return g;
}
