// Read the GLB back (its JSON chunk), count triangles (instanced nodes times their instances) and materials, and write
// the sidecar model-library/ohare-global-terminal/stills/ohare-global-terminal.json.
//   node model-library/ohare-global-terminal/refs/glb-check.mjs
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../ohare-global-terminal.js";

const file = "model-library/ohare-global-terminal/stills/ohare-global-terminal.glb";
const buf = fs.readFileSync(file), len = buf.readUInt32LE(12);
const gl = JSON.parse(buf.subarray(20, 20 + len).toString("utf8"));
let tris = 0, inst = 0;
for (const node of gl.nodes || []) {
  if (node.mesh === undefined) continue;
  const n = node.extensions?.EXT_mesh_gpu_instancing ? gl.accessors[node.extensions.EXT_mesh_gpu_instancing.attributes.TRANSLATION].count : 1;
  if (n > 1) inst += n;
  for (const p of gl.meshes[node.mesh].primitives) tris += n * (p.indices !== undefined ? gl.accessors[p.indices].count : gl.accessors[p.attributes.POSITION].count) / 3;
}
const built = M.buildOhareGlobalTerminal({ THREE, phase: "built" }).userData.counts;
const today = M.buildOhareGlobalTerminal({ THREE, phase: "today" }).userData.counts;
console.log("glb triangles", tris, "instances", inst, "materials", gl.materials.length, "| module built", JSON.stringify(built));
const sidecar = {
  slug: "ohare-global-terminal", file: "ohare-global-terminal.glb", phase: "built",
  origin: M.OHARE_GLOBAL_TERMINAL_CENTRE, bbox: M.OHARE_GLOBAL_TERMINAL_BBOX,
  groundElevationNAVD88m: 197.7, groundNote: "y = 0: curb grade at the Global Terminal's (Terminal 2's) landside frontage; airside grades +0.9 (Concourse D), +1.5 (Global Terminal apron), +2.8 (Concourse E)",
  axes: "x east, y up, z south, metres (glTF: y up)",
  counts: { built, today, glb: { triangles: tris, instances: inst, materials: gl.materials.length } },
  bytes: buf.length,
};
fs.writeFileSync("model-library/ohare-global-terminal/stills/ohare-global-terminal.json", JSON.stringify(sidecar, null, 2) + "\n");
console.log("wrote sidecar,", buf.length, "bytes GLB");
