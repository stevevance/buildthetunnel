// node model-library/michigan-avenue/refs/render.mjs <out-dir> name=cx,cy,cz@lx,ly,lz[@fov] ...
// A software rasteriser (no browser here): builds model-library/michigan-avenue/michigan-avenue.js round its centre, expands the instances,
// draws every triangle with a z-buffer, flat sun-and-sky shading and 2x supersampling, on a plain ground, to 1400 px PNGs.
import fs from "node:fs";
import zlib from "node:zlib";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../michigan-avenue.js";
const [outDir, ...views] = process.argv.slice(2);
const W = 1400, H = 900, SS = 2, w = W * SS, h = H * SS;
const g = M.buildMichiganAvenue({ THREE });
g.updateMatrixWorld(true);
// gather world-space triangles with colours
const tris = [];  // [ax,ay,az,bx,by,bz,cx,cy,cz,r,g,b]
const v = new THREE.Vector3(), mtx = new THREE.Matrix4(), im = new THREE.Matrix4();
g.traverse((o) => {
  if (!o.isMesh) return;
  const pos = o.geometry.attributes.position, idx = o.geometry.index, c = o.material.color;
  const n = idx ? idx.count : pos.count, ids = (i) => (idx ? idx.getX(i) : i);
  const reps = o.isInstancedMesh ? o.count : 1;
  for (let r = 0; r < reps; r++) {
    if (o.isInstancedMesh) { o.getMatrixAt(r, im); mtx.multiplyMatrices(o.matrixWorld, im); } else mtx.copy(o.matrixWorld);
    for (let i = 0; i < n; i += 3) {
      const t = [];
      for (let k = 0; k < 3; k++) { v.fromBufferAttribute(pos, ids(i + k)).applyMatrix4(mtx); t.push(v.x, v.y, v.z); }
      tris.push([...t, c.r, c.g, c.b, o.material.side === THREE.DoubleSide]);
    }
  }
});
// ground
const G = 900, gc = [0.56, 0.56, 0.54];
for (let x = -G; x < G; x += 15) for (let z = -G; z < G + 1000; z += 15) {   // run 3 reaches z = 1650 (Roosevelt)
  const q = ((x + z) / 15) & 1 ? 0.01 : 0, c = gc.map((v) => v + q);
  tris.push([x, -0.05, z, x, -0.05, z + 15, x + 15, -0.05, z + 15, ...c, true], [x, -0.05, z, x + 15, -0.05, z + 15, x + 15, -0.05, z, ...c, true]);
}
const sun = new THREE.Vector3(-0.45, 0.75, 0.5).normalize();
const crc = (() => { const T = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; T[n] = c; } return (b) => { let c = -1; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }; })();
const chunk = (type, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(type, 4); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length); return b; };
fs.mkdirSync(outDir, { recursive: true });
for (const spec of views) {
  const [name, rest] = spec.split("="), [cs, ls, fs_] = rest.split("@");
  const cam = new THREE.PerspectiveCamera(+(fs_ || 45), W / H, 1, 5000);
  cam.position.set(...cs.split(",").map(Number)); cam.lookAt(...ls.split(",").map(Number)); cam.updateMatrixWorld();
  const VP = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).elements;
  const zb = new Float32Array(w * h).fill(Infinity), cb = new Float32Array(w * h * 3);
  for (let i = 0; i < w * h; i++) { const sky = 0.78 + 0.15 * (i / w / h); cb[i * 3] = 0.62 * sky; cb[i * 3 + 1] = 0.74 * sky; cb[i * 3 + 2] = 0.9 * sky; }
  const P = (x, y, z) => { const e = VP, cw = e[3] * x + e[7] * y + e[11] * z + e[15];
    return [((e[0] * x + e[4] * y + e[8] * z + e[12]) / cw + 1) * w / 2, (1 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / cw) * h / 2, cw]; };
  const cp = cam.position;
  for (const t of tris) {
    const ux = t[3] - t[0], uy = t[4] - t[1], uz = t[5] - t[2], vx = t[6] - t[0], vy = t[7] - t[1], vz = t[8] - t[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const facing = nx * (cp.x - t[0]) + ny * (cp.y - t[1]) + nz * (cp.z - t[2]);
    if (facing < 0) { if (!t[12]) continue; nx = -nx; ny = -ny; nz = -nz; }
    const a = P(t[0], t[1], t[2]), b = P(t[3], t[4], t[5]), c = P(t[6], t[7], t[8]);
    if (a[2] < 1 || b[2] < 1 || c[2] < 1) continue;
    const lam = Math.max(0, nx * sun.x + ny * sun.y + nz * sun.z), sh = 0.42 + 0.58 * lam + 0.06 * ny;
    const col = [t[9] * sh, t[10] * sh, t[11] * sh];
    const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), x1 = Math.min(w - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
    const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), y1 = Math.min(h - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (!area || x1 < x0 || y1 < y0) continue;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5, py = y + 0.5;
      const w0 = ((b[0] - px) * (c[1] - py) - (b[1] - py) * (c[0] - px)) / area;
      const w1 = ((c[0] - px) * (a[1] - py) - (c[1] - py) * (a[0] - px)) / area;
      const w2 = 1 - w0 - w1;
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;
      const iz = w0 / a[2] + w1 / b[2] + w2 / c[2], z = 1 / iz, k = y * w + x;
      if (z >= zb[k]) continue;
      zb[k] = z; const fog = Math.min(0.5, z / 3000);
      cb[k * 3] = col[0] * (1 - fog) + 0.7 * fog; cb[k * 3 + 1] = col[1] * (1 - fog) + 0.78 * fog; cb[k * 3 + 2] = col[2] * (1 - fog) + 0.88 * fog;
    }
  }
  const raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) { raw[y * (W * 3 + 1)] = 0; for (let x = 0; x < W; x++) for (let ch = 0; ch < 3; ch++) {
    let s = 0; for (let dy = 0; dy < SS; dy++) for (let dx = 0; dx < SS; dx++) s += cb[((y * SS + dy) * w + x * SS + dx) * 3 + ch];
    raw[y * (W * 3 + 1) + 1 + x * 3 + ch] = Math.max(0, Math.min(255, Math.round(255 * Math.pow(s / SS / SS, 1 / 1.6))));
  } }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
  fs.writeFileSync(`${outDir}/${name}.png`, png); console.log(`${outDir}/${name}.png`);
}
