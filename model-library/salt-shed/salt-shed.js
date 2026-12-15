// The Salt Shed: the Morton Salt Company's West Shed Building, 1357 N Elston Ave, the bulk-salt warehouse with "MORTON SALT"
// painted on its roof, beside the UP North tracks and the North Branch at Blackhawk St. Graham, Anderson, Probst & White,
// 1929-30 (contractor J. B. French & Co.), for Morton's "Elston Dock". Morton left in 2015; the complex became a Chicago
// Landmark on June 25, 2021 (the painted sign and the rooflines among its protected features), and Blue Star Properties and
// 16" On Center made it the music venue The Salt Shed (HBRA Architects, Aric Lasher; the outdoor Fairgrounds opened August 3,
// 2022, the indoor Shed, in this building, February 18, 2023). For the cab-ride film
// (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like museum-park.js and willis-tower.js. It replaces
// OpenStreetMap's box there (city-wide.js, building i = 37826: way 1316824002, "The Shed", 21.6 m from its "6 levels").
//
// What it draws:
//   - The shed: 68.4 m long and 31.1 m wide over the eaves (30.5 m between the walls), its long walls parallel to Elston
//     (10.2 degrees east of south), its ends square to the street grid (east-west), so the plan is a parallelogram. Low
//     walls: concrete to 3.3 m, red-brown brick above to the eaves at 5.45 m, with pilaster joints, the venue's murals on
//     the concrete along Elston, a white truck door and steel doors. The steep roof, 41 degrees, rises from the eaves to
//     15.9 m, where it meets the raised monitor that runs its length: 7.0 m wide, its walls 2.35 m of white ribbed panels
//     (a dark louver band under the eave), its own low gable roof from 18.25 m to the ridge at 19.65 m.
//   - The roof as rebuilt in 2021-22: white corrugated panels, and on the west slope (toward Elston, the Kennedy and the
//     tracks) the sign: "MORTON SALT" in navy capitals 7.5 m tall across most of the slope, "When It Rains It Pours"
//     under the end of it, and the Morton Salt Girl, in her yellow dress under a lavender umbrella, at the south end.
//   - The ends: the south gable in brick, its parapet stepping up the roof in five steps a side; the monitor's last bay
//     there left as its bare rusted steel frame. The north gable, against the Packaging Buildings (which the film's city
//     data draws), brick to their roof and white panels above.
//   - The venue's 2022 gallery along the east side, over the Fairgrounds: dark steel columns, a deck at 4.25 m with a
//     railing, and a pale canopy whose top rests on the roof slope.
//   - The two rusted trusses kept from the demolished East Shed (1930, torn down in 2020), standing at its south end next
//     to the Fairgrounds stage, with the purlins between them and a stub of the East Shed's south wall.
//
// Where the numbers come from:
//   - Which building: OpenStreetMap (November 2026, through the Chicago Cityscape CLI): way 210307434 is "The Salt Shed"
//     (old_name "Morton Salt Factory", 1357 N Elston Ave, wikidata Q123488228) and draws the Packaging Buildings with their
//     parts; way 1316824002, "The Shed" (old_name "Elston Dock", 1355 N Elston Ave), is this building. The landmark
//     designation report (Commission on Chicago Landmarks, April 1, 2021) names it the West Shed Building, the one with the
//     painted roof, and gives the architects, the dates, the structure (concrete lower walls, brick above, steel trusses,
//     a raised monitor with clerestory windows, Transite roofing) and the 1938 Sanborn plan (No. 7, 102 ft wide).
//   - Footprint, pitch and heights: Cook County's 2022 LiDAR (ISGS, IL_Cook_DSM_2022 and IL_Cook_DTM_2022, US survey feet x
//     0.3048006096), cross-checked against the 2017 flight (IL_Cook_DSM_2018), resampled at 0.25 m into the shed's own
//     frame, from the street grade (179.8 m NAVD88, the DTM round the shed). Roof planes fitted between 7 and 13 m: 40.8 to
//     41.4 degrees (0.868 rise to 1), the 2022 west slope within 0.03 m (median absolute) of the model; eaves 5.45 m; roof
//     edges 31.1 m apart; monitor walls 7.0 m apart, meeting the roof at 15.9 m; monitor eaves 18.25 m and ridge 19.65 m
//     (2017; the 2022 flight caught the monitor's roof mid-rebuild). The axis from the monitor walls and the roof planes'
//     contours over 63 m (fitted to 0.1-0.2 m rms): 10.16 degrees east of south. The ends: where the roof drops away along
//     strips across it, both east-west, the north end 33.7 m and the south end 33.6 m from the center (+-0.5 m). The 2019
//     NAIP aerial shows the same outline. OpenStreetMap's way 1316824002 has the west wall right but runs 10 m too far south
//     at the north end and 30 m at the south end, over the parking lot (model-library/salt-shed/refs/lidar-plan-shed-frame.png).
//   - The trusses kept from the East Shed: the 2022 LiDAR's returns 6-11.7 m high over its south 8 m (t = 29-37 here), the
//     East Shed's profile in the 2017 flight (walls 25.6 m apart, eaves 5.9 m, ridge 17.5 m), and the designation report.
//   - Design and colors, from photographs: the roof's white panels and the sign's layout, font and colors from Chicago
//     YIMBY's photographs of January 2022 (Jack Crawford; one straight on from across Elston, which gave the sign's
//     positions) and WBEZ's of June 2024 (K'Von Jackson); the walls, the doors and the murals from the same and from Sandra
//     Steinbrecher's of the re-roofing (2021, GBD Magazine); the stepped south gable and the rusted frame from Crawford's;
//     the gallery from Josh Druding's and Elizabeth De La Piedra's (Chicago Architecture Center, GBD Magazine); the old
//     monitor from Cosmo1976's 2004 photograph (Wikimedia Commons, CC BY-SA 3.0); the section from Graham, Anderson, Probst &
//     White's 1929 drawing (in the designation report). Kingspan supplied the new roof (GBD Magazine).
//   Assumed: the sign's positions (+-1 m along, +-0.5 m up the slope, read from one photograph corrected for its
//   perspective) and its letterforms (a heavy oblique sans standing in for Morton's 2021 wordmark); the Girl's drawing;
//   the wall's split between concrete (3.3 m) and brick, the pilasters every 4.9 m, the doors and the murals (placed, not
//   copied); the panels' rib spacing; that the north gable is white panels above the Packaging Buildings; the stepped
//   parapet's five steps a side (four or five show) and its 0.45 m rise over the roof; the open bay 2.95 m long; the
//   monitor's louver band; the gallery's depth (4.5 m), length (from 30 m north of the center to 27.5 m south), column
//   spacing, deck height, railing and canopy; the East Shed trusses' web pattern and their positions (t = 31 and 35.5);
//   the stub wall 6 m tall. The white roof with navy letters is as photographed in 2022 and 2024 (not white on dark).
//   v2 (2026-11-28, Steven: "add this building north of the salt shed that has the name on it. also the outdoor stage"):
//   - The Packaging Buildings' four-story brick block with the venue's name, and its wings, in place of city-wide.js i 37894-37899
//     and city-additions.js's trimmed 37827 and 37898. Measured from the 2022 LiDAR (median over each OpenStreetMap part, and a
//     plot at 0.25 m): the block 27.8 x 14.7 m, square to the street grid, roof 15.4 m, parapet 16.0 m, its west bay 16.8 m; the
//     two-story wings north (8.8 m) and east (8.7 m); the one-story wing (5.5 m) between it and the shed. Brick with pilasters
//     from Senor Codo's 2007 photograph (Flickr, CC BY-SA 2.0), when a billboard stood on the roof. Assumed: the windows (one a bay
//     a floor), the sign's letterforms, its dark color, its size (3.2 m letters on a steel frame on the north parapet) and
//     "WINTRUST" under it: no openly licensed photograph of the sign turned up (Openverse: Flickr and Commons, November 28, 2026).
//   - The Fairgrounds: a lawn from the gallery to s = 52 with a fence, and the stage at its south end facing north (a canopy roof
//     on four truss towers, 20 x 13 m, 12.5 m clear, "SALTSHED" on its front fascia, a line array and subs either side), and two
//     lighting and delay towers on the lawn. All assumed: built after the LiDAR, and no aerial since could be had (Cook County's
//     2025 orthophotos timed out twice; NAIP's services gave 2019 or refused). The audience's covered deck is the gallery above.
//   Left out: the rest of the Packaging Buildings (north of z = -72.6) and the garage, the conveyor piers and the pedestrian
//   bridge over the Fairgrounds, the stairs to the gallery, the Porches, the bars and food stands on the lawn.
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
const AX = [0.17638, 0.98432];                                   // along, as [x, z]: 10.16 degrees east of south
const EX = [0.98432, -0.17638];                                  // across
// the section (m above the street): the eaves at the roof's edge, its rise to 1, the edge and the walls (|s|), the monitor
const EAVE = 5.45, PITCH = 0.868, HALF = 15.55, WALL = 15.25, MON = 3.5, MON_EAVE = 18.25, RIDGE = 19.65;
const ZN = -33.7, ZS = 33.6;                                     // the ends: east-west lines, meters south of the center
const COS = 1 / Math.hypot(1, PITCH);                            // the roof's run per meter of slope
const roofAt = (a) => EAVE + PITCH * (HALF - a);                 // the roof plane's height at |s| = a
const MON_FOOT = roofAt(MON);                                    // 15.91, where the roof meets the monitor
const tAt = (z, s) => (z - s * EX[1]) / AX[1];                   // t on the east-west line z, at s
const OPEN_BAY = 2.95;                                           // the monitor's bare last bay at the south end (along z)
const PARAPET = 0.45;                                            // the south gable's thickness, and its steps' rise over the roof
// the 2022 gallery along the east side: from the wall out to s = 19.75, between these t; the deck and the canopy
const GAL = { s1: 19.75, t0: -30, t1: 27.5, deck: 4.25, rail: 1.1, canopyOut: 20, canopyY: 7.4, canopyRise: 0.1 };
// the East Shed's two kept trusses (its walls at these s, its eaves, its monitor), and the t of each
const ES = { s0: 15.9, s1: 41.1, eave: 5.9, foot: 14.3, monEave: 16.4, ridge: 17.4, tie: 9.2, ts: [31, 35.5] };
// v2: the Packaging Buildings' brick block with the name (the group's x east, z south; measured, 2022 LiDAR), its west bay's top,
// the wings' north and east edges and the line between the east wing and the one-story wing
const NB = { x0: -22.4, x1: 5.4, z0: -62.5, z1: -47.8, roof: 15.4, par: 16.0, westTop: 16.8, wingN: -72.6, wingE: 26.6, zE: -42.8 };
// v2: the Fairgrounds' lawn (s, t) and the stage at its south end (assumed: newer than the LiDAR, with no aerial since)
const FAIR = { s0: 19.75, s1: 52, t0: -27, t1: 29.5 };
const STAGE = { s: 36, w: 20, tF: 15, tB: 28, deck: 1.8, clear: 12.5, towerT: -8 };

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The ground the model stands on, as closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's
// buildings (and keeping trees off): the shed, the gallery, the East Shed's trusses. They take in city-wide.js i = 37826
// (OpenStreetMap's "The Shed"). Two parts of the Packaging Buildings, i = 37898 (1 level) and 37827 (2 levels), run 9 to 15 m
// into the shed and the gallery, because OpenStreetMap puts the shed's north end 10 m too far south; their centers are left
// outside these rings (the shed's starts 1.2 m south of its north end, the gallery's stops at the canopy's edge), so they
// stay, and want trimming at the shed's north end (z = -33.7 m from SALT_SHED_CENTRE).
export function saltShedSite(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...SALT_SHED_CENTRE);
  const P = (s, t) => [cx + s * EX[0] + t * AX[0], cz + s * EX[1] + t * AX[1]];
  const close = (pts) => { const r = pts.flatMap(([s, t]) => P(s, t)); return [...r, r[0], r[1]]; };
  const zn = ZN + 1.2, zs = ZS + 0.3, w = -HALF - 0.3, e = HALF;
  return [
    close([[w, tAt(zn, w)], [e, tAt(zn, e)], [e, tAt(zs, e)], [w, tAt(zs, w)]]),
    close([[e, GAL.t0], [GAL.canopyOut, GAL.t0], [GAL.canopyOut, GAL.t1], [e, GAL.t1]]),
    close([[e, ES.ts[0] - 1.5], [ES.s1 + 0.5, ES.ts[0] - 1.5], [ES.s1 + 0.5, tAt(ZS + 0.5, ES.s1 + 0.5)], [e, tAt(ZS + 0.5, e)]]),
    close([[GAL.canopyOut, FAIR.t0], [FAIR.s1 + 0.5, FAIR.t0], [FAIR.s1 + 0.5, FAIR.t1], [GAL.canopyOut, FAIR.t1]]),   // v2: the Fairgrounds
    [[NB.x0 - 0.3, NB.wingN - 0.3], [NB.wingE + 0.4, NB.wingN - 0.3], [NB.wingE + 0.4, ZN], [NB.x0 - 0.3, ZN]].flatMap(([x, z]) => [cx + x, cz + z]).concat([cx + NB.x0 - 0.3, cz + NB.wingN - 0.3]),   // v2: the brick block and its wings
  ];
}

export function buildSaltShed({ THREE, origin = FILM_ORIGIN }) {
  const L = local(origin), [cx, cz] = L(...SALT_SHED_CENTRE), g = new THREE.Group();
  g.name = "salt-shed";
  g.position.set(cx, 0, cz);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)
  const P = (s, t, y) => [s * EX[0] + t * AX[0], y, s * EX[1] + t * AX[1]];              // the shed's frame to the group's
  const Pz = (s, z, y) => P(s, tAt(z, s), y);                                             // a point on the east-west line z
  const WEST = [-EX[0], 0, -EX[1]], EAST = [EX[0], 0, EX[1]], NORTH = [0, 0, -1], SOUTH = [0, 0, 1], UP = [0, 1, 0], DOWN = [0, -1, 0];
  const ALONG = [AX[0], 0, AX[1]], BACK = [-AX[0], 0, -AX[1]];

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
    text("MORTON", 0.8, 35.5, 6.7, 7.5, 900, false);
    text("SALT", 38.2, 54.3, 6.7, 7.5, 900, false);
    text("When It Rains It Pours", 28.1, 54.2, 3.3, 2.6, 800, true);
    c.font = `700 70px ${FONT}`; c.fillStyle = NAVY; c.fillText("®", cxOf(dT(54.4, 5.4)), cyOf(5.4));
    // the Morton Salt Girl, walking north under her umbrella, salt pouring from the canister under her arm: drawn in meters
    // (x along from 57 m, y up the slope from 1.2 m), in her box 10 m wide and 13.6 m tall
    const G0 = 57, Gs = 1.2, tG = dT(G0, Gs + 6.8);
    const gx = (x) => cxOf(tG + x), gy = (y) => cyOf(Gs + y);
    const path = (pts, fill, stroke, lw = 0.12) => {
      c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(gx(x), gy(y)) : c.moveTo(gx(x), gy(y)))); c.closePath();
      if (fill) { c.fillStyle = fill; c.fill(); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw * KYC; c.lineJoin = "round"; c.stroke(); }
    };
    const ell = (x, y, rx, ry, rot, a0, a1, n = 24) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; const ex = rx * Math.cos(a), ey = ry * Math.sin(a); p.push([x + ex * Math.cos(rot) - ey * Math.sin(rot), y + ex * Math.sin(rot) + ey * Math.cos(rot)]); } return p; };
    const INK = "#2b2a35";
    // rain
    c.strokeStyle = "rgba(120,130,150,0.55)"; c.lineWidth = 0.07 * KYC;
    for (let i = 0; i < 26; i++) { const x = rnd() * 10, y = 7 + rnd() * 6.6; c.beginPath(); c.moveTo(gx(x), gy(y)); c.lineTo(gx(x - 0.35), gy(y - 1.1)); c.stroke(); }
    // the salt trail behind her
    c.fillStyle = "#f8f8f6";
    for (let i = 0; i < 40; i++) { const f = i / 40, x = 6.6 + f * 3.0 + (rnd() - 0.5) * 0.4, y = 5.2 - f * 4.6 + (rnd() - 0.5) * 0.3; c.beginPath(); c.arc(gx(x), gy(y), 0.09 * KYC, 0, 7); c.fill(); }
    c.strokeStyle = "rgba(60,60,80,0.5)"; c.lineWidth = 0.05 * KYC; c.setLineDash([0.25 * KYC, 0.2 * KYC]);
    c.beginPath(); c.moveTo(gx(6.6), gy(5.2)); c.lineTo(gx(9.6), gy(0.6)); c.stroke(); c.setLineDash([]);
    // legs and shoes
    path([[4.55, 4.1], [4.85, 4.1], [3.05, 0.75], [2.75, 0.8]], "#f7f4ee", INK, 0.08);
    path([[5.55, 4.1], [5.85, 4.1], [6.55, 0.55], [6.25, 0.5]], "#f7f4ee", INK, 0.08);
    path(ell(2.65, 0.7, 0.45, 0.22, 0.1, 0, 2 * Math.PI), "#f2c12e", INK, 0.07);
    path(ell(6.5, 0.45, 0.45, 0.22, -0.1, 0, 2 * Math.PI), "#f2c12e", INK, 0.07);
    // the dress, blown back
    path([[4.55, 7.2], [5.75, 7.2], [6.15, 6.3], [7.45, 4.25], [6.6, 4.0], [5.6, 4.2], [4.6, 3.95], [3.45, 4.1], [4.1, 6.0]], "#f2c12e", INK);
    c.strokeStyle = "rgba(160,110,10,0.6)"; c.lineWidth = 0.07 * KYC;
    for (const [x0, x1] of [[4.6, 3.9], [5.2, 5.0], [5.8, 6.4]]) { c.beginPath(); c.moveTo(gx(x0 + 0.2), gy(6.8)); c.lineTo(gx(x1), gy(4.2)); c.stroke(); }
    // the canister under her left arm, and the arm
    path([[6.0, 6.6], [6.85, 6.15], [6.3, 4.95], [5.45, 5.4]], "#2556a6", INK, 0.08);
    path([[5.88, 6.06], [6.62, 5.67], [6.47, 5.36], [5.73, 5.75]], "#f5f5f2");
    path([[5.6, 7.0], [6.1, 6.9], [6.5, 5.9], [6.1, 5.85]], "#f2c12e", INK, 0.07);
    // the head: hair in a dark bob, the face to the north
    path(ell(5.05, 7.95, 0.72, 0.78, 0, 0, 2 * Math.PI), "#2b2421", INK, 0.06);
    path(ell(4.78, 7.82, 0.5, 0.56, 0, Math.PI * 0.42, Math.PI * 1.62), "#f3d8c4");
    // the arm up to the handle, the handle, the umbrella
    path([[4.7, 7.0], [4.95, 7.05], [4.65, 8.6], [4.42, 8.55]], "#f3d8c4", INK, 0.06);
    c.strokeStyle = INK; c.lineWidth = 0.13 * KYC; c.beginPath(); c.moveTo(gx(4.55), gy(8.4)); c.lineTo(gx(4.25), gy(10.6)); c.stroke();
    c.beginPath(); c.arc(gx(4.72), gy(8.35), 0.2 * KYC, 0, Math.PI, false); c.stroke();
    const tilt = 0.2, U0 = [4.25, 10.6], RX = 3.4, RY = 2.5;
    const rot = (ex, ey) => [U0[0] + ex * Math.cos(tilt) - ey * Math.sin(tilt), U0[1] + ex * Math.sin(tilt) + ey * Math.cos(tilt)];
    const canopy = [];
    for (let i = 0; i <= 30; i++) { const a = Math.PI * i / 30; canopy.push(rot(RX * Math.cos(a), RY * Math.sin(a))); }   // the dome, east to west
    for (let i = 0; i <= 36; i++) { const f = i / 36; canopy.push(rot(-RX + 2 * RX * f, -0.38 * Math.abs(Math.sin(6 * Math.PI * f)))); }   // the scalloped rim back
    path(canopy, "#b7a3dc", INK, 0.1);
    c.strokeStyle = "#8a76bb"; c.lineWidth = 0.08 * KYC;
    const tip = rot(0, RY);
    for (let k = 1; k < 6; k++) { const p = rot(-RX + 2 * RX * k / 6, 0); c.beginPath(); c.moveTo(gx(tip[0]), gy(tip[1])); c.quadraticCurveTo(gx((tip[0] + p[0]) / 2 + (p[0] - U0[0]) * 0.25), gy((tip[1] + p[1]) / 2 + 0.3), gx(p[0]), gy(p[1])); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 0.12 * KYC; c.beginPath(); c.moveTo(gx(tip[0]), gy(tip[1])); c.lineTo(gx(tip[0] - 0.12), gy(tip[1] + 0.5)); c.stroke();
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
    c.fillStyle = "#7c4434"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let k = 0; k < 9; k++) {
      const f = 0.85 + rnd() * 0.3; c.fillStyle = `rgb(${Math.round(140 * f)},${Math.round(78 * f)},${Math.round(60 * f)})`;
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
    if (west) {                                                   // the murals, panel by panel
      const HUES = ["#b9473f", "#c98f3e", "#41739f", "#4f8a5c", "#76548d", "#b86b92", "#c7b957", "#2f353e", "#dcd8cc", "#5a8f9a"];
      for (let d = 4.9; d + 4.9 < WALL_LEN; d += 4.9) {
        if (rnd() < 0.35 || (d > 5 && d < 10.5)) continue;
        const x0 = X(d + 0.4), x1 = X(d + 4.5), y0 = Y(2.9), y1 = Y(0.35), pw = x1 - x0, ph = y1 - y0;
        const pick = () => HUES[Math.floor(rnd() * HUES.length)];
        if (rnd() < 0.7) { c.fillStyle = pick(); c.globalAlpha = 0.45; c.fillRect(x0, y0, pw, ph); c.globalAlpha = 1; }
        const fill = pick(), fill2 = pick(), n = 4 + Math.floor(rnd() * 3);
        for (let i = 0; i < n; i++) {                               // a piece: a row of angular letters, two-tone, outlined
          const lx = x0 + pw * (0.06 + 0.88 * i / n), lw = pw / n * (0.9 + rnd() * 0.4), ly = y0 + ph * (0.15 + rnd() * 0.15), lh = ph * (0.55 + rnd() * 0.25);
          const pts = [[0, 1], [0.1 + rnd() * 0.2, 0], [0.7 + rnd() * 0.3, 0.05 + rnd() * 0.2], [1, 0.55 + rnd() * 0.3], [0.55 + rnd() * 0.3, 1]];
          c.beginPath(); pts.forEach(([u, v], j) => (j ? c.lineTo(lx + u * lw, ly + v * lh) : c.moveTo(lx + u * lw, ly + v * lh))); c.closePath();
          const gr = c.createLinearGradient(0, ly, 0, ly + lh); gr.addColorStop(0, fill); gr.addColorStop(1, fill2);
          c.fillStyle = gr; c.fill(); c.strokeStyle = "#17171b"; c.lineWidth = 2.5; c.stroke();
        }
        c.strokeStyle = pick(); c.lineWidth = 2;                    // and a tag or two over it
        for (let k = 0; k < 2; k++) { c.beginPath(); let x = x0 + rnd() * pw * 0.6, y = y0 + ph * (0.75 + rnd() * 0.2); c.moveTo(x, y); for (let j = 0; j < 6; j++) { x += pw * 0.05; y += (rnd() - 0.5) * ph * 0.3; c.lineTo(x, y); } c.stroke(); }
      }
      c.fillStyle = "#e6e6e1"; c.fillRect(X(5.6), Y(3.3), X(3.8), 3.3 * ky);  // the white truck door near the north end
      c.fillStyle = "rgba(0,0,0,0.12)"; for (let y = 0.3; y < 3.3; y += 0.3) c.fillRect(X(5.6), Y(y), X(3.8), 1);
    }
    const doors = west ? [21.2, 42.9, 58.6] : [3.5, 12.4, 21.2, 30.1, 38.9, 47.8, 56.6, 64.0];
    for (const d of doors) { c.fillStyle = "#3a3d40"; c.fillRect(X(d), Y(west ? 2.3 : 2.7), X(west ? 1.2 : 1.9), (west ? 2.3 : 2.7) * ky); c.fillStyle = "rgba(255,255,255,0.15)"; c.fillRect(X(d) + X(west ? 0.6 : 0.95), Y(2.6), 1, 2.6 * ky); }
    c.fillStyle = "#8a4c39"; c.fillRect(0, Y(5.3), w, Y(3.3) - Y(5.3));                 // the brick
    for (let y = 3.3; y < 5.3; y += 0.15) { c.fillStyle = "rgba(210,190,170,0.18)"; c.fillRect(0, Y(y), w, 1); }
    for (let d = 2.0; d < WALL_LEN - 3; d += 9.8) { c.strokeStyle = "rgba(225,215,200,0.55)"; c.lineWidth = 2; c.strokeRect(X(d + rnd() * 2), Y(5.0), X(2.4), 1.4 * ky); }
    c.fillStyle = "#cbc5b8"; c.fillRect(0, Y(3.42), w, 0.12 * ky);                         // the sill between them
    c.fillStyle = "#d3cec4"; c.fillRect(0, 0, w, Y(5.3));                                    // the coping
  });
  const railTex = canvas(128, 64, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.fillStyle = "#2c2f32";
    c.fillRect(0, 0, w, 8); c.fillRect(0, h - 6, w, 6); c.fillRect(0, h * 0.55, w, 3); for (let x = 0; x < w; x += 5) c.fillRect(x, 0, 2, h);
  }, true);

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
    rust: std({ color: 0x7a3f22, roughness: 0.85, metalness: 0.2 }),
    steel: std({ color: 0x2e3134, roughness: 0.6, metalness: 0.3 }),
    canopy: std({ color: 0xc6cacc, roughness: 0.6, metalness: 0.1 }),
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
    const a = [-HALF, tN(-HALF), EAVE], b = [-MON, tN(-MON), MON_FOOT], c = [-MON, tS(-MON), MON_FOOT], d = [-HALF, tS(-HALF), EAVE];
    const uvW = (p) => [(p[1] - T0) / (T1 - T0), v(-p[0])];
    quad("sign", P(...a), P(...b), P(...c), P(...d), [a, b, c, d].map(uvW), [-EX[0], 1, -EX[1]]);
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

  // ======== the East Shed's two kept trusses, its purlins, and the stub of its south wall ========
  {
    const { s0, s1, eave, foot, monEave, ridge, tie, ts } = ES, mid = (s0 + s1) / 2, m = 3.0;
    const top = (s) => (s < mid ? eave + (foot - eave) * Math.min(1, (s - s0) / (mid - m - s0)) : eave + (foot - eave) * Math.min(1, (s1 - s) / (s1 - mid - m)));
    const bot = (s) => eave + (tie - eave) * (1 - Math.abs(s - mid) / (mid - s0));
    for (const t of ts) {
      const p = (s, y) => P(s, t, y), W = 0.32;
      beam("rust", p(s0, 0), p(s0, eave), 0.4); beam("rust", p(s1, 0), p(s1, eave), 0.4);
      beam("rust", p(s0, eave), p(mid - m, foot), W); beam("rust", p(s1, eave), p(mid + m, foot), W);
      for (const sg of [-1, 1]) {
        beam("rust", p(mid + sg * m, foot), p(mid + sg * m, monEave), W * 0.8);
        beam("rust", p(mid + sg * m, monEave), p(mid, ridge), W * 0.8);
        beam("rust", p(mid + sg * (mid - s0), eave), p(mid, tie), W * 0.8);
        const v1 = mid + sg * (mid - s0) * 2 / 3, v2 = mid + sg * (mid - s0) / 3;
        beam("rust", p(v1, bot(v1)), p(v1, top(v1)), W * 0.6); beam("rust", p(v2, bot(v2)), p(v2, top(v2)), W * 0.6);
        beam("rust", p(v1, top(v1)), p(v2, bot(v2)), W * 0.6); beam("rust", p(v2, top(v2)), p(mid, tie), W * 0.6);
      }
      beam("rust", p(mid, tie), p(mid, ridge), W * 0.6);
    }
    for (const s of [s0, s0 + (mid - m - s0) / 2, mid - m, mid, mid + m, s1 - (s1 - mid - m) / 2, s1]) {
      const y = (s === mid ? ridge : Math.abs(s - mid) < m + 0.01 ? monEave : top(s)) + 0.2;
      beam("rust", P(s, ts[0], y), P(s, ts[1], y), 0.22);
    }
    // the wall stub, on the shed's south line
    const z2 = ZS - 0.4, h = 6.0;
    quad("brick", Pz(WALL + 0.3, ZS, 0), Pz(s1 + 0.3, ZS, 0), Pz(s1 + 0.3, ZS, h), Pz(WALL + 0.3, ZS, h), [[0, 0], [(s1 - WALL) / 4, 0], [(s1 - WALL) / 4, h / 4], [0, h / 4]], SOUTH);
    quad("brick", Pz(WALL + 0.3, z2, 0), Pz(s1 + 0.3, z2, 0), Pz(s1 + 0.3, z2, h), Pz(WALL + 0.3, z2, h), [[0, 0], [(s1 - WALL) / 4, 0], [(s1 - WALL) / 4, h / 4], [0, h / 4]], NORTH);
    quad("brick", Pz(WALL + 0.3, ZS, h), Pz(s1 + 0.3, ZS, h), Pz(s1 + 0.3, z2, h), Pz(WALL + 0.3, z2, h), [[0, 0], [6, 0], [6, 0.1], [0, 0.1]], UP);
    quad("brick", Pz(s1 + 0.3, ZS, 0), Pz(s1 + 0.3, z2, 0), Pz(s1 + 0.3, z2, h), Pz(s1 + 0.3, ZS, h), [[0, 0], [0.1, 0], [0.1, 1.5], [0, 1.5]], EAST);
  }

  // ======== v2 (2026-11-28): the Packaging Buildings' brick block with the venue's name on it, its wings, and the Fairgrounds ========
  {
    // a bay (4.6 m) by a floor (3.85 m) a tile: brick, a pilaster on the bay line, a steel window over a stone sill
    const facadeTex = canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#7a4232"; c.fillRect(0, 0, w, h);
      for (let r = 0; r < 32; r++) for (let k = 0; k < 9; k++) { const f = 0.85 + rnd() * 0.3; c.fillStyle = `rgb(${Math.round(132 * f)},${Math.round(72 * f)},${Math.round(56 * f)})`; c.fillRect(((k + (r % 2) * 0.5) * 32) % w - 1, r * 8, 30, 7); }
      c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect(0, 0, 26, h); c.fillStyle = "rgba(255,255,255,0.08)"; c.fillRect(26, 0, 3, h);
      const wx = 70, ww = 150, wy = 40, wh = 150;
      c.fillStyle = "#c9c2b4"; c.fillRect(wx - 6, wy + wh, ww + 12, 10);
      c.fillStyle = "#3a3f44"; c.fillRect(wx, wy, ww, wh);
      c.fillStyle = "#1f2a33"; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) c.fillRect(wx + 5 + i * 48, wy + 5 + j * 72, 43, 67);
      c.fillStyle = "rgba(255,255,255,0.10)"; c.fillRect(wx + 5, wy + 5, ww - 10, 20);
    }, true);
    // the name: "SALT SHED" over the canvas's top two-thirds, "WINTRUST" under it (letterforms and color assumed)
    const nameTex = canvas(1024, 512, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const fit = (str, x0, x1, y0, y1, weight) => { c.font = `${weight} 200px ${FONT}`; const m = c.measureText(str), asc = m.actualBoundingBoxAscent || 145; c.save(); c.translate(x0, y1); c.scale((x1 - x0) / m.width, (y1 - y0) / asc); c.fillStyle = "#26231f"; c.fillText(str, 0, 0); c.restore(); };
      fit("SALT SHED", 8, w - 8, 12, 330, 900);
      fit("WINTRUST", w * 0.3, w * 0.7, 400, 490, 800);
    });
    const fasciaTex = canvas(1024, 128, (c, w, h) => {
      c.fillStyle = "#141516"; c.fillRect(0, 0, w, h); c.fillStyle = "#f1f1ec"; c.font = `900 92px ${FONT}`; c.textAlign = "center"; c.fillText("SALTSHED", w / 2, h * 0.8);
    });
    Object.assign(MAT, {
      facade: std({ map: facadeTex, roughness: 0.9 }),
      flat: std({ color: 0xb4b7b8, roughness: 0.9 }),
      nameSign: std({ map: nameTex, transparent: true, alphaTest: 0.5, roughness: 0.5, metalness: 0.3 }),
      fascia: std({ map: fasciaTex, roughness: 0.6 }),
      stageRoof: std({ color: 0x1b1c1e, roughness: 0.7 }),
      lawn: std({ color: 0x5f7d3c, roughness: 1 }),
      speaker: std({ color: 0x111214, roughness: 0.5, metalness: 0.2 }),
    });
    // a box square to the street grid (the group's x east, z south); sides N, E, S, W
    const box = (k, x0, x1, z0, z1, y0, y1, { tu = 4.6, tv = 3.85, top = "flat", inward = false, sides = [1, 1, 1, 1] } = {}) => {
      const c = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], outs = [NORTH, EAST, SOUTH, WEST];
      for (let i = 0; i < 4; i++) {
        if (!sides[i]) continue;
        const [ax, az] = c[i], [bx, bz] = c[(i + 1) % 4], L_ = Math.hypot(bx - ax, bz - az), o = inward ? outs[i].map((v) => -v) : outs[i];
        quad(k, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [[0, y0 / tv], [L_ / tu, y0 / tv], [L_ / tu, y1 / tv], [0, y1 / tv]], o);
      }
      if (top) quad(top, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], null, UP);
    };
    // the brick block, four floors: walls to the parapet, the roof inside it, the parapet's inner face, the coping
    const { x0, x1, z0, z1, roof, par } = NB;
    box("facade", x0, x1, z0, z1, 0, par, { top: null });
    quad("flat", [x0 + 0.3, roof, z0 + 0.3], [x1 - 0.3, roof, z0 + 0.3], [x1 - 0.3, roof, z1 - 0.3], [x0 + 0.3, roof, z1 - 0.3], null, UP);
    box("brick", x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, roof, par, { tu: 4, tv: 4, top: null, inward: true });
    box("trim", x0 - 0.06, x1 + 0.06, z0 - 0.06, z1 + 0.06, par - 0.35, par, { top: null });
    box("brick", x0, x0 + 5.6, z0, z1, par, NB.westTop, { tu: 4, tv: 4 });                      // its west bay, a little higher
    // the wings: two floors north and east of it, one floor between it and the shed
    box("facade", x0, x1, NB.wingN, z0, 0, 8.8, { tv: 4.4, sides: [1, 1, 0, 1] });
    box("facade", x1, NB.wingE, NB.wingN, NB.zE, 0, 8.7, { tv: 4.35, sides: [1, 1, 1, 0] });
    box("facade", x0, NB.wingE, NB.zE, ZN - 0.05, 0, 5.5, { tv: 5.5, sides: [0, 1, 1, 1] });
    box("facade", x0, x1, z1, NB.zE, 0, 5.5, { tv: 5.5, sides: [0, 0, 0, 1] });
    // "SALT SHED" standing on the north parapet on a steel frame, "WINTRUST" on the wall under it; both read from the north,
    // so they run east to west (u from the east end)
    const zf = z0 - 0.12, sa = x0 + 1.6, sb = x1 - 1.6, sy0 = par + 0.15, sy1 = sy0 + 3.2;
    quad("nameSign", [sb, sy0, zf], [sa, sy0, zf], [sa, sy1, zf], [sb, sy1, zf], [[0, 0.35], [1, 0.35], [1, 0.98], [0, 0.98]], NORTH);
    quad("nameSign", [-2.5, 13.2, z0 - 0.04], [-14.5, 13.2, z0 - 0.04], [-14.5, 14.9, z0 - 0.04], [-2.5, 14.9, z0 - 0.04], [[0.3, 0.04], [0.7, 0.04], [0.7, 0.22], [0.3, 0.22]], NORTH);
    for (let i = 0; i <= 5; i++) { const x = sa + 0.5 + (sb - sa - 1) * i / 5; beam("steel", [x, roof, z0 + 0.35], [x, sy1 - 0.2, z0 + 0.35], 0.14); beam("steel", [x, roof, z0 + 1.6], [x, sy1 - 0.4, z0 + 0.35], 0.1); }
    beam("steel", [sa, sy0 + 0.4, z0 + 0.35], [sb, sy0 + 0.4, z0 + 0.35], 0.12); beam("steel", [sa, sy1 - 0.5, z0 + 0.35], [sb, sy1 - 0.5, z0 + 0.35], 0.12);

    // ---- the Fairgrounds, in the shed's frame: the lawn, its fence, the stage at its south end facing north, two towers ----
    const pbox = (k, s0, s1, t0, t1, y0, y1, top = k) => {
      const c = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], outs = [BACK, EAST, ALONG, WEST];
      for (let i = 0; i < 4; i++) { const [a1, b1] = c[i], [a2, b2] = c[(i + 1) % 4], L_ = Math.hypot(a2 - a1, b2 - b1); quad(k, P(a1, b1, y0), P(a2, b2, y0), P(a2, b2, y1), P(a1, b1, y1), [[0, 0], [L_ / 4, 0], [L_ / 4, (y1 - y0) / 4], [0, (y1 - y0) / 4]], outs[i]); }
      if (top) quad(top, P(s0, t0, y1), P(s1, t0, y1), P(s1, t1, y1), P(s0, t1, y1), null, UP);
      if (y0 > 0.1) quad(k, P(s0, t0, y0), P(s1, t0, y0), P(s1, t1, y0), P(s0, t1, y0), null, DOWN);
    };
    const { s0: ls0, s1: ls1, t0: lt0, t1: lt1 } = FAIR;
    quad("lawn", P(ls0, lt0, 0.04), P(ls1, lt0, 0.04), P(ls1, lt1, 0.04), P(ls0, lt1, 0.04), null, UP);
    quad("rail", P(ls1, lt0, 0), P(ls1, lt1, 0), P(ls1, lt1, 1.8), P(ls1, lt0, 1.8), [[0, 0], [(lt1 - lt0) / 1.2, 0], [(lt1 - lt0) / 1.2, 1], [0, 1]], EAST);
    quad("rail", P(ls0, lt0, 0), P(ls1, lt0, 0), P(ls1, lt0, 1.8), P(ls0, lt0, 1.8), [[0, 0], [(ls1 - ls0) / 1.2, 0], [(ls1 - ls0) / 1.2, 1], [0, 1]], BACK);
    // a ground-support truss tower: four chords and a zigzag on each face
    const tower = (s, t, h, half = 0.3) => {
      const C4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (const [a, b] of C4) beam("steel", P(s + a * half, t + b * half, 0), P(s + a * half, t + b * half, h), 0.09);
      for (let f = 0; f < 4; f++) { const [a1, b1] = C4[f], [a2, b2] = C4[(f + 1) % 4]; for (let y = 0; y + 1.2 <= h; y += 1.2) beam("steel", P(s + a1 * half, t + b1 * half, y), P(s + a2 * half, t + b2 * half, y + 1.2), 0.05); }
    };
    const { s: ss, w, tF, tB, deck, clear } = STAGE, sL = ss - w / 2, sR = ss + w / 2;
    pbox("speaker", sL + 1, sR - 1, tF, tB, 0, deck, "deck");                                    // the deck, skirted
    pbox("stageRoof", sL + 1, sR - 1, tB - 0.6, tB - 0.4, deck, clear - 0.2, null);            // the back drape
    for (const s of [sL, sR]) for (const t of [tF, tB]) tower(s, t, clear);
    pbox("stageRoof", sL - 0.6, sR + 0.6, tF - 0.6, tB + 0.6, clear, clear + 0.9);              // the roof
    quad("stageRoof", P(sL - 0.6, tF - 0.6, clear + 0.9), P(sR + 0.6, tF - 0.6, clear + 0.9), P(sR + 0.6, (tF + tB) / 2, clear + 2.2), P(sL - 0.6, (tF + tB) / 2, clear + 2.2), null, [-AX[0], 3, -AX[1]]);
    quad("stageRoof", P(sL - 0.6, tB + 0.6, clear + 0.9), P(sR + 0.6, tB + 0.6, clear + 0.9), P(sR + 0.6, (tF + tB) / 2, clear + 2.2), P(sL - 0.6, (tF + tB) / 2, clear + 2.2), null, [AX[0], 3, AX[1]]);
    quad("fascia", P(sR + 0.6, tF - 0.65, clear - 0.5), P(sL - 0.6, tF - 0.65, clear - 0.5), P(sL - 0.6, tF - 0.65, clear + 1.3), P(sR + 0.6, tF - 0.65, clear + 1.3), UV1, BACK);
    for (const s of [sL - 1.6, sR + 1.6]) {                                                    // the speaker towers, a line array hung from each
      tower(s, tF + 0.6, clear + 0.8, 0.35);
      pbox("speaker", s - 0.6, s + 0.6, tF - 0.3, tF + 0.5, 5.2, clear - 0.4);
      pbox("speaker", s - 0.7, s + 0.7, tF - 0.2, tF + 1.4, 0, 1.6);                           // and the subs under it
    }
    for (const s of [ss - 9, ss + 9]) {                                                        // the lighting and delay towers on the lawn
      tower(s, STAGE.towerT, 9.5, 0.4);
      pbox("stageRoof", s - 1.1, s + 1.1, STAGE.towerT - 1.1, STAGE.towerT + 1.1, 9.5, 9.8);
      pbox("speaker", s - 0.9, s + 0.9, STAGE.towerT + 0.4, STAGE.towerT + 0.8, 8.6, 9.3);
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
