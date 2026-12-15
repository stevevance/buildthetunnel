// Build model-library/griffin-msi/griffin-msi.js in node (no DOM: plain colours) and print its counts and lon/lat bbox.
//   node model-library/griffin-msi/refs/check.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildGriffinMsi, GRIFFIN_MSI_CENTRE as C, griffinMsiBuildingFootprints } from "../griffin-msi.js";
const t0 = performance.now();
const g = buildGriffinMsi({ THREE });
const ms = performance.now() - t0;
let tris = 0, meshes = 0, inst = 0; const mats = new Set();
g.updateMatrixWorld(true);
g.traverse((o) => { if (!o.isMesh) return; meshes++; mats.add(o.material.name);
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  if (o.isInstancedMesh) { tris += n * o.count; inst += o.count; } else tris += n;
  for (const a of ["roughness", "metalness"]) if ((a === "roughness" && o.material.roughness < 0.5) || (a === "metalness" && o.material.metalness > 0.2)) console.log("NOT MATTE", o.material.name);
});
const b = new THREE.Box3().setFromObject(g);
const KX = 111320 * Math.cos(C[1] * Math.PI / 180), KY = 111070;
const bbox = [C[0] + b.min.x / KX, C[1] - b.max.z / KY, C[0] + b.max.x / KX, C[1] - b.min.z / KY].map((v) => +v.toFixed(6));
console.log({ tris, meshes, instances: inst, materials: [...mats].length, matNames: [...mats], buildMs: +ms.toFixed(0) });
console.log("local box", b.min.toArray().map((v) => +v.toFixed(1)), b.max.toArray().map((v) => +v.toFixed(1)));
console.log("bbox [W,S,E,N]", JSON.stringify(bbox));
const fp = griffinMsiBuildingFootprints(); console.log("footprints", fp.length, "ring pts", fp[0].length / 2, "first", fp[0].slice(0, 4).map((v) => +v.toFixed(1)));
