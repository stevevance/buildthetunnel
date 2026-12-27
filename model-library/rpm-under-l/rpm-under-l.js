// The trail and plazas CTA plans under its rebuilt Red and Purple Line tracks, Lawrence Ave to Ardmore Ave: ten blocks, about 2 km,
// with the line itself in the four gaps between the stations. Together with rpm-lawrence, rpm-argyle, rpm-berwyn and
// rpm-bryn-mawr (built with ground false, their default) it makes the whole corridor, each piece drawn once.
//
// STATUS: CTA's published design, not a record of what is built. Construction is under way (December 2026) and no source says
// which parts are finished. Sources, the table of blocks and every assumption: rpm-under-l.md.
//
// Built on ../rpm-kit/rpm-kit.js, in its frames: x north along the line, z east of the axis, y = 0 the street, metres. The ground is in
//   rpm-under-l-plan.js, made by refs/make-plan.py: polygons read off the report's plans, fitted to the kit's piers, cut so that none overlap.
// AS DESIGNED (final report, November 2025): the trail 10 ft wide, planter curbs 6 in, pole lights 8 ft high, plant heights and spacing.
// SCALED off the plans (about 0.5 m, plus the piers' 3.5 to 5): every outline and position. Areas come within 8% of the report's.
// ASSUMED: surface heights, fence heights, what the trucks, tents, tables, cars and play equipment look like in detail, people and dogs.
//
// buildRpmUnderL({ THREE, origin, parking = true (stalls, their stops and cars; false leaves plain asphalt), people = true,
//   clearances = false (true outlines the stormwater tanks and the piers' clearance circles, which nothing marks on the real ground),
//   line = true (the guideway in the gaps) })
// rpmUnderLGround({ THREE, K, id, ... }) one section's ground ("lawrence", "gap-1", "argyle", ...) in that section's frame, to hand to a station
//   builder as its ground option.
// Triangles and materials: see rpm-under-l.md.
import { rpmKit, sectionFrame, lineAt, RPM_SECTIONS, RPM_NODES, RPM_PIERS } from "../rpm-kit/rpm-kit.js";
import { PLAN, BLOCKS } from "./rpm-under-l-plan.js";

export { BLOCKS as RPM_UNDER_L_BLOCKS };
export const RPM_UNDER_L_CENTRE = [-87.65867, 41.97816];
export const RPM_UNDER_L_BBOX = [-87.65918, 41.96899, -87.65822, 41.98742];   // [west, south, east, north]
const FROM = -943, TO = 1076, HALF = 8.6;

const strip = (origin, w, from = FROM, to = TO) => {
  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180), ss = [from, ...RPM_NODES.map((n) => n[0]).filter((s) => s > from && s < to), to];
  const at = (s, z) => { const p = lineAt(s); return [(p.lon - origin[0]) * kx + z, (origin[1] - p.lat) * 111070]; };
  return [...ss.map((s) => at(s, -w)), ...ss.reverse().map((s) => at(s, w))];
};
export function rpmUnderLSite(origin = RPM_UNDER_L_CENTRE) { return strip(origin, HALF); }        // the ground between the alleys
export function rpmUnderLBuildingFootprints(origin = RPM_UNDER_L_CENTRE) {                          // no buildings of its own: the line over each gap
  return RPM_SECTIONS.filter((q) => q.model === "rpm-under-l").map((q) => { const r = strip(origin, 5, q.from + 1, q.to - 1); return [...r, r[0]].flat(); });
}

// heights above the street
const Y = { road: 0.02, alley: 0.02, shared: 0.02, paint: 0.02, asphalt: 0.1, stall: 0.1, dogpark: 0.1, yard: 0.1, stone: 0.11, trail: 0.12, walk: 0.12, kerb: 0.12, tactile: 0.12, rubber: 0.12, rubber2: 0.12, soil: 0.21, curb: 0.262 };
const TILE = { road: 6, alley: 6, shared: 2.8, asphalt: 4, stall: 4, dogpark: 4, yard: 4, stone: 2.2, trail: 3.048, walk: 1.5, kerb: 2, tactile: 0.6, rubber: 1.6, rubber2: 1.6, soil: 1.2, curb: 2, paint: 1 };

// Each station has its own sidewalk level, so the ground ramps to it (kit y; the bands and the 2.8 m match refs/make-plan.py). At Bryn
// Mawr the alleys also run down to the lower roads.
const RAMP = 2.8, BANDS = { lawrence: [[-60, -19.4, 0.12, 0.12]], argyle: [[-24.5, -2.1, 0.06, 0.06]], berwyn: [[25.4, 54.1, 0.14, 0.14]], "bryn-mawr": [[-34, -2.5, 0.12, 0.016], [169.3, 193, 0.12, 0.016]] };
const LOW = new Set(["alley", "shared"]), clamp = (v) => Math.max(0, Math.min(1, v));
function level(id, k, x, z) {
  let y = Y[k]; for (const [a, c, walk, road] of BANDS[id] || []) { const t = clamp(1 - Math.max(a - x, x - c, 0) / RAMP); if (t <= 0) continue;
    const drop = road < walk && LOW.has(k) && x < 181 ? clamp(Math.max((z - 8) / 0.9, (-11.6 - z) / 0.8)) : 0, to = walk + (road - walk) * (x < 100 && z < 0 ? 0 : drop) + (k === "curb" || k === "soil" ? Y[k] - 0.1 : 0);
    y += (to - y) * t; }
  return y;
}

const looks = new WeakMap();
function materials(THREE, K) {
  if (looks.has(K)) return looks.get(K);
  const cv = (n, draw) => { const c = document.createElement("canvas"); c.width = c.height = n; draw(c.getContext("2d"), n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const speck = (g, n, count, size, tones, k) => { for (let i = 0; i < count; i++) { g.fillStyle = tones[Math.floor(K.hash(k + i * 1.7) * tones.length)]; const r = size * (0.5 + K.hash(k + i * 2.3)); g.fillRect(K.hash(k + i * 3.1) * n, K.hash(k + i * 4.9) * n, r, r * (0.6 + 0.6 * K.hash(k + i))); } };
  const std = (name, o) => new THREE.MeshStandardMaterial({ name: "underl-" + name, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, ...o });
  const flat = (name, color, o) => std(name, { color, ...o });
  const L = {
    stone: std("crushed-stone", { map: cv(512, (g, n) => { g.fillStyle = "#b9ada0"; g.fillRect(0, 0, n, n); speck(g, n, 5200, 6, ["#cfc5ba", "#a89c90", "#c4b8ab", "#94897e", "#d9d0c5", "#b3a698"], 3); }) }),
    asphalt: std("asphalt", { map: cv(512, (g, n) => { g.fillStyle = "#3b3a3a"; g.fillRect(0, 0, n, n); speck(g, n, 4200, 3, ["#454444", "#323131", "#4c4b4a", "#3a3938"], 9); }), roughness: 0.95 }),
    road: std("road", { map: cv(512, (g, n) => { g.fillStyle = "#67686a"; g.fillRect(0, 0, n, n); speck(g, n, 3600, 4, ["#6f7072", "#606163", "#76777a", "#6a6b6d"], 21); }) }),
    trail: std("trail", { map: cv(512, (g, n) => { g.fillStyle = "#c3bfb6"; g.fillRect(0, 0, n, n); speck(g, n, 2600, 4, ["#c9c5bc", "#bcb8af", "#cdc9c1"], 33); g.fillStyle = "#a29e96"; g.fillRect(0, 0, 5, n); }) }),
    walk: std("sidewalk", { map: cv(256, (g, n) => { g.fillStyle = "#bdbbb5"; g.fillRect(0, 0, n, n); speck(g, n, 900, 3, ["#c5c3bd", "#b4b2ac"], 41); g.fillStyle = "#98968f"; g.fillRect(0, 0, 3, n); g.fillRect(0, 0, n, 3); }) }),
    shared: std("shared-alley", { map: cv(256, (g, n) => { g.fillStyle = "#636466"; g.fillRect(0, 0, n, n); g.strokeStyle = "#e3cf2e"; g.lineWidth = 34; for (const s of [-1, 1]) for (let i = -2; i < 4; i++) { g.beginPath(); g.moveTo(i * n - n, s > 0 ? -n : 2 * n); g.lineTo(i * n + 2 * n, s > 0 ? 2 * n : -n); g.stroke(); } }) }),
    rubber: std("rubber", { map: cv(256, (g, n) => { g.fillStyle = "#b9573c"; g.fillRect(0, 0, n, n); speck(g, n, 2600, 4, ["#c96a48", "#a5452f", "#d07a50", "#b04a35", "#8f4433"], 51); }) }),
    rubber2: std("rubber-dark", { map: cv(256, (g, n) => { g.fillStyle = "#93291f"; g.fillRect(0, 0, n, n); speck(g, n, 2200, 4, ["#a53327", "#80211a", "#ab4130"], 61); }) }),
    soil: std("mulch", { map: cv(256, (g, n) => { g.fillStyle = "#57432f"; g.fillRect(0, 0, n, n); speck(g, n, 1800, 9, ["#6b5239", "#46351f", "#7a6146", "#4d5a2c"], 71); }) }),
    curb: flat("curb", "#c9c5bc"), paint: flat("white-paint", "#e6e5e0"), tactile: flat("tactile", "#9c3b2d"),
    pole: flat("light-pole", "#7d7a74", { roughness: 0.6 }), lens: flat("light-lens", "#fffdf4", { emissive: 0xfff1d0, emissiveIntensity: 1.1 }), steel: flat("black-steel", "#26282a", { roughness: 0.7 }),
    timber: flat("timber", "#b08a5d"), timber2: flat("timber-light", "#caa677"),
    fence: std("fence", { alphaTest: 0.5, roughness: 0.7, map: cv(256, (g, n) => { g.clearRect(0, 0, n, n); g.fillStyle = "#7c807f"; g.fillRect(0, 0, n, n); g.globalCompositeOperation = "destination-out"; const m = 4, c = n / m;     // Omega Unik: rows of rounded holes, two corners sharp
      for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const e = (i + j) % 2, r = c * 0.36, p = c * 0.1; g.beginPath(); g.roundRect(i * c + p, j * c + p, c - 2 * p, c - 2 * p, e ? [r, 3, r, 3] : [3, r, 3, r]); g.fill(); } }) }),
    screen: flat("screen-fence", "#46494b"), blue: flat("truck-blue", "#3a6dae", { roughness: 0.5 }), red: flat("truck-red", "#c4452f", { roughness: 0.5 }), window: flat("dark-glass", "#2b3238", { roughness: 0.5 }), cream: flat("cream", "#e6dcc6"), tyre: flat("tyre", "#1f1f20"),
    tentRed: flat("tent-red", "#b3262a"), tentGreen: flat("tent-green", "#3f7d42"), tentSlate: flat("tent-slate", "#4f6675"), white: flat("car-white", "#e3e4e4", { roughness: 0.55 }), grey: flat("car-grey", "#6d6a66", { roughness: 0.55 }), yellow: flat("yellow", "#d9ad2f", { roughness: 0.6 }),
    lime: flat("play-lime", "#a5c431", { roughness: 0.6 }), plum: flat("play-plum", "#6e2f55", { roughness: 0.6 }), plant: flat("plants", "#ffffff"), dog: flat("dogs", "#ffffff"), dash: flat("clearance", "#3a53d0"), box: flat("dog-box", "#ffffff", { roughness: 0.7 }),
  };
  Object.assign(L, { alley: L.road, stall: L.asphalt, dogpark: L.asphalt, yard: L.asphalt, kerb: L.curb });
  // shapes that repeat
  const tris = (list) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(list, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array(list.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return g; };
  const blades = (n, h, spread, w, k, rise = 0.55) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + K.hash(k + i) * 0.7, q = spread * (0.45 + 0.55 * K.hash(k + i * 3)), y = h * (0.75 + 0.25 * K.hash(k + i * 5)), c = Math.cos(a), s = Math.sin(a);     // each blade bends once
      const m = [c * q * 0.38, y * rise, s * q * 0.38], e = [c * q, y, s * q], u = [-s * w, 0, c * w]; p.push(-u[0], 0, -u[2], u[0], 0, u[2], m[0] + u[0], m[1], m[2] + u[2], -u[0], 0, -u[2], m[0] + u[0], m[1], m[2] + u[2], m[0] - u[0], m[1], m[2] - u[2], m[0] - u[0], m[1], m[2] - u[2], m[0] + u[0], m[1], m[2] + u[2], ...e); } return p; };
  const plumes = (n, h, spread, k) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + K.hash(k + i), q = spread * (0.35 + 0.65 * K.hash(k + i * 3)), y = h * (0.8 + 0.2 * K.hash(k + i * 5)), c = Math.cos(a), s = Math.sin(a), w = 0.02, P = (t, o) => [c * q * t - s * o, y * t, s * q * t + c * o];     // a stalk, then a slim plume
      p.push(...P(0.05, 0), ...P(0.74, -0.004), ...P(0.74, 0.004), ...P(0.66, 0), ...P(0.8, -w), ...P(0.8, w), ...P(0.8, w), ...P(0.8, -w), ...P(1, 0)); } return p; };
  const leaves = (n, r, h, k) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + K.hash(k + i) * 0.5, u = i % 3 === 0 ? 0.45 : 0.75 + 0.25 * K.hash(k + i * 3), y = i % 3 === 0 ? h : h * (0.45 + 0.35 * K.hash(k + i * 5)), c = Math.cos(a), s = Math.sin(a), w = r * 0.3; p.push(0, 0.02, 0, c * r * u - s * w, y, s * r * u + c * w, c * r * u + s * w, y * 0.92, s * r * u - c * w); } return p; };
  const G = { reed: tris(blades(9, 0.95, 0.42, 0.011, 5)), plume: tris(plumes(7, 1.4, 0.36, 8)), moor: tris(blades(8, 0.5, 0.32, 0.011, 15)), low: tris(leaves(11, 0.27, 0.3, 25)), flower: tris([-0.045, 0, 0, 0.045, 0, 0, 0, 0.02, 0.06, 0, 0, -0.045, 0, 0, 0.045, 0.05, 0.05, 0]), dog: new THREE.IcosahedronGeometry(1, 0) };
  const R = { L, G }; looks.set(K, R); return R;
}

// ======== one section's ground, in its frame ========
export function rpmUnderLGround({ THREE, K, id, parking = true, people = true, clearances = false }) {
  const { L, G } = materials(THREE, K), p = PLAN[id], g = new THREE.Group(), q = RPM_SECTIONS.find((r) => r.id === id), frame = sectionFrame(id), h = K.hash, S = q.from; g.name = "under-l-" + id;
  const b = K.builder("under-l-" + id), m4 = (x, y, z, r = 0, s = 1, sy = s) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r, 0)), new THREE.Vector3(s, sy, s)), C = (hex) => new THREE.Color(hex);
  const add = (o, x, y, z, r = 0) => g.add(K.place(o, x, y, z, r)), part = (n, f) => { const c = K.builder(n); f(c); return c.done(); };

  const lift = (x, z) => level(id, "asphalt", x, z);              // the paved ground's height, for what stands on it

  // the surfaces
  const V = (r) => r.map(([x, z]) => new THREE.Vector2(x, z));
  for (const [k, list] of Object.entries(p.surf)) for (const rings of list) {
    const t = TILE[k], at = (x, z) => level(id, k, x, z), [o, ...hs] = rings.map(V), pts = [o, ...hs].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(o, hs)) { let [A, B, D] = f.map((i) => pts[i]); if ((B.x - A.x) * (D.y - A.y) - (B.y - A.y) * (D.x - A.x) > 0) [B, D] = [D, B];
      b.tri(L[k], ...[A, B, D].map((v) => [v.x, at(v.x, v.y), v.y]), [A, B, D].map((v) => [(v.x + S) / t, v.y / t])); }
    if (k === "curb") for (const r of rings) r.forEach((a, i) => { const c = r[(i + 1) % r.length]; const ya = at(...a), yc = at(...c); b.quad(L.curb, [a[0], ya - 0.18, a[1]], [c[0], yc - 0.18, c[1]], [c[0], yc, c[1]], [a[0], ya, a[1]], 2); });
  }
  for (const l of p.skirt) for (let i = 1; i < l.length; i++) { const [a, c] = [l[i - 1], l[i]], ya = lift(...a), yc = lift(...c); b.quad(L.curb, [a[0], ya - 0.13, a[1]], [c[0], yc - 0.13, c[1]], [c[0], yc, c[1]], [a[0], ya, a[1]], 2); }
  for (const r of p.edges || []) { const y = 0.25, o = V(r); for (const f of THREE.ShapeUtils.triangulateShape(o, [])) { let [A, B, D] = f.map((i) => o[i]); if ((B.x - A.x) * (D.y - A.y) - (B.y - A.y) * (D.x - A.x) > 0) [B, D] = [D, B]; b.tri(L.curb, [A.x, y, A.y], [B.x, y, B.y], [D.x, y, D.y]); }
    r.forEach((a, i) => { const c = r[(i + 1) % r.length]; b.quad(L.curb, [a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], y, c[1]], [a[0], y, a[1]], 2); }); }

  // planting, in blocks: tall grasses down the middle of a bed, perennials along its curb
  const bed = (r, y0) => {
    const xs = r.map((v) => v[0]), zs = r.map((v) => v[1]), inside = (x, z) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [a, d] = r[i], [e, f] = r[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };
    const edge = (x, z) => Math.min(...r.map((a, i) => { const c = r[(i + 1) % r.length], ux = c[0] - a[0], uz = c[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz || 1))); return Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t); }));
    const lay = (d, f) => { let n = 0; for (let x = Math.min(...xs) + d / 2; x < Math.max(...xs); x += d) for (let z = Math.min(...zs) + d / 3 + (n++ % 2) * d / 2; z < Math.max(...zs); z += d) { const k = x * 7.3 + z * 13.7 + S, X = x + (h(k) - 0.5) * d * 0.35, Z = z + (h(k + 1) - 0.5) * d * 0.35; if (inside(X, Z)) f(X, Z, edge(X, Z), k, h(Math.floor((x + S) / 3.2) * 5.1)); } };
    lay(0.66, (x, z, e, k, group) => { if (e < 0.52) return; const korean = group > 0.6, s = 0.85 + 0.3 * h(k + 2); b.inst(L.plant, G.reed, m4(x, y0, z, h(k) * 6, s), C(korean ? "#7f9a5a" : "#8d9a55").multiplyScalar(0.8 + 0.4 * h(k + 3))); b.inst(L.plant, G.plume, m4(x, y0, z, h(k) * 6, s, korean ? s * 0.8 : s), C(korean ? "#c9a99a" : "#d3b57c").multiplyScalar(0.9 + 0.2 * h(k + 4))); });
    lay(0.53, (x, z, e, k, group) => { if (e >= 0.56) return; const s = 0.85 + 0.35 * h(k + 2);
      if (group < 0.36) b.inst(L.plant, G.moor, m4(x, y0, z, h(k) * 6, s * 1.1), C("#7fa09a").multiplyScalar(0.8 + 0.4 * h(k + 3)));
      else { b.inst(L.plant, G.low, m4(x, y0, z, h(k) * 6, s), C(group < 0.7 ? "#5c8a3a" : "#9aa83a").multiplyScalar(0.8 + 0.4 * h(k + 3))); if (h(k + 5) > 0.35) b.inst(L.plant, G.flower, m4(x + 0.06, y0 + 0.23 * s, z, h(k) * 6, 1), C(group < 0.7 ? "#c86aa0" : "#b8352c")); } });
  };
  for (const r of p.beds || []) bed(r, Y.soil);
  for (const [X0, z0, X1, z1] of p.boxes || []) { const dx = id === "bryn-mawr" ? 178.9 - X1 : 0, x0 = X0 + dx, x1 = X1 + dx;   // the plan has it 1.7 m farther north, on what the station draws as the roadway
         // the two raised planters at Hollywood: Bevan's geranium
    const y = lift((x0 + x1) / 2, (z0 + z1) / 2), H = 0.55; b.box(L.curb, x0, x0 + 0.15, 0, y + H, z0, z1, 2, "y-"); b.box(L.curb, x1 - 0.15, x1, 0, y + H, z0, z1, 2, "y-"); b.box(L.curb, x0 + 0.15, x1 - 0.15, 0, y + H, z0, z0 + 0.15, 2, "y-x+x-"); b.box(L.curb, x0 + 0.15, x1 - 0.15, 0, y + H, z1 - 0.15, z1, 2, "y-x+x-");
    b.quad(L.soil, [x0 + 0.15, y + H - 0.07, z1 - 0.15], [x1 - 0.15, y + H - 0.07, z1 - 0.15], [x1 - 0.15, y + H - 0.07, z0 + 0.15], [x0 + 0.15, y + H - 0.07, z0 + 0.15], 1.2);
    for (let x = x0 + 0.35; x < x1 - 0.2; x += 0.43) for (let z = z0 + 0.35; z < z1 - 0.2; z += 0.43) { const k = x * 3 + z * 11; b.inst(L.plant, G.low, m4(x, y + H - 0.07, z, h(k) * 6, 1.1), C("#5c8a3a").multiplyScalar(0.8 + 0.4 * h(k + 3))); if (h(k + 5) > 0.3) b.inst(L.plant, G.flower, m4(x, y + H + 0.18, z, 0, 1), C("#c86aa0")); }
  }

  // pole lights: Sternberg's Solana post top, 8 ft
  { const cyl = (r1, r0, y0, y1, n, open = true) => new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, open).translate(0, (y0 + y1) / 2, 0), body = part("pole", (c) => { c.geo(L.pole, cyl(0.055, 0.06, 0, 1.75, 6)); c.geo(L.pole, cyl(0.075, 0.13, 0, 0.1, 6)); c.geo(L.pole, cyl(0.1, 0.055, 1.72, 2.02, 6)); for (const s of [-1, 1]) c.rod(L.pole, [s * 0.05, 2.0, 0], [s * 0.21, 2.36, 0], 0.018, 3); c.geo(L.pole, cyl(0.2, 0.3, 2.37, 2.44, 10)); c.geo(L.pole, new THREE.CircleGeometry(0.2, 10), [0, 2.44, 0], [-Math.PI / 2, 0, 0]); });
    const lens = new THREE.CircleGeometry(0.29, 10).rotateX(Math.PI / 2).translate(0, 2.372, 0); let bm = null; body.traverse((o) => { if (o.isMesh) bm = o; });
    for (const [x, z] of p.lights || []) { const y = lift(x, z); b.inst(L.pole, bm.geometry, m4(x, y, z, h(x) > 0.5 ? 0 : 1.57)); b.inst(L.lens, lens, m4(x, y, z)); } }

  // benches: timber laid crosswise on black steel
  for (const [x, z, a] of p.benches || []) add(part("bench", (c) => { for (const s of [-0.85, 0.85]) c.box(L.steel, s - 0.05, s + 0.05, 0, 0.38, -0.24, 0.24, 1, "y-"); c.box(L.steel, -1.15, 1.15, 0.34, 0.39, -0.14, 0.14); for (let i = 0; i < 14; i++) c.box(i % 4 === 1 ? L.timber2 : L.timber, -1.2 + i * 0.172, -1.2 + i * 0.172 + 0.145, 0.39, 0.47, -0.29, 0.29); }), x, 0.11, z, -a);

  // fences, with their gates
  for (const [kind, l] of p.fences || []) for (let i = 1; i < l.length; i++) {
    const [ax, az] = l[i - 1], [bx, bz] = l[i], len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / (kind === "screen" ? 3 : 2))), H = kind === "screen" ? 2.4 : 1.65, k = kind === "screen" ? L.screen : L.pole, u = [(bx - ax) / len, (bz - az) / len];
    for (let j = 0; j < n; j++) { const t0 = len * j / n, t1 = len * (j + 1) / n, P = (t, y) => [ax + u[0] * t, y, az + u[1] * t], mid = P((t0 + t1) / 2, 0), gate = (p.gates || []).some(([x, z]) => Math.hypot(x - mid[0], z - mid[2]) < 1.15);
      b.rod(k, P(t0, 0), P(t0, H + (gate ? 0.35 : 0.08)), 0.04, 4); if (gate) { b.rod(k, P(t1, 0), P(t1, H + 0.35), 0.045, 4); b.rod(k, P(t0, H + 0.33), P(t1, H + 0.33), 0.035, 4); }
      const w = t1 - t0 - 0.12; b.quad(kind === "screen" ? L.screen : L.fence, P(t0 + 0.06, 0.18), P(t1 - 0.06, 0.18), P(t1 - 0.06, H), P(t0 + 0.06, H), 1, [[0, 0], [w / 0.62, 0], [w / 0.62, (H - 0.18) / 0.62], [0, (H - 0.18) / 0.62]]);
      for (const y of [0.18, H]) b.rod(k, P(t0, y), P(t1, y), 0.022, 4); }
  }
  for (const [x, z, c] of p.dogbox || []) add(part("dogbox", (t) => t.box(c === "red" ? L.tentRed : c === "blue" ? L.blue : L.curb, -0.6, 0.6, 0, 0.42, -0.45, 0.45, 1, "y-")), x, 0.1, z, h(x) * 1.5);

  // the playground: Landscape Structures' Volo, sketched: a ring of posts and hoops with nets, a tower, two slides; and two spinners
  if (p.play) add(part("play", (c) => { const N = 9, at = (i, r, y) => [Math.cos(i / N * 6.283) * r, y, Math.sin(i / N * 6.283) * r];
    for (let i = 0; i < N; i++) { c.rod(L.plum, at(i, 2.7, 0), at(i, 2.35, 3.1 + (i % 3) * 0.3), 0.055, 6); c.rod(L.yellow, at(i, 2.4, 3.0), at(i + 1, 2.4, 3.0), 0.05, 5); c.rod(L.yellow, at(i, 2.62, 1.1), at(i + 1, 2.62, 1.1), 0.04, 5); c.rod(L.steel, at(i, 2.62, 1.1), at(i + 1, 2.4, 3.0), 0.016, 4); c.rod(L.steel, at(i + 1, 2.62, 1.1), at(i, 2.4, 3.0), 0.016, 4);
      if (i % 3) for (const y of [0.4, 0.75, 1.5, 1.9, 2.3, 2.65]) c.rod(L.steel, at(i, 2.66 - y * 0.1, y), at(i + 1, 2.66 - y * 0.1, y), 0.014, 4); }
    c.geo(L.pole, new THREE.CylinderGeometry(1.5, 1.5, 0.08, 6), [0, 1.35, 0]); c.geo(L.pole, new THREE.CylinderGeometry(1.0, 1.0, 0.08, 6), [0.3, 2.2, 0]); for (const a of [0, 2.09, 4.19]) { c.rod(L.plum, [Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35], [Math.cos(a) * 0.9, 3.7, Math.sin(a) * 0.9], 0.06, 6); c.rod(L.lime, [Math.cos(a) * 0.9, 3.65, Math.sin(a) * 0.9], [Math.cos(a + 2.09) * 0.9, 3.65, Math.sin(a + 2.09) * 0.9], 0.05, 5); }
    for (let i = 0; i < 6; i++) c.box(L.lime, 1.4 + i * 0.22, 1.6 + i * 0.22, 1.1 - i * 0.19, 1.14 - i * 0.19, 0.8, 1.6, 1);
    const slide = (pts, w) => { for (let i = 1; i < pts.length; i++) { const [a, d] = [pts[i - 1], pts[i]], l = Math.hypot(d[0] - a[0], d[2] - a[2]) || 1, nx = -(d[2] - a[2]) / l * w, nz = (d[0] - a[0]) / l * w, e = 0.2; c.quad(L.lime, [a[0] - nx, a[1], a[2] - nz], [a[0] + nx, a[1], a[2] + nz], [d[0] + nx, d[1], d[2] + nz], [d[0] - nx, d[1], d[2] - nz]); for (const s of [-1, 1]) c.quad(L.lime, [a[0] + s * nx, a[1], a[2] + s * nz], [d[0] + s * nx, d[1], d[2] + s * nz], [d[0] + s * nx * 1.15, d[1] + e, d[2] + s * nz * 1.15], [a[0] + s * nx * 1.15, a[1] + e, a[2] + s * nz * 1.15]); } };
    slide(Array.from({ length: 10 }, (_, i) => { const t = i / 9; return [-0.4 + Math.sin(t * 2.0) * 1.5, 2.2 * (1 - t) ** 1.25 + 0.25, -1.2 - t * 4.6]; }), 0.36); slide(Array.from({ length: 6 }, (_, i) => { const t = i / 5; return [1.5 + t * 3.2, 1.35 * (1 - t) ** 1.3 + 0.22, 0.1 + t * 0.4]; }), 0.34); }), p.play[0], 0.05, p.play[1]);
  (p.spinners || []).forEach(([x, z], i) => add(part("spinner", (c) => { if (i) { c.cyl(L.pole, 0, 0, 0.35, 0.22, 0.3, 12); c.cyl(L.plum, 0, 0, 0.05, 0, 0.3, 6); for (const s of [-1, 1]) { c.rod(L.plum, [0, 0.3, 0], [s * 0.28, 1.1, 0], 0.03, 5); c.rod(L.plum, [s * 0.28, 1.1, 0], [0, 2.1, 0], 0.03, 5); } } else { c.cyl(L.yellow, 0, 0, 0.55, 0.45, 0.62, 16, 0.85); c.cyl(L.plum, 0, 0, 0.08, 0, 1.0, 8); c.cyl(L.pole, 0, 0, 0.28, 0.95, 1.02, 12); } }), x, 0.05, z));

  // the fitness area: Landscape Structures' HealthBeat and FitCore pieces, sketched
  for (const [x, z, kind, a] of p.fit || []) add(part("fit", (c) => { const post = (X, H) => { c.rod(L.plum, [X, 0, 0], [X, H, 0], 0.055, 6); };
    if (kind === "stretch") { post(-0.7, 2.1); post(0.7, 1.6); c.rod(L.plum, [-0.7, 2.1, 0], [0.7, 1.6, 0], 0.04, 5); for (const y of [0.5, 0.9, 1.25]) c.rod(L.plum, [-0.7, y, 0], [0.7, y, 0], 0.03, 5); c.box(L.steel, -0.95, -0.72, 1.0, 1.6, -0.03, 0.03); }
    if (kind === "wheel") { post(-1.9, 2.5); post(1.9, 2.5); c.rod(L.plum, [-1.9, 2.4, 0], [1.9, 2.4, 0], 0.045, 6); for (const X of [-1.15, 0, 1.15]) c.geo(L.yellow, new THREE.TorusGeometry(0.42, 0.028, 4, 14), [X, 2.4, 0]); for (const s of [-1, 1]) c.box(L.pole, s * 1.9 - 0.25, s * 1.9 + 0.25, 0.25, 0.32, -0.22, 0.22); }
    if (kind === "pullup") { post(-0.5, 2.3); post(0.5, 2.3); c.rod(L.plum, [-0.5, 2.25, 0], [0.5, 2.25, 0], 0.035, 5); for (const s of [-1, 1]) { c.rod(L.plum, [s * 0.5, 1.2, 0], [s * 0.42, 1.2, 0.7], 0.035, 5); c.rod(L.plum, [s * 0.42, 1.2, 0.7], [s * 0.5, 0.3, 0], 0.03, 5); } c.box(L.steel, -0.3, 0.3, 1.3, 1.75, -0.05, 0.02); }
    if (kind === "row") { post(0, 1.5); c.box(L.steel, -0.2, 0.2, 1.05, 1.5, -0.04, 0.04); for (const s of [-1, 1]) { c.rod(L.plum, [0, 0.8, 0], [s * 0.85, 0.42, 0], 0.035, 5); c.box(L.pole, s * 0.85 - 0.18, s * 0.85 + 0.18, 0.4, 0.47, -0.16, 0.16); c.rod(L.plum, [0, 1.0, 0], [s * 0.6, 1.05, 0], 0.025, 5); } } }), x, 0.05, z, -a);

  // food trucks, step vans of an ordinary kind with made-up names; the front is +x, and the hatch opens on side s (z) with a cook at the counter
  (p.trucks || []).forEach(([x, z, color, s], ti) => {
    const big = color === "blue", k = L[color], hex = big ? "#2f5f9c" : "#b83c2a", hl = big ? 3.3 : 2.75, w = big ? 1.12 : 1.05, top = big ? 3.15 : 2.95, xc = hl * 0.5, y0 = 0.5, ya = 1.25, yb = 2.22, name = (big ? ["PIEROGI", "BBQ", "RAMEN"] : ["TACOS", "COFFEE", "GELATO"])[(ti + Math.round(Math.abs(x))) % 3];
    const wx0 = -hl * 0.66, wx1 = hl * 0.24, W = s * w, out = (d) => s * (w + d), face = s > 0 ? 0 : Math.PI, gy = lift(x, z);
    const t = part("truck", (c) => {
      const side = (m, X0, X1, Y0, Y1, Z) => c.quad(m, [X0, Y0, Z], [X1, Y0, Z], [X1, Y1, Z], [X0, Y1, Z], 2), bx = (m, X0, X1, Y0, Y1, Z0, Z1, sk = "") => c.box(m, X0, X1, Y0, Y1, Math.min(Z0, Z1), Math.max(Z0, Z1), 1, sk);
      // the body: a coloured lower half, a cream upper half with rounded roof edges, and a real opening at the hatch
      c.box(k, -hl, xc, y0, ya, -w, w, 2, "y+"); side(L.cream, -hl, xc, ya, yb, -W); side(L.cream, -hl, wx0, ya, yb, W); side(L.cream, wx1, xc, ya, yb, W);
      for (const X of [-hl, xc]) c.quad(L.cream, [X, ya, -w], [X, ya, w], [X, yb, w], [X, yb, -w], 2);
      c.prismX(L.cream, -hl, xc, [[-w, yb], [w, yb], [w, top - 0.16], [w - 0.05, top - 0.05], [w - 0.16, top], [-w + 0.16, top], [-w + 0.05, top - 0.05], [-w, top - 0.16]], 2);
      bx(L.steel, -hl - 0.012, xc, ya - 0.035, ya + 0.035, -w - 0.012, w + 0.012, "y-x+");
      // inside: a lit steel kitchen with a hood, a shelf of jars and the counter
      const zi = W - s * 1.25; bx(K.M.stainless, wx0 - 0.3, wx1 + 0.3, ya, yb, zi, zi - s * 0.02); bx(K.M.stainless, wx0 - 0.3, wx1 + 0.3, ya - 0.3, ya, W - s * 0.02, zi, "y-"); bx(K.M.light, wx0 + 0.2, wx1 - 0.2, yb - 0.06, yb - 0.02, W - s * 0.95, W - s * 1.07);
      for (const X of [wx0 - 0.3, wx1 + 0.3]) c.quad(L.grey, [X, ya, W], [X, ya, zi], [X, yb, zi], [X, yb, W]); bx(L.steel, wx0 - 0.1, wx1 + 0.1, 1.8, 1.83, zi, zi + s * 0.25);
      for (let i = 0; i < 9; i++) c.cyl(["tentRed", "yellow", "lime", "white", "timber2"].map((q2) => L[q2])[i % 5], wx0 + 0.1 + i * (wx1 - wx0 - 0.2) / 8, zi + s * 0.13, 0.055, 1.83, 1.83 + 0.14 + (i % 3) * 0.04, 6);
      if (people) { const X = (wx0 + wx1) / 2 - 0.25, Z = W - s * 0.55, sk = L[["timber", "timber2"][ti % 2]];     // the cook, from the waist up, all that shows
        c.geo(L.white, new THREE.CylinderGeometry(0.2, 0.17, 0.62, 8), [X, 1.42, Z], [0, 0, 0], [1, 1, 0.62]); bx(k, X - 0.13, X + 0.13, 1.14, 1.58, Z + s * 0.1, Z + s * 0.13); c.cyl(sk, X, Z, 0.05, 1.72, 1.82, 6); c.geo(sk, new THREE.IcosahedronGeometry(0.115, 1), [X, 1.9, Z], [0, 0, 0], [0.9, 1.15, 1]); c.cyl(L.steel, X, Z - s * 0.01, 0.118, 1.93, 2.03, 9, 0.1); bx(L.steel, X - 0.09, X + 0.09, 1.93, 1.945, Z, Z + s * 0.19);
        for (const q2 of [-1, 1]) { c.rod(L.white, [X + q2 * 0.2, 1.68, Z], [X + q2 * 0.25, 1.42, Z + s * 0.1], 0.05, 6); c.rod(sk, [X + q2 * 0.25, 1.42, Z + s * 0.1], [X + q2 * 0.13, 1.38, Z + s * 0.33], 0.036, 6); } }
      // the hatch: its frame, a counter with bottles, and a striped awning on two struts
      for (const [X0, X1, Y0, Y1] of [[wx0 - 0.05, wx0, ya, yb], [wx1, wx1 + 0.05, ya, yb], [wx0 - 0.05, wx1 + 0.05, yb, yb + 0.05]]) bx(K.M.stainless, X0, X1, Y0, Y1, W - s * 0.03, out(0.025));
      bx(K.M.stainless, wx0 - 0.05, wx1 + 0.05, ya + 0.04, ya + 0.075, W - s * 0.05, out(0.36)); for (const X of [wx0 + 0.2, wx1 - 0.2]) c.rod(L.steel, [X, ya + 0.04, out(0.3)], [X, ya - 0.22, out(0.01)], 0.015, 4);
      ["tentRed", "yellow"].forEach((q2, i) => c.cyl(L[q2], wx1 - 0.25 - i * 0.12, out(0.18), 0.032, ya + 0.075, ya + 0.26, 7, 0.02)); bx(L.steel, wx1 - 0.75, wx1 - 0.55, ya + 0.075, ya + 0.2, out(0.12), out(0.24), "y-");
      const n = 8, st = (wx1 - wx0 + 0.3) / n, za = out(0.03), ze = out(1.15), ye = yb + 0.26, yh = yb + 0.07;
      for (let i = 0; i < n; i++) { const X = wx0 - 0.15 + i * st, m = i % 2 ? L.cream : k; c.quad(m, [X, yh, za], [X + st, yh, za], [X + st, ye, ze], [X, ye, ze]); c.quad(m, [X, ye - 0.16, ze], [X + st, ye - 0.16, ze], [X + st, ye, ze], [X, ye, ze]); }
      for (const X of [wx0 - 0.12, wx1 + 0.12]) c.rod(K.M.stainless, [X, 1.75, out(0.02)], [X, ye - 0.05, out(1.0)], 0.016, 5);
      // the name on both sides, and the menu by the hatch
      for (const q2 of [-1, 1]) c.sign(K.labels.text(name, hex, "#fff"), [(wx0 + wx1) / 2, (yb + top) / 2 + 0.03, q2 * (w + 0.03)], 2.0, 0.44, q2 > 0 ? 0 : Math.PI);
      c.sign(K.labels.text(name, hex, "#fff"), [(wx0 + wx1) / 2, ye - 0.13, ze + s * 0.03], 1.5, 0.33, face);
      const mx = (wx1 + xc) / 2 + 0.06; K.board(c, K.labels.text("MENU", "#26282a", "#fff"), [mx, 2.05, out(0.025)], 0.46, 0.13, face, { thick: 0.03, k: L.steel }); bx(L.steel, mx - 0.23, mx + 0.23, 1.38, 1.98, W, out(0.03)); for (let i = 0; i < 6; i++) bx(L.cream, mx - 0.18, mx + 0.05 + (i % 3) * 0.05, 1.45 + i * 0.085, 1.47 + i * 0.085, out(0.03), out(0.034));
      // the cab: a short nose, a raked windscreen, doors, mirrors
      const wc = w - 0.06, hT = top - 0.32, P2 = [[xc, y0], [hl, y0], [hl + 0.05, 0.62], [hl + 0.05, 1.18], [hl - 0.06, 1.36], [hl - 0.42, hT - 0.14], [hl - 0.6, hT], [xc, hT]], V2 = P2.map(([X, Y]) => new THREE.Vector2(X, Y));
      for (const f of THREE.ShapeUtils.triangulateShape(V2, [])) for (const q2 of [-1, 1]) { const v = f.map((i) => [P2[i][0], P2[i][1], q2 * wc]); c.tri(k, ...(q2 > 0 ? v : v.reverse())); }
      for (let i = 0; i < 7; i++) { const [p2, q2] = [P2[i], P2[i + 1]]; c.quad(k, [p2[0], p2[1], wc], [p2[0], p2[1], -wc], [q2[0], q2[1], -wc], [q2[0], q2[1], wc]); }
      { const [p2, q2] = [P2[4], P2[5]], g2 = (f, Z) => [p2[0] + (q2[0] - p2[0]) * f + 0.03, p2[1] + (q2[1] - p2[1]) * f + 0.012, Z]; c.quad(L.window, g2(0.07, wc - 0.09), g2(0.07, -wc + 0.09), g2(0.95, -wc + 0.09), g2(0.95, wc - 0.09)); for (const Z of [-0.35, 0.3]) c.rod(L.steel, [...g2(0.09, Z)].map((v, i) => v + (i ? 0 : 0.014)), [...g2(0.5, Z + 0.32)].map((v, i) => v + (i ? 0 : 0.012)), 0.01, 4); }
      for (const q2 of [-1, 1]) { const Z = q2 * (wc + 0.026), a = xc + 0.16, e = hl - 0.2; c.quad(L.window, [a, 1.42, Z], [e, 1.42, Z], [hl - 0.47, hT - 0.24, Z], [a, hT - 0.24, Z]);
        for (const X of [a - 0.07, e + 0.03]) c.box(L.steel, X - 0.007, X + 0.007, 0.62, X < e ? hT - 0.16 : 1.4, q2 * wc - 0.006, q2 * wc + 0.006); c.box(K.M.stainless, a + 0.02, a + 0.16, 1.24, 1.275, Z - 0.015, Z + 0.015);
        c.rod(L.steel, [hl - 0.2, 1.5, q2 * wc], [hl - 0.05, 1.62, q2 * (wc + 0.24)], 0.013, 4); c.box(L.steel, hl - 0.08, hl - 0.02, 1.5, 1.85, q2 * (wc + 0.24) - 0.08, q2 * (wc + 0.24) + 0.08);
        c.geo(L.lens, new THREE.CylinderGeometry(0.105, 0.105, 0.04, 12), [hl + 0.06, 0.92, q2 * 0.74], [0, 0, Math.PI / 2]); c.box(L.yellow, hl + 0.05, hl + 0.075, 0.72, 0.78, q2 * 0.74 - 0.1, q2 * 0.74 + 0.1); c.box(L.tentRed, -hl - 0.03, -hl, 0.78, 1.04, q2 * (w - 0.14) - 0.06, q2 * (w - 0.14) + 0.06); }
      c.box(L.steel, hl + 0.05, hl + 0.065, 0.76, 1.08, -0.5, 0.5); for (let i = 0; i < 4; i++) c.box(K.M.stainless, hl + 0.065, hl + 0.078, 0.79 + i * 0.075, 0.815 + i * 0.075, -0.48, 0.48);
      c.box(K.M.stainless, hl + 0.02, hl + 0.16, 0.42, 0.58, -w + 0.02, w - 0.02); c.box(L.white, hl + 0.16, hl + 0.168, 0.44, 0.56, -0.15, 0.15); for (const Z of [-0.5, 0, 0.5]) c.box(L.yellow, xc + 0.35, xc + 0.42, hT, hT + 0.05, Z - 0.05, Z + 0.05, 1, "y-");
      // the back: two doors with small windows, a step bumper; the roof: a fan, a vent and the cooler
      c.box(L.steel, -hl - 0.008, -hl, 0.55, 2.55, -0.008, 0.008); for (const q2 of [-1, 1]) { c.box(L.steel, -hl - 0.008, -hl, 0.55, 2.55, q2 * 0.78 - 0.007, q2 * 0.78 + 0.007); c.box(L.window, -hl - 0.03, -hl, 1.62, 2.2, q2 * 0.4 - 0.24, q2 * 0.4 + 0.24); c.box(K.M.stainless, -hl - 0.045, -hl - 0.02, 1.15, 1.45, q2 * 0.09 - 0.014, q2 * 0.09 + 0.014); }
      c.box(L.steel, -hl - 0.26, -hl, 0.38, 0.5, -w + 0.05, w - 0.05); c.box(L.white, -hl - 0.27, -hl - 0.26, 0.385, 0.495, -0.15, 0.15); c.box(L.steel, -hl, hl, 0.36, 0.5, -w * 0.62, w * 0.62, 1, "y+");
      c.cyl(K.M.stainless, -hl * 0.55, 0.2, 0.2, top, top + 0.2, 14); c.cyl(K.M.stainless, -hl * 0.55, 0.2, 0.34, top + 0.2, top + 0.3, 14, 0.22); c.cyl(K.M.stainless, -hl * 0.2, -0.45, 0.07, top, top + 0.34, 8); c.box(L.white, hl * 0.02, hl * 0.32, top, top + 0.24, -0.38, 0.38, 1, "y-"); c.box(L.grey, hl * 0.05, hl * 0.29, top + 0.24, top + 0.25, -0.3, 0.3, 1, "y-");
      // wheels in dark arches
      for (const X of [-hl * 0.6, hl * 0.72]) for (const q2 of [-1, 1]) { const we = X > xc ? wc : w; c.geo(L.tyre, new THREE.CircleGeometry(0.5, 12, 0, Math.PI), [X, 0.5, q2 * (we + 0.008)], [0, q2 > 0 ? 0 : Math.PI, 0]); c.geo(L.tyre, new THREE.CylinderGeometry(0.4, 0.4, 0.26, 16), [X, 0.4, q2 * (we - 0.1)], [Math.PI / 2, 0, 0]); c.geo(K.M.stainless, new THREE.CylinderGeometry(0.21, 0.23, 0.02, 10), [X, 0.4, q2 * (we + 0.04)], [q2 * Math.PI / 2, 0, 0]); c.geo(L.steel, new THREE.CylinderGeometry(0.07, 0.07, 0.03, 6), [X, 0.4, q2 * (we + 0.055)], [Math.PI / 2, 0, 0]); }
    });
    add(t, x, 0.1, z);
    // a sandwich board on the pavement
    add(part("menu-board", (c) => { for (const q2 of [-1, 1]) { c.quad(L.steel, [-0.3, 0, q2 * 0.26], [0.3, 0, q2 * 0.26], [0.3, 0.95, q2 * 0.03], [-0.3, 0.95, q2 * 0.03]); for (let i = 0; i < 5; i++) { const y = 0.25 + i * 0.12, q = 0.26 - 0.23 * y / 0.95 + 0.008; c.quad(L.cream, [-0.2, y, q2 * q], [0.02 + (i * 2 % 3) * 0.09, y, q2 * q], [0.02 + (i * 2 % 3) * 0.09, y + 0.03, q2 * (q - 0.007)], [-0.2, y + 0.03, q2 * (q - 0.007)]); } } }), x + wx1 + 0.9, gy + 0.02, z + s * (w + 1.25), 0.25);
  });

  // market tents over a table of produce, and timber tables with benches
  const T = { red: L.tentRed, green: L.tentGreen, slate: L.tentSlate };
  for (const [x, z, c0] of p.tents || []) add(part("tent", (c) => { const w = 1.5, y = 2.15; for (const a of [-1, 1]) for (const d of [-1, 1]) c.rod(L.white, [a * w, 0, d * w], [a * w, y, d * w], 0.025, 4); const e = [[-w, w], [w, w], [w, -w], [-w, -w]]; e.forEach(([a, d], i) => { const [f, k] = e[(i + 1) % 4]; c.tri(T[c0], [a, y, d], [f, y, k], [0, y + 0.95, 0]); c.quad(T[c0], [a, y - 0.24, d], [f, y - 0.24, k], [f, y, k], [a, y, d]); });
    c.box(L.timber, -1.1, 1.1, 0.72, 0.78, -0.45, 0.45); for (const a of [-1, 1]) c.box(L.timber, a * 0.95 - 0.04, a * 0.95 + 0.04, 0, 0.72, -0.4, 0.4, 1, "y-"); ["tentRed", "yellow", "lime", "tentGreen"].forEach((k, i) => { c.box(L.timber2, -1.05 + i * 0.54, -0.58 + i * 0.54, 0.78, 0.86, -0.36, 0.36, 1, "y-"); c.box(L[k], -1.02 + i * 0.54, -0.61 + i * 0.54, 0.86, 0.94, -0.32, 0.32, 1, "y-"); }); }), x, 0.11, z, 0);
  (p.wood || []).forEach(([x, z], i) => add(part("table", (c) => { c.box(L.timber, -0.95, 0.95, 0.68, 0.75, -0.38, 0.38); for (const s of [-1, 1]) { c.box(L.timber, s * 0.75 - 0.05, s * 0.75 + 0.05, 0, 0.68, -0.33, 0.33, 1, "y-"); c.box(L.timber2, -0.95, 0.95, 0.4, 0.46, s * 0.72 - 0.15, s * 0.72 + 0.15); for (const X of [-0.75, 0.75]) c.box(L.timber2, X - 0.04, X + 0.04, 0, 0.4, s * 0.72 - 0.12, s * 0.72 + 0.12, 1, "y-"); } }), x, 0.11, z, i % 3 === 1 ? 1.57 : 0));

  // the parking stalls
  if (parking) { for (const [[x0, z0], [x1, z1]] of p.lines || []) { b.quad(L.paint, [x0 - 0.05, 0.118, z1], [x0 + 0.05, 0.118, z1], [x1 + 0.05, 0.118, z0], [x1 - 0.05, 0.118, z0]); }
    const ln = p.lines || []; for (let i = 1; i < ln.length; i++) { const a = ln[i - 1], c = ln[i], d = c[0][0] - a[0][0]; if (d > 0 && d < 4) { const X = (a[0][0] + c[0][0]) / 2, Z = Math.max(a[1][1], a[0][1]) - 0.35; b.box(L.curb, X - 0.9, X + 0.9, 0.1, 0.24, Z - 0.08, Z + 0.08, 1, "y-"); } }
    for (const [x, z, c0] of p.cars || []) add(part("car", (c) => { const k = { red: L.tentRed, white: L.white, black: L.steel, yellow: L.yellow, grey: L.grey }[c0];
      c.prismX(k, -0.88, 0.88, [[-2.2, 0.32], [2.2, 0.32], [2.25, 0.62], [2.1, 0.8], [1.15, 0.92], [-1.7, 0.95], [-2.2, 0.85]], 1); c.prismX(L.window, -0.76, 0.76, [[1.15, 0.87], [0.45, 1.36], [-1.05, 1.38], [-1.8, 0.87]], 1); c.prismX(k, -0.79, 0.79, [[0.36, 1.33], [-0.98, 1.33], [-0.94, 1.45], [0.28, 1.45]], 1);
      for (const s of [-1, 1]) { for (const Z of [-1.38, 1.38]) c.geo(L.tyre, new THREE.CylinderGeometry(0.32, 0.32, 0.2, 12), [s * 0.82, 0.32, Z], [0, 0, Math.PI / 2]); c.box(L.cream, s * 0.62 - 0.17, s * 0.62 + 0.17, 0.62, 0.74, 2.2, 2.25); c.box(L.tentRed, s * 0.62 - 0.17, s * 0.62 + 0.17, 0.68, 0.8, -2.24, -2.18); } }), x, 0.1, z); }

  if (clearances) { const line = (P, Q, w = 0.05) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), u = [(Q[0] - P[0]) / l, (Q[1] - P[1]) / l]; for (let t = 0; t < l; t += 1) { const e = Math.min(l, t + 0.6), a = [P[0] + u[0] * t, P[1] + u[1] * t], c = [P[0] + u[0] * e, P[1] + u[1] * e]; b.quad(L.dash, [a[0] - u[1] * w, 0.145, a[1] + u[0] * w], [c[0] - u[1] * w, 0.145, c[1] + u[0] * w], [c[0] + u[1] * w, 0.145, c[1] - u[0] * w], [a[0] + u[1] * w, 0.145, a[1] - u[0] * w]); } };
    for (const r of p.storm || []) r.forEach((a, i) => line(a, r[(i + 1) % r.length]));
    for (const [s, type] of RPM_PIERS) if (type === "pair" && s >= q.from && s < q.to) for (const sd of [-1, 1]) { const x = frame.x(s), z = sd * (lineAt(s).zc); for (let i = 0; i < 16; i++) line([x + Math.cos(i / 16 * 6.283) * 2.9, z + Math.sin(i / 16 * 6.283) * 2.9], [x + Math.cos((i + 0.8) / 16 * 6.283) * 2.9, z + Math.sin((i + 0.8) / 16 * 6.283) * 2.9]); } }

  // people and dogs
  const dog = (x, z, r, tone) => { const c = C(tone), e = (X, y, Z, sx, sy, sz) => b.inst(L.dog, G.dog, new THREE.Matrix4().makeTranslation(x, 0.1, z).multiply(new THREE.Matrix4().makeRotationY(r)).multiply(new THREE.Matrix4().makeTranslation(X, y, Z)).multiply(new THREE.Matrix4().makeScale(sx, sy, sz)), c);
    e(0, 0.42, 0, 0.36, 0.15, 0.13); e(0.24, 0.45, 0, 0.17, 0.17, 0.13); e(0.42, 0.62, 0, 0.13, 0.11, 0.1); e(0.55, 0.58, 0, 0.09, 0.055, 0.055); e(0.36, 0.73, 0.06, 0.035, 0.07, 0.03); e(0.36, 0.73, -0.06, 0.035, 0.07, 0.03); e(-0.42, 0.54, 0, 0.13, 0.03, 0.03); for (const X of [-0.24, 0.26]) for (const Z of [-0.07, 0.07]) e(X, 0.18, Z, 0.04, 0.19, 0.04); };
  if (people) { let n = 0; const who = (x, z, r, walking = false) => { n++; add(K.person({ seed: Math.round(Math.abs(S)) + n * 7, walking }), x, lift(x, z) + 0.035, z, r); };
    (p.trucks || []).forEach(([x, z, , s], i) => i ? 0 : who(x - 0.9, z + s * 2.2, s > 0 ? Math.PI : 0)); (p.tents || []).forEach(([x, z], i) => { if (i % 6 === 0) who(x + 0.4, z + 1.35, Math.PI); });
    (p.dogbox || []).forEach(([x, z, c], i) => { dog(x + 1.6, z + 0.7, 2 + i * 2, ["#5b4330", "#c9b08a", "#2e2a28"][i % 3]); if (i < 1 || c === "blue") who(x + (i ? -1.7 : 2.4), z - 0.7, i ? 1.5 : 3.6); });
    if (p.play) { who(p.play[0] - 3.6, p.play[1] + 1.6, 1.2); }
    BLOCKS.forEach((B, k) => { const t = B.trail; for (const f of k === 3 || k === 9 ? [] : [0.32]) { const j = Math.floor((t.length - 1) * f), a = t[j], c = t[j + 1], s = (a[0] + c[0]) / 2, z = (a[1] + c[1]) / 2 + (f < 0.5 ? 0.7 : -0.7); if (s < q.from || s >= q.to) continue; const r = Math.atan2(c[1] - a[1], c[0] - a[0]), dir = Math.PI / 2 - r + (f < 0.5 ? 0 : Math.PI); who(frame.x(s), z, dir, true); if (k % 3 === 0 && f < 0.5) dog(frame.x(s) + 1.0, z + 0.4, -r, "#7a5a3c"); } }); }
  g.add(b.done()); return g;
}
export function buildRpmUnderL({ THREE, origin = RPM_UNDER_L_CENTRE, parking = true, people = true, clearances = false, line = true } = {}) {
  const K = rpmKit({ THREE }), S = new THREE.Group();
  for (const q of RPM_SECTIONS) { const f = sectionFrame(q.id, origin), ground = rpmUnderLGround({ THREE, K, id: q.id, parking, people, clearances }), o = line && q.model === "rpm-under-l" ? K.section(q.id, { detail: "light", ground }) : ground;
    const h = new THREE.Group(); h.add(o); h.position.set(...f.position); h.rotation.y = f.rotationY; S.add(h); }
  return K.bake(S, "rpm-under-l");
}
