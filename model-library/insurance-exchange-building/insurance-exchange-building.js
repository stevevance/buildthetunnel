/*
 * Insurance Exchange Building, 175 W Jackson Blvd, Chicago, as it stands today: the full-block office building west of the Board of Trade.
 * D. H. Burnham & Co. designed the north half (1912); Graham, Anderson, Probst & White extended it south to Van Buren St (1928). Lucien
 * Lagrange & Associates renovated it in 1999-2001 and put glass roofs over its two light courts.
 * Pale glazed brick and terra cotta: Ionic columns round the first two floors, 13 floors of paired windows, a three-story colonnade and
 * a deep cornice with a row of ornaments; two glass pyramids, gray penthouse roofs and looping silver ducts on top.
 * Every side is a street front. North: Jackson Blvd. East: Financial Place. South: Van Buren St. West: Wells St.
 * It replaces OpenStreetMap way 64888073. For Chicago Cityscape's Development Map.
 *
 * Where the numbers come from (sources: insurance-exchange-building.md):
 *   - Measured, OpenStreetMap: outline, turn, the two cut corners on Van Buren St.
 *   - Measured, the State's 2022 LiDAR: main roof 80 m, the raised deck on the south half 84.3 m, penthouses 89 to 91.3 m, glass peaks
 *     93 m, cornice and its ornaments 82 to 83 m, about 2 m out from the wall; the canopy on Jackson Blvd 5.6 m up.
 *   - Measured, the County's 2025 aerial: skylights, ducts, roof terrace, canopy, the half-round openings along the raised deck.
 *   - Counted from photos and postcards: 21 floors, 11 bays on Jackson Blvd, 11 bays in the north half's long sides.
 *   - Scaled from a 2013 street photo (+-0.4 m): columns, base, windows. Floors were set evenly between the base and the LiDAR roof.
 * Assumed: 12 bays in the south half, the whole Van Buren St front and the cut corners (they copy the other sides), entrance doors, the
 * canopy's look, terrace furniture, blinds, stains.
 * 42,740 triangles, 29 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in chicago-board-of-trade. No signs, lettering or logos.
 */
export const INSURANCE_EXCHANGE_BUILDING_CENTRE = [-87.63321, 41.877495];
export const INSURANCE_EXCHANGE_BUILDING_BBOX = [-87.633614, 41.876927, -87.632801, 41.878069];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877495 * Math.PI / 180);
/* OpenStreetMap way 64888073, metres east and south of the center */
const OUTLINE = [[-31.22,-59.2],[-27.14,-59.29],[-2.78,-59.81],[-1.3,-59.84],[1.21,-59.9],[26.75,-60.44],[29.18,-60.5],[31.05,26.35],[31.19,32.79],[31.73,57.91],[30.06,59.87],[-26.71,60.77],[-28.65,59],[-31.22,-59.2]];
/* The same outline without the points along straight walls: northwest, northeast, southeast (2), southwest (2) */
const RING = [[-31.22,-59.2],[29.18,-60.5],[31.73,57.91],[30.06,59.87],[-26.71,60.77],[-28.65,59]];
const TURN = 0.0216;                                               // the street grid's turn, radians

/* Bays and heights in metres */
const BAY = 4.36, END = 6.17;
const COL = 8.6, BASE = 10.25, SHAFT = 13.6, FLOOR = 3.665, FLOORS = 13, BELT2 = SHAFT + FLOOR * FLOORS, LOG0 = 65.3, LOG1 = 76.1, ATTIC = 76.9, SOFFIT = 79.5, CORNICE = 82.2, ROOF = 80, DECK = 84.3;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function insuranceExchangeBuildingFootprints(origin = INSURANCE_EXCHANGE_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = INSURANCE_EXCHANGE_BUILDING_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildInsuranceExchangeBuilding({ THREE, origin = INSURANCE_EXCHANGE_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height); one copy covers w x h units of the UVs (metres unless noted). */
  const canvas = (pw, ph, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = pw; c.height = ph; paint(c.getContext("2d"), pw, ph);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, t = 0) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  const TERRA = [226, 218, 199], BRICK = [221, 213, 194], METAL = [112, 119, 113], PANE = [58, 67, 68];
  /* Soft vertical streaks and blotches of grime */
  const grime = (x, w, h, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = "rgba(95,85,65," + (a * hash(i + 7)).toFixed(3) + ")"; x.fillRect(hash(i) * w, hash(i + 90) * h, 4 + hash(i + 50) * w * 0.06, h * (0.1 + 0.4 * hash(i + 20))); } };
  /* Blocks or bricks in running courses */
  const courses = (base, cols, rows, vary, joint, dirt) => (x, w, h) => {
    x.fillStyle = rgb(base); x.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) { x.fillStyle = rgb(base, (hash(r * 57 + ((c + cols) % cols) * 13) - 0.5) * vary); x.fillRect((c + (r % 2) / 2) * w / cols, r * h / rows, w / cols - joint, h / rows - joint); }
    grime(x, w, h, 26, dirt);
  };
  const T = {
    terra: canvas(512, 512, 6, 6, (x, w, h) => { x.fillStyle = rgb(TERRA, -26); x.fillRect(0, 0, w, h); courses(TERRA, 5, 10, 12, 2, 0.09)(x, w, h); x.strokeStyle = rgb(TERRA, -30); x.lineWidth = 1.5; for (let r = 0; r < 10; r++) { x.beginPath(); x.moveTo(0, r * h / 10); x.lineTo(w, r * h / 10); x.stroke(); } }),
    brick: canvas(512, 512, 3, 3, (x, w, h) => { courses(BRICK, 10, 36, 20, 1.4, 0.08)(x, w, h); x.strokeStyle = rgb(BRICK, -24); x.lineWidth = 1; for (let r = 0; r < 36; r++) { x.beginPath(); x.moveTo(0, r * h / 36); x.lineTo(w, r * h / 36); x.stroke(); } }),
    /* Dentils: small blocks with shadow between, one metre tall */
    dentil: canvas(256, 64, 2.18, 0.5, (x, w, h) => { x.fillStyle = rgb(TERRA, -66); x.fillRect(0, 0, w, h); x.fillStyle = rgb(TERRA, -4); x.fillRect(0, 0, w, 12); for (let i = 0; i < 10; i++) x.fillRect(i * w / 10 + 3, 8, w / 10 - 9, h - 18); x.fillStyle = rgb(TERRA, -20); x.fillRect(0, h - 8, w, 8); }),
    /* A running wave, for the carved bands */
    frieze: canvas(512, 64, 4.36, 0.5, (x, w, h) => { x.fillStyle = rgb(TERRA, -8); x.fillRect(0, 0, w, h); x.lineWidth = 5; for (let i = 0; i < 12; i++) { const a = (i + 0.5) * w / 12; x.strokeStyle = rgb(TERRA, -58); x.beginPath(); x.arc(a, h / 2, 13, 0.4, 5.6); x.stroke(); x.strokeStyle = rgb(TERRA, 10); x.lineWidth = 2; x.beginPath(); x.arc(a - 2, h / 2 - 2, 13, 0.4, 5.6); x.stroke(); x.lineWidth = 5; } x.fillStyle = rgb(TERRA, -40); x.fillRect(0, 0, w, 4); x.fillRect(0, h - 4, w, 4); }),
    /* Column flutes, one unit round the column */
    flute: canvas(512, 64, 1, 4, (x, w, h) => { x.fillStyle = rgb(TERRA); x.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { const a = i * w / 24, g = x.createLinearGradient(a, 0, a + w / 24, 0); g.addColorStop(0, rgb(TERRA, 6)); g.addColorStop(0.2, rgb(TERRA, -52)); g.addColorStop(0.75, rgb(TERRA, -14)); g.addColorStop(1, rgb(TERRA, 8)); x.fillStyle = g; x.fillRect(a, 0, w / 24, h); } }),
    /* Window glass: 6 bays by 6 floors, a pane on each side of the bay, with frames, sky tones and some blinds. UVs count bays and floors. */
    glass: canvas(1024, 1024, 6, 6, (x, w, h) => { for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) { const px = c * w / 12, py = r * h / 6, n = hash(r * 31 + c * 7), g = x.createLinearGradient(0, py, 0, py + h / 6); g.addColorStop(0, rgb(PANE, 14 + n * 26)); g.addColorStop(1, rgb(PANE, -6 + n * 12)); x.fillStyle = g; x.fillRect(px, py, w / 12, h / 6); if (n > 0.55) { x.fillStyle = "rgba(196,192,176," + (0.35 + 0.35 * hash(c + r * 3)).toFixed(2) + ")"; x.fillRect(px, py, w / 12, h / 6 * (0.24 + 0.4 * hash(c * 5 + r))); } x.fillStyle = "rgb(30,33,32)"; x.fillRect(px, py + h / 12 - 3, w / 12, 6); } }),
    /* Between the big columns, above the shops: louvers, a metal panel with two rosettes, three tall windows. UVs: one bay by 4.3 m. */
    infill: canvas(512, 512, 1, 4.3, (x, w, h) => {
      const Y = (m) => h - m * h / 4.3; x.fillStyle = rgb(METAL); x.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { x.fillStyle = rgb(METAL, -48); x.fillRect(w * 0.14, Y(0.15 + i * 0.1), w * 0.72, 7); }
      x.fillStyle = rgb(METAL, -20); x.fillRect(w * 0.12, Y(2.15), w * 0.76, h * 1 / 4.3); x.fillStyle = rgb(METAL, 8); x.fillRect(w * 0.135, Y(2.1), w * 0.73, h * 0.9 / 4.3);
      for (const c of [0.33, 0.67]) { for (const [r, t] of [[46, -30], [40, 20], [26, -22], [17, 24]]) { x.fillStyle = rgb(METAL, t); x.beginPath(); x.arc(w * c, Y(1.65), r, 0, 7); x.fill(); } }
      for (const a of [0.2, 0.5, 0.8]) for (const b of [1.38, 1.92]) { x.fillStyle = rgb(METAL, -24); x.fillRect(w * a - 9, Y(b) - 9, 18, 18); }
      for (const [a, b] of [[0.14, 0.34], [0.38, 0.62], [0.66, 0.86]]) { x.fillStyle = rgb(METAL, -36); x.fillRect(w * a - 5, Y(4.2), w * (b - a) + 10, h * 1.92 / 4.3); const g = x.createLinearGradient(0, Y(4.15), 0, Y(2.35)); g.addColorStop(0, rgb(PANE, 26)); g.addColorStop(1, rgb(PANE, -4)); x.fillStyle = g; x.fillRect(w * a, Y(4.15), w * (b - a), h * 1.8 / 4.3); }
    }),
    /* Shop windows, and doors for the entrance. UVs: two bays, the left one a shop and the right one doors, by 4 m. */
    shop: canvas(1024, 512, 2, 4, (x, w, h) => {
      x.fillStyle = rgb([58, 62, 60]); x.fillRect(0, 0, w, h);
      const pane = (a, b, y0, y1, lit) => { const g = x.createLinearGradient(0, y0 * h, 0, y1 * h); g.addColorStop(0, rgb([104, 100, 84], lit)); g.addColorStop(0.5, rgb([84, 89, 84], lit)); g.addColorStop(1, rgb([66, 71, 69])); x.fillStyle = g; x.fillRect(a * w / 2, y0 * h, (b - a) * w / 2, (y1 - y0) * h); };
      pane(0.14, 0.86, 0.18, 0.95, 10); pane(0.14, 0.86, 0.04, 0.15, 30);
      for (let i = 0; i < 4; i++) { const a = 1.15 + i * 0.18; pane(a, a + 0.16, 0.42, 0.98, 40); x.fillStyle = "rgb(150,128,82)"; x.fillRect((a + (i % 2 ? 0.02 : 0.13)) * w / 2, h * 0.62, 5, h * 0.2); } pane(1.15, 1.85, 0.06, 0.38, 46);
    }),
    /* The recessed colonnade's upper two floors: dark metal and glass. UVs: one bay by 7.2 m. */
    loggia: canvas(256, 512, 1, 7.2, (x, w, h) => { x.fillStyle = rgb(METAL, -18); x.fillRect(0, 0, w, h); for (const y of [0.045, 0.54]) { for (const a of [0.17, 0.54]) { x.fillStyle = rgb(METAL, -44); x.fillRect(w * a - 4, h * y - 4, w * 0.29 + 8, h * 0.35 + 8); x.fillStyle = rgb(PANE, 6 + 20 * hash(a * 9 + y)); x.fillRect(w * a, h * y, w * 0.29, h * 0.35); x.fillStyle = rgb(METAL, -30); x.fillRect(w * a, h * (y + 0.17), w * 0.29, 5); } x.fillStyle = rgb(METAL, 14); x.fillRect(w * 0.17, h * (y + 0.38), w * 0.66, h * 0.06); } }),
    /* The colonnade's lowest floor: pale wall and two windows. UVs: one bay by 3.5 m. */
    loggiaLow: canvas(256, 256, 1, 3.5, (x, w, h) => { x.fillStyle = rgb(TERRA, -14); x.fillRect(0, 0, w, h); for (const a of [0.18, 0.55]) { x.fillStyle = rgb(TERRA, -50); x.fillRect(w * a - 5, h * 0.12, w * 0.27 + 10, h * 0.66); x.fillStyle = rgb(PANE, 10); x.fillRect(w * a, h * 0.15, w * 0.27, h * 0.6); } x.fillStyle = rgb(TERRA, -34); x.fillRect(0, h * 0.8, w, 4); }),
    /* Roofs: pale coated membrane; gray pavers with light patches; gray standing-seam metal */
    membrane: canvas(512, 512, 24, 24, (x, w, h) => { x.fillStyle = "rgb(214,211,202)"; x.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { x.fillStyle = "rgba(" + (hash(i) > 0.6 ? "150,128,96," : "240,238,232,") + (0.05 + 0.16 * hash(i + 3)).toFixed(2) + ")"; x.fillRect(hash(i + 11) * w, hash(i + 23) * h, 14 + 70 * hash(i + 31), 10 + 50 * hash(i + 41)); } x.strokeStyle = "rgba(120,116,106,0.35)"; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, i * h / 6); x.lineTo(w, i * h / 6); x.stroke(); } }),
    paver: canvas(512, 512, 14, 14, (x, w, h) => { x.fillStyle = "rgb(140,140,134)"; x.fillRect(0, 0, w, h); for (let r = 0; r < 14; r++) for (let c = 0; c < 14; c++) { const n = hash(r * 17 + c * 5.3); x.fillStyle = rgb([166, 165, 158], n > 0.86 ? 44 : (n - 0.5) * 34); x.fillRect(c * w / 14, r * h / 14, w / 14 - 1.5, h / 14 - 1.5); } }),
    seam: canvas(256, 128, 6, 6, (x, w, h) => { x.fillStyle = "rgb(163,163,160)"; x.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { x.fillStyle = i % 3 ? "rgb(150,150,147)" : "rgb(176,176,172)"; x.fillRect(i * w / 12, 0, 3, h); } grime(x, w, h, 8, 0.12); }),
    /* The yellowish brick of the penthouse walls */
    pent: canvas(256, 256, 3, 3, courses([214, 205, 178], 8, 30, 18, 1, 0.12)),
    /* Glass-roof panes with white bars: 4 x 4 panes */
    sky: canvas(512, 512, 6.28, 6.28, (x, w, h) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = rgb([84, 122, 120], (hash(r * 9 + c * 4) - 0.5) * 26); x.fillRect(c * w / 4, r * h / 4, w / 4, h / 4); } x.fillStyle = "rgb(202,212,208)"; for (let i = 0; i < 4; i++) { x.fillRect(i * w / 4, 0, 8, h); x.fillRect(0, i * h / 4, w, 5); } }),
    /* Silver ducts with joints across them */
    duct: canvas(128, 64, 1.2, 1.2, (x, w, h) => { x.fillStyle = "rgb(190,194,196)"; x.fillRect(0, 0, w, h); x.fillStyle = "rgb(146,150,153)"; x.fillRect(0, 0, 10, h); x.fillStyle = "rgb(208,211,212)"; x.fillRect(10, 0, 8, h); }),
  };
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
  const M = {
    terra: mat({ map: T.terra }), brick: mat({ map: T.brick, roughness: 0.7 }), plain: mat({ color: 0xe2dac7 }), relief: mat({ color: 0xd3cab5 }), dentil: mat({ map: T.dentil }), frieze: mat({ map: T.frieze }), flute: mat({ map: T.flute }),
    glass: mat({ map: T.glass, roughness: 0.5, metalness: 0.1 }), infill: mat({ map: T.infill, roughness: 0.65 }), shop: mat({ map: T.shop, roughness: 0.5 }), loggia: mat({ map: T.loggia, roughness: 0.6 }), loggiaLow: mat({ map: T.loggiaLow }),
    metal: mat({ color: 0x6b726c, roughness: 0.6 }), granite: mat({ color: 0x2c2c2d, roughness: 0.6 }), dark: mat({ color: 0x333634 }), membrane: mat({ map: T.membrane }), coping: mat({ color: 0xb9b7b0 }), paver: mat({ map: T.paver }), seam: mat({ map: T.seam, roughness: 0.7 }),
    pent: mat({ map: T.pent }), sky: mat({ map: T.sky, roughness: 0.5, metalness: 0.1 }), bar: mat({ color: 0xd9dedb }), duct: mat({ map: T.duct, roughness: 0.6, metalness: 0.15 }), rust: mat({ color: 0x7d5238 }),
    turf: mat({ color: 0x6c8b45 }), leaf: mat({ color: 0x4f6a35 }), deck: mat({ color: 0x9b9ea0 }), seat: mat({ color: 0xe8e8e4 }), blue: mat({ color: 0x3f5f95 }),
  };

  /* ---------- drawing ---------- */
  const heap = {};
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  /* A flat polygon (3 or 4 points in order round it) that faces "out"; its winding is turned round when needed. norms: one normal per point, for round things. */
  const poly = (m, pts, out, uvs, norms) => {
    const h = heap[m] ||= { pos: [], nor: [], uv: [], idx: [] }, n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), l = Math.hypot(...n) || 1, s = dot(n, out) < 0 ? -1 : 1, N = n.map((v) => v * s / l), b = h.pos.length / 3;
    pts.forEach((p, i) => { h.pos.push(...p); h.nor.push(...(norms ? norms[i] : N)); h.uv.push(...(uvs ? uvs[i] : [0, 0])); });
    for (let i = 1; i + 1 < pts.length; i++) s > 0 ? h.idx.push(b, b + i, b + i + 1) : h.idx.push(b, b + i + 1, b + i);
  };
  /* A wall's own frame: u metres along it, o metres out from it, y up. The wall runs from point a to point b with the building on its right. */
  const frame = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), U = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], N = [U[1], -U[0]]; return { l, U: [U[0], 0, U[1]], N: [N[0], 0, N[1]], at: (u, o, y) => [a[0] + U[0] * u + N[0] * o, y, a[1] + U[1] * u + N[1] * o] }; };
  const neg = (v) => v.map((x) => -x), UP = [0, 1, 0], DN = [0, -1, 0];
  /* A box on a wall: from o0 (back) to o1 (front). sides says which faces to draw: f front, l left, r right, t top, b bottom, k back. */
  const slab = (F, m, u0, u1, y0, y1, o0, o1, sides = "flrt", top = m) => { const p = F.at; for (const s of sides) {
    if (s === "f") poly(m, [p(u0, o1, y0), p(u1, o1, y0), p(u1, o1, y1), p(u0, o1, y1)], F.N, [[u0, y0], [u1, y0], [u1, y1], [u0, y1]]);
    if (s === "k") poly(m, [p(u0, o0, y0), p(u1, o0, y0), p(u1, o0, y1), p(u0, o0, y1)], neg(F.N), [[u0, y0], [u1, y0], [u1, y1], [u0, y1]]);
    if (s === "l") poly(m, [p(u0, o0, y0), p(u0, o1, y0), p(u0, o1, y1), p(u0, o0, y1)], neg(F.U), [[o0, y0], [o1, y0], [o1, y1], [o0, y1]]);
    if (s === "r") poly(m, [p(u1, o0, y0), p(u1, o1, y0), p(u1, o1, y1), p(u1, o0, y1)], F.U, [[o0, y0], [o1, y0], [o1, y1], [o0, y1]]);
    if (s === "t") poly(top, [p(u0, o0, y1), p(u1, o0, y1), p(u1, o1, y1), p(u0, o1, y1)], UP, [[u0, o0], [u1, o0], [u1, o1], [u0, o1]]);
    if (s === "b") poly(m, [p(u0, o0, y0), p(u1, o0, y0), p(u1, o1, y0), p(u0, o1, y0)], DN, [[u0, o0], [u1, o0], [u1, o1], [u0, o1]]);
  } };
  /* The outline moved out by d metres, with square corners */
  const WALLS = RING.map((a, i) => frame(a, RING[(i + 1) % RING.length]));
  const ringAt = (d) => RING.map((v, i) => { const a = WALLS[(i + 5) % 6].N, b = WALLS[i].N, k = d / (1 + a[0] * b[0] + a[2] * b[2]); return [v[0] + (a[0] + b[0]) * k, v[1] + (a[2] + b[2]) * k]; });
  /* Bands round the whole building: a list of [out, y, material of the piece that starts here] from bottom to top */
  const band = (prof, m) => { for (let i = 0; i + 1 < prof.length; i++) {
    const [o0, y0, own] = prof[i], [o1, y1] = prof[i + 1], A = ringAt(o0), B = ringAt(o1), len = Math.hypot(o1 - o0, y1 - y0);
    WALLS.forEach((F, k) => { const j = (k + 1) % 6, dy = y1 - y0, dO = o1 - o0; poly(own || m, [[A[k][0], y0, A[k][1]], [A[j][0], y0, A[j][1]], [B[j][0], y1, B[j][1]], [B[k][0], y1, B[k][1]]], [F.N[0] * dy, -dO, F.N[2] * dy], [[0, 0], [F.l, 0], [F.l, own === "dentil" || own === "frieze" ? 0.5 : len], [0, own === "dentil" || own === "frieze" ? 0.5 : len]]); });
  } };

  /* Each wall as ends (one window a floor) and runs of bays (two windows a bay) */
  const LAY = [
    [["end", 6.225], ["run", 11], ["end", 6.225]],
    [["end", END], ["run", 11], ["end", END], ["run", 12], ["end", 0]],
    [["cut", 0]],
    [["end", 4.41], ["run", 11], ["end", 0]],
    [["cut", 0]],
    [["end", 0], ["run", 12], ["end", END], ["run", 11], ["end", END]],
  ];
  const PARTS = LAY.flatMap((list, k) => {
    const F = WALLS[k], known = list.reduce((s, [t, v]) => s + (t === "run" ? v * BAY : v), 0); let u = 0;
    return list.map(([t, v], i) => { const w = t === "run" ? v * BAY : v || F.l - known, q = { F, k, t, n: t === "run" ? v : 0, u0: u, u1: u + w, first: i === 0, last: i === list.length - 1 }; u += w; return q; });
  });
  const ends = PARTS.filter((q) => q.t !== "run"), runs = PARTS.filter((q) => q.t === "run");
  const mid = (q) => (q.u0 + q.u1) / 2;
  /* An end's wall with one column of openings, each [y0, y1], w wide */
  const endWall = (q, m, y0, y1, w, holes, back = -0.5) => {
    const c = mid(q), a = c - w / 2, b = c + w / 2, F = q.F;
    slab(F, m, q.u0, a, y0, y1, back, 0, q.first ? "fr" : "flr"); slab(F, m, b, q.u1, y0, y1, back, 0, q.last ? "fl" : "flr");
    let y = y0; for (const [h0, h1] of [...holes, [y1, y1]]) { if (h0 > y) slab(F, m, a, b, y, h0, back, 0, (h0 < y1 ? "ft" : "f") + (y > y0 ? "b" : "")); y = h1; }
  };
  /* Window glass over a part of a wall, lined up with its bays and floors */
  let salt = 0;
  const glaze = (q, y0, y1, o, fy0 = y0, fh = FLOOR) => { const n = q.n || 1, s = salt = (salt + 5) % 17, p = q.F.at; poly("glass", [p(q.u0, o, y0), p(q.u1, o, y0), p(q.u1, o, y1), p(q.u0, o, y1)], q.F.N, [[s, s + (y0 - fy0) / fh], [s + n, s + (y0 - fy0) / fh], [s + n, s + (y1 - fy0) / fh], [s, s + (y1 - fy0) / fh]]); };
  /* A round column standing at u, o; r0 and r1 are its radii at the bottom and top */
  const column = (F, u, o, y0, y1, r0, r1, n, m = "flute", arc = 1) => { for (let i = 0; i < n; i++) {
    const a = (i / n - 0.25) * 2 * Math.PI, b = ((i + 1) / n - 0.25) * 2 * Math.PI, v = (t, r, y) => F.at(u + Math.cos(t) * r, o + Math.sin(t) * r, y), nn = (t) => [F.U[0] * Math.cos(t) + F.N[0] * Math.sin(t), 0, F.U[2] * Math.cos(t) + F.N[2] * Math.sin(t)];
    if (arc < 1 && Math.sin((a + b) / 2) < -0.75) continue;            // the back, against the wall
    poly(m, [v(a, r0, y0), v(b, r0, y0), v(b, r1, y1), v(a, r1, y1)], nn((a + b) / 2), [[i / n, y0], [(i + 1) / n, y0], [(i + 1) / n, y1], [i / n, y1]], [nn(a), nn(b), nn(b), nn(a)]);
  } };
  /* A disc or short drum lying against a wall, facing out: the medallions and the scrolls of the capitals */
  const drum = (F, u, y, o0, o1, ru, ry, n, m) => { const v = (i, o) => { const t = i / n * 2 * Math.PI; return F.at(u + Math.cos(t) * ru, o, y + Math.sin(t) * ry); }, nn = (i) => { const t = i / n * 2 * Math.PI; return [F.U[0] * Math.cos(t), Math.sin(t), F.U[2] * Math.cos(t)]; };
    for (let i = 0; i < n; i++) poly(m, [v(i, o0), v(i + 1, o0), v(i + 1, o1), v(i, o1)], nn(i + 0.5), null, [nn(i), nn(i + 1), nn(i + 1), nn(i)]);
    for (let i = 1; i + 1 < n; i++) poly(m, [v(0, o1), v(i, o1), v(i + 1, o1)], F.N); };

  /* ---------- floors 1 and 2: columns, shops, corner entrances ---------- */
  for (const q of ends) {
    const F = q.F, c = mid(q), cut = q.t === "cut", w = cut ? 1.1 : 2.3;
    endWall(q, "terra", 0, 5.4, w, [[0, 4.7]], -1.1); endWall(q, "terra", 5.4, COL + 0.05, cut ? 1.1 : 1.5, [[6.1, 8]], -1.1);
    slab(F, "shop", c - w / 2, c + w / 2, 0, 4.7, -0.9, -0.75, "f"); glaze({ F, u0: c - 0.8, u1: c + 0.8 }, 6, 8.1, -0.7, 5.4);
    /* Dark stone at the foot of the wall */
    slab(F, "granite", q.u0 + (q.first ? 0 : -0.06), c - w / 2, 0, 0.95, 0, 0.06, "flrt"); slab(F, "granite", c + w / 2, q.u1 + (q.last ? 0 : 0.06), 0, 0.95, 0, 0.06, "flrt");
    if (cut) continue;
    /* Raised frames round the door and the window */
    for (const [ww, y0, y1, t] of [[w, 0.95, 4.7, 0.34], [1.5, 6.1, 8, 0.26]]) { for (const s of [-1, 1]) slab(F, "relief", c + s * (ww / 2 + t / 2) - t / 2, c + s * (ww / 2 + t / 2) + t / 2, y0, y1, 0, 0.09, "flr"); slab(F, "relief", c - ww / 2 - t, c + ww / 2 + t, y1, y1 + t, 0, 0.12, "flrtb"); if (y0 > 5) slab(F, "relief", c - ww / 2 - t - 0.08, c + ww / 2 + t + 0.08, y0 - 0.2, y0, 0, 0.16, "flrtb"); }
    slab(F, "metal", c - w / 2, c + w / 2, 3.35, 3.6, -0.7, -0.3, "ftb");
  }
  for (const q of runs) {
    const F = q.F, p = F.at, jackson = q.k === 0;
    poly("infill", [p(q.u0, -1.05, 4.3), p(q.u1, -1.05, 4.3), p(q.u1, -1.05, COL), p(q.u0, -1.05, COL)], F.N, [[0, 0], [q.n, 0], [q.n, 4.3], [0, 4.3]]);
    for (let i = 0; i < q.n; i++) {
      const a = q.u0 + i * BAY, door = jackson && i > 2 && i < 8 ? 1 : 0;       // Jackson Blvd's entrance, under the canopy (which bays: assumed)
      poly("shop", [p(a + 0.3, -0.3, 0.3), p(a + BAY - 0.3, -0.3, 0.3), p(a + BAY - 0.3, -0.3, 4), p(a + 0.3, -0.3, 4)], F.N, [[door + 0.07, 0.05], [door + 0.93, 0.05], [door + 0.93, 4], [door + 0.07, 4]]);
      slab(F, "granite", a + 0.3, a + BAY - 0.3, 0, 0.3, -1.05, -0.2, "ft"); slab(F, "metal", a + 0.4, a + BAY - 0.4, 3.95, 4.3, -1.05, -0.06, "fbt"); slab(F, "metal", a + 0.4, a + BAY - 0.4, 4.3, 4.5, -0.22, -0.12, "ftk");
      if (!i) continue;
      /* The Ionic column between this bay and the last */
      slab(F, "granite", a - 0.68, a + 0.68, 0, 0.42, -1.05, 0.12, "flrt");
      column(F, a, -0.56, 0.42, 7.78, 0.62, 0.54, 14, "flute", 0.5); column(F, a, -0.56, 7.6, 7.95, 0.56, 0.66, 10, "relief", 0.5);
      for (const s of [-1, 1]) drum(F, a + s * 0.57, 8.06, -1.04, 0.09, 0.32, 0.33, 10, "plain"); slab(F, "plain", a - 0.74, a + 0.74, 8.36, COL + 0.02, -1.05, 0.13, "flrb");
    }
  }
  /* The band over the columns, with dentils and a ledge */
  band([[-1.05, COL], [0.04, COL], [0.04, 9.15, "dentil"], [0.32, 9.6], [0.62, 9.95], [0.7, 10.15, "relief"], [-0.5, BASE + 0.1]], "terra");

  /* ---------- the floors with round medallions (floor 3, floor 17), and the attic (floor 21) ---------- */
  const medalFloor = (y0, y1, w0, w1, round) => {
    band([[-0.5, y0], [-0.12, y0], [-0.12, w0, "relief"], [-0.5, w0 + 0.03]], "terra"); band([[-0.5, w1], [-0.12, w1], [-0.12, y1]], "terra");
    for (const q of ends) { endWall(q, "terra", y0, y1, q.t === "cut" ? 1.1 : 1.5, [[w0, w1]]); glaze(q, y0, y1, -0.45);
      if (q.t !== "cut") for (const s of [-1, 1]) medal(q.F, mid(q) + s * Math.min(1.85, (q.u1 - q.u0) / 4 + 0.36), (w0 + w1) / 2, round); }
    for (const q of runs) { glaze(q, y0, y1, -0.45); for (let i = 0; i < q.n; i++) { const a = q.u0 + i * BAY; slab(q.F, "terra", a + BAY / 2 - 0.22, a + BAY / 2 + 0.22, y0, y1, -0.45, -0.06, "flr"); if (i) { slab(q.F, "terra", a - 0.78, a + 0.78, y0, y1, -0.45, 0, "flr"); medal(q.F, a, (w0 + w1) / 2, round); } else slab(q.F, "terra", a, a + 0.5, y0, y1, -0.45, 0, "fr"); if (i === q.n - 1) slab(q.F, "terra", a + BAY - 0.5, a + BAY, y0, y1, -0.45, 0, "fl"); } }
  };
  /* A medallion: a carved panel, a raised ring and a smooth oval inside it; the attic's are plain square panels */
  function medal(F, u, y, round) {
    if (!round) { slab(F, "relief", u - 0.45, u + 0.45, y - 0.5, y + 0.5, 0, 0.1, "flrt"); return; }
    slab(F, "relief", u - 0.42, u + 0.42, y - 1.12, y + 1.12, 0, 0.07, "flrt"); drum(F, u, y, 0, 0.17, 0.56, 0.7, 12, "plain"); drum(F, u, y, 0.1, 0.22, 0.4, 0.53, 12, "relief");
  }
  medalFloor(BASE + 0.1, 12.95, 10.7, 12.7, true);
  band([[-0.5, 12.95], [0.02, 12.95, "frieze"], [0.02, 13.28, "dentil"], [0.3, 13.48], [0.34, 13.55, "relief"], [-0.5, SHAFT + 0.03]], "terra");
  medalFloor(BELT2 + 0.35, 64.55, 62.2, 64.2, true);
  band([[-0.5, BELT2], [0.14, BELT2], [0.14, BELT2 + 0.3], [-0.5, BELT2 + 0.35]], "terra");
  band([[-0.5, 64.55], [0.04, 64.55, "dentil"], [0.36, 64.95], [0.5, 65.2, "relief"], [-1.35, LOG0]], "terra");

  /* ---------- floors 4 to 16: paired windows between brick piers ---------- */
  for (let i = 0; i <= FLOORS; i++) { const a = i ? SHAFT + (i - 1) * FLOOR + 3.03 : SHAFT, b = i < FLOORS ? SHAFT + i * FLOOR + 0.86 : BELT2; band([[-0.5, a], [-0.2, a, "brick"], [-0.2, b, "relief"], [-0.5, b + 0.03]], "brick"); }
  const rows = Array.from({ length: FLOORS }, (_, i) => [SHAFT + i * FLOOR + 0.86, SHAFT + i * FLOOR + 3.03]);
  for (const q of ends) { endWall(q, "brick", SHAFT, BELT2, q.t === "cut" ? 1.1 : 1.45, rows); glaze(q, SHAFT, BELT2, -0.42); }
  for (const q of runs) { glaze(q, SHAFT, BELT2, -0.42); for (let i = 0; i <= q.n; i++) { const a = q.u0 + i * BAY; if (i < q.n) slab(q.F, "brick", a + BAY / 2 - 0.25, a + BAY / 2 + 0.25, SHAFT, BELT2, -0.42, -0.14, "flr");
    if (i && i < q.n) { slab(q.F, "brick", a - 0.74, a + 0.74, SHAFT, BELT2, -0.42, -0.08, "flr"); slab(q.F, "brick", a - 0.5, a + 0.5, SHAFT, BELT2, -0.08, 0.1, "flr"); slab(q.F, "plain", a - 0.6, a + 0.6, SHAFT, SHAFT + 0.45, -0.08, 0.2, "flrt"); } else slab(q.F, "brick", i ? a - 0.8 : a, i ? a : a + 0.8, SHAFT, BELT2, -0.42, -0.08, i ? "fl" : "fr"); } }

  /* ---------- floors 18 to 20: the recessed colonnade ---------- */
  const lows = [0, 1, 2].map((i) => [LOG0 + 0.75 + i * 3.6, LOG0 + 2.85 + i * 3.6]);
  for (const q of ends) { endWall(q, "terra", LOG0 - 0.02, LOG1, q.t === "cut" ? 1.1 : 1.45, lows, -1.35); glaze(q, LOG0, LOG1, -0.45, LOG0 + 0.1, 3.6);
    if (q.t === "cut") continue; const c = mid(q); slab(q.F, "relief", c - 1.05, c - 0.73, LOG0 + 0.5, LOG0 + 2.9, 0, 0.2, "flr"); slab(q.F, "relief", c + 0.73, c + 1.05, LOG0 + 0.5, LOG0 + 2.9, 0, 0.2, "flr"); slab(q.F, "relief", c - 1.25, c + 1.25, LOG0 + 2.9, LOG0 + 3.3, 0, 0.42, "flrtb"); slab(q.F, "relief", c - 1.2, c + 1.2, LOG0 + 0.25, LOG0 + 0.5, 0, 0.35, "flrtb"); }
  for (const q of runs) { const p = q.F.at, y = LOG0 + 3.5;
    poly("loggiaLow", [p(q.u0, -0.95, LOG0 - 0.02), p(q.u1, -0.95, LOG0 - 0.02), p(q.u1, -0.95, y), p(q.u0, -0.95, y)], q.F.N, [[0, 0], [q.n, 0], [q.n, 3.5], [0, 3.5]]); poly("coping", [p(q.u0, -0.95, y), p(q.u1, -0.95, y), p(q.u1, -1.3, y), p(q.u0, -1.3, y)], UP);
    poly("loggia", [p(q.u0, -1.3, y), p(q.u1, -1.3, y), p(q.u1, -1.3, LOG1), p(q.u0, -1.3, LOG1)], q.F.N, [[0, 0], [q.n, 0], [q.n, 7.2], [0, 7.2]]);
    for (let i = 0; i < q.n; i++) { const a = q.u0 + i * BAY; slab(q.F, "plain", a + 0.75, a + BAY - 0.75, LOG0, LOG0 + 0.75, -0.9, -0.35, "ft"); if (!i) continue;
      slab(q.F, "plain", a - 0.62, a + 0.62, LOG0, LOG0 + 0.6, -0.95, 0.1, "flrt"); column(q.F, a, -0.45, LOG0 + 0.6, LOG1 - 0.6, 0.5, 0.43, 12, "flute", 0.5); slab(q.F, "relief", a - 0.55, a + 0.55, LOG1 - 0.6, LOG1 - 0.22, -1.2, 0.02, "flrb"); slab(q.F, "plain", a - 0.64, a + 0.64, LOG1 - 0.22, LOG1 + 0.02, -1.25, 0.12, "flrb"); } }
  band([[-1.3, LOG1], [0.04, LOG1], [0.04, LOG1 + 0.35, "dentil"], [0.28, LOG1 + 0.6, "relief"], [-0.5, ATTIC]], "terra");
  medalFloor(ATTIC, SOFFIT, 77.35, 79, false);

  /* ---------- the cornice, its brackets and its row of ornaments ---------- */
  band([[-0.5, SOFFIT], [0.05, SOFFIT, "dentil"], [0.3, 80.05], [0.3, 80.5], [1.55, 80.5, "frieze"], [1.62, 81.2], [1.95, 81.8], [1.95, CORNICE, "coping"], [0, CORNICE + 0.12]], "terra");
  /* The parapet's inner face, toward the roof */
  WALLS.forEach((F) => slab(F, "pent", 0, F.l, ROOF - 0.05, CORNICE + 0.12, 0, 0.1, "k"));
  WALLS.forEach((F, k) => {
    const long = F.l > 10, n = Math.round((F.l + 3.2) / 1.09), step = (F.l + 3.2) / n;
    if (long) for (let i = 1; i < n; i++) { const u = -1.6 + i * step; if (u > 0.2 && u < F.l - 0.2) slab(F, "plain", u - 0.17, u + 0.17, 80.12, 80.49, 0.28, 1.4, "flrb"); }
    /* An ornament: a pointed leaf shape cut from a slab, big and small in turn */
    const leaf = (u, w, h) => { const o0 = 1.42, o1 = 1.85, y = CORNICE - 0.02, s = [[-w / 2, 0], [w / 2, 0], [w * 0.42, h * 0.62], [0, h], [-w * 0.42, h * 0.62]], P = (i, o) => F.at(u + s[i][0], o, y + s[i][1]);
      for (const [o, N] of [[o1, F.N], [o0, neg(F.N)]]) poly("plain", [0, 1, 2, 3, 4].map((i) => P(i, o)), N); for (const [i, j] of [[1, 2], [2, 3], [3, 4], [4, 0]]) { const du = s[j][0] - s[i][0], dy = s[j][1] - s[i][1]; poly("plain", [P(i, o1), P(j, o1), P(j, o0), P(i, o0)], [F.U[0] * dy, -du, F.U[2] * dy]); } };
    for (let i = 1; i < n; i++) { const u = -1.6 + i * step; i % 2 ? leaf(u, 0.98, 1.02) : leaf(u, 0.5, 0.5); }
    if (!long) return;
  });

  /* ---------- roofs ---------- */
  /*
   * Roof parts are given in tenths of a metre as read off a plan of the LiDAR (across from the west, down from the north) and set on the
   * street grid's turn. The LiDAR sits 1 m east and 0.5 m south of OpenStreetMap, so that is taken off.
   */
  const lx = (px, py) => px / 10 - 37 - TURN * (py / 10 - 64.5), lz = (px, py) => py / 10 - 64.5 + TURN * (px / 10 - 37);
  const world = (x, y, z) => [x + z * TURN, y, z - x * TURN];
  const box = (m, x0, x1, z0, z1, y0, y1, top = m, sides = "nsewt") => { const P = (x, y, z) => world(x, y, z); for (const s of sides) {
    if (s === "t") poly(top, [P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], UP, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
    if (s === "n" || s === "s") { const z = s === "n" ? z0 : z1; poly(m, [P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], [0, 0, s === "n" ? -1 : 1], [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]); }
    if (s === "w" || s === "e") { const x = s === "w" ? x0 : x1; poly(m, [P(x, y0, z0), P(x, y0, z1), P(x, y1, z1), P(x, y1, z0)], [s === "w" ? -1 : 1, 0, 0], [[z0, y0], [z1, y0], [z1, y1], [z0, y1]]); }
  } };
  const rb = (m, a, b, c, d, y0, y1, top = m, sides) => { const cx = (a + b) / 2, cy = (c + d) / 2; box(m, lx(a, cy), lx(b, cy), lz(cx, c), lz(cx, d), y0, y1, top, sides); };
  /* Dark windows on a roof block's wall: side, the block (as given to rb), from-to, count of pairs, bottom, top */
  const panes = (s, [a, b, c, d], from, to, n, y0, y1) => { const cx = (a + b) / 2, cy = (c + d) / 2, ns = s === "n" || s === "s", at = s === "w" ? lx(a, cy) : s === "e" ? lx(b, cy) : lz(cx, s === "n" ? c : d), o = s === "w" || s === "n" ? -0.07 : 0.07;
    for (let i = 0; i < n; i++) for (const e of [-0.9, 0.9]) { const q = from + (to - from) * (i + 0.5) / n, m = (ns ? lx(q, cy) : lz(cx, q)) + e, A = Math.min(at + o, at - o), B = Math.max(at + o, at - o); ns ? box("dark", m - 0.55, m + 0.55, A, B, y0 + 0.2, y1, "dark", s + "t") : box("dark", A, B, m - 0.55, m + 0.55, y0 + 0.2, y1, "dark", s + "t"); } };
  /* The main roof: pale on the north half, gray on the south */
  { const R = ringAt(0), cut = 0.614, lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], E = lerp(R[1], R[2], cut), W = lerp(R[0], R[5], cut), V = (p) => [p[0], ROOF, p[1]], uv = (l) => l.map((p) => p);
    let l = [R[0], R[1], E, W]; poly("membrane", l.map(V), UP, uv(l)); l = [W, E, R[2], R[3], R[4], R[5]]; poly("paver", l.map(V), UP, uv(l)); }
  /* Low walls across the roof, and the raised strip toward Financial Place */
  rb("pent", 62, 668, 659, 663, ROOF, 81.2, "coping"); rb("coping", 596, 672, 185, 325, ROOF, 82);
  for (let i = 0; i < 7; i++) rb("coping", 100 + 6 * hash(i), 106 + 6 * hash(i), 200 + i * 62, 206 + i * 62, ROOF, ROOF + 0.7);

  /* North penthouse: floor 22 round the first light court */
  rb("pent", 132, 590, 146, 560, ROOF, 84.1, "seam"); panes("n", [132, 590, 146, 560], 150, 580, 9, 80.9, 83.1); panes("w", [132, 590, 146, 560], 160, 550, 9, 80.9, 83); panes("e", [132, 590, 146, 560], 160, 550, 9, 80.9, 83);
  rb("pent", 240, 487, 146.8, 220, 84.1, 89.3, "membrane"); panes("n", [240, 487, 146.8, 220], 262, 465, 4, 85.6, 87.2);
  rb("pent", 240, 503, 234, 530, 84.1, 89.7, "seam");
  /* South penthouse: the raised deck out to the walls, then the blocks on it */
  rb("pent", 87, 678, 772, 1082, ROOF - 0.05, DECK, "paver"); rb("pent", 258, 634, 1082, 1168, ROOF - 0.05, DECK, "paver"); rb("pent", 258, 532, 1168, 1238, ROOF - 0.05, DECK, "paver");
  /* Half-round openings along the raised deck's edges, one to a bay, that let light down behind the cornice */
  const scallop = (px, py, dx, dy) => { const c = [lx(px, py), lz(px, py)], r = 1.35, y = DECK + 0.06, pts = []; for (let i = 0; i <= 8; i++) { const t = (i / 8 - 0.5) * Math.PI; pts.push(world(c[0] + r * (Math.cos(t) * dx - Math.sin(t) * dy), y, c[1] + r * (Math.cos(t) * dy + Math.sin(t) * dx))); } poly("dark", pts, UP); };
  for (let i = 0; i < 7; i++) { scallop(87 + 0.95 * i, 798 + i * 43.6, 1, 0); scallop(675 + 0.95 * i, 798 + i * 43.6, -1, 0); } for (let i = 0; i < 6; i++) scallop(285 + i * 43.6, 1238, 0, -1);
  rb("pent", 255, 528, 780, 1002, DECK - 0.05, 89.7, "seam"); rb("pent", 262, 368, 1002.6, 1080, DECK - 0.05, 87.1, "paver"); rb("pent", 415, 526, 1002.6, 1046, DECK - 0.05, 89, "seam"); rb("pent", 460, 572, 725, 779.4, DECK - 0.05, 88.9, "seam");
  rb("pent", 159, 376, 1080.6, 1172, DECK - 0.05, 91.3, "rust"); rb("coping", 163, 372, 1086, 1167, 91.25, 91.45, "membrane"); rb("rust", 185, 355, 1138, 1146, 91.4, 91.75); rb("pent", 159, 376, 1080.6, 1172, ROOF, DECK, "pent", "nw"); rb("dark", 330, 352, 1096, 1112, 91.4, 92.6); rb("dark", 222, 250, 1128, 1136, 91.4, 92.3);
  /* Between the courts: two blocks of machine rooms, a chimney, tanks */
  rb("pent", 156, 595, 561, 658, ROOF, 89.4, "membrane"); rb("pent", 154, 411, 664, 772, ROOF, 91.3, "seam"); rb("pent", 411.6, 596, 664, 771, ROOF, DECK - 0.2, "membrane");
  panes("w", [156, 595, 561, 658], 590, 650, 2, 80.9, 83); panes("w", [156, 595, 561, 658], 610, 650, 1, 85.8, 87.8); panes("w", [154, 411, 664, 772], 680, 765, 2, 80.9, 83); panes("w", [154, 411, 664, 772], 690, 765, 2, 85.8, 87.8); panes("e", [156, 595, 561, 658], 575, 650, 3, 80.9, 83); panes("e", [411.6, 596, 664, 771], 690, 740, 2, 80.9, 83);
  rb("dark", 194, 222, 580, 600, 89.4, 90.6); rb("coping", 196, 224, 632, 652, 89.4, 90.5); rb("dark", 265, 345, 628, 657.4, 89.4, 90.6); rb("rust", 192, 236, 669, 699, 91.3, 91.7); rb("dark", 204, 224, 675, 692, 91.7, 93); rb("duct", 370, 386, 570, 584, 89.4, 90.4); for (let i = 0; i < 4; i++) rb("dark", 466 + i * 16, 476 + i * 16, 576, 584, 89.4, 90.1);
  for (const [a, c] of [[414, 674], [444, 672], [492, 682], [520, 686]]) rb("dark", a, a + 22, c, c + 20, DECK - 0.2, 85.6, "coping");
  /* Gray metal roofs beside each glass roof: a flat part and a slope down to the outer edge */
  const wing = (x0, x1, z0, z1, west) => { const c = (z0 + z1) / 2, m = (x0 + x1) / 2, a = lx(x0, c), b = lx(x1, c), u = lz(m, z0), v = lz(m, z1), s = west ? a : b, t = west ? b : a, r = s + (t - s) * 0.42, P = world, side = [west ? -1 : 1, 0, 0];
    poly("pent", [P(s, 84, u), P(s, 84, v), P(s, 87.3, v), P(s, 87.3, u)], side, [[u, 84], [v, 84], [v, 87.3], [u, 87.3]]); poly("seam", [P(s, 87.3, u), P(s, 87.3, v), P(r, 89, v), P(r, 89, u)], [side[0], 1, 0], [[u, 0], [v, 0], [v, 3], [u, 3]]); poly("seam", [P(r, 89, u), P(r, 89, v), P(t, 89.15, v), P(t, 89.15, u)], UP, [[u, 3], [v, 3], [v, 7], [u, 7]]);
    for (const [z, n] of [[u, -1], [v, 1]]) poly("pent", [P(s, 84, z), P(t, 84, z), P(t, 89.15, z), P(r, 89, z), P(s, 87.3, z)], [0, 0, n], [[s, 84], [t, 84], [t, 89], [r, 89], [s, 87]]); };
  wing(165, 239.4, 247, 472, true); wing(503.6, 584, 205, 430, false); wing(170, 254.4, 790, 1016, true); wing(528.6, 607, 785, 1012, false);

  /* The glass roofs over the light courts: a square pyramid on the north, a hipped one on the south */
  const beam = (m, a, b, w, h) => { const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz), U = [dx / l, dz / l], len = Math.hypot(l, b[1] - a[1]), P = (e, s, y) => { const q = e ? b : a; return [q[0] - U[1] * s * w / 2, q[1] + y, q[2] + U[0] * s * w / 2]; }, R = [-U[1], 0, U[0]];
    poly(m, [P(0, -1, h), P(1, -1, h), P(1, 1, h), P(0, 1, h)], UP, [[0, 0], [len, 0], [len, w], [0, w]]); poly(m, [P(0, 1, 0), P(1, 1, 0), P(1, 1, h), P(0, 1, h)], R, [[0, 0], [len, 0], [len, h], [0, h]]); poly(m, [P(0, -1, 0), P(1, -1, 0), P(1, -1, h), P(0, -1, h)], neg(R), [[0, 0], [len, 0], [len, h], [0, h]]);
    poly(m, [P(0, -1, 0), P(0, 1, 0), P(0, 1, h), P(0, -1, h)], [-U[0], 0, -U[1]]); poly(m, [P(1, -1, 0), P(1, 1, 0), P(1, 1, h), P(1, -1, h)], [U[0], 0, U[1]]); return len; };
  const pyramid = (x0, x1, z0, z1, r0, r1, zr, y0, y1) => {
    rb("coping", x0 - 4, x1 + 4, z0 - 4, z1 + 4, y0 - 0.4, y0, "bar");
    const P = (x, z, y) => world(lx(x, (z0 + z1) / 2), y, lz((x0 + x1) / 2, z)), A = P(x0, z0, y0 + 0.05), B = P(x1, z0, y0 + 0.05), C = P(x1, z1, y0 + 0.05), D = P(x0, z1, y0 + 0.05), E = P(r0, zr, y1), G = P(r1, zr, y1), dy = y1 - y0;
    const up = (run) => Math.hypot(run / 10, dy);
    poly("sky", r0 === r1 ? [A, B, E] : [A, B, G, E], [0, 1, -0.3], (r0 === r1 ? [[x0, 0], [x1, 0], [r0, 1]] : [[x0, 0], [x1, 0], [r1, 1], [r0, 1]]).map(([u, v]) => [(u - x0) / 10, v * up(zr - z0)]));
    poly("sky", r0 === r1 ? [D, C, E] : [D, C, G, E], [0, 1, 0.3], (r0 === r1 ? [[x0, 0], [x1, 0], [r0, 1]] : [[x0, 0], [x1, 0], [r1, 1], [r0, 1]]).map(([u, v]) => [(u - x0) / 10, v * up(z1 - zr)]));
    poly("sky", [A, D, E], [-0.3, 1, 0], [[0, 0], [(z1 - z0) / 10, 0], [(zr - z0) / 10, up(r0 - x0)]]); poly("sky", [B, C, G], [0.3, 1, 0], [[0, 0], [(z1 - z0) / 10, 0], [(zr - z0) / 10, up(x1 - r1)]]);
    for (const [a, b] of [[A, E], [D, E], [B, G], [C, G]]) beam("bar", a, b, 0.28, 0.1); if (r0 !== r1) beam("bar", E, G, 0.3, 0.12);
  };
  pyramid(251, 485, 283, 515, 368, 368, 398, 90.1, 92.95); pyramid(266, 516, 787, 988, 355, 420, 885, 90.1, 93.05);

  /* Silver ducts that loop out over the roof from the penthouses, on legs */
  const DUCTS = [
    [[205, 165], [140, 165], [140, 285], [163, 318]], [[205, 172], [205, 192], [160, 245], [156, 300]], [[166, 388], [136, 428], [136, 550], [205, 550]], [[172, 400], [160, 455], [205, 516], [205, 543]],
    [[528, 160], [598, 160], [598, 236], [582, 270]], [[528, 167], [528, 192], [562, 200], [586, 240]], [[583, 338], [602, 368], [602, 466], [530, 466]], [[580, 428], [540, 428], [530, 440], [530, 459]],
    [[172, 795], [112, 795], [112, 862], [172, 862]], [[172, 812], [136, 814], [136, 842], [172, 844]], [[172, 932], [120, 984], [120, 1062], [172, 1062]], [[172, 950], [152, 986], [152, 1036], [160, 1055]],
    [[575, 716], [648, 716], [648, 792], [606, 832]], [[582, 723], [590, 744], [624, 746], [624, 784], [605, 806]], [[606, 934], [648, 974], [648, 1056], [590, 1056]], [[606, 952], [624, 980], [624, 1030], [590, 1034]],
  ];
  DUCTS.forEach((line, k) => { const y = (k < 8 ? 85.9 : 86.4) + (k % 2) * 0.06, P = ([a, b]) => world(lx(a, b), y, lz(a, b)); for (let i = 0; i + 1 < line.length; i++) {
    const a = P(line[i]), b = P(line[i + 1]), l = Math.hypot(b[0] - a[0], b[2] - a[2]), e = 0.62 / l, tilt = i % 2 ? 0.07 : 0; beam("duct", [a[0] - (b[0] - a[0]) * e, y + tilt, a[2] - (b[2] - a[2]) * e], [b[0] + (b[0] - a[0]) * e, y + tilt, b[2] + (b[2] - a[2]) * e], 1.25, 1.1);
    if (i) { const [px, py] = line[i], foot = px < 132 && k < 8 || px > 590 && k < 8 ? ROOF : k < 8 ? 84.1 : px > 111 && py < 772 && k > 11 ? ROOF : DECK; rb("dark", px - 1.2, px + 1.2, py - 1.2, py + 1.2, foot, y + 0.02, "dark", "nsew"); } } });

  /* The roof terrace over Jackson Blvd: pavers, a lawn, hedges, a glass rail, seats */
  const TY = 80.95; rb("coping", 155, 572, 54, 131, ROOF, TY, "deck"); rb("turf", 246, 384, 66, 118, TY, TY + 0.08); rb("seat", 262, 286, 78, 90, TY + 0.08, TY + 0.5);
  for (const [a, b, c, d] of [[156, 168, 58, 128], [560, 571, 58, 128], [170, 556, 55, 60]]) { rb("dark", a, b, c, d, TY, TY + 0.6); rb("leaf", a + 1, b - 1, c + 1, d - 1, TY + 0.6, TY + 1.2); }
  for (let i = 0; i < 5; i++) { rb("seat", 300 + i * 17, 308 + i * 17, 70, 80, TY + 0.08, TY + 0.55); rb("blue", 402 + i * 20, 410 + i * 20, 113, 121, TY, TY + 0.75); }
  for (const [a, b, c, d] of [[184, 226, 72, 80], [184, 192, 82, 112], [404, 436, 70, 78], [404, 412, 80, 98], [468, 506, 68, 76], [498, 506, 78, 100], [520, 548, 84, 106]]) rb("coping", a, b, c, d, TY, TY + 0.5);
  for (const [a, b, c, d] of [[155, 572, 52, 53], [153.6, 154.6, 52, 131], [572.4, 573.4, 52, 131]]) rb("bar", a, b, c, d, ROOF, TY + 1.15);

  /* The canopy over the Jackson Blvd entrance: a glass-topped frame (place, size and height measured; look assumed) */
  { const F = WALLS[0], a = F.l / 2 - 9.5, b = F.l / 2 + 9.5, y = 5.35; slab(F, "metal", a, b, y, y + 0.45, 2.5, 2.7, "flrtbk"); slab(F, "metal", a, b, y, y + 0.45, 0.13, 0.3, "flrtbk"); for (let i = 0; i <= 14; i++) { const u = a + (b - a) * i / 14, w = i % 14 ? 0.05 : 0.1; slab(F, "metal", Math.max(a, u - w), Math.min(b, u + w), y + 0.03, y + 0.4, 0.28, 2.52, "lrtb"); } slab(F, "sky", a + 0.1, b - 0.1, y + 0.2, y + 0.26, 0.29, 2.51, "tb"); }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Insurance Exchange Building";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry(); b.setIndex(h.idx);
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C0 = INSURANCE_EXCHANGE_BUILDING_CENTRE;
  g.position.set((C0[0] - origin[0]) * k, 0, (origin[1] - C0[1]) * M_LAT);
  return g;
}
