// Solstice on the Park: Studio Gang's 26-storey apartment tower at 1616 E 56th St, Hyde Park (completed 2018), on the
// north side of 56th St facing Jackson Park, a block east of the Metra Electric's 55th-56th-57th St station. For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like museum-park.js.
//
// What makes it Solstice: its long south face is a grid of light grey frames. In each unit a wide dark bay sits beside a flat
// pale glass strip, and the two swap sides every row. A bay's top is in the frame's plane and its glass slopes back in to a
// balcony at its foot (72 degrees, the noon sun at the summer solstice), so in summer the bay shades itself. At the corners
// the end walls are cut back with it. The ends are light and tan panels with narrow windows in a warm grey grid; the frames carry
// on above the roof as an open crown. One tall ground floor, a drive in front, a low link and a four-level garage behind.
//
// MEASURED
//   - Footprints: OpenStreetMap, November 2026 (the way ids are the keys of RINGS): the tower (484610698), the link
//     (1417211020), the garage (1050626220) and its stair head (1417211021). The tower's outline is the frames' plane.
//   - Heights: 87.3 m to the crown's top (CTBUH Skyscraper Center), 82.9 m (272 ft) to the roof (Studio Gang). The garage's
//     9.8 to 11.3 m and the link's 3.9 m are from Cook County's 2022 LiDAR, which has no returns from the tower's roof.
//   - Rows, off a level drone photograph (refs/vance-2018-drone-south-crop.jpg, 18 px/m, about 0.2 m either way): three rows of
//     three storeys, eight of two, over a ground floor: 9 + 16 + 1 = 26. The strips are 30% of each 13.85 m unit.
//   - Balcony depths: each row's height at 72 degrees (Studio Gang's figure), 2.0 to 3.0 m.
//   - The penthouse, sedum roof, drive, island, walks, beds, trees, deck and parked cars: the pack's aerial, half a foot a pixel.
//   - The west end, off a 2020 photograph (private, facts only): its grid, panels, windows and colors, and which rows are cut back.
// ASSUMED
//   - The north face's windows (it is flat: the north-east corner is straight in the photographs); the
//     ground floor's glass, columns, entrance and soffit lights; the penthouse's height (3.6 m); the garage's and link's walls;
//     the equipment in the yards; the low wall by the beds; plant species and sizes; the faint mottling on the panels.
// Reference images: solstice-on-the-park.md. Details: refs/DETAILS-2026-12-23.md. 37,093 triangles, 30 materials.
//
//   import * as THREE from "three";
//   import { buildSolstice, solsticeSite } from "./solstice-on-the-park.js";
//   scene.add(buildSolstice({ THREE }));
//
// Coordinates are local metres, x east, z south, y up (0 at grade), from `origin` ([lon, lat]; by default the film's,
// Roosevelt Rd at the lakefront). Pass { origin: SOLSTICE_CENTRE } to have the tower round (0, 0, 0). It needs a browser
// (or another DOM with <canvas>): the facades are painted on canvas textures.
export const SOLSTICE_CENTRE = [-87.585885, 41.793668];
const FILM_ORIGIN = [-87.620063, 41.863968];

// [lon, lat] rings from OpenStreetMap, by way id (the closing node left off)
const RINGS = {
  484610698: [[-87.5862177, 41.7935602], [-87.585551, 41.7935663], [-87.5855544, 41.7937759], [-87.5856761, 41.7937748],
    [-87.5860899, 41.793771], [-87.5862211, 41.7937698]],
  1417211020: [[-87.5860917, 41.7938796], [-87.5860899, 41.793771], [-87.5856761, 41.7937748], [-87.5856779, 41.7938836]],
  1050626220: [[-87.5855618, 41.7938847], [-87.5855628, 41.7939393], [-87.5855672, 41.7941987], [-87.5862436, 41.7941922],
    [-87.5862382, 41.7938782], [-87.5860917, 41.7938796], [-87.5856779, 41.7938836], [-87.585644, 41.7938839]],
  1417211021: [[-87.585645, 41.7939389], [-87.585644, 41.7938839], [-87.5855618, 41.7938847], [-87.5855628, 41.7939393]],
};
// the tower's corners (its ring's SW, SE, NE and NW nodes)
const CORNERS = [RINGS[484610698][0], RINGS[484610698][1], RINGS[484610698][2], RINGS[484610698][5]];
// The footprints OpenStreetMap's own buildings give way to (the stair head lies inside the garage)
const SITE_IDS = [484610698, 1417211020, 1050626220];

const BASE = 5.4, ROOF = 82.9, TOP = 87.3;                                        // ground floor, roof, crown
// the rows from the top down: [storeys, height]
const ROWS = [[3, 10.4], [3, 9.2], [3, 9.0], [2, 6.5], [2, 6.0], [2, 6.0], [2, 6.0], [2, 6.0], [2, 6.0], [2, 6.0], [2, 5.8]];
const TAN = Math.tan(18 * Math.PI / 180), MAX_IN = 3.0;                          // glass at 72 degrees
const UNITS = 4, BAY_SHARE = 0.7;                                                // four bays and four strips a row

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// Each footprint as a closed ring of local metres [x, z, x, z, ...], for clearing OpenStreetMap's buildings
export function solsticeSite(origin = FILM_ORIGIN) {
  const L = local(origin);
  return SITE_IDS.map((id) => { const r = RINGS[id].flatMap(([lon, lat]) => L(lon, lat)); return [...r, r[0], r[1]]; });
}

export function buildSolstice({ THREE, origin = FILM_ORIGIN }) {
  const L = local(origin), [cx, cz] = L(...SOLSTICE_CENTRE), g = new THREE.Group();
  g.position.set(cx, 0, cz);
  const P = ([lon, lat]) => { const [x, z] = L(lon, lat); return [x - cx, z - cz]; };

  // a repeatable random number, by index
  const rnd = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

  // ---- the surfaces, painted on canvases; the glass and panels are atlases of cells, one storey each ----
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"));
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const shade = (c, x, y, w, h, a, b) => { const g2 = c.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, a); g2.addColorStop(1, b); c.fillStyle = g2; c.fillRect(x, y, w, h); };
  // a storey of a bay, 2 x 4 cells: dark green glass under its own overhang, the ceiling's edge, dim rooms, a few lamps and blinds
  const bayTex = canvas(1024, 1024, (c) => {
    for (let i = 0; i < 8; i++) {
      const x = (i % 2) * 512, y = (i >> 1) * 256;
      shade(c, x, y, 512, 256, "#566b5f", "#34443c");
      for (let k = 0; k < 9; k++) {
        const r = rnd(i * 20 + k), px = x + 4 + k * 56;
        if (r > 0.86) { c.fillStyle = "rgba(196,203,190,0.5)"; c.fillRect(px + 2, y + 22, 50, 60 + 120 * rnd(i * 31 + k)); }
        else if (r > 0.45) shade(c, px, y + 20, 54, 200, "rgba(134,160,142,0.4)", "rgba(66,86,76,0.15)");
        if (rnd(i * 17 + k + 3) > 0.72) { c.fillStyle = "#e8dcb4"; c.fillRect(px + 14, y + 70 + 50 * r, 10, 8); }
        if (rnd(i * 13 + k + 9) > 0.55) { c.fillStyle = "rgba(150,140,118,0.55)"; c.fillRect(px + 6, y + 186, 40, 26); }
      }
      c.fillStyle = "#222c28"; c.fillRect(x, y + 226, 512, 30);        // the slab's edge behind the glass
      c.fillStyle = "#56645d"; c.fillRect(x, y + 222, 512, 4); c.fillRect(x, y, 512, 4);
    }
  });
  // a storey of a flat strip, 4 x 2 cells: pale glass full of sky, three panes, an opening light, some blinds
  const stripTex = canvas(1024, 512, (c) => {
    for (let i = 0; i < 8; i++) {
      const x = (i % 4) * 256, y = (i >> 2) * 256;
      shade(c, x, y, 256, 256, "#a9c3cf", "#6f8f9f");
      for (let k = 0; k < 3; k++) {
        const r = rnd(i * 7 + k + 50), px = x + 6 + k * 83;
        if (r > 0.82) { c.fillStyle = "rgba(226,231,228,0.7)"; c.fillRect(px, y + 10, 78, r > 0.93 ? 212 : 80); }
        else if (r < 0.3) shade(c, px, y + 10, 78, 212, "rgba(70,96,108,0.45)", "rgba(48,66,76,0.55)");
      }
      c.fillStyle = "#7d8c92"; c.fillRect(x, y + 226, 256, 30);
      c.fillStyle = "#c9d0cf"; c.fillRect(x, y + 222, 256, 5); c.fillRect(x + 172, y + 150, 84, 4);
    }
  });
  // a storey of an end window, 4 x 2 cells: grey-blue glass in a dark frame, a transom, some blinds
  const winTex = canvas(512, 512, (c) => {
    for (let i = 0; i < 8; i++) {
      const x = (i % 4) * 128, y = (i >> 2) * 256;
      c.fillStyle = "#2b3238"; c.fillRect(x, y, 128, 256);
      shade(c, x + 9, y + 8, 110, 212, "#82a0b0", "#40586a");
      if (rnd(i + 70) > 0.6) { c.fillStyle = "rgba(224,226,220,0.7)"; c.fillRect(x + 9, y + 8, 110, 60 + 90 * rnd(i + 90)); }
      c.fillStyle = "#2b3238"; c.fillRect(x, y + 160, 128, 7); if (i % 2) c.fillRect(x + 60, y, 7, 256);
    }
  });
  // a storey of the end panels, 4 x 2 cells (light, then taupe): fine grain, a joint at the storey, very light mottling
  const panelTex = canvas(512, 512, (c) => {
    for (let i = 0; i < 8; i++) {
      const x = (i % 4) * 128, y = (i >> 2) * 256;
      c.fillStyle = i < 4 ? ["#e0d9c6", "#dcd4c0", "#e3dcca", "#ddd6c2"][i] : ["#c4b395", "#bfae90", "#c8b799", "#c1b092"][i - 4]; c.fillRect(x, y, 128, 256);
      for (let k = 0; k < 40; k++) { c.fillStyle = k % 2 ? "rgba(90,80,60,0.035)" : "rgba(255,255,255,0.05)"; c.fillRect(x + 126 * rnd(i * 41 + k), y, 1 + 3 * rnd(k + i), 256); }
      shade(c, x, y, 128, 40, "rgba(70,64,52,0.10)", "rgba(70,64,52,0)");
      c.fillStyle = "rgba(60,56,48,0.55)"; c.fillRect(x, y, 128, 3); c.fillStyle = "rgba(60,56,48,0.2)"; c.fillRect(x + 63, y, 2, 256);
    }
  });
  // the ground floor's glass, a tile 4 m wide: a warm lobby behind it
  const lobbyTex = canvas(256, 256, (c) => {
    shade(c, 0, 0, 256, 256, "#6d6550", "#3b4144");
    shade(c, 0, 20, 256, 60, "rgba(255,226,166,0.75)", "rgba(255,214,150,0)");
    c.fillStyle = "#6a604e"; c.fillRect(22, 176, 86, 44); c.fillStyle = "#50565a"; c.fillRect(160, 166, 66, 54);
    c.fillStyle = "#2f3437"; c.fillRect(0, 0, 8, 256); c.fillRect(126, 0, 5, 256); c.fillRect(0, 74, 256, 5); c.fillRect(0, 246, 256, 10);
  });
  const louverTex = canvas(64, 64, (c) => {
    c.fillStyle = "#b9b4a8"; c.fillRect(0, 0, 64, 64);
    for (let y = 0; y < 64; y += 16) { c.fillStyle = "#6e6c66"; c.fillRect(0, y, 64, 6); c.fillStyle = "#d3cec2"; c.fillRect(0, y + 6, 64, 3); }
  });
  const speckle = (base, dots, n, seed, size = 3) => canvas(256, 256, (c) => {
    c.fillStyle = base; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < n; i++) { c.fillStyle = dots[i % dots.length]; const s = 1 + size * rnd(i + seed); c.fillRect(256 * rnd(i * 3 + seed), 256 * rnd(i * 5 + seed + 1), s, s); }
  });
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
  const MATS = {
    frame: std({ color: 0xc3c6c1, roughness: 0.6, metalness: 0.1 }),
    dark: std({ color: 0x827a70, roughness: 0.65, metalness: 0.1 }),                // the ends' grid, warm grey
    tan: std({ color: 0xc2b194 }), cream: std({ color: 0xded6c3 }),
    cheek: std({ color: 0x4a524f }),
    mull: std({ color: 0x89958e, roughness: 0.55, metalness: 0.2 }),
    bay: std({ map: bayTex, roughness: 0.3, metalness: 0.15 }),
    strip: std({ map: stripTex, roughness: 0.25, metalness: 0.2 }),
    win: std({ map: winTex, roughness: 0.25, metalness: 0.2 }),
    panel: std({ map: panelTex }),
    guard: std({ color: 0xb4d0d4, roughness: 0.2, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }),
    lobby: std({ map: lobbyTex, roughness: 0.35, emissive: 0xffd9a0, emissiveMap: lobbyTex, emissiveIntensity: 0.25 }),
    light: std({ color: 0xfff1d6, emissive: 0xffe2b0, emissiveIntensity: 0.9 }),
    louver: std({ map: louverTex }),
    beige: std({ color: 0xc2baaa }),
    white: std({ color: 0xe4e3dd }),
    sedum: std({ map: speckle("#8d8a58", ["#a19a63", "#737a48", "#b0a271", "#666b40"], 900, 7, 5), roughness: 1 }),
    paver: std({ map: speckle("#cbc7bb", ["#c0bcb0", "#d5d1c6"], 260, 11, 4) }),
    asphalt: std({ map: speckle("#a5a49e", ["#9a9993", "#b0afa9", "#93928c"], 500, 17) }),
    bed: std({ map: speckle("#8a7355", ["#7a6448", "#6f7a45", "#9b8465", "#5f6d3b"], 900, 23, 5), roughness: 1 }),
    lawn: std({ map: speckle("#7b8a50", ["#6d7d45", "#8b965c", "#96935f"], 900, 29, 4), roughness: 1 }),
    turf: std({ color: 0x66774a, roughness: 1 }),
    conc: std({ map: speckle("#c4c0b6", ["#bab6ac", "#cdc9bf", "#aeaaa0"], 500, 31, 4) }),
    deep: std({ color: 0x34393b, roughness: 0.95 }),
    metal: std({ color: 0xa4a9ab, roughness: 0.5, metalness: 0.3 }),
  };

  // ---- geometry, gathered per material and merged at the end ----
  const acc = {};
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  // a flat polygon (a fan from its first point), wound to face "face"; without uvs, a tile is 4 m
  const poly = (k, pts, uvs, face) => {
    let n = unit(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
    uvs ||= pts.map((p) => (Math.abs(n[1]) > 0.7 ? [p[0] / 4, p[2] / 4] : [(p[0] + p[2]) / 4, p[1] / 4]));
    if (n[0] * face[0] + n[1] * face[1] + n[2] * face[2] < 0) { pts = [...pts].reverse(); uvs = [...uvs].reverse(); n = n.map((v) => -v); }
    const a = acc[k] || (acc[k] = { pos: [], nor: [], uv: [] });
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { a.pos.push(...pts[j]); a.nor.push(...n); a.uv.push(...uvs[j]); }
  };
  // a cell of an atlas, cols x rows, as a quad's uvs (foot left, foot right, top right, top left), a hair inside its edges
  const cell = (i, cols, rows) => {
    const u = (i % cols) / cols, v = 1 - (Math.floor(i / cols) + 1) / rows, e = 0.003;
    return [[u + e, v + e], [u + 1 / cols - e, v + e], [u + 1 / cols - e, v + 1 / rows - e], [u + e, v + 1 / rows - e]];
  };

  // the tower is built square to its own footprint (x along the south face, z south, from its centre), then turned
  const C = CORNERS.map(P);
  const LEN = (Math.hypot(C[1][0] - C[0][0], C[1][1] - C[0][1]) + Math.hypot(C[2][0] - C[3][0], C[2][1] - C[3][1])) / 2;
  const DEP = (Math.hypot(C[3][0] - C[0][0], C[3][1] - C[0][1]) + Math.hypot(C[2][0] - C[1][0], C[2][1] - C[1][1])) / 2;
  const th = Math.atan2(-(C[1][1] - C[0][1]), C[1][0] - C[0][0]), co = Math.cos(th), si = Math.sin(th);
  const tc = [(C[0][0] + C[1][0] + C[2][0] + C[3][0]) / 4, (C[0][1] + C[1][1] + C[2][1] + C[3][1]) / 4];
  const turn = (p) => [p[0] * co + p[2] * si, p[1], -p[0] * si + p[2] * co];
  const tq = (k, pts, uvs, face) => poly(k, pts.map((p) => { const q = turn(p); return [q[0] + tc[0], q[1], q[2] + tc[1]]; }), uvs, turn(face));
  const boxBy = (q) => (k, x0, x1, y0, y1, z0, z1, foot = false) => {
    const v = (x, y, z) => [x, y, z];
    q(k, [v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1)], null, [0, 0, 1]);
    q(k, [v(x1, y0, z0), v(x0, y0, z0), v(x0, y1, z0), v(x1, y1, z0)], null, [0, 0, -1]);
    q(k, [v(x1, y0, z1), v(x1, y0, z0), v(x1, y1, z0), v(x1, y1, z1)], null, [1, 0, 0]);
    q(k, [v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1), v(x0, y1, z0)], null, [-1, 0, 0]);
    q(k, [v(x0, y1, z1), v(x1, y1, z1), v(x1, y1, z0), v(x0, y1, z0)], null, [0, 1, 0]);
    if (foot) q(k, [v(x0, y0, z0), v(x1, y0, z0), v(x1, y0, z1), v(x0, y0, z1)], null, [0, -1, 0]);
  };
  const box = boxBy(tq), gbox = boxBy(poly);                         // square to the tower; square to the compass
  const W2 = LEN / 2, D2 = DEP / 2;
  // each face: a point on it (s along, y up, d out of it). The ends' s runs from the south corner, both of them
  const FACES = {
    s: { O: [-W2, D2], R: [1, 0], N: [0, 1], len: LEN }, n: { O: [W2, -D2], R: [-1, 0], N: [0, -1], len: LEN },
    e: { O: [W2, D2], R: [0, -1], N: [1, 0], len: DEP }, w: { O: [-W2, D2], R: [0, -1], N: [-1, 0], len: DEP },
  };
  const at = (f, s, y, d = 0) => [f.O[0] + f.R[0] * s + f.N[0] * d, y, f.O[1] + f.R[1] * s + f.N[1] * d];
  const out = (f) => [f.N[0], 0, f.N[1]];
  // a quad on a face
  const fq = (k, f, s0, s1, y0, y1, d, uvs) => tq(k, [at(f, s0, y0, d), at(f, s1, y0, d), at(f, s1, y1, d), at(f, s0, y1, d)], uvs, out(f));
  // a bar on a face: any four corners [s, y] in order, from d0 out to d1, without a back
  const bar = (k, f, q, d0, d1) => {
    tq(k, q.map(([s, y]) => at(f, s, y, d1)), null, out(f));
    const ms = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, my = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4]; let ns = b[1] - a[1], ny = a[0] - b[0];
      if (ns * ((a[0] + b[0]) / 2 - ms) + ny * ((a[1] + b[1]) / 2 - my) < 0) { ns = -ns; ny = -ny; }
      tq(k, [at(f, ...a, d0), at(f, ...b, d0), at(f, ...b, d1), at(f, ...a, d1)], null, [f.R[0] * ns, ny, f.R[1] * ns]);
    }
  };
  const rect = (s0, s1, y0, y1) => [[s0, y0], [s1, y0], [s1, y1], [s0, y1]];

  // the rows, from the top down, each with its foot, its top and how far its bays' glass steps back
  const FACADE = ROOF - 0.7, sum = ROWS.reduce((a, r) => a + r[1], 0), fit = (FACADE - BASE) / sum;
  const rows = []; { let y = FACADE; for (const [n, h] of ROWS) { const H = h * fit; rows.push({ n, y0: y - H, y1: y, d: Math.min(MAX_IN, (H - 0.45) * TAN) }); y -= H; } }
  const u = LEN / UNITS, B = u * BAY_SHARE, S = u - B, FW = 0.5, BM = 0.45;    // the frame's posts and beams

  // ---- the south and north faces ----
  let seed = 1;
  for (const f of [FACES.s, FACES.n]) {
    const south = f === FACES.s;
    rows.forEach((r, ri) => {
      const bayFirst = ri % 2 === 0, yT = r.y1 - BM, H = (yT - r.y0) / r.n;
      bar("frame", f, rect(0.03, f.len - 0.03, yT, r.y1), -0.3, 0.1);          // the beam over the row
      for (let i = 0; i < UNITS; i++) {
        const s0 = i * u, sb = bayFirst ? s0 : s0 + S, ss = bayFirst ? s0 + B : s0;
        if (i > 0) bar("frame", f, rect(s0 - FW / 2, s0 + FW / 2, r.y0, yT), -0.3, 0.14);
        const m = bayFirst ? s0 + B : s0 + S; bar("frame", f, rect(m - FW / 2, m + FW / 2, r.y0, yT), -0.3, 0.12);
        // the flat strip, a storey at a time
        for (let k = 0; k < r.n; k++) fq("strip", f, ss, ss + S, r.y0 + k * H, r.y0 + (k + 1) * H, -0.12, cell(Math.floor(8 * rnd(seed++)), 4, 2));
        for (const t of [1 / 3, 2 / 3]) bar("frame", f, rect(ss + S * t - 0.05, ss + S * t + 0.05, r.y0, yT), -0.12, 0);
        // the bay: glass sloping back from the beam to the balcony (flat on the north)
        const inset = south ? r.d : 0.12, dy = (y) => (south ? -inset * (yT - y) / (yT - r.y0) : -inset), sA = sb, sB = sb + B;
        for (let k = 0; k < r.n; k++) {
          const a = r.y0 + k * H, b = a + H;
          tq("bay", [at(f, sA, a, dy(a)), at(f, sB, a, dy(a)), at(f, sB, b, dy(b)), at(f, sA, b, dy(b))], cell(Math.floor(8 * rnd(seed++)), 2, 4), out(f));
        }
        for (let k = 1; k < 9; k++) {                                // its mullions, standing off the glass
          const x = sA + (B * k) / 9, w = 0.05, e = south ? 0.16 : 0.08, p = (s, y, o) => at(f, s, y, dy(y) + o), L0 = r.y0, L1 = yT - (south ? 0.3 : 0);
          tq("mull", [p(x - w, L0, e), p(x + w, L0, e), p(x + w, L1, e), p(x - w, L1, e)], null, out(f));
          for (const g1 of [-1, 1]) tq("mull", [p(x + g1 * w, L0, 0), p(x + g1 * w, L0, e), p(x + g1 * w, L1, e), p(x + g1 * w, L1, 0)], null, [f.R[0] * g1, 0, f.R[1] * g1]);
        }
        if (!south) continue;
        tq("conc", [at(f, sA, r.y0 + 0.02, 0), at(f, sB, r.y0 + 0.02, 0), at(f, sB, r.y0 + 0.02, -inset), at(f, sA, r.y0 + 0.02, -inset)], null, [0, 1, 0]);
        const west = sA < 0.01, east = sB > f.len - 0.01;             // the corner bays are open at the side: a guard there instead of a wall
        for (const [s, g1, open] of [[sA, 1, west], [sB, -1, east]]) {
          if (!open) { tq("cheek", [at(f, s, r.y0, 0), at(f, s, r.y0, -inset), at(f, s, yT, 0)], null, [f.R[0] * g1, 0, f.R[1] * g1]); continue; }
          const yg = r.y0 + 1.1, si2 = s + g1 * 0.06;
          tq("guard", [at(f, si2, r.y0, 0), at(f, si2, r.y0, -inset), at(f, si2, yg, dy(yg)), at(f, si2, yg, 0)], null, [-g1, 0, 0]);
        }
        fq("guard", f, sA, sB, r.y0, r.y0 + 1.06, 0.03);
        bar("metal", f, rect(sA, sB, r.y0 + 1.06, r.y0 + 1.12), 0, 0.07);
      }
      // the corner posts: only beside a strip (a corner bay has none)
      if (!south || !bayFirst) bar("frame", f, rect(0.03, FW, r.y0, yT), -0.3, 0.12);
      if (!south || bayFirst) bar("frame", f, rect(f.len - FW, f.len - 0.03, r.y0, yT), -0.3, 0.12);
    });
  }

  // ---- the ends: a warm grey grid, light (L) and tan (T) panels, windows (w). The grid's posts stand 9.2 and 16.2 m from the
  // south corner; a third marks the corner bay, 3.6 m in on the three-storey rows and 2.6 m on the others. The pattern goes with
  // whether the row is cut back at the corner, so the two ends run a row apart ----
  const EA = 9.2, EB = 16.2, edgeOf = (r) => (r.n === 3 || r.crown ? 3.6 : 2.6);
  const share = (s0, s1, list) => { let s = s0; return list.map(([k, w]) => { const p = [k, s, s + w * (s1 - s0)]; s = p[2]; return p; }); };
  // a row's pieces north of the corner bay, [kind, from, to] in metres from the south corner
  const piecesOf = (cut, E0) => (cut
    ? [["L", E0, EA - 4.4], ["w", EA - 4.4, EA - 2.9], ["T", EA - 2.9, EA - 0.75], ["w", EA - 0.75, EA],
      ...share(EA, EB, [["L", 0.13], ["w", 0.24], ["T", 0.25], ["w", 0.125], ["L", 0.255]]), ...share(EB, DEP, [["L", 0.09], ["w", 0.125], ["T", 0.305], ["w", 0.295], ["L", 0.185]])]
    : [["T", E0, EA - 4.9], ["w", EA - 4.9, EA - 4.2], ["L", EA - 4.2, EA - 1.45], ["w", EA - 1.45, EA],
      ...share(EA, EB, [["T", 0.36], ["w", 0.115], ["L", 0.285], ["w", 0.24]]), ...share(EB, DEP, [["T", 0.215], ["w", 0.13], ["L", 0.315], ["w", 0.265], ["T", 0.075]])]);
  for (const f of [FACES.e, FACES.w]) {
    const isE = f === FACES.e, postsOf = (E0) => [E0, EA, EB, DEP - 0.2];
    const piece = (k0, s0, s1, r, seedAt) => {
      const H = (r.y1 - 0.35 - r.y0) / r.n;
      for (let k = 0; k < r.n; k++) {
        const c = Math.floor(4 * rnd(seedAt)) + (k0 === "T" ? 4 : 0);
        if (k0 === "w") fq("win", f, s0, s1, r.y0 + k * H, r.y0 + (k + 1) * H, -0.14, cell(Math.floor(8 * rnd(seed++)), 4, 2));
        else fq("panel", f, s0, s1, r.y0 + k * H, r.y0 + (k + 1) * H, 0, cell(c, 4, 2));
      }
      if (k0 === "w") for (const [s, g1] of [[s0, 1], [s1, -1]])     // the window's reveals
        tq("dark", [at(f, s, r.y0, 0), at(f, s, r.y0, -0.14), at(f, s, r.y1, -0.14), at(f, s, r.y1, 0)], null, [f.R[0] * g1, 0, f.R[1] * g1]);
    };
    rows.concat([{ n: 1, y0: 0.1, y1: BASE, d: 0, ground: true }]).forEach((r, ri) => {
      const cut = !r.ground && (isE ? ri % 2 === 1 : ri % 2 === 0), yT = r.y1 - 0.35, E0 = edgeOf(r);
      bar("dark", f, rect(cut ? 0.02 : 0, DEP, yT, r.y1), -0.2, 0.1);
      for (const s of postsOf(E0)) bar("dark", f, rect(s - 0.25, s + 0.25, r.y0, yT), -0.2, 0.13);
      if (cut) {                                                     // the corner bay: one panel, cut to its slope, with a broad trim
        const H = (yT - r.y0) / r.n, sl = (y) => (r.d * (r.y1 - BM - Math.min(y, r.y1 - BM))) / (r.y1 - BM - r.y0);
        for (let k = 0; k < r.n; k++) {
          const a = r.y0 + k * H, b = a + H;
          tq("panel", [at(f, sl(a), a), at(f, E0, a), at(f, E0, b), at(f, sl(b), b)], cell(4 + (k % 4), 4, 2), out(f));
        }
        const y = r.y1 - BM, TW = 0.6; bar("dark", f, [[sl(r.y0) + 0.03, r.y0], [sl(r.y0) + TW, r.y0], [TW, y], [0.03, y]], -0.15, 0.08);
      } else {
        bar("dark", f, rect(0, 0.7, r.y0, yT), -0.2, 0.08);
        piece(r.ground ? "L" : "w", 0.7, 2.25, r, ri); piece("T", 2.25, E0, r, ri + 40);
      }
      piecesOf(cut, E0).forEach(([k, s0, s1], j) => { if (s1 - s0 > 0.05) piece(k, s0, s1, r, ri * 31 + j); });
    });
    // the crown at the ends: the panels carry on up a row out from the one below, the windows' places left open
    bar("dark", f, rect(0, DEP, FACADE, ROOF), -0.35, 0.1);
    const crown = piecesOf(isE, 3.6); if (!isE) crown.unshift(["T", 2.25, 3.6]);
    for (const [k, s0, s1] of crown) if (k !== "w" && s1 - s0 > 0.05) {
      const m = k === "L" ? "cream" : "tan";
      bar(m, f, rect(s0 + 0.02, s1 - 0.02, ROOF, TOP - 0.47), -0.3, -0.03);
      tq(m, [at(f, s0 + 0.02, ROOF, -0.3), at(f, s1 - 0.02, ROOF, -0.3), at(f, s1 - 0.02, TOP - 0.47, -0.3), at(f, s0 + 0.02, TOP - 0.47, -0.3)], null, [-f.N[0], 0, -f.N[1]]);
    }
    for (const c of [3.6, EA, EB]) { const x = f.O[0] - f.N[0] * 0.18; box("dark", x - 0.26, x + 0.26, ROOF, TOP - 0.45, D2 - c - 0.25, D2 - c + 0.25); }
  }

  // ---- the crown's long sides: a beam at the roof, posts at the top row's unit and bay lines, the ring ----
  const CB = 0.6;
  for (const f of [FACES.s, FACES.n]) {
    bar("frame", f, rect(0, LEN, FACADE, ROOF), -0.35, 0.1);
    for (let i = 0; i <= UNITS; i++) for (const o of i < UNITS ? [0, S] : [0]) {
      const c = Math.min(Math.max(-W2 + i * u + o, -W2 + CB / 2 + 0.02), W2 - CB / 2 - 0.02), z = f.O[1] - f.N[1] * CB / 2;
      box("frame", c - CB / 2, c + CB / 2, ROOF, TOP - 0.45, z - CB / 2, z + CB / 2);
    }
    const z = f.O[1] - f.N[1] * 0.4; box("frame", -W2 - 0.05, W2 + 0.05, TOP - 0.45, TOP, z - 0.45, z + 0.45, true);
  }
  for (const x of [-W2 + 0.4, W2 - 0.4]) box("frame", x - 0.45, x + 0.45, TOP - 0.46, TOP - 0.01, -D2 + 0.85, D2 - 0.85, true);

  // ---- the roof, off the aerial: pavers round the edge, sedum, walks to the penthouse, its stacks and pads ----
  tq("paver", rect(-W2 + 0.02, W2 - 0.02, -D2 + 0.02, D2 - 0.02).map(([x, z]) => [x, ROOF - 0.05, z]), null, [0, 1, 0]);
  for (const [x0, x1, z0, z1] of [[-26.4, 26.4, 3.8, D2 - 1.4], [-26.4, 26.4, -D2 + 2.2, -3.6], [-26.4, -20.9, -3.6, -0.1], [-26.4, -20.9, 1.0, 3.8], [22.2, 26.4, -3.6, -1.3], [22.2, 26.4, -0.2, 3.8]])
    tq("sedum", [[x0, ROOF + 0.06, z1], [x1, ROOF + 0.06, z1], [x1, ROOF + 0.06, z0], [x0, ROOF + 0.06, z0]], null, [0, 1, 0]);
  const PH = ROOF + 3.6;
  const lv = (x0, x1, y0, y1, z, n) => tq("louver", [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [[0, 0], [(x1 - x0) / 1.6, 0], [(x1 - x0) / 1.6, (y1 - y0) / 1.6], [0, (y1 - y0) / 1.6]], [0, 0, n]);
  box("beige", -5.6, 16, ROOF, PH, -3.6, 3.8); box("white", -5.5, 15.9, PH, PH + 0.12, -3.5, 3.7);
  box("beige", -20.8, -5.6, ROOF, PH + 0.3, -3.4, 3.6); box("white", -20.7, -5.7, PH + 0.3, PH + 0.4, -3.3, 3.5);
  lv(-20.8, -5.6, ROOF + 0.2, PH + 0.3, 3.64, 1); lv(-20.8, -5.6, ROOF + 0.2, PH + 0.3, -3.44, -1);
  box("deep", -19.2, -7, PH + 0.4, PH + 0.5, -2.9, -1.8);
  for (let x = -20.6; x < -5.6; x += 2.45) box("metal", x - 0.06, x + 0.06, ROOF, PH + 0.3, 3.64, 3.76);
  box("beige", 16, 22.1, ROOF, PH - 0.6, -3.4, 3.6); lv(16, 22.1, ROOF + 0.2, PH - 0.6, 3.64, 1); lv(16, 22.1, ROOF + 0.2, PH - 0.6, -3.44, -1);
  tq("louver", [[22.14, ROOF + 0.2, 3.6], [22.14, ROOF + 0.2, -3.4], [22.14, PH - 0.6, -3.4], [22.14, PH - 0.6, 3.6]], [[0, 0], [4.4, 0], [4.4, 1.8], [0, 1.8]], [1, 0, 0]);
  box("beige", 16.5, 21.6, PH - 0.6, PH + 0.1, -2.9, 3.1);
  const cyl = (k, x, z, y0, y1, r, n = 14) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, A = [x + r * Math.cos(a), z + r * Math.sin(a)], Q = [x + r * Math.cos(b), z + r * Math.sin(b)];
      tq(k, [[A[0], y0, A[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [A[0], y1, A[1]]], null, [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]);
      tq(k, [[x, y1, z], [A[0], y1, A[1]], [Q[0], y1, Q[1]]], null, [0, 1, 0]);
    }
  };
  for (const z of [-1.7, 1.2]) { cyl("metal", 18.6, z, PH + 0.1, PH + 0.5, 1.05); cyl("deep", 18.6, z, PH + 0.5, PH + 0.52, 0.85); box("metal", 17.8, 19.4, PH + 0.52, PH + 0.6, z - 0.1, z + 0.1); }
  for (const [x, z] of [[-19, 6.3], [20.9, 5.9]]) { cyl("white", x, z, ROOF, ROOF + 1.6, 0.65); cyl("white", x, z - 1.5, ROOF, ROOF + 0.9, 0.4); }
  for (let i = 0; i < 26; i++) {                                     // the white pads: the anchors' feet and drains
    const e = i < 14, x = e ? (i % 2 ? -23.6 + rnd(i) : 24 + rnd(i) * 0.8) : -15 + (i - 14) * 2.9, z = e ? -5.6 + Math.floor(i / 2) * 1.9 : 6.6 + rnd(i) * 1.6;
    if (Math.abs(x) > W2 - 1.4 || (Math.abs(z - 0.4) < 1.2 && e)) continue;
    box("white", x - 0.25, x + 0.25, ROOF, ROOF + 0.2, z - 0.25, z + 0.25);
  }

  // ---- the ground floor: glass set back behind columns, a lit soffit, the entrance (all assumed but the overhang) ----
  const GZ = D2 - 3.2;
  box("frame", -W2 + 0.02, W2 - 0.02, BASE - 0.45, BASE - 0.03, -D2 + 0.02, D2 - 0.02, true);
  for (const f of [FACES.s, FACES.n]) bar("frame", f, rect(0.03, LEN - 0.03, BASE - 0.75, BASE), -0.3, 0.1);
  const glass = (x0, x1, z, n) => tq("lobby", [[x0, 0.1, z], [x1, 0.1, z], [x1, BASE - 0.45, z], [x0, BASE - 0.45, z]], [[x0 / 4, 0], [x1 / 4, 0], [x1 / 4, 1], [x0 / 4, 1]], [0, 0, n]);
  glass(-W2 + 0.3, W2 - 0.3, GZ, 1); glass(-W2 + 0.3, W2 - 0.3, -D2 + 0.3, -1);
  for (let i = 0; i <= UNITS; i++) { const x = Math.min(Math.max(-W2 + i * u, -W2 + 0.75), W2 - 0.75); box("frame", x - 0.38, x + 0.38, 0.1, BASE - 0.45, D2 - 1.15, D2 - 0.4); }
  for (let x = -W2 + 2; x < W2 - 1; x += 2.9) box("light", x - 0.12, x + 0.12, BASE - 0.5, BASE - 0.44, D2 - 2.1, D2 - 1.86, true);
  // the entrance: a glass vestibule in a dark frame under a thin canopy
  box("lobby", -2.4, 2.4, 0.16, 2.87, GZ, GZ + 1.5); box("dark", -3.4, 3.4, 2.9, 3.12, GZ, GZ + 2.3, true);
  for (const x of [-2.4, -0.8, 0.8, 2.4]) box("dark", x - 0.06, x + 0.06, 0.16, 2.9, GZ + 1.45, GZ + 1.58);
  for (const x of [-2.6, 0, 2.6]) box("light", x - 0.1, x + 0.1, 2.86, 2.91, GZ + 1.8, GZ + 2, true);
  for (const x of [-5.2, 5.2]) { box("deep", x - 0.9, x + 0.9, 0.16, 0.75, GZ + 0.6, GZ + 1.3); }

  // ---- the link and the garage behind, from their footprints ----
  const ringOf = (id) => {
    let pts = RINGS[id].map(P), a = 0;
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
    return a < 0 ? [...pts].reverse() : pts;                         // so (dz, -dx) points out of every edge
  };
  const cap = (k, pts, y) => { for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), [])) poly(k, t.map((j) => [pts[j][0], y, pts[j][1]]), null, [0, 1, 0]); };
  // a box along an edge p-q: from a to b metres along it, d0 to d1 out of it
  const along = (k, p, q, a, b, y0, y1, d0, d1, foot) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), r = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [r[1], -r[0]];
    const w = (s, y, d) => [p[0] + r[0] * s + n[0] * d, y, p[1] + r[1] * s + n[1] * d], N = [n[0], 0, n[1]], Rr = [r[0], 0, r[1]], neg = (v) => v.map((c) => -c);
    poly(k, [w(a, y0, d1), w(b, y0, d1), w(b, y1, d1), w(a, y1, d1)], null, N); poly(k, [w(a, y0, d0), w(b, y0, d0), w(b, y1, d0), w(a, y1, d0)], null, neg(N));
    poly(k, [w(a, y0, d0), w(a, y0, d1), w(a, y1, d1), w(a, y1, d0)], null, neg(Rr)); poly(k, [w(b, y0, d0), w(b, y0, d1), w(b, y1, d1), w(b, y1, d0)], null, Rr);
    poly(k, [w(a, y1, d0), w(b, y1, d0), w(b, y1, d1), w(a, y1, d1)], null, [0, 1, 0]); if (foot) poly(k, [w(a, y0, d0), w(b, y0, d0), w(b, y0, d1), w(a, y0, d1)], null, [0, -1, 0]);
  };
  const DECK = 9.6, GAR = ringOf(1050626220);
  cap("conc", GAR, DECK);
  GAR.forEach((p, i) => {
    const q = GAR[(i + 1) % GAR.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1) return;
    along("deep", p, q, 0.5, l - 0.5, 0, DECK - 0.1, -0.7, -0.45);                           // the dark of the parking levels
    for (let k = 0; k < 4; k++) { const y = k * (DECK / 4); along("conc", p, q, 0, l, y + (k ? -0.35 : 0), y + (k ? 0.85 : 0.6), -0.4, 0, k > 0); }
    along("conc", p, q, 0, l, DECK - 0.35, 10.65, -0.4, 0, true);
    if (l < 6) return;
    const n = Math.max(1, Math.round(l / 8.2));
    for (let j = 0; j <= n; j++) { const c = Math.min(Math.max((j * l) / n, 0.39), l - 0.39); along("frame", p, q, c - 0.35, c + 0.35, 0, 10.5, -0.38, 0.08); }
    for (let s = 1.1; s < l - 1; s += 0.62) if (Math.abs(((s * n) / l) % 1 - 0.5) < 0.43) along("metal", p, q, s - 0.05, s + 0.05, 0.6, DECK - 0.35, -0.3, -0.18);
  });
  const LINK = ringOf(1417211020);
  LINK.forEach((p, i) => {
    const q = LINK[(i + 1) % LINK.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1 || Math.abs(q[0] - p[0]) > l / 2) return;   // (its long sides are against the tower and the garage)
    poly("lobby", [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 3.5, q[1]], [p[0], 3.5, p[1]]], [[0, 0], [l / 4, 0], [l / 4, 1], [0, 1]], [q[1] - p[1], 0, p[0] - q[0]]);
    along("frame", p, q, 0, l, 3.5, 4.2, -0.3, 0.06, true);
  });
  cap("deep", LINK, 3.9);
  {                                                                  // its roof's slanting green bands
    const zs = LINK.map((p) => p[1]), z0 = Math.min(...zs) + 0.5, z1 = Math.max(...zs) - 0.5;
    for (const [a, b, c, d] of [[-12, -3.7, -0.5, -9.4], [5.7, 14.4, 16.6, 8.6]]) poly("turf", [[a, 3.98, z0], [b, 3.98, z0], [c, 3.98, z1], [d, 3.98, z1]], null, [0, 1, 0]);
  }
  {                                                                  // the stair head
    const H = ringOf(1417211021), xs = H.map((p) => p[0]), zs = H.map((p) => p[1]);
    gbox("beige", Math.min(...xs) + 0.45, Math.max(...xs) - 0.45, DECK, 13.4, Math.min(...zs) + 0.45, Math.max(...zs) - 0.45);
    gbox("white", Math.min(...xs) + 0.35, Math.max(...xs) - 0.35, 13.4, 13.6, Math.min(...zs) + 0.35, Math.max(...zs) - 0.35, true);
    gbox("dark", Math.min(...xs) + 1.6, Math.min(...xs) + 2.7, DECK, DECK + 2.2, Math.min(...zs) + 0.38, Math.min(...zs) + 0.45);
  }
  // the deck's stalls, and the yards between the garage and the tower
  const DX = (X) => -34.75 + X / 19.14, DZ = (Y) => -66.75 + Y / 19.14;    // from the aerial's pixels
  const line = (x0, x1, z0, z1) => poly("white", [[x0, DECK + 0.03, z0], [x1, DECK + 0.03, z0], [x1, DECK + 0.03, z1], [x0, DECK + 0.03, z1]], null, [0, 1, 0]);
  for (let X = 222; X < 1050; X += 47.6) line(DX(X), DX(X) + 0.12, DZ(735), DZ(828));
  for (let X = 356; X < 920; X += 47.6) { line(DX(X), DX(X) + 0.12, DZ(505), DZ(605)); line(DX(X), DX(X) + 0.12, DZ(400), DZ(492)); }
  for (let X = 250; X < 1050; X += 47.6) line(DX(X), DX(X) + 0.12, DZ(185), DZ(275));
  for (let Y = 310; Y < 740; Y += 47.6) { line(DX(105), DX(200), DZ(Y), DZ(Y) + 0.12); if (Y < 700) line(DX(1070), DX(1160), DZ(Y), DZ(Y) + 0.12); }
  for (const [x0, x1, kinds] of [[-29, -23.4, 0], [20, 26.2, 1]]) {
    gbox("conc", x0, x1, 0, 0.12, -22.7, -13); gbox("metal", x0, x1, 0.12, 2.4, -13.1, -13);
    const xo = kinds ? x1 : x0; gbox("metal", xo - 0.05, xo + 0.05, 0.12, 2.4, -22.7, -13.1);
    if (!kinds) { gbox("beige", x0 + 1.6, x1 - 1.6, 0.12, 2.9, -21.4, -15); gbox("deep", x0 + 1.9, x1 - 1.9, 2.9, 3, -21, -19); }
    else for (let i = 0; i < 4; i++) gbox("beige", x0 + 0.8 + (i % 2) * 2.7, x0 + 2.8 + (i % 2) * 2.7, 0.12, 1.7, -21.6 + (i >> 1) * 3.6, -19 + (i >> 1) * 3.6);
  }

  // ---- the ground, off the aerial: the drive and its aprons, the island, walks and beds, out to 56th's and Cornell's curbs ----
  const pad = (k, x0, x1, z0, z1, y = 0.14) => gbox(k, x0, x1, -0.3, y, z0, z1);
  pad("paver", -27.6, 27.6, 8.4, 12.6, 0.16);
  pad("asphalt", -25.6, 23, 12.6, 18.9, 0.07); pad("asphalt", -24.9, -15, 18.9, 25, 0.07); pad("asphalt", 14.7, 22.6, 18.9, 25, 0.07);
  pad("bed", -15, 14.7, 18.9, 20.6); pad("paver", -15, 14.7, 20.6, 22.2, 0.15); pad("lawn", -15, 14.7, 22.2, 25);
  pad("bed", -30, -25.6, 12.6, 20.6); pad("bed", -30, -27.9, -12, 12.6); pad("paver", -30, -24.9, 20.6, 22.2, 0.15); pad("bed", -30, -24.9, 22.2, 25);
  pad("bed", 23, 31.3, 12.6, 20.6); pad("bed", 27.9, 31.3, -58.5, 12.6); pad("paver", 22.6, 31.3, 20.6, 22.2, 0.15); pad("lawn", 22.6, 31.3, 22.2, 25);
  pad("paver", 31.3, 33.3, -58.5, 25, 0.15); pad("bed", 33.3, 36.9, -58.5, 9); pad("paver", 33.3, 36.9, 9, 10.6, 0.15); pad("lawn", 33.3, 36.9, 10.6, 25);
  gbox("conc", 23.2, 31.1, 0.14, 0.6, 20.1, 20.5); gbox("conc", 30.7, 31.1, 0.14, 0.6, -10, 20.1);   // a low wall round the corner bed
  gbox("conc", -29.9, -25.8, 0.14, 0.6, 20.1, 20.5);
  for (const x of [-12, -8, -4, 4, 8, 12]) gbox("metal", x - 0.08, x + 0.08, 0.16, 1.05, 12.2, 12.36);                // bollards along the drive

  for (const [k, a] of Object.entries(acc)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(a.pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(a.nor, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(a.uv, 2));
    const m = new THREE.Mesh(geo, MATS[k]);
    m.name = "solstice-" + k; m.castShadow = k !== "guard"; m.receiveShadow = true;
    g.add(m);
  }

  // ---- cars, trees and plants, instanced ----
  const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), COL = new THREE.Color();
  const many = (name, geo, mat, list) => {                           // [x, y, z, sx, sy, sz, turn, color]
    const m = new THREE.InstancedMesh(geo, mat, list.length); m.name = "solstice-" + name; m.castShadow = m.receiveShadow = true;
    list.forEach(([x, y, z, sx, sy, sz, r, c], i) => { M4.compose(new THREE.Vector3(x, y, z), Q4.setFromAxisAngle(UP, r), new THREE.Vector3(sx, sy, sz)); m.setMatrixAt(i, M4); m.setColorAt(i, COL.set(c)); });
    g.add(m);
  };
  const PAINT = ["#1f2326", "#d9dbda", "#8d9396", "#2a3340", "#c9cbc9", "#5c2a2a", "#3d4347", "#e6e6e2"];
  const cars = [];
  for (const X of [290, 383, 430, 521, 570, 655, 755, 808, 893, 946, 998]) cars.push([DX(X), DECK, DZ(780), 0]);
  for (const X of [375, 427, 518, 566, 612, 705, 800, 846, 890]) cars.push([DX(X), DECK, DZ(555), 0]);
  for (const X of [465, 926, 976, 1028]) cars.push([DX(X), DECK, DZ(228), 0]);
  for (const [X, Y] of [[150, 378], [150, 478], [150, 612], [150, 662], [1110, 285], [1112, 490], [1112, 590], [1112, 655]]) cars.push([DX(X), DECK, DZ(Y), Math.PI / 2]);
  cars.push([-11.8, 0.07, 14.2, Math.PI / 2], [2.3, 0.07, 14.2, Math.PI / 2]);
  const unitBox = new THREE.BoxGeometry(1, 1, 1), taper = new THREE.CylinderGeometry(0.5, 0.707, 1, 4, 1); taper.rotateY(Math.PI / 4);
  many("car-body", unitBox, std({ roughness: 0.4, metalness: 0.2 }), cars.map(([x, y, z, r], i) => [x, y + 0.68, z, 1.8, 0.72, 4.5, r, PAINT[Math.floor(8 * rnd(i + 5))]]));
  many("car-cabin", taper, std({ roughness: 0.3, metalness: 0.2 }), cars.map(([x, y, z, r]) => [x, y + 1.3, z, 1.62, 0.54, 2.5, r, "#2b3338"]));
  many("car-wheels", unitBox, std({}), cars.map(([x, y, z, r]) => [x, y + 0.17, z, 1.7, 0.34, 3.4, r, "#17191a"]));

  const leaf = new THREE.IcosahedronGeometry(1, 1); { const p = leaf.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.22 * Math.sin(v.x * 7.1 + v.y * 5.3) * Math.cos(v.z * 6.7); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } const N3 = leaf.attributes.normal; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); N3.setXYZ(i, v.x, v.y, v.z); } }
  const TREES = [[-10.8, 23.5, 6], [-2.6, 23.6, 8], [6.3, 23.6, 8.4], [26.8, 14, 4.2],
    [34.8, -56, 4.6], [34.8, -48.7, 4.4], [34.8, -26.5, 4.8], [34.8, -18.7, 4.4], [34.8, -10.8, 5], [34.8, -1.2, 4.6]];   // [x, z, height]
  const LEAVES = ["#6f8443", "#7c8f4c", "#637a3e", "#879a56"], trunks = [], blobs = [];
  TREES.forEach(([x, z, h], t) => {
    trunks.push([x, 0.1 + h * 0.3, z, 0.05 * h * 0.5, h * 0.62, 0.05 * h * 0.5, t, "#5d5347"]);
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4 + t, r = i ? h * 0.22 * (0.45 + 0.75 * rnd(t * 9 + i)) : 0, s = h * (0.085 + 0.06 * rnd(t * 11 + i));
      blobs.push([x + r * Math.cos(a), h * (0.5 + 0.36 * rnd(t * 13 + i)), z + r * Math.sin(a), s, s * 0.85, s, a, LEAVES[(i + t) % 4]]);
    }
  });
  many("trunks", new THREE.CylinderGeometry(0.7, 1, 1, 7), std({ roughness: 1 }), trunks);
  const leafMat = std({ roughness: 1 });
  many("leaves", leaf, leafMat, blobs);
  const plants = [], BEDS = [[-29.6, -28.3, -11, 12], [-29.6, -26, 13, 19.8], [23.6, 30.4, 13, 19.8], [28.3, 30.4, -57, 12], [33.7, 36.5, -57, 8], [-14.4, 14.2, 19.2, 20.3]];
  BEDS.forEach(([x0, x1, z0, z1], b) => {
    const n = Math.min(60, Math.round((x1 - x0) * (z1 - z0) * 0.55));
    for (let i = 0; i < n; i++) { const s = 0.18 + 0.26 * rnd(b * 97 + i); plants.push([x0 + (x1 - x0) * rnd(b * 53 + i * 3), 0.12 + s * 0.6, z0 + (z1 - z0) * rnd(b * 59 + i * 7 + 2), s, s, s, i, ["#77803f", "#9a8a52", "#66733c", "#a2905e", "#5d6b3a"][i % 5]]); }
  });
  many("plants", new THREE.IcosahedronGeometry(1, 0), leafMat, plants);
  return g;
}
