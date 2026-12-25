// 222 N Canal St: the three-storey brick office building between Canal St and Milwaukee Ave, north of Lake St, West Loop, Chicago.
/*
 * Built in 1907 (Cook County Assessor); architect not found. Headquarters of the investment firm Cleveland Avenue, with its
 * restaurant, Taste 222, on the ground floor (opened after a January 2017 build-out).
 *
 * What it draws: the green-painted brick front on Canal St with its 12 windows a floor, pale cornice with small brackets and four
 * shopfront bays; plain brown brick on the parking-lot side; the corner cut along Milwaukee Ave; the pale roof with its
 * equipment, skylights and the bare steel frame that stands behind the Canal St parapet; the two sidewalks and three street trees.
 *
 * Measured:
 *   - Outline: OpenStreetMap way 151571988 (2026), about 45.4 x 24 m less the cut corner; the 2025 county aerial agrees to about 0.5 m.
 *   - Heights: 2022 Cook County LiDAR (ISGS surface minus bare earth). Roof 13.0 m at the edges, falling to about 12.1-12.5 m in
 *     the middle; big rooftop units 15.0-15.1 m; unit by Canal St 15.7 m; steel frame up to about 17 m.
 *   - Rooftop plan: the 2025 county aerial, +-0.4 m.
 *   - Canal St front: scaled from Wikimedia Commons photos of 2012 and 2013, +-0.3 m.
 * Assumed: the green paint is still there (the newest open photo is from January 2013); the shopfronts' pattern and doors (a 2016
 *   permit replaced the ones in the photos); the parapet's exact height; every window and door on Milwaukee Ave and on the short west
 *   wall, which no open photo shows; light wear; the walks' paving; tree sizes.
 * Left out: signs, the billboard panel, phone antennas, the parking lot, and the buildings next door at 212 and 210 N Canal St.
 *
 * Replaces OpenStreetMap way 151571988. About 19,100 triangles, 25 materials. Sources: model-library/222-n-canal/222-n-canal.md.
 *
 *   import * as THREE from "three";
 *   import { buildNorthCanal222 } from "./222-n-canal.js";
 *   scene.add(buildNorthCanal222({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Street level is y = 0. It needs a DOM (canvas textures).
 */
export const NORTH_CANAL_222_CENTRE = [-87.640265, 41.88638];
const C0 = NORTH_CANAL_222_CENTRE, KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// everything the model draws, sidewalks and trees included: [west, south, east, north]
export const NORTH_CANAL_222_BBOX = [C0[0] - 24.68 / kx(C0[1]), C0[1] - 15.4 / KY, C0[0] + 28.4 / kx(C0[1]), C0[1] + 11.8 / KY].map((v) => +v.toFixed(6));

// the outline, clockwise from above: north-west, north-east, south-east, south end of the cut corner, west end of it
const NW = [-24.12, -11.01], NE = [21.32, -11.33], SE = [21.79, 12.61], SC = [-11.09, 12.81], WC = [-24.03, -0.02];
const OUTLINE = [NW, NE, SE, SC, WC];
export function northCanal222BuildingFootprints(origin = C0) {
  const s = kx(origin[1]) / kx(C0[1]), dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY;
  return [[...OUTLINE, NW].flatMap(([x, z]) => [x * s + dx, z + dz])];
}
export const northCanal222Site = northCanal222BuildingFootprints;

const PARAPET = 13.6, BACK_PARAPET = 13.45, THICK = 0.36;
// roof height by x: high at the outer walls, low along the drains
const FALL = [[-24.2, 13.0], [-14, 12.75], [-1.2, 12.25], [2, 12.1], [12, 12.45], [21.9, 12.95]];

export function buildNorthCanal222({ THREE, origin = C0 }) {
  const g = new THREE.Group(); g.name = "222-n-canal";
  g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  g.scale.x = kx(origin[1]) / kx(C0[1]);
  let seed = 222;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const canvas = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); return cv; };
  const texture = (cv, w, h) => {
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / w, 1 / h); return t;
  };
  const shade = (c, f) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * f)))).join(",") + ")";
  // brick 4 x 4 m a repeat: each brick a touch lighter or darker, then soft rain streaks
  const brick = (base, joint, spread, wear) => texture(canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = shade(base, joint); c.fillRect(0, 0, w, h);
    const rows = 52, cols = 18, bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let k = -1; k < cols; k++) {
      c.fillStyle = shade(base, 1 - spread / 2 + rnd() * spread); c.fillRect((k + (r % 2) / 2) * bw + 1, r * bh + 1, bw - 2, bh - 2);
    }
    for (let i = 0; i < wear; i++) {
      const x = rnd() * w, y = rnd() * h * 0.6, l = 150 + rnd() * 350, gr = c.createLinearGradient(0, y, 0, y + l);
      gr.addColorStop(0, "rgba(20,18,14,0.12)"); gr.addColorStop(1, "rgba(20,18,14,0)"); c.fillStyle = gr; c.fillRect(x, y, 6 + rnd() * 30, l);
    }
  }), 4, 4);
  // the roof, drawn to scale over its whole box: sheet seams, the wiring runs, a drain and the worn patch in the aerial
  const RX = -24.2, RZ = -11.4, RW = 46.1, RD = 24.3;
  const roofMap = canvas(1024, 540, (c, w, h) => {
    const X = (x) => (x - RX) / RW * w, Z = (z) => (z - RZ) / RD * h;
    c.fillStyle = "#b9bfbd"; c.fillRect(0, 0, w, h);
    for (let x = RX; x < RX + RW; x += 0.95) { c.fillStyle = rnd() < 0.5 ? "rgba(255,255,255,0.10)" : "rgba(70,80,82,0.06)"; c.fillRect(X(x), 0, 21, h); c.fillStyle = "rgba(80,90,92,0.28)"; c.fillRect(X(x), 0, 1.2, h); }
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w, y = rnd() * h, r = 18 + rnd() * 55, gr = c.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, "rgba(96,92,80,0.13)"); gr.addColorStop(1, "rgba(96,92,80,0)"); c.fillStyle = gr; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    c.strokeStyle = "rgba(120,112,92,0.5)"; c.lineWidth = 2; c.beginPath(); c.ellipse(X(-18.7), Z(-1.2), 24, 36, 0.3, 0, 7); c.stroke();
    c.strokeStyle = "rgba(60,64,64,0.7)"; c.lineWidth = 2;
    for (const run of [[[-15.2, -11], [-15.2, -2.6]], [[-12.9, -11], [-12.9, 2], [-8.1, 2], [-8.1, 6.4]], [[6.3, -11], [8.4, -8.9], [12.8, -8.9]]]) {
      c.beginPath(); run.forEach(([x, z], i) => (i ? c.lineTo(X(x), Z(z)) : c.moveTo(X(x), Z(z)))); c.stroke();
    }
    c.fillStyle = "#5b5145"; c.beginPath(); c.arc(X(-20.9), Z(1.6), 11, 0, 7); c.fill();
  });
  const roofTex = new THREE.CanvasTexture(roofMap); roofTex.colorSpace = THREE.SRGBColorSpace; roofTex.anisotropy = 8;

  // ======== materials: one per look ========
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o });
  const M = {
    green: mat("#ffffff", { map: brick([50, 76, 72], 0.86, 0.14, 16) }),
    brown: mat("#ffffff", { map: brick([134, 105, 84], 0.84, 0.24, 22) }),
    trim: mat("#cfcdc1"), tile: mat("#7d8b85"), sash: mat("#dcdcd4"), dark: mat("#2b2f31", { roughness: 0.7 }),
    glass: mat("#46545b", { roughness: 0.5, metalness: 0.1 }), shop: mat("#36444a", { roughness: 0.5, metalness: 0.1 }), blind: mat("#b9c0ba"),
    stone: mat("#a59c8b"), coping: mat("#a8775b"), roof: mat("#ffffff", { map: roofTex }), curb: mat("#d9dcda"),
    unit: mat("#c6cbca", { roughness: 0.7 }), fan: mat("#4a5052"), duct: mat("#dfe3e3", { roughness: 0.6 }), rust: mat("#7a5a45"),
    dome: mat("#8f9ca0", { roughness: 0.55 }), hatch: mat("#4b443c"),
    walk: mat("#b7b2a7"), joint: mat("#9d988d"), soil: mat("#5c4c3b"), trunk: mat("#6a5848"), leaf: mat("#5f7f43"), leaf2: mat("#73934f"),
  };

  // ======== geometry, gathered by material and merged at the end ========
  const buf = Object.fromEntries(Object.keys(M).map((k) => [k, { p: [], n: [], u: [] }]));
  const tri = (k, pts, uvs) => {
    const [a, b, c] = pts, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1;
    for (let i = 0; i < 3; i++) { buf[k].p.push(...pts[i]); buf[k].n.push(nx / l, ny / l, nz / l); buf[k].u.push(...uvs[i]); }
  };
  const quad = (k, a, b, c, d, w, h, u0 = 0, v0 = 0) => {
    const t = [[u0, v0], [u0 + w, v0], [u0 + w, v0 + h], [u0, v0 + h]];
    tri(k, [a, b, c], [t[0], t[1], t[2]]); tri(k, [a, c, d], [t[0], t[2], t[3]]);
  };
  // a wall's own axes: u to the right seen from outside, y up, d outward
  const face = (A, B) => {
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]), dx = (B[0] - A[0]) / len, dz = (B[1] - A[1]) / len;
    return { len, at: (u, y, d) => [A[0] + dx * u - dz * d, y, A[1] + dz * u + dx * d] };
  };
  const PLAN = { at: (x, y, d) => [x, y, d] };                       // plain axes for the roof and street: x, y, z
  // a box in a wall's axes
  const box = (k, f, u0, u1, y0, y1, d0, d1) => {
    const P = f.at;
    quad(k, P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1), u1 - u0, y1 - y0, u0, y0);
    quad(k, P(u1, y0, d0), P(u0, y0, d0), P(u0, y1, d0), P(u1, y1, d0), u1 - u0, y1 - y0, u0, y0);
    quad(k, P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), d1 - d0, y1 - y0, d0, y0);
    quad(k, P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), d1 - d0, y1 - y0, d0, y0);
    quad(k, P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), u1 - u0, d1 - d0, u0, d0);
    quad(k, P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), u1 - u0, d1 - d0, u0, d0);
  };
  // any three.js geometry, its points passed through a function
  const add = (k, geo, fn) => {
    const G = geo.index ? geo.toNonIndexed() : geo, p = G.attributes.position, u = G.attributes.uv;
    for (let i = 0; i < p.count; i += 3) {
      const pts = [0, 1, 2].map((j) => fn(p.getX(i + j), p.getY(i + j), p.getZ(i + j)));
      tri(k, pts, [0, 1, 2].map((j) => [u.getX(i + j), u.getY(i + j)]));
    }
  };
  const RISE = 0.2;                                                 // of an arched window head
  const outline = (P, o, grow = 0) => {                             // an opening's outline, with a shallow arch if it has one
    const a = o.u - o.w / 2 - grow, b = o.u + o.w / 2 + grow, y0 = o.y0 - grow, y1 = o.y1 + grow;
    P.moveTo(a, y0); P.lineTo(b, y0);
    if (o.arch) { P.lineTo(b, y1 - RISE); P.quadraticCurveTo(o.u, y1 + RISE, a, y1 - RISE); } else { P.lineTo(b, y1); P.lineTo(a, y1); }
    P.closePath(); return P;
  };
  // a brick wall with real openings
  const wall = (k, f, top, openings, i0 = 0, i1 = 0) => {              // i0, i1: held back at its left and right ends
    const s = new THREE.Shape(); s.moveTo(i0, 0); s.lineTo(f.len - i1, 0); s.lineTo(f.len - i1, top); s.lineTo(i0, top); s.closePath();
    openings.forEach((o) => s.holes.push(outline(new THREE.Path(), o)));
    add(k, new THREE.ExtrudeGeometry(s, { depth: THICK, bevelEnabled: false, curveSegments: 5 }), (u, y, d) => f.at(u, y, d - THICK));
  };
  // a double-hung window set back in its opening; blind = how far its shade is down, 0 to 1
  const sash = (f, o, blind, k = "sash") => {
    const a = o.u - o.w / 2, b = o.u + o.w / 2, m = (o.y0 + o.y1) / 2, t = 0.07;
    box("glass", f, a - 0.03, b + 0.03, o.y0 - 0.03, o.y1 + 0.03, -0.31, -0.25);
    if (blind > 0) box("blind", f, a + t - 0.02, b - t + 0.02, o.y1 - (o.y1 - o.y0) * blind, o.y1 - 0.02, -0.262, -0.232);
    box(k, f, a, a + t, o.y0, o.y1, -0.24, -0.13); box(k, f, b - t, b, o.y0, o.y1, -0.24, -0.13);
    box(k, f, a + t, b - t, o.y0, o.y0 + t, -0.24, -0.12); box(k, f, a + t, b - t, m - 0.035, m + 0.035, -0.24, -0.15);
    box(k, f, a + t, b - t, o.y1 - (o.arch ? 0.26 : t), o.y1, -0.24, -0.14);
  };

  // ======== Canal St front ========
  const east = face(SE, NE), holes = [], BAY = 5.87;
  for (let b = 0; b < 4; b++) for (let i = -1; i <= 1; i++) {
    const u = 3.2 + b * BAY + i * 1.82;
    holes.push({ u, w: 0.84, y0: 8.66, y1: 10.43, floor: 3 }, { u, w: 1.16, y0: 4.78, y1: 7.1, arch: true, floor: 2 });
  }
  const edges = [0.12, 6.08, 11.97, 17.86, 23.82], PIER = 0.34;       // shopfront piers' centers (the end ones stand inside the corners)
  const shops = [0, 1, 2, 3].map((i) => {
    const a = edges[i] + (i ? PIER / 2 : 0.3), b = edges[i + 1] - (i < 3 ? PIER / 2 : 0.3); return { u: (a + b) / 2, w: b - a, y0: 0.02, y1: 3.24 };
  });
  wall("green", east, PARAPET, [...holes, ...shops], 0.03, 0.03);
  for (const o of holes) {
    sash(east, o, rnd() < 0.75 ? 0.3 + rnd() * 0.45 : 0);
    if (o.floor === 3) {
      // the wide pale surround with its row of small square tiles
      const a = o.u - o.w / 2, b = o.u + o.w / 2, s = 0.2;
      box("trim", east, a - s, a, o.y0 - s, o.y1 + s, 0, 0.05); box("trim", east, b, b + s, o.y0 - s, o.y1 + s, 0, 0.05);
      box("trim", east, a, b, o.y1, o.y1 + s, 0, 0.05); box("trim", east, a, b, o.y0 - s, o.y0, 0, 0.05);
      for (let i = 0; i < 8; i++) for (const u of [a - s / 2, b + s / 2]) { const y = o.y0 + 0.11 + i * 0.222; box("tile", east, u - 0.055, u + 0.055, y - 0.06, y + 0.06, 0.02, 0.075); }
      for (let i = 0; i < 4; i++) for (const y of [o.y0 - s / 2, o.y1 + s / 2]) { const u = a + 0.105 + i * 0.21; box("tile", east, u - 0.055, u + 0.055, y - 0.055, y + 0.055, 0.02, 0.075); }
    } else box("trim", east, o.u - 0.66, o.u + 0.66, o.y0 - 0.13, o.y0 + 0.02, -0.1, 0.09);
  }
  // cornice: a plain frieze, a row of small brackets, a projecting cap
  box("trim", east, 0, east.len, 11.42, 11.95, -0.02, 0.1); box("trim", east, 0, east.len, 11.95, 12.16, -0.02, 0.14);
  for (let u = 0.2; u < east.len - 0.1; u += 0.43) box("trim", east, u - 0.07, u + 0.07, 11.93, 12.14, 0.1, 0.32);
  box("trim", east, -0.03, east.len + 0.03, 12.16, 12.27, -0.02, 0.38); box("trim", east, -0.05, east.len + 0.05, 12.27, 12.4, -0.02, 0.47);
  // shopfronts: pale piers and lintel, dark framed glass, a door in the second and fourth bays
  box("trim", east, 0.02, east.len - 0.02, 3.3, 3.72, -0.02, 0.08); box("trim", east, 0, east.len, 3.72, 3.8, -0.02, 0.17);
  edges.forEach((e, i) => { const c = i === 0 ? 0.2 : i === 4 ? east.len - 0.2 : e; box("trim", east, c - 0.16, c + 0.16, 0, 3.3, -0.02, 0.1); box("trim", east, c - 0.19, c + 0.19, 0, 0.35, -0.02, 0.14); });
  const shopfront = (f, o, panes, door, bulk = 0.5) => {
    const a = o.u - o.w / 2, b = o.u + o.w / 2, step = o.w / panes, t = 0.06, head = Math.min(o.y1 - 0.5, 2.55);
    box("shop", f, a - 0.03, b + 0.03, 0.03, o.y1 + 0.03, -0.32, -0.26);
    for (let i = 0; i <= panes; i++) { const u = Math.min(b - t / 2, Math.max(a + t / 2, a + i * step)); box("dark", f, u - t / 2, u + t / 2, 0.03, o.y1, -0.25, -0.12); }
    for (let i = 0; i < panes; i++) {
      const u0 = a + i * step + t / 2 + (i ? 0 : t / 2), u1 = a + (i + 1) * step - t / 2 - (i < panes - 1 ? 0 : t / 2);
      box("dark", f, u0, u1, head, head + 0.08, -0.25, -0.13); box("dark", f, u0, u1, o.y1 - 0.08, o.y1, -0.25, -0.13);
      if (i === door) { box("dark", f, u0, u1, 0.03, 0.2, -0.25, -0.15); box("sash", f, u0 + 0.08, u0 + 0.12, 0.85, 1.45, -0.25, -0.1); }
      else box("dark", f, u0, u1, 0.03, bulk, -0.25, -0.1);
    }
  };
  shops.forEach((o, i) => shopfront(east, o, 5, [-1, 2, -1, 2][i]));

  // ======== the other walls ========
  // north, on the parking lot: blank brick in the photos
  const north = face(NE, NW); wall("brown", north, BACK_PARAPET, [], 0.12, 0);
  // Milwaukee Ave and the short west wall: plain arched windows, a plausible rhythm (no open photo shows them)
  const plain = (f, n, doorAt) => {
    const step = f.len / n, w = [], low = [];
    for (let i = 0; i < n; i++) {
      const u = step * (i + 0.5);
      w.push({ u, w: 1.2, y0: 8.6, y1: 10.6, arch: true }, { u, w: 1.2, y0: 4.8, y1: 7.0, arch: true }); low.push({ u, w: 1.9, y0: i === doorAt ? 0.02 : 0.9, y1: 3.2, door: i === doorAt });
    }
    wall("brown", f, BACK_PARAPET, [...w, ...low]);
    for (const o of w) { sash(f, o, rnd() < 0.5 ? 0.2 + rnd() * 0.4 : 0); box("stone", f, o.u - 0.72, o.u + 0.72, o.y0 - 0.15, o.y0 + 0.02, -0.1, 0.08); }
    for (const o of low) {
      if (o.door) shopfront(f, o, 2, 0); else { sash(f, { ...o, w: 0.95, u: o.u - 0.475 }, 0, "dark"); sash(f, { ...o, w: 0.95, u: o.u + 0.475 }, 0, "dark"); box("stone", f, o.u - 1.07, o.u + 1.07, 0.75, 0.92, -0.1, 0.08); }
      box("stone", f, o.u - 1.1, o.u + 1.1, 3.2, 3.42, -0.02, 0.05);
    }
    box("brown", f, 0.03, f.len - 0.03, 11.75, 11.95, -0.02, 0.07); box("brown", f, 0.03, f.len - 0.03, 11.95, 12.12, -0.02, 0.13);
  };
  const west = face(NW, WC), cut = face(WC, SC); plain(west, 3, -1); plain(cut, 6, 3);
  // the party wall with 212 N Canal St, left plain
  const south = face(SC, SE); wall("brown", south, BACK_PARAPET - 0.2, [], 0, 0.12);

  // clay-tile copings, meeting at the corners
  const cap = (k, y0, y1, over, a, b) => {
    const line = (d) => OUTLINE.map((_, i) => {                       // the outline moved outward by d
      const p = OUTLINE[(i + 4) % 5], q = OUTLINE[i], r = OUTLINE[(i + 1) % 5], l1 = Math.hypot(q[0] - p[0], q[1] - p[1]), l2 = Math.hypot(r[0] - q[0], r[1] - q[1]);
      const n1 = [(q[1] - p[1]) / l1, -(q[0] - p[0]) / l1], n2 = [(r[1] - q[1]) / l2, -(r[0] - q[0]) / l2], s = 1 + n1[0] * n2[0] + n1[1] * n2[1];
      return [q[0] + (n1[0] + n2[0]) / s * d, q[1] + (n1[1] + n2[1]) / s * d];
    });
    const O = line(over), I = line(-THICK - 0.05);
    for (let i = a; i < b; i++) {
      const j = (i + 1) % 5, m = i % 5, P = (q, y) => [q[0], y, q[1]], L = Math.hypot(O[j][0] - O[m][0], O[j][1] - O[m][1]);
      quad(k, P(I[m], y1), P(O[m], y1), P(O[j], y1), P(I[j], y1), 0.4, L);
      quad(k, P(O[j], y0), P(O[m], y0), P(O[m], y1), P(O[j], y1), L, y1 - y0); quad(k, P(I[m], y0), P(I[j], y0), P(I[j], y1), P(I[m], y1), L, y1 - y0);
      quad(k, P(O[m], y0), P(O[j], y0), P(I[j], y0), P(I[m], y0), L, 0.4);
      for (const q of [m, j]) { quad(k, P(O[q], y0), P(I[q], y0), P(I[q], y1), P(O[q], y1), 0.4, y1 - y0); quad(k, P(I[q], y0), P(O[q], y0), P(O[q], y1), P(I[q], y1), 0.4, y1 - y0); }
    }
  };
  cap("coping", BACK_PARAPET, BACK_PARAPET + 0.14, 0.05, 3, 6);       // Milwaukee Ave, west, north
  cap("coping", PARAPET, PARAPET + 0.12, 0.05, 1, 2);                // Canal St
  cap("dark", BACK_PARAPET - 0.2, BACK_PARAPET - 0.12, 0.0, 2, 3);    // flashing against the neighbor

  // ======== roof ========
  const roofY = (x) => { for (let i = 1; i < FALL.length; i++) if (x <= FALL[i][0]) { const [a, p] = FALL[i - 1], [b, q] = FALL[i]; return p + (q - p) * (x - a) / (b - a); } return FALL.at(-1)[1]; };
  // the outline cut at each change of slope, laid just inside the walls
  const clip = (pts, x, keepEast) => {
    const out = [], ins = (p) => (keepEast ? p[0] >= x : p[0] <= x);
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length]; if (ins(p)) out.push(p);
      if (ins(p) !== ins(q)) out.push([x, p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])]);
    });
    return out;
  };
  const INNER = [[-23.95, -10.85], [21.17, -11.17], [21.62, 12.45], [-11.02, 12.65], [-23.86, -0.09]];
  for (let i = 1; i < FALL.length; i++) {
    const s = clip(clip(INNER, FALL[i - 1][0], true), FALL[i][0], false);
    for (let j = 1; j < s.length - 1; j++) {
      const t = [s[0], s[j + 1], s[j]]; tri("roof", t.map(([x, z]) => [x, roofY(x), z]), t.map(([x, z]) => [(x - RX) / RW, 1 - (z - RZ) / RD]));
    }
  }
  // a box standing on the roof (its foot sunk a little so the slope never shows a gap); h above the roof at its middle
  const on = (k, x0, x1, z0, z1, h, lift = 0) => { const y = roofY((x0 + x1) / 2); box(k, PLAN, x0, x1, lift ? y + lift : y - 0.25, y + h, z0, z1); };
  const drum = (k, x, y, z, r, h, n = 14) => add(k, new THREE.CylinderGeometry(r, r, h, n), (a, b, c) => [x + a, y + b + h / 2, z + c]);
  const fans = (x0, x1, z0, z1, nx, nz, h, r) => { for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const x = x0 + (i + 0.5) * (x1 - x0) / nx, z = z0 + (j + 0.5) * (z1 - z0) / nz; drum("curb", x, h, z, r + 0.07, 0.1); drum("fan", x, h + 0.05, z, r, 0.1); } };
  // the low brick wall between the two halves of the roof
  on("brown", -1.25, -0.8, -7.1, 11.6, 0.5); on("coping", -1.33, -0.72, -7.2, 11.7, 0.6, 0.5);
  // the two long rooftop units, on dark rails, with their condenser fans
  const big = (x0, x1, z0, z1, top, split) => {
    const y = roofY((x0 + x1) / 2), h = top - y;
    on("fan", x0 + 0.15, x0 + 0.4, z0 + 0.06, z1 - 0.06, 0.45); on("fan", x1 - 0.4, x1 - 0.15, z0 + 0.06, z1 - 0.06, 0.45); on("unit", x0, x1, z0, z1, h, 0.4);
    for (let z = z0 + 1.1; z < z1 - 0.3; z += 1.1) for (const x of [x0 - 0.02, x1 - 0.02]) box("fan", PLAN, x, x + 0.04, y + 0.55, top - 0.15, z - 0.02, z + 0.02);
    box("fan", PLAN, x0 - 0.06, x1 + 0.06, y + 0.7, top - 0.35, split[0], split[1]);                       // the coil section's dark grille
  };
  big(-5.25, -3.0, -6.2, 0.3, 14.85, [-1.75, 0.0]); fans(-5.1, -3.2, -1.7, 0.1, 2, 2, 14.85, 0.36);
  big(-5.0, -2.35, 1.8, 9.9, 14.95, [2.1, 4.6]); fans(-4.95, -2.4, 1.9, 4.5, 3, 2, 14.95, 0.36);
  on("dark", -5.3, -2.7, 0.5, 1.5, 0.35);
  // the frame and duct at the north end of the long units
  on("unit", -6.6, -0.6, -9.2, -8.85, 0.95, 0.55); on("fan", -6.5, -6.35, -9.1, -8.95, 0.7); on("fan", -0.85, -0.7, -9.1, -8.95, 0.7); on("unit", -5.0, -3.3, -8.85, -6.2, 1.2, 0.55);
  // the kitchen exhaust: a box, a round-elbowed duct along the south wall, a big fan on a pale curb
  on("unit", -8.8, -6.7, 6.4, 7.8, 1.4); on("duct", -7.7, -6.9, 7.8, 11.3, 1.1, 0.3); on("duct", -7.7, -2.3, 11.3, 12.1, 1.1, 0.3); on("rust", -4.2, -2.4, 9.95, 11.1, 0.7);
  on("curb", -10.6, -8.5, 10.0, 12.0, 0.9); on("unit", -10.25, -8.85, 10.35, 11.65, 1.35, 0.9); drum("fan", -9.55, roofY(-9.55) + 1.35, 11, 0.5, 0.12);
  // small condensers
  for (const [x0, x1, z0, z1, n] of [[-16.9, -15.6, -5.7, -4.6, 2], [-11.8, -9.7, -5.7, -4.7, 2], [-16.1, -13.4, -2.4, -1.5, 3]]) {
    on("fan", x0, x1, z0 + 0.1, z0 + 0.25, 0.3); on("fan", x0, x1, z1 - 0.25, z1 - 0.1, 0.3);
    const w = (x1 - x0) / n; for (let i = 0; i < n; i++) { on("unit", x0 + i * w + 0.04, x0 + (i + 1) * w - 0.04, z0, z1, 1.1, 0.3); drum("fan", x0 + (i + 0.5) * w, roofY((x0 + x1) / 2) + 1.09, (z0 + z1) / 2, 0.28, 0.08); }
  }
  // skylights: eight small ones in pairs, four large in a second row (three of them dark)
  const skylight = (x, z, s, k) => { on("curb", x - s / 2, x + s / 2, z - s / 2, z + s / 2, 0.42); const y = roofY(x) + 0.42, r = s / 2 - 0.14;
    const c = [[-r, -r], [-r, r], [r, r], [r, -r]].map(([a, b]) => [x + a, y, z + b]), t = [x, y + 0.16, z]; c.forEach((p, i) => tri(k, [p, c[(i + 1) % 4], t], [[0, 0], [1, 0], [0.5, 1]])); };
  for (const z of [-9.2, -7.4, -3.4, -1.5, 2.45, 4.35, 8.4, 10.2]) skylight(2.1, z, 1.3, "dome");
  [[-6.9, "dome"], [-4.1, "hatch"], [4.0, "hatch"], [6.8, "hatch"]].forEach(([z, k]) => skylight(10.0, z, 1.85, k));
  // the unit by Canal St, its ducts, and the wide low platform by the south wall
  on("fan", 12.4, 15.5, -9.1, -8.9, 0.6); on("fan", 12.4, 15.5, -5.6, -5.4, 0.6); on("unit", 12.7, 15.3, -9.0, -6.9, 3.1, 0.55); on("unit", 12.5, 15.2, -6.85, -5.3, 2.0, 0.55);
  fans(12.8, 15.2, -8.9, -7.0, 2, 1, roofY(14) + 3.1, 0.45); on("duct", 15.6, 17.0, -7.4, -6.1, 1.2); on("duct", 15.7, 16.9, -5.7, -4.3, 0.9);
  on("curb", 10.3, 13.7, 8.4, 12.0, 0.4);
  // vents and pipes
  for (const [x, z, h] of [[-10.5, -0.2, 0.5], [6.1, -8.2, 0.5], [3.4, -10.1, 0.6], [14.7, -2.5, 0.45], [13.1, 0.4, 0.6], [18.4, 4.6, 0.8], [18.9, 9.1, 0.6], [-19.3, -4.9, 0.35], [-20, 6e-1, 0.3]]) {
    drum("duct", x, roofY(x) - 0.1, z, 0.14, h + 0.1, 10); drum("fan", x, roofY(x) + h, z, 0.22, 0.1, 10); }
  on("hatch", -23.2, -22.2, -7.0, -6.0, 0.3);
  // the billboard's steel frame, without a panel: posts behind the Canal St parapet, back braces, long beams
  const bar = (k, a, b, t) => {                                       // a square bar between two points
    const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize());
    add(k, new THREE.BoxGeometry(t, L, t), (x, y, z) => { const v = new THREE.Vector3(x, y + L / 2, z).applyQuaternion(q).add(A); return [v.x, v.y, v.z]; });
  };
  for (const z of [-5.5, -2.55, 0.35, 3.25, 6.1]) {
    const y = roofY(19); bar("rust", [20.6, y - 0.1, z], [20.6, 16.9, z], 0.2); bar("rust", [17.7, y - 0.1, z], [20.5, 16.2, z], 0.13); bar("rust", [17.7, y + 0.25, z], [20.5, y + 0.25, z], 0.13);
  }
  for (const y of [13.5, 15.2, 16.75]) box("rust", PLAN, 20.72, 20.86, y - 0.09, y + 0.09, -5.9, 6.5);
  box("rust", PLAN, 17.62, 17.78, roofY(19) + 0.33, roofY(19) + 0.5, -5.7, 6.3);

  // ======== sidewalks and street trees ========
  const slab = (k, pts, y0, y1) => {
    const n = pts.length; for (let i = 1; i < n - 1; i++) { const t = [pts[0], pts[i + 1], pts[i]]; tri(k, t.map(([x, z]) => [x, y1, z]), t); }
    pts.forEach((p, i) => { const q = pts[(i + 1) % n]; quad(k, [q[0], y0, q[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], 1, y1 - y0); });
  };
  const W = 3.4, strip = (f, u0, u1, d0, d1) => [[u0, d1], [u0, d0], [u1, d0], [u1, d1]].map(([u, d]) => { const p = f.at(u, 0, d); return [p[0], p[2]]; });
  slab("walk", strip(east, 0, east.len, 0.0, 5.2), -0.03, 0.02); slab("walk", strip(cut, 2.5, cut.len, 0.0, W), -0.03, 0.02);
  for (let u = 1.5; u < east.len; u += 1.5) slab("joint", strip(east, u - 0.02, u + 0.02, 0.2, 5.1), 0, 0.075);
  for (let u = 4; u < cut.len; u += 1.5) slab("joint", strip(cut, u - 0.02, u + 0.02, 0.2, W - 0.1), 0, 0.075);
  const tree = (x, z, h, r) => {
    drum("soil", x, 0, z, 0.62, 0.1, 12); add("trunk", new THREE.CylinderGeometry(0.06, 0.1, h * 0.75, 7), (a, b, c) => [x + a, b + h * 0.375, z + c]);
    for (let i = 0; i < 9; i++) {
      const t = i * 2.4, q = i ? r * 0.46 : 0, s = r * (i ? 0.42 + rnd() * 0.1 : 0.62), y = i ? h * (0.58 + 0.34 * rnd()) : h * 0.74, k = i % 3 ? "leaf" : "leaf2";
      add(k, new THREE.IcosahedronGeometry(s, 1), (a, b, c) => { const w = 1 + 0.16 * Math.sin(a * 9 + i) * Math.cos(c * 8 + b * 5); return [x + Math.cos(t) * q + a * w, y + b * w * 0.85, z + Math.sin(t) * q + c * w]; });
    }
  };
  tree(25.9, 4.9, 6.6, 2.2); tree(25.8, -9.9, 3.6, 0.9); tree(-19.4, 8.0, 5.4, 1.5);

  // ======== one mesh per material ========
  for (const [k, b] of Object.entries(buf)) {
    if (!b.p.length) continue;
    const G = new THREE.BufferGeometry();
    G.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    const m = new THREE.Mesh(G, M[k]); m.name = "222-n-canal-" + k; m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}
