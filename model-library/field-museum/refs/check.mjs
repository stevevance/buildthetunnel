// Builds the Field Museum in Node (no canvas textures, so no browser needed), counts it, exports the GLB and loads it
// back, writes the JSON sidecar and software-rendered stills (rasterizer adapted from maggie-daley-park/scripts/check.mjs).
//   node model-library/field-museum/refs/check.mjs
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const MODEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = process.env.FILM || path.resolve(MODEL, "../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const STILLS = path.join(MODEL, "stills");
fs.mkdirSync(STILLS, { recursive: true });
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); } readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = "data:application/octet-stream;base64," + Buffer.from(r).toString("base64"); this.onloadend?.(); }); } };
const THREE = await import(path.join(ROOT, "assets/vendor/three.module.js"));
const { GLTFExporter } = await import(path.join(ROOT, "assets/vendor/addons/GLTFExporter.js"));
const { GLTFLoader } = await import(path.join(ROOT, "assets/vendor/addons/GLTFLoader.js"));
const mod = await import(path.join(MODEL, "field-museum.js"));

const t0 = performance.now();
const g = mod.buildFieldMuseum({ THREE });
const ms = performance.now() - t0;
g.updateMatrixWorld(true);
const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const ge = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (ge.index ? ge.index.count : ge.attributes.position.count) / 3; mats.add(x.material.name); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
const built = count(g);
const box = new THREE.Box3().setFromObject(g);
const buf = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(path.join(MODEL, "field-museum.glb"), Buffer.from(buf));
const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", res, rej));
const loaded = count(back.scene);
const fp = mod.fieldMuseumBuildingFootprints()[0], site = mod.fieldMuseumSite();
const fx = fp.filter((_, i) => i % 2 === 0), fz = fp.filter((_, i) => i % 2 === 1);
const side = {
  model: "field-museum", module: "model-library/field-museum/field-museum.js", builder: "buildFieldMuseum",
  options: { terraces: true, rooftop: true }, origin: mod.FIELD_MUSEUM_CENTRE, bbox: mod.FIELD_MUSEUM_BBOX,
  groundElevationNAVD88_m: mod.FIELD_MUSEUM_GROUND_NAVD88, axes: "x east, y up, z south; metres; y = 0 is the ground grade round the building",
  counts: built, ownCounts: g.userData.counts, loadedBack: loaded, buildMs: Math.round(ms),
  box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) },
  footprintBox: { x: [Math.min(...fx), Math.max(...fx)].map((v) => +v.toFixed(2)), z: [Math.min(...fz), Math.max(...fz)].map((v) => +v.toFixed(2)), points: fx.length },
  siteRing: site.map(([x, z]) => [+x.toFixed(2), +z.toFixed(2)]),
};
fs.writeFileSync(path.join(MODEL, "field-museum.json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify(side));

// ---- Software rasterizer ----
function render(cam, W, H) {
  const zb = new Float32Array(W * H).fill(Infinity), img = new Uint8Array(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 3, t = y / H; img[k] = 175 + 40 * t; img[k + 1] = 200 + 25 * t; img[k + 2] = 230 + 10 * t; }
  const L = new THREE.Vector3(-0.45, 0.8, 0.35).normalize(), m = new THREE.Matrix4(), v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const VP = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  const drawTri = (a, b, c, col) => {
    const nrm = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
    const toCam = new THREE.Vector3().subVectors(cam.position, a);
    if (nrm.dot(toCam) < 0) nrm.negate();
    const sh = 0.45 + 0.6 * Math.max(0, nrm.dot(L));
    const P = [a, b, c].map((p) => { const q = p.clone().applyMatrix4(VP); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z]; });
    if (P.some((p) => p[2] < -1 || p[2] > 1)) return;
    const x0 = Math.max(0, Math.floor(Math.min(P[0][0], P[1][0], P[2][0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(P[0][0], P[1][0], P[2][0])));
    const y0 = Math.max(0, Math.floor(Math.min(P[0][1], P[1][1], P[2][1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(P[0][1], P[1][1], P[2][1])));
    const area = (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1]);
    if (Math.abs(area) < 1e-9) return;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5, py = y + 0.5;
      const w0 = ((P[1][0] - px) * (P[2][1] - py) - (P[2][0] - px) * (P[1][1] - py)) / area;
      const w1 = ((P[2][0] - px) * (P[0][1] - py) - (P[0][0] - px) * (P[2][1] - py)) / area, w2 = 1 - w0 - w1;
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;
      const z = w0 * P[0][2] + w1 * P[1][2] + w2 * P[2][2], k = y * W + x;
      if (z >= zb[k]) continue;
      zb[k] = z;
      img[k * 3] = Math.min(255, col[0] * sh); img[k * 3 + 1] = Math.min(255, col[1] * sh); img[k * 3 + 2] = Math.min(255, col[2] * sh);
    }
  };
  const q = (a, b) => new THREE.Vector3(-900 + a * 90, -0.05, -900 + b * 90);
  for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) { drawTri(q(i, j), q(i + 1, j), q(i + 1, j + 1), [128, 150, 110]); drawTri(q(i, j), q(i + 1, j + 1), q(i, j + 1), [128, 150, 110]); }
  // the OSM footprint, traced on the ground in red, to check the fit
  for (let i = 0; i + 3 < fp.length; i += 2) {
    const a = new THREE.Vector3(fp[i], 0.02, fp[i + 1]), b = new THREE.Vector3(fp[i + 2], 0.02, fp[i + 3]);
    const d = new THREE.Vector3().subVectors(b, a).normalize(), n = new THREE.Vector3(-d.z, 0, d.x).multiplyScalar(0.4);
    drawTri(a.clone().add(n), b.clone().add(n), b.clone().sub(n), [220, 40, 40]); drawTri(a.clone().add(n), b.clone().sub(n), a.clone().sub(n), [220, 40, 40]);
  }
  g.traverse((o) => {
    if (!o.isMesh) return;
    const c = o.material.color, col = [c.r, c.g, c.b].map((x) => Math.pow(x, 1 / 2.2) * 255);
    const pos = o.geometry.attributes.position, idx = o.geometry.index, n = o.isInstancedMesh ? o.count : 1;
    for (let s = 0; s < n; s++) {
      if (o.isInstancedMesh) { o.getMatrixAt(s, m); m.premultiply(o.matrixWorld); } else m.copy(o.matrixWorld);
      const cnt = idx ? idx.count : pos.count;
      for (let t = 0; t < cnt; t += 3) {
        for (let r = 0; r < 3; r++) v[r].fromBufferAttribute(pos, idx ? idx.getX(t + r) : t + r).applyMatrix4(m);
        drawTri(v[0].clone(), v[1].clone(), v[2].clone(), col);
      }
    }
  });
  return img;
}
function png(W, H, rgb) {
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) { raw[y * (W * 3 + 1)] = 0; Buffer.from(rgb.buffer, y * W * 3, W * 3).copy(raw, y * (W * 3 + 1) + 1); }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(W); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ih), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}
const cameraAt = (p, l, fov, W, H) => { const c = new THREE.PerspectiveCamera(fov, W / H, 1, 3000); c.position.set(...p); c.lookAt(...l); c.updateMatrixWorld(true); return c; };
// [file, camera, look-at, fov]; local metres about FIELD_MUSEUM_CENTRE
const VIEWS = [
  ["01-overview-southwest.png", [-215, 205, 215], [5, 6, 0], 42],
  ["02-north-front.png", [0, 9, -215], [0, 14, -50], 50],
  ["03-south-front.png", [70, 9, 220], [0, 14, 50], 50],
  ["04-north-portico.png", [32, 9, -112], [0, 17, -64], 50],
  ["05-east-end.png", [250, 25, 90], [80, 10, 0], 45],
  ["06-roof-plan.png", [0, 420, 1], [0, 0, 0], 40],
];
const W = 1400, H = 900, SW = 700, SH = 450, sheet = new Uint8Array(W * H * 3);
for (const [k, [file, p, l, fov]] of VIEWS.entries()) {
  const img = render(cameraAt(p, l, fov, W, H), W, H);
  fs.writeFileSync(path.join(STILLS, file), png(W, H, img));
  if (k < 4) for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
    const s = ((y * 2) * W + x * 2) * 3, d = (((k >> 1) * SH + y) * W + (k & 1) * SW + x) * 3;
    sheet[d] = img[s]; sheet[d + 1] = img[s + 1]; sheet[d + 2] = img[s + 2];
  }
  console.log("wrote", file);
}
fs.writeFileSync(path.join(STILLS, "00-sheet-1-4.png"), png(W, H, sheet));
