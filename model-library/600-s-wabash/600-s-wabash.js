/*
 * 600 S Wabash Apartments, South Loop, Chicago, at the southwest corner of Wabash Avenue and Harrison Street: 169 furnished studios
 * with supportive services over ground-floor shops, open since about 2005. Eight floors: a brick and ribbed metal front with a roof
 * terrace over its seventh floor, a taller slab behind it, and one-story wings round the back. The architect wasn't found.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 149119618.
 *
 * Where the numbers come from (full list in 600-s-wabash.md):
 *   - OpenStreetMap: the outline.
 *   - The State's 2022 LiDAR (+-0.6 m): terrace 21.6 m, its parapet 22.6, slab 24.4, south block 25.3, roof units 27.4, wings 3.8, 2.9 and 6.5.
 *   - Scaled from the 626 S Wabash developer's rendering, which shows this building next door (+-0.5 m): the Wabash front's bays,
 *     brick steps, metal, glass band, glass strip and brick fin. Checked against photos of 2009, 2013 and 2016.
 *   - Scaled from a 2013 photo (+-0.2 m): the north end's brick edge, metal and windows; six bays on Wabash.
 *   - Cook County's 2025 orthophoto: the terrace, planting and roof units.
 *   - Assumed: the slab's north, west and south walls, the wall facing the terrace, the wings' walls, storefront divisions.
 *
 * 9,774 triangles, 20 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs or lettering.
 */
export const SOUTH_WABASH_600_CENTRE = [-87.626388, 41.874016];
export const SOUTH_WABASH_600_BBOX = [-87.626696, 41.873762, -87.626182, 41.874319];
const M_LAT = 111070, M_LON = 111320 * Math.cos(41.874016 * Math.PI / 180);
const TURN = 0.0249;                     // the Wabash front's turn from due south, radians
const NE = [15.52, -29.49];              // the front's north corner, metres from the center

/* The outline replaced (OpenStreetMap way 149119618), metres from the center. */
const OUTLINE = [[9.2, -33.43], [9.28, -29.34], [15.52, -29.49], [16.29, 1.46], [16.93, 27.23], [-1.43, 27.67], [-24.2, 27.96], [-24.25, 24.87], [-25.05, 24.82], [-25.22, 14.45], [-10.72, 14.16], [-11.48, -32.85], [9.2, -33.43]];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function southWabash600BuildingFootprints(origin = SOUTH_WABASH_600_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = SOUTH_WABASH_600_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

/* e runs east from the Wabash front, so most of the building has e below 0; v runs south from the front's north corner. */
export function buildSouthWabash600({ THREE, origin = SOUTH_WABASH_600_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A texture painted by paint(context, width, height); it repeats every w x h metres. */
  const tile = (px, py, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = px; c.height = py; paint(c.getContext("2d"), px, py);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Soft blotches, wrapped at the edges, for grime and uneven color. */
  const blotch = (g, w, h, tones, n, size, alpha) => {
    for (let i = 0; i < n; i++) {
      const x = hash(i) * w, y = hash(i + 900) * h, r = size * (0.5 + hash(i + 40)), tone = tones[i % tones.length];
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const f = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        f.addColorStop(0, "rgba(" + tone + "," + alpha + ")"); f.addColorStop(1, "rgba(" + tone + ",0)");
        g.fillStyle = f; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  /* Running-bond brick: base color, spread of tone from brick to brick, mortar color, grime. */
  const brick = (base, spread, mortar, grime, alpha = 0.14) => (g, w, h) => {
    const rows = 48, n = 16, bh = h / rows, bw = w / n;
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) for (let i = -1; i < n; i++) {
      const k = 1 + (hash(r * 31 + ((i + n) % n) * 7) - 0.5) * spread;
      g.fillStyle = "rgb(" + base.map((c) => Math.min(255, Math.round(c * k))).join(",") + ")";
      g.fillRect((i + (r % 2) / 2) * bw + 1, r * bh + 1, bw - 1.5, bh - 1.5);
    }
    blotch(g, w, h, grime, 22, w / 5, alpha);
  };
  /* A flat color with soft grime. */
  const plain = (color, grime, alpha) => (g, w, h) => { g.fillStyle = color; g.fillRect(0, 0, w, h); blotch(g, w, h, grime, 20, w / 4, alpha); };
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  const M = {
    /* Brick: a 2.9 m tile, so the pale joint at each floor lands at the window heads. */
    brick: std({ map: tile(1024, 1024, 2.9, 2.9, (g, w, h) => {
      brick([118, 77, 63], 0.34, "#7d6053", ["78,52,44", "150,106,88"], 0.07)(g, w, h);
      g.fillStyle = "rgba(196,184,172,.75)"; g.fillRect(0, h * (1 - 0.35 / 2.9), w, 9);
    }) }),
    /* Ribbed metal: upright ribs 0.25 m apart, a sheet joint every 4 m, light rain streaks. */
    metal: std({ roughness: 0.65, metalness: 0.1, map: tile(1024, 512, 4, 4, (g, w, h) => {
      g.fillStyle = "#b9c0c5"; g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 64) { g.fillStyle = "#8f989f"; g.fillRect(x, 0, 14, h); g.fillStyle = "#d6dbde"; g.fillRect(x + 14, 0, 9, h); }
      g.fillStyle = "rgba(120,130,138,.6)"; g.fillRect(0, 0, w, 3);
      blotch(g, w, h, ["120,126,130", "222,226,228"], 18, w / 6, 0.14);
    }) }),
    roof: std({ map: tile(512, 512, 12, 12, (g, w, h) => {
      plain("#dfe1de", ["158,158,150", "244,245,242"], 0.18)(g, w, h);
      g.fillStyle = "rgba(150,154,152,.4)"; for (let x = 0; x < w; x += 85.33) g.fillRect(x, 0, 2, h);
    }) }),
    lowRoof: std({ map: tile(512, 512, 10, 10, plain("#c6cac9", ["112,116,114", "226,228,226"], 0.28)) }),
    paver: std({ map: tile(512, 512, 3, 3, (g, w, h) => {
      g.fillStyle = "#98948c"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const k = Math.round(150 + (hash(i * 7 + j * 13) - 0.5) * 22); g.fillStyle = "rgb(" + (k + 6) + "," + k + "," + (k - 8) + ")"; g.fillRect(i * w / 5 + 2, j * h / 5 + 2, w / 5 - 4, h / 5 - 4); }
    }) }),
    green: std({ map: tile(256, 256, 3, 3, plain("#6f8f45", ["70,100,42", "146,172,84"], 0.45)) }),
    shrub: std({ map: tile(256, 256, 1.5, 1.5, plain("#5a6f3c", ["52,66,34", "128,132,72"], 0.45)) }),
    panel: std({ color: 0xa2abb1, roughness: 0.7 }),                        // the blank half of each wide opening
    glass: std({ color: 0x46545f, roughness: 0.55, metalness: 0.1 }),
    shade: std({ color: 0x8c9a9f, roughness: 0.65 }),                      // panes with the blind down
    shop: std({ color: 0x36434b, roughness: 0.55, metalness: 0.1 }),
    frame: std({ color: 0x4d555b, roughness: 0.7 }),
    pale: std({ color: 0xc3c8ca, roughness: 0.7 }),
    dark: std({ color: 0x26292b, roughness: 0.75 }),
    canopy: std({ color: 0x55595b, roughness: 0.75 }),
    coping: std({ color: 0xb4b8b9, roughness: 0.7 }),
    concrete: std({ map: tile(256, 256, 5, 5, plain("#a7a298", ["108,102,94", "198,194,184"], 0.25)) }),
    unit: std({ color: 0xaeb2ae, roughness: 0.7 }),
    louver: std({ map: tile(128, 256, 2, 1.2, (g, w, h) => { g.fillStyle = "#b5b4a2"; g.fillRect(0, 0, w, h); g.fillStyle = "#7f7f72"; for (let y = 0; y < h; y += 42.67) g.fillRect(0, y, w, 13); }) }),
    door: std({ color: 0x6f7375, roughness: 0.75 }),
  };

  /* ---------- geometry: everything is gathered into one mesh per material ---------- */
  const bags = new Map();
  /* One four-cornered face, corners counterclockwise from outside, with texture coordinates in metres. */
  const quad = (m, p, n, uv) => {
    if (!bags.has(m)) bags.set(m, { pos: [], nor: [], uv: [] });
    const b = bags.get(m);
    for (const i of [0, 1, 2, 0, 2, 3]) { b.pos.push(...p[i]); b.nor.push(...n); b.uv.push(...uv[i]); }
  };
  /*
   * A box from (e0, y0, v0) to (e1, y1, v1). m is one material, or {n, s, e, w, t, b, all}; a side set to null isn't drawn.
   */
  const box = (m, e0, y0, v0, e1, y1, v1) => {
    const pick = (k) => (m.isMaterial ? m : m[k] === undefined ? m.all : m[k]);
    const f = (k, p, n, uv) => { const q = pick(k); if (q) quad(q, p, n, uv); };
    f("n", [[e1, y0, v0], [e0, y0, v0], [e0, y1, v0], [e1, y1, v0]], [0, 0, -1], [[-e1, y0], [-e0, y0], [-e0, y1], [-e1, y1]]);
    f("s", [[e0, y0, v1], [e1, y0, v1], [e1, y1, v1], [e0, y1, v1]], [0, 0, 1], [[e0, y0], [e1, y0], [e1, y1], [e0, y1]]);
    f("w", [[e0, y0, v0], [e0, y0, v1], [e0, y1, v1], [e0, y1, v0]], [-1, 0, 0], [[v0, y0], [v1, y0], [v1, y1], [v0, y1]]);
    f("e", [[e1, y0, v1], [e1, y0, v0], [e1, y1, v0], [e1, y1, v1]], [1, 0, 0], [[-v1, y0], [-v0, y0], [-v0, y1], [-v1, y1]]);
    f("t", [[e0, y1, v1], [e1, y1, v1], [e1, y1, v0], [e0, y1, v0]], [0, 1, 0], [[e0, -v1], [e1, -v1], [e1, -v0], [e0, -v0]]);
    f("b", [[e0, y0, v0], [e1, y0, v0], [e1, y0, v1], [e0, y0, v1]], [0, -1, 0], [[e0, v0], [e1, v0], [e1, v1], [e0, v1]]);
  };
  /* An upright round vent or fan. */
  const pipe = (m, e, v, y0, y1, r) => {
    const n = 12, p = (i) => [e + r * Math.cos(i * 2 * Math.PI / n), v + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i++) {
      const [a, b] = p(i), [c, d] = p(i + 1), t = (i + 0.5) * 2 * Math.PI / n;
      quad(m, [[c, y0, d], [a, y0, b], [a, y1, b], [c, y1, d]], [Math.cos(t), 0, Math.sin(t)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      quad(M.dark, [[e, y1, v], [c, y1, d], [a, y1, b], [e, y1, v]], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 0]]);
    }
  };
  /* A low wall round a flat roof, inside the edge of (e0, v0)-(e1, v1). */
  const curb = (m, e0, v0, e1, v1, y, h, t = 0.3) => {
    box({ all: m, b: null }, e0, y, v0, e1, y + h, v0 + t); box({ all: m, b: null }, e0, y, v1 - t, e1, y + h, v1);
    box({ all: m, b: null, n: null, s: null }, e0, y, v0 + t, e0 + t, y + h, v1 - t); box({ all: m, b: null, n: null, s: null }, e1 - t, y, v0 + t, e1, y + h, v1 - t);
  };

  /* ---------- sizes ---------- */
  const S = 56.7;                                                   // the south wall
  const DECK = 21.6, TOP = 22.6, SLAB = 24.4, BLOCK = 25.3;         // the terrace, the front's parapet, the slab roof, the south block's canopy
  const SILL = 3.95, STEP = 2.9, WIN = 2.2, ROWS = 6;               // the windows of floors 2 to 7
  const BRICK = 19.6;                                               // the top of the brick piers, partway up floor 7
  const sill = (k) => SILL + k * STEP;

  /* ---------- the solid parts ---------- */
  /* The slab, 3.9 m north of the front, with a notch in its northwest corner. */
  box({ all: M.brick, t: M.roof, b: null }, -16.1, 0, -0.2, -6.2, SLAB, S);
  box({ all: M.brick, t: M.roof, b: null, s: null }, -14.5, 0, -3.9, -6.2, SLAB, -0.2);
  curb(M.coping, -16.08, -0.18, -6.22, 48.2, SLAB, 0.25, 0.25);
  curb(M.coping, -14.48, -3.88, -6.22, -0.25, SLAB, 0.25, 0.25);
  /* The front part: shops set back behind the piers, six floors of ribbed metal over them, and the terrace on top. */
  const SKIN = -0.2;
  box({ all: M.shop, s: M.brick, w: null, t: null, b: null }, -6.3, 0, 0.9, -0.9, 3.05, S);
  box({ all: M.metal, w: null, t: M.paver, b: M.concrete, s: M.brick }, -6.3, 3, 0, SKIN, DECK, S);
  /* The parapet round the terrace. */
  box({ all: M.metal, t: M.coping, b: null }, SKIN - 0.3, DECK, 0, SKIN, TOP, 38.8);
  box({ all: M.metal, t: M.coping, b: null, e: null }, -6.2, DECK, 0, SKIN - 0.3, TOP - 0.3, 0.3);

  /* ---------- the Wabash front ---------- */
  /* One pane group: glass with a frame round it and uprights between n panes, on the front (facing east). */
  const paneE = (v0, v1, y0, y1, n, glass) => {
    box({ all: glass, w: null, n: null, s: null, t: null, b: null }, SKIN - 0.02, y0, v0 + 0.02, SKIN + 0.06, y1, v1 - 0.02);
    for (let i = 0; i <= n; i++) { const c = v0 + 0.04 + i * (v1 - v0 - 0.08) / n; box({ all: M.frame, w: null }, SKIN, y0, c - 0.04, SKIN + 0.12, y1, c + 0.04); }
    for (const y of [y0, y1 - 0.08]) box({ all: M.frame, w: null }, SKIN, y, v0 + 0.08, SKIN + 0.11, y + 0.08, v1 - 0.08);
  };
  /* The south edges of the five wide openings; each is 4.55 m wide, with a blank panel on the south and glass on the north. */
  const BAY = 4.55, BAYS = [40.7, 33.4, 26.1, 18.8, 11.5], HALF = 45.55, END = 50.6;
  /* Brick piers between the openings, and a wide one at the north corner that turns onto Harrison. */
  const PIERS = [[40.7, 43.25], ...BAYS.map((b, i) => [i === 4 ? 0 : BAYS[i + 1], b - BAY])];
  for (const [a, b] of PIERS) if (a > 0) box({ all: M.brick, w: null, b: null }, SKIN, sill(0), a, 0, BRICK, b);
  box({ all: M.brick, b: null }, -0.42, sill(0), -0.08, 0, BRICK, BAYS[4] - BAY);
  /* The brick band over the shops, and thin brick bands between the rows of windows, which run on south across the metal. */
  box({ all: M.brick, w: null }, -0.42, 3, -0.08, 0, sill(0), END);
  for (let k = 1; k < ROWS; k++) {
    const y0 = sill(k) - STEP + WIN, y1 = sill(k);
    for (const b of BAYS) box({ all: M.brick, w: null, n: null, s: null }, SKIN, y0, b - BAY, -0.02, y1, b);
    box({ all: M.brick, w: null, n: null }, SKIN, y0 + 0.12, 43.25, -0.02, y1, END);
  }
  for (let k = 0; k < ROWS; k++) {
    const y0 = sill(k), y1 = y0 + WIN;
    BAYS.forEach((b, i) => {
      const mid = b - BAY / 2, blind = hash(k * 11 + i * 5) > 0.72;
      /* On the top row the south half is ribbed metal instead of a panel. */
      if (k < ROWS - 1) { box({ all: M.panel, w: null, t: null, b: null, n: null, s: null }, SKIN, y0, mid + 0.04, SKIN + 0.07, y1, b); box({ all: M.frame, w: null }, SKIN, y0, (mid + b) / 2 - 0.02, SKIN + 0.12, y1, (mid + b) / 2 + 0.03); }
      paneE(b - BAY, mid, y0, y1, 3, blind ? M.shade : M.glass);
    });
    paneE(43.25, HALF, y0, y1, 3, hash(k + 70) > 0.7 ? M.shade : M.glass);
  }
  /* The coping along the metal's top edge. */
  box({ all: M.coping, w: null }, SKIN, TOP - 0.12, -0.05, SKIN + 0.1, TOP + 0.05, 54.1);

  /* The glass strip and the brick fin at the south end. */
  paneE(54.1, 55.6, 3, BLOCK - 0.4, 1, M.glass);
  for (let k = 0; k <= ROWS; k++) box({ all: M.pale, w: null }, SKIN, sill(k) - 0.55, 54.18, SKIN + 0.1, sill(k) - 0.2, 55.52);
  box({ all: M.brick, b: null }, -1.2, 0, 55.6, 0.05, BLOCK + 0.05, S + 0.03);

  /* ---------- the shops ---------- */
  /* Brick piers at the sidewalk, one under the south side of each opening above. */
  const FEET = [[0, 1.1], [4.1, 5.05], ...BAYS.map((b) => [b - 0.95, b]), [47.4, 49.1]].sort((p, q) => p[0] - q[0]);
  for (const [a, b] of FEET) box({ all: M.brick, t: null, b: null }, -0.95, 0, a === 0 ? -0.08 : a, 0, 3, b);
  /* Between two piers: a dark beam, a low sill, glass with uprights, and a pair of doors in the middle. */
  const shop = (a, b, doors) => {
    box({ all: M.dark, t: null }, -0.95, 2.6, a, -0.12, 3, b);
    box({ all: M.concrete, w: null, b: null }, -0.9, 0, a, -0.72, 0.18, b);
    const n = Math.max(2, Math.round((b - a) / 1.3)), w = (b - a) / n;
    for (let i = 0; i <= n; i++) { const c = Math.min(b - 0.04, Math.max(a + 0.04, a + i * w)); box({ all: M.pale, w: null, b: null }, -0.9, 0.18, c - 0.04, -0.76, 2.6, c + 0.04); }
    box({ all: M.pale, w: null }, -0.9, 2.05, a + 0.08, -0.78, 2.12, b - 0.08);
    if (doors) { const c = a + (Math.floor(n / 2) + 0.5) * w; box({ all: M.door, w: null, b: null }, -0.9, 0, c - w / 2 + 0.05, -0.7, 2.09, c + w / 2 - 0.05); box({ all: M.glass, w: null }, -0.72, 0.35, c - w / 2 + 0.2, -0.64, 1.95, c + w / 2 - 0.2); }
  };
  for (let i = 0; i + 1 < FEET.length; i++) shop(FEET[i][1], FEET[i + 1][0], i > 0);
  shop(49.1, 55.6, true);

  /* ---------- the Harrison end of the front ---------- */
  /* One window per floor beside the brick corner, two panes in a pale frame, on ribbed metal. */
  for (let k = 0; k < ROWS; k++) {
    const y0 = sill(k), y1 = y0 + WIN - 0.1;
    box({ all: M.pale, s: null }, -1.78, y0 - 0.06, -0.09, -0.46, y1 + 0.06, 0.01);
    box({ all: hash(k + 31) > 0.6 ? M.shade : M.glass, s: null }, -1.08, y0, -0.15, -0.54, y1, 0);
    box({ all: hash(k + 47) > 0.5 ? M.shade : M.glass, s: null }, -1.72, y0, -0.15, -1.14, y1, 0);
  }
  box({ all: M.coping, s: null }, -6.18, TOP - 0.42, -0.06, SKIN - 0.32, TOP - 0.25, 0.1);
  /* The shop window under it. */
  box({ all: M.dark, t: null, s: null }, -6.2, 2.6, 0.12, -0.95, 3, 0.92);
  for (const e of [-6.1, -4.85, -3.6, -2.35, -1.05]) box({ all: M.pale, s: null, b: null }, e, 0, 0.78, e + 0.08, 2.6, 0.92);
  box({ all: M.concrete, s: null, b: null }, -6.2, 0, 0.72, -0.95, 0.18, 0.92);

  /* ---------- the top floor and the terrace ---------- */
  /* The slab's top floor facing the terrace: ribbed metal, tall windows and a door (assumed). */
  box({ all: M.metal, w: null, b: null }, -6.3, DECK, 0.3, -6.1, SLAB + 0.2, 38.8);
  for (let v = 2.2; v < 37; v += 3.65) {
    box({ all: M.frame, w: null }, -6.12, DECK + 0.35, v, -6.04, DECK + 2.3, v + 1.7);
    for (const o of [0.08, 0.89]) box({ all: hash(v + o) > 0.7 ? M.shade : M.glass, w: null }, -6.12, DECK + 0.43, v + o, -5.98, DECK + 2.22, v + o + 0.73);
  }
  /* The planting: a hedge along the parapet, a lawn at the north end and two beds. */
  box({ all: M.coping, b: null }, -1.35, DECK, 3.2, -0.5, DECK + 0.4, 37); box({ all: M.shrub, b: null }, -1.25, DECK + 0.4, 3.3, -0.6, DECK + 0.95, 36.9);
  for (const [a, b, c, d] of [[-6, 0.4, -0.55, 3.1], [-3.3, 10.3, -1.4, 17.1], [-3.5, 22.4, -1.4, 29.4]]) {
    box({ all: M.coping, b: null }, a, DECK, b, c, DECK + 0.22, d); box({ all: M.green, b: null }, a + 0.12, DECK + 0.22, b + 0.12, c - 0.12, DECK + 0.34, d - 0.12);
  }
  for (const [v, r] of [[13.2, 0.75], [14.7, 0.5], [25.2, 0.55]]) for (const [y, q] of [[0.34, 1], [0.75, 0.75], [1.1, 0.42]]) box({ all: M.shrub, b: null }, -2.35 - r * q, DECK + y, v - r * q, -2.35 + r * q, DECK + y + 0.4, v + r * q);
  for (const v of [6.3, 19.7, 31.6, 35.2]) { box(M.dark, -2.2, DECK + 0.38, v - 0.85, -1.7, DECK + 0.46, v + 0.85); for (const o of [-0.65, 0.65]) box({ all: M.dark, t: null, b: null }, -2.15, DECK, v + o - 0.05, -1.75, DECK + 0.38, v + o + 0.05); }

  /* The south block's glass top floor under a flat canopy. */
  box({ all: M.metal, e: M.glass, t: null, b: null }, -9.9, DECK, 39.1, -0.55, BLOCK - 0.3, 48.4);
  box({ all: M.brick, e: M.glass, t: null, b: null, n: null }, -6.4, DECK, 48.4, -0.55, BLOCK - 0.3, S);
  for (let v = 39.1; v < 54.2; v += 1.86) box({ all: M.pale, w: null, b: null }, -0.55, TOP - 0.4, v, -0.42, BLOCK - 0.3, v + 0.08);
  box({ all: M.pale, w: null }, -0.55, TOP + 1.2, 39.1, -0.45, TOP + 1.28, 54.1);
  /* Its north wall looks along the terrace. */
  box({ all: M.glass, s: null }, -5.9, DECK + 0.1, 39.02, -0.6, BLOCK - 0.4, 39.12);
  for (let e = -5.95; e < -0.4; e += 1.33) box({ all: M.pale, s: null, b: null }, e, DECK, 38.96, e + 0.08, BLOCK - 0.3, 39.1);
  /* The canopy. */
  box({ all: M.canopy, t: M.roof }, -10, BLOCK - 0.3, 38.4, 0.02, BLOCK, 48.3);
  box({ all: M.canopy, t: M.roof, n: null }, -6.4, BLOCK - 0.3, 48.3, 0.02, BLOCK, 55.62);
  box({ all: M.canopy, t: M.roof, n: null, e: null }, -6.4, BLOCK - 0.3, 55.62, -1.2, BLOCK, S);
  for (const [a, b, c, d] of [[-10, 38.4, 0.02, 38.65], [-0.23, 38.65, 0.02, 55.6], [-10, 38.65, -9.75, 48.3], [-6.1, S - 0.25, -1.2, S]]) box({ all: M.coping, b: null }, a, BLOCK, b, c, BLOCK + 0.18, d);

  /* ---------- the walled roof units at the southwest ---------- */
  const E0 = -16.1, E1 = -6.4, V0 = 48.4, WALL = 26.8;
  for (const [a, b, c, d] of [[E0, V0, E1, V0 + 0.25], [E0, S - 0.27, E1, S - 0.02], [E0, V0 + 0.25, E0 + 0.25, S - 0.27], [E1 - 0.25, V0 + 0.25, E1, S - 0.27]]) box({ all: M.metal, t: M.coping, b: null }, a, SLAB, b, c, WALL, d);
  for (const v of [49.2, 52.3]) {
    box({ all: M.louver, t: M.unit, b: null }, -15.3, SLAB + 0.3, v, -9.5, 27.4, v + 2.4);
    for (let e = -14.9; e < -10; e += 0.55) box({ all: M.louver, b: null }, e, 27.4, v + 0.15, e + 0.22, 27.48, v + 2.25);
  }
  box({ all: M.unit, b: null }, -8.9, SLAB, 49.6, -7.4, 26.2, 51.2); pipe(M.unit, -8.1, 53.2, SLAB, 26.6, 0.45);
  box({ all: M.unit, b: null }, -15.2, SLAB, 55.2, -7.2, 25.4, 55.7);
  box({ all: M.unit, b: null }, -7.9, BLOCK, 47, -6.5, BLOCK + 0.7, 47.9);
  for (const [e, v, y] of [[-11, 6, SLAB], [-11.4, 20, SLAB], [-11, 33.5, SLAB], [-3.2, 50.5, BLOCK], [-4.6, 50.9, BLOCK], [-2.4, 52.4, BLOCK]]) pipe(M.unit, e, v, y, y + 0.55, 0.16);

  /* ---------- the back: one-story wings round a white roof ---------- */
  box({ all: M.brick, t: M.lowRoof, b: null, e: null }, -21.7, 0, -3.95, -16, 3.8, 43);
  box({ all: M.brick, t: M.lowRoof, b: null, e: null, w: null, s: null }, -16, 0, -3.95, -14.4, 3.8, -0.1);
  box({ all: M.brick, t: M.lowRoof, b: null, e: null }, -27.1, 0, -3.95, -21.7, 3.8, 3.9);
  box({ all: M.brick, t: M.lowRoof, b: null, e: null, n: null }, -27.1, 0, 3.9, -21.7, 2.9, 43);
  box({ all: M.brick, t: M.roof, b: null, e: null }, -41.8, 0, 42.9, -16, 3.82, 53.3);
  box({ all: M.brick, t: M.roof, b: null, e: null, n: null }, -41.1, 0, 53.3, -16, 3.82, S);
  box({ all: M.brick, t: M.roof, b: null }, -26.8, 3.8, 43.1, -21.4, 6.5, 55.2);
  for (const [a, b, c, d, y] of [[-27.08, -3.93, -14.5, -3.68, 3.8], [-27.08, -3.68, -26.83, 3.9, 3.8], [-21.95, 3.95, -21.7, 42.9, 3.8], [-27.08, 3.95, -26.83, 42.9, 2.9], [-41.78, 42.92, -27, 43.17, 3.82], [-41.78, 43.17, -41.53, 53.28, 3.82], [-41.08, S - 0.27, -16.1, S - 0.02, 3.82]]) box({ all: M.coping, b: null }, a, y, b, c, y + 0.25, d);
  curb(M.coping, -26.78, 43.12, -21.42, 55.18, 6.5, 0.2, 0.2);
  /* Two banks of cooling fans on the southwest wing, and small units. */
  for (const v of [45.9, 49.8]) {
    box({ all: M.louver, t: M.unit, b: null }, -33.9, 4.2, v, -28.3, 6.2, v + 3); box({ all: M.dark, t: null, b: null }, -33.7, 3.82, v + 0.2, -28.5, 4.2, v + 2.8);
    for (let i = 0; i < 4; i++) for (const o of [0.78, 2.22]) pipe(M.unit, -33.2 + i * 1.4, v + o, 6.2, 6.42, 0.5);
  }
  for (const [e, v] of [[-39.8, 44.6], [-37.8, 44.8], [-39.6, 50.6], [-37.6, 50.7]]) box({ all: M.unit, b: null }, e, 3.82, v, e + 1.5, 4.9, v + 1.1);
  for (let i = 0; i < 3; i++) for (const v of [50.2, 52.2]) pipe(M.unit, -25.6 + i * 1.2, v, 6.5, 7, 0.16);
  box({ all: M.unit, b: null }, -24.6, 3.8, 0.2, -22.9, 4.7, 1.4);
  for (const v of [-0.5, 3, 9.5, 14.6, 23.2, 29.8, 40.6]) box({ all: M.concrete, b: null }, -19.4, 3.8, v, -18.4, 4.15, v + 1);
  /* Service doors to the alley, assumed. */
  for (const [v, w, h] of [[45, 3, 3], [50, 1.1, 2.2]]) box({ all: M.door, e: null, b: null }, -41.9, 0, v, -41.75, h, v + w);

  /* ---------- the slab's other walls: windows assumed, in the front's rhythm ---------- */
  for (let k = 0; k < 7; k++) {
    const y0 = sill(k), y1 = Math.min(y0 + 1.95, SLAB - 0.4);
    for (let i = 0; i < 13; i++) {
      const v = 1.6 + i * 3.65; if (v > 53) continue;
      box({ all: M.pale, e: null }, -16.18, y0 - 0.06, v, -16.05, y1 + 0.06, v + 1.7);
      for (const o of [0.08, 0.89]) box({ all: hash(k * 17 + i * 3 + o) > 0.7 ? M.shade : M.glass, e: null }, -16.24, y0, v + o, -16.05, y1, v + o + 0.73);
    }
    /* One column of windows at the end of the hallway. */
    box({ all: M.pale, s: null }, -11.2, y0 - 0.06, -3.98, -9.5, y1 + 0.06, -3.85);
    for (const o of [0.08, 0.89]) box({ all: M.glass, s: null }, -11.2 + o, y0, -4.04, -10.47 + o, y1, -3.85);
  }

  /* ---------- one mesh per material, turned and moved into place ---------- */
  const group = new THREE.Group(); group.name = "600 S Wabash Ave";
  for (const [m, b] of bags) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.rotateY(TURN); g.translate(NE[0], 0, NE[1]);
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const C = SOUTH_WABASH_600_CENTRE; group.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return group;
}
