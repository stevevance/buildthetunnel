// Export 1000M as model-library/1000m-thousand-m/1000m-thousand-m.glb with its JSON sidecar, in Node, then load the GLB back and
// check its counts: node model-library/1000m-thousand-m/refs/export-glb.mjs (from the film's folder or anywhere).
// Adapted from model-library/adler-planetarium/refs/export-glb.mjs. Node has no <canvas>, so the glass carries its
// plain colours (the module paints one 256 px curtain-wall canvas in a browser).
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { GLTFExporter } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js";
import { GLTFLoader } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js";
import * as T from "../1000m-thousand-m.js";

// GLTFExporter's binary path reads Blobs with FileReader, which Node lacks
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || "application/octet-stream"};base64,` + Buffer.from(r).toString("base64"); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const OUT = new URL("../", import.meta.url).pathname;
const count = (root) => {
  let tris = 0; const mats = new Set();
  root.traverse((o) => {
    if (!o.isMesh) return;
    mats.add(o.material.name);
    tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
  });
  return { triangles: Math.round(tris), materials: mats.size };
};
const t0 = performance.now();
const g = T.buildThousandM({ THREE });
const buildMs = Math.round(performance.now() - t0);
const counts = count(g);
const glb = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(`${OUT}1000m-thousand-m.glb`, Buffer.from(glb));
const back = await new Promise((res, rej) => new GLTFLoader().parse(glb, "", res, rej));
const box = new THREE.Box3().setFromObject(back.scene);
const sidecar = {
  name: "1000m-thousand-m", module: "model-library/1000m-thousand-m/1000m-thousand-m.js", builder: "buildThousandM",
  origin: T.THOUSAND_M_CENTRE, bbox: T.THOUSAND_M_BBOX,
  axes: "x east, y up, z south (glTF: y up; the GLB's -z is north)", units: "metres",
  y0: "the Michigan Ave sidewalk, 180.80 m NAVD88 (2022 Cook County LiDAR bare earth)",
  ground_navd88_m: 180.80, roof_navd88_m: 180.80 + 240.2, mast_navd88_m: 180.80 + 245.4,
  counts, build_ms: buildMs, glb_bytes: glb.byteLength, reloaded: count(back.scene),
  bounds_m: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) },
  textures: "none in the GLB (exported in Node, no canvas); the module paints one 256 px curtain-wall canvas in a browser",
};
fs.writeFileSync(`${OUT}1000m-thousand-m.json`, JSON.stringify(sidecar, null, 2) + "\n");
console.log(JSON.stringify(counts), "reloaded", JSON.stringify(sidecar.reloaded), JSON.stringify(sidecar.bounds_m), (glb.byteLength / 1e3).toFixed(1), "kB", buildMs, "ms");
