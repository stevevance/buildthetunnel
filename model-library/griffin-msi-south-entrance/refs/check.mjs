// node model-library/griffin-msi-south-entrance/refs/check.mjs  (from the project folder): counts, materials, bbox, origin check
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildGriffinMsiSouthEntrance as build, GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE as C, GRIFFIN_MSI_SOUTH_ENTRANCE_BBOX as B } from "../griffin-msi-south-entrance.js";
const t0 = performance.now();
const g = build({ THREE });
const ms = performance.now() - t0;
let tris = 0; const mats = new Set();
g.traverse((o) => { if (o.isMesh) { tris += o.geometry.attributes.position.count / 3; mats.add(o.material);
  if (o.material.roughness < 0.5 || o.material.metalness > 0.2) console.log("NOT MATTE", o.material.name);
  for (const v of o.geometry.attributes.position.array) if (!Number.isFinite(v)) { console.log("NaN in", o.name); break; } } });
const box = new THREE.Box3().setFromObject(g);
console.log({ tris, materials: mats.size, meshes: g.children.length, ms: +ms.toFixed(1) });
console.log("local box", box.min.toArray().map((v) => +v.toFixed(2)), box.max.toArray().map((v) => +v.toFixed(2)));
const KX = 111320 * Math.cos(C[1] * Math.PI / 180), KY = 111070;
console.log("bbox from geometry [W,S,E,N]", [C[0] + box.min.x / KX, C[1] - box.max.z / KY, C[0] + box.max.x / KX, C[1] - box.min.z / KY].map((v) => +v.toFixed(6)), "exported", B);
// another origin: the film's; the model's centre must land where the projection puts the CENTRE
const O = [-87.620063, 41.863968], g2 = build({ THREE, origin: O });
const k = 111320 * Math.cos(O[1] * Math.PI / 180);
console.log("film origin pos", g2.position.toArray().map((v) => +v.toFixed(2)), "expected", [+((C[0] - O[0]) * k).toFixed(2), 0, +((O[1] - C[1]) * KY).toFixed(2)]);
