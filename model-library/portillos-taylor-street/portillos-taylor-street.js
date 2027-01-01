// Portillo's, 520 W Taylor St, Chicago: a two-story restaurant with a drive-through, opened May 31, 2016, and its lot between Clinton and Canal Sts,
// as they stood in the county's 2025 aerial. Jarrett J. Jensen, architect of record; Novak Construction. Sources and notes: portillos-taylor-street.md.
//
// y = 0 is the lot at the main entrance, 181.6 m NAVD88. Clinton St is 0.8 m lower, Canal St 2.5 m higher, Taylor St climbs between them.
// On a flat map at 180.8 m (the base of canal-street-viaducts), lift this model 0.8 m.
// MEASURED (2022 LiDAR, 2025 county aerial): plan, 1.4-degree turn, every roof and parapet height, entrance front and canopy, both patios, east wing, roof units,
//   ground, drive-through lanes, curbs, stalls, pavers, beds, trees, hedges, trash enclosure, pole and monument signs. OpenStreetMap's outline sits 1.5 m too far west and north.
// FROM PERMITS: where each sign is, the words on the small ones, the light strip at the wall tops.
// FROM STEVEN VANCE'S PHOTO (February 2016, bare concrete): the south wall's openings, blank parts, panel joints, tower width, ledge, entrance frame, patio walls and back opening; Taylor St's fence.
// ASSUMED: every finish, color and trim (brick, base, belt, cornice, window heads and sills, glazing bars), the north, east and west walls' openings, the covered patio's bays,
//   the east wing's use, big signs' wording and lettering, other fences, plants.
// About 49,000 triangles, 27 materials (portillos-taylor-street.json has the exact count).
//
// Coordinates: metres from PORTILLOS_TAYLOR_STREET_CENTRE, x east, z south. The building is built in its own frame, turned 1.4 degrees.
const C0 = [-87.640165, 41.870306], KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(C0[1]);
export const PORTILLOS_TAYLOR_STREET_CENTRE = C0;
export const PORTILLOS_TAYLOR_STREET_BBOX = [C0[0] - 42.5 / KX, C0[1] - 50 / KY, C0[0] + 59.5 / KX, C0[1] + 22.5 / KY].map((v) => +v.toFixed(6));
// OpenStreetMap way 558366726, as mapped (what this model replaces); the lot, to the walks of Taylor and Canal Sts
const OSM = [[-24.57, -11.66], [22.09, -12.07], [22.16, -5.13], [24.5, -5.14], [24.56, 1.04], [21.68, 1.07], [21.74, 7.3], [19.29, 7.32], [19.31, 8.47], [-3.97, 8.69], [-3.95, 10.47], [-7.63, 10.51], [-7.61, 11.88], [-15.26, 11.96], [-15.29, 9.21], [-24.39, 9.29]];
const LOT = [[-41.4, -18], [-30, -18.4], [0, -19.3], [30, -20.3], [55.7, -21.1], [57.85, 36], [58.35, 49.2], [-41.4, 49.2]];
const place = (origin) => { const dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY; return (r) => [...r, r[0]].flatMap(([x, z]) => [x + dx, z + dz]); };
/** The mapped building this model stands in for, as a closed ring of local metres. */
export function portillosTaylorStreetBuildingFootprints(origin = C0) { return [place(origin)(OSM)]; }
/** The whole lot, for clearing the city layer's buildings and trees. */
export function portillosTaylorStreetSite(origin = C0) { return [place(origin)(LOT)]; }

const TURN = 1.4 * Math.PI / 180;
// ground heights at the nodes GX by GZ, from the 2022 LiDAR's bare earth; the last row is Taylor St's walk as canal-street-viaducts has it
const GX = [-41.5, -36, -30, -24, -18, -12, -6, 0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 58.5], GZ = [-22, -12, -6, 0, 6, 12, 18, 24, 30, 36, 42, 46, 49.25];
const GY = [
  [-.69, -.48, -.31, -.37, -.25, -.17, -.12, -.12, -.18, -.19, -.12, -.13, -.22, -.27, -.28, -.25, .03, .03], [-.74, -.51, -.35, -.27, -.15, -.11, -.08, -.11, -.11, -.12, -.08, -.09, -.18, -.22, -.23, -.23, -.02, -.02],
  [-.6, -.58, -.39, -.07, -.04, -.03, -.03, -.04, -.05, -.05, -.04, -.05, -.19, -.21, -.2, -.24, -.09, -.09], [-.6, -.62, -.43, -.05, -.06, -.03, -.03, -.03, -.04, -.03, -.03, -.08, -.21, -.29, -.32, -.29, -.17, -.17],
  [-.62, -.62, -.43, -.05, -.07, -.04, -.03, -.03, -.03, -.03, -.03, -.07, -.28, -.37, -.41, -.34, -.22, -.22], [-.66, -.6, -.4, -.2, -.11, -.05, -.06, -.07, -.08, -.16, -.19, -.1, -.32, -.39, -.45, -.31, -.19, -.19],
  [-.74, -.66, -.47, -.32, -.23, -.15, -.14, -.17, -.17, -.26, -.29, -.26, -.21, -.2, -.26, -.12, .01, .01], [-.74, -.73, -.61, -.43, -.29, -.23, -.28, -.35, -.33, -.29, -.34, -.29, -.14, -.04, -.03, .1, .19, .19],
  [-.74, -.74, -.7, -.4, -.33, -.21, -.24, -.24, -.19, -.14, -.16, -.09, .1, .14, .18, .32, .38, .38], [-.74, -.74, -.74, -.5, -.39, -.18, -.07, -.04, .04, .1, .09, .1, .21, .35, .42, .49, .72, .72],
  [-.74, -.74, -.74, -.6, -.42, -.2, -.03, .12, .24, .3, .28, .3, .4, .5, .64, .95, 1, 1], [-.74, -.74, -.72, -.56, -.4, -.29, -.07, .11, .47, .65, .5, .45, .53, .58, .79, 1.31, 1.49, 1.49],
  [-.72, -.59, -.45, -.24, -.02, .19, .41, .6, .77, .95, 1.12, 1.28, 1.43, 1.58, 1.73, 1.86, 1.99, 2.09]];
const cell = (T, v) => { let i = 0; while (i < T.length - 2 && v > T[i + 1]) i++; return i; };
const ground = (x, z) => { const i = cell(GX, x), j = cell(GZ, z), u = (x - GX[i]) / (GX[i + 1] - GX[i]), v = (z - GZ[j]) / (GZ[j + 1] - GZ[j]), a = GY[j][i], b = GY[j][i + 1], c = GY[j + 1][i], d = GY[j + 1][i + 1]; return u >= v ? a + (b - a) * u + (d - b) * v : a + (d - c) * u + (c - a) * v; };

// trees [x, z, height], from the LiDAR's crowns and the 2025 aerial
const TREES = [[-36.9, -10.4, 7.5], [-35.1, -14, 5.8], [-25.3, 0.3, 7], [-24.6, 6.4, 7.2], [-41, -6, 3.8], [-40.6, 5.5, 3.8], [-40.6, 11.6, 4], [-36.6, 14.6, 6.4], [-21.7, 14.4, 7], [-16.5, 14.4, 7.4], [-5.1, 15.4, 6.2], [23, 14.5, 6.4], [3, 25.8, 7], [3.1, 33, 6.8], [31, 25.6, 7.2], [31.4, 32, 6.8], [-38.4, 27.6, 6],
  [-24.6, 27.4, 7.4], [-24.4, 33.4, 6.9], [-40, 33.9, 4.2], [-39.8, 41.2, 4], [2.6, 46.6, 7.2], [14.4, 46.8, 6.6], [18.6, 47.9, 6.6], [25.4, 48, 6.8], [34.5, 47.9, 7.2], [41.6, 47.8, 5.4], [-17.4, 48.3, 6.6], [-26.6, 48.4, 6.8], [-33, 48.3, 6], [-10.9, 48.3, 5.6], [-3.6, 48.4, 6], [42.2, -7.9, 6.8], [43, -2.2, 6.4], [45.6, 8.2, 7.2], [45.6, 17.1, 6.8], [41.4, 32.6, 4.8], [47.8, 41.2, 5.2], [52.4, -18.4, 5.6], [47.4, -19.3, 3.6]];
// cars [x, z, degrees from north, color], as parked in the 2025 aerial
const CARS = [[-36.4, -1.6, 90, 1], [-36.6, 1, 90, 0], [-36.6, 3.4, 90, 0], [-36.6, 11, 90, 0], [-1.8, 15, 0, 0], [7.6, 15, 0, 2], [10.5, 15, 0, 0], [29.5, 1.5, 90, 0], [29.2, 4.3, 90, 3], [29.5, 7.1, 90, 0], [29.2, 12.7, 90, 2], [42.7, 4, 90, 0], [42.5, 6.8, 90, 1], [42.2, 9.8, 90, 0], [42.4, 12.5, 90, 2], [42, 15, 90, 3], [42.6, 20.3, 90, 0], [42.9, 23.2, 90, 2], [43.2, 26.4, 90, 0], [43.5, 29, 90, 2],
  [-14.2, 27.6, 0, 1], [-10, 27, 0, 2], [-1.4, 26.4, 0, 2], [5.2, 27.6, 0, 1], [10.6, 26.8, 0, 2], [19, 26.4, 0, 0], [21.7, 26.3, 0, 2], [24.6, 26.6, 0, 1], [27.4, 26.6, 0, 1], [-19.5, 33.4, 0, 0], [-14, 33.2, 0, 0], [-11.4, 33.2, 0, 2], [-8.6, 33.1, 0, 2], [-5.7, 33.3, 0, 2], [-3, 33, 0, 1], [5.4, 32.8, 0, 1], [8, 32.6, 0, 1], [13.5, 32.3, 0, 2], [16.6, 32.3, 0, 0], [21.6, 32.5, 0, 0], [25, 32.3, 0, 2],
  [-36, 31, 90, 3], [-35.4, 36.3, 90, 0], [-28.8, 45, 0, 2], [-19, 44.8, 0, 0], [-16.5, 44.5, 0, 1], [-4.2, 44.2, 0, 0], [19.3, 44.2, 0, 0], [31.3, 43.2, 0, 2], [34.2, 43.2, 0, 2], [47.9, 4.1, 0, 0], [51.8, 4, 0, 3], [48.3, 12.1, 0, 2], [52, 11.2, 0, 2], [48.6, 20.5, 0, 2], [49, 27.1, 8, 0], [45.4, 34.8, 62, 2], [-4.5, -13.6, 94, 0], [-16.6, -12.6, 90, 1]];

/** parking: cars, stall lines and accessible-stall marks (the Development Map turns them off).
 *  drop: the north retaining wall down to the strip beside it (1 to 3 m below the lot); off, it stops at a flat map's ground.
 *  Canal St's wall and the walks of Canal and Taylor Sts are canal-street-viaducts'; this model stops at their edges. */
export function buildPortillosTaylorStreet({ THREE, origin = C0, parking = true, drop = false }) {
  const root = new THREE.Group(); root.name = "portillos-taylor-street"; root.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const house = new THREE.Group(); house.rotation.y = TURN; root.add(house);
  let seed = 520; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  // ---- materials ----
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const speck = (base, n, blots) => tex(512, 512, (c, w) => {
    c.fillStyle = base; c.fillRect(0, 0, w, w);
    for (let i = 0; i < blots; i++) { const x = rnd() * w, y = rnd() * w, r = 15 + rnd() * 50, k = rnd() < 0.6 ? "40,38,34" : "255,255,250"; for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) { const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); g.addColorStop(0, `rgba(${k},.08)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(0, 0, w, w); } }
    for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.09)"; c.fillRect(rnd() * w, rnd() * w, 2, 2); }
  });
  const bricks = (w, cols, rows, mortar, pick) => tex(w, w, (c) => { c.fillStyle = mortar; c.fillRect(0, 0, w, w); const bw = w / cols, bh = w / rows; for (let r = 0; r < rows; r++) for (let i = -1; i < cols; i++) { const s = i < 0 ? 0 : i; c.fillStyle = pick(r, s); if (i < 0 && !(r % 2)) continue; c.fillRect((i + (r % 2) / 2) * bw + 1, r * bh + 1, bw - 2, bh - 2); } });
  const tone = (a, k) => "rgb(" + a.map((v) => Math.round(Math.min(255, v * k))).join(",") + ")", hash = (r, i, n) => { const v = Math.sin(r * 127.1 + i * 311.7 + n) * 43758.5; return v - Math.floor(v); };
  const M = {}, std = (name, color, o = {}, s = 1) => { M[name] = { mat: new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, name: "portillos-" + name, ...o }), s, p: [], n: [], u: [] }; };
  std("brick", 0xffffff, { map: bricks(1024, 12, 36, "#a3907f", (r, i) => tone(hash(r, i, 2) < 0.15 ? [108, 58, 47] : [138, 78, 60], 0.88 + hash(r, i, 1) * 0.24)) }, 2.4);
  std("paver", 0xffffff, { map: bricks(512, 10, 20, "#a58a78", (r, i) => tone([190, 138, 116], 0.88 + hash(r, i, 3) * 0.22)) }, 2);
  std("roof", 0xffffff, { map: speck("#e6e6e0", 1200, 26) }, 16); std("asph", 0xffffff, { map: speck("#85868a", 5000, 30) }, 14); std("conc", 0xffffff, { map: speck("#cfc7b6", 3500, 22) }, 9);
  std("precast", 0xd9cfb8); std("panel", 0xc3b79f); std("metal", 0x9ba4ab, { roughness: 0.6, metalness: 0.15 }); std("dark", 0x2c2e30, { roughness: 0.7 }); std("glass", 0x34464d, { roughness: 0.5, metalness: 0.1 }); std("door", 0x6a5a4c);
  std("unit", 0xc9cccb, { roughness: 0.6, metalness: 0.15 }); std("line", 0xeeeeea); std("yellow", 0xd9b45a); std("mulch", 0x6a5138); std("grass", 0x6c8146); std("leaf", 0x64803c); std("hedge", 0x3f5b34); std("bark", 0x54463a);
  std("bin", 0x2f5a41); std("led", 0xf4efe0); std("wood", 0x8a6a48); std("car0", 0xe8e9e8, { roughness: 0.5 }); std("car1", 0x8d9296, { roughness: 0.5 }); std("car2", 0x24272b, { roughness: 0.5 }); std("car3", 0x962c22, { roughness: 0.5 });
  // every word is on one sheet: [x, y, w, h] in 1024ths
  const WORD = { name: [0, 0, 1024, 176], tall: [0, 190, 1024, 250], enter: [0, 460, 400, 180], exit: [420, 460, 400, 180], drive: [0, 660, 400, 180], noright: [420, 660, 400, 180], menu: [840, 460, 180, 400] };
  std("sign", 0xffffff, { alphaTest: 0.5, map: tex(1024, 1024, (c) => {
    c.textAlign = "center"; c.textBaseline = "middle"; const put = (t, x, y, w, px, col) => { c.fillStyle = col; c.font = `bold ${px}px Georgia, "Liberation Serif", serif`; c.fillText(t, x, y, w); };
    put("PORTILLO'S", 512, 96, 1000, 190, "#f3efe2");
    c.fillStyle = "#7d241c"; c.fillRect(0, 190, 1024, 250); put("PORTILLO'S", 512, 320, 940, 180, "#f3efe2");
    for (const [k, lines] of [["enter", ["ENTER"]], ["exit", ["EXIT"]], ["drive", ["DRIVE", "THRU"]], ["noright", ["NO RIGHT TURN", "EXIT"]]]) { const [x, y, w, h] = WORD[k]; c.fillStyle = "#7d241c"; c.fillRect(x, y, w, h); lines.forEach((t, i) => put(t, x + w / 2, y + h * (i + 0.5) / lines.length + 4, w - 30, lines.length > 1 ? 72 : 110, "#f3efe2")); }
    const [x, y, w, h] = WORD.menu; c.fillStyle = "#26282a"; c.fillRect(x, y, w, h); for (let i = 0; i < 4; i++) { c.fillStyle = "#e9e4d4"; c.fillRect(x + 12, y + 12 + i * 97, w - 24, 84); c.fillStyle = "#8f8878"; for (let k = 0; k < 6; k++) c.fillRect(x + 22, y + 22 + i * 97 + k * 12, 60 + hash(i, k, 9) * 70, 4); }   // no readable words
  }) });

  // ---- geometry, one batch per material; `at` says which group ----
  const U = { h: house, r: root }, batches = {}; let at = "h";
  const bat = (m) => batches[at + m] || (batches[at + m] = { g: U[at], m, p: [], n: [], u: [] });
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const face = (m, P, out, uv) => {                                                // a flat convex polygon, turned to face `out`
    let n = [0, 0, 0]; P.forEach((p, i) => { const c = cross(sub(p, P[0]), sub(P[(i + 1) % P.length], P[0])); n = n.map((v, k) => v + c[k]); }); const l = Math.hypot(...n); if (l < 1e-7) return; n = n.map((v) => v / l); const flip = dot(n, out) < 0; if (flip) n = n.map((v) => -v);
    const b = bat(m), s = M[m].s, flat = Math.abs(n[1]) > 0.7, k = Math.hypot(n[0], n[2]) || 1, Q = uv || P.map((q) => (flat ? [q[0] / s, -q[2] / s] : [(q[0] * n[2] - q[2] * n[0]) / k / s, q[1] / s]));
    for (let i = 1; i < P.length - 1; i++) for (const j of flip ? [0, i + 1, i] : [0, i, i + 1]) { b.p.push(...P[j]); b.n.push(...n); b.u.push(...Q[j]); }
  };
  const hexa = (m, c, skip = "") => { const o = [0, 1, 2].map((a) => c.reduce((s, q) => s + q[a], 0) / 8);          // bottom 4, top 4; sides 0-3 in order
    for (const [f, t] of [[[0, 1, 2, 3], "b"], [[4, 5, 6, 7], "t"], [[0, 1, 5, 4], "0"], [[1, 2, 6, 5], "1"], [[2, 3, 7, 6], "2"], [[3, 0, 4, 7], "3"]]) { if (skip.includes(t)) continue; const q = f.map((i) => c[i]); face(m, q, sub([0, 1, 2].map((a) => (q[0][a] + q[1][a] + q[2][a] + q[3][a]) / 4), o)); } };
  const box = (m, x0, x1, y0, y1, z0, z1, skip = "b") => hexa(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], skip);
  const cyl = (m, x, y, z, r, h, n = 8) => { const p = (i, t) => [x + r * Math.cos(i * 2 * Math.PI / n), t, z + r * Math.sin(i * 2 * Math.PI / n)]; for (let i = 0; i < n; i++) { const a = (i + 0.5) * 2 * Math.PI / n; face(m, [p(i, y), p(i + 1, y), p(i + 1, y + h), p(i, y + h)], [Math.cos(a), 0, Math.sin(a)]); } face(m, Array.from({ length: n }, (_, i) => p(i, y + h)), [0, 1, 0]); };
  const flatRing = (m, ring, y) => { const v = ring.map(([x, z]) => new THREE.Vector2(x, z)); for (const t of THREE.ShapeUtils.triangulateShape(v, [])) face(m, t.map((i) => [ring[i][0], y, ring[i][1]]), [0, 1, 0]); };
  // a wall's own frame: s along it from p, o outward
  const wall = (p, q, n) => { const len = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], P = (s, y, o) => [p[0] + d[0] * s + n[0] * o, y, p[1] + d[1] * s + n[1] * o], N = [n[0], 0, n[1]];
    return { len, n: N, P, pane: (m, a, b, y0, y1, o, uv) => face(m, [P(a, y0, o), P(b, y0, o), P(b, y1, o), P(a, y1, o)], N, uv), b: (m, a, b, y0, y1, o0, o1, skip = "0") => hexa(m, [P(a, y0, o0), P(b, y0, o0), P(b, y0, o1), P(a, y0, o1), P(a, y1, o0), P(b, y1, o0), P(b, y1, o1), P(a, y1, o1)], skip) }; };
  // a wall face with openings [s0, s1, y0, y1, kind, panes across, panes up]: reveals, glass or door, frame, sill
  const skin = (w, m, y0, y1, opens, a = 0, b = w.len) => {
    const S = [...new Set([a, b, ...opens.flatMap((o) => [o[0], o[1]])])].sort((p, q) => p - q), Y = [...new Set([y0, y1, ...opens.flatMap((o) => [o[2], o[3]])])].sort((p, q) => p - q);
    for (let j = 1; j < Y.length; j++) { let from = null; for (let i = 1; i <= S.length; i++) { const open = i === S.length || opens.some((o) => S[i] > o[0] + 1e-4 && S[i - 1] < o[1] - 1e-4 && Y[j] > o[2] + 1e-4 && Y[j - 1] < o[3] - 1e-4); if (!open && from === null) from = S[i - 1]; if (open && from !== null) { w.pane(m, from, S[i - 1], Y[j - 1], Y[j], 0); from = null; } } }
    for (const [s0, s1, t0, t1, kind = "glass", nx = 2, ny = 1] of opens) {
      const D = -0.2, P = w.P, side = sub(P(1, 0, 0), P(0, 0, 0));
      face(m, [P(s0, t0, D), P(s0, t0, 0), P(s0, t1, 0), P(s0, t1, D)], side); face(m, [P(s1, t0, D), P(s1, t0, 0), P(s1, t1, 0), P(s1, t1, D)], side.map((v) => -v)); const rim = kind === "blind" ? m : "precast"; face(rim, [P(s0, t1, D), P(s1, t1, D), P(s1, t1, 0), P(s0, t1, 0)], [0, -1, 0]); face(rim, [P(s0, t0, D), P(s1, t0, D), P(s1, t0, 0), P(s0, t0, 0)], [0, 1, 0]);
      w.pane(kind === "blind" ? m : kind, s0, s1, t0, t1, D); if (kind === "blind") continue;
      const f = 0.045; for (const [u0, u1, v0, v1] of [[s0, s1, t0, t0 + 2 * f], [s0, s1, t1 - 2 * f, t1]]) w.b("dark", u0, u1, v0, v1, D, D + 0.08);
      for (let i = 0; i <= nx; i++) { const s = s0 + f + (s1 - s0 - 2 * f) * i / nx; w.b("dark", s - f, s + f, t0 + 2 * f, t1 - 2 * f, D, D + 0.08, "0bt"); } for (let i = 1; i < ny; i++) { const y = t0 + (t1 - t0) * i / ny; w.b("dark", s0 + 2 * f, s1 - 2 * f, y - f, y + f, D, D + 0.065); }
      if (t0 > 0.4) w.b("precast", s0 - 0.12, s1 + 0.12, t0 - 0.16, t0, 0, 0.1); w.b("precast", s0 - 0.12, s1 + 0.12, t1, t1 + 0.26, 0, 0.06);
    }
  };
  // stepped precast cornice with brackets, a light strip on its edge and the parapet's back; e0, e1: how far it runs past each end
  const cornice = (w, top, back, e0 = 0, e1 = 0, a = 0, b = w.len) => {
    for (const [y0, y1, o] of [[top - 0.95, top - 0.8, 0.08], [top - 0.45, top - 0.22, 0.2], [top - 0.22, top, 0.34]]) w.b("precast", a - o * e0, b + o * e1, y0, y1, 0, o); w.pane("precast", a, b, top - 0.8, top - 0.45, 0.03);
    const n = Math.round((b - a) / 0.6); for (let i = 0; i < n; i++) { const s = a + (i + 0.5) * (b - a) / n; w.b("precast", s - 0.08, s + 0.08, top - 0.78, top - 0.45, 0.03, 0.17, "0t"); }
    w.b("led", a - 0.34 * e0, b + 0.34 * e1, top - 0.1, top - 0.05, 0.34, 0.37);
    face("precast", [w.P(a, top, 0), w.P(b, top, 0), w.P(b, top, -0.32), w.P(a, top, -0.32)], [0, 1, 0]); if (back < top) face("roof", [w.P(a, back, -0.32), w.P(b, back, -0.32), w.P(b, top, -0.32), w.P(a, top, -0.32)], w.n.map((v) => -v));
  };
  const trim = (w, a = 0, b = w.len, belt = true, e0 = 0, e1 = 0) => { w.b("precast", a - 0.1 * e0, b + 0.1 * e1, -0.7, 0.55, 0, 0.1, "0b"); if (belt) w.b("precast", a - 0.14 * e0, b + 0.14 * e1, 3.5, 3.85, 0, 0.14); };
  const pier = (w, s, y0, y1, hw = 0.32) => w.b("brick", s - hw, s + hw, y0, y1, 0, 0.14, "0bt");
  const word = (w, key, s, y, h, o) => { const [x, v, ww, hh] = WORD[key], W = h * ww / hh, u0 = x / 1024, u1 = (x + ww) / 1024, v1 = 1 - v / 1024, v0 = 1 - (v + hh) / 1024; const l = s - W / 2, r = s + W / 2, left = dot(cross([0, 1, 0], w.n), sub(w.P(1, 0, 0), w.P(0, 0, 0))) > 0; w.pane("sign", l, r, y, y + h, o, left ? [[u0, v0], [u1, v0], [u1, v1], [u0, v1]] : [[u1, v0], [u0, v0], [u0, v1], [u1, v1]]); return W; };

  // ---- the building ----
  const X0 = -18, X1 = 22.3, N = -10.6, S1 = 10.5, S2 = 9.9, XM = 5, PX = 13.7, PN = 19.9, PZ = 3.1, HI = 9.05, LO = 7.7, MAIN = 7.2, LOWR = 5.4, T0 = -13.7, T1 = -5.95, TZ = 11.6, TT = 11;
  // south wall, from the 2016 photo: each bay is two narrow upper windows lined up with the edges of one wide ground-floor window; x is the bay's west edge
  const bay = (x, w0) => [[x - w0, x - w0 + 2.38, 0.86, 2.71, "glass", 2, 2], ...[0, 1.5].map((d) => [x - w0 + d, x - w0 + d + 0.84, 4.72, 6.64, "glass", 1, 2])];
  const joint = (w, x, x0, y0, y1) => w.b("panel", x - x0 - 0.02, x - x0 + 0.02, y0, y1, 0, 0.012, "0bt");   // the precast panels' joints
  { const w = wall([X0, S1], [T0, S1], [0, 1]); skin(w, "brick", -0.7, HI, bay(-17.04, X0)); trim(w, 0, w.len, true, 1); cornice(w, HI, MAIN, 1); }
  { const w = wall([T1, S1], [XM, S1], [0, 1]); skin(w, "brick", -0.7, HI, [-5.75, -2.04, 1.67].flatMap((x) => bay(x, T1))); trim(w); cornice(w, HI, MAIN, 0, 1); for (const x of [-2.87, 0.91]) joint(w, x, T1, 0.55, HI - 0.95); }
  face("brick", [[XM, -0.7, S2], [XM, -0.7, S1], [XM, HI, S1], [XM, HI, S2]], [1, 0, 0]);
  // the blank stretch: no windows; one doorway, boarded up in the photo and half hidden by a truck
  { const w = wall([XM, S2], [PX, S2], [0, 1]); skin(w, "brick", -0.7, HI, [[3.3, 4.55, -0.05, 2.2, "door", 1, 1]]); w.b("precast", 0, 3.18, -0.7, 0.55, 0, 0.1, "0b"); w.b("precast", 4.67, w.len, -0.7, 0.55, 0, 0.1, "0b"); w.b("precast", 0, w.len, 3.5, 3.85, 0, 0.14); cornice(w, HI, MAIN); for (const x of [6.5, 10.17]) joint(w, x, XM, 0.55, HI - 0.95); }
  // entrance tower: higher, 1.1 m out, blank above a ledge; one wide doorway behind a four-post frame with curved brackets in its outer bays; the name is assumed
  { const w = wall([T0, TZ], [T1, TZ], [0, 1]), L = w.len; skin(w, "brick", -0.7, TT, [[2.62, 5.2, -0.06, 3.04, "glass", 2, 1]]);
    for (const [a, b] of [[-0.1, 2.45], [5.37, L + 0.1]]) w.b("precast", a, b, -0.7, 0.55, 0, 0.1, "0b"); cornice(w, TT, MAIN, 1, 1); w.b("precast", -0.1, L + 0.1, 3.82, 4.26, 0, 0.16, "0"); joint(w, -9.83, T0, 4.26, TT - 0.95);
    w.b("dark", L / 2 - 3, L / 2 + 3, 8.35, 8.5, 0, 0.12); word(w, "name", L / 2, 8.5, 1.05, 0.16);
    for (const [x, n] of [[T0, -1], [T1, 1]]) { face("brick", [[x, -0.7, S1], [x, -0.7, TZ], [x, TT, TZ], [x, TT, S1]], [n, 0, 0]); box("brick", ...(n < 0 ? [x, x + 0.9] : [x - 0.9, x]), MAIN, TT - 0.02, 8.9, TZ - 0.33, "b"); cornice(wall([x, 8.9], [x, TZ], [n, 0]), TT, TT); }
    box("precast", T0 - 0.35, T1 + 0.35, 3.35, 3.62, TZ + 0.1, TZ + 1.75, ""); box("led", T0 - 0.37, T1 + 0.37, 3.46, 3.5, TZ + 1.75, TZ + 1.78, "");
    const F = TZ + 1.5, FX = [-13.6, -11.45, -8.2, -6.05]; box("dark", FX[0] - 0.12, FX[3] + 0.12, 3.05, 3.35, F - 0.1, F + 0.1, "t"); for (const x of FX) box("dark", x - 0.1, x + 0.1, -0.15, 3.05, F - 0.1, F + 0.1, "bt");
    for (const [x, d] of [[FX[0] + 0.1, 1], [FX[1] - 0.1, -1], [FX[2] + 0.1, 1], [FX[3] - 0.1, -1]]) for (let i = 0; i < 5; i++) { const q = (k, o) => { const g = k * Math.PI / 10; return [x + d * (0.7 - (0.7 - o) * Math.cos(g)), 2.35 + (0.7 - o) * Math.sin(g)]; }, [A, B, C, D] = [q(i, 0), q(i + 1, 0), q(i + 1, 0.06), q(i, 0.06)]; hexa("dark", [[...A, F - 0.05], [...B, F - 0.05], [...B, F + 0.05], [...A, F + 0.05], [...D, F - 0.05], [...C, F - 0.05], [...C, F + 0.05], [...D, F + 0.05]], "13"); } }
  // the second-floor patio over the southeast corner, notched: solid walls to +5.2, no openings on the south (photo)
  { const A = wall([PX, S2], [PN, S2], [0, 1]), B = wall([PN, S2], [PN, 9.1], [1, 0]), C = wall([PN, 9.1], [X1, 9.1], [0, 1]), D = wall([X1, 9.1], [X1, PZ], [1, 0]);
    skin(A, "brick", -0.7, 5.15, []); joint(A, 15.85, PX, 0.55, 5.15); skin(B, "brick", -0.7, 5.15, []); skin(C, "brick", -0.7, 5.15, []); skin(D, "brick", -0.7, 5.15, [[1.2, 3, -0.02, 2.5, "door", 2, 1], [3.9, 5.5, 0.75, 3.05, "glass", 2, 2]]); trim(A); trim(B); trim(C, 0, C.len, true, 0, 1); trim(D, 3.3); D.b("precast", 0, 3.3, 3.5, 3.85, 0, 0.14); D.b("precast", 0, 1, -0.7, 0.55, 0, 0.1, "0b");
    for (const w of [A, B, C, D]) { w.b("precast", 0, w.len, 5.15, 5.3, -0.36, 0.1, ""); face("brick", [w.P(0, 3.6, -0.3), w.P(w.len, 3.6, -0.3), w.P(w.len, 5.15, -0.3), w.P(0, 5.15, -0.3)], w.n.map((v) => -v)); w.b("led", 0, w.len, 5.2, 5.24, 0.1, 0.12); }
    flatRing("paver", [[PX, PZ], [X1 - 0.3, PZ], [X1 - 0.3, 8.8], [PN - 0.3, 8.8], [PN - 0.3, 9.6], [PX, 9.6]], 3.6);
    const E = wall([PX, PZ], [X1, PZ], [0, 1]), W = wall([PX, PZ], [PX, S2], [1, 0]); skin(E, "brick", 3.6, LO, [[0.3, 8.27, 3.62, 6.56, "glass", 6, 2]]); skin(W, "brick", 3.6, HI, [[0.9, 2.9, 3.62, 6.2, "glass", 2, 1], [3.8, 5.8, 4.4, 6.3, "glass", 2, 2]]); for (const [w, t] of [[E, LO], [W, HI]]) { w.b("precast", 0, w.len, t - 0.25, t, -0.32, 0.12, ""); face("roof", [w.P(0, MAIN, -0.32), w.P(w.len, MAIN, -0.32), w.P(w.len, t - 0.25, -0.32), w.P(0, t - 0.25, -0.32)], w.n.map((v) => -v)); }
    for (const [x, z] of [[15.6, 5], [18, 4.9], [20.4, 5.2], [15.4, 7.6], [17.6, 7.7], [19.9, 7.4]]) { cyl("dark", x, 3.6, z, 0.05, 0.7, 5); box("wood", x - 0.42, x + 0.42, 4.3, 4.35, z - 0.42, z + 0.42, ""); for (const [dx, dz] of [[0.75, 0], [-0.75, 0], [0, 0.75], [0, -0.75]]) { box("metal", x + dx - 0.2, x + dx + 0.2, 4.0, 4.05, z + dz - 0.2, z + dz + 0.2, ""); const ex = Math.sign(dx) * 0.19, ez = Math.sign(dz) * 0.19; box("metal", x + dx + ex - (ex ? 0.02 : 0.2), x + dx + ex + (ex ? 0.02 : 0.2), 3.62, 4.5, z + dz + ez - (ez ? 0.02 : 0.2), z + dz + ez + (ez ? 0.02 : 0.2)); } } }
  // east wall and the wing with the falling roof
  { const w = wall([X1, PZ], [X1, N], [1, 0]), L = w.len; skin(w, "brick", -0.7, LO, [[8.2, 9.5, -0.1, 2.3, "door", 1, 1], [10.6, 12.6, 0.9, 2.3, "blind"], [8.2, 9.6, 4.6, 6.2, "glass", 2, 1], [10.9, 12.3, 4.6, 6.2, "glass", 2, 1]]); w.b("precast", 6.4, 8.1, -0.7, 0.55, 0, 0.1, "0b"); w.b("precast", 9.6, L + 0.1, -0.7, 0.55, 0, 0.1, "0b"); w.b("precast", 6.4, L + 0.14, 3.5, 3.85, 0, 0.14); cornice(w, LO, MAIN, 0, 1, 0, 7); cornice(w, LO, LOWR, 0, 1, 7);
    const Z0 = -3.4, ZR = -1.4, Z1 = 3, XE = 24.9, prof = [[Z0, 6], [ZR, 6.98], [Z1, 4.5]];
    for (const [x, n] of [[XE, 1]]) { face("brick", [[x, -0.7, Z0], [x, -0.7, Z1], [x, 4.5, Z1], [x, 6, Z0]], [n, 0, 0]); face("brick", [[x, 6, Z0], [x, 4.5, Z1], [x, 6.98, ZR]], [n, 0, 0]); }
    for (let i = 1; i < 3; i++) { const [a, ya] = prof[i - 1], [b, yb] = prof[i]; hexa("metal", [[X1, ya, a], [XE + 0.15, ya, a], [XE + 0.15, yb, b], [X1, yb, b], [X1, ya + 0.14, a], [XE + 0.15, ya + 0.14, a], [XE + 0.15, yb + 0.14, b], [X1, yb + 0.14, b]], ""); }
    const n = wall([X1, Z0], [XE, Z0], [0, -1]), s = wall([X1, Z1], [XE, Z1], [0, 1]); skin(n, "brick", -0.7, 6, []); skin(s, "brick", -0.7, 4.5, [[0.7, 1.9, -0.06, 2.3, "door", 1, 1]]); const e = wall([XE, Z1], [XE, Z0], [1, 0]); e.b("precast", -0.1, e.len + 0.1, -0.7, 0.55, 0, 0.1, "0b"); e.b("dark", 1, 5.4, 4.02, 4.14, 0, 0.1); word(e, "name", 3.2, 2.9, 0.8, 0.14); e.b("dark", 1, 5.4, 2.78, 2.9, 0, 0.1); }
  // north wall: the drive-through side
  { const w = wall([X1, N], [X0, N], [0, -1]), k = X1 - XM; const op = [[8, 10.2, 0.9, 2.3, "blind"], [13, 15.2, 0.9, 2.3, "blind"], [4, 5.2, -0.12, 2.25, "door", 1, 1], [25, 26.5, 1, 2.35, "glass", 2, 1], [35.2, 36.7, 1, 2.35, "glass", 2, 1], [29, 31.4, 0.9, 2.9, "blind"], [19, 21.4, 0.9, 2.9, "blind"]];
    skin(w, "brick", -0.7, LO, op, 0, k); skin(w, "brick", -0.7, HI, [...op.filter((o) => o[0] > k), ...[20.2, 25.7, 30.2, 35.9].map((s) => [s - 0.9, s + 0.9, 4.6, 6.6, "blind"])], k); w.b("precast", -0.1, 3.9, -0.7, 0.55, 0, 0.1, "0b"); w.b("precast", 5.3, w.len + 0.1, -0.7, 0.55, 0, 0.1, "0b"); w.b("precast", -0.14, w.len + 0.14, 3.5, 3.85, 0, 0.14); cornice(w, LO, LOWR, 1, 0, 0, k); cornice(w, HI, LOWR, 0, 1, k);
    face("brick", [[XM, LO, N], [XM, LO, N + 0.32], [XM, HI, N + 0.32], [XM, HI, N]], [1, 0, 0]); for (const s of [12, 17, 23.2, 28, 33.3, 38.6]) { pier(w, s, 0.55, 3.5); pier(w, s, 3.85, (s > k ? HI : LO) - 0.95); }
    for (const s of [25.75, 35.95]) { w.b("metal", s - 0.95, s + 0.95, 2.72, 2.84, 0, 0.55); w.b("metal", s - 0.8, s + 0.8, 0.72, 0.8, 0.1, 0.32); } for (const s of [6.6, 11, 17.9, 32.4]) w.b("dark", s - 0.12, s + 0.12, 4.15, 4.4, 0, 0.22); }
  // west wall over the covered patio
  const shed = (x) => 3.9 + 0.5 * (x + 22.6) / 4.6, WN = -9.9, WS = 10.7;
  { const w = wall([X0, N], [X0, S1], [-1, 0]), L = w.len; skin(w, "brick", -0.7, HI, [3.2, 17.9].map((s) => [s - 0.95, s + 0.95, 5.1, 7, "glass", 2, 2])); cornice(w, HI, LOWR, 0, 0, 0, 6.7); cornice(w, HI, MAIN, 0, 0, 6.7); for (const s of [0.34, 5.4, 15.7, L - 0.34]) pier(w, s, 4.6, HI - 0.95); w.b("dark", L / 2 - 3.2, L / 2 + 3.2, 5.45, 5.6, 0, 0.12); word(w, "name", L / 2, 5.6, 1.1, 0.16);
    const XW = -22.6, f = wall([XW, WN], [XW, WS], [-1, 0]), bays = [0, 1, 2, 3, 4].map((i) => [0.6 + i * 4.0, 3.95 + i * 4.0, 0.55, 3.05, "glass", 4, 3]); skin(f, "brick", -0.75, 3.9, bays); f.b("precast", -0.1, f.len + 0.1, -0.75, 0.38, 0, 0.1, "0b"); for (let i = 0; i <= 5; i++) { const s = Math.min(f.len - 0.27, Math.max(0.27, 0.27 + i * 4.01)); pier(f, s, 0.38, 3.55, 0.25); }
    for (const [z, d] of [[WN, -1], [WS, 1]]) { const e = wall([XW, z], [X0, z], [0, d]); skin(e, "brick", -0.75, 3.9, d > 0 ? [[1.3, 3.3, -0.1, 2.9, "glass", 2, 1]] : [[0.8, 3.8, 0.55, 3.05, "glass", 3, 3]]); face("brick", [[XW, 3.9, z], [X0, 3.9, z], [X0, 4.4, z]], [0, 0, d]); if (d < 0) e.b("precast", -0.1, e.len, -0.75, 0.38, 0, 0.1, "0b"); }
    const a = XW - 0.45, ya = shed(a), R = (x, z, h = 0) => [x, shed(x) + h, z]; face("metal", [R(a, WN - 0.3, 0.12), R(X0, WN - 0.3, 0.12), R(X0, WS + 0.3, 0.12), R(a, WS + 0.3, 0.12)], [0, 1, 0]); face("metal", [R(a, WN - 0.3), R(XW, WN - 0.3), R(XW, WS + 0.3), R(a, WS + 0.3)], [0, -1, 0]); for (const [z, d] of [[WN - 0.3, -1], [WS + 0.3, 1]]) { face("metal", [R(a, z), R(X0, z), R(X0, z, 0.12), R(a, z, 0.12)], [0, 0, d]); face("metal", [R(XW, z), R(X0, z), R(X0, z - d * 0.3), R(XW, z - d * 0.3)], [0, -1, 0]); }
    box("dark", a - 0.12, a, ya - 0.04, ya + 0.14, WN - 0.3, WS + 0.3, ""); for (let z = WN + 0.1; z < WS + 0.2; z += 0.5) hexa("metal", [R(a, z - 0.02, 0.12), R(X0, z - 0.02, 0.12), R(X0, z + 0.02, 0.12), R(a, z + 0.02, 0.12), R(a, z - 0.02, 0.17), R(X0, z - 0.02, 0.17), R(X0, z + 0.02, 0.17), R(a, z + 0.02, 0.17)], "b13"); }
  // roofs: the sunken service roof on the north, the main roof, and everything on them
  const ZS = -3.9; flatRing("roof", [[X0, N], [X1, N], [X1, ZS], [X0, ZS]], LOWR); face("roof", [[X0, LOWR, ZS], [X1, LOWR, ZS], [X1, MAIN + 0.12, ZS], [X0, MAIN + 0.12, ZS]], [0, 0, -1]); box("metal", X0 + 0.32, X1 - 0.32, MAIN, MAIN + 0.14, ZS - 0.05, ZS + 0.2, "");
  flatRing("roof", [[X0, ZS + 0.01], [X1, ZS + 0.01], [X1, PZ], [PX, PZ], [PX, S2], [XM, S2], [XM, S1], [T1, S1], [T1, TZ], [T0, TZ], [T0, S1], [X0, S1]], MAIN);
  const rtu = (x0, x1, z0, z1, y, h, fans) => { box("dark", x0 + 0.1, x1 - 0.1, y, y + 0.3, z0 + 0.1, z1 - 0.1); box("unit", x0, x1, y + 0.3, y + h, z0, z1, ""); for (let i = 0; i < 4; i++) box("dark", x0 - 0.02, x0, y + 0.5 + i * 0.25, y + 0.62 + i * 0.25, z0 + 0.3, z1 - 0.3, ""); for (let i = 0; i < fans; i++) { const x = x0 + (x1 - x0) * (i + 0.5) / fans; cyl("dark", x, y + h, z1 - 0.6, 0.36, 0.08, 12); } };
  const R = LOWR; rtu(-15.6, -12.5, -7.5, -4.6, R, 1.7, 3); rtu(-8.2, -5.1, -6.9, -4.4, R, 1.6, 2); rtu(9.7, 12.8, -8.1, -5.4, R, 1.8, 3); rtu(15.9, 18.9, -7.7, -5.1, R, 1.8, 3); rtu(-7.9, -5, 0.5, 3.4, MAIN, 1.6, 3); rtu(-11.4, -8.6, 4.4, 7.7, MAIN, 1.7, 2);
  box("metal", -17.1, -16.1, R + 0.5, R + 1.5, -9.4, -5.2, ""); box("metal", -16.1, -15.66, R + 0.5, R + 1.5, -6.2, -5.2, ""); box("metal", -8.2, -7.3, MAIN + 0.14, MAIN + 0.5, -3.9, -1, ""); box("metal", 13.3, 14.9, R + 0.4, R + 1.7, -9.8, -6.2, ""); box("metal", 12.8, 15.86, R + 0.4, R + 1.4, -6.9, -5.9, ""); box("metal", -6.5, -5.6, MAIN + 0.2, MAIN + 0.95, -2.4, 0.5, ""); box("metal", -10.4, -9.4, MAIN + 0.2, MAIN + 0.95, 1.2, 4.4, ""); box("unit", 8, 10.7, MAIN, MAIN + 1.3, -2.3, -0.4); box("metal", 10.9, 11.9, MAIN, MAIN + 0.35, 3.2, 4);
  box("roof", 4.6, 7.9, MAIN, 7.95, 7, 9.55);
  for (const [x, z] of [[-11.2, -7.4], [-4.2, -7.6], [0.7, -7.5], [4.6, -7.6], [7.3, -5.7]]) { cyl("unit", x, R, z, 0.28, 0.5); cyl("unit", x, R + 0.5, z, 0.46, 0.32); } for (const [x, z, y] of [[-9.6, -8.6, R], [-8, -8.7, R], [-6.9, -8.8, R], [13.1, 1.2, MAIN], [8.2, 1.4, MAIN], [11.1, 2.6, MAIN], [8, 6, MAIN], [-2, 4, MAIN], [18, -1, MAIN]]) cyl("metal", x, y, z, 0.09, 0.55, 6);

  // ---- the ground, in map directions ----
  at = "r";
  const tris = []; for (let j = 0; j < GZ.length - 1; j++) for (let i = 0; i < GX.length - 1; i++) { const a = [GX[i], GZ[j]], b = [GX[i + 1], GZ[j]], c = [GX[i], GZ[j + 1]], d = [GX[i + 1], GZ[j + 1]]; tris.push([a, b, d], [a, d, c]); }
  const area2 = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const clip = (P, T) => { for (let k = 0; k < 3 && P.length; k++) { const a = T[k], b = T[(k + 1) % 3], sg = Math.sign(area2(a, b, T[(k + 2) % 3])), Q = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = area2(a, b, p) * sg, v = area2(a, b, q) * sg; if (u >= 0) Q.push(p); if ((u > 0 && v < 0) || (u < 0 && v > 0)) { const t = u / (u - v); Q.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); P = Q; } return P; };
  const size = (P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  const drape = (m, ring, dy) => { for (const t of THREE.ShapeUtils.triangulateShape(ring.map(([x, z]) => new THREE.Vector2(x, z)), [])) { const P = t.map((i) => ring[i]), x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), z0 = Math.min(...P.map((p) => p[1])), z1 = Math.max(...P.map((p) => p[1]));
      for (const T of tris) { if (T[0][0] >= x1 || T[1][0] <= x0 && T[2][0] <= x0 || T[0][1] >= z1 || T[2][1] <= z0) continue; const Q = clip(P, T); if (Q.length > 2 && size(Q) > 1e-4) face(m, Q.map(([x, z]) => [x, ground(x, z) + dy, z]), [0, 1, 0]); } } };
  const edge = (m, ring, y0, y1, closed = true) => { const sg = Math.sign(ring.reduce((s, p, i) => { const q = ring[(i + 1) % ring.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)); ring.forEach((p, i) => { if (!closed && i === ring.length - 1) return; const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(L / 4)); for (let k = 0; k < n; k++) { const c = [k, k + 1].map((t) => [p[0] + (q[0] - p[0]) * t / n, p[1] + (q[1] - p[1]) * t / n]); face(m, [[c[0][0], ground(...c[0]) + y0, c[0][1]], [c[1][0], ground(...c[1]) + y0, c[1][1]], [c[1][0], ground(...c[1]) + y1, c[1][1]], [c[0][0], ground(...c[0]) + y1, c[0][1]]], [(q[1] - p[1]) * sg, 0, -(q[0] - p[0]) * sg]); } }); };
  const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const soft = (x0, z0, x1, z1, r) => [[x0 + r, z0 + r, 180], [x1 - r, z0 + r, 270], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, 90]].flatMap(([x, z, a]) => [0, 30, 60, 90].map((d) => [x + r * Math.cos((a + d) * Math.PI / 180), z + r * Math.sin((a + d) * Math.PI / 180)]));
  const inset = (ring, d) => { const n = ring.length, sg = Math.sign(ring.reduce((s, p, i) => { const q = ring[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)); return ring.map((p, i) => { const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v), n1 = [-u[1] / lu * sg, u[0] / lu * sg], n2 = [-v[1] / lv * sg, v[0] / lv * sg], k = Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] + (n1[0] + n2[0]) * d / k, p[1] + (n1[1] + n2[1]) * d / k]; }); };
  const island = (ring, soil = "grass") => { drape("conc", ring, 0.13); edge("conc", ring, -0.02, 0.13); drape(soil, inset(ring, 0.17), 0.19); };
  const stripe = (m, a, b, w, dy = 0.07) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L * w / 2, (b[0] - a[0]) / L * w / 2]; drape(m, [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], dy); };
  const hatch = (x0, z0, x1, z1) => { stripe("yellow", [x0, z0], [x0, z1], 0.1); stripe("yellow", [x1, z0], [x1, z1], 0.1); const v = z1 - z0 > x1 - x0, L = v ? z1 - z0 : x1 - x0, k = v ? x1 - x0 : z1 - z0; for (let t = 0.2; t + k * 0.6 < L; t += 1) stripe("yellow", v ? [x0 + 0.06, z0 + t + k * 0.6] : [x0 + t, z1], v ? [x1 - 0.06, z0 + t] : [x0 + t + k * 0.6, z0], 0.14); };

  drape("asph", LOT, 0);
  // the drive-through's outer lane, pale concrete: from the southeast, up the east side, round and west along the north wall
  drape("conc", [[46, 41.2], [49, 38.7], [52.6, 35.2], [54.4, 31], [54.2, 12], [53.4, -6], [52.2, -11.2], [49.4, -15.2], [45, -17.3], [30, -17.3], [0, -16.6], [-24.6, -15.9], [-24.6, -13.7], [0, -14.2], [22, -14.3], [40, -14.4], [44.5, -13.2], [48, -9.6], [49.6, -5], [50.2, 8], [51, 28], [49.8, 32.6], [46.4, 36.4], [44.8, 38]], 0.04);
  // beds and hedges along the edges
  const north = [[-41.4, -16.4], [-28, -16.6], [0, -17], [30, -17.7], [45, -17.7], [49.6, -15.6], [52.5, -11.4], [53.8, -6], [54.6, 12], [54.8, 31], [53, 35.4], [49.3, 39], [46.2, 41.6], [45.6, 42.2], [45.6, 49.2], [58.35, 49.2], [57.85, 36], [55.7, -21.1], [30, -20.3], [0, -19.3], [-30, -18.4], [-41.4, -18]];
  drape("mulch", north, 0.12); edge("conc", north.slice(0, 15), -0.02, 0.13, false); for (let i = 1; i < 14; i++) stripe("conc", north[i - 1], north[i], 0.18, 0.15);
  // the wall and fence along the north edge
  { const P = [[-41.4, -18], [-30, -18.4], [0, -19.3], [30, -20.3], [55.7, -21.1]], LOW = [-0.9, -1.1, -2.1, -2.75, -3.25]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], y = (p) => ground(...p) + 0.35, lo = (k) => (drop ? LOW[k] : -0.84); hexa("conc", [[a[0], lo(i - 1), a[1] - 0.3], [b[0], lo(i), b[1] - 0.3], [b[0], lo(i), b[1]], [a[0], lo(i - 1), a[1]], [a[0], y(a), a[1] - 0.3], [b[0], y(b), b[1] - 0.3], [b[0], y(b), b[1]], [a[0], y(a), a[1]]], "b"); } }
  const posts = []; const fence = (pts, h, lift, bay = 2.4, bars = 7) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / bay), Y = (p) => ground(...p) + lift, q = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], e = [(b[1] - a[1]) / L * 0.02, -(b[0] - a[0]) / L * 0.02];
      for (let k = 0; k < n; k++) { const u = q(k / n), v = q((k + 1) / n); for (const y of bars > 7 ? [0.15, h - 0.45, h - 0.28] : [0.15, h - 0.12]) for (const s of [1, -1]) face("dark", [[u[0] + e[0] * s, Y(u) + y, u[1] + e[1] * s], [v[0] + e[0] * s, Y(v) + y, v[1] + e[1] * s], [v[0] + e[0] * s, Y(v) + y + 0.05, v[1] + e[1] * s], [u[0] + e[0] * s, Y(u) + y + 0.05, u[1] + e[1] * s]], [e[0] * s, 0, e[1] * s]); posts.push([...u, Y(u), 0.07, h]); for (let j = 1; j < bars; j++) { const p = q((k + j / bars) / n); posts.push([...p, Y(p), 0.02, h - (bars > 7 ? 0.1 : 0.04)]); } } posts.push([...b, Y(b), 0.07, h]); } };
  fence([[-41.2, -18.15], [-30, -18.55], [0, -19.45], [30, -20.45], [55.6, -21.25]], 1.3, 0.35);
  // the beds along Clinton and Taylor Sts, each with a low iron fence
  for (const b of [rect(-41.4, -9.4, -40, 11), rect(-41.4, 30, -39, 43.4), rect(-41.4, 43.4, -38.2, 49.2), rect(-38.2, 47.3, -22.4, 49.2), rect(-20.2, 47.3, 4.6, 49.2), rect(12.6, 47.3, 28.9, 49.2), rect(30.6, 47.3, 45.6, 49.2)]) { drape("mulch", b, 0.12); edge("conc", b, -0.02, 0.125); }
  fence([[-40.6, 30.2], [-40.6, 48.4]], 1.1, 0.1); for (const [a, b] of [[-40.6, -22.6], [-20, 4.4], [12.8, 28.7], [30.8, 57.9]]) fence([[a, 48.4], [b, 48.4]], 1.85, 0.1, 1.87, 14);   // Taylor St's: height, posts, bars and rails from the photo fence([[-40.7, -9.2], [-40.7, 10.8]], 1.1, 0.1);
  // curbed islands
  for (const r of [soft(-41.2, -12.3, -34, -8.6, 1.2), soft(-41.2, 11.8, -33.8, 17, 1.2), soft(-41.2, 25.7, -33.4, 29.6, 1.5), soft(1, 23.4, 4.4, 35.4, 1.2), soft(30.2, 23.6, 32.8, 34.4, 1.2), soft(40, 30.6, 46.4, 33.9, 1.5), soft(30.2, 14.8, 32.5, 17.4, 0.9), soft(0.6, 41.6, 4.6, 47.2, 1.2), soft(12.6, 41.6, 16.6, 47.2, 1.2)]) island(r);
  island([[-27.8, 24], [-22.6, 25.6], [-22.6, 35.8], [-24.6, 35], [-26.6, 32], [-27.6, 28]]); island([[39.4, -11.4], [42.2, -10.8], [44.6, -8.6], [46.1, -5], [46.6, -0.4], [39.4, -0.4]]);
  // red pavers round the building, and its beds
  const pave = (r) => { drape("paver", r, 0.06); }; pave([[-27.5, 9.7], [-22, 9.7], [-4, 9.5], [20, 8.6], [20, 2.6], [26.6, 2.6], [26.6, 14.8], [30, 14.8], [30, 17.4], [25.8, 17.4], [25.8, 12.6], [-3.2, 12.6], [-3.2, 17.9], [-26.4, 17.9]]); pave([[-27.6, -9.6], [-22.9, -9.6], [-22.9, -3.6], [-27.6, -3.6]]); pave([[45, 1.2], [46.5, 1.2], [46.8, 30.2], [45.6, 30.2]]);
  for (const r of [rect(-27.5, -3.5, -23.2, 9.6), rect(-24.2, 12.6, -13.9, 16), rect(-7.2, 13.8, -3.4, 17.6), rect(21.2, 12.5, 25.6, 17.2)]) { drape("grass", r, 0.2); edge("conc", r, 0.02, 0.2); }
  drape("conc", rect(-22.3, 24.4, -20.9, 36), 0.05); drape("conc", rect(-22.3, 43.2, -20.3, 49.2), 0.05); drape("conc", rect(28.5, 24, 30, 35.6), 0.05); drape("conc", rect(29, 41.2, 30.5, 49.2), 0.05); drape("conc", rect(26.6, -6.6, 30.6, 0), 0.05);
  if (parking) {
    const bays = (x0, x1, n, z0, z1) => { for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; stripe("line", [x, z0], [x, z1], 0.1); } }, side = (z0, z1, n, x0, x1) => { for (let i = 0; i <= n; i++) { const z = z0 + (z1 - z0) * i / n; stripe("line", [x0, z], [x1, z], 0.1); } };
    bays(-3, 21, 9, 13, 18); bays(-20.6, 0.8, 8, 24.8, 30.1); bays(-20.6, 0.8, 8, 30.5, 35.8); bays(4.7, 28.2, 9, 24.4, 29.7); bays(4.7, 28.2, 9, 30.1, 35.4); bays(-30, -22.7, 3, 42.4, 47); bays(-20, 0.2, 8, 42.2, 47); bays(17, 28.6, 4, 41.8, 47); bays(30.9, 45, 5, 41.4, 47); side(-4, 11, 6, -39.6, -33.6); side(30.2, 43, 5, -38.6, -32.8); side(0.2, 14, 5, 27, 32.4); side(2.4, 30.4, 10, 40, 44.8);
    stripe("line", [-20.6, 30.3], [0.8, 30.3], 0.1); stripe("line", [4.7, 29.9], [28.2, 29.9], 0.1); for (const [x, z] of [[3.1, 17], [-4.6, 25.6], [-1.7, 17]]) { drape("line", rect(x - 0.6, z - 0.6, x + 0.6, z + 0.6), 0.07); drape("car1", rect(x - 0.32, z - 0.35, x + 0.25, z + 0.35), 0.09); }
  }
  hatch(-22.8, 18.6, -21.3, 24.2); hatch(-22.2, 36.3, -20.7, 42.9); hatch(-8.9, 18.4, -6.6, 24.4); hatch(28.6, 17.8, 30, 23.6); hatch(29, 35.9, 30.5, 41); hatch(-33.4, 17.4, -26.6, 18.7);
  for (const [a, b] of [[[-39.9, 19], [-39.9, 21.9]], [[-25.3, -15.5], [-25.3, -9.4]], [[5, 48.3], [8.6, 48.3]], [[-29.8, 28.6], [-27.8, 28.6]]]) stripe("line", a, b, 0.5);
  const arrow = (x, z, dx, dz) => { const p = (u, v) => [x + dx * u - dz * v, z + dz * u + dx * v]; drape("yellow", [p(-1, -0.07), p(0.2, -0.07), p(0.2, -0.3), p(1, 0), p(0.2, 0.3), p(0.2, 0.07), p(-1, 0.07)], 0.07); }; for (const a of [[-31.3, 31, 0, 1], [1.6, 37.2, -1, 0], [13.6, 36.8, -1, 0], [34.6, 28, 0, 1], [38, 27.6, 0, -1], [48.9, 15.8, 0, -1], [52.4, 16, 0, -1], [-37, 20.6, -1, 0], [7.2, 45.6, 0, 1]]) arrow(...a);

  // ---- things standing on the lot ----
  { const y = ground(35, -5), T = 2; for (const [x0, x1, z0, z1] of [[31.2, 39.2, -9.9, -9.6], [31.2, 31.5, -9.6, -1.2], [38.9, 39.2, -9.6, -1.2]]) { box("brick", x0, x1, y - 0.3, T - 0.12, z0, z1); box("precast", x0 - 0.05, x1 + 0.05, T - 0.12, T, z0 - 0.05, z1 + (z1 > -2 ? 0.05 : -0.05), ""); } box("conc", 31.5, 38.9, y - 0.2, y + 0.1, -9.6, -1.2);
    for (const x of [31.5, 35.2]) { box("wood", x + 0.05, x + 3.6, y + 0.2, T - 0.25, -1.3, -1.2, ""); box("dark", x + 0.05, x + 3.6, y + 0.9, y + 1, -1.2, -1.15, ""); } for (const [x0, x1, z0, z1, h] of [[32.8, 35.6, -5.8, -2.4, 1.2], [36.3, 38.4, -6.4, -4, 1.35], [36.3, 38.4, -3.6, -1.7, 1.1]]) { box("bin", x0, x1, y + 0.15, y + h, z0, z1); box("dark", x0 - 0.04, x1 + 0.04, y + h, y + h + 0.06, z0 - 0.04, z1 + 0.04, ""); }
    box("bin", 27.5, 29.1, ground(28, -3), ground(28, -3) + 1.45, -4.1, -2.6); for (const x of [27.4, 28.3, 29.2]) cyl("yellow", x, ground(x, -5.8), -5.8, 0.1, 1.1); for (const [x, z] of [[22.9, -11.1], [-18.8, -11.3], [5, -11.3]]) cyl("yellow", x, ground(x, z), z, 0.09, 1.05); }
  for (const [x, z, dx, dz] of [[-33.3, -16.9, 0, 1], [9, -17.4, 0, 1], [35.2, -12.4, 0, -1], [45.9, 0.4, -1, 0], [46.1, 22.8, -1, 0], [3, 29.4, 1, 0], [31.6, 29, -1, 0], [-25.4, 30.6, 1, 0], [43.4, 48, 0, -1], [-20.9, -16.9, 0, 1]]) { const y = ground(x, z); cyl("conc", x, y, z, 0.28, 0.75); cyl("dark", x, y + 0.75, z, 0.08, 6.8, 6); box("dark", x + Math.min(0, dx) * 0.9 - 0.14, x + Math.max(0, dx) * 0.9 + 0.14, y + 7.5, y + 7.62, z + Math.min(0, dz) * 0.9 - 0.14, z + Math.max(0, dz) * 0.9 + 0.14, ""); }
  // signs: a panel w wide (along z when ns, else along x), words on both faces
  const board = (key, x, z, y0, h, ns) => { const [, , ww, hh] = WORD[key], w = h * ww / hh / 2, t = 0.07; if (ns) box("dark", x - t, x + t, y0, y0 + h, z - w, z + w, ""); else box("dark", x - w, x + w, y0, y0 + h, z - t, z + t, ""); for (const d of [1, -1]) word(ns ? wall([x, z - w], [x, z + w], [d, 0]) : wall([x - w, z], [x + w, z], [0, d]), key, w, y0, h, t + 0.02); };
  { const y = ground(51.4, 44); for (const z of [43.2, 44.8]) cyl("dark", 51.4, y, z, 0.14, 7.2 - y); board("tall", 51.4, 44, 7.1, 1, true); box("dark", 51.25, 51.55, 6.95, 7.1, 41.9, 46.1, ""); const q = ground(-35.6, 46.4); box("brick", -36, -35.2, q, q + 1.5, 44.5, 48.1); box("precast", -36.1, -35.1, q + 1.5, q + 1.65, 44.4, 48.2, ""); board("tall", -35.6, 46.3, q + 1.75, 0.85, true); box("precast", -35.75, -35.45, q + 1.65, q + 1.75, 44.6, 48, ""); }
  for (const [k, x, z, ns] of [["enter", -40.8, 25.4, false], ["exit", -40.8, 18, false], ["exit", 4.9, 47.9, true], ["enter", 12.2, 47.9, true], ["drive", 45.5, 40.3, false], ["noright", -24, -10.8, false], ["exit", -39.6, -9.9, false]]) { const y = ground(x, z); cyl("dark", x, y, z, 0.05, 0.95, 6); board(k, x, z, y + 0.9, 0.5, ns); }
  { const y = ground(46, -2.6) + 0.15; box("dark", 45.7, 45.9, y, y + 0.7, -3.3, -1.9); word(wall([45.9, -3.1], [45.9, -2.1], [1, 0]), "menu", 0.5, y + 0.75, 1.75, 0.02); box("dark", 45.7, 45.9, y + 0.7, y + 2.55, -3.1, -2.1, ""); }
  for (const [x, z] of [[-9.5, 16.4], [-15.2, 12.3], [24.4, 8.6]]) { const [u, v] = [x, z], y = ground(u, v) + 0.06; box("wood", u - 0.9, u + 0.9, y + 0.4, y + 0.47, v - 0.22, v + 0.22, ""); for (const d of [-0.7, 0.7]) box("dark", u + d - 0.04, u + d + 0.04, y, y + 0.4, v - 0.18, v + 0.18); }
  if (parking) for (const [x, z, deg, k] of CARS) { const a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), y = ground(x, z) + 0.04, P = (u, h, v) => [x + u * ca - v * sa, y + h, z + u * sa + v * ca], f = k === 0 && hash(x, z, 1) > 0.5 ? 1.2 : 1;
    const slab = (m, w0, w1, h0, h1, a0, b0, a1, b1, skip) => hexa(m, [P(-w0, h0, a0), P(w0, h0, a0), P(w0, h0, b0), P(-w0, h0, b0), P(-w1, h1, a1), P(w1, h1, a1), P(w1, h1, b1), P(-w1, h1, b1)], skip);
    slab("car" + k, 0.9, 0.93, 0.28, 0.66, -2.25, 2.25, -2.32, 2.3, "t"); slab("car" + k, 0.93, 0.84, 0.66, 0.92 * f, -2.32, 2.3, -2.1, 2.2, "b"); slab("glass", 0.82, 0.68, 0.92 * f, 1.4 * f, -1.15, 1.9, -0.45, 1.35, "bt"); slab("car" + k, 0.69, 0.66, 1.4 * f, 1.46 * f, -0.48, 1.38, -0.4, 1.3, "b"); for (const v of [-1.4, 1.4]) slab("dark", 0.91, 0.91, 0, 0.62, v - 0.24, v + 0.24, v - 0.24, v + 0.24, "b"); }

  // ---- everything merged, then the repeated parts ----
  for (const b of Object.values(batches)) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); const m = new THREE.Mesh(g, M[b.m].mat); m.name = b.m; m.castShadow = m.receiveShadow = true; b.g.add(m); }
  const o = new THREE.Object3D(), many = (geo, m, list, name) => { const I = new THREE.InstancedMesh(geo, M[m].mat, list.length); I.name = name; I.castShadow = I.receiveShadow = true; list.forEach(([x, y, z, sx, sy, sz, ry = 0, tint], i) => { o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.y = ry; o.updateMatrix(); I.setMatrixAt(i, o.matrix); if (tint) I.setColorAt(i, new THREE.Color(tint, tint, tint * 0.95)); }); root.add(I); };
  many(new THREE.CylinderGeometry(0.7, 0.7, 1, 4, 1, true).rotateY(Math.PI / 4).translate(0, 0.5, 0), "dark", posts.map(([x, z, y, w, h]) => [x, y, z, w, h, w]), "fence");
  const rough = (geo, k) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + k * (hash(Math.round(x * 50), Math.round(y * 50), Math.round(z * 50)) - 0.5); p.setXYZ(i, x * f, y * f, z * f); } if (geo.index) geo.computeVertexNormals(); return geo; };
  const crowns = TREES.flatMap(([x, z, h]) => { const y = ground(x, z), r = h * 0.24; return [0, 1, 2, 3].map((i) => { const a = i * 2.1 + rnd() * 2, d = i === 3 ? 0 : r * 0.55, s = r * (0.72 + rnd() * 0.25); return [x + Math.cos(a) * d, y + (i === 3 ? h - s * 0.95 : h * 0.55 + rnd() * h * 0.1), z + Math.sin(a) * d, s, s * 0.95, s, rnd() * 6, 0.85 + rnd() * 0.3]; }); });
  many(rough(new THREE.IcosahedronGeometry(1, 1), 0.4), "leaf", crowns, "crowns"); many(new THREE.CylinderGeometry(0.6, 1, 1, 6, 1, true).translate(0, 0.5, 0), "bark", TREES.map(([x, z, h]) => [x, ground(x, z), z, 0.11, h * 0.62, 0.11]), "trunks");
  const bush = []; const line = (a, b, step, r, h) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / step); for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; bush.push([x, ground(x, z) + h * 0.4, z, r * (0.95 + rnd() * 0.15), h * (0.58 + rnd() * 0.06), r * (0.95 + rnd() * 0.15), rnd() * 6, 0.85 + rnd() * 0.25]); } };
  line([54.5, -12], [55.6, 12], 1.5, 0.95, 1.5); line([55.7, 13.5], [56.6, 46.5], 1.5, 0.95, 1.5); line([-29, -17.9], [0, -18.7], 1.5, 0.6, 0.9); line([1.5, -18.7], [44.5, -20], 1.5, 0.6, 0.9); line([0, -17.6], [44.5, -18.6], 1.6, 0.5, 0.75);   // clipped hedges, in the aerial
  for (let i = 0; i < 26; i++) { const t = i / 26, x = 50 + (i % 5) * 1.05, z = 37.4 + Math.floor(i / 5) * 1.25 + (i % 2) * 0.4; if (x + z < 90.5 || (Math.abs(x - 51.4) < 0.6 && z > 41.5)) continue; bush.push([x, ground(x, z) + 0.3, z, 0.42, 0.36, 0.42, t * 6, 1.1]); }
  for (const [x0, z0, x1, z1, n] of [[-23.6, 13, -14.4, 15.5, 12], [-27, -3, -23.8, 9, 12], [21.8, 13, 25, 16.8, 7], [-6.8, 14.2, -3.9, 17.2, 5], [-38, 47.7, -23, 48.1, 9], [-19.6, 47.7, 0, 48.1, 11], [17, 47.7, 28, 48.1, 7], [31, 47.7, 45, 48.1, 9]]) for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + 0.5) / n, z = z0 + (z1 - z0) * hash(i, x0, 4), s = 0.36 + 0.2 * hash(i, z0, 5); bush.push([x, ground(x, z) + 0.15 + s * 0.5, z, s, s * 0.85, s, i, 0.95 + 0.3 * hash(i, x1, 6)]); }
  many(rough(new THREE.SphereGeometry(1, 6, 4), 0.18), "hedge", bush, "shrubs");
  return root;
}
