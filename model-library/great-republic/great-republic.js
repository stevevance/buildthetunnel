/*
 * Great Republic, a self-unloading Great Lakes bulk carrier (built 1981 as American Republic) that loads coal on Chicago's Calumet River.
 *
 * Local metres: x toward the bow, y up from the water, z to starboard; the middle of the ship is at 0.
 *
 *   SEEN (photos of 2011, about 2017 and November 2026): red hull and deck, all the white deckhouse aft with the wheelhouse on top, the white
 *     truss boom lying forward from the house over the hatches to about the middle of the ship, a white mast on the bow.
 *   PUBLISHED (Boatnerd's page for the ship, Seaway Review): 193.5 m by 20.7 m (634 ft 10 in by 68 ft), hull 12.2 m deep, boom 76.2 m.
 *   ASSUMED: the freeboard (riding light, coming in to load), the number of hatches, every size on the deckhouse and boom.
 *
 * Sources: refs/SOURCES.md
 *   import { buildGreatRepublic } from "./great-republic.js";   // lettering: false leaves the name off (it needs a canvas)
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

export const GREAT_REPUBLIC_SIZE = { length: 193.5, beam: 20.7 };
export function buildGreatRepublic({ THREE, lettering = typeof document !== "undefined" } = {}) {
  const group = new THREE.Group(); group.name = "great-republic"; const b = kit(THREE), L = 96.75, B = 10.35, DECK = 6.6;
  const RED = 0x8a2f2d, DARK = 0x6d2a29, WHITE = 0xe9e8e2, GLASS = 0x23303a, GREY = 0x9a9d9c;
  /* the hull: straight sides, a square stern, a full round bow that flares and rises */
  const half = (x) => x > 74 ? B * Math.pow(Math.max(0, 1 - Math.pow((x - 74) / (L - 74), 2.3)), 0.55) : x < -88 ? B * (0.86 + 0.14 * (x + L) / (L - 88)) : B, top = (x) => DECK + (x > 78 ? 2.6 * Math.min(1, (x - 78) / 5) : 0);
  const xs = [-L, -92, -88, -60, -30, 0, 30, 55, 74, 78, 80, 83, 86, 89, 91.5, 93.5, 95, 96, 96.5, L];
  for (let i = 0; i + 1 < xs.length; i++) { const [p, q] = [xs[i], xs[i + 1]], hp = half(p), hq = half(q), k = (x) => x > 74 ? 0.93 : 1;
    for (const s of [1, -1]) { const f = (y0p, y0q, y1p, y1q, kp0, kq0) => { const a = [p, y0p, s * hp * kp0], c = [q, y0q, s * hq * kq0], d = [q, y1q, s * hq], e = [p, y1p, s * hp]; s > 0 ? b.quad(a, c, d, e) : b.quad(c, a, e, d); };
      b.paint(DARK, 0.8); f(-1.5, -1.5, 0.5, 0.5, k(p), k(q)); b.paint(RED); f(0.5, 0.5, top(p), top(q), 1, 1); }
    b.paint(0x7d3a36); b.quad([p, Math.min(top(p), DECK + 1.6), hp], [q, Math.min(top(q), DECK + 1.6), hq], [q, Math.min(top(q), DECK + 1.6), -hq], [p, Math.min(top(p), DECK + 1.6), -hp]); }
  { const h = half(-L); b.paint(RED); b.quad([-L, -1.5, -h], [-L, -1.5, h], [-L, DECK, h], [-L, DECK, -h]); }
  /* hatches, and a rail along each side */
  for (let x = -50; x < 72; x += 7.3) { b.paint(DARK, 1.05); b.box(x - 2.6, x + 2.6, DECK, DECK + 0.95, -6.2, 6.2); b.paint(0x8c4a44); b.box(x - 2.4, x + 2.4, DECK + 0.95, DECK + 1.15, -6, 6); }
  for (const s of [1, -1]) { b.paint(WHITE, 0.9); for (const y of [0.55, 1.05]) b.rod([-60, DECK + y, s * 10.1], [77, DECK + y, s * 10.1], 0.035); for (let x = -60; x <= 77; x += 4) b.rod([x, DECK, s * 10.1], [x, DECK + 1.05, s * 10.1], 0.04); }
  /* the deckhouse */
  const tier = (x0, x1, y0, y1, w, win = true) => { b.paint(WHITE); b.box(x0, x1, y0, y1, -w, w); b.paint(WHITE, 0.93); b.box(x0 - 0.7, x1 + 0.9, y1, y1 + 0.16, -w - 0.8, w + 0.8); b.paint(GREY); for (const s of [1, -1]) b.rod([x0 - 0.6, y1 + 1.05, s * (w + 0.7)], [x1 + 0.8, y1 + 1.05, s * (w + 0.7)], 0.04); b.rod([x1 + 0.8, y1 + 1.05, -w - 0.7], [x1 + 0.8, y1 + 1.05, w + 0.7], 0.04);
    if (win) { b.paint(GLASS); for (let x = x0 + 1.8; x < x1 - 1; x += 2.9) for (const s of [1, -1]) b.box(x, x + 0.75, y0 + 1.3, y0 + 2.1, s > 0 ? w : -w - 0.04, s > 0 ? w + 0.04 : -w); for (let z = -w + 1.6; z < w - 1; z += 2.7) b.box(x1, x1 + 0.04, y0 + 1.3, y0 + 2.1, z, z + 0.75); } };
  tier(-94, -63, DECK, DECK + 3, 9.3); tier(-91, -68, DECK + 3.16, DECK + 6.1, 8.2); tier(-89, -70, DECK + 6.26, DECK + 9.2, 7.4); tier(-88, -71.5, DECK + 9.36, DECK + 12.2, 6.6);
  { const y = DECK + 12.36; b.paint(WHITE); b.box(-82, -71.8, y, y + 1.1, -7.4, 7.4); b.paint(GLASS); b.box(-81.8, -71.6, y + 1.1, y + 2.2, -7.2, 7.2); b.paint(WHITE); b.box(-82.4, -71.2, y + 2.2, y + 2.6, -7.8, 7.8); b.rod([-77, y + 2.6, 0], [-77, y + 8.5, 0], 0.22); b.box(-77.3, -76.7, y + 5.2, y + 5.4, -2.2, 2.2); b.paint(0x4c5154); b.box(-76.6, -76.2, y + 4, y + 4.25, -1.6, 1.6); }
  { const y = DECK + 12.36; b.paint(RED); b.box(-91, -85.4, DECK + 9.2, y + 4.6, -2.3, 2.3); b.paint(0x1e1f20); b.box(-91.1, -85.3, y + 4.6, y + 6.1, -2.4, 2.4); for (const z of [-1.1, 0, 1.1]) b.rod([-88, y + 6, z], [-88.4, y + 7.4, z], 0.28); }
  for (const s of [1, -1]) { b.paint(0xc9562a); b.box(-86, -79.4, DECK + 7, DECK + 8.8, s > 0 ? 8.3 : -10.1, s > 0 ? 10.1 : -8.3); }   // lifeboats
  /* the boom and what holds it: a tower before the house, the truss lying forward along the middle */
  const x0 = -58, x1 = 19, y = DECK + 2.6, top3 = (x) => y + 2.9 - 1.2 * Math.max(0, (x - 0) / 19); b.paint(WHITE, 0.95);
  b.box(-61.5, -56, DECK, DECK + 4.4, -4.4, 4.4); for (const s of [1, -1]) { b.rod([-60.5, DECK + 4.4, s * 3.4], [-57.5, DECK + 13.6, s * 1.2], 0.3); b.rod([-56.4, DECK + 4.4, s * 3.4], [-57.5, DECK + 13.6, s * 1.2], 0.3); b.rod([-57.5, DECK + 13.6, s * 1.2], [-22, top3(-22), s * 1.5], 0.11); }
  for (const z of [-1.6, 1.6]) { b.rod([x0, y, z], [x1, y, z], 0.17); b.rod([x0, top3(x0), z], [x1, top3(x1), z], 0.17); for (let x = x0, i = 0; x < x1 - 1; x += 5.5, i++) { const e = Math.min(x + 5.5, x1); b.rod([x, y, z], [x, top3(x), z], 0.1); i % 2 ? b.rod([x, top3(x), z], [e, y, z], 0.1) : b.rod([x, y, z], [e, top3(e), z], 0.1); } }
  for (let x = x0; x <= x1; x += 5.5) { b.rod([x, y, -1.6], [x, y, 1.6], 0.1); b.rod([x, top3(x), -1.6], [x, top3(x), 1.6], 0.1); } b.paint(0x3c3f40); b.box(x0, x1 + 1, y + 0.25, y + 0.5, -0.9, 0.9);
  /* the bow: mast, windlasses, anchors */
  b.paint(WHITE); b.box(83, 86, DECK + 1.6, DECK + 4.2, -1.3, 1.3); b.rod([84.5, DECK + 4, 0], [84.5, DECK + 14, 0], 0.35); b.box(84.2, 84.8, DECK + 10.5, DECK + 10.8, -1.8, 1.8); b.paint(0x4c5154); for (const s of [1, -1]) b.box(79.5, 81.5, DECK + 1.6, DECK + 2.7, s * 3 - 0.8, s * 3 + 0.8);
  /* foam at the bow and behind the stern, just above the water */
  b.paint(0xc8d6da); for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const p = [90 - i * 7, half(90 - i * 7)], q = [90 - (i + 1) * 7, half(90 - (i + 1) * 7)], w = 0.7 * (1 - i / 4), v = 0.7 * (1 - (i + 1) / 4); const a = [p[0], 0.05, s * p[1]], c = [q[0], 0.05, s * q[1]], d = [q[0], 0.05, s * (q[1] + v)], e = [p[0], 0.05, s * (p[1] + w)]; s > 0 ? b.quad(a, c, d, e) : b.quad(e, d, c, a); }
  b.paint(0xa9bfc6); b.quad([-L - 13, 0.05, 2.2], [-L, 0.05, 5], [-L, 0.05, -5], [-L - 13, 0.05, -2.2]);
  group.add(b.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide })));
  if (lettering) { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 96; const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.font = "bold 78px Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("GREAT REPUBLIC", 512, 50);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.4, roughness: 0.8 });
    for (const s of [1, -1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.31), m); q.position.set(64, DECK - 1.5, s * (B + 0.03)); if (s < 0) q.rotation.y = Math.PI; group.add(q); } }
  return group;
}
