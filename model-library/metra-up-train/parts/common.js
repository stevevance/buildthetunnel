/*
 * What Metra's locomotive and gallery cars share: rods, wedges and wheels for the merged geometry, pictures laid out in rows,
 * the Metra lettering, and the materials. The bag, steel, fluting and glass come from the CTA cars' kit.
 */
import { geometryBag, canvasTexture, partsMaterial, rr } from "../kit.js";

const CACHE = new WeakMap();
export function once(THREE, key, make) {
  if (!CACHE.has(THREE)) CACHE.set(THREE, new Map());
  const m = CACHE.get(THREE); if (!m.has(key)) m.set(key, make()); return m.get(key);
}
export const std = (THREE, name, o) => new THREE.MeshStandardMaterial({ name: "metra-" + name, roughness: 0.5, metalness: 0.03, side: THREE.DoubleSide, ...o });
export const shared = (THREE) => once(THREE, "shared", () => {
  const parts = partsMaterial(THREE); parts.name = "metra-parts";
  return { parts, lamps: new THREE.MeshBasicMaterial({ name: "metra-lamps", vertexColors: true, side: THREE.DoubleSide }) };
});

/* The CTA kit's bag, with a few more shapes */
export function bagOf(THREE) {
  const B = geometryBag(THREE), V = (p) => new THREE.Vector3(...p);
  B.quad = (p, color, uv = [0, 0, 1, 1]) => { const [a, b, c, d] = uv; B.sheet([[[...p[0], a, b], [...p[1], c, b]], [[...p[3], a, d], [...p[2], c, d]]], color); };
  // a solid between two matching outlines, open at the back
  B.prism = (front, back, color) => { B.fan(front, color); front.forEach((p, i) => { const j = (i + 1) % front.length; B.quad([p, front[j], back[j], back[i]], color); }); };
  B.rod = (a, b, r, color, n = 5) => {
    const A = V(a), D = V(b).sub(A), g = new THREE.CylinderGeometry(r, r, D.length(), n, 1, true);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().normalize())); g.translate(A.x + D.x / 2, A.y + D.y / 2, A.z + D.z / 2); B.add(g, color);
  };
  B.path = (pts, r, color, n) => { for (let i = 1; i < pts.length; i++) B.rod(pts[i - 1], pts[i], r, color, n); };
  B.cyl = (x, y, z, r, len, axis, color, n = 16, r2 = r) => {
    const g = new THREE.CylinderGeometry(r2, r, len, n); if (axis === "z") g.rotateX(Math.PI / 2); if (axis === "x") g.rotateZ(-Math.PI / 2); B.add(g.translate(x, y, z), color);
  };
  // an outline in x and y, given thickness from z0 to z1
  B.plate = (pts, z0, z1, color) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); B.add(new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }).translate(0, 0, z0), color); };
  B.wheel = (x, s, r, far, color = 0x4a4541) => {
    if (far) { B.fan([[x, r, s * 0.84], ...Array.from({ length: 9 }, (_, i) => [x + r * Math.cos(i * Math.PI / 4), r + r * Math.sin(i * Math.PI / 4), s * 0.84])], color); return; }
    B.cyl(x, r, s * 0.755, r, 0.13, "z", color, 20); B.cyl(x, r, s * 0.755, r * 0.74, 0.15, "z", 0x35302c, 16); B.cyl(x, r, s * 0.79, r * 0.32, 0.12, "z", 0x4a4541, 10);
  };
  return B;
}

/* A picture made of rows, each a stretch of a side in metres: { a, b, y0, y1, paint(x, glow) } */
export function rowPicture(THREE, w, rows) {
  const longest = Math.max(...rows.map((r) => r.b - r.a)), pad = Math.max(3, Math.round(w / 400)), k = (w - 2 * pad) / longest;
  let top = 0; const tops = rows.map((r) => { const t = top + pad; top = t + Math.ceil((r.y1 - r.y0) * k) + pad; return t; }), h = top;
  const draw = (scale, glow) => canvasTexture(THREE, Math.round(w * scale), Math.round(h * scale), (x) => rows.forEach((r, i) => {
    x.save(); x.scale(scale, scale); x.beginPath(); x.rect(0, tops[i] - pad, (r.b - r.a) * k + 2 * pad, (r.y1 - r.y0) * k + 2 * pad); x.clip();
    x.transform(k, 0, 0, -k, pad - r.a * k, tops[i] + r.y1 * k);
    if (glow) { x.fillStyle = "#000"; x.fillRect(r.a - 1, r.y0 - 1, r.b - r.a + 2, r.y1 - r.y0 + 2); }
    r.paint(x, glow); x.restore();
  }));
  return { map: draw(1, false), glow: () => draw(0.5, true), uv: (i, d, y) => [(pad + (d - rows[i].a) * k) / w, 1 - (tops[i] + (rows[i].y1 - y) * k) / h] };
}

/* The Metra wordmark in a box of pixels: a tall leaning M, smaller letters set high, two lines running out under them */
export function wordmark(x, X, Y, W, H, color) {
  x.save(); x.translate(X, Y); x.fillStyle = color; x.textAlign = "left"; x.textBaseline = "alphabetic";
  const word = (t, px, x0, base, wide) => { x.save(); x.font = "bold italic " + px + "px 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif"; const m = x.measureText(t).width; x.translate(x0, base); x.transform(wide / m, 0, -0.08, 1, 0, 0); x.fillText(t, 0, 0); x.restore(); };
  word("M", H * 1.36, 0, H, W * 0.3); word("etra", H * 0.92, W * 0.285, H * 0.66, W * 0.47);
  x.beginPath(); x.moveTo(W * 0.262, H * 0.75); x.lineTo(W * 0.88, H * 0.75); x.lineTo(W * 0.905, H * 0.82); x.lineTo(W * 0.25, H * 0.82); x.fill();
  x.beginPath(); x.moveTo(W * 0.24, H * 0.9); x.lineTo(W * 0.96, H * 0.9); x.lineTo(W, H); x.lineTo(W * 0.225, H); x.fill();
  x.restore();
}

/* One vehicle's or train's own lettering: the wordmarks, the locomotive's number and the cars' */
const AW = 1024;
export const REGION = { logo: [4, 4, 1000, 250], panel: [4, 264, 900, 150], board: [4, 424, 330, 130], number: [344, 424, 220, 110], flag: [574, 424, 170, 100], access: [754, 424, 90, 90], plate: [4, 564, 260, 80] };
export function lettering(THREE, { loco, livery, cars, far }) {
  const AH = 656 + Math.ceil(Math.max(cars.length, 1) / 4) * 104, f = far ? 0.5 : 1, car = (i) => [4 + (i % 4) * 254, 654 + Math.floor(i / 4) * 104, 246, 96];
  const uv = ([x, y, w, h]) => [(x + 1) / AW, 1 - (y + h - 1) / AH, (x + w - 1) / AW, 1 - (y + 1) / AH];
  const map = canvasTexture(THREE, AW * f, AH * f, (x) => {
    x.scale(f, f); const NUM = (px) => "bold " + px + "px 'Helvetica Neue', Helvetica, Arial, sans-serif", R = REGION;
    const text = (t, [X, Y, w, h], font) => { x.font = font; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, X + w / 2, Y + h * 0.54, w - 16); };
    wordmark(x, 12, 12, 980, 232, "#eef0ee");
    x.fillStyle = "#2f78c0"; x.fillRect(...R.panel); wordmark(x, 330, 290, 330, 98, "#f2f4f2");
    x.fillStyle = "#101214"; x.beginPath(); x.roundRect(...R.board, 26); x.fill(); x.fillStyle = "#f4f3ec"; text(loco, R.board, NUM(122));
    x.fillStyle = "#e6e9ec"; text(loco, R.number, NUM(96));
    const [fx, fy, fw, fh] = R.flag; for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? "#e9e7e2" : "#b8313a"; x.fillRect(fx, fy + i * fh / 13, fw, fh / 13 + 0.5); } x.fillStyle = "#2a3c70"; x.fillRect(fx, fy, fw * 0.42, fh * 7 / 13);
    x.fillStyle = "#e4e6e5"; for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) x.fillRect(fx + 6 + j * 11, fy + 6 + i * 10, 4, 4);
    const [ax, ay] = R.access; x.fillStyle = "#1f57a4"; x.fillRect(...R.access); x.strokeStyle = "#fff"; x.fillStyle = "#fff"; x.lineWidth = 7; x.beginPath(); x.arc(ax + 44, ay + 18, 7, 0, 7); x.fill();
    x.beginPath(); x.moveTo(ax + 44, ay + 28); x.lineTo(ax + 44, ay + 50); x.lineTo(ax + 62, ay + 50); x.lineTo(ax + 70, ay + 72); x.stroke(); x.beginPath(); x.arc(ax + 42, ay + 58, 18, 0.5, 4.2); x.stroke();
    x.fillStyle = "#c9cbc9"; x.fillRect(...R.plate); x.strokeStyle = "#77797a"; x.lineWidth = 3; x.strokeRect(R.plate[0] + 3, R.plate[1] + 3, R.plate[2] - 6, R.plate[3] - 6); wordmark(x, 60, 576, 150, 54, "#3b3e40");
    x.fillStyle = "#1d1f20"; cars.forEach((n, i) => text(String(n), car(i), NUM(100)));
  });
  return { mat: std(THREE, "lettering", { map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), at: (key) => uv(typeof key === "number" ? car(key) : REGION[key]) };
}
// Lettering on a flat side: from d0 to d1 back from the front corner (at x = front), readable from outside on either side
export const sideSign = (B, front, z, s, d0, d1, y0, y1, uv) => { const [a, b] = s > 0 ? [d1, d0] : [d0, d1]; B.quad([[front - a, y0, s * z], [front - b, y0, s * z], [front - b, y1, s * z], [front - a, y1, s * z]], 0xffffff, uv); };
export const mesh = (THREE, group, geo, mat, name, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.name = "metra-" + name; m.castShadow = shadow; m.receiveShadow = true; if (!shadow) m.userData.noShadow = true; group.add(m); return m; };
export { rr };
