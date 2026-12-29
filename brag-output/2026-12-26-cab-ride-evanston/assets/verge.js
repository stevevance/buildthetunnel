// Weeds and grass along the edges of the gravel (the joined ride, both of its northern films: keep the two copies the same).
// On the UP North the whole top of the fill is gravel; grass comes through thinly near its edges, and thickly only in the last
// metre or so, where the brush begins (Nearmap's survey of March 9, 2026, from Cook County's viewer: looked at only, not
// traced; the patches here are made up). verge({ THREE, strips }): strips is a list of [[inner, outer, d, w], ...]: points
// along a strip, d metres along it and w metres wide there. Returns one see-through mesh to lay just over the gravel.
const WIDE = 5.2, LONG = 26;                                       // metres of ground in the picture: across (from the edge in) and along
export function verge({ THREE, strips, anisotropy = 8 }) {
  const W = 512, H = 2560, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const c = cv.getContext("2d"), px = W / WIDE, py = H / LONG;
  let s = 20260309; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const COLORS = ["#7b8a5a", "#71804f", "#87935f", "#69784a", "#98986a", "#a39c74"];
  const tuft = (x, y, size, k) => {                                // x metres in from the edge, y along
    c.fillStyle = COLORS[Math.floor(k * COLORS.length)];
    for (let i = 0; i < 9 + size * 26; i++) {
      const a = r() * 6.283, q = Math.sqrt(r()) * size, X = W - (x + Math.cos(a) * q) * px, Y = (y + Math.sin(a) * q * 1.5) * py, w = (0.03 + r() * 0.07) * px, h = (0.05 + r() * 0.12) * py;
      for (const o of [-H, 0, H]) { c.beginPath(); c.ellipse(X, Y + o, w, h, r() * 3, 0, 6.283); c.fill(); }
    }
  };
  // patchy along the line: thick in some places, bare in others (whole waves in LONG, so it repeats without a seam)
  const lush = (y) => { const a = y / LONG * 6.283; return 0.55 + 0.25 * Math.sin(a * 2 + 1) + 0.2 * Math.sin(a * 5 + 2.3) + 0.12 * Math.sin(a * 11); };
  for (let i = 0; i < 3400; i++) { const y = r() * LONG, x = Math.pow(r(), 1.9) * 2.3 * (0.35 + lush(y)); tuft(x, y, 0.07 + r() * 0.16, r()); }   // the ragged edge
  for (let i = 0; i < 1100; i++) { const y = r() * LONG, x = 0.8 + r() * (WIDE - 1.1); if (r() < lush(y) * (1.05 - x / WIDE)) tuft(x, y, 0.05 + r() * 0.2, r()); }   // and tufts out in the gravel
  const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.wrapT = THREE.RepeatWrapping; map.anisotropy = anisotropy;
  const pos = [], uv = [], idx = [];
  for (const l of strips) l.forEach(([a, b, d, w], i) => {
    pos.push(...a, ...b); uv.push(1 - w / WIDE, d / LONG, 1, d / LONG);
    if (i) {                                                        // (wound to face up, whichever side of the track it's on: from behind it would be lit from below)
      const n = pos.length / 3, [p, q] = l[i - 1], up = (q[2] - p[2]) * (a[0] - p[0]) - (q[0] - p[0]) * (a[2] - p[2]) > 0;
      idx.push(...(up ? [n - 4, n - 3, n - 2, n - 3, n - 1, n - 2] : [n - 4, n - 2, n - 3, n - 3, n - 2, n - 1]));
    }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.receiveShadow = true; m.name = "verge"; return m;
}
