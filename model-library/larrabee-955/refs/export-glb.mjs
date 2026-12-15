// Export the model as model-library/larrabee-955/stills/larrabee-955.glb with its JSON sidecar, in Node, then load the GLB back
// and check its counts: node model-library/larrabee-955/refs/export-glb.mjs (from the project folder)
// Adapted from model-library/ohare-hilton/refs/export-glb.mjs. Node has no <canvas>, so the textured materials carry plain colours.
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { GLTFExporter } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js";
import { GLTFLoader } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js";
import * as H from "../larrabee-955.js";

// GLTFExporter's binary path reads Blobs with FileReader, which Node lacks
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || "application/octet-stream"};base64,` + Buffer.from(r).toString("base64"); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const OUT = new URL("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/larrabee-955/stills/", import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const t0 = performance.now();
const g = H.buildLarrabee955({ THREE });
const buildMs = Math.round(performance.now() - t0);
const counts = g.userData.counts;
const glb = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(`${OUT}larrabee-955.glb`, Buffer.from(glb));
const back = await new Promise((res, rej) => new GLTFLoader().parse(glb, "", res, rej));
let tris = 0; const mats = new Set();
back.scene.traverse((o) => {
  if (!o.isMesh) return;
  mats.add(o.material.name);
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  tris += n * (o.isInstancedMesh ? o.count : 1);
});
const sidecar = {
  name: "larrabee-955", module: "model-library/larrabee-955/larrabee-955.js", builder: "buildLarrabee955",
  origin: H.LARRABEE_955_CENTRE, bbox: H.LARRABEE_955_BBOX,
  axes: "x east, y up, z south (glTF: y up; the GLB's -z is north)", units: "metres",
  y0: "the grade round the site, 180.45 m NAVD88 (2022 Cook County LiDAR bare earth)",
  ground_navd88_m: 180.45, roof_navd88_m: 204.55, parapet_navd88_m: 205.45,
  counts, build_ms_node: buildMs, glb_bytes: glb.byteLength, reloaded: { triangles: Math.round(tris), materials: mats.size },
  textures: "none in the GLB (exported in Node, no canvas); in a browser the module paints four 256 px canvases",
};
fs.writeFileSync(`${OUT}larrabee-955.json`, JSON.stringify(sidecar, null, 2) + "\n");
console.log(JSON.stringify(sidecar.counts), "reloaded", JSON.stringify(sidecar.reloaded), (glb.byteLength / 1e6).toFixed(2), "MB");
