// Build the Shedd Aquarium in Node, export model-library/shedd-aquarium/shedd-aquarium.glb and its .json sidecar,
// then load the GLB back and check the counts. Node has no canvas, so the GLB carries the materials' fallback colours,
// not the painted window and mullion textures. Run from anywhere: node model-library/shedd-aquarium/refs/export-glb.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const MODEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.resolve(MODEL, "../../brag-output/2026-11-24-cab-ride-hyde-rogers");
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); } readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = "data:application/octet-stream;base64," + Buffer.from(r).toString("base64"); this.onloadend?.(); }); } };
const THREE = await import(path.join(ROOT, "assets/vendor/three.module.js"));
const { GLTFExporter } = await import(path.join(ROOT, "assets/vendor/addons/GLTFExporter.js"));
const { GLTFLoader } = await import(path.join(ROOT, "assets/vendor/addons/GLTFLoader.js"));
const mod = await import(path.join(MODEL, "shedd-aquarium.js"));

const g = mod.buildSheddAquarium({ THREE });
const buf = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(path.join(MODEL, "shedd-aquarium.glb"), Buffer.from(buf));
const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", res, rej));
let tris = 0; const mats = new Set();
back.scene.traverse((o) => {
  if (!o.isMesh) return;
  const gg = o.geometry, t = (gg.index ? gg.index.count : gg.attributes.position.count) / 3;
  tris += t * (o.isInstancedMesh ? o.count : 1); mats.add(o.material.name);
});
const c = g.userData.counts;
const side = {
  slug: "shedd-aquarium", origin: mod.SHEDD_AQUARIUM_CENTRE, bbox: mod.SHEDD_AQUARIUM_BBOX,
  groundNavd88m: g.userData.groundNavd88, axes: "x east, y up, z south; metres; y = 0 at grade (186.0 m NAVD88)",
  counts: { ...c, glbTriangles: tris, glbMaterials: mats.size }, bytes: buf.byteLength,
  note: "Exported in Node: no canvas textures, materials carry their fallback colours.",
};
fs.writeFileSync(path.join(MODEL, "shedd-aquarium.json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify(side.counts), side.bytes, "bytes", tris === c.triangles ? "counts match" : "COUNTS DIFFER");
