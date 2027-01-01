// Canal St and Roosevelt Rd, Chicago: six small buildings on the corner's north side, with their lots, as they stood in 2025:
//   White Palace Grill, 1159 S Canal St (24-hour diner); Bank of America, 430 W Roosevelt Rd (green roof, on Southgate Market's parking deck);
//   BMO, 522 W Roosevelt Rd (drive-through); Midas, 510 W Roosevelt Rd; 500 W Roosevelt Rd (an L of stores round a lot); Staples and Chase, 1130 S Canal St.
// The service alley north of Staples and the canopy over it belong to the-maxwell; the deck and garden round White Palace to southgate-market.
//
// Coordinates: local metres from CANAL_STREET_STORES_CENTRE, x east, z south, y up. y = 0 is Canal St's sidewalk at White Palace Grill, 181.35 m
// NAVD88: on a flat map at 180.8 m, lift the model 0.55 m. The lots fall 0.9 m to Clinton St in the west; the bank's floor is at +3.05.
// MEASURED (2022 LiDAR, 2025 county aerial): every outline (OpenStreetMap's stand 1-1.5 m too far north and are moved here), roof and parapet
//   height, Staples' raised front, the bank's roof, BMO's canopy and fin, awnings (place, height, color), lots, stalls, islands, trees, pole sign.
// FROM CITY RECORDS: which walls carry the BMO, Bank of America, Mattress Firm and Dunkin' signs (sign permits), BMO's sign sizes; the tenants.
// FROM A PHOTO (2006): White Palace's corner: brick base, windows, door, curved sign and panels.
// ASSUMED: the other wall materials, windows and doors, sign heights, small things. Sources and notes: canal-street-stores.md.
// Triangles and materials: canal-street-stores.json.
//
//   scene.add(buildCanalStreetStores({ THREE, origin }));
const C0 = [-87.63955, 41.8677], KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(C0[1]);
export const CANAL_STREET_STORES_CENTRE = C0;
export const CANAL_STREET_STORES_GROUND_NAVD88 = 181.35;
export const CANAL_STREET_STORES_BBOX = [C0[0] - 88 / KX, C0[1] - 36 / KY, C0[0] + 89 / KX, C0[1] + 50 / KY].map((v) => +v.toFixed(6));

// outlines as measured, counterclockwise seen from above (each wall runs left to right as seen from outside)
const PALACE = [[43.9, 32.05], [54.3, 31.75], [53.35, 7.35], [46, 7.3], [44.4, 7.9], [43.55, 9.3]];
const BANK = [[54.75, 31.45], [87.05, 30.9], [65.65, 9.6], [53.75, 9.9]];
const BMO = [[-84.5, 33.45], [-54.1, 33.25], [-54.2, 24.3], [-57.1, 24.35], [-57.2, 19.85], [-68.25, 20], [-68.4, 3.1], [-74.5, 3.2], [-74.25, 20.1], [-84.75, 20.2]];
const MIDAS = [[-37.3, 33.35], [-22.45, 33.05], [-23.05, 4.25], [-37.85, 4.55]];
const STRIP = [[-17.05, 33.1], [-9, 32.9], [-9.7, 7.4], [-9.75, 4.85], [12.05, 4.3], [11.75, -6.95], [-18, -6.25]];
const STAPLES = [[-85.3, -5.05], [-27.3, -6.75], [-27.35, -10.9], [-25.85, -10.95], [-26.85, -46.15], [-66.55, -45.35], [-66.35, -38.05], [-86.25, -37.45]];
const SITE = [[-87, -44.75], [11, -48.01], [13.4, 33.6], [41.6, 33.6], [41.6, 6.8], [43.4, 6.8], [43.4, -1], [54.4, -1], [54.6, 8.6], [64.77, 8.47], [87.05, 30.9], [87.05, 31.6], [54.3, 32.3], [41.6, 33.8], [13.4, 33.8], [-86, 33.9]];
const place = (origin) => { const k = kx(origin[1]), dx = (C0[0] - origin[0]) * k, dz = (origin[1] - C0[1]) * KY; return (r) => r.map(([x, z]) => [+(x * k / KX + dx).toFixed(2), +(z + dz).toFixed(2)]); };
/** One footprint per building, [x, z] metres from origin: White Palace Grill, Bank of America, BMO, Midas, 500 W Roosevelt Rd, Staples. */
export function canalStreetStoresBuildingFootprints(origin = C0) { return [PALACE, BANK, BMO, MIDAS, STRIP, STAPLES].map(place(origin)); }
/** The buildings and their lots, for clearing the city layer's buildings and trees. */
export function canalStreetStoresSite(origin = C0) { return [place(origin)(SITE)]; }

// bare earth, NAVD88 - 180, every 8 m from (-92, -58); its last column leaves out the parking deck's lower level
const GX = -92, GZ = -58, GS = 8, EARTH = [
  [0.59, 0.57, 0.65, 0.83, 1.05, 1.28, 1.46, 1.5, 1.45, 1.4, 1.42, 1.42, 1.42, 1.44, 1.4, 1.5, 1.4, 1.5, 1.5], [0.59, 0.54, 0.57, 0.86, 0.95, 0.91, 0.95, 1.02, 1.01, 0.98, 1.18, 1.3, 1.32, 1.4, 1.36, 1.5, 1.4, 1.5, 1.5],
  [0.5, 0.45, 0.11, -0.07, 0.61, 1, 1.13, 1.1, 1.12, 1, 1.12, 1.24, 1.35, 1.38, 1.35, 1.5, 1.37, 1.43, 1.5], [0.46, 0.49, 0.3, 0.25, 0.49, 0.8, 1, 1.05, 1.05, 0.98, 1.05, 1.06, 1.15, 1.35, 1.32, 1.5, 1.39, 1.35, 1.35],
  [0.44, 0.5, 0.36, 0.34, 0.53, 0.75, 0.92, 1, 1, 0.9, 0.95, 1.01, 1.05, 1.28, 1.31, 1.5, 1.4, 1.35, 1.35], [0.45, 0.55, 0.51, 0.49, 0.59, 0.74, 0.87, 0.95, 0.95, 0.9, 1.05, 1.15, 1.18, 1.26, 1.27, 1.5, 1.4, 1.35, 1.35],
  [0.53, 0.6, 0.6, 0.58, 0.55, 0.6, 0.7, 0.62, 0.7, 0.75, 1.1, 1.2, 1.25, 1.26, 1.25, 1.49, 1.4, 1.38, 1.35], [0.58, 0.57, 0.5, 0.5, 0.44, 0.43, 0.5, 0.45, 0.4, 0.42, 0.95, 1.1, 1.15, 1.22, 1.23, 1.47, 1.35, 1.37, 1.2],
  [0.54, 0.6, 0.45, 0.45, 0.34, 0.3, 0.42, 0.45, 0.43, 0.4, 0.85, 1, 1, 1.18, 1.19, 1.45, 1.36, 1.42, 1.4], [0.49, 0.56, 0.42, 0.44, 0.33, 0.28, 0.41, 0.48, 0.47, 0.44, 0.84, 0.84, 0.9, 1.17, 1.19, 1.44, 1.32, 1.36, 1.4],
  [0.51, 0.54, 0.5, 0.47, 0.48, 0.5, 0.48, 0.52, 0.51, 0.48, 0.85, 0.8, 0.77, 1.09, 1.2, 1.45, 1.31, 1.34, 1.45], [0.51, 0.53, 0.51, 0.5, 0.55, 0.58, 0.55, 0.5, 0.51, 0.55, 0.85, 0.85, 0.87, 1.11, 1.25, 1.47, 1.36, 1.38, 1.65],
  [0.56, 0.47, 0.51, 0.5, 0.48, 0.46, 0.42, 0.4, 0.4, 0.42, 0.5, 0.6, 0.75, 1.09, 1.31, 1.51, 1.47, 1.45, 1.75]];

/** parking: cars and stall lines (the Development Map turns it off). floor: the lowest y the lots may reach; -0.5 keeps them just above
 *  a flat map at 180.8 m once the model is lifted 0.55 m (the lots by Clinton St are really up to 0.4 m lower). */
export function buildCanalStreetStores({ THREE, origin = C0, parking = true, floor = -Infinity } = {}) {
  const root = new THREE.Group(), g = new THREE.Group(); root.name = "canal-street-stores"; root.add(g);
  { const k = kx(origin[1]); g.position.set((C0[0] - origin[0]) * k, 0, (origin[1] - C0[1]) * KY); g.scale.x = k / KX; }
  let seed = 20270101; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  // ---- materials ----
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const tile = (w, h, draw) => { const t = canvas(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const speck = (base, n, a, stain = 0) => tile(512, 512, (c) => { c.fillStyle = base; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < stain; i++) { const x = rnd() * 512, y = rnd() * 512, r = 15 + rnd() * 60, q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(40,38,34,${0.05 + rnd() * 0.1})`); q.addColorStop(1, "rgba(40,38,34,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (let i = 0; i < n; i++) { const v = rnd() < 0.5 ? 0 : 255; c.fillStyle = `rgba(${v},${v},${v},${rnd() * a})`; c.fillRect(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 1 + rnd() * 2); } });
  const brick = (base, joint, bw, bh, vary) => tile(512, 512, (c) => { c.fillStyle = joint; c.fillRect(0, 0, 512, 512); const col = new THREE.Color(), nx = 512 / bw, ny = 512 / bh;
    for (let r = 0; r < ny; r++) for (let k = -1; k < nx; k++) { col.set(base).offsetHSL(0, 0, (rnd() - 0.5) * vary); c.fillStyle = "#" + col.getHexString(); c.fillRect(k * bw + (r % 2 ? bw / 2 : 0) + 1, r * bh + 1, bw - 2, bh - 2); } });
  const M = {}, std = (name, color, o = {}, s = 1) => { M[name] = { s, mat: new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o }) }; M[name].mat.name = name; };
  std("asphalt", 0xffffff, { map: speck("#6f7274", 5000, 0.16, 26) }, 14); std("newAsphalt", 0xffffff, { map: speck("#4b4f50", 5000, 0.12, 10) }, 14);
  std("walk", 0xffffff, { map: tile(512, 512, (c) => { c.fillStyle = "#c9c2b2"; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 16; i++) { c.fillStyle = `rgba(90,80,62,${rnd() * 0.09})`; c.fillRect((i % 4) * 128, (i >> 2) * 128, 128, 128); } c.strokeStyle = "#9f998c"; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.strokeRect(i * 128, -4, 0, 520); c.strokeRect(-4, i * 128, 520, 0); } }) }, 6);
  std("curb", 0xd2cdc0); std("line", 0xe4e3dc, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); std("soil", 0xffffff, { map: speck("#77634c", 6000, 0.25) }, 5);
  std("grass", 0xffffff, { map: speck("#637a3c", 9000, 0.25, 10) }, 7); std("sedum", 0xffffff, { map: speck("#7b9040", 9000, 0.3, 40) }, 8);
  std("white", 0xffffff, { map: speck("#eceae3", 900, 0.05, 9) }, 6); std("roof", 0xffffff, { map: speck("#e6e7e4", 1600, 0.08, 16) }, 16); std("grayRoof", 0xffffff, { map: speck("#b4b5ae", 4000, 0.14, 45) }, 12);
  std("ribbed", 0xffffff, { map: tile(256, 256, (c) => { c.fillStyle = "#a9aba5"; c.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 32) { c.fillStyle = "#8d908b"; c.fillRect(0, y, 256, 9); c.fillStyle = "#bdbfb9"; c.fillRect(0, y + 9, 256, 5); } }) }, 4);
  std("block", 0xffffff, { map: brick("#c8b897", "#a89c84", 64, 32, 0.05) }, 3.2); std("tanBrick", 0xffffff, { map: brick("#b08d68", "#9d927f", 32, 16, 0.08) }, 1.9);
  std("redBrick", 0xffffff, { map: brick("#8d4f3c", "#8f8375", 32, 16, 0.09) }, 1.9); std("paint", 0xffffff, { map: brick("#dedccf", "#cbc8ba", 64, 32, 0.03) }, 3.2);
  std("stone", 0xffffff, { map: brick("#d8d0bd", "#beb5a2", 128, 64, 0.03) }, 4.8); std("conc", 0xffffff, { map: speck("#b5b1a6", 3000, 0.1, 16) }, 6);
  std("glass", 0x425761, { roughness: 0.5, metalness: 0.15 }); std("frame", 0x3b3f42, { roughness: 0.7 }); std("steel", 0xa7abac, { roughness: 0.65, metalness: 0.15 }); std("void", 0x1c1f21);
  std("red", 0xb3262b, { roughness: 0.7 }); std("redAwning", 0xb56052); std("orange", 0xdc8a47); std("teal", 0x4f8f80); std("yellow", 0xe3cc4a, { roughness: 0.7 }); std("blue", 0x1577b8, { roughness: 0.7 });
  std("cedar", 0x8a6a49); std("brown", 0x6b4434, { roughness: 0.7 }); std("tan", 0xcdb48d); std("leaf", 0xffffff, { map: speck("#56743a", 5000, 0.3) }); std("bark", 0x5d5347);
  // one sheet for the signs, clear round the letters
  const SG = { bmo: [0, 0, 575, 200], dunkin: [0, 210, 900, 110], baskin: [0, 330, 900, 110], mattress: [0, 450, 900, 110], boa: [0, 570, 1024, 110], pink: [0, 690, 600, 300] };
  M.sign = { s: 1, mat: new THREE.MeshStandardMaterial({ roughness: 0.7, alphaTest: 0.45, map: canvas(1024, 1024, (c) => { c.clearRect(0, 0, 1024, 1024); c.textBaseline = "middle";
    const txt = (t, x, y, w, px, col, font = "Arial, Helvetica, sans-serif") => { c.font = `900 ${px}px ${font}`; c.fillStyle = col; c.textAlign = "left"; c.fillText(t, x, y, w); };
    c.fillStyle = "#0075be"; c.fillRect(0, 0, 575, 200); txt("BMO", 40, 106, 300, 150, "#ffffff"); c.fillStyle = "#ffffff"; c.beginPath(); c.arc(455, 100, 78, 0, 7); c.fill(); c.fillStyle = "#ed1c24"; c.beginPath(); c.arc(455, 100, 71, 0, 7); c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 15; c.beginPath(); c.moveTo(412, 138); c.lineTo(498, 138); c.moveTo(419, 128); c.lineTo(419, 72); c.lineTo(455, 104); c.lineTo(491, 72); c.lineTo(491, 128); c.stroke();
    const rounded = "'Arial Rounded MT Bold', 'Nunito', Arial, sans-serif"; txt("DUNKIN'", 6, 268, 430, 108, "#f58220", rounded); txt("DONUTS", 462, 268, 430, 108, "#e11383", rounded); txt("baskin", 6, 385, 420, 108, "#e11383", rounded); txt("robbins", 450, 385, 440, 108, "#2660a4", rounded);
    txt("MATTRESSFIRM", 6, 506, 888, 112, "#d8202f"); txt("BANK OF AMERICA", 6, 627, 850, 92, "#0b2265");
    for (let i = 0; i < 3; i++) { c.fillStyle = "#0b2265"; c.fillRect(880 + i * 20, 588 + i * 4, 15, 30); c.fillStyle = "#dc1431"; c.fillRect(880, 634 + i * 16, 125 - i * 12, 9); } c.fillRect(945, 592, 60, 9); c.fillRect(945, 608, 60, 9);
    c.fillStyle = "#f7f4ee"; c.fillRect(0, 690, 600, 300); txt("DUNKIN'", 50, 765, 500, 100, "#f58220", rounded); txt("DONUTS", 50, 850, 500, 90, "#e11383", rounded); txt("baskin robbins", 50, 940, 500, 62, "#e11383", rounded); }) }) };
  M.sign.mat.name = "sign";

  // White Palace's signs: the curved one over the corner door (its arched top follows drumTop below), and the panels beside it
  const drumTop = (u) => 5.0 + 0.42 * Math.sin(Math.PI * u), WP = { drum: [0, 0, 1024, 560], coke: [0, 580, 600, 380], meals: [612, 580, 400, 380] };
  M.palace = { s: 1, mat: new THREE.MeshStandardMaterial({ roughness: 0.6, name: "palace", map: canvas(1024, 1024, (c) => { const navy = "#2b3f9e", red = "#b0202c", sans = "Arial, Helvetica, sans-serif", mid = (t, x, y, w, font, col) => { c.font = font; c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, x, y, w); };
    c.fillStyle = "#eceae2"; c.fillRect(0, 0, 1024, 1024); const yt = (u) => 560 * (5.42 - drumTop(u)) / (5.42 - 2.95);
    c.strokeStyle = navy; c.lineWidth = 20; c.beginPath(); c.moveTo(12, 546); for (let i = 0; i <= 40; i++) c.lineTo(12 + 25 * i, yt(i / 40) + 13); c.lineTo(1012, 546); c.closePath(); c.stroke();
    mid("WHITE PALACE", 512, 142, 860, `900 118px ${sans}`, red); mid("GRILL", 512, 298, 880, "900 218px Georgia, 'Times New Roman', serif", red); mid("OPEN 24 HOURS", 512, 460, 800, `italic 900 98px ${sans}`, navy);
    c.fillStyle = red; c.fillRect(0, 580, 600, 380); mid("DRINK", 180, 650, 160, `700 46px ${sans}`, "#ffffff"); mid("Coca-Cola", 300, 790, 540, "italic 700 170px 'Snell Roundhand', 'Brush Script MT', Georgia, serif", "#ffffff");
    ["BREAKFAST", "LUNCH", "DINNERS"].forEach((t, i) => mid(t, 812, 660 + i * 112, 370, `900 88px ${sans}`, navy)); }) }) };

  // ---- geometry, merged by material ----
  const B = {}, buf = (m) => B[m] || (B[m] = { p: [], n: [], u: [], i: [] });
  const face = (m, pts, n, uv) => { const b = buf(m), k = b.p.length / 3, s = M[m].s; // pts: a convex ring; turned to face n
    pts.forEach((p, j) => { b.p.push(...p); b.n.push(...n); if (uv) b.u.push(...uv[j]); else if (Math.abs(n[1]) > 0.7) b.u.push(p[0] / s, -p[2] / s); else b.u.push((p[0] * n[2] - p[2] * n[0]) / s, p[1] / s); });
    for (let j = 1; j < pts.length - 1; j++) { const a = pts[0], q = pts[j], r = pts[j + 1], e = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], f = [r[0] - a[0], r[1] - a[1], r[2] - a[2]], dot = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2]; if (dot > 0) b.i.push(k, k + j, k + j + 1); else b.i.push(k, k + j + 1, k + j); } };
  const flat = (m, ring, y, up = 1) => { const v = ring.map((p) => new THREE.Vector2(p[0], p[1])); for (const t of THREE.ShapeUtils.triangulateShape(v, [])) face(m, t.map((i) => [ring[i][0], y, ring[i][1]]), [0, up, 0]); };
  const side = (m, P, Q, y0, y1) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = [-(Q[1] - P[1]) / l, 0, (Q[0] - P[0]) / l], a = Array.isArray(y0) ? y0 : [y0, y0], b = Array.isArray(y1) ? y1 : [y1, y1]; face(m, [[P[0], a[0], P[1]], [Q[0], a[1], Q[1]], [Q[0], b[1], Q[1]], [P[0], b[0], P[1]]], n); };
  const prism = (m, ring, y0, y1, top = m) => { ring.forEach((p, i) => side(m, p, ring[(i + 1) % ring.length], y0, y1)); flat(top, ring, y1); };
  // a box centred on (x, z), turned by t
  const box = (m, x, z, w, d, y0, y1, t = 0, top = m) => { const c = Math.cos(t), s = Math.sin(t); prism(m, [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]].map(([a, b]) => [x + a * c - b * s, z + a * s + b * c]), y0, y1, top); };
  // a wall from P to Q, left to right as seen from outside: s along it, d outward
  const wall = (P, Q) => { const len = Math.hypot(Q[0] - P[0], Q[1] - P[1]), t = [(Q[0] - P[0]) / len, (Q[1] - P[1]) / len], n = [-t[1], t[0]], at = (s, d) => [P[0] + t[0] * s + n[0] * d, P[1] + t[1] * s + n[1] * d];
    const w = { len, at, n,
      box: (m, s0, s1, y0, y1, d0 = 0, d1 = 0.1) => { const a = at(s0, d1), b = at(s1, d1), c = at(s1, d0), e = at(s0, d0); side(m, a, b, y0, y1); side(m, b, c, y0, y1); side(m, e, a, y0, y1); flat(m, [a, b, c, e], y1); flat(m, [a, b, c, e], y0, -1); },
      // glass with a frame round it and bars between
      glass: (s0, s1, y0, y1, n1 = 1, rail = 0, fr = "frame") => { w.box("glass", s0, s1, y0, y1, 0, 0.04); const f = 0.07; w.box(fr, s0 - f, s1 + f, y1, y1 + f, 0, 0.1); w.box(fr, s0 - f, s1 + f, y0 - f, y0, 0, 0.12); for (let i = 0; i <= n1; i++) { const s = s0 + (s1 - s0) * i / n1; w.box(fr, s - f / 2, s + f / 2, y0, y1, 0, 0.1); } if (rail) w.box(fr, s0, s1, rail, rail + f, 0, 0.09); },
      door: (s, y, wd = 1.9, h = 2.3, fr = "frame") => { w.box("glass", s, s + wd, y + 0.03, y + h, 0, 0.085); for (const k of wd > 1.3 ? [0, 0.5, 1] : [0, 1]) w.box(fr, s + k * wd - 0.05, s + k * wd + 0.05, y, y + h, 0, 0.13); w.box(fr, s - 0.05, s + wd + 0.05, y + h, y + h + 0.1, 0, 0.13); w.box("steel", s + wd / 2 - 0.16, s + wd / 2 - 0.12, y + 0.9, y + 1.3, 0.06, 0.16); },
      slab: (s, y, wd = 1, h = 2.15, m = "steel") => { w.box(m, s, s + wd, y, y + h, 0, 0.085); w.box("frame", s - 0.06, s + wd + 0.06, y + h, y + h + 0.07, 0, 0.11); },
      awning: (m, s0, s1, y0, y1, out) => { const a = at(s0, 0), b = at(s1, 0), c = at(s1, out), e = at(s0, out), l = Math.hypot(out, y1 - y0), q = [n[0] * (y1 - y0) / l, out / l, n[1] * (y1 - y0) / l]; face(m, [[a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y0, c[1]], [e[0], y0, e[1]]], q); side(m, e, c, y0 - 0.22, y0); flat(m, [a, b, c, e], y0 - 0.01, -1); face(m, [[a[0], y1, a[1]], [a[0], y0, a[1]], [e[0], y0, e[1]]], [-t[0], 0, -t[1]]); face(m, [[b[0], y1, b[1]], [b[0], y0, b[1]], [c[0], y0, c[1]]], [t[0], 0, t[1]]); },
      sign: (k, s0, y0, h, d = 0.16, deep = null) => { const [x, y, ww, hh] = SG[k], wd = h * ww / hh, a = at(s0, d), b = at(s0 + wd, d), u = [x / 1024, (x + ww) / 1024, 1 - (y + hh) / 1024, 1 - y / 1024]; if (deep) w.box(deep, s0, s0 + wd, y0, y0 + h, 0, d - 0.02); face("sign", [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y0 + h, b[1]], [a[0], y0 + h, a[1]]], [n[0], 0, n[1]], [[u[0], u[2]], [u[1], u[2]], [u[1], u[3]], [u[0], u[3]]]); return wd; } };
    return w; };
  // a building's shell: walls with a parapet, coping and a roof sunk behind it
  const inset = (ring, d) => ring.map((p, i) => { const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length], u = (q, r) => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [(r[0] - q[0]) / l, (r[1] - q[1]) / l]; }, e = u(a, p), f = u(p, b), n1 = [e[1], -e[0]], n2 = [f[1], -f[0]], k = 1 + n1[0] * n2[0] + n1[1] * n2[1]; return [p[0] + (n1[0] + n2[0]) * d / k, p[1] + (n1[1] + n2[1]) * d / k]; });
  const shell = (m, ring, y0, roofY, top, { th = 0.3, roof = "roof", cope = "white", skip = [] } = {}) => { const q = inset(ring, th), N = ring.length; ring.forEach((p, i) => { const j = (i + 1) % N; if (!skip.includes(i)) side(m, p, ring[j], y0, top); side(cope, q[j], q[i], roofY, top); flat(cope, [p, ring[j], q[j], q[i]], top); }); flat(roof, q, roofY); };

  // ---- ground: bare earth as triangles, and areas cut to them so layers stay parallel ----
  const Y = (x, z) => { const u = Math.max(0, Math.min(17.999, (x - GX) / GS)), v = Math.max(0, Math.min(11.999, (z - GZ) / GS)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, E = (c, r) => Math.max(floor, EARTH[r][c] + 180 - CANAL_STREET_STORES_GROUND_NAVD88); return a + b <= 1 ? E(i, j) + a * (E(i + 1, j) - E(i, j)) + b * (E(i, j + 1) - E(i, j)) : E(i + 1, j + 1) + (1 - a) * (E(i, j + 1) - E(i + 1, j + 1)) + (1 - b) * (E(i + 1, j) - E(i + 1, j + 1)); };
  const cut = (ring, P, Q) => { const f = (p) => (Q[0] - P[0]) * (p[1] - P[1]) - (Q[1] - P[1]) * (p[0] - P[0]), o = []; ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], a = f(p), b = f(q); if (a >= 0) o.push(p); if ((a > 0 && b < 0) || (a < 0 && b > 0)) { const t = a / (a - b); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };
  const ground = (m, ring, off = 0) => { const tris = THREE.ShapeUtils.triangulateShape(ring.map((p) => new THREE.Vector2(...p)), []).map((t) => t.map((i) => ring[i]));
    for (const t of tris) { const xs = t.map((p) => p[0]), zs = t.map((p) => p[1]); for (let i = Math.max(0, Math.floor((Math.min(...xs) - GX) / GS)); i <= Math.min(18, Math.floor((Math.max(...xs) - GX) / GS)); i++) for (let j = Math.max(0, Math.floor((Math.min(...zs) - GZ) / GS)); j <= Math.min(11, Math.floor((Math.max(...zs) - GZ) / GS)); j++) {
      const x0 = GX + i * GS, z0 = GZ + j * GS, a = [x0, z0], b = [x0 + GS, z0], c = [x0 + GS, z0 + GS], d = [x0, z0 + GS];
      for (const k of [[a, b, d], [b, c, d]]) { let q = t; for (let s = 0; s < 3 && q.length > 2; s++) q = cut(q, k[s], k[(s + 1) % 3]); if (q.length > 2) { const ar = q.reduce((h, p, s) => h + p[0] * q[(s + 1) % q.length][1] - q[(s + 1) % q.length][0] * p[1], 0); if (Math.abs(ar) > 0.002) face(m, q.map((p) => [p[0], Y(...p) + off, p[1]]), [0, 1, 0]); } } } } };
  const ccw = (r) => (r.reduce((h, p, i) => h + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0) > 0 ? [...r].reverse() : r);
  const edge = (m, P, Q, lo, hi) => { const n = Math.max(1, Math.ceil(Math.hypot(Q[0] - P[0], Q[1] - P[1]) / 4)); for (let i = 0; i < n; i++) { const at = (k) => [P[0] + (Q[0] - P[0]) * k / n, P[1] + (Q[1] - P[1]) * k / n], a = at(i), b = at(i + 1); side(m, a, b, [Y(...a) + lo, Y(...b) + lo], [Y(...a) + hi, Y(...b) + hi]); } };
  // a raised area with a curb: island, walk or planter
  const raised = (m, r0, h = 0.14, cw = 0.16) => { const r = ccw(r0), N = r.length; r.forEach((p, i) => edge("curb", p, r[(i + 1) % N], -0.25, h)); if (!cw) return ground(m, r, h); const q = inset(r, cw); r.forEach((p, i) => { const j = (i + 1) % N; ground("curb", [p, r[j], q[j], q[i]], h); }); ground(m, q, h); };
  const lot = (m, r0) => { const r = ccw(r0); ground(m, r); r.forEach((p, i) => edge("curb", p, r[(i + 1) % r.length], -0.45, 0)); };
  const line = (x0, z0, x1, z1, w = 0.11, m = "line") => { const l = Math.hypot(x1 - x0, z1 - z0), a = -(z1 - z0) / l * w / 2, b = (x1 - x0) / l * w / 2; ground(m, [[x0 + a, z0 + b], [x1 + a, z1 + b], [x1 - a, z1 - b], [x0 - a, z0 - b]], 0.03); };
  const hatch = (x0, z0, x1, z1, m = "line") => { for (const [a, b, c, d] of [[x0, z0, x1, z0], [x0, z1, x1, z1]]) line(a, b, c, d, 0.11, m); const n = Math.round(Math.abs(x1 - x0) / 0.9); for (let i = 0; i < n; i++) line(x0 + (x1 - x0) * i / n, z0, x0 + (x1 - x0) * (i + 1) / n, z1, 0.09, m); };
  const arrow = (x, z, t, m = "line") => { const c = Math.cos(t), s = Math.sin(t), P = (a, b) => [x + a * c - b * s, z + a * s + b * c]; ground(m, [P(-1, -0.07), P(0.2, -0.07), P(0.2, 0.07), P(-1, 0.07)], 0.03); ground(m, [P(0.2, -0.32), P(1, 0), P(0.2, 0.32)], 0.03); };
  const trees = [], shrubs = [], cars = [], tree = (x, z, h, y = Y(x, z)) => trees.push([x, y, z, h]), hedge = (x0, z0, x1, z1, r, n, y = null) => { for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, x = x0 + (x1 - x0) * k + (rnd() - 0.5) * r * 0.5, z = z0 + (z1 - z0) * k + (rnd() - 0.5) * r * 0.5; shrubs.push([x, (y ?? Y(x, z) + 0.14) + r * 0.45, z, r * (0.85 + rnd() * 0.3)]); } };
  const car = (x, z, t, p = 1) => { if (parking && rnd() < p) cars.push([x, z, t + (rnd() - 0.5) * 0.05]); };
  // stalls from z0, every step: cars point east-west
  const stalls = (x0, x1, z0, n, step, fill, t, slant = 0) => { if (!parking) return; for (let i = 0; i <= n; i++) { const z = z0 + i * step; line(x0, z, x1, z + slant); if (i < n) car((x0 + x1) / 2, z + step / 2 + slant / 2, t, fill); } };
  const unit = (x, z, w, d, y, h, t = 0) => { box("steel", x, z, w, d, y + 0.15, y + h, t, "white"); box("frame", x, z, w * 0.8, d * 0.8, y, y + 0.15, t); box("void", x + w * 0.12, z, Math.min(w, d) * 0.5, Math.min(w, d) * 0.5, y + h, y + h + 0.05, t); };
  const lamp = (x, z, h = 7) => { const y = Y(x, z); box("conc", x, z, 0.5, 0.5, y - 0.2, y + 0.7); box("frame", x, z, 0.14, 0.14, y + 0.7, y + h); box("frame", x, z, 1.5, 0.3, y + h, y + h + 0.14, 0.4); };

  // ---- White Palace Grill ----
  { const R = 4.07, T = 5.0, S = 4.42, mid = 19.4, f = 0.05;
    // the north half has a rounded northwest corner; the south half is a little lower and has the corner door under the curved sign
    const arc = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 + i / 16); arc.push([46.05 + 2.45 * Math.cos(a), 9.8 + 2.45 * Math.sin(a)]); }
    const north = [[43.72, mid], [53.8, mid], [53.35, 7.35], ...arc.reverse()], south = [[47.2, 31.93], [54.28, 31.75], [53.8, mid], [43.72, mid], [43.9, 28.6], [44.5, 29.85], [46, 31.35]];
    shell("white", north, -0.5, R, T, { skip: [0] }); shell("white", south, -0.5, R - 0.1, S, { skip: [2] }); side("white", [43.72, mid], [53.8, mid], R - 0.1, T);
    const wn = wall([53.35, 7.35], [46.05, 7.35]), ww = wall([43.6, 9.8], [43.72, mid]), ws = wall([43.72, mid], [43.9, 28.4]), wr = wall([47.5, 31.92], [54.28, 31.75]);
    const corner = []; for (let i = 0; i < 8; i++) corner.push(wall(arc[i], arc[i + 1]));
    // brick to the sills, a stone sill, windows, a brown band and white panels above, as at the corner in the 2006 photo
    const base = (w, a, b, top, gap = [a, a]) => { w.box("brown", a, b, 2.68, 2.95, 0, 0.12); w.box("red", a, b, top - 0.16, top - 0.06, 0, 0.05); for (const [p, q] of [[a, gap[0]], [gap[1], b]]) if (q - p > 0.05) { w.box("redBrick", p, q, -0.45, 0.84, 0, 0.1); w.box("stone", p, q, 0.84, 0.95, 0, 0.16); } };
    for (const w of corner) { base(w, 0, w.len, T); w.box("glass", 0.02, w.len - 0.02, 0.98, 2.6, 0, 0.03); w.box("steel", 0, w.len, 0.95, 0.98, 0, 0.1); w.box("steel", 0, w.len, 2.6, 2.68, 0, 0.1); w.box("steel", -0.03, 0.03, 0.98, 2.6, 0, 0.08); }
    base(wn, 0, wn.len, T, [1.1, 2.3]); base(ww, 0, ww.len, T, [3.8, 5.9]); base(ws, 0, ws.len + 0.25, S); base(wr, -0.34, wr.len, S, [4.9, 6.1]);
    ww.glass(0.3, 3.3, 0.98, 2.6, 3, 0, "steel"); ww.door(3.9, f, 1.9, 2.4, "steel"); ww.glass(6.3, 9.2, 0.98, 2.6, 3, 0, "steel"); ws.glass(0.5, 8.4, 0.98, 2.6, 7, 0, "steel"); wr.glass(0.4, 4.2, 0.98, 2.6, 3, 0, "steel"); wr.slab(5, 0.35, 1, 2.1); wn.glass(4.6, 7, 0.98, 2.6, 2, 0, "steel"); wn.slab(1.2, 0.1); wn.box("steel", 2.8, 3.6, 2, 2.6, 0, 0.35);
    ww.box("steel", 3.5, 6.2, 2.9, 3.02, 0, 0.9); for (const s of [1.2, 7.8]) ww.box("steel", s, s + 0.16, 3.1, 3.4, 0, 0.3);
    { const y = wall([43.5, 7.1], [43.5, 10.6]); y.awning("yellow", 0, 3.5, 2.78, 3.35, 1.15); y.box("yellow", 0, 2.4, 2.78, 3.35, -0.9, 0); }    // the yellow bar over the walk at the northwest corner
    // the corner door, and over it the curved sign on the front of a round drum (the circle the LiDAR and aerial show)
    const cx = 45.6, cz = 30.25, r = 1.78, ring = (q, n = 24) => Array.from({ length: n }, (_, i) => { const a = -i / n * 2 * Math.PI; return [cx + q * Math.cos(a), cz + q * Math.sin(a)]; });
    const cd = wall([44.5, 29.85], [46, 31.35]); cd.door(0.72, 0.03, 1, 2.2, "steel"); cd.glass(0.72, 1.72, 2.34, 2.6, 1, 0, "steel"); cd.glass(0.1, 0.6, 0.98, 2.6, 1, 0, "steel"); base(cd, 0, cd.len, S, [0.64, 1.8]);
    for (const w of [wall([43.9, 28.6], [44.5, 29.85]), wall([46, 31.35], [47.2, 31.93])]) { base(w, -0.05, w.len + 0.05, S); w.glass(0.12, w.len - 0.12, 0.98, 2.6, 1, 0, "steel"); }
    prism("brown", ring(r - 0.06), 2.72, 2.95); prism("white", ring(r - 0.1), 2.95, 4.72, "tan");
    { const n = 16, a0 = Math.PI * 1.16, a1 = Math.PI * 0.34, [x, y, ww2, hh] = WP.drum, P = (u, q) => { const a = a0 + (a1 - a0) * u; return [cx + q * Math.cos(a), cz + q * Math.sin(a)]; };
      for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, A = P(u, r), C = P(v, r), D = P(u, r - 0.12), E = P(v, r - 0.12), m = a0 + (a1 - a0) * (u + v) / 2, o = [Math.cos(m), 0, Math.sin(m)], tv = (h) => 1 - (y + hh * (5.42 - h) / 2.47) / 1024, tu = (k) => (x + ww2 * k) / 1024;
        face("palace", [[A[0], 2.95, A[1]], [C[0], 2.95, C[1]], [C[0], drumTop(v), C[1]], [A[0], drumTop(u), A[1]]], o, [[tu(u), tv(2.95)], [tu(v), tv(2.95)], [tu(v), tv(drumTop(v))], [tu(u), tv(drumTop(u))]]);
        face("steel", [[D[0], 2.95, D[1]], [E[0], 2.95, E[1]], [E[0], drumTop(v), E[1]], [D[0], drumTop(u), D[1]]], [-o[0], 0, -o[2]]); face("steel", [[A[0], drumTop(u), A[1]], [C[0], drumTop(v), C[1]], [E[0], drumTop(v), E[1]], [D[0], drumTop(u), D[1]]], [0, 1, 0]); }
      for (const u of [0, 1]) { const A = P(u, r), D = P(u, r - 0.12), a = (u ? a1 : a0) + (u ? -1 : 1) * Math.PI / 2; face("steel", [[A[0], 2.95, A[1]], [D[0], 2.95, D[1]], [D[0], 5, D[1]], [A[0], 5, A[1]]], [Math.cos(a), 0, Math.sin(a)]); } }
    // the panels beside it: Coca-Cola on both streets, the meals on Canal St
    const panel = (w, k, s0, wd) => { const [x, y, a, h] = WP[k], y0 = 2.98, y1 = 4.24, d = 0.14, A = w.at(s0, d), C = w.at(s0 + wd, d), u = [x / 1024, (x + a) / 1024], v = [1 - (y + h) / 1024, 1 - y / 1024]; w.box("steel", s0 - 0.04, s0 + wd + 0.04, y0 - 0.02, y1 + 0.02, 0, d - 0.02); face("palace", [[A[0], y0, A[1]], [C[0], y0, C[1]], [C[0], y1, C[1]], [A[0], y1, A[1]]], [w.n[0], 0, w.n[1]], [[u[0], v[0]], [u[1], v[0]], [u[1], v[1]], [u[0], v[1]]]); };
    panel(ws, "coke", 6.95, 2); panel(ws, "meals", 5.5, 1.35); panel(wr, "coke", 0.2, 2);
    // roofs: the gray patched half, kitchen fans and ducts
    flat("grayRoof", [[44.9, 27.2], [53.4, 27.2], [53.2, 20], [44.7, 20]], R - 0.04); unit(50.4, 10.3, 2.3, 1.5, R, 1.25); unit(52, 12.2, 1.1, 2, R, 1.1); box("steel", 48.1, 12.6, 1.1, 3.6, R + 0.2, R + 0.75); box("steel", 49.7, 12.9, 2.6, 0.3, R + 0.3, R + 0.6); unit(51.5, 16.6, 1, 3.6, R, 1.25); unit(46, 22.8, 1.2, 2.6, R - 0.1, 1); unit(52.5, 28, 1.3, 1.8, R - 0.1, 1.1); for (const [x, z] of [[52.6, 20.7], [52.6, 24], [45.5, 18.6], [50.3, 18.6], [48, 17]]) { box("steel", x, z, 0.5, 0.5, R - 0.1, R + 0.5); box("white", x, z, 0.7, 0.7, R + 0.5, R + 0.62); }
    // the yard north of it: shed, masonry trash enclosure with a cedar gate (2007 and 2012 permits)
    raised("walk", [[43.6, -0.9], [54.3, -0.9], [54.55, 7.3], [43.5, 7.3]], 0.1, 0); const y = 0.1;
    prism("paint", [[47.9, 4.6], [53.2, 4.55], [53.1, 1.75], [47.85, 1.85]], y - 0.3, 2.85, "roof"); for (const x of [49.3, 51.6]) box("steel", x, 3.1, 0.9, 0.8, 2.85, 3.05);
    for (const [a, b] of [[[43.9, 4.6], [47.9, 4.6]], [[47.85, 1.85], [43.85, 1.95]]]) wall(a, b).box("paint", 0, 4, y - 0.3, 1.9, -0.2, 0); const gate = wall([43.87, 1.95], [43.9, 4.6]); for (let s = 0.05; s < 2.5; s += 0.2) gate.box("cedar", s, s + 0.17, y + 0.1, 1.85, -0.1, 0); box("frame", 45.6, 3.3, 1.6, 1.2, y, 1.35); for (const x of [45, 46.2, 51.5, 52.6]) box("frame", x, 5.8, 0.7, 0.7, y, 1.15); wall([54.3, 7.3], [54.3, -0.9]).box("frame", 0, 8.2, 1.65, 1.72, -0.05, 0); for (let z = -0.8; z < 7.3; z += 1.6) box("frame", 54.27, z, 0.06, 0.06, 0, 1.75);
  }

  // ---- Bank of America: one storey at the parking deck's level, on a base that meets Roosevelt Rd's climbing sidewalk ----
  { const F = 3.05, R = 8.85, T = 9.2, walkY = (x) => 0.45 + (x - 54) * 0.035; shell("stone", BANK, -0.6, R, T, { roof: "roof", cope: "walk", skip: [0] });
    const s = wall(BANK[0], BANK[1]), ne = wall(BANK[1], BANK[2]), n = wall(BANK[2], BANK[3]), w = wall(BANK[3], BANK[0]);
    side("stone", BANK[0], BANK[1], F - 0.35, T); side("conc", BANK[0], BANK[1], -0.6, F - 0.35);
    s.box("walk", 0, s.len, F - 0.35, F - 0.1, 0, 0.14); s.box("walk", 0, s.len, T - 0.45, T, 0, 0.2); for (let k = 0; k < 5; k++) { const a = 1 + k * 6.1; s.glass(a, a + 4.6, F + 0.35, F + 4.1, 3, F + 2.9); s.box("tanBrick", a, a + 4.6, walkY(54 + a + 4.6) + 0.55, F - 0.55, 0, 0.05); }
    ne.box("walk", 0, ne.len, T - 0.45, T, 0, 0.14); for (const [a, b, k] of [[2.6, 7.4, 3], [8.4, 13.2, 3], [19.4, 23.6, 3], [24.6, 28.6, 3]]) ne.glass(a, b, F + 0.35, F + 4.1, k, F + 2.9); ne.glass(14.2, 18.4, F + 2.75, F + 4.1, 3); ne.door(14.3, F, 1.9, 2.5); ne.door(16.4, F, 1.9, 2.5); ne.box("steel", 11.6, 29.2, F + 4.35, F + 4.6, 0, 1.25); for (const q of [13.7, 18.8, 24.1, 28.9]) ne.box("steel", q, q + 0.12, F, F + 4.35, 1, 1.12);
    n.box("walk", 0, n.len, T - 0.45, T, 0, 0.14); n.glass(1.2, 5.6, F + 0.35, F + 4.1, 3, F + 2.9); n.slab(8.3, F, 1, 2.2); w.box("walk", 0, w.len, T - 0.45, T, 0, 0.14);
    s.sign("boa", 11.6, F + 4.55, 0.85, 0.2); ne.sign("boa", 18.6, F + 4.72, 0.85, 0.2); n.sign("boa", 1.3, F + 4.55, 0.72, 0.2); w.sign("boa", 6.5, F + 3.9, 0.85, 0.12);
    // a strip of deck out to the edge southgate-market draws
    prism("conc", [[65.65, 9.6], [64.77, 8.47], [55.71, 8.66], [53.75, 9.9]], F - 0.4, F - 0.05);
    // green roof with paver strips, boxes stepping along the slanted wall, and the raised V over the street front
    const pave = R + 0.09, bed = (r) => { const q = ccw(r); q.forEach((p, i) => side("sedum", p, q[(i + 1) % q.length], R, pave)); flat("sedum", q, pave); };
    bed([[54.7, 11], [58.4, 11], [58.4, 13], [54.7, 13.2]]); bed([[55, 15.4], [58.4, 15.4], [58.6, 30.3], [55.3, 30.3]]); bed([[60.2, 11], [62.3, 11], [60.6, 13.6], [60.1, 13.6]]); bed([[59.3, 14.4], [63.5, 14.4], [64.2, 19.6], [65.6, 20.9], [70.6, 20.9], [69.8, 24.2], [72.5, 25.8], [68.6, 30.2], [59.5, 30.3]]); bed([[76, 22.8], [78.4, 25.1], [76.4, 26], [74.8, 24.5]]); bed([[72.6, 29.8], [74, 27.4], [76.4, 29.6]]); bed([[78.6, 30.3], [78.2, 28.3], [80, 26.9], [83, 30]]);
    for (const [x, z, a] of [[62.9, 11.9, 1.9], [65.3, 14.6, 2.1], [68.3, 17.2, 2.1], [70.8, 19.5, 2.3], [74.3, 21.8, 1.7]]) { box("walk", x, z, a + 0.7, a + 0.7, R, R + 0.5, 0.78); box("steel", x, z, a, a, R + 0.5, R + 1.15, 0.78, "white"); }
    for (const [a, b] of [[[68.9, 30.6], [73.9, 25.4]], [[73.9, 25.4], [77.6, 28.6]], [[77.6, 28.6], [77.7, 30.8]], [[65.7, 21.2], [69.8, 21.2]], [[62.9, 15.4], [62.9, 18.4]]]) { const k = Math.hypot(b[0] - a[0], b[1] - a[1]), h = a[1] > 24 ? 1.55 : 0.6; wall(a, b).box("walk", 0, k, R, R + h, -0.18, 0.18); }
    unit(64, 27.5, 1.1, 1.1, R, 0.8); unit(57.9, 28.8, 1, 1, R, 0.7);
  }

  // ---- BMO ----
  { const F = -0.8, R = 3.55, T = 3.82, main = [BMO[0], [-57.15, 33.27], BMO[4], BMO[9]], ent = [[-57.15, 33.27], BMO[1], BMO[2], BMO[3]];
    shell("tanBrick", main, -1.3, R, T, { roof: "ribbed", cope: "white" }); shell("tanBrick", ent, -1.3, R + 0.02, T + 0.1, { roof: "ribbed", cope: "white", skip: [3] });
    const s = wall(BMO[0], BMO[1]), e = wall(BMO[1], BMO[2]), n = wall(BMO[4], BMO[9]), w = wall(BMO[9], BMO[0]), e2 = wall(BMO[3], BMO[4]);
    for (const q of [s, e, n, w, e2]) { q.box("white", 0, q.len, T - 0.62, T + 0.02, 0, 0.16); q.box("blue", 0, q.len, T - 0.8, T - 0.66, 0, 0.12); q.box("stone", 0, q.len, F - 0.5, F + 0.55, 0, 0.07); }
    for (const a of [1.2, 6.2, 11.2, 20.2]) s.glass(a, a + 3.8, F + 0.75, F + 3, 3, F + 2.3); s.glass(24.8, 30, F + 0.12, F + 3, 4, F + 2.3); e.glass(0.4, 4.2, F + 0.12, F + 3, 3, F + 2.3); e.door(5, F, 1.9, 2.3); w.glass(1.2, 5, F + 0.75, F + 3, 3, F + 2.3); w.glass(8.4, 12.2, F + 0.75, F + 3, 3, F + 2.3); n.glass(12.3, 15.6, F + 0.95, F + 2.5, 2); n.slab(3, F); e2.slab(1.5, F);
    prism("stone", [[-68.15, 34], [-65.65, 33.97], [-65.75, 27.7], [-68.25, 27.75]], -1.2, 6.95, "white"); const fin = wall([-68.15, 34], [-65.65, 33.97]); fin.box("blue", 0, 2.5, 6.3, 6.5, 0, 0.04);
    // drive-through canopy
    prism("white", [[-74.25, 20.1], [-68.25, 20], [-68.4, 3.1], [-74.5, 3.2]], R - 0.75, R + 0.1, "white"); flat("ribbed", [[-74, 19.9], [-68.5, 19.8], [-68.65, 3.4], [-74.25, 3.45]], R + 0.13);
    for (const [p, q] of [[[-74.55, 3.2], [-74.3, 20.1]], [[-68.2, 20], [-68.35, 3.1]]]) { const k = wall(p, q); k.box("blue", 0, k.len, R - 0.6, R - 0.45, 0, 0.04); } for (const z of [3.9, 7.5, 11.2, 14.9]) { raised("walk", [[-76.2, z - 0.5], [-66.6, z - 0.5], [-66.6, z + 0.5], [-76.2, z + 0.5]], 0.15, 0); const y = Y(-71, z); box("stone", -73.2, z, 0.5, 0.5, y, R - 0.75); box("stone", -69.6, z, 0.5, 0.5, y, R - 0.75); box("steel", -71.4, z, 0.8, 0.6, y + 0.15, y + 1.5); box("yellow", -66.9, z, 0.18, 0.18, y, y + 1.1); }
    // signs: sizes from the 2023 permits
    w.sign("bmo", 5.2, T - 0.98, 1.02, 0.2, "blue"); w.sign("bmo", 5.4, F + 2.2, 0.94, 0.12, "blue"); s.sign("bmo", 20.6, T - 0.98, 1.02, 0.2, "blue"); e.sign("bmo", 3, T - 0.98, 1.02, 0.2, "blue"); e2.sign("bmo", 0.8, T - 0.98, 1.02, 0.2, "blue");
    unit(-70.9, 22.5, 2.2, 2.9, R, 1.45); for (const [x, z] of [[-80.8, 23.7], [-76.2, 23.9], [-74.3, 23.6], [-78.7, 25.3], [-68.4, 25.2], [-64, 25], [-61.2, 22]]) unit(x, z, 0.9, 0.8, R, 0.6); box("frame", -62.2, 24.2, 3.4, 0.6, R + 0.1, R + 0.5); box("steel", -74.5, 26.2, 9, 0.12, R + 0.1, R + 0.2, 0.16);
  }

  // ---- Midas ----
  { const F = -0.85, R = 4.15, T = 4.32; shell("paint", MIDAS, -1.4, R, T, { roof: "grayRoof", cope: "steel" }); const s = wall(MIDAS[0], MIDAS[1]), e = wall(MIDAS[1], MIDAS[2]), n = wall(MIDAS[2], MIDAS[3]), w = wall(MIDAS[3], MIDAS[0]);
    for (const q of [s, e, n, w]) { q.box("yellow", 0, q.len, T - 0.95, T - 0.35, 0, 0.06); q.box("frame", 0, q.len, F - 0.5, F + 0.45, 0, 0.05); }
    const bay = (q, a) => { q.box("white", a, a + 3.3, F, F + 3.1, 0, 0.04); for (let y = 0.62; y < 3; y += 0.62) q.box("steel", a, a + 3.3, F + y, F + y + 0.03, 0, 0.06); q.box("glass", a + 0.3, a + 3, F + 1.35, F + 1.8, 0, 0.055); q.box("frame", a - 0.1, a + 3.4, F + 3.1, F + 3.22, 0, 0.1); };
    s.glass(0.8, 5.6, F + 0.6, F + 2.8, 4, F + 2.2); s.door(6.1, F, 1, 2.3); s.glass(7.6, 13.8, F + 0.6, F + 2.8, 5, F + 2.2); for (let k = 0; k < 6; k++) bay(e, 3.4 + k * 4.2); n.slab(2, F); n.box("steel", 5.5, 9.5, F + 2.2, F + 3, 0, 0.04); w.glass(20, 27, F + 1.7, F + 2.8, 6); w.slab(24, F + 0.01, 1, 1.5);
    for (const [x, z] of [[-30, 7.6], [-27.3, 12.3], [-34, 11.8], [-32.7, 12.2], [-37, 13.7], [-29.9, 14], [-33.2, 19.3], [-35.6, 21.9], [-32.9, 22.5], [-37, 22.8], [-35.5, 25.2], [-33.2, 25.4], [-31.3, 25.5], [-29.7, 23.8], [-34.3, 29.9], [-36, 32]]) { box("steel", x, z, 0.5, 0.5, R, R + 0.35); box("frame", x, z, 0.66, 0.66, R + 0.35, R + 0.45); } box("white", -26.7, 16.5, 1.5, 1.4, R, R + 0.5); box("steel", -24.7, 21.5, 0.25, 8, R + 0.05, R + 0.2); box("steel", -25.9, 19, 0.15, 3.6, R + 0.05, R + 0.15);
    box("frame", -39, 26.8, 1.9, 2.6, -0.9, 1.1);   // dumpster corral by the west wall
  }

  // ---- 500 W Roosevelt Rd ----
  { const F = -0.3, R = 4.95, T = 5.25; shell("redBrick", STRIP, -1.3, R, T, { cope: "walk" }); const s = wall(STRIP[0], STRIP[1]), e = wall(STRIP[1], STRIP[2]), c = wall(STRIP[3], STRIP[4]), ce = wall(STRIP[4], STRIP[5]), n = wall(STRIP[5], STRIP[6]), w = wall(STRIP[6], STRIP[0]);
    for (const q of [s, e, c, ce]) { q.box("stone", 0, q.len, 3.55, T - 0.35, 0, 0.07); q.box("walk", 0, q.len, T - 0.35, T - 0.02, 0, 0.16); } for (const q of [n, w]) q.box("walk", 0, q.len, T - 0.3, T - 0.02, 0, 0.08); s.box("stone", 0, s.len, T - 0.1, T + 0.35, -0.3, 0.1);
    const shops = (q, a, b, k, y, doors) => { const d = (b - a) / k; for (let i = 0; i < k; i++) { const p = a + i * d + 0.25, r = a + (i + 1) * d - 0.25; q.box("stone", a + i * d - 0.18, a + i * d + 0.18, y - 0.6, 3.55, 0, 0.1); if (doors.includes(i)) { q.glass(p, r - 2.1, y + 0.45, y + 3, 1, y + 2.35); q.glass(r - 1.9, r, y + 2.45, y + 3, 1); q.door(r - 1.9, y, 1.9, 2.35); } else q.glass(p, r, y + 0.45, y + 3, 2, y + 2.35); } };
    shops(e, 0.3, 25, 6, -0.48, [1, 4]); shops(c, 0.4, 21.5, 5, F, [0, 2, 4]); shops(s, 0.2, 7.9, 2, -0.55, []); shops(ce, 0.3, 11, 3, -0.02, [1]); n.slab(6, -0.2); n.slab(17, -0.2); w.slab(8, -0.7); w.slab(22, -0.7); w.slab(33, -0.7);
    // awnings: colors, places and heights from the aerial and LiDAR
    e.awning("redAwning", 0.1, 25.3, 2.75, 3.5, 1.15); c.awning("teal", 0.3, 6.4, 2.75, 3.5, 1.1); c.awning("orange", 6.5, 21.7, 2.75, 3.5, 1.2); ce.awning("orange", 0.1, 11.1, 2.75, 3.5, 1.05); s.awning("redAwning", 0.1, 7.95, 2.75, 3.5, 0.9);
    e.sign("mattress", 8.5, 3.85, 0.78, 0.2); s.sign("mattress", 1.4, 4.05, 0.62, 0.22); c.sign("dunkin", 7.4, 3.85, 0.72, 0.2); c.sign("baskin", 14.6, 3.85, 0.72, 0.2); ce.sign("dunkin", 0.5, 3.95, 0.6, 0.2); ce.sign("baskin", 5.8, 3.95, 0.6, 0.2); n.sign("pink", 1.2, 2.8, 1.5, 0.22, "white");
    for (const [x, z] of [[-5.5, -2.2], [1.6, -1.4], [7.1, -1.4], [-13.3, -2.2], [-13.6, 7.8], [-13.3, 23.6]]) unit(x, z, 1.5, 1.4, R, 1.2, 0.02); for (const [x, z] of [[-12.5, 3.5], [-10.4, 2.8], [-7, 2], [8, 0.8], [-13.2, 6.3], [-2.2, -3.6], [7.2, -5.2], [-9.9, 17.5]]) { box("steel", x, z, 0.35, 0.35, R, R + 0.55); box("frame", x, z, 0.5, 0.5, R + 0.55, R + 0.65); } box("steel", -15, -1, 6.5, 0.2, R + 0.08, R + 0.28, -0.72);
  }

  // ---- Staples, 1130 S Canal St ----
  { const F = -0.25, R = 7.4, T = 7.65, body = [STAPLES[0], [-27.3, -6.75], [-27.35, -10.9], [-27.35, -11.5], [-28.3, -46.1], [-66.55, -45.35], [-66.35, -38.05], [-86.25, -37.45]]; shell("block", body, -1.9, R, T, { cope: "walk" });
    const s = wall(body[0], body[1]), n = wall(body[4], body[5]), w = wall(body[7], body[0]), dock = wall(body[5], body[6]), dn = wall(body[6], body[7]), x0 = (z) => -27.35 - (z + 11.5) * -0.0275, e = wall([x0(-11.5), -11.5], [x0(-46.1), -46.1]);
    for (const q of [s, n, w, dock, dn]) { q.box("stone", 0, q.len, 5.9, 6.25, 0, 0.08); q.box("conc", 0, q.len, -1.9, 0.25, 0, 0.06); } for (let k = 1; k < 8; k++) s.box("block", k * 7.2, k * 7.2 + 0.6, -1, 5.9, 0, 0.16); for (let k = 1; k < 5; k++) w.box("block", k * 6.4, k * 6.4 + 0.6, -1.2, 5.9, 0, 0.16);
    // front: two raised panels between three wing walls that run 6 m back over the roof (LiDAR, aerial)
    const B0 = 0.7, B1 = 15.6, A0 = 17.2, A1 = e.len; e.box("block", B0, B1, -0.7, 11.6, -0.3, 0.55); e.box("block", A0, A1, -0.7, 8.95, -0.3, 0.3); for (const [a, top] of [[B0 - 0.35, 11.3], [A0 - 0.1, 10.65], [A1 - 0.4, 10.65]]) e.box("stone", a, a + 0.45, a > 1 ? R : -0.7, top, -6.2, 0.7); e.box("walk", B0, B1, 11.6, 11.75, -0.35, 0.65); e.box("walk", A0, A1, 8.95, 9.08, -0.35, 0.4); e.box("stone", B0, B1, 7.3, 7.6, 0.55, 0.65); e.box("stone", A0, A1, 5.9, 6.2, 0.3, 0.4);
    { const f = wall(e.at(0, 0.55), e.at(e.len, 0.55)), h = wall(e.at(0, 0.3), e.at(e.len, 0.3)); f.glass(4.3, 7, F + 0.12, F + 3.3, 2, F + 2.5); f.door(7.3, F, 1.9, 2.4); f.door(9.5, F, 1.9, 2.4); f.glass(7.3, 11.4, F + 2.6, F + 3.3, 4); f.glass(11.7, 14.2, F + 0.12, F + 3.3, 2, F + 2.5); f.box("steel", 2.2, 15, 3.5, 3.9, 0, 1.5); for (const a of [2.7, 14.3]) f.box("stone", a, a + 0.5, F - 0.3, 3.5, 0.9, 1.4); for (let k = 0; k < 4; k++) h.glass(19 + k * 4, 22 + k * 4, F + 1, F + 3.3, 2, F + 2.5); }
    for (const a of [1.6, 4.5]) { dock.box("steel", a, a + 2.5, -0.35, 2.4, 0, 0.05); dock.box("void", a - 0.25, a + 2.75, -0.95, -0.35, 0, 0.3); dock.box("frame", a - 0.25, a + 2.75, 2.4, 2.65, 0, 0.35); } dn.slab(1.2, -0.95);
    for (const [x, z, l, t] of [[-58.5, -30.5, 6, 0], [-37, -30.7, 6, 0], [-58.5, -15, 6, 0], [-37, -15, 6, 0], [-46.5, -41.6, 5.5, 0], [-73.5, -35, 5, 0], [-75.5, -22.5, 5.5, Math.PI / 2], [-84.2, -25.5, 5, Math.PI / 2]]) { box("steel", x, z, l, 0.55, R + 0.25, R + 0.8, t); const a = x - Math.cos(t) * (l / 2 + 0.7), b = z - Math.sin(t) * (l / 2 + 0.7); unit(a, b, 2.1, 1.8, R, 1.3, t); }
    for (const [x, z] of [[-65.6, -34], [-65.4, -15], [-41.4, -34.5], [-62, -41], [-55.5, -42.5], [-34, -9.3], [-50, -21], [-44, -38]]) { box("steel", x, z, 0.5, 0.5, R, R + 0.5); box("white", x, z, 0.75, 0.75, R + 0.5, R + 0.62); }
  }

  // ---- lots: Staples; the service alley north of it and the canopy over that are the-maxwell's ----
  const alleyZ = (x) => -44.66 - (x + 89.6) * 0.0333;   // the south edge of the alley, which the-maxwell draws
  lot("newAsphalt", [[-26.7, alleyZ(-26.7)], [-26.6, -46.1], [-25.9, -10.9], [-27.2, -10.9], [-27.2, -6.6], [-18, -6.3], [11.6, -7], [10.9, alleyZ(10.9)]]);
  raised("walk", [[-26.9, -46], [-25.2, -46], [-24.2, -11.2], [-26, -11.2]]);
  lot("conc", [[-87.5, -44.8], [-66.5, -45.35], [-66.4, -38], [-87.5, -37.5]]); for (const [a, b] of [[[-87, -44.72], [-68, -45.35]]]) { const q = wall(a, b); q.box("conc", 0, q.len, -2, 0.15, -0.34, -0.04); q.box("steel", 0, q.len, 1.05, 1.1, -0.18, -0.13); for (let s = 0; s < q.len; s += 1.9) q.box("steel", s, s + 0.06, 0.15, 1.1, -0.18, -0.12); }
  for (const r of [[[-25.1, -46.7], [-21.2, -46.8], [-20.3, -46], [-21.2, -44.6], [-25.1, -44.6]], [[-13.6, -47], [-3.3, -47.3], [-2.3, -46], [-3.3, -44.5], [-13.6, -44.3], [-14.2, -45.8]]]) raised("soil", r);
  raised("grass", [[-12.8, -22.6], [-3, -22.8], [-2.1, -21.8], [-2.1, -20.2], [-13.6, -20], [-13.6, -21.6]]); raised("walk", [[-13.6, -20], [-2.1, -20.2], [-2.1, -18], [-13.3, -17.8]]); raised("grass", [[9.1, -45.2], [10.95, -45.2], [11.7, -7.2], [9.9, -7.2]]); raised("soil", [[3.9, -46.9], [10.9, -46.9], [10.9, -45.2], [3.9, -45.2]]); raised("grass", [[-24.35, -18.6], [-20.3, -18.6], [-16.8, -14], [-17.5, -7], [-24.05, -7]]);
  stalls(-24.9, -20, -42.4, 7, 2.72, 0.85, 0); if (parking) hatch(-24.6, -22.4, -20, -20); stalls(-13.7, -8.05, -43.5, 7, 2.9, 0.85, Math.PI); stalls(-7.95, -2.4, -43.5, 7, 2.9, 0.85, 0); stalls(4, 9, -42.5, 11, 2.75, 0.8, Math.PI); if (parking) { line(-8, -43.5, -8, -23.2); for (let x = -13.7; x < 2; x += 2.6) { line(x, -12.6, x, -7.3); car(x + 1.3, -10, Math.PI / 2, 0.55); } car(-15.6, -27, -1.4); car(-12.2, -15.8, 1); car(-17.6, -22, 1.5); }
  for (const z of [-42.5, -37, -31.5, -26, -20.5, -15, -10.3]) tree(10.3 + (z % 2) * 0.1, z, 1.35); tree(-22.4, -12.6, 1.7); tree(-10.7, -45.9, 0.85); tree(-5.6, -45.9, 0.85); tree(-8, -21.4, 0.8); hedge(10.1, -44.5, 10.9, -8, 0.65, 26); hedge(-25, -17.5, -18, -9, 0.7, 7);
  { const y = Y(7, -46); for (const x of [5.2, 9.6]) box("steel", x, -46, 0.35, 0.35, y, 7.6); const q = wall([3.9, -45.7], [10.9, -45.9]); q.box("white", 0, 7, 7.6, 10.3, -0.5, 0); for (const k of [7.5, 10.3]) q.box("frame", -0.08, 7.08, k, k + 0.12, -0.55, 0.05); }   // the pole sign at the Canal St entrance; its faces aren't known
  for (const [x, z] of [[-22.8, -46], [-12.7, -45.9], [-8, -19.2], [10.2, -28.7]]) lamp(x, z, 8);

  // ---- lots: BMO, Midas ----
  lot("newAsphalt", [[-86, -2.6], [-51.5, -3], [-43.5, -0.4], [-38.9, -0.5], [-38, 33.8], [-58, 33.8], [-58, 18], [-86, 18.5]]); raised("grass", [[-86, -5], [-50, -6], [-49, -3.1], [-86, -2.7]]); raised("soil", [[-49, -6], [-39, -6.3], [-38.8, -0.9], [-43.6, -0.8]]); hedge(-85, -4, -51, -4.5, 1, 30); hedge(-48, -5, -40, -3.5, 0.7, 9);
  raised("conc", [[-80.5, 0], [-54.3, -0.3], [-54, 0.1], [-54.3, 0.5], [-76.4, 0.75], [-80.5, 0.6]], 0.14, 0); raised("grass", [[-86, 0.3], [-80.5, 0.5], [-77.2, 0.9], [-84.8, 8.6], [-86, 8.6]]); raised("grass", [[-86, 12.8], [-84.8, 12.8], [-79.6, 18.1], [-86, 18.3]]); hedge(-85, 15.5, -81.5, 17.3, 0.6, 5); tree(-83.3, 2, 0.95); raised("walk", [[-86, 18.3], [-84.75, 18.3], [-84.5, 33.6], [-86, 33.6]], 0.14, 0);
  raised("soil", [[-57.1, 20], [-52.8, 20.2], [-50.6, 21.8], [-50, 24.4], [-54.1, 24.4], [-57.1, 24.3]]); raised("walk", [[-54.1, 24.5], [-50, 24.5], [-49.4, 33.7], [-54, 33.7]]); raised("walk", [[-46.1, 24.6], [-44.6, 23.2], [-43.5, 23.1], [-43.6, 33.6], [-45.1, 33.6]]); raised("grass", [[-43.4, 23.1], [-38.3, 23], [-38.1, 33.5], [-43.5, 33.6]]); hedge(-41, 27.5, -40.6, 32.5, 0.8, 6); hedge(-43, 24, -39, 24, 0.55, 5); hedge(-56, 21.5, -51.8, 23.2, 0.4, 7);
  if (parking) { for (const z of [2.9, 6.4, 10, 13.5, 16.9]) line(-66.4, z, -54.4, z + 0.05); arrow(-52.8, 1.6, Math.PI); arrow(-47.7, 27, -Math.PI / 2); car(-74, 1.8, 0); car(-67.4, 1.8, 0); } stalls(-44.1, -39.6, 1.9, 7, 2.75, 0.4, Math.PI); if (parking) hatch(-43.8, 21.2, -39.6, 22.8);
  lot("asphalt", [[-38.7, -6.3], [-27.5, -6.6], [-18.2, -6.2], [-17.1, 33.7], [-22.3, 33.7], [-22.9, 4.3], [-38, 4.5]]); if (parking) { for (let i = 0; i < 7; i++) car(-36.4 + i * 2.35, -3.6, Math.PI / 2, 0.95); for (const z of [12.3, 17.3, 22.4, 27, 31]) car(-20.7, z, Math.PI / 2, 0.9); } { const q = wall([-38.45, -6], [-38.05, 4.3]); q.box("frame", 0, q.len, 0.85, 0.9, -0.03, 0.03); for (let s = 0; s < q.len; s += 2) q.box("frame", s, s + 0.06, -1.2, 0.9, -0.03, 0.03); }

  // ---- lot: 500 W Roosevelt Rd ----
  lot("asphalt", [[-9.5, 4.9], [12.1, 4.3], [13.2, 5], [13.3, 33.7], [-9, 33.7]]); raised("walk", [[-9.72, 6.4], [-8, 6.4], [-7.5, 30.2], [-9.1, 30.2]]); raised("walk", [[-9.6, 4.9], [12.1, 4.4], [12.9, 4.9], [12.9, 8], [7, 8], [5.6, 6.4], [-9.6, 6.4]]);
  for (const r of [[[-7.5, 30.4], [-3, 30.4], [-2, 31.3], [-2, 32.9], [-7.4, 33]], [[6.3, 30.3], [11, 30.3], [12.9, 29.6], [12.9, 33], [5.7, 33], [5.7, 31.2]]]) { raised("soil", r); } raised("grass", [[10.9, 16], [13.1, 16], [13.1, 29.4], [11, 30.1]]); hedge(12.1, 16.6, 12.1, 29.5, 0.75, 14); hedge(-7, 31.7, -2.8, 31.7, 0.5, 6); hedge(6.6, 31.7, 12.3, 31.5, 0.5, 8);
  for (const [x, z] of [[11.2, 17.7], [11.3, 22.1], [11.3, 26.6], [7.3, 31.1], [-3.2, 31.4], [-7.4, 30.9]]) { const y = Y(x, z); box("redBrick", x, z, 0.55, 0.55, y, y + 1.5); box("walk", x, z, 0.7, 0.7, y + 1.5, y + 1.62); } for (const [a, b] of [[[11.25, 30], [11.2, 17.7]], [[7.3, 31.1], [11.3, 31.1]], [[-7.4, 31.1], [-3.2, 31.4]]]) { const q = wall(a, b), y = Y(...a); for (const h of [0.35, 1.25]) q.box("frame", 0, q.len, y + h, y + h + 0.05, -0.03, 0.03); for (let s = 0.2; s < q.len; s += 0.5) q.box("frame", s, s + 0.03, y + 0.1, y + 1.25, -0.015, 0.015); }
  tree(12.4, 23.5, 1.25); stalls(-7.3, -2.4, 7, 3, 2.75, 0.45, 0, 0.1); if (parking) hatch(-7.3, 16, -2.5, 18.4); stalls(-7.3, -2.4, 18.8, 4, 2.75, 0.7, 0, 0.1); stalls(5.7, 10.6, 16, 5, 2.75, 0.65, Math.PI, 0.1); if (parking) { arrow(11.2, 10, Math.PI); arrow(11.2, 13.7, 0); arrow(0, 31, Math.PI / 2); arrow(3.5, 31, -Math.PI / 2); } lamp(12.3, 15, 7);

  // ---- meshes ----
  for (const [m, b] of Object.entries(B)) { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); q.setIndex(b.i); const h = new THREE.Mesh(q, M[m].mat); h.name = m; h.castShadow = h.receiveShadow = true; g.add(h); }
  const inst = (geo, mat, list, set, name) => { if (!list.length) return null; const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach((t, i) => { o.rotation.set(0, 0, 0); set(o, t, i); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = im.receiveShadow = true; im.name = name; g.add(im); return im; };
  const blob = (k) => { const q = new THREE.IcosahedronGeometry(1, 1), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + k * Math.sin(x * 5.1 + y * 3.7) * Math.cos(z * 4.3 - y * 2.9); p.setXYZ(i, x * f, y * f, z * f); } q.computeVertexNormals(); return q; };
  inst(blob(0.16), M.leaf.mat, shrubs, (o, [x, y, z, r], i) => { o.position.set(x, y, z); o.scale.set(r, r * 0.8, r); o.rotation.y = i * 1.7; }, "shrubs");
  inst(new THREE.CylinderGeometry(0.06, 0.1, 2.6, 6), M.bark.mat, trees, (o, [x, y, z, h]) => { o.position.set(x, y + 1.3 * h, z); o.scale.set(h * 1.2, h, h * 1.2); }, "trunks");
  const crowns = trees.flatMap(([x, y, z, h], i) => [[0, 3.3, 0, 1.3], [0.9, 2.9, 0.5, 0.95], [-0.8, 3, -0.7, 1], [0.1, 4.2, 0.2, 0.9], [0.3, 3.1, -1, 0.9]].map(([a, b, c, r], k) => [x + a * h, y + b * h, z + c * h, r * h * (0.9 + ((i * 7 + k * 3) % 5) * 0.05)]));
  inst(blob(0.22), M.leaf.mat, crowns, (o, [x, y, z, r], i) => { o.position.set(x, y, z); o.scale.setScalar(r); o.rotation.y = i * 2.1; }, "crowns");
  if (cars.length) { const ext = (pts, d) => { const q = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), { depth: d, bevelEnabled: false }); q.translate(0, 0, -d / 2); return q; }, put = (o, [x, z, t]) => { o.position.set(x, Y(x, z), z); o.rotation.y = -t; };
    const pal = [0xe6e7e8, 0x2b2e33, 0x8b9096, 0xb9bcc0, 0x3b4f74, 0x8a2624, 0x1c1d20, 0xd5d3cb], im = inst(ext([[-2.25, 0.3], [2.25, 0.3], [2.25, 0.8], [1.2, 0.95], [0.5, 1.45], [-1.3, 1.45], [-1.95, 0.95], [-2.25, 0.9]], 1.75), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.1 }), cars, put, "cars"), c = new THREE.Color(); cars.forEach((_, i) => im.setColorAt(i, c.setHex(pal[Math.floor(rnd() * pal.length)])));
    inst(ext([[-1.7, 0.98], [1.05, 0.98], [0.45, 1.38], [-1.22, 1.38]], 1.79), M.glass.mat, cars, put, "car windows");
    const wheel = new THREE.CylinderGeometry(0.33, 0.33, 1.8, 10); wheel.rotateX(Math.PI / 2); inst(wheel, M.void.mat, cars.flatMap(([x, z, t]) => [-1.4, 1.4].map((a) => [x + a * Math.cos(t), z + a * Math.sin(t), t])), (o, [x, z, t]) => { o.position.set(x, Y(x, z) + 0.33, z); o.rotation.y = -t; }, "wheels"); }
  return root;
}
