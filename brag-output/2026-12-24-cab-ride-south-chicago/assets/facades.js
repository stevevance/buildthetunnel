/*
 * Every building away from the line: its real outline and height, with walls, windows, shop fronts and cornices drawn by the wall's
 * own shader, so thousands of them cost no more than plain boxes. Kinds, stories and pitched roofs are recorded() in stretch.js.
 * Each wall carries fa (metres along it, height, its length, its top) and fb (stories, shop, clapboard, a number of its own).
 */
import { recorded } from "./stretch.js";

export function buildFacades({ THREE, scene, list, pairs, lit, Batch, hash, mix }) {
  const cells = new Map(), roof = new Batch(THREE, 400), T = new THREE.Color();
  const cell = (x, z) => { const k = Math.floor(x / 400) + "," + Math.floor(z / 400); if (!cells.has(k)) cells.set(k, { p: [], n: [], c: [], a: [], b: [] }); return cells.get(k); };
  const up = (A, B, C) => ((B[0] - A[0]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[0] - A[0])) < 0 ? roof.tri(A, B, C) : roof.tri(A, C, B);
  for (const b of list) {
    const q = pairs(b.p), n = q.length, sp = Object.assign(recorded(b), b.wall && { w: b.wall[0], f: b.wall[1], frame: 0, gable: 0, shed: 0 }), h0 = hash(b.id % 997), area = q.reduce((a, p, i) => { const r = q[(i + 1) % n]; return a + p[0] * r[1] - r[0] * p[1]; }, 0), sg = area > 0 ? 1 : -1, deck = b.y > 3 ? b.y : 0, O = cell(q[0][0], q[0][1]);
    let H = b.h, G = null;
    if (sp.gable) {                                               // a pitched roof along the longer way of the outline
      const e = q.map((p, i) => { const r = q[(i + 1) % n]; return [r[0] - p[0], r[1] - p[1]]; }).sort((a, c) => Math.hypot(...c) - Math.hypot(...a))[0], l = Math.hypot(...e), u = [e[0] / l, e[1] / l], A = q.map((p) => p[0] * u[0] + p[1] * u[1]), C = q.map((p) => p[1] * u[0] - p[0] * u[1]);
      let [a0, a1, c0, c1] = [Math.min(...A), Math.max(...A), Math.min(...C), Math.max(...C)]; const wd = Math.min(a1 - a0, c1 - c0), turn = c1 - c0 > a1 - a0;
      if (Math.abs(area / 2) / ((a1 - a0) * (c1 - c0)) > 0.72 && wd < 13) { const rise = Math.min(3.4, wd * (sp.yr > 1945 ? 0.2 : 0.38)); if (turn) [a0, a1, c0, c1] = [c0, c1, a0, a1]; H = Math.max(b.h - rise / 2, 2.8 * sp.f); G = { a0, a1, c0, c1, rise, at: (a, c, y) => { const [i, j] = turn ? [c, a] : [a, c]; return [i * u[0] - j * u[1], y + deck, i * u[1] + j * u[0]]; } }; }
    }
    T.set(sp.w).multiplyScalar(0.94 + 0.12 * h0); const col = [T.r, T.g, T.b], fl = sp.shed ? 0 : sp.f, seed = (b.id % 1009) / 1009;
    const face = (v, nx, nz, at) => { for (const i of [0, 1, 2, 0, 2, 3].slice(0, v.length === 3 ? 3 : 6)) { O.p.push(...v[i]); O.n.push(nx, 0, nz); O.c.push(...col); O.a.push(...at[i]); O.b.push(fl, sp.shop, sp.frame ? 1 : 0, seed); } };
    q.forEach((p, i) => {
      const r = q[(i + 1) % n], L = Math.hypot(r[0] - p[0], r[1] - p[1]); if (L < 0.05) return; const nx = (r[1] - p[1]) / L * sg, nz = -(r[0] - p[0]) / L * sg;
      const v = [[p[0], deck, p[1]], [r[0], deck, r[1]], [r[0], H + deck, r[1]], [p[0], H + deck, p[1]]], at = [[0, 0, L, H], [L, 0, L, H], [L, H, L, H], [0, H, L, H]]; if (sg > 0) face([v[1], v[0], v[3], v[2]], nx, nz, [at[1], at[0], at[3], at[2]]); else face(v, nx, nz, at);
    });
    if (G) {
      const { a0, a1, c0, c1, rise, at } = G, m = (c0 + c1) / 2, o = 0.35, k = rise / ((c1 - c0) / 2); roof.paint([0x5b5550, 0x6e6259, 0x4c4a4b, 0x74685a][Math.floor(h0 * 37) % 4]);
      for (const s of [-1, 1]) { const c = s < 0 ? c0 : c1, v = [at(a0 - o, c + s * o, H - o * k), at(a1 + o, c + s * o, H - o * k), at(a1 + o, m, H + rise), at(a0 - o, m, H + rise)]; up(v[0], v[1], v[2]); up(v[0], v[2], v[3]); }
      for (const a of [a0, a1]) { const v = [at(a, c0, H), at(a, c1, H), at(a, m, H + rise)], w = at(a === a0 ? a0 - 1 : a1 + 1, m, H), z = at(a, m, H), nx = w[0] - z[0], nz = w[2] - z[2], X = (v[1][0] - v[0][0]) * nz - (v[1][2] - v[0][2]) * nx, L = 0.5; const t = X > 0 ? [v[1], v[0], v[2]] : v; face(t, nx, nz, t.map((p) => [0, p[1] - deck, L, H])); }
    } else {
      const y = H + deck; roof.paint(b.roof ?? (b.refined ? [0xd4d2cb, 0xc4c1b9, 0x6a6865, 0xe0ded8][Math.floor(h0 * 23) % 4] : [0xc9c7c0, 0xb7b4ad, 0x74716d, 0xd6d4ce, 0x5f5d5b][Math.floor(h0 * 23) % 5]));   // (roof: its real color, where it's known; refined: drawn in detail by stretch.js in its own film, with these roofs)
      for (const t of THREE.ShapeUtils.triangulateShape(q.map(([x, z]) => new THREE.Vector2(x, z)), [])) up(...t.map((i) => [q[i][0], y, q[i][1]]));
      if (!sp.shed && b.d < 420) { const x = q.reduce((s, p) => s + p[0], 0) / n, z = q.reduce((s, p) => s + p[1], 0) / n; roof.paint(sp.w, 0.85); roof.box(x + 2 * (h0 - 0.5), y + 0.7, z + 2 * hash(h0), 0.5, 0.7, 0.5); if (b.a > 350) { roof.paint(0xa9adaf); for (let i = 0; i < Math.min(5, b.a / 450); i++) roof.box(x + (hash(h0 + i) - 0.5) * 10, y + 0.55, z + (hash(h0 * 3 + i) - 0.5) * 10, 1.1, 0.55, 0.8); } }
    }
  }
  const m = lit();
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 fa; attribute vec4 fb; varying vec4 vA; varying vec4 vB;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvA = fa; vB = fb;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec4 vA; varying vec4 vB; float rnd(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float box(vec2 p, vec2 h, vec2 e) { vec2 q = clamp((h - abs(p)) / e + 0.5, 0.0, 1.0); return q.x * q.y; }`).replace("#include <color_fragment>", `#include <color_fragment>
      { float L = vA.z, H = vA.w, fl = floor(vB.x + 0.5), seed = vB.w, u = vA.x, y = vA.y; vec2 e = max(fwidth(vec2(u, y)), vec2(0.002)); vec3 wall = diffuseColor.rgb, stone = mix(wall, vec3(0.62, 0.58, 0.49), 0.75);
        if (vB.z > 0.5) { float v = y / 0.14, w = fwidth(v); wall *= mix(1.0, 0.68 + 0.32 * smoothstep(0.0, 0.18 + w, fract(v)), 1.0 - smoothstep(0.2, 0.6, w)); stone = vec3(0.8, 0.79, 0.75); }
        else wall *= 0.94 + 0.12 * rnd(floor(vec2(u / 2.7, y / 1.9)) + seed);
        vec3 c = wall; float line = 0.0;
        if (y < H) {
          c = mix(c, stone * 0.8, clamp((0.45 - y) / e.y + 0.5, 0.0, 1.0));
          if (vB.z < 0.5) { c = mix(c, stone, clamp((y - H + 0.22) / e.y + 0.5, 0.0, 1.0)); c = mix(c, stone * 0.92, box(vec2(0.0, y - H + 0.85), vec2(1.0, 0.09), e) * step(0.5, fl)); }
          float base = vB.y > 0.5 ? 3.75 : 0.5, up = vB.y > 0.5 ? fl - 1.0 : fl;
          if (L > 3.2 && up > 0.5) {
            float FH = (H - 0.95 - base) / up, n = max(1.0, floor((L - 0.6) / 3.0)), st = L / n, i = floor(u / st), j = floor((y - base) / FH), r = rnd(vec2(i + seed * 91.0, j + 3.0)), hw = r > 0.4 ? 0.85 : 0.52, hh = clamp(FH - 1.2, 0.5, 1.65) * 0.5;
            vec2 p = vec2(u - (i + 0.5) * st, y - base - j * FH - 0.9 - hh);
            if (j >= 0.0 && j < up) {
              float on = step(0.1, rnd(vec2(i * 1.7 + seed, 8.0)));
              c = mix(c, stone, on * max(box(p - vec2(0.0, hh + 0.17), vec2(hw + 0.18, 0.11), e), box(p + vec2(0.0, hh + 0.13), vec2(hw + 0.18, 0.08), e)));
              c = mix(c, r > 0.5 ? vec3(0.66, 0.64, 0.58) : vec3(0.05), on * box(p, vec2(hw + 0.06, hh + 0.06), e));
              vec3 g = mix(vec3(0.028, 0.036, 0.044), vec3(0.075, 0.09, 0.1), rnd(vec2(i, j * 7.0 + seed)) + 0.35 * p.y / hh); if (rnd(vec2(j + seed, i * 3.0)) > 0.5) g = mix(g, vec3(0.55, 0.52, 0.45), clamp((p.y - hh * (1.4 * r - 0.7)) / e.y + 0.5, 0.0, 1.0));
              float pane = box(vec2(abs(p.x) - (hw > 0.7 ? hw * 0.5 : 0.0), abs(p.y) - hh * 0.5), vec2(hw > 0.7 ? hw * 0.5 - 0.03 : hw, hh * 0.5 - 0.025), e); c = mix(c, g, on * pane);
              c *= 1.0 - 0.35 * on * box(p - vec2(0.0, hh - 0.04), vec2(hw, 0.05), e);
            }
          }
          if (vB.y > 0.5 && L > 4.0 && y < 3.75) {
            float n = max(1.0, floor(L / 5.2 + 0.5)), st = L / n, i = floor(u / st), r = rnd(vec2(i, seed * 57.0)); vec2 p = vec2(u - (i + 0.5) * st, y - 1.75);
            vec3 sign = r < 0.2 ? vec3(0.2, 0.03, 0.025) : r < 0.4 ? vec3(0.03, 0.07, 0.12) : r < 0.6 ? vec3(0.7, 0.67, 0.58) : r < 0.8 ? vec3(0.05, 0.1, 0.06) : vec3(0.45, 0.28, 0.05);
            c = mix(c, r > 0.78 ? vec3(0.3) * (0.8 + 0.2 * step(0.5, fract(y * 4.0))) : mix(vec3(0.03, 0.036, 0.042), vec3(0.09), step(0.86, fract(p.x / 1.15))), box(p, vec2(st * 0.5 - 0.32, 1.28), e)); c = mix(c, sign, box(vec2(p.x, y - 3.35), vec2(st * 0.5 - 0.2, 0.28), e));
          }
        }
        diffuseColor.rgb = c * (0.84 + 0.16 * smoothstep(0.0, 1.8, y)); }`);
  };
  m.customProgramCacheKey = () => "facade";
  for (const o of cells.values()) {
    if (!o.p.length) continue; const g = new THREE.BufferGeometry(); for (const [k, v, s] of [["position", o.p, 3], ["normal", o.n, 3], ["color", o.c, 3], ["fa", o.a, 4], ["fb", o.b, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, s));
    const w = new THREE.Mesh(g, m); w.castShadow = w.receiveShadow = true; scene.add(w);
  }
  for (const r of roof.meshes(lit({ side: THREE.DoubleSide }))) { r.castShadow = r.receiveShadow = true; scene.add(r); }
}
