/*
 * The South Shore Cultural Center's park: its nine-hole golf course, beach, dunes, woods, stables' yard and lots, from OpenStreetMap
 * (assets/grounds.js); colors by eye from the County's 2025 aerial. The mowing stripes, flags and boulders' places are assumed.
 */
export function buildPark({ THREE, scene, S, lit, batch, add, flat, ribbon, hash, pairs, PARK, shore, centre }) {
  const mown = (color, w, dir) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 1 }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvG = position;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vG;").replace("#include <color_fragment>", `#include <color_fragment>
    { float v = dot(vG.xz, vec2(${Math.cos(dir).toFixed(4)}, ${Math.sin(dir).toFixed(4)})) / ${w.toFixed(2)}, e = fwidth(v), t = abs(fract(v * 0.5) * 2.0 - 1.0); diffuseColor.rgb *= mix(1.0, mix(0.93, 1.07, smoothstep(0.5 - e, 0.5 + e, t)), 1.0 - smoothstep(0.3, 0.9, e)); diffuseColor.rgb *= 0.97 + 0.06 * fract(sin(dot(floor(vG.xz * 0.7), vec2(12.99, 78.23))) * 43758.5); }`); }; m.customProgramCacheKey = () => "mown" + w + dir; return m; };
  const plain = (color, grain) => S.grain(new THREE.MeshStandardMaterial({ color, roughness: 1 }), grain);
  const M = { fairway: mown(0x7d9f52, 5, 0.18), green: mown(0x95bd66, 1.6, 0.9), fringe: plain(0x6d8f48, "grass"), tee: mown(0x88ad5a, 1.6, 0.18), bunker: plain(0xe0d2a9, "ground"), wood: plain(0x5c6b41, "grass"), dune: plain(0xb3a97e, "grass"), beach: plain(0xe3d3a9, "ground"), rock: plain(0xa8a499, "ground"), garden: plain(0x5f8045, "grass"), parking: plain(0x8d8c88, "asphalt"), water: new THREE.MeshStandardMaterial({ color: 0x3b5c63, roughness: 0.2 }), arena: plain(0xb9a888, "ground") };
  const Y = { wood: 0.024, dune: 0.028, beach: 0.032, rock: 0.034, fairway: 0.036, garden: 0.036, arena: 0.038, parking: 0.038, tee: 0.046, green: 0.054, bunker: 0.06, water: 0.06 };
  const beaches = [];
  for (const [k, p] of PARK.areas) { const q = pairs(p); if (k === "beach") beaches.push(q); if (k === "green") { const c = q.reduce((a, v) => [a[0] + v[0] / q.length, a[1] + v[1] / q.length], [0, 0]); flat(q.map(([x, z]) => { const l = Math.hypot(x - c[0], z - c[1]) || 1; return [x + (x - c[0]) / l * 2.2, z + (z - c[1]) / l * 2.2]; }), 0.044, M.fringe); } if (M[k]) flat(q, Y[k], M[k]); }
  const walk = batch(), b = batch(), hedge = batch(), rocks = [];
  for (const [k, p] of PARK.paths) if (k === 2) { walk.paint(0xb7b1a2); ribbon(walk, pairs(p), 1.1, 1.1, 0.066); }
  for (const [x, z] of PARK.pins) { b.paint(0xf1efe6); b.rod([x, 0, z], [x, 2.3, z], 0.025); b.paint(0xc9302a); b.quad([x, 2.28, z], [x + 0.55, 2.12, z + 0.1], [x + 0.55, 2.02, z + 0.1], [x, 1.86, z]); b.quad([x, 1.86, z], [x + 0.55, 2.02, z + 0.1], [x + 0.55, 2.12, z + 0.1], [x, 2.28, z]); }
  const along = (q, step, f) => { for (let i = 0; i + 1 < q.length; i++) { const [a, c] = [q[i], q[i + 1]], l = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.max(1, Math.round(l / step)); if (l > 0.05) for (let j = 0; j < n; j++) f(a[0] + (c[0] - a[0]) * (j + 0.5) / n, a[1] + (c[1] - a[1]) * (j + 0.5) / n, (c[0] - a[0]) / l, (c[1] - a[1]) / l, l / n); } };
  for (const [k, p] of PARK.lines) along(pairs(p), k === "fence" ? 3 : k === "rocks" ? 1.5 : 2.4, (x, z, ux, uz, l) => {
    if (k === "rocks") { for (let i = 0; i < 2; i++) rocks.push([x + 2.6 * (hash(x + i) - 0.5), z + 2.6 * (hash(z + i * 3) - 0.5)]); return; }
    if (k === "hedge") { hedge.paint(0x4c6a36, 0.9 + 0.2 * hash(x)); hedge.box(x, 0.55, z, l / 2 + 0.05, 0.6 + 0.08 * hash(z), 0.45, ux, uz); return; }
    if (k === "fence") { b.paint(0x2b2f31); b.rod([x - ux * l / 2, 0, z - uz * l / 2], [x - ux * l / 2, 1.3, z - uz * l / 2], 0.035); for (const y of [0.35, 1.2]) b.rod([x - ux * l / 2, y, z - uz * l / 2], [x + ux * l / 2, y, z + uz * l / 2], 0.02); return; }
    b.paint(0xb6b0a4, 0.95 + 0.1 * hash(x)); b.box(x, 0.35, z, l / 2 + 0.02, 0.4, 0.17, ux, uz);
  });
  // the rubble that holds the shore, all but where the beach is
  const inside = (x, z, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };
  along(shore.filter(([x, z]) => Math.hypot(x - centre[0], z - centre[1]) < 700), 1.6, (x, z, ux, uz) => { if (beaches.some((q) => inside(x, z, q) || inside(x + uz * 6, z - ux * 6, q) || inside(x - uz * 6, z + ux * 6, q))) return; for (let i = 0; i < 3; i++) { const o = (hash(x * 1.3 + i * 7) - 0.5) * 6.5; rocks.push([x + uz * o, z - ux * o]); } });
  const g = new THREE.IcosahedronGeometry(1, 0), R = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), rocks.length), o = new THREE.Object3D(), c = new THREE.Color();
  rocks.forEach(([x, z], i) => { const s = 0.5 + 0.75 * hash(x * 3.3 + i); o.position.set(x, 0.05, z); o.rotation.set(hash(x) * 6, hash(z) * 6, 0); o.scale.set(s * 1.3, s * 0.75, s); o.updateMatrix(); R.setMatrixAt(i, o.matrix); R.setColorAt(i, c.set([0xb9b5aa, 0xa29d92, 0xcac5b8, 0x8f8b82][i % 4])); });
  R.castShadow = R.receiveShadow = true; R.frustumCulled = false; scene.add(R);
  add(walk.meshes(lit({}, "concrete"))); add(b.meshes(lit({ roughness: 0.7 })), true); add(hedge.meshes(lit({}, "grass")), true);
}

// cars standing in a lot: rows across its longest side, a share of the stalls filled
export function lotCars({ q, fill, hash, put }) {
  let u = [1, 0], best = 0; q.forEach((a, i) => { const b = q[(i + 1) % q.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > best) { best = l; u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; } });
  const inside = (x, z) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };
  const A = q.map((p) => p[0] * u[0] + p[1] * u[1]), V = q.map((p) => p[1] * u[0] - p[0] * u[1]), a0 = Math.min(...A), a1 = Math.max(...A), v1 = Math.max(...V); let v = Math.min(...V) + 2.9, k = 0;
  while (v < v1 - 2.4) { for (let a = a0 + 1.6; a < a1 - 1.4; a += 2.75) { const at = (i, j) => [i * u[0] - j * u[1], i * u[1] + j * u[0]], p = at(a, v), h = hash(p[0] * 1.9 + p[1]); if (h < fill && [[-1.2, -2.6], [1.2, -2.6], [-1.2, 2.6], [1.2, 2.6]].every(([i, j]) => inside(...at(a + i, v + j)))) { const s = h * 99 % 1 < 0.7 === (k % 2 === 0) ? -1 : 1; put(p[0], p[1], -u[1] * s, u[0] * s, h * 1000); } } v += k++ % 2 ? 5.4 : 11.6; }
}
