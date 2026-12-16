// A small software renderer for the stills (the droplet has no Chrome), adapted from model-library/ohare-terminal-1/refs/render.mjs:
// builds model-library/ohare-hilton/ohare-hilton.js in Node, expands its instances, and rasterises with a z-buffer, sun + sky light, a
// shadow map and 2x supersampling. The curtain-wall canvas is drawn procedurally from the UVs, to the module's pattern.
//   node model-library/ohare-hilton/refs/render.mjs <out.png> <cx,cy,cz> <lx,ly,lz> [fov=40] [width=1400] [height=900] [opts JSON]
// Coordinates: local metres about OHARE_HILTON_CENTRE (x east, y up, z south).
import fs from "node:fs";
import zlib from "node:zlib";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildOhareHilton } from "../../ohare-hilton/ohare-hilton.js";

const [out, camS, lookS, fovS = "40", wS = "1400", hS = "900", optS = "{}"] = process.argv.slice(2);
const W = +wS, H = +hS, SS = 2, RW = W * SS, RH = H * SS;
const cam = new THREE.Vector3(...camS.split(",").map(Number)), look = new THREE.Vector3(...lookS.split(",").map(Number));
const g = buildOhareHilton({ THREE, ...JSON.parse(optS) });
g.updateMatrixWorld(true);

// ---- gather world-space triangles: positions, normals, uvs, material index ----
const mats = [], T = [];
const matIndex = (m) => { let i = mats.indexOf(m); if (i < 0) { mats.push(m); i = mats.length - 1; } return i; };
const v = new THREE.Vector3(), nm = new THREE.Matrix3(), mw = new THREE.Matrix4();
g.traverse((o) => {
  if (!o.isMesh) return;
  const geo = o.geometry, P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv, I = geo.index;
  const mi = matIndex(o.material), n = I ? I.count : P.count;
  const mats4 = [];
  if (o.isInstancedMesh) for (let k = 0; k < o.count; k++) { const m = new THREE.Matrix4(); o.getMatrixAt(k, m); mats4.push(new THREE.Matrix4().multiplyMatrices(o.matrixWorld, m)); }
  else mats4.push(o.matrixWorld);
  for (const M of mats4) {
    nm.getNormalMatrix(M);
    for (let i = 0; i < n; i += 3) {
      const t = { m: mi, p: [], n: [], u: [] };
      for (let j = 0; j < 3; j++) {
        const id = I ? I.getX(i + j) : i + j;
        v.fromBufferAttribute(P, id).applyMatrix4(M); t.p.push(v.x, v.y, v.z);
        v.fromBufferAttribute(N, id).applyMatrix3(nm).normalize(); t.n.push(v.x, v.y, v.z);
        t.u.push(U ? U.getX(id) : 0, U ? U.getY(id) : 0);
      }
      T.push(t);
    }
  }
});
// the map's ground, a plain plane at y = 0 (not part of the model)
const GROUND = mats.length; mats.push({ name: "ground", color: new THREE.Color(0x9c9a94) });
// in 25 m tiles, so tiles behind the camera can be skipped without losing the rest
for (let gx = -1000; gx < 1000; gx += 25) for (let gz = -1000; gz < 1000; gz += 25) {
  const [a, b] = [gx + 25, gz + 25], Y = 0, n = [0, 1, 0, 0, 1, 0, 0, 1, 0], u = [0, 0, 0, 0, 0, 0];
  T.push({ m: GROUND, p: [gx, Y, gz, a, Y, gz, a, Y, b], n, u });
  T.push({ m: GROUND, p: [gx, Y, gz, a, Y, b, gx, Y, b], n, u });
}

// ---- materials: base colour per pixel (procedural textures for the two glass looks) ----
const srgb = (c) => [c.r, c.g, c.b].map((x) => x); // three's Color is linear already when set from hex with color management
const fr = (x) => x - Math.floor(x);
const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// the module's 256 px wall canvas: glass graded #3a4650 (top) to #2b353e, a #1e2328 spandrel in the bottom 0.8 m of
// each 2.9 m storey, #59616a mullions at 0, 1.5 and 3.0 m and frame lines at the spandrel top and the floor
const WALL = { top: hex(0x3a4650), bot: hex(0x2b353e), sp: hex(0x1e2328), mul: hex(0x59616a) };
function baseColor(mi, uu, vv) {
  const m = mats[mi];
  if (m.name === "hilton-curtain-wall") {
    const x = fr(uu), y = 1 - fr(vv), sp = 0.8 / 2.9; // y from the canvas top, as the canvas is drawn
    if (Math.min(x, Math.abs(x - 0.5), 1 - x) < 0.012 || Math.abs(y - (1 - sp)) < 0.008 || y < 0.012 || y > 0.988) return WALL.mul;
    if (y > 1 - sp) return WALL.sp;
    return WALL.top.map((a, k) => a + (WALL.bot[k] - a) * y);
  }
  return srgb(m.color);
}

// ---- camera ----
const fwd = look.clone().sub(cam).normalize(), right = fwd.clone().cross(new THREE.Vector3(0, 1, 0)).normalize(), up = right.clone().cross(fwd);
const f = 1 / Math.tan((+fovS * Math.PI / 180) / 2), aspect = RW / RH;
const NEAR = 1;
function project(x, y, z) {
  const dx = x - cam.x, dy = y - cam.y, dz = z - cam.z;
  const cz = dx * fwd.x + dy * fwd.y + dz * fwd.z, cx = dx * right.x + dy * right.y + dz * right.z, cy = dx * up.x + dy * up.y + dz * up.z;
  return [(cx * f / aspect / cz * 0.5 + 0.5) * RW, (0.5 - cy * f / cz * 0.5) * RH, cz];
}
// ---- sun (from the south-west, 38 degrees up) and its shadow map (orthographic) ----
const sun = new THREE.Vector3(-0.55, 0.62, 0.56).normalize();
const sR = sun.clone().cross(new THREE.Vector3(0, 1, 0)).normalize(), sU = sR.clone().cross(sun).normalize();
const SM = 4096, SEXT = 520;
const smap = new Float32Array(SM * SM).fill(-1e9);
const sproj = (x, y, z) => [((x * sR.x + y * sR.y + z * sR.z) / SEXT * 0.5 + 0.5) * SM, ((x * sU.x + y * sU.y + z * sU.z) / SEXT * 0.5 + 0.5) * SM, x * sun.x + y * sun.y + z * sun.z];
function raster(w, h, pts, cb) {
  const [a, b, c] = pts;
  const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  if (Math.abs(area) < 1e-9) return;
  const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), x1 = Math.min(w - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
  const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), y1 = Math.min(h - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const px = x + 0.5, py = y + 0.5;
    const w0 = ((b[0] - px) * (c[1] - py) - (b[1] - py) * (c[0] - px)) / area;
    const w1 = ((c[0] - px) * (a[1] - py) - (c[1] - py) * (a[0] - px)) / area;
    const w2 = 1 - w0 - w1;
    if (w0 < 0 || w1 < 0 || w2 < 0) continue;
    cb(x, y, w0, w1, w2);
  }
}
for (const t of T) {
  if (t.m === GROUND) continue;
  const p = [0, 1, 2].map((j) => sproj(t.p[j * 3], t.p[j * 3 + 1], t.p[j * 3 + 2]));
  raster(SM, SM, p, (x, y, a, b, c) => { const d = a * p[0][2] + b * p[1][2] + c * p[2][2]; const k = y * SM + x; if (d > smap[k]) smap[k] = d; });
}
let shadowed = 0, filled = 0;
for (const d of smap) if (d > -1e8) filled++;
const lit = (x, y, z) => { const [sx, sy, d] = sproj(x, y, z); const X = Math.floor(sx), Y = Math.floor(sy); if (X < 0 || Y < 0 || X >= SM || Y >= SM) return 1; if (d >= smap[Y * SM + X] - 0.35) return 1; shadowed++; return 0; };

// ---- main pass ----
const zb = new Float32Array(RW * RH).fill(1e9), col = new Float32Array(RW * RH * 3);
const sky = (py) => { const t = py / RH; return [0.55 + 0.25 * t, 0.68 + 0.18 * t, 0.86 + 0.08 * t].map((v) => Math.pow(v, 2.2)); };
for (let y = 0; y < RH; y++) { const s = sky(y); for (let x = 0; x < RW; x++) col.set(s, (y * RW + x) * 3); }
for (const t of T) {
  const p = [0, 1, 2].map((j) => project(t.p[j * 3], t.p[j * 3 + 1], t.p[j * 3 + 2]));
  if (p.some((q) => q[2] < NEAR)) continue;
  const iz = p.map((q) => 1 / q[2]);
  const vm = mats[t.m], doubleSide = vm.side === THREE.DoubleSide || t.m === GROUND;
  raster(RW, RH, p, (x, y, a, b, c) => {
    const wz = a * iz[0] + b * iz[1] + c * iz[2], z = 1 / wz, k = y * RW + x;
    if (z >= zb[k]) return;
    const A = a * iz[0] * z, B = b * iz[1] * z, C = c * iz[2] * z;
    const I = (arr, n, j) => A * arr[j] + B * arr[n + j] + C * arr[2 * n + j];
    let nx = I(t.n, 3, 0), ny = I(t.n, 3, 1), nz = I(t.n, 3, 2);
    const wx = I(t.p, 3, 0), wy = I(t.p, 3, 1), wzz = I(t.p, 3, 2);
    const vx = cam.x - wx, vy = cam.y - wy, vz = cam.z - wzz;
    if (nx * vx + ny * vy + nz * vz < 0) { if (!doubleSide) return; nx = -nx; ny = -ny; nz = -nz; }
    zb[k] = z;
    const bc = baseColor(t.m, I(t.u, 2, 0), I(t.u, 2, 1));
    const ln = Math.hypot(nx, ny, nz) || 1; nx /= ln; ny /= ln; nz /= ln;
    const ndl = Math.max(0, nx * sun.x + ny * sun.y + nz * sun.z) * lit(wx + nx * 0.15, wy + ny * 0.15, wzz + nz * 0.15);
    const amb = 0.34 + 0.16 * ny;
    const L = amb + 1.05 * ndl;
    // distance haze
    const fog = 1 - Math.exp(-z / 4000), sk = sky(y);
    for (let j = 0; j < 3; j++) col[k * 3 + j] = (bc[j] * L) * (1 - fog) + sk[j] * fog;
  });
}
// ---- downsample, tone and write a PNG ----
const img = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) {
  img[y * (W * 3 + 1)] = 0;
  for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) {
    let s = 0; for (let dy = 0; dy < SS; dy++) for (let dx = 0; dx < SS; dx++) s += col[((y * SS + dy) * RW + x * SS + dx) * 3 + j];
    const lin = s / (SS * SS), v8 = Math.round(255 * Math.min(1, Math.pow(lin / (1 + lin * 0.15), 1 / 2.2)));
    img[y * (W * 3 + 1) + 1 + x * 3 + j] = v8;
  }
}
const crc = (buf) => { let c, crcT = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; } let r = 0xffffffff; for (const b of buf) r = crcT[(r ^ b) & 0xff] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
fs.mkdirSync(out.replace(/[^/]+$/, "") || ".", { recursive: true });
fs.writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(img)), chunk("IEND", Buffer.alloc(0))]));
console.log(out, T.length, "triangles drawn; shadow texels", filled, "shadowed px", shadowed);
