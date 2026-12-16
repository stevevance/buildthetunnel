// Export the model as model-library/quantum-park-south-works/stills/quantum-park-south-works.glb with its JSON sidecar, in Node,
// then load the GLB back and check its counts: node model-library/quantum-park-south-works/refs/export-glb.mjs (from the project
// folder). Adapted from model-library/ohare-hilton/refs/export-glb.mjs. Node has no <canvas>, so the ribbed precast and the meadow
// carry their plain colours in the GLB.
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { GLTFExporter } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js";
import { GLTFLoader } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js";
import * as Q from "../quantum-park-south-works.js";

// GLTFExporter's binary path reads Blobs with FileReader, which Node lacks
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || "application/octet-stream"};base64,` + Buffer.from(r).toString("base64"); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const SLUG = "quantum-park-south-works";
const OUT = new URL(`../../../brag-output/2026-11-24-cab-ride-hyde-rogers/previews/${SLUG}/`, import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const g = Q.buildQuantumParkSouthWorks({ THREE });
const counts = g.userData.counts;
const glb = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(`${OUT}${SLUG}.glb`, Buffer.from(glb));
const back = await new Promise((res, rej) => new GLTFLoader().parse(glb, "", res, rej));
let tris = 0; const mats = new Set();
back.scene.traverse((o) => {
  if (!o.isMesh) return;
  mats.add(o.material.name);
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  tris += n * (o.isInstancedMesh ? o.count : 1);
});
const sidecar = {
  name: SLUG, module: `assets/${SLUG}.js`, builder: "buildQuantumParkSouthWorks",
  origin: Q.QUANTUM_PARK_SOUTH_WORKS_CENTRE, bbox: Q.QUANTUM_PARK_SOUTH_WORKS_BBOX,
  axes: "x east, y up, z south (glTF: y up; the GLB's -z is north)", units: "metres",
  y0: "the ground round the building, 181.7 m NAVD88 (2022 Cook County LiDAR bare earth)",
  ground_navd88_m: 181.7, hall_roof_navd88_m: 181.7 + 15.0,
  counts, glb_bytes: glb.byteLength, reloaded: { triangles: Math.round(tris), materials: mats.size },
  textures: "none in the GLB (exported in Node, no canvas); the module paints a 256 px precast and a 512 px meadow canvas in a browser",
};
fs.writeFileSync(`${OUT}${SLUG}.json`, JSON.stringify(sidecar, null, 2) + "\n");
console.log(JSON.stringify(sidecar.counts), "reloaded", JSON.stringify(sidecar.reloaded), (glb.byteLength / 1e6).toFixed(2), "MB");
