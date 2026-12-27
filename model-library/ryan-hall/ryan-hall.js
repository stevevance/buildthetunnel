// Patrick G. and Shirley W. Ryan Hall, 2190 Campus Drive, Evanston: Northwestern University's nanofabrication and molecular
// self-assembly building, home of INQUIRE, its quantum institute. A shareable module for the cab-ride films.
//
// Where the numbers come from (sources, licenses and assumptions: ryan-hall.md; the detail list: refs/DETAILS-2026-12-26.md):
//   Measured: the outline (OpenStreetMap way 42703498); every roof height (Cook County 2022 LiDAR, surface model); the north
//     side's windows, bands and entrance (the 2008 photo, its camera solved from the outline and heights); the four glazed bays of the
//     long sides (east: the county's 2016 orthophoto, which leans enough to show that wall; west: the 2011 aerial); the east door's
//     steps, the plaza's walls and walks, the penthouse and roof units (county orthophotos, 2009-2025).
//   Assumed: the glazing pattern and ground floor of the long sides, the east door itself, the reveals' depths, the west areaway's
//     covers, small roof vents, planting, the walls' exact color.
//   Silverman Hall, joined on the south, is a separate building: only the party wall between them is drawn.
//   Triangles and materials: 30,582 and 31.
//
//   import { buildRyanHall, ryanHallSite, RYAN_HALL_CENTRE } from "./ryan-hall.js";
//   scene.add(buildRyanHall({ THREE, origin: [lon, lat] }));
//
// Local metres, x east, z south, y up, from origin ([lon, lat]; the building's own centre by default). y = 0 is the entrance plaza,
// 179.85 m NAVD88. Options: plaza (true) draws the paving, lawn, planting and benches. Needs a DOM (canvas textures).
export const RYAN_HALL_CENTRE = [-87.6745, 42.05692];
export const RYAN_HALL_BBOX = [-87.674860, 42.056605, -87.674130, 42.057310];   // west, south, east, north, with the plaza

const RING = [[-15.34, 33.98], [9.55, 34.51], [9.59, 30.39], [13.75, 30.43], [13.76, 29.38], [14.08, 3.19], [17.17, 3.15], [17.19, 0.4], [17.22, -2.47],
  [11.8, -2.55], [11.84, -7.75], [6.56, -7.74], [6.57, -13.18], [1.25, -13.12], [1.28, -18.63], [-2.8, -18.6], [-2.81, -19.53], [-9.03, -19.56],
  [-9.12, -17.65], [-17.53, -17.56], [-17.76, -3.5], [-29.17, -3.48], [-29.23, -1.04], [-14.67, -0.94]];

const offsetOf = (origin) => [(RYAN_HALL_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - RYAN_HALL_CENTRE[1]) * 111070];

// Ryan Hall's own outline (with the bridge) as a closed ring [x0, z0, x1, z1, ..., x0, z0]; Silverman Hall isn't in it.
export function ryanHallSite(origin = RYAN_HALL_CENTRE) {
  const [ox, oz] = offsetOf(origin);
  return [[...RING, RING[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}

export function buildRyanHall({ THREE, origin = RYAN_HALL_CENTRE, plaza = true } = {}) {
  const root = new THREE.Group(); root.name = "ryan-hall";
  const [ox, oz] = offsetOf(origin); root.position.set(ox, 0, oz);
  let seed = 4217; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

  /* ---- textures and materials ---- */
  const canvasTex = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const TH = 28.8, TW = 8;                                        // the wall texture covers 8 m along by 28.8 m up
  const JOINTS = [1.6, 3.3, 5.15, 6.95, 8.05, 9.77, 11.25, 12.67, 13.95, 15.16, 16.95, 18.1, 20.3, 22.1, 24.6, 26.3];
  const precast = canvasTex(512, 1024, (c, w, h) => {
    c.fillStyle = "#dccbad"; c.fillRect(0, 0, w, h);
    const Y = (y) => h - y / TH * h, edges = [0, ...JOINTS, TH];
    for (let i = 0; i < edges.length - 1; i++) {                   // each course a slightly different batch
      const v = rnd(); c.fillStyle = v < 0.5 ? "rgba(120,96,66," + (0.09 * v) + ")" : "rgba(255,244,222," + (0.14 * (v - 0.5)) + ")";
      c.fillRect(0, Y(edges[i + 1]), w, Y(edges[i]) - Y(edges[i + 1]));
    }
    for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(90,72,50,0.035)" : "rgba(255,246,228,0.045)"; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 26, 1 + rnd() * 14); }
    for (const y of [4.6, 16.95, 19.1, 24.0, 27.7]) for (let i = 0; i < 46; i++) {   // light streaks under the ledges and parapets
      const x = rnd() * w, l = (0.4 + rnd() * 1.5) / TH * h, g = c.createLinearGradient(0, Y(y), 0, Y(y) + l);
      g.addColorStop(0, "rgba(82,68,50,0.055)"); g.addColorStop(1, "rgba(82,68,50,0)"); c.fillStyle = g; c.fillRect(x, Y(y), 2 + rnd() * 9, l);
    }
    const g = c.createLinearGradient(0, Y(0), 0, Y(1.2)); g.addColorStop(0, "rgba(80,68,52,0.3)"); g.addColorStop(1, "rgba(80,68,52,0)"); c.fillStyle = g; c.fillRect(0, Y(1.2), w, h - Y(1.2));
    for (const y of JOINTS) { c.fillStyle = "rgba(96,78,56,0.55)"; c.fillRect(0, Y(y) - 1, w, 1.4); c.fillStyle = "rgba(255,246,226,0.35)"; c.fillRect(0, Y(y) + 0.8, w, 1); }
    c.fillStyle = "rgba(96,78,56,0.4)"; c.fillRect(0, 0, 1.5, h);
  });
  const membrane = canvasTex(512, 512, (c, w, h) => {              // 12 m square of dark roof: seams, ponding marks, foot traffic
    c.fillStyle = "#4c5356"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(20,24,26,0.06)" : "rgba(170,178,176,0.05)"; c.fillRect(rnd() * w, rnd() * h, 4 + rnd() * 40, 2 + rnd() * 26); }
    for (let i = 0; i < 9; i++) { c.strokeStyle = "rgba(180,184,178,0.10)"; c.lineWidth = 2 + rnd() * 3; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 18 + rnd() * 40, 12 + rnd() * 24, rnd() * 3, 0, 7); c.stroke(); }
    c.fillStyle = "rgba(22,26,28,0.55)"; for (let i = 0; i < 6; i++) c.fillRect(i * w / 6, 0, 1.6, h);
    c.fillStyle = "rgba(160,166,164,0.22)"; for (let i = 0; i < 6; i++) c.fillRect(i * w / 6 + 2, 0, 1.2, h);
  });
  const pavers = canvasTex(1024, 1024, (c, w) => {                 // 6 m square; running courses of tan and blue-gray stones
    const tones = ["#c9b995", "#d2c4a2", "#bfb08e", "#cbbfa4", "#c4b08a", "#a9a79c", "#8e9698", "#b8ad95"], rows = 20, r = w / rows;
    c.fillStyle = "#8d836f"; c.fillRect(0, 0, w, w);
    for (let j = 0; j < rows; j++) { let x = 0; while (x < w) { let l = r * (1 + Math.floor(rnd() * 3) * 0.5); if (w - x - l < r) l = w - x; c.fillStyle = tones[Math.floor(rnd() * tones.length)]; c.fillRect(x + 1, j * r + 1, l - 2, r - 2); x += l; } }
    for (let i = 0; i < 900; i++) { c.fillStyle = "rgba(70,62,48,0.05)"; c.fillRect(rnd() * w, rnd() * w, 3 + rnd() * 30, 2 + rnd() * 12); }
  });
  const slabs = canvasTex(512, 512, (c, w) => {                    // 6 m square of concrete walk, scored every 1.5 m
    c.fillStyle = "#bdb7a8"; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 1400; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(80,74,62,0.04)" : "rgba(255,252,240,0.05)"; c.fillRect(rnd() * w, rnd() * w, 4 + rnd() * 40, 3 + rnd() * 30); }
    c.fillStyle = "rgba(84,78,66,0.6)"; for (let i = 0; i < 4; i++) { c.fillRect(i * w / 4, 0, 2, w); c.fillRect(0, i * w / 4, w, 2); }
  });
  const grass = canvasTex(256, 256, (c, w) => {
    c.fillStyle = "#6f8747"; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 3000; i++) { c.fillStyle = ["rgba(60,86,36,0.25)", "rgba(150,170,92,0.2)", "rgba(110,120,60,0.2)"][i % 3]; c.fillRect(rnd() * w, rnd() * w, 1 + rnd() * 3, 2 + rnd() * 6); }
  });
  const nameTex = canvasTex(1024, 96, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = "500 58px 'Gill Sans', 'Gill Sans MT', Optima, Candara, sans-serif";
    c.fillStyle = "#5b5142"; c.fillText("Patrick G. and Shirley W. Ryan Hall", w / 2, h / 2, w - 12);
  });
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o });
  const M = {
    wall: mat(0xffffff, { map: precast }), ledge: mat(0xd6c3a2), coping: mat(0xe2d8c4), soffit: mat(0xbfae90), concrete: mat(0xc4bcab),
    roof: mat(0xffffff, { map: membrane, roughness: 0.95 }), white: mat(0xe9e9e4), plinth: mat(0xd9dad6), tan: mat(0xc39a80),
    glassA: mat(0x78aaa5, { roughness: 0.25, metalness: 0.08 }), glassB: mat(0x6a9b97, { roughness: 0.25, metalness: 0.08 }), glassC: mat(0x90b9b1, { roughness: 0.3, metalness: 0.05 }),
    span: mat(0x567f80, { roughness: 0.35, metalness: 0.05 }), dark: mat(0x2f4a4a, { roughness: 0.3, metalness: 0.05 }),
    mullion: mat(0xdfe5e1, { roughness: 0.5, metalness: 0.1 }), vmull: mat(0x41585a, { roughness: 0.5 }), louvre: mat(0x7e8587, { roughness: 0.6, metalness: 0.2 }),
    steel: mat(0xb9bdbc, { roughness: 0.5, metalness: 0.2 }), black: mat(0x1f2122, { roughness: 0.6 }), slat: mat(0x84796b),
    granite: mat(0x54575a, { roughness: 0.55 }), graniteTop: mat(0x74777a, { roughness: 0.95 }),
    pave: mat(0xffffff, { map: pavers, roughness: 0.92 }), walk: mat(0xffffff, { map: slabs, roughness: 0.95 }), grass: mat(0xffffff, { map: grass, roughness: 1 }), mulch: mat(0x5a4636, { roughness: 1 }),
    bark: mat(0x6d5c49), leaf: mat(0x86a14b, { flatShading: true }), shrub: mat(0x587339, { flatShading: true }), bloom: mat(0xf1ebe6, { flatShading: true }),
    name: mat(0xffffff, { map: nameTex, transparent: true, alphaTest: 0.35 }),
  };

  /* ---- merged geometry, one mesh per material ---- */
  const bins = {}, bin = (m) => (bins[m] ||= { p: [], n: [], u: [] });
  const quad = (m, a, b, c, d, n, uv) => {                         // corners in order round the quad; turned to face n
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const s = (uy * vz - uz * vy) * n[0] + (uz * vx - ux * vz) * n[1] + (ux * vy - uy * vx) * n[2];
    const q = s >= 0 ? [a, b, c, a, c, d] : [a, c, b, a, d, c], B = bin(m);
    for (const p of q) { B.p.push(...p); B.n.push(...n); B.u.push(...(uv ? uv(p) : [0, 0])); }
  };
  // a rectangle on the plane x = c or z = c (ax), facing s, from a0 to a1 along it and y0 to y1
  const at = (ax, c, a, y) => (ax === "x" ? [c, y, a] : [a, y, c]), nor = (ax, s) => (ax === "x" ? [s, 0, 0] : [0, 0, s]);
  const rect = (m, ax, c, s, a0, a1, y0, y1, u0 = Math.min(a0, a1)) => {
    if (Math.abs(a1 - a0) < 1e-4 || y1 - y0 < 1e-4) return;
    quad(m, at(ax, c, a0, y0), at(ax, c, a1, y0), at(ax, c, a1, y1), at(ax, c, a0, y1), nor(ax, s), (p) => [((ax === "x" ? p[2] : p[0]) - u0) / TW, p[1] / TH]);
  };
  const flat = (m, x0, x1, z0, z1, y, up = 1, k = 12) => quad(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [0, up, 0], (p) => [p[0] / k, p[2] / k]);
  // a box; skip leaves out faces: w e n s t(op) b(ottom)
  const box = (m, x0, x1, y0, y1, z0, z1, skip = "") => {
    if (!skip.includes("w")) rect(m, "x", x0, -1, z0, z1, y0, y1); if (!skip.includes("e")) rect(m, "x", x1, 1, z0, z1, y0, y1);
    if (!skip.includes("n")) rect(m, "z", z0, -1, x0, x1, y0, y1); if (!skip.includes("s")) rect(m, "z", z1, 1, x0, x1, y0, y1);
    if (!skip.includes("t")) flat(m, x0, x1, z0, z1, y1, 1); if (!skip.includes("b")) flat(m, x0, x1, z0, z1, y0, -1);
  };
  const cyl = (m, x, z, r, y0, y1, n = 14, r1 = r) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, k = (a + b) / 2, P = (t, q, y) => [x + Math.cos(t) * q, y, z + Math.sin(t) * q];
      quad(m, P(a, r, y0), P(b, r, y0), P(b, r1, y1), P(a, r1, y1), [Math.cos(k), 0, Math.sin(k)]);
      const B = bin(m); for (const p of [[x, y1, z], P(b, r1, y1), P(a, r1, y1)]) { B.p.push(...p); B.n.push(0, 1, 0); B.u.push(0, 0); }
    }
  };
  // a flat polygon [x, z] at height y
  const poly = (m, pts, y, k = 12) => {
    const v = pts.map(([x, z]) => new THREE.Vector2(x, z)), B = bin(m);
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [a, b, c] = t.map((i) => pts[i]), up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]);
      for (const p of up > 0 ? [a, b, c] : [a, c, b]) { B.p.push(p[0], y, p[1]); B.n.push(0, 1, 0); B.u.push(p[0] / k, p[1] / k); }
    }
  };
  // the ring moved in by t (rings here run clockwise seen from above: the north side going east first)
  const inset = (r, t) => r.map((p, i) => {
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], L = (q, s) => { const dx = s[0] - q[0], dz = s[1] - q[1], l = Math.hypot(dx, dz); return [-dz / l, dx / l]; };
    const n1 = L(a, p), n2 = L(p, b), k = 1 + n1[0] * n2[0] + n1[1] * n2[1]; return [p[0] + t * (n1[0] + n2[0]) / k, p[1] + t * (n1[1] + n2[1]) / k];
  });
  // a roof: its surface at y, and a parapet with a pale metal coping up to top, t thick
  const roof = (ring, y, top, m = "roof", t = 0.32) => {
    const inn = inset(ring, t); poly(m, inn, y);
    ring.forEach((p, i) => {
      const j = (i + 1) % ring.length, q = ring[j], a = inn[i], b = inn[j], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), n = [-dz / l, 0, dx / l], o = (r, h) => [r[0] - n[0] * 0.03, h, r[1] - n[2] * 0.03];
      quad("coping", [p[0], top, p[1]], [q[0], top, q[1]], [b[0], top, b[1]], [a[0], top, a[1]], [0, 1, 0]);
      quad("ledge", [a[0], y, a[1]], [b[0], y, b[1]], [b[0], top, b[1]], [a[0], top, a[1]], n);
      quad("coping", o(p, top - 0.14), o(q, top - 0.14), o(q, top + 0.005), o(p, top + 0.005), [-n[0], 0, -n[2]]);
    });
  };

  /* ---- windows ---- */
  const ROWS = [5.15, 5.91, 8.05, 8.89, 9.77, 10.59, 12.67, 13.51, 14.38, 15.16, 17.25];   // mullion heights, from the photo
  const glassFor = () => { const v = rnd(); return v < 0.5 ? "glassA" : v < 0.82 ? "glassB" : "glassC"; };
  // glass on a plane, split at the heights ys and at the upright mullions vs; short rows are spandrels
  const glaze = (ax, c, s, a0, a1, ys, vs = []) => {
    const as = [a0, ...vs, a1];
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < as.length - 1; i++) rect(ys[j + 1] - ys[j] > 1.2 ? glassFor() : "span", ax, c, s, as[i], as[i + 1], ys[j], ys[j + 1]);
    const lo = (d) => Math.min(c, c + s * d), hi = (d) => Math.max(c, c + s * d);
    const bar = (m, p0, p1, y0, y1, d) => (ax === "x" ? box(m, lo(d), hi(d), y0, y1, p0, p1, s > 0 ? "w" : "e") : box(m, p0, p1, y0, y1, lo(d), hi(d), s > 0 ? "n" : "s"));
    for (const v of vs) bar("vmull", v - 0.035, v + 0.035, ys[0] + 0.08, ys.at(-1) - 0.08, 0.05);
    ys.forEach((y, j) => bar("mullion", a0 + 0.07, a1 - 0.07, j === 0 ? y : y - (j === ys.length - 1 ? 0.08 : 0.04), j === 0 ? y + 0.08 : j === ys.length - 1 ? y : y + 0.04, 0.08));
    bar("mullion", a0, a0 + 0.07, ys[0], ys.at(-1), 0.09); bar("mullion", a1 - 0.07, a1, ys[0], ys.at(-1), 0.09);
  };
  // a wall with openings: each hole { a0, a1, y0, y1, ys, vs, d } gets reveals d deep and glazing at the back
  const wall = (ax, c, s, a0, a1, y0, y1, holes = []) => {
    const as = [...new Set([a0, a1, ...holes.flatMap((h) => [h.a0, h.a1])])].sort((p, q) => p - q);
    for (let i = 0; i < as.length - 1; i++) {
      const m = (as[i] + as[i + 1]) / 2, cut = holes.filter((h) => h.a0 < m && h.a1 > m).sort((p, q) => p.y0 - q.y0); let y = y0;
      for (const h of cut) { rect("wall", ax, c, s, as[i], as[i + 1], y, h.y0, a0); y = h.y1; }
      rect("wall", ax, c, s, as[i], as[i + 1], y, y1, a0);
    }
    for (const h of holes) {
      const d = h.d ?? 0.3, b = c - s * d, e = (m, p, q, n) => quad(m, at(ax, c, ...p), at(ax, c, ...q), at(ax, b, ...q), at(ax, b, ...p), n, (r) => [0.3 + (ax === "x" ? r[0] : r[2]) / TW, r[1] / TH]);
      const al = ax === "x" ? [0, 0, 1] : [1, 0, 0], ng = al.map((v) => -v);
      e("wall", [h.a0, h.y0], [h.a0, h.y1], al); e("wall", [h.a1, h.y0], [h.a1, h.y1], ng);
      if (h.y0 > 0) e("ledge", [h.a0, h.y0], [h.a1, h.y0], [0, 1, 0]); e("soffit", [h.a0, h.y1], [h.a1, h.y1], [0, -1, 0]);
      if (h.ys) glaze(ax, b, s, h.a0, h.a1, h.ys, h.vs);
    }
  };
  // the ledge that caps the ground floor: a slightly proud band
  const band = (ax, c, s, a0, a1, y0 = 4.6, y1 = 4.98, d = 0.12) => { const p = Math.min(c - s * 0.02, c + s * d), q = Math.max(c - s * 0.02, c + s * d); return ax === "x" ? box("ledge", p, q, y0, y1, a0, a1) : box("ledge", a0, a1, y0, y1, p, q); };

  const BASE = 4.95, HEAD = 16.95, TOP = 19.3, IN = 0.65, SW = 1.6, SD = 0.4, WX = -14.9, EX = 13.95;
  /* ---- the north bay with the big window, and the four stepped bays ---- */
  wall("z", -19.55, -1, -9.03, -2.81, 0, TOP, [
    { a0: -8.36, a1: -3.86, y0: 5.15, y1: 17.25, ys: ROWS, vs: [-6.11], d: 0.16 },
    { a0: -8.1, a1: -4.17, y0: 0.45, y1: 3.15, ys: [0.45, 2.35, 3.15], vs: [-6.14], d: 0.3 }]);
  band("z", -19.55, -1, -9.15, -2.69);
  wall("x", -2.81, 1, -19.55, -18.6, 0, TOP);
  rect("wall", "x", -9.03, -1, -19.55, -17.6, 0, TOP); rect("wall", "x", -9.03, -1, -17.6, -12.9, BASE - 0.4, TOP);
  const BAYS = [[-2.81, 1.28, -18.6, -13.15], [1.28, 6.57, -13.15, -7.75], [6.57, 11.83, -7.75, -2.5], [11.83, 17.2, -2.5, 3.17]];
  BAYS.forEach(([x0, X, zf, zr], i) => {
    const b0 = i ? x0 - IN : x0, xi = X - IN, xs = xi - SW, zg = zf + SD;
    const door = i === 3 ? [{ a0: -1.6, a1: 2.3, y0: 0.75, y1: 3.4, ys: [0.75, 2.9, 3.4], vs: [-0.6, 0.35, 1.3], d: 0.6 }] : [];
    wall("z", zf, -1, x0, X, 0, BASE); wall("x", X, 1, zf, zr, 0, BASE, door);
    band("z", zf, -1, x0, X + 0.12); band("x", X, 1, zf + 0.02, zr);
    // the middle floors, set in, with the strip at the corner
    rect("wall", "z", zf, -1, b0, xs, BASE, HEAD, x0); rect("wall", "x", xs, 1, zf, zg, BASE, HEAD);
    glaze("z", zg, -1, xs, xi, [...ROWS.slice(0, -1), HEAD], [xs + SW / 2]);
    rect("ledge", "z", zg, -1, xs, xi, BASE, 5.15);
    rect("wall", "x", xi, 1, zg, zr, BASE, HEAD);
    flat("ledge", xs, xi, zf, zg, BASE); flat("ledge", xi, X, zf, zr, BASE); flat("soffit", xs, xi, zf, zg, HEAD, -1); flat("soffit", xi, X, zf, zr, HEAD, -1);
    // the head block
    wall("z", zf, -1, x0, X, HEAD, TOP); wall("x", X, 1, zf, zr, HEAD, TOP);
  });
  wall("z", 3.17, 1, EX, 17.2, 0, BASE); wall("z", 3.17, 1, EX, 17.2 - IN, BASE, HEAD); wall("z", 3.17, 1, EX, 17.2, HEAD, TOP);

  /* ---- the long sides: four wide glazed bays each ---- */
  const three = (a, b) => [a + (b - a) / 3, a + 2 * (b - a) / 3], STARTS = [3.85, 10.55, 17.25, 23.95], GW = 5.65;
  const longSide = (x, s, out, z0, z1, extra = []) => {            // out: how far the ground floor stands proud
    wall("x", x + s * out, s, z0, z1, 0, BASE, STARTS.map((z) => ({ a0: z + 0.5, a1: z + GW - 0.5, y0: 0.9, y1: 3.15, ys: [0.9, 2.35, 3.15], vs: three(z + 0.5, z + GW - 0.5), d: 0.3 })));
    wall("x", x, s, z0, z1, BASE, TOP, [...STARTS.map((z) => ({ a0: z, a1: z + GW, y0: 5.15, y1: 17.25, ys: ROWS, vs: three(z, z + GW), d: 0.4 })), ...extra]);
    band("x", x + s * out, s, z0, z1 - 0.03);
    if (out) flat("ledge", Math.min(x, x + s * out), Math.max(x, x + s * out), z0, z1, BASE);
  };
  longSide(EX, 1, 0.55, 3.17, 30.4);
  rect("wall", "z", 30.4, 1, EX, EX + 0.55, 0, BASE);
  for (const z of STARTS) { box("white", EX, EX + 0.6, 17.27, 17.35, z, z + GW, "w"); for (const k of [0.04, 1.9, 3.75, GW - 0.04]) box("steel", EX, EX + 0.5, 17.18, 17.27, z + k - 0.03, z + k + 0.03, "wt"); }   // the sunshades
  wall("z", 30.4, 1, 9.57, EX, 0, TOP); wall("x", 9.57, 1, 30.4, 34, 0, TOP);
  longSide(WX, -1, 0, -3, 34, [{ a0: 30.6, a1: 31.8, y0: 5.15, y1: 17.25, ys: ROWS, d: 0.35 }]);
  rect("wall", "z", 34, 1, WX, 9.57, 0, TOP);                      // the party wall with Silverman Hall

  /* ---- the main roof ---- */
  roof([[-9.03, -19.55], [-2.81, -19.55], [-2.81, -18.6], [1.28, -18.6], [1.28, -13.15], [6.57, -13.15], [6.57, -7.75], [11.83, -7.75], [11.83, -2.5], [17.2, -2.5], [17.2, 3.17],
    [EX, 3.17], [EX, 30.4], [9.57, 30.4], [9.57, 34], [WX, 34], [WX, -3.5], [-9.03, -3.5]], 18.95, TOP);

  /* ---- the entrance block ---- */
  const E0 = -17.7, EZ = -17.6, R0 = -16.9, R1 = -10.7, RZ = -16.1;
  wall("z", EZ, -1, E0, -9.03, 0, BASE, [{ a0: R0, a1: R1, y0: 0, y1: 2.95, d: 1.5 }]);
  wall("x", E0, -1, EZ, -3, 0, BASE, [{ a0: -15.6, a1: -12.6, y0: 0.9, y1: 2.95, ys: [0.9, 2.35, 2.95], vs: [-14.1] }, { a0: -10.6, a1: -7.6, y0: 0.9, y1: 2.95, ys: [0.9, 2.35, 2.95], vs: [-9.1] }]);
  rect("wall", "z", -3, 1, E0, WX, 0, 7.2);
  band("z", EZ, -1, E0 - 0.12, -9.03); band("x", E0, -1, EZ + 0.02, -3.03);
  roof([[E0, EZ], [-9.03, EZ], [-9.03, -12.9], [-14.6, -12.9], [-14.6, -11.4], [E0, -11.4]], 4.75, 4.99, "roof", 0.28);
  // the glazed wall: a transom at 2.2 m, white-framed double doors near its east end
  const D0 = -12.5, D1 = -10.85, DM = (D0 + D1) / 2;
  for (const [a, b] of [[R0, -15.4], [-15.4, -13.95], [-13.95, D0], [D0, D1], [D1, R1]]) { rect("dark", "z", RZ, -1, a, b, 2.24, 2.95); if (a !== D0) rect(a === -13.95 ? "glassB" : "dark", "z", RZ, -1, a, b, 0.04, 2.24); }
  box("mullion", R0, R1, 2.2, 2.28, RZ - 0.08, RZ, "s"); box("mullion", R0, D0, 0.03, 0.1, RZ - 0.06, RZ, "s");
  for (const x of [-15.4, -13.95]) box("vmull", x - 0.03, x + 0.03, 0.1, 2.95, RZ - 0.05, RZ, "s");
  for (const [a, b] of [[D0, DM - 0.01], [DM + 0.01, D1]]) {
    rect("dark", "z", RZ - 0.03, -1, a, b, 0.04, 2.2);
    for (const [p, q] of [[a, a + 0.1], [b - 0.1, b]]) box("mullion", p, q, 0.04, 2.2, RZ - 0.12, RZ - 0.03, "s");
    for (const [p, q] of [[0.04, 0.3], [1.0, 1.06], [2.1, 2.2]]) box("mullion", a + 0.1, b - 0.1, p, q, RZ - 0.11, RZ - 0.03, "s");
  }
  for (const x of [DM - 0.06, DM + 0.06]) box("black", x - 0.02, x + 0.02, 0.95, 1.3, RZ - 0.17, RZ - 0.12, "s");
  { const w = 3.95, h = w * 96 / 1024, x = -13.85, y = 4.15, B = bin("name");       // the name, readable from the north
    for (const [px, py, u, v] of [[x + w / 2, y - h / 2, 0, 0], [x - w / 2, y - h / 2, 1, 0], [x - w / 2, y + h / 2, 1, 1], [x + w / 2, y - h / 2, 0, 0], [x - w / 2, y + h / 2, 1, 1], [x + w / 2, y + h / 2, 0, 1]]) { B.p.push(px, py, EZ - 0.05); B.n.push(0, 0, -1); B.u.push(u, v); } }

  /* ---- the tower and its shoulder ---- */
  const T0 = -14.6, T1 = -8, TT = 27.9, ST = 24.2;
  const stack = [[5.8, 8.6], [9.72, 13.05], [14.3, 17.6], [18.8, 21.97]].map(([y0, y1]) => ({ a0: -13.3, a1: -10.45, y0, y1, ys: [y0, y0 + 0.5, y1 - 0.55, y1], vs: [-12.75, -11.0], d: 0.4 }));
  wall("z", -12.9, -1, T0, -9.03, 4.6, TT, stack); rect("wall", "z", -12.9, -1, -9.03, T1, 18.9, TT, T0);
  for (const h of stack) box("ledge", h.a0 - 0.12, h.a1 + 0.12, h.y0 - 0.28, h.y0 - 0.01, -13.04, -12.88);
  rect("wall", "x", T1, 1, -12.9, -3, 18.9, TT); rect("wall", "z", -3, 1, T0, T1, 18.9, TT);
  rect("wall", "x", T0, -1, -12.9, -11.4, 4.6, TT); rect("wall", "x", T0, -1, -11.4, -3, ST - 0.4, TT);
  roof([[T0, -12.9], [T1, -12.9], [T1, -3], [T0, -3]], 27.55, TT);
  box("tan", -13.6, -12.4, 27.55, 27.98, -12.2, -11.2, "b");
  // the shoulder: the same head, strip and set-in corner, turned west
  const SZ = -11.4, XI = E0 + 0.55, XS = -15.95, SH = 21.6;
  rect("wall", "z", SZ, -1, XS, T0, 4.6, SH); rect("wall", "x", XS, -1, SZ, SZ + SD, 4.6, SH);
  glaze("z", SZ + SD, -1, XI, XS, [...ROWS, 18.0, 18.8, 19.6, SH]); rect("ledge", "z", SZ + SD, -1, XI, XS, 4.6, 5.15);
  rect("wall", "x", XI, -1, SZ + SD, -3, BASE, SH); flat("ledge", E0, XI, SZ, -3, BASE); flat("ledge", XI, XS, SZ, SZ + SD, BASE);
  flat("soffit", E0, XI, SZ, -3, SH, -1); flat("soffit", XI, XS, SZ, SZ + SD, SH, -1);
  wall("z", SZ, -1, E0, T0, SH, ST); wall("x", E0, -1, SZ, -3, SH, ST); rect("wall", "z", -3, 1, E0, WX, SH, ST); rect("wall", "z", -3, 1, XI, WX, 7.2, SH); rect("wall", "z", -3, 1, WX, T0, 18.9, ST);
  roof([[E0, SZ], [T0, SZ], [T0, -3], [E0, -3]], 23.9, ST);

  /* ---- the bridge west to Cook Hall ---- */
  const BZ0 = -2.98, BZ1 = -0.98, BX = -29.2, BY = 7.2, BT = 11.6;
  for (const [z, s, x1] of [[BZ0, -1, E0], [BZ1, 1, WX]]) {
    rect("ledge", "z", z, s, BX, x1, BY, 7.75); rect("ledge", "z", z, s, BX, x1, 11.05, BT);
    glaze("z", z, s, BX, x1, [7.75, 8.35, 10.3, 11.05], Array.from({ length: 6 }, (_, i) => BX + (x1 - BX) * (i + 1) / 7));
  }
  flat("soffit", BX, WX, BZ0, BZ1, BY, -1); rect("ledge", "x", BX, -1, BZ0, BZ1, BY, BT);
  roof([[BX, BZ0], [WX, BZ0], [WX, BZ1], [BX, BZ1]], 11.4, BT + 0.02, "roof", 0.2);

  /* ---- the penthouse and its roof ---- */
  const PT = 24.3;
  wall("z", -5.4, -1, T1, 8.5, 18.9, PT); wall("x", 8.5, 1, -5.4, 26.3, 18.9, PT); wall("z", 26.3, 1, -10.7, 8.5, 18.9, PT);
  wall("x", -10.7, -1, 4.7, 26.3, 18.9, PT); wall("z", 4.7, 1, -14.3, -10.7, 18.9, PT); wall("x", -14.3, -1, -3, 4.7, 18.9, PT);
  roof([[T1, -5.4], [8.5, -5.4], [8.5, 26.3], [-10.7, 26.3], [-10.7, 4.7], [-14.3, 4.7], [-14.3, -3], [T1, -3]], 24.0, PT);
  rect("louvre", "z", -5.45, -1, -6.0, -4.5, 19.5, 22.6); for (let y = 19.6; y < 22.5; y += 0.22) box("steel", -6.0, -4.5, y, y + 0.05, -5.54, -5.45, "s");
  // the chase between the tower and the penthouse
  box("wall", T1, -6.4, 18.9, 23.3, -11.2, -5.4, "bwst"); roof([[T1, -11.2], [-6.4, -11.2], [-6.4, -5.4], [T1, -5.4]], 23.1, 23.32, "roof", 0.2);
  // two louver wells with gratings
  for (const [x0, x1] of [[-10.1, -2.7], [-0.7, 8.0]]) {
    box("coping", x0, x1, 24.0, 24.36, 12.7, 12.9, "b"); box("coping", x0, x1, 24.0, 24.36, 15.9, 16.1, "b"); box("coping", x0, x0 + 0.2, 24.0, 24.36, 12.9, 15.9, "bns"); box("coping", x1 - 0.2, x1, 24.0, 24.36, 12.9, 15.9, "bns");
    flat("louvre", x0 + 0.2, x1 - 0.2, 12.9, 15.9, 24.12);
    for (let z = 13.05; z < 15.8; z += 0.3) box("steel", x0 + 0.2, x1 - 0.2, 24.13, 24.24, z, z + 0.09, "bew");
    for (let k = 1; k < 5; k++) { const x = x0 + (x1 - x0) * k / 5; box("coping", x - 0.05, x + 0.05, 24.13, 24.3, 12.9, 15.9, "bns"); }
  }
  // the fan plinths, each with two exhaust stacks
  for (const x of [-3.6, 0.8]) {
    box("plinth", x - 1, x + 1, 24.0, 25.3, 6.0, 9.8, "b"); box("coping", x - 1.06, x + 1.06, 25.3, 25.38, 5.94, 9.86);
    for (const z of [7.0, 8.8]) { cyl("white", x, z, 0.62, 25.38, 27.2, 18); cyl("steel", x, z, 0.42, 27.2, 27.75, 14, 0.36); cyl("dark", x, z, 0.3, 27.75, 27.77, 12); }
  }
  // small roof units, vents and pipes: places from the 2025 orthophoto, shapes assumed
  for (const [x, z, w, d, h] of [[-8.9, 0.8, 0.8, 0.7, 0.7], [-7.8, 0.8, 0.6, 0.7, 0.5], [1.6, 20.4, 0.9, 0.9, 0.7], [-5, 23, 0.7, 0.7, 0.6], [-1.4, 23, 0.6, 0.6, 0.5]]) box("plinth", x - w / 2, x + w / 2, 24.0, 24.0 + h, z - d / 2, z + d / 2, "b");
  for (const [x, z, h] of [[0.2, 21.6, 2.2], [-4.2, 22.4, 1.6], [2.6, 21.4, 1.4], [6.6, 24, 0.8], [6, 2, 0.7]]) cyl("steel", x, z, 0.13, 24.0, 24.0 + h, 8);
  for (const [x, z] of [[-6.8, -16.6], [-3.6, -13.2], [-0.5, -16.4], [-0.4, -10.8], [4.9, -10.6], [9.8, -5.2], [10.5, 0.4], [15.8, 0.6], [11.4, 7.5], [11.6, 14], [11.6, 21], [11.5, 27.6], [-12.8, 9], [-12.8, 19]]) { cyl("steel", x, z, 0.16, 18.95, 19.5, 8); box("plinth", x + 0.5, x + 0.9, 18.95, 19.15, z - 0.2, z + 0.2, "b"); }

  /* ---- the link to Silverman Hall: a white-roofed block, open wells and screens each side ---- */
  const LT = 24.1;
  wall("x", -5.5, -1, 26.3, 34, 18.9, LT); wall("x", 3.6, 1, 26.3, 34, 18.9, LT); rect("wall", "z", 34, 1, -11.15, 9.35, TOP, LT);
  roof([[-5.5, 26.3], [3.6, 26.3], [3.6, 34], [-5.5, 34]], 23.85, LT, "white", 0.25);
  for (const [x, w] of [[-11, -5.5], [9.2, 3.6]]) {                // the screens, the end wall, and a beam across each well
    const a = Math.min(x, w) + (x < w ? 0.15 : 0), b = Math.max(x, w) - (x < w ? 0 : 0.15), c0 = x < w ? -11.15 : a, c1 = x < w ? b : 9.35;
    box("wall", x - 0.15, x + 0.15, 18.9, LT, 27, 33.7, "bts"); flat("coping", x - 0.15, x + 0.15, 27, 33.7, LT);
    rect("wall", "z", 33.7, -1, a, b, 18.9, LT); flat("coping", c0, c1, 33.7, 34, LT); rect("wall", "x", x < w ? -11.15 : 9.35, x < w ? -1 : 1, 33.7, 34, 18.9, LT);
    box("coping", a, b, 23.55, 23.95, 30.05, 30.35, "ew"); box("plinth", (a + b) / 2 - 1.2, (a + b) / 2 + 1.2, 18.95, 20.6, 27.4, 29.4, "b");
  }

  /* ---- outside, part of the building: the east door's steps, and the west side's covered areaway ---- */
  box("concrete", 17.2, 18.45, 0, 0.75, -2.1, 2.75, "wb"); for (let k = 0; k < 4; k++) box("concrete", 18.45 + k * 0.42, 18.87 + k * 0.42, 0, 0.6 - k * 0.15, -2.1, 2.75, "wb");
  for (const [a, b] of [[-2.5, -2.1], [2.75, 3.15]]) { box("wall", 17.2, 20.3, 0, 1.0, a, b, "wbt"); flat("coping", 17.2, 20.3, a, b, 1.0); }
  for (const z of [-2.0, 0.3, 2.65]) { box("steel", 18.4, 18.45, 0.75, 1.65, z - 0.025, z + 0.025); box("steel", 20.1, 20.15, 0.05, 0.95, z - 0.025, z + 0.025); quad("steel", [18.4, 1.65, z], [20.15, 0.95, z], [20.15, 0.9, z], [18.4, 1.6, z], [0, 0, 1]); quad("steel", [18.4, 1.65, z], [20.15, 0.95, z], [20.15, 0.9, z], [18.4, 1.6, z], [0, 0, -1]); quad("steel", [18.4, 1.652, z - 0.03], [20.15, 0.952, z - 0.03], [20.15, 0.952, z + 0.03], [18.4, 1.652, z + 0.03], [0, 1, 0]); }
  box("concrete", -18.1, -17.85, 0, 0.45, -0.9, 34, "b");
  { let z = -0.9; for (const [a, b] of [[1.9, 2.7], [8.5, 9.3], [15.1, 15.9], [19.1, 22.1], [29.3, 32.6]]) { flat("concrete", -17.85, WX, z, a, 0.2); flat("dark", -17.85, WX, a, b, 0.06); for (let g = a + 0.1; g < b; g += 0.2) box("louvre", -17.85, WX, 0.1, 0.17, g, g + 0.05, "bew"); z = b; } flat("concrete", -17.85, WX, z, 34, 0.2); }

  /* ---- the plaza ---- */
  const inst = (geo, m, list, name) => {
    const im = new THREE.InstancedMesh(geo, M[m], list.length), o = new THREE.Object3D();
    list.forEach(([x, y, z, sx, sy, sz, ry], i) => { o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(0, ry, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = name; im.castShadow = im.receiveShadow = true; root.add(im);
  };
  if (plaza) {
    // the lawn between the building and the diagonal walk
    poly("grass", [[-12.4, -31.4], [-5.2, -31.4], [-1.6, -29.2], [24.4, -2.5], [17.3, -2.5], [11.93, -2.6], [11.93, -7.85], [6.67, -7.85], [6.67, -13.25], [1.38, -13.25], [1.38, -18.7], [-2.7, -18.7], [-2.7, -19.65], [-9.1, -19.65], [-9.1, -23.6], [-12.4, -23.6]], 0.05, 5);
    poly("pave", [[-14.6, -23.6], [-9.1, -23.6], [-9.1, -17.6], [R1, -17.6], [R1, RZ], [R0, RZ], [R0, -17.6], [-14.6, -17.6]], 0.03, 6);       // the terrace at the doors
    poly("pave", [[-12.4, -42.5], [-0.4, -42.5], [-0.4, -35.6], [-1.6, -29.2], [-5.2, -31.4], [-12.4, -31.4]], 0.03, 6);                       // the plaza
    poly("pave", [[17.3, -2.5], [28.5, -2.5], [28.5, 3.2], [17.3, 3.2]], 0.03, 6);                                                             // the east forecourt
    poly("walk", [[-15.9, -42.5], [-12.4, -42.5], [-12.4, -23.6], [-14.6, -23.6], [-14.6, -17.6], [-17.7, -17.6], [-15.9, -23.6]], 0.03, 6);
    poly("walk", [[-0.4, -35.6], [16.3, -17.9], [28.5, -5.2], [28.5, -2.5], [24.4, -2.5], [-1.6, -29.2]], 0.03, 6);
    // planting beds against the bays and along the walk
    const bed = (pts) => poly("mulch", pts, 0.09, 5);
    bed([[-8.6, -22.9], [-1.6, -22.9], [1.2, -21], [1.2, -18.9], [-2.6, -18.9], [-2.6, -19.85], [-8.6, -19.85]]);
    bed([[1.7, -21.8], [3.4, -21.8], [19.5, -5.3], [17.8, -5.3]]);
    // the dark granite walls, rough on top, with taller end piers
    const gran = (x0, x1, z0, z1, h, skip = "") => { box("granite", x0, x1, 0, h, z0, z1, "b" + skip); box("graniteTop", x0 - 0.03, x1 + 0.03, h, h + 0.09, z0 - 0.03, z1 + 0.03, skip); };
    gran(-11.7, -6.2, -31.75, -31.4, 0.5, "ew"); gran(-12.3, -11.7, -31.85, -31.3, 0.94); gran(-6.2, -5.6, -31.85, -31.3, 0.94);
    gran(-0.35, 0, -41.9, -36.4, 0.5, "ns"); gran(-0.45, 0.1, -42.5, -41.9, 0.94); gran(-0.45, 0.1, -36.4, -35.8, 0.94);
    // benches: slats on black iron frames; turn 1 = seat toward the south (or east), -1 = the north (or west)
    const bench = (cx, cz, L, alongX, turn) => {
      const B = (m, a0, a1, y0, y1, d0, d1) => { const p = Math.min(d0 * turn, d1 * turn), q = Math.max(d0 * turn, d1 * turn); return alongX ? box(m, cx + a0, cx + a1, y0, y1, cz + p, cz + q) : box(m, cx + p, cx + q, y0, y1, cz + a0, cz + a1); };
      for (let k = 0; k < 5; k++) B("slat", -L / 2, L / 2, 0.43, 0.46, -0.13 + k * 0.1, -0.05 + k * 0.1);
      for (let k = 0; k < 4; k++) B("slat", -L / 2, L / 2, 0.52 + k * 0.1, 0.6 + k * 0.1, -0.2 - k * 0.012, -0.17 - k * 0.012);
      for (const a of [-L / 2 + 0.1, 0, L / 2 - 0.1]) { B("black", a - 0.025, a + 0.025, 0.03, 0.43, -0.16, -0.11); B("black", a - 0.025, a + 0.025, 0.03, 0.43, 0.3, 0.35); B("black", a - 0.025, a + 0.025, 0.38, 0.42, -0.11, 0.3); B("black", a - 0.025, a + 0.025, 0.43, 0.94, -0.27, -0.24); }
      for (const a of [-L / 2 - 0.03, L / 2 + 0.03]) { B("black", a - 0.02, a + 0.02, 0.66, 0.7, -0.24, 0.36); B("black", a - 0.02, a + 0.02, 0.03, 0.66, 0.32, 0.36); }
    };
    bench(-10.9, -23.2, 2.2, true, 1); bench(-9.5, -21.4, 1.9, false, -1); bench(21.6, -2.1, 1.8, true, 1); bench(24.2, -2.1, 1.8, true, 1);
    for (const [x, z] of [[-9.45, -23.1], [-9.5, -19.6], [22.6, 2.8]]) { cyl("black", x, z, 0.24, 0.03, 0.85, 14, 0.29); cyl("black", x, z, 0.31, 0.85, 0.9, 14); }
    // trees and shrubs, as clumps of small leaves
    const leaves = [], greens = [], blooms = [];
    const tree = (x, z, h) => {
      cyl("bark", x, z, 0.075, 0, h * 0.42, 7, 0.05);
      for (let k = 0; k < 6; k++) { const t = k / 6 * 6.283 + rnd(), l = h * (0.3 + rnd() * 0.15), y0 = h * (0.24 + k * 0.03), ex = x + Math.cos(t) * h * 0.17, ez = z + Math.sin(t) * h * 0.17, dx = -Math.sin(t) * 0.022, dz = Math.cos(t) * 0.022; for (const s of [1, -1]) quad("bark", [x - dx, y0, z - dz], [x + dx, y0, z + dz], [ex + dx, y0 + l, ez + dz], [ex - dx, y0 + l, ez - dz], [Math.cos(t) * s, 0, Math.sin(t) * s]); }
      for (let k = 0; k < 250; k++) { const v = rnd(), t = rnd() * 6.283, r = h * 0.29 * Math.sin(Math.PI * Math.min(1, 0.16 + v * 0.8)) * Math.sqrt(rnd()), s = 0.06 + rnd() * 0.1; leaves.push([x + Math.cos(t) * r, h * (0.27 + v * 0.7), z + Math.sin(t) * r, s, s * (0.9 + rnd() * 0.7), s, rnd() * 3]); }
    };
    for (const [x, z, h] of [[-7.3, -29.4, 4.3], [-10.9, -29.3, 3.5], [-11, -25.8, 3.6], [-7.4, -25.6, 3.9], [-1.5, -24.9, 3.8], [3, -19.4, 3.7]]) tree(x, z, h);
    const shrub = (x, z, r, flowers) => {
      greens.push([x, r * 0.55, z, r * 0.6, r * 0.62, r * 0.6, rnd() * 3]);
      for (let k = 0; k < 26; k++) { const t = rnd() * 6.283, q = r * Math.sqrt(rnd()) * 0.9, s = r * (0.17 + rnd() * 0.12); greens.push([x + Math.cos(t) * q, 0.12 + (r * 1.15 - q * 0.6) * (0.25 + rnd() * 0.7), z + Math.sin(t) * q, s, s, s, rnd() * 3]); }
      if (flowers) for (let k = 0; k < 16; k++) { const t = rnd() * 6.283, q = r * Math.sqrt(rnd()), s = 0.045 + rnd() * 0.04; blooms.push([x + Math.cos(t) * q, 0.2 + (r * 1.45 - q * 0.75) * (0.55 + rnd() * 0.5), z + Math.sin(t) * q, s, s, s, 0]); }
    };
    for (let i = 0; i < 9; i++) shrub(-7.9 + i * 0.95, -22.0 - rnd() * 0.4, 0.62 + rnd() * 0.2, true);
    for (let i = 0; i < 5; i++) shrub(-7.6 + i * 1.3, -20.7 + rnd() * 0.3, 0.5 + rnd() * 0.15, i % 2 === 0);
    for (let i = 0; i < 13; i++) shrub(3.0 + i * 1.24 + rnd() * 0.3, -21.1 + i * 1.27, 0.55 + rnd() * 0.25, i % 3 !== 1);
    const oct = new THREE.OctahedronGeometry(1, 0);
    inst(oct, "leaf", leaves, "leaves"); inst(oct, "shrub", greens, "shrubs"); inst(oct, "bloom", blooms, "blooms");
  }

  for (const [k, b] of Object.entries(bins)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    const m = new THREE.Mesh(g, M[k]); m.name = k; m.castShadow = k !== "name"; m.receiveShadow = true; root.add(m);
  }
  return root;
}
