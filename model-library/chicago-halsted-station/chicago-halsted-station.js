/*
 * Chicago/Halsted, the CrossTowner's proposed stop on the rail spur under the Halsted St viaduct, just south of Chicago
 * Ave (800 N / 800 W): two side platforms with canopies, and at their north end a mezzanine built out from the viaduct
 * at street level over the platforms and tracks, with the station house on it. Stairs come up from each platform through
 * railed openings in the mezzanine's floor; an elevator rises from each platform into the house. The house: a brick base,
 * glass between steel fins, a flat mass-timber roof after Ede-Wageningen's (a lattice of glulam beams at 60 degrees, a
 * sloping standing-seam edge) that runs on past the house as a canopy to the viaduct's edge; inside, a waiting room with
 * benches, planters, an art wall and a coffee counter. Pulled out of the cab-ride film's inline scene (assets/cab-ride.js,
 * openStation's stair.mezz, commit 77f7a35), standalone for Chicago Cityscape's Development Map; the film keeps its own
 * copy. Everything about the station is a design proposal: assumed, not from any plan.
 *
 * Coordinates: local metres round CHICAGO_HALSTED_STATION_CENTRE, x east, y up, z south; the builder places the group at
 * the centre's offset from `origin`. y = 0 is 180.5 m NAVD88 (CHICAGO_HALSTED_STATION_GROUND_NAVD88), the datum of
 * assets/chicago-halsted-viaducts.js (the film's viaduct), so the mezzanine's floor meets that model's Halsted St
 * sidewalk, whose parapet opens there by default.
 *
 * FROM THE FILM
 *   - The line: the film's alignment here (from the CrossTowner GTFS's stop and OSM's spur), read from the running film
 *     with refs/chicago-halsted-station/standalone-probe.mjs (standalone-probe.json), every 4 m over the platforms. Level
 *     and unbanked here.
 *   - Halsted's east edge: the film's (OSM's centreline, 8 m each side), its sidewalk 8.55 m up (the film's deck, 8.4 m,
 *     ASSUMED: the 2022 LiDAR reads about 6.2 m), and the mezzanine level with it.
 * ASSUMED (all as in the film unless said)
 *   - Tracks 4.3 m apart (2.15 m each side of the line), standard gauge, ties every 0.65 m, the rail line 0.15 m above the
 *     ground on its ballast (the film's is at its ground). Platforms 1.1 m above the rail (high platforms, for level
 *     boarding), from 3.65 to 8.6 m out, 176.5 m long, a board-formed parapet 1.15 m tall behind each (or, parapet: false,
 *     a glass railing); canopies 4.45 m up.
 *   - The mezzanine's girders 1.2 m deep, about 7.2 m clear over the rail; stairs of 40 steps over 15 m; the house 12.5 m
 *     long, 17.6 m wide, its roof 5.4 m up.
 *   - Signs: the station's name along the platforms, hung for arriving trains and along the canopy's front; exit signs
 *     over the stairs' feet; elevator signs. Plain text, no live departures (the boards inside are drawn blank).
 *   - train: true stands a CrossTowner X1 (assets/crosstowner-train.js, the FLIRT) at the northbound (left-hand) platform,
 *     its cab where the film's stops.
 *
 * Sources: refs/chicago-halsted-station/SOURCES.md (the Ede-Wageningen roof references). Counts (userData.counts; checked
 * by refs/chicago-halsted-station/standalone-export-glb.mjs): 24,364 triangles, 37 materials, 752 instances; with the
 * train 48,752 triangles and 55 materials. No surface parking lots in the model.
 */
import { buildCrossTowner } from "./crosstowner-train.js";

export const CHICAGO_HALSTED_STATION_CENTRE = [-87.64730, 41.89551];
export const CHICAGO_HALSTED_STATION_GROUND_NAVD88 = 180.5;

const C0 = CHICAGO_HALSTED_STATION_CENTRE, KX = 111320 * Math.cos(C0[1] * Math.PI / 180), KZ = 111070;
const loc = ([lon, lat]) => [(lon - C0[0]) * KX, (C0[1] - lat) * KZ];
const toLL = ([x, z]) => [C0[0] + x / KX, C0[1] - z / KZ];

// ---------- the plan ----------
// the line's centre, south-east to north-west, every 4 m from 120.5 m before the station's point (the film's CH.d) to 68.5 past
const LINE = [[-87.6466975, 41.8947861], [-87.6467233, 41.8948166], [-87.646749, 41.894847], [-87.6467746, 41.8948776], [-87.6468001, 41.8949081],
  [-87.6468256, 41.8949387], [-87.646851, 41.8949693], [-87.6468763, 41.895], [-87.6469015, 41.8950307], [-87.6469267, 41.8950614], [-87.6469519, 41.8950921],
  [-87.646977, 41.8951229], [-87.647002, 41.8951537], [-87.647027, 41.8951845], [-87.647052, 41.8952153], [-87.647077, 41.8952461], [-87.647102, 41.8952769],
  [-87.6471269, 41.8953077], [-87.6471519, 41.8953386], [-87.6471768, 41.8953694], [-87.6472018, 41.8954002], [-87.6472267, 41.895431], [-87.6472517, 41.8954618],
  [-87.6472767, 41.8954926], [-87.6473018, 41.8955234], [-87.6473268, 41.8955542], [-87.6473519, 41.8955849], [-87.6473771, 41.8956157], [-87.6474022, 41.8956464],
  [-87.6474275, 41.8956771], [-87.6474528, 41.8957077], [-87.6474782, 41.8957384], [-87.6475037, 41.895769], [-87.6475293, 41.8957995], [-87.647555, 41.89583],
  [-87.6475808, 41.8958604], [-87.6476069, 41.8958907], [-87.6476331, 41.8959209], [-87.6476595, 41.8959511], [-87.6476861, 41.8959811], [-87.647713, 41.896011],
  [-87.6477402, 41.8960408], [-87.6477676, 41.8960704], [-87.6477953, 41.8960999], [-87.6478232, 41.8961293], [-87.6478514, 41.8961585], [-87.6478798, 41.8961876],
  [-87.6479085, 41.8962165], [-87.6479157, 41.8962237]];
const D_START = -120.5;
// along the line from the station's point: the platforms, where the cab stops, the canopies' south end
const F = -114.5, T = 62, STOP = -6, CAN0 = -36;
const PLAT_IN = 3.65, PLAT_OUT = 8.6, PLAT_UP = 1.1, OFF = 2.15, RAIL = 0.15, GIRD = 1.2;
// Halsted as the film (and assets/chicago-halsted-viaducts.js) draws it: its real centreline, [z, x] in the film's frame
// (origin FILM_ORIGIN), 8 m each side of it, the deck 8.4 m up and the sidewalk 0.15 m above that
const FILM_ORIGIN = [-87.620063, 41.863968], FKX = 111320 * Math.cos(FILM_ORIGIN[1] * Math.PI / 180);
const HAL_LINE = [[-3241.2, -2290.0], [-3297.8, -2290.6], [-3324.4, -2291.3], [-3397.9, -2293.0], [-3443.5, -2293.9], [-3510.5, -2293.4],
  [-3557, -2294.5], [-3602.7, -2295.2], [-3650, -2296.2], [-3722, -2300.3]];
const VIA_HALF = 8, VIA_DECK = 8.4;
const edgeX = (z) => {                                         // Halsted's east edge at local z, as local x
  const zf = (FILM_ORIGIN[1] - toLL([0, z])[1]) * KZ;
  let xf = HAL_LINE[HAL_LINE.length - 1][1];
  for (let i = 1; i < HAL_LINE.length; i++) if (zf >= HAL_LINE[i][0]) { const [z0, x0] = HAL_LINE[i - 1], [z1, x1] = HAL_LINE[i]; xf = x0 + (x1 - x0) * (zf - z0) / (z1 - z0); break; }
  return loc([FILM_ORIGIN[0] + (xf + VIA_HALF) / FKX, 0])[0];
};

// the line as a polyline in local metres; at(d, side, up): the point d metres along it, side metres to its right, up
// metres above the rail; its tangent and its right
const LP = LINE.map(loc), CUM = [0];
for (let i = 1; i < LP.length; i++) CUM.push(CUM[i - 1] + Math.hypot(LP[i][0] - LP[i - 1][0], LP[i][1] - LP[i - 1][1]));
function at(d, side = 0, up = 0) {
  const s = Math.min(Math.max(d - D_START, 0), CUM[CUM.length - 1]);
  let i = 1; while (i < LP.length - 1 && s > CUM[i]) i++;
  const t = (s - CUM[i - 1]) / (CUM[i] - CUM[i - 1]), a = LP[i - 1], b = LP[i], L = CUM[i] - CUM[i - 1];
  const tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L, rx = -tz, rz = tx;                     // right: tan x up
  return { x: a[0] + (b[0] - a[0]) * t + rx * side, y: RAIL + up, z: a[1] + (b[1] - a[1]) * t + rz * side, tan: [tx, 0, tz], right: [rx, 0, rz] };
}
// where a line `side` metres out meets Halsted's east edge
const reachCache = new Map();
const reach = (side) => {
  const k = Math.round(side * 1000);
  if (!reachCache.has(k)) { let d = 0; for (let p = at(d, side); d < 66 && p.x > edgeX(p.z); p = at(d, side)) d += 0.25; reachCache.set(k, d); }
  return reachCache.get(k);
};

// the mezzanine and the house, as the film lays them out (openStation's stair.mezz), at the real viaduct's height
const P = (() => {
  const OUT = PLAT_OUT, IN = 6.1;
  const Y_ABS = VIA_DECK + 0.135 + 0.02, TOP = Y_ABS - RAIL;                                  // the floor, above the datum and above the rail: the film's
  const STEPS = 40, RUN = 15, GOING = RUN / STEPS;
  const SPUSH = 4, MW = OUT + 0.5;                                                        // the stairs stop 4 m short of the viaduct
  const mzTop = (sg) => Math.min(reach(sg * IN), reach(sg * OUT)) - 0.6 - SPUSH, mzEx0 = (sg) => mzTop(sg) - RUN;
  const MK = Math.max(...[1, -1].flatMap((sg) => [IN, MW].map((l) => reach(sg * l) - mzEx0(sg) + 1.5)));
  const HLEN = 12.5, H1f = (lat) => reach(lat) - MK, hd0f = (lat) => H1f(lat) - HLEN, M0f = (lat) => hd0f(lat) - 0.8;
  const M0 = Math.min(M0f(MW), M0f(-MW)), CANT = (l) => reach(l) - 0.4;
  const R0 = (l) => hd0f(l) - 0.9, R1 = (l) => Math.max(CANT(l), H1f(l) + 2), RW = MW + 0.15;
  return { OUT, IN, Y_ABS, TOP, STEPS, GOING, RUN, SPUSH, MW, mzTop, mzEx0, MK, HLEN, H1f, hd0f, M0f, M0, CANT, R0, R1, RW };
})();

// ---------- exports for the map ----------
const SITE = (() => {
  const pt = (d, side) => { const p = at(d, side); return [p.x, p.z]; };
  const band = [], W = PLAT_OUT + 0.2;
  for (let d = F; ; d = Math.min(d + 10, T)) { band.push(pt(d, -W)); if (d >= T) break; }
  for (let d = T; ; d = Math.max(d - 10, F)) { band.push(pt(d, W)); if (d <= F) break; }
  const L = P.RW + 0.45, end = (l) => Math.max(P.R1(l) + 0.45, reach(l) + 0.6);
  const roof = [pt(P.R0(-L) - 0.45, -L), pt(end(-L), -L), pt(end(L), L), pt(P.R0(L) - 0.45, L)];
  return [band, roof];
})();
const offset = (origin) => { const k = 111320 * Math.cos(origin[1] * Math.PI / 180); return [(C0[0] - origin[0]) * k, (origin[1] - C0[1]) * KZ]; };
const ring = (poly, origin) => { const [ox, oz] = offset(origin); const r = poly.flatMap(([x, z]) => [x + ox, z + oz]); return [...r, r[0], r[1]]; };
// The footprint (the platforms and tracks; the mezzanine, house and roof) as closed rings of local metres [x, z, ...]
// round origin: clear the city layer's boxes and trees inside
export function chicagoHalstedStationSite(origin = CHICAGO_HALSTED_STATION_CENTRE) { return SITE.map((p) => ring(p, origin)); }
export const CHICAGO_HALSTED_STATION_BBOX = (() => {             // [W, S, E, N], the model's extent
  const ll = SITE.flat().map(toLL), lo = ll.map((p) => p[0]), la = ll.map((p) => p[1]);
  return [Math.min(...lo), Math.min(...la), Math.max(...lo), Math.max(...la)].map((v) => +v.toFixed(6));
})();
// The basemap buildings this replaces, as closed rings round origin: none (no OSM building overlaps the footprint: checked 2026-12-10)
export function chicagoHalstedStationBuildingFootprints(origin = CHICAGO_HALSTED_STATION_CENTRE) { return []; }
// [south, north]: the latitudes between which the mezzanine meets Halsted's east edge (where the viaduct's parapet should open)
export const CHICAGO_HALSTED_STATION_HALSTED_OPENING = (() => {
  const la = [-P.MW, P.MW].map((l) => { const p = at(reach(l), l); return toLL([p.x, p.z])[1]; });
  return [Math.min(...la), Math.max(...la)].map((v) => +v.toFixed(6));
})();

// ---------- the model ----------
// parapet: the board-formed wall behind each platform, 1.15 m above it (false: a glass railing instead); train: a CrossTowner
// X1 standing at the northbound platform (assets/crosstowner-train.js)
export function buildChicagoHalstedStation({ THREE, origin = CHICAGO_HALSTED_STATION_CENTRE, tracks = true, interior = true, signs = true, parapet = true, train = false } = {}) {
  const scene = new THREE.Group();
  const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  const atV = (d, side = 0, up = 0) => { const q = at(d, side, up); return { p: new THREE.Vector3(q.x, q.y, q.z), tan: V3(q.tan), right: V3(q.right) }; };
  const { OUT, IN, TOP, STEPS, RUN, SPUSH, MW, MK, HLEN, H1f, hd0f, M0f, M0, CANT, R0, R1, RW } = P;
  const S = { name: "Chicago/Halsted", exitTo: "Chicago Ave & Halsted St" };

  /* the look: one material per look, shared (matte: roughness >= 0.5, metalness <= 0.2) */
  const mats = new Map();
  const std = (color, rough = 0.95, extra = {}) => {
    const k = `${color}/${rough}/${JSON.stringify(extra)}`;
    if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: Math.max(0.5, rough), metalness: 0, side: THREE.DoubleSide, ...extra }));
    return mats.get(k);
  };
  const canvas = (w, h) => { const cv = typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h); return [cv, cv.getContext("2d")]; };
  const textTexture = (w, h, draw) => { const [cv, c] = canvas(w, h); draw(c); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fitFont = (c, text, maxW, size, wf) => { do { c.font = wf.replace("%", size); size -= 4; } while (c.measureText(text).width > maxW && size > 20); };
  const basic = new Map(), signMat = (tex) => { if (!basic.has(tex)) basic.set(tex, new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide })); return basic.get(tex); };
  const yellow = new THREE.MeshBasicMaterial({ color: 0xf4c400, side: THREE.DoubleSide });
  const teal = new THREE.MeshBasicMaterial({ color: 0x15a3bb, side: THREE.DoubleSide });
  const glass = new THREE.MeshBasicMaterial({ color: 0xbfe3ea, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false });
  const handrail = new THREE.MeshBasicMaterial({ color: 0x59636a, side: THREE.DoubleSide });
  const steel = std(0x59605f, 0.8, { metalness: 0.2 });
  const conc = std(0xb4b7b0), paving = std(0x9da19c), face = std(0x3a3d3f), stepConc = conc, noseMat = face;
  const roofMat = std(0xc3c9cb, 0.8, { emissive: 0xc3c9cb, emissiveIntensity: 0.35 });

  /* building blocks, as the film's */
  const ribbon = (sample, n, mat) => {                            // sample(i) -> [Vector3, Vector3]
    const pos = [], idx = [];
    for (let i = 0; i <= n; i++) { const [l, r] = sample(i); pos.push(l.x, l.y, l.z, r.x, r.y, r.z); if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); scene.add(m); return m;
  };
  const along = (d0, d1, sideA, upA, sideB, upB, mat, step = 3) => {
    const n = Math.max(1, Math.ceil((d1 - d0) / step));
    return ribbon((i) => { const d = d0 + (i / n) * (d1 - d0); return [atV(d, sideA, upA).p, atV(d, sideB, upB).p]; }, n, mat);
  };
  const dummy = new THREE.Object3D();
  const place = (mesh, i, d, side, up) => { const q = atV(d, side, up); dummy.position.copy(q.p); dummy.lookAt(q.p.clone().add(q.tan)); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); };
  const twoSided = (tex, w, h, back = tex) => {
    const g = new THREE.Group(), geo = new THREE.PlaneGeometry(w, h), far = new THREE.Mesh(geo, signMat(back));
    far.rotation.y = Math.PI; g.add(new THREE.Mesh(geo, signMat(tex)), far); return g;
  };
  const COLUMNS = [];
  const post = (d, side, lo, hi, w = 0.2, mat = steel) => {      // an upright post from `lo` to `hi` above the rail
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, hi - lo, w), mat), q = atV(d, side, (lo + hi) / 2);
    m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m);
    if (lo < 2 && hi - lo > 1.5) COLUMNS.push({ x: q.p.x, z: q.p.z, r: w * 0.71 });
  };
  const sign = (tex, w, h, d, side, up, toward, back) => {       // toward: "train" (arriving trains) or "track"
    if (!signs) return;
    const q = atV(d, side, up), m = twoSided(tex, w, h, back);
    m.position.copy(q.p); m.lookAt(toward === "train" ? q.p.clone().sub(q.tan) : q.p.clone().addScaledVector(q.right, side > 0 ? -1 : 1)); scene.add(m);
  };
  const columnAt = (d, la, lb, gap = 0.3, front = 0) => {
    const a = atV(d, la).p, b = atV(d, lb).p, ux = b.x - a.x, uz = b.z - a.z, L2 = ux * ux + uz * uz, t = atV(d, 0).tan;
    return COLUMNS.some((c) => { for (let f = 0; f <= front + 1e-6; f += 0.2) {
      const px = c.x + t.x * f, pz = c.z + t.z * f, k = Math.max(0, Math.min(1, ((px - a.x) * ux + (pz - a.z) * uz) / L2));
      if (Math.hypot(px - a.x - ux * k, pz - a.z - uz * k) < gap + c.r) return true; } return false; });
  };
  // a box from d0 to d1 along the line, centred `lat` out, `w` wide, from `y0` to `y1` above the rail
  const block = (d0, d1, lat, w, y0, y1, mat) => {
    const q = atV((d0 + d1) / 2, lat, (y0 + y1) / 2), m = new THREE.Mesh(new THREE.BoxGeometry(w, y1 - y0, d1 - d0), mat);
    m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m); return m;
  };
  const stationName = () => textTexture(1024, 256, (c) => {
    c.fillStyle = "#0B7285"; c.fillRect(0, 0, 1024, 256); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
    fitFont(c, S.name, 940, 150, "700 %px Helvetica, Arial, sans-serif"); c.fillText(S.name, 512, 134);
  });
  const exitSign = (left) => textTexture(1024, 256, (c) => {      // "Exit", where to, and an arrow up and to the right (or left)
    c.fillStyle = "#0a7d3b"; c.fillRect(0, 0, 1024, 256); c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "left";
    const tx = left ? 330 : 60;
    c.font = "700 130px Helvetica, Arial, sans-serif"; c.fillText("Exit", tx, 100);
    fitFont(c, S.exitTo, 640, 58, "500 %px Helvetica, Arial, sans-serif"); c.fillText(S.exitTo, tx + 2, 200);
    const ax = (x) => left ? 1024 - x : x;
    c.strokeStyle = "#fff"; c.lineWidth = 26; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(ax(760), 200); c.lineTo(ax(900), 60); c.moveTo(ax(790), 60); c.lineTo(ax(900), 60); c.lineTo(ax(900), 170); c.stroke();
  });
  const G = -RAIL;                                                // the ground, above the rail

  /* the tracks, along the platforms: ballast, ties, rails */
  if (tracks) {
    const bed = std(0x4a4744, 1), tieMat = face, railMat = std(0xb9c0c4, 0.5, { metalness: 0.2 });
    along(F, T, -PLAT_IN, -0.12, PLAT_IN, -0.12, bed);
    for (const d of [F, T]) ribbon((i) => [atV(d, i ? PLAT_IN : -PLAT_IN, G).p, atV(d, i ? PLAT_IN : -PLAT_IN, -0.12).p], 1, bed);
    const n = Math.floor((T - F) / 0.65), ties = new THREE.InstancedMesh(new THREE.BoxGeometry(2.5, 0.14, 0.24), tieMat, n * 2);
    for (const [k, c] of [[0, -OFF], [1, OFF]]) {
      for (let i = 0; i < n; i++) place(ties, k * n + i, F + 0.3 + i * 0.65, c, -0.04);
      for (const s of [-0.7175, 0.7175]) {
        along(F, T, c + s - 0.035, 0.155, c + s + 0.035, 0.155, railMat, 6);
        for (const e of [-0.035, 0.035]) along(F, T, c + s + e, 0.03, c + s + e, 0.155, railMat, 6);
      }
    }
    ties.name = "ties"; scene.add(ties);
  }

  /* the platforms, their parapets, canopies, signs and stairs (openStation, with a mezzanine) */
  const nameTex = stationName(), exitRight = exitSign(false), exitLeft = exitSign(true);
  const rise = (TOP - PLAT_UP) / STEPS, going = RUN / STEPS;
  const stairFoot = Math.min(...[IN, OUT].map((lat) => reach(lat)), ...[IN, OUT].map((lat) => reach(-lat))) - 0.6 - RUN;
  // board-formed concrete: 0.3 m boards, each its own tone, their seams, and rows of form-tie holes; 2.4 m to a tile
  const formTex = textTexture(512, 512, (c) => {
    const R = (k) => { const x = Math.sin(k * 57.3 + 1.7) * 43758.5; return x - Math.floor(x); };
    for (let k = 0; k < 8; k++) {
      const t = 0.8 + R(k) * 0.24;
      c.fillStyle = `rgb(${Math.round(150 * t)},${Math.round(142 * t)},${Math.round(130 * t)})`; c.fillRect(0, k * 64, 512, 64);
      for (let g = 0; g < 60; g++) { c.fillStyle = `rgba(${R(k * 50 + g) < 0.5 ? "60,56,50" : "220,214,200"},0.14)`; c.fillRect(R(k * 70 + g) * 512, k * 64 + R(k * 90 + g) * 60, 20 + R(g + k) * 90, 2 + R(g * 3 + k) * 3); }
      c.fillStyle = "rgba(40,36,32,0.75)"; c.fillRect(0, k * 64, 512, 3);
      c.fillStyle = "rgba(235,230,218,0.35)"; c.fillRect(0, k * 64 + 3, 512, 1);
    }
    c.fillStyle = "rgba(30,28,25,0.8)";
    for (const y of [96, 352]) for (let x = 32; x < 512; x += 128) { c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = "rgba(40,36,32,0.6)"; for (let x = 0; x < 512; x += 256) c.fillRect(x, 0, 2, 512);
  });
  formTex.wrapS = formTex.wrapT = THREE.RepeatWrapping;
  const boardConc = new THREE.MeshStandardMaterial({ map: formTex, roughness: 0.95, side: THREE.DoubleSide }), coping = std(0xe4e0d6, 0.5);
  const mzTop = P.mzTop, mzEx0 = P.mzEx0;
  for (const sg of [1, -1]) {
    // the platform, round the stair's opening
    const e0 = mzEx0(sg), e1 = e0 + RUN;
    along(F, T, sg * PLAT_IN, PLAT_UP, sg * IN, PLAT_UP, paving);
    along(F, e0, sg * IN, PLAT_UP, sg * OUT, PLAT_UP, paving); along(e1, T, sg * IN, PLAT_UP, sg * OUT, PLAT_UP, paving);
    along(F, T, sg * PLAT_IN, -0.12, sg * PLAT_IN, PLAT_UP, face);                                // its face to the track
    {                                                             // its back, and a parapet: board-formed concrete
      const pos = [], uv = [], N = Math.ceil((T - F) / 3), y0 = G, y1 = parapet ? PLAT_UP + 1.15 : PLAT_UP;
      for (let i = 0; i < N; i++) {
        const da = F + (T - F) * i / N, db = F + (T - F) * (i + 1) / N, q = [atV(da, sg * OUT, y0).p, atV(db, sg * OUT, y0).p, atV(db, sg * OUT, y1).p, atV(da, sg * OUT, y1).p];
        const u = [[da, y0], [db, y0], [db, y1], [da, y1]];
        for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(q[k].x, q[k].y, q[k].z); uv.push(u[k][0] / 2.4, u[k][1] / 2.4); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, boardConc));
      if (parapet) {
        along(F, T, sg * (OUT - 0.12), y1, sg * (OUT + 0.18), y1, coping);
        along(F, T, sg * (OUT - 0.12), y1 - 0.08, sg * (OUT - 0.12), y1, coping);
      } else {                                                    // a glass railing on the platform's back edge, a teal handrail
        along(F, T, sg * (OUT - 0.05), PLAT_UP, sg * (OUT - 0.05), PLAT_UP + 1.0, glass, 6);
        along(F, T, sg * (OUT - 0.05), PLAT_UP + 1.0, sg * (OUT - 0.05), PLAT_UP + 1.07, teal, 6);
      }
    }
    along(F, T, sg * (PLAT_IN + 0.08), PLAT_UP + 0.012, sg * (PLAT_IN + 0.68), PLAT_UP + 0.012, yellow);   // tactile edge
    if (parapet) along(F, T, sg * (OUT - 0.03), PLAT_UP + 0.85, sg * (OUT - 0.03), PLAT_UP + 1.1, teal);               // CrossTowner-teal band
    for (const d of [F, T]) ribbon((i) => [atV(d, sg * (i ? OUT : PLAT_IN), i ? G : -0.12).p, atV(d, sg * (i ? OUT : PLAT_IN), PLAT_UP).p], 1, conc);
    // canopy: a roof sloping to the back, a teal fascia, and a row of posts; it runs on 0.5 m under the mezzanine, its end
    // parallel to the mezzanine's edge
    const ROOF = 4.45, CE = (lat) => M0f(lat) + 0.5, n = Math.ceil((CE(sg * 4.2) - CAN0) / 3);
    const canAt = (lat, y) => (i) => atV(CAN0 + (i / n) * (CE(lat) - CAN0), lat, y).p;
    ribbon((i) => [canAt(sg * 4.2, ROOF)(i), canAt(sg * (OUT + 0.3), ROOF - 0.3)(i)], n, roofMat);
    ribbon((i) => [canAt(sg * 4.2, ROOF - 0.22)(i), canAt(sg * 4.2, ROOF + 0.02)(i)], n, teal);
    for (const f of [() => CAN0, CE]) ribbon((i) => [atV(f(sg * (i ? OUT + 0.3 : 4.2)), sg * (i ? OUT + 0.3 : 4.2), ROOF - (i ? 0.3 : 0) - 0.2).p, atV(f(sg * (i ? OUT + 0.3 : 4.2)), sg * (i ? OUT + 0.3 : 4.2), ROOF - (i ? 0.3 : 0)).p], 1, roofMat);
    const cols = [];
    for (let d = CAN0 + 1; d <= CE(sg * (OUT - 0.45)) - 1.5; d += 8.5) { post(d, sg * (OUT - 0.45), PLAT_UP, ROOF - 0.28); cols.push(d); }
    // station names along the back of each platform (clear of the canopy's columns, none under the mezzanine)
    const lastName = Math.min(T - 6, stairFoot - 3, M0 - 2);
    for (let d0 = F + 8; d0 < lastName; d0 += 15) {
      const hit = cols.find((c) => Math.abs(c - d0) < 1.75), d = hit === undefined ? d0 : hit + (d0 > hit ? 4.25 : -4.25);
      if (d >= lastName || d < F + 2) continue;
      sign(nameTex, 2.9, 0.72, d, sg * (OUT - 0.12), 2.75, "track");
      if (signs) for (const e of [-1.2, 1.2]) post(d + e, sg * (OUT - 0.06), PLAT_UP + 1.1, 2.75, 0.08);
    }
    {                                                             // and one hung across the platform for arriving trains, on rods from the roof
      let d = sg > 0 ? CAN0 + 4 : M0 - 4;
      for (let k = 0; k < 8 && columnAt(d, sg * 5.4, sg * 8.6); k++) d += sg > 0 ? 1 : -1;
      sign(nameTex, 3.0, 0.75, d, sg * 7.0, 3.75, "train");
      if (signs) for (const lat of [5.8, 8.2]) post(d, sg * lat, 3.75 + 0.375, ROOF - 0.05 - 0.3 * (lat - 4.2) / (OUT + 0.3 - 4.2), 0.04);
    }
    // the stair: up beside the back of the platform, through the mezzanine's floor
    const top = mzTop(sg), land = top + 0.05, EX0 = top - RUN, yAt = (d) => PLAT_UP + Math.min(Math.max((d - EX0) / RUN, 0), 1) * (TOP - PLAT_UP);
    const steps = new THREE.InstancedMesh(new THREE.BoxGeometry(OUT - IN, Math.abs(rise), going), stepConc, STEPS);
    for (let i = 0; i < STEPS; i++) place(steps, i, EX0 + (i + 0.5) * going, sg * (IN + OUT) / 2, PLAT_UP + (i + 0.5) * rise);
    steps.name = "steps"; scene.add(steps);
    // a contrasting strip along each step's nosing
    const nose = new THREE.InstancedMesh(new THREE.BoxGeometry(OUT - IN - 0.04, 0.035, 0.055), noseMat, STEPS);
    for (let i = 0; i < STEPS; i++) place(nose, i, EX0 + i * going + 0.0215, sg * (IN + OUT) / 2, PLAT_UP + (i + 0.5) * rise + Math.abs(rise) / 2 - 0.0115);
    nose.name = "nosings"; scene.add(nose);
    ribbon((i) => { const d = EX0 + 0.8 + i * (top - EX0 - 0.8); return [atV(d, sg * IN, yAt(d) - 0.4).p, atV(d, sg * OUT, yAt(d) - 0.4).p]; }, 1, conc);   // soffit
    for (const lat of [IN, OUT]) {
      ribbon((i) => { const d = EX0 + i * (land - EX0) / 8; return [atV(d, sg * lat, yAt(d) - 0.4).p, atV(d, sg * lat, yAt(d) + 0.05).p]; }, 8, conc);       // stringer
      ribbon((i) => { const d = EX0 + i * (land - EX0) / 8; return [atV(d, sg * lat, yAt(d) + 0.05).p, atV(d, sg * lat, yAt(d) + 1.0).p]; }, 8, glass);     // balustrade
      ribbon((i) => { const d = EX0 + i * (land - EX0) / 8; return [atV(d, sg * lat, yAt(d) + 1.0).p, atV(d, sg * lat, yAt(d) + 1.08).p]; }, 8, handrail);
      for (const d of [EX0 + RUN * 0.5, top - 0.3]) post(d, sg * (lat + (lat === IN ? 0.18 : -0.18)), lat === OUT ? PLAT_UP : -0.1, yAt(d) - 0.4, 0.3, conc);
    }
    // the way out, on a frame over the foot of the stair (its back, seen coming down, is the station's name)
    let xd = EX0 - 1.2;
    for (let k = 0; k < 3 && columnAt(xd - 0.07, sg * (IN - 0.75), sg * (OUT - 0.12), 0.1, 0.6); k++) xd += 0.25;
    sign(sg > 0 ? exitRight : exitLeft, 3.0, 0.75, xd - 0.07, sg * ((IN - 0.75 + OUT - 0.12) / 2), 3.55, "train", nameTex);
    if (signs) for (const lat of [IN - 0.75, OUT - 0.12]) post(xd, sg * lat, PLAT_UP, 4.15, 0.1);
  }

  /* the mezzanine at street level, built out from the viaduct over the platforms and tracks, with the station house on it.
     The house and the mezzanine's far end are square to Halsted, not to the line: a parallelogram whose street end runs
     along both stairs' openings */
  {
    const W = MW, Y = TOP, SLAB = 0.35, topOf = mzTop, ex0Of = mzEx0;
    const E = (lat) => reach(lat) + 0.6;                             // into the viaduct's edge
    const mzSteel = std(0x3f4547, 0.6), doorsMat = std(0xb8bcbe, 0.5), carMat = std(0x14181b, 0.6);
    const lamp = new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffe3b0, emissiveIntensity: 0.9, side: THREE.DoubleSide });
    const piece = (la, lb, s0, s1, y, mat, n = 6) => ribbon((i) => {
      const da = s0(la) + i / n * (s1(la) - s0(la)), db = s0(lb) + i / n * (s1(lb) - s0(lb));
      return [atV(da, la, y).p, atV(db, lb, y).p];
    }, n, mat);
    const across = (f, la, lb, y0, y1, mat) => ribbon((i) => { const l = la + i * (lb - la); return [atV(f(l), l, y0).p, atV(f(l), l, y1).p]; }, 1, mat);
    const C = (v) => () => v;
    // its floor: large pale granite pavers, 1.2 by 0.6 m in running bond, laid square to the line
    const paverTex = textTexture(512, 512, (c) => {
      const R = (k) => { const x = Math.sin(k * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };
      c.fillStyle = "#7d7f7c"; c.fillRect(0, 0, 512, 512);
      for (let r = 0; r < 4; r++) for (let k = -1; k < 2; k++) {
        const x0 = k * 256 + (r % 2) * 128, t = 0.93 + R(r * 7 + k) * 0.09;
        c.fillStyle = `rgb(${Math.round(222 * t)},${Math.round(219 * t)},${Math.round(211 * t)})`; c.fillRect(x0 + 2, r * 128 + 2, 252, 124);
        for (let g = 0; g < 70; g++) {
          c.fillStyle = R(r * 300 + k * 90 + g) < 0.5 ? "rgba(90,88,84,0.35)" : "rgba(250,248,242,0.5)";
          c.fillRect(x0 + 2 + R(g * 5 + r + k) * 250, r * 128 + 2 + R(g * 11 + r * 3 + k) * 122, 2, 2);
        }
      }
    });
    paverTex.wrapS = paverTex.wrapT = THREE.RepeatWrapping;
    const paverMat = new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.75, side: THREE.DoubleSide });
    const pave = (m) => {                                            // UVs in metres along and across the line
      const o = atV(H1f(0), 0, Y), t = o.tan.clone().setY(0).normalize(), pos = m.geometry.attributes.position, uv = [];
      for (let i = 0; i < pos.count; i++) { const dx = pos.getX(i) - o.p.x, dz = pos.getZ(i) - o.p.z; uv.push((dx * t.x + dz * t.z) / 2.4, (dx * t.z - dz * t.x) / 2.4); }
      m.geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    };
    // the floor and its underside: whole between the stairs, and round each stair's opening
    for (const [y, mat] of [[Y, paverMat], [Y - SLAB, conc]]) {
      const pv = mat === paverMat ? pave : () => {};
      pv(piece(-IN, IN, M0f, E, y, mat));
      for (const sg of [1, -1]) {
        pv(piece(sg * IN, sg * W, M0f, C(ex0Of(sg)), y, mat));
        pv(piece(sg * OUT, sg * W, C(ex0Of(sg)), C(topOf(sg)), y, mat));
        pv(piece(sg * IN, sg * W, C(topOf(sg)), E, y, mat));
      }
    }
    across(M0f, -W, W, Y - GIRD, Y + 0.05, mzSteel);                                                       // its end girder
    for (const sg of [1, -1]) {
      ribbon((i) => { const d = M0f(sg * W) + i * (E(sg * W) - M0f(sg * W)); return [atV(d, sg * W, Y - GIRD).p, atV(d, sg * W, Y + 0.05).p]; }, 1, mzSteel);   // edge girder
      // the opening's guard: glass on three sides, a handrail
      for (const [d0, d1, l0, l1] of [[ex0Of(sg), topOf(sg), IN, IN], [ex0Of(sg), topOf(sg), OUT, OUT], [ex0Of(sg), ex0Of(sg), IN, OUT]]) {
        ribbon((i) => [atV(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y).p, atV(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y + 1.05).p], 1, glass);
        ribbon((i) => [atV(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y + 1.05).p, atV(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y + 1.12).p], 1, handrail);
      }
      // a glass railing along the open edge, from the house to the viaduct
      const r0 = H1f(sg * W), r1 = reach(sg * W);
      ribbon((i) => { const d = r0 + i * (r1 - r0); return [atV(d, sg * W, Y).p, atV(d, sg * W, Y + 1.1).p]; }, 1, glass);
      ribbon((i) => { const d = r0 + i * (r1 - r0); return [atV(d, sg * W, Y + 1.1).p, atV(d, sg * W, Y + 1.17).p]; }, 1, handrail);
      // columns on the platform's back lane, clear of the stair and the elevator
      const cl = sg * (OUT - 0.35);
      for (const d of [M0f(cl) + 0.5, M0f(cl) + 8.5, topOf(sg) + 1.5]) post(d, cl, PLAT_UP, Y - GIRD, 0.45, mzSteel);
      // the elevator: a glazed shaft on the platform's back lane, from the platform into the house, near its far end
      const L0 = Math.max(hd0f(sg * IN), hd0f(sg * OUT)) + 0.7, L1 = L0 + 2.4, mid = sg * (IN + OUT) / 2, hw = (OUT - IN) / 2 - 0.15;
      block(L0, L1, mid, 2 * hw, PLAT_UP, Y + 2.7, glass);
      for (const d of [L0, L1]) for (const lat of [sg * (IN + 0.15), sg * (OUT - 0.15)]) block(d - 0.08, d + 0.08, lat, 0.16, PLAT_UP, Y + 2.7, mzSteel);
      for (let y = PLAT_UP + 1.4; y < Y + 2.7; y += 1.4) for (const d of [L0, L1]) block(d - 0.05, d + 0.05, mid, 2 * hw, y - 0.05, y + 0.05, mzSteel);
      block(L0 + 0.3, L1 - 0.3, mid, 2 * hw - 0.6, PLAT_UP, PLAT_UP + 2.3, carMat);
      for (const y of [PLAT_UP, Y]) {
        block(L0 + 0.45, L1 - 0.45, sg * (IN + 0.12), 0.08, y, y + 2.2, doorsMat);                       // doors toward the track, and into the house
        block(L0 + 0.3, L1 - 0.3, sg * (IN + 0.1), 0.14, y + 2.2, y + 2.45, mzSteel);
      }
      if (sg > 0 && signs) var liftSign = textTexture(512, 160, (c) => {
        c.fillStyle = "#0a7d3b"; c.fillRect(0, 0, 512, 160); c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "center";
        c.font = "700 76px Helvetica, Arial, sans-serif"; c.fillText("Elevator", 256, 66);
        fitFont(c, "to the station and street", 470, 34, "500 %px Helvetica, Arial, sans-serif"); c.fillText("to the station and street", 256, 128);
      });
      sign(liftSign, 1.7, 0.53, L0 - 0.3, sg * (IN - 0.4), PLAT_UP + 2.75, "train");
    }
    // The station house: one flat roof over the house and on past it as a canopy to the viaduct's edge; a ceiling of warm
    // wood; walls of a brick base and glass between slim steel fins
    const hW = W - 0.3, HB = 5.4, HF = 5.4, CORE_H = 3.6, LD = 0.85;
    const u = (d, lat) => Math.min(Math.max((d - hd0f(lat)) / HLEN, 0), 1);
    const roofY = (d, lat) => Y + HB + (HF - HB) * u(d, lat);
    const brick = std(0x9c5a40, 0.95), fin = std(0x2f3437, 0.5), granite = std(0x5d5f60, 0.7);
    const wood = new THREE.MeshStandardMaterial({ color: 0xd8b07e, roughness: 0.8, emissive: 0x9a7048, emissiveIntensity: 0.45, side: THREE.DoubleSide });
    const board = std(0x14181b, 0.6);
    const sheet = (la, lb, s0, s1, yf, mat, n = 10) => ribbon((i) => {
      const da = s0(la) + i / n * (s1(la) - s0(la)), db = s0(lb) + i / n * (s1(lb) - s0(lb));
      return [atV(da, la, yf(da, la)).p, atV(db, lb, yf(db, lb)).p];
    }, n, mat);
    // the roof, after Ede-Wageningen's (refs/chicago-halsted-station/ede-wageningen/): flat, its soffit a deep lattice of
    // pale glulam beams in three directions at 60 degrees (laid square to Halsted); a wide sloping edge of light grey
    // standing-seam metal with the CrossTowner's teal line along its foot; dark steel girders along its sides
    const ROOF = Y + HF, metal = std(0xb7bcbe, 0.55), seamMat = std(0x8d8f8e, 0.55);
    {                                                             // its top: timber planks along Halsted, so it reads as a wooden roof from above
      const tex = textTexture(512, 512, (c) => {
        const R = (k) => { const x = Math.sin(k * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };
        for (let k = 0; k < 8; k++) {
          const t = 0.86 + R(k) * 0.22;
          c.fillStyle = `rgb(${Math.round(214 * t)},${Math.round(172 * t)},${Math.round(118 * t)})`; c.fillRect(k * 64, 0, 64, 512);
          c.strokeStyle = "rgba(120,80,40,0.25)"; c.lineWidth = 1;
          for (let g = 0; g < 7; g++) { const x = k * 64 + 6 + R(k * 10 + g) * 52; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); c.stroke(); }
          c.fillStyle = "rgba(70,45,25,0.55)"; c.fillRect(k * 64, 0, 2, 512);
          const j = Math.floor(R(k + 40) * 512); c.fillRect(k * 64, j, 64, 2);
        }
      });
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      const pos = [], uv = [], N = 16, y = ROOF + 0.4;
      const Pq = (i, j) => { const l = -RW + (2 * RW) * j / N, d = R0(l) + (R1(l) - R0(l)) * i / N; return atV(d, l, y).p; };
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const q = [Pq(i, j), Pq(i + 1, j), Pq(i + 1, j + 1), Pq(i, j + 1)];
        for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(q[k].x, q[k].y, q[k].z); uv.push(q[k].x / 4, q[k].z / 4); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.DoubleSide })));
    }
    sheet(-RW, RW, R0, R1, () => ROOF, wood);                                                               // the deck's underside, wood
    const outD = (f, sgn) => (l) => f(l) + sgn * 0.45;
    for (const sg of [1, -1]) {                                     // the edge: a sloping band of metal on all four sides
      const l = sg * RW, n = 12;
      ribbon((i) => { const d = R0(l) + i / n * (R1(l) - R0(l)); return [atV(d, l, ROOF - LD - 0.15).p, atV(d, sg * (RW + 0.45), ROOF + 0.85).p]; }, n, metal);
      ribbon((i) => { const d = R0(l) + i / n * (R1(l) - R0(l)); return [atV(d, l, ROOF - LD - 0.15).p, atV(d, l, ROOF - LD - 0.05).p]; }, n, teal);
      for (let d = R0(l) + 0.5; d < R1(l); d += 0.55) ribbon((i) => [atV(d, sg * (RW + i * 0.45 + 0.01), ROOF - LD - 0.15 + i * (LD + 1.0)).p, atV(d + 0.05, sg * (RW + i * 0.45 + 0.01), ROOF - LD - 0.15 + i * (LD + 1.0)).p], 1, seamMat);
    }
    for (const [f, sgn] of [[R0, -1], [R1, 1]]) {
      ribbon((i) => { const l = -RW + i * 2 * RW; return [atV(f(l), l, ROOF - LD - 0.15).p, atV(outD(f, sgn)(l), l * (RW + 0.45) / RW, ROOF + 0.85).p]; }, 1, metal);
      ribbon((i) => { const l = -RW + i * 2 * RW; return [atV(f(l), l, ROOF - LD - 0.15).p, atV(f(l), l, ROOF - LD - 0.05).p]; }, 1, teal);
    }
    {                                                             // the lattice: three families of glulam beams at 60 degrees, clipped to the roof's outline, instanced
      const corner = (f, l) => { const p = atV(f(l), l).p; return new THREE.Vector2(p.x, p.z); };
      const EI = 0.3, Ri0 = (l) => R0(l) + EI, Ri1 = (l) => R1(l) - EI, RWi = RW - EI;
      const poly = [corner(Ri0, -RWi), corner(Ri0, RWi), corner(Ri1, RWi), corner(Ri1, -RWi)];
      for (const lat of [-RWi, RWi]) ribbon((i) => { const d = Ri0(lat) + i / 8 * (Ri1(lat) - Ri0(lat)); return [atV(d, lat, ROOF - LD - 0.05).p, atV(d, lat, ROOF).p]; }, 8, wood);
      for (const f of [Ri0, Ri1]) ribbon((i) => { const l = -RWi + i * 2 * RWi; return [atV(f(l), l, ROOF - LD - 0.05).p, atV(f(l), l, ROOF).p]; }, 1, wood);
      const cen = poly.reduce((s, p) => s.add(p), new THREE.Vector2()).multiplyScalar(0.25);
      const ax = poly[1].clone().sub(poly[0]).normalize(), SP = 2.6, BW = 0.18;
      const segs = [];
      for (const ang of [0, Math.PI / 3, 2 * Math.PI / 3]) {
        const v = ax.clone().rotateAround(new THREE.Vector2(), ang), nv = new THREE.Vector2(-v.y, v.x);
        for (let k = -18; k <= 18; k++) {
          const o = cen.clone().addScaledVector(nv, k * SP);
          let t0 = -Infinity, t1 = Infinity, ok = true;
          for (let e = 0; e < 4 && ok; e++) {
            const a = poly[e], b = poly[(e + 1) % 4], en = new THREE.Vector2(b.y - a.y, -(b.x - a.x));
            const inward = cen.clone().sub(a).dot(en) > 0 ? 1 : -1, num = o.clone().sub(a).dot(en) * inward, den = v.dot(en) * inward;
            if (Math.abs(den) < 1e-9) { if (num < 0) ok = false; continue; }
            const t = -num / den;
            if (den > 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
          }
          if (ok && t1 - t0 > 0.5) segs.push([o.clone().addScaledVector(v, t0), o.clone().addScaledVector(v, t1)]);
        }
      }
      const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), wood, segs.length), mtx = new THREE.Matrix4(), qt = new THREE.Quaternion();
      segs.forEach(([a, b], k) => {
        const mid = a.clone().add(b).multiplyScalar(0.5), len = a.distanceTo(b);
        qt.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(b.x - a.x, b.y - a.y));
        mtx.compose(new THREE.Vector3(mid.x, RAIL + ROOF - LD / 2, mid.y), qt, new THREE.Vector3(BW, LD, len));
        beams.setMatrixAt(k, mtx);
      });
      beams.name = "roof lattice"; scene.add(beams);
    }
    for (const sg of [1, -1]) {                                     // the girders along the roof's sides, and the canopy's columns past the house
      const l = sg * (W - 0.25);
      ribbon((i) => { const d = R0(l) + i / 8 * (R1(l) - R0(l)); return [atV(d, l, ROOF - LD - 0.7).p, atV(d, l, ROOF - LD).p]; }, 8, fin);
      for (let d = H1f(l) + 4; d < CANT(l) - 1.5; d += 6) post(d, l, Y, roofY(d, l) - LD - 0.7, 0.36, fin);
    }
    // the walls: a brick base, glass above between steel fins
    const DOORS = [[-3.6, -1.2], [1.2, 3.6]], inDoor = (l) => DOORS.some(([a, b]) => l > a - 0.05 && l < b + 0.05);
    for (const lat of [-hW, hW]) {
      ribbon((i) => { const d = hd0f(lat) + i * HLEN; return [atV(d, lat, Y).p, atV(d, lat, Y + 0.9).p]; }, 1, brick);
      ribbon((i) => { const d = hd0f(lat) + i / 8 * HLEN; return [atV(d, lat, Y + 0.9).p, atV(d, lat, roofY(d, lat)).p]; }, 8, glass);
      for (let k = 0; k <= 10; k++) { const d = hd0f(lat) + k * HLEN / 10; post(d, lat, Y, roofY(d, lat), 0.1, fin); }
    }
    across(hd0f, -hW, hW, Y, Y + 0.9, brick); across(hd0f, -hW, hW, Y + 0.9, Y + HB, glass);                  // back wall
    across(H1f, -hW, hW, Y + 2.65, Y + HF, glass);                                                              // the tall front, over the doors
    for (const [a, b] of [[-hW, -3.6], [-1.2, 1.2], [3.6, hW]]) across(H1f, a, b, Y, Y + 2.65, glass);
    for (const f of [hd0f, H1f]) for (let k = 0; k <= 16; k++) { const l = -hW + k * hW / 8; post(f(l), l, f === H1f && inDoor(l) ? Y + 2.65 : Y, f === H1f ? Y + HF : Y + HB, 0.1, fin); }
    across((l) => H1f(l), -hW, hW, Y + 2.95, Y + 3.05, fin);                                                    // its transom
    for (const [a, b] of DOORS) {                                   // the doors: pairs of glass leaves, propped open toward Halsted
      for (const l of [a, b]) post(H1f(l) + 0.04, l, Y, Y + 2.65, 0.07, fin);
      across((l) => H1f(l) + 0.04, a, b, Y + 2.58, Y + 2.68, fin);
      for (const h of [a + 0.07, b - 0.07]) {
        const d0 = H1f(h) + 0.08, d1 = d0 + (b - a) / 2 - 0.08;
        block(d0, d1, h, 0.02, Y + 0.08, Y + 2.52, glass);
        for (const [y0, y1] of [[Y + 0.02, Y + 0.1], [Y + 2.5, Y + 2.58]]) block(d0, d1, h, 0.05, y0, y1, fin);
        block(d1 - 0.06, d1, h, 0.05, Y + 0.02, Y + 2.58, fin);
        block(d0 + 0.25, d1 - 0.2, h, 0.12, Y + 1.0, Y + 1.05, doorsMat);
      }
    }
    // the core between the elevators
    const coreA = -2.8, coreB = 2.8, c0 = (l) => hd0f(l) + 0.3, c1 = (l) => hd0f(l) + 3.2;
    piece(coreA, coreB, c0, c1, Y + CORE_H, wood);
    for (const l of [coreA, coreB]) ribbon((i) => { const d = c0(l) + i * (c1(l) - c0(l)); return [atV(d, l, Y).p, atV(d, l, Y + CORE_H).p]; }, 1, wood);
    if (interior) {
      // the art wall on the core, facing the waiting room (an abstract mural: assumed art)
      const mural = textTexture(1024, 512, (c) => {
        c.fillStyle = "#f3ecdf"; c.fillRect(0, 0, 1024, 512);
        const cols = ["#15a3bb", "#e8a33d", "#c4472f", "#2f5d8a", "#7ab34a", "#f2d04a"];
        for (let k = 0; k < 26; k++) {
          const x = (k * 197) % 1024, y = (k * 131) % 512, r = 40 + (k * 53) % 120;
          c.fillStyle = cols[k % cols.length]; c.globalAlpha = 0.85;
          if (k % 3) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); } else c.fillRect(x - r, y - r / 3, 2 * r, r / 1.5);
        }
        c.globalAlpha = 1; c.fillStyle = "#1f2a30"; c.font = "600 30px Helvetica, Arial, sans-serif"; c.fillText("Chicago/Halsted", 40, 480);
      });
      {
        const a = atV(c1(coreA) + 0.02, coreA, Y + 0.3).p, b = atV(c1(coreB) + 0.02, coreB, Y + 0.3).p, q = a.clone().add(b).multiplyScalar(0.5);
        const n = new THREE.Vector3().crossVectors(b.clone().sub(a), new THREE.Vector3(0, 1, 0)).normalize();
        const m = new THREE.Mesh(new THREE.PlaneGeometry(a.distanceTo(b), CORE_H - 0.5), signMat(mural));
        if (n.dot(atV(c1(0), 0).tan) < 0) n.negate();
        m.position.copy(q).add(new THREE.Vector3(0, (CORE_H - 0.5) / 2 - 0.05, 0)); m.lookAt(m.position.clone().add(n)); scene.add(m);
      }
      // a coffee counter: wood with a teal band and a pale stone top, an espresso machine, a glass pastry case, cups,
      // pendant lamps, and a menu hung over it, facing the doors
      {
        const K0 = H1f(0) - 6.2, K1 = H1f(0) - 4.4, stone = std(0xe4e0d6, 0.5), chrome = doorsMat;
        const pastry = wood;
        block(K0, K1, 0, 2.6, Y, Y + 1.0, wood);
        block(K0 - 0.02, K1 + 0.02, 0, 2.64, Y + 0.85, Y + 1.0, teal);
        block(K0 - 0.08, K1 + 0.08, 0, 2.8, Y + 1.0, Y + 1.06, stone);
        block(K0 + 0.35, K0 + 0.95, -0.7, 0.75, Y + 1.06, Y + 1.5, chrome);
        block(K0 + 0.95, K0 + 0.98, -0.7, 0.6, Y + 1.12, Y + 1.42, board);
        for (const l of [-0.95, -0.45]) block(K0 + 1.0, K0 + 1.08, l, 0.06, Y + 1.12, Y + 1.25, chrome);
        block(K1 - 0.75, K1 - 0.1, 0.55, 1.0, Y + 1.06, Y + 1.48, glass);
        for (const l of [0.25, 0.55, 0.85]) block(K1 - 0.6, K1 - 0.4, l, 0.16, Y + 1.12, Y + 1.2, pastry);
        for (const [dd, l] of [[0.55, 0.2], [0.65, 0.35], [0.5, 0.42]]) block(K0 + dd, K0 + dd + 0.09, l, 0.09, Y + 1.06, Y + 1.17, stone);
        for (const l of [-0.8, 0, 0.8]) { post(K0 + 0.5, l, Y + 2.2, Y + CORE_H + 0.2, 0.02, fin); block(K0 + 0.35, K0 + 0.65, l, 0.3, Y + 2.0, Y + 2.2, lamp); }
        const menu = textTexture(1024, 384, (c) => {
          c.fillStyle = "#1d2a2e"; c.fillRect(0, 0, 1024, 384); c.fillStyle = "#15a3bb"; c.fillRect(0, 0, 1024, 14);
          c.fillStyle = "#f3ecdf"; c.textBaseline = "middle"; c.font = "700 84px Helvetica, Arial, sans-serif"; c.fillText("Coffee", 48, 104);
          c.font = "500 40px Helvetica, Arial, sans-serif";
          [["Drip", "2.50"], ["Latte", "4.25"], ["Cold brew", "4.00"], ["Pastries", "3.50"]].forEach(([w, pr], k) => {
            const x = 48 + (k % 2) * 480, y = 222 + Math.floor(k / 2) * 76; c.textAlign = "left"; c.fillText(w, x, y); c.textAlign = "right"; c.fillText(pr, x + 420, y); });
        });
        const q = atV((K0 + K1) / 2, 0, Y + 2.75).p, m = twoSided(menu, 2.2, 0.82, menu), tn = atV((K0 + K1) / 2, 0).tan;
        m.position.copy(q); m.lookAt(q.clone().add(tn)); scene.add(m);
        for (const l of [-0.9, 0.9]) post((K0 + K1) / 2, l, Y + 3.16, Y + CORE_H + 0.2, 0.02, fin);
      }
      // the arrival boards inside the front, parallel to it, drawn blank (no live departures)
      const frontN = (l) => { const a = atV(H1f(l - 1), l - 1).p, b = atV(H1f(l + 1), l + 1).p; return new THREE.Vector3().crossVectors(b.sub(a), new THREE.Vector3(0, 1, 0)).normalize(); };
      for (const lat of [-4.6, 4.6]) {
        const n = frontN(lat), q = atV(H1f(lat), lat, Y + 3.4).p.addScaledVector(n.dot(atV(H1f(lat), lat).tan) > 0 ? n.negate() : n, 1.6);
        const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 0.08), board); m.position.copy(q); m.lookAt(q.clone().add(n)); scene.add(m);
        for (const e of [-1.0, 1.0]) { const r = q.clone().addScaledVector(new THREE.Vector3().crossVectors(n, new THREE.Vector3(0, 1, 0)), e); const t = new THREE.Mesh(new THREE.BoxGeometry(0.03, CORE_H + 0.3 - 3.72, 0.03), fin); t.position.set(r.x, RAIL + Y + (3.72 + CORE_H + 0.3) / 2, r.z); scene.add(t); }
      }
      {                                                           // and outside, under the canopy, a stanchion for the next trains, blank
        const d = H1f(0) + 5.5, n = atV(d, 0).tan.clone().setY(0).normalize(), q = atV(d, 0, Y + 2.05).p;
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.96, 0.11), board); box.position.copy(q); box.lookAt(q.clone().add(n)); scene.add(box);
        post(d, 0, Y, Y + 1.6, 0.14, fin);
      }
      for (const lat of [-6.2, -3.6, 3.6, 6.2]) for (const k of [0, 1]) {                                  // benches in rows
        const d0 = hd0f(lat) + 4.4 + k * 3.4;
        block(d0, d0 + 2.6, lat, 0.55, Y + 0.42, Y + 0.48, wood); block(d0 + 0.2, d0 + 2.4, lat, 0.4, Y, Y + 0.42, fin);
      }
    }
    // planters: granite boxes with a cap proud of their sides and a shadow reveal at the foot, dark mulch sunk below the
    // rim, and in them clipped boxwood, clumps of feather reed grass (tan heads) and purple salvia
    const shrubGeo = new THREE.IcosahedronGeometry(1, 1), shrubs = [std(0x3f6b34, 0.9), std(0x587f3e, 0.9)];
    const bladeGeo = new THREE.ConeGeometry(0.035, 1, 4), spikeGeo = new THREE.ConeGeometry(0.018, 0.2, 5);
    const grassMat = std(0x8a9a55, 0.9), grassHead = std(0xc9b47e, 0.9), salvia = std(0x8a6cc0, 0.8);
    const capStone = std(0x8d8f8e, 0.55), reveal = board, mulch = std(0x3a2c22, 1.0);
    const planter = (d0, d1, lat, w, H = 0.6) => {
      if (d1 - d0 < 1.2) return;
      block(d0 + 0.04, d1 - 0.04, lat, w - 0.08, Y, Y + 0.06, reveal);
      block(d0, d1, lat, w, Y + 0.06, Y + H - 0.05, granite);
      for (const e of [-1, 1]) {
        block(d0 - 0.03, d1 + 0.03, lat + e * (w / 2 - 0.035), 0.13, Y + H - 0.05, Y + H, capStone);
        block(e < 0 ? d0 - 0.03 : d1 - 0.07, e < 0 ? d0 + 0.07 : d1 + 0.03, lat, w + 0.06, Y + H - 0.05, Y + H, capStone);
      }
      block(d0 + 0.07, d1 - 0.07, lat, w - 0.14, Y + H - 0.045, Y + H - 0.04, mulch);
      const R = (k) => { const x = Math.sin(k * 12.9898 + d0 * 78.233 + lat * 3.7) * 43758.5; return x - Math.floor(x); };
      let k = 0;
      for (let d = d0 + 0.35; d < d1 - 0.3; d += 0.42, k++) {
        const side = lat + (w / 2 - 0.25) * (R(k) * 2 - 1) * 0.8, kind = k % 4;
        if (kind === 0 || kind === 2) {
          const r = 0.22 + 0.08 * R(k + 40), m = new THREE.Mesh(shrubGeo, shrubs[k % 2]), q = atV(d, side, Y + H - 0.04 + r * 0.5);
          m.scale.set(r, r * 0.75, r); m.position.copy(q.p); m.rotation.y = R(k + 9) * 6; scene.add(m);
        } else if (kind === 1) {
          const q = atV(d, side, Y + H - 0.04).p;
          for (let b = 0; b < 9; b++) {
            const a = b / 9 * Math.PI * 2 + R(k * 9 + b), tilt = 0.12 + 0.18 * R(k * 7 + b), h = 0.55 + 0.25 * R(k * 3 + b);
            const m = new THREE.Mesh(bladeGeo, b % 3 ? grassMat : grassHead);
            m.scale.set(1, h, 1); m.position.copy(q); m.rotation.set(Math.cos(a) * tilt, 0, Math.sin(a) * tilt); m.translateY(h / 2); scene.add(m);
          }
        } else {
          const q = atV(d, side, Y + H - 0.04 + 0.06);
          const m = new THREE.Mesh(shrubGeo, shrubs[1]); m.scale.set(0.18, 0.11, 0.18); m.position.copy(q.p); scene.add(m);
          for (let b = 0; b < 6; b++) {
            const s = new THREE.Mesh(spikeGeo, salvia), a = b / 6 * Math.PI * 2;
            s.position.copy(q.p).add(new THREE.Vector3(Math.cos(a) * 0.09, 0.14 + 0.04 * R(b + k), Math.sin(a) * 0.09)); scene.add(s);
          }
        }
      }
    };
    if (interior) for (const lat of [-(hW - 0.6), hW - 0.6]) for (const k of [0.25, 0.55]) { const d = hd0f(lat) + k * HLEN; planter(d - 0.9, d + 0.9, lat, 0.8); }   // in the waiting room
    for (const sg of [1, -1]) {
      planter(Math.max(ex0Of(sg), H1f(sg * (IN - 0.6)) + 0.8) + 0.4, topOf(sg) - 0.4, sg * (IN - 0.6), 0.9);   // along the stair's opening
      planter(H1f(sg * 4.6) + 0.8, H1f(sg * 4.6) + 2.4, sg * 4.6, 1.6);                                     // flanking the doors
    }
    if (signs) {                                                  // the name in big letters along the canopy's front edge, facing Halsted
      const y = Y + HF - 0.05, f = (l) => R1(l) + 0.62, a = atV(f(-5), -5, y).p, b = atV(f(5), 5, y).p, q = a.clone().add(b).multiplyScalar(0.5);
      const n = new THREE.Vector3().crossVectors(b.clone().sub(a), new THREE.Vector3(0, 1, 0)).normalize();
      const m = twoSided(nameTex, 5.6, 1.4, nameTex); m.position.copy(q); m.lookAt(q.clone().add(n)); scene.add(m);
    }
  }

  /* the train: a CrossTowner X1 northbound, standing on the left-hand track with its cab where the film's stops (STOP; its
     nose 1.2 m ahead), each car on the line; its doors' sills at the platforms' height */
  if (train) {
    const trainGroup = buildCrossTowner({ THREE, sill: PLAT_UP, sign: "X1 Highland Park" });
    const front = STOP + 1.2;
    for (const car of trainGroup.children) {
      const q = atV(front - car.userData.from - car.userData.len / 2, -OFF, 0);
      car.position.copy(q.p); car.lookAt(q.p.clone().add(q.tan));
    }
    scene.add(trainGroup);                                        // (merged with the rest, by material)
  }

  /* gather every plain mesh into one per material; the instanced ones stay as they are */
  scene.updateMatrixWorld(true);
  const groups = new Map(), keep = [];
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (o.isInstancedMesh) { keep.push(o); return; }
    const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!groups.has(o.material)) groups.set(o.material, []);
    groups.get(o.material).push(g);
  });
  const out = new THREE.Group(); out.name = "chicago-halsted-station";
  for (const [mat, gs] of groups) {
    const n = gs.reduce((s, g) => s + g.attributes.position.count, 0), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    let k = 0;
    for (const g of gs) {
      const c = g.attributes.position.count;
      pos.set(g.attributes.position.array, k * 3); nor.set(g.attributes.normal.array, k * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array, k * 2);
      k += c;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const mesh = new THREE.Mesh(geo, mat); mesh.name = mat.name || (mat.map ? "sign" : "#" + mat.color.getHexString()); out.add(mesh);
  }
  for (const m of keep) { m.removeFromParent(); out.add(m); }
  let tris = 0, inst = 0; const used = new Set();
  out.traverse((o) => { if (o.isMesh) { const n = o.isInstancedMesh ? o.count : 1; if (o.isInstancedMesh) inst += o.count; tris += n * (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; used.add(o.material); } });
  const [ox, oz] = offset(origin);
  out.position.set(ox, 0, oz);
  out.userData = { centre: CHICAGO_HALSTED_STATION_CENTRE, bbox: CHICAGO_HALSTED_STATION_BBOX, groundNavd88: CHICAGO_HALSTED_STATION_GROUND_NAVD88,
    halstedOpening: CHICAGO_HALSTED_STATION_HALSTED_OPENING, mezzanineY: +P.Y_ABS.toFixed(2), counts: { triangles: Math.round(tris), materials: used.size, instances: inst } };
  return out;
}
