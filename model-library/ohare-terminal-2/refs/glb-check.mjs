// Load the exported GLB back in Node, count its triangles and materials against the module's own counts, and write
// the JSON sidecar beside it:   node model-library/ohare-terminal-2/refs/glb-check.mjs model-library/ohare-terminal-2/stills/ohare-terminal-2.glb
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const THREE = await import(path.join(ROOT, "assets/vendor/three.module.js"));
const { GLTFLoader } = await import(path.join(ROOT, "assets/vendor/addons/GLTFLoader.js"));
const mod = await import(path.join(ROOT, "model-library/ohare-terminal-2/ohare-terminal-2.js"));
const file = process.argv[2], buf = fs.readFileSync(file);
const gltf = await new Promise((res, rej) => new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length), "", res, rej));
let tris = 0; const mats = new Set();
gltf.scene.traverse((o) => {
  if (!o.isMesh) return;
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  tris += n * (o.isInstancedMesh ? o.count : 1); mats.add(o.material.name || o.material.uuid);
});
const counts = mod.buildOhareTerminal2({ THREE }).userData.counts;
console.log("glb", file, (buf.length / 1024).toFixed(0), "KB; triangles", tris, "materials", mats.size, "| module", JSON.stringify(counts));
const sidecar = {
  name: "ohare-terminal-2", module: "model-library/ohare-terminal-2/ohare-terminal-2.js", builder: "buildOhareTerminal2", options: { phase: "today", jetBridges: true },
  origin: mod.OHARE_TERMINAL_2_CENTRE, bbox: mod.OHARE_TERMINAL_2_BBOX,
  groundNAVD88_m: 199.0, groundNote: "y = 0 is the apron round Concourses E and F (2022 Cook County LiDAR bare earth); the landside curb is at y -1.2",
  axes: "local metres about origin: x east, y up, z south (glTF: +x east, +y up, +z south)",
  counts: { ...counts, glbTriangles: tris, glbMaterials: mats.size, glbBytes: buf.length },
};
fs.writeFileSync(file.replace(/\.glb$/, ".json"), JSON.stringify(sidecar, null, 1) + "\n");
