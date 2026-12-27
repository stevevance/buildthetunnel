/* ---- a batch of coloured triangles, merged into one mesh per 300 m square, so what's out of view isn't drawn ---- */
export class Batch {
  constructor(THREE, cell = 300) { this.T = THREE; this.cell = cell; this.cells = new Map(); this.c = [1, 1, 1]; this.color = new THREE.Color(); }
  paint(hex, k = 1) { this.color.set(hex); this.c = [this.color.r * k, this.color.g * k, this.color.b * k]; return this; }
  at(x, z) { const k = Math.floor(x / this.cell) + "," + Math.floor(z / this.cell); let b = this.cells.get(k); if (!b) this.cells.set(k, b = { p: [], n: [], c: [] }); return b; }
  tri(a, b, c, n) {
    const o = this.at(a[0], a[2]);
    if (!n) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map((q) => q / l); }
    o.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { o.n.push(...n); o.c.push(...this.c); }
  }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  // a box: its middle, half sizes, and the unit vector (ux, uz) its length runs along
  box(x, y, z, hl, hh, hw, ux = 1, uz = 0, bottom = false) {
    const P = (s, t, v) => [x + ux * s * hl - uz * t * hw, y + v * hh, z + uz * s * hl + ux * t * hw];
    const f = [[P(-1, 1, 1), P(1, 1, 1), P(1, -1, 1), P(-1, -1, 1)], [P(-1, 1, -1), P(1, 1, -1), P(1, 1, 1), P(-1, 1, 1)], [P(1, -1, -1), P(-1, -1, -1), P(-1, -1, 1), P(1, -1, 1)], [P(1, 1, -1), P(1, -1, -1), P(1, -1, 1), P(1, 1, 1)], [P(-1, -1, -1), P(-1, 1, -1), P(-1, 1, 1), P(-1, -1, 1)]];
    if (bottom) f.push([P(-1, -1, -1), P(1, -1, -1), P(1, 1, -1), P(-1, 1, -1)]);
    for (const q of f) this.quad(...q);
  }
  rod(a, b, r) {                                               // a three-sided bar from a to b
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1, u = d.map((q) => q / l);
    const s = Math.abs(u[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], v = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]], m = Math.hypot(...v), w = v.map((q) => q / m), k = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const ring = (p) => [0, 1, 2].map((i) => { const t = i * 2.0944; return p.map((q, j) => q + r * (Math.cos(t) * w[j] + Math.sin(t) * k[j])); });
    const A = ring(a), B = ring(b); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; this.quad(A[i], A[j], B[j], B[i]); }
  }
  meshes(material, set = {}) {
    const T = this.T; return [...this.cells.values()].map((o) => {
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(o.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(o.n, 3)); g.setAttribute("color", new T.Float32BufferAttribute(o.c, 3));
      return Object.assign(new T.Mesh(g, material), set);
    });
  }
}

// an InstancedMesh split into squares `cell` metres wide, so those out of the picture (or the sun's) aren't drawn
export function sections(THREE, mesh, cell = 400) {
  const cells = new Map(), m = new THREE.Matrix4(), c = new THREE.Color();
  for (let i = 0; i < mesh.count; i++) { mesh.getMatrixAt(i, m); const k = Math.floor(m.elements[12] / cell) + "," + Math.floor(m.elements[14] / cell); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(i); }
  return [...cells.values()].map((list) => {
    const q = new THREE.InstancedMesh(mesh.geometry, mesh.material, list.length); Object.assign(q.userData, mesh.userData);
    list.forEach((i, j) => { mesh.getMatrixAt(i, m); q.setMatrixAt(j, m); if (mesh.instanceColor) { mesh.getColorAt(i, c); q.setColorAt(j, c); } });
    q.computeBoundingSphere(); return q;
  });
}
