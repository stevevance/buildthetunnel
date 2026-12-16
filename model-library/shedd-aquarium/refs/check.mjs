// Build the Shedd Aquarium in Node (no canvas textures) and print its counts, bounds and footprints' sizes.
// Run from the film's folder: node model-library/shedd-aquarium/refs/check.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../shedd-aquarium.js";

const g = M.buildSheddAquarium({ THREE });
const b = new THREE.Box3().setFromObject(g);
const mats = new Set();
g.traverse((o) => { if (o.isMesh) mats.add(o.material.uuid); });
console.log("exports:", Object.keys(M).join(", "));
console.log("counts:", JSON.stringify(g.userData.counts), "distinct materials in use:", mats.size);
console.log("bounds min", b.min.toArray().map((v) => v.toFixed(1)).join(","), "max", b.max.toArray().map((v) => v.toFixed(1)).join(","));
for (const m of g.children) {
  const p = m.geometry.attributes.position;
  if (p.array.some((v) => !Number.isFinite(v))) console.log("NaN in", m.name);
}
console.log("footprints:", M.sheddAquariumBuildingFootprints().map((r) => r.length / 2 - 1).join(" "), "points");
console.log("site:", JSON.stringify(M.sheddAquariumSite().map((p) => p.map((v) => +v.toFixed(1)))));
