/*
 * South Works, the Calumet River and South Lake Shore Drive, for the closing aerial (film time 3:26 on).
 * Data: assets/southworks-data.js (tools/build-southworks.py): OpenStreetMap's outlines; the ground's make-up, the bushes, the trailers
 * and the steel are measured on the Cook County 2025 aerial. Heights: Cook County LiDAR 2022, but the ground here is flat (y = 0) and
 * the water is at the film's level, 1.6 m down (really about 2.4).
 *
 *   SW_COAST               the lake's edge with the river, its basin and slips let into it, for scene.js's ground
 *   SW_HOLES               holes in the ground: the pond on the east bank, the two basins at the North Slip's west end
 *   swArea(a), swTakes(b)  areas and buildings of data.js that this file draws in their place
 *   swWater(x, z)          true on the river, its basin and slips
 *   buildSouthWorks(...)   -> { at(t) } moves the cars on the Drive; t in film seconds
 *
 * ASSUMED: the height the lift bridge's span is parked at, the bridges' details, the spacing of the Drive's trees and lamps, the cars, the
 * barges' heights and the breakwater between OpenStreetMap's two pieces of it.
 */
import DATA from "./southworks-data.js";
import { quantumParkSouthWorksSite } from "../model-library/quantum-park-south-works/quantum-park-south-works.js";
import { advocateSouthWorksHospitalSite } from "../model-library/advocate-south-works-hospital/advocate-south-works-hospital.js";
import { steelworkersParkOreWallsSite } from "../model-library/steelworkers-park-ore-walls/steelworkers-park-ore-walls.js";

const two = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
const inRing = (x, z, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };
export const SW_COAST = two(DATA.coast), SW_HOLES = DATA.holes.map(two);
const TANKS = new Map([[211362717, [12.5, 0xb39a70]], [211362718, [10.6, 0x6a5d52]]]);   // the two storage domes (LiDAR; the aerial's colours)
const SHEDS = new Map([[211364002, 9.9], [211447632, 8.7], [218238457, 16.9], [1193246008, 7], [1193246009, 7], [1193246010, 6], [1547802857, 8], [1547802858, 8], [1547802859, 7], [211351715, 7.2], [211351716, 9.5], [1547802856, 5], [211395754, 8], [211362703, 8.7], [211351711, 5.8], [211364011, 5.5]]);   // plain metal sheds: their heights by the LiDAR for all but the small ones
const RIVER = SW_COAST.slice(DATA.river[0], DATA.river[1] + 1);
export const swWater = (x, z) => z > 14400 && z < 16240 && inRing(x, z, RIVER);                                          // in the river, its basin or a slip: no trees there
export const swTakes = (b) => TANKS.has(b.id) || SHEDS.has(b.id);
export const swArea = (a) => a.n === "Steelworkers Park" || a.k === "water" && a.p[0] > 6600 && a.p[0] < 6700 && a.p[1] > 13600 && a.p[1] < 13750;
const WATER = -1.6;

export function buildSouthWorks({ THREE, scene, D, S, lit, batch, add, ribbon, hash, mix, sections }) {
  const [X0, Z0, CELL, GW, GH] = DATA.box, origin = D.origin, sites = [quantumParkSouthWorksSite(origin), advocateSouthWorksHospitalSite(origin), steelworkersParkOreWallsSite(origin)];
  const instanced = (geometry, material, list, put, cast = false) => {     // put(o, item, i) sets the dummy, and may return a colour
    const m = new THREE.InstancedMesh(geometry, material, list.length), o = new THREE.Object3D(), c = new THREE.Color();
    list.forEach((v, i) => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); const k = put(o, v, i); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (k !== undefined) m.setColorAt(i, typeof k === "number" ? c.set(k) : c.copy(k)); });
    for (const q of sections(THREE, m)) { q.castShadow = cast; q.receiveShadow = true; scene.add(q); }
  };

  /* ---- the ground: a picture 1.33 m a pixel, painted from the measured cells, their edges roughened ---- */
  {
    const C = { a: 0x8a8a63, b: 0x71804f, c: 0xa89f7c, d: 0xa9a396, e: 0xbbb09b, f: 0xcfc8ba, g: 0x5d6d42, h: 0xac917c, i: 0x8b8781, j: 0x98966e, l: 0x6f9250 };
    const N = 3, W = GW * N, H = GH * N, kinds = new Uint8Array(GW * GH), keys = Object.keys(C), rgb = keys.map((k) => { const c = C[k]; return [c >> 16, c >> 8 & 255, c & 255]; });
    DATA.ground.forEach((row, y) => { let x = 0; for (const [, k, n] of row.matchAll(/([a-z])(\d*)/g)) { const v = keys.indexOf(k); for (let i = +(n || 1); i > 0; i--) kinds[y * GW + x++] = v; } });
    const bare = new Uint8Array(GW * GH); for (const q of sites) { const xs = q.map((p) => p[0]), zs = q.map((p) => p[1]); for (let y = Math.max(0, Math.floor((Math.min(...zs) - Z0) / CELL)); y <= Math.min(GH - 1, (Math.max(...zs) - Z0) / CELL); y++) for (let x = Math.max(0, Math.floor((Math.min(...xs) - X0) / CELL)); x <= Math.min(GW - 1, (Math.max(...xs) - X0) / CELL); x++) if (inRing(X0 + (x + 0.5) * CELL, Z0 + (y + 0.5) * CELL, q)) bare[y * GW + x] = 1; }   // the library models bring their own
    const px = new Uint8Array(W * H * 4), rnd = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const fx = Math.min(Math.max((x + 0.5) / N - 0.5 + (rnd(x, y) - 0.5) * 0.7, 0), GW - 1.001), fy = Math.min(Math.max((y + 0.5) / N - 0.5 + (rnd(y, x + 9173) - 0.5) * 0.7, 0), GH - 1.001), i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, at = j * GW + i, o = (y * W + x) * 4, l = 0.93 + 0.14 * rnd(x + 77, y + 31);
      const A = rgb[kinds[at]], B = rgb[kinds[at + 1]], E = rgb[kinds[at + GW]], F = rgb[kinds[at + GW + 1]];
      for (let k = 0; k < 3; k++) px[o + k] = Math.min(255, ((A[k] * (1 - u) + B[k] * u) * (1 - v) + (E[k] * (1 - u) + F[k] * u) * v) * l);
      px[o + 3] = bare[Math.min(GH - 1, Math.floor(y / N)) * GW + Math.min(GW - 1, Math.floor(x / N))] ? 0 : 255;
    }
    const t = new THREE.DataTexture(px, W, H); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
    const m = S.grain(new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, roughness: 1 }), "ground");
    for (const land of DATA.lands.map(two)) {
      const sh = new THREE.Shape(land.map(([x, z]) => new THREE.Vector2(x, -z))); for (const h of SW_HOLES) if (inRing(h[0][0], h[0][1], land)) sh.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z))));
      const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); g.translate(0, 0.02, 0);
      const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - X0) / (GW * CELL), (p.getZ(i) - Z0) / (GH * CELL));
      const q = new THREE.Mesh(g, m); q.receiveShadow = true; scene.add(q);
    }
  }

  /* ---- where the land meets the water: dock walls along the river and the slips, rubble along the lake ---- */
  const con = batch(400), dirt = batch(400), rocks = [];
  const out = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };   // toward the water: the shore runs with it on the left
  const wall = (a, b, i) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.3) return; const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l;
    con.paint(hash(Math.floor(i / 6) * 3.7) < 0.55 ? 0x7a6353 : 0x9b9488, 0.9 + 0.2 * hash(i * 1.9)); con.quad([a[0], 0.03, a[1]], [b[0], 0.03, b[1]], [b[0], WATER - 0.4, b[1]], [a[0], WATER - 0.4, a[1]]);
    con.paint(0xbcb5a6); con.box((a[0] + b[0]) / 2, 0.17, (a[1] + b[1]) / 2, l / 2, 0.17, 0.45, ux, uz, true);   // the cap
  };
  const ROCK = DATA.rock, isRock = (i) => ROCK.some(([a, b]) => i >= a && i < b);
  for (let i = ROCK[0][0]; i < ROCK[1][1]; i++) {
    const a = SW_COAST[i], b = SW_COAST[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = out(a, b); if (!isRock(i)) { wall(a, b, i); continue; }
    if (l < 0.3) continue; const m = SW_COAST[i + 2] ? out(b, SW_COAST[i + 2]) : n, k = i > ROCK[0][0] && Math.hypot(a[0] - SW_COAST[i - 1][0], a[1] - SW_COAST[i - 1][1]) > 0.3 ? out(SW_COAST[i - 1], a) : n, P = (p, q, w, y) => { const x = n[0] + q[0], z = n[1] + q[1], h = Math.hypot(x, z) || 1; return [p[0] + x / h * w, y, p[1] + z / h * w]; };
    dirt.paint(0x8d877c, 0.92 + 0.16 * hash(i)); dirt.quad(P(a, k, 0, 0.03), P(b, m, 0, 0.03), P(b, m, 6, WATER - 0.5), P(a, k, 6, WATER - 0.5));
    for (let s = 2 * hash(i * 7.1); s < l; s += 3.6) for (const w of [1.2, 4.2]) { const h = hash(i * 13.7 + s * 3.1 + w); rocks.push([mix(a[0], b[0], s / l) + n[0] * (w + 1.6 * (h - 0.5)), -0.1 - w * 0.27, mix(a[1], b[1], s / l) + n[1] * (w + 1.6 * (h - 0.5)), h]); }
  }
  for (const h of SW_HOLES) h.forEach((a, i) => { const b = h[(i + 1) % h.length]; wall(a, b, i); });
  { // the breakwater off 85th St: OpenStreetMap's two pieces, joined up as in the aerial
    const q = [[7474, 13611], [7560, 13615], [7650, 13616], [7805, 13615], [8300, 13606], [8673, 13598]];
    for (let i = 0; i + 1 < q.length; i++) {
      const a = q[i], b = q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = out(a, b), P = (p, w, y) => [p[0] + n[0] * w, y, p[1] + n[1] * w];
      dirt.paint(0x9d9485); dirt.quad(P(a, -2.4, 1.1), P(b, -2.4, 1.1), P(b, 2.4, 1.1), P(a, 2.4, 1.1)); dirt.quad(P(a, 2.4, 1.1), P(b, 2.4, 1.1), P(b, 8, WATER - 0.4), P(a, 8, WATER - 0.4)); dirt.quad(P(a, -8, WATER - 0.4), P(b, -8, WATER - 0.4), P(b, -2.4, 1.1), P(a, -2.4, 1.1));
      for (let s = 1; s < l; s += 5) for (const w of [-4, 0.6, 4.3]) { const h = hash(s * 1.7 + w * 5 + i * 31); rocks.push([mix(a[0], b[0], s / l) + n[0] * w + 2 * h, w > 3 || w < -3 ? 0.1 : 1.1, mix(a[1], b[1], s / l) + n[1] * w, h]); }
    }
  }
  const TONE = [0x8f887c, 0xa39b8d, 0x7a746a, 0xb0a798];
  instanced(new THREE.OctahedronGeometry(1), new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), rocks, (o, [x, y, z, h]) => { o.position.set(x, y, z); o.rotation.set(h * 9, h * 23, h * 5); o.scale.set(1 + 0.8 * h, 0.7 + 0.5 * hash(h * 91), 0.9 + 0.6 * hash(h * 57)); return TONE[Math.floor(h * 4)]; });

  /* ---- dirt tracks, sidings and parking bays ---- */
  const strip = batch(400);
  for (const q of DATA.tracks.map(two)) if (!sites.some((s) => inRing(...q[q.length >> 1], s))) { strip.paint(0xbdb29c, 0.95 + 0.08 * hash(q[0][0])); ribbon(strip, q, 1.9, 1.9, 0.036); }
  for (const q of DATA.rails.map(two)) { strip.paint(0x958876); ribbon(strip, q, 1.7, 1.7, 0.038); strip.paint(0x6e5b4d); for (const s of [-0.75, 0.75]) ribbon(strip, q, 0.13 - s, 0.13 + s, 0.17); }
  add(dirt.meshes(lit({}, "ground"))); add(strip.meshes(lit({}, "ground")));
  { const b = batch(400); for (const q of DATA.bays.map(two)) { b.paint(0x86847f); const V = q.map(([x, z]) => new THREE.Vector2(x, z)); for (const f of THREE.ShapeUtils.triangulateShape(V, [])) { const [A, B, c] = f.map((i) => [q[i][0], 0.036, q[i][1]]); b.tri(...((B[0] - A[0]) * (c[2] - A[2]) - (B[2] - A[2]) * (c[0] - A[0]) < 0 ? [A, B, c] : [A, c, B]), [0, 1, 0]); } } add(b.meshes(lit({}, "asphalt"))); }

  /* ---- the yards: sheds, domes, trailers, stacks of steel, piles, barges ---- */
  const shed = batch(400), roof = batch(400);
  for (const b of D.buildings) {
    if (!swTakes(b)) continue; const q = two(b.p), cx = q.reduce((s, p) => s + p[0], 0) / q.length, cz = q.reduce((s, p) => s + p[1], 0) / q.length;
    if (TANKS.has(b.id)) {
      const [h, c] = TANKS.get(b.id), r = Math.sqrt(b.a / Math.PI), n = 28, P = (k, w, y) => [cx + Math.cos(k / n * 2 * Math.PI) * w, y, cz + Math.sin(k / n * 2 * Math.PI) * w], prof = [[r, 0], [r, 3.2], ...[1, 2, 3, 4].map((i) => { const a = i / 5 * Math.PI / 2; return [r * Math.cos(a), 3.2 + (h - 3.2) * Math.sin(a)]; }), [r * 0.12, h]];
      for (let i = 0; i + 1 < prof.length; i++) for (let k = 0; k < n; k++) { shed.paint(i ? c : 0xaba596, 0.95 + 0.07 * (k % 2)); shed.quad(P(k + 1, prof[i][0], prof[i][1]), P(k, prof[i][0], prof[i][1]), P(k, prof[i + 1][0], prof[i + 1][1]), P(k + 1, prof[i + 1][0], prof[i + 1][1])); }
      shed.paint(0xd9d6cd); shed.box(cx, h + 0.5, cz, 1.9, 0.7, 1.9); continue;
    }
    const h = SHEDS.get(b.id); let area = 0; q.forEach((p, i) => { const n = q[(i + 1) % q.length]; area += p[0] * n[1] - n[0] * p[1]; });
    q.forEach((p, i) => { const n = q[(i + 1) % q.length], a = area > 0 ? n : p, c = area > 0 ? p : n; for (const [y0, y1, k] of [[0, 1.4, 0x9a9c9b], [1.4, h, 0xd6d7d3]]) { shed.paint(k, 0.97 + 0.05 * hash(b.id % 97 + i)); shed.quad([a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [a[0], y1, a[1]]); }
      const l = Math.hypot(n[0] - p[0], n[1] - p[1]), ux = (n[0] - p[0]) / l, uz = (n[1] - p[1]) / l; shed.paint(0xb9bbb8); shed.box((n[0] + p[0]) / 2, h + 0.1, (n[1] + p[1]) / 2, l / 2 + 0.2, 0.22, 0.2, ux, uz);   // the eaves
      if (l > 30) for (let s = 12; s < l - 8; s += 22) { shed.paint(0x6f7674); const o = area > 0 ? 1 : -1; shed.box(p[0] + ux * s + uz * 0.05 * o, 2.3, p[1] + uz * s - ux * 0.05 * o, 2.2, 2.3, 0.08, ux, uz); } });   // loading doors
    roof.paint(0xe9e8e3, 0.97 + 0.04 * hash(b.id % 89)); const V = q.map(([x, z]) => new THREE.Vector2(x, z)); for (const f of THREE.ShapeUtils.triangulateShape(V, [])) { const [A, B, c] = f.map((i) => [q[i][0], h, q[i][1]]); roof.tri(...((B[0] - A[0]) * (c[2] - A[2]) - (B[2] - A[2]) * (c[0] - A[0]) < 0 ? [A, B, c] : [A, c, B]), [0, 1, 0]); }
  }
  const heap = (x, z, r, h, c) => { const n = 12, P = (k, w, y) => [x + Math.cos(k / n * 6.2832) * w, y, z + Math.sin(k / n * 6.2832) * w]; for (let k = 0; k < n; k++) { dirtHeaps.paint(c, 0.9 + 0.2 * hash(k + x)); dirtHeaps.quad(P(k + 1, r, 0), P(k, r, 0), P(k, r * 0.5, h * 0.75), P(k + 1, r * 0.5, h * 0.75)); dirtHeaps.tri(P(k + 1, r * 0.5, h * 0.75), P(k, r * 0.5, h * 0.75), [x, h, z]); } };
  const dirtHeaps = batch(400); heap(7187, 14919, 12, 4.5, 0x6b5239); heap(7201, 14945, 16, 5.5, 0x6b5239); heap(7514, 14886, 13, 4, 0x6b5239);
  for (let i = 0; i < 5; i++) heap(7264 + i * 5.6, 14812 + i * 13.5, 15, 6, 0xdedcd6);     // the long white pile on the quay
  add(dirtHeaps.meshes(lit({}, "ground")), true);
  for (const [x, z, a, l, w, h, c] of [[6835, 14739, 1.28, 62, 11, 2.6, 0xc9ccc9], [6796, 14706, 1.28, 31, 8, 2.8, 0xc2c0b8], [6795, 14606, 1.3, 23, 5.5, 2.2, 0x8d7f70], [6786, 14812, 1.3, 18, 6, 2, 0x9a7a62], [6986, 14897, -0.52, 44, 8, 2.4, 0x8a7b6c], [6789, 15006, -0.47, 31, 11, 2.2, 0xa49c8f], [6867, 14966, -0.47, 24, 6, 2, 0x7c7268], [6595, 15135, -0.58, 26, 6.5, 2.6, 0xd2d0c8]]) {   // moored in the aerial
    const ux = Math.cos(a), uz = Math.sin(a); shed.paint(0x4b4440); shed.box(x, WATER + h / 2 - 0.2, z, l, h / 2 + 0.2, w, ux, uz); shed.paint(c); shed.box(x, WATER + h + 0.35, z, l - 1.2, 0.35, w - 1.1, ux, uz);
  }
  const three = (a) => { const o = []; for (let i = 0; i < a.length; i += 3) o.push(a.slice(i, i + 3)); return o; }, part = (list) => { const b = batch(Infinity); for (const [c, ...v] of list) { b.paint(c); b.box(...v); } return b.meshes(null)[0].geometry; };
  instanced(part([[0xffffff, 0, 2.55, 0, 6.1, 1.4, 1.28], [0x2a2a2a, -3.6, 0.55, 0, 1.9, 0.55, 1.1]]), lit({ roughness: 0.7 }), three(DATA.trailers), (o, [x, z, a]) => { o.position.set(x, 0.03, z); o.rotation.y = -a; return hash(x * 3 + z) < 0.86 ? 0xe6e6e2 : 0xb8bfc4; }, true);
  instanced(part([[0xffffff, 0, 0.65, 0, 4.7, 0.65, 1.15]]), lit(), three(DATA.steel), (o, [x, z, a]) => { o.position.set(x, 0.03, z); o.rotation.y = -a; o.scale.y = 0.7 + 0.8 * hash(x + z * 3); return [0x6b4a37, 0x7a5540, 0x5e4a40, 0x82634c][Math.floor(hash(x * 1.3 + z) * 4)]; }, true);

  // the yard west of the basin: a bin, a pallet stack or a truck wherever the aerial shows something standing (what each one is, is assumed)
  instanced(part([[0xffffff, 0, 1, 0, 2.6, 1, 1.25]]), lit(), three(DATA.yard), (o, [x, z, a]) => { const h = hash(x * 1.7 + z * 2.3); o.position.set(x, 0.03, z); o.rotation.y = -a; o.scale.set(0.8 + 0.5 * h, 0.6 + 0.9 * hash(h * 13), 1); return [0x8d867b, 0x6f6a62, 0xa59a88, 0x7d5b45, 0x4f6572, 0xb7b2a6][Math.floor(hash(h * 41) * 6)]; }, true);

  /* ---- bridges: 92nd St and 95th St (flat, a pair of leaves), and the old railroad lift bridge with its span up ---- */
  const steel = batch(400);
  for (const [a, b, w] of [[[6483, 15135], [6543, 15177], 8], [[6345, 15672], [6414, 15673], 11]]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, P = (s, o, y) => [a[0] + ux * s - uz * o, y, a[1] + uz * s + ux * o];
    steel.paint(0x5d5a58); const m = P(l / 2, 0, 0); steel.box(m[0], -0.62, m[2], l / 2, 0.6, w, ux, uz, true); steel.paint(0x6f6c69); steel.box(m[0], 0.05, m[2], l / 2, 0.045, w - 0.2, ux, uz);   // girders under an open grating
    for (const o of [-w + 0.3, w - 0.3]) { steel.paint(0x7c4a3a); const c = P(l / 2, o, 0); steel.box(c[0], 1.1, c[2], l / 2, 0.12, 0.16, ux, uz, true); for (let s = 0; s <= l + 0.1; s += l / 12) steel.rod(P(s, o, 0), P(s, o, 1.1), 0.1); }
    for (const [s, o] of [[-3, -w - 3], [l + 3, w + 3]]) { const c = P(s, o, 0); steel.paint(0xb79a7c); steel.box(c[0], 3.4, c[2], 2.4, 3.4, 2.4, ux, uz); steel.paint(0x5b5f5f); steel.box(c[0], 7, c[2], 2.9, 0.3, 2.9, ux, uz, true); }   // the tenders' houses
  }
  {
    const a = [6660, 14981], b = [6697, 15060], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, w = 5, P = (s, o, y) => [a[0] + ux * s - uz * o, y, a[1] + uz * s + ux * o], R = (p, q, r) => steel.rod(p, q, r), UP = 32, TOP = 43.5, H = 49;
    steel.paint(0x3b3634);
    for (const [s, d] of [[0, -9], [l, 9]]) {                      // a tower at each end, 49 m tall (LiDAR), leaning legs behind
      for (const o of [-w, w]) { R(P(s, o, WATER), P(s, o, H), 0.55); R(P(s + d, o, 0), P(s, o, H - 3), 0.45); for (let y = 0, k = 0; y < H - 8; y += 8, k++) { const f = (v) => d * (1 - v / (H - 3)); R(P(s, o, y + 8), P(s + f(y + 8), o, y + 8), 0.22); R(P(s, o, y), P(s + f(y + 8), o, y + 8), 0.2); } }
      for (let y = 8; y <= H; y += 8.2) { R(P(s, -w, y), P(s, w, y), 0.25); if (y + 8 < H) R(P(s, -w, y), P(s, w, y + 8.2), 0.18); }
      const c = P(s, 0, 0); steel.box(c[0], H + 0.6, c[2], 2.2, 0.9, w + 1, ux, uz, true); steel.box(P(s + d * 0.12, 0, 0)[0], 12, P(s + d * 0.12, 0, 0)[2], 0.8, 3.4, w - 0.8, ux, uz, true);   // sheaves; the counterweight, down while the span is up
      steel.paint(0x9b9488); for (const o of [-w - 1, w + 1]) { const q = P(s, o, 0); steel.box(q[0], -0.4, q[2], 3, 1.6, 3, ux, uz); } steel.paint(0x3b3634);
    }
    const n = 10; for (const o of [-w + 0.5, w - 0.5]) { R(P(1, o, UP), P(l - 1, o, UP), 0.42); R(P(l / n, o, TOP), P(l - l / n, o, TOP), 0.42); for (let k = 0; k < n; k++) { const s = k * l / n, e = s + l / n; if (k) R(P(s, o, UP), P(s, o, TOP), 0.24); k < n / 2 ? R(P(Math.max(s, 1), o, k ? TOP : UP), P(e, o, k ? UP : TOP), 0.27) : R(P(s, o, k === n - 1 ? TOP : UP), P(Math.min(e, l - 1), o, k === n - 1 ? UP : TOP), 0.27); } }
    for (let k = 1; k < n; k++) R(P(k * l / n, -w + 0.5, TOP), P(k * l / n, w - 0.5, TOP), 0.2); const c = P(l / 2, 0, 0); steel.box(c[0], UP, c[2], l / 2 - 1, 0.35, w - 0.6, ux, uz, true);
  }
  add(con.meshes(lit({}, "concrete"))); add(shed.meshes(lit({ side: THREE.DoubleSide })), true); add(roof.meshes(lit())); add(steel.meshes(lit({ roughness: 0.8 })), true);

  /* ---- South Lake Shore Drive and Harbor Ave: a planted median, lane lines, stop bars, trees each side, lamps ---- */
  const width = (n) => ({ 2: 9, 3: 12.3, 4: 15.6 })[n] ?? 9, mark = batch(400), med = batch(400), curb = batch(400), lamp = batch(400), trees = [], ROADS = [DATA.sb, DATA.nb].map((q) => q.map((p, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x: p[0], z: p[1], n: p[2], near: p[3], ux: (b[0] - a[0]) / l, uz: (b[1] - a[1]) / l }; }));
  const BUFFERED = 14025;                                                                                         // 87th St
  const beside = (p, o) => [p.x - p.uz * o, p.z + p.ux * o];                                                      // o metres to the right
  for (const q of ROADS) for (let i = 0; i + 1 < q.length; i++) {
    const p = q[i], e = q[i + 1], w = width(p.n), line = (o, r, from = 0, to = 1) => { const f = (k) => { const a = beside(p, o), b = beside(e, o); return [mix(a[0], b[0], k), mix(a[1], b[1], k)]; }; ribbon(mark, [f(from), f(to)], r, r, 0.078); };
    if (p.near !== e.near) {                                     // a crosswalk where the junction begins or ends
      const c = p.near ? p : e; mark.paint(0xe9e7e0); for (let s = -w / 2 + 0.9; s < w / 2 - 0.5; s += 1.5) { const [x, z] = beside(c, s); ribbon(mark, [[x - c.ux * 1.6, z - c.uz * 1.6], [x + c.ux * 1.6, z + c.uz * 1.6]], 0.35, 0.35, 0.1); }
    }
    if (p.near || e.near) { if (!p.near) { mark.paint(0xe9e7e0); const a = beside(p, -w / 2 + 0.4), b = beside(p, w / 2 - 0.4); ribbon(mark, [a, b], 0.35, 0.35, 0.084); } continue; }
    const bike = w / 2 - 2.15, lane = (w - 2.15 - 0.3) / p.n;                                                     // the bike lane by the curb (OpenStreetMap, 2025 aerial); the lanes share the rest
    mark.paint(0xe9e7e0); if (p.n === e.n) for (let k = 1; k < p.n; k++) if (i % 2 === 0 || k === 1 && p.n > 2) line(-w / 2 + 0.3 + k * lane, 0.12, 0, k === 1 && p.n > 2 ? 1 : 0.75);   // dashed between lanes, solid beside a turn lane
    line(bike, 0.15); if (p.z < BUFFERED) { line(bike + 0.65, 0.12); if (i % 2) { const a = beside(p, bike), b = beside(e, bike + 0.65); ribbon(mark, [a, b], 0.07, 0.07, 0.078); } }   // north of 87th St, a striped buffer
    if (i % 12 === 6) { const c = beside(p, bike + (p.z < BUFFERED ? 1.35 : 1.05)), at = (f, s) => [c[0] + p.ux * f - p.uz * s, c[1] + p.uz * f + p.ux * s]; ribbon(mark, [at(0, 0), at(1.5, 0)], 0.09, 0.09, 0.084); ribbon(mark, [at(1.4, -0.4), at(2, 0), at(1.4, 0.4)], 0.09, 0.09, 0.084); ribbon(mark, [at(-1.6, -0.35), at(-1.6, 0.35)], 0.5, 0.5, 0.084); }   // its arrow, and a block for the bike symbol mark.paint(0xd9b64a); line(-w / 2 + 0.35, 0.1);
    if (i % 3 === 0) { const h = hash(p.x * 1.3 + p.z), [x, z] = beside(p, w / 2 + 5.4 + 1.2 * h); if (!swNear(x, z)) trees.push({ x, z, h: 6.5 + 3 * h, r: 2.1 + 0.9 * hash(h * 71), c: hash(x + z * 1.7) }); }
  }
  function swNear(x, z) { return sites.some((s) => inRing(x, z, s)); }
  for (const m of DATA.medians) {
    const q = []; for (let i = 0; i < m.length; i += 4) q.push(m.slice(i, i + 4));
    q.forEach((p, i) => {
      const e = q[i + 1], wide = Math.hypot(p[2] - p[0], p[3] - p[1]);
      if (e) { med.paint(0x7f9a55, 0.94 + 0.12 * hash(p[0])); med.quad([p[0], 0.2, p[1]], [e[0], 0.2, e[1]], [e[2], 0.2, e[3]], [p[2], 0.2, p[3]]); curb.paint(0xc4beb0); for (const k of [0, 2]) { const l = Math.hypot(e[k] - p[k], e[k + 1] - p[k + 1]); if (l > 0.2) curb.box((p[k] + e[k]) / 2, 0.13, (p[k + 1] + e[k + 1]) / 2, l / 2 + 0.05, 0.13, 0.2, (e[k] - p[k]) / l, (e[k + 1] - p[k + 1]) / l); } }
      const x = (p[0] + p[2]) / 2, z = (p[1] + p[3]) / 2, h = hash(x * 2.1 + z);
      if (i % 2 === 1 && wide > 2) trees.push({ x, z, h: 6 + 2.5 * h, r: 1.9 + 0.7 * hash(h * 37), c: hash(x * 1.7 + z) });
      if (i % 8 === 4) { const vx = (p[2] - p[0]) / wide, vz = (p[3] - p[1]) / wide; lamp.paint(0x4d5355); lamp.rod([x, 0.2, z], [x, 9.6, z], 0.11); lamp.rod([x - vx * 2.6, 9.7, z - vz * 2.6], [x + vx * 2.6, 9.7, z + vz * 2.6], 0.07); lamp.paint(0xd7dadb); for (const s of [-2.6, 2.6]) lamp.box(x + vx * s, 9.65, z + vz * s, 0.45, 0.07, 0.17, vx, vz); }
    });
  }
  for (const q of [[med, "grass"], [curb, "concrete"], [mark], [lamp]]) add(q[0].meshes(lit({}, q[1])), q[0] === lamp);

  /* ---- leaves: the film's own trees nearby, plainer ones far off, and the bushes of the open land ---- */
  const close = trees.filter((t) => t.z > 14420), away = trees.filter((t) => t.z <= 14420);
  if (close.length) for (const m of S.leafyTrees(close, true)) for (const q of sections(THREE, m)) { q.castShadow = true; scene.add(q); }
  const leaf = new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), ball = new THREE.IcosahedronGeometry(1, 0), GREEN = [0x64813f, 0x587539, 0x758f4b, 0x6b7c45];
  instanced(ball, leaf, away.flatMap((t) => [[t.x, t.h * 0.58, t.z, t.r, t.h * 0.36, t.c], [t.x + t.r * 0.4, t.h * 0.72, t.z - t.r * 0.3, t.r * 0.7, t.h * 0.27, t.c]]), (o, [x, y, z, r, h, c]) => { o.position.set(x, y, z); o.rotation.y = c * 40; o.scale.set(r, h, r); return GREEN[Math.floor(c * 4)]; }, true);
  const bushes = three(DATA.bush).filter(([x, z]) => !swNear(x, z));
  instanced(ball, leaf, bushes, (o, [x, z, k]) => { const h = hash(x * 1.9 + z), r = 1.1 + 0.13 * k + 0.6 * h; o.position.set(x, r * 0.45, z); o.rotation.set(h * 3, h * 50, 0); o.scale.set(r * (1 + 0.4 * hash(h * 9)), r * (0.75 + 0.4 * hash(h * 17)), r); return GREEN[Math.floor(hash(h * 29) * 4)]; }, true);

  /* ---- cars on the Drive: each at a steady speed along its own lane, its place set by the film's time alone ---- */
  const KIND = part([[0xffffff, 0, 0.62, 0, 2.25, 0.4, 0.9], [0x22282c, -0.15, 1.2, 0, 1.25, 0.3, 0.78]]), cars = [], PAINTS = [0xe9e9e7, 0xd2d4d5, 0xa9adb0, 0x4a4e52, 0x17191b, 0x7a1719, 0x2c5a86, 0xe9e9e7];
  ROADS.forEach((q, r) => { for (let s = 80 + 40 * r, k = 0; s < q.length * 6 - 60; k++, s += 70 + 150 * hash(k * 3.3 + r)) cars.push({ q, s, lane: hash(k * 7.7 + r) < 0.5 ? 0 : 1, v: 13 + 1.2 * hash(r), c: PAINTS[Math.floor(hash(k * 5.1 + r * 3) * 8)] }); });
  const fleet = new THREE.InstancedMesh(KIND, lit({ roughness: 0.4 }), cars.length); fleet.castShadow = true; fleet.frustumCulled = false; scene.add(fleet);
  { const c = new THREE.Color(); cars.forEach((v, i) => fleet.setColorAt(i, c.set(v.c))); }
  const T = 212, o = new THREE.Object3D();                         // where they start from is their place at this second, the middle of the shot
  const at = (t) => {
    fleet.visible = t > 190; if (!fleet.visible) return;
    cars.forEach((v, i) => {
      const u = (v.s + v.v * (t - T)) / 6, k = Math.floor(u), a = v.q[k], b = v.q[k + 1]; if (!a || !b) o.scale.setScalar(0); else {
        const f = u - k, side = (p) => beside(p, -width(p.n) / 2 + (p.n > 2 ? 3.3 : 0) + 2 + v.lane * 3.4), A = side(a), B = side(b);
        o.position.set(mix(A[0], B[0], f), 0.07, mix(A[1], B[1], f)); o.rotation.set(0, -Math.atan2(mix(a.uz, b.uz, f), mix(a.ux, b.ux, f)), 0); o.scale.setScalar(1);
      } o.updateMatrix(); fleet.setMatrixAt(i, o.matrix);
    }); fleet.instanceMatrix.needsUpdate = true;
  };
  at(0);
  return { at, counts: { trees: trees.length, close: close.length, bushes: bushes.length, rocks: rocks.length, cars: cars.length } };
}
