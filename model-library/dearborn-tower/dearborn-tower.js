/*
 * Dearborn Tower, 1530 S State St, South Loop, Chicago: 316 or 317 condominiums on top of, and inside, a cold storage warehouse
 * of 1906 or 1907 used by Beatrice Foods. Pappageorge Haymes stripped the warehouse to its concrete frame, put homes and recessed
 * balconies in its upper eight floors, and added a lighter tower set back on its roof. Finished in 2001.
 * Made for Chicago Cityscape's Development Map. 39,895 triangles, 24 materials.
 *
 * It replaces OpenStreetMap way 153273213, one outline for the warehouse, the tower on it and the low parking deck north of it.
 *
 * Measured, 2022 LiDAR samples (every 8 m by 3 m; street at about 180.3 m NAVD88): warehouse roof 43.8 m, tower roof 65.0,
 *   penthouse 69.7, stair house 68.7, parking deck sloping up from 6.1 to 9.2, entrance canopy 5.8.
 * Measured, Cook County's 2025 orthophoto (6.4 cm a pixel; about +-0.7 m on the roofs): the tower's outline and curved north wall,
 *   the roof units, terraces, open corner frame, brick slab, canopy, awnings.
 * Scaled from open photos: eight 3.54 m warehouse floors above 15.5 m; six 3.53 m tower floors; bays, balconies and colors of the
 *   south, east and west walls; the brick slab's top (75.5) and the cooling unit's (73.3).
 * Published: 87 m, taken here as the mast's tip.
 * Assumed: the whole north wall below the roof line, the clock's place and size, the parking deck's walls, the ground floor except
 *   its brick and dark storefronts on State St, plants, furniture, light grime.
 * Left out: signs, vehicles, parking stripes, the lawn and drive north of the building. Sources: dearborn-tower.md.
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). The street is y = 0. It needs a DOM with <canvas>.
 */
export const DEARBORN_TOWER_CENTRE = [-87.62813, 41.861012];
export const DEARBORN_TOWER_BBOX = [-87.628706, 41.860772, -87.627425, 41.861302];   // [west, south, east, north]
const KZ = 111070, kx = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
const project = (origin) => ([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KZ];
// OpenStreetMap way 153273213
const OSM_RING = [[-87.6286868,41.8611274],[-87.6286809,41.8607743],[-87.6286706,41.8607744],[-87.6274842,41.8607893],[-87.6274642,41.8607896],[-87.6274674,41.8611406],[-87.6277828,41.861137],[-87.6278644,41.861136],[-87.6279966,41.8611345],[-87.6279982,41.8612256],[-87.6279998,41.8613004],[-87.6286617,41.8612943],[-87.628657,41.8611276],[-87.6286868,41.8611274]];

// The basemap building this model replaces, as a closed ring [x, z, x, z, ...] in local meters round origin
export function dearbornTowerBuildingFootprints(origin = DEARBORN_TOWER_CENTRE) {
  return [OSM_RING.flatMap((p) => project(origin)(p).map((n) => +n.toFixed(2)))];
}
export const dearbornTowerSite = dearbornTowerBuildingFootprints;

/*
 * The building's own axes: u east along its long side, v south. They are turned 0.0157 radians from true east.
 * px() turns a pixel of the 2025 aerial crop into [u, v].
 */
const TURN = 0.0157, COS = Math.cos(TURN), SIN = Math.sin(TURN);
const px = (X, Y) => { const x = (X - 844) * 0.06445, z = (Y - 604) * 0.06445; return [x * COS - z * SIN, x * SIN + z * COS]; };

// The warehouse in plan and its floors: eight floors of homes from HOME up to ROOF, on 15 bays by 6
const U0 = -46, U1 = 55, V0 = -13.5, V1 = 25.6, HOME = 15.5, ROOF = 43.8, FL = (ROOF - HOME) / 8;
const BU = (U1 - U0) / 15, BV = (V1 - V0) / 6;
// The tower on it: six floors up to TOP
const TOP = 65.0, TFL = (TOP - ROOF) / 6, PENT = 69.7, BRICK = 75.5, MAST = 87;
const LOW = [4.6, 8.3, 11.9, HOME];               // the storage floors below the homes

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

export function buildDearbornTower({ THREE, origin = DEARBORN_TOWER_CENTRE } = {}) {
  const rnd = seeded(1530);
  // ---------- textures, painted in code; each covers a set number of meters ----------
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const tiled = (w, h, m, draw) => { const t = canvas(w, h, draw); t.repeat.set(1 / m, 1 / m); return t; };
  const speckle = (c, w, h, cols, n, size) => { for (let i = 0; i < n; i++) { c.fillStyle = cols[Math.floor(rnd() * cols.length)]; const s = 1 + rnd() * size; c.fillRect(rnd() * w, rnd() * h, s, s); } };
  // Concrete: a base color with faint blotches and short streaks
  const concrete = (base) => tiled(256, 256, 6, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    speckle(c, w, h, ["rgba(255,255,255,0.05)", "rgba(60,50,40,0.05)"], 700, 9);
    for (let i = 0; i < 26; i++) { c.fillStyle = "rgba(70,62,52,0.05)"; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 20 + rnd() * 60); }
  });
  const bricks = (base, tones) => tiled(256, 256, 2.4, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let i = -1; i < 11; i++) { c.fillStyle = tones[Math.floor(rnd() * tones.length)]; c.fillRect(i * 25.6 + (r % 2) * 12.8 + 1, r * 8 + 1, 23.6, 6.4); }
  });
  /*
   * Windows: a sheet of 16 different windows. Each has a dark metal frame, "cols" lights across and the given rows
   * ([share of the height, ...] from the top), glass of slightly varied tone, and pale shades drawn in some lights.
   */
  const windows = (cols, rows, shadeShare) => canvas(1024, 1024, (c) => {
    for (let k = 0; k < 16; k++) {
      const x0 = (k % 4) * 256, y0 = Math.floor(k / 4) * 256, tone = rnd() * 22 - 11, drawn = rnd() < shadeShare ? 0.3 + rnd() * 0.7 : 0;
      c.fillStyle = "#23282c"; c.fillRect(x0, y0, 256, 256);
      const cw = 244 / cols; let y = y0 + 6;
      for (const share of rows) {
        const rh = 244 * share;
        for (let i = 0; i < cols; i++) {
          const g = c.createLinearGradient(0, y, 0, y + rh), v = tone + rnd() * 14 - 7, rgb = (a, b, d) => "rgb(" + [a, b, d].map((n) => Math.round(n + v)).join(",") + ")";
          g.addColorStop(0, rgb(96, 117, 133)); g.addColorStop(1, rgb(62, 78, 91));
          c.fillStyle = g; c.fillRect(x0 + 6 + i * cw + 4, y + 4, cw - 8, rh - 8);
          const bottom = y0 + 6 + 244 * drawn;
          if (drawn && (i + k) % 3 !== 0 && y + 4 < bottom) { c.fillStyle = "rgba(214,212,201,0.72)"; c.fillRect(x0 + 6 + i * cw + 4, y + 4, cw - 8, Math.min(rh - 8, bottom - y - 4)); }
        }
        y += rh;
      }
    }
  });
  const pavers = tiled(256, 256, 4, (c, w, h) => {
    c.fillStyle = "#b9ad9b"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const t = 176 + rnd() * 20; c.fillStyle = "rgb(" + [t + 8, t, t - 16].map(Math.round).join(",") + ")"; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); }
  });
  const membrane = tiled(512, 512, 24, (c, w, h) => {
    c.fillStyle = "#e6e6e2"; c.fillRect(0, 0, w, h); speckle(c, w, h, ["rgba(120,115,100,0.05)", "rgba(255,255,255,0.12)"], 500, 26);
    c.fillStyle = "rgba(130,130,125,0.22)"; for (let i = 0; i < 8; i++) c.fillRect(0, i * 64, w, 1.5);
  });
  const deckTex = tiled(512, 512, 20, (c, w, h) => { c.fillStyle = "#8c8c88"; c.fillRect(0, 0, w, h); speckle(c, w, h, ["rgba(40,40,40,0.08)", "rgba(230,230,220,0.07)"], 900, 14); });

  // ---------- materials ----------
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0, ...o });
  const M = {
    frame: mat(0xffffff, { map: concrete("#b5aea1") }),        // the warehouse's concrete
    light: mat(0xffffff, { map: concrete("#d2cdc2") }),        // its top two floors, paler
    tower: mat(0xffffff, { map: concrete("#dedbd3") }),        // the tower's grid
    panel: mat(0xffffff, { map: concrete("#e2e0da") }),        // white infill panels on the storage floors
    inner: mat(0x8f8a80),                                      // balcony side walls and soffits, in shade
    brick: mat(0xffffff, { map: bricks("#8b7263", ["#9a5542", "#a25d48", "#8f4d3c", "#a86650"]) }),
    slabBrick: mat(0xffffff, { map: bricks("#66574f", ["#735349", "#7a594e", "#6b4d45", "#806055"]) }),
    big: mat(0xffffff, { map: windows(4, [0.24, 0.52, 0.24], 0.45), roughness: 0.5, metalness: 0.1 }),
    small: mat(0xffffff, { map: windows(2, [0.72, 0.28], 0.45), roughness: 0.5, metalness: 0.1 }),
    shop: mat(0x39444c, { roughness: 0.5, metalness: 0.1 }),
    rail: mat(0x77797a, { roughness: 0.6, metalness: 0.2 }),
    screen: mat(0x8d9294, { transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }),
    roof: mat(0xffffff, { map: membrane }), pave: mat(0xffffff, { map: pavers }), deck: mat(0xffffff, { map: deckTex }),
    unit: mat(0xb9bdbe, { roughness: 0.6, metalness: 0.2 }), dark: mat(0x34383b), mat: mat(0xb4b6b4),
    wood: mat(0x8a6a4c), leaf: mat(0x5b7a3c), leaf2: mat(0x7d8f45), awning: mat(0x2f4f9c), dial: mat(0xece8dc), glass: mat(0xa9bcc4, { transparent: true, opacity: 0.55, roughness: 0.5, side: THREE.DoubleSide }),
  };
  // ---------- geometry, gathered into one mesh per material ----------
  const buckets = {};
  const world = (u, v) => [u * COS + v * SIN, -u * SIN + v * COS];
  // A flat polygon of [u, y, v] points facing n; uv in meters unless given
  const poly = (m, pts, n, uvs) => {
    const b = (buckets[m] ??= { pos: [], nor: [], uv: [], idx: [] }), base = b.pos.length / 3;
    const e = (i) => pts[i].map((q, k) => q - pts[0][k]), a = e(1), c = e(2);
    const cross = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
    const flip = cross[0] * n[0] + cross[1] * n[1] + cross[2] * n[2] < 0, [nx, nz] = world(n[0], n[2]);
    pts.forEach((p, i) => {
      const [x, z] = world(p[0], p[2]); b.pos.push(x, p[1], z); b.nor.push(nx, n[1], nz);
      b.uv.push(...(uvs ? uvs[i] : Math.abs(n[1]) > 0.7 ? [p[0], -p[2]] : [p[0] * -n[2] + p[2] * n[0], p[1]]));
    });
    for (let i = 1; i < pts.length - 1; i++) b.idx.push(base, base + (flip ? i + 1 : i), base + (flip ? i : i + 1));
  };
  // A wall's own axes: a along it from (u0, v0), d outward. "out" is +1 when outward is to the right of the run seen from above
  const wall = (p, q, out) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-t[1] * out, t[0] * out];
    return { L, t, n, at: (a, y, d) => [p[0] + t[0] * a + n[0] * d, y, p[1] + t[1] * a + n[1] * d] };
  };
  // A box on a wall, from depth d0 (inside) to d1 (outside); its back is left out
  const on = (f, m, a0, a1, y0, y1, d0, d1, { side = m, under = m, back = false } = {}) => {
    const P = f.at, n = [f.n[0], 0, f.n[1]], t = [f.t[0], 0, f.t[1]], neg = (w) => w.map((k) => -k);
    poly(m, [P(a0, y0, d1), P(a1, y0, d1), P(a1, y1, d1), P(a0, y1, d1)], n);
    if (back) poly(m, [P(a0, y0, d0), P(a1, y0, d0), P(a1, y1, d0), P(a0, y1, d0)], neg(n));
    poly(side, [P(a0, y0, d0), P(a0, y0, d1), P(a0, y1, d1), P(a0, y1, d0)], neg(t)); poly(side, [P(a1, y0, d0), P(a1, y0, d1), P(a1, y1, d1), P(a1, y1, d0)], t);
    poly(m, [P(a0, y1, d0), P(a1, y1, d0), P(a1, y1, d1), P(a0, y1, d1)], [0, 1, 0]); poly(under, [P(a0, y0, d0), P(a1, y0, d0), P(a1, y0, d1), P(a0, y0, d1)], [0, -1, 0]);
  };
  const axis = wall([0, 0], [1, 0], 1);           // for free-standing boxes: a = u, d = v
  const box = (m, u0, u1, y0, y1, v0, v1) => on(axis, m, u0, u1, y0, y1, v0, v1, { back: true });
  const flat = (m, u0, u1, v0, v1, y) => poly(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], [0, 1, 0]);
  // One window from a sheet of 16, picked by a seeded draw
  const pane = (f, m, a0, a1, y0, y1, d) => {
    const k = Math.floor(rnd() * 16), s = (k % 4) / 4 + 0.004, r = 1 - Math.floor(k / 4) / 4 - 0.004, w = 0.242;
    poly(m, [f.at(a0, y0, d), f.at(a1, y0, d), f.at(a1, y1, d), f.at(a0, y1, d)], [f.n[0], 0, f.n[1]], [[s, r - w], [s + w, r - w], [s + w, r], [s, r]]);
  };
  // A railing: top rail, posts and a half-see-through screen standing for the balusters
  const rail = (f, a0, a1, y, d, step = 2.2) => {
    on(f, "rail", a0, a1, y + 1.0, y + 1.07, d - 0.05, d + 0.02, { back: true });
    poly("screen", [f.at(a0, y + 0.08, d - 0.015), f.at(a1, y + 0.08, d - 0.015), f.at(a1, y + 0.98, d - 0.015), f.at(a0, y + 0.98, d - 0.015)], [f.n[0], 0, f.n[1]]);
    const n = Math.max(1, Math.round((a1 - a0) / step));
    for (let i = 0; i <= n; i++) { const a = a0 + 0.04 + ((a1 - a0 - 0.08) * i) / n; on(f, "rail", a - 0.03, a + 0.03, y, y + 0.99, d - 0.045, d + 0.012, { back: true }); }
  };

  // ---------- the warehouse ----------
  const PW = 0.85, BH = 0.62, y7 = HOME + 6 * FL, y8 = HOME + 7 * FL;
  /*
   * One outside wall of the warehouse. types has a letter per bay: w = window near the face, b = recessed balcony,
   * t = recessed balcony whose top two floors step back behind fins and are open to the sky, o = window with the top floor open
   * (the corner frame), - = skipped. deep is how far the top floors step back in "t" bays.
   */
  const facade = (f, types, bay, deep) => {
    [...types].forEach((ty, i) => {
      if (ty === "-") return;
      const a0 = i * bay + PW / 2, a1 = (i + 1) * bay - PW / 2, back = ty === "w" || ty === "o" ? 0.3 : 2.1;
      for (let r = 0; r < 8; r++) {
        const y = HOME + r * FL, M1 = r > 5 ? "light" : "frame";
        if (ty === "t" && r > 5) {
          // The stepped-back top floors: a deep floor, two rows of glass behind it and a parapet over them
          if (r === 6) { on(f, M1, a0, a1, y - BH / 2, y + BH / 2, -deep, -0.06, { under: "inner" }); rail(f, a0, a1, y + BH / 2, -0.12); }
          else on(f, M1, a0, a1, y - BH / 2, y + BH / 2, -deep, -deep + 0.3);
          pane(f, "big", a0, a1, y + BH / 2, y + FL - BH / 2, -deep + 0.05);
          continue;
        }
        on(f, M1, a0, a1, y - BH / 2, y + BH / 2, -back, -0.06, { under: back > 1 ? "inner" : M1 });
        if (ty === "o" && r === 7) continue;
        pane(f, "big", a0, a1, y + BH / 2, y + FL - BH / 2, -back + 0.05);
        if (back > 1) rail(f, a0, a1, y + BH / 2, -0.12);
      }
      // The top beam and parapet
      if (ty === "b") poly("inner", [f.at(a0, ROOF - BH / 2, -2.1), f.at(a1, ROOF - BH / 2, -2.1), f.at(a1, ROOF - BH / 2, -0.4), f.at(a0, ROOF - BH / 2, -0.4)], [0, -1, 0]);
      if (ty === "t") on(f, "light", a0, a1, ROOF - BH / 2, ROOF + 0.75, -deep, -deep + 0.3, { back: true });
      else on(f, "light", a0, a1, ROOF - BH / 2, ROOF + 0.75, -0.4, -0.06, { back: true });
    });
    // Piers, one at each bay line that has a bay beside it; between two "t" bays the pier becomes a stepped fin
    for (let i = 0; i <= types.length; i++) {
      const l = types[i - 1] ?? "-", r = types[i] ?? "-"; if (l === "-" && r === "-") continue;
      const a = i * bay, a0 = Math.max(0, a - PW / 2), a1 = Math.min(f.L, a + PW / 2), fin = l === "t" || r === "t", deepest = fin || l === "b" || r === "b" ? 2.1 : 0.4;
      on(f, "frame", a0, a1, 0, y7, -deepest, 0, { side: deepest > 1 ? "inner" : "frame" });
      if (l === "t" && r === "t") { on(f, "light", a0, a1, y7, y7 + 2.5, -1.35, 0); on(f, "light", a0, a1, y7, ROOF + 0.81, -deep, -1.35, { back: true }); }
      else on(f, "light", a0, a1, y7, ROOF + 0.81, fin ? -deep : -deepest, 0, { back: true });
    }
  };
  const S = wall([U0, V1], [U1, V1], 1), N = wall([U0, V0], [U1, V0], -1), W = wall([U0, V0], [U0, V1], 1), E = wall([U1, V0], [U1, V1], -1);
  facade(S, "wtttttttttttttw", BU, 3.4);
  facade(N, "oottttttt--wttw", BU, 2.3);          // assumed, but for the fins and the open frame seen from above
  facade(W, "owbbww", BV, 2.1);
  facade(E, "wwbbww", BV, 2.1);

  /*
   * The storage floors under the homes. South and west: white panels between the piers. East: brick and dark storefronts at the
   * street, plain concrete over them and two windows in the middle. North: panels, with the lobby's glass by the brick slab.
   */
  const storage = (f, bays, bay, fill) => {
    for (let i = 0; i < bays; i++) {
      const a0 = i * bay + PW / 2, a1 = (i + 1) * bay - PW / 2;
      for (let l = 0; l < 4; l++) {
        const y0 = l ? LOW[l - 1] : 0, y1 = LOW[l], what = fill(i, l); if (!what) continue;
        on(f, what === "brick" ? "brick" : "frame", a0, a1, y1 - (l === 3 ? 0.31 : 0.5), y1 - (l === 3 ? 0.31 : 0), -0.4, -0.06);
        if (what === "window") { on(f, "frame", a0, a0 + 1.4, y0, y1 - 0.5, -0.4, -0.1); on(f, "frame", a1 - 1.4, a1, y0, y1 - 0.5, -0.4, -0.1); pane(f, "small", a0 + 1.4, a1 - 1.4, y0, y1 - 0.31, -0.25); }
        else if (what === "shop") {
          on(f, "brick", a0, a1, 0, 0.6, -0.4, -0.08); on(f, "shop", a0, a1, 0.6, y1 - 0.5, -0.45, -0.3);
          for (let k = 1; k < 4; k++) { const a = a0 + ((a1 - a0) * k) / 4; on(f, "dark", a - 0.05, a + 0.05, 0.6, y1 - 0.5, -0.3, -0.2); }
          on(f, "dark", a0, a1, 3.0, 3.1, -0.3, -0.2);
        } else if (what === "door") { on(f, "dark", a0 + 0.4, a1 - 0.4, 0, 3.4, -0.35, -0.24); on(f, "frame", a0, a1, 3.4, y1 - 0.5, -0.4, -0.12); on(f, "frame", a0, a0 + 0.4, 0, 3.4, -0.4, -0.12); on(f, "frame", a1 - 0.4, a1, 0, 3.4, -0.4, -0.12); }
        else poly(what, [f.at(a0, y0, -0.22), f.at(a1, y0, -0.22), f.at(a1, y1, -0.22), f.at(a0, y1, -0.22)], [f.n[0], 0, f.n[1]]);
      }
    }
  };
  storage(S, 15, BU, () => "panel");
  storage(W, 6, BV, (i, l) => (l === 0 && i === 2 ? "door" : l === 3 && (i === 2 || i === 3) ? "window" : "frame"));
  storage(E, 6, BV, (i, l) => (l === 0 ? "shop" : l === 1 ? "brick" : l === 3 && (i === 2 || i === 3) ? "window" : "frame"));
  storage(N, 15, BU, (i, l) => (i === 9 || i === 10 ? null : l === 0 && i > 7 ? "shop" : i > 10 && l === 1 ? "brick" : "frame"));
  for (let i = 0; i <= 6; i++) on(E, "brick", Math.max(0.03, i * BV - 0.55), Math.min(E.L - 0.03, i * BV + 0.55), 0, LOW[1] - 0.6 - (i % 2) * 0.5, 0, 0.12);   // brick piers on State St
  // Plain blue awnings over three storefronts (the aerial shows them, without lettering)
  for (const i of [0, 1, 2]) {
    const a0 = i * BV + 0.9, a1 = (i + 1) * BV - 0.9, P = E.at, n = E.n;
    poly("awning", [P(a0, 2.7, 1.5), P(a1, 2.7, 1.5), P(a1, 3.8, -0.32), P(a0, 3.8, -0.32)], [n[0] * 0.517, 0.856, n[1] * 0.517]);
    poly("dark", [P(a0, 2.65, 1.5), P(a1, 2.65, 1.5), P(a1, 3.75, -0.32), P(a0, 3.75, -0.32)], [-n[0] * 0.517, -0.856, -n[1] * 0.517]);
    poly("awning", [P(a0, 2.4, 1.51), P(a1, 2.4, 1.51), P(a1, 2.7, 1.51), P(a0, 2.7, 1.51)], [n[0], 0, n[1]]);
  }

  // Terraces on the warehouse roof, the stepped-back floors and the open corner frame
  const FRAME_U = U0 + 2 * BU, FRAME_V = V0 + BV, OPEN = y8 + BH / 2;
  flat("pave", FRAME_U, U1 - 0.4, V0 + 2.3, V1 - 3.4, ROOF + 0.05); flat("pave", U0 + 0.4, FRAME_U, FRAME_V, V1 - 3.4, ROOF + 0.05);
  flat("pave", U0 + 0.4, U0 + BU, V1 - 3.4, V1 - 0.4, ROOF + 0.05); flat("pave", U1 - BU, U1 - 0.4, V1 - 3.4, V1 - 0.4, ROOF + 0.05); flat("pave", U1 - BU, U1 - 0.4, V0 + 0.4, V0 + 2.3, ROOF + 0.05);
  flat("pave", U0 + 0.3, FRAME_U, V0 + 0.3, FRAME_V, OPEN + 0.05);
  const inS = wall([U0 + 0.4, FRAME_V], [FRAME_U, FRAME_V], -1), inE = wall([FRAME_U, V0 + 0.4], [FRAME_U, FRAME_V], 1);
  for (const [f, k] of [[inS, 2], [inE, 1]]) { for (let i = 0; i < k; i++) pane(f, "big", (f.L * i) / k + 0.4, (f.L * (i + 1)) / k - 0.4, OPEN + 0.05, ROOF - 0.31, -0.02); on(f, "light", 0, f.L, ROOF - 0.31, ROOF + 0.75, -0.3, 0.05, { back: true }); for (let i = 0; i <= k; i++) on(f, "light", Math.max(0, (f.L * i) / k - 0.4), Math.min(f.L, (f.L * i) / k + 0.4), OPEN, ROOF - 0.31, -0.3, 0.03); }
  box("light", U0 + BU - 0.35, U0 + BU + 0.35, ROOF - 0.25, ROOF + 0.55, V0 + 0.4, FRAME_V - 0.05);      // the frame's middle beam
  // The ledge that wraps the north-west corner at the open floor, with its railing
  box("light", U0 - 1.5, U0 - 0.02, y8 - 0.2, y8 + 0.24, V0 - 1.4, FRAME_V + 0.3); box("light", U0 - 0.02, FRAME_U, y8 - 0.2, y8 + 0.24, V0 - 1.4, V0 - 0.02);
  rail(wall([U0 - 1.4, V0 - 1.3], [U0 - 1.4, FRAME_V + 0.2], 1), 0, BV + 1.5, y8 + 0.24, 0); rail(wall([U0 - 1.4, V0 - 1.3], [FRAME_U, V0 - 1.3], -1), 0, 2 * BU + 1.3, y8 + 0.24, 0);

  // ---------- the tower ----------
  /*
   * One tower wall: a pale grid of piers and floor beams. bays is a list of [width share, type]: w = window, b = recessed balcony
   * (glazed on the top floor), g = window behind a long balcony. The top beam is the parapet.
   */
  const grid = (f, bays, { ends = true } = {}) => {
    const sum = bays.reduce((s, b) => s + b[0], 0), pw = 0.42, bh = 0.5; let a = 0;
    const lines = [0];
    for (const [share, ty] of bays) {
      const a0 = a + pw / 2, a1 = a + (share / sum) * f.L - pw / 2; a += (share / sum) * f.L; lines.push(a);
      for (let r = 0; r < 6; r++) {
        const y = ROOF + r * TFL, rec = ty === "b" && r < 5, back = rec ? 1.7 : 0.22;
        on(f, "tower", a0, a1, y - bh / 2, y + bh / 2, -back, -0.05, { under: rec ? "inner" : "tower" });
        if (ty === "b" && r === 5) poly("tower", [f.at(a0, y - bh / 2, -0.12), f.at(a1, y - bh / 2, -0.12), f.at(a1, y - bh / 2, -1.7), f.at(a0, y - bh / 2, -1.7)], [0, -1, 0]);
        pane(f, "small", a0, a1, y + bh / 2, y + TFL - bh / 2, -back + 0.04);
        if (rec) { rail(f, a0, a1, y + bh / 2, -0.12); }
      }
      on(f, "tower", a0, a1, TOP - bh / 2, TOP + 0.7, -0.35, -0.05, { back: true });
      if (ty === "b") for (const [e, s] of [[a0, 1], [a1, -1]]) poly("inner", [f.at(e, ROOF, -1.7), f.at(e, ROOF, -0.4), f.at(e, TOP - TFL, -0.4), f.at(e, TOP - TFL, -1.7)], [f.t[0] * s, 0, f.t[1] * s]);
    }
    lines.forEach((l, i) => { if (!ends && (i === 0 || i === lines.length - 1)) return; on(f, "tower", Math.max(0, l - pw / 2), Math.min(f.L, l + pw / 2), ROOF, TOP + 0.74, -0.4, 0, { back: true }); });
  };
  const same = (n, ty) => Array.from({ length: n }, () => [1, ty]);
  // The outline: south steps from west to east, read off the aerial
  const uW = px(138, 700)[0], uE = U1 - 0.65, vA = 17.6, vB = 19.7, vC = 21.4, vD = 19.4, vE = 16.1, vF = 12.6;
  const u1 = px(355, 900)[0], u2 = px(670, 930)[0], u3 = px(770, 930)[0], u4 = px(1100, 900)[0], u5 = px(1205, 880)[0], u6 = px(1405, 820)[0];
  const curve = [[135, 575], [340, 530], [560, 490], [860, 462], [1080, 456], [1335, 451], [1500, 465], [1703, 492]].map(([X, Y]) => px(X, Y)); curve[0][0] = uW; curve[7][0] = uE;
  // The curved north wall as 30 equal flat bays along a smooth line through the measured points
  const spline = new THREE.CatmullRomCurve3(curve.map(([u, v]) => new THREE.Vector3(u, 0, v)), false, "centripetal"), arc = spline.getSpacedPoints(30).map((p) => [p.x, p.z]);
  const vNW = arc[0][1], vNE = arc[30][1], SLAB = [28.4, 31.4, -14.4, -7.2];
  arc.slice(0, -1).forEach((p, i) => { const q = arc[i + 1]; if (q[0] > px(1085, 0)[0] - 0.5 && p[0] < SLAB[0] + 0.5) return; grid(wall(p, q, -1), [[1, "w"]]); });
  grid(wall([uW, vNW], [uW, vA], 1), [[2.6, "w"], [1.9, "w"], [4.4, "b"], [4.4, "b"], [1.9, "w"], [4.1, "w"]]);
  grid(wall([uE, vNE], [uE, vF], -1), [[3.2, "w"], [3.2, "w"], [3.4, "b"], [3.4, "b"], [3.2, "w"], [3.2, "w"]]);
  const south = (a, b, v, n, ty = "w") => { const f = wall([a, v], [b, v], 1); grid(f, same(n, ty)); return f; };
  const turn = (u, a, b, out) => grid(wall([u, a], [u, b], out), [[1, "w"]]);      // a short return between two steps
  south(uW, u1, vA, 4); turn(u1, vA, vB, 1);
  const longA = south(u1, u2, vB, 6); turn(u2, vB, vC, 1); south(u2, u3, vC, 2); turn(u3, vD, vC, -1);
  const longB = south(u3, u4, vD, 6); south(u4, u5, vD, 2); turn(u5, vE, vD, -1);
  const longC = south(u5, u6, vE, 4); turn(u6, vF, vE, -1); south(u6, uE, vF, 6);
  // Long cantilevered balconies, which shade the windows below them
  const balcony = (f, a0, a1, deep, wrap = 0) => {
    for (let r = 1; r < 6; r++) {
      const y = ROOF + r * TFL;
      on(f, "tower", a0, a1 + wrap, y - 0.12, y + 0.16, 0.02, deep, { back: true, under: "light" }); rail(f, a0 + 0.05, a1 + wrap - 0.05, y + 0.16, deep - 0.05);
      if (wrap) {
        box("tower", u6 + 0.05, u6 + wrap, y - 0.12, y + 0.16, vF + 0.1, vE + 0.02);
        rail(wall([u6 + wrap - 0.02, vF + 0.1], [u6 + wrap - 0.02, vE + deep - 0.1], -1), 0, vE - vF + deep - 0.2, y + 0.16, -0.03);
      }
      for (let k = 1; k < 3; k++) { const a = a0 + ((a1 - a0) * k) / 3; on(f, "inner", a - 0.06, a + 0.06, y + 0.16, y + 2.0, 0.03, deep - 0.3, { back: true }); }   // screens between homes
    }
  };
  balcony(longA, 0.1, longA.L - 0.05, 1.75); balcony(longB, 0.05, longB.L - 0.1, 1.85); balcony(longC, 0.05, longC.L, 1.85, 1.8);
  // The tower's roof
  const outline = [...arc, [uE, vF], [u6, vF], [u6, vE], [u5, vE], [u5, vD], [u3, vD], [u3, vC], [u2, vC], [u2, vB], [u1, vB], [u1, vA], [uW, vA]];
  for (const t of THREE.ShapeUtils.triangulateShape(outline.map(([u, v]) => new THREE.Vector2(u, v)), [])) poly("roof", t.map((i) => [outline[i][0], TOP + 0.05, outline[i][1]]), [0, 1, 0]);

  // ---------- penthouse, brick slab, clock and mast ----------
  const lid = (m, u0, u1, v0, v1, y0, y1, top = "roof") => { box(m, u0, u1, y0, y1, v0, v1); flat(top, u0 + 0.25, u1 - 0.25, v0 + 0.25, v1 - 0.25, y1 + 0.05); };
  const gA = px(1080, 405), PU0 = gA[0], PU1 = SLAB[0], PV0 = -13.0;
  lid("tower", PU0, PU1, PV0 + 0.4, px(1100, 566)[1], TOP - 2, PENT); lid("tower", px(1000, 600)[0], px(1308, 600)[0], px(1100, 566)[1], px(1100, 705)[1], TOP, PENT - 0.12);
  // A glass bay beside the brick slab, from over the lobby to the penthouse (its top is in a photo; below that it is assumed)
  const bayF = wall([PU0, PV0], [PU1, PV0], -1);
  for (let r = 0, n = 17; r < n; r++) {
    const y0 = 5.6 + (r * (PENT - 5.6)) / n, h = (PENT - 5.6) / n;
    for (let i = 0; i < 4; i++) pane(bayF, "small", (bayF.L * i) / 4 + 0.12, (bayF.L * (i + 1)) / 4 - 0.12, y0 + 0.2, y0 + h - 0.2, -0.1);
    on(bayF, "tower", 0, bayF.L, y0 - 0.2, y0 + 0.2, -0.3, 0);
  }
  for (let i = 0; i <= 4; i++) on(bayF, "tower", Math.max(0, (bayF.L * i) / 4 - 0.12), Math.min(bayF.L, (bayF.L * i) / 4 + 0.12), 5.4, PENT + 0.3, -0.35, 0.06, { back: true });
  on(bayF, "tower", 0, bayF.L, PENT - 0.2, PENT + 0.25, -0.35, 0, { back: true });
  on(bayF, "shop", 0, bayF.L, 0, 5.4, -0.6, -0.3); for (let i = 1; i < 8; i++) on(bayF, "dark", (bayF.L * i) / 8 - 0.05, (bayF.L * i) / 8 + 0.05, 0, 5.4, -0.3, -0.18);
  for (const [u, out] of [[PU0 - 0.06, 1], [PU1 + 0.06, -1]]) { const f = wall([u, PV0], [u, V0 + 7], out); poly("tower", [f.at(0, ROOF, 0), f.at(f.L, ROOF, 0), f.at(f.L, PENT, 0), f.at(0, PENT, 0)], [f.n[0], 0, f.n[1]]); poly("frame", [f.at(0, 0, 0), f.at(2.2, 0, 0), f.at(2.2, ROOF, 0), f.at(0, ROOF, 0)], [f.n[0], 0, f.n[1]]); }
  box("slabBrick", SLAB[0], SLAB[1], -0.04, BRICK, SLAB[2], SLAB[3]); box("light", SLAB[0] - 0.08, SLAB[1] + 0.08, BRICK, BRICK + 0.18, SLAB[2] - 0.08, SLAB[3] + 0.08);
  // A plain clock on the slab's north end, below its top; hands at ten past ten
  const su = (SLAB[0] + SLAB[1]) / 2, cy = 71.8, disc = (m, r, v) => poly(m, Array.from({ length: 24 }, (_, i) => [su + r * Math.cos((i / 24) * 2 * Math.PI), cy + r * Math.sin((i / 24) * 2 * Math.PI), v]), [0, 0, -1]);
  disc("dark", 1.3, SLAB[2] - 0.07); disc("dial", 1.15, SLAB[2] - 0.13);
  const hand = (ang, len) => { const s = Math.sin(ang), c = Math.cos(ang), w = 0.05; poly("dark", [[su - s * 0.1 + c * w, cy - c * 0.1 - s * w, 0], [su + s * len + c * w, cy + c * len - s * w, 0], [su + s * len - c * w, cy + c * len + s * w, 0], [su - s * 0.1 - c * w, cy - c * 0.1 + s * w, 0]].map(([a, b]) => [a, b, SLAB[2] - 0.19]), [0, 0, -1]); };
  hand(1.05, 0.95); hand(-0.96, 0.65);
  // The mast: a tall and a short post, laced together
  const mv = SLAB[2] + 0.35;
  box("dark", su - 0.13, su + 0.13, 68, 83, SLAB[2] - 0.45, SLAB[2] - 0.2); box("dark", su - 0.07, su + 0.07, 83, MAST, SLAB[2] - 0.39, SLAB[2] - 0.26); box("dark", su - 0.1, su + 0.1, BRICK + 0.18, 80.5, mv + 1.0, mv + 1.2);
  for (let i = 0; i < 4; i++) box("dark", su - 0.04, su + 0.04, 76.4 + i * 1.25, 76.5 + i * 1.25, SLAB[2] - 0.2, mv + 1.0);

  // ---------- roof units, read off the aerial ----------
  const at = (X0, Y0, X1, Y1) => { const [a, b] = px(X0, Y0), [c, d] = px(X1, Y1); return [a, c, b, d]; };
  lid("tower", ...at(655, 600, 768, 712), TOP, 68.7); lid("unit", ...at(522, 664, 652, 706), TOP, 66.2);
  lid("tower", ...at(250, 600, 328, 824), TOP, 68.0); lid("tower", ...at(330, 650, 372, 728), TOP, 67.6);
  lid("tower", ...at(1562, 580, 1592, 665), TOP, 67.4); lid("tower", ...at(800, 696, 828, 800), TOP, 66.1); lid("tower", ...at(924, 700, 960, 804), TOP, 66.3);
  lid("unit", ...at(1376, 530, 1412, 570), TOP, 66.6); box("unit", ...((r) => [r[0], r[1], TOP, 66.3, r[2], r[3]])(at(1310, 590, 1352, 628)));
  box("tower", ...((r) => [r[0], r[1], TOP, 67.6, r[2], r[3]])(at(1282, 668, 1386, 678)));
  // The cooling unit on its steel stand, with four fans
  const [c0, c1, c2, c3] = at(1092, 738, 1214, 798);
  for (const u of [c0 + 0.2, (c0 + c1) / 2, c1 - 0.2]) for (const v of [c2 + 0.2, c3 - 0.2]) box("dark", u - 0.1, u + 0.1, TOP, 68.4, v - 0.1, v + 0.1);
  box("unit", c0, c1, 68.4, 73.3, c2, c3); box("dark", (c0 + c1) / 2 - 0.05, (c0 + c1) / 2 + 0.05, 68.6, 73.36, c2 - 0.06, c3 + 0.06);
  const drum = (m, u, v, r, y0, y1, seg = 12, top = m) => { const ring = (y) => Array.from({ length: seg }, (_, i) => [u + r * Math.cos((i / seg) * 2 * Math.PI), y, v + r * Math.sin((i / seg) * 2 * Math.PI)]), lo = ring(y0), hi = ring(y1); poly(top, hi, [0, 1, 0]); for (let i = 0; i < seg; i++) { const j = (i + 1) % seg, w = ((i + 0.5) / seg) * 2 * Math.PI; poly(m, [lo[i], lo[j], hi[j], hi[i]], [Math.cos(w), 0, Math.sin(w)]); } };
  for (let i = 0; i < 4; i++) drum("rail", c0 + ((c1 - c0) * (i + 0.5)) / 4, c3 - 1.3, 0.85, 73.3, 73.6, 14, "dark");
  for (let i = 0; i < 4; i++) drum("dark", px(1386 + (i % 2) * 17, 0)[0], px(1394, 541 + (i > 1 ? 18 : 0))[1], 0.42, 66.66, 66.72, 10);
  // Small vents and pipes
  for (const [X, Y] of [[345, 572], [447, 555], [555, 538], [655, 527], [760, 517], [805, 551], [606, 571], [592, 611], [413, 632], [427, 720], [529, 625], [600, 790], [620, 824], [458, 872], [562, 870], [667, 870], [696, 746], [811, 838], [995, 500], [938, 607], [960, 731], [1020, 830], [898, 860], [1104, 857], [1201, 814], [1245, 767], [1492, 509], [1583, 528], [1501, 540], [1430, 620], [1409, 736], [1630, 763], [1437, 682], [240, 840]]) { const [u, v] = px(X, Y); drum(X % 2 ? "dark" : "unit", u, v, 0.16 + (Y % 5) * 0.03, TOP, TOP + 0.6 + (X % 4) * 0.12, 8); }
  for (const r of [at(1060, 600, 1076, 640), at(1140, 560, 1170, 600), at(1208, 532, 1236, 562), at(1106, 446, 1124, 460)]) lid("unit", ...r, PENT - 0.12, PENT + 0.9, "unit");
  // Gray walk mats and the roof's expansion joint
  const strip = (X0, Y0, X1, Y1, w) => { const a = px(X0, Y0), b = px(X1, Y1), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [((a[1] - b[1]) / L) * w, ((b[0] - a[0]) / L) * w]; poly("mat", [[a[0] + n[0], TOP + 0.11, a[1] + n[1]], [b[0] + n[0], TOP + 0.11, b[1] + n[1]], [b[0] - n[0], TOP + 0.11, b[1] - n[1]], [a[0] - n[0], TOP + 0.11, a[1] - n[1]]], [0, 1, 0]); };
  strip(395, 735, 610, 735, 0.45); strip(615, 738, 662, 784, 0.45); strip(770, 856, 1205, 832, 0.4); strip(1210, 828, 1335, 748, 0.4); strip(1342, 705, 1440, 694, 0.4);
  box("mat", px(864, 0)[0] - 0.12, px(864, 0)[0] + 0.12, TOP, TOP + 0.24, px(864, 470)[1], px(864, 900)[1]);
  // The railed walk by the west stair house and the shared deck at the east end
  const fence = (r, y) => { const [a, b, c, d] = r; rail(wall([a, c], [b, c], -1), 0, b - a, y, 0); rail(wall([a, d], [b, d], 1), 0, b - a, y, 0); rail(wall([a, c], [a, d], 1), 0, d - c, y, 0); rail(wall([b, c], [b, d], -1), 0, d - c, y, 0); };
  fence(at(192, 602, 246, 822), TOP + 0.05);
  const D = at(1598, 528, 1682, 678); box("pave", D[0], D[1], TOP, TOP + 0.35, D[2], D[3]); fence(D, TOP + 0.35);

  // ---------- terrace furniture and plants (assumed; the aerial shows many small ones) ----------
  const table = (u, v, y, round) => { if (round) drum("wood", u, v, 0.5, y + 0.6, y + 0.7, 10); else box("wood", u - 0.8, u + 0.8, y + 0.6, y + 0.7, v - 0.4, v + 0.4); box("dark", u - 0.06, u + 0.06, y, y + 0.6, v - 0.06, v + 0.06); for (const [a, b] of [[-0.95, 0], [0.95, 0], [0, 0.95], [0, -0.95]]) box("dark", u + a - 0.22, u + a + 0.22, y, y + 0.42, v + b - 0.22, v + b + 0.22); };
  const bush = (u, v, y, r) => { const m = rnd() < 0.6 ? "leaf" : "leaf2"; drum(m, u, v, r, y, y + r * 0.9, 7); drum(m, u + 0.08, v, r * 0.68, y + r * 0.9, y + r * 1.5, 7); };
  const trough = (u0, u1, v0, v1, y) => { box("wood", u0, u1, y, y + 0.5, v0, v1); const along = u1 - u0 > v1 - v0, L = along ? u1 - u0 : v1 - v0, n = Math.max(1, Math.round(L / 0.75)); for (let i = 0; i < n; i++) { const s = ((i + 0.5) / n) * L; bush(along ? u0 + s : (u0 + u1) / 2, along ? (v0 + v1) / 2 : v0 + s, y + 0.5, 0.32 + rnd() * 0.14); } };
  const T = ROOF + 0.05;
  for (const [X, Y, X1, Y1] of [[150, 892, 230, 902], [262, 974, 320, 984], [1118, 912, 1210, 920], [1535, 928, 1590, 946], [360, 955, 372, 985], [560, 955, 592, 964], [1115, 954, 1160, 962]]) { const r = at(X, Y, X1, Y1); const v = Math.min(r[2], V1 - 4.15); trough(r[0], r[1], v, Math.max(Math.min(r[3], V1 - 3.6), v + 0.55), T); }
  for (const [X, Y, r] of [[300, 942, 1], [1562, 855, 1], [1655, 910, 0], [1560, 888, 0], [430, 968, 0], [1470, 860, 0], [820, 962, 1], [930, 955, 0], [1290, 930, 1], [230, 940, 0]]) { const [u, v] = px(X, Y); table(u, Math.min(v, V1 - 4.7), T, r); }
  for (let i = 0; i < 46; i++) { const X = 160 + rnd() * 1500, Y = X < 340 ? 1000 + rnd() * 6 : X > 1420 ? 960 + rnd() * 12 : 952 + rnd() * 8; const [u, v] = px(X, Y); bush(u, X < 340 ? v : Math.min(v, V1 - 4.0), T + 0.001 * (i % 9), 0.26 + rnd() * 0.2); }
  for (const X of [490, 720, 868, 1040, 1230, 1500]) { const [u] = px(X, 950); box("light", u - 0.08, u + 0.08, ROOF + 0.05, ROOF + 1.9, X > 1400 ? vF + 0.2 : X > 1205 ? vE + 0.3 : vD + 0.4, V1 - 3.5); }   // walls between terraces
  for (const [X, Y, r] of [[1642, 570, 1], [1645, 632, 0]]) table(...px(X, Y), TOP + 0.35, r);
  for (let i = 0; i < 13; i++) { const u = U0 + (i + 1.5) * BU + rnd() * 2 - 1; if (i % 3 === 0) table(u, V1 - 1.75, y7 + BH / 2, 1); else bush(u + 1.4, V1 - 2.6, y7 + BH / 2, 0.36); }
  for (const u of [-42, -36]) table(u, V0 + 3.2, OPEN + 0.05, u < -40);
  // Sidewalk tables on State St, with plain umbrellas, and planters at the curb
  for (const [v, m] of [[-5, "awning"], [-0.6, "dial"], [3.4, "awning"], [7.4, "dial"]]) { table(U1 + 3.6, v, 0, 1); box("dark", U1 + 3.57, U1 + 3.63, 0.62, 2.35, v - 0.03, v + 0.03); const k = 8; for (let i = 0; i < k; i++) { const p = (j) => [U1 + 3.6 + 1.25 * Math.cos((j / k) * 2 * Math.PI), 2.15, v + 1.25 * Math.sin((j / k) * 2 * Math.PI)], w = ((i + 0.5) / k) * 2 * Math.PI; poly(m, [p(i), p(i + 1), [U1 + 3.6, 2.7, v]], [Math.cos(w) * 0.42, 0.907, Math.sin(w) * 0.42]); } }
  for (const v of [-7.4, 1.4, 9.8]) trough(U1 + 3.1, U1 + 3.8, v - 0.7, v + 0.7, 0);

  // ---------- the parking deck north of the warehouse (sloping; its walls are assumed) and the entrance canopy ----------
  const du0 = -43.9, du1 = 10.7, dv0 = -31.9, dv1 = V0 + 0.2, hy = (u) => 6.1 + (u + 39) * 0.0626;
  poly("deck", [[du0, hy(du0), dv0], [du1, hy(du1), dv0], [du1, hy(du1), dv1], [du0, hy(du0), dv1]], [-0.0625, 0.998, 0]);
  const deckWall = (p, q, out, n) => {
    const f = wall(p, q, out), h = (a) => hy(f.at(a, 0, 0)[0]) + 1.05, y = (a, k) => h(a) + k;
    poly("frame", [f.at(0, 0, 0), f.at(f.L, 0, 0), f.at(f.L, y(f.L, 0), 0), f.at(0, y(0, 0), 0)], [f.n[0], 0, f.n[1]]);
    poly("frame", [f.at(0, y(0, -1.1), -0.3), f.at(f.L, y(f.L, -1.1), -0.3), f.at(f.L, y(f.L, 0), -0.3), f.at(0, y(0, 0), -0.3)], [-f.n[0], 0, -f.n[1]]);
    poly("light", [f.at(-0.05, y(0, 0.05), 0.08), f.at(f.L + 0.05, y(f.L, 0.05), 0.08), f.at(f.L + 0.05, y(f.L, 0.05), -0.36), f.at(-0.05, y(0, 0.05), -0.36)], [0, 1, 0]);
    poly("light", [f.at(-0.05, y(0, -0.25), 0.08), f.at(f.L + 0.05, y(f.L, -0.25), 0.08), f.at(f.L + 0.05, y(f.L, 0.05), 0.08), f.at(-0.05, y(0, 0.05), 0.08)], [f.n[0], 0, f.n[1]]);
    for (let i = 0; i <= n; i++) { const a = 0.3 + ((f.L - 0.6) * i) / n; on(f, "frame", a - 0.3, a + 0.3, 0, h(a) - 0.4, -0.05, 0.16); }
    for (let i = 0; i < n; i++) { const a = 0.3 + ((f.L - 0.6) * (i + 0.5)) / n; on(f, "dark", a - 1.0, a + 1.0, 3.0, 4.1, -0.05, 0.06); }     // garage vents
  };
  deckWall([du0, dv0], [du1, dv0], -1, 8); deckWall([du0, dv0], [du0, dv1 - 0.3], 1, 3); deckWall([du1, dv0], [du1, dv1 - 0.3], -1, 3);
  const K = at(1197, 250, 1290, 362);
  flat("glass", K[0], K[1], K[2], K[3], 5.8); for (const v of [K[2], (K[2] + K[3]) / 2, K[3]]) box("rail", K[0], K[1], 5.55, 5.72, v - 0.08, v + 0.08);
  for (const u of [K[0], K[1]]) { box("rail", u - 0.09, u + 0.09, 5.5, 5.75, K[2] - 0.1, K[3] + 0.1); for (const v of [K[2] + 0.1, (K[2] + K[3]) / 2]) box("rail", u - 0.1, u + 0.1, 0, 5.5, v - 0.1, v + 0.1); }

  // ---------- meshes ----------
  const group = new THREE.Group(); group.name = "dearborn-tower";
  for (const [m, b] of Object.entries(buckets)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2)); g.setIndex(b.idx);
    const mesh = new THREE.Mesh(g, M[m]); mesh.name = "dearborn-tower-" + m; mesh.castShadow = m !== "screen" && m !== "glass"; mesh.receiveShadow = true; group.add(mesh);
  }
  const [ox, oz] = project(origin)(DEARBORN_TOWER_CENTRE); group.position.set(ox, 0, oz);
  return group;
}
