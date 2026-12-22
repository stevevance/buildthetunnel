/*
 * The ore walls at Steelworkers Park, 87th St and the lake, Chicago: the concrete walls of U.S. Steel South Works' ore yards,
 * as they stand today, with the ground at their feet and the path beside them. Made for Chicago Cityscape's Development Map;
 * not in any film.
 *
 * This file draws the massing: the two high walls, 773 m long and 9.4 m above the path, with leaning faces, joints, buttresses, end
 * blocks and the 31 m breach near the east end (rounded shoulders, broken stump, fallen slabs, a spill of small blocks), and
 * the low walls north and west of them. parts/facade.js draws the detail on the walls and the climbing wall;
 * parts/grounds.js the ground, path, plaza, furniture and planting.
 *
 * Every shared dimension is in parts/dims.js, marked measured, estimated or assumed. MEASURED: plan, tops, batter, breach
 * profile, slab and spill outlines, real ground (2022 Cook County LiDAR; 2025 orthophoto; OSM ways 243740070-243740074).
 * ESTIMATED from photos: the rounding at the breach, the climbing wall's fittings. ASSUMED: the lumps on the stump, each small
 * block, the depth of four joints, and what steelworkers-park-ore-walls.md lists for the other two parts. The ground is
 * drawn flat; the real yards are 3 m lower (the pits option). y = 0 is 180.5 m NAVD88.
 * Sources: steelworkers-park-ore-walls.md. Triangles and materials: group.userData.counts (this file's own: about 5,600 and 4).
 */
import * as dims from "./parts/dims.js";
import { buildFacade } from "./parts/facade.js";
import { buildGrounds } from "./parts/grounds.js";

export const STEELWORKERS_PARK_ORE_WALLS_CENTRE = dims.CENTRE;
export const STEELWORKERS_PARK_ORE_WALLS_BBOX = dims.BBOX;

const { WALLS, axisZ, halfAt, JOINTS, JOINT_WIDTH, END_BLOCK, BUTTRESS, STUMPS, SHOULDER, SLABS, SPILL, LOW_WALLS, GROUND, seeded } = dims;

// smooth 3D noise, about -1 to 1, the same in every direction: random values at whole numbers, blended between
function noise(x, y, z, seed) {
  const cell = (i, j, k) => { let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(k, 2147483647) ^ Math.imul(seed, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1; };
  const [i, j, k] = [x, y, z].map(Math.floor), [a, b, c] = [x - i, y - j, z - k].map((t) => t * t * (3 - 2 * t)), mix = (p, q, t) => p + (q - p) * t;
  const row = (J, K) => mix(cell(i, J, K), cell(i + 1, J, K), a);
  return mix(mix(row(j, k), row(j + 1, k), b), mix(row(j, k + 1), row(j + 1, k + 1), b), c);
}

// metres from origin to the model's own centre
function shift(origin) {
  return [(dims.CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - dims.CENTRE[1]) * 111070];
}

export function buildSteelworkersParkOreWalls({ THREE, origin = dims.CENTRE, pits = false, facade = true, grounds = true } = {}) {
  const root = new THREE.Group();
  root.name = "steelworkers-park-ore-walls";
  const mat = (name, color) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0 }); m.name = name; return m; };
  const materials = { face: mat("ore-wall-face", 0xb3a892), top: mat("ore-wall-top", 0xc6beab), broken: mat("ore-wall-broken", 0xa5967c), low: mat("ore-wall-low", 0xaba593) };
  const foot = pits ? GROUND.pit : 0;

  // one bag of triangles per material, merged into one mesh each at the end; flat normals suit the concrete
  const bags = { face: [], top: [], broken: [], low: [] };
  // a triangle, wound to face away from `inside`; UVs are metres: (x, y) on upright faces, (z, y) on ends, (x, z) on flat ones
  const tri = (bag, a, b, c, inside) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (Math.hypot(...n) < 1e-6) return;                                       // a sliver with no area
    const out = n[0] * (a[0] - inside[0]) + n[1] * (a[1] - inside[1]) + n[2] * (a[2] - inside[2]);
    const pts = out < 0 ? [a, c, b] : [a, b, c], [ax, ay, az] = n.map(Math.abs);
    for (const p of pts) bags[bag].push([p, ay >= ax && ay >= az ? [p[0], p[2]] : ax > az ? [p[2], p[1]] : [p[0], p[1]]]);
  };
  // a grid of points as one smooth surface: each point's normal is shared by the faces round it
  const skin = (bag, grid) => {
    const at = (i, k) => grid[Math.max(0, Math.min(grid.length - 1, i))][Math.max(0, Math.min(grid[0].length - 1, k))];
    const normal = (i, k) => {
      const p = at(i + 1, k), q = at(i - 1, k), r = at(i, k + 1), s = at(i, k - 1), a = [0, 1, 2].map((m) => p[m] - q[m]), b = [0, 1, 2].map((m) => r[m] - s[m]);
      const v = [a[2] * b[1] - a[1] * b[2], a[0] * b[2] - a[2] * b[0], a[1] * b[0] - a[0] * b[1]], l = Math.hypot(...v) || 1;
      return v.map((c) => c / l);
    };
    // v runs along the surface, in metres, so a texture doesn't stretch
    const along = grid.map((row) => { let d = 0; return row.map((p, k) => (d += k ? Math.hypot(p[1] - row[k - 1][1], p[2] - row[k - 1][2]) : 0)); });
    const vert = (i, k) => [grid[i][k], [grid[i][k][0], along[i][k]], normal(i, k)];
    for (let i = 0; i < grid.length - 1; i++) for (let k = 0; k < grid[0].length - 1; k++) {
      const a = vert(i, k), b = vert(i + 1, k), c = vert(i + 1, k + 1), d = vert(i, k + 1);
      bags[bag].push(a, c, b, a, d, c);
    }
  };
  const quad = (bag, a, b, c, d, inside) => { tri(bag, a, b, c, inside); tri(bag, a, c, d, inside); };
  // join cross-sections [north foot, north top, south top, south foot] into a closed solid
  const loft = (sections, side, top, ends = [true, true]) => {
    for (let i = 0; i < sections.length - 1; i++) {
      const s = sections[i], t = sections[i + 1], mid = [0, 1, 2].map((k) => [...s, ...t].reduce((sum, p) => sum + p[k], 0) / 8);
      quad(side, s[0], t[0], t[1], s[1], mid);
      quad(top, s[1], t[1], t[2], s[2], mid);
      quad(side, s[2], t[2], t[3], s[3], mid);
      if (i === 0 && ends[0]) quad(side, ...s, mid);
      if (i === sections.length - 2 && ends[1]) quad(side, ...t, mid);
    }
  };
  // a high wall's cross-section at x with its top at height h
  const section = (w, x, h, inset = 0) => { const z = axisZ(w, x), f = halfAt(w, foot) - inset, t = halfAt(w, h) - inset; return [[x, foot, z - f], [x, h, z - t], [x, h, z + t], [x, foot, z + f]]; };

  for (const [id, w] of Object.entries(WALLS)) {
    for (const [x0, x1] of w.pieces) {
      // stop at the end block, which has its own section
      const stop = x1 > END_BLOCK.x0 ? END_BLOCK.x0 : x1, at = [];
      // the end at the breach rounds off over its last 1.5 m; the other end is square
      if (x0 > 0) at.push(...SHOULDER.map(([d, drop, inset]) => [x0 + d, w.top - drop, inset])); else at.push([x0, w.top]);
      for (const [x, depth] of JOINTS[id]) if (x > x0 && x < stop) {
        const a = x - JOINT_WIDTH / 2, b = x + JOINT_WIDTH / 2;
        at.push([a, w.top], [a + 0.02, w.top - depth], [b - 0.02, w.top - depth], [b, w.top]);
      }
      if (stop === x1) at.push(...[...SHOULDER].reverse().map(([d, drop, inset]) => [x1 - d, w.top - drop, inset])); else at.push([stop, w.top]);
      loft(at.map((a) => section(w, ...a)), "face", "top");
      if (stop === x1) continue;
      // the end block: upright on the north, at the wall's foot line, leaning like the wall on the south
      const h = w.top + END_BLOCK.rise;
      loft([END_BLOCK.x0, x1].map((x) => { const z = axisZ(w, x), f = halfAt(w, foot); return [[x, foot, z - f], [x, h, z - halfAt(w, 0)], [x, h, z + halfAt(w, h)], [x, foot, z + f]]; }), "face", "top");
    }
    // The broken stump: a rounded skin, points 0.45 m apart both ways, pushed in and out along its own surface by lumps about
    // 1.5 m and 0.6 m across and by ledges, then shaded smooth. B's is only the wall's torn end; its slabs do the rest.
    const prof = id === "A" ? STUMPS.A : [...STUMPS.B.filter(([x]) => x <= 317), [317.3, 0.4]];
    const seed = id === "A" ? 7 : 31, ARC = id === "A" ? 18 : 12, xa = prof[0][0], xb = prof[prof.length - 1][0], n = Math.ceil((xb - xa) / 0.45);
    const heightAt = (x) => { const i = Math.max(1, prof.findIndex(([X]) => X >= x - 1e-9)), [p, a] = prof[i - 1], [q, b] = prof[i]; return a + (b - a) * (x - p) / (q - p); };
    const grid = Array.from({ length: n + 1 }, (_, i) => {
      const x = xa + (xb - xa) * i / n, h = Math.max(foot + 0.3, heightAt(x)), cz = axisZ(w, x);
      // lumps fade out where the stump meets a standing wall
      const fade = Math.min(1, 0.15 + (x - xa) / 1.5, id === "A" ? 0.15 + (xb - x) / 1.5 : 1);
      return Array.from({ length: ARC }, (_, k) => {
        const t = Math.PI * k / (ARC - 1), cos = Math.cos(t), side = -Math.sign(cos), Y = foot + (h - foot) * Math.sin(t) ** 0.6;
        const half = (halfAt(w, Y) - 0.45) * Math.abs(cos) ** 0.42 * side;
        const big = noise(x / 1.6, Y / 1.4, half / 1.6, seed), small = noise(x / 0.65, Y / 0.6, half / 0.65, seed + 1);
        const step = (Y / 1.1 + big * 0.9) % 1, ledge = (step < 0 ? step + 1 : step) - 0.5;         // juts out, then cuts back
        const d = fade * Math.min(1, (h - foot) / 3) * (0.55 * big + 0.24 * small - 0.26 * ledge), up = Math.sin(t);
        return [x, k === 0 || k === ARC - 1 ? foot : Math.max(foot + 0.03, Y + d * up * 0.8), cz + half + d * -cos];
      });
    });
    skin("broken", grid);
  }

  // B's buttresses: upright blocks let into the leaning south face, with a sloped top
  for (let i = 0; i < BUTTRESS.count; i++) {
    const w = WALLS[BUTTRESS.wall], x = BUTTRESS.x0 + i * BUTTRESS.pitch, h = BUTTRESS.top;
    loft([x - BUTTRESS.width / 2, x + BUTTRESS.width / 2].map((X) => { const z = axisZ(w, X); return [[X, foot, z + 0.5], [X, h + 0.35, z + 0.5], [X, h, z + BUTTRESS.out], [X, foot, z + BUTTRESS.out]]; }), "face", "top");
  }

  // the low walls: upright, following their bends with mitred corners
  for (const { half, path } of LOW_WALLS) {
    const dir = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    loft(path.map(([x, z, h], i) => {
      const a = i ? dir(path[i - 1], path[i]) : dir(path[0], path[1]), b = i < path.length - 1 ? dir(path[i], path[i + 1]) : a;
      const l = Math.hypot(a[0] + b[0], a[1] + b[1]), t = [(a[0] + b[0]) / l, (a[1] + b[1]) / l], m = half / (t[0] * a[0] + t[1] * a[1]);
      const nx = t[1] * m, nz = -t[0] * m;
      return [[x + nx, foot, z + nz], [x + nx, h, z + nz], [x - nx, h, z - nz], [x - nx, foot, z - nz]];
    }), "low", "low");
  }

  // a broken block: its top ring of [x, y, z], an underside `thick` below that overhangs, and a smaller foot on the ground.
  // Small ones (thick 0) go straight from the top in to the foot.
  const rock = (top, thick, tuck) => {
    const n = top.length, c = [0, 1, 2].map((k) => top.reduce((s, p) => s + p[k], 0) / n), mid = [c[0], foot + (c[1] - foot) * 0.6, c[2]];
    const under = top.map(([x, y, z]) => [x, Math.max(foot + (y - foot) * 0.35, y - thick), z]);
    const base = under.map(([x, , z]) => [c[0] + (x - c[0]) * tuck, foot, c[2] + (z - c[2]) * tuck]);
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n;
      tri("broken", c, top[k], top[j], mid);
      if (thick) quad("broken", under[k], under[j], top[j], top[k], mid);
      const over = thick ? under : top;
      quad("broken", base[k], base[j], over[j], over[k], mid);
    }
  };
  for (const { ring, top: [h, east, south] } of SLABS) {
    const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    rock(ring.map(([x, z]) => [x, Math.max(0.45, h + (x - cx) * east + (z - cz) * south), z]), 1.5, 0.72);
  }
  // the spill of small blocks, inside its outline and clear of the slabs
  const rnd = seeded(87), within = (ring, x, z) => ring.reduce((hit, [x1, z1], i) => { const [x2, z2] = ring[(i + 1) % ring.length]; return (z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1 ? !hit : hit; }, false);
  for (let made = 0, tries = 0; made < SPILL.count && tries < 5000; tries++) {
    const x = 329 + rnd() * 13, z = -16 + rnd() * 15;
    if (!within(SPILL.ring, x, z) || SLABS.some((s) => within(s.ring, x, z))) continue;
    const size = 0.36 + rnd() ** 2 * 0.75, h = 0.5 + size * (0.2 + rnd() * 0.9), turn = rnd() * 6.28, lean = 0.15 + rnd() * 0.6, n = 4 + Math.floor(rnd() * 2);
    rock(Array.from({ length: n }, (_, k) => {
      const a = turn + k / n * 6.283 + (rnd() - 0.5) * 0.5, r = size * (0.75 + rnd() * 0.35);
      return [x + Math.cos(a) * r * 1.15, h + Math.cos(a - turn) * r * lean, z + Math.sin(a) * r * 0.85];
    }), 0, 0.8);
    made++;
  }

  const structure = new THREE.Group();
  structure.name = "structure";
  for (const [name, verts] of Object.entries(bags)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(verts.flatMap((v) => v[0]), 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(verts.flatMap((v) => v[1]), 2));
    g.computeVertexNormals();                                                  // flat, except where a skin gave its own
    verts.forEach((v, i) => { if (v[2]) g.attributes.normal.setXYZ(i, ...v[2]); });
    const mesh = new THREE.Mesh(g, materials[name]);
    mesh.name = `ore-walls-${name}`; mesh.castShadow = mesh.receiveShadow = true;
    structure.add(mesh);
  }
  root.add(structure);
  if (facade) root.add(buildFacade({ THREE, dims, materials, pits }));
  if (grounds) root.add(buildGrounds({ THREE, dims, materials, pits }));

  // counts, instances included
  let triangles = 0; const mats = new Set();
  root.traverse((o) => { if (!o.isMesh) return; const g = o.geometry; triangles += (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); [o.material].flat().forEach((m) => mats.add(m)); });
  root.userData.counts = { triangles, materials: mats.size };
  const [ox, oz] = shift(origin);
  root.position.set(ox, 0, oz);
  return root;
}

// The ground the model covers, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function steelworkersParkOreWallsSite(origin = dims.CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-396, -56], [313, -67], [372, -60], [404, -28], [416, 6], [416, 62], [336, 60], [-396, 60]].map(([x, z]) => [x + ox, z + oz]);
}

// The high walls' plans at y = 0, for the Development Map's `replaces`: flat closed rings [x, z, x, z, ...] of local metres round
// origin. No OSM or City building stands here; the rings follow the walls so a caller can test for one.
export function steelworkersParkOreWallsBuildingFootprints(origin = dims.CENTRE) {
  const [ox, oz] = shift(origin);
  return Object.values(WALLS).flatMap((w) => w.pieces.map(([x0, x1]) => {
    const h = halfAt(w, 0), r = [[x0, axisZ(w, x0) - h], [x1, axisZ(w, x1) - h], [x1, axisZ(w, x1) + h], [x0, axisZ(w, x0) + h]];
    return [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]);
  }));
}
