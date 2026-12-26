/*
 * Calumet Fisheries, 3259 E 95th St, Chicago: the smoked-fish shack at the west end of the 95th Street Bridge over the Calumet River.
 *
 * Local metres: x east, y up, z south; y = 0 is the ground.
 *
 *   MEASURED: the outline (OpenStreetMap way 211352838, from the City's footprints); the height, 3.9 m (2022 LiDAR).
 *   SEEN (Flickr photos, CC BY, 2008-2011): white board walls, the red shingled mansard on every side, the painted menu on the west wall with
 *     its colours, the big window at that wall's north end, the windows on the 95th St side.
 *   ASSUMED: the eave's height and overhang, the letters' exact shapes and spacing, the east side, the smokehouse behind. The roof burned in
 *     2023 and was rebuilt; the sign may have changed too: check a photo from after June 2024.
 *
 * Sources: refs/SOURCES.md
 *   import { buildCalumetFisheries } from "./calumet-fisheries.js";
 */

// a small mesh builder: coloured faces, joined into one mesh
const kit = (THREE) => {
  const P = [], C = [], c = new THREE.Color(); let k = [1, 1, 1];
  const o = {
    paint: (hex, f = 1) => { c.set(hex); k = [c.r * f, c.g * f, c.b * f]; return o; },
    tri: (...q) => { for (const v of q) { P.push(...v); C.push(...k); } },
    quad: (a, b, d, e) => { o.tri(a, b, d); o.tri(a, d, e); },
    box: (x0, x1, y0, y1, z0, z1) => { const v = (i) => [i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0]; for (const f of [[4, 5, 7, 6], [1, 0, 2, 3], [5, 1, 3, 7], [0, 4, 6, 2], [6, 7, 3, 2], [0, 1, 5, 4]]) o.quad(...f.map(v)); },
    rod: (a, b, r) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A).normalize(), u = new THREE.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize().multiplyScalar(r), w = d.clone().cross(u), R = [u, w, u.clone().negate(), w.clone().negate()]; for (let i = 0; i < 4; i++) { const p = R[i], q = R[(i + 1) % 4]; o.quad(A.clone().add(p).toArray(), A.clone().add(q).toArray(), B.clone().add(q).toArray(), B.clone().add(p).toArray()); } },
    mesh: (mat) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m; },
  }; return o;
};

export const CALUMET_FISHERIES_CENTRE = [-87.544017, 41.722643];
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const SIGN = [[["CALUMET FISHERIES", "r", 1], [" INC.", "r", 0.5]], [["95", "k", 1.12], ["TH", "k", 0.6, 1], [" AT THE BRIDGE", "k", 1.12]], [["FINEST FRENCH FRIED", "g", 0.82]], [["ShRIMP ", "r", 0.62], ["SMELT ", "k", 0.62], ["FISH CHIPS ", "g", 0.62], ["OYSTERS ", "r", 0.62], ["CATFISH", "k", 0.62]], [["SMOKED FISH ", "g", 0.84], ["CHUBS ", "r", 0.62], ["SALMON", "k", 0.62]], [["STURGEON ", "r", 0.66], ["TROUT ", "k", 0.66], ["SABLE ", "g", 0.66], ["EEL", "r", 0.66]]];
export function buildCalumetFisheries({ THREE, origin = CALUMET_FISHERIES_CENTRE, lettering = typeof document !== "undefined" } = {}) {
  const group = new THREE.Group(); group.name = "calumet-fisheries"; group.position.set((CALUMET_FISHERIES_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - CALUMET_FISHERIES_CENTRE[1]) * KY);
  const b = kit(THREE), X0 = -4.75, X1 = 4.05, Z0 = -6.35, Z1 = 1.4, EAVE = 2.4, TOP = 4.2, WHITE = 0xe6e4dc, RED = 0xa53a2e, GLASS = 0x2d3a40;
  b.paint(WHITE); b.box(X0, X1, 0, EAVE + 0.3, Z0, Z1); b.paint(0x9b978d); b.box(X0 - 0.04, X1 + 0.04, 0, 0.16, Z0 - 0.04, Z1 + 0.04);
  b.paint(0xbab6ac); b.box(-0.1, X1 - 0.1, 0, 2.9, Z1, 6.8); b.paint(0x6c6a66); b.box(-0.2, X1, 2.9, 3.05, Z1, 6.9);                          // the back wing, the smokehouse in it
  b.paint(0x5b4f47); b.rod([1.2, 3, 5.6], [1.2, 4.9, 5.6], 0.16); b.rod([2.6, 3, 5.6], [2.6, 4.5, 5.6], 0.14);
  /* the mansard: rows of shingles from the eave (0.65 m out) up to a rim round the flat roof */
  const ring = (t) => { const o = 0.65 - 0.7 * t; return [[X0 - o, Z0 - o], [X1 + o, Z0 - o], [X1 + o, Z1 + o], [X0 - o, Z1 + o]]; }, N = 7;
  b.paint(WHITE, 0.85); { const r = ring(0).map(([x, z]) => [x, EAVE, z]); b.quad(r[0], r[1], r[2], r[3]); }
  for (let i = 0; i < N; i++) { const lo = ring(i / N), hi = ring((i + 1) / N), y0 = EAVE + (TOP - EAVE) * i / N, y1 = EAVE + (TOP - EAVE) * (i + 1) / N; for (let k = 0; k < 4; k++) { const [a, c, d, e] = [lo[k], lo[(k + 1) % 4], hi[(k + 1) % 4], hi[k]], n = 6; for (let j = 0; j < n; j++) { const f = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], A = f(a, c, j / n), C = f(a, c, (j + 1) / n), D = f(e, d, (j + 1) / n), E = f(e, d, j / n); b.paint(RED, 0.9 + 0.16 * ((j * 7 + i * 5 + k * 3) % 5) / 5); b.quad([C[0], y0, C[1]], [A[0], y0, A[1]], [E[0], y1, E[1]], [D[0], y1, D[1]]); }
    b.paint(0x5f211b); b.rod([a[0], y0, a[1]], [c[0], y0, c[1]], 0.025); } }
  { const r = ring(1).map(([x, z]) => [x, TOP - 0.05, z]); b.paint(0x77736b); b.quad(r[3], r[2], r[1], r[0]); }
  /* windows: the west wall's north end, and along 95th St, with the door */
  const west = (z0, z1, y0, y1) => { b.paint(0xf1efe8); b.box(X0 - 0.06, X0, y0 - 0.08, y1 + 0.08, z0 - 0.08, z1 + 0.08); b.paint(GLASS); b.box(X0 - 0.08, X0, y0, y1, z0, z1); }, north = (x0, x1, y0, y1, c = GLASS) => { b.paint(0xf1efe8); b.box(x0 - 0.08, x1 + 0.08, y0 - 0.08, y1 + 0.08, Z0 - 0.06, Z0); b.paint(c); b.box(x0, x1, y0, y1, Z0 - 0.08, Z0); };
  west(Z0 + 0.35, Z0 + 2.1, 1.05, 2.2); for (const x of [-4.2, -2.3, 0.6, 2.4]) north(x, x + 1.4, 1.05, 2.2); north(-0.65, 0.25, 0.08, 2.15, 0x55606a);
  group.add(b.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide })));
  if (lettering) { const W = 5.0, H = 2.0, cv = document.createElement("canvas"); cv.width = 1500; cv.height = 600; const g = cv.getContext("2d"), INK = { r: "#b32a2c", k: "#1c1b1d", g: "#54566a" }; g.fillStyle = "#e9e7e0"; g.fillRect(0, 0, 1500, 600); g.textBaseline = "alphabetic";
    let y = 40; for (const row of SIGN) { const s = Math.max(...row.map((p) => p[2])) * 88; y += s; const F = (p) => { g.font = `bold ${Math.round(p[2] * 88)}px "Arial Narrow", Arial, sans-serif`; }; let w = 0; for (const p of row) { F(p); w += g.measureText(p[0]).width; } const k = Math.min(1, 1380 / w); g.save(); g.translate(750 - w * k / 2, y); g.scale(k, 1); let x = 0; for (const p of row) { F(p); g.fillStyle = INK[p[1]]; g.fillText(p[0], x, p[3] ? -30 : 0); x += g.measureText(p[0]).width; } g.restore(); y += 19; }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })); m.rotation.y = -Math.PI / 2; m.position.set(X0 - 0.05, 1.3, Z1 - 0.3 - W / 2); group.add(m); }
  return group;
}
