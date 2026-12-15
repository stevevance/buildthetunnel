// Export the model as model-library/ohare-terminal-1/stills/ohare-terminal-1.glb with its JSON sidecar, in Node (the droplet has
// no Chrome), then load the GLB back and check its counts: node model-library/ohare-terminal-1/refs/export-glb.mjs
// Node has no <canvas>, so the two canvas textures are left out of the GLB: those materials carry their plain colours.
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { GLTFExporter } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js";
import { GLTFLoader } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js";
import * as T1 from "../ohare-terminal-1.js";

// GLTFExporter's binary path reads Blobs with FileReader, which Node lacks
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || "application/octet-stream"};base64,` + Buffer.from(r).toString("base64"); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const OUT = "previews/ohare-terminal-1";
fs.mkdirSync(OUT, { recursive: true });
const g = T1.buildOhareTerminal1({ THREE });
const counts = g.userData.counts;
const glb = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(`${OUT}/ohare-terminal-1.glb`, Buffer.from(glb));
// load it back
const back = await new Promise((res, rej) => new GLTFLoader().parse(glb, "", res, rej));
let tris = 0; const mats = new Set();
back.scene.traverse((o) => {
  if (!o.isMesh) return;
  mats.add(o.material.name);
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  tris += n * (o.isInstancedMesh ? o.count : 1);
});
const sidecar = {
  name: "ohare-terminal-1", module: "model-library/ohare-terminal-1/ohare-terminal-1.js", builder: "buildOhareTerminal1",
  origin: T1.OHARE_TERMINAL_1_CENTRE, bbox: T1.OHARE_TERMINAL_1_BBOX,
  axes: "x east, y up, z south (glTF: y up; the GLB's -z is north)", units: "metres",
  y0: "the departures curb, 202.9 m NAVD88 (2022 Cook County LiDAR); the apron is y = -4.15 (198.75 m NAVD88)",
  ground_navd88_m: 202.9, apron_navd88_m: 198.75,
  counts, glb_bytes: glb.byteLength, reloaded: { triangles: Math.round(tris), materials: mats.size },
  textures: "none in the GLB (exported in Node, no canvas); the module paints two 256 px canvas textures in a browser",
};
fs.writeFileSync(`${OUT}/ohare-terminal-1.json`, JSON.stringify(sidecar, null, 2) + "\n");
console.log(JSON.stringify(sidecar.counts), "reloaded", JSON.stringify(sidecar.reloaded), (glb.byteLength / 1e6).toFixed(2), "MB");
