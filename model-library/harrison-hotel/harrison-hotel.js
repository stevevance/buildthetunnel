/*
 * The Harrison Hotel, 65 E Harrison St, at the southeast corner of Harrison St and Wabash Ave, South Loop, Chicago; now the
 * Travelodge by Wyndham Downtown Chicago. Completed 1930, by Alfred S. Alschuler. Twelve floors: an L-shaped tower of pale
 * brick with Art Deco carving. The tall storage building behind it (615-617 S Wabash) was its garage and isn't part of this model.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap ways 25885878 (the hotel), 1301647168 (the entrance canopy) and 1301647167 (the awning on Wabash).
 *
 * Where the numbers come from (full list in harrison-hotel.md):
 *   - OpenStreetMap: the outline, 52.6 x 20.3 m, the 14.4 m depth of the Harrison bar, both canopies' plans.
 *   - The State's 2022 LiDAR (+-0.6 m): roof 40.9 m, light court 5.3 m, penthouse 51.8 and 47.2 m, canopies 4.75 and 3.5 m.
 *   - Scaled from a 2024 photo (+-0.3 m): the window columns, floors, bands and shopfronts on Harrison.
 *   - A 2003 photo: five of the six window columns on Wabash. The sixth is assumed, by symmetry.
 *   - Cook County's 2025 orthophoto: everything on the roof.
 *   - Assumed: the court and alley walls, Wabash's ground floor, relief depths, blinds, which windows have air conditioners.
 *
 * 34,566 triangles, 23 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs or lettering.
 */
export const HARRISON_HOTEL_CENTRE = [-87.625510, 41.874240];
export const HARRISON_HOTEL_BBOX = [-87.625880, 41.874142, -87.625163, 41.874372];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.874240 * Math.PI / 180);
const TURN = 0.030;                      // the front's turn from due east, radians
const NW = [-25.99, -9.79];              // the northwest corner, metres from the center
const W = 52.63, V = 20.33;              // u east along Harrison, v south along Wabash
const BAR = 14.4, WING = 14.4, COURT_E = 51.6;   // the bar's depth, the Wabash wing's width, the court's east end

/* Heights */
const DECK = 40.9, TOP = 41.7, COURT = 5.3, FRIEZE = 3.95, BRICK = 5.5, MOLD = 37.15;
const PITCH = 3.265, mid = (f) => 6.6 + (f - 2) * PITCH;       // the middle of floor f's windows
const HALF = 0.7, SASH = 0.9;                                  // half a window's width and height
/* Middles of the window columns: Harrison from the west, Wabash from the north */
const EAST_HALF = [1.96, 4.6, 7.28, 10.95, 14.09, 17.77, 20.99, 24.72];
const COLS_N = [...EAST_HALF, ...EAST_HALF.map((u) => W - u).reverse()];
const COLS_W = [1.9, 5.1, 8.7, 11.6, 15.2, 18.4];

/* A point of the plan as metres from the center. */
const place = (u, v) => { const c = Math.cos(TURN), s = Math.sin(TURN); return [NW[0] + u * c + v * s, NW[1] - u * s + v * c]; };
/* The outlines replaced: the hotel, its entrance canopy and the awning on Wabash. */
const OUTLINES = [
  [[0, 0], [W, 0], [W, BAR], [COURT_E, BAR], [COURT_E, V], [0, V], [0, 0]],
  [[22.74, -3.8], [29.78, -3.8], [29.78, 0], [22.74, 0], [22.74, -3.8]],
  [[-4.5, 3.7], [0, 3.7], [0, 5.4], [-4.5, 5.4], [-4.5, 3.7]],
].map((ring) => ring.map(([u, v]) => place(u, v)));

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function harrisonHotelBuildingFootprints(origin = HARRISON_HOTEL_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = HARRISON_HOTEL_CENTRE;
  return OUTLINES.map((ring) => ring.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT]));
}

export function buildHarrisonHotel({ THREE, origin = HARRISON_HOTEL_CENTRE } = {}) {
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
        if (x + dx + r < 0 || x + dx - r > w || y + dy + r < 0 || y + dy - r > h) continue;
        const f = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        f.addColorStop(0, `rgba(${tone},${alpha})`); f.addColorStop(1, `rgba(${tone},0)`);
        g.fillStyle = f; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  /* Running-bond brick: base color, spread of tone from brick to brick, mortar color, grime. */
  const brick = (base, spread, mortar, grime) => (g, w, h) => {
    const rows = 48, n = 16, bh = h / rows, bw = w / n;
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) for (let i = -1; i < n; i++) {
      const k = 1 + (hash(r * 31 + ((i + n) % n) * 7) - 0.5) * spread;
      g.fillStyle = `rgb(${base.map((c) => Math.min(255, Math.round(c * k))).join(",")})`;
      g.fillRect((i + (r % 2) / 2) * bw + 1, r * bh + 1, bw - 1.5, bh - 1.5);
    }
    blotch(g, w, h, grime, 22, w / 5, 0.12);
  };
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  /* Six windows side by side: dark frame, two sashes of two panes, blinds or curtains drawn by different amounts. */
  const windows = tile(1024, 256, 1, 1, (g, w, h) => {
    const n = 6, cw = w / n;
    for (let i = 0; i < n; i++) {
      const x = i * cw;
      g.fillStyle = "#2b2422"; g.fillRect(x, 0, cw + 1, h);
      const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#596a78"); sky.addColorStop(1, "#27303a");
      g.fillStyle = sky; g.fillRect(x + 12, 12, cw - 24, h - 24);
      const drop = [0, 0.45, 0.9, 0.3, 0.62, 0][i] * (h - 24);
      g.fillStyle = ["#000", "#b9b5a8", "#a9a69c", "#c4bfb0", "#8f959b", "#000"][i]; if (drop) g.fillRect(x + 14, 13, cw - 28, drop);
      if (i === 5) { g.fillStyle = "#b3ae9f"; g.fillRect(x + 14, 13, 30, h - 26); g.fillRect(x + cw - 44, 13, 30, h - 26); }
      g.fillStyle = "#2b2422"; g.fillRect(x, h / 2 - 6, cw, 12); g.fillRect(x + cw / 2 - 3, 0, 6, h);
    }
  });
  const M = {
    pier: std({ map: tile(1024, 1024, 4, 4, brick([218, 204, 180], 0.09, "#c0b49d", ["120,108,88", "235,226,205"])) }),
    spandrel: std({ map: tile(512, 1024, 2, 4, brick([137, 122, 95], 0.24, "#7b6f5a", ["52,45,36", "160,146,115"])) }),
    common: std({ map: tile(512, 1024, 2, 4, brick([176, 158, 130], 0.11, "#a4957d", ["112,98,78", "196,180,152"])) }),
    trim: std({ color: 0xd3c9b5 }),
    stone: std({ map: tile(512, 256, 4, 1.55, (g, w, h) => {
      g.fillStyle = "#cfc3b2"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["120,105,90", "232,222,206"], 26, 80, 0.16);
      g.fillStyle = "rgba(105,92,78,.55)"; for (const y of [0.36, 0.68]) g.fillRect(0, h * y, w, 2);
      for (let i = 0; i < 6; i++) g.fillRect(i * w / 6, h * 0.68, 2, h * 0.32);
    }) }),
    carving: std({ color: 0xc2b5a2 }),
    panel: std({ map: tile(512, 512, 5, 5, (g, w, h) => { g.fillStyle = "#b29d8b"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["126,104,88", "202,184,166"], 24, 110, 0.16); }) }),
    joint: std({ color: 0x8d7a6b }),
    iron: std({ color: 0x2a2726, roughness: 0.75 }),
    black: std({ color: 0x201f20, roughness: 0.7 }),
    window: std({ map: windows, roughness: 0.55 }),
    shop: std({ color: 0x35404a, roughness: 0.5, metalness: 0.1 }),
    sill: std({ color: 0x4a3d35 }),
    unit: std({ color: 0xd6d5cf, roughness: 0.8 }),
    slot: std({ color: 0x777a7a }),
    yellow: std({ color: 0xc9a62c }),
    granite: std({ color: 0x5b554f, roughness: 0.75 }),
    escape: std({ color: 0x2c5a4c, roughness: 0.75 }),
    rust: std({ color: 0x40372f }),
    roof: std({ map: tile(512, 512, 14, 14, (g, w, h) => {
      g.fillStyle = "#a39c84"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["124,118,98", "190,184,162", "142,134,112"], 60, 70, 0.13);
      g.fillStyle = "rgba(92,86,70,.35)"; for (let i = 0; i < 7; i++) g.fillRect(0, i * h / 7, w, 1.5);
    }) }),
    low: std({ map: tile(256, 256, 8, 8, (g, w, h) => { g.fillStyle = "#6f665a"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["58,50,42", "140,130,114"], 30, 60, 0.28); }) }),
    coping: std({ color: 0xbdb19c }),
    pale: std({ color: 0xcfcdc4 }),
  };

  /* ---------- geometry, gathered by material ---------- */
  const heap = {};
  /* One flat face, its corners in order, turned to face the direction 'out'; uv in metres, or the four pairs given. */
  const quad = (m, p, out, uv) => {
    const [a, b, c, d] = p, e = b.map((x, i) => x - a[i]), f = d.map((x, i) => x - a[i]);
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], len = Math.hypot(...n);
    if (len < 1e-9) return;
    const sign = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? -1 : 1, N = n.map((x) => sign * x / len);
    const auto = (q) => Math.abs(N[1]) > 0.7 ? [q[0], -q[2]] : Math.abs(N[2]) > Math.abs(N[0]) ? [q[0], q[1]] : [q[2], q[1]];
    const h = heap[m] ||= { pos: [], nor: [], uv: [] };
    for (const i of sign > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) { h.pos.push(...p[i]); h.nor.push(...N); h.uv.push(...(uv ? uv[i] : auto(p[i]))); }
  };
  /* A solid from eight corners: four round one end, then the matching four round the other. skip: faces left out. */
  const SIDES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  const solid = (m, p, skip = []) => {
    const mean = (l) => [0, 1, 2].map((i) => l.reduce((s, q) => s + q[i], 0) / l.length), c = mean(p);
    SIDES.forEach((s, k) => { if (skip.includes(k)) return; const f = s.map((i) => p[i]), fc = mean(f); quad(m, f, fc.map((x, i) => x - c[i])); });
  };
  /* An upright box in plan coordinates; its bottom is left out unless asked for. */
  const box = (m, u0, u1, y0, y1, v0, v1, bottom = false) =>
    solid(m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1], [u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1]], bottom ? [] : [0]);
  /* A square bar between two points. */
  const bar = (m, a, b, t = 0.05) => {
    const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A).normalize();
    const X = new THREE.Vector3().crossVectors(D, Math.abs(D.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(t / 2);
    const Y = new THREE.Vector3().crossVectors(D, X).normalize().multiplyScalar(t / 2);
    const ring = (q) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [q[0] + X.x * i + Y.x * j, q[1] + X.y * i + Y.y * j, q[2] + X.z * i + Y.z * j]);
    solid(m, [...ring(a), ...ring(b)]);
  };

  /*
   * Walls. A wall maps (a, y, d) to the plan: a along the wall, y up, d outward from its face.
   * Each has its own box and bar in those coordinates.
   */
  const wall = (map) => ({
    map,
    box: (m, a0, a1, y0, y1, d0, d1) => solid(m, [map(a0, y0, d0), map(a1, y0, d0), map(a1, y0, d1), map(a0, y0, d1), map(a0, y1, d0), map(a1, y1, d0), map(a1, y1, d1), map(a0, y1, d1)]),
    bar: (m, p, q, t) => bar(m, map(...p), map(...q), t),
    /* One pane of glass or window picture, facing out; i picks the picture. */
    pane: (m, a0, a1, y0, y1, d, i) => {
      const o = map(0, 0, 1).map((x, k) => x - map(0, 0, 0)[k]), pts = [map(a0, y0, d), map(a1, y0, d), map(a1, y1, d), map(a0, y1, d)];
      quad(m, pts, o, i === undefined ? undefined : [[i / 6, 0], [(i + 1) / 6, 0], [(i + 1) / 6, 1], [i / 6, 1]]);
    },
  });
  const NORTH = wall((a, y, d) => [a, y, -d]), WEST = wall((a, y, d) => [-d, y, a]), EAST = wall((a, y, d) => [W + d, y, a]);
  const REAR = wall((a, y, d) => [a, y, BAR + d]), COURT_W = wall((a, y, d) => [WING + d, y, a]);
  const T = 0.45;                        // the depth of wall that is drawn
  let seed = 0;
  /* One hotel window: picture, sill, meeting rail and, for about three in five, an air conditioner. */
  const hotelWindow = (F, a, y, half, high, d, cool = 0.6) => {
    const s = ++seed;
    F.pane("window", a - half, a + half, y - high, y + high, d, Math.floor(hash(s) * 6));
    F.box("sill", a - half, a + half, y - high, y - high + 0.09, d, d + 0.12);
    F.box("iron", a - half, a + half, y - 0.035, y + 0.035, d, d + 0.06);
    if (hash(s + 500) < cool) {
      const c = a + (hash(s + 70) - 0.5) * 0.5;
      F.box("unit", c - 0.33, c + 0.33, y - high + 0.1, y - high + 0.52, d, d + 0.42);
      F.box("slot", c - 0.26, c + 0.26, y - high + 0.17, y - high + 0.45, d + 0.42, d + 0.47);
    }
  };

  /* ---------- the two street fronts ---------- */
  /*
   * A street front from a0 to a1 with window columns 'cols'. 'ends' are the columns of the carved end groups;
   * 'carved' are the gaps (by the column before them) that carry the tall carved figures.
   */
  const front = (F, a0, a1, cols, ends, carved) => {
    const edges = [a0, ...cols.flatMap((c) => [c - HALF, c + HALF]), a1], head = mid(12) + SASH - 0.05;
    /* The brick piers between the window strips */
    for (let i = 0; i < edges.length; i += 2) F.box("pier", edges[i], edges[i + 1], BRICK, head, -T, 0);
    F.box("pier", a0, a1, head, TOP - 0.15, -T, 0);
    /* Each window strip: spandrels set back 0.15 m, windows set back 0.3 m */
    cols.forEach((c, k) => {
      const l = c - HALF, r = c + HALF, end = ends.includes(k);
      let y = BRICK;
      for (let f = 2; f <= 11; f++) {
        F.box("spandrel", l, r, y, mid(f) - SASH, -T, -0.15);
        hotelWindow(F, c, mid(f), HALF, SASH, -0.3);
        y = mid(f) + SASH;
      }
      F.box("spandrel", l, r, y, MOLD, -T, -0.15);
      const sill = mid(12) - 0.85;
      F.box(end ? "black" : "pier", l, r, MOLD, sill, -T, end ? -0.12 : 0);
      if (end) for (const x of [-0.42, -0.14, 0.14, 0.42]) F.box("iron", c + x - 0.05, c + x + 0.05, MOLD + 0.35, sill - 0.12, -0.12, -0.06);
      hotelWindow(F, c, (sill + head) / 2, HALF, (head - sill) / 2, -0.3);
      /* Pale trim up both sides of the strip */
      for (const x of [l - 0.24, r]) F.box("trim", x + 0.02, x + 0.22, BRICK, MOLD, 0, 0.05);
      /* The black metal panel under the end groups' third-floor windows */
      if (end) F.box("black", l + 0.15, r - 0.15, mid(3) - SASH - 0.85, mid(3) - SASH - 0.08, -0.15, -0.08);
    });
    /* The molding, the fluted band (left out inside the end groups) and the line over the top windows */
    F.box("trim", a0 + 0.03, a1 - 0.03, MOLD - 0.03, MOLD + 0.16, -0.03, 0.1);
    const groups = []; let from = a0;
    for (const k of ends) { if (ends.includes(k - 1)) continue; let z = k; while (ends.includes(z + 1)) z++; groups.push([from, cols[k] - HALF - 0.1]); from = cols[z] + HALF + 0.1; }
    groups.push([from, a1]);
    for (const [g0, g1] of groups) if (g1 - g0 > 0.3) for (let i = 0; i < 5; i++) F.box("trim", g0, g1, MOLD + 0.32 + i * 0.17, MOLD + 0.42 + i * 0.17, 0, 0.06);
    F.box("trim", a0 + 0.03, a1 - 0.03, head + 0.12, head + 0.24, -0.03, 0.06);
    F.box("coping", a0, a1, TOP - 0.15, TOP, -T, 0.09);
    /* Carved panels and discs between the end groups' top windows */
    for (const k of ends) if (ends.includes(k + 1)) {
      const c = (cols[k] + cols[k + 1]) / 2;
      F.box("carving", c - 0.26, c + 0.26, mid(12) - 0.35, head + 0.55, -0.06, 0.09);
      for (let i = 0; i < 4; i++) F.box("trim", c - 0.17, c + 0.17, mid(12) - 0.2 + i * 0.42, mid(12) + 0.08 + i * 0.42, 0.09, 0.17 - (i % 2) * 0.03);
      const y = MOLD + 0.68, ring = (r, d) => Array.from({ length: 16 }, (_, i) => F.map(c + r * Math.cos(i * Math.PI / 8), y + r * Math.sin(i * Math.PI / 8), d));
      const o = F.map(0, 0, 1).map((x, i) => x - F.map(0, 0, 0)[i]);
      for (const [m, r, d] of [["carving", 0.4, 0.09], ["trim", 0.24, 0.16]]) {
        const P = ring(r, d), Q = ring(r, 0), mc = F.map(c, y, d);
        for (let i = 0; i < 16; i++) {
          const j = (i + 1) % 16;
          quad(m, [P[i], P[j], Q[j], Q[i]], P[i].map((x, n) => x - mc[n]));
          if (i % 2 === 0) quad(m, [mc, P[i], P[j], P[(i + 2) % 16]], o);
        }
      }
    }
    /* The tall carved figures over floors 2 to 4, in narrowing steps */
    for (const k of carved) {
      const c = (cols[k] + cols[k + 1]) / 2;
      [[0.34, 0, 0.35, 0.16], [0.24, 0.35, 1.75, 0.2], [0.14, 1.75, 2.15, 0.2], [0.29, 2.15, 2.45, 0.14], [0.21, 2.45, 4.1, 0.12], [0.26, 4.1, 4.3, 0.12], [0.14, 4.3, 5.7, 0.1], [0.07, 5.7, 6.9, 0.08]]
        .forEach(([h, y0, y1, d]) => F.box("carving", c - h, c + h, BRICK + 0.05 + y0, BRICK + 0.05 + y1, 0, d));
      F.box("trim", c - 0.09, c + 0.09, BRICK + 0.5, BRICK + 1.75, 0.2, 0.27);
      F.box("trim", c - 0.1, c + 0.1, BRICK + 2.7, BRICK + 4, 0.12, 0.18);
    }
    /* The frieze: a stone belt with a row of carved squares */
    F.box("stone", a0, a1, FRIEZE, BRICK, -T, 0.1);
    F.box("trim", a0, a1, BRICK - 0.13, BRICK, 0.1, 0.18);
    const n = Math.round((a1 - a0 - 0.6) / 1.32), step = (a1 - a0 - 0.6) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + 0.3 + (i + 0.5) * step, h = 0.12 + 0.1 * (i % 3);
      F.box("carving", c - 0.52, c + 0.52, FRIEZE + 0.6, FRIEZE + 1.28, 0.1, 0.15);
      F.box("trim", c - h, c + h, FRIEZE + 0.68, FRIEZE + 1.2, 0.15, 0.2);
      F.box("trim", c - 0.42, c + 0.42, FRIEZE + 0.86, FRIEZE + 1.0, 0.15, 0.19);
    }
  };
  front(NORTH, 0, W, COLS_N, [0, 1, 2, 13, 14, 15], [0, 1, 6, 7, 8, 13, 14]);
  front(WEST, T, V, COLS_W, [0, 1], [0]);

  /* ---------- the ground floor ---------- */
  /* Fills a ground floor with tan panels round its openings [a0, a1, sill, head]. */
  const ground = (F, a0, a1, openings) => {
    let a = a0;
    for (const [l, r, s, h] of [...openings, [a1, a1, 0, 0]]) {
      if (l > a) {
        F.box("panel", a, l, 0, FRIEZE, -T, 0.05);
        const n = Math.floor((l - a) / 1.6); for (let i = 1; i <= n; i++) F.box("joint", a + (l - a) * i / (n + 1) - 0.02, a + (l - a) * i / (n + 1) + 0.02, 0.4, FRIEZE - 0.05, 0.05, 0.1);
      }
      if (s > 0) F.box("panel", l, r, 0, s, -T, 0.05);
      if (h && h < FRIEZE) F.box("panel", l, r, h, FRIEZE, -T, 0.05);
      a = r;
    }
  };
  /* Shop glass in a frame, with upright bars at n panes and rails at the heights given. */
  const shop = (F, l, r, s, h, n, rails, m = "black") => {
    F.pane("shop", l, r, s, h, -0.2);
    for (let i = 0; i <= n; i++) { const x = l + 0.05 + (r - l - 0.1) * i / n; F.box(m, x - 0.05, x + 0.05, s, h, -0.2, -0.06); }
    for (const y of [s + 0.05, ...rails, h - 0.05]) F.box(m, l, r, y - 0.05, y + 0.05, -0.2, -0.08);
  };
  ground(NORTH, 0, W, [[0.9, 5.9, 0.6, 2.95], [7.3, 9.1, 0.6, 2.95], [11, 22.3, 0.55, FRIEZE], [22.3, 30.3, 0, FRIEZE], [30.5, 46.2, 0.3, FRIEZE], [47.8, 51.9, 0, 3.6]]);
  shop(NORTH, 0.9, 5.9, 0.6, 2.95, 3, [], "pale");
  shop(NORTH, 7.3, 9.1, 0.6, 2.95, 2, [], "pale");
  shop(NORTH, 11, 22.3, 0.55, FRIEZE, 9, [1.75, 2.85]);
  /* The entrance: granite side piers, a recess with glass doors */
  for (const l of [22.3, 29.5]) { NORTH.box("granite", l, l + 0.8, 0, FRIEZE, -1.6, 0.12); for (let i = 0; i < 4; i++) NORTH.box("iron", l + 0.1 + i * 0.18, l + 0.16 + i * 0.18, 0.2, 3.5, 0.12, 0.17); }
  NORTH.pane("shop", 23.1, 29.5, 0, FRIEZE, -1.5);
  for (let i = 0; i <= 6; i++) { const x = 23.25 + 6.1 * i / 6; NORTH.box("black", x - 0.05, x + 0.05, 0, FRIEZE, -1.54, -1.4); }
  NORTH.box("black", 23.1, 29.5, 2.35, 2.5, -1.5, -1.38);
  box("granite", 23.1, 29.5, -0.02, 0.03, 0, 1.42);
  /* The cafe: glass, a dark belt, yellow panels behind the upper panes */
  shop(NORTH, 30.5, 46.2, 0.3, FRIEZE, 9, [2.75]);
  NORTH.box("black", 30.5, 46.2, 2.45, 2.85, -0.2, 0.08);
  for (const i of [0, 1, 4, 7]) NORTH.box("yellow", 30.6 + i * 1.733, 30.6 + (i + 0.94) * 1.733, 2.95, 3.35 + 0.35 * (i % 2), -0.18, -0.12);
  /* The service opening at the alley end */
  NORTH.box("iron", 47.8, 51.9, 0, 3.6, -T, -0.35);
  for (let i = 1; i < 9; i++) NORTH.box("black", 47.8, 51.9, i * 0.4 - 0.03, i * 0.4 + 0.03, -0.35, -0.29);

  ground(WEST, T, V, [[1.1, 3.3, 0.6, 2.95], [3.8, 5.3, 0, 2.7], [6.6, 9.4, 0.6, 2.95], [10.4, 13.2, 0.6, 2.95], [14.2, 17, 0.6, 2.95], [18, 19.3, 0, 2.7]]);
  for (const [l, r] of [[1.1, 3.3], [6.6, 9.4], [10.4, 13.2], [14.2, 17]]) shop(WEST, l, r, 0.6, 2.95, 2, [], "pale");
  for (const [l, r] of [[3.8, 5.3], [18, 19.3]]) shop(WEST, l, r, 0, 2.7, 1, [2.15]);

  /* The entrance canopy: a deep black fascia round a pale, seamed roof; and the restaurant's awning on Wabash */
  box("black", 22.74, 29.78, 3.55, 4.6, -3.8, -0.1, true);
  for (const [u0, u1, v0, v1] of [[22.68, 29.84, -3.86, -3.68], [22.68, 22.86, -3.68, -0.2], [29.66, 29.84, -3.68, -0.2]]) box("slot", u0, u1, 4.6, 4.78, v0, v1);
  box("pale", 22.86, 29.66, 4.6, 4.66, -3.68, -0.2);
  for (let i = 1; i < 6; i++) box("slot", 22.86 + i * 1.133 - 0.03, 22.86 + i * 1.133 + 0.03, 4.66, 4.71, -3.68, -0.2);
  for (const u of [24.3, 26.26, 28.2]) box("pale", u - 0.12, u + 0.12, 3.49, 3.56, -2.2, -1.96, true);
  {
    /* The awning's arched section, carried out over the sidewalk */
    const arc = Array.from({ length: 9 }, (_, i) => [3.7 + 1.7 * i / 8, 2.75 + 0.7 * Math.sin(Math.PI * i / 8)]);
    for (let i = 0; i < 8; i++) {
      const [a, b] = [arc[i], arc[i + 1]];
      solid("black", [[-4.5, a[1] - 0.05, a[0]], [-4.5, a[1], a[0]], [-4.5, b[1], b[0]], [-4.5, b[1] - 0.05, b[0]], [-0.11, a[1] - 0.05, a[0]], [-0.11, a[1], a[0]], [-0.11, b[1], b[0]], [-0.11, b[1] - 0.05, b[0]]]);
    }
    for (const v of [3.7, 5.4]) { box("black", -4.5, -0.11, 2.4, 2.75, v - 0.03, v + 0.03, true); bar("iron", [-4.38, 0, v], [-4.38, 2.39, v], 0.05); }
    box("black", -4.53, -4.47, 2.4, 2.75, 3.73, 5.37, true);
  }

  /* ---------- the court, alley and party walls: plain brick ---------- */
  /* A plain wall with window columns, floors f0 to 12, windows set back 0.12 m. */
  const plain = (F, a0, a1, y0, y1, cols, f0, half = 0.55) => {
    const edges = [a0, ...cols.flatMap((c) => [c - half, c + half]), a1];
    for (let i = 0; i < edges.length; i += 2) F.box("common", edges[i], edges[i + 1], y0, y1, -T, 0);
    for (const c of cols) {
      let y = y0;
      for (let f = f0; f <= 12; f++) { F.box("common", c - half, c + half, y, mid(f) - 0.8, -T, 0); hotelWindow(F, c, mid(f), half, 0.8, -0.12, 0.45); y = mid(f) + 0.8; }
      F.box("common", c - half, c + half, y, y1, -T, 0);
    }
  };
  const REARTOP = 41.3;
  plain(REAR, WING, W - T, COURT, REARTOP, [16.4, 19.6, 25.2, 28.8, 32.4, 36, 39.6, 43.2, 46.8, 50], 2);
  plain(COURT_W, BAR, V - T, COURT, REARTOP, [17.2], 2);
  plain(EAST, T, BAR, 0, TOP - 0.15, [6.2, 9.6], 2);
  EAST.box("coping", T, BAR, TOP - 0.15, TOP, -T, 0.06);
  box("common", T, WING, 0, REARTOP, V - T, V);                                   // the wing's party wall
  box("coping", T, WING, REARTOP, REARTOP + 0.1, V - T, V);
  REAR.box("coping", WING, W - T, REARTOP, REARTOP + 0.1, -T, 0.05);
  COURT_W.box("coping", BAR + 0.05, V - T, REARTOP, REARTOP + 0.1, -T, 0.05);

  /* ---------- the one-story base in the court ---------- */
  box("common", COURT_E - 0.3, COURT_E, 0, COURT + 0.35, BAR, V);
  box("common", WING, COURT_E - 0.3, 0, COURT + 0.35, V - 0.3, V);
  quad("low", [[WING, COURT, BAR], [COURT_E - 0.3, COURT, BAR], [COURT_E - 0.3, COURT, V - 0.3], [WING, COURT, V - 0.3]], [0, 1, 0]);
  quad("common", [[COURT_E, 0, BAR], [W - T, 0, BAR], [W - T, COURT, BAR], [COURT_E, COURT, BAR]], [0, 0, 1]);
  box("unit", 31.4, 33.8, COURT + 0.15, COURT + 1.4, 15.9, 17.7);
  for (const u of [32, 33.2]) box("slot", u - 0.4, u + 0.4, COURT + 1.4, COURT + 1.46, 16.4, 17.2);
  for (const u of [38.5, 42, 45.5]) { box("coping", u - 0.7, u + 0.7, COURT, COURT + 0.4, 16.2, 18.4); box("shop", u - 0.6, u + 0.6, COURT + 0.4, COURT + 0.46, 16.3, 18.3); }
  box("slot", 21, 21.5, COURT, COURT + 2.2, 17, 17.5); box("slot", 21, 26, COURT + 0.4, COURT + 0.85, 18, 18.5);

  /* ---------- the roof ---------- */
  quad("roof", [[T, DECK, T], [W - T, DECK, T], [W - T, DECK, BAR - T], [T, DECK, BAR - T]], [0, 1, 0]);
  quad("roof", [[T, DECK, BAR - T], [WING - T, DECK, BAR - T], [WING - T, DECK, V - T], [T, DECK, V - T]], [0, 1, 0]);
  box("slot", 31.9, 32.05, DECK, DECK + 0.08, T, BAR - T);                        // the joint across the deck
  /* The elevator penthouse and its lower annex */
  const PH = { u0: 16, u1: 23.7, v0: 8.2, v1: 13.9, top: 51.8 };
  const phN = wall((a, y, d) => [a, y, PH.v0 - d]), phW = wall((a, y, d) => [PH.u0 - d, y, a]);
  box("common", PH.u0, PH.u1, DECK, PH.top - 0.12, PH.v0, PH.v1);
  for (const [u0, u1, v0, v1] of [[PH.u0 - 0.06, PH.u1 + 0.06, PH.v0 - 0.06, PH.v0 + 0.25], [PH.u0 - 0.06, PH.u1 + 0.06, PH.v1 - 0.25, PH.v1 + 0.06], [PH.u0 - 0.06, PH.u0 + 0.25, PH.v0 + 0.25, PH.v1 - 0.25], [PH.u1 - 0.25, PH.u1 + 0.06, PH.v0 + 0.25, PH.v1 - 0.25]])
    box("coping", u0, u1, PH.top - 0.12, PH.top + 0.15, v0, v1);
  box("roof", PH.u0 + 0.25, PH.u1 - 0.25, PH.top - 0.12, PH.top - 0.05, PH.v0 + 0.25, PH.v1 - 0.25);
  /* A penthouse window, its frame just proud of the brick */
  const phWindow = (F, a, y) => { F.box("iron", a - 0.6, a + 0.6, y - 0.75, y + 0.75, 0, 0.06); F.pane("window", a - 0.55, a + 0.55, y - 0.7, y + 0.7, 0.11, 0); F.box("coping", a - 0.68, a + 0.68, y - 0.87, y - 0.75, 0, 0.12); };
  for (const k of [0.27, 0.5, 0.73]) phWindow(phN, PH.u0 + k * (PH.u1 - PH.u0), 49.6);
  phWindow(phW, 9, 45.5); phWindow(phW, 11.4, 49.6);
  box("common", 14.6, PH.u0, DECK, 47.1, 9.8, PH.v1); box("coping", 14.54, PH.u0, 47.1, 47.25, 9.74, PH.v1 + 0.06);
  box("iron", 14.52, 14.6, DECK + 0.05, DECK + 2.1, 11.2, 12.1);                  // the door to the deck
  /* The stack at the wing's court wall, vents and pale pads */
  box("common", 12.2, 13.7, DECK, 43.75, 16.9, 18.9); box("coping", 12.12, 13.78, 43.75, 43.9, 16.82, 18.98); box("black", 12.5, 13.4, 43.9, 43.95, 17.2, 18.6);
  for (const [u, v, s] of [[27.9, 5.1, 0.55], [35.5, 1.9, 0.6], [34.8, 1, 0.35]]) box("pale", u - s, u + s, DECK, DECK + 0.3, v - s, v + s);
  for (const [u, v] of [[8.5, 9.5], [10.5, 13], [26.5, 10.5], [38, 7.5], [41.5, 10.8], [45.6, 6.2], [48.8, 11.2], [30, 11.8], [20.5, 4.2]]) { box("slot", u - 0.12, u + 0.12, DECK, DECK + 0.8, v - 0.12, v + 0.12); box("rust", u - 0.2, u + 0.2, DECK + 0.8, DECK + 0.92, v - 0.2, v + 0.2, true); }
  for (const [u, v] of [[37, 11.5], [47, 9]]) { box("slot", u - 0.6, u + 0.6, DECK, DECK + 0.25, v - 0.6, v + 0.6); box("unit", u - 0.48, u + 0.48, DECK + 0.25, DECK + 0.85, v - 0.48, v + 0.48); }
  {
    /* The low braced frame on the northwest corner, its corner tipped up */
    const c = [[0.5, 42.75, 0.5], [5.6, 41.95, 0.5], [5.6, 41.75, 5.9], [0.5, 41.95, 5.9]], m = [3.05, 42.15, 3.2];
    c.forEach((p, i) => { const q = c[(i + 1) % 4]; bar("rust", p, q, 0.14); bar("rust", p, m, 0.14); bar("rust", [p[0], DECK, p[2]], p, 0.12); });
    bar("rust", [m[0], DECK, m[2]], m, 0.12);
    /* Its two boarded sides, north and west, each a thin slab */
    for (const [p, q] of [[c[0], c[1]], [c[3], c[0]]]) {
      const lift = (s, h) => [s[0], s[1] + h, s[2]], t = [p, q, m].map((s) => lift(s, 0.1)), b = [p, q, m].map((s) => lift(s, 0.04));
      quad("coping", [t[0], t[1], t[2], t[2]], [0, 1, 0]); quad("rust", [b[0], b[1], b[2], b[2]], [0, -1, 0]);
      quad("rust", [t[0], t[1], b[1], b[0]], p === c[0] ? [0, 0, -1] : [-1, 0, 0]);
    }
  }

  /* ---------- the fire escapes ---------- */
  /* Balconies at floors 2 to 12 along a wall, from a0 to a1 and 'out' metres deep, with a stair between each pair. */
  const escape = (F, a0, a1, d0, out, m) => {
    const d1 = d0 + out;
    for (let f = 2; f <= 12; f++) {
      const y = mid(f) - 1.15;
      F.box(m, a0, a1, y - 0.05, y, d0 - 0.04, d1);
      for (const h of [0.5, 1]) { F.bar(m, [a0, y + h, d1], [a1, y + h, d1], 0.05); for (const a of [a0, a1]) F.bar(m, [a, y + h, d0], [a, y + h, d1], 0.05); }
      for (const k of [0, 0.25, 0.5, 0.75, 1]) F.bar(m, [a0 + (a1 - a0) * k, y, d1], [a0 + (a1 - a0) * k, y + 1, d1], 0.045);
      for (const a of [a0 + 0.1, a1 - 0.1]) F.bar(m, [a, y - 0.8, d0], [a, y - 0.05, d1 - 0.1], 0.06);
      if (f < 12) {
        const [s, e] = f % 2 ? [a1 - 0.5, a0 + 0.5] : [a0 + 0.5, a1 - 0.5];
        for (const d of [d0 + 0.45, d0 + 0.95]) F.bar(m, [s, y, d], [e, y + PITCH, d], 0.09);
        for (let i = 1; i < 8; i++) F.bar(m, [s + (e - s) * i / 8, y + PITCH * i / 8, d0 + 0.45], [s + (e - s) * i / 8, y + PITCH * i / 8, d0 + 0.95], 0.05);
      }
    }
  };
  escape(WEST, 14.3, 19.4, 0.05, 1.15, "escape");
  escape(EAST, 5.4, 10.4, 0, 1.15, "rust");

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Harrison Hotel, 65 E Harrison St";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = HARRISON_HOTEL_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k + NW[0], 0, (origin[1] - C[1]) * M_LAT + NW[1]);
  return g;
}
