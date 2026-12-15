// McCormick Square (adapted from model-library/mccormick-place/refs/views.mjs): build model-library/mccormick-square/mccormick-square.js in Node (no browser on
// the droplet), count it, draw stills with a small software rasterizer (flat shading, sun + sky, z-buffer, 2x
// supersampled), optionally with the neighbouring McCormick Place halls for context (--context), and write the GLB.
//   node model-library/mccormick-square/refs/views.mjs [--opts JSON] [--context] [--sheet NAME] [--glb] <name>=cx,cy,cz@lx,ly,lz[@fov] ...
// Stills go to model-library/mccormick-square/stills/<name>.png (1400 x 800); --glb writes model-library/mccormick-square/stills/mccormick-square.glb/.json.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildMccormickSquare as buildMccormickPlace, MCCORMICK_SQUARE_CENTRE as MCCORMICK_PLACE_CENTRE, MCCORMICK_SQUARE_GROUND_NAVD88 as MCCORMICK_PLACE_GROUND_NAVD88 } from "../mccormick-square.js";
const mccormickPlaceTracks = () => ({});

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "previews", "mccormick-square");
fs.mkdirSync(OUT, { recursive: true });
const args = process.argv.slice(2);
const take = (f) => { const i = args.indexOf(f); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const flag = (f) => { const i = args.indexOf(f); if (i < 0) return false; args.splice(i, 1); return true; };
const opts = JSON.parse(take("--opts") || "{}"), sheet = take("--sheet"), glb = flag("--glb");

const t0 = performance.now();
const group = buildMccormickPlace({ THREE, origin: MCCORMICK_PLACE_CENTRE, ...opts });
const ms = performance.now() - t0;
group.updateMatrixWorld(true);
const meshes = []; let tris = 0, below = 0;
group.traverse((o) => { if (o.isMesh) meshes.push(o); });
const drawn = [...meshes];
if (flag("--context")) {                      // the convention halls beside it, drawn but not counted or exported
  const { buildMccormickPlace: bmp } = await import("../../mccormick-place/mccormick-place.js");
  const g2 = bmp({ THREE, origin: MCCORMICK_PLACE_CENTRE }); g2.traverse((o) => { if (o.isMesh) drawn.push(o); });
}
const tracksNear = new Set();
for (const m of meshes) {
  const p = m.geometry.attributes.position.array; tris += p.length / 9;
}
const box = new THREE.Box3().setFromObject(group);
console.log(`built in ${ms.toFixed(0)} ms: ${tris} triangles, ${meshes.length} materials (${meshes.map((m) => m.material.name).join(", ")})`);
console.log("bbox", box.min.toArray().map((v) => v.toFixed(0)).join(","), "..", box.max.toArray().map((v) => v.toFixed(0)).join(","));

// ---- the corridor check: any triangle below the undercroft's ceiling over the tracks or the platform? ----
{
  const { rails, platform } = mccormickPlaceTracks();
  if (rails) {
    const segD = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz, f = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)) : 0; return Math.hypot(x - ax - f * dx, z - az - f * dz); };
    let bad = 0;
    for (const m of meshes) {
      const p = m.geometry.attributes.position.array;
      for (let i = 0; i < p.length; i += 9) {
        const y = Math.min(p[i + 1], p[i + 4], p[i + 7]); if (y >= 7.09) continue;
        const x = (p[i] + p[i + 3] + p[i + 6]) / 3, z = (p[i + 2] + p[i + 5] + p[i + 8]) / 3;
        for (const l of rails) for (let k = 0; k + 3 < l.length; k += 2) if (segD(x, z, l[k], l[k + 1], l[k + 2], l[k + 3]) < 4.5) { bad++; k = 1e9; break; }
      }
    }
    console.log("triangles below 7.09 m within 4.5 m of a track:", bad);
  }
}

// ---- the rasterizer ----
const W = 1400, H = 800, SS = 2, w = W * SS, h = H * SS;
const SUN = new THREE.Vector3(-0.45, 0.75, 0.48).normalize();     // from the south-west, afternoon
const SKY_TOP = [0.46, 0.62, 0.82], SKY_HOR = [0.82, 0.86, 0.9];
const lin2s = (v) => Math.round(255 * Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)));
function render(name, cam, look, fov = 45) {
  const eye = new THREE.Vector3(...cam), tgt = new THREE.Vector3(...look);
  const fwd = tgt.clone().sub(eye).normalize(), right = fwd.clone().cross(new THREE.Vector3(0, 1, 0)).normalize(), up = right.clone().cross(fwd);
  const f = (h / 2) / Math.tan(fov * Math.PI / 360);
  const zb = new Float32Array(w * h).fill(Infinity), col = new Float32Array(w * h * 3);
  // sky and ground per pixel
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = fwd.clone().multiplyScalar(f).addScaledVector(right, x - w / 2).addScaledVector(up, h / 2 - y).normalize();
    let c;
    if (d.y < 0 && eye.y > 0) {
      const t = -eye.y / d.y, gx = eye.x + d.x * t, gz = eye.z + d.z * t;
      const fog = Math.min(1, t / 9000), chk = ((Math.floor(gx / 50) + Math.floor(gz / 50)) & 1) ? 0.105 : 0.095;
      c = [chk * 0.95, chk * 1.05, chk * 0.85].map((v, i) => v * (1 - fog) + SKY_HOR[i] * fog);
      zb[y * w + x] = t * d.dot(fwd);
    } else { const s = Math.max(0, d.y); c = SKY_HOR.map((v, i) => v + (SKY_TOP[i] - v) * Math.pow(s, 0.6)); }
    col.set(c, (y * w + x) * 3);
  }
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  const proj = (v) => { const r = v.clone().sub(eye); const z = r.dot(fwd); return [w / 2 + f * r.dot(right) / z, h / 2 - f * r.dot(up) / z, z]; };
  for (const m of drawn) {
    const p = m.geometry.attributes.position.array, mat = m.material, base = [mat.color.r, mat.color.g, mat.color.b];
    const glassy = /glass/i.test(mat.name);
    for (let i = 0; i < p.length; i += 9) {
      A.set(p[i], p[i + 1], p[i + 2]); B.set(p[i + 3], p[i + 4], p[i + 5]); C.set(p[i + 6], p[i + 7], p[i + 8]);
      N.crossVectors(e1.subVectors(B, A), e2.subVectors(C, A)).normalize();
      const toEye = eye.clone().sub(A);
      if (N.dot(toEye) < 0) N.negate();
      const lam = Math.max(0, N.dot(SUN)), amb = 0.42 + 0.18 * N.y;
      let c = base.map((v) => v * (amb + 0.75 * lam));
      if (glassy) { const fr = (mat.name === "darkGlass" ? 0.04 : 0.15) + 0.3 * Math.pow(1 - Math.abs(N.dot(toEye.normalize())), 3); c = c.map((v, k) => v * (1 - fr) + SKY_HOR[k] * fr * 0.7); }
      // clip against the near plane (camera depth 1 m), then draw the pieces
      const V = [A, B, C].map((v) => v.clone()), dep = (v) => v.clone().sub(eye).dot(fwd);
      const poly = [];
      for (let k = 0; k < 3; k++) {
        const P = V[k], Q = V[(k + 1) % 3], dp = dep(P) - 1, dq = dep(Q) - 1;
        if (dp >= 0) poly.push(P);
        if ((dp >= 0) !== (dq >= 0)) poly.push(P.clone().lerp(Q, dp / (dp - dq)));
      }
      for (let k = 1; k + 1 < poly.length; k++) raster(proj(poly[0]), proj(poly[k]), proj(poly[k + 1]), c);
    }
  }
  function raster(pa, pb, pc, c) {
    {
      const x0 = Math.max(0, Math.floor(Math.min(pa[0], pb[0], pc[0]))), x1 = Math.min(w - 1, Math.ceil(Math.max(pa[0], pb[0], pc[0])));
      const y0 = Math.max(0, Math.floor(Math.min(pa[1], pb[1], pc[1]))), y1 = Math.min(h - 1, Math.ceil(Math.max(pa[1], pb[1], pc[1])));
      const area = (pb[0] - pa[0]) * (pc[1] - pa[1]) - (pb[1] - pa[1]) * (pc[0] - pa[0]);
      if (Math.abs(area) < 1e-9) return;
      const iz = [1 / pa[2], 1 / pb[2], 1 / pc[2]];
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const px = x + 0.5, py = y + 0.5;
        const w0 = ((pb[0] - px) * (pc[1] - py) - (pb[1] - py) * (pc[0] - px)) / area;
        const w1 = ((pc[0] - px) * (pa[1] - py) - (pc[1] - py) * (pa[0] - px)) / area;
        const w2 = 1 - w0 - w1;
        if (w0 < 0 || w1 < 0 || w2 < 0) continue;
        const z = 1 / (w0 * iz[0] + w1 * iz[1] + w2 * iz[2]), k = y * w + x;
        if (z >= zb[k] - 0.02) continue;
        zb[k] = z; const fog = Math.min(1, z / 12000);
        col[k * 3] = c[0] * (1 - fog) + SKY_HOR[0] * fog; col[k * 3 + 1] = c[1] * (1 - fog) + SKY_HOR[1] * fog; col[k * 3 + 2] = c[2] * (1 - fog) + SKY_HOR[2] * fog;
      }
    }
  }
  const rows = [];
  for (let y = 0; y < H; y++) {
    const row = Buffer.alloc(1 + W * 3);
    for (let x = 0; x < W; x++) for (let k = 0; k < 3; k++) {
      let s = 0; for (let dy = 0; dy < SS; dy++) for (let dx = 0; dx < SS; dx++) s += col[((y * SS + dy) * w + x * SS + dx) * 3 + k];
      row[1 + x * 3 + k] = lin2s(s / (SS * SS));
    }
    rows.push(row);
  }
  shots.push(rows);
  writePng(path.join(OUT, `${name}.png`), W, H, rows);
}
const shots = [];
function writePng(file, W, H, rows) {
  const chunk = (t, d) => { const b = Buffer.alloc(8 + d.length + 4); b.writeUInt32BE(d.length, 0); b.write(t, 4); d.copy(b, 8); b.writeUInt32BE(zlib.crc32(Buffer.concat([Buffer.from(t), d])) >>> 0, 8 + d.length); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
  fs.writeFileSync(file, Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(Buffer.concat(rows))), chunk("IEND", Buffer.alloc(0))]));
  console.log(file);
}
for (const spec of args) {
  const [name, rest] = spec.split("="); const [c, l, fov] = rest.split("@");
  render(name, c.split(",").map(Number), l.split(",").map(Number), fov ? +fov : 45);
}
// a 2 x 2 contact sheet of the first four, 1400 px wide
if (sheet && shots.length) {
  const rows = [];
  for (let y = 0; y < H; y++) {
    const row = Buffer.alloc(1 + W * 3), sy = y % (H / 2) * 2, q = Math.floor(y / (H / 2)) * 2;
    for (let x = 0; x < W; x++) {
      const s = shots[q + Math.floor(x / (W / 2))]; if (!s) continue;
      const sx = x % (W / 2) * 2;
      for (let k = 0; k < 3; k++) row[1 + x * 3 + k] = (s[sy][1 + sx * 3 + k] + s[sy][1 + (sx + 1) * 3 + k] + s[sy + 1][1 + sx * 3 + k] + s[sy + 1][1 + (sx + 1) * 3 + k]) >> 2;
    }
    rows.push(row);
  }
  writePng(path.join(OUT, sheet + ".png"), W, H, rows);
  console.log("sheet", sheet);
}

// ---- the GLB (one node per material: positions and normals) and its sidecar, then read back ----
if (glb) {
  const json = { asset: { version: "2.0", generator: "model-library/mccormick-square/refs/views.mjs" }, scene: 0, scenes: [{ name: "mccormick-square", nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [] };
  const bufs = []; let off = 0;
  const addView = (arr, target) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength); bufs.push(b); json.bufferViews.push({ buffer: 0, byteOffset: off, byteLength: b.length, target }); off += b.length; return json.bufferViews.length - 1; };
  for (const m of meshes) {
    const pos = new Float32Array(m.geometry.attributes.position.array), nor = new Float32Array(m.geometry.attributes.normal.array);
    const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], pos[i + k]); mx[k] = Math.max(mx[k], pos[i + k]); }
    const pv = addView(pos, 34962), nv = addView(nor, 34962);
    json.accessors.push({ bufferView: pv, componentType: 5126, count: pos.length / 3, type: "VEC3", min: mn, max: mx });
    json.accessors.push({ bufferView: nv, componentType: 5126, count: nor.length / 3, type: "VEC3" });
    const mt = m.material;
    json.materials.push({ name: mt.name, doubleSided: mt.side === THREE.DoubleSide, pbrMetallicRoughness: { baseColorFactor: [mt.color.r, mt.color.g, mt.color.b, 1], metallicFactor: mt.metalness, roughnessFactor: mt.roughness } });
    json.meshes.push({ name: m.name, primitives: [{ attributes: { POSITION: json.accessors.length - 2, NORMAL: json.accessors.length - 1 }, material: json.materials.length - 1 }] });
    json.nodes.push({ name: m.name, mesh: json.meshes.length - 1 }); json.scenes[0].nodes.push(json.nodes.length - 1);
  }
  const bin = Buffer.concat(bufs); json.buffers.push({ byteLength: bin.length });
  let js = Buffer.from(JSON.stringify(json)); js = Buffer.concat([js, Buffer.alloc((4 - (js.length % 4)) % 4, 0x20)]);
  const binP = Buffer.concat([bin, Buffer.alloc((4 - (bin.length % 4)) % 4)]);
  const head = Buffer.alloc(12); head.writeUInt32LE(0x46546c67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + js.length + 8 + binP.length, 8);
  const ch = (len, type) => { const b = Buffer.alloc(8); b.writeUInt32LE(len, 0); b.writeUInt32LE(type, 4); return b; };
  const file = path.join(OUT, "mccormick-square.glb");
  fs.writeFileSync(file, Buffer.concat([head, ch(js.length, 0x4e4f534a), js, ch(binP.length, 0x004e4942), binP]));
  // read it back
  const g = fs.readFileSync(file), jl = g.readUInt32LE(12), back = JSON.parse(g.subarray(20, 20 + jl).toString());
  const backTris = back.meshes.reduce((s, me) => s + back.accessors[me.primitives[0].attributes.POSITION].count / 3, 0);
  console.log(`GLB ${(g.length / 1e6).toFixed(2)} MB; read back: ${backTris} triangles, ${back.materials.length} materials (built: ${tris}, ${meshes.length})`);
  fs.writeFileSync(path.join(OUT, "mccormick-square.json"), JSON.stringify({
    name: "McCormick Square: Wintrust Arena, Marriott Marquis Chicago, Hyatt Regency McCormick Place",
    module: "model-library/mccormick-square/mccormick-square.js", builder: "buildMccormickSquare", options: opts,
    origin: MCCORMICK_PLACE_CENTRE, groundNAVD88_m: MCCORMICK_PLACE_GROUND_NAVD88,
    axes: "metres; x east, y up, z south (glTF -z is north); x = (lon - lon0)*111320*cos(lat0), z = (lat0 - lat)*111070",
    bbox: { min: box.min.toArray(), max: box.max.toArray() }, triangles: tris, materials: meshes.length,
    sources: "OpenStreetMap contributors (ODbL); Cook County 2022 LiDAR (ISGS); Wikimedia Commons photos (CC BY-SA). See model-library/mccormick-square/mccormick-square.md",
  }, null, 1));
}
