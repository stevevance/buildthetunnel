// Export the model as model-library/ohare-hilton/stills/ohare-hilton.glb with its JSON sidecar, in Node (the droplet has no
// Chrome), then load the GLB back and check its counts: node model-library/ohare-hilton/refs/export-glb.mjs (from the project folder)
// Adapted from model-library/ohare-terminal-1/refs/export-glb.mjs. Node has no <canvas>, so the curtain wall carries its plain colour.
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { GLTFExporter } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js";
import { GLTFLoader } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js";
import * as H from "../../ohare-hilton/ohare-hilton.js";

// GLTFExporter's binary path reads Blobs with FileReader, which Node lacks
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || "application/octet-stream"};base64,` + Buffer.from(r).toString("base64"); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const OUT = new URL("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/ohare-hilton/stills/", import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const g = H.buildOhareHilton({ THREE });
const counts = g.userData.counts;
const glb = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(`${OUT}ohare-hilton.glb`, Buffer.from(glb));
const back = await new Promise((res, rej) => new GLTFLoader().parse(glb, "", res, rej));
let tris = 0; const mats = new Set();
back.scene.traverse((o) => {
  if (!o.isMesh) return;
  mats.add(o.material.name);
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  tris += n * (o.isInstancedMesh ? o.count : 1);
});
const sidecar = {
  name: "ohare-hilton", module: "model-library/ohare-hilton/ohare-hilton.js", builder: "buildOhareHilton",
  origin: H.OHARE_HILTON_CENTRE, bbox: H.OHARE_HILTON_BBOX,
  axes: "x east, y up, z south (glTF: y up; the GLB's -z is north)", units: "metres",
  y0: "the grade round the hotel, 197.6 m NAVD88 (2022 Cook County LiDAR bare earth)",
  ground_navd88_m: 197.6, roof_navd88_m: 229.1,
  counts, glb_bytes: glb.byteLength, reloaded: { triangles: Math.round(tris), materials: mats.size },
  textures: "none in the GLB (exported in Node, no canvas); the module paints one 256 px curtain-wall canvas in a browser",
};
fs.writeFileSync(`${OUT}ohare-hilton.json`, JSON.stringify(sidecar, null, 2) + "\n");
console.log(JSON.stringify(sidecar.counts), "reloaded", JSON.stringify(sidecar.reloaded), (glb.byteLength / 1e6).toFixed(2), "MB");
