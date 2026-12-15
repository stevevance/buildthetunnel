// Build the Ogilvie embankment in Node (no browser on the droplet): count triangles and materials, check for NaNs,
// export model-library/ogilvie-embankment/stills/ogilvie-embankment.glb with its .json sidecar, load it back, and dump a plan
// (../data/plan.json) for plot.py.   node model-library/ogilvie-embankment/refs/scripts/check.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, "..", "..", "..");
const THREE = await import(pathToFileURL(path.join(ROOT, "assets/vendor/three.module.js")));
const mod = await import(pathToFileURL(path.join(ROOT, "model-library/ogilvie-embankment/ogilvie-embankment.js")));
const C = mod.OGILVIE_EMBANKMENT_CENTRE, t0 = Date.now();
const g = mod.buildOgilvieEmbankment({ THREE, origin: C });
const ms = Date.now() - t0;
let tris = 0, nan = 0; const mats = new Set(), per = {};
const box = new THREE.Box3().setFromObject(g);
g.traverse((o) => {
  if (!o.isMesh) return;
  mats.add(o.material.uuid);
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
  tris += n; per[o.name] = n;
  for (const v of o.geometry.attributes.position.array) if (!Number.isFinite(v)) nan++;
});
console.log("build", ms, "ms; triangles", tris, per, "materials", mats.size, "NaN", nan);
console.log("bbox", box.min.toArray().map((v) => v.toFixed(1)), box.max.toArray().map((v) => v.toFixed(1)), "BBOX", mod.OGILVIE_EMBANKMENT_BBOX);
console.log("site rings", mod.ogilvieEmbankmentSite(C).map((r) => r.length));
// the plan for plot.py: each mesh's triangles' centroids (x, z, y), subsampled
const plan = {};
g.traverse((o) => {
  if (!o.isMesh || o.isInstancedMesh) return;
  const p = o.geometry.attributes.position.array, ix = o.geometry.index.array, out = [];
  for (let i = 0; i < ix.length; i += 3) {
    const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3;
    out.push([+(p[a] + p[b] + p[c]) / 3, (p[a + 2] + p[b + 2] + p[c + 2]) / 3, (p[a + 1] + p[b + 1] + p[c + 1]) / 3].map((v) => +v.toFixed(1)));
  }
  plan[o.name] = out;
});
fs.writeFileSync(path.join(HERE, "..", "data", "plan.json"), JSON.stringify(plan));
// the GLB (GLTFExporter wants FileReader: a minimal one over Blob.arrayBuffer)
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = "data:application/octet-stream;base64," + Buffer.from(r).toString("base64"); this.onloadend?.(); }); } };
const src = fs.readFileSync(path.join(ROOT, "assets/vendor/addons/GLTFExporter.js"), "utf8").replace(/from\s+['"](three|[./]*three\.module\.js)['"]/g, `from "${pathToFileURL(path.join(ROOT, "assets/vendor/three.module.js"))}"`);
const tmp = path.join(HERE, "..", "data", "GLTFExporter.node.mjs");
fs.writeFileSync(tmp, src);
const { GLTFExporter } = await import(pathToFileURL(tmp));
const glb = await new GLTFExporter().parseAsync(g, { binary: true });
const out = path.join(ROOT, "previews", "ogilvie-embankment");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "ogilvie-embankment.glb"), Buffer.from(glb));
fs.writeFileSync(path.join(out, "ogilvie-embankment.json"), JSON.stringify({ name: "ogilvie-embankment", origin: C, groundNAVD88: mod.OGILVIE_EMBANKMENT_GROUND_NAVD88,
  axes: "x east, y up, z south, metres", bbox: mod.OGILVIE_EMBANKMENT_BBOX, triangles: tris, materials: mats.size }, null, 1));
// load it back: count the triangles in the GLB's accessors
const buf = Buffer.from(glb), jl = buf.readUInt32LE(12), J = JSON.parse(buf.slice(20, 20 + jl).toString());
let back = 0;
for (const m of J.meshes) for (const p of m.primitives) back += (p.indices !== undefined ? J.accessors[p.indices].count : J.accessors[p.attributes.POSITION].count) / 3;
const inst = J.nodes.filter((n) => n.extensions?.EXT_mesh_gpu_instancing).map((n) => J.accessors[n.extensions.EXT_mesh_gpu_instancing.attributes.TRANSLATION].count);
console.log("GLB", (buf.length / 1e6).toFixed(2), "MB; meshes", J.meshes.length, "materials", J.materials.length, "triangles per copy", back, "instances", inst);
