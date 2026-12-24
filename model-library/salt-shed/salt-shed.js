// The Salt Shed: the Morton Salt Company's West Shed Building, 1357 N Elston Ave, the bulk-salt warehouse with "MORTON SALT"
// painted on its roof, beside the UP North tracks and the North Branch at Blackhawk St. Graham, Anderson, Probst & White,
// 1929-30 (contractor J. B. French & Co.), for Morton's "Elston Dock". Morton left in 2015; the complex became a Chicago
// Landmark on June 25, 2021 (the painted sign and the rooflines among its protected features), and Blue Star Properties and
// 16" On Center made it the music venue The Salt Shed (HBRA Architects, Aric Lasher; the outdoor Fairgrounds opened August 3,
// 2022, the indoor Shed, in this building, February 18, 2023). For the cab-ride film
// (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like museum-park.js and willis-tower.js. It replaces
// OpenStreetMap's box there (city-wide.js, building i = 37826: way 1316824002, "The Shed", 21.6 m from its "6 levels").
//
// Version 4 (2026-12-23) stands on a corrected plan: v1 to v3 had the shed 20 m too short, 2.6 degrees off and too far north,
// because the LiDAR grid they were measured on was squeezed north to south. 26,324 triangles, 32
// materials, 32 meshes.
//
// What it draws:
//   - The shed: its ends at z -22 and 66.5 (meters from SALT_SHED_CENTRE), 31.1 m wide over the eaves, 7.6 degrees east of south.
//     Concrete to 3.3 m, brick to the eaves at 5.45 m, the 41-degree roof of white ribbed panels to 15.9 m, the raised monitor
//     to 19.65 m, the stepped brick south gable and the bare rusted end of the monitor. On the west slope, "MORTON SALT",
//     "When It Rains It Pours" and the Morton Salt Girl. The gallery of 2022 along the east side.
//   - The tall block of the Packaging Buildings: a brick west bay with gray steel posts, a caged ladder, a bare frame on its roof
//     and, facing Elston, "SALT SHED" in gray letters in a bent black frame over "WINTRUST"; the rest in concrete block.
//   - The porch and its curved canopy along Elston, the wings with their ducts and units, the roof deck, the glazed east canopy, the
//     north Packaging Buildings, and the hipped garage by the river.
//   - The Fairgrounds: concrete with tire marks, the stage under its black pitched canopy, the mix shelter, the kept East Shed
//     frame over its brick stub, the conveyor's rusted pier and bridge, the pavilion, tents and picnic tables, the sheet-pile dock
//     wall with its planting strip; along Elston, the angled parking and planted islands.
//
// Where the numbers come from (all of it, with links and licenses, in salt-shed.md):
//   - Measured, plan (about +-1 m): USDA NAIP of July 2023 (0.3 m) and August 2025, and OpenStreetMap (ways 1316824000 the stage,
//     1316824002 the shed, 1316824024 the porch canopy, 1322976729-40 the Packaging Buildings' parts, 210307207 the garage,
//     1317723573 the mix shelter).
//   - Measured, heights: the 2022 Cook County LiDAR (the shed's section, the tall block's 15.4 and 16.6 m, the wings' 8.7 and 5.5 m,
//     the East Shed frame's 12.6 m). The conveyor pier's 15 m, the canopies and the windows' floors: Planned Development 1493's
//     elevations (City of Chicago, 2021 and 2026).
//   - Design and colors: photographs by Chicago YIMBY (January 2022), WBEZ (June 2024) and GBD Magazine, as private reference;
//     nothing is copied from them.
//   Assumed: the letterforms; the name's size (13.4 m long, its posts 4.2 m apart, worked out from one photograph's perspective)
//   and the bend in its frame; the roof lettering's height up the slope (+-0.5 m); the stage's clear height (12.5 m), its wings and
//   equipment; the bridge's height and slope; the garage's height (6.2 m to its eaves, 8.8 m ridge); the north buildings' heights to
//   about 1 m; the windows' and doors' exact places; the gallery's columns, railing and canopy; the bents' web pattern; the porch's
//   floor, ramp and steps; roof units' heights; every plant, tent, table and crate; the soft color on the west wall's panels, which
//   stands for murals that aren't copied.
//   Left out: the 2026 Planned Development changes that may not be built (the floating dock, the glass roof-deck and patio
//   enclosures, 23 new trees), vehicles, and the flag on the tall block.
//   Reference images: model-library/salt-shed/salt-shed.md.
//
//   import * as THREE from "three";
//   import { buildSaltShed, saltShedSite } from "./salt-shed.js";
//   scene.add(buildSaltShed({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass { origin: SALT_SHED_CENTRE } to have the shed's center at (0, 0, 0). It needs a browser (or another DOM
// with <canvas>): the roof, the walls and the sign are painted on canvas textures.
export const SALT_SHED_CENTRE = [-87.659204, 41.90618];          // the middle of the shed's ridge, +-0.5 m
const FILM_ORIGIN = [-87.620063, 41.863968];

// ---- the shed's own frame, in meters from the center: s across (to the east-north-east), t along (to the south-south-east) ----
const AX = [0.13226, 0.99122];                                   // along, as [x, z]: 7.6 degrees east of south
const EX = [0.99122, -0.13226];                                  // across
const OX = 0.1, OZ = 22.25;                                      // the middle of the ridge, meters from SALT_SHED_CENTRE
// the section (m above the street): the eaves at the roof's edge, its rise to 1, the edge and the walls (|s|), the monitor
const EAVE = 5.45, PITCH = 0.868, HALF = 15.55, WALL = 15.25, MON = 3.5, MON_EAVE = 18.25, RIDGE = 19.65;
const ZN = -22, ZS = 66.5;                                       // the ends: east-west lines, meters south of SALT_SHED_CENTRE
const COS = 1 / Math.hypot(1, PITCH);                            // the roof's run per meter of slope
const roofAt = (a) => EAVE + PITCH * (HALF - a);                 // the roof plane's height at |s| = a
const MON_FOOT = roofAt(MON);                                    // 15.91, where the roof meets the monitor
const tAt = (z, s) => (z - OZ - s * EX[1]) / AX[1];              // t on the east-west line z, at s
const OPEN_BAY = 5.8;                                            // the monitor's bare last bay at the south end (along z)
const PARAPET = 0.45;                                            // the south gable's thickness, and its steps' rise over the roof
const HIP = 6.5;                                                 // how far north of the end the sign's slope stops at its top
// the 2022 gallery along the east side: from the wall out to s1, between these t; the deck and the canopy
const GAL = { s1: 20.9, t0: tAt(-6.9, 21.4), t1: tAt(54.3, 21.4), deck: 4.25, rail: 1.1, canopyOut: 21.4, canopyY: 7.4, canopyRise: 0.1 };
// everything below is square to the street grid, x east and z south of SALT_SHED_CENTRE
// the kept East Shed frame: its walls' x, eaves, the flat top between its slopes, and the z of each bent
const ES = { x0: 22.4, x1: 45.6, eave: 5.9, top: 12.3, half: 4.2, zs: [54.9, 58.5, 62.1, 65.5] };
// the stage's canopy (OpenStreetMap's "Stage"), its clear height (assumed) and the mix shelter
const STAGE = { x0: 28, x1: 48, z0: 37, z1: 50.6, deck: 1.6, clear: 12.5, peak: 14.4 };
const MIX = { x0: 33.3, x1: 38.2, z0: -2, z1: 3.2 };
// the porch canopy's outer edge along Elston, north to south (OpenStreetMap), and the wall it hangs from
const PORCH = [[-35.4, -71.6], [-33.4, -67.3], [-31.5, -63.3], [-28.5, -57], [-26.9, -51], [-25.7, -46.5], [-24.7, -36], [-24, -27.4]], PWALL = -22.5;
// the dock's edge, north to south
const DOCK = [[77.2, -94.9], [72.9, -56], [59.1, 66.3]];
const dockX = (z) => { const [a, b, c] = DOCK, [p, q] = z < b[1] ? [a, b] : [b, c]; return p[0] + (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1]); };

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The ground the model stands on, as closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's
// buildings (and keeping trees off): the whole property, from the planted islands along Elston to the dock's edge.
export function saltShedSite(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...SALT_SHED_CENTRE);
  const ring = (pts) => [...pts, pts[0]].flatMap(([x, z]) => [cx + x, cz + z]);
  return [ring([[-38, -95.6], [77.4, -95.4], [73, -56], [59.6, 67], [-11.5, 67.2], [-27.5, 62], [-41, -52], [-38, -62]])];
}

export function buildSaltShed({ THREE, origin = FILM_ORIGIN }) {
  const L = local(origin), [cx, cz] = L(...SALT_SHED_CENTRE), g = new THREE.Group();
  g.name = "salt-shed";
  g.position.set(cx, 0, cz);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)
  const P = (s, t, y) => [OX + s * EX[0] + t * AX[0], y, OZ + s * EX[1] + t * AX[1]];              // the shed's frame to the group's
  const Pz = (s, z, y) => P(s, tAt(z, s), y);                                             // a point on the east-west line z
  const WEST = [-EX[0], 0, -EX[1]], EAST = [EX[0], 0, EX[1]], NORTH = [0, 0, -1], SOUTH = [0, 0, 1], UP = [0, 1, 0], DOWN = [0, -1, 0];
  const ALONG = [AX[0], 0, AX[1]], BACK = [-AX[0], 0, -AX[1]], EAST_ = [1, 0, 0], WEST_ = [-1, 0, 0];

  // ======== the geometry, collected a material at a time; each face turned to face `out` ========
  const B = {};
  const bin = (k) => B[k] || (B[k] = { p: [], n: [], t: [] });
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const tri = (k, a, b, c, ua, ub, uc, out) => {
    let n = unit(cross(sub(b, a), sub(c, a)));
    if (out && n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; n = n.map((v) => -v); }
    const q = bin(k);
    for (const [p, u] of [[a, ua], [b, ub], [c, uc]]) { q.p.push(p[0], p[1], p[2]); q.n.push(n[0], n[1], n[2]); q.t.push(u[0], u[1]); }
  };
  const UV1 = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const quad = (k, a, b, c, d, uv, out) => { uv = uv || UV1; tri(k, a, b, c, uv[0], uv[1], uv[2], out); tri(k, a, c, d, uv[0], uv[2], uv[3], out); };
  // a flat polygon given in its own 2-D coordinates (u, v), placed by `at`, triangulated (it may be concave)
  const poly = (k, pts2, at, uvOf, out) => {
    const tris = THREE.ShapeUtils.triangulateShape(pts2.map(([u, v]) => new THREE.Vector2(u, v)), []);
    for (const [i, j, l] of tris) tri(k, at(pts2[i]), at(pts2[j]), at(pts2[l]), uvOf(pts2[i]), uvOf(pts2[j]), uvOf(pts2[l]), out);
  };
  // a square-section member from p to q, w wide
  const beam = (k, p, q, w) => {
    const d = unit(sub(q, p)), u = unit(Math.abs(d[1]) < 0.9 ? cross(d, UP) : cross(d, [1, 0, 0])), v = cross(d, u), h = w / 2;
    const c = (o, a, b) => [o[0] + (u[0] * a + v[0] * b) * h, o[1] + (u[1] * a + v[1] * b) * h, o[2] + (u[2] * a + v[2] * b) * h];
    const R = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (let i = 0; i < 4; i++) {
      const [a0, b0] = R[i], [a1, b1] = R[(i + 1) % 4], m = [(a0 + a1) / 2, (b0 + b1) / 2];
      quad(k, c(p, a0, b0), c(p, a1, b1), c(q, a1, b1), c(q, a0, b0), null, [u[0] * m[0] + v[0] * m[1], u[1] * m[0] + v[1] * m[1], u[2] * m[0] + v[2] * m[1]]);
    }
    quad(k, ...R.map(([a, b]) => c(p, a, b)), null, d.map((x) => -x));
    quad(k, ...R.map(([a, b]) => c(q, a, b)), null, d);
  };

  // ======== the textures ========
  const canvas = (w, h, draw, repeat = false) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const FONT = '"Arial Black", "Helvetica Neue", Arial, "Liberation Sans", "DejaVu Sans", sans-serif';
  // ribs down the slope (or up the wall): a light face and a shadowed groove every `step` px
  const ribs = (c, w, h, step, dark = 0.06, light = 0.05) => {
    for (let x = 0; x < w; x += step) {
      c.fillStyle = `rgba(0,0,0,${dark})`; c.fillRect(x, 0, Math.max(1, step * 0.18), h);
      c.fillStyle = `rgba(255,255,255,${light})`; c.fillRect(x + step * 0.45, 0, Math.max(1, step * 0.22), h);
    }
  };
  const WHITE = "#e4e8e9", NAVY = "#1c2a4d";

  // ---- the west slope and its sign: t from T0 (the eave's north corner) to T1 (the monitor's south corner) across the canvas,
  //      the slope from the eaves (bottom) to the monitor (top). Elements are placed by their distance d from the north end at
  //      their height, as measured, and drawn upright on the slope ----
  const SL = (HALF - MON) / COS;                                  // 15.96 m of slope
  const T0 = tAt(ZN, -HALF), T1 = tAt(ZS, -MON), SW_ = 4096, SH_ = 1024, KXC = SW_ / (T1 - T0), KYC = SH_ / SL;
  const sOf = (sig) => -(HALF - sig * COS);                        // s at sig meters up the slope
  const cxOf = (t) => (t - T0) * KXC, cyOf = (sig) => SH_ - sig * KYC;
  const dT = (d, sig) => tAt(ZN, sOf(sig)) + d;                    // t at d from the north end, sig up the slope
  const signTex = canvas(SW_, SH_, (c, w, h) => {
    c.fillStyle = WHITE; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { c.fillStyle = `rgba(${rnd() < 0.5 ? "0,0,0" : "255,255,255"},${0.012 + rnd() * 0.02})`; c.fillRect(x, 0, 64, h); }
    // text fitted into a box [d0, d1] x [sig0 (baseline), sig0 + cap]
    const text = (str, d0, d1, sig0, cap, weight, italic) => {
      const mid = sig0 + cap / 2, x0 = cxOf(dT(d0, mid)), x1 = cxOf(dT(d1, mid)), y0 = cyOf(sig0), capPx = cap * KYC;
      c.font = `${italic ? "italic " : ""}${weight} 200px ${FONT}`;
      const m = c.measureText(str), asc = m.actualBoundingBoxAscent || 145, left = m.actualBoundingBoxLeft || 0;
      const wid = (m.actualBoundingBoxRight || m.width) + left;
      c.save(); c.translate(x0, y0); c.scale((x1 - x0) / wid, capPx / asc);
      if (!italic) c.transform(1, 0, -0.18, 1, 0, 0);              // an oblique of 10 degrees, as painted
      c.fillStyle = NAVY; c.textBaseline = "alphabetic"; c.fillText(str, left, 0); c.restore();
    };
    text("MORTON", 5.0, 45.6, 6.6, 7.7, 900, false);
    text("SALT", 48.4, 68.6, 6.6, 7.7, 900, false);
    text("When It Rains It Pours", 37.3, 69.6, 3.4, 2.5, 800, true);
    c.font = `700 70px ${FONT}`; c.fillStyle = NAVY; c.fillText("®", cxOf(dT(69.9, 5.2)), cyOf(5.4));
    // the Morton Salt Girl, walking north with her umbrella over her shoulder: drawn in meters (x along from her front shoe,
    // y up the slope from her heels), 10 m wide and 13.5 m tall, laid out from a photograph taken straight on
    const tG = dT(77.0, 8.5) - 5;
    const gx = (x) => cxOf(tG + x), gy = (y) => cyOf(1.8 + y);
    const INK = "#2b2a35", GOLD = "#f0b323", SKIN = "#f6ece0";
    const path = (pts, fill, stroke, lw = 0.12) => {
      c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(gx(x), gy(y)) : c.moveTo(gx(x), gy(y)))); c.closePath();
      if (fill) { c.fillStyle = fill; c.fill(); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw * KYC; c.lineJoin = "round"; c.stroke(); }
    };
    const line = (pts, stroke, lw) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(gx(x), gy(y)) : c.moveTo(gx(x), gy(y)))); c.strokeStyle = stroke; c.lineWidth = lw * KYC; c.lineCap = "round"; c.stroke(); };
    const ell = (x, y, rx, ry, rot = 0, a0 = 0, a1 = 2 * Math.PI, n = 28) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, ex = rx * Math.cos(a), ey = ry * Math.sin(a); p.push([x + ex * Math.cos(rot) - ey * Math.sin(rot), y + ex * Math.sin(rot) + ey * Math.cos(rot)]); } return p; };
    // the umbrella behind her: the dome, its scalloped rim, its ribs
    const rim = [[9.1, 6.6], [8.7, 7.0], [8.2, 6.3], [7.2, 7.4], [6.2, 7.4], [4.6, 8.0], [3.4, 7.9], [2.4, 8.4], [1.5, 8.2], [1.3, 9.4], [0.6, 9.8], [0, 11.1]];
    path([[0, 11.1], [0.6, 12.3], [1.9, 13.2], [3.8, 13.5], [5.9, 13.1], [7.8, 11.9], [9.1, 10.1], [9.9, 8.3], ...rim], "#b7a3dc", INK, 0.1);
    for (const p of [[1.5, 8.2], [3.4, 7.9], [6.2, 7.4], [8.2, 6.3]]) line([[4.4, 13.4], [(4.4 + p[0]) / 2 + (p[0] - 4.4) * 0.25, 11.2], p], "#8a76bb", 0.08);
    for (let i = 0; i < 22; i++) { const x = 0.4 + rnd() * 9.6, y = 9.4 + rnd() * 4.4; line([[x, y], [x - 0.4, y - 0.8]], "rgba(60,60,85,0.6)", 0.06); }
    line([[3.0, 8.3], [0.9, 7.0]], GOLD, 0.16); line(ell(0.55, 6.95, 0.42, 0.42, 0, Math.PI, 2 * Math.PI), GOLD, 0.2);   // the handle and its crook
    // legs and shoes
    path([[3.2, 6.0], [4.4, 5.9], [2.5, 1.1], [1.8, 1.4]], SKIN, INK, 0.09);
    path([[5.5, 5.6], [6.9, 5.5], [8.2, 1.4], [7.6, 1.3]], SKIN, INK, 0.09);
    path(ell(1.3, 0.95, 1.25, 0.42, -0.12), GOLD, INK, 0.09); path(ell(8.05, 0.85, 0.5, 0.8, 0.15), GOLD, INK, 0.09);
    // the dress, its puffed sleeve and arms; the white canister at her side
    path([[3.9, 9.7], [6.9, 9.7], [7.1, 8.4], [7.7, 5.5], [6.4, 5.2], [4.6, 5.7], [3.0, 5.9], [1.6, 6.3], [3.2, 8.2]], GOLD, INK);
    for (const p of [[2.7, 6.2], [4.2, 5.9], [5.8, 5.5], [7.0, 5.5]]) line([[4.4 + (p[0] - 4.4) * 0.35, 8.2], p], "rgba(150,95,5,0.6)", 0.07);
    path([[4.0, 9.3], [4.4, 8.6], [2.9, 8.0], [2.5, 8.3]], GOLD, INK, 0.08);
    path([[6.4, 9.7], [7.6, 9.2], [8.6, 8.0], [8.2, 7.6], [6.9, 7.7], [6.9, 8.2]], GOLD, INK, 0.09);
    path(ell(6.4, 8.2, 0.65, 0.75, 0.3), "#f8f8f6", INK, 0.09);
    // her head: yellow hair in a bob, the face to the north
    path(ell(4.95, 10.75, 1.4, 1.15), GOLD, INK, 0.09); path(ell(4.1, 10.25, 0.62, 0.62), SKIN, INK, 0.05);
    path(ell(4.75, 11.05, 1.15, 0.55, -0.15), GOLD); line([[3.75, 10.35], [4.0, 10.3]], INK, 0.07); line([[3.75, 9.95], [3.95, 9.9]], "#b5483c", 0.08);
    for (const x of [4.6, 5.2, 5.8]) line([[x, 11.6], [x + 0.25, 10.2]], "rgba(150,95,5,0.6)", 0.06);
    // the panels' corrugations over everything (the letters are painted on them), and a panel seam halfway up
    ribs(c, w, h, 0.2 * KXC, 0.07, 0.06);
    c.fillStyle = "rgba(0,0,0,0.05)"; c.fillRect(0, cyOf(SL / 2), w, 3);
  });
  const ribTex = canvas(256, 256, (c, w, h) => { c.fillStyle = WHITE; c.fillRect(0, 0, w, h); ribs(c, w, h, 256 / 15, 0.07, 0.06); c.fillStyle = "rgba(0,0,0,0.05)"; c.fillRect(0, 0, w, 2); }, true);
  // the monitor's walls: white ribbed panels, a dark louver band under the eave; 6 m a tile
  const monTex = canvas(512, 128, (c, w, h) => {
    c.fillStyle = WHITE; c.fillRect(0, 0, w, h); ribs(c, w, h, 512 / 30, 0.08, 0.05);
    c.fillStyle = "#4a4e52"; c.fillRect(0, h * 0.1, w, h * 0.12);
    c.fillStyle = "rgba(255,255,255,0.18)"; for (let y = h * 0.1; y < h * 0.22; y += 4) c.fillRect(0, y, w, 1);
  }, true);
  const brickTex = canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#8b7467"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let k = 0; k < 9; k++) {
      const f = 0.85 + rnd() * 0.3; c.fillStyle = `rgb(${Math.round(152 * f)},${Math.round(97 * f)},${Math.round(78 * f)})`;
      c.fillRect(((k + (r % 2) * 0.5) * 32) % w - 1, r * 8, 30, 7);
    }
  }, true);
  // the long walls, one canvas each, 0 at the north end: concrete to 3.3 m with pilaster joints every 4.9 m, the doors and (on
  // the west) the murals; brick from 3.3 m with a few bricked-up openings; a light coping under the eaves
  const WALL_TOP = roofAt(WALL), WALL_LEN = tAt(ZS, -WALL) - tAt(ZN, -WALL);
  const wallTex = (west) => canvas(2048, 256, (c, w, h) => {
    const kx = w / WALL_LEN, ky = h / WALL_TOP, Y = (y) => h - y * ky, X = (d) => d * kx;
    c.fillStyle = "#b3aea4"; c.fillRect(0, Y(3.3), w, Y(0) - Y(3.3));
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "60,55,50" : "230,225,215"},0.06)`; c.fillRect(rnd() * w, Y(3.3) + rnd() * 3.3 * ky, 6 + rnd() * 30, 3 + rnd() * 18); }
    for (let d = 4.9; d < WALL_LEN; d += 4.9) { c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(X(d - 0.25), Y(3.3), X(0.5), 3.3 * ky); c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(X(d - 0.25), Y(3.3), 2, 3.3 * ky); c.fillRect(X(d + 0.25), Y(3.3), 2, 3.3 * ky); }
    if (west) {                                                   // the painted panels: soft washes of color only (the murals aren't copied, or invented)
      const HUES = ["#b9473f", "#c98f3e", "#41739f", "#4f8a5c", "#76548d", "#b86b92"];
      for (let d = 4.9; d + 4.9 < WALL_LEN * 0.72; d += 4.9) {
        if (rnd() < 0.35 || (d > 5 && d < 10.5)) continue;
        for (let k = 0; k < 7; k++) { c.fillStyle = HUES[Math.floor(rnd() * HUES.length)]; c.globalAlpha = 0.16; c.beginPath(); c.ellipse(X(d + 1.2 + rnd() * 2.6), Y(0.9 + rnd() * 1.4), X(0.4 + rnd() * 0.7), (0.3 + rnd() * 0.5) * ky, rnd(), 0, 7); c.fill(); }
        c.globalAlpha = 1;
      }
      c.fillStyle = "#e6e6e1"; c.fillRect(X(5.6), Y(3.3), X(3.8), 3.3 * ky);  // the white truck door near the north end
      c.fillStyle = "rgba(0,0,0,0.12)"; for (let y = 0.3; y < 3.3; y += 0.3) c.fillRect(X(5.6), Y(y), X(3.8), 1);
    }
    const doors = west ? [2.6, 21.2, 42.9, 58.6, 74.0] : [17.5, 26.4, 35.2, 44.1, 52.9, 61.8, 70.6, 78.0];
    for (const d of doors) { c.fillStyle = "#3a3d40"; c.fillRect(X(d), Y(west ? 2.3 : 2.7), X(west ? 1.2 : 1.9), (west ? 2.3 : 2.7) * ky); c.fillStyle = "rgba(255,255,255,0.15)"; c.fillRect(X(d) + X(west ? 0.6 : 0.95), Y(2.6), 1, 2.6 * ky); }
    c.fillStyle = "#935f4d"; c.fillRect(0, Y(5.3), w, Y(3.3) - Y(5.3));                 // the brick
    for (let y = 3.3; y < 5.3; y += 0.15) { c.fillStyle = "rgba(210,190,170,0.18)"; c.fillRect(0, Y(y), w, 1); }
    for (let d = 2.0; d < WALL_LEN - 3; d += 9.8) { c.strokeStyle = "rgba(225,215,200,0.55)"; c.lineWidth = 2; c.strokeRect(X(d + rnd() * 2), Y(5.0), X(2.4), 1.4 * ky); }
    c.fillStyle = "#cbc5b8"; c.fillRect(0, Y(3.42), w, 0.12 * ky);                         // the sill between them
    c.fillStyle = "#d3cec4"; c.fillRect(0, 0, w, Y(5.3));                                    // the coping
  });
  const railTex = canvas(128, 64, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.fillStyle = "#2c2f32";
    c.fillRect(0, 0, w, 8); c.fillRect(0, h - 6, w, 6); c.fillRect(0, h * 0.55, w, 3); for (let x = 0; x < w; x += 5) c.fillRect(x, 0, 2, h);
  }, true);

  const speck = (c, w, h, n, dark, light, a) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? dark : light},${a * (0.4 + rnd())})`; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * w / 14, 2 + rnd() * h / 14); } };
  const cmuTex = canvas(256, 256, (c, w, h) => {                       // concrete block, 3.2 m a tile
    c.fillStyle = "#b9b4a8"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 16; r++) for (let k = -1; k < 8; k++) { const f = 0.93 + rnd() * 0.12; c.fillStyle = `rgb(${Math.round(188 * f)},${Math.round(183 * f)},${Math.round(171 * f)})`; c.fillRect((k + (r % 2) / 2) * 32 + 1, r * 16 + 1, 30, 14); }
  }, true);
  const roofTex = canvas(512, 512, (c, w, h) => {                       // white membrane, seams, ponding stains; 24 m a tile
    c.fillStyle = "#dedbd2"; c.fillRect(0, 0, w, h); speck(c, w, h, 160, "120,110,95", "255,255,255", 0.05);
    for (let x = 0; x < w; x += 64) { c.fillStyle = "rgba(90,85,75,0.13)"; c.fillRect(x, 0, 2, h); }
    for (let i = 0; i < 7; i++) { const x = 40 + rnd() * 430, y = 40 + rnd() * 430; for (let k = 5; k > 0; k--) { c.fillStyle = "rgba(125,84,45,0.09)"; c.beginPath(); c.ellipse(x, y, k * 5 + rnd() * 5, k * 2.4 + rnd() * 3, rnd() * 0.5, 0, 7); c.fill(); } }
  }, true);
  const winTex = canvas(128, 192, (c, w, h) => {                       // a black steel window, two panes by three
    c.fillStyle = "#1d1f21"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#5f7078"); gr.addColorStop(1, "#33414a"); c.fillStyle = gr; c.fillRect(9 + i * 58, 9 + j * 61, 51, 53); }
  });
  // the ground from x -45 to 80 and z -96 to 68: pale slabs with joints every 5 m, patches, and trucks' tire marks
  const GX = (x) => (x + 45) / 125, GZ = (z) => (z + 96) / 164;
  const groundTex = canvas(780, 1024, (c, w, h) => {
    c.fillStyle = "#c3beb2"; c.fillRect(0, 0, w, h); speck(c, w, h, 420, "95,90,80", "235,232,224", 0.05);
    c.fillStyle = "rgba(80,76,68,0.3)"; for (let x = -45; x < 80; x += 5) c.fillRect(GX(x) * w, 0, 1, h); for (let z = -96; z < 68; z += 5) c.fillRect(0, GZ(z) * h, w, 1);
    for (let i = 0; i < 34; i++) { const x = GX(34 + rnd() * 18) * w, y = GZ(4 + rnd() * 20) * h, r = 34 + rnd() * 70, a = rnd() * 6.3; c.strokeStyle = `rgba(70,66,60,${0.08 + rnd() * 0.12})`; c.lineWidth = 1.6; for (const d of [0, 11]) { c.beginPath(); c.arc(x, y, r + d, a, a + 0.6 + rnd() * 1.6); c.stroke(); } }
    c.strokeStyle = "#d9b32c"; c.lineWidth = 2; c.beginPath(); c.moveTo(GX(27) * w, GZ(-4) * h); c.lineTo(GX(33) * w, GZ(34) * h); c.stroke();   // (the yellow cable ramp across the grounds)
  });
  // the signs that are really there, on one canvas: the panel under the name, the canopy's, the stage's badge
  const signsTex = canvas(1024, 512, (c, w, h) => {
    c.fillStyle = "#17181a"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#f0efe9";
    const put = (str, font, x, y, wide) => { c.font = font; const k = wide / c.measureText(str).width; c.save(); c.translate(x, y); c.scale(k, 1); c.fillText(str, 0, 0); c.restore(); };
    put("WINTRUST", '110px Georgia, "Times New Roman", serif', 256, 84, 430); c.strokeStyle = "#8d8f91"; c.lineWidth = 6; c.strokeRect(6, 6, 500, 148);
    put("THE PORCHES", `700 70px ${FONT}`, 768, 80, 420);
    const y = 340; c.strokeStyle = "#f0efe9"; c.lineWidth = 12; c.beginPath();
    [[150, y], [215, y - 105], [809, y - 105], [874, y], [809, y + 105], [215, y + 105]].forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.stroke();
    put("SALT SHED", `900 150px ${FONT}`, 535, y + 8, 520); c.save(); c.translate(236, y); c.rotate(-Math.PI / 2); put("THE", `800 44px ${FONT}`, 0, 0, 90); c.restore();
  });
  const lettersTex = canvas(1024, 128, (c, w, h) => {                   // "SALT" on the left half, "SHED" on the right, a cell a letter
    c.clearRect(0, 0, w, h); c.font = `900 150px "Helvetica Neue", Arial, "Liberation Sans", sans-serif`; c.textAlign = "center"; c.fillStyle = "#fff";
    [..."SALTSHED"].forEach((ch, i) => { const mm = c.measureText(ch), wide = (mm.actualBoundingBoxRight + mm.actualBoundingBoxLeft) || 90; c.save(); c.translate((i + 0.5) * 128, h - 8); c.scale(92 / wide, 112 / (mm.actualBoundingBoxAscent || 108)); c.fillText(ch, 0, 0); c.restore(); });
  });

  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0, ...o });
  const MAT = {
    sign: std({ map: signTex, roughness: 0.85 }),
    roof: std({ map: ribTex, roughness: 0.85 }),
    monitor: std({ map: monTex, roughness: 0.8 }),
    monRoof: std({ color: 0xc9cdcf, roughness: 0.6 }),
    deck: std({ color: 0x9b9e9f, roughness: 0.85 }),
    trim: std({ color: 0xdfe3e4, roughness: 0.5 }),
    wallW: std({ map: wallTex(true), roughness: 0.9 }),
    wallE: std({ map: wallTex(false), roughness: 0.9 }),
    brick: std({ map: brickTex, roughness: 0.9 }),
    stone: std({ color: 0xc2b59e, roughness: 0.9 }),
    rust: std({ color: 0x874724, roughness: 0.85, metalness: 0.2 }),
    steel: std({ color: 0x2e3134, roughness: 0.6, metalness: 0.3 }),
    canopy: std({ color: 0xc6cacc, roughness: 0.6, metalness: 0.1 }),
    cmu: std({ map: cmuTex, roughness: 0.95 }),
    membrane: std({ map: roofTex, roughness: 0.95 }),
    win: std({ map: winTex, roughness: 0.55, metalness: 0.1 }),
    ground: std({ map: groundTex, roughness: 0.95 }),
    concrete: std({ color: 0xb7b2a7, roughness: 0.95 }),
    asphalt: std({ color: 0x5a5b5c, roughness: 0.95 }),
    soil: std({ color: 0x6b5a45, roughness: 1 }),
    leaf: std({ color: 0x5c7d3a, roughness: 1 }),
    shrub: std({ color: 0x74853f, roughness: 1 }),
    letters: std({ map: lettersTex, color: 0x9fa3a5, transparent: true, alphaTest: 0.5, roughness: 0.6 }),
    lettersBack: std({ map: lettersTex, color: 0x4a4d50, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7 }),
    signs: std({ map: signsTex, roughness: 0.6 }),
    black: std({ color: 0x17181a, roughness: 0.7 }),
    post: std({ color: 0x8d9194, roughness: 0.6, metalness: 0.2 }),
    duct: std({ color: 0xaeb4b8, roughness: 0.5, metalness: 0.2 }),
    roofDeck: std({ color: 0x66676a, roughness: 0.9 }),
    tent: std({ color: 0xeeeeea, roughness: 0.8 }),
    green: std({ color: 0x8d9a92, roughness: 0.6, metalness: 0.1 }),
    rail: std({ map: railTex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.3 }),
  };

  // ======== the shed ========
  const tN = (s) => tAt(ZN, s), tS = (s) => tAt(ZS, s);
  // the long walls, to the roof's underside
  for (const side of [-1, 1]) {
    const s = side * WALL, a = tN(s), b = tS(s), u0 = side < 0 ? 0 : 1, u1 = 1 - u0;
    quad(side < 0 ? "wallW" : "wallE", P(s, a, 0), P(s, b, 0), P(s, b, WALL_TOP), P(s, a, WALL_TOP), [[u0, 0], [u1, 0], [u1, 1], [u0, 1]], side < 0 ? WEST : EAST);
  }
  // the roof planes: the west one carries the sign; the east one plain panels (u: meters along / 3, v: meters of slope / 4)
  {
    const v = (a) => (HALF - a) / (HALF - MON);
    const a = [-HALF, tN(-HALF), EAVE], b = [-MON, tN(-MON), MON_FOOT], c = [-MON, tAt(ZS - HIP, -MON), MON_FOOT], d = [-HALF, tS(-HALF), EAVE];
    const uvW = (p) => [(p[1] - T0) / (T1 - T0), v(-p[0])];
    quad("sign", P(...a), P(...b), P(...c), P(...d), [a, b, c, d].map(uvW), [-EX[0], 1, -EX[1]]);
    quad("roof", P(...d), P(...c), Pz(-MON, ZS - 0.5, 10.5), Pz(-HALF, ZS - 0.5, EAVE - 0.05), null, [0, 0.5, 1]);   // (the white slope behind the south parapet)
    quad("roof", Pz(-MON, ZS - HIP, 10.4), Pz(-MON, ZS - 0.5, 10.4), Pz(-MON, ZS - 0.5, MON_FOOT), Pz(-MON, ZS - HIP, MON_FOOT), null, WEST);
    const e = [HALF, tN(HALF), EAVE], f = [MON, tN(MON), MON_FOOT], h = [MON, tS(MON), MON_FOOT], i = [HALF, tS(HALF), EAVE];
    const uvE = (p) => [p[1] / 3, (HALF - p[0]) / COS / 4];
    quad("roof", P(...e), P(...f), P(...h), P(...i), [e, f, h, i].map(uvE), [EX[0], 1, EX[1]]);
    // the fascias and soffits along the eaves
    for (const side of [-1, 1]) {
      const s = side * HALF, sw = side * WALL, out = side < 0 ? WEST : EAST;
      quad("trim", P(s, tN(s), EAVE - 0.3), P(s, tS(s), EAVE - 0.3), P(s, tS(s), EAVE), P(s, tN(s), EAVE), null, out);
      quad("trim", P(s, tN(s), EAVE - 0.3), P(s, tS(s), EAVE - 0.3), P(sw, tS(sw), EAVE - 0.3), P(sw, tN(sw), EAVE - 0.3), null, DOWN);
    }
  }
  // the monitor: its walls (from the roof to its eaves), its roof, its south end where the bare bay starts
  const ZM = ZS - OPEN_BAY;
  for (const side of [-1, 1]) {
    const s = side * MON, out = side < 0 ? WEST : EAST, a = tN(s), b = tAt(ZM, s);
    quad("monitor", P(s, a, MON_FOOT), P(s, b, MON_FOOT), P(s, b, MON_EAVE), P(s, a, MON_EAVE), [[a / 6, 0], [b / 6, 0], [b / 6, 1], [a / 6, 1]], out);
    quad("monRoof", P(s, a, MON_EAVE), P(s, b, MON_EAVE), P(0, tAt(ZM, 0), RIDGE), P(0, tN(0), RIDGE), null, [side * EX[0], 2, side * EX[1]]);
  }
  const monEnd = [[-MON, MON_FOOT], [MON, MON_FOOT], [MON, MON_EAVE], [0, RIDGE], [-MON, MON_EAVE]];
  poly("monitor", monEnd, ([s, y]) => Pz(s, ZM, y), ([s, y]) => [s / 6, (y - MON_FOOT) / (MON_EAVE - MON_FOOT)], SOUTH);
  // the bare bay: a flat deck at the monitor's foot, and the rusted frame (posts, eaves, rafters, ridge, braces)
  {
    const z2 = ZS - PARAPET;
    quad("deck", Pz(-MON, ZM, MON_FOOT), Pz(MON, ZM, MON_FOOT), Pz(MON, z2, MON_FOOT), Pz(-MON, z2, MON_FOOT), null, UP);
    const W = 0.25;
    for (const s of [-MON, MON]) {
      for (const z of [ZM, z2]) beam("rust", Pz(s, z, MON_FOOT), Pz(s, z, MON_EAVE), W);
      beam("rust", Pz(s, ZM, MON_EAVE), Pz(s, z2, MON_EAVE), W);
      beam("rust", Pz(s, ZM, MON_FOOT), Pz(s, z2, MON_EAVE), W * 0.7);
      beam("rust", Pz(s, ZM, MON_EAVE), Pz(s, z2, MON_FOOT), W * 0.7);
      beam("rust", Pz(s, z2, MON_EAVE), Pz(0, z2, RIDGE), W);
    }
    beam("rust", Pz(0, ZM, RIDGE), Pz(0, z2, RIDGE), W);
  }
  // the north gable: brick to the Packaging Buildings' roof (5.4 m), white panels above
  {
    const lo = 5.4;
    poly("brick", [[-WALL, 0], [WALL, 0], [WALL, lo], [-WALL, lo]], ([s, y]) => Pz(s, ZN, y), ([s, y]) => [s / 4, y / 4], NORTH);
    const gable = [[-WALL, lo], [WALL, lo], [WALL, WALL_TOP], [MON, MON_FOOT], [MON, MON_EAVE], [0, RIDGE], [-MON, MON_EAVE], [-MON, MON_FOOT], [-WALL, WALL_TOP]];
    poly("roof", gable, ([s, y]) => Pz(s, ZN, y), ([s, y]) => [s / 3, y / 4], NORTH);
  }
  // the south gable: brick, its parapet stepping up the roof (five steps a side, each 0.45 m over the roof at its inner end),
  // flat over the monitor's foot; PARAPET thick
  {
    const n = 5, run = (HALF - MON) / n, E2 = HALF - 0.15, top = (k) => roofAt(HALF - run * (k + 1)) + PARAPET;
    const right = [[E2, 0], [E2, top(0)]];                        // the east half, from its foot up the steps to the middle
    for (let k = 0; k < n; k++) {
      const sIn = HALF - run * (k + 1);
      if (k < n - 1) right.push([sIn, top(k)], [sIn, top(k + 1)]); else right.push([0, top(k)]);
    }
    const left = right.slice(0, -1).reverse().map(([s, y]) => [-s, y]);
    const outline = [...right, ...left];
    const z2 = ZS - PARAPET, uv = ([s, y]) => [s / 4, y / 4];
    poly("brick", outline, ([s, y]) => Pz(s, ZS, y), uv, SOUTH);
    poly("brick", outline, ([s, y]) => Pz(s, z2, y), uv, NORTH);
    for (let i = 0; i < outline.length; i++) {
      const p = outline[i], q = outline[(i + 1) % outline.length];
      if (Math.abs(p[1]) < 1e-6 && Math.abs(q[1]) < 1e-6) continue;                     // (the foot)
      const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], nrm = [q[1] - p[1], -(q[0] - p[0])];    // outward for this winding
      const d = unit(sub(Pz(mid[0] + nrm[0] * 0.01, ZS, mid[1] + nrm[1] * 0.01), Pz(mid[0], ZS, mid[1])));
      const L_ = Math.hypot(q[0] - p[0], q[1] - p[1]);
      quad("brick", Pz(p[0], ZS, p[1]), Pz(q[0], ZS, q[1]), Pz(q[0], z2, q[1]), Pz(p[0], z2, p[1]), [[0, 0], [L_ / 4, 0], [L_ / 4, 0.12], [0, 0.12]], d);
    }
  }

  // ======== the 2022 gallery along the east side ========
  {
    const { s1, t0, t1, deck, rail, canopyOut, canopyY, canopyRise } = GAL, s0 = WALL;
    // the deck slab
    quad("deck", P(s0, t0, deck), P(s1, t0, deck), P(s1, t1, deck), P(s0, t1, deck), null, UP);
    quad("steel", P(s0, t0, deck - 0.3), P(s1, t0, deck - 0.3), P(s1, t1, deck - 0.3), P(s0, t1, deck - 0.3), null, DOWN);
    quad("steel", P(s1, t0, deck - 0.3), P(s1, t1, deck - 0.3), P(s1, t1, deck), P(s1, t0, deck), null, EAST);
    for (const [t, out] of [[t0, BACK], [t1, ALONG]]) quad("steel", P(s0, t, deck - 0.3), P(s1, t, deck - 0.3), P(s1, t, deck), P(s0, t, deck), null, out);
    // the railing
    const len = t1 - t0;
    quad("rail", P(s1 - 0.05, t0, deck), P(s1 - 0.05, t1, deck), P(s1 - 0.05, t1, deck + rail), P(s1 - 0.05, t0, deck + rail), [[0, 0], [len / 1.2, 0], [len / 1.2, 1], [0, 1]], EAST);
    // the canopy: its top falls from where it meets the roof slope to its fascia at canopyOut; FD thick
    const topAt = (s) => canopyY + canopyRise * (canopyOut - s);
    const meet = (dy) => (EAVE + PITCH * HALF - canopyY + dy - canopyRise * canopyOut) / (PITCH - canopyRise);   // s where y = topAt(s) - dy meets the roof
    const FD = 0.5, sTop = meet(0), sBot = meet(FD);
    const A0 = [sTop, topAt(sTop)], A1 = [canopyOut, canopyY], A2 = [canopyOut, canopyY - FD], A3 = [sBot, topAt(sBot) - FD];
    quad("canopy", P(A0[0], t0, A0[1]), P(A1[0], t0, A1[1]), P(A1[0], t1, A1[1]), P(A0[0], t1, A0[1]), null, [canopyRise * EX[0], 1, canopyRise * EX[1]]);
    quad("steel", P(A3[0], t0, A3[1]), P(A2[0], t0, A2[1]), P(A2[0], t1, A2[1]), P(A3[0], t1, A3[1]), null, DOWN);
    quad("steel", P(A1[0], t0, A2[1]), P(A1[0], t1, A2[1]), P(A1[0], t1, A1[1]), P(A1[0], t0, A1[1]), null, EAST);
    for (const [t, out] of [[t0, BACK], [t1, ALONG]]) quad("steel", P(A0[0], t, A0[1]), P(A1[0], t, A1[1]), P(A2[0], t, A2[1]), P(A3[0], t, A3[1]), null, out);
    // the columns, and a beam under the deck and the canopy at each
    const n = 8;
    for (let i = 0; i <= n; i++) {
      const t = t0 + 0.2 + (len - 0.4) * i / n, s = s1 - 0.25;
      beam("steel", P(s, t, 0), P(s, t, topAt(s) - FD), 0.3);
      beam("steel", P(s0, t, deck - 0.45), P(s, t, deck - 0.45), 0.3);
    }
  }

  // ======== the parts square to the street grid: x east, z south ========
  const FACE = { N: [NORTH, -1, 0], S: [SOUTH, 1, 0], E: [EAST_, 0, -1], W: [WEST_, 0, 1] };
  // a convex prism: walls (uv in tiles of tu m), a top, and a bottom when it hangs
  const prism = (k, pts, y0, y1, { top = k, tu = 4, inward = false, tt = tu, under = y0 > 0.6 } = {}) => {
    const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, mz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    let run = 0;
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let n = [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l];
      if (n[0] * ((a[0] + b[0]) / 2 - mx) + n[2] * ((a[1] + b[1]) / 2 - mz) < 0) n = n.map((v) => -v);
      if (inward) n = n.map((v) => -v);
      quad(k, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[run / tu, y0 / tu], [(run + l) / tu, y0 / tu], [(run + l) / tu, y1 / tu], [run / tu, y1 / tu]], n);
      run += l;
    });
    if (top) poly(top, pts, ([x, z]) => [x, y1, z], ([x, z]) => [x / tt, z / tt], UP);
    if (under) poly(k, pts, ([x, z]) => [x, y0, z], ([x, z]) => [x / tt, z / tt], DOWN);
  };
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const box = (k, x0, x1, z0, z1, y0, y1, o) => prism(k, rect(x0, x1, z0, z1), y0, y1, o);
  const inset = (pts, d) => {                                         // a convex polygon drawn in by d
    const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, mz = pts.reduce((a, p) => a + p[1], 0) / pts.length, L_ = pts.map((a, i) => { const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; if (n[0] * (mx - a[0]) + n[1] * (mz - a[1]) < 0) n = [-n[0], -n[1]]; return [n[0], n[1], n[0] * a[0] + n[1] * a[1] + d]; });
    return pts.map((_, i) => { const p = L_[(i + pts.length - 1) % pts.length], q = L_[i], D = p[0] * q[1] - p[1] * q[0]; return [(p[2] * q[1] - p[1] * q[2]) / D, (p[0] * q[2] - p[2] * q[0]) / D]; });
  };
  // a flat-roofed building: walls, a stone coping, the parapet's inner face, the roof inside it (tint: its walls' material)
  const flat = (k, pts, h, { par = 0.45, roof = "membrane", tu = 4 } = {}) => {
    const q = inset(pts, 0.32);
    prism(k, pts, 0, h, { top: null, tu }); prism(k, q, h - par, h, { top: null, tu, inward: true, under: false });
    pts.forEach((a, i) => { const j = (i + 1) % pts.length, b = pts[j]; quad("stone", [a[0], h, a[1]], [b[0], h, b[1]], [q[j][0], h, q[j][1]], [q[i][0], h, q[i][1]], null, UP); });
    poly(roof, q, ([x, z]) => [x, h - par, z], ([x, z]) => [x / 24, z / 24], UP);
  };
  // an opening on a wall: face N, E, S or W, its middle (x, z on the wall's plane), width, sill and head
  const opening = (k, f, x, z, w, y0, y1, d = 0.09) => {
    const [o, ux, uz] = FACE[f], a = w / 2, F_ = (u, y, e) => [x + ux * u + o[0] * e, y, z + uz * u + o[2] * e];
    quad(k, F_(-a, y0, d), F_(a, y0, d), F_(a, y1, d), F_(-a, y1, d), UV1, o);
    for (const u of [-a, a]) quad("black", F_(u, y0, 0), F_(u, y0, d), F_(u, y1, d), F_(u, y1, 0), null, [ux * Math.sign(u), 0, uz * Math.sign(u)]);
    quad("stone", F_(-a - 0.1, y0, 0), F_(a + 0.1, y0, 0), F_(a + 0.1, y0, d + 0.08), F_(-a - 0.1, y0, d + 0.08), null, UP);
    quad("stone", F_(-a - 0.1, y0 - 0.16, d + 0.08), F_(a + 0.1, y0 - 0.16, d + 0.08), F_(a + 0.1, y0, d + 0.08), F_(-a - 0.1, y0, d + 0.08), null, o);
  };
  const row = (f, fixed, from, to, n, w, y0, y1, k = "win") => { for (let i = 0; i < n; i++) { const v = from + (to - from) * (i + 0.5) / n; opening(k, f, f === "N" || f === "S" ? v : fixed, f === "N" || f === "S" ? fixed : v, w, y0, y1); } };
  // a truss tower: four chords and a zigzag up each face
  const tower = (x, z, h, r = 0.3, k = "black", w = 0.1) => {
    const C4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of C4) beam(k, [x + a * r, 0, z + b * r], [x + a * r, h, z + b * r], w);
    const st = Math.max(1.5, r * 2.4), n = Math.floor(h / st);
    for (let f = 0; f < 4; f++) { const p = C4[f], q = C4[(f + 1) % 4]; for (let i = 0; i < n; i++) { const [a, b] = i % 2 ? [p, q] : [q, p]; beam(k, [x + a[0] * r, i * h / n, z + a[1] * r], [x + b[0] * r, (i + 1) * h / n, z + b[1] * r], w * 0.6); } }
  };
  // a lattice girder from p to q: two chords one above the other, d apart, and a zigzag
  const girder = (k, p, q, d, n, w = 0.1) => {
    const at = (f, dy) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f + dy, p[2] + (q[2] - p[2]) * f];
    beam(k, p, q, w); beam(k, at(0, d), at(1, d), w);
    for (let i = 0; i < n; i++) beam(k, at(i / n, i % 2 ? d : 0), at((i + 1) / n, i % 2 ? 0 : d), w * 0.7);
  };
  // foliage: a lumpy ball, ten sides by five rings
  const ball = (k, x, y, z, r, ry) => {
    const J = [], n = 9, v = 5, from = bin(k).p.length; for (let j = 0; j <= v; j++) { J.push([]); for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n, b = Math.PI * j / v, f = j % v ? 0.82 + rnd() * 0.34 : 1; J[j].push([x + Math.sin(b) * Math.cos(a) * r * f, y + Math.cos(b) * ry * f, z + Math.sin(b) * Math.sin(a) * r * f]); } }
    for (let j = 0; j < v; j++) for (let i = 0; i < n; i++) { const a = J[j][i], b = J[j][(i + 1) % n], c = J[j + 1][(i + 1) % n], d = J[j + 1][i], o = [(a[0] + c[0]) / 2 - x, (a[1] + c[1]) / 2 - y, (a[2] + c[2]) / 2 - z]; if (j) tri(k, a, b, c, [0, 0], [1, 0], [1, 1], o); if (j < v - 1) tri(k, a, c, d, [0, 0], [1, 1], [0, 1], o); }
    const q = bin(k); for (let i = from; i < q.p.length; i += 3) { const e = unit([(q.p[i] - x) / r, (q.p[i + 1] - y) / ry, (q.p[i + 2] - z) / r]); q.n[i] = e[0]; q.n[i + 1] = e[1]; q.n[i + 2] = e[2]; }   // (shaded round)
  };
  const tree = (x, z, h) => { beam("soil", [x, 0.1, z], [x, h * 0.6, z], 0.13); const r = h * 0.2; ball("leaf", x, h * 0.6, z, r * 1.15, h * 0.2); ball("leaf", x + r * 0.35, h * 0.8, z - r * 0.25, r * 0.85, h * 0.18); };

  // ---- the grounds: concrete from the buildings to the dock (6) ----
  poly("ground", [[-37.2, -95.2], DOCK[0], DOCK[1], DOCK[2], [-10, 66.3], [-22.4, -23], [-23.5, -46], [-29, -61], [-37.2, -72]], ([x, z]) => [x, 0.05, z], ([x, z]) => [GX(x), 1 - GZ(z)], UP);
  // the mix shelter
  {
    const { x0, x1, z0, z1 } = MIX, xm = (x0 + x1) / 2;
    for (const [x, z] of rect(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1)) beam("black", [x, 0, z], [x, 3.1, z], 0.12);
    box("black", x0 + 0.1, x1 - 0.1, z0 + 0.15, z1 - 0.3, 0.05, 1.25); box("black", x0, x1, z1 - 0.2, z1, 0.05, 3.0);
    quad("duct", [x0 - 0.2, 3.1, z0 - 0.2], [x0 - 0.2, 3.1, z1 + 0.2], [xm, 3.9, z1 + 0.2], [xm, 3.9, z0 - 0.2], null, [-1, 3, 0]); quad("duct", [x1 + 0.2, 3.1, z0 - 0.2], [x1 + 0.2, 3.1, z1 + 0.2], [xm, 3.9, z1 + 0.2], [xm, 3.9, z0 - 0.2], null, [1, 3, 0]);
    for (const [z, o] of [[z0 - 0.2, NORTH], [z1 + 0.2, SOUTH]]) tri("black", [x0 - 0.2, 3.1, z], [x1 + 0.2, 3.1, z], [xm, 3.9, z], [0, 0], [1, 0], [0.5, 1], o);
    quad("black", [x0 - 0.2, 3.08, z0 - 0.2], [x1 + 0.2, 3.08, z0 - 0.2], [x1 + 0.2, 3.08, z1 + 0.2], [x0 - 0.2, 3.08, z1 + 0.2], null, DOWN);
  }

  // ---- the stage (5): a black pitched canopy on trusses, facing north ----
  {
    const { x0, x1, z0, z1, deck, clear, peak } = STAGE, xm = (x0 + x1) / 2, e = clear + 0.9;
    box("black", x0 + 1, x1 - 1, z0 + 1, z1 - 0.8, 0.05, deck, { top: "roofDeck" });
    box("black", x0 + 1, x1 - 1, z1 - 0.7, z1 - 0.5, deck, clear);                              // the back drape
    for (const x of [x0, x1]) for (const z of [z0 + 0.4, (z0 + z1) / 2, z1 - 0.4]) tower(x, z, clear);
    for (const [z, o] of [[z0, NORTH], [z1, SOUTH]]) poly("black", [[x0 - 0.5, clear], [x1 + 0.5, clear], [x1 + 0.5, e], [xm, peak], [x0 - 0.5, e]], ([x, y]) => [x, y, z], ([x, y]) => [x, y], o);
    for (const [x, o] of [[x0 - 0.5, WEST_], [x1 + 0.5, EAST_]]) {
      quad("black", [x, clear, z0], [x, clear, z1], [x, e, z1], [x, e, z0], null, o);
      quad("roofDeck", [x, e, z0], [x, e, z1], [xm, peak, z1], [xm, peak, z0], null, [o[0] * 0.2, 1, 0]);
    }
    quad("black", [x0 - 0.5, clear, z0], [x1 + 0.5, clear, z0], [x1 + 0.5, clear, z1], [x0 - 0.5, clear, z1], null, DOWN);
    quad("signs", [xm + 2.9, clear + 0.12, z0 - 0.05], [xm - 2.9, clear + 0.12, z0 - 0.05], [xm - 2.9, clear + 1.55, z0 - 0.05], [xm + 2.9, clear + 1.55, z0 - 0.05], [[0.1, 0.09], [0.9, 0.09], [0.9, 0.58], [0.1, 0.58]], NORTH);
    for (let i = 1; i < 4; i++) girder("black", [x0, clear - 0.6, z0 + (z1 - z0) * i / 4], [x1, clear - 0.6, z0 + (z1 - z0) * i / 4], 0.6, 14, 0.07);
    for (const [xa, xb] of [[x0, x0 - 2.6], [x1, x1 + 4]]) {                                   // the wings: a girder to an outer tower, scrims, the line array
      const lo = Math.min(xa, xb), hi = Math.max(xa, xb);
      tower(xb, z0 + 0.4, clear - 0.2); girder("black", [xa, clear - 0.9, z0 + 0.4], [xb, clear - 0.9, z0 + 0.4], 0.6, 4);
      box("black", lo + 0.4, hi - 0.4, z0 + 3, z0 + 3.15, 0.05, 7.5); box("black", lo + 0.4, hi - 0.4, z0 + 0.8, z0 + 2.4, 0.05, 1.7);
      const xs = (xa + xb) / 2; for (let i = 0; i < 9; i++) box("black", xs - 0.6, xs + 0.6, z0 - 0.35 + 0.012 * i * i, z0 + 0.45, clear - 1.7 - i * 0.55, clear - 1.2 - i * 0.55);
      beam("steel", [xs, clear - 1.2, z0 + 0.3], [xs, clear - 0.9, z0 + 0.4], 0.12);
    }
    for (let i = 0; i < 6; i++) box("steel", x0 + 4 + i * 2.1, x0 + 5.1 + i * 2.1, z0 + 1.2, z0 + 1.8, deck, deck + 0.35);   // (monitors along the front)
  }

  // ---- the kept East Shed frame (7): four rusted bents, the purlins between them, the brick stub of the south wall ----
  {
    const { x0, x1, eave, top, half, zs } = ES, mid = (x0 + x1) / 2;
    const yT = (x) => eave + (top - eave) * Math.min(1, (mid - x0 - Math.abs(x - mid)) / (mid - x0 - half));
    for (const z of zs) {
      const p = (x, y) => [x, y, z], W = 0.3;
      for (const sg of [-1, 1]) {
        const xe = mid + sg * (mid - x0), xk = mid + sg * half, x1_ = xe - sg * (mid - x0 - half) / 3, x2_ = xe - sg * (mid - x0 - half) * 2 / 3;
        beam("rust", p(xe, 0), p(xe, eave), 0.38); beam("rust", p(xe, eave), p(xk, top), W); beam("rust", p(xe, eave), p(xk, eave + 2.6), W * 0.7);
        for (const x of [x1_, x2_, xk]) { const f = Math.abs(xe - x) / (mid - x0 - half); beam("rust", p(x, eave + 2.6 * f), p(x, yT(x)), W * 0.55); }
        beam("rust", p(x1_, yT(x1_)), p(x2_, eave + 2.6 * 2 / 3), W * 0.5); beam("rust", p(x2_, yT(x2_)), p(xk, eave + 2.6), W * 0.5);
      }
      beam("rust", p(mid - half, top), p(mid + half, top), W); beam("rust", p(mid - half, eave + 2.6), p(mid + half, eave + 2.6), W * 0.7);
      beam("rust", p(mid - half, eave + 2.6), p(mid, top), W * 0.5); beam("rust", p(mid + half, eave + 2.6), p(mid, top), W * 0.5);
    }
    for (const x of [x0, x0 + 3.7, mid - half, mid, mid + half, x1 - 3.7, x1]) beam("rust", [x, yT(x) + 0.12, zs[0] - 0.2], [x, yT(x) + 0.12, zs[3] + 0.2], 0.2);
    for (const x of [x0, x1]) for (let i = 0; i < 3; i += 2) { beam("rust", [x, 0.3, zs[i]], [x, eave, zs[i + 1]], 0.13); beam("rust", [x, eave, zs[i]], [x, 0.3, zs[i + 1]], 0.13); }
    box("brick", 21.9, x1 + 0.6, 65.85, 66.3, 0, 6.0); box("trim", 21.9, x1 + 0.65, 65.8, 66.35, 6.0, 6.12);
    [["rust", 25], ["green", 29.5], ["rust", 34], ["green", 38.5]].forEach(([k, x], i) => box(k, x, x + 3.8, 59.4, 61.4, 0.05, i % 2 ? 2.2 : 1.9));      // (crates and bins under it)
  }

  // ---- the tall block and the Packaging Buildings round it (4, 10, 11) ----
  flat("brick", rect(-22.5, -16.7, -62, -42), 16.6, { par: 0.7 });                       // the west bay
  flat("cmu", rect(-16.7, 5.4, -58, -42), 15.9, { par: 0.4, roof: "tent", tu: 3.2 });
  for (const x of [-9.3, -3.9, 1.4]) for (const z of [-52.6, -47]) box("duct", x - 0.6, x + 0.6, z - 0.45, z + 0.45, 15.5, 15.85);      // six skylights
  opening("win", "S", -6, -42, 1.7, 8.6, 11.6); row("N", -58, -14.5, 3.5, 3, 1.2, 9.8, 11.2); opening("win", "E", 5.4, -50, 1.4, 10.2, 11.8);
  flat("brick", [[-22.5, -72], [4.9, -72.6], [4.9, -58], [-16.7, -58], [-16.7, -62], [-22.5, -62]].filter((_, i) => i < 3).concat([[-22.5, -58]]), 8.8);   // the north band
  flat("brick", rect(4.9, 26.5, -72.6, -42.9), 8.7, { par: 0.35 });
  flat("brick", rect(-22.5, 3.3, -42, -22.15), 5.5, { par: 0.3 });
  flat("brick", rect(3.3, 26.7, -42.9, -23.4), 5.6, { par: 0.1, roof: "roofDeck" });
  // Elston's side: six bays, three windows each over the canopy, stone bands, the ground floor's storefronts on the porch
  for (let b = 0; b < 6; b++) { const z = -72 + 5 * b; for (let i = 0; i < 3; i++) opening("win", "W", PWALL, z + 1.15 + i * 1.35, 1.05, 5.75, 7.75); box("brick", PWALL - 0.16, PWALL - 0.02, z - 0.02, z + 0.42, 5.05, 8.75, { under: true }); }
  for (const [y, a, b] of [[8.05, -71.95, -42], [9.35, -61.95, -42.05]]) box("stone", PWALL - 0.07, PWALL - 0.005, a, b, y, y + 0.2, { under: true });
  for (let i = 0; i < 9; i++) opening("win", "W", PWALL, -69.5 + i * 4.3, i % 3 === 1 ? 2.6 : 2.1, 1.0, 3.55);
  for (const z of [-31.5, -28.6, -25.8]) opening("win", "W", PWALL, z, 1.0, 1.9, 3.7);
  // the other sides' windows (the PD's elevations: a row on each floor; their exact places are assumed)
  row("E", 26.5, -71, -44, 6, 2.1, 5.9, 7.6); row("E", 26.7, -40.5, -26, 3, 3.0, 1.0, 3.4); row("E", 26.5, -66, -44, 5, 3.0, 1.0, 3.4);
  // four gray steel posts and the name between them (3)
  const POSTS = [-57.4, -53.2, -49.1, -44.9], XF = PWALL - 0.62;
  for (const z of POSTS) box("post", PWALL - 0.34, PWALL + 0.02, z - 0.17, z + 0.17, 8.3, 17.0, { under: true });
  {
    const z0 = -57.6, z1 = -44.2, zm = (z0 + z1) / 2, yE = 12.55, yM = 13.75, H = 2.15;
    for (const [a, ya, b, yb, u] of [[z0, yE, zm, yM, 0], [zm, yM, z1, yE, 0.5]]) {              // the frame bends at the middle
      for (const dy of [0, H]) beam("black", [XF, ya + dy, a], [XF, yb + dy, b], 0.16);
      const lo = 0.2, hi = H - 0.18, q = (x) => [[x, ya + lo, a + 0.1], [x, yb + lo, b - 0.1], [x, yb + hi, b - 0.1], [x, ya + hi, a + 0.1]], uv = [[u, 0], [u + 0.5, 0], [u + 0.5, 1], [u, 1]];
      quad("letters", ...q(XF - 0.16), uv, WEST_); quad("lettersBack", ...q(XF + 0.02), uv, WEST_);
    }
    for (const [z, y] of [[z0, yE], [zm, yM], [z1, yE]]) beam("black", [XF, y, z], [XF, y + H, z], 0.16);
    for (const z of POSTS) { const y = yM - (yM - yE) * Math.abs(z - zm) / (z1 - zm); for (const dy of [0.02, H]) beam("black", [XF, y + dy, z], [PWALL - 0.3, y + dy, z], 0.12); }
    box("black", PWALL - 0.5, PWALL - 0.36, -53.0, -49.6, 11.2, 12.25, { under: true });       // the small dark panel under it
    quad("signs", [PWALL - 0.54, 11.2, -53.0], [PWALL - 0.54, 11.2, -49.6], [PWALL - 0.54, 12.25, -49.6], [PWALL - 0.54, 12.25, -53.0], [[0.003, 0.695], [0.497, 0.695], [0.497, 0.995], [0.003, 0.995]], WEST_);
    // the rusty ladder in its cage, and the bare steel frame on the west bay's roof
    for (const z of [-59.7, -59.2]) beam("rust", [PWALL - 0.22, 9.6, z], [PWALL - 0.22, 17.9, z], 0.07);
    for (const y of [9.9, 12.4, 14.9, 16.4]) for (const z of [-59.7, -59.2]) beam("rust", [PWALL + 0.05, y, z], [PWALL - 0.25, y, z], 0.05);
    for (let y = 9.8; y < 17.9; y += 0.4) beam("rust", [PWALL - 0.22, y, -59.7], [PWALL - 0.22, y, -59.2], 0.04);
    for (let y = 11.6; y < 18; y += 1.25) { const c = [[-0.22, -59.8], [-0.75, -59.8], [-0.95, -59.45], [-0.75, -59.1], [-0.22, -59.1]]; for (let i = 0; i < 4; i++) beam("rust", [PWALL + c[i][0], y, c[i][1]], [PWALL + c[i + 1][0], y, c[i + 1][1]], 0.05); }
    for (const x of [-21.6, -17.5]) { beam("post", [x, 17.7, -61.4], [x, 17.7, -44.6], 0.24); for (const z of [-61, -56.8, -52.6, -48.6, -45]) beam("post", [x, 15.9, z], [x, 17.7, z], 0.2); }
    for (const z of [-61, -58.9, -56.8, -54.7, -52.6, -50.6, -48.6, -46.8, -45]) beam("post", [-22.2, 17.9, z], [-16.9, 17.9, z], 0.18);
  }

  // ---- the porch along Elston (8): a raised concrete floor, the canopy curving over it on black brackets, railings ----
  {
    const n = PORCH.length, y0 = 4.35, y1 = 4.75, inn = (i, d) => [Math.min(PORCH[i][0] + d, PWALL - 0.2), PORCH[i][1]];
    const strip = (k, d, y, out) => { for (let i = 0; i < n - 1; i++) { const a = inn(i, d), b = inn(i + 1, d); quad(k, [a[0], y, a[1]], [PWALL, y, a[1]], [PWALL, y, b[1]], [b[0], y, b[1]], null, out); } };
    const edge = (k, d, ya, yb, uvh) => { for (let i = 0; i < n - 1; i++) { const a = inn(i, d), b = inn(i + 1, d), l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2; quad(k, [a[0], ya, a[1]], [b[0], ya, b[1]], [b[0], yb, b[1]], [a[0], yb, a[1]], [[0, 0], [l, 0], [l, uvh], [0, uvh]], [-1, 0, 0.2]); } };
    strip("trim", 0, y1 + 0.14, UP); strip("black", 0, y0, DOWN); edge("black", 0, y0, y1, 1); edge("trim", 0, y1, y1 + 0.14, 1);
    for (const [i, o] of [[0, NORTH], [n - 1, SOUTH]]) quad("black", [PORCH[i][0], y0, PORCH[i][1]], [PWALL, y0, PORCH[i][1]], [PWALL, y1 + 0.14, PORCH[i][1]], [PORCH[i][0], y1 + 0.14, PORCH[i][1]], null, o);
    strip("concrete", 0.9, 0.95, UP); edge("concrete", 0.9, 0, 0.95, 1); edge("rail", 1.0, 0.95, 2.0, 1);
    quad("concrete", [PORCH[0][0] + 0.9, 0, -71.6], [PWALL, 0, -71.6], [PWALL, 0.95, -71.6], [PORCH[0][0] + 0.9, 0.95, -71.6], null, NORTH);
    const xAt = (z) => { for (let i = 0; i < n - 1; i++) if (z <= PORCH[i + 1][1]) { const a = PORCH[i], b = PORCH[i + 1]; return a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]); } return PORCH[n - 1][0]; };
    for (let z = -70.5; z < -27; z += 4.3) { const x = xAt(z); beam("black", [PWALL, y0 - 0.12, z], [x + 0.15, y0 - 0.12, z], 0.24); beam("black", [PWALL, y0 - 1.1, z], [(PWALL + x) / 2, y0 - 0.2, z], 0.16); if (x < -28) beam("black", [x + 1.4, 0.95, z], [x + 1.4, y0, z], 0.16); }
    // the ramp up to it, beside the porch's edge, and the steps at the north end
    const r = (z, d) => xAt(z) + 0.85 - d, R = [-64, -60.5, -57, -53.5, -50];
    for (let i = 0; i < 4; i++) {
      const a = R[i], b = R[i + 1], ya = 0.95 * (1 - i / 4), yb = 0.95 * (1 - (i + 1) / 4) + 0.02;
      quad("concrete", [r(a, 0), ya, a], [r(b, 0), yb, b], [r(b, 1.7), yb, b], [r(a, 1.7), ya, a], null, UP);
      quad("concrete", [r(a, 1.7), 0, a], [r(b, 1.7), 0, b], [r(b, 1.7), yb, b], [r(a, 1.7), ya, a], null, WEST_);
      quad("rail", [r(a, 1.62), ya, a], [r(b, 1.62), yb, b], [r(b, 1.62), yb + 1.05, b], [r(a, 1.62), ya + 1.05, a], [[0, 0], [3, 0], [3, 1], [0, 1]], WEST_);
    }
    quad("concrete", [r(-64, 0), 0, -64], [r(-64, 1.7), 0, -64], [r(-64, 1.7), 0.95, -64], [r(-64, 0), 0.95, -64], null, NORTH);
    for (let i = 0; i < 4; i++) box("concrete", r(-67, 0) - 0.35 * (i + 1), r(-67, 0) - 0.35 * i + (i ? 0 : 0.6), -68.6, -65.4, 0, 0.76 - 0.19 * i);
    const [pa, pb] = [[-26.2, -48.4], [-25.45, -45.6]];                                       // (the canopy's own small sign, on its fascia)
    quad("signs", [pa[0] - 0.12, y0 + 0.04, pa[1]], [pb[0] - 0.42, y0 + 0.04, pb[1]], [pb[0] - 0.42, y1 - 0.02, pb[1]], [pa[0] - 0.12, y1 - 0.02, pa[1]], [[0.53, 0.75], [0.97, 0.75], [0.97, 0.93], [0.53, 0.93]], WEST_);
  }

  // ---- the roofs (10): ducts, units and curbs over the one-story wing; the roof deck's tables; the canopy down the east side ----
  {
    const R = 5.2, D = [[-14.6, -12.7, -34.5, -23.6, 6.2, 7.7], [-12.7, -10.8, -34.5, -32.8, 6.2, 7.7], [-12.7, -8.6, -25.6, -23.8, 6.1, 7.3], [-4.6, -2.8, -28, -23.2, 6.1, 7.3], [-2.8, 0.3, -28, -26.4, 6.1, 7.3], [-1.3, 0.3, -34.4, -28, 6.1, 7.4], [-2.8, 2.9, -24.6, -23.2, 6.1, 7.1]];
    for (const [a, b, c, d, e, f] of D) { box("duct", a, b, c, d, e, f, { under: true }); box("steel", (a + b) / 2 - 0.2, (a + b) / 2 + 0.2, (c + d) / 2 - 0.2, (c + d) / 2 + 0.2, R, e); }
    for (const [x, z0, z1] of [[-9.3, -40, -27], [1.6, -39, -26]]) { box("duct", x - 1.05, x + 1.05, z0, z1, R, R + 2.3); for (let z = z0 + 1; z < z0 + 6; z += 1.5) for (const dx of [-0.5, 0.5]) box("black", x + dx - 0.38, x + dx + 0.38, z - 0.55, z + 0.55, R + 2.3, R + 2.42); }
    box("membrane", -5.4, -3.2, -36, -31.5, R, R + 1.5); box("duct", -19.2, -16.4, -36.9, -34.8, R, R + 1.2); box("duct", -14.6, -11, -61.6, -59, 8.35, 9.7);
    box("duct", 8, 9.4, -46.5, -45, 8.35, 9.3); box("duct", 14, 15.6, -69, -67.6, 8.35, 9.3);
    for (const [x, z] of [[8.8, -36.6], [11.4, -38.6], [9.6, -33.6], [14.6, -34.8], [16.4, -35.2], [10.2, -30.6], [13.6, -31.2], [17.6, -29.4], [20.6, -37.4], [23.6, -31.6]]) {
      box("black", x - 0.45, x + 0.45, z - 0.45, z + 0.45, 6.2, 6.26, { under: true }); beam("black", [x, 5.5, z], [x, 6.2, z], 0.08);
      for (const [dx, dz] of [[0.85, 0], [-0.85, 0], [0, 0.85]]) box("steel", x + dx - 0.2, x + dx + 0.2, z + dz - 0.2, z + dz + 0.2, 5.5, 5.95);
    }
    for (const [a, b] of [[[26.55, -42.6], [26.55, -23.55]], [[3.6, -23.55], [26.55, -23.55]]]) quad("rail", [a[0], 5.6, a[1]], [b[0], 5.6, b[1]], [b[0], 6.65, b[1]], [a[0], 6.65, a[1]], [[0, 0], [16, 0], [16, 1], [0, 1]], UP);
    // the glazed canopy over the raised walk on the east side
    box("green", 26.75, 30, -72.4, -28.8, 4.3, 4.42, { under: true }); box("concrete", 26.75, 29.6, -70, -28.8, 0, 0.95);
    for (let z = -70; z < -28; z += 5.15) beam("steel", [29.8, 0, z], [29.8, 4.3, z], 0.16);
    quad("rail", [29.55, 0.95, -70], [29.55, 0.95, -28.8], [29.55, 2, -28.8], [29.55, 2, -70], [[0, 0], [34, 0], [34, 1], [0, 1]], EAST_);
    // the covered stair between the deck and the gallery, at the shed's north-east corner
    box("canopy", 15.2, 19.9, -18.9, -7.2, 7.1, 7.4, { under: true }); box("deck", 15.2, 19.9, -18.9, -7.2, 4.0, 4.25, { under: true });
    for (const z of [-18.6, -13, -7.5]) beam("steel", [19.7, 0, z], [19.7, 7.1, z], 0.26);
    quad("rail", [19.85, 4.25, -18.9], [19.85, 4.25, -7.2], [19.85, 5.35, -7.2], [19.85, 5.35, -18.9], [[0, 0], [9.7, 0], [9.7, 1], [0, 1]], EAST_);
    for (let i = 0; i < 6; i++) box("steel", 16.6, 19.4, -22.9 + i * 0.66, -22.24 + i * 0.66, 5.2 - i * 0.18, 5.35 - i * 0.18, { under: true });
    for (const x of [16.6, 19.4]) beam("steel", [x, 5.35, -23.3], [x, 4.15, -18.7], 0.16);
  }

  // ---- what's left of the conveyor (9): the rusted braced pier, and its steel bridge over the grounds to the river ----
  {
    const X = [21.4, 27.4], Z = [-27.6, -23.6], top = 15, up = (y) => 1 - 0.18 * y / top, xm = (X[0] + X[1]) / 2, zm = (Z[0] + Z[1]) / 2;
    const C = (i, y) => { const [a, b] = [[0, 0], [1, 0], [1, 1], [0, 1]][i % 4], f = up(y); return [xm + (X[a] - xm) * f, y, zm + (Z[b] - zm) * f]; };
    for (let i = 0; i < 4; i++) {
      beam("rust", C(i, i < 0 ? 0 : 0), C(i, top), 0.4);
      for (const [a, b] of [[0.3, 5.4], [5.9, 10.4], [10.4, top]]) { beam("rust", C(i, a), C(i + 1, b), 0.16); beam("rust", C(i + 1, a), C(i, b), 0.16); beam("rust", C(i, b), C(i + 1, b), 0.26); }
    }
    const A = 12.2, E = 9.6, xa = 25.8, xb = 48;                                              // (heights: the pier's from the PD elevation, the bridge's assumed)
    for (const z of [zm - 1.45, zm + 1.45]) girder("post", [xa, A, z], [xb, E, z], 2.2, 10, 0.24);
    for (let i = 0; i <= 10; i++) { const f = i / 10, x = xa + (xb - xa) * f, y = A + (E - A) * f; beam("post", [x, y, zm - 1.45], [x, y, zm + 1.45], 0.16); if (i % 2 === 0) beam("post", [x, y + 2.2, zm - 1.45], [x, y + 2.2, zm + 1.45], 0.14); }
    quad("steel", [xa, A + 0.14, zm - 1], [xb, E + 0.14, zm - 1], [xb, E + 0.14, zm + 1], [xa, A + 0.14, zm + 1], null, UP);
    for (const z of [zm - 1.45, zm + 1.45]) beam("rust", [xb - 0.2, 0, z], [xb - 0.2, E, z], 0.32);
    beam("rust", [xb - 0.2, 0.4, zm - 1.45], [xb - 0.2, E - 0.6, zm + 1.45], 0.14); beam("rust", [xb - 0.2, 0.4, zm + 1.45], [xb - 0.2, E - 0.6, zm - 1.45], 0.14);
    box("tent", 48.6, 60.4, -29.2, -26.6, 2.9, 3.1, { under: true }); for (const x of [48.8, 52.6, 56.4, 60.2]) for (const z of [-29, -26.8]) beam("steel", [x, 0, z], [x, 2.9, z], 0.12);   // (a flat canopy past its end)
    box("steel", 30.4, 33.3, -28.6, -24.9, 0.05, 2.7);                                       // (a service box at the pier's foot)
  }

  // ---- the north Packaging Buildings and the garage (11) ----
  flat("brick", [[-36.6, -92.9], [-22.3, -93.2], [-22.3, -72.1], [-34.6, -72.1], [-36.6, -77]], 7.0);
  flat("brick", rect(-36.85, -30, -87.3, -77.2), 8.1);                                       // its raised entrance bay
  flat("brick", rect(-22.3, -18.8, -92.6, -72.15), 5.0);
  flat("brick", rect(-18.8, 9.8, -93.9, -72.7), 8.6, { par: 0.3 });
  flat("brick", rect(9.8, 22.7, -94.3, -72.7), 8.4); flat("brick", rect(22.7, 30.3, -94.4, -77.4), 7.2);
  row("W", -36.6, -92.4, -87.6, 2, 1.1, 1.3, 3.4); row("W", -36.85, -86.6, -77.9, 3, 1.3, 4.9, 6.4); opening("win", "W", -36.85, -82.25, 2.6, 0.2, 3.6); for (const z of [-85.4, -79.1]) opening("win", "W", -36.85, z, 1.2, 1.3, 3.4);
  row("N", -94.3, 10.2, 22.4, 6, 1.4, 5.0, 7.0); row("N", -94.3, 10.2, 22.4, 6, 1.4, 1.2, 3.2); row("N", -94.4, 23.2, 29.9, 3, 1.1, 1.2, 3.3); opening("win", "N", -4, -93.9, 3.6, 0.2, 4.0);
  row("E", 30.3, -93.6, -78, 6, 1.1, 1.2, 3.3);
  box("duct", 25, 27.2, -86.6, -84.2, 6.75, 8.0); box("duct", 25, 29.4, -82.8, -81.8, 6.75, 7.5);
  {
    const e = [[42.3, -93.6], [64.4, -94], [62.3, -72.2], [46.7, -71.8], [42.6, -74.8]], h = 6.2, r0 = [48.6, 8.8, -82.9], r1 = [62, 8.8, -83];
    prism("brick", e, 0, h, { top: null }); prism("trim", inset(e, -0.12), h - 0.3, h, { top: null, under: true });
    const o = inset(e, -0.12).map(([x, z]) => [x, h, z]), mt = "membrane", uv = [[0.1, 0.1], [0.9, 0.1], [0.8, 0.6], [0.2, 0.6]];
    quad(mt, o[0], o[1], r1, r0, uv, UP); quad(mt, o[3], o[2], r1, r0, uv, UP);
    tri(mt, o[1], o[2], r1, ...uv.slice(0, 3), UP); tri(mt, o[4], o[0], r0, ...uv.slice(0, 3), UP); tri(mt, o[3], o[4], r0, ...uv.slice(0, 3), UP);
    box("green", 49.4, 56.4, -84.7, -81.1, 8.0, 9.5, { top: "steel" });                       // the vent along its ridge
    flat("brick", [[50.2, -72], [61.9, -72.3], [61.2, -59.6], [50.2, -59.6]], 4.8);
    for (const z of [-90.5, -85.4, -80.3]) opening("steel", "W", 42.4, z, 3.4, 0.1, 3.9, 0.22);
    row("S", -59.6, 51, 60.6, 3, 2.2, 0.9, 3.2);
  }

  // ---- the river's edge (12): the sheet-pile dock wall, a planting strip with young trees, the pavilion, the tents ----
  {
    for (let i = 0; i < 2; i++) {
      const a = DOCK[i], b = DOCK[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 1.3), p = (f, y, d = 0) => [a[0] + (b[0] - a[0]) * f + d, y, a[1] + (b[1] - a[1]) * f];
      quad("rust", p(0, -4), p(1, -4), p(1, 0.6), p(0, 0.6), null, EAST_); quad("rust", p(0, 0.05, -0.35), p(1, 0.05, -0.35), p(1, 0.6, -0.35), p(0, 0.6, -0.35), null, WEST_); quad("rust", p(0, 0.6, -0.35), p(1, 0.6, -0.35), p(1, 0.6), p(0, 0.6), null, UP);
      for (let k = 0; k < n; k++) beam("rust", p((k + 0.5) / n, -4, 0.12), p((k + 0.5) / n, 0.55, 0.12), 0.34);
      quad("rail", p(0, 0.6, -0.17), p(1, 0.6, -0.17), p(1, 1.7, -0.17), p(0, 1.7, -0.17), [[0, 0], [l / 1.2, 0], [l / 1.2, 1], [0, 1]], EAST_);
    }
    for (const [za, zb] of [[-22, 34], [40, 62]]) {
      const pts = [[dockX(za) - 2.6, za], [dockX(za) - 0.6, za], [dockX(zb) - 0.6, zb], [dockX(zb) - 2.6, zb]]; prism("concrete", pts, 0, 0.2, { top: null }); poly("soil", pts, ([x, z]) => [x, 0.2, z], ([x, z]) => [x, z], UP);
      for (let z = za + 1; z < zb - 0.5; z += 1.9) ball("shrub", dockX(z) - 1.6 + (rnd() - 0.5) * 0.6, 0.45, z, 0.55 + rnd() * 0.3, 0.45 + rnd() * 0.25);
      for (let z = za + 3; z < zb - 1; z += 6.2) tree(dockX(z) - 1.6, z + (rnd() - 0.5) * 2, 4 + rnd() * 1.8);
    }
    // the ribbed-roof pavilion, turned about 25 degrees
    const a = 25 * Math.PI / 180, Q = (u, v, y) => [53.2 + u * Math.cos(a) - v * Math.sin(a), y, -16.6 + u * Math.sin(a) + v * Math.cos(a)], hw = 4.9, hl = 5.6, S_ = [Math.sin(a), 0, -Math.cos(a)];
    quad("green", Q(-hw, -hl, 4.5), Q(hw, -hl, 4.5), Q(hw, hl, 3.3), Q(-hw, hl, 3.3), null, UP); quad("steel", Q(-hw, -hl, 4.3), Q(hw, -hl, 4.3), Q(hw, hl, 3.1), Q(-hw, hl, 3.1), null, DOWN);
    for (let i = 0; i <= 12; i++) { const u = -hw + 2 * hw * i / 12; beam("green", Q(u, -hl, 4.53), Q(u, hl, 3.33), 0.12); }
    for (const [v, y] of [[-hl, 4.4], [hl, 3.2]]) { beam("steel", Q(-hw, v, y), Q(hw, v, y), 0.24); for (const u of [-hw + 0.2, 0, hw - 0.2]) beam("steel", Q(u, v * 0.96, 0), Q(u, v * 0.96, y), 0.18); }
    for (const u of [-hw, hw]) beam("steel", Q(u, -hl, 4.4), Q(u, hl, 3.2), 0.24);
    // white tents: a pyramid on four legs, x, z and size
    for (const [x, z, w] of [[50.2, -57.6, 3], [53.4, -57.6, 3], [56.6, -57.6, 3], [59.8, -57.6, 3], [66.4, -50.5, 3.4], [66.2, -46.6, 3.4], [66, -42.4, 3.4], [54, 45.2, 3.2], [56.2, 54, 3.2], [49.4, 55.2, 3], [53.3, 62.2, 6]]) {
      const h = w / 2, c = rect(x - h, x + h, z - h, z + h), y = 2.4, t = [x, y + w * 0.36, z], os = [NORTH, EAST_, SOUTH, WEST_];
      for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; tri("tent", [p[0], y, p[1]], [q[0], y, q[1]], t, [0, 0], [1, 0], [0.5, 1], [os[i][0], 1, os[i][2]]); quad("tent", [p[0], y - 0.3, p[1]], [q[0], y - 0.3, q[1]], [q[0], y, q[1]], [p[0], y, p[1]], null, os[i]); beam("tent", [x + (p[0] - x) * 0.96, 0, z + (p[1] - z) * 0.96], [x + (p[0] - x) * 0.96, y, z + (p[1] - z) * 0.96], 0.08); }
    }
    for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {                                   // the picnic tables north of it, each under a square umbrella
      const x = 48.6 + i * 3.4 + (r % 2) * 1.2, z = -46 + r * 3.3; box("soil", x - 0.8, x + 0.8, z - 0.4, z + 0.4, 0.68, 0.76, { under: true }); beam("steel", [x, 0, z], [x, 2.3, z], 0.07);
      const c = rect(x - 0.95, x + 0.95, z - 0.95, z + 0.95), os = [NORTH, EAST_, SOUTH, WEST_]; for (let k = 0; k < 4; k++) { const p = c[k], q = c[(k + 1) % 4]; tri("tent", [p[0], 2.25, p[1]], [q[0], 2.25, q[1]], [x, 2.65, z], [0, 0], [1, 0], [0.5, 1], [os[k][0], 1, os[k][2]]); }
    }
    // Elston: the angled parking, and the planted islands between it and the sidewalk
    const flatPoly = (k, pts, y) => poly(k, pts, ([x, z]) => [x, y, z], ([x, z]) => [x / 4, z / 4], UP);
    flatPoly("asphalt", [[-39.3, -60], [-34.6, -60.4], [-30.6, -55], [-27.6, -46.4], [-24.6, -27], [-23, -21.6], [-11.9, 62.2], [-24.7, 62.2], [-26.3, 40.4], [-32.8, -17], [-36.5, -37], [-39.6, -51.7]], 0.1);
    for (let z = -13; z < 39; z += 3.1) { const x = -32.6 + (z + 17) * 0.1132; quad("trim", [x, 0.13, z], [x, 0.13, z + 0.14], [x + 4.6, 0.13, z + 2.0], [x + 4.6, 0.13, z + 1.86], null, UP); }
    for (const pts of [[[-40.4, -51.2], [-38.4, -51.2], [-36.9, -38], [-33.1, -20.5], [-36.3, -20.1]], [[-35.6, -16.5], [-33.3, -16.5], [-26.7, 40], [-25.6, 54], [-27.2, 54]], [[-26.0, 41], [-20.2, 42.2], [-20.8, 50], [-24.6, 54]]]) {
      prism("concrete", pts, 0, 0.25, { top: null }); flatPoly("soil", pts, 0.25);
      const zs = pts.map((p) => p[1]), za = Math.min(...zs) + 1.2, zb = Math.max(...zs) - 1.2;
      const span = (z) => { const xs = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; if ((p[1] - z) * (q[1] - z) < 0) xs.push(p[0] + (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1])); }); return [Math.min(...xs), Math.max(...xs)]; };
      for (let z = za, i = 0; z < zb; z += 1.45, i++) { const [a, b] = span(z), x = a + 0.55 + (b - a - 1.1) * (i % 2 ? 0.8 : 0.2); ball(i % 3 ? "shrub" : "leaf", x, 0.5, z, 0.5 + rnd() * 0.25, 0.4 + rnd() * 0.3); if (i % 9 === 4) tree((a + b) / 2, z, 3.4 + rnd()); }
    }
  }

  // ======== one mesh a material ========
  let triangles = 0;
  for (const [k, q] of Object.entries(B)) {
    if (!q.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, MAT[k]);
    mesh.name = `salt-shed-${k}`;
    mesh.castShadow = !MAT[k].transparent; mesh.receiveShadow = true;
    g.add(mesh);
    triangles += q.p.length / 9;
  }
  g.userData = { triangles, drawCalls: g.children.length };
  return g;
}
