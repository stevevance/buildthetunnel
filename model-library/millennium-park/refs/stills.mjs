// node model-library/millennium-park/refs/stills.mjs <out dir> [options JSON]: the droplet has no Chrome, so this draws the model's
// stills with a small software rasteriser (z-buffer, Lambert shading from one sun plus ambient, material colours, no
// textures or shadows) at 1400 x 900, and a 2 x 2 contact sheet of the first four. Views as name=cx,cy,cz@lx,ly,lz@fov.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { register } from "node:module";
register("./three-hooks.mjs", import.meta.url);
const THREE = await import("three");
const m = await import("../millennium-park.js");
const [OUT, OPTS = "{}", ...VIEWS] = process.argv.slice(2);
const W = 1400, H = 900;
const g = m.buildMillenniumPark({ THREE, origin: m.MILLENNIUM_PARK_CENTRE, ...JSON.parse(OPTS) });
g.updateMatrixWorld(true);
// Flatten every triangle into world space with its colour
const P = [], C = [];
const v = new THREE.Vector3(), mi = new THREE.Matrix4(), mw = new THREE.Matrix4(), col = new THREE.Color();
g.traverse((o) => {
  if (!o.isMesh) return;
  const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, pos = geo.attributes.position;
  const n = o.isInstancedMesh ? o.count : 1;
  for (let k = 0; k < n; k++) {
    mw.copy(o.matrixWorld);
    if (o.isInstancedMesh) { o.getMatrixAt(k, mi); mw.multiply(mi); }
    col.copy(o.material.color);
    if (o.isInstancedMesh && o.instanceColor) o.getColorAt(k, col);
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(mw); P.push(v.x, v.y, v.z); }
    for (let i = 0; i < pos.count / 3; i++) C.push(col.r, col.g, col.b);
  }
});
// The plain ground round the model, as in tools/model-views.mjs
for (let x = -900; x < 900; x += 30) for (let z = -900; z < 900; z += 30) {
  P.push(x, -0.05, z, x, -0.05, z + 30, x + 30, -0.05, z + 30, x, -0.05, z, x + 30, -0.05, z + 30, x + 30, -0.05, z); C.push(0.55, 0.55, 0.53, 0.55, 0.55, 0.53);
}
const lin = (c) => Math.round(255 * Math.min(1, Math.max(0, c)) ** (1 / 2.2));
const sun = new THREE.Vector3(-0.45, 0.8, 0.4).normalize();
function render([cx, cy, cz], [lx, ly, lz], fov = 50) {
  const cam = new THREE.PerspectiveCamera(fov, W / H, 1, 5000); cam.position.set(cx, cy, cz); cam.lookAt(lx, ly, lz); cam.updateMatrixWorld();
  const V = cam.matrixWorldInverse.elements, f = 1 / Math.tan(fov * Math.PI / 360), img = new Uint8Array(W * H * 3), zb = new Float32Array(W * H).fill(Infinity);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const t = y / H; img.set([lin(0.55 + 0.2 * t), lin(0.68 + 0.15 * t), lin(0.85)], (y * W + x) * 3); }
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nrm = new THREE.Vector3(), eye = cam.position;
  const S = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let t = 0; t < P.length / 9; t++) {
    a.fromArray(P, t * 9); b.fromArray(P, t * 9 + 3); c.fromArray(P, t * 9 + 6);
    nrm.subVectors(b, a).cross(c.clone().sub(a)).normalize();
    if (nrm.dot(a.clone().sub(eye)) > 0) nrm.negate();
    const sh = 0.42 + 0.58 * Math.max(0, nrm.dot(sun));
    let behind = false;
    [a, b, c].forEach((p, i) => {
      const x = V[0] * p.x + V[4] * p.y + V[8] * p.z + V[12], y = V[1] * p.x + V[5] * p.y + V[9] * p.z + V[13], z = V[2] * p.x + V[6] * p.y + V[10] * p.z + V[14];
      if (z > -1) behind = true;
      S[i] = [W / 2 + (x / -z) * f * H / 2, H / 2 - (y / -z) * f * H / 2, -z];
    });
    if (behind) continue;
    const x0 = Math.max(0, Math.floor(Math.min(S[0][0], S[1][0], S[2][0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(S[0][0], S[1][0], S[2][0])));
    const y0 = Math.max(0, Math.floor(Math.min(S[0][1], S[1][1], S[2][1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(S[0][1], S[1][1], S[2][1])));
    const ar = (S[1][0] - S[0][0]) * (S[2][1] - S[0][1]) - (S[2][0] - S[0][0]) * (S[1][1] - S[0][1]);
    if (!ar || x0 > x1 || y0 > y1) continue;
    const r = lin(C[t * 3] * sh), gg = lin(C[t * 3 + 1] * sh), bb = lin(C[t * 3 + 2] * sh);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5, py = y + 0.5;
      const w0 = ((S[1][0] - px) * (S[2][1] - py) - (S[2][0] - px) * (S[1][1] - py)) / ar;
      const w1 = ((S[2][0] - px) * (S[0][1] - py) - (S[0][0] - px) * (S[2][1] - py)) / ar, w2 = 1 - w0 - w1;
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;
      const iz = w0 / S[0][2] + w1 / S[1][2] + w2 / S[2][2], k = y * W + x;
      if (1 / iz >= zb[k]) continue;
      zb[k] = 1 / iz; img[k * 3] = r; img[k * 3 + 1] = gg; img[k * 3 + 2] = bb;
    }
  }
  return img;
}
function png(file, img, w, h) {
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const x of buf) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const cc = Buffer.alloc(4); cc.writeUInt32BE(crc(td)); return Buffer.concat([l, td, cc]); };
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 3 + 1)] = 0; Buffer.from(img.buffer, y * w * 3, w * 3).copy(raw, y * (w * 3 + 1) + 1); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  fs.writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]));
}
fs.mkdirSync(OUT, { recursive: true });
const sheet = new Uint8Array(W * H * 3);
VIEWS.forEach((spec, n) => {
  const [name, rest] = spec.split("="), [c, l, fov] = rest.split("@");
  const img = render(c.split(",").map(Number), l.split(",").map(Number), fov ? +fov : 50);
  const file = path.join(OUT, `${String(n + 1).padStart(2, "0")}-${name}.png`); png(file, img, W, H); console.log(file);
  if (n < 4) for (let y = 0; y < H / 2; y++) for (let x = 0; x < W / 2; x++) for (let ch = 0; ch < 3; ch++) {
    const s = (yy, xx) => img[((2 * y + yy) * W + 2 * x + xx) * 3 + ch];
    sheet[((y + (n >> 1) * H / 2) * W + x + (n & 1) * W / 2) * 3 + ch] = (s(0, 0) + s(0, 1) + s(1, 0) + s(1, 1)) >> 2;
  }
});
png(path.join(OUT, "contact-sheet.png"), sheet, W, H);
console.log(P.length / 9, "triangles drawn");
