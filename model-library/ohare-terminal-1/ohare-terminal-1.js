/*
 * O'Hare International Airport Terminal 1, United's "Terminal for Tomorrow" (Murphy/Jahn, Helmut Jahn; opened
 * 1987-88): the landside headhouse (the ticketing pavilion, one long glass-and-steel barrel vault with a curved glass
 * canopy over the upper-level departures curb), Concourse B behind it (its long vaulted spine, the north-east
 * "stinger" to B18-B22 and the fixed walkway to B22), and the island Concourse C to the west, each with the same
 * section: glass curtain walls, flat roofs over the gate lounges and a raised central barrel vault, glazed, with the
 * white-painted steel ribs over it and the white lattice of its framing showing through the glass. Every gate on B
 * and C has a retracted jet bridge (builder option `jetBridges`, default true). Made for Chicago Cityscape's Real-Time
 * Development Map; standalone, not in the film.
 *
 * Not drawn: aircraft, the apron, taxiways and paving, the main parking garage, the Terminal 5 garage, the ATS people
 * mover and its stations, the roadway viaducts (the upper-level departures deck the canopy overhangs), the control
 * towers, cargo and hangar areas, surface parking (none), people and cars. The B-C pedestrian tunnel (under the apron)
 * has nothing above ground, so nothing of it is drawn. OSM's long jet_bridge ways west of Concourse C's south end
 * (ways 1145334573, 1265418591-2, 1265418603, 100-200 m long) are not drawn: unverified, and no gate sits on them.
 * Gates B23 and B24 (OSM nodes beyond the end of the fixed walkway, way 1145441815) get no bridge: nothing in OSM
 * or the LiDAR connects them.
 *
 * Boundary with Terminal 2: Terminal 1 ends at the north-west wall of Terminal 2 (OSM way 163500141). OSM draws
 * them as separate ways; the curved T1-T2 connector (unnamed way 163500130, from the headhouse's south end to that
 * wall) is drawn here, stopped 0.3 m short of Terminal 2's wall, and is in the footprints. Concourses E/F and the
 * E/F link (way 163500105) are left to `ohare-terminal-2` / `ohare-global-terminal`.
 *
 * Coordinates: local metres, x east, y up, z south, about OHARE_TERMINAL_1_CENTRE (the data below are about
 * [-87.9060, 41.9790] and shifted to any origin). y = 0 is the departures curb, the upper-level roadway deck in front
 * of the headhouse, 202.9 m NAVD88 (2022 LiDAR DSM on the deck, two sections). The apron is y = -4.15 (198.75 m
 * NAVD88, DTM 198.7 by B, 198.85 by C); walls start 0.1 m below it.
 *
 * MEASURED
 *   - Footprints: OSM way 163500101 (Concourse B), relation 13749364 (Concourse C), relation 20666733 (Terminal 1,
 *     the headhouse), way 163500130 (the connector), simplified to 1.5 m; gates are the OSM aeroway=gate nodes, the
 *     bridges' headings the OSM aeroway=jet_bridge ways (45 of 50; 5 from the wall's normal). Fixed walkway to B22:
 *     way 1145441815.
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus DTM; model-library/ohare-terminal-1/refs/lidar-sections.csv, 16 sections):
 *     concourse flat roofs 207.55 (B and C alike) -> y 4.65; Concourse B's vault crest 213.85 -> y 10.95 south and
 *     north of the headhouse, 216.85 -> y 13.95 along it; Concourse C's crest 213.2 -> y 10.3 (one section; four
 *     others read 210.1, taken as returns through the glass); the stinger's crest 210.5 -> y 7.6; the headhouse vault
 *     213.8 median, 214.5 peak -> crest y 11.3; the curb canopy 209.9 -> y 7.0, about 10 m deep; the headhouse's
 *     south block 211.0 -> y 8.1; the connector 210.2 -> y 7.3. Centrelines of the B and C vaults from the crests in
 *     the sections (both 9.7 degrees west of north, parallel). The headhouse vault's rib rhythm (8 m) and B's rooftop
 *     units (3.05 m tall, every ~36 m, 5 m in from B's west wall) from the DSM along their axes.
 * FROM THE PHOTOS (model-library/ohare-terminal-1/ohare-terminal-1.md)
 *   - White-painted steel throughout: the vault ribs, the framing lattice seen through the vault glass, mullions,
 *     fascias; blue-grey glass; light grey panels at apron level; the concourse vaults' lower bands opaque white.
 * ASSUMED
 *   - Vault widths (12 m on B and C, 12.6 m on B along the headhouse, 8 m on the stinger) and springlines (y 7.0
 *     on B and C, 9.5 on B by the headhouse, 5.6 on the stinger, 8.0 on the headhouse) from the photos' proportions
 *     and the sections' shoulders; concourse ribs every 4 m; the curtain-wall grid (1.5 m mullions, transom 2.4 m);
 *     glass from y 0.2 to 3.8 on the concourses; rooftop units 9 x 4 m; jet bridges: 2.8 x 3.0 m tunnel retracted to
 *     14 m, a 2.2 m rotunda 3.2 m off the wall, a 4.2 m cab, floor at y -0.6.
 *
 * Sources: model-library/ohare-terminal-1/ohare-terminal-1.md. Counts are on the group as userData.counts (and in the
 * model-library/ohare-terminal-1/stills/ohare-terminal-1.json sidecar): 35,129 triangles (594 instances: 292 vault ribs, 31
 * canopy columns, 15 rooftop units, 256 jet-bridge parts for 50 gates and the B22 walkway), 7 materials, two 256 px
 * canvas textures. With `jetBridges: false`: 29,777 triangles, 6 materials.
 */
export const OHARE_TERMINAL_1_CENTRE = [-87.90751, 41.97927];
// [west, south, east, north]: Concourse C's west bridges to the B22 walkway's bridge, C's south bridges to B's north end
export const OHARE_TERMINAL_1_BBOX = [-87.91144, 41.97643, -87.90358, 41.98211];

// ---- The data frame: local metres about D0 ----
const D0 = [-87.906, 41.979];
const shift = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(D0[0] - origin[0]) * k, (origin[1] - D0[1]) * 111070];
};

// Heights (y, metres above the departures curb, 202.9 m NAVD88)
const APRON = -4.15, FOOT = APRON - 0.1, CONC_ROOF = 4.65, GLASS0 = 0.2, GLASS1 = 3.8;
const BRIDGE_Y = -0.6;

// OSM outlines (simplified to 1.5 m), [x, z] about D0
const RING_B = [[-116, 216], [-80, -1], [-98, -4], [-96, -15], [-78, -12], [-77, -14], [-85, -16], [-84, -22], [-76, -21],
  [-33, -275], [-25, -284], [-14, -284], [-5, -276], [-4, -268], [30, -263], [36, -269], [30, -274], [50, -292], [75, -305],
  [110, -317], [116, -317], [121, -311], [117, -303], [67, -286], [49, -273], [34, -256], [23, -231], [18, -231], [17, -235],
  [-9, -239], [-16, -194], [-25, -196], [-87, 163], [-77, 164], [-87, 221], [-94, 231], [-102, 232], [-111, 230], [-115, 223]];
const RING_C = [[-331, 12], [-340, 66], [-349, 65], [-353, 90], [-344, 92], [-349, 120], [-358, 119], [-362, 144], [-354, 146],
  [-358, 174], [-367, 173], [-371, 199], [-363, 200], [-370, 247], [-377, 257], [-388, 260], [-397, 257], [-401, 252],
  [-403, 241], [-384, 132], [-423, 126], [-417, 88], [-397, 92], [-393, 66], [-412, 63], [-404, 17], [-385, 20], [-372, -61],
  [-352, -58], [-327, -211], [-321, -221], [-308, -224], [-298, -219], [-294, -207], [-302, -159], [-310, -161], [-315, -135],
  [-306, -133], [-311, -105], [-320, -107], [-324, -81], [-315, -80], [-320, -51], [-329, -53], [-333, -27], [-325, -26],
  [-329, 1], [-320, 3], [-321, 13]];
const RING_T1 = [[-14, 1], [-35, 127], [-55, 123], [-58, 143], [-57, 160], [-85, 155], [-38, -124], [6, -117]];
// The connector (way 163500130); its end on Terminal 2's wall pulled back 0.3 m
const RING_CONN = [[-55, 123], [-48, 124], [-50, 147], [-46, 169], [-34, 192], [-18.25, 205.83], [-22.25, 212.83], [-44, 191],
  [-54, 171], [-58, 143]];
// The headhouse's south block (inside RING_T1, south of the vault), its west wall 0.6 m in from B's
const RING_T1S = [[-84.7, 155], [-57, 160], [-58, 143], [-55, 124], [-79.7, 124]];
// Flat-roofed blocks: outline, roof y
const BLOCKS = [
  { ring: RING_B, roof: CONC_ROOF },
  { ring: RING_C, roof: CONC_ROOF },
  { ring: RING_T1S, roof: 8.1 },
  { ring: RING_CONN, roof: 7.3 },
];

// Vaulted spines: centreline, width, the roof they rise from, springline, crest, rib spacing, which ends get a gable
const bx = (z) => -95.6 + 0.171 * (163 - z); // Concourse B's vault centreline (LiDAR crests)
const cx = (z) => -345.9 - 0.173 * z; // Concourse C's
const SPINES = [
  { name: "b-south", path: [[bx(212), 212], [bx(149.5), 149.5]], w: 12, base: CONC_ROOF, spring: 7.0, crest: 10.95, rib: 4, caps: [true, false] },
  { name: "b-mid", path: [[bx(150), 150], [bx(-125), -125]], w: 12.6, base: CONC_ROOF, spring: 9.5, crest: 13.95, rib: 4, caps: [true, true], gable: true },
  { name: "b-north", path: [[bx(-124.5), -124.5], [bx(-268), -268]], w: 12, base: CONC_ROOF, spring: 7.0, crest: 10.95, rib: 4, caps: [false, true] },
  { name: "stinger", path: [[34, -266], [50, -283], [71, -296], [92, -304], [113, -310]], w: 8, base: CONC_ROOF, spring: 5.6, crest: 7.6, rib: 4, caps: [true, true] },
  { name: "c", path: [[cx(246), 246], [cx(-210), -210]], w: 12, base: CONC_ROOF, spring: 7.0, crest: 10.3, rib: 4, caps: [true, true] },
  // The headhouse: its curtain walls rise from the apron to the springline; the curb canopy on its east side
  { name: "headhouse", path: [[-58.5, 128], [-16.5, -120]], w: 44.6, base: FOOT, spring: 8.0, crest: 11.3, rib: 8, ribW: 0.6, ribH: 0.45,
    caps: [true, true], hall: true, canopy: { depth: 10, y0: 7.7, y1: 6.6 } },
];
// For the walls' one-owner rule: the headhouse vault's footprint stands in for its walls (taller than every block)
const hallRing = (() => {
  const s = SPINES.find((v) => v.hall), [a, b] = s.path, L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-t[1], t[0]], h = s.w / 2;
  return [[a[0] - n[0] * h, a[1] - n[1] * h], [b[0] - n[0] * h, b[1] - n[1] * h], [b[0] + n[0] * h, b[1] + n[1] * h], [a[0] + n[0] * h, a[1] + n[1] * h]];
})();

// Rooftop units on B's west flat roof: distances along the LiDAR line (-112, 225) -> (-28, -280) where it read 3 m up
const RTU_D = [24, 52, 88, 124, 160, 196, 224, 242, 270, 308, 344, 380, 416, 452, 490];
const RTU_A = [-112, 225], RTU_B = [-28, -280];

// [gate, x, z (root on the OSM wall), heading atan2(dx, dz), source] from model-library/ohare-terminal-1/refs/gen-gates.mjs;
// B22 moved to the far end of the fixed walkway, B23 and B24 dropped (see the header)
const GATES = [
  ["B1", -86.4, 219.2, 0.053], ["B2", -108.6, 230.5, -0.502], ["B3", -115.8, 213.2, -1.218], ["B4", -111.7, 189, -1.327],
  ["B5", -106.8, 159.7, -1.707], ["B6", -100.1, 120.2, -1.691], ["B7", -90.5, 62.7, -1.352], ["B8", -82.3, 14.7, -1.697],
  ["B9", -71.8, -48.3, -1.357], ["B10", -63, -99.9, -1.01], ["B11", -58.1, -129.4, -1.28], ["B12", -53, -159.3, -1.687],
  ["B14", -42.8, -219.7, -1.333], ["B15", -38.8, -243.7, -1.739], ["B16", -32.7, -276.3, -1.446], ["B17", -23.4, -284.3, -2.387],
  ["B18", -4.7, -275.2, 3.067], ["B19", 41.8, -285.6, -2.921], ["B20", 85.6, -308.5, -2.6], ["B21", 120.2, -313.7, -2.887],
  ["B22", 175, -323, 1.83],
  ["C1", -387.9, 260, -0.009], ["C3", -377.1, 257.1, 0.774], ["C4", -396.8, 203.3, -1.747], ["C6", -395.6, 196.7, -1.742],
  ["C7", -369, 238.4, 1.31], ["C8", -394.6, 190.5, -1.742], ["C9", -364.4, 210.6, 2.26], ["C10", -387.3, 148.7, -1.801],
  ["C10A", -385.6, 139.6, -1.818], ["C11", -355.2, 155.9, 2.322], ["C15", -345.9, 100.3, 2.227], ["C16", -394.1, 72, -1.691],
  ["C17", -338.7, 59.4, 2.427], ["C18", -382.4, 1.3, -1.583], ["C18A", -379.4, -16.6, -1.814], ["C18B", -331.1, 14.1, 1.394],
  ["C19", -326, -17, 2.128], ["C20", -372.6, -58.9, -1.782], ["C21", -317, -68.8, 2.4], ["C22", -344.6, -103.4, -1.038],
  ["C23", -307.9, -122.6, 2.248], ["C24", -339.2, -136.4, -1.625], ["C25", -300.1, -169.8, 2.018], ["C26", -332.8, -175.4, -1.573],
  ["C27", -295.7, -197, 2.311], ["C28", -328.3, -202.3, -2.098], ["C29", -298.8, -220, 2.401], ["C30", -325.3, -215.5, -3.041],
  ["C32", -308.3, -224.4, 2.958],
];
// The fixed walkway from the stinger's end to B22 (way 1145441815), started 0.3 m inside B's wall
const WALKWAY = [[120.7, -309.95], [133, -312], [175, -323]];

const COL = { glass: 0x6f8798, vault: 0x8aa0b2, white: 0xf1f1ec, roof: 0xb8bbbb, base: 0x9aa3aa, bridge: 0xd4d6d6, rtu: 0x8d9295 };

// ---- geometry helpers: a triangle soup per material ----
const soup = () => ({ p: [], n: [], t: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
// a triangle facing `out` (rewound if needed); normals flat unless given
function tri(s, a, b, c, ta = [0, 0], tb = [0, 0], tc = [0, 0], out = null, na = null, nb = null, nc = null) {
  let n = norm(cross(sub(b, a), sub(c, a)));
  if (out && n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { [b, c] = [c, b]; [tb, tc] = [tc, tb]; [nb, nc] = [nc, nb]; n = n.map((v) => -v); }
  s.p.push(...a, ...b, ...c);
  s.n.push(...(na || n), ...(nb || n), ...(nc || n));
  s.t.push(...ta, ...tb, ...tc);
}
// a quad a-b-c-d (in order round its edge) facing `out`
function quad(s, a, b, c, d, ta, tb, tc, td, out, na, nb, nc, nd) {
  tri(s, a, b, c, ta, tb, tc, out, na, nb, nc);
  tri(s, a, c, d, ta, tc, td, out, na, nc, nd);
}
// an axis-aligned box in a local frame given by a placement function f(x, y, z) -> [x, y, z]
function box(s, f, x0, x1, y0, y1, z0, z1, skip = "") {
  const P = (x, y, z) => f(x, y, z), c = f((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const face = (k, a, b, cc, d) => { if (skip.includes(k)) return; const m = [(a[0] + cc[0]) / 2, (a[1] + cc[1]) / 2, (a[2] + cc[2]) / 2]; quad(s, a, b, cc, d, [0, 0], [1, 0], [1, 1], [0, 1], sub(m, c)); };
  face("bottom", P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1));
  face("top", P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1));
  face("west", P(x0, y0, z0), P(x0, y1, z0), P(x0, y1, z1), P(x0, y0, z1));
  face("east", P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1));
  face("north", P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0));
  face("south", P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1));
}
const ID = (x, y, z) => [x, y, z];
function toGeometry(THREE, s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
  return g;
}
const inRing = (x, z, r) => { let k = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) k = !k; return k; };
const segDist = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / l2)); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t); };
const ringDist = (p, r) => { let d = 1e9; for (let i = 0; i < r.length; i++) d = Math.min(d, segDist(p, r[i], r[(i + 1) % r.length])); return d; };

// ---- canvas textures (at most 1024 px): the curtain-wall grid, and the vault glass with its white framing ----
function canvasTexture(THREE, size, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// one tile = 3.0 m wide x 3.6 m tall: mullions every 1.5 m, a transom at 2.4 m
const WALL_TILE = [3.0, 3.6];
const wallTexture = (THREE) => canvasTexture(THREE, 256, (g, n) => {
  const grd = g.createLinearGradient(0, 0, 0, n); grd.addColorStop(0, "#7d93a3"); grd.addColorStop(1, "#5f7586");
  g.fillStyle = grd; g.fillRect(0, 0, n, n);
  g.fillStyle = "#eeeeea";
  const mw = Math.round(n * 0.1 / 3.0);
  for (const u of [0, 0.5]) g.fillRect(u * n - mw / 2, 0, mw, n), g.fillRect(u * n + n - mw / 2, 0, mw, n);
  const th = Math.round(n * 0.12 / 3.6), ty = n - Math.round(n * 2.4 / 3.6);
  g.fillRect(0, ty - th / 2, n, th); g.fillRect(0, 0, n, th / 2); g.fillRect(0, n - th / 2, n, th / 2);
});
// one tile = 2 m x 2 m of vault glass: a white frame round each pane, a lighter diagonal brace
const VAULT_TILE = 2.0;
const vaultTexture = (THREE) => canvasTexture(THREE, 256, (g, n) => {
  g.fillStyle = "#7f97ab"; g.fillRect(0, 0, n, n);
  g.fillStyle = "#93a9ba"; g.fillRect(n * 0.08, n * 0.08, n * 0.84, n * 0.84);
  g.strokeStyle = "#e9ecea"; g.lineWidth = n * 0.05; g.strokeRect(0, 0, n, n);
  g.lineWidth = n * 0.018; g.beginPath(); g.moveTo(0, n / 2); g.lineTo(n, n / 2); g.moveTo(n / 2, 0); g.lineTo(n / 2, n); g.stroke();
});

// ---- the flat-roofed blocks: walls in three bands (panel, glass, white fascia/parapet) and a roof cap ----
function blockWalls(S, THREE, blk, others) {
  const r = blk.ring, top = blk.roof + 0.15, g1 = blk.roof - 0.85;
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (L < 0.05) continue;
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    // one owner per wall: where a taller neighbour's wall runs alongside (within 0.8 m), leave this one out
    if (others.some((o) => o.roof > blk.roof && (ringDist(mid, o.ring) < 0.8 || inRing(mid[0], mid[1], o.ring)))) continue;
    let out = [-(b[1] - a[1]) / L, 0, (b[0] - a[0]) / L];
    if (inRing(mid[0] + out[0] * 0.5, mid[1] + out[2] * 0.5, r)) out = out.map((v) => -v);
    const P = (p, y) => [p[0], y, p[1]];
    const band = (s, y0, y1, uv) => quad(s, P(a, y0), P(b, y0), P(b, y1), P(a, y1), ...uv(y0, y1), out);
    band(S.base, FOOT, GLASS0, () => [[0, 0], [L / 4, 0], [L / 4, 1], [0, 1]]);
    band(S.glass, GLASS0, g1, (y0, y1) => [[0, 0], [L / WALL_TILE[0], 0], [L / WALL_TILE[0], (y1 - y0) / WALL_TILE[1]], [0, (y1 - y0) / WALL_TILE[1]]]);
    band(S.white, g1, top, () => [[0, 0], [1, 0], [1, 1], [0, 1]]);
  }
  // the roof cap, triangulated
  const pts = r.map(([x, z]) => new THREE.Vector2(x, z));
  for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(pts, [])) {
    tri(S.roof, [r[i][0], blk.roof, r[i][1]], [r[j][0], blk.roof, r[j][1]], [r[k][0], blk.roof, r[k][1]], [r[i][0] / 8, r[i][1] / 8], [r[j][0] / 8, r[j][1] / 8], [r[k][0] / 8, r[k][1] / 8], [0, 1, 0]);
  }
}

// ---- a vaulted spine swept along its centreline (mitred at the bends) ----
const N_ARC = 12;
function arcProfile(sp) {
  const a = sp.w / 2, f = sp.crest - sp.spring, R = (a * a + f * f) / (2 * f), yc = sp.crest - R, t0 = Math.asin(a / R);
  return { R, yc, pts: Array.from({ length: N_ARC + 1 }, (_, i) => { const t = -t0 + 2 * t0 * i / N_ARC; return { u: R * Math.sin(t), y: yc + R * Math.cos(t), nu: Math.sin(t), ny: Math.cos(t), s: R * (t + t0) }; }) };
}
function frames(path) {
  // per vertex: position, and the mitred across-vector (scaled so the width holds on both segments)
  const seg = [];
  for (let i = 1; i < path.length; i++) { const dx = path[i][0] - path[i - 1][0], dz = path[i][1] - path[i - 1][1], L = Math.hypot(dx, dz); seg.push({ t: [dx / L, dz / L], L }); }
  let along = 0;
  return path.map((p, i) => {
    const t0 = seg[Math.max(0, i - 1)].t, t1 = seg[Math.min(seg.length - 1, i)].t;
    const n0 = [-t0[1], t0[0]], n1 = [-t1[1], t1[0]], m = norm([n0[0] + n1[0], 0, n0[1] + n1[1]]), k = 1 / (m[0] * n0[0] + m[2] * n0[1]);
    if (i > 0) along += seg[i - 1].L;
    return { p, n: [m[0] * k, m[2] * k], t: norm([t0[0] + t1[0], 0, t0[1] + t1[1]]), v: along };
  });
}
function spine(S, sp, ribs, cols) {
  const F = frames(sp.path), prof = arcProfile(sp), a = sp.w / 2;
  const at = (f, u, y) => [f.p[0] + f.n[0] * u, y, f.p[1] + f.n[1] * u];
  const wallMat = sp.hall ? null : S.glass;
  for (let i = 1; i < F.length; i++) {
    const f0 = F[i - 1], f1 = F[i];
    // side walls: the headhouse's curtain walls from the apron; the concourses' clerestories from 0.3 m into the roof
    for (const side of [-1, 1]) {
      const out = [f0.n[0] * side, 0, f0.n[1] * side];
      const w = (s, y0, y1, uvy) => quad(s, at(f0, side * a, y0), at(f1, side * a, y0), at(f1, side * a, y1), at(f0, side * a, y1),
        [f0.v / WALL_TILE[0], uvy[0]], [f1.v / WALL_TILE[0], uvy[0]], [f1.v / WALL_TILE[0], uvy[1]], [f0.v / WALL_TILE[0], uvy[1]], out);
      if (sp.hall) {
        w(S.base, sp.base, GLASS0, [0, 1]);
        w(S.glass, GLASS0, sp.spring - 0.6, [0, (sp.spring - 0.6 - GLASS0) / WALL_TILE[1]]);
        w(S.white, sp.spring - 0.6, sp.spring, [0, 1]);
      } else {
        w(wallMat, sp.base - 0.3, sp.spring - 0.35, [0, (sp.spring - 0.05 - sp.base) / WALL_TILE[1]]);
        w(S.white, sp.spring - 0.35, sp.spring, [0, 1]);
      }
    }
    // the vault skin: its outer two bands each side opaque white, the rest glass with the framing texture
    for (let j = 1; j <= N_ARC; j++) {
      const q0 = prof.pts[j - 1], q1 = prof.pts[j], s = j <= 2 || j > N_ARC - 2 ? S.white : S.vault;
      const nn = (q, f) => norm([f.n[0] * q.nu, q.ny, f.n[1] * q.nu]);
      quad(s, at(f0, q0.u, q0.y), at(f1, q0.u, q0.y), at(f1, q1.u, q1.y), at(f0, q1.u, q1.y),
        [q0.s / VAULT_TILE, f0.v / VAULT_TILE], [q0.s / VAULT_TILE, f1.v / VAULT_TILE], [q1.s / VAULT_TILE, f1.v / VAULT_TILE], [q1.s / VAULT_TILE, f0.v / VAULT_TILE],
        nn({ nu: (q0.nu + q1.nu) / 2, ny: (q0.ny + q1.ny) / 2 }, f0), nn(q0, f0), nn(q0, f1), nn(q1, f1), nn(q1, f0));
    }
    // the ridge cap, a white strip 0.5 m wide standing 0.12 m proud of the crest
    const top = prof.pts[N_ARC / 2].y;
    quad(S.white, at(f0, -0.25, top + 0.12), at(f1, -0.25, top + 0.12), at(f1, 0.25, top + 0.12), at(f0, 0.25, top + 0.12), [0, 0], [1, 0], [1, 1], [0, 1], [0, 1, 0]);
    for (const side of [-1, 1]) quad(S.white, at(f0, side * 0.25, top - 0.2), at(f1, side * 0.25, top - 0.2), at(f1, side * 0.25, top + 0.12), at(f0, side * 0.25, top + 0.12), [0, 0], [1, 0], [1, 1], [0, 1], [f0.n[0] * side, 0, f0.n[1] * side]);
    // ribs along this segment (instance local z along the spine)
    const len = f1.v - f0.v, t = [(f1.p[0] - f0.p[0]) / len, (f1.p[1] - f0.p[1]) / len];
    for (let d = (f0.v === 0 ? sp.rib / 2 : (sp.rib - (f0.v % sp.rib)) % sp.rib); d < len - 0.3; d += sp.rib) {
      ribs.push([f0.p[0] + t[0] * d, f0.p[1] + t[1] * d, Math.atan2(t[0], t[1])]);
    }
    // the curb canopy: a curved glass strip from 0.3 m inside the east wall out to `depth`, white edge beam, columns
    if (sp.canopy) {
      const c = sp.canopy, K = 4, us = Array.from({ length: K + 1 }, (_, k) => a - 0.3 + (c.depth + 0.3) * k / K);
      const yAt = (u) => { const x = (u - a + 0.3) / (c.depth + 0.3); return c.y0 + (c.y1 - c.y0) * x * x; };
      for (let k = 1; k <= K; k++) {
        quad(S.vault, at(f0, us[k - 1], yAt(us[k - 1])), at(f1, us[k - 1], yAt(us[k - 1])), at(f1, us[k], yAt(us[k])), at(f0, us[k], yAt(us[k])),
          [us[k - 1] / VAULT_TILE, f0.v / VAULT_TILE], [us[k - 1] / VAULT_TILE, f1.v / VAULT_TILE], [us[k] / VAULT_TILE, f1.v / VAULT_TILE], [us[k] / VAULT_TILE, f0.v / VAULT_TILE], [0, 1, 0]);
      }
      const ue = a + c.depth, ye = c.y1;
      const out = [f0.n[0], 0, f0.n[1]];
      quad(S.white, at(f0, ue + 0.1, ye - 0.7), at(f1, ue + 0.1, ye - 0.7), at(f1, ue + 0.1, ye + 0.15), at(f0, ue + 0.1, ye + 0.15), [0, 0], [1, 0], [1, 1], [0, 1], out);
      quad(S.white, at(f0, ue - 0.4, ye - 0.7), at(f1, ue - 0.4, ye - 0.7), at(f1, ue + 0.1, ye - 0.7), at(f0, ue - 0.4, ye - 0.7), [0, 0], [1, 0], [1, 1], [0, 1], [0, -1, 0]);
      for (let d = 4; d < len - 1; d += 8) cols.push([f0.p[0] + t[0] * d + f0.n[0] * (ue - 0.6), f0.p[1] + t[1] * d + f0.n[1] * (ue - 0.6), ye - 0.65]);
    }
  }
  // gables: the end walls under the arc (glass on the concourses' clerestories, the curtain wall on the headhouse)
  for (const [k, f, dir] of [[0, F[0], -1], [1, F[F.length - 1], 1]]) {
    if (!sp.caps[k]) continue;
    const out = [f.t[0] * dir, 0, f.t[2] * dir];
    if (!sp.hall && !sp.gable) { apse(S, sp, f, out, prof); continue; }
    const g = (s, y0, y1, ty) => quad(s, at(f, -a, y0), at(f, a, y0), at(f, a, y1), at(f, -a, y1), [0, 0], [sp.w / WALL_TILE[0], 0], [sp.w / WALL_TILE[0], ty], [0, ty], out);
    if (sp.hall) { g(S.base, sp.base, GLASS0, 1); g(S.glass, GLASS0, sp.spring - 0.6, (sp.spring - 0.6 - GLASS0) / WALL_TILE[1]); g(S.white, sp.spring - 0.6, sp.spring, 1); }
    else { g(S.glass, sp.base - 0.3, sp.spring - 0.35, (sp.spring - 0.05 - sp.base) / WALL_TILE[1]); g(S.white, sp.spring - 0.35, sp.spring, 1); }
    // the lunette under the arc, a fan of glass
    const c0 = at(f, 0, sp.spring);
    for (let j = 1; j <= N_ARC; j++) {
      const q0 = prof.pts[j - 1], q1 = prof.pts[j];
      tri(S.vault, c0, at(f, q0.u, q0.y), at(f, q1.u, q1.y), [sp.w / 2 / VAULT_TILE, 0], [(q0.u + a) / VAULT_TILE, (q0.y - sp.spring) / VAULT_TILE], [(q1.u + a) / VAULT_TILE, (q1.y - sp.spring) / VAULT_TILE], out);
    }
  }
}
// a concourse vault's rounded end (as the photos show at B's and C's ends): its half-profile turned through 180
// degrees about the end's centre (a glazed half-dome), over a half-round clerestory
function apse(S, sp, f, out, prof) {
  const K = 12, a = sp.w / 2, half = prof.pts.slice(N_ARC / 2);
  const dirAt = (k) => { const ph = -Math.PI / 2 + Math.PI * k / K; return [Math.cos(ph) * out[0] + Math.sin(ph) * f.n[0] / Math.hypot(...f.n), Math.cos(ph) * out[2] + Math.sin(ph) * f.n[1] / Math.hypot(...f.n)]; };
  const P = (d, r, y) => [f.p[0] + d[0] * r, y, f.p[1] + d[1] * r];
  for (let k = 1; k <= K; k++) {
    const d0 = dirAt(k - 1), d1 = dirAt(k), dm = dirAt(k - 0.5), v0 = a * Math.PI * (k - 1) / K / VAULT_TILE, v1 = a * Math.PI * k / K / VAULT_TILE;
    for (let j = 1; j < half.length; j++) {
      const q0 = half[j - 1], q1 = half[j], s = j > half.length - 3 ? S.white : S.vault, o = [dm[0] * (q0.nu + q1.nu) / 2, (q0.ny + q1.ny) / 2, dm[1] * (q0.nu + q1.nu) / 2];
      const n = (d, q) => norm([d[0] * q.nu, q.ny, d[1] * q.nu]);
      quad(s, P(d0, q0.u, q0.y), P(d1, q0.u, q0.y), P(d1, q1.u, q1.y), P(d0, q1.u, q1.y),
        [q0.s / VAULT_TILE, v0], [q0.s / VAULT_TILE, v1], [q1.s / VAULT_TILE, v1], [q1.s / VAULT_TILE, v0], o, n(d0, q0), n(d1, q0), n(d1, q1), n(d0, q1));
    }
    const wo = [dm[0], 0, dm[1]], u0 = (k - 1) * a * Math.PI / K / WALL_TILE[0], u1 = k * a * Math.PI / K / WALL_TILE[0];
    quad(S.glass, P(d0, a, sp.base - 0.3), P(d1, a, sp.base - 0.3), P(d1, a, sp.spring - 0.35), P(d0, a, sp.spring - 0.35),
      [u0, 0], [u1, 0], [u1, (sp.spring - 0.05 - sp.base) / WALL_TILE[1]], [u0, (sp.spring - 0.05 - sp.base) / WALL_TILE[1]], wo);
    quad(S.white, P(d0, a, sp.spring - 0.35), P(d1, a, sp.spring - 0.35), P(d1, a, sp.spring), P(d0, a, sp.spring), [0, 0], [1, 0], [1, 1], [0, 1], wo);
  }
}
// one arched rib for a spine (local: x across, z along, y absolute), 0.1 m sunk into the skin, standing ribH proud
function ribGeometry(THREE, sp) {
  const s = soup(), prof = arcProfile(sp), w = (sp.ribW || 0.3) / 2, h = sp.ribH || 0.25;
  const P = (q, r, z) => [q.nu * (prof.R + r), prof.yc + q.ny * (prof.R + r), z];
  for (let j = 1; j <= N_ARC; j++) {
    const q0 = prof.pts[j - 1], q1 = prof.pts[j], m = { nu: (q0.nu + q1.nu) / 2, ny: (q0.ny + q1.ny) / 2 };
    const o = [m.nu, m.ny, 0];
    quad(s, P(q0, h, -w), P(q1, h, -w), P(q1, h, w), P(q0, h, w), [0, 0], [1, 0], [1, 1], [0, 1], o);
    for (const z of [-w, w]) quad(s, P(q0, -0.1, z), P(q1, -0.1, z), P(q1, h, z), P(q0, h, z), [0, 0], [1, 0], [1, 1], [0, 1], [0, 0, Math.sign(z)]);
  }
  // the feet: each rib's ends drop down the clerestory to the roof as a flat white post
  for (const q of [prof.pts[0], prof.pts[N_ARC]]) {
    const x = q.u, sx = Math.sign(x), x1 = x + sx * h, y0 = sp.hall ? sp.spring - 0.6 : sp.base - 0.1;
    box(s, ID, Math.min(x, x1) + sx * 0.08, Math.max(x, x1) + sx * 0.08, y0, q.y, -w, w, "bottom");
  }
  return toGeometry(THREE, s);
}

export function buildOhareTerminal1({ THREE, origin = OHARE_TERMINAL_1_CENTRE, jetBridges = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2, so MapLibre shows no white streaks)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.75, metalness: 0.05, ...extra });
  const wallTex = wallTexture(THREE), vaultTex = vaultTexture(THREE);
  const M = {
    glass: mat("t1-curtain-wall", wallTex ? 0xffffff : COL.glass, { map: wallTex, roughness: 0.5, metalness: 0.15 }),
    vault: mat("t1-vault-glass", vaultTex ? 0xffffff : COL.vault, { map: vaultTex, roughness: 0.5, metalness: 0.15, side: THREE.DoubleSide }),
    white: mat("t1-white-steel", COL.white, { roughness: 0.6, metalness: 0.1 }),
    roof: mat("t1-roof", COL.roof, { roughness: 0.9, metalness: 0 }),
    base: mat("t1-base-panel", COL.base, { roughness: 0.7, metalness: 0.1 }),
    bridge: mat("t1-jet-bridge", COL.bridge, { roughness: 0.65, metalness: 0.1 }),
    rtu: mat("t1-rooftop-units", COL.rtu, { roughness: 0.7, metalness: 0.1 }),
  };
  const S = { glass: soup(), vault: soup(), white: soup(), roof: soup(), base: soup() };
  const obstacles = BLOCKS.concat([{ ring: hallRing, roof: 100 }]);
  for (const blk of BLOCKS) blockWalls(S, THREE, blk, obstacles.filter((o) => o !== blk));
  const group = new THREE.Group();
  group.name = "ohare-terminal-1";
  const counts = { triangles: 0, materials: 0, instances: 0 };
  const used = new Set();
  const addMesh = (name, geo, m) => { const mesh = new THREE.Mesh(geo, m); mesh.name = name; group.add(mesh); counts.triangles += geo.attributes.position.count / 3; used.add(m); };
  const addInst = (name, geo, m, list, place) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, m, list.length), o = new THREE.Object3D();
    list.forEach((it, i) => { place(o, it); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = name; group.add(im);
    counts.triangles += list.length * (geo.index ? geo.index.count : geo.attributes.position.count) / 3; counts.instances += list.length; used.add(m);
  };
  const cols = [];
  for (const sp of SPINES) {
    const ribs = [];
    spine(S, sp, ribs, cols);
    addInst(`ohare-terminal-1-ribs-${sp.name}`, ribGeometry(THREE, sp), M.white, ribs, (o, [x, z, ry]) => { o.position.set(x, 0, z); o.rotation.set(0, ry, 0); o.scale.set(1, 1, 1); });
  }
  for (const [k, so] of Object.entries(S)) if (so.p.length) addMesh(`ohare-terminal-1-${k}`, toGeometry(THREE, so), M[k]);
  // the canopy's columns, 0.4 m round (8 sides), from the departures sidewalk to the edge beam
  const colGeo = new THREE.CylinderGeometry(0.2, 0.2, 1, 8, 1, true).translate(0, 0.5, 0);
  addInst("ohare-terminal-1-canopy-columns", colGeo, M.white, cols, (o, [x, z, top]) => { o.position.set(x, -0.1, z); o.rotation.set(0, 0, 0); o.scale.set(1, top + 0.1, 1); });
  // rooftop units on B's west roof, sitting 0.1 m into it
  const rt = soup(); box(rt, ID, -2, 2, CONC_ROOF - 0.1, CONC_ROOF + 3.05, -4.5, 4.5, "bottom");
  const rh = Math.atan2(RTU_B[0] - RTU_A[0], RTU_B[1] - RTU_A[1]), RL = Math.hypot(RTU_B[0] - RTU_A[0], RTU_B[1] - RTU_A[1]);
  addInst("ohare-terminal-1-rooftop-units", toGeometry(THREE, rt), M.rtu, RTU_D,
    (o, d) => { o.position.set(RTU_A[0] + (RTU_B[0] - RTU_A[0]) * d / RL, 0, RTU_A[1] + (RTU_B[1] - RTU_A[1]) * d / RL); o.rotation.set(0, rh, 0); o.scale.set(1, 1, 1); });
  // jet bridges, retracted: a short link through the wall to the rotunda, the tunnel, the cab, the drive legs
  if (jetBridges) {
    const tun = soup(); box(tun, ID, -1.4, 1.4, 0, 3.0, 0, 1);
    const cab = soup(); box(cab, ID, -2.2, 2.2, -0.2, 3.4, 0, 4.2);
    const legs = soup(); for (const x of [-1.7, 1.3]) box(legs, ID, x, x + 0.4, FOOT - BRIDGE_Y, -0.05, 0.1, 0.7, "bottom top"); // 0.1 m back, off the cab's z = 0 face
    const post = soup(); box(post, ID, -0.6, 0.6, FOOT - BRIDGE_Y, -0.1, -0.6, 0.6, "bottom top");
    const rot = new THREE.CylinderGeometry(2.2, 2.2, 3.9, 14).translate(0, 1.65, 0);
    const R0 = 3.2, TL = 14;
    const tunnels = [], cabs = [], rots = [];
    for (const [, x, z, h] of GATES) {
      const u = [Math.sin(h), Math.cos(h)];
      rots.push([x + u[0] * R0, z + u[1] * R0, h]);
      tunnels.push([x - u[0] * 0.3, z - u[1] * 0.3, h, R0 + TL + 0.3]);
      cabs.push([x + u[0] * (R0 + TL - 0.5), z + u[1] * (R0 + TL - 0.5), h]);
    }
    for (let i = 1; i < WALKWAY.length; i++) {
      const [a, b] = [WALKWAY[i - 1], WALKWAY[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      tunnels.push([a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), L + (i < WALKWAY.length - 1 ? 0.2 : 0)]);
      rots.push([b[0], b[1], 0]);
    }
    const place = (o, [x, z, h, L]) => { o.position.set(x, BRIDGE_Y, z); o.rotation.set(0, h, 0); o.scale.set(1, 1, L || 1); };
    addInst("ohare-terminal-1-bridge-tunnels", toGeometry(THREE, tun), M.bridge, tunnels, place);
    addInst("ohare-terminal-1-bridge-cabs", toGeometry(THREE, cab), M.bridge, cabs, place);
    addInst("ohare-terminal-1-bridge-rotundas", rot, M.bridge, rots, place);
    addInst("ohare-terminal-1-bridge-legs", toGeometry(THREE, legs), M.rtu, cabs, place);
    addInst("ohare-terminal-1-bridge-posts", toGeometry(THREE, post), M.rtu, rots, place);
  }
  counts.materials = used.size;
  counts.triangles = Math.round(counts.triangles);
  const [ox, oz] = shift(origin);
  /*
   * The Development Map's ground is y = 0, and the apron sits below the departures deck (y = APRON), so the model is
   * lifted to put the apron on the map's ground.
   */
  group.position.set(ox, -APRON, oz);
  group.userData.counts = counts;
  return group;
}

// Convex hull of every outline, 5 m out: the site, one ring of [x, z] local metres round origin; clears the city
// layer's buildings and trees (the apron between B and C has none)
export function ohareTerminal1Site(origin = OHARE_TERMINAL_1_CENTRE) {
  const [ox, oz] = shift(origin);
  const pts = [...RING_B, ...RING_C, ...RING_T1, ...RING_CONN, ...WALKWAY].flatMap(([x, z]) => [[x - 5, z - 5], [x + 5, z - 5], [x + 5, z + 5], [x - 5, z + 5]])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], hi = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of pts.slice().reverse()) { while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  return lo.slice(0, -1).concat(hi.slice(0, -1)).map(([x, z]) => [x + ox, z + oz]);
}

// The buildings drawn, as OSM outlines (Concourse B, way 163500101; Concourse C, relation 13749364; the headhouse,
// relation 20666733; the connector, way 163500130), for the Development Map's `replaces`: flat closed rings
// [x, z, x, z, ...] of local metres round origin, the same form as lakeShore400BuildingFootprints(). x east, z south.
// The jet bridges aren't basemap buildings, so `jetBridges` doesn't change these.
export function ohareTerminal1BuildingFootprints(origin = OHARE_TERMINAL_1_CENTRE) {
  const [ox, oz] = shift(origin);
  return [RING_B, RING_C, RING_T1, RING_CONN].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
