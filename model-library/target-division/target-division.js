// Target at Division St and Larrabee St: store T-2613, "Chicago Division" (OpenStreetMap's branch: "Chicago Gold Coast"),
// 1200 N Larrabee St (600 W Division St), on part of the former Cabrini-Green site. Opened in October 2013: about 190,000 sq ft
// of store over a parking garage at street level (Business Planned Development 1183, City Council, July 28, 2011). The PD's
// drawings are by Applied Engineering Services, Ltd. (McHenry, Illinois); the architect of record could not be found. For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers). It replaces OpenStreetMap's single box there (city-wide.js,
// building i = 36023). Second version, December 23, 2026: 31,349 triangles, 12 materials.
//
// What it draws:
//   - The box, 138 x 101 m, roof 13.3-14.0 m, parapet 15.0 m; the taller block along the north side, roof 20.0 m, parapet 21.4 m.
//   - Division St, west to east: pale precast with the garage entrance (10 m) between screened openings; two tan-over-brown
//     brick bays with unevenly spaced tall windows; ribbed gray metal with a ribbon window between them; the canopy on broad
//     gray piers with round concrete feet; the cream pylon with the store's bullseye and name; the two-story glass under the
//     red box, on a brick base with a stone cap.
//   - Larrabee St, south to north: the entrance under the corner canopy, the glass box and red box over it, the red overhang
//     with a tan soffit; ribbed metal; the brick bay; the garage level's dark slot; the garage entrance (10.8 m); the brick corner.
//   - North and west: precast in three shades, screened garage openings, a flush brick panel on the west, brick and a bullseye
//     at the north-east corner.
//   - The roofs: six sedum beds (5,700 m2) with pale borders, packaged units with fans on pads, the ten-fan chiller and its white
//     ducts, a teal and a red unit, vents, hatches, black pipe runs, brown staining at the parapets.
//   - The site to the curbs: sidewalks, the driveways' aprons, planting beds, trees, utility cabinets, the north side's paved strip.
//
// Where the numbers come from (sources: model-library/target-division/target-division.md):
//   - Measured, Cook County's 2022 LiDAR (ISGS), from the street grade (180.5 m NAVD88): the outline (+-0.5 m), the roofs, parapets,
//     brick bays (10.7 m), Division canopy (4.2 m), pylon (20.9 m, 1.8 x 5.4 m in plan), the rooftop units' heights.
//   - Measured, Cook County's 2025 orthophoto (0.1 m a pixel; +-0.5 m): the beds, the rooftop units, pipes, pads and hatches, the
//     canopies' extent and dark tops, the planting beds, trees, cabinets, aprons and sidewalks.
//   - PD 1183's elevations (2011, before the 2012 minor change; about +-1 m): the west and north walls' openings and materials,
//     the windows' spacing, the ribbon window, the garage entrances' places, the bullseye near the north-east corner.
//   - Mapillary's street photos of July, August and November 2018 (facts only): both fronts' materials and colors, the red box and
//     its overhang, the canopies' gray edges and red undersides, the piers, the pylon's face, the panes, the garage level on
//     Larrabee, the red strip there, the trees in grates. Where they and the 2011 drawings disagree, the photos win.
//   - Footprint cross-check and the driveways: OpenStreetMap way 243831261, ways 830804366 and 830804367.
//   - History: Target's press release (October 18, 2012), DNAinfo (October 8, 2013), PD 1183.
// Assumed: the colors of the west and north walls and of the block above; the depths of windows, screening and garages (7 m, dark);
//   plain red in the lowest panes of Larrabee's two south windows (they hold graphics, not drawn); the doors' layout; the piers' exact places and the two east of the second bay; panel joints; the grime and
//   the staining's exact pattern; pipe heights; the units' sides; cabinets' heights and color; plant species and sizes;
//   bollards' number and places. Left out: the pharmacy's sign on Division, the garage's signs on Larrabee, window graphics,
//   street lamps (the street's), what shows through the glass. No outside dock doors: PD 1183 puts the berths inside.
//
//   import * as THREE from "three";
//   import { buildTargetDivision, targetDivisionSite } from "./target-division.js";
//   scene.add(buildTargetDivision({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass { origin: TARGET_DIVISION_CENTRE } to have the store's center at (0, 0, 0). It needs a browser (or
// another DOM with <canvas>): the textures are painted on canvases.
export const TARGET_DIVISION_CENTRE = [-87.64424, 41.90427];        // the center of the footprint, +-0.5 m
const FILM_ORIGIN = [-87.620063, 41.863968];

// ---- the plan, in meters from the center (x east, z south): the four corners of the main walls (from the LiDAR) ----
const SW = [-67.6, 49.5], SE = [71.0, 48.9], NE = [68.4, -52.0], NW = [-69.8, -48.8];
const lerp = (a, b, t) => a + (b - a) * t;
const xE = (z) => lerp(SE[0], NE[0], (z - SE[1]) / (NE[1] - SE[1]));   // the Larrabee face at z
const zN = (x) => lerp(NE[1], NW[1], (x - NE[0]) / (NW[0] - NE[0]));   // the north face at x
const xW = (z) => lerp(NW[0], SW[0], (z - NW[1]) / (SW[1] - NW[1]));   // the west face at z
const zS = (x) => lerp(SW[1], SE[1], (x - SW[0]) / (SE[0] - SW[0]));   // the south wall's line (the west part and the red box)
// heights (m above the street)
const PARAPET = 15.0, LEDGE = 14.0, BLOCK_ROOF = 20.0, BLOCK_TOP = 21.4, BAY = 10.7, PYLON_TOP = 20.9;
const CANOPY = [3.6, 4.3], CORNER_CANOPY = [4.2, 4.9];
const deck = (z) => lerp(13.3, 14.0, Math.min(1, Math.max(0, (z + 23) / 71)));   // the main roof, falling to the north
// Division's main wall, west to east: the white part, behind bay A, in to recess 1, behind bay B and recess 2, out to the red box
const SOUTH = [SW, [-21.4, 49.3], [-21.4, 48.2], [22.6, 48.0], [22.6, 47.6], [33.6, 47.6], [33.6, 49.1], SE];
const SPLIT = -25.45;                                                    // north of this on Larrabee the wall stops at LEDGE
// the north block: from the north-west corner along the north face, in to the setback, east, down its east end, west along
// its south face
const BLOCK = [NW, [-29.5, zN(-29.5)], [-29.5, -46.25], [53.5, -47.63], [53.6, -25.45], [xW(-22.85), -22.85]];
// the brick bays: [x0, x1 (or z0, z1 on Larrabee), the wall's line, the front]
const BAY_A = [-48.2, -21.4, 49.4, 52.2], BAY_B = [-4.4, 22.6, 48.1, 50.9], BAY_C = [19, -8, null, 72.6];
const PYLON = [33.6, 35.4, 46.2, 51.6];                                  // x0, x1, z0, z1
// The green roof's beds, from Cook County's 2025 orthophoto. The beds run with the walls, which lean about 1.4 degrees off the
// axes: each corner (u, v) lands at skew(u, v)
const skew = ([u, v]) => { const x = u + 0.025 * v; return [x, v - 0.0235 * x]; };
const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
const BEDS = [rect(-61, -36.7, -17.3, -2.0), rect(-28, -4, -16.8, 40.2), rect(3.9, 30.4, -17.1, 39.7),
  [[37, -17.4], [60.7, -17.4], [60.7, 28.4], [43.4, 28.4], [43.4, 37.0], [37, 37.0]]].map((r) => r.map(skew));
const BLOCK_BEDS = [rect(-62.7, -22.7, -44.1, -29.5), rect(-6.6, 46.5, -44.6, -30.1)].map((r) => r.map(skew));
// the rooftop units (Cook County 2025: plan and fans; the LiDAR: heights above the deck): [x, z, width, depth, height, fans,
// 1 if the fans sit at the south end]
const UNITS = [[-33.2, -14.9, 2.3, 4.4, 1.6, 6, 0], [-0.2, -15.8, 2.3, 4.2, 1.6, 6, 0], [33.0, -16.7, 2.3, 4.2, 1.6, 6, 0], [-9.2, -21.7, 3.4, 2.4, 1.6, 4, 0],
  [10.6, -22.1, 3.4, 2.4, 1.6, 4, 0], [-52.9, -20.1, 2.2, 1.7, 1.4, 1, 0], [-64.0, -7.1, 2.0, 1.7, 1.4, 1, 0], [-32.0, 18.1, 2.4, 4.0, 1.6, 6, 0],
  [-53.1, 21.8, 3.4, 2.0, 1.7, 1, 0], [0.7, 15.1, 2.4, 4.0, 1.6, 6, 0], [34.0, 14.2, 2.4, 4.0, 1.6, 6, 0], [0.2, 37.0, 2.4, 4.0, 1.6, 6, 1],
  [-53.7, 40.3, 2.5, 3.6, 1.4, 5, 1], [41.0, 39.8, 2.5, 3.6, 1.6, 5, 1], [48.8, 29.8, 2.4, 2.8, 1.4, 2, 0], [59.9, 27.8, 2.0, 2.4, 1.4, 1, 0],
  [63.5, 37.9, 2.0, 2.4, 1.4, 1, 0], [56.2, 39.4, 2.7, 3.8, 1.7, 6, 1], [63.7, 20.4, 1.9, 2.2, 1.1, 1, 0], [2.8, 43.3, 2.2, 1.6, 1.2, 1, 0], [56.4, -29.6, 2.4, 3.2, 1.7, 5, 0]];
const HATCHES = [[-0.3, 30.4], [-36.5, 43.0], [15.6, 41.3], [28.2, 43.8], [66.1, 42.1], [-5.2, 42.5], [48.0, -49.3], [-54.0, -46], [-67.8, -36.5], [29.6, 32.4]];
// the black pipe runs (Cook County 2025), as corners
const PIPES = [[[-52.8, -19], [-52.8, -17.4], [-29.5, -17.6], [-29.4, 20.7], [-48.3, 21.3], [-48.3, 37.8], [-52, 37.8]], [[-29.5, -17.6], [2.6, -18.6], [3.8, 34.5]],
  [[2.6, -18.6], [60.9, -20], [61.7, 23.5]], [[35.8, -19.4], [36.9, 39.2]], [[53.9, -47.4], [61.4, -47.4], [61.4, -35.9], [59.5, -35.7], [59.5, -20]], [[46.3, 31.6], [46.3, 34.5], [65.4, 34.5]]];
// what the film's own OpenStreetMap buildings and trees give way to: the lot out to the curbs, [lon, lat]
const SITE_RING = [[-87.6450970, 41.9047750], [-87.6433050, 41.9047750], [-87.6433050, 41.9037590], [-87.6450704, 41.9037590]];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The site as a closed ring of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's buildings
export function targetDivisionSite(origin = FILM_ORIGIN) {
  const L = local(origin), r = SITE_RING.flatMap(([lon, lat]) => L(lon, lat));
  return [[...r, r[0], r[1]]];
}

export function buildTargetDivision({ THREE, origin = FILM_ORIGIN }) {
  const L = local(origin), [cx, cz] = L(...TARGET_DIVISION_CENTRE), g = new THREE.Group();
  g.name = "target-division";
  g.position.set(cx, 0, cz);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)
  const rgb = (c, f = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * f)))).join(",") + ")";

  // ======== textures: small tiles, near white where the vertex colors tint them ========
  const canvas = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); return cv; };
  const tex = (cv, repeat = true) => {
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  // horizontal-ribbed metal: 8 ribs in 2.56 m
  const ribbed = tex(canvas(256, 256, (c, w, h) => {
    for (let i = 0; i < 8; i++) {
      const gr = c.createLinearGradient(0, i * 32, 0, i * 32 + 32);
      gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.55, "#e2e2e2"); gr.addColorStop(0.72, "#9a9a9a"); gr.addColorStop(0.85, "#b4b4b4"); gr.addColorStop(1, "#ffffff");
      c.fillStyle = gr; c.fillRect(0, i * 32, w, 32);
    }
  }));
  // brick: 2.4 x 2.4 m, running bond
  const brick = tex(canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#c9c6c0"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 24; r++) for (let i = -1; i < 12; i++) { const v = Math.round(255 * (0.84 + rnd() * 0.16)); c.fillStyle = "rgb(" + v + "," + v + "," + v + ")"; c.fillRect(i * 21.33 + (r % 2) * 10.67 + 0.6, r * 10.667 + 0.7, 20.1, 9.3); }
  }));
  // precast and EIFS: 24 x 24 m, panels 6 x 1.5 m each a touch lighter or darker, joints, light rain streaks (assumed)
  const panel = tex(canvas(1024, 1024, (c, w, h) => {
    const M = w / 24;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 4; x++) { const v = Math.round(255 * (0.93 + rnd() * 0.05)); c.fillStyle = "rgb(" + v + "," + v + "," + v + ")"; c.fillRect(x * 6 * M, y * 1.5 * M, 6 * M, 1.5 * M); }
    for (let i = 0; i < 9000; i++) { c.fillStyle = "rgba(60,56,48," + (rnd() * 0.07).toFixed(3) + ")"; c.fillRect(rnd() * w, rnd() * h, 2, 2); }
    for (let i = 0; i < 70; i++) { const x = rnd() * w, y = rnd() * h, l = (2 + rnd() * 5) * M, gr = c.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, "rgba(84,76,62,0.13)"); gr.addColorStop(1, "rgba(84,76,62,0)"); c.fillStyle = gr; c.fillRect(x, y, 3 + rnd() * 9, l); }
    c.fillStyle = "rgba(70,68,62,0.5)"; for (let y = 0; y < 16; y++) c.fillRect(0, y * 1.5 * M, w, 2); for (let x = 0; x < 4; x++) c.fillRect(x * 6 * M, 0, 2, h);
  }));
  // the garage's metal screening: louvers every 0.25 m, dark between, a post every 2 m
  const louver = tex(canvas(128, 128, (c, w, h) => {
    c.fillStyle = "#2c3033"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { c.fillStyle = "#a3a8ab"; c.fillRect(0, i * 16 + 2, w, 7); c.fillStyle = "#7d8285"; c.fillRect(0, i * 16 + 7, w, 2); }
    c.fillStyle = "#8d9295"; c.fillRect(0, 0, 5, h);
  }));
  // glass by height (0-16 m): dark at the street, the sky higher up
  const glass = tex(canvas(16, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9db4c2"); gr.addColorStop(0.45, "#6f8a99"); gr.addColorStop(0.75, "#425a67"); gr.addColorStop(1, "#33454f"); c.fillStyle = gr; c.fillRect(0, 0, w, h); }), false);
  // the roofs, drawn in plan (146 x 109 m): the pale membrane's seams, brown staining at the edges and drains
  const RX = -72, RZ = -55, RW = 146, RD = 109;
  const roof = tex(canvas(1024, 1024, (c) => {
    c.setTransform(1024 / RW, 0, 0, 1024 / RD, -RX * 1024 / RW, -RZ * 1024 / RD);
    c.fillStyle = "#e4e0d8"; c.fillRect(RX, RZ, RW, RD);
    for (let i = 0; i < 5000; i++) { c.fillStyle = "rgba(130,112,86," + (rnd() * 0.10).toFixed(3) + ")"; const r = 0.15 + rnd() * 0.5; c.fillRect(RX + rnd() * RW, RZ + rnd() * RD, r, r); }
    c.fillStyle = "rgba(120,112,98,0.30)"; for (let x = RX; x < RX + RW; x += 3) c.fillRect(x, RZ, 0.12, RD);
    const stain = (x0, z0, x1, z1, wide, n, a) => {                      // soft brown blots along a line
      for (let i = 0; i < n; i++) {
        const t = rnd(), x = lerp(x0, x1, t) + (rnd() - 0.5) * wide, z = lerp(z0, z1, t) + (rnd() - 0.5) * wide, r = 0.5 + rnd() * 1.5;
        const gr = c.createRadialGradient(x, z, 0, x, z, r); gr.addColorStop(0, "rgba(120,92,58," + a + ")"); gr.addColorStop(1, "rgba(120,92,58,0)"); c.fillStyle = gr; c.fillRect(x - r, z - r, 2 * r, 2 * r);
      }
    };
    stain(...SW, ...BLOCK[5], 1.6, 130, 0.26); stain(...SW, -22, 48.6, 1.4, 90, 0.2); stain(-20, 47.4, 32, 47, 1.4, 90, 0.2); stain(36, 48.2, ...SE, 1.4, 60, 0.2); stain(...SE, 69, -25, 1.8, 130, 0.24);
    stain(69, -25, ...NE, 2.4, 60, 0.26); stain(-29, -48, 68, -50.5, 2.2, 190, 0.3); stain(...NW, ...BLOCK[5], 2, 60, 0.24); stain(-69, -24.2, 53, -26.8, 2.2, 170, 0.22); stain(-68, -21, 60, -23.6, 2.0, 120, 0.2);
    c.strokeStyle = "rgba(70,62,54,0.34)"; c.lineWidth = 0.22;            // ponding marks: thin dark swags between the drains
    for (let i = 0; i < 9; i++) { const x = -60 + i * 13, z = -25.2 - i * 0.28; c.beginPath(); c.moveTo(x, z); c.quadraticCurveTo(x + 6.5, z - 2.2, x + 13, z - 0.2); c.stroke(); c.beginPath(); c.moveTo(x, z + 3.6); c.quadraticCurveTo(x + 6.5, z + 5.2, x + 13, z + 3.5); c.stroke(); }
    c.fillStyle = "rgba(60,54,48,0.4)"; for (let i = 0; i < 26; i++) { const x = -24 + rnd() * 90; c.fillRect(x, -48.6 - x * 0.023 + rnd() * 2, 0.6 + rnd() * 2.2, 0.18); }
  }), false);
  // sedum (20 m a tile): moss green and red-brown, in drifts
  const sedum = tex(canvas(512, 512, (c, n) => {
    c.fillStyle = "#64573f"; c.fillRect(0, 0, n, n);
    const blot = (x, y, r) => { for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) if (x + dx > -r && x + dx < n + r && y + dy > -r && y + dy < n + r) { c.beginPath(); c.arc(x + dx, y + dy, r, 0, 7); c.fill(); } };
    for (let i = 0; i < 60; i++) { c.fillStyle = i % 2 ? "rgba(84,104,52,0.22)" : "rgba(112,74,56,0.20)"; blot(rnd() * n, rnd() * n, 25 + rnd() * 45); }
    const tones = [[88, 110, 54], [104, 124, 62], [116, 80, 60], [94, 68, 52], [130, 142, 84], [76, 96, 48]];
    for (let i = 0; i < 8500; i++) { c.fillStyle = rgb(tones[Math.floor(rnd() * tones.length)], 0.9 + rnd() * 0.22); blot(rnd() * n, rnd() * n, 1 + rnd() * 2.6); }
  }));
  // the signs: the wordmark on the pylon's cream (top half), the entrance's address numerals on the glass (bottom half)
  const CREAM = 0xefe9db;
  const sign = tex(canvas(512, 256, (c, w) => {
    c.fillStyle = "#efe9db"; c.fillRect(0, 0, w, 128); c.fillStyle = "#4a5f6a"; c.fillRect(0, 128, w, 128);
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#c4121f"; c.font = "bold 104px Helvetica, Arial, sans-serif"; c.fillText("TARGET", w / 2, 68, 470);
    c.fillStyle = "#e8ecee"; c.font = "bold 72px Helvetica, Arial, sans-serif"; c.fillText("1200", w / 2, 194);
  }), false);
  const mat = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, ...o });
  const MAT = {
    ribbed: mat({ map: ribbed, roughness: 0.6, metalness: 0.12 }), brick: mat({ map: brick, roughness: 0.95 }), panel: mat({ map: panel, roughness: 0.92 }),
    screen: mat({ map: louver, roughness: 0.7 }), glass: mat({ map: glass, roughness: 0.5, metalness: 0.1, emissive: 0xffffff, emissiveMap: glass, emissiveIntensity: 0.22 }),
    roof: mat({ map: roof, roughness: 0.95 }), sedum: mat({ map: sedum, roughness: 1 }), sign: mat({ map: sign, roughness: 0.7 }),
    paint: mat({ roughness: 0.7 }), lamp: mat({ emissive: 0xfff2d8, emissiveIntensity: 0.7 }), soffit: mat({ emissive: 0xc01a28, emissiveIntensity: 0.45 }),   // (its downlights' light on the red)
  };
  const TILE = { ribbed: 2.56, brick: 2.4, panel: 24, screen: 2, sedum: 20, paint: 1, lamp: 1 };

  // ======== the geometry, gathered by material into one mesh each ========
  const B = {}, col = {};
  const lin = (hex) => col[hex] || (col[hex] = new THREE.Color(hex).toArray());   // (to linear, as vertex colors are)
  const quad = (p, a, b, c, d, uv) => {                                   // counterclockwise = front; d === c makes one triangle
    const q = B[p.m] || (B[p.m] = { p: [], n: [], t: [], c: [] }), k = lin(p.c ?? 0xffffff);
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    for (const i of d === c ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { const v = [a, b, c, d][i]; q.p.push(v[0], v[1], v[2]); q.n.push(nx, ny, nz); q.t.push(uv[i][0], uv[i][1]); q.c.push(k[0], k[1], k[2]); }
  };
  const planUV = (p, x, y, z) => (p.m === "roof" ? [(x - RX) / RW, 1 - (z - RZ) / RD] : p.m === "glass" ? [0.5, y / 16] : [z / (TILE[p.m] || 1), x / (TILE[p.m] || 1)]);
  const wallUV = (p, s, y) => (p.m === "glass" ? [0.5, y / 16] : p.m === "roof" ? [0.02, 0.5] : [s / (TILE[p.m] || 1), y / (TILE[p.m] || 1)]);
  // a flat polygon at heights y(x, z), facing up or down
  const flat = (p, pts, y, down = false) => {
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), [])) {
      let [a, b, c] = t.map((i) => [pts[i][0], y(pts[i][0], pts[i][1]), pts[i][1]]);
      if (((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0) === down) [b, c] = [c, b];
      quad(p, a, b, c, c, [a, b, c, c].map((v) => planUV(p, ...v)));
    }
  };
  // a plain wall from A to C (left to right as seen from outside); heights a number, or one per end
  const wall = (p, A, C, y0, y1) => {
    const [a0, b0] = Array.isArray(y0) ? y0 : [y0, y0], [a1, b1] = Array.isArray(y1) ? y1 : [y1, y1], l = Math.hypot(C[0] - A[0], C[1] - A[1]);
    quad(p, [A[0], a0, A[1]], [C[0], b0, C[1]], [C[0], b1, C[1]], [A[0], a1, A[1]], [wallUV(p, 0, a0), wallUV(p, l, b0), wallUV(p, l, b1), wallUV(p, 0, a1)]);
  };
  // a prism on a plan polygon: its top at top(x, z), sides h tall, and its underside if asked
  const area = (r) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0);
  const prism = (pts, top, h, pTop, pSide = pTop, pUnder = null) => {
    const r = area(pts) > 0 ? pts : [...pts].reverse(), y = typeof top === "number" ? () => top : top;
    flat(pTop, r, y); if (pUnder) flat(pUnder, r, (x, z) => y(x, z) - h, true);
    for (let i = 0; i < r.length; i++) { const a = r[(i + 1) % r.length], b = r[i], ya = y(...a), yb = y(...b); wall(pSide, a, b, [ya - h, yb - h], [ya, yb]); }
  };
  const box = (x0, x1, z0, z1, y0, y1, p, pTop = p, under = false) => prism([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y1, y1 - y0, pTop, p, under ? p : null);
  const cyl = (x, z, r, y0, y1, p, pTop = p, n = 10) => prism(Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]), y1, y1 - y0, pTop, p);
  // a street front from A to C, y0 to y1: a base look, with rectangles [s0, s1, y0, y1, look] laid over it (the last one wins).
  // A look is { m: material, c: color, d: depth behind the face (negative: proud), r: the look of its reveals, top: of the
  // reveal overhead, t: [v0, v1] a part of the sign texture }. It is one grid of cells, so no two surfaces overlap
  const face = (A, C, y0, y1, base, rects = []) => {
    const len = Math.hypot(C[0] - A[0], C[1] - A[1]), dx = (C[0] - A[0]) / len, dz = (C[1] - A[1]) / len;
    const P = (s, y, d) => [A[0] + dx * s + dz * d, y, A[1] + dz * s - dx * d];
    const cuts = (lo, hi, i) => [...new Set([lo, hi, ...rects.flatMap((r) => [r[i], r[i + 1]])].map((v) => Math.round(Math.min(hi, Math.max(lo, v)) * 1000) / 1000))].sort((a, b) => a - b);
    const S = cuts(0, len, 0), Y = cuts(y0, y1, 2), ns = S.length - 1, ny = Y.length - 1;
    const grid = Array.from({ length: ns }, (_, i) => Array.from({ length: ny }, (_, j) => {
      const s = (S[i] + S[i + 1]) / 2, y = (Y[j] + Y[j + 1]) / 2; let k = base;
      for (const r of rects) if (s > r[0] && s < r[1] && y > r[2] && y < r[3]) k = r[4].t ? { ...r[4], box: r } : r[4];
      return k;
    }));
    const at = (i, j) => (i < 0 || j < 0 || i >= ns || j >= ny ? { ...base, d: 0 } : grid[i][j]), D = (k) => k.d || 0;
    const uvq = (p, ...q) => q.map(([s, y]) => wallUV(p, s, y));
    for (let j = 0; j < ny; j++) for (let i = 0, e; i < ns; i = e) {       // (runs of one look are one piece)
      const k = grid[i][j]; e = i + 1; while (e < ns && !k.t && grid[e][j] === k) e++;
      const [s0, s1, a, b] = [S[i], S[e], Y[j], Y[j + 1]], q = [[s0, a], [s1, a], [s1, b], [s0, b]];
      const uv = k.t ? q.map(([s, y]) => [(s - k.box[0]) / (k.box[1] - k.box[0]), k.t[0] + (y - k.box[2]) / (k.box[3] - k.box[2]) * (k.t[1] - k.t[0])]) : uvq(k, ...q);
      quad(k, P(s0, a, D(k)), P(s1, a, D(k)), P(s1, b, D(k)), P(s0, b, D(k)), uv);
    }
    // the reveals: the proud one's where something stands out, else the deeper one's
    const reveal = (p, q) => { const [near, far] = D(p) < D(q) ? [p, q] : [q, p]; return (D(near) < 0 ? near : far).r || { m: "paint", c: 0x9a9d9e }; };
    for (let i = 0; i <= ns; i++) for (let j = 0; j < ny; j++) {
      const p = at(i - 1, j), q = at(i, j), a = D(p), b = D(q); if (Math.abs(a - b) < 1e-6) continue;
      const k = reveal(p, q); quad(k, P(S[i], Y[j], a), P(S[i], Y[j], b), P(S[i], Y[j + 1], b), P(S[i], Y[j + 1], a), uvq(k, [a, Y[j]], [b, Y[j]], [b, Y[j + 1]], [a, Y[j + 1]]));
    }
    for (let i = 0; i < ns; i++) for (let j = 0; j <= ny; j++) {
      if (j === 0 && y0 < 0.01) continue;                                 // (the ground closes these)
      const p = at(i, j - 1), q = at(i, j), a = D(p), b = D(q); if (Math.abs(a - b) < 1e-6) continue;
      let k = reveal(p, q); if (b < a && k.top) k = k.top;
      quad(k, P(S[i], Y[j], b), P(S[i + 1], Y[j], b), P(S[i + 1], Y[j], a), P(S[i], Y[j], a), uvq(k, [S[i], b], [S[i + 1], b], [S[i + 1], a], [S[i], a]));
    }
  };

  // ======== the looks (colors from Mapillary's 2018 street photos on Division and Larrabee; west and north assumed) ========
  const RIB = { m: "ribbed", c: 0xb9bdc0 }, TAN = { m: "brick", c: 0xd0a272 }, BROWN = { m: "brick", c: 0x9c6a50 }, SILVER = { m: "paint", c: 0xc3c8cb }, GRAY = { m: "paint", c: 0x92989b };
  const RED = { m: "paint", c: 0xc01a28 }, CAP = { m: "paint", c: 0xd3cec2 }, WHITE = { m: "paint", c: 0xe9e8e3 }, CONC = { m: "paint", c: 0xb3aea4 }, UNDER = { m: "paint", c: 0x55595b };
  const P14 = { m: "panel", c: 0x9d9a92 }, P13 = { m: "panel", c: 0xbdb8ac }, P40 = { m: "panel", c: 0xcfcabd }, P10 = { m: "panel", c: 0xe0dccf }, EIFS = { m: "panel", c: 0xd9d6cc };
  const CREAMY = { m: "paint", c: CREAM }, SPANDREL = { m: "paint", c: 0xb4c9bb, d: 0.12 }, PANE = { m: "glass", d: 0.22, r: SILVER }, MULL = { ...SILVER, d: 0.08, r: SILVER };
  const SCREEN = { m: "screen", d: 0.3, r: P14 }, RIBTOP = { m: "ribbed", c: 0x55626e }, BLACK = { m: "paint", c: 0x26282a }, UNIT = { m: "paint", c: 0xaeb3b8 }, PAD = { m: "paint", c: 0x9b9a96 };
  const INSIDE = { m: "paint", c: 0x5c5f60, top: { m: "paint", c: 0x4b4e50 } }, HOLE = { m: "paint", c: 0x1b1e20, d: 7, r: INSIDE };
  // a window: a silver frame, n panes across, crossbars at the heights in ys
  const window_ = (s0, s1, y0, y1, n, ys = [], w = 0.09) => {
    const out = [[s0, s1, y0, y1, MULL], [s0 + w, s1 - w, y0 + w, y1 - w, PANE]];
    for (let i = 1; i < n; i++) { const s = lerp(s0, s1, i / n); out.push([s - w / 2, s + w / 2, y0, y1, MULL]); }
    for (const y of ys) out.push([s0, s1, y - w / 2, y + w / 2, MULL]);
    return out;
  };
  const tall = (s, foot = null) => [...window_(s - 0.95, s + 0.95, 0.9, 9.9, 1, [3.1, 5.4, 7.7]), ...(foot ? [[s - 0.86, s + 0.86, 0.99, 3.05, foot]] : [])];
  const bricks = (len) => [[0, len, 0, 4.0, BROWN], [0, len, 0, 0.35, CONC], [0, len, BAY - 0.25, BAY, { m: "paint", c: 0xa9adae, d: -0.06, r: GRAY }]];
  const coping = (len, top) => [[0, len, top - 0.25, top, { m: "paint", c: 0xdcdcd8, d: -0.08, r: { m: "paint", c: 0xdcdcd8 } }]];
  // panel joints on the red box and the pylon: thin sunk lines
  const lines = (s0, s1, y0, y1, dw, dh, look) => {
    const out = []; for (let y = y0 + dh; y < y1 - 0.2; y += dh) out.push([s0, s1, y - 0.025, y + 0.025, look]);
    if (dw) for (let s = s0 + dw; s < s1 - 0.2; s += dw) out.push([s - 0.025, s + 0.025, y0, y1, look]);
    return out;
  };
  const REDJ = { m: "paint", c: 0x9c1420, d: 0.03, r: RED };

  // ---- Division St, west to east ----
  {
    // the west part: pale precast; the garage entrance (deep, dark, a gray header) between two screened openings
    const s = (x) => x + 67.6, l = 67.6 - 21.4;
    face(SW, SOUTH[1], 0, PARAPET, RIB, [[0, s(-48.2), 0, PARAPET, P10], [0, s(-48.2), 0, 0.5, P14], [s(-67.0), s(-61.9), 0.6, 3.0, SCREEN], [s(-49.7), s(-48.4), 0.6, 3.0, SCREEN],
      [s(-61.1), s(-49.9), 0, 5.0, { ...GRAY, d: -0.12, r: GRAY }], [s(-60.5), s(-50.5), 0, 4.2, HOLE], ...coping(l, PARAPET)]);
    // recess 1: ribbed metal over the canopy with the ribbon window, screening in the canopy's shade
    const r = (x) => x + 21.4;
    face([-21.4, 48.2], [-4.4, 48.13], 0, PARAPET, RIB, [[0, 17, 0, 3.55, UNDER], [0.4, 16.6, 0.5, 3.1, SCREEN], ...window_(r(-19.5), r(-6), 5.4, 7.8, 12, [], 0.1), ...coping(17.1, PARAPET)]);
    face([-4.4, 48.13], SOUTH[3], 0, PARAPET, RIB, coping(27.1, PARAPET));
    face(SOUTH[4], SOUTH[5], 0, PARAPET, RIB, [[0, 11, 0, 3.55, UNDER], [0.5, 10.6, 0.5, 3.1, SCREEN], ...coping(11, PARAPET)]);
    wall(RIB, SOUTH[1], SOUTH[2], 0, PARAPET); wall(RIB, SOUTH[3], SOUTH[4], 0, PARAPET);
    // the red box over the two-story glass: tall narrow panes, the pale green spandrel, a brick base with a stone cap
    const q = (x) => x - 33.6, e = q(71.0);
    face(SOUTH[6], SE, 0, PARAPET, RED, [...lines(0, e, 10.5, PARAPET - 0.25, 2.8, 1.4, REDJ), [0, e, 0, 10.5, SILVER], ...window_(q(35.4), q(70.6), 1.15, 10.4, 25, [7.7], 0.1), [q(35.4), q(70.6), 4.35, 4.95, SPANDREL],
      [0, e, 0, 1.0, BROWN], [0, e, 1.0, 1.15, { ...CAP, d: -0.08, r: CAP }], ...coping(e, PARAPET)]);
  }
  // the brick bays: 10.7 m, proud of the walls (back to zr), their windows unevenly spaced
  const bay = ([x0, x1, , z1], zr, xs) => {
    face([x0, z1], [x1, z1], 0, BAY, TAN, [...bricks(x1 - x0), ...xs.flatMap((x) => tall(x - x0))]);
    face([x1, z1], [x1, zr], 0, BAY, TAN, bricks(9)); face([x0, zr], [x0, z1], 0, BAY, TAN, bricks(9));
    flat({ m: "roof" }, [[x0, zr], [x1, zr], [x1, z1], [x0, z1]], () => BAY);
  };
  bay(BAY_A, 49.3, [-44, -40, -27]); bay(BAY_B, 48.0, [9, 13, 18]);

  // ---- Larrabee St, south to north ----
  {
    const eSplit = [xE(SPLIT), SPLIT], at = (z) => [xE(z), z];
    // the corner: the entrance under the canopy, the glass box over it, the red box above and down to its overhang
    const s = (z) => 48.9 - z, l = s(28.9), DOOR = { m: "glass", c: 0x9fb0b8, d: 0.3, r: SILVER };
    const doors = [46.2, 44.3, 42.4, 40.5].flatMap((z) => [[s(z) - 0.9, s(z) + 0.9, 0, 2.5, { ...SILVER, d: 0.16, r: SILVER }], [s(z) - 0.8, s(z) - 0.04, 0.25, 2.4, DOOR], [s(z) + 0.04, s(z) + 0.8, 0.25, 2.4, DOOR]]);
    face(SE, at(28.9), 0, PARAPET, RED, [...lines(0, l, 10.5, PARAPET - 0.25, 2.8, 1.4, REDJ), ...lines(s(36.7), l, 4.2, 10.5, 2.8, 1.4, REDJ),
      [0, s(36.7), 0, 10.5, SILVER], [0.4, s(37.1), 0, 4.2, MULL], ...window_(0.4, s(37.1), 2.7, 4.2, 8), [s(44.7), s(42.0), 2.95, 3.95, { m: "sign", t: [0, 0.5], d: 0.2, r: SILVER }], ...doors,
      ...window_(0.4, s(37.1), 4.95, 10.4, 8, [7.7], 0.1), [s(36.7), l, 0, 4.0, { m: "glass", c: 0x6d7c84, d: 3.2, r: { ...BROWN, top: { m: "paint", c: 0xc9ab86 } } }], ...coping(l + 1, PARAPET)]);
    // ribbed metal, full height, on past the brick bay; north of the bay a gray beam over a dark slot at the garage level
    const n = (z) => 28.9 - z, SLOT = { ...BLACK, d: 0.5, r: GRAY }, BEAM = { ...GRAY, d: -0.06, r: GRAY };
    face(at(28.9), eSplit, 0, PARAPET, { ...RIB, d: 0.04, r: GRAY }, [[0, 60, 0, 0.4, CONC], [n(-8), 60, 2.85, 3.5, SLOT], [n(-8), 60, 3.5, 4.15, BEAM], ...coping(60, PARAPET)]);
    // the garage entrance, a red strip up the wall south of it; the coping is lower here
    const m = (z) => SPLIT - z;
    face(eSplit, NE, 0, LEDGE, RIB, [[0, m(-37), 0, 0.4, CONC], [0, m(-36.4), 2.85, 3.5, SLOT], [0, m(-36.4), 3.5, 4.15, BEAM], [m(-33.0), m(-34.2), 7.2, LEDGE - 0.25, { ...RED, d: -0.08, r: RED }],
      [m(-36.4), m(-47.9), 0, 5.1, { ...GRAY, d: -0.12, r: GRAY }], [m(-36.8), m(-47.6), 0, 4.3, HOLE], ...coping(30, LEDGE)]);
    // the brick bay: the lowest panes of its two south windows are red (their graphics are left out)
    const [zA, zB, , xF] = BAY_C, REDPANE = { ...RED, d: 0.18, r: SILVER };
    face([xF, zA], [xF, zB], 0, BAY, TAN, [...bricks(zA - zB), ...tall(zA - 14, REDPANE), ...tall(zA - 9, REDPANE), ...tall(zA + 3)]);
    face([xE(zA) - 0.5, zA], [xF, zA], 0, BAY, TAN, bricks(9)); face([xF, zB], [xE(zB) - 0.7, zB], 0, BAY, TAN, bricks(9));
    flat({ m: "roof" }, [[xE(zA) - 0.5, zA], [xF, zA], [xF, zB], [xE(zB) - 0.7, zB]], () => BAY);
  }

  // ---- the north face, east to west; the west face, north to south ----
  const nStep = [-29.5, zN(-29.5)];
  {
    const s = (x) => 68.4 - x, l = s(-29.5) + 1, open = (x1, x0) => [s(x1), s(x0), 0.7, 3.9, SCREEN];
    const base = (a, b, top) => [[a, b, 0, 4.0, P14], [a, b, 4.0, 10.9, P13], [a, b, 10.9, top, P40]];   // PD 1183: three shades of precast
    face(NE, nStep, 0, LEDGE, P10, [...base(s(42), l, LEDGE), ...[[41.8, 29.5], [19.5, 10.2], [0.1, -9.1]].map(([a, b]) => [s(a), s(b), 4.0, LEDGE, P10]), [0, s(42), 0, LEDGE, RIB], [0, s(42), 0, 4.0, BROWN], [0, s(42), 4.0, BAY, TAN],
      open(41.8, 29.5), open(19.5, 10.2), open(0.1, -9.1), open(-19.2, -29.3), ...coping(l, LEDGE)]);
    face(nStep, NW, 0, BLOCK_TOP, EIFS, [...base(0, 42, PARAPET), [0.15, 6.5, 0.7, 3.9, SCREEN], ...coping(42, BLOCK_TOP)]);
    face(NW, BLOCK[5], 0, BLOCK_TOP, EIFS, [...base(0, 27, PARAPET), ...coping(27, BLOCK_TOP)]);
    const v = (z) => z + 22.85;
    face(BLOCK[5], SW, 0, PARAPET, P10, [...base(0, v(-5.5), PARAPET), [v(-5.5), v(11.5), 10.9, PARAPET, P40], [v(-5.5), v(49.5), 0, 0.6, P14], [v(-5), v(26.5), 0.6, 3.6, SCREEN], [v(27), v(38.6), 0, 4.0, BROWN], [v(27), v(38.6), 4.0, BAY, TAN],
      [v(39), v(49), 0.6, 3.6, SCREEN], ...coping(74, PARAPET)]);
  }
  // the north block's faces above the roofs
  for (const [a, b] of [[2, 1], [3, 2], [4, 3], [5, 4]]) face(BLOCK[a], BLOCK[b], 13.2, BLOCK_TOP, EIFS, coping(130, BLOCK_TOP));
  {
    // the north-east corner's brick, 0.6 m proud on the north and 0.5 m on Larrabee (there on a red base)
    const zn = (x) => zN(x) - 0.6, xe = (z) => xE(z) + 0.5, c = [xe(-52.6), zn(68.9)];
    face(c, [50, zn(50)], 0, BAY, TAN, bricks(20)); wall(TAN, [50, zn(50)], [50, zN(50) + 0.3], 0, BAY);
    face([xe(-48.1), -48.1], c, 0, BAY, TAN, [...bricks(9), [0, 9, 0, 4.0, RED]]); wall(TAN, [xE(-48.1) - 0.3, -48.1], [xe(-48.1), -48.1], 0, BAY);
    flat({ m: "roof" }, [[50, zN(50) + 0.3], [50, zn(50)], c, [xe(-48.1), -48.1], [xE(-48.1) - 0.3, -48.1], [xE(-51.7) - 0.3, -51.7]], () => BAY);
  }
  // Target's bullseye, raised off a wall: center, the wall's direction left to right (dx, dz), radius
  const bullseye = (x, y, z, dx, dz, r) => {
    const n = 40, nx = -dz, nz = dx, pt = (a, q, o) => [x + dx * Math.cos(a) * q + nx * o, y + Math.sin(a) * q, z + dz * Math.cos(a) * q + nz * o], uv = [[0, 0], [1, 0], [1, 1], [0, 1]], WH = { m: "paint", c: 0xf6f4ef };
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, e = pt(b, r * 0.33, 0.16);
      quad(RED, pt(a, r, 0), pt(b, r, 0), pt(b, r, 0.16), pt(a, r, 0.16), uv);
      quad(RED, pt(a, r * 0.66, 0.16), pt(a, r, 0.16), pt(b, r, 0.16), pt(b, r * 0.66, 0.16), uv); quad(WH, pt(a, r * 0.33, 0.16), pt(a, r * 0.66, 0.16), pt(b, r * 0.66, 0.16), e, uv);
      quad(RED, pt(0, 0, 0.16), pt(a, r * 0.33, 0.16), e, e, uv);
    }
  };
  bullseye(63.5, 12.3, zN(63.5), -1, 0.0231, 1.35);

  // ---- the pylon: cream panels with horizontal joints, a red strip at its foot, the bullseye and name on both broad faces ----
  {
    const [x0, x1, z0, z1] = PYLON, l = z1 - z0, J = { m: "paint", c: 0xbdb5a4, d: 0.03, r: CREAMY };
    const looks = (w) => [...lines(0, w, 4.4, PYLON_TOP, 0, 2.05, J), [0, w, 0, 3.4, GRAY], [0, w, 3.4, 4.4, RED], [0, w, PYLON_TOP - 0.2, PYLON_TOP, { m: "paint", c: 0xcfcabd }]];
    const word = [0.6, l - 0.6, 14.75, 15.85, { m: "sign", t: [0.5, 1] }];
    face([x0, z0], [x0, z1], 0, PYLON_TOP, CREAMY, [...looks(l), word]); face([x1, z1], [x1, z0], 0, PYLON_TOP, CREAMY, [...looks(l), word]);
    face([x0, z1], [x1, z1], 0, PYLON_TOP, CREAMY, looks(x1 - x0)); face([x1, z0], [x0, z0], 13.2, PYLON_TOP, CREAMY, []);
    flat(CREAMY, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], () => PYLON_TOP);
    bullseye(x0, 18.2, (z0 + z1) / 2, 0, 1, 1.95); bullseye(x1, 18.2, (z0 + z1) / 2, 0, -1, 1.95);
  }

  // ---- the canopies: ribbed dark blue-gray tops, silver-gray edges, bright red undersides with downlights ----
  const EDGE = { m: "paint", c: 0x8f979b }, SOFFIT = { m: "soffit", c: 0xd3202e }, GLOW = { m: "lamp", c: 0xfff6e2 };
  const lamp = (x, z, y) => box(x - 0.14, x + 0.14, z - 0.14, z + 0.14, y - 0.06, y + 0.02, GLOW, GLOW, true);
  prism([[-27, 47.4], [34.2, 47.4], [34.2, 52.8], [-27, 52.8]], CANOPY[1], CANOPY[1] - CANOPY[0], RIBTOP, EDGE, SOFFIT);
  for (let x = -20; x < -5; x += 2.4) for (const z of [49.6, 51.4]) lamp(x, z, CANOPY[0]);
  for (let x = -3; x < 22; x += 2.5) lamp(x, 51.8, CANOPY[0]);
  for (let x = 24; x < 33; x += 2.4) lamp(x, 50.4, CANOPY[0]);
  prism([[57, 48.4], [57, 50.5], [72.6, 50.5], [72.6, 41], [xE(41) - 0.4, 41], [xE(48.4) - 0.4, 48.4]], CORNER_CANOPY[1], CORNER_CANOPY[1] - CORNER_CANOPY[0], RIBTOP, EDGE, SOFFIT);
  for (let x = 58.5; x < 71; x += 2.4) lamp(x, 49.8, CORNER_CANOPY[0]);
  for (let z = 42; z < 49; z += 2.2) lamp(71.8, z, CORNER_CANOPY[0]);
  // the broad gray piers on round concrete feet
  for (const x of [-19.2, -14.9, -10.6, -6.3, 25.4, 30.2]) { box(x - 0.45, x + 0.45, 51.6, 52.2, 0.6, CANOPY[0] + 0.1, { m: "paint", c: 0x9ba1a4 }); cyl(x, 51.9, 0.62, 0.05, 0.75, CONC, CONC, 14); }

  // ======== the roofs: the main deck inside its parapet (and up to the block's faces), the block's roof inside its own ========
  // offset a ring's edges inward by d[i] each (mitered), for the parapets' inner faces
  const inset = (ring, d) => {
    let area = 0; for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; area += p[0] * q[1] - q[0] * p[1]; }
    const sgn = area > 0 ? 1 : -1, n = ring.length, lines = [];
    for (let i = 0; i < n; i++) {
      const p = ring[i], q = ring[(i + 1) % n], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
      const nx = -dz / l * sgn, nz = dx / l * sgn;                       // inward, for a ring of either winding
      lines.push([[p[0] + nx * d[i], p[1] + nz * d[i]], [dx / l, dz / l]]);
    }
    return lines.map((ln, i) => {
      const [p1, d1] = lines[(i + n - 1) % n], [p2, d2] = ln, den = d1[0] * d2[1] - d1[1] * d2[0];
      if (Math.abs(den) < 1e-9) return p2;
      const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den;
      return [p1[0] + d1[0] * t, p1[1] + d1[1] * t];
    });
  };
  const T = 0.4, ROOF = { m: "roof" }, INNER = { m: "paint", c: 0xd9d5cb }, COPE = { m: "paint", c: 0xf0efea };
  const parapet = (ring, tops, y) => {                                   // (the ring runs west to east along its south side)
    const inner = inset(ring, tops.map((t) => (t ? T : 0))); flat(ROOF, inner, y);
    for (let i = 0; i < ring.length; i++) {
      const top = tops[i]; if (!top) continue;
      const j = (i + 1) % ring.length, a = inner[i], b = inner[j], p = ring[i], q = ring[j];
      wall(INNER, b, a, [y(...b), y(...a)], top); quad(COPE, [p[0], top, p[1]], [q[0], top, q[1]], [b[0], top, b[1]], [a[0], top, a[1]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    }
  };
  parapet([...SOUTH, [xE(SPLIT), SPLIT], NE, BLOCK[1], BLOCK[2], BLOCK[3], BLOCK[4], BLOCK[5]], [...SOUTH.slice(1).map(() => PARAPET), PARAPET, LEDGE, LEDGE, 0, 0, 0, 0, PARAPET], (x, z) => deck(z));
  parapet([...BLOCK].reverse(), BLOCK.map(() => BLOCK_TOP), () => BLOCK_ROOF);
  // the green roof: a pale border, the sedum standing a little over it
  for (const [beds, y] of [[BEDS, (x, z) => deck(z)], [BLOCK_BEDS, () => BLOCK_ROOF]]) for (const r of beds) {
    prism(inset(r, r.map(() => -0.45)), (x, z) => y(x, z) + 0.14, 0.2, { m: "paint", c: 0xf1eee6 });
    prism(r, (x, z) => y(x, z) + 0.26, 0.2, { m: "sedum" });
  }
  // the rooftop units: gray packaged units on darker pads, with fans
  const fan = (x, z, r, y) => { cyl(x, z, r, y - 0.05, y + 0.12, { m: "paint", c: 0xc4c8cb }, BLACK, 10); cyl(x, z, r * 0.28, y + 0.05, y + 0.18, UNIT, UNIT, 6); };
  const pad = (x0, x1, z0, z1) => prism([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], (x, z) => deck(z) + 0.1, 0.2, PAD);
  for (const [x, z, w, d, h, fans, south] of UNITS) {
    pad(x - w / 2 - 0.8, x + w / 2 + 0.8, z - d / 2 - 0.6, z + d / 2 + 0.6);
    const y = deck(z), top = y + h, long = d >= w; box(x - w / 2, x + w / 2, z - d / 2, z + d / 2, y + 0.3, top, UNIT);
    box(x - w / 2 + 0.2, x + w / 2 - 0.2, z - d / 2 + 0.2, z + d / 2 - 0.2, y, y + 0.35, BLACK);
    const across = fans > 1 ? 2 : 1, r = Math.min(0.46, (long ? w : d) / across / 2 - 0.08);
    for (let i = 0; i < fans; i++) {
      const a = (i % across - (across - 1) / 2) * (2 * r + 0.12), k = Math.floor(i / across) * (2 * r + 0.12) + r + 0.15;
      fan(long ? x + a : x + w / 2 - k, long ? (south ? z + d / 2 - k : z - d / 2 + k) : z + a, r, top);
    }
    box(x - w / 2 - 0.06, x - w / 2 + 0.1, z - d * 0.3, z + d * 0.3, y + 0.6, top - 0.3, { m: "paint", c: 0x6f767b });   // the coil grille
  }
  {
    // the ten-fan chiller, joined to white ducts
    const y = deck(8), D = { m: "paint", c: 0xe6e8e8 }; pad(-44.4, -39.6, -0.3, 16.6);
    box(-43.6, -40.8, 0.1, 8.6, y + 0.35, y + 2.0, UNIT); box(-43.4, -41.0, 0.3, 8.4, y, y + 0.4, BLACK);
    for (let i = 0; i < 10; i++) fan(-42.2 + (i % 2 ? 0.66 : -0.66), 1.0 + Math.floor(i / 2) * 1.68, 0.6, y + 2.0);
    for (let i = 0; i < 6; i++) box(-43.68, -43.5, 0.4 + i * 1.38, 1.55 + i * 1.38, y + 0.6, y + 1.8, { m: "paint", c: 0x596065 });
    box(-43.2, -41.2, 8.6, 15.4, y, y + 1.8, D); box(-47.4, -43.2, 12.2, 14.6, y, y + 1.5, D); box(-47.6, -45.6, 8.6, 12.2, y, y + 1.3, D); box(-47.2, -45.0, 14.6, 16.4, y, y + 1.4, D);
    for (const z of [9.8, 11.2, 12.6, 14.0]) box(-43.3, -41.1, z, z + 0.12, y + 0.25, y + 1.88, { m: "paint", c: 0xc6cacc });
    // the teal unit on the north-east roof, the red one on the north block
    pad(57.4, 61.0, -43.8, -38.8); const t = deck(-41); box(58.9, 60.0, -43.2, -39.5, t, t + 2.0, { m: "paint", c: 0x2f9ea2 }); box(59.1, 59.8, -42.9, -39.8, t + 1.9, t + 2.15, { m: "paint", c: 0x247f84 });
    box(48.0, 50.2, -36.2, -31.8, BLOCK_ROOF - 0.1, BLOCK_ROOF + 0.1, PAD); box(48.7, 49.6, -35.4, -32.6, BLOCK_ROOF, BLOCK_ROOF + 1.1, { m: "paint", c: 0xa33b32 });
    // two rows of domed vents, west and south-east
    for (const [x, z0, n] of [[-65.2, 11.2, 6], [63.9, 27.0, 5]]) { pad(x - 1.5, x + 1.5, z0 - 1, z0 + n * 1.25 + 0.4); for (let i = 0; i < n; i++) { cyl(x, z0 + i * 1.25, 0.42, deck(z0), deck(z0) + 0.75, D, D, 8); cyl(x, z0 + i * 1.25, 0.55, deck(z0) + 0.7, deck(z0) + 0.95, D, D, 8); } }
    pad(66.7, 69.2, 29.0, 34.4); for (const z of [30, 31.7, 33.4]) box(67.3, 68.6, z - 0.4, z + 0.4, deck(z), deck(z) + 0.9, UNIT);
  }
  for (const [x, z] of HATCHES) {
    const y = z < -23 && x < 45 ? BLOCK_ROOF : deck(z); if (x === 29.6) { box(x - 1.4, x + 1.4, z - 1.3, z + 1.3, y, y + 0.5, WHITE); continue; }
    box(x - 1.1, x + 1.1, z - 1.1, z + 1.1, y - 0.1, y + 0.1, PAD); box(x - 0.55, x + 0.55, z - 0.55, z + 0.55, y, y + 0.65, UNIT, WHITE);
  }
  // the black pipe runs, on blocks
  for (const run of PIPES) for (let i = 0; i < run.length - 1; i++) {
    const [a, b] = [run[i], run[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l * 0.1, dz = (b[1] - a[1]) / l * 0.1, e = i % 2 ? 0.02 : 0;
    prism([[a[0] - dz - dx, a[1] + dx - dz], [b[0] - dz + dx, b[1] + dx + dz], [b[0] + dz + dx, b[1] - dx + dz], [a[0] + dz - dx, a[1] - dx - dz]], (x, z) => deck(z) + 0.36 + e, 0.2, BLACK);
    for (let s = 1.5; s < l; s += 3) { const x = a[0] + dx * 10 * s, z = a[1] + dz * 10 * s; box(x - 0.22, x + 0.22, z - 0.22, z + 0.22, deck(z) - 0.05, deck(z) + 0.2, { m: "paint", c: 0x6b665e }); }
  }

  // ======== the sidewalks, the driveways' aprons, the planting ========
  const WALK = { m: "paint", c: 0xc2bdb2 }, APRON = { m: "paint", c: 0xaca89f }, SOIL = { m: "paint", c: 0x5b4a3a }, H = 0.14;
  const slab = (x0, x1, z0, z1, h, p) => box(x0, x1, z0, z1, -0.15, h, p);
  slab(-67.6, -61.0, 49.0, 56.6, H, WALK); slab(-61.0, -50.0, 42.0, 56.8, 0.07, APRON); slab(-50.0, 77.2, 47.0, 56.6, H, WALK);
  slab(66.0, 77.2, -36.4, 47.0, H, WALK); slab(61.0, 77.4, -48.0, -36.4, 0.07, APRON); slab(66.0, 77.2, -56.0, -48.0, H, WALK);
  slab(-56, 66.0, -55.8, -47.5, 0.07, { m: "paint", c: 0x9c9b97 });
  const JOINT = { m: "paint", c: 0x9d988d };                             // control joints: thin strips standing clear of the slab
  for (let x = -47; x < 76; x += 3) box(x - 0.03, x + 0.03, 52.9, 56.5, 0, H + 0.03, JOINT);
  for (let z = -33; z < 47; z += 3) box(73.4, 77.1, z - 0.03, z + 0.03, 0, H + 0.03, JOINT);
  // plants: rounded clumps, instanced, each with its own green
  const clumps = [], leaf = (x, y, z, r, ry, c) => clumps.push([x, y, z, r, ry, c]), greens = [0x5d7d3a, 0x6b8b43, 0x4f7034, 0x7a9450, 0x587a40], TRUNK = { m: "paint", c: 0x5e5145 };
  const tree = (x, z, h, r) => {
    cyl(x, z, 0.09 + h * 0.006, 0.1, h * 0.55, TRUNK, TRUNK, 6);
    for (let i = 0; i < 8; i++) { const a = i * 2.4, k = i / 7, q = r * 0.62 * Math.sin(Math.PI * (0.18 + 0.72 * k)); leaf(x + Math.cos(a) * q, h * (0.42 + 0.48 * k), z + Math.sin(a) * q, r * (0.62 - 0.22 * k) * (0.9 + rnd() * 0.2), 1.15, greens[Math.floor(rnd() * 5)]); }
  };
  const planter = (x0, x1, z0, z1, dense = 1) => {
    box(x0, x1, z0, z1, 0, H + 0.1, SOIL); const n = Math.round((x1 - x0) * (z1 - z0) * 0.9 * dense);
    for (let i = 0; i < n; i++) { const r = 0.3 + rnd() * 0.28; leaf(lerp(x0 + 0.35, x1 - 0.35, rnd()), H + 0.1 + r * 0.45, lerp(z0 + 0.35, z1 - 0.35, rnd()), r, 0.85, greens[Math.floor(rnd() * 5)]); }
  };
  for (const [z0, z1] of [[-29.6, -24.2], [-23.2, -18], [-14.6, -8.4], [-7.6, -3], [0.5, 4.6], [8.2, 12.9], [16.6, 22.8], [23.2, 30.6], [31.2, 39.6]]) planter(74.9, 76.7, z0, z1, 0.8);
  for (const [z, h, r] of [[-20.7, 6.4, 2.3], [-5.9, 7.2, 2.7], [2.8, 6.0, 2.1], [10.3, 6.2, 2.2], [19, 7.6, 3.0], [26.5, 8.2, 3.4], [33.7, 6.4, 2.4]]) tree(75.8, z, h, r);
  planter(70.4, 72.6, -35.8, -30.6); planter(72.35, 73.3, -28.8, -10.4, 0.8); planter(71.6, 73.4, 20.2, 28.4); planter(-66.6, -61.6, 50.2, 52.4);
  // small trees in grates on Division
  for (const x of [-35, -22.7, -11.8, 0.3, 13.6, 26.3]) { box(x - 0.75, x + 0.75, 53.6, 55.1, 0, H + 0.05, { m: "paint", c: 0x57493d }); if (x !== -35) tree(x, 54.35, 5.4, 1.35); }
  // the row of utility cabinets on Larrabee
  for (const [z, w, h] of [[-27.2, 2.0, 1.7], [-24.6, 1.6, 1.3], [-22.0, 2.4, 1.9], [-19.2, 1.8, 1.5], [-16.4, 2.4, 1.8], [-13.6, 1.8, 1.4], [-11.4, 1.4, 1.2]]) {
    box(70.5, 72.2, z - w / 2 - 0.1, z + w / 2 + 0.1, 0, H + 0.12, CONC); box(70.7, 72.0, z - w / 2, z + w / 2, 0.2, h, { m: "paint", c: 0x7f8b80 }); box(71.95, 72.04, z - 0.03, z + 0.03, 0.35, h - 0.15, BLACK);
  }
  // bollards before the entrance
  for (let z = 38.5; z < 49; z += 1.7) cyl(74.2, z, 0.11, 0.1, 1.1, SILVER, SILVER, 8);

  // ======== one mesh a material, two for the plants ========
  let triangles = 0;
  for (const [k, q] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(q.c, 3));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, MAT[k]); mesh.name = "target-division-" + k; mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh);
    triangles += q.p.length / 9;
  }
  const LEAF = new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true });
  for (const [name, detail, set] of [["trees", 1, clumps.filter((c) => c[4] > 1)], ["shrubs", 0, clumps.filter((c) => c[4] < 1)]]) {
    const geo = new THREE.IcosahedronGeometry(1, detail), mesh = new THREE.InstancedMesh(geo, LEAF, set.length);
    const m4 = new THREE.Matrix4(), qn = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    set.forEach(([x, y, z, r, ry, hex], i) => {
      qn.setFromAxisAngle(up, i * 1.7); m4.compose(new THREE.Vector3(x, y, z), qn, new THREE.Vector3(r, r * ry, r)); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, c.setHex(hex));
    });
    mesh.computeBoundingSphere(); mesh.name = "target-division-" + name; mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh);
    triangles += set.length * geo.attributes.position.count / 3;
  }
  g.userData = { triangles, drawCalls: g.children.length };
  return g;
}
