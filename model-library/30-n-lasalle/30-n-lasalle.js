/*
 * 30 North LaSalle, 30 N LaSalle St, Chicago, at the southwest corner of LaSalle and Washington, as it stands before its new windows. Exterior only.
 * A 44-story office tower by Thomas E. Stanley, finished in 1974 or 1975 (sources differ), 553 ft (168.6 m) tall, on the site of Adler & Sullivan's
 * Chicago Stock Exchange Building (torn down in 1972). A Chicago Landmark since 2026.
 *
 * LaSalle (east) and Washington (north) are street fronts. The west wall faces a narrow gap beside low buildings and the south wall an alley, West Calhoun
 * Place, so all four sides have the same curtain wall from the third floor up.
 *
 * Measured: outline and center (OpenStreetMap way 108240966); roof levels (2022 LiDAR) and the rooftop layout (2025 aerial).
 * Scaled from three 2015 photos with their cameras fitted to the two street fronts: bays, floors, the two dark louver bands, the granite base; about 0.1 to 0.3 m.
 * Assumed: the south wall above the base (it repeats the others), the whole base on the alley sides, the shopfronts south of the fifth LaSalle bay,
 * everything below about 2 m, doors, depths, the rooftop equipment's sides, aging.
 * Left out: signs, lettering, banners, lamps. The window replacement permitted in July 2026 (floors 19 to 42) isn't shown: no source shows its look or progress.
 * Replaces OpenStreetMap way 108240966. Sources and licenses: 30-n-lasalle.md. 19,380 triangles, 20 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Washington and v south
 * along LaSalle St, both from the center.
 */
export const NORTH_LASALLE_30_CENTRE = [-87.632914, 41.8828454];
export const NORTH_LASALLE_30_BBOX = [-87.633222, 41.882640, -87.632606, 41.883051];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6326131, 41.8826447], [-87.6330542, 41.8826436], [-87.6332152, 41.8826432], [-87.6332159, 41.8830476], [-87.6326119, 41.883047]];
/* The walls round the center. */
const W = -25, E = 25, N = -22.4, S = 22.4;
/* The top of the granite base and the head of its windows; the roof's edge, its deck and the floor of the open well. */
const BASE = 8.2, OPEN = 5.93, TOP = 168.6, DECK = 168.35, WELL = 164.5;
/* Panes: three to a bay, WIDE in all, with a window TALL high on each floor and a dark glass band between windows. */
const WIDE = 4.08, TALL = 1.88, FLOOR = 3.66;
/* The lower and upper louver bands, bottom and top. */
const LOW = [39.8, 42.7], HIGH = [119.6, 124.3];
/* Every window row's sill and head, bottom to top: 9 rows, the lower louvers, 20 rows, the upper louvers, 10 rows. */
const ROWS = [
  ...Array.from({ length: 8 }, (_, i) => [BASE + FLOOR * i, BASE + FLOOR * i + TALL]), [LOW[0] - TALL, LOW[0]],
  ...Array.from({ length: 20 }, (_, i) => [45.3 + 3.67 * i, 45.3 + 3.67 * i + TALL]),
  ...Array.from({ length: 10 }, (_, i) => [126.9 + 3.69 * i, i === 9 ? 162.8 : 126.9 + 3.69 * i + TALL]),
];

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle30BuildingFootprints(origin = NORTH_LASALLE_30_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle30({ THREE, origin = NORTH_LASALLE_30_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Eight window panes side by side: gray tinted glass, brighter toward the top, some with blinds and a few with ceiling lights; thin metal at head and sill. */
  const panes = canvas(1024, 192, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = hash(i + 5) * 14, s = g.createLinearGradient(x, 0, x + 40, h); s.addColorStop(0, tone([116, 125, 131], k)); s.addColorStop(0.55, tone([94, 102, 108], k)); s.addColorStop(1, tone([78, 85, 90], k)); g.fillStyle = s; g.fillRect(x, 0, 128, h);
      if (i % 4 === 2) { g.fillStyle = "rgba(150,152,148,0.28)"; g.fillRect(x, 0, 128, 40 + hash(i + 8) * 70); }
      if (i === 5) { g.fillStyle = "rgba(240,210,140,0.7)"; g.fillRect(x + 34, 40, 46, 9); }
    }
    g.fillStyle = "#8b8f90"; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
  });
  /* Eight panels of the darker glass between windows. */
  const between = canvas(1024, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, tone([74, 78, 81], hash(i + 21) * 10)); s.addColorStop(1, tone([62, 65, 68], hash(i + 21) * 10)); g.fillStyle = s; g.fillRect(i * 128, 0, 128, h); } });
  /* Thin dark slats, eight to a tile. */
  const slats = canvas(64, 256, (g, w) => { for (let i = 0; i < 8; i++) { g.fillStyle = "#3a3c3d"; g.fillRect(0, i * 32, w, 15); g.fillStyle = "#1c1e1f"; g.fillRect(0, i * 32 + 15, w, 17); } });
  /* Dark bronze sheets, four across and two floors tall, with a joint at the bottom and faint vertical streaks. */
  const bronze = canvas(512, 512, (g, w, h) => {
    for (let i = 0; i < 4; i++) { g.fillStyle = tone([90, 89, 87], (hash(i + 2) - 0.5) * 7); g.fillRect(i * 128, 0, 128, h); for (let q = 0; q < 6; q++) { g.fillStyle = q % 2 ? "rgba(120,116,108,0.05)" : "rgba(20,20,22,0.06)"; g.fillRect(i * 128 + hash(i * 7 + q) * 110, 0, 5 + hash(q + i) * 14, h); } }
    g.fillStyle = "rgba(24,24,25,0.7)"; g.fillRect(0, h - 5, w, 5); g.fillStyle = "rgba(150,148,142,0.35)"; g.fillRect(0, h - 8, w, 3);
  });
  /* Dark speckled granite, eight slabs to 11 m, with pale streaks under the top edge and one level joint at the window heads. */
  const stone = canvas(1024, 768, (g, w, h) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = tone([77, 78, 81], (hash(i + 31) - 0.5) * 10); g.fillRect(i * 128, 0, 128, h); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = i % 3 ? "rgba(24,26,30,0.45)" : "rgba(150,156,164,0.35)"; g.fillRect(hash(i) * w, hash(i + 0.37) * h, 2, 2); }
    for (let i = 0; i < 40; i++) { const x = hash(i + 77) * w, s = g.createLinearGradient(0, 0, 0, 230); s.addColorStop(0, "rgba(160,160,156,0.16)"); s.addColorStop(1, "rgba(160,160,156,0)"); g.fillStyle = s; g.fillRect(x, 0, 8 + hash(i + 9) * 22, 230); }
    g.fillStyle = "rgba(22,23,26,0.7)"; for (let i = 0; i < 8; i++) g.fillRect(i * 128, 0, 2, h); g.fillRect(0, h * (1 - OPEN / BASE), w, 3);
  });
  /* Four shop windows: warm rooms behind clear glass. */
  const shops = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x, h); s.addColorStop(0, tone([126, 106, 78], (hash(i) - 0.5) * 50)); s.addColorStop(0.5, tone([80, 74, 66], hash(i + 4) * 20)); s.addColorStop(1, "#454442"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "rgba(170,186,194,0.16)"; g.fillRect(x + 30 + hash(i) * 90, 0, 70, h); g.fillStyle = "rgba(255,226,160,0.75)"; g.fillRect(x + 50 + hash(i + 6) * 120, 36, 40, 7); } });
  /*
   * The roof seen from above, north at the top: white sheets with thin seams and gray-tan stains, as on the 2025 aerial. The rooftop room's own top uses the
   * same picture, so its stains are painted at its place.
   */
  const X = (u) => (u - W) / (E - W) * 1024, Y = (v) => (v - N) / (S - N) * 1024;
  const roof = canvas(1024, 1024, (g, w) => {
    g.fillStyle = "#ecece8"; g.fillRect(0, 0, w, w);
    g.fillStyle = "rgba(150,150,146,0.18)"; for (let i = 1; i < 16; i++) g.fillRect(i * 64, 0, 2, w); for (let i = 1; i < 6; i++) g.fillRect(0, i * 171, w, 2);
    /* A soft stain: several overlapping blots round (u, v), spread metres wide. */
    const stain = (u, v, a, b, k, seed) => { for (let q = 0; q < 14; q++) { const x = X(u + (hash(seed + q) - 0.5) * a), y = Y(v + (hash(seed + q + 50) - 0.5) * b), r = 14 + hash(seed + q * 3) * 26, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, "rgba(160,161,156," + k * 0.85 + ")"); s.addColorStop(0.6, "rgba(166,167,161," + k * 0.45 + ")"); s.addColorStop(1, "rgba(180,180,174,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); } };
    [[-16, -20, 4, 1.5, 0.35], [-10.5, -18, 3, 7, 0.4], [-15.5, -13, 4, 4, 0.42], [-7.5, -11.5, 4, 6, 0.42], [6, -19.5, 8, 4, 0.4], [14, -19, 8, 5, 0.42], [21.5, -16, 4, 11, 0.42], [16.5, -13, 4, 8, 0.4], [9.5, -9.5, 7, 7, 0.32], [16, -5.5, 4, 5, 0.36], [6, -4.6, 7, 1.2, 0.32], [-21.8, -13, 1.6, 6, 0.36], [-21.8, -3, 1.6, 4, 0.36], [-21.8, 10, 1.8, 12, 0.4], [-10.8, 10.3, 3, 2.6, 0.45], [-5.8, 10.8, 3, 2.4, 0.42], [-1, 2.5, 2, 3.6, 0.38], [-1, 11.5, 2, 9, 0.36], [-18.5, 15.5, 4, 5, 0.34], [-11, 17.5, 3, 5, 0.34], [-16, 19.6, 3, 1, 0.4], [9, 19.8, 14, 1, 0.24],
     [-8.6, -3.5, 3, 3, 0.55], [-9.6, 0, 4, 3, 0.55], [-7.6, 3.2, 3, 4, 0.55], [-14.8, -0.8, 2.6, 1.4, 0.4]].forEach((a, i) => stain(...a, i * 31));
    g.fillStyle = "rgba(178,116,66,0.4)"; g.fillRect(X(-13.6), Y(2), 46, 34); g.fillStyle = "#5c5d5c"; g.fillRect(X(-15.2), Y(-5.6), 100, 6); g.fillRect(X(-15.2), Y(-5.6), 6, 56);
  });
  /* The well's tan floor. */
  const well = canvas(256, 256, (g) => { g.fillStyle = "#bfb7a2"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? "rgba(120,110,88,0.10)" : "rgba(222,216,198,0.14)"; g.fillRect(hash(i) * 230, hash(i + 0.6) * 230, 14 + hash(i + 3) * 40, 10 + hash(i + 5) * 30); } });
  /* A dark fan opening under ten pale blades and a hub. */
  const fan = canvas(256, 256, (g) => { g.fillStyle = "#c9cbc8"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#33352f"; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.strokeStyle = "#b9b6a4"; g.lineWidth = 13; for (let i = 0; i < 5; i++) { const a = i * Math.PI / 5 + 0.2; g.beginPath(); g.moveTo(128 - 112 * Math.cos(a), 128 - 112 * Math.sin(a)); g.lineTo(128 + 112 * Math.cos(a), 128 + 112 * Math.sin(a)); g.stroke(); } g.fillStyle = "#d6d4c6"; g.beginPath(); g.arc(128, 128, 26, 0, 7); g.fill(); });
  /* Upright pale sheets with thin seams: the rooftop room's walls. */
  const sheet = canvas(512, 128, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = tone([190, 192, 190], (hash(i + 3) - 0.5) * 10); g.fillRect(i * 64, 0, 64, 128); g.fillStyle = "rgba(96,98,98,0.45)"; g.fillRect(i * 64, 0, 3, 128); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    pane: mat(panes, 0xffffff, 0.5, 0.1), between: mat(between, 0xffffff, 0.5, 0.1), louver: mat(slats, 0xffffff, 0.85), bronze: mat(bronze, 0xffffff, 0.6, 0.15), fin: mat(null, 0x918b83, 0.6, 0.15), mullion: mat(null, 0x5b5b5a, 0.6, 0.15),
    stone: mat(stone, 0xffffff, 0.55), granite: mat(null, 0x494b50, 0.6), shop: mat(shops, 0xffffff, 0.5), black: mat(null, 0x26282a, 0.6, 0.1), steel: mat(null, 0xa09c95, 0.55, 0.15), door: mat(null, 0x55585a, 0.8, 0.05),
    roof: mat(roof, 0xffffff, 0.95), white: mat(null, 0xe6e7e4, 0.95), cap: mat(null, 0xc3c7c7, 0.85, 0.05), sheet: mat(sheet, 0xffffff, 0.85, 0.05), well: mat(well, 0xffffff, 0.95), unit: mat(null, 0xc4c8c8, 0.8, 0.1), fan: mat(fan, 0xffffff, 0.8), gray: mat(null, 0x8e9698, 0.85),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. */
  const heap = {};
  /* A flat, convex face, its corners counterclockwise seen from outside; uv and normals are optional, one per corner. */
  const face = (m, P, uv, nor) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(...P[j]); h.nor.push(...(nor ? nor[j] : n)); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  /* The size of one picture in metres, for materials that repeat. */
  const TILE = { louver: [1.33, 1.2], bronze: [5.6, 7.32], stone: [11, 8.2], sheet: [8, 5] };
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { const [w, h] = TILE[m] ?? [1, 1]; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]); };
  /* A box on a wall line, from d0 to d1 out. sides picks f(ront), l(eft), r(ight), t(op), b(ottom), k (back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, sides = "flrtb") => {
    const p = F.at; if (sides.includes("f")) rect(F, m, s0, s1, y0, y1, d1);
    if (sides.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)]); if (sides.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)]);
    if (sides.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)]); if (sides.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)]);
    if (sides.includes("k")) face(m, [p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0)]);
  };
  /* A level rectangle facing up, with its picture stretched over it once. */
  const flat = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  /* A plain block: four walls and a top. */
  const block = (m, u0, u1, v0, v1, y0, y1, top = m) => { for (const F of [seg([u0, v1], [u1, v1]), seg([u1, v1], [u1, v0]), seg([u1, v0], [u0, v0]), seg([u0, v0], [u0, v1])]) rect(F, m, 0, F.L, y0, y1); flat(top, u0, u1, v0, v1, y1); };
  /* An upright round column on a wall line, smooth. */
  const drum = (m, c, r, y0, y1, n = 16) => { for (let i = 0; i < n; i++) { const q = [i, i + 1].map((j) => [Math.cos(j / n * 2 * Math.PI), -Math.sin(j / n * 2 * Math.PI)]), P = q.map(([a, b]) => [c[0] + a * r, c[1] + b * r]), k = q.map(([a, b]) => [a, 0, b]); face(m, [[P[0][0], y0, P[0][1]], [P[1][0], y0, P[1][1]], [P[1][0], y1, P[1][1]], [P[0][0], y1, P[0][1]]], null, [k[0], k[1], k[1], k[0]]); } };


  /* ---------- the curtain wall ---------- */
  /* Depths from the wall line: the slim uprights stand out to 0, the piers' sheets sit a little behind them and the glass well behind. */
  const SHEET = -0.08, GLASS = -0.24;
  let pick = 0;
  /* One pane-wide picture out of the eight in a strip. */
  const one = () => { const q = Math.floor(hash(++pick) * 8) / 8; return [[q, 0], [q + 0.125, 0], [q + 0.125, 1], [q, 1]]; };
  /* A wall of n bays from the base to the roof. Returns the left edge of each bay's glass. */
  const curtain = (F, n) => {
    const pier = 1.36, pitch = WIDE + pier, e = (F.L - n * pitch + pier) / 2, bays = Array.from({ length: n }, (_, i) => e + i * pitch), p = F.at, w = WIDE / 3;
    /* The piers between bays, and the wider ones at the corners. */
    for (let i = 0; i <= n; i++) { const a = i ? bays[i - 1] + WIDE : -SHEET, b = i < n ? bays[i] : F.L + SHEET; rect(F, "bronze", a, b, BASE, TOP, SHEET, [[i * 0.25, 0], [i * 0.25 + 0.23, 0], [i * 0.25 + 0.23, (TOP - BASE) / 7.32], [i * 0.25, (TOP - BASE) / 7.32]]); }
    for (const s of bays) {
      for (let j = 0; j < 3; j++) {
        const a = s + j * w, b = a + w;
        /* Windows, and the dark glass above each up to the next row or louver band. */
        ROWS.forEach(([y0, y1], k) => {
          rect(F, "pane", a, b, y0, y1, GLASS, one());
          const next = k === 8 || k === 38 ? null : k === 28 ? HIGH[0] : ROWS[k + 1][0]; if (next) rect(F, "between", a, b, y1, next, GLASS, one());
        });
        rect(F, "between", a, b, LOW[1], ROWS[9][0], GLASS, one()); rect(F, "between", a, b, HIGH[1], ROWS[29][0], GLASS, one());
      }
      for (const [y0, y1] of [LOW, HIGH]) rect(F, "louver", s, s + WIDE, y0, y1, GLASS);
      /* The solid band at the top, behind the uprights. */
      rect(F, "bronze", s, s + WIDE, ROWS[38][1], TOP, SHEET - 0.06); face("black", [p(s, ROWS[38][1], GLASS), p(s + WIDE, ROWS[38][1], GLASS), p(s + WIDE, ROWS[38][1], SHEET - 0.06), p(s, ROWS[38][1], SHEET - 0.06)]);
      /* Two uprights between the panes, and a paler one on each edge of the piers. */
      for (const x of [s + w, s + 2 * w]) box(F, "mullion", x - 0.045, x + 0.045, BASE, TOP - 0.02, GLASS, 0, "flrt");
      for (const [a, b] of [[s - 0.07, s], [s + WIDE, s + WIDE + 0.07]]) box(F, "fin", a, b, BASE, TOP - 0.02, GLASS, 0, "flrt");
    }
    return bays;
  };

  /* ---------- the granite base ---------- */
  /* The ledge where the base meets the curtain wall. */
  const ledge = (F) => face("granite", [F.at(0, BASE, 0), F.at(F.L, BASE, 0), F.at(F.L, BASE, -0.3), F.at(0, BASE, -0.3)]);
  /*
   * A street front: one two-story opening under each bay, set back behind the granite. From the top: a second-floor window, a dark panel between two pairs of
   * pale rails, and the shop window. doors lists the bays with entrance doors.
   */
  const street = (F, bays, doors) => {
    const D = -0.45, p = F.at; ledge(F); rect(F, "stone", 0, F.L, OPEN, BASE);
    bays.forEach((s, i) => {
      const e = s + WIDE, c = s + WIDE / 2, q = Math.floor(hash(++pick) * 4) / 4, r = Math.floor(hash(++pick) * 4) / 4;
      rect(F, "stone", i ? bays[i - 1] + WIDE : 0, s, 0, OPEN); if (i === bays.length - 1) rect(F, "stone", e, F.L, 0, OPEN);
      face("granite", [p(s, 0, 0), p(s, 0, D), p(s, OPEN, D), p(s, OPEN, 0)]); face("granite", [p(e, 0, D), p(e, 0, 0), p(e, OPEN, 0), p(e, OPEN, D)]); face("granite", [p(s, OPEN, D), p(e, OPEN, D), p(e, OPEN, 0), p(s, OPEN, 0)]);
      rect(F, "shop", s, e, 4.5, OPEN, D, [[q, 0.4], [q + 0.25, 0.4], [q + 0.25, 1], [q, 1]]); rect(F, "black", s, e, 3.05, 4.5, D); rect(F, "shop", s, e, 0, 3.05, D, [[r, 0], [r + 0.25, 0], [r + 0.25, 1], [r, 1]]);
      for (const [y0, y1] of [[4.42, 4.54], [4.12, 4.2], [3.34, 3.42], [3.0, 3.12], [2.3, 2.4], [OPEN - 0.1, OPEN]]) box(F, "steel", s, e, y0, y1, D, D + 0.12, "ftb");
      for (const [a, b] of [[s, s + 0.12], [e - 0.12, e], [c - 0.07, c + 0.07]]) box(F, "steel", a, b, 0, OPEN, D, D + 0.16, "flr");
      if (doors.includes(i)) for (const x of [s + 1.05, c + 0.98]) box(F, "steel", x - 0.05, x + 0.05, 0, 2.3, D, D + 0.12, "flr"); else box(F, "black", s, e, 0, 0.25, D, D + 0.08, "ft");
    });
  };
  /* An alley side: plain granite with steel doors, [from, width, height]. */
  const alley = (F, doors) => { ledge(F); rect(F, "stone", 0, F.L, 0, BASE); for (const [s, w, h] of doors) box(F, "door", s, s + w, 0, h, 0, 0.06, "flrt"); };
  const south = seg([W, S], [E, S]), east = seg([E, S], [E, N]), north = seg([E, N], [W, N]), west = seg([W, N], [W, S]);
  /* LaSalle St, eight bays, counted from the south; Washington St, nine, from LaSalle. */
  street(east, curtain(east, 8), [2, 3]); street(north, curtain(north, 9), [2, 6]);
  curtain(south, 9); alley(south, [[8, 3.6, 3.8], [13, 3.6, 3.8], [30, 1.2, 2.3]]);
  curtain(west, 8); alley(west, [[12, 1.2, 2.3], [31, 2.2, 2.4]]);

  /* ---------- the roof ---------- */
  /* A level rectangle that takes its part of the roof picture. */
  const deck = (u0, u1, v0, v1, y) => { const U = (u) => (u - W) / (E - W), V = (v) => 1 - (v - N) / (S - N); face("roof", [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], [[U(u0), V(v1)], [U(u1), V(v1)], [U(u1), V(v0)], [U(u0), V(v0)]]); };
  /* A flat ring between two rectangles, as four strips, and its inner faces down to y0. */
  const ring = (m, inner, [u0, u1, v0, v1], b, y, y0) => {
    const [a0, a1, c0, c1] = [u0 + b, u1 - b, v0 + b, v1 - b]; flat(m, u0, u1, v0, c0, y); flat(m, u0, u1, c1, v1, y); flat(m, u0, a0, c0, c1, y); flat(m, a1, u1, c0, c1, y);
    for (const F of [seg([a1, c1], [a0, c1]), seg([a0, c1], [a0, c0]), seg([a0, c0], [a1, c0]), seg([a1, c0], [a1, c1])]) rect(F, inner, 0, F.L, y0, y);
  };
  /* The roof's edge: a pale metal cap level with the wall's top. */
  const I = 0.08; ring("cap", "white", [W + I, E - I, N + I, S - I], 0.75, TOP, DECK);
  /* The deck round the open well in the southeast corner, the well's curb, walls and floor. */
  const [A0, A1, B0, B1] = [1.6, 21.5, -0.4, 18.5], R = 0.75; deck(W + R, E - R, N + R, B0, DECK); deck(W + R, E - R, B1, S - R, DECK); deck(W + R, A0, B0, B1, DECK); deck(A1, E - R, B0, B1, DECK);
  for (const F of [seg([A0, B1], [A1, B1]), seg([A1, B1], [A1, B0]), seg([A1, B0], [A0, B0]), seg([A0, B0], [A0, B1])]) rect(F, "cap", 0, F.L, DECK, DECK + 0.4);
  ring("cap", "white", [A0, A1, B0, B1], 0.35, DECK + 0.4, WELL); flat("well", A0 + 0.35, A1 - 0.35, B0 + 0.35, B1 - 0.35, WELL);
  /* A round fan on top of a unit. */
  const spin = (c, r, y) => { const n = 28, P = Array.from({ length: n }, (_, i) => [Math.cos(i / n * 2 * Math.PI), Math.sin(i / n * 2 * Math.PI)]); drum("unit", c, r, y, y + 0.55, n); face("fan", P.map(([a, b]) => [c[0] + a * r, y + 0.55, c[1] - b * r]), P.map(([a, b]) => [0.5 + a * 0.47, 0.5 + b * 0.47])); };
  /* The cooling tower in the well: a box with louvered ends on legs, two big fans, and pipes to the well's west wall. */
  {
    const [u0, u1, v0, v1] = [5.6, 17.6, 5.3, 14]; block("unit", u0, u1, v0, v1, WELL + 1.2, 172.4); flat("gray", u0 + 0.3, u1 - 0.3, v0 + 0.25, v0 + 1.5, 172.46);
    for (const F of [seg([u0, v1], [u1, v1]), seg([u1, v0], [u0, v0])]) { box(F, "louver", 0.4, F.L - 0.4, WELL + 1.8, 170.4, 0, 0.07, "f"); for (const s of [0.4, 4.1, 7.8, 11.5]) box(F, "steel", s - 0.08, s + 0.08, WELL + 1.4, 172.2, 0, 0.14, "flrt"); }
    for (const u of [u0 + 0.4, (u0 + u1) / 2, u1 - 0.4]) for (const v of [v0 + 0.4, v1 - 0.4]) block("steel", u - 0.15, u + 0.15, v - 0.15, v + 0.15, WELL, WELL + 1.25);
    spin([8.7, 9.9], 2.35, 172.4); spin([14.6, 9.9], 2.35, 172.4);
    for (const v of [10.6, 11.7, 12.8]) { const F = seg([A0 + 0.35, v + 0.2], [u0, v + 0.2]); box(F, "gray", 0, F.L, 166.6, 167, -0.4, 0, "ftbk"); }
  }
  /* The rooftop room, its hatch with a dark vent, and two round vents behind it. */
  const [H0, H1, G0, G1, HT] = [-17, -4.3, -6.4, 6, 173.1];
  for (const F of [seg([H0, G1], [H1, G1]), seg([H1, G1], [H1, G0]), seg([H1, G0], [H0, G0]), seg([H0, G0], [H0, G1])]) { rect(F, "sheet", 0, F.L, DECK, HT); box(F, "cap", -0.08, F.L + 0.08, HT - 0.25, HT + 0.12, 0, 0.08, "flrtb"); } deck(H0, H1, G0, G1, HT + 0.03);
  block("gray", -16.1, -14, 1, 3.5, HT, HT + 0.7); drum("black", [-15, 2.3], 0.5, HT + 0.7, HT + 1.5); flat("black", -15.35, -14.65, 1.95, 2.65, HT + 1.5); block("gray", -10.2, -9, 5, 5.6, HT, HT + 0.4);
  for (const u of [-10.7, -8.9]) { drum("unit", [u, -8.3], 0.75, DECK, 170.4); face("unit", Array.from({ length: 16 }, (_, i) => [u + 0.75 * Math.cos(i * Math.PI / 8), 170.4, -8.3 - 0.75 * Math.sin(i * Math.PI / 8)])); }
  /* The single fan unit beside the room. */
  block("steel", -3.7, -0.4, -5.7, -0.8, DECK, 168.9); block("unit", -3.5, -0.6, -4.9, -1.6, 168.9, 171.8); spin([-2.05, -3.25], 1.3, 171.8);
  /* Small hatches and curbs. */
  for (const [u, v, r] of [[-16.1, -9.9, 0.7], [15.8, -10.6, 0.7], [-8.9, 8, 0.8], [-15.9, 16.6, 0.65]]) block("gray", u - r, u + r, v - r, v + r, DECK, DECK + 0.6);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "30 North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_30_CENTRE;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
