// node model-library/daley-center/refs/node-build.mjs <project root> <out dir> <tris.json>: builds model-library/daley-center/daley-center.js in plain Node
// (no Chrome on the models droplet), counts it with and without the Picasso, exports <out dir>/daley-center.glb and its
// .json sidecar, loads the GLB back to check the counts, and writes every triangle (world metres, material colour) to
// <tris.json> for model-library/daley-center/refs/render.py. The paving's canvas texture can't be drawn without a DOM, so the GLB carries
// the paving as a flat granite colour; model-library/daley-center/refs/export-glb.mjs (Chrome) exports it textured on the Mac.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const [ROOT, OUT, TRIS] = process.argv.slice(2);
// Shims: a 2D context that draws nothing, and FileReader for GLTFExporter's binary output
const ctx = new Proxy({}, { get: () => () => {}, set: () => true });
globalThis.OffscreenCanvas = class { constructor(w, h) { this.width = w; this.height = h; } getContext() { return ctx; } };
globalThis.FileReader = class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = "data:application/octet-stream;base64," + Buffer.from(r).toString("base64"); this.onloadend?.(); }); }
};
const imp = (p) => import(pathToFileURL(path.join(ROOT, p)).href);
const THREE = await imp("assets/vendor/three.module.js");
const { GLTFExporter } = await imp("assets/vendor/addons/GLTFExporter.js");
const { GLTFLoader } = await imp("assets/vendor/addons/GLTFLoader.js");
const m = await imp("model-library/daley-center/daley-center.js");

const count = (o) => {
  let t = 0, inst = 0; const mats = new Set();
  o.updateMatrixWorld(true);
  o.traverse((x) => {
    if (!x.isMesh) return;
    const g = x.geometry, n = x.isInstancedMesh ? x.count : 1;
    if (x.isInstancedMesh) inst += x.count;
    t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name);
  });
  return { triangles: Math.round(t), materials: mats.size, instances: inst };
};
let t0 = performance.now();
const g = m.buildDaleyCenter({ THREE, origin: m.DALEY_CENTER_CENTRE });
const ms = Math.round(performance.now() - t0);
const without = m.buildDaleyCenter({ THREE, origin: m.DALEY_CENTER_CENTRE, picasso: false });
const built = count(g), noPic = count(without);

// Triangles in world metres, with each material's colour, for the offline stills
const tris = [], v = new THREE.Vector3(), mw = new THREE.Matrix4(), im = new THREE.Matrix4();
g.traverse((x) => {
  if (!x.isMesh) return;
  const pos = x.geometry.attributes.position, idx = x.geometry.index, n = x.isInstancedMesh ? x.count : 1;
  const col = "#" + x.material.color.getHexString(), op = x.material.opacity;
  const nt = (idx ? idx.count : pos.count) / 3;
  for (let k = 0; k < n; k++) {
    mw.copy(x.matrixWorld); if (x.isInstancedMesh) { x.getMatrixAt(k, im); mw.multiply(im); }
    for (let t = 0; t < nt; t++) {
      const tri = [];
      for (let c = 0; c < 3; c++) { const i = idx ? idx.getX(3 * t + c) : 3 * t + c; v.fromBufferAttribute(pos, i).applyMatrix4(mw); tri.push(+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)); }
      tris.push([col, op, x.name, ...tri]);
    }
  }
});
fs.writeFileSync(TRIS, JSON.stringify(tris));

// The GLB, with the paving untextured (see above)
g.traverse((x) => { if (x.isMesh && x.material.map) { x.material.map = null; x.material.color.set(0xb8b3ab); } });
const buf = await new GLTFExporter().parseAsync(g, { binary: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "daley-center.glb"), Buffer.from(buf));
const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", res, rej));
const loaded = count(back.scene);
const box = new THREE.Box3().setFromObject(g);
const sidecar = {
  slug: "daley-center", module: "model-library/daley-center/daley-center.js", builder: "buildDaleyCenter", options: { picasso: true },
  origin: m.DALEY_CENTER_CENTRE, bbox: m.DALEY_CENTER_BBOX, groundNAVD88: 180.75,
  axes: "local metres about origin: x east, y up (0 = street grade), z south (glTF: the same, -z north)",
  counts: { ...built, own: g.userData.counts, loaded, withoutPicasso: noPic, buildMs: ms },
  boxMetres: { min: box.min.toArray().map((a) => +a.toFixed(2)), max: box.max.toArray().map((a) => +a.toFixed(2)) },
  note: "Exported in Node on the models droplet (no Chrome); the paving is a flat colour here, textured in the module.",
};
fs.writeFileSync(path.join(OUT, "daley-center.json"), JSON.stringify(sidecar, null, 1));
console.log(JSON.stringify({ built, own: g.userData.counts, loaded, withoutPicasso: noPic, ms, tris: tris.length, glbBytes: buf.byteLength }));
