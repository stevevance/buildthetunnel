// node model-library/michigan-avenue/refs/check.mjs: builds model-library/michigan-avenue/michigan-avenue.js in Node (no browser) and prints its counts,
// bounding box, the meshes, and the footprints/site sizes
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../michigan-avenue.js";
const t0 = performance.now();
const g = M.buildMichiganAvenue({ THREE });
const ms = performance.now() - t0;
const box = new THREE.Box3().setFromObject(g);
console.log(JSON.stringify(g.userData.counts), Math.round(ms) + " ms");
console.log("box", box.min.toArray().map((v) => v.toFixed(1)).join(","), box.max.toArray().map((v) => v.toFixed(1)).join(","));
const rows = [];
g.traverse((o) => { if (o.isMesh) rows.push(`${o.name}:${o.isInstancedMesh ? o.count + "x" : ""}${(o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3}`); });
console.log(rows.join("  "));
console.log("footprints", M.michiganAvenueBuildingFootprints().map((r) => r.length / 2).join(","), "site", JSON.stringify(M.michiganAvenueSite().map((p) => p.map((v) => +v.toFixed(1)))));
