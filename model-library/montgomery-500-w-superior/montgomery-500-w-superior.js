/*
 * The Montgomery, 500 W Superior St, River North, Chicago: the former Montgomery Ward headquarters tower, designed by Minoru
 * Yamasaki, completed in 1972 and converted to condominiums in 2004-2006. For Chicago Cityscape's Development Map.
 * It replaces one OpenStreetMap building, way 210307636 (the tower and its garage are a single outline there).
 *
 * What it draws, in local meters from MONTGOMERY_500_W_SUPERIOR_CENTRE (x east, z south, y up from the street):
 *   - The tower, 71.4 x 31.8 m, 118 m to the parapet and 123 m to the top of the elevator house, turned 1.15 degrees. Four blind corners clad in pale travertine, 9.3 m wide on the long
 *     sides, standing 2.8 m in front of the curtain wall. 35 bays of paired blue panes, white bands and mullions, dark vents
 *     under the panes, taller rows at the top.
 *   - The 5.8 m slot in each narrow end, with the balconies the conversion added.
 *   - The roof: parapets, the cream elevator house, four lower penthouse boxes, the shared deck, the private terraces, vents.
 *   - The garage: a round ramp drum and a straight wing, greenish glass with white fins under a gray metal band, an open top deck.
 *   - The lot: the north garden and patio, the two-loop entrance court, the blue glass canopy, beds, hedges and trees.
 *
 * Where the numbers come from (sources and licenses: montgomery-500-w-superior.md):
 *   - Published: the height (123.04 m), the dates, the architect, 28 floors.
 *   - Measured on Cook County's 2025 orthophoto, checked against OpenStreetMap: every plan dimension (about +-0.5 m), the roof and the lot.
 *   - Measured, Cook County's 2022 LiDAR (ISGS), above the street (180.9 m NAVD88): the garage's deck (21.0 m), parapet (23.1 m)
 *     and glazed eye, the canopy (3.8 m), the heights of the big trees. The LiDAR misses the tower's roof entirely.
 *   - Scaled from two photos, each camera solved against the plan. With the garage's LiDAR height as the yardstick the tower's
 *     parapet comes out at 118 m, so the published 123 m is taken as the top of the elevator house. Floor heights (3.85 m), window
 *     rows, the garage's band and the pier width come from the same two photos (+-1 m on the heights).
 *   - Assumed: everything on the tower below 23 m (no open photo shows it), so also the lobby, and the lower rows;
 *     heights of the roof boxes (from one distant 2022 photo), roof planting, garden furniture, plant species and tree heights;
 *     the garage's south door; slight color variation in the stone.
 * Left out: the Chase branch and its drive-through (another building, in the block's north-west corner), cars, signs.
 *
 * 36,743 triangles, 5 materials. The textures are painted on canvases, so it needs a browser.
 */
export const MONTGOMERY_500_W_SUPERIOR_CENTRE = [-87.642106, 41.895943];
const LON0 = MONTGOMERY_500_W_SUPERIOR_CENTRE[0], LAT0 = MONTGOMERY_500_W_SUPERIOR_CENTRE[1];
const MX = 111320 * Math.cos(LAT0 * Math.PI / 180), MZ = 111070;
const lonLat = (x, z) => [LON0 + x / MX, LAT0 - z / MZ];
// how far the model reaches, trees included: [west, south, east, north]
export const MONTGOMERY_500_W_SUPERIOR_BBOX = [...lonLat(-69, 51.5), ...lonLat(44.5, -51.5)];

// OpenStreetMap way 210307636, in meters from the center
const OSM_RING = [[8.96,-5.48],[9.2,-7],[9.5,-8.93],[18.46,-8.87],[18.43,-9.8],[18.31,-12.61],[15.7,-13.99],[12.35,-17.7],[11.15,-21.43],[11.59,-26.11],[13.29,-31.21],[16.28,-34.44],[19.88,-36.58],[24.78,-37.97],[27.49,-37.85],[30.87,-36.73],[33.15,-35.74],[35.67,-33.71],[37.35,-31.4],[39.43,-27.35],[39.82,-22.39],[39.72,-19.67],[39.58,-15.73],[39.43,5.51],[37.97,10.3],[34.02,13.89],[31.59,15.18],[28.34,15.37],[24.89,15.37],[21.6,15.33],[20.32,15.69],[19.33,15.97],[18.93,22.79],[9.65,22.84],[7.39,19.83],[-43.51,21.09],[-43.38,23.25],[-51.88,23.38],[-52.29,-7.08],[-44.53,-7.26],[-44.46,-4.18],[-39.02,-4.31],[8.96,-5.48]];
// a function from [lon, lat] to local meters round the given origin
const local = ([lon0, lat0]) => { const k = 111320 * Math.cos(lat0 * Math.PI / 180); return (lon, lat) => [(lon - lon0) * k, (lat0 - lat) * MZ]; };

/** The basemap building this model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function montgomery500WSuperiorBuildingFootprints(origin = MONTGOMERY_500_W_SUPERIOR_CENTRE) {
  const L = local(origin);
  return [OSM_RING.flatMap(([x, z]) => L(...lonLat(x, z)))];
}
export const montgomery500WSuperiorSite = montgomery500WSuperiorBuildingFootprints;

// ---- the tower, in its own frame: u along Superior St to the east, v to the south ----
const TURN = -1.15 * Math.PI / 180, CT = Math.cos(TURN), ST = Math.sin(TURN), TX = -16.4, TZ = 8.55;
const U = 35.7, V = 15.9, PIER = 26.4, WALL = 13.1, SLOT = 2.9, SLOT_IN = U - 1.9;   // half sizes; WALL is the curtain wall's face
const TOP = 118.1, WALL_TOP = 117.6, ROOF = 116.75, HEAD = 116.35;   // corner parapet, wall parapet, roof, top of the glass
const FLOORS = []; for (let i = 0; i <= 24; i++) FLOORS.push(101.9 - 3.85 * i);      // the typical floors, from the top down
// window rows, [sill, head]: the three taller ones at the top, then one for each typical floor down to the lobby
const ROWS = [[112.35, HEAD], [107.85, 111.05], [102.65, 106.45], ...FLOORS.slice(1).map((f) => [f + 0.7, f + 3.5])];
const LOBBY = 8.6;
const GLASS_ROWS = ROWS.filter(([a]) => a > LOBBY);
// the aerial's working crop (13.1 pixels a meter) to local meters: every roof and garden position below is in its pixels
const px = (x, y) => [(x / 2 - 446) / 6.55, (y / 2 - 316) / 6.55];
const PXM = 13.1;

export function buildMontgomery500WSuperior({ THREE, origin = MONTGOMERY_500_W_SUPERIOR_CENTRE }) {
  const [ox, oz] = local(origin)(LON0, LAT0), g = new THREE.Group();
  g.name = "montgomery-500-w-superior";
  g.position.set(ox, 0, oz);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same on every build

  // ======== textures ========
  const tex = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  // travertine: three courses a floor, narrow upright panels, joints staggered; one tile is 9.6 x 7.68 m (two floors)
  const stone = tex(1024, 820, (c, w, h) => {
    const rows = 6, cols = 16, ph = h / rows, pw = w / cols;
    for (let r = 0; r < rows; r++) for (let k = -1; k < cols; k++) {
      const v = 243 + Math.round((rnd() - 0.5) * 9), x = k * pw + (r % 2) * pw / 2;
      c.fillStyle = `rgb(${v},${v - 2},${v - 7})`; c.fillRect(x, r * ph, pw + 1, ph + 1);
      for (let s = 0; s < 5; s++) { c.fillStyle = `rgba(150,140,120,${0.03 + rnd() * 0.06})`; c.fillRect(x + rnd() * pw, r * ph, 1 + rnd() * 3, ph); }
      c.fillStyle = "rgba(120,114,100,0.30)"; c.fillRect(x, r * ph, 1.6, ph);
    }
    for (let r = 0; r < rows; r++) { c.fillStyle = "rgba(110,104,92,0.42)"; c.fillRect(0, r * ph, w, 2.4); }
  });
  // a fine near-white grain for roofs, paving and lawn; one tile is 6 m
  const grain = tex(256, 256, (c, w, h) => {
    c.fillStyle = "#f2f2f2"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { const v = 205 + Math.floor(rnd() * 50); c.fillStyle = `rgba(${v},${v},${v},0.6)`; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); }
  });

  // ======== geometry, gathered into one mesh for each material ========
  const mats = {
    stone: new THREE.MeshStandardMaterial({ map: stone, vertexColors: true, roughness: 0.9, metalness: 0 }),
    paint: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05 }),
    glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15 }),
    ground: new THREE.MeshStandardMaterial({ map: grain, vertexColors: true, roughness: 0.95, metalness: 0 }),
    leaf: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }),
  };
  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [], c: [] }]));
  const col = new THREE.Color(), cache = {};
  const rgb = (hex, f = 1) => { const a = cache[hex] || (cache[hex] = col.set(hex).toArray()); return a.map((v) => v * f); };
  // one triangle: corners, normals (one, or one for each corner), texture coordinates in meters over the tile size, color
  const tri = (bin, a, b, c, n, uv, color) => {
    const B = bins[bin];
    [a, b, c].forEach((q, i) => { B.p.push(...q); B.n.push(...(Array.isArray(n[0]) ? n[i] : n)); B.t.push(...uv[i]); B.c.push(...color); });
  };
  const S = { stone: [9.6, 7.68], ground: [6, 6] };
  // a flat four-sided face, counterclockwise from outside; walls take their texture along their length and height, floors by x and z
  const quad = (bin, a, b, c, d, color) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    const s = S[bin] || [1, 1], flat = Math.abs(n[1]) > 0.7, alongX = Math.abs(n[2]) > Math.abs(n[0]);
    const uv = (q) => (flat ? [q[0] / s[0], q[2] / s[1]] : [(alongX ? q[0] : q[2]) / s[0], q[1] / s[1]]);
    tri(bin, a, b, c, n, [uv(a), uv(b), uv(c)], color); tri(bin, a, c, d, n, [uv(a), uv(c), uv(d)], color);
  };
  const world = (x, y, z) => [x, y, z], tower = (u, y, v) => [TX + u * CT - v * ST, y, TZ + u * ST + v * CT];
  // a box in a frame; skip lists the faces not to draw: t top, b bottom, n s e w
  const box = (bin, F, x0, x1, y0, y1, z0, z1, hex, { skip = "b", f = 1, top = null } = {}) => {
    const c = rgb(hex, f), q = (p) => F(...p);
    if (!skip.includes("t")) quad(bin, q([x0, y1, z1]), q([x1, y1, z1]), q([x1, y1, z0]), q([x0, y1, z0]), top ? rgb(top) : c);
    if (!skip.includes("b")) quad(bin, q([x0, y0, z0]), q([x1, y0, z0]), q([x1, y0, z1]), q([x0, y0, z1]), c);
    if (!skip.includes("s")) quad(bin, q([x0, y0, z1]), q([x1, y0, z1]), q([x1, y1, z1]), q([x0, y1, z1]), c);
    if (!skip.includes("n")) quad(bin, q([x1, y0, z0]), q([x0, y0, z0]), q([x0, y1, z0]), q([x1, y1, z0]), c);
    if (!skip.includes("e")) quad(bin, q([x1, y0, z1]), q([x1, y0, z0]), q([x1, y1, z0]), q([x1, y1, z1]), c);
    if (!skip.includes("w")) quad(bin, q([x0, y0, z0]), q([x0, y0, z1]), q([x0, y1, z1]), q([x0, y1, z0]), c);
  };
  // a flat polygon of [x, z] points at height y, with optional edge walls down to y0
  const area = (bin, pts, y, hex, { y0 = null, edge = hex } = {}) => {
    const P = pts.map(([x, z]) => new THREE.Vector2(x, z)), cw = THREE.ShapeUtils.isClockWise(P), s = S[bin] || [1, 1], c = rgb(hex);
    if (cw) P.reverse();                                       // (counterclockwise in x-z from here on)
    THREE.ShapeUtils.triangulateShape(P, []).forEach(([i, j, k]) => {
      const t = [P[i], P[j], P[k]]; if ((t[1].x - t[0].x) * (t[2].y - t[0].y) - (t[1].y - t[0].y) * (t[2].x - t[0].x) > 0) t.reverse();
      tri(bin, ...t.map((q) => [q.x, y, q.y]), [0, 1, 0], t.map((q) => [q.x / s[0], q.y / s[1]]), c);
    });
    if (y0 !== null) P.forEach((a, i) => { const b = P[(i + 1) % P.length]; quad(bin, [b.x, y0, b.y], [a.x, y0, a.y], [a.x, y, a.y], [b.x, y, b.y], rgb(edge)); });
  };
  // an upright cylinder with smooth sides
  const drum = (bin, x, z, r, y0, y1, hex, { sides = 10, top = hex, F = world } = {}) => {
    const c = rgb(hex), ct = rgb(top), at = (i) => { const a = i / sides * 2 * Math.PI; return [Math.cos(a), Math.sin(a)]; };
    for (let i = 0; i < sides; i++) {
      const [a, b] = at(i), [d, e] = at(i + 1), n0 = [a, 0, b], n1 = [d, 0, e], z2 = [[0, 0], [0, 0], [0, 0]];
      const A = F(x + a * r, y0, z + b * r), B = F(x + d * r, y0, z + e * r), C = F(x + d * r, y1, z + e * r), D = F(x + a * r, y1, z + b * r);
      tri(bin, B, A, D, [n1, n0, n0], z2, c); tri(bin, B, D, C, [n1, n0, n1], z2, c);
      tri(bin, F(x, y1, z), C, D, [0, 1, 0], z2, ct);
    }
  };

  const WHITE = "#e9ebe9", STONE = "#f4eee1", CREAM = "#e6dbb8", COPING = "#f1f1ec";

  // ======== the tower: four travertine corners ========
  for (const e of [-1, 1]) for (const s of [-1, 1]) {
    const u0 = e < 0 ? -U : PIER, u1 = e < 0 ? -PIER : U, v0 = s < 0 ? -V : SLOT, v1 = s < 0 ? -SLOT : V;
    box("stone", tower, u0, u1, 0, ROOF, v0, v1, STONE, { skip: "bt" });
    // the parapet round the corner's three outer sides, and a short return to the curtain wall's parapet
    const p = 0.5, o = e < 0 ? [-U, -U + p] : [U - p, U], w = s < 0 ? [-V, -V + p] : [V - p, V], i = e < 0 ? [-PIER - p, -PIER] : [PIER, PIER + p];
    const r = s < 0 ? [-V + p, -WALL + p] : [WALL - p, V - p], m = s < 0 ? [-V + p, -SLOT] : [SLOT, V - p];
    for (const [a, b] of [[[u0, u1], w], [o, m], [i, r]]) {
      box("stone", tower, a[0], a[1], ROOF, TOP - 0.12, b[0], b[1], STONE, { skip: "bt" });
      box("paint", tower, a[0] - 0.06, a[1] + 0.06, TOP - 0.12, TOP, b[0] - 0.06, b[1] + 0.06, COPING, { skip: "" });
    }
  }

  // ======== the long sides: glass, white bands, mullions, vents ========
  const BAYS = 35, bay = 2 * PIER / BAYS;
  const PANES = ["#5d87a0", "#557e98", "#6a95ab", "#4d7490", "#7ba5b5", "#54809c"];
  for (const s of [-1, 1]) {
    // depth d in front of the curtain wall's face; side() keeps the box's corners in order on both sides
    const side = (d0, d1) => (s > 0 ? [WALL + d0, WALL + d1] : [-WALL - d1, -WALL - d0]);
    const front = s > 0 ? "s" : "n", back = s > 0 ? "n" : "s";
    const strip = (bin, u0, u1, y0, y1, d, hex, f = 1) => {    // one upright face at depth d
      const v = s * (WALL + d), a = tower(u0, y0, v), b = tower(u1, y0, v), c = tower(u1, y1, v), e = tower(u0, y1, v);
      s > 0 ? quad(bin, a, b, c, e, rgb(hex, f)) : quad(bin, b, a, e, c, rgb(hex, f));
    };
    GLASS_ROWS.forEach(([a, b], r) => {
      // each home's blinds tint a run of panes together
      let tint = 0, left = 0;
      for (let k = 0; k < BAYS; k++) {
        if (left-- <= 0) { tint = Math.floor(rnd() * PANES.length); left = 2 + Math.floor(rnd() * 6); }
        const u = -PIER + k * bay;
        strip("glass", u, u + bay, a + 0.38, b, -0.12, PANES[tint], 0.92 + rnd() * 0.16);
      }
      strip("paint", -PIER, PIER, a, a + 0.38, -0.09, "#3d4448");                                  // the vents under the panes
      box("paint", tower, -PIER, PIER, a + 0.38, a + 0.5, ...side(-0.3, -0.05), WHITE, { skip: back + "ew" });
      if (r === 0) box("paint", tower, -PIER, PIER, b - 0.75, b - 0.67, ...side(-0.3, -0.06), WHITE, { skip: back + "ew" });   // the transom
    });
    // the white band between each two rows; at the top right of the south side one home's glass runs through it
    GLASS_ROWS.forEach(([a], r) => {
      const y0 = r + 1 < GLASS_ROWS.length ? GLASS_ROWS[r + 1][1] : LOBBY, open = r === 0 && s > 0, end = open ? -PIER + 29 * bay : PIER;
      box("paint", tower, -PIER, end, y0, a, ...side(-0.3, 0), WHITE, { skip: back + (open ? "w" : "ew") + "", f: 0.97 });
      if (open) strip("glass", end, PIER, y0, a, -0.12, "#4d7490");
    });
    // the main mullions run the wall's full height; a thin one splits each bay
    for (let k = 0; k <= BAYS; k++) {
      const u = -PIER + k * bay, a = Math.max(-PIER, u - 0.08), b = Math.min(PIER, u + 0.08);
      box("paint", tower, a, b, LOBBY, HEAD, ...side(-0.15, 0.06), WHITE, { skip: "tb" + back });
      if (k < BAYS) strip("paint", u + bay / 2 - 0.045, u + bay / 2 + 0.045, LOBBY + 0.4, 116.25, 0.03, WHITE);
      if (k % 2 === 0) strip("paint", u - 0.025, u + 0.025, HEAD + 0.1, WALL_TOP - 0.15, 0.06, "#b9bcba");   // the parapet panels' joints
    }
    box("paint", tower, -PIER, PIER, HEAD, WALL_TOP - 0.1, ...side(-0.5, 0), WHITE, { skip: "btew" });
    box("paint", tower, -PIER, PIER, WALL_TOP - 0.1, WALL_TOP, ...side(-0.55, 0.08), COPING, { skip: "ew" });
    // the lobby (assumed): tall glass set back behind square columns, under a white soffit
    strip("glass", -PIER, PIER, 0.4, LOBBY, -2.2, "#4b6f80");
    strip("paint", -PIER, PIER, 0, 0.4, -2.14, "#8d8f8c");
    box("paint", tower, -PIER, PIER, LOBBY - 0.4, LOBBY, ...side(-2.3, 0.02), WHITE, { skip: back + "ew", f: 0.95 });
    for (let k = 0; k <= BAYS; k++) strip("paint", Math.max(-PIER, -PIER + k * bay - 0.05), Math.min(PIER, -PIER + k * bay + 0.05), 0.4, LOBBY - 0.4, -2.1, WHITE);
    for (const y of [3.4, 6.6]) strip("paint", -PIER, PIER, y, y + 0.1, -2.05, WHITE);
    for (let k = 5; k < BAYS; k += 5) { const u = -PIER + k * bay; box("stone", tower, u - 0.45, u + 0.45, 0, LOBBY - 0.4, ...side(-1.1, -0.2), STONE, { skip: "tb" }); }
  }

  // ======== the slot in each narrow end, and its balconies ========
  for (const e of [-1, 1]) {
    const face = (bin, y0, y1, v0, v1, d, hex, f = 1) => {     // a face across the slot, d in front of its back wall
      const u = e * (SLOT_IN + d), a = tower(u, y0, v1), b = tower(u, y0, v0), c = tower(u, y1, v0), k = tower(u, y1, v1);
      e > 0 ? quad(bin, a, b, c, k, rgb(hex, f)) : quad(bin, b, a, k, c, rgb(hex, f));
    };
    const out = (d0, d1) => (e > 0 ? [SLOT_IN + d0, SLOT_IN + d1] : [-SLOT_IN - d1, -SLOT_IN - d0]);
    const low = e > 0 ? 22 : LOBBY;                            // the garage hides the east slot below its deck
    face("glass", 0, ROOF, -SLOT, SLOT, 0, "#46687c");
    face("paint", ROOF, WALL_TOP, -SLOT, SLOT, 0.05, WHITE);
    for (const v of [-1.45, 0, 1.45]) face("paint", 0, HEAD, v - 0.04, v + 0.04, 0.06, "#a9b2b4");
    // the blind panels near the top: two on the east; the west has glass there behind plain rails
    if (e > 0) { face("paint", 105.45, 110.05, -SLOT, SLOT, 0.11, "#dfe3e4"); face("paint", 114.05, ROOF, -SLOT, SLOT, 0.11, "#dfe3e4"); }
    else for (const y of [101.55, 104.15, 106.75, 110.45, 113.55]) face("paint", y, y + 0.3, -SLOT, SLOT, 0.11, "#cfd4d4");
    for (const f of (e > 0 ? [110.75, ...FLOORS] : FLOORS.slice(1)).filter((y) => y > low)) {
      const lit = 0.96 + rnd() * 0.08;
      box("paint", tower, ...out(0.02, 2.02), f - 0.28, f, -SLOT + 0.01, SLOT - 0.01, "#d2cfc4", { skip: (e > 0 ? "w" : "e"), f: lit });
      face("glass", f + 0.12, f + 1.0, -SLOT + 0.08, SLOT - 0.08, 1.92, "#a9bfc6", lit);         // the glass rail
      const [r0, r1] = out(1.86, 1.96);
      box("paint", tower, r0, r1, f + 1.02, f + 1.1, -SLOT + 0.03, SLOT - 0.03, "#dfe3e4", { skip: "" });
      for (const v of [-1.45, 0, 1.45]) box("paint", tower, r0, r1, f, f + 1.02, v - 0.03, v + 0.03, "#dfe3e4", { skip: "tb" });
    }
  }

  // ======== the tower's roof ========
  // from the aerial's pixels to the tower's frame
  const roof = (x, y) => { const [X, Z] = px(x, y), a = X - TX, b = Z - TZ; return [a * CT + b * ST, -a * ST + b * CT]; };
  const rbox = (bin, [x0, y0, x1, y1], lo, hi, hex, o) => {    // a box from the aerial, square to the tower
    const [u, v] = roof((x0 + x1) / 2, (y0 + y1) / 2), a = (x1 - x0) / 2 / PXM, b = (y1 - y0) / 2 / PXM;
    box(bin, tower, u - a, u + a, lo, hi, v - b, v + b, hex, o);
  };
  const deck = (u0, u1, v0, v1) => box("ground", tower, u0, u1, ROOF - 0.3, ROOF, v0, v1, "#cfc8b8", { skip: "bnsew" });
  deck(-PIER, PIER, -WALL + 0.4, WALL - 0.4);
  deck(-U + 0.4, -PIER, -V + 0.4, -SLOT); deck(-U + 0.4, -PIER, SLOT, V - 0.4); deck(PIER, U - 0.4, -V + 0.4, -SLOT); deck(PIER, U - 0.4, SLOT, V - 0.4);
  deck(-SLOT_IN, -PIER, -SLOT, SLOT); deck(PIER, SLOT_IN, -SLOT, SLOT);
  // the slots' own parapets: a U round the open top of each
  for (const e of [-1, 1]) {
    const [a, b] = e > 0 ? [SLOT_IN - 0.4, SLOT_IN] : [-SLOT_IN, -SLOT_IN + 0.4];
    box("paint", tower, a, b, ROOF, WALL_TOP, -SLOT - 0.4, SLOT + 0.4, WHITE, { skip: "b" });
    for (const s of [-1, 1]) box("paint", tower, e > 0 ? SLOT_IN : -U + 0.55, e > 0 ? U - 0.55 : -SLOT_IN, ROOF, WALL_TOP, s > 0 ? SLOT : -SLOT - 0.4, s > 0 ? SLOT + 0.4 : -SLOT, WHITE, { skip: "b" });
  }
  // the elevator house: cream walls, a ribbed gray roof with a white rim
  const HOUSE = [278, 612, 365, 768], HT = 122.92;
  rbox("paint", HOUSE, ROOF, HT, CREAM, { skip: "bt" });
  rbox("ground", [283, 617, 360, 763], HT - 0.4, HT - 0.15, "#8d8f90", { skip: "bnsew" });
  for (let k = 0; k < 9; k++) rbox("paint", [286 + k * 8.4, 618, 289 + k * 8.4, 762], HT - 0.15, HT - 0.05, k % 2 ? "#777a7c" : "#a4a6a7");
  for (const r of [[276, 610, 367, 616], [276, 764, 367, 770], [276, 616, 282, 764], [361, 616, 367, 764]]) rbox("paint", r, HT - 0.45, HT + 0.12, COPING, { skip: "" });
  for (const [x, y] of [[317, 672], [319, 744]]) rbox("paint", [x - 7, y - 7, x + 7, y + 7], HT - 0.05, HT + 0.6, "#eeeeec");
  // the four lower penthouse boxes along the middle corridor: pale metal roofs, cream walls, glass toward the terraces
  const HIGH = 120.2;
  for (const [x0, y0, x1, y1, s] of [[616, 675, 750, 730, -1], [865, 668, 1028, 725, -1], [578, 766, 752, 822, 1], [865, 758, 1074, 812, 1]]) {
    rbox("paint", [x0, y0, x1, y1], ROOF, HIGH, CREAM, { skip: "bt" });
    rbox("ground", [x0 - 3, y0 - 3, x1 + 3, y1 + 3], HIGH, HIGH + 0.25, "#ccd0d4", { skip: "" });
    const [m, mid] = roof((x0 + x1) / 2, (y0 + y1) / 2), half = (x1 - x0) / 2 / PXM - 0.6, a = m - half, b = m + half, w = mid + s * ((y1 - y0) / 2 / PXM + 0.06), p = [tower(a, ROOF + 0.25, w), tower(b, ROOF + 0.25, w), tower(b, ROOF + 2.7, w), tower(a, ROOF + 2.7, w)];
    s > 0 ? quad("glass", ...p, rgb("#54788c")) : quad("glass", p[1], p[0], p[3], p[2], rgb("#54788c"));
    for (let k = 1; k * 2.4 < b - a; k++) box("paint", tower, a + k * 2.4 - 0.05, a + k * 2.4 + 0.05, ROOF + 0.25, ROOF + 2.7, s > 0 ? w - 0.03 : w - 0.08, s > 0 ? w + 0.08 : w + 0.03, WHITE, { skip: "tb" });
  }
  // flat finishes: [pixels, color, height above the roof]. Neighbors differ in height by 5 cm or more where they overlap
  const WOOD = "#8f786b", SLATE = "#6f7c80", SEDUM = "#8b944f", TILE = "#c3b8a5";
  for (const [r, c, h] of [[[482, 736, 612, 764], "#b3ada0", 0.06], [[754, 736, 862, 764], "#b3ada0", 0.06], [[1030, 728, 1095, 755], "#b3ada0", 0.06],
    [[268, 772, 478, 893], WOOD, 0.08], [[368, 705, 478, 772], WOOD, 0.08], [[395, 692, 478, 732], SLATE, 0.2], [[360, 820, 480, 893], SLATE, 0.2], [[458, 770, 480, 820], SLATE, 0.2],
    [[240, 812, 266, 935], SLATE, 0.2], [[266, 896, 312, 935], SLATE, 0.2], [[260, 740, 274, 808], SEDUM, 0.25],
    [[738, 606, 838, 722], "#8f7c70", 0.12], [[840, 604, 862, 722], SEDUM, 0.35], [[738, 594, 862, 604], SEDUM, 0.35],
    [[873, 608, 985, 658], SLATE, 0.12], [[985, 600, 1100, 618], "#a9a79c", 0.12], [[870, 588, 1010, 606], SEDUM, 0.35], [[990, 620, 1026, 660], SEDUM, 0.35], [[1040, 562, 1062, 582], "#a2b456", 0.4],
    [[742, 776, 860, 886], "#ecece8", 0.14], [[756, 760, 860, 772], SEDUM, 0.5], [[728, 824, 740, 888], SEDUM, 0.45],
    [[872, 816, 1074, 864], TILE, 0.12], [[872, 816, 925, 864], "#8f9290", 0.18], [[1010, 816, 1056, 864], "#8f9290", 0.18], [[872, 866, 912, 886], "#a2b456", 0.5], [[1036, 866, 1074, 886], "#a2b456", 0.5], [[914, 868, 1034, 884], "#6c7a3c", 0.4],
    [[1032, 640, 1096, 722], "#bdb6a7", 0.1], [[1078, 812, 1097, 878], "#e6e8e6", 0.5]]) rbox("ground", r, ROOF, ROOF + h, c);
  // benches, planter pots, small machines and vents
  for (const r of [[411, 799, 435, 808], [441, 776, 450, 801], [283, 843, 293, 867], [338, 841, 348, 866], [316, 874, 340, 883]]) rbox("paint", r, ROOF + 0.08, ROOF + 0.55, "#f0efeb");
  for (const [x, y] of [[262, 820], [262, 902], [306, 903], [387, 838], [452, 875], [447, 700]]) { const [u, v] = roof(x, y); drum("leaf", u, v, 0.5, ROOF, ROOF + 0.8, "#c9b98f", { F: tower, sides: 8, top: "#5f6f35" }); }
  for (const [x, y] of [[512, 722], [533, 725], [582, 722], [602, 721], [1046, 655], [1058, 655], [1070, 655], [1046, 690], [1060, 690], [1076, 690], [1105, 800], [1120, 798], [262, 570], [252, 632], [1098, 548]]) {
    const [u, v] = roof(x, y); drum("paint", u, v, 0.42, ROOF, ROOF + 1.1, "#d9dad7", { F: tower, sides: 9, top: "#f1f1ee" });
  }
  for (const [r, h] of [[[248, 580, 264, 608], 1.6], [[248, 626, 264, 652], 1.5], [[292, 570, 306, 588], 1.2], [[1034, 543, 1056, 556], 1.2], [[1064, 541, 1078, 556], 1.2], [[1102, 652, 1118, 680], 1.8], [[1118, 878, 1140, 896], 1.6], [[1050, 890, 1080, 900], 0.8]]) rbox("paint", r, ROOF, ROOF + h, "#dfe0dd");
  // terrace furniture: sofas, tables, an umbrella
  for (const r of [[776, 850, 786, 880], [796, 852, 808, 880], [820, 850, 832, 878], [826, 784, 834, 820], [905, 828, 930, 842], [950, 836, 970, 856], [794, 680, 822, 706], [875, 592, 902, 602], [908, 594, 936, 604]]) rbox("paint", r, ROOF + 0.1, ROOF + 0.75, "#b7b4ae");
  { const [u, v] = roof(1078, 598); drum("paint", u, v, 0.05, ROOF, ROOF + 2.6, "#777777", { F: tower, sides: 5 }); drum("paint", u, v, 1.6, ROOF + 2.4, ROOF + 2.6, "#8e9498", { F: tower, sides: 8 }); }

  // ======== the garage: a drum joined to a straight wing ========
  const GX = 25.5, GZ = -23.7, GR = 14, WEST = 19.75, GLASS_TOP = 18.7, DECK = 21.0, PARAPET = 23.1;
  // the outline of the garage, moved in by d: round the drum from the tower, down Kingsbury St, round the south-east corner
  const outline = (d) => {
    const r = GR - d, w = WEST + d, pts = [], a0 = Math.PI - Math.asin(Math.sqrt(1 - ((w - GX) / r) ** 2)), n = 44;
    for (let i = 0; i <= n; i++) { const a = a0 + (2 * Math.PI - a0) * i / n; pts.push([GX + r * Math.cos(a), GZ + r * Math.sin(a)]); }
    pts.push([39.5 - d, 6.3]);
    for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2; pts.push([28.5 + (11 - d) * Math.cos(a), 6.3 + (11 - d) * Math.sin(a)]); }
    pts.push([w, 17.3 - d]);
    return pts;
  };
  // an upright wall along an outline between two heights; inside turns it to face in
  const ring = (bin, pts, y0, y1, hex, inside = false) => pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], P = [[b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]]];
    inside ? quad(bin, P[1], P[0], P[3], P[2], rgb(hex)) : quad(bin, ...P, rgb(hex));
  });
  // the flat strip between two outlines with the same number of points
  const cap = (bin, o, n, y, hex) => o.forEach((a, i) => { const j = (i + 1) % o.length, b = o[j], c = n[j], d = n[i]; quad(bin, [d[0], y, d[1]], [c[0], y, c[1]], [b[0], y, b[1]], [a[0], y, a[1]], rgb(hex)); });
  const skin = outline(0.35), band = outline(0), inner = outline(0.4);
  ring("paint", skin, 0, 0.6, "#8d8f8c");
  ring("glass", skin, 0.6, GLASS_TOP, "#8dacb0");
  ring("paint", band, GLASS_TOP, PARAPET, "#7d8285");
  cap("paint", skin, band, GLASS_TOP, "#5c6062");
  ring("paint", inner, DECK, PARAPET, "#c9ccce", true);
  cap("paint", band, inner, PARAPET, "#d5d8d9");
  area("ground", outline(0.4), DECK, "#bfc2c4");
  // the white fins and the band's seams, 1.35 m apart round the outline; none on the side against the tower
  {
    let run = 0;
    for (let i = 0; i < skin.length - 1; i++) {
      const [ax, az] = skin[i], [bx, bz] = skin[i + 1], len = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / len, dz = (bz - az) / len, nx = -dz, nz = dx;
      const side = (ax + bx) / 2 - GX, out = nx * side + nz * ((az + bz) / 2 + 5) > 0 ? 1 : -1, ex = nx * out, ez = nz * out;
      const up = (bin, t, w, y0, y1, d, hex) => {               // one upright strip, w wide, d in front of the skin
        const p = (k) => [ax + dx * (t + k) + ex * d, az + dz * (t + k) + ez * d], [x0, z0] = p(-w / 2), [x1, z1] = p(w / 2);
        const P = [[x1, y0, z1], [x0, y0, z0], [x0, y1, z0], [x1, y1, z1]];
        quad(bin, ...P, rgb(hex));
      };
      for (; run < len; run += 1.35) { up("paint", run, 0.12, 0.6, GLASS_TOP - 0.05, 0.16, "#e3e9e9"); up("paint", run, 0.06, GLASS_TOP + 0.05, PARAPET - 0.05, 0.42, "#94999c"); }
      run -= len;
      for (const y of [4.9, 8.0, 11.1, 14.2, 17.3]) up("paint", len / 2, len, y, y + 0.09, 0.07, "#62777b");
    }
  }
  // the top deck: the ramp's ring walls, the glazed eye in the middle, the walls beside the way down
  const wallLine = (pts, y0, y1, t, hex) => { for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], l = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / l * t / 2, nz = (bx - ax) / l * t / 2;
    const A = [ax + nx, az + nz], B = [bx + nx, bz + nz], C = [bx - nx, bz - nz], D = [ax - nx, az - nz], c = rgb(hex);
    quad("paint", [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], c); quad("paint", [C[0], y0, C[1]], [D[0], y0, D[1]], [D[0], y1, D[1]], [C[0], y1, C[1]], c);
    quad("paint", [A[0], y1, A[1]], [B[0], y1, B[1]], [C[0], y1, C[1]], [D[0], y1, D[1]], c);
  } };
  const arc = (r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [GX + r * Math.cos(a), GZ + r * Math.sin(a)]; });
  wallLine(arc(7.6, -112, 42, 26), DECK - 0.1, DECK + 0.95, 0.22, "#d9dcdd");
  wallLine([px(1140, 185), px(1201, 276)], DECK - 0.1, DECK + 0.95, 0.22, "#d9dcdd");
  wallLine([px(1190, 372), px(1130, 430)], DECK - 0.1, DECK + 0.95, 0.22, "#d9dcdd");
  drum("paint", GX, GZ, 4.35, DECK - 0.1, DECK + 1.75, "#d9dcdd", { sides: 32 });
  drum("glass", GX, GZ, 4.1, DECK, DECK + 1.82, "#9db9c4", { sides: 32 });
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4, c = Math.cos(a) * 4, s = Math.sin(a) * 4; wallLine([[GX - c, GZ - s], [GX + c, GZ + s]], DECK + 1.75, DECK + 1.9 + k * 0.025, 0.1, "#e8ecec"); }
  // the way down: a darker sunken-looking wedge between the walls, painted lines for the stalls along the wing
  for (let k = 0; k < 7; k++) { const z = -7 + k * 2.75; for (const [a, b] of [[20.6, 25.4], [34.2, 38.8]]) box("paint", world, a, b, DECK, DECK + 0.06, z - 0.06, z + 0.06, "#e8e8e4"); }
  // the machine pit at the south end, two big fans under a grille
  { const [x0, z0] = px(1190, 768), [x1, z1] = px(1338, 838);
    box("paint", world, x0 - 0.25, x1 + 0.25, DECK, DECK + 1.0, z0 - 0.25, z1 + 0.25, "#dfe2e3");
    box("paint", world, x0, x1, DECK + 0.9, DECK + 1.07, z0, z1, "#5f7480");
    for (const x of [1240, 1290]) { const [a, b] = px(x, 795); drum("paint", a, b, 1.15, DECK + 1, DECK + 1.2, "#46555e", { sides: 18, top: "#2f3a41" }); }
    for (let k = 1; k < 7; k++) { const x = x0 + (x1 - x0) * k / 7; box("paint", world, x - 0.04, x + 0.04, DECK + 1.05, DECK + 1.28, z0, z1, "#8fa3ad"); } }
  // the south door, at the head of the drive (assumed size)
  box("paint", world, 25.9, 33.2, 0, 4.9, 16.4, 17.55, "#c9ccce"); box("paint", world, 26.5, 32.6, 0, 4.3, 17.2, 17.65, "#2b3033", { skip: "bnew" });

  // ======== the lot ========
  const PAVE = "#cdc6b8", ASPHALT = "#86888a", LAWN = "#4f7040", MULCH = "#6b5f4c", CURB = "#d8d4ca", HEDGE = "#476b33";
  const poly = (pts) => pts.map(([x, y]) => px(x, y));
  const rect = ([x0, y0, x1, y1]) => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  // a rectangle with rounded corners, r in pixels for each corner from the north-west, clockwise
  const round = ([x0, y0, x1, y1], r) => poly([[x0, y0, 1, 1, 180], [x1, y0, -1, 1, 270], [x1, y1, -1, -1, 0], [x0, y1, 1, -1, 90]].flatMap(([x, y, sx, sy, a], i) => {
    const q = r[i]; if (!q) return [[x, y]];
    return Array.from({ length: 9 }, (_, k) => { const t = (a + k * 90 / 8) * Math.PI / 180; return [x + sx * q + q * Math.cos(t), y + sy * q + q * Math.sin(t)]; });
  }));
  const slab = (pts, y, hex, edge) => area("ground", pts, y, hex, { y0: 0, edge });
  // the north garden, wrapping round the drum to Kingsbury St
  slab(poly([[320, 30], [1395, 40], [1405, 330], [1130, 560], [320, 575]]), 0.1, LAWN);
  slab(rect([326, 34, 1050, 222]), 0.16, "#5a5a3c"); slab(poly([[1052, 45], [1390, 50], [1390, 250], [1052, 250]]), 0.16, "#4c5145");
  slab(rect([370, 165, 390, 548]), 0.24, PAVE);
  slab(poly([[502, 312], [1020, 304], [1020, 572], [586, 572], [586, 446], [502, 446]]), 0.24, "#bdb5a3");
  slab(rect([1003, 235, 1020, 306]), 0.24, "#bdb5a3");
  for (const x of [607, 712, 817]) slab(rect([x, 314, x + 1.5, 444]), 0.3, "#a39b8a");                 // the patio's joints
  slab(rect([502, 377, 922, 378.5]), 0.36, "#a39b8a");
  slab(rect([616, 490, 910, 550]), 0.75, "#e4e2da"); slab(rect([622, 496, 904, 544]), 0.82, MULCH);     // the raised flower bed
  // the south side: paving from the tower to Superior St, the terraces, the beds
  slab(rect([215, 885, 1162, 1196]), 0.1, PAVE);
  for (const r of [[570, 912, 775, 974], [905, 912, 1030, 974]]) slab(rect(r), 0.22, "#c9a987", "#e4e0d6");
  slab(rect([784, 912, 846, 1026]), 0.17, "#ddd6c8");
  for (const r of [[388, 925, 420, 1018], [502, 925, 566, 1018], [540, 978, 672, 1024], [704, 978, 778, 1024], [848, 912, 892, 1024], [908, 978, 918, 1012], [958, 978, 1028, 1024], [1036, 945, 1090, 998]]) { slab(rect(r), 0.4, CURB); slab(rect([r[0] + 4, r[1] + 4, r[2] - 4, r[3] - 4]), 0.5, HEDGE); }
  for (const r of [[676, 986, 700, 1016], [922, 984, 954, 1012], [1094, 946, 1142, 1000]]) slab(rect(r), 0.3, "#6e777b");   // area grates
  // the entrance court: two loops of asphalt, each round a planted island
  slab(round([266, 1030, 636, 1196], [44, 40, 0, 0]), 0.17, ASPHALT); slab(round([712, 1030, 1138, 1196], [40, 44, 0, 0]), 0.17, ASPHALT);
  for (const [r, m] of [[[338, 1102, 574, 1192], [362, 1110, 552, 1184]], [[776, 1104, 1074, 1192], [800, 1110, 1048, 1184]]]) { slab(round(r, [38, 38, 0, 0]), 0.3, CURB); slab(round(m, [20, 20, 6, 6]), 0.42, MULCH); }
  slab(rect([632, 1040, 713, 1146]), 0.55, "#e4e0d6"); slab(rect([640, 1048, 705, 1138]), 0.62, "#55773a");
  slab(rect([924, 1168, 1024, 1186]), 1.1, HEDGE);
  // the south-west garden, beside the drive-through's lane
  slab(poly([[190, 742], [206, 742], [214, 962], [214, 1032], [262, 1036], [262, 1212], [72, 1212], [62, 1190], [62, 868], [118, 832], [152, 800], [172, 768]]), 0.12, "#5d6b3c");
  // the garage's drive and the beds on both sides of it
  slab(rect([1234, 850, 1331, 1166]), 0.12, "#bcb8ae");
  slab(rect([1164, 872, 1232, 1140]), 0.3, CURB); slab(rect([1169, 877, 1227, 1135]), 0.42, "#54703a");
  slab(poly([[1334, 858], [1372, 846], [1404, 812], [1414, 772], [1432, 752], [1432, 1150], [1334, 1150]]), 0.4, "#54703a", CURB);
  slab(rect([1404, 790, 1430, 1086]), 1.4, HEDGE); slab(rect([1366, 1156, 1420, 1180]), 0.9, HEDGE);

  // the entrance canopy: blue glass on a white frame (its height is assumed)
  { const [x0, z0] = px(422, 914), [x1, z1] = px(498, 1022), y = 3.7;
    box("glass", world, x0 + 0.1, x1 - 0.1, y, y + 0.1, z0 + 0.1, z1 - 0.1, "#8dbdd0", { skip: "" });
    for (let k = 0; k <= 4; k++) { const x = x0 + (x1 - x0) * k / 4; box("paint", world, x - 0.07, x + 0.07, y - 0.22, y + 0.17, z0, z1, "#eef1f1", { skip: "" }); }
    for (let k = 0; k <= 5; k++) { const z = z0 + (z1 - z0) * k / 5; box("paint", world, x0, x1, y - 0.12, y + 0.23, z - 0.04, z + 0.04, "#eef1f1", { skip: "" }); }
    for (const x of [x0 + 0.2, x1 - 0.2]) for (const z of [z1 - 0.4, (z0 + z1) / 2]) drum("paint", x, z, 0.11, 0, y - 0.1, "#dfe3e3", { sides: 8 }); }

  // garden furniture: round tables with chairs, sofa groups
  for (const [x, y] of [[548, 404], [682, 372], [820, 368]]) {
    const [a, b] = px(x, y); drum("paint", a, b, 0.75, 0.24, 0.98, "#55585a", { sides: 12, top: "#8b8f90" });
    for (let k = 0; k < 7; k++) { const t = k * 2 * Math.PI / 7; drum("paint", a + 1.45 * Math.cos(t), b + 1.45 * Math.sin(t), 0.3, 0.24, 0.72, "#33383b", { sides: 6 }); }
  }
  for (const [x, y] of [[677, 450], [855, 445]]) for (const [dx, dy, w, h, c] of [[0, 0, 24, 24, "#7a7d7e"], [-26, 0, 12, 32, "#43484c"], [30, 0, 12, 32, "#43484c"], [0, -23, 30, 10, "#43484c"], [0, 23, 30, 10, "#43484c"]]) {
    const [a, b] = px(x + dx, y + dy); box("paint", world, a - w / 26, a + w / 26, 0.24, 0.8, b - h / 26, b + h / 26, c);
  }
  for (const [x, y] of [[568, 342], [598, 342], [757, 440], [902, 360], [914, 412], [914, 468], [940, 500]]) { const [a, b] = px(x, y); box("paint", world, a - 0.7, a + 0.7, 0.24, 0.85, b - 0.5, b + 0.5, "#4a4f53"); }
  for (const [x, y] of [[932, 535], [972, 532]]) { const [a, b] = px(x, y); box("paint", world, a - 0.8, a + 0.8, 0.24, 0.75, b - 0.25, b + 0.25, "#efeeea"); }

  // ======== planting ========
  // one leafy lump: a rounded, slightly uneven ball
  const ico = new THREE.IcosahedronGeometry(1, 1).toNonIndexed().attributes.position.array;
  const lump = (x, y, z, rx, ry, hex) => {
    const turn = rnd() * 6.28, c = Math.cos(turn), s = Math.sin(turn), base = rgb(hex, 0.86 + rnd() * 0.28);
    for (let i = 0; i < ico.length; i += 9) {
      const P = [], N = [];
      for (let k = 0; k < 9; k += 3) { const a = ico[i + k], b = ico[i + k + 1], d = ico[i + k + 2], X = a * c - d * s, Z = a * s + d * c, f = 1 + 0.09 * Math.sin(a * 9 + turn) * Math.cos(d * 7 + b * 5); P.push([x + X * rx * f, y + b * ry * f, z + Z * rx * f]); N.push([X, b, Z]); }
      tri("leaf", P[0], P[1], P[2], N, [[0, 0], [0, 0], [0, 0]], base.map((v) => v * (0.8 + 0.2 * (N[0][1] + 1) / 2 * 1.4)));
    }
  };
  // a tree: canopy center and radius in the aerial's pixels, height in meters
  const tree = (x, y, r, h, hex = "#4d7434") => {
    const [a, b] = px(x, y), R = r / PXM;
    drum("leaf", a, b, 0.1 + h * 0.013, 0, h * 0.55, "#6a5c4c", { sides: 6 });
    lump(a, h * 0.68, b, R * 0.72, h * 0.32, hex);
    const n = R > 3.6 ? 5 : 4;
    for (let k = 0; k < n; k++) { const t = k * 2 * Math.PI / n + rnd(); lump(a + Math.cos(t) * R * 0.52, h * (0.47 + rnd() * 0.14), b + Math.sin(t) * R * 0.52, R * 0.52, h * 0.27, hex); }
  };
  for (const [x, y, r, h] of [[360, 70, 55, 10], [430, 145, 48, 8.5], [500, 70, 62, 11], [605, 140, 70, 11], [735, 95, 74, 12], [850, 55, 78, 12.5], [780, 178, 72, 11], [900, 172, 68, 11.5], [955, 62, 68, 12], [1000, 168, 62, 11], [1070, 50, 50, 10],
    [1180, 40, 55, 10.5], [1245, 60, 46, 9], [1315, 52, 56, 10.5], [1398, 122, 30, 7], [310, 285, 32, 6]]) tree(x, y, r, h);
  for (const [x, y, r, h, c] of [[80, 912, 68, 9.5], [172, 1000, 78, 9, "#7c7f38"], [82, 1135, 64, 10], [200, 1152, 74, 11], [342, 1002, 56, 8.5], [460, 1186, 92, 11], [872, 1186, 50, 8.5],
    [605, 1004, 36, 5], [655, 1002, 34, 5], [728, 1000, 32, 5], [776, 1000, 28, 4.6], [866, 988, 32, 5.2], [992, 990, 36, 5.4], [1064, 968, 28, 4.6],
    [1196, 920, 34, 7], [1200, 990, 42, 8], [1202, 1058, 40, 7.5], [1194, 1112, 28, 6], [1362, 905, 40, 8], [1368, 975, 44, 8.5], [1364, 1050, 42, 8], [1386, 1112, 32, 6.5]]) tree(x, y, r, h, c);
  for (const [x, y] of [[950, 318], [998, 318], [950, 362], [998, 362], [950, 406], [998, 406], [950, 446], [998, 446]]) tree(x, y, 29, 6.2, "#456b2d");   // the clipped grove
  for (const x of [822, 872, 922, 972, 1022]) { const [a, b] = px(x, 1130); lump(a, 1.35, b, 1.55, 1.2, "#6a3a34"); }                                    // red-leaved shrubs
  for (const [x, y] of [[386, 1130], [420, 1122], [505, 1122], [532, 1130]]) { const [a, b] = px(x, y); lump(a, 1.1, b, 1.3, 0.9, "#6a3a34"); }
  for (const x of [640, 725, 742, 775, 788]) { const [a, b] = px(x, 516); lump(a, 1.25, b, 1.0, 0.7, "#a83f72"); }                                       // the flower bed
  for (const [x, r] of [[684, 1.9], [822, 1.6], [856, 1.7], [885, 1.4]]) { const [a, b] = px(x, 520); lump(a, 1.6, b, r, 1.2, "#4d7434"); }
  for (const [x, y] of [[180, 830], [196, 870], [160, 860], [178, 905], [336, 420], [350, 470], [340, 520], [348, 300], [334, 350]]) { const [a, b] = px(x, y); lump(a, 0.6, b, 0.8, 0.7, "#5b6d38"); }

  // ======== the meshes ========
  for (const [k, B] of Object.entries(bins)) {
    if (!B.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(B.t, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(B.c, 3));
    const m = new THREE.Mesh(geo, mats[k]); m.name = "montgomery-" + k; m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}
