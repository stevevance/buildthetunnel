// node model-library/maggie-daley-park/scripts/check.mjs [out dir]
// The out dir defaults to the model's folder (the GLB and JSON there, the stills in stills/). three.js comes from the
// cab-ride film's assets/vendor (set FILM to use another film folder).
// No Chrome on the models droplet, so this builds maggie-daley-park.js in Node, counts it, exports the GLB (no
// canvas, so the ground is untextured in the GLB built here; the map's build paints it), loads it back, writes the JSON
// sidecar, and renders the stills with a small z-buffered software rasterizer (flat shading, the ground coloured from
// the same plan the module paints).
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
const MODEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = process.env.FILM || path.resolve(MODEL, "../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const OUT = path.resolve(process.argv[2] || MODEL), STILLS = path.join(OUT, "stills");
fs.mkdirSync(STILLS, { recursive: true });
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); } readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = "data:application/octet-stream;base64," + Buffer.from(r).toString("base64"); this.onloadend?.(); }); } };
const THREE = await import(path.join(ROOT, "assets/vendor/three.module.js"));
const { GLTFExporter } = await import(path.join(ROOT, "assets/vendor/addons/GLTFExporter.js"));
const { GLTFLoader } = await import(path.join(ROOT, "assets/vendor/addons/GLTFLoader.js"));
const mod = await import(path.join(MODEL, "maggie-daley-park.js"));
const src = fs.readFileSync(path.join(MODEL, "maggie-daley-park.js"), "utf8");
const D = JSON.parse(src.match(/const D = (\{.*\});\n/)[1]);

const PALS = {
  summer: [[110, 140, 72], [143, 140, 88], [77, 106, 60], [95, 154, 78], [169, 143, 108], [201, 195, 182], [79, 125, 92], [63, 106, 148], [211, 205, 193], [154, 163, 168], [228, 230, 228], [125, 122, 112]],
  winter: [[238, 241, 244], [234, 238, 242], [228, 232, 236], [237, 240, 243], [230, 232, 234], [163, 171, 178], [238, 241, 244], [233, 237, 240], [154, 163, 171], [188, 211, 227], [245, 247, 249], [125, 122, 112], [111, 120, 128]],
};
for (const season of ["summer", "winter"]) {
const SUF = season === "winter" ? "-winter" : "";
const t0 = performance.now();
const g = mod.buildMaggieDaleyPark({ THREE, origin: mod.MAGGIE_DALEY_PARK_CENTRE, season });
const ms = performance.now() - t0;
g.updateMatrixWorld(true);
const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const ge = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (ge.index ? ge.index.count : ge.attributes.position.count) / 3; mats.add(x.material.name); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
const built = count(g);
const box = new THREE.Box3().setFromObject(g);
const buf = await new GLTFExporter().parseAsync(g, { binary: true });
// -node: the Node export has no ground texture; the gallery GLB (maggie-daley-park.glb) comes from scripts/export-glb.mjs
fs.writeFileSync(path.join(OUT, `maggie-daley-park${SUF}-node.glb`), Buffer.from(buf));
const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", res, rej));
const loaded = count(back.scene);
const side = {
  model: "maggie-daley-park", module: "model-library/maggie-daley-park/maggie-daley-park.js", builder: "buildMaggieDaleyPark",
  options: { season }, origin: mod.MAGGIE_DALEY_PARK_CENTRE, bbox: mod.MAGGIE_DALEY_PARK_BBOX, groundElevationNAVD88_m: D.y0,
  axes: "x east, y up, z south; metres; y = 0 is street grade", counts: built, ownCounts: g.userData.counts, loadedBack: loaded,
  buildMs: Math.round(ms), box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) },
  note: "Exported in Node (no canvas): the ground's painted plan texture is absent from this GLB; the map's browser build has it.",
};
fs.writeFileSync(path.join(OUT, `maggie-daley-park${SUF}.json`), JSON.stringify(side, null, 2));
console.log(season, JSON.stringify({ built, own: g.userData.counts, loaded, ms: Math.round(ms), box: side.box, bbox: side.bbox,
  footprints: mod.maggieDaleyParkBuildingFootprints().length, site: mod.maggieDaleyParkSite().length }));

// ---- The plan, as the module paints it: a class raster at 0.5 m ----
const PX = D.park.map((p) => p[0]), PZ = D.park.map((p) => p[1]);
const BX0 = Math.min(...PX), BZ0 = Math.min(...PZ), RES = 0.5;
const NW = Math.ceil((Math.max(...PX) - BX0) / RES) + 1, NH = Math.ceil((Math.max(...PZ) - BZ0) / RES) + 1;
const plan = new Uint8Array(NW * NH);
const PAL = PALS[season];
const fillPoly = (ring, c) => {
  for (let j = 0; j < NH; j++) {
    const z = BZ0 + j * RES, xs = [];
    for (let i = 0, k = ring.length - 1; i < ring.length; k = i++) {
      const [x1, z1] = ring[i], [x2, z2] = ring[k];
      if ((z1 > z) !== (z2 > z)) xs.push(x1 + (x2 - x1) * (z - z1) / (z2 - z1));
    }
    xs.sort((a, b) => a - b);
    for (let q = 0; q + 1 < xs.length; q += 2) for (let i = Math.max(0, Math.ceil((xs[q] - BX0) / RES)); i <= Math.min(NW - 1, (xs[q + 1] - BX0) / RES); i++) plan[j * NW + i] = c;
  }
};
const stroke = (g, w, c) => {
  for (let k = 0; k + 1 < g.length; k++) {
    const [x1, z1] = g[k], [x2, z2] = g[k + 1], L = Math.hypot(x2 - x1, z2 - z1), n = Math.ceil(L / RES) + 1;
    for (let s = 0; s <= n; s++) {
      const x = x1 + (x2 - x1) * s / n, z = z1 + (z2 - z1) * s / n, r = w / 2 / RES;
      for (let dj = -Math.ceil(r); dj <= r; dj++) for (let di = -Math.ceil(r); di <= r; di++) {
        if (di * di + dj * dj > r * r) continue;
        const i = Math.round((x - BX0) / RES) + di, j = Math.round((z - BZ0) / RES) + dj;
        if (i >= 0 && j >= 0 && i < NW && j < NH) plan[j * NW + i] = c;
      }
    }
  }
};
const F = D.f;
(F.meadow || []).forEach((f) => fillPoly(f.g, 1)); (F.golf || []).forEach((f) => fillPoly(f.g, 3));
(F.bed || []).forEach((f) => fillPoly(f.g, 2)); (F.play || []).forEach((f) => fillPoly(f.g, 4));
(F.plaza || []).forEach((f) => fillPoly(f.g, 5)); (D.rest || []).forEach((f) => fillPoly(f.g, 5)); (F.court || []).forEach((f) => fillPoly(f.g, 7));
if (season === "winter") (F.path || []).forEach((f) => stroke(f.g, 3.5, 12)); (F.path || []).forEach((f) => stroke(f.g, 3, 8)); (F.ribbon || []).forEach((f) => { stroke(f.g, season === "winter" ? 7.6 : 6.6, 10); stroke(f.g, 6, 9); });
(F.building || []).forEach((f) => fillPoly(f.g, 11));

// ---- Software rasterizer ----
const COLS = {}; g.traverse((x) => { if (x.isMesh) COLS[x.material.name] = x.material.color; });
function render(file, cam, W, H) {
  const zb = new Float32Array(W * H).fill(Infinity), img = new Uint8Array(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 3, t = y / H; img[k] = 175 + 40 * t; img[k + 1] = 200 + 25 * t; img[k + 2] = 230 + 10 * t; }
  // a plain ground plane out to 800 m (the basemap's role)
  const L = new THREE.Vector3(-0.45, 0.8, 0.35).normalize(), m = new THREE.Matrix4(), v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const VP = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  const drawTri = (a, b, c, col, isGround) => {
    const nrm = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
    const toCam = new THREE.Vector3().subVectors(cam.position, a);
    if (nrm.dot(toCam) < 0) nrm.negate();
    const sh = 0.45 + 0.6 * Math.max(0, nrm.dot(L));
    const P = [a, b, c].map((p) => { const q = p.clone().applyMatrix4(VP); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z, p]; });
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
      let rgb = col;
      if (isGround) {
        // perspective-correct enough at these scales: interpolate world x, z in screen space weighted by 1/w
        const wx = w0 * a.x + w1 * b.x + w2 * c.x, wz = w0 * a.z + w1 * b.z + w2 * c.z;
        const i = Math.round((wx - BX0) / RES), j = Math.round((wz - BZ0) / RES);
        rgb = i >= 0 && j >= 0 && i < NW && j < NH ? PAL[plan[j * NW + i]] : col;
      }
      img[k * 3] = Math.min(255, rgb[0] * sh); img[k * 3 + 1] = Math.min(255, rgb[1] * sh); img[k * 3 + 2] = Math.min(255, rgb[2] * sh);
    }
  };
  const gp = [[-900, -0.12, -900], [900, -0.12, -900], [900, -0.12, 900], [-900, -0.12, 900]].map((p) => new THREE.Vector3(...p));
  for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) {
    const q = (a, b) => new THREE.Vector3(-900 + a * 90, -1.2, -900 + b * 90);
    drawTri(q(i, j), q(i + 1, j), q(i + 1, j + 1), [150, 150, 146]); drawTri(q(i, j), q(i + 1, j + 1), q(i, j + 1), [150, 150, 146]);
  }
  g.traverse((o) => {
    if (!o.isMesh) return;
    const c = o.material.color, col = [c.r * 255, c.g * 255, c.b * 255].map((x) => Math.pow(x / 255, 1 / 2.2) * 255);
    const pos = o.geometry.attributes.position, idx = o.geometry.index, n = o.isInstancedMesh ? o.count : 1, vc = o.geometry.attributes.color;
    const gam = (r, gg, b) => [r, gg, b].map((x) => Math.pow(x, 1 / 2.2) * 255), ic = new THREE.Color();
    const isGround = o.name.endsWith("-ground");
    for (let s = 0; s < n; s++) {
      if (o.isInstancedMesh) { o.getMatrixAt(s, m); m.premultiply(o.matrixWorld); } else m.copy(o.matrixWorld);
      const cnt = idx ? idx.count : pos.count;
      for (let t = 0; t < cnt; t += 3) {
        for (let r = 0; r < 3; r++) v[r].fromBufferAttribute(pos, idx ? idx.getX(t + r) : t + r).applyMatrix4(m);
        let cc = col;
        if (vc) { const k0 = idx ? idx.getX(t) : t; cc = gam(vc.getX(k0) * c.r, vc.getY(k0) * c.g, vc.getZ(k0) * c.b); }
        else if (o.instanceColor) { o.getColorAt(s, ic); cc = gam(ic.r * c.r, ic.g * c.g, ic.b * c.b); }
        drawTri(v[0].clone(), v[1].clone(), v[2].clone(), cc, isGround);
      }
    }
  });
  fs.writeFileSync(path.join(STILLS, file.replace(".png", SUF + ".png")), png(W, H, img));
  console.log("wrote", file);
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
const VIEWS = JSON.parse(process.env.VIEWS || "null") || [
  ["01-aerial-se.png", [420, 260, 380], [60, 0, -20], 40],
  ["02-street-columbus-randolph.png", [-118, 1.7, -215], [0, 4, -110], 55],
  ["03-street-monroe-lsd.png", [200, 1.7, 205], [80, 4, 60], 55],
  ["04-detail-climbing-wall-fieldhouse.png", [70, 30, -40], [25, 3, -125], 45],
  ["05-climbing-wall-from-ribbon.png", [-3, 4.4, -102], [-28, 7, -88], 60],
  ["06-rest-area-north.png", [22, 3.6, -128], [13, 2.8, -147], 60],
  ["07-rest-area-south.png", [34, 3.8, -66], [14, 2.9, -69], 60],
];
for (const [file, p, l, fov] of VIEWS) {
  const W = 1400, H = 900, cam = new THREE.PerspectiveCamera(fov, W / H, 0.5, 3000);
  cam.position.set(...p); cam.lookAt(...l); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  render(file, cam, W, H);
}
}
