// Build model-library/hub32-kedzie/hub32-kedzie.js in Node (no DOM, so no textures) and print its counts: node model-library/hub32-kedzie/refs/count.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildHub32Kedzie, HUB32_KEDZIE_CENTRE } from "../hub32-kedzie.js";
const t0 = performance.now();
const g = buildHub32Kedzie({ THREE, origin: HUB32_KEDZIE_CENTRE });
const box = new THREE.Box3().setFromObject(g);
console.log(JSON.stringify(g.userData), Math.round(performance.now() - t0) + " ms", box.min.toArray().map(Math.round), box.max.toArray().map(Math.round));
